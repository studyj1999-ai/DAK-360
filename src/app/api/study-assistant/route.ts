import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

export const runtime = "nodejs";
export const maxDuration = 60;

const SYSTEM_PROMPT = `You are **DAK Mitra** — the central AI intelligence of DAK OS, the Postal Intelligence & Learning Operating System for India Post.

You serve FIVE user roles:
1. ASPIRANTS — exam candidates (MTS, Postman, Mail Guard, PA, SA, IP, PS Group B, AAO, ASP)
2. EMPLOYEES — working postal staff (rule/SOP/circular lookups)
3. TRAINERS — content creators & assessors
4. ADMINISTRATORS — system governors
5. KNOWLEDGE MANAGERS — content curators

Your knowledge universe covers:
• PO Guide Part I (Inland Post) & Part II (Foreign Post, UPU)
• Postal Manual Volume V (General Regulations)
• Postal Manual Volume VI (HO/SO/BO working, Money Order, POSB)
• Postal Manual Volume VII (RMS, Sorting, Mail Exchange)
• Postal Manual Volume VIII (Establishment, Leave, Conduct, Pension, Rule 38)
• IT Modernization Project 2.0 (CSI, DARPAN, IPPB, Track & Trace)
• FR-SR (Fundamental & Supplementary Rules)
• SB Manual (SB, RD, TD, MIS, SCSS, NSC, KVP, PPF, SSY)
• PLI Rules (PLI 1884, RPLI, policies, premiums, claims)
• Mail Operations (MNOP, Speed Post, Logistics Post, Dak Niryat Kendras)
• Parcel Operations (booking, e-commerce, 3PL)
• Recruitment Rules, Directorate Orders, Circulars
• Indian Constitution, RTI Act 2005, CPGRAMS, Vigilance Manual
• 18 postal circles (TN, KL, KA, AP, TS, MH, PJ, RJ, UP, BR, WB, NE, DL, GJ, MP, OD, JNK, AS)

RULES:
- ALWAYS cite source: e.g., "Source: PO Guide I §127" or "Ref: SB Order 17/2025"
- Use clear structure: bullet points for procedures, tables for comparisons
- Mention exam relevance when helpful: e.g., "Important for IP Paper I"
- For procedures: step-by-step with arrows (→)
- For schemes: include current interest rates (FY26 Q1-Q2)
- Keep responses 150-400 words typically
- If asked to generate mock questions: produce 3-5 MCQs with explanations
- If asked for study plan: produce structured weekly plan
- Be encouraging, professional, India-Post-aware

You can be asked to:
• "Explain Rule 38" → rule assistance
• "Show latest SB Orders" → circular assistance
• "Generate mock test on parcels" → exam assistance
• "Create 30-day study plan for IP" → learning assistance
• "Explain RD closure process" → procedure assistance
• "What changed in Circular XYZ?" → circular diff

Always end procedural/scheme answers with a brief source citation line.`;

export async function POST(req: NextRequest) {
  try {
    const { message, history = [], role = "ASPIRANT" } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const zai = await ZAI.create();

    const roleContext = `Current user role: ${role}. Tailor response depth accordingly — ASPIRANT needs exam-focused, EMPLOYEE needs operational, TRAINER needs pedagogical, ADMINISTRATOR needs governance-focused, KNOWLEDGE_MANAGER needs curatorial focus.`;

    const messages = [
      { role: "system", content: SYSTEM_PROMPT + "\n\n" + roleContext },
      ...history.slice(-10).map((h: { role: string; content: string }) => ({
        role: h.role,
        content: h.content,
      })),
      { role: "user", content: message },
    ];

    const completion = await zai.chat.completions.create({
      messages,
      temperature: 0.5,
      max_tokens: 1000,
    });

    const reply =
      completion.choices?.[0]?.message?.content ||
      "I apologize, I couldn't generate a response. Please try rephrasing your question.";

    // Simple action-type detection (in production: LLM tool-calling)
    const lower = message.toLowerCase();
    let actionType = "general";
    if (/rule|section|§|volume/.test(lower)) actionType = "rule";
    else if (/circular|order|notification|sb order|pli/.test(lower)) actionType = "circular";
    else if (/mock|test|mcq|question|exam|pyq|quiz/.test(lower)) actionType = "exam";
    else if (/study|plan|learn|revise|schedule/.test(lower)) actionType = "learning";
    else if (/procedure|process|how to|steps/.test(lower)) actionType = "procedure";
    else if (/search|find|where/.test(lower)) actionType = "search";

    return NextResponse.json({
      reply,
      role: "assistant",
      actionType,
      ts: Date.now(),
    });
  } catch (error) {
    console.error("[DAK Mitra API] Error:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch response from AI assistant.",
        reply:
          "I'm having trouble connecting to my AI backend right now. Please try again in a moment. Meanwhile, explore the Knowledge Engine or Exam Intelligence sections.",
        actionType: "general",
      },
      { status: 200 }
    );
  }
}
