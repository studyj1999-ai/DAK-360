import { NextRequest, NextResponse } from "next/server";
import { searchKnowledge } from "@/lib/knowledgeSearch";

export const runtime = "nodejs";

/**
 * POST /api/knowledge/query
 *   { query: string, maxResults?: number }
 *
 * Searches all knowledge chunks using term-frequency cosine similarity.
 * Returns top N matching chunks across all categories.
 *
 * This is the unified knowledge layer that DAK AI queries BEFORE falling back
 * to external AI providers. Knowledge is shared across all modes.
 *
 * The search implementation lives in src/lib/knowledgeSearch.ts so the
 * /api/study-assistant route can call it in-process (no self-HTTP round
 * trip). If the uploaded-documents store (knowledge/) is empty — the default
 * until an admin uploads PDFs — the search falls back to the built-in Exam
 * Knowledge Bank (verified PYQs + study notes) so results are never blank.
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
