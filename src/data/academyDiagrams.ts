/**
 * DAK 360 — Academy Chapter Diagrams: types + registry
 * ─────────────────────────────────────────────────────────────────────
 * The visual layer of every Academy chapter. Each chapter can carry a
 * ChapterVisualPack — a set of colorful, infographic-style diagrams
 * (hierarchies, flows, comparisons, timelines, matrices, stat grids)
 * plus an "official data" strip of verified India Post figures with
 * source citations.
 *
 * The packs themselves live in three book-specific data files:
 *   - academyDiagramsPoGuide.ts  (PO Guide Part I chapters)
 *   - academyDiagramsPosb.ts     (POSB savings scheme chapters)
 *   - academyDiagramsRms.ts      (RMS / mail network / postmen chapters)
 *
 * Facts policy: every figure in a pack must be verifiable from the
 * official manuals (PO Guide Part I, POSB scheme rules, Postal Manual
 * Volumes V / VI / VII) or the official India Post website. No emoji,
 * English only, sources cited on every stat.
 */

// ============================================================================
// TONES — the shared premium palette
// ============================================================================

export type DiagramTone =
  | "rose"
  | "amber"
  | "emerald"
  | "violet"
  | "teal"
  | "orange"
  | "fuchsia"
  | "lime";

// ============================================================================
// DIAGRAM VARIANTS
// ============================================================================

export interface DiagramLabel {
  /** The short, bold label shown on the node / step / column. */
  label: string;
  /** One-line supporting detail under the label. */
  sub?: string;
  /** v3 — a structured expandable card for a hierarchy body: its leader,
   *  its role and its key facts, verified from the official website. */
  detail?: HierarchyBodyDetail;
}

/** The expandable body card of a hierarchy tree: who heads the body, what
 *  it does, its quick facts and its provenance — the "leaders and all
 *  relevant information" behind every body in the official structure. */
export interface HierarchyBodyDetail {
  /** The leader line — the head designation and, where official, the
   *  current office-holder as listed on the official website. */
  head?: string;
  /** One line on what this body is and does. */
  role?: string;
  /** Quick label–value facts. */
  facts?: { label: string; value: string }[];
  /** Short explanatory points. */
  points?: string[];
  /** Provenance for the whole card. */
  source?: string;
}

/** A tree: one root, branches, leaves — for org charts and office families. */
export interface HierarchyDiagram {
  kind: "hierarchy";
  id: string;
  title: string;
  caption: string;
  tone: DiagramTone;
  root: DiagramLabel;
  branches: {
    label: string;
    sub?: string;
    children: DiagramLabel[];
  }[];
}

/** A left-to-right numbered process — for procedures and mail journeys. */
export interface FlowDiagram {
  kind: "flow";
  id: string;
  title: string;
  caption: string;
  tone: DiagramTone;
  steps: DiagramLabel[];
}

/** Two or three side-by-side columns — for "this vs that" contrasts. */
export interface CompareDiagram {
  kind: "compare";
  id: string;
  title: string;
  caption: string;
  tone: DiagramTone;
  columns: {
    label: string;
    sub?: string;
    rows: string[];
  }[];
}

/** A dated rail — for history and growth stories. */
export interface TimelineDiagram {
  kind: "timeline";
  id: string;
  title: string;
  caption: string;
  tone: DiagramTone;
  events: {
    when: string;
    label: string;
    sub?: string;
  }[];
}

/** A reference table — for rate cards, limits and fee schedules. */
export interface MatrixDiagram {
  kind: "matrix";
  id: string;
  title: string;
  caption: string;
  tone: DiagramTone;
  columns: string[];
  rows: {
    label: string;
    sub?: string;
    cells: string[];
  }[];
}

/** A grid of big numbers — for "the network in figures" moments. */
export interface StatGridDiagram {
  kind: "statgrid";
  id: string;
  title: string;
  caption: string;
  tone: DiagramTone;
  stats: {
    label: string;
    value: string;
    sub?: string;
  }[];
}

export type ChapterDiagram =
  | HierarchyDiagram
  | FlowDiagram
  | CompareDiagram
  | TimelineDiagram
  | MatrixDiagram
  | StatGridDiagram;

// ============================================================================
// OFFICIAL DATA STRIP
// ============================================================================

export interface OfficialStat {
  label: string;
  /** Display value, e.g. "1,64,999" or "Rs 19" or "35 kg". */
  value: string;
  /** Optional numeric form — when present the strip animates the count. */
  numeric?: number;
  sub?: string;
  /** Where the figure comes from — always cite the manual or the website. */
  source: string;
}

// ============================================================================
// PACK + REGISTRY
// ============================================================================

export interface ChapterVisualPack {
  chapterId: string;
  /** 2–3 diagrams per chapter. */
  diagrams: ChapterDiagram[];
  /** 3–5 verified figures shown in the emerald official-data strip. */
  officialData: OfficialStat[];
}

import { visualPacksPoGuide } from "./academyDiagramsPoGuide";
import { visualPacksPoGuideLate } from "./academyDiagramsPoGuideLate";
import { visualPacksPosb } from "./academyDiagramsPosb";
import { visualPacksRms } from "./academyDiagramsRms";
import { visualPacksOfficial } from "./academyDiagramsOfficial";
import { visualPacksSyllabusTopics } from "./academyDiagramsSyllabusTopics";

/** Every chapter that has a visual pack, in book order — the source
 *  chapters first, then the syllabus-topic packs keyed by topic ids
 *  (each carrying the single recall diagram of a deepened topic). */
export const chapterVisualPacks: ChapterVisualPack[] = [
  ...visualPacksPoGuide,
  ...visualPacksPoGuideLate,
  ...visualPacksPosb,
  ...visualPacksRms,
  ...visualPacksOfficial,
  ...visualPacksSyllabusTopics,
];

const packIndex = new Map(chapterVisualPacks.map((pack) => [pack.chapterId, pack]));

/** The visual pack of one chapter, or null when it has none. */
export function getChapterVisualPack(chapterId: string): ChapterVisualPack | null {
  return packIndex.get(chapterId) ?? null;
}

/** Total number of diagrams across the library (used for stats rows). */
export function countChapterDiagrams(): number {
  return chapterVisualPacks.reduce((sum, pack) => sum + pack.diagrams.length, 0);
}

export function countOfficialStats(): number {
  return chapterVisualPacks.reduce((sum, pack) => sum + pack.officialData.length, 0);
}
