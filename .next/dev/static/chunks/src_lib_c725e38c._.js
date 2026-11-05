(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/lib/officialOrders.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/useOfficialOrders.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useOfficialOrders",
    ()=>useOfficialOrders
]);
/**
 * DAK 360 — shared client hook for the official Orders & Notices feed.
 *
 * Fetches /api/official-orders (which reads indiapost.gov.in server-side
 * with a 30-minute cache) and keeps the result fresh with a slow poll.
 * One module-level cache + in-flight dedup means the bell (page shell)
 * and the Circular Intelligence panel can both mount the hook without
 * doubling the requests.
 *
 * Failure keeps the last good list: status only drops to "offline" when
 * nothing was ever loaded.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
const REFRESH_MS = 15 * 60_000; // poll the route every 15 minutes
const SHARE_MS = 5 * 60_000; // reuse a load younger than 5 minutes
let cache = null;
let inFlight = null;
async function loadOfficialOrders() {
    try {
        const res = await fetch("/api/official-orders");
        const data = await res.json();
        if (data && typeof data === "object") {
            const d = data;
            const items = Array.isArray(d.items) ? d.items : [];
            if (items.length > 0) {
                return {
                    status: "live",
                    orders: items,
                    fetchedAt: typeof d.fetchedAt === "string" ? d.fetchedAt : new Date().toISOString(),
                    note: null
                };
            }
            return {
                status: "offline",
                orders: [],
                fetchedAt: typeof d.fetchedAt === "string" ? d.fetchedAt : null,
                note: typeof d.note === "string" ? d.note : "The official feed is empty right now."
            };
        }
    } catch  {
    // network failure — fall through to the offline state
    }
    return {
        status: "offline",
        orders: [],
        fetchedAt: null,
        note: "Could not reach the official feed just now."
    };
}
function fetchShared() {
    if (cache && Date.now() - cache.at < SHARE_MS) return Promise.resolve(cache);
    if (!inFlight) {
        inFlight = loadOfficialOrders().then((state)=>{
            cache = {
                ...state,
                at: Date.now()
            };
            inFlight = null;
            return state;
        });
    }
    return inFlight;
}
function useOfficialOrders() {
    _s();
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "useOfficialOrders.useState": ()=>cache ?? {
                status: "loading",
                orders: [],
                fetchedAt: null,
                note: null
            }
    }["useOfficialOrders.useState"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useOfficialOrders.useEffect": ()=>{
            let alive = true;
            const pull = {
                "useOfficialOrders.useEffect.pull": ()=>{
                    void fetchShared().then({
                        "useOfficialOrders.useEffect.pull": (fresh)=>{
                            if (alive) setState(fresh);
                        }
                    }["useOfficialOrders.useEffect.pull"]);
                }
            }["useOfficialOrders.useEffect.pull"];
            pull();
            const timer = window.setInterval(pull, REFRESH_MS);
            return ({
                "useOfficialOrders.useEffect": ()=>{
                    alive = false;
                    window.clearInterval(timer);
                }
            })["useOfficialOrders.useEffect"];
        }
    }["useOfficialOrders.useEffect"], []);
    return state;
}
_s(useOfficialOrders, "G4MewhGQ+e4M2X0CGQWD4dyenpo=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/notificationStore.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * DAK 360 — Notification read/dismiss state (client-side, localStorage)
 *
 * The notification bell is fed by a curated static feed (src/data/dakOSData.ts).
 * This store records which notifications the user has already read or
 * dismissed, so the bell can show an honest unread count, the panel can
 * highlight new items, and "Mark all read" survives a reload.
 *
 * Exposed as an external store (snapshot + subscribe) so components can read
 * it with React's useSyncExternalStore — SSR-safe, lint-clean, and synced
 * across tabs via storage events. Mirrors academyProgress.ts.
 */ __turbopack_context__.s([
    "EMPTY_NOTIFICATION_STATE",
    ()=>EMPTY_NOTIFICATION_STATE,
    "dismissNotification",
    ()=>dismissNotification,
    "getServerNotificationState",
    ()=>getServerNotificationState,
    "loadNotificationState",
    ()=>loadNotificationState,
    "markAllNotificationsRead",
    ()=>markAllNotificationsRead,
    "markNotificationRead",
    ()=>markNotificationRead,
    "resetNotificationState",
    ()=>resetNotificationState,
    "subscribeNotificationState",
    ()=>subscribeNotificationState
]);
const STORAGE_KEY = "dak360.notifications.state.v1";
const EMPTY_NOTIFICATION_STATE = {
    read: [],
    dismissed: []
};
const listeners = new Set();
/** Parsed-snapshot cache — keeps getSnapshot referentially stable. */ let cached = null;
function isNotificationState(value) {
    if (!value || typeof value !== "object") return false;
    const candidate = value;
    return Array.isArray(candidate.read) && Array.isArray(candidate.dismissed);
}
function loadNotificationState() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (cached) return cached;
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (isNotificationState(parsed)) {
                cached = {
                    read: parsed.read.filter((id)=>typeof id === "string"),
                    dismissed: parsed.dismissed.filter((id)=>typeof id === "string")
                };
                return cached;
            }
        }
    } catch  {
    // Corrupt storage is treated as fresh state — never break the bell.
    }
    cached = EMPTY_NOTIFICATION_STATE;
    return cached;
}
function persist(state) {
    cached = state;
    if ("TURBOPACK compile-time truthy", 1) {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch  {
        // Private browsing / quota: the bell still works, saving silently skipped.
        }
    }
    for (const listener of listeners)listener(state);
}
function markNotificationRead(id) {
    const state = loadNotificationState();
    if (!state.read.includes(id)) {
        persist({
            ...state,
            read: [
                ...state.read,
                id
            ]
        });
    }
}
function markAllNotificationsRead(ids) {
    const state = loadNotificationState();
    const additions = ids.filter((id)=>!state.read.includes(id));
    if (additions.length > 0) {
        persist({
            ...state,
            read: [
                ...state.read,
                ...additions
            ]
        });
    }
}
function dismissNotification(id) {
    const state = loadNotificationState();
    if (!state.dismissed.includes(id)) {
        persist({
            read: state.read.filter((r)=>r !== id),
            dismissed: [
                ...state.dismissed,
                id
            ]
        });
    }
}
function resetNotificationState() {
    persist(EMPTY_NOTIFICATION_STATE);
}
function subscribeNotificationState(onChange) {
    listeners.add(onChange);
    const onStorage = (event)=>{
        if (event.key === STORAGE_KEY) {
            cached = null;
            onChange();
        }
    };
    window.addEventListener("storage", onStorage);
    return ()=>{
        listeners.delete(onChange);
        window.removeEventListener("storage", onStorage);
    };
}
function getServerNotificationState() {
    return EMPTY_NOTIFICATION_STATE;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/postalCalculator.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateAgeFromDob",
    ()=>calculateAgeFromDob,
    "calculatePostalProjection",
    ()=>calculatePostalProjection,
    "findPremiumAgeBand",
    ()=>findPremiumAgeBand,
    "formatTenure",
    ()=>formatTenure,
    "getTenureOptions",
    ()=>getTenureOptions,
    "isRpliEntryAgeEligible",
    ()=>isRpliEntryAgeEligible
]);
function formatTenure(months) {
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    if (years === 0) return `${months} ${months === 1 ? "month" : "months"}`;
    if (remainingMonths === 0) return `${years} ${years === 1 ? "year" : "years"}`;
    return `${years} ${years === 1 ? "year" : "years"} ${remainingMonths} ${remainingMonths === 1 ? "month" : "months"}`;
}
function getTenureOptions(code) {
    return code === "TD" ? [
        12,
        24,
        36,
        60
    ] : null;
}
function calculateAgeFromDob(dateOfBirth, today = new Date()) {
    const [year, month, day] = dateOfBirth.split("-").map(Number);
    const dob = new Date(year, month - 1, day);
    if (!dateOfBirth || !Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day) || dob.getFullYear() !== year || dob.getMonth() !== month - 1 || dob.getDate() !== day || dob > today) {
        return null;
    }
    let age = today.getFullYear() - year;
    const birthdayHasPassed = today.getMonth() > month - 1 || today.getMonth() === month - 1 && today.getDate() >= day;
    if (!birthdayHasPassed) age -= 1;
    return age;
}
function findPremiumAgeBand(age, ageBands) {
    if (age === null) return null;
    return ageBands.find((ageBand)=>{
        const [minimumAge, maximumAge] = ageBand.split("-").map(Number);
        return age >= minimumAge && age <= maximumAge;
    }) ?? null;
}
function isRpliEntryAgeEligible(age) {
    if (age === null) return null;
    return age >= 19 && age <= 55;
}
function calculatePostalProjection({ code, interestRate, compounding, principal, monthlyDeposit, months }) {
    if (code === "RD" && monthlyDeposit <= 0 || code !== "RD" && principal <= 0) return null;
    const rate = interestRate / 100;
    let maturityValue = 0;
    let interestEarned = 0;
    let periodicPayout = 0;
    let totalInvestment = principal;
    if (code === "RD") {
        const quarterlyRate = rate / 4;
        totalInvestment = monthlyDeposit * months;
        maturityValue = Array.from({
            length: months
        }, (_, index)=>{
            const monthsInvested = months - index;
            return monthlyDeposit * Math.pow(1 + quarterlyRate, monthsInvested / 3);
        }).reduce((sum, contribution)=>sum + contribution, 0);
        interestEarned = maturityValue - totalInvestment;
    } else if (code === "SB") {
        interestEarned = principal * rate * (months / 12);
        maturityValue = principal + interestEarned;
    } else if (code === "MIS") {
        periodicPayout = principal * rate / 12;
        interestEarned = periodicPayout * months;
        maturityValue = principal;
    } else if (code === "SCSS") {
        periodicPayout = principal * rate / 4;
        interestEarned = periodicPayout * (months / 3);
        maturityValue = principal;
    } else if (code === "KVP") {
        maturityValue = principal * Math.pow(2, months / 115);
        interestEarned = maturityValue - principal;
    } else if (code === "PPF") {
        const years = Math.floor(months / 12);
        totalInvestment = principal * years;
        maturityValue = 0;
        for(let year = 0; year < years; year += 1){
            maturityValue = (maturityValue + principal) * (1 + rate);
        }
        interestEarned = maturityValue - totalInvestment;
    } else if (code === "SSY") {
        const depositYears = Math.min(15, months / 12);
        const totalYears = months / 12;
        totalInvestment = principal * depositYears;
        let balance = 0;
        for(let year = 0; year < depositYears; year += 1){
            balance = (balance + principal) * (1 + rate);
        }
        for(let year = depositYears; year < totalYears; year += 1){
            balance *= 1 + rate;
        }
        maturityValue = balance;
        interestEarned = maturityValue - totalInvestment;
    } else {
        const frequency = compounding === "half-yearly" ? 2 : compounding === "quarterly" ? 4 : 1;
        maturityValue = principal * Math.pow(1 + rate / frequency, frequency * (months / 12));
        interestEarned = maturityValue - principal;
    }
    return {
        maturityValue: Math.round(maturityValue),
        interestEarned: Math.round(interestEarned),
        periodicPayout: Math.round(periodicPayout),
        totalInvestment: Math.round(totalInvestment)
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/insuranceIntelligence.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BONUS_RATES_FY2026_27",
    ()=>BONUS_RATES_FY2026_27,
    "BONUS_RATE_SOURCE",
    ()=>BONUS_RATE_SOURCE,
    "CUSTOMER_GUIDELINES_URL",
    ()=>CUSTOMER_GUIDELINES_URL,
    "DEATH_SOP_URL",
    ()=>DEATH_SOP_URL,
    "EA_MATURITY_AGES",
    ()=>EA_MATURITY_AGES,
    "EA_PREMIUM_TABLE_SA_100000",
    ()=>EA_PREMIUM_TABLE_SA_100000,
    "INDICATIVE_DISCLOSURE",
    ()=>INDICATIVE_DISCLOSURE,
    "INDICATIVE_TOLERANCE_PERCENT",
    ()=>INDICATIVE_TOLERANCE_PERCENT,
    "INDICATIVE_TOLERANCE_PERCENT_CHILD",
    ()=>INDICATIVE_TOLERANCE_PERCENT_CHILD,
    "LOAN_SOP_URL",
    ()=>LOAN_SOP_URL,
    "MATURITY_SOP_URL",
    ()=>MATURITY_SOP_URL,
    "MODE_REBATE_FACTORS",
    ()=>MODE_REBATE_FACTORS,
    "PLI_INFO_URL",
    ()=>PLI_INFO_URL,
    "PLI_PORTAL_URL",
    ()=>PLI_PORTAL_URL,
    "PLI_QUOTE_URL",
    ()=>PLI_QUOTE_URL,
    "POSTAL_INSURANCE_POLICIES",
    ()=>POSTAL_INSURANCE_POLICIES,
    "POSTAL_POLICY_LIMITS",
    ()=>POSTAL_POLICY_LIMITS,
    "PREMIUM_TABLE_AVAILABLE_CODES",
    ()=>PREMIUM_TABLE_AVAILABLE_CODES,
    "RPLI_INFO_URL",
    ()=>RPLI_INFO_URL,
    "SURRENDER_SOP_URL",
    ()=>SURRENDER_SOP_URL,
    "TERMINAL_BONUS_MAX",
    ()=>TERMINAL_BONUS_MAX,
    "TERMINAL_BONUS_MIN_TERM_YEARS",
    ()=>TERMINAL_BONUS_MIN_TERM_YEARS,
    "TERMINAL_BONUS_PER_10K",
    ()=>TERMINAL_BONUS_PER_10K,
    "TERMINAL_BONUS_SOURCE",
    ()=>TERMINAL_BONUS_SOURCE,
    "activeRiskDate",
    ()=>activeRiskDate,
    "aeaMoneyBackSchedule",
    ()=>aeaMoneyBackSchedule,
    "ageOnDate",
    ()=>ageOnDate,
    "bestAlternativeFor",
    ()=>bestAlternativeFor,
    "calculateSurrenderPreview",
    ()=>calculateSurrenderPreview,
    "eaAnchorMonthlyPremium",
    ()=>eaAnchorMonthlyPremium,
    "eaPlanOptionsForEntryAge",
    ()=>eaPlanOptionsForEntryAge,
    "eligibilityVerdicts",
    ()=>eligibilityVerdicts,
    "estimateIndicativePremium",
    ()=>estimateIndicativePremium,
    "estimateReversionaryBonus",
    ()=>estimateReversionaryBonus,
    "estimateTerminalBonus",
    ()=>estimateTerminalBonus,
    "formatInr",
    ()=>formatInr,
    "formatInrCompact",
    ()=>formatInrCompact,
    "getPolicyLimits",
    ()=>getPolicyLimits,
    "isSurrenderPolicyClass",
    ()=>isSurrenderPolicyClass,
    "loanMinimumMonths",
    ()=>loanMinimumMonths,
    "maturityLadderRows",
    ()=>maturityLadderRows,
    "monthsBetween",
    ()=>monthsBetween,
    "paymentsPerYear",
    ()=>paymentsPerYear,
    "policyLabel",
    ()=>policyLabel,
    "policyLimitsKey",
    ()=>policyLimitsKey,
    "policyServiceEligibility",
    ()=>policyServiceEligibility,
    "priyaMoneyBackSchedule",
    ()=>priyaMoneyBackSchedule,
    "schemeComparisonRows",
    ()=>schemeComparisonRows
]);
const POSTAL_INSURANCE_POLICIES = [
    {
        code: "pli-wla",
        family: "PLI",
        label: "Whole Life Assurance",
        shortLabel: "WLA",
        policyClass: "WLA",
        sourceLabel: "PLI Whole Life Assurance"
    },
    {
        code: "pli-ea",
        family: "PLI",
        label: "Endowment Assurance",
        shortLabel: "EA",
        policyClass: "EA",
        sourceLabel: "PLI Endowment Assurance"
    },
    {
        code: "pli-cwla",
        family: "PLI",
        label: "Convertible Whole Life Assurance",
        shortLabel: "CWLA",
        policyClass: "CWLA",
        sourceLabel: "PLI Convertible WLA"
    },
    {
        code: "pli-aea",
        family: "PLI",
        label: "Anticipated Endowment Assurance",
        shortLabel: "AEA",
        policyClass: "AEA",
        sourceLabel: "PLI Anticipated Endowment Assurance"
    },
    {
        code: "pli-ys",
        family: "PLI",
        label: "Yugal Suraksha",
        shortLabel: "YS",
        policyClass: "YS",
        sourceLabel: "PLI Yugal Suraksha"
    },
    {
        code: "pli-child",
        family: "PLI",
        label: "Children Policy",
        shortLabel: "Child",
        policyClass: "CHILD",
        sourceLabel: "PLI Children policy"
    },
    {
        code: "rpli-wla",
        family: "RPLI",
        label: "Gram Suraksha",
        shortLabel: "WLA",
        policyClass: "WLA",
        sourceLabel: "RPLI Whole Life Assurance"
    },
    {
        code: "rpli-ea",
        family: "RPLI",
        label: "Gram Santosh",
        shortLabel: "EA",
        policyClass: "EA",
        sourceLabel: "RPLI Endowment Life Assurance"
    },
    {
        code: "rpli-cwla",
        family: "RPLI",
        label: "Gram Suvidha",
        shortLabel: "CWLA",
        policyClass: "CWLA",
        sourceLabel: "RPLI Convertible Whole Life Assurance"
    },
    {
        code: "rpli-aea",
        family: "RPLI",
        label: "Gram Sumangal",
        shortLabel: "AEA",
        policyClass: "AEA",
        sourceLabel: "RPLI Anticipated Endowment Assurance"
    },
    {
        code: "rpli-priya",
        family: "RPLI",
        label: "Gram Priya",
        shortLabel: "10Y",
        policyClass: "PRIYA",
        sourceLabel: "RPLI 10 Year / Gram Priya"
    },
    {
        code: "rpli-child",
        family: "RPLI",
        label: "Gram Bal Jeevan Bima",
        shortLabel: "Child",
        policyClass: "CHILD",
        sourceLabel: "RPLI Children policy"
    }
];
const PLI_INFO_URL = "https://www.indiapost.gov.in/insurance-services/pli";
const RPLI_INFO_URL = "https://www.indiapost.gov.in/insurance-services/rpli";
const PLI_PORTAL_URL = "https://pli.indiapost.gov.in/CustomerPortal/Home.action";
const PLI_QUOTE_URL = "https://pli.indiapost.gov.in/CustomerPortal/loadQuotePage.action";
const CUSTOMER_GUIDELINES_URL = "https://pli.indiapost.gov.in/CustomerPortal/mCustomerGuidelines.action";
const MATURITY_SOP_URL = "https://utilities.cept.gov.in/pli/ExcelReports/SOP/SOP%20for%20handling%20matuirty%20cases%20with%20covering%20letter.pdf";
const DEATH_SOP_URL = "https://utilities.cept.gov.in/pli/ExcelReports/SOP/SOP%20Death%20Claim%20with%20covering%20letter.pdf";
const SURRENDER_SOP_URL = "https://utilities.cept.gov.in/dop/pdfbind.ashx?id=9024";
const LOAN_SOP_URL = "https://utilities.cept.gov.in/pli/ExcelReports/SOP/SOP%20for%20handling%20Loan%20Cases%20with%20covering%20letter.pdf";
function monthsBetween(startDate, endDate) {
    if (!startDate || !endDate) return null;
    const start = new Date(`${startDate}T00:00:00`);
    const end = new Date(`${endDate}T00:00:00`);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) return null;
    let months = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth();
    if (end.getDate() < start.getDate()) months -= 1;
    return Math.max(0, months);
}
function activeRiskDate(acceptanceDate, revivalDate) {
    if (!acceptanceDate) return revivalDate;
    if (!revivalDate) return acceptanceDate;
    return revivalDate > acceptanceDate ? revivalDate : acceptanceDate;
}
function isSurrenderPolicyClass(policyClass) {
    return policyClass === "WLA" || policyClass === "EA" || policyClass === "CWLA" || policyClass === "YS";
}
function loanMinimumMonths(policyClass) {
    if (policyClass === "WLA" || policyClass === "CWLA") return 48;
    if (policyClass === "EA" || policyClass === "YS") return 36;
    return null;
}
function calculateSurrenderPreview(input) {
    const { sumAssured, premiumsPaid, totalPremiumsPayable, officialSurrenderFactorPercent, officialProportionateBonus } = input;
    if (sumAssured <= 0 || premiumsPaid < 0 || totalPremiumsPayable <= 0) {
        return {
            paidUpValue: null,
            officialQuotePreview: null
        };
    }
    const paidUpValue = Math.round(sumAssured * Math.min(premiumsPaid, totalPremiumsPayable) / totalPremiumsPayable);
    const hasOfficialQuoteInputs = typeof officialSurrenderFactorPercent === "number" && officialSurrenderFactorPercent >= 0 && typeof officialProportionateBonus === "number" && officialProportionateBonus >= 0;
    return {
        paidUpValue,
        officialQuotePreview: hasOfficialQuoteInputs ? Math.round((paidUpValue + officialProportionateBonus) * officialSurrenderFactorPercent / 100) : null
    };
}
function formatInr(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(value);
}
function formatInrCompact(value) {
    const sign = value < 0 ? "-" : "";
    const abs = Math.abs(value);
    const oneDecimal = (n)=>{
        const rounded = Math.round(n * 10) / 10;
        return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
    };
    if (abs >= 10000000) return `${sign}₹${oneDecimal(abs / 10000000)}Cr`;
    if (abs >= 100000) return `${sign}₹${oneDecimal(abs / 100000)}L`;
    if (abs >= 1000) return `${sign}₹${oneDecimal(abs / 1000)}k`;
    return `${sign}₹${Math.round(abs)}`;
}
function policyServiceEligibility(journey, policyClass, monthsSinceRiskDate, premiumsPaid, status) {
    if (journey === "loan") {
        const minimumMonths = loanMinimumMonths(policyClass);
        if (minimumMonths === null) return {
            status: "not-ready",
            title: "Loan route unavailable for this policy class",
            detail: "India Post customer guidance does not provide a loan route for AEA or Children policies."
        };
        if (monthsSinceRiskDate === null) return {
            status: "needs-input",
            title: "Enter the acceptance / revival date",
            detail: `The official threshold is ${minimumMonths / 12} years for this policy class.`
        };
        return monthsSinceRiskDate >= minimumMonths ? {
            status: "ready",
            title: "Time threshold appears met",
            detail: `The official loan quote still determines the maximum loan and any prior-loan adjustment.`
        } : {
            status: "not-ready",
            title: "Time threshold is not yet met",
            detail: `This policy class needs ${minimumMonths / 12} completed years from acceptance or latest revival, whichever is later.`
        };
    }
    if (journey === "surrender") {
        if (!isSurrenderPolicyClass(policyClass)) return {
            status: "not-ready",
            title: "Surrender route unavailable for this policy class",
            detail: "The published PLI/RPLI surrender SOP excludes AEA and Children-policy families from surrender."
        };
        if (monthsSinceRiskDate === null) return {
            status: "needs-input",
            title: "Enter the acceptance / revival date",
            detail: "The official surrender route needs a policy duration of at least 36 months."
        };
        if (monthsSinceRiskDate < 36) return {
            status: "not-ready",
            title: "Policy duration is below 36 months",
            detail: "The published surrender SOP requires a minimum policy duration of 36 months."
        };
        if (premiumsPaid < 36) return {
            status: "not-ready",
            title: "Fewer than 36 premiums are recorded",
            detail: "The published surrender SOP requires at least 36 premiums paid."
        };
        if (status !== "in-force") return {
            status: "not-ready",
            title: "An in-force policy is required",
            detail: "The published surrender SOP says a lapsed policy cannot be surrendered."
        };
        return {
            status: "ready",
            title: "Preliminary surrender conditions appear met",
            detail: "Obtain the system-generated Surrender Quote at a Departmental Post Office before submitting consent or expecting payment."
        };
    }
    if (journey === "death") {
        if (monthsSinceRiskDate === null) return {
            status: "needs-input",
            title: "Enter acceptance / revival date and date of death",
            detail: "The official death-claim SOP classifies the case using the later of acceptance and revival dates."
        };
        return monthsSinceRiskDate >= 36 ? {
            status: "ready",
            title: "Death date is 3 years or more from the risk date",
            detail: "The SOP classifies this as a post-three-year case; the approving authority still verifies and sanctions or rejects the claim."
        } : {
            status: "ready",
            title: "Death date is within 3 years of the risk date",
            detail: "The SOP classifies this for inquiry and processing; this is not a claim-approval decision."
        };
    }
    return {
        status: "needs-input",
        title: "Complete the policy profile",
        detail: "Record policy details locally to prepare the relevant official service request."
    };
}
const BONUS_RATES_FY2026_27 = {
    PLI: {
        WLA: 76,
        EA: 52,
        CWLA: 76,
        AEA: 48,
        YS: 52,
        CHILD: 52
    },
    RPLI: {
        WLA: 60,
        EA: 48,
        CWLA: 60,
        AEA: 45,
        YS: 48,
        CHILD: 48,
        PRIYA: 45
    }
};
const BONUS_RATE_SOURCE = {
    label: "FY 2026-27 reversionary bonus, Directorate of Postal Life Insurance",
    detail: "Gazette Notification No. 12 dated 16.01.2026 · effective 1 April 2026"
};
const TERMINAL_BONUS_PER_10K = 20;
const TERMINAL_BONUS_MAX = 1000;
const TERMINAL_BONUS_MIN_TERM_YEARS = 20;
const TERMINAL_BONUS_SOURCE = "PLI Gazette Notification No. 12 dated 16.01.2026 · RPLI Notification No. 04-02/2025-LI dated 14.01.2026 · both effective 1 April 2026";
function isTerminalBonusEligible(policyClass) {
    return policyClass === "WLA" || policyClass === "EA" || policyClass === "CWLA" || policyClass === "YS" || policyClass === "CHILD";
}
function estimateTerminalBonus(policyClass, sumAssured, termYears) {
    if (!isTerminalBonusEligible(policyClass) || termYears < TERMINAL_BONUS_MIN_TERM_YEARS || sumAssured <= 0) return 0;
    return Math.min(TERMINAL_BONUS_MAX, Math.round(TERMINAL_BONUS_PER_10K * sumAssured / 10000));
}
function estimateReversionaryBonus(family, policyClass, sumAssured, termYears) {
    const rate = BONUS_RATES_FY2026_27[family]?.[policyClass];
    if (!rate || sumAssured <= 0 || termYears <= 0) return null;
    const annualBonusAmount = Math.round(rate * sumAssured / 1000);
    const yearWise = Array.from({
        length: Math.round(termYears)
    }, (_, i)=>{
        const year = i + 1;
        const cumulativeBonus = annualBonusAmount * year;
        return {
            year,
            cumulativeBonus,
            runningValue: sumAssured + cumulativeBonus
        };
    });
    const totalBonusAtMaturity = annualBonusAmount * Math.round(termYears);
    const terminalBonus = estimateTerminalBonus(policyClass, sumAssured, termYears);
    return {
        ratePerThousand: rate,
        annualBonusAmount,
        totalBonusAtMaturity,
        terminalBonus,
        maturityEstimate: sumAssured + totalBonusAtMaturity + terminalBonus,
        yearWise
    };
}
const EA_MATURITY_AGES = [
    35,
    40,
    45,
    50,
    55,
    58,
    60
];
const EA_PREMIUM_TABLE_SA_100000 = {
    19: {
        35: {
            monthlyInitial: 538,
            totalPremium: 101244
        },
        40: {
            monthlyInitial: 392,
            totalPremium: 96728
        },
        45: {
            monthlyInitial: 308,
            totalPremium: 94191
        },
        50: {
            monthlyInitial: 246,
            totalPremium: 89450
        },
        55: {
            monthlyInitial: 204,
            totalPremium: 86188
        },
        58: {
            monthlyInitial: 183,
            totalPremium: 83790
        },
        60: {
            monthlyInitial: 183,
            totalPremium: 88085
        }
    },
    20: {
        35: {
            monthlyInitial: 559,
            totalPremium: 98611
        },
        40: {
            monthlyInitial: 413,
            totalPremium: 97040
        },
        45: {
            monthlyInitial: 329,
            totalPremium: 96711
        },
        50: {
            monthlyInitial: 266,
            totalPremium: 93934
        },
        55: {
            monthlyInitial: 204,
            totalPremium: 83795
        },
        58: {
            monthlyInitial: 204,
            totalPremium: 90973
        },
        60: {
            monthlyInitial: 183,
            totalPremium: 85937
        }
    },
    21: {
        35: {
            monthlyInitial: 601,
            totalPremium: 98929
        },
        40: {
            monthlyInitial: 434,
            totalPremium: 96861
        },
        45: {
            monthlyInitial: 329,
            totalPremium: 92846
        },
        50: {
            monthlyInitial: 266,
            totalPremium: 90806
        },
        55: {
            monthlyInitial: 225,
            totalPremium: 89752
        },
        58: {
            monthlyInitial: 204,
            totalPremium: 88581
        },
        60: {
            monthlyInitial: 183,
            totalPremium: 83790
        }
    },
    22: {
        35: {
            monthlyInitial: 664,
            totalPremium: 101460
        },
        40: {
            monthlyInitial: 455,
            totalPremium: 96192
        },
        45: {
            monthlyInitial: 350,
            totalPremium: 94631
        },
        50: {
            monthlyInitial: 287,
            totalPremium: 94553
        },
        55: {
            monthlyInitial: 225,
            totalPremium: 87114
        },
        58: {
            monthlyInitial: 204,
            totalPremium: 86188
        },
        60: {
            monthlyInitial: 204,
            totalPremium: 90973
        }
    },
    23: {
        35: {
            monthlyInitial: 726,
            totalPremium: 102519
        },
        40: {
            monthlyInitial: 496,
            totalPremium: 99209
        },
        45: {
            monthlyInitial: 371,
            totalPremium: 95925
        },
        50: {
            monthlyInitial: 287,
            totalPremium: 91179
        },
        55: {
            monthlyInitial: 246,
            totalPremium: 92334
        },
        58: {
            monthlyInitial: 204,
            totalPremium: 83795
        },
        60: {
            monthlyInitial: 204,
            totalPremium: 88581
        }
    },
    24: {
        35: {
            monthlyInitial: 789,
            totalPremium: 102106
        },
        40: {
            monthlyInitial: 538,
            totalPremium: 101244
        },
        45: {
            monthlyInitial: 392,
            totalPremium: 96728
        },
        50: {
            monthlyInitial: 308,
            totalPremium: 94191
        },
        55: {
            monthlyInitial: 246,
            totalPremium: 89450
        },
        58: {
            monthlyInitial: 225,
            totalPremium: 89752
        },
        60: {
            monthlyInitial: 204,
            totalPremium: 86188
        }
    },
    25: {
        35: {
            monthlyInitial: 873,
            totalPremium: 102680
        },
        40: {
            monthlyInitial: 559,
            totalPremium: 98611
        },
        45: {
            monthlyInitial: 413,
            totalPremium: 97040
        },
        50: {
            monthlyInitial: 329,
            totalPremium: 96711
        },
        55: {
            monthlyInitial: 266,
            totalPremium: 93934
        },
        58: {
            monthlyInitial: 225,
            totalPremium: 87114
        },
        60: {
            monthlyInitial: 225,
            totalPremium: 92390
        }
    },
    26: {
        35: {
            monthlyInitial: 977,
            totalPremium: 103505
        },
        40: {
            monthlyInitial: 601,
            totalPremium: 98929
        },
        45: {
            monthlyInitial: 434,
            totalPremium: 96861
        },
        50: {
            monthlyInitial: 329,
            totalPremium: 92846
        },
        55: {
            monthlyInitial: 266,
            totalPremium: 90806
        },
        58: {
            monthlyInitial: 246,
            totalPremium: 92334
        },
        60: {
            monthlyInitial: 225,
            totalPremium: 89752
        }
    },
    27: {
        35: {
            monthlyInitial: 1102,
            totalPremium: 103844
        },
        40: {
            monthlyInitial: 664,
            totalPremium: 101460
        },
        45: {
            monthlyInitial: 455,
            totalPremium: 96192
        },
        50: {
            monthlyInitial: 350,
            totalPremium: 94631
        },
        55: {
            monthlyInitial: 287,
            totalPremium: 94553
        },
        58: {
            monthlyInitial: 246,
            totalPremium: 89450
        },
        60: {
            monthlyInitial: 246,
            totalPremium: 95217
        }
    },
    28: {
        35: {
            monthlyInitial: 1270,
            totalPremium: 104684
        },
        40: {
            monthlyInitial: 726,
            totalPremium: 102519
        },
        45: {
            monthlyInitial: 496,
            totalPremium: 99209
        },
        50: {
            monthlyInitial: 371,
            totalPremium: 95925
        },
        55: {
            monthlyInitial: 287,
            totalPremium: 91179
        },
        58: {
            monthlyInitial: 266,
            totalPremium: 93934
        },
        60: {
            monthlyInitial: 246,
            totalPremium: 92334
        }
    },
    29: {
        35: {
            monthlyInitial: 1500,
            totalPremium: 106032
        },
        40: {
            monthlyInitial: 789,
            totalPremium: 102106
        },
        45: {
            monthlyInitial: 538,
            totalPremium: 101244
        },
        50: {
            monthlyInitial: 392,
            totalPremium: 96728
        },
        55: {
            monthlyInitial: 308,
            totalPremium: 94191
        },
        58: {
            monthlyInitial: 266,
            totalPremium: 90806
        },
        60: {
            monthlyInitial: 266,
            totalPremium: 97063
        }
    },
    30: {
        35: {
            monthlyInitial: 1792,
            totalPremium: 105678
        },
        40: {
            monthlyInitial: 873,
            totalPremium: 102680
        },
        45: {
            monthlyInitial: 580,
            totalPremium: 102298
        },
        50: {
            monthlyInitial: 413,
            totalPremium: 97040
        },
        55: {
            monthlyInitial: 329,
            totalPremium: 96711
        },
        58: {
            monthlyInitial: 287,
            totalPremium: 94553
        },
        60: {
            monthlyInitial: 266,
            totalPremium: 93934
        }
    },
    31: {
        40: {
            monthlyInitial: 977,
            totalPremium: 103505
        },
        45: {
            monthlyInitial: 622,
            totalPremium: 102370
        },
        50: {
            monthlyInitial: 434,
            totalPremium: 96861
        },
        55: {
            monthlyInitial: 350,
            totalPremium: 98741
        },
        58: {
            monthlyInitial: 308,
            totalPremium: 97810
        },
        60: {
            monthlyInitial: 287,
            totalPremium: 97928
        }
    },
    32: {
        40: {
            monthlyInitial: 1102,
            totalPremium: 103844
        },
        45: {
            monthlyInitial: 664,
            totalPremium: 101460
        },
        50: {
            monthlyInitial: 475,
            totalPremium: 100614
        },
        55: {
            monthlyInitial: 350,
            totalPremium: 94631
        },
        58: {
            monthlyInitial: 308,
            totalPremium: 94191
        },
        60: {
            monthlyInitial: 287,
            totalPremium: 94553
        }
    },
    33: {
        40: {
            monthlyInitial: 1270,
            totalPremium: 104684
        },
        45: {
            monthlyInitial: 726,
            totalPremium: 102519
        },
        50: {
            monthlyInitial: 496,
            totalPremium: 99209
        },
        55: {
            monthlyInitial: 371,
            totalPremium: 95925
        },
        58: {
            monthlyInitial: 329,
            totalPremium: 96711
        },
        60: {
            monthlyInitial: 308,
            totalPremium: 97810
        }
    },
    34: {
        40: {
            monthlyInitial: 1500,
            totalPremium: 106032
        },
        45: {
            monthlyInitial: 789,
            totalPremium: 102106
        },
        50: {
            monthlyInitial: 538,
            totalPremium: 101244
        },
        55: {
            monthlyInitial: 392,
            totalPremium: 96728
        },
        58: {
            monthlyInitial: 350,
            totalPremium: 98741
        },
        60: {
            monthlyInitial: 308,
            totalPremium: 94191
        }
    },
    35: {
        40: {
            monthlyInitial: 1792,
            totalPremium: 105678
        },
        45: {
            monthlyInitial: 873,
            totalPremium: 102680
        },
        50: {
            monthlyInitial: 580,
            totalPremium: 102298
        },
        55: {
            monthlyInitial: 413,
            totalPremium: 97040
        },
        58: {
            monthlyInitial: 371,
            totalPremium: 100280
        },
        60: {
            monthlyInitial: 329,
            totalPremium: 96711
        }
    },
    36: {
        45: {
            monthlyInitial: 977,
            totalPremium: 103505
        },
        50: {
            monthlyInitial: 622,
            totalPremium: 102370
        },
        55: {
            monthlyInitial: 455,
            totalPremium: 101529
        },
        58: {
            monthlyInitial: 392,
            totalPremium: 101329
        },
        60: {
            monthlyInitial: 350,
            totalPremium: 98741
        }
    }
};
const PREMIUM_TABLE_AVAILABLE_CODES = [
    "pli-ea"
];
function ageOnDate(dob, onDate) {
    if (!dob) return null;
    const birth = new Date(`${dob}T00:00:00`);
    const on = onDate ? new Date(`${onDate}T00:00:00`) : new Date();
    if (Number.isNaN(birth.getTime()) || Number.isNaN(on.getTime()) || on < birth) return null;
    let age = on.getFullYear() - birth.getFullYear();
    const monthDiff = on.getMonth() - birth.getMonth();
    if (monthDiff < 0 || monthDiff === 0 && on.getDate() < birth.getDate()) age -= 1;
    return age;
}
function eaPlanOptionsForEntryAge(entryAge, sumAssured) {
    const row = EA_PREMIUM_TABLE_SA_100000[entryAge];
    if (!row || sumAssured <= 0) return [];
    const scale = sumAssured / 100000;
    return EA_MATURITY_AGES.filter((maturityAge)=>row[maturityAge] !== undefined).map((maturityAge)=>{
        const cell = row[maturityAge];
        const termYears = maturityAge - entryAge;
        const bonus = estimateReversionaryBonus("PLI", "EA", sumAssured, termYears);
        return {
            maturityAge,
            termYears,
            monthlyPremium: Math.round(cell.monthlyInitial * scale),
            totalPremium: Math.round(cell.totalPremium * scale),
            bonus
        };
    });
}
const POSTAL_POLICY_LIMITS = {
    "PLI-WLA": {
        entryMin: 19,
        entryMax: 55,
        saMin: 20000,
        saMax: 5000000,
        premiumCeasingAge: 60
    },
    "PLI-EA": {
        entryMin: 19,
        entryMax: 55,
        saMin: 20000,
        saMax: 5000000,
        maturityAges: [
            35,
            40,
            45,
            50,
            55,
            58,
            60
        ]
    },
    "PLI-CWLA": {
        entryMin: 19,
        entryMax: 50,
        saMin: 20000,
        saMax: 5000000,
        premiumCeasingAge: 60
    },
    "PLI-AEA": {
        entryMin: 19,
        entryMax: 45,
        saMin: 20000,
        saMax: 5000000,
        terms: [
            15,
            20
        ]
    },
    "PLI-YS": {
        entryMin: 21,
        entryMax: 45,
        saMin: 20000,
        saMax: 5000000,
        maturityAges: [
            35,
            40,
            45,
            50,
            55,
            58,
            60
        ]
    },
    "PLI-CHILD": {
        entryMin: 5,
        entryMax: 20,
        saMin: 20000,
        saMax: 300000,
        terms: [
            10,
            15,
            20
        ],
        childAgeBased: true
    },
    "RPLI-WLA": {
        entryMin: 19,
        entryMax: 55,
        saMin: 10000,
        saMax: 1000000,
        premiumCeasingAge: 60
    },
    "RPLI-EA": {
        entryMin: 19,
        entryMax: 55,
        saMin: 10000,
        saMax: 1000000,
        maturityAges: [
            35,
            40,
            45,
            50,
            55,
            58,
            60
        ]
    },
    "RPLI-CWLA": {
        entryMin: 19,
        entryMax: 50,
        saMin: 10000,
        saMax: 1000000,
        premiumCeasingAge: 60
    },
    "RPLI-AEA": {
        entryMin: 19,
        entryMax: 45,
        saMin: 10000,
        saMax: 1000000,
        terms: [
            15,
            20
        ]
    },
    "RPLI-PRIYA": {
        entryMin: 18,
        entryMax: 45,
        saMin: 10000,
        saMax: 1000000,
        terms: [
            10
        ]
    },
    "RPLI-CHILD": {
        entryMin: 5,
        entryMax: 20,
        saMin: 10000,
        saMax: 300000,
        terms: [
            10,
            15,
            20
        ],
        childAgeBased: true
    }
};
function policyLimitsKey(family, policyClass) {
    return `${family}-${policyClass}`;
}
function getPolicyLimits(family, policyClass) {
    return POSTAL_POLICY_LIMITS[policyLimitsKey(family, policyClass)];
}
const POLICY_LABELS = {
    "PLI-WLA": "Suraksha — Whole Life Assurance",
    "PLI-EA": "Santosh — Endowment Assurance",
    "PLI-CWLA": "Suvidha — Convertible Whole Life",
    "PLI-AEA": "Sumangal — Anticipated Endowment",
    "PLI-YS": "Yugal Suraksha — Joint Life",
    "PLI-CHILD": "Children Policy",
    "RPLI-WLA": "Gram Suraksha — Whole Life",
    "RPLI-EA": "Gram Santosh — Endowment",
    "RPLI-CWLA": "Gram Suvidha — Convertible WLA",
    "RPLI-AEA": "Gram Sumangal — Anticipated Endowment",
    "RPLI-PRIYA": "Gram Priya — 10-Year Money Back",
    "RPLI-CHILD": "Gram Bal Jeevan Bima"
};
function policyLabel(key) {
    return POLICY_LABELS[key] ?? key;
}
function eligibilityVerdicts(family, entryAge) {
    const entries = Object.entries(POSTAL_POLICY_LIMITS).filter(([key])=>family === "ALL" || key.startsWith(family === "PLI" ? "PLI-" : "RPLI-"));
    const verdicts = entries.map(([key, limits])=>{
        const [fam, cls] = key.split("-");
        const base = {
            key,
            family: fam,
            policyClass: cls,
            label: policyLabel(key),
            entryMin: limits.entryMin,
            entryMax: limits.entryMax,
            childAgeBased: !!limits.childAgeBased,
            eligible: null,
            chip: "Enter DOB",
            reason: limits.childAgeBased ? "Entry-age window is checked against the child's age (5 to 20 years)." : `Entry-age window: ${limits.entryMin} to ${limits.entryMax} years.`
        };
        if (entryAge === null) return base;
        const who = limits.childAgeBased ? "child" : "customer";
        if (entryAge < limits.entryMin) {
            const yearsToEligibility = limits.entryMin - entryAge;
            return {
                ...base,
                eligible: false,
                chip: `Opens in ${yearsToEligibility}y`,
                reason: `Entry window opens at age ${limits.entryMin} — the ${who} is ${yearsToEligibility} year${yearsToEligibility > 1 ? "s" : ""} away from it.`,
                yearsToEligibility
            };
        }
        if (entryAge > limits.entryMax) {
            const yearsPast = entryAge - limits.entryMax;
            return {
                ...base,
                eligible: false,
                chip: `${yearsPast}y past limit`,
                reason: `Entry window closed at age ${limits.entryMax} — the ${who} is ${yearsPast} year${yearsPast > 1 ? "s" : ""} past it.`,
                yearsPast
            };
        }
        return {
            ...base,
            eligible: true,
            chip: "Eligible now",
            reason: `${who === "child" ? "Child's age" : "Age"} ${entryAge} is inside the ${limits.entryMin}–${limits.entryMax} entry window.`
        };
    });
    return verdicts;
}
function bestAlternativeFor(verdict, all) {
    const eligible = all.filter((v)=>v.family === verdict.family && v.eligible === true);
    if (eligible.length === 0) return null;
    return eligible.reduce((best, v)=>v.entryMax > best.entryMax ? v : best, eligible[0]);
}
const INDICATIVE_TOLERANCE_PERCENT = 15;
const INDICATIVE_TOLERANCE_PERCENT_CHILD = 20;
const INDICATIVE_DISCLOSURE = "Indicative estimate only — derived from the verified PLI Endowment reference table (2022) with class, family and mode adjustments. It is not an official premium. Get the exact figure from the official PLI/RPLI quote or a Head Post Office PLI counter.";
/**
 * Class multipliers — how each policy class prices relative to the EA anchor
 * for the same entry age and equivalent term:
 * - WLA / CWLA: SA is paid at 80 (not at a chosen maturity), and premiums
 *   cease at 60 → structurally cheaper (≈ 0.72).
 * - AEA: survival benefits are paid before maturity, so the same term costs
 *   more (≈ 1.15).
 * - YS: two lives under one endowment (≈ 1.10).
 * - CHILD: child-age rates are favourable (≈ 0.95).
 * - PRIYA: very short 10-year money-back (≈ 1.12).
 */ const CLASS_PREMIUM_FACTORS = {
    WLA: 0.72,
    EA: 1.0,
    CWLA: 0.72,
    AEA: 1.15,
    YS: 1.10,
    CHILD: 0.95,
    PRIYA: 1.12
};
/** RPLI pool pricing relative to PLI for the same class and term (indicative). */ const RPLI_FAMILY_FACTOR = 1.08;
const MODE_REBATE_FACTORS = {
    Monthly: 1.0,
    Quarterly: 0.99,
    "Half-yearly": 0.985,
    Annual: 0.98
};
/** First-year premiums carry 4.5% tax vs 2.25% for renewals — blended average. */ const FIRST_YEAR_TAX_BLEND = 0.965;
function paymentsPerYear(frequency) {
    return frequency === "Monthly" ? 12 : frequency === "Quarterly" ? 4 : frequency === "Half-yearly" ? 2 : 1;
}
function eaAnchorMonthlyPremium(entryAge, maturityAge) {
    const maturities = [
        ...EA_MATURITY_AGES
    ];
    const mLo = maturities[0];
    const mHi = maturities[maturities.length - 1];
    const clampedM = Math.max(mLo, Math.min(mHi, maturityAge));
    const col = (age, maturity)=>{
        const row = EA_PREMIUM_TABLE_SA_100000[age];
        const cell = row?.[maturity];
        return cell ? cell.monthlyInitial : null;
    };
    const ages = Object.keys(EA_PREMIUM_TABLE_SA_100000).map(Number).sort((a, b)=>a - b);
    const minAge = ages[0];
    const maxAge = ages[ages.length - 1];
    /** Value of one maturity column at any entry age: exact cell, or slope extrapolation. */ const columnAt = (maturity, age)=>{
        const exact = col(age, maturity);
        if (exact !== null) return exact;
        // Rows that actually carry this column (columns stop at short terms).
        const rowsWith = ages.filter((a)=>col(a, maturity) !== null);
        if (rowsWith.length === 0) return null;
        const slope = (a, b)=>{
            const va = col(a, maturity);
            const vb = col(b, maturity);
            return va !== null && vb !== null && vb > va ? vb - va : null;
        };
        if (age > rowsWith[rowsWith.length - 1]) {
            // Beyond the last offered row (older age, or extrapolating past 36).
            const lastAge = rowsWith[rowsWith.length - 1];
            const prevAge = rowsWith[rowsWith.length - 2] ?? lastAge - 1;
            const edge = col(lastAge, maturity);
            if (edge === null) return null;
            const s = slope(prevAge, lastAge) ?? 18;
            return Math.min(2600, edge + s * (age - lastAge));
        }
        if (age < rowsWith[0]) {
            // Younger than the first row (children policies).
            const firstAge = rowsWith[0];
            const nextAge = rowsWith[1] ?? firstAge + 1;
            const edge = col(firstAge, maturity);
            if (edge === null) return null;
            const s = slope(firstAge, nextAge) ?? 18;
            return Math.max(30, edge - s * (firstAge - age));
        }
        return null; // hole between rows with no slope context — fall through
    };
    // Neighbouring maturity columns around the (clamped) requested maturity.
    const lo = maturities.filter((m)=>m <= clampedM).pop();
    const hi = maturities.find((m)=>m >= clampedM);
    if (lo === undefined || hi === undefined) return null;
    const a = lo === hi ? columnAt(lo, entryAge) : columnAt(lo, entryAge);
    const b = columnAt(hi, entryAge);
    if (a === null && b === null) return null;
    if (a === null) return b;
    if (b === null) return a;
    if (lo === hi) return Math.max(30, Math.min(a, 2600));
    const t = (clampedM - lo) / (hi - lo);
    const value = a + (b - a) * t;
    return Math.max(30, Math.min(value, 2600));
}
function estimateIndicativePremium(input) {
    const { family, policyClass, entryAge, sumAssured } = input;
    const frequency = input.frequency ?? "Monthly";
    const limits = getPolicyLimits(family, policyClass);
    if (!limits || sumAssured <= 0 || entryAge < 0) return null;
    const scale = sumAssured / 100000;
    // Resolve the premium-billing term and the anchor maturity age.
    let premiumTermYears;
    let anchorMaturity;
    let fromReferenceTable = false;
    let methodNote;
    if (policyClass === "WLA" || policyClass === "CWLA") {
        premiumTermYears = Math.max(5, (limits.premiumCeasingAge ?? 60) - entryAge);
        anchorMaturity = 60;
        methodNote = policyClass === "CWLA" ? "Anchored to the EA table at premium-ceasing age 60 with the whole-life class factor; premium rises to the Endowment rate if converted after 5–6 years." : "Anchored to the EA table at premium-ceasing age 60 with the whole-life class factor (SA pays at 80, premiums stop at 60).";
    } else if (policyClass === "EA" || policyClass === "YS") {
        const maturityAge = input.maturityAge ?? limits.maturityAges?.[Math.floor((limits.maturityAges?.length ?? 0) / 2)] ?? 60;
        premiumTermYears = Math.max(5, maturityAge - entryAge);
        anchorMaturity = maturityAge;
        methodNote = policyClass === "YS" ? "EA anchor for the same maturity age with the joint-life (two-lives) class factor." : "Scaled directly from the verified PLI Endowment reference table (Ver 4, 26.06.2022).";
        if (family === "PLI" && policyClass === "EA") {
            const cell = EA_PREMIUM_TABLE_SA_100000[entryAge]?.[maturityAge];
            if (cell) fromReferenceTable = true;
        }
    } else if (policyClass === "AEA" || policyClass === "PRIYA") {
        const term = input.termYears ?? limits.terms?.[0] ?? 15;
        premiumTermYears = term;
        anchorMaturity = entryAge + term;
        methodNote = `EA anchor for an equivalent ${term}-year term with the money-back class factor (survival benefits paid before maturity).`;
    } else {
        // CHILD
        const term = input.termYears ?? 15;
        premiumTermYears = term;
        anchorMaturity = 35;
        methodNote = "EA young-age anchor with the child-policy class factor; child premiums are favourable and the term is indicative.";
    }
    const anchor = eaAnchorMonthlyPremium(policyClass === "CHILD" ? Math.min(entryAge, 19) : entryAge, anchorMaturity);
    if (anchor === null) return null;
    const ages = Object.keys(EA_PREMIUM_TABLE_SA_100000).map(Number);
    const extrapolated = entryAge < Math.min(...ages) || entryAge > Math.max(...ages);
    const classFactor = CLASS_PREMIUM_FACTORS[policyClass];
    const familyFactor = family === "RPLI" ? RPLI_FAMILY_FACTOR : 1;
    const childDiscount = policyClass === "CHILD" ? Math.pow(0.97, Math.max(0, 19 - entryAge)) : 1;
    let monthlyPremium;
    let totalOutlay;
    if (fromReferenceTable) {
        const cell = EA_PREMIUM_TABLE_SA_100000[entryAge][anchorMaturity];
        monthlyPremium = Math.round(cell.monthlyInitial * scale);
        totalOutlay = Math.round(cell.totalPremium * scale);
    } else {
        monthlyPremium = Math.round(anchor * scale * classFactor * familyFactor * childDiscount);
        totalOutlay = Math.round(monthlyPremium * 12 * premiumTermYears * FIRST_YEAR_TAX_BLEND);
    }
    const rebate = MODE_REBATE_FACTORS[frequency];
    const annualOutlay = Math.round(monthlyPremium * 12 * rebate);
    const billedPerPeriod = frequency === "Monthly" ? monthlyPremium : frequency === "Quarterly" ? Math.round(monthlyPremium * 3 * rebate) : frequency === "Half-yearly" ? Math.round(monthlyPremium * 6 * rebate) : Math.round(monthlyPremium * 12 * rebate);
    const adjustedTotalOutlay = fromReferenceTable ? totalOutlay : Math.round(totalOutlay * rebate);
    const tolerancePercent = fromReferenceTable ? 10 : policyClass === "CHILD" || extrapolated ? INDICATIVE_TOLERANCE_PERCENT_CHILD : INDICATIVE_TOLERANCE_PERCENT;
    return {
        monthlyPremium,
        frequency,
        billedPerPeriod,
        annualOutlay,
        premiumTermYears,
        totalOutlay: adjustedTotalOutlay,
        tolerancePercent,
        band: {
            low: Math.round(monthlyPremium * (1 - tolerancePercent / 100)),
            high: Math.round(monthlyPremium * (1 + tolerancePercent / 100))
        },
        fromReferenceTable,
        methodNote
    };
}
function aeaMoneyBackSchedule(termYears) {
    if (termYears === 20) {
        return [
            8,
            12,
            16
        ].map((year)=>({
                year,
                pct: 20,
                isMaturity: false
            })).concat({
            year: 20,
            pct: 40,
            isMaturity: true
        });
    }
    return [
        6,
        9,
        12
    ].map((year)=>({
            year,
            pct: 20,
            isMaturity: false
        })).concat({
        year: 15,
        pct: 40,
        isMaturity: true
    });
}
function priyaMoneyBackSchedule() {
    return [
        {
            year: 4,
            pct: 20,
            isMaturity: false
        },
        {
            year: 7,
            pct: 20,
            isMaturity: false
        },
        {
            year: 10,
            pct: 60,
            isMaturity: true
        }
    ];
}
function maturityLadderRows(input) {
    const { family, policyClass, entryAge, sumAssured } = input;
    const frequency = input.frequency ?? "Monthly";
    const limits = getPolicyLimits(family, policyClass);
    if (!limits || sumAssured <= 0) return [];
    const rows = [];
    if (policyClass === "WLA" || policyClass === "CWLA") {
        const bonus = estimateReversionaryBonus(family, policyClass, sumAssured, 80 - entryAge);
        const premium = estimateIndicativePremium({
            family,
            policyClass,
            entryAge,
            sumAssured,
            frequency
        });
        if (bonus && premium) {
            rows.push({
                label: "Cover to age 80",
                maturityAge: 80,
                termYears: 80 - entryAge,
                premiumTermYears: premium.premiumTermYears,
                premium,
                bonusEstimate: bonus,
                premiumCeasingAge: 60
            });
        }
        return rows;
    }
    if (policyClass === "AEA" || policyClass === "PRIYA") {
        for (const term of limits.terms ?? []){
            // Money-back maturities are capped at age 60 like endowment maturities —
            // a 20-year term is only offered while entryAge + 20 ≤ 60.
            if (entryAge + term > 60) continue;
            const bonus = estimateReversionaryBonus(family, policyClass, sumAssured, term);
            const premium = estimateIndicativePremium({
                family,
                policyClass,
                entryAge,
                sumAssured,
                frequency,
                termYears: term
            });
            if (bonus && premium) {
                rows.push({
                    label: `${term}-year money back`,
                    maturityAge: entryAge + term,
                    termYears: term,
                    premiumTermYears: term,
                    premium,
                    bonusEstimate: bonus,
                    moneyBack: policyClass === "PRIYA" ? priyaMoneyBackSchedule() : aeaMoneyBackSchedule(term)
                });
            }
        }
        return rows;
    }
    if (policyClass === "CHILD") {
        // Children-policy premiums are driven by the child's age; the term is
        // chosen at underwriting (10–20 yrs). One indicative row avoids implying
        // a term-specific premium that the anchor cannot honestly distinguish.
        const term = 15;
        const bonus = estimateReversionaryBonus(family, policyClass, sumAssured, term);
        const premium = estimateIndicativePremium({
            family,
            policyClass,
            entryAge,
            sumAssured,
            frequency,
            termYears: term
        });
        if (bonus && premium) {
            rows.push({
                label: "Child endowment (indicative 15-year term)",
                maturityAge: entryAge + term,
                termYears: term,
                premiumTermYears: term,
                premium,
                bonusEstimate: bonus
            });
        }
        return rows;
    }
    // EA / YS — one row per achievable maturity age.
    for (const maturityAge of limits.maturityAges ?? []){
        const termYears = maturityAge - entryAge;
        if (termYears < 5) continue;
        const bonus = estimateReversionaryBonus(family, policyClass, sumAssured, termYears);
        const premium = estimateIndicativePremium({
            family,
            policyClass,
            entryAge,
            sumAssured,
            frequency,
            maturityAge
        });
        if (bonus && premium) {
            rows.push({
                label: `Mature at ${maturityAge}`,
                maturityAge,
                termYears,
                premiumTermYears: premium.premiumTermYears,
                premium,
                bonusEstimate: bonus
            });
        }
    }
    return rows;
}
function schemeComparisonRows(family, entryAge, sumAssured, frequency) {
    const verdicts = eligibilityVerdicts(family, entryAge);
    return verdicts.map((verdict)=>{
        const rows = entryAge !== null && verdict.eligible === true ? maturityLadderRows({
            family: verdict.family,
            policyClass: verdict.policyClass,
            entryAge,
            sumAssured,
            frequency
        }) : [];
        const bestPremium = rows.length > 0 ? rows.reduce((min, r)=>r.premium.monthlyPremium < min.premium.monthlyPremium ? r : min, rows[0]) : null;
        const bestMaturityRow = rows.length > 0 ? rows.reduce((max, r)=>r.bonusEstimate.maturityEstimate > max.bonusEstimate.maturityEstimate ? r : max, rows[0]) : null;
        return {
            key: verdict.key,
            family: verdict.family,
            policyClass: verdict.policyClass,
            label: verdict.label,
            verdict,
            entryWindow: `${verdict.entryMin}–${verdict.entryMax}`,
            bonusRate: BONUS_RATES_FY2026_27[verdict.family]?.[verdict.policyClass] ?? 0,
            startingMonthlyPremium: bestPremium ? bestPremium.premium.monthlyPremium : null,
            startingPremiumIsReference: bestPremium?.premium.fromReferenceTable ?? false,
            bestMaturity: bestMaturityRow ? {
                value: bestMaturityRow.bonusEstimate.maturityEstimate,
                atAge: bestMaturityRow.maturityAge,
                termYears: bestMaturityRow.termYears
            } : null,
            loanAfterYrs: loanMinimumMonths(verdict.policyClass) !== null ? loanMinimumMonths(verdict.policyClass) / 12 : null,
            surrenderAfterYrs: isSurrenderPolicyClass(verdict.policyClass) ? 3 : null,
            moneyBack: verdict.policyClass === "AEA" || verdict.policyClass === "PRIYA"
        };
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/academyProgress.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * DAK 360 — Academy reading progress (client-side, localStorage)
 *
 * Tracks which chapters have been marked as read and the last chapter
 * opened, so the shelf can show "Continue reading" and each book can
 * show per-chapter read state.
 *
 * Exposed as an external store (snapshot + subscribe) so components can
 * read it with React's useSyncExternalStore — SSR-safe, lint-clean and
 * always current. All access is guarded for server rendering.
 */ __turbopack_context__.s([
    "EMPTY_PROGRESS",
    ()=>EMPTY_PROGRESS,
    "getServerProgress",
    ()=>getServerProgress,
    "loadProgress",
    ()=>loadProgress,
    "markRead",
    ()=>markRead,
    "markUnread",
    ()=>markUnread,
    "resetProgress",
    ()=>resetProgress,
    "setLastOpened",
    ()=>setLastOpened,
    "subscribeAcademyProgress",
    ()=>subscribeAcademyProgress
]);
const STORAGE_KEY = "dak360.academy.progress.v1";
const EMPTY_PROGRESS = {
    read: [],
    last: null
};
const listeners = new Set();
/** Parsed-snapshot cache — keeps getSnapshot referentially stable. */ let cached = null;
function isProgress(value) {
    if (!value || typeof value !== "object") return false;
    const candidate = value;
    return Array.isArray(candidate.read) && (candidate.last === null || typeof candidate.last === "object");
}
function loadProgress() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (cached) return cached;
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (isProgress(parsed)) {
                cached = {
                    read: parsed.read.filter((id)=>typeof id === "string"),
                    last: parsed.last ?? null
                };
                return cached;
            }
        }
    } catch  {
    // Corrupt storage is treated as no progress — never break studying.
    }
    cached = EMPTY_PROGRESS;
    return cached;
}
function persist(progress) {
    cached = progress;
    if ("TURBOPACK compile-time truthy", 1) {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
        } catch  {
        // Private browsing / quota: reading still works, saving silently skipped.
        }
    }
    for (const listener of listeners)listener(progress);
}
function markRead(chapterId, bookId) {
    const progress = loadProgress();
    if (!progress.read.includes(chapterId)) {
        persist({
            ...progress,
            read: [
                ...progress.read,
                chapterId
            ]
        });
    }
}
function markUnread(chapterId) {
    const progress = loadProgress();
    persist({
        ...progress,
        read: progress.read.filter((id)=>id !== chapterId)
    });
}
function setLastOpened(bookId, chapterId) {
    const progress = loadProgress();
    persist({
        ...progress,
        last: {
            bookId,
            chapterId
        }
    });
}
function resetProgress() {
    persist(EMPTY_PROGRESS);
}
function subscribeAcademyProgress(onChange) {
    listeners.add(onChange);
    const onStorage = (event)=>{
        if (event.key === STORAGE_KEY) {
            cached = null;
            onChange();
        }
    };
    window.addEventListener("storage", onStorage);
    return ()=>{
        listeners.delete(onChange);
        window.removeEventListener("storage", onStorage);
    };
}
function getServerProgress() {
    return EMPTY_PROGRESS;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/advisorSchemeComparison.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildAdvisorSchemeComparisons",
    ()=>buildAdvisorSchemeComparisons
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$currentSchemeRates$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/currentSchemeRates.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postalCalculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/postalCalculator.ts [app-client] (ecmascript)");
;
;
const SCHEME_NAMES = {
    RD: "Recurring Deposit",
    TD: "Time Deposit (5-year)",
    MIS: "Monthly Income Scheme",
    SCSS: "Senior Citizen Savings Scheme",
    NSC: "National Savings Certificate",
    KVP: "Kisan Vikas Patra",
    PPF: "Public Provident Fund",
    SSY: "Sukanya Samriddhi Account",
    MSSC: "Mahila Samman Savings Certificate"
};
function annualContribution(amount, mode) {
    return mode === "monthly" ? amount * 12 : amount;
}
function asRow(input, code) {
    const rate = code === "TD" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$currentSchemeRates$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CURRENT_TD_RATES"][60] : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$currentSchemeRates$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CURRENT_SCHEME_RATES"][code].rate;
    const baseRate = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$currentSchemeRates$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CURRENT_SCHEME_RATES"][code];
    const annualAmount = annualContribution(input.amount, input.mode);
    let months = 60;
    let principal = input.amount;
    let monthlyDeposit = 0;
    let compounding = "annual";
    let amountBasis = input.mode === "monthly" ? `₹${input.amount.toLocaleString("en-IN")}/month` : `₹${input.amount.toLocaleString("en-IN")} one-time`;
    let eligibilityNote = "Verify scheme-specific account-opening conditions at the post office.";
    if (code === "RD") {
        if (input.mode !== "monthly") return null;
        monthlyDeposit = input.amount;
        principal = 0;
        compounding = "quarterly";
        amountBasis = `₹${input.amount.toLocaleString("en-IN")}/month for 5 years`;
    } else if (code === "TD") {
        if (input.mode !== "lumpsum") return null;
        months = 60;
        compounding = "quarterly";
    } else if (code === "MIS") {
        if (input.mode !== "lumpsum") return null;
        months = 60;
        eligibilityNote = "Monthly payout comparison; confirm account and deposit limits officially.";
    } else if (code === "SCSS") {
        if (input.mode !== "lumpsum" || input.age < 60) return null;
        months = 60;
        eligibilityNote = `Profile age ${input.age}: standard 60+ screen met; verify any retirement-category condition officially.`;
    } else if (code === "NSC") {
        if (input.mode !== "lumpsum") return null;
        months = 60;
    } else if (code === "KVP") {
        if (input.mode !== "lumpsum") return null;
        months = 115;
        eligibilityNote = "The current rate layer states the applicable 115-month doubling period; verify account-opening conditions officially.";
    } else if (code === "PPF") {
        principal = annualAmount;
        months = 180;
        amountBasis = `${input.mode === "monthly" ? `₹${input.amount.toLocaleString("en-IN")}/month → ` : ""}₹${annualAmount.toLocaleString("en-IN")}/year for 15 years`;
        eligibilityNote = "Annual contribution projection; verify annual contribution limits and account eligibility officially.";
    } else if (code === "SSY") {
        if (!input.hasGirlChild || input.girlChildAge > 10) return null;
        principal = annualAmount;
        months = Math.max(0, 21 * 12 - input.girlChildAge * 12);
        amountBasis = `${input.mode === "monthly" ? `₹${input.amount.toLocaleString("en-IN")}/month → ` : ""}₹${annualAmount.toLocaleString("en-IN")}/year; deposits capped at 15 years`;
        eligibilityNote = `Child age ${input.girlChildAge}: preliminary advisor screen only; confirm official SSY eligibility and deposit limits.`;
    } else if (code === "MSSC") {
        if (input.mode !== "lumpsum") return null;
        months = 24;
        compounding = "quarterly";
        eligibilityNote = "MSSC is for women depositors (a guardian can open for a minor girl); ₹2 lakh cap per financial year in aggregate.";
    }
    const calculation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postalCalculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculatePostalProjection"])({
        code,
        interestRate: rate,
        compounding,
        principal,
        monthlyDeposit,
        months
    });
    if (!calculation) return null;
    const isPayout = code === "MIS" || code === "SCSS";
    return {
        code,
        name: SCHEME_NAMES[code],
        term: code === "KVP" ? "115 months" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postalCalculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTenure"])(months),
        currentRate: code === "TD" ? `${rate.toFixed(1)}% p.a. · 5-year TD` : baseRate.label,
        amountBasis,
        resultLabel: isPayout ? "Principal at maturity" : "Illustrative maturity value",
        resultValue: calculation.maturityValue,
        periodicPayout: calculation.periodicPayout,
        eligibilityNote
    };
}
function buildAdvisorSchemeComparisons(input) {
    if (input.age < 18 || input.amount <= 0) return [];
    const codes = [
        "RD",
        "TD",
        "MIS",
        "SCSS",
        "NSC",
        "KVP",
        "PPF",
        "SSY",
        "MSSC"
    ];
    return codes.map((code)=>asRow(input, code)).filter((row)=>row !== null);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/bookingRates.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* ─────────────────────────────────────────────────────────────────────
 * bookingRates.ts — India Post domestic tariff engine (verified source)
 *
 * All rates come from the first-party pages harvested into the platform:
 *   · Domestic Tariff page (letters, cards, book post, Gyan Post)
 *   · India Post Parcel (Retail) — effective 01.08.2026 (S.O. 4241(E))
 *   · Speed Post Parcel (Retail) — effective 01.08.2026 (S.O. 4241(E))
 *   · Speed Post Document — current listed opening slab
 * Every quote returns its own method note, source and effective date.
 * ───────────────────────────────────────────────────────────────────── */ __turbopack_context__.s([
    "BOOKING_SERVICES_META",
    ()=>BOOKING_SERVICES_META,
    "DESTINATION_BANDS",
    ()=>DESTINATION_BANDS,
    "EMO_MAX_AMOUNT",
    ()=>EMO_MAX_AMOUNT,
    "EMO_PER_20_COMMISSION",
    ()=>EMO_PER_20_COMMISSION,
    "GST_RATE",
    ()=>GST_RATE,
    "GYAN_POST_MAX_GRAMS",
    ()=>GYAN_POST_MAX_GRAMS,
    "IMO_MAX_AMOUNT",
    ()=>IMO_MAX_AMOUNT,
    "IMO_MIN_AMOUNT",
    ()=>IMO_MIN_AMOUNT,
    "PARCEL_ADDL_PER_KG",
    ()=>PARCEL_ADDL_PER_KG,
    "PARCEL_CONTRACT_DISCOUNTS",
    ()=>PARCEL_CONTRACT_DISCOUNTS,
    "PARCEL_MAX_DIMENSION_CM",
    ()=>PARCEL_MAX_DIMENSION_CM,
    "PARCEL_MAX_GRAMS",
    ()=>PARCEL_MAX_GRAMS,
    "PARCEL_SERVICE_STANDARDS",
    ()=>PARCEL_SERVICE_STANDARDS,
    "PARCEL_SLABS",
    ()=>PARCEL_SLABS,
    "PARCEL_WALKIN_DISCOUNTS",
    ()=>PARCEL_WALKIN_DISCOUNTS,
    "SPEED_DOC_MAX_GRAMS",
    ()=>SPEED_DOC_MAX_GRAMS,
    "SPEED_PARCEL_ADDL_PER_KG",
    ()=>SPEED_PARCEL_ADDL_PER_KG,
    "SPEED_PARCEL_SLABS",
    ()=>SPEED_PARCEL_SLABS,
    "SPEED_POD_FEE",
    ()=>SPEED_POD_FEE,
    "VOLUMETRIC_DIVISOR",
    ()=>VOLUMETRIC_DIVISOR,
    "billableWeight",
    ()=>billableWeight,
    "quoteBooking",
    ()=>quoteBooking,
    "quoteEMO",
    ()=>quoteEMO,
    "volumetricWeightKg",
    ()=>volumetricWeightKg
]);
const DESTINATION_BANDS = [
    {
        id: "local",
        label: "Local",
        hint: "Within the same city / town"
    },
    {
        id: "within-state",
        label: "Within State",
        hint: "Origin and destination in the same state"
    },
    {
        id: "zone-metro",
        label: "Zone / Metro",
        hint: "Same postal zone or a metro destination"
    },
    {
        id: "other-states",
        label: "Other States",
        hint: "Any other state across India"
    }
];
const GST_RATE = 0.18;
const SPEED_POD_FEE = 10;
const DOMESTIC_TARIFF_URL = "https://www.indiapost.gov.in/mailproducts/domesticservices/domestictariff";
const PARCEL_RETAIL_URL = "https://www.indiapost.gov.in/mailproducts/domesticservices/indiapostparcel";
const SPEED_POST_URL = "https://www.indiapost.gov.in/mailproducts/premiumservices/speedpostparcel";
const PARCEL_SLABS = [
    {
        maxGrams: 500,
        label: "Up to 500 g",
        local: 28,
        withinState: 65,
        zoneMetro: 70,
        otherStates: 72
    },
    {
        maxGrams: 1000,
        label: "501–1000 g",
        local: 48,
        withinState: 91,
        zoneMetro: 106,
        otherStates: 114
    },
    {
        maxGrams: 1500,
        label: "1001–1500 g",
        local: 60,
        withinState: 117,
        zoneMetro: 142,
        otherStates: 171
    },
    {
        maxGrams: 2000,
        label: "1501–2000 g",
        local: 87,
        withinState: 160,
        zoneMetro: 198,
        otherStates: 239
    },
    {
        maxGrams: 3000,
        label: "2001–3000 g",
        local: 116,
        withinState: 219,
        zoneMetro: 277,
        otherStates: 337
    },
    {
        maxGrams: 4000,
        label: "3001–4000 g",
        local: 145,
        withinState: 268,
        zoneMetro: 344,
        otherStates: 420
    },
    {
        maxGrams: 5000,
        label: "4001–5000 g",
        local: 174,
        withinState: 324,
        zoneMetro: 420,
        otherStates: 515
    }
];
const PARCEL_ADDL_PER_KG = {
    local: 30,
    "within-state": 50,
    "zone-metro": 70,
    "other-states": 90
};
const SPEED_PARCEL_ADDL_PER_KG = {
    local: 35,
    "within-state": 60,
    "zone-metro": 95,
    "other-states": 120
};
const SPEED_PARCEL_SLABS = [
    {
        maxGrams: 500,
        label: "Up to 500 g",
        local: 28,
        withinState: 76,
        zoneMetro: 82,
        otherStates: 90
    },
    {
        maxGrams: 1000,
        label: "501–1000 g",
        local: 48,
        withinState: 101,
        zoneMetro: 137,
        otherStates: 143
    },
    {
        maxGrams: 1500,
        label: "1001–1500 g",
        local: 60,
        withinState: 130,
        zoneMetro: 182,
        otherStates: 228
    },
    {
        maxGrams: 2000,
        label: "1501–2000 g",
        local: 87,
        withinState: 178,
        zoneMetro: 254,
        otherStates: 319
    },
    {
        maxGrams: 3000,
        label: "2001–3000 g",
        local: 116,
        withinState: 243,
        zoneMetro: 355,
        otherStates: 450
    },
    {
        maxGrams: 4000,
        label: "3001–4000 g",
        local: 145,
        withinState: 298,
        zoneMetro: 441,
        otherStates: 560
    },
    {
        maxGrams: 5000,
        label: "4001–5000 g",
        local: 174,
        withinState: 361,
        zoneMetro: 539,
        otherStates: 686
    }
];
const PARCEL_MAX_GRAMS = 35000; // 35 kg gross/volumetric cap
const SPEED_DOC_MAX_GRAMS = 500; // documents up to 500 g
const GYAN_POST_MAX_GRAMS = 500;
const PARCEL_SERVICE_STANDARDS = {
    title: "Service Standards for Delivery (Booking to Delivery)",
    rows: [
        {
            category: "Local *",
            time: "1–2 Days"
        },
        {
            category: "Metro–Metro",
            time: "1–3 Days"
        },
        {
            category: "State Capital to State Capital",
            time: "1–4 Days"
        },
        {
            category: "Same State",
            time: "1–4 Days"
        },
        {
            category: "Rest of the Country",
            time: "4–5 Days"
        }
    ],
    branchOfficeNote: "For all categories of parcel, delivery in Branch Offices takes one additional day.",
    localMeans: [
        "Articles booked and to be delivered within identified PIN codes for Metro Cities.",
        "Articles booked and to be delivered within Municipality limits for cities other than Metro cities.",
        "Articles booked and to be delivered within the same PIN-code delivery jurisdiction for Small Towns (Kasbas) or Mufussil areas having no defined town delivery area."
    ]
};
const PARCEL_WALKIN_DISCOUNTS = {
    title: "Walk-in customer discounts — daily revenue",
    rows: [
        {
            daily: "₹2,000 – ₹1,00,000",
            discount: "5%"
        },
        {
            daily: "Above ₹1,00,000",
            discount: "10%"
        }
    ],
    note: "Applicable with the same sender’s address, irrespective of the number of bookings in a day."
};
const PARCEL_CONTRACT_DISCOUNTS = {
    title: "Contractual discount structure (effective 01.08.2026)",
    rows: [
        {
            monthly: "₹50,000 – ₹5,00,000",
            credit: "5%",
            advance: "7%"
        },
        {
            monthly: "₹5,00,001 – ₹25,00,000",
            credit: "7%",
            advance: "9%"
        },
        {
            monthly: "₹25,00,001 – ₹1,00,00,000",
            credit: "10%",
            advance: "12%"
        },
        {
            monthly: "₹1,00,00,001 – ₹5,00,00,000",
            credit: "12%",
            advance: "14%"
        },
        {
            monthly: "₹5,00,00,001 and above",
            credit: "15%",
            advance: "17%"
        }
    ],
    note: "Applicable to contractual customers of India Post Parcel and Speed Post Parcel with effect from 01.08.2026, and subject to review from time to time. GST extra on all parcel tariffs."
};
/* map band ids to slab table keys */ const BAND_KEY = {
    local: "local",
    "within-state": "withinState",
    "zone-metro": "zoneMetro",
    "other-states": "otherStates"
};
const round2 = (n)=>Math.round(n * 100) / 100;
function parcelSlabQuote(weight, band, slabs, addlPerKg) {
    const key = BAND_KEY[band];
    const slab = slabs.find((s)=>weight <= s.maxGrams);
    if (slab) return {
        amount: slab[key],
        slabLabel: slab.label,
        extraKg: 0
    };
    const last = slabs[slabs.length - 1];
    const extraGrams = weight - last.maxGrams;
    const extraKg = Math.ceil(extraGrams / 1000);
    const amount = last[key] + extraKg * addlPerKg[band];
    const extraLabel = `${last.label} + ${extraKg} × ₹${addlPerKg[band]} per additional kg`;
    return {
        amount,
        slabLabel: extraLabel,
        extraKg
    };
}
function quoteBooking(input) {
    const { service } = input;
    const weight = Math.round(input.weightGrams);
    if (!Number.isFinite(weight) || weight <= 0) return null;
    /* Letter — ₹5 up to 20 g, ₹5 per additional 20 g or fraction */ if (service === "letter") {
        const steps = weight <= 20 ? 1 : 1 + Math.ceil((weight - 20) / 20);
        const amount = steps * 5;
        return {
            service,
            baseAmount: amount,
            podFee: null,
            gstRate: null,
            gstAmount: null,
            totalWithGst: null,
            slabLabel: weight <= 20 ? "Up to 20 g" : `${steps} × 20 g steps`,
            methodNote: weight <= 20 ? "Letter not exceeding 20 g — flat ₹5 from the Domestic Tariff page." : "₹5 for the first 20 g and ₹5 for every further 20 g or fraction thereof.",
            referenceUrl: DOMESTIC_TARIFF_URL,
            effectiveNote: "Domestic Tariff page, reviewed 12 August 2026.",
            warnings: []
        };
    }
    /* Letter Card — flat */ if (service === "letter-card") {
        return {
            service,
            baseAmount: 2.5,
            podFee: null,
            gstRate: null,
            gstAmount: null,
            totalWithGst: null,
            slabLabel: "Per letter card",
            methodNote: "Letter Card — ₹2.50 each, from the Domestic Tariff page.",
            referenceUrl: DOMESTIC_TARIFF_URL,
            effectiveNote: "Domestic Tariff page, reviewed 12 August 2026.",
            warnings: []
        };
    }
    /* Post Card — flat */ if (service === "postcard") {
        return {
            service,
            baseAmount: 0.5,
            podFee: null,
            gstRate: null,
            gstAmount: null,
            totalWithGst: null,
            slabLabel: "Per post card",
            methodNote: "Post Card — 50 paise each, from the Domestic Tariff page.",
            referenceUrl: DOMESTIC_TARIFF_URL,
            effectiveNote: "Domestic Tariff page, reviewed 12 August 2026.",
            warnings: []
        };
    }
    /* Book Post — ₹4 first 50 g, ₹3 per additional 50 g or fraction */ if (service === "book-post") {
        const steps = weight <= 50 ? 1 : 1 + Math.ceil((weight - 50) / 50);
        const amount = 4 + (steps - 1) * 3;
        return {
            service,
            baseAmount: amount,
            podFee: null,
            gstRate: null,
            gstAmount: null,
            totalWithGst: null,
            slabLabel: weight <= 50 ? "First 50 g or fraction" : `${steps} × 50 g steps`,
            methodNote: weight <= 50 ? "Book Post — first fifty grams or fraction thereof, ₹4." : "₹4 for the first 50 g and ₹3 for every additional 50 g or fraction thereof.",
            referenceUrl: DOMESTIC_TARIFF_URL,
            effectiveNote: "Domestic Tariff page, reviewed 12 August 2026.",
            warnings: [
                "Book packets must be open for inspection at booking; maximum 5 kg."
            ]
        };
    }
    /* Gyan Post — two slabs, exclusive of taxes */ if (service === "gyan-post") {
        if (weight > GYAN_POST_MAX_GRAMS) {
            return {
                service,
                baseAmount: 25,
                podFee: null,
                gstRate: null,
                gstAmount: null,
                totalWithGst: null,
                slabLabel: "301–500 g",
                methodNote: "Gyan Post is only listed up to 500 g.",
                referenceUrl: DOMESTIC_TARIFF_URL,
                effectiveNote: "Domestic Tariff page, reviewed 12 August 2026.",
                warnings: [
                    "Gyan Post is listed only up to 500 g — choose Parcel for heavier printed matter."
                ]
            };
        }
        const amount = weight <= 300 ? 20 : 25;
        return {
            service,
            baseAmount: amount,
            podFee: null,
            gstRate: null,
            gstAmount: null,
            totalWithGst: null,
            slabLabel: weight <= 300 ? "Up to 300 g" : "301–500 g",
            methodNote: weight <= 300 ? "Gyan Post up to 300 g — ₹20, exclusive of applicable taxes." : "Gyan Post between 301 and 500 g — ₹25, exclusive of applicable taxes.",
            referenceUrl: DOMESTIC_TARIFF_URL,
            effectiveNote: "Domestic Tariff page, reviewed 12 August 2026.",
            warnings: [
                "Gyan Post rates are stated exclusive of applicable taxes."
            ]
        };
    }
    /* Speed Post Document — verified opening slab up to 50 g */ if (service === "speed-document") {
        const local = input.localDelivery !== false;
        if (weight <= 50) {
            const amount = local ? 19 : 47;
            const gst = round2(amount * GST_RATE);
            return {
                service,
                baseAmount: amount,
                podFee: null,
                gstRate: GST_RATE,
                gstAmount: gst,
                totalWithGst: round2(amount + gst),
                slabLabel: `Up to 50 g — ${local ? "Local" : "across the country"}`,
                methodNote: `Speed Post document up to 50 g — ₹${amount} plus GST as applicable (${local ? "local" : "across the country"}).`,
                referenceUrl: SPEED_POST_URL,
                effectiveNote: "Speed Post document page, reviewed 12 August 2026.",
                warnings: []
            };
        }
        return {
            service,
            baseAmount: 0,
            podFee: null,
            gstRate: null,
            gstAmount: null,
            totalWithGst: null,
            slabLabel: "Above 50 g",
            methodNote: "The reviewed source lists only the opening 50 g document slab (₹19 local / ₹47 across the country plus GST).",
            referenceUrl: SPEED_POST_URL,
            effectiveNote: "Speed Post document page, reviewed 12 August 2026.",
            warnings: [
                "Documents above 50 g follow the full official document slab table, which this reviewed source does not carry.",
                `Speed Post accepts documents up to ${SPEED_DOC_MAX_GRAMS / 1000} kg — a Speed Post Parcel booking is the verified express alternative for the same weight.`
            ]
        };
    }
    /* Parcel family — slab × destination band, GST applicable */ const band = input.band;
    if (!band) return null;
    if (service === "parcel") {
        if (weight > PARCEL_MAX_GRAMS) {
            return {
                service,
                baseAmount: 0,
                podFee: null,
                gstRate: null,
                gstAmount: null,
                totalWithGst: null,
                slabLabel: "Over 35 kg",
                methodNote: "India Post Parcel (Retail) is capped at 35 kg gross or volumetric weight.",
                referenceUrl: PARCEL_RETAIL_URL,
                effectiveNote: "Retail tariff effective 1 August 2026 (S.O. 4241(E)).",
                warnings: [
                    "Maximum gross or defined volumetric weight is 35 kg — heavier articles cannot be booked as retail parcels."
                ]
            };
        }
        const q = parcelSlabQuote(weight, band, PARCEL_SLABS, PARCEL_ADDL_PER_KG);
        if (!q) return null;
        const gst = round2(q.amount * GST_RATE);
        return {
            service,
            baseAmount: q.amount,
            podFee: null,
            gstRate: GST_RATE,
            gstAmount: gst,
            totalWithGst: round2(q.amount + gst),
            slabLabel: q.slabLabel,
            methodNote: `India Post Parcel (Retail) ${q.slabLabel}, ${DESTINATION_BANDS.find((b)=>b.id === band)?.label} column — GST is stated as applicable.`,
            referenceUrl: PARCEL_RETAIL_URL,
            effectiveNote: "Retail tariff effective 1 August 2026 vide S.O. 4241(E), Gazette dated 31.07.2026.",
            warnings: [
                "Packaging, declaration, inscription and prepayment conditions apply before booking.",
                "Volumetric weight may apply — the higher of gross and volumetric weight sets the slab."
            ]
        };
    }
    if (service === "speed-parcel") {
        if (weight > PARCEL_MAX_GRAMS) {
            return {
                service,
                baseAmount: 0,
                podFee: null,
                gstRate: null,
                gstAmount: null,
                totalWithGst: null,
                slabLabel: "Over 35 kg",
                methodNote: "Speed Post Parcel is capped at 35 kg.",
                referenceUrl: SPEED_POST_URL,
                effectiveNote: "Retail tariff effective 1 August 2026 (S.O. 4241(E)).",
                warnings: [
                    "Maximum weight is 35 kg — heavier articles cannot be booked."
                ]
            };
        }
        const q = parcelSlabQuote(weight, band, SPEED_PARCEL_SLABS, SPEED_PARCEL_ADDL_PER_KG);
        if (!q) return null;
        const pod = input.withPod ? SPEED_POD_FEE : null;
        const basePlusPod = pod ? q.amount + pod : q.amount;
        const gst = round2(basePlusPod * GST_RATE);
        return {
            service,
            baseAmount: q.amount,
            podFee: pod,
            gstRate: GST_RATE,
            gstAmount: gst,
            totalWithGst: round2(basePlusPod + gst),
            slabLabel: q.slabLabel,
            methodNote: `Speed Post Parcel (Retail) ${q.slabLabel}, ${DESTINATION_BANDS.find((b)=>b.id === band)?.label} column — GST as applicable${pod ? `, Proof of Delivery ₹${SPEED_POD_FEE} per article added on request` : ""}.`,
            referenceUrl: SPEED_POST_URL,
            effectiveNote: "Retail tariff effective 1 August 2026 vide S.O. 4241(E); page reviewed 12 August 2026.",
            warnings: pod ? [
                "Proof of Delivery is ₹10 per article in addition to Speed Post charges."
            ] : [
                "Proof of Delivery (₹10 per article) is available on request and is not part of the slab rate."
            ]
        };
    }
    return null;
}
const EMO_PER_20_COMMISSION = 1; // ₹ per ₹20 or part thereof
const EMO_MAX_AMOUNT = 5000; // single eMO ceiling
const IMO_MIN_AMOUNT = 1000;
const IMO_MAX_AMOUNT = 50000;
const MONEY_REMITTANCE_URL = "https://www.indiapost.gov.in/money-remittance";
function quoteEMO(amount) {
    const rounded = Math.round(amount);
    const base = {
        referenceUrl: MONEY_REMITTANCE_URL,
        effectiveNote: "Money Remittance service pages, reviewed 13 September 2026."
    };
    if (!Number.isFinite(rounded) || rounded <= 0) {
        return {
            valid: false,
            amount: rounded,
            units: 0,
            commission: 0,
            total: 0,
            methodNote: "Enter the amount to send — the commission appears here.",
            ...base,
            warnings: []
        };
    }
    if (rounded > EMO_MAX_AMOUNT) {
        return {
            valid: false,
            amount: rounded,
            units: 0,
            commission: 0,
            total: 0,
            methodNote: `A single eMO is capped at ₹${EMO_MAX_AMOUNT.toLocaleString("en-IN")}.`,
            ...base,
            warnings: [
                `Split amounts above ₹${EMO_MAX_AMOUNT.toLocaleString("en-IN")} across multiple eMOs, or use iMO (₹${IMO_MIN_AMOUNT.toLocaleString("en-IN")}–₹${IMO_MAX_AMOUNT.toLocaleString("en-IN")} at ₹100 / ₹110 flat).`
            ]
        };
    }
    const units = Math.ceil(rounded / 20);
    const commission = units * EMO_PER_20_COMMISSION;
    return {
        valid: true,
        amount: rounded,
        units,
        commission,
        total: rounded + commission,
        methodNote: `eMO commission — ₹${EMO_PER_20_COMMISSION} for every ₹20 or part thereof (${units} unit${units === 1 ? "" : "s"}).`,
        ...base,
        warnings: []
    };
}
const VOLUMETRIC_DIVISOR = 6000; // cm³ per kg — India Post standard
const PARCEL_MAX_DIMENSION_CM = 100; // standard article cap guidance
function volumetricWeightKg(input) {
    const positive = (n)=>typeof n === "number" && Number.isFinite(n) && n > 0;
    const warnings = [];
    if (input.shape === "box") {
        if (!positive(input.lengthCm) || !positive(input.breadthCm) || !positive(input.heightCm)) {
            return {
                volumetricKg: null,
                formulaNote: "Enter length, breadth and height in centimetres.",
                warnings
            };
        }
        const l = input.lengthCm;
        const b = input.breadthCm;
        const h = input.heightCm;
        const vol = l * b * h / VOLUMETRIC_DIVISOR;
        const note = `${l} × ${b} × ${h} cm ÷ ${VOLUMETRIC_DIVISOR} = ${vol.toFixed(2)} kg`;
        if (Math.max(l, b, h) > PARCEL_MAX_DIMENSION_CM) {
            warnings.push(`Any side above ${PARCEL_MAX_DIMENSION_CM} cm may need prior booking-counter confirmation — oversized articles are accepted at the counter's discretion.`);
        }
        return {
            volumetricKg: Math.round(vol * 100) / 100,
            formulaNote: note,
            warnings
        };
    }
    if (!positive(input.diameterCm) || !positive(input.heightCm)) {
        return {
            volumetricKg: null,
            formulaNote: "Enter the roll's outer diameter and length in centimetres.",
            warnings
        };
    }
    const d = input.diameterCm;
    const h = input.heightCm;
    const vol = Math.PI * Math.pow(d / 2, 2) * h / VOLUMETRIC_DIVISOR;
    const note = `π × (${d} ÷ 2)² × ${h} cm ÷ ${VOLUMETRIC_DIVISOR} = ${vol.toFixed(2)} kg`;
    if (Math.max(d, h) > PARCEL_MAX_DIMENSION_CM) {
        warnings.push(`Rolls longer or wider than ${PARCEL_MAX_DIMENSION_CM} cm may need prior booking-counter confirmation.`);
    }
    return {
        volumetricKg: Math.round(vol * 100) / 100,
        formulaNote: note,
        warnings
    };
}
function billableWeight(grossGrams, volumetricKg) {
    if (!Number.isFinite(grossGrams) || grossGrams <= 0) return null;
    if (volumetricKg === null || !Number.isFinite(volumetricKg)) {
        return {
            billableGrams: Math.round(grossGrams),
            basis: "gross",
            volumetricKg: 0,
            note: "Billed on the gross weight you entered."
        };
    }
    const volGrams = volumetricKg * 1000;
    if (volGrams <= grossGrams) {
        return {
            billableGrams: Math.round(grossGrams),
            basis: volGrams === grossGrams ? "tie" : "gross",
            volumetricKg,
            note: volGrams === grossGrams ? "Gross and volumetric weight are equal — billed at that weight." : `Gross weight is higher (${(grossGrams / 1000).toFixed(2)} kg vs ${volumetricKg.toFixed(2)} kg volumetric) — billed on gross.`
        };
    }
    return {
        billableGrams: Math.ceil(volGrams),
        basis: "volumetric",
        volumetricKg,
        note: `Volumetric weight is higher (${volumetricKg.toFixed(2)} kg vs ${(grossGrams / 1000).toFixed(2)} kg gross) — billed on volumetric.`
    };
}
const BOOKING_SERVICES_META = [
    {
        id: "letter",
        title: "Letter",
        shortTitle: "Letter",
        description: "Documents & correspondence",
        icon: "✉️",
        color: "from-sky-500 to-blue-600",
        needsBand: false,
        weightChips: [
            20,
            40,
            60,
            100
        ],
        counterSteps: [
            "Weigh the letter — postage steps every 20 g",
            "Affix stamps or frank at the counter",
            "Drop in the letter box, or register it for proof"
        ]
    },
    {
        id: "book-post",
        title: "Book Post",
        shortTitle: "Book Post",
        description: "Books & printed matter (max 5 kg)",
        icon: "📚",
        color: "from-amber-500 to-orange-500",
        needsBand: false,
        weightChips: [
            50,
            100,
            250,
            500,
            1000
        ],
        counterSteps: [
            "Packet must be open for inspection at booking",
            "Max 5 kg for book packets",
            "Weigh — steps every 50 g after the first 50 g"
        ]
    },
    {
        id: "gyan-post",
        title: "Gyan Post",
        shortTitle: "Gyan Post",
        description: "Educational material up to 500 g",
        icon: "🎓",
        color: "from-teal-500 to-cyan-600",
        needsBand: false,
        weightChips: [
            100,
            200,
            300,
            400,
            500
        ],
        counterSteps: [
            "For educational and study material",
            "Two slabs: up to 300 g and 301–500 g",
            "Rates are exclusive of applicable taxes"
        ]
    },
    {
        id: "parcel",
        title: "India Post Parcel",
        shortTitle: "Parcel",
        description: "Surface parcel up to 35 kg",
        icon: "📦",
        color: "from-violet-500 to-purple-600",
        needsBand: true,
        weightChips: [
            500,
            1000,
            2000,
            3000,
            5000
        ],
        counterSteps: [
            "Pack and seal; declare contents as merchandise",
            "Write 'India Post Parcel' on the packet and prepay postage",
            "Keep the accountable booking record for tracking"
        ]
    },
    {
        id: "speed-document",
        title: "Speed Post Document",
        shortTitle: "Speed Doc",
        description: "Express documents up to 500 g",
        icon: "⚡",
        color: "from-emerald-500 to-teal-600",
        needsBand: false,
        weightChips: [
            50,
            100,
            250,
            500
        ],
        counterSteps: [
            "Time-bound delivery with tracking number",
            "Opening slab ₹19 local / ₹47 across India + GST",
            "Keep the receipt for tracking"
        ]
    },
    {
        id: "speed-parcel",
        title: "Speed Post Parcel",
        shortTitle: "Speed Parcel",
        description: "Express parcel up to 35 kg",
        icon: "🚚",
        color: "from-rose-500 to-red-600",
        needsBand: true,
        weightChips: [
            500,
            1000,
            2000,
            3000,
            5000
        ],
        counterSteps: [
            "Time-bound parcel with tracking",
            "Volumetric weight may apply; insurance optional",
            "Proof of Delivery ₹10 per article on request"
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/articleNumber.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* Article-number library — the clerk's eye for postal barcodes.
 *
 * The UPU S10 standard: 2-letter service prefix + 9 digits (last one a
 * check digit) + 2-letter country code. Everything here is pure logic so
 * the Barcode Scan tool and its tests share one source of truth. Our own
 * presentation of the official numbering plan. */ __turbopack_context__.s([
    "COUNTRY_NOTES",
    ()=>COUNTRY_NOTES,
    "PREFIX_MAP",
    ()=>PREFIX_MAP,
    "TRACK_URL",
    ()=>TRACK_URL,
    "classifyScannedText",
    ()=>classifyScannedText,
    "decodeArticleNumber",
    ()=>decodeArticleNumber,
    "s10CheckDigit",
    ()=>s10CheckDigit
]);
const PREFIX_MAP = {
    EE: {
        family: "Speed Post (EMS)",
        gradient: "from-red-500 to-orange-500",
        window: "1–5 days",
        note: "Express, end-to-end tracked. Local next-day is common; remote destinations take the outer days."
    },
    EM: {
        family: "Speed Post (EMS)",
        gradient: "from-red-500 to-orange-500",
        window: "1–5 days",
        note: "Express, end-to-end tracked. Local next-day is common; remote destinations take the outer days."
    },
    EF: {
        family: "Speed Post (EMS)",
        gradient: "from-red-500 to-orange-500",
        window: "1–5 days",
        note: "Express, end-to-end tracked. Local next-day is common; remote destinations take the outer days."
    },
    EX: {
        family: "Speed Post (EMS)",
        gradient: "from-red-500 to-orange-500",
        window: "1–5 days",
        note: "Express, end-to-end tracked. Local next-day is common; remote destinations take the outer days."
    },
    RR: {
        family: "Registered Post",
        gradient: "from-sky-500 to-blue-600",
        window: "2–8 days",
        note: "Recorded booking with delivery proof. Slower than Speed Post — the trail is the guarantee, not the speed."
    },
    RN: {
        family: "Registered Post",
        gradient: "from-sky-500 to-blue-600",
        window: "2–8 days",
        note: "Recorded booking with delivery proof. Slower than Speed Post — the trail is the guarantee, not the speed."
    },
    RM: {
        family: "Registered Post",
        gradient: "from-sky-500 to-blue-600",
        window: "2–8 days",
        note: "Recorded booking with delivery proof. Slower than Speed Post — the trail is the guarantee, not the speed."
    },
    CP: {
        family: "Parcel Post",
        gradient: "from-emerald-500 to-teal-600",
        window: "3–8 days",
        note: "Surface movement by default. Distance and connectivity decide the outer days."
    },
    CO: {
        family: "Parcel Post",
        gradient: "from-emerald-500 to-teal-600",
        window: "3–8 days",
        note: "Surface movement by default. Distance and connectivity decide the outer days."
    }
};
const COUNTRY_NOTES = {
    IN: "booked in India",
    US: "United States",
    GB: "United Kingdom",
    AE: "United Arab Emirates",
    SA: "Saudi Arabia",
    SG: "Singapore",
    AU: "Australia",
    CA: "Canada",
    DE: "Germany",
    FR: "France",
    JP: "Japan",
    CN: "China",
    HK: "Hong Kong",
    MY: "Malaysia",
    LK: "Sri Lanka",
    NP: "Nepal",
    BD: "Bangladesh",
    PK: "Pakistan"
};
/* ── The S10 check digit — catch a typo before the counter does.
 * UPU S10: multiply the first 8 digits by 8,6,4,2,3,5,9,7; add them up;
 * check digit = (10 − sum mod 10) mod 10. The 9th digit must equal it. */ const S10_WEIGHTS = [
    8,
    6,
    4,
    2,
    3,
    5,
    9,
    7
];
function s10CheckDigit(eightDigits) {
    if (!/^\d{8}$/.test(eightDigits)) return null;
    let sum = 0;
    for(let i = 0; i < 8; i++)sum += Number(eightDigits[i]) * S10_WEIGHTS[i];
    return (10 - sum % 10) % 10;
}
function decodeArticleNumber(raw) {
    const input = raw.trim().toUpperCase().replace(/\s+/g, "");
    if (!input) return {
        ok: false,
        input
    };
    if (input.length !== 13) {
        return {
            ok: false,
            input,
            problem: `A postal article number is 13 characters — yours has ${input.length}. The pattern is 2 letters + 9 digits + 2 letters.`
        };
    }
    const prefix = input.slice(0, 2);
    const digits = input.slice(2, 11);
    const country = input.slice(11, 13);
    if (!/^[A-Z]{2}$/.test(prefix) || !/^[0-9]{9}$/.test(digits) || !/^[A-Z]{2}$/.test(country)) {
        return {
            ok: false,
            input,
            problem: "The pattern does not match. It should read as 2 letters, then 9 digits, then 2 letters — e.g. EE123456786IN."
        };
    }
    const expectedCheckDigit = s10CheckDigit(digits.slice(0, 8));
    const checkDigitOk = expectedCheckDigit !== null && Number(digits[8]) === expectedCheckDigit;
    const profile = PREFIX_MAP[prefix];
    if (!profile) {
        return {
            ok: true,
            input,
            prefix,
            digits,
            country,
            checkDigitOk,
            expectedCheckDigit,
            problem: `The prefix ${prefix} is not one of the common India Post families. It may belong to a foreign postal operator or a newer service — confirm at the counter.`
        };
    }
    return {
        ok: true,
        input,
        prefix,
        digits,
        country,
        profile,
        checkDigitOk,
        expectedCheckDigit
    };
}
function classifyScannedText(raw) {
    const text = (raw ?? "").trim();
    if (!text) return {
        kind: "other",
        label: "Nothing yet",
        note: "Scan a barcode or QR — or type the number."
    };
    if (/^[A-Za-z]{2}\d{9}[A-Za-z]{2}$/.test(text.replace(/\s+/g, ""))) {
        return {
            kind: "article",
            label: "Postal article number",
            note: "The 13-character UPU S10 identity — the same number the barcode carries and the print below it shows."
        };
    }
    if (/^\d{8}$|^\d{12}$|^\d{13}$/.test(text)) {
        return {
            kind: "ean",
            label: "Retail product barcode",
            note: "This is an EAN/UPC shop barcode, not a postal article number — useful for parcels' contents, useless for tracking mail."
        };
    }
    if (/^upi:\/\//i.test(text)) {
        return {
            kind: "upi",
            label: "UPI payment QR",
            note: "A payment code, not mail. Read it only with your UPI app — DAK-360 never initiates payments."
        };
    }
    if (/^https?:\/\//i.test(text)) {
        return {
            kind: "url",
            label: "Web link",
            note: "A QR holding a web address. Open it only if you trust where it came from."
        };
    }
    return {
        kind: "other",
        label: "Unrecognised code",
        note: "Neither a postal number nor a known QR type. Read it carefully and confirm at the counter."
    };
}
const TRACK_URL = (n)=>`https://www.indiapost.gov.in/_layouts/15/DOP.Portal.Tracking/TrackConsignment.aspx?consignmentno=${encodeURIComponent(n)}`;
_c = TRACK_URL;
var _c;
__turbopack_context__.k.register(_c, "TRACK_URL");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_lib_c725e38c._.js.map