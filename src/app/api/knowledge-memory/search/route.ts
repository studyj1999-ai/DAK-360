import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs";
export const maxDuration = 15;

/**
 * GET /api/knowledge-memory/search?q=registration+procedure&limit=5
 * Searches the knowledge memory for relevant content.
 * Used by DAK Assistant (AI agent) for RAG-style retrieval.
 *
 * Query params:
 *  - q: search query (required)
 *  - limit: max results (default 5)
 *  - sourceType: filter by source (manual, notes, circular, question, guide)
 *  - examCode: filter by exam code
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q") || "";
    const limit = parseInt(searchParams.get("limit") || "5", 10);
    const sourceType = searchParams.get("sourceType");
    const examCode = searchParams.get("examCode");

    if (!query) {
      return NextResponse.json({
        success: false,
        message: "Query parameter 'q' is required",
      }, { status: 400 });
    }

    // Build where clause — search in content, topic, chapter, summary
    const where: any = {
      OR: [
        { content: { contains: query } },
        { topic: { contains: query } },
        { chapter: { contains: query } },
        { summary: { contains: query } },
        { keyPoints: { contains: query } },
      ],
    };

    if (sourceType) {
      where.sourceType = sourceType;
    }

    if (examCode) {
      where.examCodes = { contains: examCode };
    }

    const results = await db.knowledgeMemory.findMany({
      where,
      take: limit,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        manual: true,
        chapter: true,
        topic: true,
        ruleNumber: true,
        content: true,
        summary: true,
        keyPoints: true,
        examCodes: true,
        difficulty: true,
        sourceType: true,
        tags: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        query,
        resultsCount: results.length,
        results: results.map((r) => ({
          ...r,
          keyPoints: r.keyPoints ? JSON.parse(r.keyPoints) : [],
          examCodes: r.examCodes ? JSON.parse(r.examCodes) : [],
          tags: r.tags ? JSON.parse(r.tags) : [],
        })),
      },
    });
  } catch (error: any) {
    console.error("[Knowledge Memory Search API] Error:", error);
    return NextResponse.json({
      success: false,
      message: error.message,
    }, { status: 500 });
  }
}
