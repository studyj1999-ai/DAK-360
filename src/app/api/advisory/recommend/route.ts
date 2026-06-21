import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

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

    const zai = await ZAI.create();

    // Build prompt for AI to generate customer-friendly explanation
    const top3 = recommendations.slice(0, 3);
    const prompt = `You are a helpful India Post postal employee explaining savings scheme recommendations to a customer. Generate a customer-friendly explanation in simple, conversational English that a postal counter official can read directly to the customer.

CUSTOMER PROFILE:
- Age: ${profile.age} years
- Goal: ${profile.goal}
- Monthly investment: ₹${profile.monthlyInvestment.toLocaleString("en-IN")}
- Duration: ${profile.duration} years
- Risk tolerance: ${profile.riskTolerance}
- Tax bracket: ${profile.taxBracket}
${profile.hasGirlChild ? `- Has girl child (age: ${profile.girlChildAge})` : ""}
${profile.isSeniorCitizen ? "- Senior citizen (60+)" : ""}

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
5. Next steps (visit post office, documents needed)

Keep it conversational, warm, and easy to understand. Use "Sir/Madam" respectfully. Avoid jargon. Maximum 250 words. Do not use markdown headers — plain text only.`;

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "You are a friendly, knowledgeable India Post employee who explains savings schemes to customers in simple language. Always be respectful, warm, and clear.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.6,
      max_tokens: 600,
    });

    const explanation =
      completion.choices?.[0]?.message?.content ||
      generateFallbackExplanation(profile, recommendations);

    return NextResponse.json({
      status: "success",
      data: { explanation },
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
    `Please visit your nearest post office with Aadhaar, PAN, and a passport photo to open the account.`;
}
