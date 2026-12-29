/**
 * DAK 360 — Academy chapter tail weave
 * ─────────────────────────────────────────────────────────────────────
 * The single-layer chapter: the classic study pages that used to close a
 * structured chapter as separate layers (the diagram board, the
 * official-volume extracts, the reference tables, the deep-dive notes
 * and the rule cards) are woven INTO the section that teaches their
 * topic, so a chapter reads as one continuous lesson with nothing
 * appended as an extra layer afterwards.
 *
 * Placement is deterministic — the same chapter always weaves the same
 * way, on every load:
 *
 *   1. Clause / rule numbers: a rule or extract citing "Clause 13" or
 *      "Rules 5–8" goes to the section whose own source cites the same
 *      number (sections cite the clauses they teach).
 *   2. Word overlap: shared significant words between the item and the
 *      section's heading, source and block text (capped so long sections
 *      cannot win by volume alone).
 *   3. Revision sections (recap, practice, memorize, exam traps…) are
 *      penalised — verbatim source material belongs with the lesson.
 *   4. No match at all: the last teaching section of the chapter.
 *
 * Pure data in, data out — no rendering, no React, no side effects.
 */

import type {
  AcademyChapter,
  ChapterSection,
  ChapterSectionBlock,
  ImportantRule,
} from "@/data/academyChapters";
import { getChapterVisualPack } from "@/data/academyDiagrams";
import { getStudyPack } from "@/data/academyStudyPacks";
import { SECTION_FIGURES } from "@/data/academySectionFigures";

/* ── The woven items ─────────────────────────────────────────────────── */

export type WovenTailItem =
  | { kind: "diagram"; diagramId: string; packId: string }
  | { kind: "extract"; heading: string; text: string; source: string; origin?: string }
  | { kind: "table"; title: string; columns: string[]; rows: string[][]; source: string }
  | { kind: "addendum"; heading: string; text: string }
  | { kind: "rule"; rule: ImportantRule }
  | { kind: "figure"; src: string; alt: string; caption: string; credit: string; creditUrl: string };

/* ── Tokenising and citation parsing ────────────────────────────────── */

/** Headings that mark revision or drill sections rather than teaching
 *  ones — verbatim source material should not pile up here. */
const REVISION_HEADING =
  /(recap|revision|practice|memoriz|exam trap|worked|vault|rapid|one[- ]minute|glance|revis)/i;

/** Words too common to discriminate — plus the domain words that appear
 *  in every section of every chapter of a postal study book. */
const STOP_WORDS = new Set([
  "the", "and", "for", "with", "from", "that", "this", "these", "those",
  "are", "was", "were", "may", "can", "will", "shall", "must", "have",
  "has", "had", "not", "any", "all", "one", "two", "into", "upon", "under",
  "over", "when", "which", "where", "what", "whose", "their", "there",
  "than", "then", "they", "them", "such", "some", "same", "only", "also",
  "been", "being", "its", "his", "her", "per", "each", "every", "other",
  "post", "postal", "postmaster", "office", "offices", "article",
  "articles", "mail", "mails", "department", "guide", "clause", "clauses",
  "rule", "rules", "india", "shall", "should", "would", "could",
]);

function wordTokens(text: string): Set<string> {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 3 && !STOP_WORDS.has(word));
  return new Set(words);
}

/** Every number cited after "Clause / Clauses / Rule / Rules /
 *  Regulation / Regulations", expanding ranges ("5–8") and lists
 *  ("13, 14", "3 and 4"). */
function citedNumbers(text: string): Set<number> {
  const out = new Set<number>();
  const pattern =
    /\b(?:clauses?|rules?|regulations?)\s+((?:\d{1,3}(?:\s*(?:[–—-]|to|,|and)\s*)){0,8}\d{1,3})/gi;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    const numbers = match[1].match(/\d{1,3}/g) ?? [];
    for (const number of numbers) {
      const value = Number.parseInt(number, 10);
      if (Number.isFinite(value)) out.add(value);
    }
  }
  return out;
}

/** The readable text of one block, for matching only. */
function blockText(block: ChapterSectionBlock): string {
  switch (block.kind) {
    case "para":
      return block.text;
    case "card":
      return `${block.title} ${block.text}`;
    case "list":
      return `${block.title ?? ""} ${block.items.join(" ")}`;
    case "table":
      return `${block.title} ${block.columns.join(" ")} ${block.rows.map((row) => row.join(" ")).join(" ")}`;
    case "figure":
      return block.caption;
    case "diagram":
    case "stats":
      return "";
    case "concept":
      return `${block.title} ${block.lead ?? ""} ${block.body.join(" ")} ${(block.points ?? []).join(" ")}`;
    case "steps":
      return `${block.title ?? ""} ${block.items.map((step) => `${step.title} ${step.text}`).join(" ")}`;
    case "definition":
      return `${block.term} ${block.text}`;
    case "compare":
      return `${block.title} ${block.book} ${block.today} ${block.examAnswer ?? ""}`;
    case "callout":
      return `${block.title} ${block.text}`;
    case "factgrid":
      return `${block.title ?? ""} ${block.facts.map((fact) => `${fact.label} ${fact.value}`).join(" ")}`;
    case "qa":
      return block.question;
    case "quote":
      return `${block.label} ${block.decode}`;
  }
}

interface SectionCorpus {
  numbers: Set<number>;
  words: Set<string>;
  revision: boolean;
}

function sectionCorpus(section: ChapterSection): SectionCorpus {
  const parts = [section.heading, section.source ?? ""];
  for (const block of section.blocks) parts.push(blockText(block));
  const joined = parts.join(" · ");
  return {
    numbers: citedNumbers(joined),
    words: wordTokens(joined),
    revision: REVISION_HEADING.test(section.heading),
  };
}

/* ── The weave ──────────────────────────────────────────────────────── */

/**
 * Weave the chapter's classic study tail — the visual pack's diagrams
 * that no section places inline, the study pack's official extracts and
 * reference tables, its deep-dive notes, and the chapter's rule cards —
 * into its sections. Returns one item list per section (same length and
 * order as `sections`); items keep their relative order and each lands
 * in exactly one section, so nothing is lost and nothing repeats.
 *
 * Dictionary chapters (whose rule cards ARE the chapter) get an empty
 * weave for rules — the dictionary page already carries them.
 */
export function weaveChapterTail(
  chapter: AcademyChapter,
  sections: ChapterSection[]
): WovenTailItem[][] {
  const perSection: WovenTailItem[][] = sections.map(() => []);
  if (sections.length === 0) return perSection;

  const tailIds = chapter.tailSources ?? [chapter.id];
  const corpora = sections.map(sectionCorpus);
  // The last teaching section — where unmatched items go when nothing
  // scores. Falls back to the last section when every heading reads as
  // revision (a practice-only chapter still needs a home for its tail).
  let fallback = -1;
  for (let si = sections.length - 1; si >= 0; si--) {
    if (!corpora[si].revision) {
      fallback = si;
      break;
    }
  }
  if (fallback === -1) fallback = sections.length - 1;

  const placed = (item: WovenTailItem, matchText: string, cited: Set<number>) => {
    const itemWords = wordTokens(matchText);
    let best = fallback;
    let bestScore = 0;
    for (let si = 0; si < sections.length; si++) {
      const corpus = corpora[si];
      let score = 0;
      for (const number of cited) {
        if (corpus.numbers.has(number)) {
          score += 40;
          break;
        }
      }
      let shared = 0;
      for (const word of itemWords) {
        if (corpus.words.has(word)) shared++;
      }
      score += Math.min(shared, 15);
      if (corpus.revision) score -= 10;
      if (score > bestScore) {
        bestScore = score;
        best = si;
      }
    }
    perSection[best].push(item);
  };

  /* 0. Section photographs — real internet photographs of the chapter's
     subject, woven into the section that teaches it. Keyed by the source
     chapter (packChapterId / tailSources / the chapter's own id), so both
     direct chapters and composed syllabus topics see their pictures. */
  const figureSourceIds = new Set<string>(tailIds);
  figureSourceIds.add(chapter.id);
  for (const section of sections) {
    if (section.packChapterId) figureSourceIds.add(section.packChapterId);
  }
  for (const figId of figureSourceIds) {
    for (const figure of SECTION_FIGURES[figId] ?? []) {
      placed(
        { kind: "figure", ...figure },
        `${figure.alt} ${figure.caption}`,
        citedNumbers(figure.caption),
      );
    }
  }

  /* 1. Official extracts — verbatim volume text, matched by citation and
     topic words. */
  for (const tailId of tailIds) {
    const pack = getStudyPack(tailId);
    if (!pack) continue;
    for (const extract of pack.officialExtracts) {
      placed(
        {
          kind: "extract",
          heading: extract.heading,
          text: extract.text,
          source: extract.source,
          origin: extract.origin,
        },
        `${extract.heading} ${extract.text}`,
        citedNumbers(`${extract.heading} ${extract.source}`)
      );
    }
  }

  /* 2. Reference tables. */
  for (const tailId of tailIds) {
    const pack = getStudyPack(tailId);
    if (!pack) continue;
    for (const table of pack.officialTables) {
      placed(
        {
          kind: "table",
          title: table.title,
          columns: table.columns,
          rows: table.rows,
          source: table.source,
        },
        `${table.title} ${table.columns.join(" ")}`,
        citedNumbers(`${table.title} ${table.source}`)
      );
    }
  }

  /* 3. Deep-dive notes. */
  for (const tailId of tailIds) {
    const pack = getStudyPack(tailId);
    if (!pack) continue;
    for (const block of pack.deepDiveAddendum) {
      placed(
        { kind: "addendum", heading: block.heading, text: block.text },
        `${block.heading} ${block.text}`,
        new Set<number>()
      );
    }
  }

  /* 4. The visual pack's diagrams no section places inline. */
  const referenced = new Set<string>();
  for (const section of sections) {
    for (const block of section.blocks) {
      if (block.kind === "diagram") referenced.add(block.diagramId);
    }
  }
  for (const tailId of tailIds) {
    const pack = getChapterVisualPack(tailId);
    if (!pack) continue;
    for (const diagram of pack.diagrams) {
      if (referenced.has(diagram.id)) continue;
      placed(
        { kind: "diagram", diagramId: diagram.id, packId: tailId },
        `${diagram.title} ${diagram.caption}`,
        new Set<number>()
      );
      referenced.add(diagram.id);
    }
  }

  /* 5. Rule cards — the verbatim manual rules with their plain decodes.
     Dictionary chapters skip them: the dictionary page carries the
     verbatim book itself. */
  if (!chapter.vol5Definitions || chapter.vol5Definitions.length === 0) {
    const rules: ImportantRule[] = [
      ...(chapter.importantRules ?? []),
      ...tailIds.flatMap((tailId) => getStudyPack(tailId)?.extraRules ?? []),
    ];
    for (const rule of rules) {
      placed(
        { kind: "rule", rule },
        `${rule.ruleNumber} ${rule.ruleText} ${rule.plainExplanation}`,
        citedNumbers(`${rule.ruleNumber} ${rule.source}`)
      );
    }
  }

  return perSection;
}
