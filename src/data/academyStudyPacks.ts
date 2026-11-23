/**
 * DAK 360 — Academy Study Packs: types + registry
 * ─────────────────────────────────────────────────────────────────────
 * The enrichment layer of every Academy chapter. A StudyPack carries the
 * extra material extracted from the official volumes and guides — manual
 * extracts quoted with their clause, additional deep-dive paragraphs,
 * reference tables, extra important rules and extra PYQ practice — so the
 * chapter lesson alone is "more than enough to clear the exam".
 *
 * The packs live in three book-specific data files:
 *   - academyStudyPacksPoGuide.ts  (PO Guide Part I chapters)
 *   - academyStudyPacksPosb.ts     (POSB savings scheme chapters)
 *   - academyStudyPacksRms.ts      (RMS / mail network / postmen chapters)
 *
 * Facts policy: everything must be verifiable from the official manuals
 * (PO Guide Part I, POSB scheme rules, Postal Manual Volumes V / VI / VII)
 * or the official India Post website. No emoji, English only.
 */

import type { ImportantRule, PreviousYearQuestion } from "./academyChapters";

/** A rule or clause quoted from the official manual, in plain study form. */
export interface OfficialExtract {
  /** What this extract covers, e.g. "Registration fee". */
  heading: string;
  /** The extract itself, written faithfully to the manual. */
  text: string;
  /** Manual + clause / page citation. */
  source: string;
  /** Optional kicker label overriding "From the official volume" — e.g.
   *  "From the India Post website" for current-structure extracts. */
  origin?: string;
}

/** A compact reference table from the official volumes. */
export interface OfficialTable {
  title: string;
  columns: string[];
  rows: string[][];
  source: string;
}

export interface StudyPack {
  chapterId: string;
  /** Optional label overriding the reader's "From the official volumes"
   *  page title — e.g. "Today's official chart — India Post website". */
  sectionLabel?: string;
  /** Additional deep-dive paragraphs, appended to the chapter's
   *  detailed explanation inside the same lesson card. */
  deepDiveAddendum: {
    heading: string;
    text: string;
  }[];
  /** Manual extracts shown in the "From the official volumes" section. */
  officialExtracts: OfficialExtract[];
  /** Reference tables shown beside the extracts. */
  officialTables: OfficialTable[];
  /** Extra important rules appended to the chapter's rules list. */
  extraRules: ImportantRule[];
  /** Extra PYQ practice appended to the chapter's question list. */
  extraPyqs: PreviousYearQuestion[];
}

import { studyPacksPoGuideA } from "./academyStudyPacksPoGuideA";
import { studyPacksPoGuideB } from "./academyStudyPacksPoGuideB";
import { studyPacksPoGuideLate } from "./academyStudyPacksPoGuideLate";
import { studyPacksPosb } from "./academyStudyPacksPosb";
import { studyPacksRms } from "./academyStudyPacksRms";

/** Every chapter that has a study pack, in book order. */
export const chapterStudyPacks: StudyPack[] = [
  ...studyPacksPoGuideA,
  ...studyPacksPoGuideB,
  ...studyPacksPoGuideLate,
  ...studyPacksPosb,
  ...studyPacksRms,
];

const packIndex = new Map(chapterStudyPacks.map((pack) => [pack.chapterId, pack]));

/** The study pack of one chapter, or null when it has none. */
export function getStudyPack(chapterId: string): StudyPack | null {
  return packIndex.get(chapterId) ?? null;
}
