/**
 * DAK 360 — Chapter Enrichment (the deep-study layer)
 * ─────────────────────────────────────────────────────────────
 * The Manual Vault (clause-by-clause official extracts decoded in
 * plain English), fact tables, worked case studies, exam traps,
 * rapid-fire oneliners, extra key rules and extra PYQs — appended
 * to the base chapter in the reader so the lesson becomes
 * "more than enough to clear the exam".
 *
 * Content files (one per manual group):
 *   - academyEnrichmentPo1.ts   (ch-01..ch-10)
 *   - academyEnrichmentPo2.ts   (ch-28..ch-33)
 *   - academyEnrichmentPosb.ts  (ch-11..ch-20)
 *   - academyEnrichmentRms.ts   (ch-21..ch-27 + ch-34)
 *
 * Constraints: no emoji, English only, no invented figures — every
 * number must come from the manual the chapter already cites, the
 * official India Post website extracts, or standard public fact.
 */

import type { ImportantRule, PreviousYearQuestion } from "./academyChapters";

// ============================================================================
// TYPES
// ============================================================================

/** One official extract, decoded: the heart of the Manual Vault. */
export interface ManualVaultEntry {
  /** Short label, e.g. "Clause 66 — Registration fee". */
  label: string;
  /** The rule/extract text as the manual states it (condensed, faithful). */
  extract: string;
  /** Plain-English decode for a zero-knowledge candidate. */
  decode: string;
  /** Manual + clause citation. */
  source: string;
}

/** A colour-framed fact table (rates, limits, comparisons). */
export interface FactTableDef {
  title: string;
  columns: string[];
  rows: string[][];
  note?: string;
  source?: string;
  /** Tailwind-friendly tone key reused from the diagram palette. */
  tone?: "rose" | "amber" | "emerald" | "violet" | "teal" | "orange" | "fuchsia" | "lime";
}

/** A worked real-world case (story → lesson). */
export interface CaseStudy {
  title: string;
  story: string;
  lesson: string;
}

/** The enrichment bundle of one chapter — every field optional. */
export interface ChapterEnrichment {
  chapterId: string;
  /** Official extracts, decoded (rendered as "The Manual Vault"). */
  manualVault?: ManualVaultEntry[];
  /** Rate/limit tables (rendered as "Fact tables"). */
  factTables?: FactTableDef[];
  /** Worked examples (rendered inside the Manual Vault section). */
  caseStudies?: CaseStudy[];
  /** Confusable pairs and examiner traps (rendered as "Exam traps"). */
  examTraps?: string[];
  /** One-line facts (rendered as "Rapid-fire oneliners"). */
  rapidFire?: string[];
  /** Additional key rules appended to the base chapter's rules. */
  extendedRules?: ImportantRule[];
  /** Additional PYQs appended to the base chapter's set. */
  extraPyqs?: PreviousYearQuestion[];
}

// ============================================================================
// REGISTRY
// ============================================================================

import { academyEnrichmentPo1 } from "./academyEnrichmentPo1";
import { academyEnrichmentPo2 } from "./academyEnrichmentPo2";
import { academyEnrichmentPosb } from "./academyEnrichmentPosb";
import { academyEnrichmentRms } from "./academyEnrichmentRms";

const ALL_ENRICHMENTS: ChapterEnrichment[] = [
  ...academyEnrichmentPo1,
  ...academyEnrichmentPo2,
  ...academyEnrichmentPosb,
  ...academyEnrichmentRms,
];

/** The enrichment bundle of one chapter, or null when it has none. */
export function getChapterEnrichment(chapterId: string): ChapterEnrichment | null {
  return ALL_ENRICHMENTS.find((entry) => entry.chapterId === chapterId) ?? null;
}

/** Count of Manual Vault extracts across the library (display stat). */
export function countManualVaultEntries(): number {
  return ALL_ENRICHMENTS.reduce((sum, entry) => sum + (entry.manualVault?.length ?? 0), 0);
}
