module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/lib/officialOrders.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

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
 */ __turbopack_context__.s([
    "INDIA_POST_ORDERS_URL",
    ()=>INDIA_POST_ORDERS_URL,
    "INDIA_POST_ORIGIN",
    ()=>INDIA_POST_ORIGIN,
    "ddmmyyyyToIso",
    ()=>ddmmyyyyToIso,
    "orderNotificationId",
    ()=>orderNotificationId,
    "orderToNotification",
    ()=>orderToNotification,
    "parseIndiaPostOrders",
    ()=>parseIndiaPostOrders,
    "recentOrdersForBell",
    ()=>recentOrdersForBell,
    "relativeTimeLabel",
    ()=>relativeTimeLabel,
    "sortOrdersNewestFirst",
    ()=>sortOrdersNewestFirst
]);
const INDIA_POST_ORDERS_URL = "https://www.indiapost.gov.in/documents/ordersandnotices";
const INDIA_POST_ORIGIN = "https://www.indiapost.gov.in";
function parseIndiaPostOrders(html) {
    for (const key of [
        '\\"sectionData\\":',
        '"sectionData":'
    ]){
        const start = findSectionDataStart(html, key);
        if (start === -1) continue;
        const raw = scanBalanced(html, start);
        if (!raw) continue;
        const json = unescapeJsString(raw);
        const parsed = safeParseArray(json);
        if (parsed) {
            const orders = parsed.map(toOfficialOrder).filter((o)=>o !== null);
            return sortOrdersNewestFirst(orders);
        }
    }
    return [];
}
/** Index of the `[` that opens the sectionData array, or -1. */ function findSectionDataStart(html, key) {
    const at = html.indexOf(key);
    if (at === -1) return -1;
    return html.indexOf("[", at + key.length);
}
/**
 * Balanced-bracket scanner starting at `start` (which must point at `[`).
 * Understands JS string literals with `\"` escapes so brackets inside
 * titles or urls cannot break the scan.
 */ function scanBalanced(html, start) {
    let depth = 0;
    let inString = false;
    for(let i = start; i < html.length; i += 1){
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
/** Unescape the JS-string forms the RSC payload uses (\" \\ \n). */ function unescapeJsString(raw) {
    return raw.replace(/\\"/g, '"').replace(/\\\\/g, "\\").replace(/\\n/g, "\n");
}
function safeParseArray(text) {
    try {
        const value = JSON.parse(text);
        return Array.isArray(value) ? value : null;
    } catch  {
        return null;
    }
}
function toOfficialOrder(item) {
    if (!item || typeof item !== "object") return null;
    const o = item;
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
        pdfUrl: absolutize(url)
    };
}
function ddmmyyyyToIso(value) {
    const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(value.trim());
    if (!m) return null;
    const [, dd, mm, yyyy] = m;
    const iso = `${yyyy}-${mm}-${dd}`;
    const check = new Date(`${iso}T00:00:00Z`);
    if (Number.isNaN(check.getTime())) return null;
    return iso;
}
function absolutize(url) {
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
    return `${INDIA_POST_ORIGIN}${url.startsWith("/") ? "" : "/"}${url}`;
}
function sortOrdersNewestFirst(orders) {
    return [
        ...orders
    ].sort((a, b)=>b.dateIso.localeCompare(a.dateIso));
}
function recentOrdersForBell(orders, limit = 5, now = new Date()) {
    const cutoff = now.getTime() - 730 * 86_400_000;
    return orders.filter((o)=>new Date(`${o.dateIso}T00:00:00Z`).getTime() >= cutoff).slice(0, limit);
}
function orderNotificationId(order) {
    return `n-order-${order.slug || order.id}`;
}
function orderToNotification(order, now = new Date()) {
    const ageDays = Math.floor((now.getTime() - new Date(`${order.dateIso}T00:00:00Z`).getTime()) / 86_400_000);
    const freshness = ageDays <= 45 ? "New on the official site" : "Official document";
    const detail = [
        order.size,
        order.version
    ].filter(Boolean).join(" · ");
    return {
        id: orderNotificationId(order),
        title: order.title,
        body: `${freshness} — ${detail ? `${detail} — ` : ""}tap to open the official PDF on indiapost.gov.in.`,
        category: "department_order",
        priority: ageDays <= 45 ? "high" : "normal",
        publishedAt: order.dateIso,
        audience: "all",
        source: "indiapost.gov.in — Orders & Notices",
        url: order.pdfUrl
    };
}
function relativeTimeLabel(publishedAt, now = new Date()) {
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
    return published.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}
}),
"[project]/src/app/api/official-orders/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "runtime",
    ()=>runtime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$officialOrders$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/officialOrders.ts [app-route] (ecmascript)");
;
;
const runtime = "nodejs";
const BROWSER_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
async function GET() {
    let items = [];
    let note;
    try {
        const res = await fetch(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$officialOrders$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["INDIA_POST_ORDERS_URL"], {
            headers: {
                "User-Agent": BROWSER_UA,
                Accept: "text/html,application/xhtml+xml",
                "Accept-Language": "en-IN,en;q=0.9"
            },
            signal: AbortSignal.timeout(15_000),
            next: {
                revalidate: 1800
            }
        });
        if (!res.ok) {
            note = `India Post page answered HTTP ${res.status} — showing the in-app feed only.`;
        } else {
            const html = await res.text();
            items = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$officialOrders$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseIndiaPostOrders"])(html);
            if (items.length === 0) {
                note = "The official page loaded but exposed no readable order list — it may have been restructured.";
            }
        }
    } catch (error) {
        const reason = error instanceof Error ? error.message : "network error";
        note = `Could not reach indiapost.gov.in just now (${reason.slice(0, 120)}).`;
    }
    const body = {
        source: "indiapost.gov.in — Orders & Notices",
        sourceUrl: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$officialOrders$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["INDIA_POST_ORDERS_URL"],
        fetchedAt: new Date().toISOString(),
        count: items.length,
        items,
        ...note ? {
            note
        } : {}
    };
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(body);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__fb41fdd0._.js.map