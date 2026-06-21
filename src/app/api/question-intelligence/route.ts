import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 30;

/**
 * GET /api/question-intelligence
 * Returns aggregate Question Intelligence analytics:
 *  - matrix: per-exam avg scores + top question
 *  - circles: per-circle avg scores
 *  - topics: per-topic avg scores
 *  - logs: recent rescoring audit trail
 *  - topQuestions: top-N by combined intelligence score
 *  - stats: platform-wide intelligence stats
 *
 * Query params:
 *  - ?top=10         → number of top questions (default 10)
 *  - ?logs=10        → number of recent logs (default 10)
 *  - ?minImportance= → filter top questions by min importance
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const topN = parseInt(searchParams.get("top") || "10", 10);
    const logN = parseInt(searchParams.get("logs") || "10", 10);
    const minImportance = searchParams.get("minImportance")
      ? parseInt(searchParams.get("minImportance")!, 10)
      : undefined;

    // Lazy-load data (avoids importing heavy data module on every cold start)
    const {
      intelligenceMatrix,
      circleIntelligence,
      topicIntelligence,
      intelligenceLogs,
      getTopQuestionsByIntelligence,
      platformStats,
    } = await import("@/data/dakOSData");

    const topQuestions = minImportance
      ? getTopQuestionsByIntelligence(topN).filter((q) => q.importanceScore >= minImportance)
      : getTopQuestionsByIntelligence(topN);

    const logs = intelligenceLogs.slice(0, logN);

    return NextResponse.json({
      status: "success",
      data: {
        stats: {
          totalQuestions: platformStats.questions,
          questionsWithIntelligence: platformStats.questionsWithIntelligence,
          questionsWithSourceCircular: platformStats.questionsWithSourceCircular,
          avgDifficultyScore: platformStats.avgDifficultyScore,
          avgFrequencyScore: platformStats.avgFrequencyScore,
          avgImportanceScore: platformStats.avgImportanceScore,
          avgExamProbability: platformStats.avgExamProbability,
          highImportanceQuestions: platformStats.highImportanceQuestions,
          highFrequencyQuestions: platformStats.highFrequencyQuestions,
        },
        matrix: intelligenceMatrix,
        circles: circleIntelligence,
        topics: topicIntelligence,
        topQuestions: topQuestions.map((q) => ({
          id: q.id,
          question: q.question.slice(0, 120) + (q.question.length > 120 ? "..." : ""),
          subject: q.subject,
          topic: q.topic,
          examCodes: q.examCodes,
          circle: q.circle,
          year: q.year,
          difficulty: q.difficulty,
          difficultyScore: q.difficultyScore,
          frequencyScore: q.frequencyScore,
          importanceScore: q.importanceScore,
          examProbability: q.examProbability,
          lastScoredAt: q.lastScoredAt,
          scoringModel: q.scoringModel,
          sourceRuleId: q.sourceRuleId,
          sourceCircularNo: q.sourceCircularNo,
          referenceSource: q.referenceSource,
        })),
        logs: logs,
      },
    });
  } catch (error) {
    console.error("[Question Intelligence API] Error:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to fetch question intelligence analytics.",
      },
      { status: 500 }
    );
  }
}
