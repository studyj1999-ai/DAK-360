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
