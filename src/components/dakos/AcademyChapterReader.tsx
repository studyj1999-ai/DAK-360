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
  ChevronDown,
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
import { DEFINITION_GROUPS } from "@/data/academyDefinitionsDictionary";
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

/* ── Dictionary card tints ────────────────────────────────────────────
   For the ch-34 card gallery: each definition card picks a soft pastel
   surface in day mode and the same hue, deepened, at night — so the
   "different different light colours" read cleanly in both modes. */

const DEF_TINTS = [
  { card: "from-amber-50 to-yellow-50/70 dark:from-amber-950/25 dark:to-yellow-950/10", edge: "border-amber-200/80 dark:border-amber-900/50", edgeL: "border-l-amber-400 dark:border-l-amber-700", chip: "bg-amber-500/15 text-amber-700 dark:text-amber-300" },
  { card: "from-rose-50 to-red-50/70 dark:from-rose-950/25 dark:to-red-950/10", edge: "border-rose-200/80 dark:border-rose-900/50", edgeL: "border-l-rose-400 dark:border-l-rose-700", chip: "bg-rose-500/15 text-rose-700 dark:text-rose-300" },
  { card: "from-teal-50 to-cyan-50/70 dark:from-teal-950/25 dark:to-cyan-950/10", edge: "border-teal-200/80 dark:border-teal-900/50", edgeL: "border-l-teal-400 dark:border-l-teal-700", chip: "bg-teal-500/15 text-teal-700 dark:text-teal-300" },
  { card: "from-violet-50 to-purple-50/70 dark:from-violet-950/25 dark:to-purple-950/10", edge: "border-violet-200/80 dark:border-violet-900/50", edgeL: "border-l-violet-400 dark:border-l-violet-700", chip: "bg-violet-500/15 text-violet-700 dark:text-violet-300" },
  { card: "from-lime-50 to-green-50/70 dark:from-lime-950/25 dark:to-green-950/10", edge: "border-lime-200/80 dark:border-lime-900/50", edgeL: "border-l-lime-400 dark:border-l-lime-700", chip: "bg-lime-500/15 text-lime-700 dark:text-lime-300" },
  { card: "from-fuchsia-50 to-pink-50/70 dark:from-fuchsia-950/25 dark:to-pink-950/10", edge: "border-fuchsia-200/80 dark:border-fuchsia-900/50", edgeL: "border-l-fuchsia-400 dark:border-l-fuchsia-700", chip: "bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300" },
  { card: "from-orange-50 to-amber-50/70 dark:from-orange-950/25 dark:to-amber-950/10", edge: "border-orange-200/80 dark:border-orange-900/50", edgeL: "border-l-orange-400 dark:border-l-orange-700", chip: "bg-orange-500/15 text-orange-700 dark:text-orange-300" },
  { card: "from-emerald-50 to-teal-50/70 dark:from-emerald-950/25 dark:to-teal-950/10", edge: "border-emerald-200/80 dark:border-emerald-900/50", edgeL: "border-l-emerald-400 dark:border-l-emerald-700", chip: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" },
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

  /* Dictionary chapters (ch-34): the 74 rule cards ARE the chapter — the
     deep dive, official-volume extracts and rules blocks would only
     restate the cards, so they stay off and nothing repeats scrolling. */
  const dictionary = chapter.definitionRules ?? [];
  const hasDictionary = dictionary.length > 0;
  const showVolumes = !hasDictionary && !!studyPack && (studyPack.officialExtracts.length > 0 || studyPack.officialTables.length > 0);
  const anchors = (hasDictionary ? DICTIONARY_ANCHORS : SECTION_ANCHORS).filter(
    (anchor) =>
      (anchor.id !== "diagrams" || showDiagrams) && (anchor.id !== "volumes" || showVolumes)
  );
  const sectionNo = (id: string) => anchors.findIndex((a) => a.id === id) + 1;
  const dictionaryByGroup = hasDictionary
    ? DEFINITION_GROUPS.map((meta, gi, all) => ({
        meta,
        rules: dictionary.filter((r) => r.group === meta.name),
        offset: all.slice(0, gi).reduce((sum, g) => sum + dictionary.filter((r) => r.group === g.name).length, 0),
      })).filter((g) => g.rules.length > 0)
    : [];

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
        <StatTile icon={<Scale className="h-5 w-5" />} value={hasDictionary ? dictionary.length : chapter.importantRules.length + (studyPack?.extraRules.length ?? 0)} label={hasDictionary ? "Dictionary rules" : "Key rules"} from="#0d9488" to="#10b981" />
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
              <SectionHeading index={sectionNo("dictionary")} label="The dictionary — one rule, one card" icon={BookMarked} tint="bg-teal-500/15 text-teal-600 dark:text-teal-300" />
              <p className="-mt-1 text-xs font-semibold leading-5 text-muted-foreground">
                {dictionary.length} definitions from Postal Manual Vol V, Chapter I — grouped into the manual&apos;s own families, each rule on its own light-coloured card (matching tones at night). Nothing here is repeated anywhere else on this page.
              </p>
              <div className="space-y-9">
                {dictionaryByGroup.map((group, gi) => (
                  <div key={group.meta.name} id={`dictionary-family-${gi + 1}`} className="scroll-mt-24 space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${STEP_TINTS[gi % STEP_TINTS.length].badge} text-sm font-black text-white shadow-md`} aria-hidden>
                        {gi + 1}
                      </span>
                      <h3 className="text-base font-black leading-tight">{group.meta.name}</h3>
                      <span className="rounded-full bg-muted px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-muted-foreground">
                        {group.rules.length} rules
                      </span>
                    </div>
                    <p className="-mt-1 text-xs font-semibold leading-5 text-muted-foreground">{group.meta.blurb}</p>
                    <div className="grid items-start gap-3 sm:grid-cols-2">
                      {group.rules.map((entry, ri) => {
                        const t = DEF_TINTS[(group.offset + ri) % DEF_TINTS.length];
                        return (
                          <article key={`${entry.rule}-${entry.title}`} className={`rounded-xl border border-l-4 bg-gradient-to-br p-4 shadow-sm transition-shadow hover:shadow-md ${t.card} ${t.edge} ${t.edgeL}`}>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider ${t.chip}`}>
                                {entry.rule.replace("Rule ", "")}
                              </span>
                              <h4 className="text-sm font-black leading-snug">{entry.title}</h4>
                            </div>
                            <p className="mt-2 text-sm leading-7 text-foreground/90 dark:text-foreground">{entry.text}</p>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                ))}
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

          {/* 09 — Rules: tap-to-open quick reference. Collapsed by default so
              the page never repeats itself as you scroll — the deep dive
              above already explains each rule once; open a card on demand. */}
          <section id="rules" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("rules")} label={`Rule quick-reference (${chapter.importantRules.length + (studyPack?.extraRules.length ?? 0)})`} icon={Scale} tint="bg-teal-500/15 text-teal-600 dark:text-teal-300" />
            <p className="-mt-1 text-xs font-semibold leading-5 text-muted-foreground">
              Kept closed while you scroll — nothing repeats. Tap a rule to open its official text and plain-words meaning.
            </p>
            <div className="space-y-2.5">
              {[...chapter.importantRules, ...(studyPack?.extraRules ?? [])].map((rule, i) => {
                const tint = STEP_TINTS[i % STEP_TINTS.length];
                const open = !!revealed[`rule:${i}`];
                return (
                  <div key={rule.ruleNumber} className="overflow-hidden rounded-2xl border border-teal-200/80 bg-card shadow-sm dark:border-teal-900/50">
                    <button
                      type="button"
                      onClick={() => setRevealed((state) => ({ ...state, [`rule:${i}`]: !state[`rule:${i}`] }))}
                      aria-expanded={open}
                      className="flex w-full flex-wrap items-center gap-2 border-b border-teal-100 bg-teal-50/70 px-4 py-2.5 text-left transition hover:bg-teal-100/60 dark:border-teal-900/50 dark:bg-teal-950/25 dark:hover:bg-teal-950/40"
                    >
                      <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br ${tint.badge} text-[10px] font-black text-white shadow-sm`} aria-hidden>
                        {i + 1}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.12em] text-teal-800 dark:text-teal-200">
                        <Scale className="h-3.5 w-3.5" aria-hidden /> {rule.ruleNumber}
                      </span>
                      <span className="ml-auto inline-flex items-center gap-1.5">
                        <span className="hidden font-mono text-[10px] text-muted-foreground sm:inline">{rule.source}</span>
                        <ChevronDown className={`h-4 w-4 text-teal-700 transition-transform duration-200 dark:text-teal-300 ${open ? "rotate-180" : ""}`} aria-hidden />
                      </span>
                    </button>
                    {open && (
                      <div className="space-y-2.5 p-4 sm:p-5">
                        <p className="border-l-2 border-teal-400 pl-3 text-sm font-semibold leading-7 italic dark:border-teal-700">{rule.ruleText}</p>
                        <p className="text-sm leading-7 text-muted-foreground">
                          <span className="font-black text-teal-700 dark:text-teal-300">In plain words — </span>
                          {rule.plainExplanation}
                        </p>
                        <p className="font-mono text-[10px] text-muted-foreground sm:hidden">{rule.source}</p>
                      </div>
                    )}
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
