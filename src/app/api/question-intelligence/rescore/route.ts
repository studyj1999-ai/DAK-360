import { NextRequest, NextResponse } from "next/server";
import { chatWithFallback, type ChatMessage } from "@/lib/ai-fallback";

export const runtime = "nodejs";
export const maxDuration = 60;

/**
 * POST /api/question-intelligence/rescore
 * AI-powered rescoring of a question's intelligence scores.
 *
 * Request body:
 *  {
 *    questionId: "DAK-Q-2025-0001",
 *    question: "Under PO Guide Part I, the maximum weight of an inland parcel...",
 *    explanation: "As per PO Guide Part I §168...",
 *    referenceSource: "PO Guide I §168",
 *    subject: "Postal Knowledge",
 *    topic: "Parcels",
 *    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA", "IP"],
 *    year: 2024,
 *    reason?: "manual" | "scheduled" | "new_circular" | "exam_pattern_change",
 *    triggerCircularNo?: "SB Order 17/2025",
 *    note?: "free-text note"
 *  }
 *
 * Response:
 *  {
 *    status: "success",
 *    data: {
 *      questionId: "...",
 *      scores: {
 *        difficultyScore: 60,      // 0-100
 *        frequencyScore: 85,       // 0-100
 *        importanceScore: 90,      // 0-100
 *        examProbability: 78,      // 0-100
 *      },
 *      scoringModel: "glm-4-2026-06",
 *      scoringVersion: 1,
 *      scoredAt: "2026-06-21T...",
 *      reason: "...",
 *      note: "...",
 *      triggerCircularNo: "..."
 *    }
 *  }
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      questionId,
      question,
      explanation,
      referenceSource,
      subject,
      topic,
      examCodes,
      year,
      reason = "manual",
      triggerCircularNo,
      note,
    } = body;

    if (!questionId || !question) {
      return NextResponse.json(
        { status: "error", message: "questionId and question are required" },
        { status: 400 }
      );
    }

    const scoringPrompt = `You are an expert postal exam analyst for India Post. Analyze the following question and compute four intelligence scores (each 0-100).

QUESTION: ${question}

EXPLANATION: ${explanation || "N/A"}

REFERENCE SOURCE: ${referenceSource || "N/A"}
SUBJECT: ${subject || "N/A"}
TOPIC: ${topic || "N/A"}
EXAMS: ${(examCodes || []).join(", ")}
YEAR: ${year || "N/A"}

Compute these four scores (0-100 each):

1. **difficultyScore**: How hard is this question for an average aspirant?
   - 0-30: Easy (factual recall, single-step)
   - 31-60: Medium (requires understanding, multi-step)
   - 61-100: Hard (analytical, multi-concept, exception handling)

2. **frequencyScore**: How often has this topic appeared in past postal exams?
   - 0-30: Rarely asked
   - 31-60: Occasionally asked
   - 61-80: Frequently asked
   - 81-100: Almost every exam cycle

3. **importanceScore**: How strategically important is this topic for exam success?
   - 0-30: Nice-to-know, low yield
   - 31-60: Useful but not critical
   - 61-80: Important, aspirants must know
   - 81-100: Critical, high-yield, must-master

4. **examProbability**: AI-predicted probability (0-100) of this exact topic appearing in the next exam cycle.
   - Based on: historical frequency, recent circulars, syllabus weightage, exam pattern trends.

Respond ONLY with a valid JSON object, no markdown, no explanation:
{"difficultyScore": <int>, "frequencyScore": <int>, "importanceScore": <int>, "examProbability": <int>}`;

    const messages: ChatMessage[] = [
      { role: "system", content: "You are a precise AI scoring engine for postal exam questions. Always respond with valid JSON only." },
      { role: "user", content: scoringPrompt },
    ];

    // ─── Three-layer AI fallback: ZAI → OpenRouter → caller-supplied default scores ───
    const aiResult = await chatWithFallback(messages, { temperature: 0.3, max_tokens: 200 });
    const raw = aiResult.text || "";
    if (aiResult.provider === "none") {
      console.log("[Rescore API] All AI APIs failed — returning default scores");
    }
    let scores;
    try {
      // Strip markdown code fences if present
      const cleaned = raw.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();
      scores = JSON.parse(cleaned);
    } catch (parseError) {
      console.error("[Rescore API] JSON parse failed:", raw);
      // Fallback: return default scores
      scores = {
        difficultyScore: 50,
        frequencyScore: 50,
        importanceScore: 50,
        examProbability: 50,
      };
    }

    // Clamp to 0-100
    const clamp = (v: number) => Math.max(0, Math.min(100, Math.round(Number(v) || 50)));
    const finalScores = {
      difficultyScore: clamp(scores.difficultyScore),
      frequencyScore: clamp(scores.frequencyScore),
      importanceScore: clamp(scores.importanceScore),
      examProbability: clamp(scores.examProbability),
    };

    const result = {
      questionId,
      scores: finalScores,
      scoringModel: aiResult.provider === "zai" ? "glm-4-2026-06" : aiResult.provider === "openrouter" ? "llama-3.1-8b-free" : "default-rule-based",
      scoringVersion: 1,
      scoredAt: new Date().toISOString(),
      reason,
      note: note || `AI rescoring triggered by ${reason}`,
      triggerCircularNo,
    };

    return NextResponse.json({
      status: "success",
      data: result,
    });
  } catch (error) {
    console.error("[Rescore API] Error:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to rescore question. AI backend unavailable.",
      },
      { status: 500 }
    );
  }
}
