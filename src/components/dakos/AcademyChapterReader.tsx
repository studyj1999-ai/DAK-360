"use client";

/**
 * Academy Chapter Reader — the continuous-scroll study experience.
 *
 * One chapter, read like an open book: the content flows down a single
 * continuous column and the page number follows the scroll. Chapters
 * authored with `sections` (the structured model) render in the
 * syllabus's own order — each section's heading comes verbatim from the
 * syllabus topic list, the referred guide/manual's own section title or
 * the official website's page title, never invented. Inside a section,
 * sub-headings become cards, tables and diagrams placed exactly where
 * they belong, and material from the India Post website is woven in
 * beside the book's text instead of living on a separate page.
 *
 * Single-layer chapters (owner request): the classic study material —
 * the diagram board, the official-volume extracts, the reference
 * tables, the deep-dive notes and the rule cards — is woven into the
 * section that teaches its topic (see academyChapterTail), so a
 * structured chapter is one continuous layer of study material with no
 * separate study pages appended after the lesson.
 *
 * Chapters still on the legacy prose fields get the same discipline with
 * standard textbook headings: Introduction, the complete lesson, the
 * official extracts, the important rules, Points to remember and
 * Memory aids — every list on its own single page, nothing repeated.
 * The chapter is pure theory (owner request): PYQ practice lives in the
 * PYQs door, never inside the reading flow.
 *
 * The reading HUD is Kindle-style: the top bar and the floating page
 * pill fade away while the reader reads (any scroll of their own) and
 * return on a tap on the reading area, auto-hiding again after 3.5
 * seconds of stillness. The pill carries the Previous / Next buttons
 * (plus the ← / → keys); its counter ("Page N of M") is pinned to the
 * section in view by a scroll-spy, and the last page's Next becomes
 * the Next chapter button. The chapter's outline — the path — is shown
 * once, on the Introduction page.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookMarked,
  BookOpen,
  Building2,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Compass,
  GraduationCap,
  Globe,
  Landmark,
  Lightbulb,
  ListChecks,
  ListOrdered,
  Mail,
  MapPin,
  Network,
  Package,
  Quote as QuoteIcon,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  Users,
  Zap,
} from "lucide-react";
import type {
  AcademyChapter,
  ChapterSectionBlock,
  ChapterSection,
  ConceptOrigin,
  ImportantRule,
} from "@/data/academyChapters";
import { VOL5_SOURCE, type Vol5Definition } from "@/data/academyVol5Definitions";
import {
  alsoAskedIn,
  chapterReadingMinutes,
  nextChapterInTrack,
  previousChapterInTrack,
  type AcademyBook,
  type ExamTrack,
} from "@/data/academyLibrary";
import { getChapterVisualPack, type ChapterVisualPack } from "@/data/academyDiagrams";
import { getStudyPack } from "@/data/academyStudyPacks";
import { weaveChapterTail, type WovenTailItem } from "@/components/dakos/academyChapterTail";
import {
  ChapterDiagramBoard,
  ChapterOfficialDataStrip,
  OfficialVolumesBlock,
  SingleChapterDiagram,
} from "@/components/dakos/infographics/ChapterDiagrams";
import { StatTile } from "@/components/dakos/infographics/InfographicKit";

/* ── Card tone cycle — simple and professional ─────────────────────────
   Three muted tones (warm amber / cool teal / soft rose) rotate slowly
   through the sub-heading cards and rule list: enough colour to keep a
   long chapter scannable, calm enough to read like a printed book. */

const RULE_TINTS = [
  {
    edge: "border-amber-200/80 dark:border-amber-900/50",
    head: "border-amber-100 bg-amber-50/60 dark:border-amber-900/40 dark:bg-amber-950/25",
    label: "text-amber-800 dark:text-amber-200",
    chip: "bg-amber-500 dark:bg-amber-600",
    quote: "border-amber-300/90 dark:border-amber-800",
  },
  {
    edge: "border-teal-200/80 dark:border-teal-900/50",
    head: "border-teal-100 bg-teal-50/60 dark:border-teal-900/40 dark:bg-teal-950/25",
    label: "text-teal-800 dark:text-teal-200",
    chip: "bg-teal-600 dark:bg-teal-700",
    quote: "border-teal-300/90 dark:border-teal-800",
  },
  {
    edge: "border-rose-200/80 dark:border-rose-900/50",
    head: "border-rose-100 bg-rose-50/60 dark:border-rose-900/40 dark:bg-rose-950/25",
    label: "text-rose-800 dark:text-rose-200",
    chip: "bg-rose-500 dark:bg-rose-600",
    quote: "border-rose-300/90 dark:border-rose-800",
  },
] as const;

/* ── Dictionary card tones — matching the card cycle ─────────────────── */

const DEF_TINTS = [
  { chip: "bg-amber-500 dark:bg-amber-600", card: "bg-amber-50/60 dark:bg-amber-950/25", edge: "border-amber-200/90 dark:border-amber-900/50", term: "text-amber-900 dark:text-amber-100", label: "text-amber-700 dark:text-amber-300", line: "border-l-amber-400 dark:border-l-amber-700", sub: "bg-amber-100/50 dark:bg-amber-950/40" },
  { chip: "bg-teal-600 dark:bg-teal-700", card: "bg-teal-50/60 dark:bg-teal-950/25", edge: "border-teal-200/90 dark:border-teal-900/50", term: "text-teal-900 dark:text-teal-100", label: "text-teal-700 dark:text-teal-300", line: "border-l-teal-400 dark:border-l-teal-700", sub: "bg-teal-100/50 dark:bg-teal-950/40" },
  { chip: "bg-rose-500 dark:bg-rose-600", card: "bg-rose-50/60 dark:bg-rose-950/25", edge: "border-rose-200/90 dark:border-rose-900/50", term: "text-rose-900 dark:text-rose-100", label: "text-rose-700 dark:text-rose-300", line: "border-l-rose-400 dark:border-l-rose-700", sub: "bg-rose-100/50 dark:bg-rose-950/40" },
] as const;

/* ── v2 premium blocks — concept card tones, icons and origin chips ────
   Concept cards rotate through six muted tones and eight semantic icons;
   the origin chip tells the reader where each card's knowledge comes
   from — the book, the official website, an official volume, current
   data, or the examiner's lens. */

const CONCEPT_TONES = [
  { bar: "bg-rose-500/85", iconBg: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
  { bar: "bg-amber-500/85", iconBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
  { bar: "bg-emerald-500/85", iconBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  { bar: "bg-violet-500/85", iconBg: "bg-violet-500/10 text-violet-600 dark:text-violet-400" },
  { bar: "bg-teal-500/85", iconBg: "bg-teal-500/10 text-teal-600 dark:text-teal-400" },
  { bar: "bg-orange-500/85", iconBg: "bg-orange-500/10 text-orange-600 dark:text-orange-400" },
] as const;

const CONCEPT_ICONS = [Landmark, Network, Users, Building2, MapPin, Package, Clock3, ShieldCheck] as const;

const ORIGIN_CHIPS: Record<ConceptOrigin, { label: string; className: string }> = {
  book: { label: "The book", className: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300" },
  website: { label: "Official website", className: "border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-300" },
  manual: { label: "Official volume", className: "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300" },
  current: { label: "Current data", className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" },
  exam: { label: "Exam lens", className: "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300" },
};

/* ── The page model ────────────────────────────────────────────────────
   The chapter is laid out as an ordered list of sections. Long lists
   are never split: the rules, the questions and the dictionary each
   occupy exactly one page, so no heading ever repeats itself down the
   flow. */

type PageKind =
  | "opening"
  | "section"
  | "bookmap"
  | "lesson"
  | "diagrams"
  | "volumes"
  | "rules"
  | "dictionary"
  | "pointers"
  | "memory";

interface ReaderPage {
  kind: PageKind;
  /** Short label shown in the bottom bar. */
  label: string;
  /** For "section" pages: the section data itself. */
  section?: ChapterSection;
  /** For "diagrams" / "volumes" pages: the source chapter whose pack it shows. */
  packId?: string;
}

/** The vertical line (px from the viewport top) a section must cross
 *  before it counts as "in view" — comfortably below the sticky reading
 *  bar and the sections' scroll offset, so both free scrolling and the
 *  Next / Previous buttons land sections on the right number. */
const SPY_LINE = 160;

/** The app scrolls inside <main> (the shell keeps the sidebar fixed),
 *  so the reader spies and scrolls that container, not the window. */
function scrollRoot(): HTMLElement {
  return (document.querySelector("main") as HTMLElement | null) ?? document.documentElement;
}

/** The exams and the syllabus speak in topics and manual section names,
 *  not in clause numbers — so the reader shows rule citations the same
 *  way: the manual's name and its own printed section title, with
 *  "Clause N" wording stripped. ("Rule N" stays where the manual itself
 *  uses rule numbers, as Volume V's syllabus-listed dictionary does.) */
function displayRuleNumber(ruleNumber: string): string {
  return ruleNumber
    .replace(/\s*[—–-]\s*Clauses?\s+\d+[A-Za-z]*(?:\s*(?:[-–]|to)\s*\d+[A-Za-z]*)?/gi, "")
    .replace(/,\s*Clauses?\s+\d+[A-Za-z]*(?:\s*(?:[-–]|to)\s*\d+[A-Za-z]*)?/gi, "")
    .replace(/^Clauses?\s+\d+[A-Za-z]*(?:\s*(?:[-–]|to)\s*\d+[A-Za-z]*)?\s*[—–-]\s*/i, "")
    .trim();
}

/** The manual's own printed heading for a rule, when the book carries one:
 *  the short title set before the dash in the rule's printed text
 *  ("16. Sealing – The public are advised…", "Post Bags. – …",
 *  "Duties of packers.— …"). When the first line is plain prose, the
 *  card falls back to the manual's name — never an invented title. */
function ruleCardTitle(rule: ImportantRule): string {
  const firstLine = (rule.ruleText.split("\n")[0] ?? "").trim();
  const m = firstLine.match(
    /^(?:\d+[A-Za-z-]*\.?\s+)?([A-Z][A-Za-z&'’,\./ -]{2,80}?)\s*[—–]\s*\S/
  );
  if (m) {
    let title = m[1].trim();
    // Strip the heading's closing period ("Definition.") but keep it after
    // an initial ("Cage T.B.") — the book's own punctuation.
    if (!/[A-Z]\.$/.test(title)) title = title.replace(/[\s.]+$/, "").trim();
    const looksPrinted =
      title.length >= 3 &&
      title.split(/\s+/).length <= 10 &&
      !title.includes(". ") &&
      !title.includes(":") &&
      !title.includes(";");
    if (looksPrinted) return title;
  }
  return displayRuleNumber(rule.ruleNumber);
}

function SectionHeading({
  index,
  label,
  icon: Icon,
  tag,
}: {
  index: number;
  label: string;
  icon: typeof Timer;
  /** Provenance of the heading — "Syllabus topic · PO Guide Part I" and
   *  the like — shown small beside the rule line. */
  tag?: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-primary/10 text-[11px] font-black text-primary">
        {String(index).padStart(2, "0")}
      </span>
      <h2 className="min-w-0 flex-1 break-words text-xs font-black uppercase tracking-[0.12em] sm:text-sm [overflow-wrap:anywhere]">{label}</h2>
      {tag && (
        <span className="hidden min-w-0 max-w-[220px] break-words text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground/70 lg:inline [overflow-wrap:anywhere]">
          {tag}
        </span>
      )}
      <span className="hidden h-px min-w-3 flex-1 bg-border sm:block" aria-hidden />
      <Icon className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
    </div>
  );
}
