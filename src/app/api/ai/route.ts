import { NextRequest, NextResponse } from "next/server";
import { clientIp, isRateLimited } from "@/lib/rateLimit";
import { chatWithEnglishGuard, type ChatMessage } from "@/lib/ai-fallback";
import { buildGroundedMessages } from "@/server/rag/answer";

/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — POST /api/ai (DAK AI, retrieval-grounded)
 *
 * Each question is answered from passages retrieved out of the Postal
 * Knowledge Base (official India Post pages, verified rate book,
 * official order titles, manual-cited Academy notes). The reply comes
 * with the numbered sources it may cite.
 * ═══════════════════════════════════════════════════════════════════ */

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_MESSAGE_CHARS = 4000;

export async function POST(req: NextRequest) {
  if (isRateLimited(`ai:${clientIp(req.headers)}`, 20, 60_000)) {
    return NextResponse.json({ error: "Too many questions in a minute — please wait a moment." }, { status: 429 });
  }
  try {
    const body = await req.json().catch(() => ({}));
    const messages: ChatMessage[] = (Array.isArray(body.messages) ? body.messages : [])
      .filter(
        (m: { role?: string; content?: unknown }) =>
          (m?.role === "user" || m?.role === "assistant") && typeof m?.content === "string" && m.content.trim(),
      )
      .slice(-12)
      .map((m: ChatMessage) => ({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_CHARS) }));

    if (!messages.length || messages[messages.length - 1].role !== "user") {
      return NextResponse.json({ error: "No question provided" }, { status: 400 });
    }

    const { messages: grounded, citations } = await buildGroundedMessages(messages);
    const result = await chatWithEnglishGuard(grounded, { temperature: 0.2, max_tokens: 1400 });

    if (!result.text) {
      return NextResponse.json({ error: "DAK AI is unavailable right now. Please try again." }, { status: 503 });
    }

    // Only return the sources the answer actually cites.
    const cited = new Set([...result.text.matchAll(/\[S(\d+)\]/g)].map((m) => Number(m[1])));
    return NextResponse.json({
      reply: result.text,
      provider: result.provider,
      sources: citations.filter((c) => cited.has(c.n)),
    });
  } catch {
    return NextResponse.json({ error: "DAK AI is unavailable right now. Please try again." }, { status: 500 });
  }
}
