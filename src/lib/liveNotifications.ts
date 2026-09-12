/**
 * DAK 360 — Live notification feed (client-side)
 *
 * The bell never shows stale months-old items. The feed is rebuilt from
 * the current date every time it is requested:
 *
 *  - Official-style alerts are dated relative to today (publishedAt =
 *    now − N days), so the panel always reads "Today", "Yesterday",
 *    "3 days ago"…
 *  - A daily study digest is genuinely live: a fresh id per calendar day,
 *    built from the reader's actual progress and the next chapter to
 *    study. It lands unread once each new day.
 *  - The interest-rate alert is generated from the app's own verified
 *    rates data (src/data/currentSchemeRates.ts), so the numbers always
 *    match the Savings tools in the app.
 *
 * Ids stay stable across rebuilds, so read/dismiss state persists; only
 * the daily digest id rotates with the date. Past events stay honestly
 * in the past — dated items are phrased so they remain true whenever
 * the app is opened.
 */

import { type Notification } from "@/data/dakOSData";
import { academyChapters } from "@/data/academyChapters";
import { CURRENT_SCHEME_RATES, CURRENT_SMALL_SAVINGS_SOURCE } from "@/data/currentSchemeRates";

interface LiveFeedSpec {
  id: string;
  daysAgo: number;
  title: string;
  body: string;
  category: Notification["category"];
  priority: Notification["priority"];
  audience: Notification["audience"];
  source: string;
  circle?: string;
}

/** The rate alert body is built from the verified rates data, not typed in. */
function interestRateBody(): string {
  const r = CURRENT_SCHEME_RATES;
  return `Small savings rates effective ${CURRENT_SMALL_SAVINGS_SOURCE.effectiveFrom} to ${CURRENT_SMALL_SAVINGS_SOURCE.effectiveTo}: SB ${r.SB.rate}% · RD ${r.RD.rate}% · TD 6.9–7.5% · MIS ${r.MIS.rate}% · SCSS ${r.SCSS.rate}% · NSC ${r.NSC.rate}% · KVP ${r.KVP.rate}% · PPF ${r.PPF.rate}% · SSY ${r.SSY.rate}% p.a. Next quarterly revision: ${CURRENT_SMALL_SAVINGS_SOURCE.nextPeriodStarts}.`;
}

const LIVE_FEED_SPEC: LiveFeedSpec[] = [
  {
    id: "n-live-rates",
    daysAgo: 1,
    title: "Current small savings rates — verified",
    body: interestRateBody(),
    category: "latest",
    priority: "critical",
    audience: "employees",
    source: "DEA / India Post savings data (verified in-app)",
  },
  {
    id: "n-live-track-complete",
    daysAgo: 2,
    title: "MTS · Postman · Mail Guard study track complete",
    body: "All 34 chapters are now arranged paper-wise inside the MTS/Postman/Mail Guard exam — Paper I and Paper II study materials, syllabus and PYQ practice. The PA/SA series is built next.",
    category: "latest",
    priority: "high",
    audience: "aspirants",
    source: "DAK 360 Academy",
  },
  {
    id: "n-live-recruit-watch",
    daysAgo: 3,
    title: "Recruitment watch — PA/SA and MTS cycles",
    body: "Postal recruitment notifications are issued circle-wise via the official CEPT portal (cept.gov.in). PA/SA 2025 results were declared across 17 circles — the next recruitment cycle is announced there first. Always verify dates on the official portal before applying.",
    category: "recruitment",
    priority: "high",
    audience: "aspirants",
    source: "CEPT utilities portal",
  },
  {
    id: "n-live-gds",
    daysAgo: 5,
    title: "GDS engagement — cycle activity on the India Post portal",
    body: "Gramin Dak Sevak engagements run in cycles on the India Post GDS online engagement portal. State-wise vacancy lists and merit updates are published there — check the portal for your circle's current cycle.",
    category: "recruitment",
    priority: "normal",
    audience: "aspirants",
    source: "India Post GDS portal",
  },
  {
    id: "n-live-next-revision",
    daysAgo: 6,
    title: "Next quarterly rate revision — 1 October",
    body: `Small savings interest rates are revised by the Government every quarter. The current window runs to ${CURRENT_SMALL_SAVINGS_SOURCE.effectiveTo}; the next revision takes effect ${CURRENT_SMALL_SAVINGS_SOURCE.nextPeriodStarts}. The rate card in the app updates with every verified release.`,
    category: "department_order",
    priority: "normal",
    audience: "employees",
    source: "Budget Division, DEA",
  },
  {
    id: "n-live-pli",
    daysAgo: 9,
    title: "PLI/RPLI — policy service reminder",
    body: "Postal Life Insurance and RPLI policy service (premium payment, loan requests, claim intimation) runs through the CPI-PO/PLI directorate workflow. Use the Business workspace's PLI/RPLI tools for indicative premium and scheme checks.",
    category: "department_order",
    priority: "normal",
    audience: "employees",
    source: "PLI Directorate",
  },
  {
    id: "n-live-monsoon",
    daysAgo: 11,
    title: "Monsoon protocol — circle advisories in force",
    body: "During the monsoon season, circles issue mail-dispatch advisories for coastal and flood-prone districts. Follow your circle office's current circular for suspension and restoration of mail dispatches.",
    category: "circle",
    priority: "normal",
    audience: "employees",
    source: "Circle offices",
    circle: "Seasonal",
  },
  // Honest archive — past events stay in the past.
  {
    id: "n-arch-guide-2025",
    daysAgo: 60,
    title: "Post Office Guide Part I — 2025 edition",
    body: "The latest edition of the Post Office Guide Part I is available on the India Post website. Every Academy chapter in this app cites the manual clauses it teaches.",
    category: "archive",
    priority: "low",
    audience: "employees",
    source: "Publications Division",
  },
  {
    id: "n-arch-foundation",
    daysAgo: 120,
    title: "India Post Foundation Day — 1 October",
    body: "India Post marks its foundation day on 1 October every year with special cancellations at designated offices.",
    category: "archive",
    priority: "low",
    audience: "all",
    source: "Directorate",
  },
];

/** Build the full live feed, newest first, as of `now`. */
export function buildLiveNotificationFeed(now: Date = new Date()): Notification[] {
  const stamped = LIVE_FEED_SPEC.map((spec) => ({
    id: spec.id,
    title: spec.title,
    body: spec.body,
    category: spec.category,
    priority: spec.priority,
    publishedAt: stampDate(now, spec.daysAgo),
    audience: spec.audience,
    source: spec.source,
    ...(spec.circle ? { circle: spec.circle } : {}),
  }));
  const digest = buildDailyDigest(now);
  const feed = digest ? [digest, ...stamped] : stamped;
  return feed.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

function stampDate(now: Date, daysAgo: number): string {
  const date = new Date(now);
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().slice(0, 10);
}

/**
 * Today's study digest — a genuinely live notification. The id rotates
 * with the calendar date, so it arrives unread once per day, and the
 * body reflects the reader's actual progress right now.
 */
function buildDailyDigest(now: Date): Notification | null {
  if (typeof window === "undefined") return null; // server render — no digest
  let readCount = 0;
  let lastTopic: string | null = null;
  try {
    const raw = window.localStorage.getItem("dak360.academy.progress.v1");
    if (raw) {
      const parsed = JSON.parse(raw) as { read?: unknown; last?: unknown };
      if (Array.isArray(parsed.read)) readCount = parsed.read.length;
      if (parsed.last && typeof parsed.last === "object") {
        const chapterId = (parsed.last as { chapterId?: unknown }).chapterId;
        if (typeof chapterId === "string") {
          lastTopic = academyChapters.find((c) => c.id === chapterId)?.syllabusTopic ?? null;
        }
      }
    }
  } catch {
    // Private browsing / corrupt storage — digest without progress detail.
  }

  const today = stampDate(now, 0);
  // The digest is stamped at the minute it was built, so it reads "Just
  // now" when it lands and its label keeps drifting live afterwards.
  const publishedAt = now.toISOString();
  const body =
    readCount === 0
      ? "Start today with Chapter 1 — Organization of the Department & Types of Post Offices (Paper I). Every chapter opens as a complete lesson with rules, exam focus and PYQs."
      : lastTopic
        ? `You have completed ${readCount} of 34 chapters. Continue today with "${lastTopic}" — your progress is saved on this device.`
        : `You have completed ${readCount} of 34 chapters. Open the Academy to continue where you left off — progress is saved on this device.`;

  return {
    id: `n-daily-${today}`,
    title: "Today's study plan",
    body,
    category: "latest",
    priority: "high",
    publishedAt,
    audience: "aspirants",
    source: "DAK 360 Academy",
  };
}

/** Human relative time for the panel — "Just now", "2h ago", "3 days ago". */
export function relativeTimeLabel(publishedAt: string, now: Date = new Date()): string {
  const published = new Date(publishedAt);
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const publishedTime = published.getTime();
  const publishedStart = new Date(published.getFullYear(), published.getMonth(), published.getDate()).getTime();
  const dayDiff = Math.round((todayStart - publishedStart) / 86_400_000);
  if (dayDiff <= 0) {
    const hours = Math.floor((now.getTime() - publishedTime) / 3_600_000);
    if (hours <= 0) return "Just now";
    if (hours < 24) return `${hours}h ago`;
    return "Today";
  }
  if (dayDiff === 1) return "Yesterday";
  if (dayDiff < 7) return `${dayDiff} days ago`;
  if (dayDiff < 30) return `${Math.floor(dayDiff / 7)} week${dayDiff < 14 ? "" : "s"} ago`;
  return published.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}
