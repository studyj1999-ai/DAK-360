import { NextResponse } from "next/server";
import { INDIA_POST_ORDERS_URL, parseIndiaPostOrders, type OfficialOrder } from "@/lib/officialOrders";

/**
 * GET /api/official-orders
 *
 * Live Orders & Notices feed straight from the official India Post page
 * (first-party, free, no third-party aggregator). The upstream HTML is
 * fetched with a 30-minute server cache so a busy bell costs India Post
 * nothing extra; the parsed list is returned newest-first.
 *
 * Failure is always a 200 with `items: []` + a human reason — the client
 * keeps its curated feed and shows an honest "feed unreachable" state
 * instead of an error banner.
 */

export const runtime = "nodejs";

const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

interface OfficialOrdersResponse {
  source: string;
  sourceUrl: string;
  fetchedAt: string;
  count: number;
  items: OfficialOrder[];
  note?: string;
}

export async function GET() {
  let items: OfficialOrder[] = [];
  let note: string | undefined;

  try {
    const res = await fetch(INDIA_POST_ORDERS_URL, {
      headers: {
        "User-Agent": BROWSER_UA,
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "en-IN,en;q=0.9",
      },
      signal: AbortSignal.timeout(15_000),
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      note = `India Post page answered HTTP ${res.status} — showing the in-app feed only.`;
    } else {
      const html = await res.text();
      items = parseIndiaPostOrders(html);
      if (items.length === 0) {
        note = "The official page loaded but exposed no readable order list — it may have been restructured.";
      }
    }
  } catch (error) {
    const reason = error instanceof Error ? error.message : "network error";
    note = `Could not reach indiapost.gov.in just now (${reason.slice(0, 120)}).`;
  }

  const body: OfficialOrdersResponse = {
    source: "indiapost.gov.in — Orders & Notices",
    sourceUrl: INDIA_POST_ORDERS_URL,
    fetchedAt: new Date().toISOString(),
    count: items.length,
    items,
    ...(note ? { note } : {}),
  };
  return NextResponse.json(body);
}
