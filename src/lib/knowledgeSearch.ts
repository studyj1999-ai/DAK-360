/**
 * DAK 360 — Knowledge Layer Search (shared library)
 * ------------------------------------------------------------------
 * The unified knowledge layer every AI feature queries:
 *
 *   1. Uploaded manuals (local knowledge/ store on disk)
 *   2. GitHub mirror of uploaded manuals (when the local disk is empty —
 *      e.g. a fresh serverless instance after a deploy)
 *   3. Built-in Exam Knowledge Bank (verified PYQs + study notes) — the
 *      permanent floor so results are never blank.
 *
 * Extracted from /api/knowledge/query so the DAK AI chat route can call
 * it IN-PROCESS (no self-HTTP round trip).
 */

import { searchKnowledgeStore, storeHasContent, extractTerms, cosineSimilarity } from "@/server/knowledge/store";
import { pyqBank, studyNotes } from "@/data/examKnowledgeBank";

export interface SearchResult {
  docId: string;
  category: string;
  filename: string;
  chunkId: number;
  text: string;
  score: number;
  source?: string;
}

export async function searchKnowledge(query: string, maxResults: number): Promise<SearchResult[]> {
  // 1 + 2: uploaded manuals (local disk, then the persistent mirror)
  if (await storeHasContent()) {
    const results = await searchKnowledgeStore(query, maxResults);
    if (results.length > 0) return results;
    // Store has content but nothing matched — the built-in bank may still
    // answer (e.g. an exam question while only PO Guide is uploaded).
    const builtin = searchBuiltinKnowledge(extractTerms(query), maxResults);
    return builtin.length > 0 ? builtin : results.slice(0, maxResults);
  }

  // 3: built-in knowledge bank
  return searchBuiltinKnowledge(extractTerms(query), maxResults);
}

/* Built-in corpus: the same verified Exam Knowledge Bank that powers DAK AI's
 * RAG layer. Every PYQ and study note becomes a searchable chunk. */
function searchBuiltinKnowledge(queryTerms: Record<string, number>, maxResults: number): SearchResult[] {
  const results: SearchResult[] = [];

  for (const pyq of pyqBank) {
    const text =
      `Q (${pyq.circle} ${pyq.year} · ${pyq.subject} · ${pyq.topic}): ${pyq.question}\n` +
      `Options: ${pyq.options.map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`).join(" | ")}\n` +
      `Answer: ${pyq.correctOptionLetter}. ${pyq.options[pyq.correctOptionIndex]}\n` +
      `Explanation: ${pyq.explanation}\nSource: ${pyq.source}`;
    const score = cosineSimilarity(queryTerms, extractTerms(`${pyq.question} ${pyq.topic} ${pyq.subject} ${pyq.explanation}`));
    if (score > 0.01) {
      results.push({ docId: `builtin-pyq-${pyq.id}`, category: "pyq", filename: pyq.id, chunkId: 0, text, score, source: "builtin" });
    }
  }

  for (const note of studyNotes) {
    const rulesText = note.rules.map((r) => `${r.ruleNumber} (${r.manual}): ${r.ruleText} — ${r.plainExplanation}`).join("\n");
    const text =
      `Study note — ${note.topic} (${note.subject}, ${note.paper}):\n${note.summary}\n` +
      `Key points: ${note.keyPoints.join("; ")}\n${rulesText}\n` +
      (note.memoryTrick ? `Memory trick: ${note.memoryTrick}\n` : "") +
      `One-minute revision: ${note.oneMinuteRevision}`;
    const score = cosineSimilarity(queryTerms, extractTerms(`${note.topic} ${note.subject} ${note.summary} ${note.keyPoints.join(" ")} ${rulesText}`));
    if (score > 0.01) {
      results.push({ docId: `builtin-note-${note.id}`, category: "study-note", filename: note.id, chunkId: 0, text, score, source: "builtin" });
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, maxResults);
}
