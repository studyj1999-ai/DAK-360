import { NextRequest, NextResponse } from "next/server";
import { liveWebSearch, fetchLiveIndiaPostData } from "@/lib/ai-fallback";

export const runtime = "nodejs";
export const maxDuration = 30;

/**
 * GET /api/knowledge/live?q=<query>&maxResults=<n>
 *   Live web search for India Post related data.
 *   Returns real-time results from the internet.
 *
 * POST /api/knowledge/live
 *   { query: "...", maxResults?: 4, indiaPostPrefix?: true }
 *   Returns formatted context + sources for AI integration.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";
  const maxResults = parseInt(searchParams.get("maxResults") || "5", 10);

  if (!q) {
    return NextResponse.json(
      { status: "error", message: "Query parameter 'q' is required" },
      { status: 400 }
    );
  }

  try {
    const results = await liveWebSearch(q, maxResults);
    return NextResponse.json({
      status: "success",
      query: q,
      count: results.length,
      results,
    });
  } catch (error) {
    console.error("[Live Search API] Error:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Live web search failed. ZAI_API_KEY may not be configured.",
        results: [],
      },
      { status: 200 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const { query, maxResults = 4, indiaPostPrefix = true } = await req.json();

    if (!query) {
      return NextResponse.json(
        { status: "error", message: "query is required" },
        { status: 400 }
      );
    }

    if (indiaPostPrefix) {
      const data = await fetchLiveIndiaPostData(query, maxResults);
      return NextResponse.json({
        status: "success",
        query,
        count: data.results.length,
        context: data.context,
        sources: data.sources,
        results: data.results,
      });
    } else {
      const results = await liveWebSearch(query, maxResults);
      return NextResponse.json({
        status: "success",
        query,
        count: results.length,
        results,
      });
    }
  } catch (error) {
    console.error("[Live Search API] POST Error:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Live web search failed.",
        results: [],
      },
      { status: 200 }
    );
  }
}
