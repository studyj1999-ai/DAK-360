/* ═══════════════════════════════════════════════════════════════════
 * Built-in corpus: the knowledge DAK 360 already holds in code,
 * turned into citable KnowledgeDocs.
 *
 *  • verified-data  — the rate book (src/server/knowledge), where every
 *                     value is tied to a gazette/notification.
 *  • academy-notes  — syllabus chapters; each section names the manual
 *                     clause or official page it comes from.
 *  • official-circular — titles + PDF links of orders listed on
 *                     indiapost.gov.in (titles only: the PDFs themselves
 *                     are not read yet, and DAK AI is told so).
 *
 * Deliberately NOT included: src/server/knowledge/manuals.ts. Those
 * clause summaries were never checked against the manuals, so they are
 * kept out of the citable base until verified.
 * ═══════════════════════════════════════════════════════════════════ */

import {
  mailSection,
  parcelSection,
  savingsSection,
  ippbSection,
  pliSection,
  rulesSection,
  internationalSection,
} from "@/server/knowledge/brain";
import { RATES_UPDATED } from "@/server/knowledge/international";
import { POSB_RATES_QUARTER } from "@/server/knowledge/savings";
import { ruleBookAsSections } from "@/data/posbRuleBook";
import { academyChapters, type ChapterSectionBlock, type AcademyChapter } from "@/data/academyChapters";
import type { OfficialOrder } from "@/lib/officialOrders";
import type { KnowledgeCategory, KnowledgeDoc, KnowledgeSection } from "./types";

function linesToSections(text: string): KnowledgeSection[] {
  const [first, ...rest] = text.split("\n").filter(Boolean);
  // First line is the block's header (scope + authority); keep it on every
  // section so each passage carries its provenance.
  return rest.length ? rest.map((l) => ({ heading: first.replace(/:$/, ""), text: l })) : [{ text: first }];
}

export function verifiedDataDocs(): KnowledgeDoc[] {
  const mk = (slug: string, title: string, category: KnowledgeCategory, authority: string, text: string): KnowledgeDoc => ({
    slug: `verified:${slug}`,
    title,
    category,
    sourceType: "verified-data",
    corpus: "operations",
    authority,
    sections: linesToSections(text),
  });
  return [
    mk("mail", "Domestic mail tariffs, Speed Post & VAS", "mail-products", `DAK 360 rate book, verified ${RATES_UPDATED}`, mailSection()),
    mk("parcels", "Parcel tariffs & rules", "parcels", "S.O. 4241(E), effective 01.08.2026", parcelSection()),
    mk("savings", "Small savings schemes — rates & rules", "savings", `Rates for ${POSB_RATES_QUARTER}`, savingsSection()),
    mk("ippb", "India Post Payments Bank", "banking-ippb", "IPPB official product data", ippbSection()),
    mk("pli", "PLI / RPLI policies, bonus & claims", "insurance", "PLI bonus FY 2026-27", pliSection()),
    mk("rules", "Official rules digest", "rules", "As cited per topic", rulesSection()),
    mk("international", "International mail", "international", `DAK 360 rate book, verified ${RATES_UPDATED}`, internationalSection()),
    {
      // Scheme-by-scheme rules, nomination and deceased-claim routes — each
      // line cites the scheme rules / SB Order it was read from.
      slug: "verified:posb-rule-book",
      title: "POSB rule book — scheme rules, nomination & deceased claims",
      category: "savings",
      sourceType: "verified-data",
      corpus: "operations",
      url: "https://www.indiapost.gov.in/banking-services/savings",
      authority: "Scheme Rules 2019, GSPR 2018 & SB Orders (cited per line)",
      sections: ruleBookAsSections(),
    },
  ];
}

function blockText(b: ChapterSectionBlock): string {
  switch (b.kind) {
    case "para":
      return b.text;
    case "card":
      return `${b.title}: ${b.text}`;
    case "list":
      return `${b.title ? b.title + ": " : ""}${b.items.map((i, n) => (b.ordered ? `${n + 1}. ${i}` : `• ${i}`)).join("\n")}`;
    case "table":
      return `${b.title}\n${b.columns.join(" | ")}\n${b.rows.map((r) => r.join(" | ")).join("\n")}${b.note ? `\nNote: ${b.note}` : ""}`;
    case "concept":
      return `${b.title}${b.lead ? " — " + b.lead : ""}\n${b.body.join("\n")}${b.points?.length ? "\n" + b.points.map((p) => `• ${p}`).join("\n") : ""}`;
    case "steps":
      return `${b.title ? b.title + "\n" : ""}${b.items.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`).join("\n")}`;
    case "definition":
      return `${b.term}: ${b.text}`;
    case "compare":
      return `${b.title}\nBook position: ${b.book}\nCurrent official position: ${b.today}${b.examAnswer ? `\nExam answer: ${b.examAnswer}` : ""}`;
    case "callout":
      return `${b.title}: ${b.text}`;
    case "factgrid":
      return `${b.title ? b.title + "\n" : ""}${b.facts.map((f) => `${f.label}: ${f.value}`).join("\n")}`;
    case "quote":
      return `${b.label} — "${b.text}"\nMeaning: ${b.decode}`;
    case "qa":
      return `Q: ${b.question}\nA: ${b.answer}`;
    case "figure":
      return `Figure: ${b.caption}`;
    default:
      return "";
  }
}

function chapterDoc(ch: AcademyChapter): KnowledgeDoc {
  const sections: KnowledgeSection[] = [];
  if (ch.sections?.length) {
    for (const s of ch.sections) {
      const text = s.blocks.map(blockText).filter(Boolean).join("\n\n");
      if (text) sections.push({ heading: s.source ? `${s.heading} (${s.source})` : s.heading, text });
    }
  } else {
    sections.push({ heading: "Explanation", text: [ch.beginnerExplanation, ch.detailedExplanation].filter(Boolean).join("\n\n") });
  }
  for (const r of ch.importantRules ?? []) {
    sections.push({ heading: `${r.ruleNumber} (${r.source})`, text: `${r.ruleText}\nMeaning: ${r.plainExplanation}` });
  }
  return {
    slug: `academy:${ch.id}`,
    title: `${ch.subject} — ${ch.syllabusTopic}`,
    category: "academy",
    sourceType: "academy-notes",
    corpus: "academy",
    authority: ch.subject,
    sections,
  };
}

export function academyDocs(): KnowledgeDoc[] {
  return academyChapters.map(chapterDoc).filter((d) => d.sections.some((s) => s.text.trim()));
}

export function circularDocs(orders: OfficialOrder[]): KnowledgeDoc[] {
  return orders.slice(0, 60).map((o) => ({
    slug: `circular:${o.id}`,
    title: o.title,
    category: "circulars",
    sourceType: "official-circular",
    corpus: "operations",
    url: o.pdfUrl,
    authority: "indiapost.gov.in — Orders & Notices",
    issuedOn: o.dateIso || undefined,
    sections: [
      {
        text: `Official order/notice titled "${o.title}", issued ${o.displayDate}. Full text is in the PDF at ${o.pdfUrl} (contents not yet indexed).`,
      },
    ],
  }));
}
