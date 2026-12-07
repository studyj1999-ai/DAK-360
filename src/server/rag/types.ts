/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — Postal Knowledge Base · shared types
 *
 * One KnowledgeDoc = one document version DAK AI may cite. Every doc
 * carries its provenance (type, authority, URL, dates) so answers can
 * name where a fact came from and current rules always beat old ones.
 * ═══════════════════════════════════════════════════════════════════ */

export type SourceType =
  | "official-page" // fetched from indiapost.gov.in at retrievedAt
  | "official-circular" // an order/notice listed on indiapost.gov.in
  | "verified-data" // DAK 360 rate book, each value tied to a gazette/notification
  | "academy-notes" // syllabus chapter, each section citing its manual clause
  | "official-manual" // full text of an official manual edition, clause by clause
  | "uploaded"; // admin-uploaded official PDF/text

export type Corpus = "operations" | "academy";

export type KnowledgeCategory =
  | "mail-products"
  | "parcels"
  | "savings"
  | "banking-ippb"
  | "insurance"
  | "international"
  | "rules"
  | "claims"
  | "circulars"
  | "operations"
  | "academy";

export interface KnowledgeSection {
  heading?: string;
  text: string;
}

export interface KnowledgeDoc {
  /** Stable identity across versions, e.g. "official:/banking-services/savings". */
  slug: string;
  title: string;
  category: KnowledgeCategory;
  sourceType: SourceType;
  corpus: Corpus;
  url?: string;
  authority?: string;
  issuedOn?: string; // yyyy-mm-dd
  effectiveFrom?: string; // yyyy-mm-dd
  sections: KnowledgeSection[];
}

export interface RetrievedPassage {
  chunkId: string;
  sourceId: string;
  slug: string;
  title: string;
  heading: string | null;
  content: string;
  category: string;
  sourceType: SourceType;
  url: string | null;
  authority: string | null;
  issuedOn: string | null;
  retrievedAt: string | null;
  status: string;
  score: number;
}
