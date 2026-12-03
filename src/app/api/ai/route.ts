import { NextRequest, NextResponse } from "next/server";
import { chatWithEnglishGuard, type ChatMessage } from "@/lib/ai-fallback";
import { buildBrainPrompt } from "@/server/knowledge/brain";
import { getCachedOfficialOrders } from "@/app/api/official-orders/route";

/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — POST /api/ai (DAK AI Grounded Assistant)
 *
 * Grounding prompt is built from:
 * 1. Server knowledge modules (rates, tariffs, POSB, PLI, IPPB, rules)
 * 2. Official Postal Manuals & Guides (PO Guide I & II, Vols V, VI-III, VII, GDS Rules)
 * 3. Live India Post official circulars & notices dynamically fetched from indiapost.gov.in
 * ═══════════════════════════════════════════════════════════════════ */

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages: ChatMessage[] = (body.messages ?? [])
      .filter((m: { role: string; content: string }) => m?.role && m?.content)
      .slice(-12);

    if (!messages.length) {
      return NextResponse.json({ error: "No messages provided" }, { status: 400 });
    }

    // Base brain prompt from rate book and official manuals
    let systemPrompt = buildBrainPrompt();

    // Dynamically append recent live official circulars & orders if available
    try {
      const recentOrders = await getCachedOfficialOrders();
      if (recentOrders && recentOrders.length > 0) {
        const top10 = recentOrders.slice(0, 10);
        const liveSection = [
          "\n\nLIVE OFFICIAL ORDERS & CIRCULARS (Fetched live from indiapost.gov.in):",
          ...top10.map((o) => `• [${o.displayDate}] ${o.title} (${o.pdfUrl})`),
        ].join("\n");
        systemPrompt += liveSection;
      }
    } catch {
      // Continue with base knowledge if live fetch times out
    }

    const result = await chatWithEnglishGuard(
      [{ role: "system", content: systemPrompt }, ...messages],
      { temperature: 0.35, max_tokens: 1400 }
    );

    if (!result.text) {
      return NextResponse.json(
        { error: "DAK AI is unavailable right now. Please try again." },
        { status: 503 }
      );
    }

    return NextResponse.json({ reply: result.text, provider: result.provider });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "DAK AI is unavailable right now. Please try again.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
