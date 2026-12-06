/* ═══════════════════════════════════════════════════════════════════
 * Embeddings (meaning-based search) — optional layer.
 *
 * Uses Google Gemini embeddings when GEMINI_API_KEY is set (server-only).
 * Without a key every function returns null and search runs on Postgres
 * full-text ranking alone — nothing breaks, it is just less clever with
 * paraphrased questions.
 * ═══════════════════════════════════════════════════════════════════ */

export const EMBEDDING_DIM = 768;
const MODEL = process.env.GEMINI_EMBED_MODEL?.trim() || "gemini-embedding-001";
const BASE = "https://generativelanguage.googleapis.com/v1beta/models";

export function embeddingsEnabled(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

type TaskType = "RETRIEVAL_DOCUMENT" | "RETRIEVAL_QUERY";

/** Embed up to 100 texts per call. Returns null when disabled or failing. */
export async function embedBatch(texts: string[], taskType: TaskType): Promise<number[][] | null> {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || texts.length === 0) return null;
  const out: number[][] = [];
  for (let i = 0; i < texts.length; i += 100) {
    const slice = texts.slice(i, i + 100);
    const res = await fetch(`${BASE}/${MODEL}:batchEmbedContents`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        requests: slice.map((t) => ({
          model: `models/${MODEL}`,
          content: { parts: [{ text: t.slice(0, 8000) }] },
          taskType,
          outputDimensionality: EMBEDDING_DIM,
        })),
      }),
      signal: AbortSignal.timeout(30_000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { embeddings?: { values: number[] }[] };
    if (!data.embeddings || data.embeddings.length !== slice.length) return null;
    out.push(...data.embeddings.map((e) => normalize(e.values)));
  }
  return out;
}

export async function embedQuery(text: string): Promise<number[] | null> {
  const r = await embedBatch([text], "RETRIEVAL_QUERY");
  return r?.[0] ?? null;
}

/** Truncated Gemini vectors must be re-normalised for cosine search. */
function normalize(v: number[]): number[] {
  const n = Math.sqrt(v.reduce((s, x) => s + x * x, 0)) || 1;
  return v.map((x) => x / n);
}

export function toVectorLiteral(v: number[]): string {
  return `[${v.map((x) => Number(x.toFixed(6))).join(",")}]`;
}
