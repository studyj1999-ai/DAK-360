import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

export const runtime = "nodejs";
export const maxDuration = 60;

const SYSTEM_PROMPT = `You are "DAK Mitra", an expert AI study assistant for India Post employees preparing for internal departmental exams.

You specialize in:
- GDS to MTS (Gramin Dak Sevak → Multi-Tasking Staff)
- Postman / Postwoman recruitment
- Mail Guard recruitment
- Postal Assistant (PA) / Sorting Assistant (SA) recruitment
- Inspector of Posts (IP) departmental exam
- Assistant Superintendent of Posts (ASP) departmental exam

Your knowledge covers:
- PO Guide Part I (Inland Post) and Part II (Foreign Post)
- Postal Manual Volume V (General Regulations)
- Postal Manual Volume VI (HO/SO/BO working, MO, POSB)
- Postal Manual Volume VII (RMS, Sorting, Mail Exchange)
- Postal Manual Volume VIII (Establishment, Leave, Conduct, Pension)
- IT Modernization Project 2.0 (CSI, DARPAN, IPPB)
- FR-SR, CCS (Pension) Rules, CCS (Conduct) Rules
- PLI / RPLI, Small Savings Schemes (POSB, NSC, KVP, PPF, SSY, SCSS, MIS)
- MNOP, Dak Niryat Kendras, e-Commerce logistics
- UPU, International Mail
- RTI Act 2005, CPGRAMS, Vigilance Manual

Always:
- Answer in clear, structured English suitable for Indian postal employees
- Use bullet points and numbered lists for procedural answers
- Cite specific manuals/sections (e.g., "PO Guide Part I, Section on Registration")
- Provide examples where helpful
- Mention exam relevance (e.g., "Important for IP Paper I")
- Keep responses concise but complete (200-400 words typical)

If a question is outside postal/exam context, gently redirect to postal topics. Be encouraging and supportive of aspirants.`;

export async function POST(req: NextRequest) {
  try {
    const { message, history = [] } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const zai = await ZAI.create();

    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...history.slice(-10).map((h: { role: string; content: string }) => ({
        role: h.role,
        content: h.content,
      })),
      { role: "user", content: message },
    ];

    const completion = await zai.chat.completions.create({
      messages,
      temperature: 0.6,
      max_tokens: 800,
    });

    const reply =
      completion.choices?.[0]?.message?.content ||
      "I apologize, I couldn't generate a response. Please try rephrasing your question.";

    return NextResponse.json({
      reply,
      role: "assistant",
    });
  } catch (error) {
    console.error("[Study Assistant API] Error:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch response from AI assistant. Please try again.",
        reply:
          "I'm having trouble connecting to my AI backend right now. Please try again in a moment. Meanwhile, you can explore the postal manuals and mock tests sections.",
      },
      { status: 200 }
    );
  }
}
