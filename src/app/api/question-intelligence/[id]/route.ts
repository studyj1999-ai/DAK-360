import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 15;

/**
 * GET /api/question-intelligence/[id]
 * Returns the full intelligence profile for a single question,
 * including: current scores, scoring metadata, source rule, source circular,
 * similar questions, and rescoring history (logs).
 *
 * Path param: id = question ID (e.g., "DAK-Q-2025-0001")
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: questionId } = await params;

    if (!questionId) {
      return NextResponse.json(
        { status: "error", message: "Question ID is required" },
        { status: 400 }
      );
    }

    const { questions, intelligenceLogs, rules, circulars } = await import(
      "@/data/dakOSData"
    );

    const question = questions.find((q) => q.id === questionId);
    if (!question) {
      return NextResponse.json(
        { status: "error", message: `Question ${questionId} not found` },
        { status: 404 }
      );
    }

    // Find source rule
    const sourceRule = question.sourceRuleId
      ? rules.find((r) => r.id === question.sourceRuleId)
      : null;

    // Find source circular
    const sourceCircular = question.sourceCircularId
      ? circulars.find((c) => c.id === question.sourceCircularId)
      : null;

    // Find similar questions
    const similarQuestions = question.similarQuestionIds
      .map((sid) => questions.find((q) => q.id === sid))
      .filter(Boolean);

    // Find rescoring logs for this question
    const logs = intelligenceLogs.filter((l) => l.questionId === questionId);

    return NextResponse.json({
      status: "success",
      data: {
        question: {
          id: question.id,
          question: question.question,
          questionType: question.questionType,
          options: question.options,
          correctAnswer: question.correctAnswer,
          explanation: question.explanation,
          referenceSource: question.referenceSource,
          subject: question.subject,
          topic: question.topic,
          examCodes: question.examCodes,
          circle: question.circle,
          year: question.year,
          difficulty: question.difficulty,
          tags: question.tags,
        },
        intelligence: {
          difficultyScore: question.difficultyScore,
          frequencyScore: question.frequencyScore,
          importanceScore: question.importanceScore,
          examProbability: question.examProbability,
          lastScoredAt: question.lastScoredAt,
          scoringModel: question.scoringModel,
          scoringVersion: question.scoringVersion,
          combinedScore: Math.round(
            (question.importanceScore +
              question.frequencyScore +
              question.examProbability) /
              3
          ),
        },
        sourceRule: sourceRule
          ? {
              id: sourceRule.id,
              ruleNumber: sourceRule.ruleNumber,
              title: sourceRule.title,
              manualCode: sourceRule.manualCode,
              summary: sourceRule.summary,
            }
          : null,
        sourceCircular: sourceCircular
          ? {
              id: sourceCircular.id,
              circularNo: sourceCircular.circularNo,
              title: sourceCircular.title,
              issueDate: sourceCircular.issueDate,
              category: sourceCircular.category,
              summary: sourceCircular.summary,
            }
          : question.sourceCircularNo
          ? { circularNo: question.sourceCircularNo }
          : null,
        similarQuestions: similarQuestions.map((sq) => ({
          id: sq!.id,
          question: sq!.question.slice(0, 100) + "...",
          importanceScore: sq!.importanceScore,
          topic: sq!.topic,
        })),
        rescoringHistory: logs,
      },
    });
  } catch (error) {
    console.error("[Question Intelligence Detail API] Error:", error);
    return NextResponse.json(
      { status: "error", message: "Failed to fetch question intelligence profile" },
      { status: 500 }
    );
  }
}
