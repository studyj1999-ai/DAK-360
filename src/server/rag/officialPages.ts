/* ═══════════════════════════════════════════════════════════════════
 * Official India Post pages DAK AI keeps current.
 *
 * Only www.indiapost.gov.in is fetched — no third-party summaries.
 * Paths come from the site's own /sitemap. Each refresh records the
 * fetch time; a page that fails to load keeps its last good version
 * (and its old retrieved_at), so nothing is ever shown as fresher
 * than it really is.
 * ═══════════════════════════════════════════════════════════════════ */

import type { KnowledgeCategory, KnowledgeDoc } from "./types";

export const OFFICIAL_ORIGIN = "https://www.indiapost.gov.in";

const M = "/mail&Parcel/mailproducts";
export const OFFICIAL_PAGES: { path: string; category: KnowledgeCategory; title: string }[] = [
  // Savings, banking, remittance
  { path: "/banking-services/savings", category: "savings", title: "Post Office Saving Schemes (rates & overview)" },
  { path: "/banking-services/ippb", category: "banking-ippb", title: "India Post Payments Bank" },
  { path: "/banking-services/moneyremittance", category: "mail-products", title: "Money Remittance — Domestic Money Order" },
  // Domestic mail
  { path: `${M}/domesticservices/domestictariff`, category: "mail-products", title: "Domestic Postal Tariff" },
  { path: `${M}/domesticservices/letter`, category: "mail-products", title: "Letter" },
  { path: `${M}/domesticservices/lettercard`, category: "mail-products", title: "Letter Card" },
  { path: `${M}/domesticservices/postcard`, category: "mail-products", title: "Post Card" },
  { path: `${M}/domesticservices/bookpost`, category: "mail-products", title: "Book Post" },
  { path: `${M}/domesticservices/gyanpost`, category: "mail-products", title: "Gyan Post" },
  { path: `${M}/domesticservices/periodicalpost`, category: "mail-products", title: "Periodical Post" },
  { path: `${M}/domesticservices/registerednewspaper`, category: "mail-products", title: "Registered Newspaper" },
  { path: `${M}/domesticservices/literatureforblind`, category: "mail-products", title: "Literature for the Blind" },
  { path: `${M}/domesticservices/domesticaddressing`, category: "mail-products", title: "Domestic Addressing Guidelines" },
  { path: `${M}/domesticservices/prohibiteditems`, category: "rules", title: "Prohibited Items (Domestic)" },
  // Parcels & premium
  { path: `${M}/domesticservices/indiapostparcel`, category: "parcels", title: "India Post Parcel (Retail)" },
  { path: `${M}/domesticservices/indiapostparcellastmile`, category: "parcels", title: "India Post Parcel — Last Mile" },
  { path: `${M}/domesticservices/speedpostparceldomestic`, category: "parcels", title: "Speed Post Parcel (Domestic)" },
  { path: `${M}/premiumservices/speedpost`, category: "mail-products", title: "Speed Post" },
  { path: `${M}/premiumservices/speedpostparcel`, category: "parcels", title: "Speed Post Parcel" },
  { path: `${M}/premiumservices/businessparcel`, category: "parcels", title: "India Post Parcel (Contractual) / Business Parcel" },
  { path: `${M}/premiumservices/logisticspost`, category: "parcels", title: "Logistics Post" },
  { path: `${M}/packagingtips`, category: "parcels", title: "Packaging Tips" },
  { path: "/speedpost/homepage", category: "mail-products", title: "24/48 Speed Post" },
  { path: "/speedpost/tariff", category: "mail-products", title: "24/48 Speed Post — Tariff" },
  { path: "/speedpost/faqs", category: "mail-products", title: "24/48 Speed Post — FAQs" },
  // International
  { path: `${M}/internationalservices/intletter`, category: "international", title: "International Letter Post" },
  { path: `${M}/internationalservices/intparcelpost`, category: "international", title: "International Parcel Post" },
  { path: `${M}/internationalservices/inttrackedpackets`, category: "international", title: "International Tracked Packets" },
  { path: `${M}/internationalservices/emsIntspeedpost`, category: "international", title: "International Speed Post (EMS)" },
  { path: `${M}/internationalservices/exppostalchannel`, category: "international", title: "Export through Postal Channel (Dak Ghar Niryat)" },
  { path: `${M}/internationalservices/formsandregulations`, category: "international", title: "International Mail — Forms & Customs Regulations" },
  { path: `${M}/internationalservices/prohibitedarticles`, category: "international", title: "Prohibited Articles (International)" },
  { path: `${M}/internationalservices/moreinfo`, category: "international", title: "International Mail — More Information" },
  // Insurance
  { path: "/insurance-services/pli?tab=about", category: "insurance", title: "Postal Life Insurance (PLI)" },
  { path: "/insurance-services/rpli?tab=rpliabout", category: "insurance", title: "Rural Postal Life Insurance (RPLI)" },
  { path: "/insurance-services/pmsby", category: "insurance", title: "PM Suraksha Bima Yojana (PMSBY)" },
  { path: "/insurance-services/pmjjby", category: "insurance", title: "PM Jeevan Jyoti Bima Yojana (PMJJBY)" },
  { path: "/insurance-services/apy", category: "insurance", title: "Atal Pension Yojana (APY)" },
  // Business services
  { path: "/business-services/services?service=bnpl", category: "operations", title: "Book Now Pay Later (BNPL)" },
  { path: "/business-services/services?service=frankingsolution", category: "operations", title: "Franking Solution" },
  { path: "/business-services/services?service=epost", category: "operations", title: "ePost" },
  { path: "/business-services/services?service=mediapost", category: "operations", title: "Media Post" },
  { path: "/business-services/services?service=directpost", category: "operations", title: "Direct Post" },
  // Complaints, compensation, citizen services
  { path: "/grievance-redressal/guidelines", category: "claims", title: "Complaint Registration Guidelines" },
  { path: "/grievance-redressal/file-a-complaint", category: "claims", title: "File a Complaint" },
  { path: "/grievance-redressal/help-faq", category: "claims", title: "Help & FAQs" },
  { path: "/citizens-charter", category: "claims", title: "Citizen's Charter" },
  { path: "/otheronlineservices/aadhaar-updation", category: "operations", title: "Aadhaar Updation at Post Offices" },
  { path: "/otheronlineservices/popsk", category: "operations", title: "Post Office Passport Seva Kendra (POPSK)" },
];

const UA =
  "Mozilla/5.0 (compatible; DAK360-KnowledgeBot/1.0; +https://dak-360.vercel.app) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36";

/** HTML → readable text, keeping table rows as "a | b | c" lines. */
export function htmlToText(raw: string): { title: string; text: string } {
  const titleMatch = raw.match(/<title[^>]*>([^<]*)<\/title>/i);
  let t = raw
    .replace(/<(script|style|noscript|svg|template)[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<(header|nav|footer)[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<\/(p|div|li|h[1-6]|tr|section|article|dt|dd)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/t[dh]>/gi, " | ")
    .replace(/<[^>]+>/g, " ");
  t = decodeEntities(t)
    .replace(/\u200b/g, "")
    .replace(/[ \t\u00a0]+/g, " ")
    .replace(/\s*\(opens in a new tab\)/gi, "")
    .split("\n")
    .map((l) => l.trim())
    .filter(
      (l) =>
        l &&
        !/^Skip to main content\b/i.test(l) &&
        !/\|\s*India Post$/i.test(l) &&
        !/^Access our online customer portal\b/i.test(l) &&
        !/^View details of\b/i.test(l) &&
        !/^Go to (Net Banking|Mobile Banking)$/i.test(l) &&
        !/^(Customer Self Service Portal|Loading\.\.\.)$/i.test(l),
    )
    .join("\n");
  const title = decodeEntities(titleMatch?.[1] ?? "").replace(/\s*\|\s*India Post\s*$/i, "").trim();
  return { title, text: t };
}

function decodeEntities(s: string): string {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;|&rsquo;|&lsquo;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)));
}

/** Group lines under the short heading-like lines that precede them. */
function sectionize(text: string): { heading?: string; text: string }[] {
  const lines = text.split("\n");
  const out: { heading?: string; text: string }[] = [];
  let heading: string | undefined;
  let buf: string[] = [];
  const flush = () => {
    if (buf.length) out.push({ heading, text: buf.join("\n") });
    buf = [];
  };
  for (const l of lines) {
    // Short title-like lines start a section — but never a line carrying a
    // figure (a rate, fee or limit belongs with the item it describes).
    const looksHeading =
      l.length <= 70 && !l.includes("|") && !/[.:;,]$/.test(l) && /^[A-Z]/.test(l) && !/\d\s*%|₹|Rs\.?\s*\d|^Rate of/i.test(l);
    if (looksHeading && buf.join(" ").length > 300) {
      flush();
      heading = l;
      continue;
    }
    if (looksHeading && buf.length === 0) {
      heading = l;
      continue;
    }
    buf.push(l);
  }
  flush();
  return out;
}

export interface FetchedPage {
  path: string;
  ok: boolean;
  doc?: KnowledgeDoc;
  error?: string;
}

export async function fetchOfficialPage(path: string, category: KnowledgeCategory, pageTitle: string): Promise<FetchedPage> {
  const url = OFFICIAL_ORIGIN + path;
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": UA, Accept: "text/html", "Accept-Language": "en-IN,en;q=0.9" },
      signal: AbortSignal.timeout(12_000),
      cache: "no-store",
    });
    if (!res.ok) return { path, ok: false, error: `HTTP ${res.status}` };
    const { text } = htmlToText(await res.text());
    if (text.length < 300) return { path, ok: false, error: "page returned too little text" };
    return {
      path,
      ok: true,
      doc: {
        slug: `official:${path}`,
        title: pageTitle,
        category,
        sourceType: "official-page",
        corpus: "operations",
        url,
        authority: "indiapost.gov.in",
        sections: sectionize(text),
      },
    };
  } catch (e) {
    return { path, ok: false, error: e instanceof Error ? e.message : "fetch failed" };
  }
}

/** Fetch all pages, a few at a time to stay polite and inside timeouts. */
export async function fetchAllOfficialPages(concurrency = 8): Promise<FetchedPage[]> {
  const out: FetchedPage[] = [];
  for (let i = 0; i < OFFICIAL_PAGES.length; i += concurrency) {
    const batch = OFFICIAL_PAGES.slice(i, i + concurrency);
    out.push(...(await Promise.all(batch.map((p) => fetchOfficialPage(p.path, p.category, p.title)))));
  }
  // Some site URLs (e.g. tab variants) serve identical text — index it once.
  const seen = new Set<string>();
  return out.map((p) => {
    if (!p.ok || !p.doc) return p;
    const key = p.doc.sections.map((x) => x.text).join("\n");
    if (seen.has(key)) return { path: p.path, ok: false, error: "duplicate of another official page" };
    seen.add(key);
    return p;
  });
}
