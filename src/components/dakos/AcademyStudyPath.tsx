"use client";

/**
 * DAK 360 Academy — Study Materials (the syllabus study path)
 * ─────────────────────────────────────────────────────────────
 * THE single content list of an exam: the whole official MTS /
 * Postman / Mail Guard syllabus as ONE ordered, tickable list —
 * every topic letter and label exactly as printed in the
 * notification (Paper I Parts A & B, Paper II), each linked to the
 * lesson that teaches it — a premium Academy chapter lesson or a
 * GK & Maths quick note. Topics tick themselves off as their
 * lessons are marked read, and the path always knows what to
 * study next.
 *
 * Each syllabus block wears its own colour family (the PO Guide
 * rose, Vol V violet, Awareness emerald, Arithmetic amber, Paper II
 * fuchsia, Vol VI orange, Vol VII teal) so the page reads like a
 * colour-coded textbook from top to bottom.
 *
 * Data: src/data/academyStudyPath.ts (arrangement) +
 * academyChapters / academyGkMathsNotes (the lessons themselves).
 */

import { useMemo, useState } from "react";
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock,
  FileText,
  Layers,
  PlayCircle,
  Route,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import type { AcademyChapter } from "@/data/academyChapters";
import {
  chapterReadingMinutes,
  findBookOfChapter,
  type AcademyBook,
  type ExamTrack,
} from "@/data/academyLibrary";
import { gkMathsTopics } from "@/data/academyGkMathsNotes";
import {
  isStudyPathUnitDone,
  studyPathSections,
  studyPathStats,
  studyPathUnitTotal,
  type StudyPathUnit,
} from "@/data/academyStudyPath";

/* Paper banners — the two papers the path walks through, with the
   official audience/duration/marks chips. */
const PAPER_BANNERS: Record<
  "PAPER_I" | "PAPER_II",
  { title: string; audience: string; duration: string; marks: string; band: string; hairline: string }
> = {
  PAPER_I: {
    title: "Paper I — Basic Postal Knowledge and General Awareness",
    audience: "MTS · Postman · Mail Guard",
    duration: "60 minutes",
    marks: "100 marks · 50 questions",
    band: "from-violet-600 via-fuchsia-500 to-rose-500",
    hairline: "linear-gradient(90deg,#f0abfc,#e879f9,#f43f5e)",
  },
  PAPER_II: {
    title: "Paper II — Knowledge of Postal Operations",
    audience: "Postman · Mail Guard only",
    duration: "30 minutes",
    marks: "50 marks · 25 questions",
    band: "from-rose-500 via-orange-500 to-amber-400",
    hairline: "linear-gradient(90deg,#fb7185,#fb923c,#fbbf24)",
  },
};

/* One colour family per syllabus block — badges, chips, card tints
   and progress bars all speak it. Static Tailwind strings only. */
interface SectionStyle {
  /** Gradient of the block — letter badges, edges, progress bars. */
  band: string;
  /** Solid gradient chip carrying the part label. */
  partChip: string;
  /** Tinted questions chip. */
  qChip: string;
  /** The section card's soft colour wash. */
  card: string;
  /** A topic row's border + hover colour. */
  unitBorder: string;
  /** Lesson chip tint. */
  chip: string;
  /** Small dot colour for the hero jump strip. */
  dot: string;
  /** Short block name for the hero jump strip. */
  shortName: string;
}

const SECTION_STYLE: Record<string, SectionStyle> = {
  "p1a-guide": {
    band: "from-rose-600 to-orange-500",
    partChip: "bg-gradient-to-r from-rose-600 to-orange-500 text-white shadow-sm",
    qChip: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
    card: "bg-gradient-to-br from-rose-50/80 via-card to-card dark:from-rose-950/30 dark:via-card dark:to-card",
    unitBorder: "border-rose-200/70 hover:border-rose-400/80 dark:border-rose-500/20 dark:hover:border-rose-400/50",
    chip: "bg-rose-500/10 text-rose-700 hover:bg-rose-500/20 dark:text-rose-300",
    dot: "bg-rose-500",
    shortName: "PO Guide (a–k)",
  },
  "p1a-manual5": {
    band: "from-violet-600 to-purple-500",
    partChip: "bg-gradient-to-r from-violet-600 to-purple-500 text-white shadow-sm",
    qChip: "bg-violet-500/10 text-violet-700 dark:text-violet-300",
    card: "bg-gradient-to-br from-violet-50/80 via-card to-card dark:from-violet-950/30 dark:via-card dark:to-card",
    unitBorder: "border-violet-200/70 hover:border-violet-400/80 dark:border-violet-500/20 dark:hover:border-violet-400/50",
    chip: "bg-violet-500/10 text-violet-700 hover:bg-violet-500/20 dark:text-violet-300",
    dot: "bg-violet-500",
    shortName: "Vol V — Definitions",
  },
  "p1b-gk": {
    band: "from-emerald-600 to-teal-500",
    partChip: "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-sm",
    qChip: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    card: "bg-gradient-to-br from-emerald-50/80 via-card to-card dark:from-emerald-950/30 dark:via-card dark:to-card",
    unitBorder: "border-emerald-200/70 hover:border-emerald-400/80 dark:border-emerald-500/20 dark:hover:border-emerald-400/50",
    chip: "bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300",
    dot: "bg-emerald-500",
    shortName: "General Awareness",
  },
  "p1b-maths": {
    band: "from-amber-500 to-orange-500",
    partChip: "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-sm",
    qChip: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
    card: "bg-gradient-to-br from-amber-50/80 via-card to-card dark:from-amber-950/30 dark:via-card dark:to-card",
    unitBorder: "border-amber-200/70 hover:border-amber-400/80 dark:border-amber-500/20 dark:hover:border-amber-400/50",
    chip: "bg-amber-500/10 text-amber-700 hover:bg-amber-500/20 dark:text-amber-300",
    dot: "bg-amber-500",
    shortName: "Basic Arithmetic",
  },
  "p2-guide": {
    band: "from-fuchsia-600 to-pink-500",
    partChip: "bg-gradient-to-r from-fuchsia-600 to-pink-500 text-white shadow-sm",
    qChip: "bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300",
    card: "bg-gradient-to-br from-fuchsia-50/80 via-card to-card dark:from-fuchsia-950/30 dark:via-card dark:to-card",
    unitBorder: "border-fuchsia-200/70 hover:border-fuchsia-400/80 dark:border-fuchsia-500/20 dark:hover:border-fuchsia-400/50",
    chip: "bg-fuchsia-500/10 text-fuchsia-700 hover:bg-fuchsia-500/20 dark:text-fuchsia-300",
    dot: "bg-fuchsia-500",
    shortName: "PO Guide (P-II)",
  },
  "p2-manual6": {
    band: "from-orange-500 to-red-500",
    partChip: "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-sm",
    qChip: "bg-orange-500/10 text-orange-700 dark:text-orange-300",
    card: "bg-gradient-to-br from-orange-50/80 via-card to-card dark:from-orange-950/30 dark:via-card dark:to-card",
    unitBorder: "border-orange-200/70 hover:border-orange-400/80 dark:border-orange-500/20 dark:hover:border-orange-400/50",
    chip: "bg-orange-500/10 text-orange-700 hover:bg-orange-500/20 dark:text-orange-300",
    dot: "bg-orange-500",
    shortName: "Vol VI Part III",
  },
  "p2-manual7": {
    band: "from-teal-600 to-cyan-500",
    partChip: "bg-gradient-to-r from-teal-600 to-cyan-500 text-white shadow-sm",
    qChip: "bg-teal-500/10 text-teal-700 dark:text-teal-300",
    card: "bg-gradient-to-br from-teal-50/80 via-card to-card dark:from-teal-950/30 dark:via-card dark:to-card",
    unitBorder: "border-teal-200/70 hover:border-teal-400/80 dark:border-teal-500/20 dark:hover:border-teal-400/50",
    chip: "bg-teal-500/10 text-teal-700 hover:bg-teal-500/20 dark:text-teal-300",
    dot: "bg-teal-500",
    shortName: "Vol VII — RMS",
  },
};

/** Neutral fallback for any block added later without a colour. */
const FALLBACK_STYLE: SectionStyle = {
  band: "from-rose-600 to-orange-500",
  partChip: "bg-gradient-to-r from-rose-600 to-orange-500 text-white shadow-sm",
  qChip: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
  card: "bg-card",
  unitBorder: "border-transparent hover:border-rose-300/70",
  chip: "bg-muted text-muted-foreground hover:bg-muted/80",
  dot: "bg-rose-500",
  shortName: "Syllabus",
};

const FILTERS = [
  { id: "all", label: "All topics" },
  { id: "pending", label: "Pending" },
  { id: "done", label: "Completed" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

export default function AcademyStudyPath({
  examTrack,
  readChapterIds,
  readGkMathsTopicIds,
  onOpenChapter,
  onOpenGkMathsTopic,
  onOpenSyllabus,
}: {
  examTrack: ExamTrack;
  readChapterIds: string[];
  readGkMathsTopicIds: string[];
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
  onOpenGkMathsTopic: (topicId: string) => void;
  /** Open the Syllabus sheet (from the Papers III & IV note). */
  onOpenSyllabus?: () => void;
}) {
  const [filter, setFilter] = useState<FilterId>("all");

  const stats = useMemo(
    () => studyPathStats(readChapterIds, readGkMathsTopicIds),
    [readChapterIds, readGkMathsTopicIds]
  );

  /* Chapter + quick-note lookups resolved once — the chips and the
     open actions share them. */
  const chapterIndex = useMemo(() => {
    const map = new Map<string, { book: AcademyBook; chapter: AcademyChapter }>();
    for (const section of studyPathSections) {
      for (const unit of section.units) {
        for (const chapterId of unit.lesson.chapterIds ?? []) {
          if (map.has(chapterId)) continue;
          const book = findBookOfChapter(chapterId);
          const chapter = book?.chapters.find((c) => c.id === chapterId);
          if (book && chapter) map.set(chapterId, { book, chapter });
        }
      }
    }
    return map;
  }, []);

  const gkTopicIndex = useMemo(() => {
    const map = new Map<string, (typeof gkMathsTopics)[number]>();
    for (const topic of gkMathsTopics) map.set(topic.id, topic);
    return map;
  }, []);

  function openChapterById(chapterId: string) {
    const entry = chapterIndex.get(chapterId);
    if (entry) onOpenChapter(entry.book, entry.chapter);
  }

  /** Open a unit's primary lesson — the first unread chapter (or the quick note). */
  function openUnit(unit: StudyPathUnit) {
    if (unit.lesson.kind === "gkmaths" && unit.lesson.gkMathsTopicId) {
      onOpenGkMathsTopic(unit.lesson.gkMathsTopicId);
      return;
    }
    const chapterIds = unit.lesson.chapterIds ?? [];
    if (chapterIds.length === 0) return;
    const target = chapterIds.find((id) => !readChapterIds.includes(id)) ?? chapterIds[0];
    openChapterById(target);
  }

  function unitDone(unit: StudyPathUnit) {
    return isStudyPathUnitDone(unit, readChapterIds, readGkMathsTopicIds);
  }

  function unitVisible(unit: StudyPathUnit) {
    if (filter === "all") return true;
    const done = unitDone(unit);
    return filter === "done" ? done : !done;
  }

  /** Smooth-scroll from the hero jump strip to a syllabus block. */
  function jumpToSection(sectionId: string) {
    document.getElementById(`path-sec-${sectionId}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* A non-MTS track never opens this view, but the guard keeps the
     component honest on its own. */
  if (examTrack.id !== "mts-pm-mg") {
    return (
      <div className="mx-auto max-w-3xl rounded-[1.75rem] border border-dashed bg-muted/40 p-6 text-center text-sm text-muted-foreground">
        The syllabus study path follows the official MTS · Postman · Mail Guard notification.
        Switch to that exam from the picker to study it chapter by chapter.
      </div>
    );
  }

  const nextUnit = stats.next;

  return (
    <div className="mx-auto max-w-5xl space-y-5 px-1 pb-4">
      {/* ── Hero — the colourful starting page: the exam at a glance ── */}
      <section
        aria-labelledby="study-path-title"
        className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-violet-700 via-fuchsia-600 to-rose-500 p-6 text-white shadow-xl sm:p-8"
      >
        {/* Full-spectrum hairline — every block colour at the very top */}
        <span
          className="absolute inset-x-0 top-0 h-1.5"
          style={{ background: "linear-gradient(90deg,#f43f5e,#fb923c,#fbbf24,#34d399,#22d3ee,#e879f9)" }}
          aria-hidden="true"
        />
        <div className="absolute -right-14 -top-16 h-56 w-56 rounded-full bg-fuchsia-300/30 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-rose-500/30 blur-3xl" aria-hidden="true" />
        <div className="absolute -top-10 left-1/4 h-44 w-44 rounded-full bg-amber-300/25 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-16 right-1/3 h-44 w-44 rounded-full bg-emerald-300/20 blur-3xl" aria-hidden="true" />

        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] backdrop-blur-sm">
            <Route className="h-3.5 w-3.5" aria-hidden="true" />
            Study materials · DAK 360 Academy
          </div>
          <h1 id="study-path-title" className="mt-4 text-2xl font-black tracking-tight sm:text-4xl">
            Study Materials
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/85">
            Every topic of Papers I and II in official order — the complete syllabus in one list, each lettered a, b, c exactly
            as printed and linked to the lesson that teaches it. Study top to bottom, tick the lessons as read, and the
            syllabus is covered chapter by chapter.
          </p>

          {/* Exam facts — four glass tiles */}
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
              <p className="flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.12em] text-white/75">
                <Layers className="h-3 w-3" aria-hidden="true" /> Topics
              </p>
              <p className="mt-0.5 text-xl font-black">{studyPathUnitTotal}</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
              <p className="flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.12em] text-white/75">
                <Trophy className="h-3 w-3" aria-hidden="true" /> Total marks
              </p>
              <p className="mt-0.5 text-xl font-black">150</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
              <p className="flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.12em] text-white/75">
                <FileText className="h-3 w-3" aria-hidden="true" /> Questions
              </p>
              <p className="mt-0.5 text-xl font-black">50 + 25</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
              <p className="flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.12em] text-white/75">
                <Target className="h-3 w-3" aria-hidden="true" /> Wrong answer
              </p>
              <p className="mt-0.5 text-xl font-black">−0.25</p>
            </div>
          </div>

          {/* Progress + continue */}
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0 flex-1 sm:max-w-xs">
              <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.12em] text-white/80">
                <span>Topics studied</span>
                <span>
                  {stats.done} / {stats.total}
                </span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/25">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-300 via-emerald-300 to-cyan-300 transition-all"
                  style={{ width: `${stats.percent}%` }}
                />
              </div>
              <p className="mt-1.5 text-[11px] font-bold text-white/75">
                {stats.percent}% of the syllabus path · {studyPathUnitTotal} topics in exam order
              </p>
            </div>
            {nextUnit ? (
              <button
                type="button"
                onClick={() => openUnit(nextUnit.unit)}
                className="inline-flex max-w-full shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-black text-rose-700 shadow-md transition hover:scale-[1.02] hover:shadow-lg"
              >
                <PlayCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0 truncate">
                  Study next · {nextUnit.unit.label}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  const first = studyPathSections[0]?.units[0];
                  if (first) openUnit(first);
                }}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-xs font-black text-white backdrop-blur-sm transition hover:bg-white/25"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                All topics studied — revise from the top
              </button>
            )}
          </div>

          {/* Jump strip — one coloured chip per syllabus block */}
          <div className="mt-5 border-t border-white/20 pt-4">
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-white/70">
              Jump to a syllabus block
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {studyPathSections.map((section) => {
                const style = SECTION_STYLE[section.id] ?? FALLBACK_STYLE;
                const done = section.units.filter(unitDone).length;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => jumpToSection(section.id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1.5 text-[10px] font-black text-white/90 backdrop-blur-sm transition hover:bg-white/20"
                  >
                    <span className={`h-2 w-2 rounded-full ${style.dot} shadow-sm`} aria-hidden="true" />
                    {style.shortName}
                    <span className="font-bold text-white/65">
                      {done}/{section.units.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Filter row ──────────────────────────────────────────── */}
      <div
        role="group"
        aria-label="Filter path topics"
        className="flex flex-wrap items-center justify-between gap-2 px-1"
      >
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((option) => {
            const isActive = filter === option.id;
            const count =
              option.id === "all"
                ? stats.total
                : option.id === "pending"
                ? stats.total - stats.done
                : stats.done;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setFilter(option.id)}
                aria-pressed={isActive}
                className={`rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.1em] transition sm:text-[11px] ${
                  isActive
                    ? "bg-foreground text-background shadow-md"
                    : "border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {option.label} · {count}
              </button>
            );
          })}
        </div>
        <p className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground">
          <Target className="h-3.5 w-3.5" aria-hidden="true" />
          A unit completes when all its lessons are marked read
        </p>
      </div>

      {/* ── The path — paper by paper, block by block ───────────── */}
      {studyPathSections.map((section) => {
        const style = SECTION_STYLE[section.id] ?? FALLBACK_STYLE;
        const visibleUnits = section.units.filter(unitVisible);
        if (visibleUnits.length === 0 && filter !== "all") return null;

        const banner = PAPER_BANNERS[section.paperCode];
        const doneInSection = section.units.filter(unitDone).length;
        const sectionPercent = Math.round((doneInSection / section.units.length) * 100);

        return (
          <section
            key={section.id}
            id={`path-sec-${section.id}`}
            aria-labelledby={`path-${section.id}`}
            className="space-y-3 scroll-mt-4"
          >
            {/* Paper banner (printed once per paper change) — a full colour band */}
            {studyPathSections.indexOf(section) === 0 ||
            studyPathSections[studyPathSections.indexOf(section) - 1].paperCode !==
              section.paperCode ? (
              <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${banner.band} p-4 pl-6 text-white shadow-md sm:p-5 sm:pl-7`}>
                <span className="absolute inset-x-0 top-0 h-1" style={{ background: banner.hairline }} aria-hidden="true" />
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h2 className="text-base font-black tracking-tight sm:text-lg">{banner.title}</h2>
                    <p className="mt-0.5 text-[11px] font-bold text-white/80">{banner.audience}</p>
                  </div>
                  <div className="flex gap-1.5 text-[10px] font-black">
                    <span className="rounded-lg bg-white/15 px-2 py-1 backdrop-blur-sm">{banner.duration}</span>
                    <span className="rounded-lg bg-white/15 px-2 py-1 backdrop-blur-sm">{banner.marks}</span>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Section (one source book of the paper) — wearing its colour wash */}
            <article className={`relative overflow-hidden rounded-[1.75rem] border shadow-sm ${style.card}`}>
              <span
                className={`absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b ${style.band}`}
                aria-hidden="true"
              />
              <div className="space-y-3 p-5 pl-6 sm:p-6 sm:pl-7">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em] ${style.partChip}`}
                      >
                        {section.partLabel}
                      </span>
                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${style.qChip}`}>
                        {section.questionsLabel}
                      </span>
                    </div>
                    <h3 id={`path-${section.id}`} className="mt-1.5 text-sm font-black tracking-tight sm:text-base">
                      {section.source}
                    </h3>
                    {section.note ? (
                      <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">{section.note}</p>
                    ) : null}
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black uppercase tracking-[0.12em] text-muted-foreground">
                      {doneInSection}/{section.units.length} topics
                    </p>
                    <div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${style.band} transition-all`}
                        style={{ width: `${sectionPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Units — the lettered topics of this block, in order.
                    Long blocks scroll in place with a slim custom bar. */}
                <ul
                  className={`space-y-1.5 ${
                    section.units.length > 10
                      ? "max-h-[26rem] overflow-y-auto pr-1 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-muted-foreground/40 [&::-webkit-scrollbar-track]:bg-transparent"
                      : ""
                  }`}
                >
                  {visibleUnits.map((unit) => {
                    const done = unitDone(unit);
                    const isNext = nextUnit?.unit.id === unit.id;
                    return (
                      <li
                        key={unit.id}
                        className={`rounded-xl border bg-background/70 transition ${style.unitBorder} ${
                          done ? "bg-muted/40" : ""
                        }`}
                      >
                        <div className="flex items-start gap-3 p-3 sm:gap-3.5 sm:p-3.5">
                          {/* Status badge — done check / next-up / the letter in its block colour */}
                          <span
                            className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[11px] font-black shadow-sm ${
                              done
                                ? "bg-emerald-500 text-white"
                                : `bg-gradient-to-br ${style.band} text-white`
                            }`}
                            aria-hidden="true"
                          >
                            {done ? <CheckCircle2 className="h-4 w-4" /> : unit.letter}
                          </span>

                          {/* Main click target — opens the primary lesson */}
                          <button
                            type="button"
                            onClick={() => openUnit(unit)}
                            className="group min-w-0 flex-1 text-left"
                          >
                            <span className="flex flex-wrap items-center gap-2">
                              <span className="break-words text-sm font-bold leading-snug [overflow-wrap:anywhere]">
                                ({unit.letter}) {unit.label}
                              </span>
                              {isNext ? (
                                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-wider ${style.chip}`}>
                                  Next up
                                </span>
                              ) : null}
                            </span>
                            <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                              {unit.note}
                            </span>
                          </button>

                          <ChevronRight
                            className="mt-1.5 h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary"
                            aria-hidden="true"
                          />
                        </div>

                        {/* Lesson chips — one per lesson, each opens that lesson */}
                        <div className="flex flex-wrap gap-1.5 px-3 pb-3 sm:px-3.5 sm:pb-3.5">
                          {unit.lesson.kind === "gkmaths" && unit.lesson.gkMathsTopicId
                            ? (() => {
                                const topic = gkTopicIndex.get(unit.lesson.gkMathsTopicId);
                                const studied = topic ? readGkMathsTopicIds.includes(topic.id) : false;
                                return (
                                  <button
                                    type="button"
                                    onClick={() => onOpenGkMathsTopic(unit.lesson.gkMathsTopicId!)}
                                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px] font-black uppercase tracking-[0.08em] transition ${style.chip}`}
                                  >
                                    <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                                    GK &amp; Maths note{topic ? ` · ${topic.label}` : ""}
                                    {studied ? (
                                      <CheckCircle2 className="h-3 w-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                                    ) : null}
                                  </button>
                                );
                              })()
                            : (unit.lesson.chapterIds ?? []).map((chapterId) => {
                                const entry = chapterIndex.get(chapterId);
                                if (!entry) return null;
                                const read = readChapterIds.includes(chapterId);
                                const indexInBook = entry.book.chapters.findIndex((c) => c.id === chapterId) + 1;
                                return (
                                  <button
                                    key={chapterId}
                                    type="button"
                                    onClick={() => openChapterById(chapterId)}
                                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px] font-black uppercase tracking-[0.08em] transition ${style.chip}`}
                                  >
                                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                                    {entry.book.shortTitle} · Ch {indexInBook}
                                    <span className="font-bold normal-case tracking-normal">
                                      <Clock className="mr-0.5 inline h-3 w-3" aria-hidden="true" />
                                      {chapterReadingMinutes(entry.chapter)} min
                                    </span>
                                    {read ? (
                                      <CheckCircle2 className="h-3 w-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                                    ) : null}
                                  </button>
                                );
                              })}
                        </div>
                      </li>
                    );
                  })}
                  {visibleUnits.length === 0 ? (
                    <li className="rounded-xl border border-dashed bg-muted/30 p-4 text-center text-xs font-semibold text-muted-foreground">
                      No {filter === "pending" ? "pending" : "completed"} topics in this block yet.
                    </li>
                  ) : null}
                </ul>
              </div>
            </article>
          </section>
        );
      })}

      {/* ── Papers III & IV — the language and skill tests have no
           manual chapters; the Syllabus sheet carries their pattern ── */}
      {onOpenSyllabus ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed bg-muted/40 p-4">
          <div className="min-w-0">
            <p className="text-sm font-bold">Papers III &amp; IV — the language and skill tests</p>
            <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
              Not taught by manual chapters: Paper III is the local-language test, Paper IV the typing test. See their official
              pattern and pass marks in the Syllabus sheet.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSyllabus}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-black transition hover:bg-muted"
          >
            <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" /> Open the Syllabus sheet
          </button>
        </div>
      ) : null}

      {/* ── Footnote ─────────────────────────────────────────── */}
      <p className="flex items-center justify-center gap-1.5 px-1 pb-2 text-center text-xs text-muted-foreground">
        <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
        {studyPathUnitTotal} topics in official order · every lesson opens as a complete study chapter.
      </p>
    </div>
  );
}
