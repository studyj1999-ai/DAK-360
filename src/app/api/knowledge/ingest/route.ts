import { NextRequest, NextResponse } from "next/server";
import { writeFile, readFile, mkdir, readdir, stat } from "fs/promises";
import { existsSync } from "fs";
import path from "path";
import { verifyToken } from "@/lib/auth";

export const runtime = "nodejs";
export const maxDuration = 120;

const KNOWLEDGE_DIR = path.join(process.cwd(), "knowledge");
const INDEX_PATH = path.join(KNOWLEDGE_DIR, "index.json");

interface KnowledgeDoc {
  id: string;
  filename: string;
  category: string;
  uploadedAt: string;
  chunkCount: number;
  size: number;
  extracted: boolean;
  source: string;
}

interface KnowledgeIndex {
  version: string;
  lastUpdated: string;
  totalDocuments: number;
  totalChunks: number;
  documents: KnowledgeDoc[];
  categories: Record<string, { count: number; description: string }>;
}

async function loadIndex(): Promise<KnowledgeIndex> {
  if (!existsSync(INDEX_PATH)) {
    return {
      version: "1.0.0",
      lastUpdated: new Date().toISOString(),
      totalDocuments: 0,
      totalChunks: 0,
      documents: [],
      categories: {
        "postal-guides": { count: 0, description: "PO Guide Part I & II" },
        manuals: { count: 0, description: "Postal Manual Vol II, III, V, VI Part III, VII" },
        circulars: { count: 0, description: "SB Orders, Directorate Orders" },
        rules: { count: 0, description: "FR-SR, PLI Rules, SB Manual rules" },
        examinations: { count: 0, description: "PYQ PDFs, syllabus, answer keys" },
        operations: { count: 0, description: "SOPs, mail operations" },
        business: { count: 0, description: "Product specs, scheme details" },
        "citizen-services": { count: 0, description: "Service guides, FAQ docs" },
        analytics: { count: 0, description: "Performance metrics, trend reports" },
        "knowledge-graph": { count: 0, description: "Graph node/edge definitions" },
      },
    };
  }
  const raw = await readFile(INDEX_PATH, "utf-8");
  return JSON.parse(raw);
}

async function saveIndex(index: KnowledgeIndex) {
  index.lastUpdated = new Date().toISOString();
  await writeFile(INDEX_PATH, JSON.stringify(index, null, 2), "utf-8");
}

function isAdminRequest(req: NextRequest): boolean {
  const header = req.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) return false;
  return verifyToken(header.slice(7)) !== null;
}

/**
 * POST /api/knowledge/ingest
 *   { action: "upload", category, filename, content, source? }
 *   { action: "reindex" }
 *   { action: "delete", docId }
 *
 * GET /api/knowledge/ingest
 *   ?action=status
 *   ?action=list
 */
export async function POST(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ status: "error", error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const { action } = body;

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

      const validCategories = [
        "postal-guides", "manuals", "circulars", "rules", "examinations",
        "operations", "business", "citizen-services", "analytics", "knowledge-graph",
      ];
      if (!validCategories.includes(category)) {
        return NextResponse.json(
          { status: "error", error: `Invalid category. Must be one of: ${validCategories.join(", ")}` },
          { status: 400 }
        );
      }

      const categoryDir = path.join(KNOWLEDGE_DIR, category);
      if (!existsSync(categoryDir)) {
        await mkdir(categoryDir, { recursive: true });
      }

      const safeFilename = filename.replace(/[^a-zA-Z0-9._-]/g, "_");
      const baseName = safeFilename.replace(/\.[^.]+$/, "");

      // Save full text
      const textPath = path.join(categoryDir, `${baseName}.txt`);
      await writeFile(textPath, content, "utf-8");

      // Chunk the text
      const chunks = chunkText(content, 500, 100);
      const chunksPath = path.join(categoryDir, `${baseName}.chunks.json`);
      await writeFile(chunksPath, JSON.stringify(chunks, null, 2), "utf-8");

      // Generate simple term-frequency embeddings
      const embeddings = chunks.map((chunk, i) => ({
        chunkId: i,
        text: chunk,
        terms: extractTerms(chunk),
      }));
      const embeddingsPath = path.join(categoryDir, `${baseName}.embeddings.json`);
      await writeFile(embeddingsPath, JSON.stringify(embeddings, null, 2), "utf-8");

      // Update index
      const index = await loadIndex();
      const docId = `${category}-${baseName}-${Date.now()}`;
      const doc: KnowledgeDoc = {
        id: docId,
        filename: safeFilename,
        category,
        uploadedAt: new Date().toISOString(),
        chunkCount: chunks.length,
        size: content.length,
        extracted: true,
        source: source || `Uploaded via Developer Console`,
      };
      index.documents.push(doc);
      index.totalDocuments = index.documents.length;
      index.totalChunks = index.documents.reduce((sum, d) => sum + d.chunkCount, 0);
      if (index.categories[category]) {
        index.categories[category].count = index.documents.filter((d) => d.category === category).length;
      }
      await saveIndex(index);

      return NextResponse.json({
        status: "success",
        data: {
          docId,
          filename: safeFilename,
          category,
          chunkCount: chunks.length,
          size: content.length,
          message: `Ingested ${chunks.length} chunks into ${category}/`,
        },
      });
    }

    if (action === "reindex") {
      const index = await loadIndex();
      index.documents = [];
      index.totalDocuments = 0;
      index.totalChunks = 0;

      for (const category of Object.keys(index.categories)) {
        const categoryDir = path.join(KNOWLEDGE_DIR, category);
        if (!existsSync(categoryDir)) continue;
        // Verify it's actually a directory (skip files like README.md)
        try {
          const s = await stat(categoryDir);
          if (!s.isDirectory()) continue;
        } catch { continue; }
        const files = await readdir(categoryDir);
        const txtFiles = files.filter((f) => f.endsWith(".txt"));
        for (const txtFile of txtFiles) {
          const baseName = txtFile.replace(/\.txt$/, "");
          const chunksPath = path.join(categoryDir, `${baseName}.chunks.json`);
          let chunkCount = 0;
          if (existsSync(chunksPath)) {
            try {
              const chunks = JSON.parse(await readFile(chunksPath, "utf-8"));
              chunkCount = Array.isArray(chunks) ? chunks.length : 0;
            } catch {}
          }
          const textPath = path.join(categoryDir, txtFile);
          const stats = await readFile(textPath);
          index.documents.push({
            id: `${category}-${baseName}`,
            filename: txtFile,
            category,
            uploadedAt: new Date().toISOString(),
            chunkCount,
            size: stats.length,
            extracted: true,
            source: "Filesystem reindex",
          });
        }
        index.categories[category].count = index.documents.filter((d) => d.category === category).length;
      }

      index.totalDocuments = index.documents.length;
      index.totalChunks = index.documents.reduce((sum, d) => sum + d.chunkCount, 0);
      await saveIndex(index);

      return NextResponse.json({
        status: "success",
        data: {
          totalDocuments: index.totalDocuments,
          totalChunks: index.totalChunks,
          message: "Reindex complete",
        },
      });
    }

    if (action === "delete") {
      const { docId } = body as { docId: string };
      const index = await loadIndex();
      const doc = index.documents.find((d) => d.id === docId);
      if (!doc) {
        return NextResponse.json({ status: "error", error: "Document not found" }, { status: 404 });
      }
      index.documents = index.documents.filter((d) => d.id !== docId);
      index.totalDocuments = index.documents.length;
      index.totalChunks = index.documents.reduce((sum, d) => sum + d.chunkCount, 0);
      if (index.categories[doc.category]) {
        index.categories[doc.category].count = index.documents.filter((d) => d.category === doc.category).length;
      }
      await saveIndex(index);
      return NextResponse.json({ status: "success", message: "Document removed from index" });
    }

    return NextResponse.json({ status: "error", error: `Unknown action: ${action}` }, { status: 400 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ status: "error", error: msg }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ status: "error", error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const action = searchParams.get("action") || "status";

  try {
    const index = await loadIndex();

    if (action === "status") {
      return NextResponse.json({
        status: "success",
        data: {
          version: index.version,
          lastUpdated: index.lastUpdated,
          totalDocuments: index.totalDocuments,
          totalChunks: index.totalChunks,
          categories: index.categories,
        },
      });
    }

    if (action === "list") {
      return NextResponse.json({
        status: "success",
        data: index.documents,
      });
    }

    return NextResponse.json({ status: "error", error: `Unknown action: ${action}` }, { status: 400 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ status: "error", error: msg }, { status: 500 });
  }
}

function chunkText(text: string, chunkSize: number = 500, overlap: number = 100): string[] {
  const chunks: string[] = [];
  let start = 0;
  while (start < text.length) {
    const end = Math.min(start + chunkSize, text.length);
    const chunk = text.slice(start, end).trim();
    if (chunk.length > 50) chunks.push(chunk);
    start += chunkSize - overlap;
    if (start >= text.length) break;
  }
  return chunks;
}

function extractTerms(text: string): Record<string, number> {
  const terms: Record<string, number> = {};
  const words = text.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2);
  for (const w of words) {
    terms[w] = (terms[w] || 0) + 1;
  }
  return terms;
}
