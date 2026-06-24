import { NextRequest, NextResponse } from "next/server";
import { readFile, readdir, stat } from "fs/promises";
import { existsSync } from "fs";
import path from "path";

export const runtime = "nodejs";

const KNOWLEDGE_DIR = path.join(process.cwd(), "knowledge");

interface ChunkEmbedding {
  chunkId: number;
  text: string;
  terms: Record<string, number>;
}

interface SearchResult {
  docId: string;
  category: string;
  filename: string;
  chunkId: number;
  text: string;
  score: number;
}

/**
 * POST /api/knowledge/query
 *   { query: string, maxResults?: number }
 *
 * Searches all knowledge chunks using term-frequency cosine similarity.
 * Returns top N matching chunks across all categories.
 *
 * This is the unified knowledge layer that DAK AI queries BEFORE falling back
 * to external AI providers. Knowledge is shared across all modes.
 */
export async function POST(req: NextRequest) {
  try {
    const { query, maxResults = 5 } = await req.json();

    if (!query || typeof query !== "string") {
      return NextResponse.json(
        { status: "error", error: "Query string is required" },
        { status: 400 }
      );
    }

    const results = await searchKnowledge(query, maxResults);

    return NextResponse.json({
      status: "success",
      query,
      count: results.length,
      data: results,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ status: "error", error: msg }, { status: 500 });
  }
}

async function searchKnowledge(query: string, maxResults: number): Promise<SearchResult[]> {
  const queryTerms = extractTerms(query);
  const results: SearchResult[] = [];

  if (!existsSync(KNOWLEDGE_DIR)) return results;

  const allEntries = await readdir(KNOWLEDGE_DIR);
  // Filter to only directories (skip README.md, index.json, etc.)
  const categories: string[] = [];
  for (const entry of allEntries) {
    const entryPath = path.join(KNOWLEDGE_DIR, entry);
    try {
      const s = await stat(entryPath);
      if (s.isDirectory()) categories.push(entry);
    } catch {}
  }

  for (const category of categories) {
    const categoryDir = path.join(KNOWLEDGE_DIR, category);
    if (!existsSync(categoryDir)) continue;
    const files = await readdir(categoryDir);
    const embeddingFiles = files.filter((f) => f.endsWith(".embeddings.json"));

    for (const embFile of embeddingFiles) {
      const embPath = path.join(categoryDir, embFile);
      try {
        const raw = await readFile(embPath, "utf-8");
        const embeddings: ChunkEmbedding[] = JSON.parse(raw);
        const baseName = embFile.replace(/\.embeddings\.json$/, "");

        for (const emb of embeddings) {
          const score = cosineSimilarity(queryTerms, emb.terms);
          if (score > 0.01) {
            results.push({
              docId: `${category}-${baseName}`,
              category,
              filename: baseName,
              chunkId: emb.chunkId,
              text: emb.text,
              score,
            });
          }
        }
      } catch {}
    }
  }

  // Sort by score descending, take top N
  results.sort((a, b) => b.score - a.score);
  return results.slice(0, maxResults);
}

function extractTerms(text: string): Record<string, number> {
  const terms: Record<string, number> = {};
  const words = text.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2);
  for (const w of words) {
    terms[w] = (terms[w] || 0) + 1;
  }
  return terms;
}

function cosineSimilarity(a: Record<string, number>, b: Record<string, number>): number {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (const term in a) {
    normA += a[term] * a[term];
    if (term in b) {
      dotProduct += a[term] * b[term];
    }
  }
  for (const term in b) {
    normB += b[term] * b[term];
  }

  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}
