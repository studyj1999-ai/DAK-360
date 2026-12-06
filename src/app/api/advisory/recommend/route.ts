import { NextRequest, NextResponse } from "next/server";
import { chatWithEnglishGuard, type ChatMessage } from "@/lib/ai-fallback";

export const runtime = "nodejs";
export const maxDuration = 60;

/**
 * POST /api/advisory/recommend
 * AI-powered customer-friendly explanation for postal scheme recommendations.
 *
 * Request body:
 *  {
 *    profile: CustomerProfile,
 *    recommendations: SchemeRecommendation[]
 *  }
 *
 * Response:
 *  {
 *    status: "success",
 *    data: { explanation: "..." }
 *  }
 */
export async function POST(req: NextRequest) {
  try {
    const { profile, recommendations } = await req.json();

    if (!profile || !recommendations || recommendations.length === 0) {
      return NextResponse.json(
        { status: "error", message: "profile and recommendations are required" },
        { status: 400 }
      );
    }

    // Build prompt for AI to generate customer-friendly explanation
    const top3 = recommendations.slice(0, 3);
    const prompt = `You are a helpful India Post postal employee explaining savings scheme recommendations to a customer. Generate a customer-friendly explanation in simple, conversational English that a postal counter official can read directly to the customer.

LANGUAGE: Write the ENTIRE explanation in English only. Never use Chinese characters — the customer reads English.

CUSTOMER PROFILE:
- Age: ${profile.age} years
- Goal: ${profile.goal}
- Monthly investment: ₹${profile.monthlyInvestment.toLocaleString("en-IN")}
- Duration: ${profile.duration} years
- Risk tolerance: ${profile.riskTolerance}
- Tax bracket: ${profile.taxBracket}
${profile.hasGirlChild ? `- Has girl child (age: ${profile.girlChildAge})` : ""}
${profile.isSeniorCitizen ? "- Senior citizen (60+)" : ""}
${profile.needMoneyBack ? `- May need the money back: ${profile.needMoneyBack}` : ""}

TOP RECOMMENDATIONS (with projected values):
${top3.map((r: any, i: number) => `
${i + 1}. ${r.schemeName} ${r.icon} (Match: ${r.matchScore}%)
   - Projected value: ₹${r.projectedValue.toLocaleString("en-IN")}
   - Interest earned: ₹${r.projectedInterest.toLocaleString("en-IN")}
   ${r.monthlyIncome ? `- Monthly income: ₹${Math.round(r.monthlyIncome).toLocaleString("en-IN")}/month` : ""}
   ${r.taxSaving ? `- Tax saved: ₹${Math.round(r.taxSaving).toLocaleString("en-IN")}/year` : ""}
   - Reasons: ${r.reasons.join("; ")}
`).join("")}

Generate a customer-friendly explanation with this structure:
1. Greeting + acknowledge customer's goal
2. Top recommendation with projected value in simple terms
3. Why this scheme suits them (2-3 reasons in plain language)
4. Brief mention of alternatives
5. Lock-in: say plainly when the money can come out, using the "Lock-in" reason given
6. Next steps (visit the post office with KYC documents — identity and address proof)

Use ONLY the facts, rates, limits and lock-in lines given above. Do not add rules, document lists, tax claims or guarantees that are not listed.

Keep it conversational, warm, and easy to understand. Use "Sir/Madam" respectfully. Avoid jargon. Maximum 250 words. Do not use markdown headers — plain text only.`;

    const messages: ChatMessage[] = [
      {
        role: "system",
        content:
          "You are a friendly India Post employee who explains savings schemes to customers in simple language. Be respectful, warm and clear, and never state a rule, limit or document requirement that is not in the facts you are given.",
      },
      { role: "user", content: prompt },
    ];

    // ─── Three-layer AI fallback: ZAI → OpenRouter → caller-supplied fallback ───
    const aiResult = await chatWithEnglishGuard(messages, { temperature: 0.6, max_tokens: 600 });
    const explanation = aiResult.text || generateFallbackExplanation(profile, recommendations);

    if (aiResult.provider === "none") {
      console.log("[Advisory Recommend API] All AI APIs failed — using rule-based fallback");
    }

    return NextResponse.json({
      status: "success",
      data: { explanation, aiProvider: aiResult.provider },
    });
  } catch (error) {
    console.error("[Advisory Recommend API] Error:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to generate AI explanation.",
      },
      { status: 500 }
    );
  }
}

function generateFallbackExplanation(profile: any, recommendations: any[]): string {
  const top = recommendations[0];
  return `Sir/Madam, based on your goal of ${profile.goal}, I recommend ${top.schemeName} ${top.icon}. ` +
    `If you invest ₹${profile.monthlyInvestment.toLocaleString("en-IN")} per month for ${profile.duration} years, ` +
    `you will get approximately ₹${top.projectedValue.toLocaleString("en-IN")} at maturity. ` +
    `The interest earned will be ₹${top.projectedInterest.toLocaleString("en-IN")}. ` +
    `Please visit your nearest post office with your KYC documents (identity and address proof); the counter will confirm the exact list.`;
}
