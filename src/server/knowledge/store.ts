/**
 * DAK 360 — Knowledge Store (server runtime layer)
 * ------------------------------------------------------------------
 * The persistence + retrieval engine behind the Developer Console's
 * Knowledge Upload panel and every AI feature's RAG layer.
 *
 * Two layers, one promise ("manuals survive anything"):
 *
 *   1. LOCAL  — <root>/knowledge/<category>/<base>.{txt,chunks.json,
 *               embeddings.json} + index.json. Fast path; writable on
 *               the dev box, read-only on some serverless hosts.
 *   2. MIRROR — the same full texts pushed to a private GitHub branch
 *               via the Contents API, so a serverless redeploy (which
 *               wipes the local disk) never loses an uploaded manual.
 *               Configured through env vars; every mirror call is a
 *               graceful no-op when the env is absent, so the store
 *               works fully local-only too.
 *
 * Search: term-frequency cosine similarity over chunk embeddings —
 * the same scoring the built-in Exam Knowledge Bank uses, so results
 * feel consistent whichever layer answers.
 *
 * NOTE: this file lives in src/server/knowledge/ (SOURCE code, always
 * committed). The runtime DATA directory is <root>/knowledge/ and is
 * gitignored via the root-anchored "/knowledge/" pattern — the old
 * unanchored "knowledge/" pattern once swallowed this very file, which
 * is why it is reconstructed here.
 */

import { promises as fs } from "fs";
import { existsSync } from "fs";
import path from "path";

// ============================================================================
// LAYOUT & CATEGORIES
// ============================================================================

/** Root of the local runtime data store (NOT the source directory). */
export const KNOWLEDGE_DIR = path.join(process.cwd(), "knowledge");
const INDEX_PATH = path.join(KNOWLEDGE_DIR, "index.json");

export interface KnowledgeCategory {
  id: string;
  label: string;
  description: string;
}

/** The ten shelves, matching the Developer Console's category picker. */
export const CATEGORIES: KnowledgeCategory[] = [
  { id: "postal-guides", label: "Postal Guides", description: "PO Guide Part I & II" },
  { id: "manuals", label: "Manuals", description: "Postal Manual Vol II, III, V, VI Part III, VII" },
  { id: "circulars", label: "Circulars", description: "SB Orders, Directorate Orders" },
  { id: "rules", label: "Rules", description: "FR-SR, PLI Rules, SB Manual rules" },
  { id: "examinations", label: "Examinations", description: "PYQ PDFs, syllabus, answer keys" },
  { id: "operations", label: "Operations", description: "SOPs, mail operations" },
  { id: "business", label: "Business", description: "Product specs, scheme details" },
  { id: "citizen-services", label: "Citizen Services", description: "Service guides, FAQ docs" },
  { id: "analytics", label: "Analytics", description: "Performance metrics, trend reports" },
  { id: "knowledge-graph", label: "Knowledge Graph", description: "Graph node/edge definitions" },
];

// ============================================================================
// TYPES
// ============================================================================

export interface KnowledgeDoc {
  id: string;
  filename: string;
  category: string;
  uploadedAt: string;
  chunkCount: number;
  size: number;
  extracted: boolean;
  source: string;
}

export interface KnowledgeIndex {
  version: string;
  lastUpdated: string;
  totalDocuments: number;
  totalChunks: number;
  documents: KnowledgeDoc[];
  categories: Record<string, { count: number; description: string }>;
}

export interface ChunkEmbedding {
  chunkId: number;
  text: string;
  terms: Record<string, number>;
}

export interface StoreSearchResult {
  docId: string;
  category: string;
  filename: string;
  chunkId: number;
  text: string;
  score: number;
  source?: string;
}

// ============================================================================
// TERM MATH (shared with the built-in bank's scoring)
// ============================================================================

export function extractTerms(text: string): Record<string, number> {
  const terms: Record<string, number> = {};
  const words = text.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2);
  for (const w of words) {
    terms[w] = (terms[w] || 0) + 1;
  }
  return terms;
}

export function cosineSimilarity(a: Record<string, number>, b: Record<string, number>): number {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  for (const term in a) {
    normA += a[term] * a[term];
    if (term in b) dotProduct += a[term] * b[term];
  }
  for (const term in b) {
    normB += b[term] * b[term];
  }
  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

/** Sliding-window chunker: ~500 chars with 100-char overlap. */
export function chunkText(text: string, chunkSize = 500, overlap = 100): string[] {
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

// ============================================================================
// INDEX
// ============================================================================

function emptyIndex(): KnowledgeIndex {
  const categories: KnowledgeIndex["categories"] = {};
  for (const c of CATEGORIES) categories[c.id] = { count: 0, description: c.description };
  return {
    version: "1.1.0",
    lastUpdated: new Date().toISOString(),
    totalDocuments: 0,
    totalChunks: 0,
    documents: [],
    categories,
  };
}

/** Read the index; a missing/corrupt file self-heals to a fresh one. */
export async function loadIndex(): Promise<KnowledgeIndex> {
  if (!existsSync(INDEX_PATH)) return emptyIndex();
  try {
    const raw = await fs.readFile(INDEX_PATH, "utf-8");
    const parsed = JSON.parse(raw) as KnowledgeIndex;
    // Self-heal older indexes that lack category metadata.
    if (!parsed.categories || typeof parsed.categories !== "object") {
      parsed.categories = emptyIndex().categories;
    }
    return parsed;
  } catch {
    return emptyIndex();
  }
}

/** Persist the index, recomputing the rollups so they can never drift. */
export async function saveIndex(index: KnowledgeIndex): Promise<void> {
  index.lastUpdated = new Date().toISOString();
  index.totalDocuments = index.documents.length;
  index.totalChunks = index.documents.reduce((sum, d) => sum + d.chunkCount, 0);
  for (const cat of Object.keys(index.categories)) {
    index.categories[cat].count = index.documents.filter((d) => d.category === cat).length;
  }
  await fs.mkdir(KNOWLEDGE_DIR, { recursive: true });
  await fs.writeFile(INDEX_PATH, JSON.stringify(index, null, 2), "utf-8");
}

// ============================================================================
// LOCAL DISK LAYER
// ============================================================================

/** Write one document's full text + chunks + embeddings. Returns chunk count.
 *  Throws when the disk is not writable (the route catches and degrades). */
export async function writeDocFiles(category: string, baseName: string, content: string): Promise<number> {
  const categoryDir = path.join(KNOWLEDGE_DIR, category);
  await fs.mkdir(categoryDir, { recursive: true });

  await fs.writeFile(path.join(categoryDir, `${baseName}.txt`), content, "utf-8");

  const chunks = chunkText(content);
  await fs.writeFile(path.join(categoryDir, `${baseName}.chunks.json`), JSON.stringify(chunks, null, 2), "utf-8");

  const embeddings: ChunkEmbedding[] = chunks.map((chunk, i) => ({
    chunkId: i,
    text: chunk,
    terms: extractTerms(chunk),
  }));
  await fs.writeFile(
    path.join(categoryDir, `${baseName}.embeddings.json`),
    JSON.stringify(embeddings, null, 2),
    "utf-8"
  );
  return chunks.length;
}

/** Remove one document's local files (so a reindex can't resurrect it). */
export async function deleteDocFiles(category: string, baseName: string): Promise<void> {
  const categoryDir = path.join(KNOWLEDGE_DIR, category);
  await Promise.all(
    [`${baseName}.txt`, `${baseName}.chunks.json`, `${baseName}.embeddings.json`].map((f) =>
      fs.rm(path.join(categoryDir, f), { force: true })
    )
  );
}

/** Wipe the whole local store (index included). The mirror is handled
 *  separately by the route so "clear-all" can report both counts. */
export async function clearAllLocal(): Promise<void> {
  if (!existsSync(KNOWLEDGE_DIR)) return;
  await fs.rm(KNOWLEDGE_DIR, { recursive: true, force: true });
}

/** Rebuild document entries from whatever actually sits on disk. */
export async function scanFilesystemDocs(): Promise<KnowledgeDoc[]> {
  const docs: KnowledgeDoc[] = [];
  if (!existsSync(KNOWLEDGE_DIR)) return docs;

  let categoryDirs: string[] = [];
  try {
    categoryDirs = (await fs.readdir(KNOWLEDGE_DIR)).filter(
      (entry) => entry !== "index.json" && !entry.startsWith(".")
    );
  } catch {
    return docs;
  }

  for (const category of categoryDirs) {
    const categoryDir = path.join(KNOWLEDGE_DIR, category);
    try {
      const s = await fs.stat(categoryDir);
      if (!s.isDirectory()) continue;
    } catch {
      continue;
    }
    let files: string[] = [];
    try {
      files = await fs.readdir(categoryDir);
    } catch {
      continue;
    }
    for (const txtFile of files.filter((f) => f.endsWith(".txt"))) {
      const baseName = txtFile.replace(/\.txt$/, "");
      let chunkCount = 0;
      const chunksPath = path.join(categoryDir, `${baseName}.chunks.json`);
      if (existsSync(chunksPath)) {
        try {
          const chunks = JSON.parse(await fs.readFile(chunksPath, "utf-8")) as unknown;
          chunkCount = Array.isArray(chunks) ? chunks.length : 0;
        } catch {
          chunkCount = 0;
        }
      }
      const size = (await fs.stat(path.join(categoryDir, txtFile))).size;
      docs.push({
        id: `${category}-${baseName}`,
        filename: txtFile,
        category,
        uploadedAt: new Date().toISOString(),
        chunkCount,
        size,
        extracted: true,
        source: "Filesystem reindex",
      });
    }
  }
  return docs;
}

/** True when the store directory can hold a file. */
export async function checkWritable(): Promise<boolean> {
  try {
    await fs.mkdir(KNOWLEDGE_DIR, { recursive: true });
    const probe = path.join(KNOWLEDGE_DIR, ".writable-probe");
    await fs.writeFile(probe, "ok", "utf-8");
    await fs.rm(probe, { force: true });
    return true;
  } catch {
    return false;
  }
}

/** Recursive byte size of the local store (0 when absent). */
export async function dirSizeBytes(): Promise<number> {
  async function walk(dir: string): Promise<number> {
    if (!existsSync(dir)) return 0;
    let total = 0;
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) total += await walk(p);
      else total += (await fs.stat(p)).size;
    }
    return total;
  }
  return walk(KNOWLEDGE_DIR);
}

// ============================================================================
// GITHUB MIRROR LAYER (optional — env-configured, graceful when absent)
// ============================================================================

const MIRROR_TOKEN = process.env.KNOWLEDGE_MIRROR_TOKEN || process.env.GITHUB_TOKEN || "";
const MIRROR_REPO = process.env.KNOWLEDGE_MIRROR_REPO || "";
const MIRROR_BRANCH = process.env.KNOWLEDGE_MIRROR_BRANCH || "knowledge";
const MIRROR_ROOT = "knowledge"; // path prefix inside the branch

function mirrorConfigured(): boolean {
  return MIRROR_TOKEN.length > 0 && MIRROR_REPO.length > 0 && /^[^/]+\/[^/]+$/.test(MIRROR_REPO);
}

function mirrorHeaders(): Record<string, string> {
  return {
    Authorization: `Bearer ${MIRROR_TOKEN}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "dak360-knowledge-mirror",
  };
}

function mirrorPath(category: string, baseName: string): string {
  return `${MIRROR_ROOT}/${category}/${encodeURIComponent(baseName)}.txt`;
}

/** Put (create or update) a manual's full text on the mirror branch. */
export async function mirrorPut(category: string, baseName: string, content: string): Promise<boolean> {
  if (!mirrorConfigured()) return false;
  const url = `https://api.github.com/repos/${MIRROR_REPO}/contents/${mirrorPath(category, baseName)}`;
  try {
    // Existing file? Contents API updates need its blob sha.
    let sha: string | undefined;
    const head = await fetch(`${url}?ref=${MIRROR_BRANCH}`, {
      headers: mirrorHeaders(),
      cache: "no-store",
    });
    if (head.ok) {
      const info = (await head.json()) as { sha?: string };
      sha = info.sha;
    }

    const put = await fetch(url, {
      method: "PUT",
      headers: { ...mirrorHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `knowledge: ${category}/${baseName}`,
        content: Buffer.from(content, "utf-8").toString("base64"),
        branch: MIRROR_BRANCH,
        ...(sha ? { sha } : {}),
      }),
    });
    return put.ok;
  } catch {
    return false;
  }
}

/** Delete a manual's mirror copy (needs the blob sha). */
export async function mirrorDelete(category: string, baseName: string): Promise<boolean> {
  if (!mirrorConfigured()) return false;
  const url = `https://api.github.com/repos/${MIRROR_REPO}/contents/${mirrorPath(category, baseName)}`;
  try {
    const head = await fetch(`${url}?ref=${MIRROR_BRANCH}`, {
      headers: mirrorHeaders(),
      cache: "no-store",
    });
    if (!head.ok) return head.status === 404; // already gone counts as done
    const info = (await head.json()) as { sha?: string };
    if (!info.sha) return false;

    const del = await fetch(url, {
      method: "DELETE",
      headers: { ...mirrorHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `knowledge: remove ${category}/${baseName}`,
        sha: info.sha,
        branch: MIRROR_BRANCH,
      }),
    });
    return del.ok;
  } catch {
    return false;
  }
}

export interface MirrorFile {
  category: string;
  base: string;
}

/** List every mirrored manual, or null when the mirror is not
 *  configured/reachable (the console shows "mirror unavailable"). */
export async function mirrorList(): Promise<MirrorFile[] | null> {
  if (!mirrorConfigured()) return null;
  try {
    const res = await fetch(
      `https://api.github.com/repos/${MIRROR_REPO}/git/trees/${MIRROR_BRANCH}?recursive=1`,
      { headers: mirrorHeaders(), cache: "no-store" }
    );
    if (!res.ok) return null;
    const tree = (await res.json()) as { tree?: { path: string; type: string }[] };
    const files: MirrorFile[] = [];
    for (const node of tree.tree ?? []) {
      if (node.type !== "blob") continue;
      const rel = node.path.replace(/^\/+/, "");
      if (!rel.startsWith(`${MIRROR_ROOT}/`)) continue;
      const parts = rel.slice(MIRROR_ROOT.length + 1).split("/");
      if (parts.length !== 2 || !parts[1].endsWith(".txt")) continue;
      files.push({ category: parts[0], base: decodeURIComponent(parts[1].replace(/\.txt$/, "")) });
    }
    return files;
  } catch {
    return null;
  }
}

/** Fetch one mirrored manual's raw text (null when unavailable). */
async function mirrorGetText(category: string, baseName: string): Promise<string | null> {
  if (!mirrorConfigured()) return null;
  try {
    const res = await fetch(
      `https://api.github.com/repos/${MIRROR_REPO}/contents/${mirrorPath(category, baseName)}?ref=${MIRROR_BRANCH}`,
      { headers: { ...mirrorHeaders(), Accept: "application/vnd.github.raw" }, cache: "no-store" }
    );
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}

// ============================================================================
// SEARCH — local embeddings first, mirror texts when local disk is empty
// ============================================================================

async function localEmbeddingFiles(): Promise<{ category: string; file: string }[]> {
  const out: { category: string; file: string }[] = [];
  if (!existsSync(KNOWLEDGE_DIR)) return out;
  let entries: string[] = [];
  try {
    entries = await fs.readdir(KNOWLEDGE_DIR);
  } catch {
    return out;
  }
  for (const category of entries) {
    const categoryDir = path.join(KNOWLEDGE_DIR, category);
    try {
      if (!(await fs.stat(categoryDir)).isDirectory()) continue;
      for (const f of await fs.readdir(categoryDir)) {
        if (f.endsWith(".embeddings.json")) out.push({ category, file: f });
      }
    } catch {
      continue;
    }
  }
  return out;
}

/** True when either layer has content (so search should run at all). */
export async function storeHasContent(): Promise<boolean> {
  const local = await localEmbeddingFiles();
  if (local.length > 0) return true;
  const mirror = await mirrorList();
  return !!mirror && mirror.length > 0;
}

/** Cosine-similarity search across every chunk in the store. */
export async function searchKnowledgeStore(query: string, maxResults: number): Promise<StoreSearchResult[]> {
  const queryTerms = extractTerms(query);
  const results: StoreSearchResult[] = [];

  // Layer 1 — local disk embeddings.
  const localFiles = await localEmbeddingFiles();
  for (const { category, file } of localFiles) {
    try {
      const embeddings = JSON.parse(
        await fs.readFile(path.join(KNOWLEDGE_DIR, category, file), "utf-8")
      ) as ChunkEmbedding[];
      const baseName = file.replace(/\.embeddings\.json$/, "");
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
            source: "uploaded",
          });
        }
      }
    } catch {
      continue;
    }
  }
  if (results.length > 0) {
    results.sort((a, b) => b.score - a.score);
    return results.slice(0, maxResults);
  }

  // Layer 2 — mirror texts (fresh serverless instance: local disk empty).
  const mirror = await mirrorList();
  if (mirror) {
    for (const doc of mirror.slice(0, 40)) {
      const text = await mirrorGetText(doc.category, doc.base);
      if (!text) continue;
      for (const [i, chunk] of chunkText(text).entries()) {
        const score = cosineSimilarity(queryTerms, extractTerms(chunk));
        if (score > 0.01) {
          results.push({
            docId: `${doc.category}-${doc.base}`,
            category: doc.category,
            filename: doc.base,
            chunkId: i,
            text: chunk,
            score,
            source: "mirror",
          });
        }
      }
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, maxResults);
}
