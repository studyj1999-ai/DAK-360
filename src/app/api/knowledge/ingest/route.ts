import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";
import {
  CATEGORIES,
  KNOWLEDGE_DIR,
  loadIndex,
  saveIndex,
  scanFilesystemDocs,
  writeDocFiles,
  deleteDocFiles,
  clearAllLocal,
  checkWritable,
  dirSizeBytes,
  mirrorPut,
  mirrorDelete,
  mirrorList,
} from "@/server/knowledge/store";
import { existsSync } from "fs";
import { db, isDatabaseConfigured } from "@/lib/db";
import { backfillEmbeddings, ingestDoc } from "@/server/rag/ingest";
import type { Corpus, KnowledgeCategory as RagCategory, KnowledgeSection } from "@/server/rag/types";
import path from "path";

export const runtime = "nodejs";
export const maxDuration = 120;

/**
 * POST /api/knowledge/ingest
 *   { action: "upload", category, filename, content, source? }
 *       → extracts nothing itself (the console extracts text client-side);
 *         chunks + embeds + indexes the text, writes the local store AND
 *         mirrors the full text to the private GitHub `knowledge` branch
 *         so the manual survives serverless redeploys.
 *   { action: "delete", docId }  → removes the doc from the index, deletes
 *         its local files AND the mirror copy (a reindex no longer
 *         resurrects deleted docs).
 *   { action: "clear-all" }      → wipes every uploaded manual (local +
 *         mirror) and resets the index. The built-in knowledge bank stays.
 *   { action: "reindex" }        → rebuilds the index from the files on
 *         disk (self-heal after a deploy or a manual file copy).
 *
 * GET /api/knowledge/ingest
 *   ?action=status  → index + storage health (writability, disk size,
 *                     mirror file count) + why-empty explainer hints
 *   ?action=list    → the document list
 */

/* ─── PostgreSQL path: uploads go into the same knowledge base DAK AI
 * searches (/api/study-assistant), so an uploaded manual is answerable
 * immediately. The disk/GitHub store below is only a fallback for a
 * deployment without DATABASE_URL. ───────────────────────────────── */
const RAG_CATEGORY: Record<string, [RagCategory, Corpus]> = {
  "postal-guides": ["rules", "operations"],
  manuals: ["operations", "operations"],
  circulars: ["circulars", "operations"],
  rules: ["rules", "operations"],
  examinations: ["academy", "academy"],
  operations: ["operations", "operations"],
  business: ["mail-products", "operations"],
  "citizen-services": ["operations", "operations"],
  analytics: ["operations", "operations"],
  "knowledge-graph": ["operations", "operations"],
};
const UPLOAD_PREFIX = "upload:";

/** Split console text on its "=== PAGE n ===" markers so every passage
 *  DAK AI cites carries its page number. */
function toSections(content: string): KnowledgeSection[] {
  const parts = content.split(/^=== PAGE (\d+) ===$/m);
  if (parts.length < 3) return [{ text: content }];
  const out: KnowledgeSection[] = [];
  if (parts[0].trim()) out.push({ text: parts[0].trim() });
  for (let i = 1; i < parts.length; i += 2) {
    const text = (parts[i + 1] ?? "").trim();
    if (text.length >= 10) out.push({ heading: `Page ${parts[i]}`, text });
  }
  return out;
}

async function listUploaded() {
  const rows = await db.knowledgeSource.findMany({
    where: { sourceType: "uploaded", status: "current" },
    orderBy: { retrievedAt: "desc" },
    select: { id: true, slug: true, title: true, authority: true, retrievedAt: true, _count: { select: { chunks: true } } },
  });
  const sizes = rows.length
    ? await db.$queryRawUnsafe<{ source_id: string; n: bigint }[]>(
        `SELECT source_id, sum(length(content))::bigint AS n FROM knowledge_chunks WHERE source_id = ANY($1::text[]) GROUP BY source_id`,
        rows.map((r) => r.id),
      )
    : [];
  const size = new Map(sizes.map((r) => [r.source_id, Number(r.n)]));
  return rows.map((r) => ({
    id: r.id,
    filename: r.title,
    category: r.slug.slice(UPLOAD_PREFIX.length).split("/")[0],
    uploadedAt: r.retrievedAt.toISOString(),
    chunkCount: r._count.chunks,
    size: size.get(r.id) ?? 0,
    extracted: true,
    source: r.authority ?? "Uploaded via Developer Console",
  }));
}

async function handleDb(action: string, body: Record<string, unknown>): Promise<NextResponse | null> {
  if (action === "upload") {
    const category = String(body.category ?? "");
    const filename = String(body.filename ?? "").trim();
    const content = String(body.content ?? "");
    if (!RAG_CATEGORY[category] || !filename || content.trim().length < 60) {
      return NextResponse.json({ status: "error", error: "Choose a category, name the document and provide at least a paragraph of text." }, { status: 400 });
    }
    const title = filename.replace(/\.(txt|md|pdf)$/i, "").slice(0, 160);
    const slug = `${UPLOAD_PREFIX}${category}/${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
    const [ragCategory, corpus] = RAG_CATEGORY[category];
    const outcome = await ingestDoc(
      { slug, title, category: ragCategory, corpus, sourceType: "uploaded", authority: String(body.source ?? "Uploaded via Developer Console"), sections: toSections(content) },
      { embed: false },
    );
    if (outcome === "failed") {
      return NextResponse.json({ status: "error", error: "No readable text found to store." }, { status: 400 });
    }
    const embedded = await backfillEmbeddings(400).catch(() => 0);
    const doc = await db.knowledgeSource.findFirst({ where: { slug, status: "current" }, select: { id: true, _count: { select: { chunks: true } } } });
    const chunkCount = doc?._count.chunks ?? 0;
    const verb = outcome === "unchanged" ? "Already stored (same text)" : outcome === "updated" ? "Updated" : "Stored";
    return NextResponse.json({
      status: "success",
      data: {
        docId: doc?.id, filename: title, category, chunkCount, size: content.length, mirrored: false, localWrite: false,
        message: `${verb}: ${title} — ${chunkCount} passages in the DAK AI knowledge base` + (embedded ? ` · ${embedded} meaning-search vectors added` : ""),
      },
    });
  }
  if (action === "delete") {
    const docId = String(body.docId ?? "");
    const src = await db.knowledgeSource.findFirst({ where: { id: docId, sourceType: "uploaded" }, select: { slug: true } });
    if (!src) return NextResponse.json({ status: "error", error: "Document not found" }, { status: 404 });
    const { count } = await db.knowledgeSource.deleteMany({ where: { slug: src.slug } }); // all versions; chunks cascade
    return NextResponse.json({ status: "success", data: { deleted: docId, message: `Removed from the DAK AI knowledge base (${count} version(s)).` } });
  }
  if (action === "clear-all") {
    const { count } = await db.knowledgeSource.deleteMany({ where: { sourceType: "uploaded" } });
    return NextResponse.json({ status: "success", data: { removed: count, message: `Removed ${count} uploaded document version(s). Official pages, rate book and Academy notes are untouched.` } });
  }
  if (action === "reindex") {
    const filled = await backfillEmbeddings(400).catch(() => 0);
    const [docs, chunks] = await Promise.all([
      db.knowledgeSource.count({ where: { status: "current" } }),
      db.knowledgeChunk.count({ where: { source: { status: "current" } } }),
    ]);
    return NextResponse.json({ status: "success", data: { totalDocuments: docs, totalChunks: chunks, message: `Index checked — ${docs} current sources, ${chunks} passages, ${filled} new meaning-search vectors.` } });
  }
  if (action === "list") return NextResponse.json({ status: "success", data: await listUploaded() });
  if (action === "status") {
    const docs = await listUploaded();
    const [sources, chunks] = await Promise.all([
      db.knowledgeSource.count({ where: { status: "current" } }),
      db.knowledgeChunk.count({ where: { source: { status: "current" } } }),
    ]);
    return NextResponse.json({
      status: "success",
      data: {
        version: 2, lastUpdated: docs[0]?.uploadedAt ?? null,
        totalDocuments: docs.length, totalChunks: docs.reduce((n, d) => n + d.chunkCount, 0),
        categories: CATEGORIES,
        health: { writable: true, diskBytes: 0, diskPath: "PostgreSQL · knowledge_sources", dirExists: true, diskDocs: docs.length },
        mirror: { available: false, fileCount: 0, files: [], branch: "not used — PostgreSQL is the store" },
        knowledgeBase: { currentSources: sources, passages: chunks },
      },
    });
  }
  return null;
}

async function isAdminRequest(req: NextRequest): Promise<boolean> {
  const header = req.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) return false;
  return verifyToken(header.slice(7)) !== null;
}

export async function POST(req: NextRequest) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json({ status: "error", error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const { action } = body;
    if (isDatabaseConfigured()) {
      const res = await handleDb(String(action), body);
      if (res) return res;
    }

    /* ─── UPLOAD ─────────────────────────────────────────────────── */
    if (action === "upload") {
      const { category, filename, content, source } = body as {
        category: string;
        filename: string;
        content: string;
        source?: string;
      };

      if (!category || !filename || !content) {
        return NextResponse.json(
          { status: "error", error: "Missing required fields: category, filename, content" },
          { status: 400 }
        );
      }
      if (content.length < 60) {
        return NextResponse.json(
          { status: "error", error: "The extracted text is too short to ingest — check the extraction preview." },
          { status: 400 }
        );
      }

      const validCategories = CATEGORIES.map((c) => c.id);
      if (!validCategories.includes(category)) {
        return NextResponse.json(
          { status: "error", error: `Invalid category. Must be one of: ${validCategories.join(", ")}` },
          { status: 400 }
        );
      }

      const safeFilename = filename.replace(/[^a-zA-Z0-9._-]/g, "_");
      const baseName = safeFilename.replace(/\.[^.]+$/, "").slice(0, 80) || "manual";

      // 1) Local layer (fast path; may be read-only on serverless hosts)
      let localWrite = true;
      let chunkCount = 0;
      try {
        chunkCount = await writeDocFiles(category, baseName, content);
      } catch {
        localWrite = false;
      }

      // 2) Permanent mirror — survives serverless redeploys
      const mirrored = await mirrorPut(category, baseName, content);

      if (!localWrite && !mirrored) {
        return NextResponse.json(
          {
            status: "error",
            error:
              "The manual could not be stored: the server disk is not writable and the GitHub mirror is unreachable. Try again later.",
          },
          { status: 500 }
        );
      }

      // 3) Index (kept in sync; self-heals from disk when missing)
      const index = await loadIndex();
      const existingIdx = index.documents.findIndex(
        (d) => d.category === category && d.filename.replace(/\.[^.]+$/, "") === baseName
      );
      const doc = {
        id: `${category}-${baseName}-${Date.now()}`,
        filename: safeFilename.endsWith(".txt") ? safeFilename : `${safeFilename}`,
        category,
        uploadedAt: new Date().toISOString(),
        chunkCount: localWrite ? chunkCount : Math.max(1, Math.round(content.length / 400)),
        size: content.length,
        extracted: true,
        source: source || "Uploaded via Developer Console",
      };
      if (existingIdx >= 0) index.documents[existingIdx] = { ...index.documents[existingIdx], ...doc };
      else index.documents.push(doc);
      await saveIndex(index);

      return NextResponse.json({
        status: "success",
        data: {
          docId: doc.id,
          filename: safeFilename,
          category,
          chunkCount: doc.chunkCount,
          size: content.length,
          localWrite,
          mirrored,
          message: `Ingested ${doc.chunkCount} chunks into ${category}/${baseName}` +
            (mirrored ? " · mirrored to the permanent store" : "") +
            (!localWrite && mirrored ? " (server disk read-only — served from the mirror)" : ""),
        },
      });
    }

    /* ─── DELETE (index + files + mirror) ────────────────────────── */
    if (action === "delete") {
      const { docId } = body as { docId: string };
      const index = await loadIndex();
      const doc = index.documents.find((d) => d.id === docId);
      if (!doc) {
        return NextResponse.json({ status: "error", error: "Document not found" }, { status: 404 });
      }
      const baseName = doc.filename.replace(/\.[^.]+$/, "");
      // Files on disk (so a reindex cannot resurrect it)
      await deleteDocFiles(doc.category, baseName);
      // Permanent mirror copy
      const mirrorGone = await mirrorDelete(doc.category, baseName);
      // Index entry
      index.documents = index.documents.filter((d) => d.id !== docId);
      await saveIndex(index);
      return NextResponse.json({
        status: "success",
        data: { deleted: docId, mirrorRemoved: mirrorGone, message: "Document removed from the index, the server disk and the permanent mirror." },
      });
    }

    /* ─── CLEAR-ALL (wipe every uploaded manual) ─────────────────── */
    if (action === "clear-all") {
      const index = await loadIndex();
      const docs = index.documents.slice();
      // Remove every mirror copy (best-effort, sequential to be gentle on the API)
      let mirrorRemoved = 0;
      for (const doc of docs) {
        const baseName = doc.filename.replace(/\.[^.]+$/, "");
        if (await mirrorDelete(doc.category, baseName)) mirrorRemoved += 1;
      }
      await clearAllLocal();
      const fresh = await loadIndex(); // empty (disk is gone)
      await saveIndex(fresh);
      return NextResponse.json({
        status: "success",
        data: {
          removed: docs.length,
          mirrorRemoved,
          message: `Cleared ${docs.length} document(s) from the local store and ${mirrorRemoved} from the permanent mirror. The built-in knowledge bank is untouched.`,
        },
      });
    }

    /* ─── REINDEX (rebuild from disk) ────────────────────────────── */
    if (action === "reindex") {
      const docs = await scanFilesystemDocs();
      const index = await loadIndex();
      index.documents = docs;
      await saveIndex(index);
      return NextResponse.json({
        status: "success",
        data: {
          totalDocuments: index.totalDocuments,
          totalChunks: index.totalChunks,
          message: `Reindex complete — ${index.totalDocuments} docs, ${index.totalChunks} chunks on disk.`,
        },
      });
    }

    return NextResponse.json({ status: "error", error: `Unknown action: ${action}` }, { status: 400 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ status: "error", error: msg }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json({ status: "error", error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const action = searchParams.get("action") || "status";

  try {
    if (isDatabaseConfigured()) {
      const res = await handleDb(action, {});
      if (res) return res;
    }
    const index = await loadIndex();

    if (action === "status") {
      const [writable, diskBytes, mirror] = await Promise.all([
        checkWritable(),
        dirSizeBytes(),
        mirrorList(),
      ]);
      // Docs present on disk but missing from the index (e.g. files shipped
      // with a deploy) — surface the true count so the numbers never lie.
      const diskDocs = await scanFilesystemDocs();
      return NextResponse.json({
        status: "success",
        data: {
          version: index.version,
          lastUpdated: index.lastUpdated,
          totalDocuments: index.documents.length,
          totalChunks: index.totalChunks,
          categories: index.categories,
          health: {
            writable,
            diskBytes,
            diskPath: KNOWLEDGE_DIR,
            dirExists: existsSync(path.join(KNOWLEDGE_DIR)),
            diskDocs: diskDocs.length,
          },
          mirror: {
            available: mirror !== null,
            fileCount: mirror ? mirror.length : 0,
            files: mirror ? mirror.slice(0, 50).map((f) => `${f.category}/${f.base}`) : [],
            branch: "knowledge (private)",
          },
        },
      });
    }

    if (action === "list") {
      return NextResponse.json({ status: "success", data: index.documents });
    }

    return NextResponse.json({ status: "error", error: `Unknown action: ${action}` }, { status: 400 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ status: "error", error: msg }, { status: 500 });
  }
}
