"use client";

/**
 * Academy Chapter Reader Blocks — the reader's presentational stones,
 * in one flat module: the tint cycles, the concept-card chrome, the
 * section block renderer (every block kind a section can carry), the
 * rule card with the manual's own printed heading, and the woven tail
 * item. No abstraction — the same components the reader always used,
 * kept beside it so each file stays readable and portable.
 */

import {
  AlertTriangle,
  BookOpen,
  Building2,
  Clock3,
  Globe,
  Landmark,
  MapPin,
  Network,
  Package,
  Quote as QuoteIcon,
  Scale,
  ShieldCheck,
  Target,
  Timer,
  Users,
  Zap,
} from "lucide-react";
import type { ChapterSectionBlock, ConceptOrigin, ImportantRule } from "@/data/academyChapters";
import { getChapterVisualPack, type ChapterVisualPack } from "@/data/academyDiagrams";
import type { WovenTailItem } from "@/components/dakos/academyChapterTail";
import { ChapterOfficialDataStrip, SingleChapterDiagram } from "@/components/dakos/infographics/ChapterDiagrams";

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

export const DEF_TINTS = [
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

export function SectionHeading({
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

export function SectionBlockView({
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
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tone.iconBg} `}>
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

export function RuleCardView({ rule, tone, number }: { rule: ImportantRule; tone: number; number?: number }) {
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
   that teaches its topic: an unreferenced diagram, a real photograph,
   an official-volume extract, a reference table, a deep-dive note or a
   rule card. */

export function WovenTailItemView({ item, toneIndex }: { item: WovenTailItem; toneIndex: number }) {
  if (item.kind === "rule") {
    return <RuleCardView rule={item.rule} tone={toneIndex} />;
  }
  if (item.kind === "figure") {
    return (
      <SectionBlockView
        block={{
          kind: "figure",
          src: item.src,
          alt: item.alt,
          caption: item.caption,
          credit: item.credit,
          creditUrl: item.creditUrl,
        }}
        toneIndex={toneIndex}
        pack={null}
      />
    );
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
