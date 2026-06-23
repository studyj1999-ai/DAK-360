import { NextRequest, NextResponse } from "next/server";
import {
  pyqBank,
  studyTopics,
  mathFormulas,
  itGlossary,
  timelineEvents,
  generateMockTest,
  searchPyqs,
  getPyqsByCircle,
  getPyqsByTopic,
  getPyqStats,
  getPyqById,
  type ExamCircle,
  type PaperCode,
} from "@/data/examTutorData";

export const runtime = "nodejs";

/**
 * GET /api/exam-tutor
 *   ?action=stats                       — overview stats
 *   ?action=topics                      — list all study topics
 *   ?action=topic&id=<topicId>          — single topic with PYQs
 *   ?action=pyqs                        — all PYQs (lightweight)
 *   ?action=pyq&id=<pyqId>              — single PYQ
 *   ?action=search&q=<query>            — search PYQs
 *   ?action=circle&circle=Telangana     — PYQs by circle
 *   ?action=formulas                    — math formulas
 *   ?action=glossary                    — IT 2.0 glossary
 *   ?action=timeline                    — timeline events
 *
 * POST /api/exam-tutor
 *   { action: "mock-test", topicIds?: string[], count?: number }
 *     — generates a randomized mock test from the PYQ bank
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const action = searchParams.get("action") || "stats";

  try {
    switch (action) {
      case "stats":
        return NextResponse.json({ status: "success", data: getPyqStats() });

      case "topics":
        return NextResponse.json({
          status: "success",
          data: studyTopics.map((t) => ({
            id: t.id,
            paper: t.paper,
            topicName: t.topicName,
            source: t.source,
            keyPointsCount: t.keyPoints.length,
            rulesCount: t.importantRules.length,
            pyqCount: t.pyqIds.length,
          })),
        });

      case "topic": {
        const id = searchParams.get("id");
        if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
        const topic = studyTopics.find((t) => t.id === id);
        if (!topic) return NextResponse.json({ error: "Topic not found" }, { status: 404 });
        const pyqs = topic.pyqIds.map((pid) => getPyqById(pid)).filter(Boolean);
        return NextResponse.json({ status: "success", data: { topic, pyqs } });
      }

      case "pyqs":
        return NextResponse.json({
          status: "success",
          count: pyqBank.length,
          data: pyqBank,
        });

      case "pyq": {
        const id = searchParams.get("id");
        if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
        const pyq = getPyqById(id);
        if (!pyq) return NextResponse.json({ error: "PYQ not found" }, { status: 404 });
        return NextResponse.json({ status: "success", data: pyq });
      }

      case "search": {
        const q = searchParams.get("q") || "";
        const results = searchPyqs(q);
        return NextResponse.json({
          status: "success",
          count: results.length,
          query: q,
          data: results,
        });
      }

      case "circle": {
        const circle = searchParams.get("circle") as ExamCircle;
        if (!circle) return NextResponse.json({ error: "Missing circle" }, { status: 400 });
        const results = getPyqsByCircle(circle);
        return NextResponse.json({
          status: "success",
          circle,
          count: results.length,
          data: results,
        });
      }

      case "formulas":
        return NextResponse.json({ status: "success", data: mathFormulas });

      case "glossary":
        return NextResponse.json({ status: "success", data: itGlossary });

      case "timeline":
        return NextResponse.json({ status: "success", data: timelineEvents });

      default:
        return NextResponse.json({ error: `Unknown action: ${action}` }, { status: 400 });
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ status: "error", error: msg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action } = body;

    if (action === "mock-test") {
      const { topicIds, count = 10 } = body as { topicIds?: string[]; count?: number };
      const test = generateMockTest(topicIds, count);
      return NextResponse.json({
        status: "success",
        count: test.length,
        data: test,
      });
    }

    return NextResponse.json({ error: `Unknown action: ${action}` }, { status: 400 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ status: "error", error: msg }, { status: 500 });
  }
}
