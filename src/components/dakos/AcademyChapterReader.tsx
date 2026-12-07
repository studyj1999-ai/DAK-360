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
 * official extracts, the important rules, Points to remember, Previous
 * year questions and Memory aids — every list on its own single page,
 * nothing repeated.
 *
 * The reading HUD is Kindle-style: the top bar and the floating page
 * pill fade away while the reader reads (any scroll of their own) and
 * return on a tap on the reading area, auto-hiding again after 3.5
 * seconds of stillness. The pill carries the Previous / Next buttons
 * (plus the ← / → keys); its counter ("Page N of M") is pinned to the
 * section in view by a scroll-spy, and the last page's Next becomes
 * the Next chapter button. The left rail (xl screens) lists the pages
 * and highlights the one in view.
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
  NotebookPen,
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
  | "pyq"
  | "memory";

interface ReaderPage {
  kind: PageKind;
  /** Short label shown in the rail and the bottom bar. */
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

/* ── Section blocks — the structured chapter's building stones ───────── */

function SectionBlockView({
  block,
  toneIndex,
  pack,
}: {
  block: ChapterSectionBlock;
  toneIndex: number;
  pack: ChapterVisualPack | null;
}) {
  if (block.kind === "para") {
    return <p className="text-sm sm:text-[15px] leading-relaxed text-foreground/90">{block.text}</p>;
  }

  if (block.kind === "card") {
    const tint = RULE_TINTS[toneIndex % RULE_TINTS.length];
    return (
      <article className={`overflow-hidden rounded-2xl border bg-card shadow-sm ${tint.edge} border-l-4`}>
        <div className={`border-b px-4 py-2.5 sm:px-5 ${tint.head}`}>
          <p className={`break-words text-[12px] font-black uppercase tracking-[0.1em] ${tint.label}`}>{block.title}</p>
        </div>
        <div className="min-w-0 p-4 sm:p-5">
          <p className="break-words text-sm sm:text-[15px] leading-relaxed text-foreground/90 [overflow-wrap:anywhere]">{block.text}</p>
          {block.source && (
            <p className="mt-3 font-mono text-[10px] text-muted-foreground">{block.source}</p>
          )}
        </div>
      </article>
    );
  }

  if (block.kind === "list") {
    if (block.ordered) {
      return (
        <div>
          {block.title && (
            <p className="mb-2.5 text-[10px] font-black uppercase tracking-[0.16em] text-muted-foreground">{block.title}</p>
          )}
          <ol className="relative space-y-3">
            <span className="absolute bottom-4 left-[15px] top-4 w-0.5 rounded-full bg-border" aria-hidden />
            {block.items.map((item, si) => (
              <li key={si} className="relative flex items-start gap-4">
                <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-foreground text-[11px] font-black text-background shadow-sm">
                  {si + 1}
                </span>
                <div className="min-w-0 flex-1 break-words rounded-xl border border-border bg-card p-3.5 shadow-sm [overflow-wrap:anywhere]">
                  <p className="text-sm font-semibold leading-6">{item}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      );
    }
    return (
      <div className="rounded-2xl border border-border bg-muted/30 p-4 sm:p-5">
        {block.title && (
          <p className="mb-2.5 text-[10px] font-black uppercase tracking-[0.16em] text-muted-foreground">{block.title}</p>
        )}
        <ul className="space-y-2">
          {block.items.map((item, si) => (
            <li key={si} className="flex min-w-0 break-words items-start gap-2.5 text-sm font-semibold leading-6 text-foreground/90 [overflow-wrap:anywhere]">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (block.kind === "table") {
    return (
      <div className="min-w-0 max-w-full overflow-hidden rounded-2xl border border-teal-200/80 bg-card shadow-sm dark:border-teal-900/50">
        <div className="border-b border-teal-100 bg-teal-50/70 px-4 py-2.5 dark:border-teal-900/50 dark:bg-teal-950/25">
          <p className="break-words text-xs font-black uppercase tracking-[0.12em] text-teal-800 dark:text-teal-200 [overflow-wrap:anywhere]">{block.title}</p>
        </div>

        {/* Phone layout: each row becomes a readable definition card. This
            avoids forcing a multi-column table wider than the reading pane. */}
        <div className="grid gap-2.5 p-3 sm:hidden">
          {block.rows.map((row, ri) => (
            <article key={ri} className="min-w-0 rounded-xl border border-border/80 bg-background p-3">
              <h3 className="break-words text-sm font-black leading-6 text-foreground [overflow-wrap:anywhere]">
                {row[0] ?? `Item ${ri + 1}`}
              </h3>
              {block.columns.length > 1 && (
                <dl className="mt-2.5 space-y-2.5">
                  {block.columns.slice(1).map((column, ci) => {
                    const value = row[ci + 1];
                    if (value == null || value === "") return null;
                    return (
                      <div key={`${column}-${ci}`} className="min-w-0 border-t border-border/70 pt-2 first:border-0 first:pt-0">
                        <dt className="text-[9px] font-black uppercase tracking-[0.12em] text-muted-foreground">{column}</dt>
                        <dd className="mt-0.5 break-words text-xs leading-5 text-foreground/85 [overflow-wrap:anywhere]">{value}</dd>
                      </div>
                    );
                  })}
                </dl>
              )}
            </article>
          ))}
        </div>

        {/* Larger screens retain the comparison table; horizontal scrolling is
            constrained to this frame if a very wide matrix needs it. */}
        <div className="hidden max-w-full overflow-x-auto overscroll-x-contain sm:block">
          <table className="w-full min-w-[38rem] table-fixed text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {block.columns.map((col) => (
                  <th key={col} className="break-words px-4 py-2.5 text-left text-[10px] font-black uppercase tracking-wider text-muted-foreground [overflow-wrap:anywhere]">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, ri) => (
                <tr key={ri} className="border-b border-border/60 last:border-0">
                  {row.map((cell, ci) => (
                    <td key={ci} className={`break-words px-4 py-2.5 align-top leading-6 [overflow-wrap:anywhere] ${ci === 0 ? "font-bold" : "text-foreground/85"}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {block.note && (
          <div className="border-t border-border bg-muted/30 px-4 py-2.5">
            <p className="break-words text-xs leading-5 text-muted-foreground [overflow-wrap:anywhere]">{block.note}</p>
          </div>
        )}
        {block.source && (
          <div className="min-w-0 border-t border-border px-4 py-2">
            <p className="break-words font-mono text-[10px] text-muted-foreground [overflow-wrap:anywhere]">{block.source}</p>
          </div>
        )}
      </div>
    );
  }

  if (block.kind === "figure") {
    return (
      <figure className="mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xs">
        {/* eslint-disable-next-line @next/next/no-img-element -- local static study photo */}
        <img src={block.src} alt={block.alt} loading="lazy" decoding="async" className="block h-auto max-h-[22rem] w-full bg-muted object-contain" />
        <figcaption className="space-y-0.5 border-t border-border px-3 py-2">
          <p className="break-words text-[13px] font-semibold leading-snug text-foreground [overflow-wrap:anywhere]">{block.caption}</p>
          <a href={block.creditUrl} target="_blank" rel="noopener noreferrer" className="block break-words text-[10px] text-muted-foreground underline-offset-2 hover:underline [overflow-wrap:anywhere]">
            {block.credit}
          </a>
        </figcaption>
      </figure>
    );
  }

  if (block.kind === "diagram") {
    const diagram = pack?.diagrams.find((d) => d.id === block.diagramId);
    if (!diagram) return null;
    return <SingleChapterDiagram diagram={diagram} />;
  }

  if (block.kind === "stats") {
    if (!pack || pack.officialData.length === 0) return null;
    return <ChapterOfficialDataStrip stats={pack.officialData} />;
  }

  /* ── v2 premium blocks ─────────────────────────────────────────── */

  if (block.kind === "concept") {
    const tone = CONCEPT_TONES[toneIndex % CONCEPT_TONES.length];
    const Icon = CONCEPT_ICONS[toneIndex % CONCEPT_ICONS.length];
    const chip = block.origin ? ORIGIN_CHIPS[block.origin] : null;
    return (
      <article className="group min-w-0 overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:shadow-md">
        <span className={`block h-1 w-full ${tone.bar}`} aria-hidden />
        <div className="p-4 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tone.iconBg}`}>
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="break-words text-[15px] font-black leading-snug tracking-tight sm:text-base [overflow-wrap:anywhere]">{block.title}</h3>
                {block.lead && (
                  <p className="mt-0.5 break-words text-[13px] font-semibold leading-5 text-muted-foreground [overflow-wrap:anywhere]">{block.lead}</p>
                )}
              </div>
            </div>
            {chip && (
              <span
                className={`hidden shrink-0 rounded-full border px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.12em] sm:inline-block ${chip.className}`}
              >
                {chip.label}
              </span>
            )}
          </div>
          <div className="mt-4 space-y-3.5 border-t border-border/60 pt-4">
            {block.body.map((para, pi) => (
              <p key={pi} className="break-words text-sm sm:text-[15px] leading-relaxed text-foreground/90 [overflow-wrap:anywhere]">
                {para}
              </p>
            ))}
            {block.points && block.points.length > 0 && (
              <ul className="space-y-2 rounded-xl bg-muted/40 p-3 sm:p-4">
                {block.points.map((point, pt) => (
                  <li key={pt} className="flex min-w-0 break-words items-start gap-2.5 text-sm font-semibold leading-6 text-foreground/90 [overflow-wrap:anywhere]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" aria-hidden />
                    <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere]">{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {block.source && <p className="mt-3.5 break-words font-mono text-[10px] text-muted-foreground [overflow-wrap:anywhere]">{block.source}</p>}
        </div>
      </article>
    );
  }

  if (block.kind === "steps") {
    return (
      <div className="min-w-0">
        {block.title && (
          <p className="mb-2.5 break-words text-[10px] font-black uppercase tracking-[0.16em] text-muted-foreground [overflow-wrap:anywhere]">{block.title}</p>
        )}
        <ol className="relative space-y-3">
          <span className="absolute bottom-4 left-[15px] top-4 w-0.5 rounded-full bg-border" aria-hidden />
          {block.items.map((step, si) => (
            <li key={si} className="relative flex min-w-0 items-start gap-3 sm:gap-4">
              <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-foreground text-[11px] font-black text-background shadow-sm">
                {si + 1}
              </span>
              <div className="min-w-0 flex-1 break-words rounded-xl border border-border bg-card p-3.5 shadow-sm [overflow-wrap:anywhere]">
                <p className="break-words text-sm font-black leading-6 [overflow-wrap:anywhere]">{step.title}</p>
                <p className="mt-1 break-words text-sm leading-6 text-foreground/80 [overflow-wrap:anywhere]">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        {block.source && <p className="mt-2 break-words font-mono text-[10px] text-muted-foreground [overflow-wrap:anywhere]">{block.source}</p>}
      </div>
    );
  }

  if (block.kind === "definition") {
    return (
      <div className="flex min-w-0 flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:p-5 shadow-sm sm:flex-row sm:items-start sm:gap-5">
        <span className="min-w-0 shrink-0 self-start break-words rounded-lg bg-foreground px-3 py-1.5 text-center text-[11px] font-black uppercase tracking-[0.1em] text-background [overflow-wrap:anywhere] sm:min-w-[28%]">
          {block.term}
        </span>
        <div className="min-w-0 flex-1">
          <p className="break-words text-sm sm:text-[15px] leading-relaxed text-foreground/90 [overflow-wrap:anywhere]">{block.text}</p>
          {block.source && <p className="mt-2.5 break-words font-mono text-[10px] text-muted-foreground [overflow-wrap:anywhere]">{block.source}</p>}
        </div>
      </div>
    );
  }

  if (block.kind === "compare") {
    return (
      <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-3 border-b border-border bg-muted/40 px-4 py-3 sm:px-5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
            <Scale className="h-4 w-4" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="break-words text-[13px] font-black uppercase tracking-[0.08em]">{block.title}</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">The book vs today — replaced, not repeated</p>
          </div>
        </div>
        <div className="grid divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="min-w-0 bg-amber-50/50 p-4 dark:bg-amber-950/15 sm:p-5">
            <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-amber-700 dark:text-amber-300">
              <BookOpen className="h-3.5 w-3.5" aria-hidden /> The book — the exam&apos;s source
            </p>
            <p className="mt-2 break-words text-sm leading-7 text-foreground/90 [overflow-wrap:anywhere]">{block.book}</p>
          </div>
          <div className="min-w-0 bg-teal-50/50 p-4 dark:bg-teal-950/15 sm:p-5">
            <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-teal-700 dark:text-teal-300">
              <Globe className="h-3.5 w-3.5" aria-hidden /> Today — official position
            </p>
            <p className="mt-2 break-words text-sm leading-7 text-foreground/90 [overflow-wrap:anywhere]">{block.today}</p>
          </div>
        </div>
        {block.examAnswer && (
          <div className="border-t border-border bg-rose-50/60 px-4 py-3 dark:bg-rose-950/20 sm:px-5">
            <p className="break-words text-[13px] font-semibold leading-6 text-foreground/90 [overflow-wrap:anywhere]">
              <span className="mr-1.5 rounded-md bg-rose-500 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-[0.12em] text-white">
                Write in the exam
              </span>
              {block.examAnswer}
            </p>
          </div>
        )}
        {block.source && <p className="border-t border-border/60 px-4 py-2 font-mono text-[10px] text-muted-foreground sm:px-5">{block.source}</p>}
      </article>
    );
  }

  if (block.kind === "callout") {
    const CALLOUT_TONES = {
      exam: {
        icon: Target,
        wrap: "border-rose-200/80 bg-rose-50/60 dark:border-rose-900/50 dark:bg-rose-950/25",
        label: "text-rose-700 dark:text-rose-300",
        chip: "bg-rose-500",
        name: "Exam lens",
      },
      caution: {
        icon: AlertTriangle,
        wrap: "border-amber-200/80 bg-amber-50/60 dark:border-amber-900/50 dark:bg-amber-950/25",
        label: "text-amber-700 dark:text-amber-300",
        chip: "bg-amber-500",
        name: "Handle with care",
      },
      insight: {
        icon: Zap,
        wrap: "border-violet-200/80 bg-violet-50/60 dark:border-violet-900/50 dark:bg-violet-950/25",
        label: "text-violet-700 dark:text-violet-300",
        chip: "bg-violet-500",
        name: "Insight",
      },
    } as const;
    const tone = CALLOUT_TONES[block.tone];
    const Icon = tone.icon;
    return (
      <aside className={`min-w-0 rounded-2xl border p-4 sm:p-5 shadow-sm ${tone.wrap}`}>
        <p className="flex items-center gap-2">
          <span className={`grid h-6 w-6 place-items-center rounded-full ${tone.chip} text-white shadow-sm`}>
            <Icon className="h-3.5 w-3.5" aria-hidden />
          </span>
          <span className={`break-words text-[10px] font-black uppercase tracking-[0.16em] [overflow-wrap:anywhere] ${tone.label}`}>{tone.name}</span>
        </p>
        <p className="mt-2.5 break-words text-[15px] font-black leading-6 [overflow-wrap:anywhere]">{block.title}</p>
        <p className="mt-1.5 break-words text-sm sm:text-[15px] leading-relaxed text-foreground/90 [overflow-wrap:anywhere] whitespace-pre-line">{block.text}</p>
      </aside>
    );
  }

  if (block.kind === "factgrid") {
    return (
      <div>
        {block.title && (
          <p className="mb-2.5 text-[10px] font-black uppercase tracking-[0.16em] text-muted-foreground">{block.title}</p>
        )}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {block.facts.map((fact, fi) => (
            <div key={fi} className="rounded-xl border border-border bg-card p-4 text-center shadow-sm">
              <p className="text-lg font-black leading-tight sm:text-xl">{fact.value}</p>
              <p className="mt-1 text-[10px] font-black uppercase tracking-[0.12em] text-muted-foreground">{fact.label}</p>
            </div>
          ))}
        </div>
        {block.source && <p className="mt-2 font-mono text-[10px] text-muted-foreground">{block.source}</p>}
      </div>
    );
  }

  if (block.kind === "qa") {
    return (
      <figure className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="border-b border-border bg-muted/40 px-4 py-3 sm:px-5">
          <p className="flex min-w-0 items-start gap-2.5">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-foreground text-[10px] font-black text-background">
              Q
            </span>
            <span className="min-w-0 flex-1 break-words text-[15px] font-black leading-7 text-foreground/95 [overflow-wrap:anywhere]">{block.question}</span>
          </p>
        </div>
        <div className="bg-emerald-50/50 px-4 py-4 dark:bg-emerald-950/15 sm:px-5">
          <p className="flex min-w-0 items-start gap-2.5">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-[10px] font-black text-white">
              A
            </span>
            <span className="min-w-0 flex-1 break-words text-sm leading-7 text-foreground/90 [overflow-wrap:anywhere]">{block.answer}</span>
          </p>
          {block.source && (
            <p className="mt-2.5 break-words pl-8 font-mono text-[10px] text-muted-foreground [overflow-wrap:anywhere]">{block.source}</p>
          )}
        </div>
      </figure>
    );
  }

  // block.kind === "quote"
  return (
    <figure className="relative min-w-0 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <QuoteIcon className="absolute -right-2 -top-2 h-20 w-20 text-muted-foreground/5" aria-hidden />
      <div className="relative p-4 sm:p-6">
        <figcaption className="break-words font-mono text-[10px] font-black uppercase tracking-[0.14em] text-primary [overflow-wrap:anywhere]">{block.label}</figcaption>
        <blockquote className="mt-3 break-words border-l-[3px] border-primary/50 pl-4 text-[15px] font-medium italic leading-8 text-foreground/95 [overflow-wrap:anywhere]">
          {block.text}
        </blockquote>
        <div className="mt-4 rounded-xl bg-muted/45 p-3.5 sm:p-4">
          <p className="break-words text-[9px] font-black uppercase tracking-[0.14em] text-muted-foreground [overflow-wrap:anywhere]">In plain words</p>
          <p className="mt-1 break-words text-sm leading-7 text-foreground/90 [overflow-wrap:anywhere]">{block.decode}</p>
        </div>
        {block.source && <p className="mt-3 break-words font-mono text-[10px] text-muted-foreground [overflow-wrap:anywhere]">{block.source}</p>}
      </div>
    </figure>
  );
}

/* ── The rule card — the verbatim manual rule with its plain-words decode.
   Rendered in the legacy rules page and, in single-layer chapters, woven
   into the section that teaches the rule's topic. */

function RuleCardView({ rule, tone, number }: { rule: ImportantRule; tone: number; number?: number }) {
  const tint = RULE_TINTS[tone % RULE_TINTS.length];
  const blocks = rule.ruleText.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className={`overflow-hidden rounded-2xl border bg-card shadow-sm ${tint.edge}`}>
      <div className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 ${tint.head}`}>
        <span className={`inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.12em] ${tint.label}`}>
          {number != null ? (
            <>
              <span className={`grid h-6 w-6 place-items-center rounded-full ${tint.chip} text-[10px] font-black text-white shadow-sm`} aria-hidden>
                {number}
              </span>
              <Scale className="h-3.5 w-3.5 shrink-0" />
            </>
          ) : (
            <span className={`grid h-6 w-6 place-items-center rounded-full ${tint.chip} text-white shadow-sm`} aria-hidden>
              <Scale className="h-3 w-3" />
            </span>
          )}
          <span className="break-words [overflow-wrap:anywhere]">{ruleCardTitle(rule)}</span>
        </span>
        <span className="font-mono text-[10px] text-muted-foreground">{displayRuleNumber(rule.source)}</span>
      </div>
      <div className="space-y-3.5 p-4 sm:p-5">
        {blocks.map((block, bi) => (
          <p key={bi} className={`border-l-2 ${tint.quote} pl-3 text-sm font-semibold leading-7 italic`}>
            {block}
          </p>
        ))}
        <p className="pl-3 text-[13px] leading-6 text-muted-foreground">
          <span className="font-black uppercase tracking-[0.12em] text-[10px]">In plain words — </span>
          {rule.plainExplanation}
        </p>
      </div>
    </div>
  );
}

/* ── The woven tail — one classic study item rendered inside the section
   that teaches its topic: an unreferenced diagram, an official-volume
   extract, a reference table, a deep-dive note or a rule card. */

function WovenTailItemView({ item, toneIndex }: { item: WovenTailItem; toneIndex: number }) {
  if (item.kind === "rule") {
    return <RuleCardView rule={item.rule} tone={toneIndex} />;
  }
  if (item.kind === "diagram") {
    return (
      <SectionBlockView
        block={{ kind: "diagram", diagramId: item.diagramId }}
        toneIndex={toneIndex}
        pack={getChapterVisualPack(item.packId)}
      />
    );
  }
  if (item.kind === "extract") {
    return (
      <SectionBlockView
        block={{
          kind: "card",
          title: item.heading,
          text: item.text,
          source: item.origin ? `${item.origin} — ${item.source}` : item.source,
        }}
        toneIndex={toneIndex}
        pack={null}
      />
    );
  }
  if (item.kind === "addendum") {
    return (
      <SectionBlockView
        block={{ kind: "card", title: `Study deeper — ${item.heading}`, text: item.text }}
        toneIndex={toneIndex}
        pack={null}
      />
    );
  }
  return (
    <SectionBlockView
      block={{ kind: "table", title: item.title, columns: item.columns, rows: item.rows, source: item.source }}
      toneIndex={toneIndex}
      pack={null}
    />
  );
}

export default function AcademyChapterReader({
  book,
  chapter,
  examTrack,
  read,
  onToggleRead,
  onBackToMaterials,
  onOpenChapter,
}: {
  book: AcademyBook;
  chapter: AcademyChapter;
  /** The exam this chapter is being studied for — scopes prev/next so
   *  reading never drifts into another exam's material. */
  examTrack: ExamTrack;
  read: boolean;
  onToggleRead: () => void;
  onBackToMaterials: () => void;
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
}) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [page, setPage] = useState(0);
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);

  /* ── Auto-hiding Kindle-style HUD ────────────────────────────────
     The top bar and the floating page pill fade out while the reader
     reads (any scroll of their own) and come back on a tap on the
     reading area, then auto-hide again after 3.5 seconds of stillness.
     Programmatic glides (the pill's own Next / Previous, and the
     fresh-chapter scroll reset) hold the HUD visible until they
     settle. */
  const [showControls, setShowControls] = useState(true);
  const controlsTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const glideHold = useRef(false);
  const glideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearControlsTimer = useCallback(() => {
    if (controlsTimer.current) {
      clearTimeout(controlsTimer.current);
      controlsTimer.current = null;
    }
  }, []);

  const hideControls = useCallback(() => {
    clearControlsTimer();
    setShowControls(false);
  }, [clearControlsTimer]);

  const revealControls = useCallback(() => {
    setShowControls(true);
    clearControlsTimer();
    controlsTimer.current = setTimeout(() => setShowControls(false), 3500);
  }, [clearControlsTimer]);

  // The HUD greets the reader (it starts visible), then fades on its
  // own — only the auto-hide timer needs arming here.
  useEffect(() => {
    controlsTimer.current = setTimeout(() => setShowControls(false), 3500);
    return () => {
      if (controlsTimer.current) clearTimeout(controlsTimer.current);
      if (glideTimer.current) clearTimeout(glideTimer.current);
    };
  }, []);

  // Upgrade layers: the visual pack (infographic diagrams + official
  // data) and the study pack (official-volume extracts, tables, extra
  // rules and extra questions) enrich this chapter's lesson.
  // A syllabus topic chapter borrows its content (and so its packs) from
  // one or more source chapters; its classic study pages come from the
  // source chapters listed in tailSources, each attached to one topic only.
  const visualPack = getChapterVisualPack(chapter.contentSourceId ?? chapter.id);
  const tailIds = useMemo(() => chapter.tailSources ?? [chapter.id], [chapter]);
  const tailVisualPacks = useMemo(
    () => tailIds.map((id) => ({ id, pack: getChapterVisualPack(id) })).filter((t) => t.pack),
    [tailIds]
  );
  const tailStudyPacks = useMemo(
    () =>
      tailIds
        .map((id) => ({ id, pack: getStudyPack(id) }))
        .filter(
          (t): t is { id: string; pack: NonNullable<ReturnType<typeof getStudyPack>> } =>
            !!t.pack &&
            (t.pack.officialExtracts.length > 0 || t.pack.officialTables.length > 0 || t.pack.deepDiveAddendum.length > 0)
        ),
    [tailIds]
  );
  const studyPack = tailIds.length > 0 ? getStudyPack(tailIds[0]) : null;

  // Structured chapters render their own syllabus-ordered sections; the
  // legacy prose fields stay in the data as the AI assistant's source.
  const sections = chapter.sections ?? [];
  const sectionsMode = sections.length > 0;

  // Single-layer chapters: the classic study material — diagrams without
  // a home in the sections, official-volume extracts, reference tables,
  // deep-dive notes and rule cards — is woven into the section that
  // teaches its topic. Deterministic: the same weave on every load.
  const wovenTail = useMemo(
    () => (sectionsMode ? weaveChapterTail(chapter, sections) : []),
    [chapter, sections, sectionsMode]
  );

  // Dictionary chapters (ch-34): the verbatim rule cards ARE the chapter.
  const dictionary: Vol5Definition[] = chapter.vol5Definitions ?? [];
  const hasDictionary = dictionary.length > 0;

  const rules = useMemo(
    () => [...(chapter.importantRules ?? []), ...tailIds.flatMap((id) => getStudyPack(id)?.extraRules ?? [])],
    [chapter, tailIds]
  );
  const pyqs = useMemo(
    () => [...chapter.pyqs, ...tailIds.flatMap((id) => getStudyPack(id)?.extraPyqs ?? [])],
    [chapter, tailIds]
  );
  const studyCards = useMemo(
    () =>
      sections.reduce(
        (n, s) =>
          n +
          s.blocks.filter((b) =>
            ["card", "concept", "quote", "definition", "compare", "steps"].includes(b.kind)
          ).length,
        0
      ),
    [sections]
  );

  /* ── Build the page list — one section per kind, nothing split ──── */
  const pages = useMemo<ReaderPage[]>(() => {
    const list: ReaderPage[] = [{ kind: "opening", label: "Introduction" }];
    if (sectionsMode) {
      // Dictionary chapters (ch-34): the definitions come first — straight
      // after the short introduction — and the exam sections follow them.
      if (hasDictionary) {
        list.push({ kind: "dictionary", label: `Definitions (${dictionary.length})` });
      }
      sections.forEach((section) => list.push({ kind: "section", label: section.heading, section }));
      // The sections are the chapter's single layer: the classic study
      // material — diagram board, official-volume extracts, reference
      // tables, deep-dive notes and rule cards — is woven into the
      // section that teaches its topic (weaveChapterTail) instead of
      // following the lesson as separate pages. Owner request: merge the
      // many layers into one single-layered study material.
    } else {
      if (hasDictionary) list.push({ kind: "bookmap", label: "How the book is organised" });
      if (!hasDictionary)
        list.push({ kind: "lesson", label: chapter.syllabusTopic });
      tailVisualPacks.forEach((t) => list.push({ kind: "diagrams", label: "Diagrams and official data", packId: t.id }));
      tailStudyPacks.forEach((t) =>
        list.push({ kind: "volumes", label: t.pack.sectionLabel ?? "From the official volumes", packId: t.id })
      );
      if (hasDictionary) {
        list.push({ kind: "dictionary", label: `The dictionary (${dictionary.length})` });
      } else if (rules.length > 0) {
        list.push({ kind: "rules", label: `Important rules (${rules.length})` });
      }
    }
    // Points to remember, PYQ practice and Memory aids close every
    // chapter — structured chapters exactly like the legacy ones. The
    // section practice sets carry their own solved MCQs; this page carries
    // the chapter's year-tagged PYQ bank after them, so nothing that
    // existed before a rewrite is lost.
    if (chapter.examFocus.length > 0) list.push({ kind: "pointers", label: "Points to remember" });
    if (pyqs.length > 0) list.push({ kind: "pyq", label: `Previous year questions (${pyqs.length})` });
    if (chapter.memoryTricks.length > 0 || chapter.oneMinuteRevision)
      list.push({ kind: "memory", label: "Memory aids" });
    return list;
  }, [chapter.syllabusTopic, chapter.examFocus.length, chapter.memoryTricks.length, chapter.oneMinuteRevision, dictionary.length, hasDictionary, pyqs.length, rules.length, sections, sectionsMode, tailStudyPacks, tailVisualPacks]);

  const totalPages = pages.length;
  const currentPage = Math.min(page, totalPages - 1);
  const activePage = pages[currentPage];
  const isFirstPage = currentPage === 0;
  const isLastPage = currentPage === totalPages - 1;

  const indexInBook = book.chapters.findIndex((c) => c.id === chapter.id);
  const totalInBook = book.chapters.length;
  const minutes = chapterReadingMinutes(chapter);
  const next = nextChapterInTrack(examTrack, chapter.id);
  const previous = previousChapterInTrack(examTrack, chapter.id);
  const alsoIn = examTrack.papers.length > 1 ? alsoAskedIn(chapter.id) : null;
  const paperTag = examTrack.papers.length === 1 ? "Part A" : chapter.paper;
  const paragraphs = chapter.detailedExplanation.split(/\n\n+/).filter(Boolean);

  /* ── Page navigation — glide to the neighbouring section ────────── */
  const scrollToPage = (i: number) => {
    const idx = Math.max(0, Math.min(i, totalPages - 1));
    // The counter updates immediately; the scroll-spy confirms it as
    // the glide settles (and keeps following free scrolls afterwards).
    setPage(idx);
    const el = sectionRefs.current[idx];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    // Hold the HUD through the glide so its own scroll cannot fade it
    // out; release once the glide has had time to settle.
    glideHold.current = true;
    if (glideTimer.current) clearTimeout(glideTimer.current);
    glideTimer.current = setTimeout(() => {
      glideHold.current = false;
    }, 800);
  };

  const goNext = () => {
    revealControls();
    if (!isLastPage) scrollToPage(currentPage + 1);
    else if (next) {
      if (!read) onToggleRead();
      onOpenChapter(next.book, next.chapter);
    }
  };
  const goPrev = () => {
    revealControls();
    if (!isFirstPage) scrollToPage(currentPage - 1);
  };

  // Latest handlers for the keyboard listener without re-binding it.
  const navRef = useRef({ goNext, goPrev });
  useEffect(() => {
    navRef.current = { goNext, goPrev };
  });

  // A fresh chapter always opens at the top of the flow. The reset is
  // held as a glide so its own scroll event cannot instantly fade the
  // freshly-revealed HUD.
  useEffect(() => {
    glideHold.current = true;
    scrollRoot().scrollTop = 0;
    const release = setTimeout(() => {
      glideHold.current = false;
    }, 120);
    return () => clearTimeout(release);
  }, []);

  /* ── Scroll-spy: the page number follows the scroll ─────────────── */
  useEffect(() => {
    let raf = 0;
    const root = scrollRoot();
    const measure = () => {
      const els = sectionRefs.current;
      let current = 0;
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        if (el && el.getBoundingClientRect().top <= SPY_LINE) current = i;
        else break;
      }
      // Scrolled to the very bottom → the last section is in view even
      // when it is too short to cross the spy line on its own.
      if (root.scrollTop + root.clientHeight >= root.scrollHeight - 8) {
        current = els.length - 1;
      }
      setPage((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      // The reader is reading under their own steam — fade the HUD.
      // (Programmatic glides from the pill itself hold it visible.)
      if (!glideHold.current) hideControls();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    root.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [totalPages, hideControls]);

  // Keyboard: ← / → turn pages (ignored while typing).
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        navRef.current.goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        navRef.current.goPrev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const setSectionRef = (i: number) => (el: HTMLElement | null) => {
    sectionRefs.current[i] = el;
  };

  /* ── End-of-chapter completion & navigation — rendered once, as the
      chapter's closing element in every mode (structured chapters end
      here too; their PYQs and memory hooks live inside the sections
      themselves). */
  const chapterEndBar = (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Left: Back to materials + Mark as completed status toggle */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={onBackToMaterials}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-muted/40 px-3.5 py-2 text-xs font-bold text-foreground transition hover:bg-muted"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All {paperTag} chapters</span>
          </button>
          <button
            type="button"
            onClick={onToggleRead}
          className={`inline-flex items-center gap-2 self-start rounded-xl border px-3.5 py-2 text-xs font-bold transition sm:self-auto ${
            read
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
              : "border-border bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <CheckCircle2 className={`h-4 w-4 ${read ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"}`} />
          <span>{read ? "Chapter completed" : "Mark as completed"}</span>
        </button>
        </div>

        {/* Right: Chapter navigation */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          {previous && (
            <button
              type="button"
              onClick={() => onOpenChapter(previous.book, previous.chapter)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-2 text-xs font-bold text-foreground transition hover:bg-muted"
              title={previous.chapter.syllabusTopic}
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Prev Chapter</span>
              <span className="sm:hidden">Prev</span>
            </button>
          )}
          {next ? (
            <button
              type="button"
              onClick={() => {
                if (!read) onToggleRead();
                onOpenChapter(next.book, next.chapter);
              }}
              className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-br ${book.palette.gradient} px-4 py-2 text-xs font-black text-white shadow-sm transition hover:opacity-90`}
            >
              <span>
                Next: Ch {next.book.chapters.findIndex((c) => c.id === next.chapter.id) + 1}
              </span>
              <span className="hidden max-w-[180px] truncate md:inline opacity-90">
                · {next.chapter.syllabusTopic}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <span className="inline-flex items-center rounded-xl border border-dashed px-3 py-2 text-xs font-bold text-muted-foreground">
              Course completed
            </span>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full min-w-0 max-w-full space-y-6 overflow-x-clip pb-8 sm:space-y-8">
      {/* ── Sticky reading bar — permanently anchored so back navigation is always 1 tap away ── */}
      <div
        className="sticky z-30 -top-4 -mx-1 border-b border-border bg-background/95 backdrop-blur-md px-1 py-1.5 shadow-2xs lg:-top-6"
      >
        <div className="mx-auto flex max-w-5xl items-center gap-2 px-1 py-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onBackToMaterials}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-bold text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{paperTag} materials</span>
            <span className="sm:hidden">Back</span>
          </button>
          <span className="hidden h-4 w-px bg-border sm:block" aria-hidden />
          <p className="hidden min-w-0 flex-1 truncate text-xs font-bold text-muted-foreground sm:block">
            Chapter {indexInBook + 1} of {totalInBook} · {chapter.syllabusTopic}
          </p>
          <p className="min-w-0 flex-1 truncate text-[11px] font-bold text-muted-foreground sm:hidden">
            Ch {indexInBook + 1}/{totalInBook}
          </p>
          <span className="hidden items-center gap-1 md:flex" aria-label={`Chapter ${indexInBook + 1} of ${totalInBook}`}>
            {book.chapters.map((c, i) => (
              <span
                key={c.id}
                className={`h-1.5 rounded-full transition-all ${
                  i === indexInBook ? "w-5 bg-foreground" : i < indexInBook ? "w-1.5 bg-foreground/45" : "w-1.5 bg-border"
                }`}
              />
            ))}
          </span>
          <button
            type="button"
            onClick={onToggleRead}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-black transition ${
              read
                ? "bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300"
                : "bg-foreground text-background hover:opacity-90"
            }`}
          >
            {read ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" /> Read
              </>
            ) : (
              <>
                <Check className="h-3.5 w-3.5" /> Mark read
              </>
            )}
          </button>
        </div>
      </div>

      {/* ── Direct Chapter Navigation Bar ── */}
      <div className="flex items-center justify-between gap-2 px-1">
        <button
          type="button"
          onClick={onBackToMaterials}
          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-bold text-foreground transition hover:border-primary/50 hover:bg-muted shadow-2xs"
          aria-label={`Back to ${paperTag} materials`}
        >
          <ArrowLeft className="h-4 w-4 text-primary" />
          <span>Back to {paperTag} materials</span>
        </button>
        <span className="text-xs font-bold text-muted-foreground">
          Chapter {indexInBook + 1} of {totalInBook}
        </span>
      </div>

      {/* ── Chapter hero + glance stats (the flow's opening) ───────────── */}
      <header className={`relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br ${book.palette.gradient} p-5 text-white shadow-lg sm:p-7`}>
        <div className="absolute -right-8 -top-10 select-none text-[8rem] font-black leading-none text-white/10 sm:text-[12rem]" aria-hidden>
          {indexInBook + 1}
        </div>
        <div className="relative max-w-3xl">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
              <BookOpen className="h-3 w-3" /> {book.shortTitle} · Ch {indexInBook + 1}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
              <GraduationCap className="h-3 w-3" /> {paperTag}
            </span>
            {alsoIn && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-100 backdrop-blur-sm">
                <Compass className="h-3 w-3" /> Also in {alsoIn}
              </span>
            )}
          </div>
          <h1 className="mt-2.5 break-words text-xl font-black leading-tight tracking-tight [overflow-wrap:anywhere] sm:text-2xl md:text-3xl">{chapter.syllabusTopic}</h1>
          <p className="mt-1.5 max-w-2xl text-xs sm:text-sm leading-relaxed text-white/90">{chapter.subject} · syllabus-aligned continuous study.</p>
        </div>
      </header>

      {/* ── Streamlined, compact glance stats bar ── */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Chapter at a glance">
        <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 sm:p-3 shadow-2xs">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
            <Clock3 className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-black tabular-nums tracking-tight leading-none">{minutes} min</p>
            <p className="mt-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground truncate">Reading time</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 sm:p-3 shadow-2xs">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <ListOrdered className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-black tabular-nums tracking-tight leading-none">{chapter.examFocus.length}</p>
            <p className="mt-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground truncate">Exam pointers</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 sm:p-3 shadow-2xs">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
            <Scale className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-black tabular-nums tracking-tight leading-none">
              {hasDictionary ? dictionary.length : sectionsMode ? studyCards + rules.length : rules.length}
            </p>
            <p className="mt-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground truncate">
              {hasDictionary ? "Definitions" : sectionsMode ? "Cards & rules" : "Key rules"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 sm:p-3 shadow-2xs">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <NotebookPen className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-black tabular-nums tracking-tight leading-none">{pyqs.length}</p>
            <p className="mt-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground truncate">PYQ practice</p>
          </div>
        </div>
      </div>

      {/* ── Reading body: page rail + the continuous flow ──────────────── */}
      <div className="mx-auto flex w-full min-w-0 max-w-5xl items-start gap-8">
        <nav
          aria-label="Pages"
          className="sticky top-24 hidden w-48 shrink-0 overflow-y-auto pb-2 pr-1 max-h-[calc(100vh-10.5rem)] xl:block [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border"
        >
          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-muted-foreground">Pages</p>
          <ol className="mt-3 space-y-1">
            {pages.map((p, i) => (
              <li key={`${p.kind}-${i}`}>
                <button
                  type="button"
                  onClick={() => scrollToPage(i)}
                  aria-current={i === currentPage ? "page" : undefined}
                  className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs font-semibold transition ${
                    i === currentPage
                      ? "bg-foreground text-background shadow-sm"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <span className={`text-[9px] font-black ${i === currentPage ? "text-background/70" : "text-muted-foreground/60"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 truncate">{p.label}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        {/* The continuous chapter — every page in one flow, the page
            number following the scroll. */}
        <article
          className="mx-auto w-full min-w-0 max-w-3xl space-y-8 sm:space-y-10"
          aria-label={`Chapter content — ${totalPages} pages`}
          onClick={(event) => {
            // Kindle-style: a tap on the reading area toggles the HUD;
            // taps on interactive elements keep their own behaviour.
            const target = event.target as HTMLElement;
            if (target.closest("button, a, input, textarea, select, [contenteditable='true']")) return;
            if (showControls) hideControls();
            else revealControls();
          }}
        >
          {pages.map((p, i) => (
            <section
              key={`${p.kind}-${i}`}
              ref={setSectionRef(i)}
              id={`reader-page-${i + 1}`}
              aria-label={`${p.label} — page ${i + 1} of ${totalPages}`}
              className="min-w-0 max-w-full scroll-mt-24 space-y-4"
            >
              {/* ── PAGE: Introduction — the chapter brief ─────────────── */}
              {p.kind === "opening" && (
                <>
                  <SectionHeading index={i + 1} label="Introduction" icon={Sparkles} tag={chapter.subject} />
                  {/* The lead — what this chapter is, with a drop cap */}
                  <div className="rounded-2xl border border-border border-l-4 border-l-amber-400/90 bg-card p-5 shadow-sm dark:border-l-amber-600/80 sm:p-7">
                    <p className="text-sm sm:text-base leading-relaxed text-foreground/90 first-letter:float-left first-letter:mr-2 first-letter:text-4xl first-letter:font-black first-letter:leading-[0.9] first-letter:text-foreground sm:text-base sm:leading-relaxed">
                      {chapter.brief?.lead ?? chapter.beginnerExplanation}
                    </p>
                  </div>
                  {/* The path — this chapter's own sections, in order */}
                  {sectionsMode && sections.length > 0 && (
                    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
                      <p className="text-[10px] font-black uppercase tracking-[0.16em] text-muted-foreground">The path through this chapter</p>
                      <ol className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        {sections.map((s, si) => (
                          <li key={si} className="flex items-center gap-3 rounded-xl border border-border/70 bg-muted/30 px-3.5 py-2.5">
                            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-foreground text-[11px] font-black text-background">
                              {String(si + 1).padStart(2, "0")}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="break-words text-sm font-bold leading-snug text-foreground [overflow-wrap:anywhere]">{s.heading}</p>
                              {s.source && <p className="mt-1 break-words text-[11px] font-medium leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">{s.source}</p>}
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                  {/* Why it is examined + the counter scene — one woven pair */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-border border-l-4 border-l-emerald-400/90 bg-card p-5 shadow-sm dark:border-l-emerald-600/80">
                      <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
                        <Compass className="h-3.5 w-3.5" aria-hidden /> Why this topic is examined
                      </p>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-foreground/85">
                        {chapter.brief?.why ?? chapter.whyThisTopicExists}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-border border-l-4 border-l-rose-400/90 bg-card p-5 shadow-sm dark:border-l-rose-600/80">
                      <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-rose-700 dark:text-rose-300">
                        <Mail className="h-3.5 w-3.5" aria-hidden /> Seen at the counter
                      </p>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-foreground/85">
                        {chapter.brief?.example ?? chapter.realPostalExample}
                      </p>
                    </div>
                  </div>
                </>
              )}

              {/* ── PAGE: A structured section (syllabus-ordered) ───────── */}
              {p.kind === "section" && p.section && (
                <>
                  <SectionHeading index={i + 1} label={p.section.heading} icon={BookMarked} tag={p.section.source} />
                  <div className="space-y-4 sm:space-y-5">
                    {p.section.blocks.map((block, bi) => (
                      <SectionBlockView
                        key={bi}
                        block={block}
                        toneIndex={bi}
                        pack={p.section?.packChapterId ? getChapterVisualPack(p.section.packChapterId) : visualPack}
                      />
                    ))}
                    {/* The chapter's classic study material, woven into the
                        section that teaches its topic — one continuous
                        layer, nothing appended after the lesson. */}
                    {wovenTail[p.section ? sections.indexOf(p.section) : -1]?.map((item, wi) => (
                      <WovenTailItemView
                        key={`woven-${wi}`}
                        item={item}
                        toneIndex={(p.section?.blocks.length ?? 0) + wi}
                      />
                    ))}
                  </div>
                </>
              )}

              {/* ── PAGE: How the book is organised (dictionary chapters) ── */}
              {p.kind === "bookmap" && (
                <>
                  <SectionHeading index={i + 1} label="How the book is organised" icon={ListOrdered} tag={chapter.subject} />
                  <ol className="relative space-y-3">
                    <span className="absolute bottom-4 left-[15px] top-4 w-0.5 rounded-full bg-border" aria-hidden />
                    {chapter.visualWorkflow.map((step, si) => (
                      <li key={step} className="relative flex items-start gap-4">
                        <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-foreground text-[11px] font-black text-background shadow-sm">
                          {si + 1}
                        </span>
                        <div className="min-w-0 flex-1 rounded-xl border border-border bg-card p-3.5 shadow-sm">
                          <p className="text-sm font-semibold leading-6">{step}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </>
              )}

              {/* ── PAGE: The lesson (legacy chapters) — headed by the
                  chapter's own syllabus topic, never an invented title ── */}
              {p.kind === "lesson" && (
                <>
                  <SectionHeading index={i + 1} label={chapter.syllabusTopic} icon={BookOpen} tag={chapter.subject} />
                  {chapter.visualWorkflow.length > 0 && (
                    <ol className="relative space-y-3">
                      <span className="absolute bottom-4 left-[15px] top-4 w-0.5 rounded-full bg-border" aria-hidden />
                      {chapter.visualWorkflow.map((step, si) => (
                        <li key={step} className="relative flex items-start gap-4">
                          <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-foreground text-[11px] font-black text-background shadow-sm">
                            {si + 1}
                          </span>
                          <div className="min-w-0 flex-1 rounded-xl border border-border bg-card p-3.5 shadow-sm">
                            <p className="text-sm font-semibold leading-6">{step}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                  <div className={`rounded-2xl border bg-card p-5 shadow-sm sm:p-7 ${book.palette.edge} border-l-4`}>
                    <div className="space-y-5">
                      {paragraphs.map((paragraph, pi) => (
                        <p key={pi} className={`text-sm sm:text-[15px] leading-relaxed text-foreground/90 ${pi === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:text-4xl first-letter:font-black first-letter:leading-[0.9] first-letter:text-foreground" : ""}`}>
                          {paragraph}
                        </p>
                      ))}
                      {studyPack?.deepDiveAddendum.map((block) => (
                        <div key={block.heading} className="rounded-xl border border-border/70 bg-muted/30 p-4 sm:p-5">
                          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-primary">
                            Study deeper — {block.heading}
                          </p>
                          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-foreground/90">{block.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* ── PAGE: Diagrams and official data (legacy chapters) ──── */}
              {p.kind === "diagrams" && (() => {
                const pagePack = getChapterVisualPack(p.packId ?? chapter.id);
                if (!pagePack) return null;
                return (
                  <>
                    <SectionHeading index={i + 1} label={`Diagrams and official data (${pagePack.diagrams.length})`} icon={BarChart3} />
                    <ChapterDiagramBoard pack={pagePack} />
                  </>
                );
              })()}

              {/* ── PAGE: Official extracts / official website ─────────── */}
              {p.kind === "volumes" && (() => {
                const pageStudy = getStudyPack(p.packId ?? chapter.id);
                if (!pageStudy) return null;
                return (
                <>
                  <SectionHeading index={i + 1} label={pageStudy.sectionLabel ?? "From the official volumes"} icon={BookMarked} />
                  <OfficialVolumesBlock pack={pageStudy} />
                  {pageStudy.deepDiveAddendum.length > 0 && (
                    <div className="mt-4 space-y-3">
                      {pageStudy.deepDiveAddendum.map((block) => (
                        <div key={block.heading} className="rounded-xl border border-border/70 bg-muted/30 p-4 sm:p-5">
                          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-primary">
                            Study deeper — {block.heading}
                          </p>
                          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-foreground/90">{block.text}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </>
                );
              })()}

              {/* ── PAGE: Important rules — all on one page (legacy) ────── */}
              {p.kind === "rules" && (
                <>
                  <SectionHeading index={i + 1} label={`Important rules (${rules.length})`} icon={Scale} tag={chapter.subject} />
                  <div className="space-y-3">
                    {rules.map((rule, gi) => (
                      <RuleCardView key={rule.ruleNumber} rule={rule} tone={gi} number={gi + 1} />
                    ))}
                  </div>
                </>
              )}

              {/* ── PAGE: The dictionary — the whole book, one page ─────── */}
              {p.kind === "dictionary" && (
                <>
                  <SectionHeading index={i + 1} label={`Definitions (${dictionary.length})`} icon={BookMarked} tag={VOL5_SOURCE} />
                  <p className="-mt-1 text-xs font-semibold leading-5 text-muted-foreground">
                    Word for word from {VOL5_SOURCE}, in the book&apos;s order.
                  </p>
                  <div className="space-y-4">
                    {dictionary.map((def, di) => {
                      const t = DEF_TINTS[di % DEF_TINTS.length];
                      if (def.deleted) {
                        return (
                          <div key={def.number} className="flex flex-wrap items-center gap-3 rounded-2xl border border-dashed border-muted-foreground/35 bg-muted/40 px-4 py-3 dark:bg-muted/20">
                            <span className="grid h-8 min-w-8 shrink-0 place-items-center rounded-full bg-muted-foreground/15 px-2 text-[10px] font-black text-muted-foreground" aria-hidden>
                              {def.number}
                            </span>
                            <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                              Rule {def.number} — Deleted.
                            </span>
                            <span className="ml-auto hidden font-mono text-[10px] text-muted-foreground/70 sm:block">as printed in the book</span>
                          </div>
                        );
                      }
                      return (
                        <article key={def.number} className={`overflow-hidden rounded-2xl border shadow-sm ${t.edge} ${t.card}`}>
                          <header className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-black/5 bg-white/60 px-4 py-3 dark:border-white/10 dark:bg-black/25 sm:px-5">
                            <span className={`grid h-9 min-w-9 shrink-0 place-items-center rounded-xl px-2 text-[10px] font-black text-white shadow-md ${t.chip}`} aria-hidden>
                              {def.number}
                            </span>
                            <h3 className={`min-w-0 flex-1 text-base font-black leading-tight ${t.term}`}>
                              {def.term}
                              <span className={`ml-2 align-middle font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${t.label}`}>
                                Rule {def.number}
                              </span>
                            </h3>
                          </header>
                          <div className="space-y-3 p-4 sm:p-5">
                            <p className="text-[15px] font-medium leading-7 text-foreground/95">{def.text}</p>
                            {def.subs?.map((s, sj) => (
                              <div key={sj} className={`rounded-xl border-l-[3px] px-3.5 py-3 ${t.line} ${t.sub}`}>
                                {s.label ? (
                                  <p className={`mb-1 font-mono text-[10px] font-black uppercase tracking-[0.14em] ${t.label}`}>{s.label}</p>
                                ) : null}
                                <p className="text-sm leading-7 text-foreground/90 [unicode-bidi:plaintext] whitespace-pre-line">{s.text}</p>
                              </div>
                            ))}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </>
              )}

              {/* ── PAGE: Points to remember ────────────────────────────── */}
              {p.kind === "pointers" && (
                <>
                  <SectionHeading index={i + 1} label="Points to remember" icon={GraduationCap} />
                  <div className="rounded-2xl border border-red-200/80 bg-red-50/50 p-5 shadow-sm dark:border-red-900/50 dark:bg-red-950/20 sm:p-6">
                    <p className="text-[10px] font-black uppercase tracking-[0.16em] text-red-700 dark:text-red-300">What the examiner checks</p>
                    <ul className="mt-3 space-y-2.5">
                      {chapter.examFocus.map((focus, fi) => (
                        <li key={focus} className="flex min-w-0 items-start gap-2.5 text-sm font-semibold leading-6 text-foreground/90">
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-red-500 text-[10px] font-black text-white shadow-sm" aria-hidden>
                            {fi + 1}
                          </span>
                          <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere]">{focus}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              {/* ── PAGE: Previous year questions — every question on one page */}
              {p.kind === "pyq" && (
                <>
                  <SectionHeading index={i + 1} label={`Previous year questions (${pyqs.length})`} icon={NotebookPen} />
                  <div className="space-y-3">
                    {pyqs.map((pyq, gi) => {
                      const open = !!revealed[String(gi)];
                      return (
                        <div key={`${pyq.year}-${gi}`} className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                          <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/50 px-4 py-2.5 dark:bg-muted/30">
                            <span className="grid h-6 shrink-0 place-items-center rounded-full bg-foreground px-2 text-[10px] font-black text-background shadow-sm" aria-label={`Question ${gi + 1}`}>
                              Q{gi + 1}
                            </span>
                            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">PYQ {pyq.year}</span>
                            <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-muted-foreground">{pyq.examCode.replace("_", " ")}</span>
                          </div>
                          <div className="p-4 sm:p-5">
                            <p className="break-words text-sm font-bold leading-7 [overflow-wrap:anywhere]">{pyq.question}</p>
                            <button
                              type="button"
                              onClick={() => setRevealed((state) => ({ ...state, [String(gi)]: !state[String(gi)] }))}
                              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-black transition hover:bg-muted"
                            >
                              {open ? (
                                <>
                                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> Hide answer
                                </>
                              ) : (
                                <>
                                  Reveal answer <ChevronRight className="h-3.5 w-3.5" />
                                </>
                              )}
                            </button>
                            {open && (
                              <div className="mt-3 space-y-2 rounded-xl border border-border bg-muted/50 p-3.5 dark:bg-muted/30">
                                <div>
                                  <p className="text-[9px] font-black uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-300">Answer</p>
                                  <p className="mt-0.5 text-sm font-bold leading-6">{pyq.answer}</p>
                                </div>
                                <div>
                                  <p className="text-[9px] font-black uppercase tracking-[0.14em] text-muted-foreground">Explanation</p>
                                  <p className="mt-0.5 text-sm leading-6 text-muted-foreground">{pyq.explanation}</p>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {/* ── PAGE: Memory aids ───────────────────────────────────── */}
              {p.kind === "memory" && (
                <>
                  <SectionHeading index={i + 1} label="Memory aids" icon={Lightbulb} />
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {chapter.memoryTricks.map((trick) => (
                      <li
                        key={trick}
                        className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-4 shadow-sm dark:border-amber-900/50 dark:bg-amber-950/25"
                      >
                        <p className="flex min-w-0 items-start gap-2 text-sm font-semibold leading-6 text-foreground/90">
                          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
                          <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere]">{trick}</span>
                        </p>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </section>
          ))}

          {/* The chapter's closing element in every mode. */}
          {chapterEndBar}
        </article>
      </div>

      {/* ── Floating page pill (auto-hiding Kindle-style HUD) ────────────
          Fades away while reading; a tap on the reading area brings it
          back. Prev / counter (follows the scroll) / Next — the last
          page's Next becomes the Next chapter button. The strip itself
          never blocks the content beneath it; only the pill is
          clickable. Respects the mobile safe area. */}
      <nav
        aria-label="Page navigation"
        className={`pointer-events-none sticky bottom-0 z-40 flex justify-center px-4 pb-[max(0.625rem,env(safe-area-inset-bottom))] transition-all duration-300 ${
          showControls ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <div
          className={`flex max-w-full items-center gap-1 rounded-full border border-border bg-background/95 py-1.5 pl-1.5 pr-2 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.35)] backdrop-blur supports-[backdrop-filter]:bg-background/85 ${
            showControls ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <button
            type="button"
            onClick={goPrev}
            disabled={isFirstPage}
            aria-label="Previous page"
            title="Previous page"
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition ${
              isFirstPage
                ? "cursor-not-allowed text-muted-foreground/40"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="min-w-0 flex-1 px-1 text-center">
            <p className="truncate text-[10px] font-black uppercase tracking-[0.08em] sm:text-[11px] sm:tracking-[0.1em] text-muted-foreground">
              Page {currentPage + 1} <span className="text-muted-foreground/50">of {totalPages}</span>
              <span className="mx-1.5 text-muted-foreground/40">·</span>
              <span className="text-foreground/80">{activePage.label}</span>
            </p>
            <div className="mx-auto mt-1 flex max-w-[240px] items-center gap-0.5" aria-hidden>
              {pages.map((p, i) => (
                <span
                  key={`${p.kind}-${i}`}
                  className={`h-0.5 flex-1 rounded-full transition-all ${
                    i === currentPage ? "bg-foreground" : i < currentPage ? "bg-foreground/40" : "bg-border"
                  }`}
                />
              ))}
            </div>
          </div>

          {isLastPage ? (
            next ? (
              <button
                type="button"
                onClick={goNext}
                title={`Next chapter — ${next.chapter.syllabusTopic}`}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-br px-3.5 py-2 text-[11px] font-black text-white shadow-md transition hover:opacity-90 ${book.palette.gradient}`}
              >
                <span className="hidden sm:inline">Next chapter</span>
                <span className="sm:hidden">Next</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-dashed px-3.5 py-2 text-[11px] font-black text-muted-foreground">
                The end
              </span>
            )
          ) : (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next page"
              title="Next page"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-foreground text-background shadow-md transition hover:opacity-90"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </nav>
    </div>
  );
}
