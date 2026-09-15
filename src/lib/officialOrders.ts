/**
 * DAK 360 — Official Orders & Notices feed (indiapost.gov.in)
 *
 * The India Post website publishes every departmental order, circular and
 * notice on one official page:
 *
 *   https://www.indiapost.gov.in/documents/ordersandnotices
 *
 * The page is a server-rendered Next.js app: the complete document list
 * (title, issue date, file size, version and a direct PDF url) is embedded
 * in the raw HTML inside the RSC payload as an escaped JSON array after
 * the key `sectionData`. This module parses that payload — no headless
 * browser, no third-party feed, first-party data only.
 *
 * Pipeline:
 *   route.ts  fetch(page) ──►  parseIndiaPostOrders(html)  ──►  sorted items
 *   bell      recent items ──► orderToNotification()       ──►  unread + PDF link
 *
 * Everything degrades honestly: a page India Post restructures simply
 * yields zero items, and the app keeps its curated feed.
 */

import { type Notification } from "@/data/dakOSData";

export const INDIA_POST_ORDERS_URL = "https://www.indiapost.gov.in/documents/ordersandnotices";
export const INDIA_POST_ORIGIN = "https://www.indiapost.gov.in";

export interface OfficialOrder {
  /** Stable India Post document id (uuid) — survives page rebuilds. */
  id: string;
  /** Human slug, e.g. "public-notice-20250816-b365e3". */
  slug: string;
  title: string;
  /** Issue date in ISO form (yyyy-mm-dd), parsed from the page's dd-mm-yyyy. */
  dateIso: string;
  /** Issue date exactly as shown on the page (dd-mm-yyyy). */
  displayDate: string;
  /** File size as printed, e.g. "483.9 KB". */
  size: string;
  /** Language version, e.g. "English Version" / "Hindi Version". */
  version: string;
  /** Absolute PDF url on indiapost.gov.in. */
  pdfUrl: string;
}

/**
 * Extract the `sectionData` array from the raw page HTML.
 *
 * In the served HTML the payload is JS-escaped inside
 * `self.__next_f.push([1,"…\"sectionData\":[{…}]…"])`, so the scanner
 * walks escaped strings and balanced brackets, then unescapes and parses.
 * The plain (unescaped) form is accepted too, in case the site switches
 * to inline RSC rendering.
 */
export function parseIndiaPostOrders(html: string): OfficialOrder[] {
  for (const key of ['\\"sectionData\\":', '"sectionData":']) {
    const start = findSectionDataStart(html, key);
    if (start === -1) continue;
    const raw = scanBalanced(html, start);
    if (!raw) continue;
    const json = unescapeJsString(raw);
    const parsed = safeParseArray(json);
    if (parsed) {
      const orders = parsed.map(toOfficialOrder).filter((o): o is OfficialOrder => o !== null);
      return sortOrdersNewestFirst(orders);
    }
  }
  return [];
}

/** Index of the `[` that opens the sectionData array, or -1. */
function findSectionDataStart(html: string, key: string): number {
  const at = html.indexOf(key);
  if (at === -1) return -1;
  return html.indexOf("[", at + key.length);
}

/**
 * Balanced-bracket scanner starting at `start` (which must point at `[`).
 * Understands JS string literals with `\"` escapes so brackets inside
 * titles or urls cannot break the scan.
 */
function scanBalanced(html: string, start: number): string | null {
  let depth = 0;
  let inString = false;
  for (let i = start; i < html.length; i += 1) {
    const ch = html[i];
    if (ch === "\\") {
      i += 1; // skip the escaped character — never a bracket
      continue;
    }
    if (ch === '"') inString = !inString;
    if (inString) continue;
    if (ch === "[") depth += 1;
    if (ch === "]") {
      depth -= 1;
      if (depth === 0) return html.slice(start, i + 1);
    }
  }
  return null;
}

/** Unescape the JS-string forms the RSC payload uses (\" \\ \n). */
function unescapeJsString(raw: string): string {
  return raw.replace(/\\"/g, '"').replace(/\\\\/g, "\\").replace(/\\n/g, "\n");
}

function safeParseArray(text: string): unknown[] | null {
  try {
    const value: unknown = JSON.parse(text);
    return Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

function toOfficialOrder(item: unknown): OfficialOrder | null {
  if (!item || typeof item !== "object") return null;
  const o = item as Record<string, unknown>;
  const id = typeof o.id === "string" ? o.id : "";
  const slug = typeof o.slug === "string" ? o.slug : id;
  const title = typeof o.title === "string" ? o.title.trim() : "";
  const displayDate = typeof o.date === "string" ? o.date.trim() : "";
  const url = typeof o.url === "string" ? o.url : "";
  if (!title || !displayDate || !url) return null;
  return {
    id: id || slug,
    slug: slug || id,
    title,
    dateIso: ddmmyyyyToIso(displayDate) ?? "1970-01-01",
    displayDate,
    size: typeof o.size === "string" ? o.size : "",
    version: typeof o.version === "string" ? o.version : "",
    pdfUrl: absolutize(url),
  };
}

/** "16-08-2025" → "2025-08-16"; returns null for anything unparseable. */
export function ddmmyyyyToIso(value: string): string | null {
  const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(value.trim());
  if (!m) return null;
  const [, dd, mm, yyyy] = m;
  const iso = `${yyyy}-${mm}-${dd}`;
  const check = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(check.getTime())) return null;
  return iso;
}

function absolutize(url: string): string {
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${INDIA_POST_ORIGIN}${url.startsWith("/") ? "" : "/"}${url}`;
}

export function sortOrdersNewestFirst(orders: OfficialOrder[]): OfficialOrder[] {
  return [...orders].sort((a, b) => b.dateIso.localeCompare(a.dateIso));
}

/**
 * The freshest orders worth showing in the bell. Yearly compilation PDFs
 * from a decade ago stay in the Circulars library — a bell notification
 * must still feel current. Default window: ~2 years, max 5 items.
 */
export function recentOrdersForBell(orders: OfficialOrder[], limit = 5, now: Date = new Date()): OfficialOrder[] {
  const cutoff = now.getTime() - 730 * 86_400_000;
  return orders
    .filter((o) => new Date(`${o.dateIso}T00:00:00Z`).getTime() >= cutoff)
    .slice(0, limit);
}

/** Map an official order to a bell notification with a stable id. */
export function orderToNotification(order: OfficialOrder, now: Date = new Date()): Notification {
  const ageDays = Math.floor((now.getTime() - new Date(`${order.dateIso}T00:00:00Z`).getTime()) / 86_400_000);
  const freshness = ageDays <= 45 ? "New on the official site" : "Official document";
  const detail = [order.size, order.version].filter(Boolean).join(" · ");
  return {
    id: `n-order-${order.slug || order.id}`,
    title: order.title,
    body: `${freshness} — ${detail ? `${detail} — ` : ""}tap to open the official PDF on indiapost.gov.in.`,
    category: "department_order",
    priority: ageDays <= 45 ? "high" : "normal",
    publishedAt: order.dateIso,
    audience: "all",
    source: "indiapost.gov.in — Orders & Notices",
    url: order.pdfUrl,
  };
}
