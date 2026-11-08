"use client";

/**
 * Academy Chapter Reader — the study experience.
 *
 * One chapter, arranged as a colorful infographic lesson page:
 * a slim sticky reading bar, a gradient chapter hero with the
 * syllabus position strip, an animated "at a glance" stat row,
 * and up to twelve clearly-labelled study sections in a centered
 * reading column (start here → why it exists → real example →
 * color-coded workflow → digital diagrams & official data →
 * deep dive → official-volume extracts → numbered rules → exam
 * focus → PYQs → sticky-note memory tricks → one-minute
 * revision), closing with prev/next navigation. The premium
 * sections (diagrams, official volumes) appear when the chapter
 * carries a visual pack / study pack. Every block carries its own
 * color so the page reads like a printed infographic poster.
 */

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Compass,
  GraduationCap,
  Lightbulb,
  ListChecks,
  ListOrdered,
  MapPin,
  NotebookPen,
  Pin,
  Scale,
  Sparkles,
  Timer,
} from "lucide-react";
import type { AcademyChapter } from "@/data/academyChapters";
import { VOL5_SOURCE, type Vol5Definition } from "@/data/academyVol5Definitions";
import {
  alsoAskedIn,
  chapterReadingMinutes,
  nextChapterInTrack,
  previousChapterInTrack,
  type AcademyBook,
  type ExamTrack,
} from "@/data/academyLibrary";
import { getChapterVisualPack } from "@/data/academyDiagrams";
import { getStudyPack } from "@/data/academyStudyPacks";
import {
  ChapterDiagramBoard,
  OfficialVolumesBlock,
} from "@/components/dakos/infographics/ChapterDiagrams";
import { StatTile } from "@/components/dakos/infographics/InfographicKit";

const SECTION_ANCHORS = [
  { id: "start", label: "Start here" },
  { id: "why", label: "Why it exists" },
  { id: "example", label: "Real example" },
  { id: "workflow", label: "Workflow" },
  { id: "diagrams", label: "Diagrams & data" },
  { id: "deep", label: "Deep dive" },
  { id: "volumes", label: "Official volumes" },
  { id: "rules", label: "Rules" },
  { id: "exam", label: "Exam focus" },
  { id: "pyq", label: "PYQ practice" },
  { id: "tricks", label: "Memory tricks" },
  { id: "revision", label: "One-minute revision" },
] as const;

/* Chapters presented as a per-rule dictionary (ch-34, the 14-mark
   definitions block) replace the deep-dive wall and the rules block with a
   single card gallery — one rule per card, so nothing ever repeats. */
const DICTIONARY_ANCHORS = [
  { id: "start", label: "Start here" },
  { id: "why", label: "Why it exists" },
  { id: "example", label: "Real example" },
  { id: "workflow", label: "Family map" },
  { id: "diagrams", label: "Diagrams & data" },
  { id: "dictionary", label: "The dictionary" },
  { id: "exam", label: "Exam focus" },
  { id: "pyq", label: "PYQ practice" },
  { id: "tricks", label: "Memory tricks" },
  { id: "revision", label: "One-minute revision" },
] as const;

/* ── Infographic color cycles ──────────────────────────────────────────
   Each workflow step / rule medallion / sticky note picks its tint
   from a repeating palette, so long lists never look monochrome. */

const STEP_TINTS = [
  { badge: "from-amber-400 to-orange-500", edge: "border-amber-300/70 dark:border-amber-700/50" },
  { badge: "from-rose-400 to-red-500", edge: "border-rose-300/70 dark:border-rose-700/50" },
  { badge: "from-teal-400 to-emerald-500", edge: "border-teal-300/70 dark:border-teal-700/50" },
  { badge: "from-violet-400 to-purple-500", edge: "border-violet-300/70 dark:border-violet-700/50" },
  { badge: "from-fuchsia-400 to-pink-500", edge: "border-fuchsia-300/70 dark:border-fuchsia-700/50" },
  { badge: "from-lime-400 to-green-500", edge: "border-lime-300/70 dark:border-lime-700/50" },
  { badge: "from-cyan-400 to-teal-500", edge: "border-cyan-300/70 dark:border-cyan-700/50" },
  { badge: "from-orange-400 to-rose-500", edge: "border-orange-300/70 dark:border-orange-700/50" },
] as const;

/* ── Rule-card tint cycle ─────────────────────────────────────────────
   Every numbered rule/clause card picks its own soft light tint from a
   rotating palette (amber → rose → teal → violet → cyan → lime →
   orange → fuchsia), each with a matching dark-mode variant, so a long
   rule list reads like a row of pastel index cards instead of one flat
   teal block. The verbatim book text inside each card is split on blank
   lines — every sub-clause / proviso / Note becomes its own indented
   italic block with clear spacing between them. */

const RULE_TINTS = [
  {
    edge: "border-amber-300/80 dark:border-amber-800/60",
    head: "border-amber-200/70 bg-amber-50/80 dark:border-amber-900/50 dark:bg-amber-950/30",
    label: "text-amber-800 dark:text-amber-200",
    quote: "border-amber-400 dark:border-amber-700",
    plain: "text-amber-700 dark:text-amber-300",
  },
  {
    edge: "border-rose-300/80 dark:border-rose-800/60",
    head: "border-rose-200/70 bg-rose-50/80 dark:border-rose-900/50 dark:bg-rose-950/30",
    label: "text-rose-800 dark:text-rose-200",
    quote: "border-rose-400 dark:border-rose-700",
    plain: "text-rose-700 dark:text-rose-300",
  },
  {
    edge: "border-teal-300/80 dark:border-teal-800/60",
    head: "border-teal-200/70 bg-teal-50/80 dark:border-teal-900/50 dark:bg-teal-950/30",
    label: "text-teal-800 dark:text-teal-200",
    quote: "border-teal-400 dark:border-teal-700",
    plain: "text-teal-700 dark:text-teal-300",
  },
  {
    edge: "border-violet-300/80 dark:border-violet-800/60",
    head: "border-violet-200/70 bg-violet-50/80 dark:border-violet-900/50 dark:bg-violet-950/30",
    label: "text-violet-800 dark:text-violet-200",
    quote: "border-violet-400 dark:border-violet-700",
    plain: "text-violet-700 dark:text-violet-300",
  },
  {
    edge: "border-cyan-300/80 dark:border-cyan-800/60",
    head: "border-cyan-200/70 bg-cyan-50/80 dark:border-cyan-900/50 dark:bg-cyan-950/30",
    label: "text-cyan-800 dark:text-cyan-200",
    quote: "border-cyan-400 dark:border-cyan-700",
    plain: "text-cyan-700 dark:text-cyan-300",
  },
  {
    edge: "border-lime-300/80 dark:border-lime-800/60",
    head: "border-lime-200/70 bg-lime-50/80 dark:border-lime-900/50 dark:bg-lime-950/30",
    label: "text-lime-800 dark:text-lime-200",
    quote: "border-lime-400 dark:border-lime-700",
    plain: "text-lime-700 dark:text-lime-300",
  },
  {
    edge: "border-orange-300/80 dark:border-orange-800/60",
    head: "border-orange-200/70 bg-orange-50/80 dark:border-orange-900/50 dark:bg-orange-950/30",
    label: "text-orange-800 dark:text-orange-200",
    quote: "border-orange-400 dark:border-orange-700",
    plain: "text-orange-700 dark:text-orange-300",
  },
  {
    edge: "border-fuchsia-300/80 dark:border-fuchsia-800/60",
    head: "border-fuchsia-200/70 bg-fuchsia-50/80 dark:border-fuchsia-900/50 dark:bg-fuchsia-950/30",
    label: "text-fuchsia-800 dark:text-fuchsia-200",
    quote: "border-fuchsia-400 dark:border-fuchsia-700",
    plain: "text-fuchsia-700 dark:text-fuchsia-300",
  },
] as const;

/* ── Dictionary card tints ────────────────────────────────────────────
   For the ch-34 card gallery: each definition card picks a soft pastel
   surface in day mode and the same hue, deepened, at night — so the
   "different different light colours" read cleanly in both modes. */

const DEF_TINTS = [
  { chip: "from-amber-400 to-orange-500", card: "from-amber-50 via-orange-50/60 to-yellow-50/30 dark:from-amber-950/30 dark:via-orange-950/15 dark:to-yellow-950/10", edge: "border-amber-200/90 dark:border-amber-900/60", term: "text-amber-900 dark:text-amber-100", label: "text-amber-700 dark:text-amber-300", line: "border-l-amber-400 dark:border-l-amber-700", sub: "bg-amber-100/50 dark:bg-amber-950/40" },
  { chip: "from-rose-400 to-red-500", card: "from-rose-50 via-red-50/60 to-pink-50/30 dark:from-rose-950/30 dark:via-red-950/15 dark:to-pink-950/10", edge: "border-rose-200/90 dark:border-rose-900/60", term: "text-rose-900 dark:text-rose-100", label: "text-rose-700 dark:text-rose-300", line: "border-l-rose-400 dark:border-l-rose-700", sub: "bg-rose-100/50 dark:bg-rose-950/40" },
  { chip: "from-teal-400 to-emerald-500", card: "from-teal-50 via-emerald-50/60 to-green-50/30 dark:from-teal-950/30 dark:via-emerald-950/15 dark:to-green-950/10", edge: "border-teal-200/90 dark:border-teal-900/60", term: "text-teal-900 dark:text-teal-100", label: "text-teal-700 dark:text-teal-300", line: "border-l-teal-400 dark:border-l-teal-700", sub: "bg-teal-100/50 dark:bg-teal-950/40" },
  { chip: "from-violet-400 to-purple-500", card: "from-violet-50 via-purple-50/60 to-fuchsia-50/30 dark:from-violet-950/30 dark:via-purple-950/15 dark:to-fuchsia-950/10", edge: "border-violet-200/90 dark:border-violet-900/60", term: "text-violet-900 dark:text-violet-100", label: "text-violet-700 dark:text-violet-300", line: "border-l-violet-400 dark:border-l-violet-700", sub: "bg-violet-100/50 dark:bg-violet-950/40" },
  { chip: "from-lime-400 to-green-500", card: "from-lime-50 via-green-50/60 to-emerald-50/30 dark:from-lime-950/30 dark:via-green-950/15 dark:to-emerald-950/10", edge: "border-lime-200/90 dark:border-lime-900/60", term: "text-lime-900 dark:text-lime-100", label: "text-lime-700 dark:text-lime-300", line: "border-l-lime-400 dark:border-l-lime-700", sub: "bg-lime-100/50 dark:bg-lime-950/40" },
  { chip: "from-orange-400 to-rose-500", card: "from-orange-50 via-amber-50/60 to-red-50/30 dark:from-orange-950/30 dark:via-amber-950/15 dark:to-red-950/10", edge: "border-orange-200/90 dark:border-orange-900/60", term: "text-orange-900 dark:text-orange-100", label: "text-orange-700 dark:text-orange-300", line: "border-l-orange-400 dark:border-l-orange-700", sub: "bg-orange-100/50 dark:bg-orange-950/40" },
  { chip: "from-cyan-400 to-teal-500", card: "from-cyan-50 via-teal-50/60 to-emerald-50/30 dark:from-cyan-950/30 dark:via-teal-950/15 dark:to-emerald-950/10", edge: "border-cyan-200/90 dark:border-cyan-900/60", term: "text-cyan-900 dark:text-cyan-100", label: "text-cyan-700 dark:text-cyan-300", line: "border-l-cyan-400 dark:border-l-cyan-700", sub: "bg-cyan-100/50 dark:bg-cyan-950/40" },
  { chip: "from-fuchsia-400 to-pink-500", card: "from-fuchsia-50 via-pink-50/60 to-rose-50/30 dark:from-fuchsia-950/30 dark:via-pink-950/15 dark:to-rose-950/10", edge: "border-fuchsia-200/90 dark:border-fuchsia-900/60", term: "text-fuchsia-900 dark:text-fuchsia-100", label: "text-fuchsia-700 dark:text-fuchsia-300", line: "border-l-fuchsia-400 dark:border-l-fuchsia-700", sub: "bg-fuchsia-100/50 dark:bg-fuchsia-950/40" },
] as const;

const TRICK_TINTS = [
  {
    note: "from-amber-100 via-yellow-50 to-orange-50 dark:from-amber-950/40 dark:via-yellow-950/20 dark:to-orange-950/10",
    edge: "border-amber-300/80 dark:border-amber-800/60",
    pin: "bg-amber-500",
    icon: "text-amber-600 dark:text-amber-300",
    rotate: "-rotate-1",
  },
  {
    note: "from-lime-100 via-green-50 to-emerald-50 dark:from-lime-950/40 dark:via-green-950/20 dark:to-emerald-950/10",
    edge: "border-lime-300/80 dark:border-lime-800/60",
    pin: "bg-lime-500",
    icon: "text-lime-600 dark:text-lime-300",
    rotate: "rotate-1",
  },
  {
    note: "from-pink-100 via-rose-50 to-red-50 dark:from-pink-950/40 dark:via-rose-950/20 dark:to-red-950/10",
    edge: "border-pink-300/80 dark:border-pink-800/60",
    pin: "bg-pink-500",
    icon: "text-pink-600 dark:text-pink-300",
    rotate: "-rotate-1",
  },
  {
    note: "from-violet-100 via-purple-50 to-fuchsia-50 dark:from-violet-950/40 dark:via-purple-950/20 dark:to-fuchsia-950/10",
    edge: "border-violet-300/80 dark:border-violet-800/60",
    pin: "bg-violet-500",
    icon: "text-violet-600 dark:text-violet-300",
    rotate: "rotate-1",
  },
  {
    note: "from-teal-100 via-cyan-50 to-emerald-50 dark:from-teal-950/40 dark:via-cyan-950/20 dark:to-emerald-950/10",
    edge: "border-teal-300/80 dark:border-teal-800/60",
    pin: "bg-teal-500",
    icon: "text-teal-600 dark:text-teal-300",
    rotate: "-rotate-1",
  },
  {
    note: "from-orange-100 via-amber-50 to-yellow-50 dark:from-orange-950/40 dark:via-amber-950/20 dark:to-yellow-950/10",
    edge: "border-orange-300/80 dark:border-orange-800/60",
    pin: "bg-orange-500",
    icon: "text-orange-600 dark:text-orange-300",
    rotate: "rotate-1",
  },
] as const;

function SectionHeading({
  index,
  label,
  icon: Icon,
  tint,
}: {
  index: number;
  label: string;
  icon: typeof Timer;
  tint: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl text-[11px] font-black ${tint}`}>
        {String(index).padStart(2, "0")}
      </span>
      <h2 className="text-xs font-black uppercase tracking-[0.16em] sm:text-sm">{label}</h2>
      <span className="h-px flex-1 bg-border" aria-hidden />
      <Icon className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
    </div>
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

  // Premium upgrade layers: the visual pack (infographic diagrams +
  // official data) and the study pack (official-volume extracts, tables,
  // extra rules and extra PYQs) enrich this chapter's lesson.
  const visualPack = getChapterVisualPack(chapter.id);
  const studyPack = getStudyPack(chapter.id);
  const showDiagrams = !!visualPack;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [chapter.id]);

  const indexInBook = book.chapters.findIndex((c) => c.id === chapter.id);
  const totalInBook = book.chapters.length;
  const minutes = chapterReadingMinutes(chapter);
  const next = nextChapterInTrack(examTrack, chapter.id);
  const previous = previousChapterInTrack(examTrack, chapter.id);
  const crossBookNext = next && next.book.id !== book.id;
  const crossBookPrev = previous && previous.book.id !== book.id;
  const alsoIn = examTrack.papers.length > 1 ? alsoAskedIn(chapter.id) : null;
  // Single-paper exams (PA/SA) serve chapters as Part A of the one paper;
  // multi-paper exams show the chapter's own paper tag.
  const paperTag = examTrack.papers.length === 1 ? "Part A" : chapter.paper;
  const paragraphs = chapter.detailedExplanation.split(/\n\n+/).filter(Boolean);

  /* Dictionary chapters (ch-34): the verbatim rule cards ARE the chapter —
     the deep dive, official-volume extracts and rules blocks would only
     restate the cards, so they stay off and nothing repeats scrolling. */
  const dictionary: Vol5Definition[] = chapter.vol5Definitions ?? [];
  const hasDictionary = dictionary.length > 0;
  const showVolumes = !hasDictionary && !!studyPack && (studyPack.officialExtracts.length > 0 || studyPack.officialTables.length > 0);
  const anchors = (hasDictionary ? DICTIONARY_ANCHORS : SECTION_ANCHORS).filter(
    (anchor) =>
      (anchor.id !== "diagrams" || showDiagrams) && (anchor.id !== "volumes" || showVolumes)
  );
  const sectionNo = (id: string) => anchors.findIndex((a) => a.id === id) + 1;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* ── Sticky reading bar ───────────────────────────────────────────
          Solid opaque toolbar, flush with the top of the scroll viewport
          (negative top offsets cancel main's p-4/lg:p-6 padding so no
          content sliver shows above it). Content slides cleanly
          underneath — no translucency, no backdrop blur. */}
      <div className="sticky z-30 -top-4 -mx-1 border-b border-border bg-background lg:-top-6">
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

      {/* ── Chapter hero ───────────────────────────────────────────────── */}
      <header className={`relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br ${book.palette.gradient} p-6 text-white shadow-xl sm:p-9`}>
        <div className="absolute -right-8 -top-10 select-none text-[11rem] font-black leading-none text-white/15 sm:text-[15rem]" aria-hidden>
          {indexInBook + 1}
        </div>
        <div className="relative max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] backdrop-blur-sm">
              <BookOpen className="h-3.5 w-3.5" /> {book.shortTitle} · Chapter {indexInBook + 1}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] backdrop-blur-sm">
              <GraduationCap className="h-3.5 w-3.5" /> {paperTag} · {examTrack.shortLabel}
            </span>
            {alsoIn && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/20 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-amber-50 backdrop-blur-sm">
                <Compass className="h-3.5 w-3.5" /> Also asked in {alsoIn}
              </span>
            )}
          </div>
          <h1 className="mt-4 text-2xl font-black leading-tight tracking-tight sm:text-4xl">{chapter.syllabusTopic}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/85">{chapter.subject} · arranged as a complete lesson with rules, exam focus and practice.</p>
          {/* Infographic syllabus position — exactly where this chapter sits
              in the official exam syllabus: track → paper → manual → topic. */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.12em]">
            <span className="inline-flex items-center gap-1 rounded-lg border border-white/25 bg-white/10 px-2 py-1 backdrop-blur-sm">
              <GraduationCap className="h-3 w-3" /> {examTrack.shortLabel}
            </span>
            <ChevronRight className="h-3 w-3 text-white/50" aria-hidden />
            <span className="inline-flex items-center rounded-lg border border-white/25 bg-white/10 px-2 py-1 backdrop-blur-sm">{paperTag}</span>
            <ChevronRight className="h-3 w-3 text-white/50" aria-hidden />
            <span className="inline-flex items-center rounded-lg border border-white/25 bg-white/10 px-2 py-1 backdrop-blur-sm">{book.shortTitle}</span>
            <ChevronRight className="h-3 w-3 text-white/50" aria-hidden />
            <span className="inline-flex items-center gap-1 rounded-lg border border-white/40 bg-white/25 px-2 py-1 text-white backdrop-blur-sm">
              <ListChecks className="h-3 w-3" /> Syllabus topic
            </span>
          </div>
        </div>
      </header>

      {/* ── Chapter at a glance — animated infographic stat row ───────── */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Chapter at a glance">
        <StatTile icon={<Clock3 className="h-5 w-5" />} value={minutes} suffix=" min" label="Reading time" from="#f59e0b" to="#f97316" />
        <StatTile icon={<ListOrdered className="h-5 w-5" />} value={chapter.visualWorkflow.length} label="Workflow steps" from="#e11d48" to="#f43f5e" />
        <StatTile icon={<Scale className="h-5 w-5" />} value={hasDictionary ? dictionary.length : (chapter.importantRules?.length ?? 0) + (studyPack?.extraRules.length ?? 0)} label={hasDictionary ? "Definitions" : "Key rules"} from="#0d9488" to="#10b981" />
        <StatTile icon={<NotebookPen className="h-5 w-5" />} value={chapter.pyqs.length + (studyPack?.extraPyqs.length ?? 0)} label="PYQ practice" from="#7c3aed" to="#c026d3" />
      </div>

      {/* ── Reading body: sidebar + centered column ────────────────────── */}
      <div className="mx-auto flex max-w-5xl items-start gap-8">
        <nav aria-label="On this page" className="sticky top-24 hidden w-44 shrink-0 xl:block">
          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-muted-foreground">On this page</p>
          <ol className="mt-3 space-y-1.5">
            {anchors.map((anchor, i) => (
              <li key={anchor.id}>
                <a
                  href={`#${anchor.id}`}
                  className="group flex items-center gap-2 rounded-lg px-2 py-1 text-xs font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                  <span className="text-[9px] font-black text-muted-foreground/60 group-hover:text-primary">{String(i + 1).padStart(2, "0")}</span>
                  {anchor.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="mx-auto w-full max-w-3xl space-y-10 sm:space-y-12">
          {/* 01 — Start here */}
          <section id="start" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("start")} label="Start here" icon={Sparkles} tint="bg-amber-500/15 text-amber-600 dark:text-amber-300" />
            <div className="relative overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50/60 p-5 shadow-sm dark:border-amber-900/60 dark:from-amber-950/30 dark:to-orange-950/20 sm:p-6">
              <Sparkles className="absolute -right-4 -top-4 h-24 w-24 text-amber-500/10 dark:text-amber-300/10" aria-hidden />
              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">The simple idea</p>
              <p className="mt-2.5 text-base leading-8 text-amber-950 dark:text-amber-50 sm:text-lg sm:leading-9">{chapter.beginnerExplanation}</p>
            </div>
          </section>

          {/* 02 — Why this topic exists */}
          <section id="why" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("why")} label="Why this topic exists" icon={Compass} tint="bg-violet-500/15 text-violet-600 dark:text-violet-300" />
            <div className="relative overflow-hidden rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-purple-50/60 p-5 shadow-sm dark:border-violet-900/60 dark:from-violet-950/30 dark:to-purple-950/20 sm:p-6">
              <Compass className="absolute -right-4 -top-4 h-24 w-24 text-violet-500/10 dark:text-violet-300/10" aria-hidden />
              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-violet-700 dark:text-violet-300">The history behind the rule</p>
              <p className="mt-2.5 text-[15px] leading-8 text-violet-950 dark:text-violet-50">{chapter.whyThisTopicExists}</p>
            </div>
          </section>

          {/* 03 — Real postal example */}
          <section id="example" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("example")} label="A day at the post office" icon={MapPin} tint="bg-rose-500/15 text-rose-600 dark:text-rose-300" />
            <div className="relative overflow-hidden rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50 to-red-50/60 p-5 shadow-sm dark:border-rose-900/60 dark:from-rose-950/30 dark:to-red-950/20 sm:p-6">
              <MapPin className="absolute -right-4 -top-4 h-24 w-24 text-rose-500/10 dark:text-rose-300/10" aria-hidden />
              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-rose-700 dark:text-rose-300">Real postal example</p>
              <p className="mt-2.5 text-[15px] leading-8 text-rose-950 dark:text-rose-50">{chapter.realPostalExample}</p>
            </div>
          </section>

          {/* 04 — Workflow: color-coded step flow */}
          <section id="workflow" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("workflow")} label="The workflow, step by step" icon={ListOrdered} tint={book.palette.badge} />
            <ol className="relative space-y-3">
              <span className="absolute bottom-4 left-[15px] top-4 w-0.5 rounded-full bg-border" aria-hidden />
              {chapter.visualWorkflow.map((step, i) => {
                const tint = STEP_TINTS[i % STEP_TINTS.length];
                return (
                  <li key={step} className="relative flex items-start gap-4">
                    <span className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br ${tint.badge} text-[11px] font-black text-white shadow-md`}>
                      {i + 1}
                    </span>
                    <div className={`min-w-0 flex-1 rounded-xl border bg-card p-3.5 shadow-sm ${tint.edge} border-l-4`}>
                      <p className="text-sm font-semibold leading-6">{step}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* 05 — Digital diagrams & official data (premium pack) */}
          {visualPack && (
            <section id="diagrams" className="scroll-mt-24 space-y-4">
              <SectionHeading
                index={sectionNo("diagrams")}
                label={`Diagrams & official data (${visualPack.diagrams.length})`}
                icon={BarChart3}
                tint="bg-teal-500/15 text-teal-600 dark:text-teal-300"
              />
              <ChapterDiagramBoard pack={visualPack} />
            </section>
          )}

          {/* 06 — Deep dive (classic chapters) / The dictionary (ch-34) */}
          {hasDictionary ? (
            <section id="dictionary" aria-label="The definitions dictionary" className="scroll-mt-24 space-y-5">
              <SectionHeading index={sectionNo("dictionary")} label={`The complete dictionary — word by word (${dictionary.length} definitions)`} icon={BookMarked} tint="bg-teal-500/15 text-teal-600 dark:text-teal-300" />
              <p className="-mt-1 text-xs font-semibold leading-5 text-muted-foreground">
                Extracted exactly as printed in {VOL5_SOURCE} — no paraphrasing, no additions. Every rule is its own card in the book&apos;s own order; the book&apos;s sub-clauses, NOTEs and examples appear as separate blocks inside each card, each with proper space. Nothing here is repeated anywhere else on this page.
              </p>
              <div className="space-y-5">
                {dictionary.map((def, i) => {
                  const t = DEF_TINTS[i % DEF_TINTS.length];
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
                    <article key={def.number} className={`overflow-hidden rounded-2xl border bg-gradient-to-br shadow-sm ${t.edge} ${t.card}`}>
                      <header className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-black/5 bg-white/60 px-4 py-3 dark:border-white/10 dark:bg-black/25 sm:px-5">
                        <span className={`grid h-9 min-w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br px-2 text-[10px] font-black text-white shadow-md ${t.chip}`} aria-hidden>
                          {def.number}
                        </span>
                        <h3 className={`min-w-0 flex-1 text-base font-black leading-tight ${t.term}`}>
                          {def.term}
                          <span className={`ml-2 align-middle font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${t.label}`}>
                            Rule {def.number}
                          </span>
                        </h3>
                      </header>
                      <div className="space-y-3.5 p-4 sm:p-5">
                        <p className="text-[15px] font-medium leading-8 text-foreground/95">{def.text}</p>
                        {def.subs?.map((s, j) => (
                          <div key={j} className={`rounded-xl border-l-[3px] px-3.5 py-3 ${t.line} ${t.sub}`}>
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
            </section>
          ) : (
            <>
          {/* 07 — Deep dive */}
          <section id="deep" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("deep")} label="The complete chapter" icon={BookOpen} tint="bg-amber-500/15 text-amber-600 dark:text-amber-300" />
            <div className={`rounded-2xl border bg-card p-5 shadow-sm sm:p-7 ${book.palette.edge} border-l-4`}>
              <div className="space-y-5">
                {paragraphs.map((paragraph, i) => (
                  <p key={i} className={`text-[15px] leading-8 text-foreground/90 ${i === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:text-4xl first-letter:font-black first-letter:leading-[0.9] first-letter:text-foreground" : ""}`}>
                    {paragraph}
                  </p>
                ))}
                {studyPack?.deepDiveAddendum.map((block) => (
                  <div key={block.heading} className="rounded-xl border border-border/70 bg-muted/30 p-4 sm:p-5">
                    <p className="text-[10px] font-black uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">
                      Study deeper — {block.heading}
                    </p>
                    <p className="mt-2 text-[15px] leading-8 text-foreground/90">{block.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 08 — From the official volumes (study pack) */}
          {showVolumes && studyPack && (
            <section id="volumes" className="scroll-mt-24 space-y-4">
              <SectionHeading
                index={sectionNo("volumes")}
                label={`From the official volumes (${studyPack.officialExtracts.length + studyPack.officialTables.length})`}
                icon={BookMarked}
                tint="bg-violet-500/15 text-violet-600 dark:text-violet-300"
              />
              <OfficialVolumesBlock pack={studyPack} />
            </section>
          )}

          {/* 09 — Rules: open premium cards, one per rule/clause. Each card
              carries its own tint from the RULE_TINTS cycle; the rule text
              is split on blank lines so every sub-clause, proviso and Note
              reads as its own indented block with clear spacing. */}
          <section id="rules" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("rules")} label={`Rules that matter (${(chapter.importantRules?.length ?? 0) + (studyPack?.extraRules.length ?? 0)})`} icon={Scale} tint="bg-teal-500/15 text-teal-600 dark:text-teal-300" />
            <div className="space-y-3">
              {[...(chapter.importantRules ?? []), ...(studyPack?.extraRules ?? [])].map((rule, i) => {
                const tint = RULE_TINTS[i % RULE_TINTS.length];
                const blocks = rule.ruleText.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
                return (
                  <div key={rule.ruleNumber} className={`overflow-hidden rounded-2xl border bg-card shadow-sm ${tint.edge}`}>
                    <div className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 ${tint.head}`}>
                      <span className={`inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.12em] ${tint.label}`}>
                        <span className={`grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br ${STEP_TINTS[i % STEP_TINTS.length].badge} text-[10px] font-black text-white shadow-sm`} aria-hidden>
                          {i + 1}
                        </span>
                        <Scale className="h-3.5 w-3.5" /> {rule.ruleNumber}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">{rule.source}</span>
                    </div>
                    <div className="space-y-3.5 p-4 sm:p-5">
                      {blocks.map((block, bi) => (
                        <p key={bi} className={`border-l-2 ${tint.quote} pl-3 text-sm font-semibold leading-7 italic`}>
                          {block}
                        </p>
                      ))}
                      <p className="text-sm leading-7 text-muted-foreground">
                        <span className={`font-black ${tint.plain}`}>In plain words — </span>
                        {rule.plainExplanation}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
            </>
          )}

          {/* 09 — Exam focus: numbered target list */}
          <section id="exam" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("exam")} label="Exam focus" icon={GraduationCap} tint="bg-red-500/15 text-red-600 dark:text-red-300" />
            <div className="rounded-2xl border border-red-200 bg-gradient-to-br from-red-50 to-rose-50/60 p-5 shadow-sm dark:border-red-900/60 dark:from-red-950/30 dark:to-rose-950/20 sm:p-6">
              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-red-700 dark:text-red-300">What the examiner checks</p>
              <ul className="mt-3 space-y-2.5">
                {chapter.examFocus.map((focus, i) => (
                  <li key={focus} className="flex items-start gap-2.5 text-sm font-semibold leading-6 text-red-950 dark:text-red-50">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-red-500 to-rose-500 text-[10px] font-black text-white shadow-sm" aria-hidden>
                      {i + 1}
                    </span>
                    {focus}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 10 — PYQ practice: numbered question chips */}
          <section id="pyq" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("pyq")} label={`PYQ practice (${chapter.pyqs.length + (studyPack?.extraPyqs.length ?? 0)})`} icon={NotebookPen} tint="bg-emerald-500/15 text-emerald-600 dark:text-emerald-300" />
            <div className="space-y-3">
              {[...chapter.pyqs, ...(studyPack?.extraPyqs ?? [])].map((pyq, i) => {
                const open = !!revealed[String(i)];
                return (
                  <div key={`${pyq.year}-${i}`} className="overflow-hidden rounded-2xl border border-emerald-200/80 bg-card shadow-sm dark:border-emerald-900/50">
                    <div className="flex flex-wrap items-center gap-2 border-b border-emerald-100 bg-emerald-50/70 px-4 py-2.5 dark:border-emerald-900/50 dark:bg-emerald-950/25">
                      <span className="grid h-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 px-2 text-[10px] font-black text-white shadow-sm" aria-label={`Question ${i + 1}`}>
                        Q{i + 1}
                      </span>
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">PYQ {pyq.year}</span>
                      <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-muted-foreground">{pyq.examCode.replace("_", " ")}</span>
                    </div>
                    <div className="p-4 sm:p-5">
                      <p className="text-sm font-bold leading-7">{pyq.question}</p>
                      <button
                        type="button"
                        onClick={() => setRevealed((state) => ({ ...state, [String(i)]: !state[String(i)] }))}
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
                        <div className="mt-3 space-y-2 rounded-xl bg-emerald-50/70 p-3.5 dark:bg-emerald-950/25">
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
          </section>

          {/* 11 — Memory tricks: colorful sticky-note pinboard */}
          <section id="tricks" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("tricks")} label="Memory tricks" icon={Lightbulb} tint="bg-orange-500/15 text-orange-600 dark:text-orange-300" />
            <ul className="grid gap-3.5 sm:grid-cols-2">
              {chapter.memoryTricks.map((trick, i) => {
                const tint = TRICK_TINTS[i % TRICK_TINTS.length];
                return (
                  <li
                    key={trick}
                    className={`relative rounded-xl border ${tint.edge} ${tint.rotate} bg-gradient-to-br ${tint.note} p-4 pt-6 shadow-md shadow-black/5 transition-transform duration-200 hover:rotate-0 hover:shadow-lg`}
                  >
                    <Pin className={`absolute left-1/2 top-1.5 h-3.5 w-3.5 -translate-x-1/2 rotate-45 ${tint.icon} opacity-80`} aria-hidden />
                    <p className="flex items-start gap-2 text-sm font-semibold leading-6 text-foreground/90">
                      <Lightbulb className={`mt-0.5 h-4 w-4 shrink-0 ${tint.icon}`} aria-hidden />
                      {trick}
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* 12 — One-minute revision */}
          <section id="revision" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("revision")} label="One-minute revision" icon={Timer} tint={book.palette.badge} />
            <div className={`overflow-hidden rounded-2xl bg-gradient-to-br ${book.palette.gradient} p-5 text-white shadow-lg sm:p-6`}>
              <p className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-white/85">
                <Timer className="h-3.5 w-3.5" /> 60-second recap
              </p>
              <p className="mt-2.5 text-[15px] leading-8 text-white/95">{chapter.oneMinuteRevision}</p>
              {next && (
                <button
                  type="button"
                  onClick={() => {
                    if (!read) onToggleRead();
                    onOpenChapter(next.book, next.chapter);
                  }}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-black text-gray-900 shadow-md transition hover:opacity-90"
                >
                  {read ? "Continue" : "Mark read & continue"} · Ch {next.book.chapters.findIndex((c) => c.id === next.chapter.id) + 1}
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </section>
        </article>
      </div>

      {/* ── Prev / next navigation ─────────────────────────────────────── */}
      <nav aria-label="Chapter navigation" className="mx-auto grid max-w-5xl gap-3 sm:grid-cols-2">
        {previous ? (
          <button
            type="button"
            onClick={() => onOpenChapter(previous.book, previous.chapter)}
            className="group flex items-center gap-3 rounded-2xl border bg-card p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground transition group-hover:bg-foreground group-hover:text-background">
              <ChevronLeft className="h-4.5 w-4.5" />
            </span>
            <span className="min-w-0">
              <span className="block text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
                {crossBookPrev ? `Previous book · ${previous.book.shortTitle}` : "Previous chapter"}
              </span>
              <span className="mt-0.5 block truncate text-sm font-bold">{previous.chapter.syllabusTopic}</span>
            </span>
          </button>
        ) : (
          <span className="hidden sm:block" aria-hidden />
        )}
        {next ? (
          <button
            type="button"
            onClick={() => onOpenChapter(next.book, next.chapter)}
            className="group flex items-center justify-end gap-3 rounded-2xl border bg-card p-4 text-right shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="min-w-0">
              <span className="block text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
                {crossBookNext ? `Next book · ${next.book.shortTitle}` : "Next chapter"}
              </span>
              <span className="mt-0.5 block truncate text-sm font-bold">{next.chapter.syllabusTopic}</span>
            </span>
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${book.palette.gradient} text-white shadow-md`}>
              <ChevronRight className="h-4.5 w-4.5" />
            </span>
          </button>
        ) : (
          <div className="flex items-center justify-end rounded-2xl border border-dashed bg-muted/40 p-4 text-right">
            <span className="text-xs font-bold text-muted-foreground">You reached the end of this exam's study materials.</span>
          </div>
        )}
      </nav>
    </div>
  );
}
