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
  PlayCircle,
  Route,
  Sparkles,
  Target,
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
  { title: string; audience: string; duration: string; marks: string; accent: string }
> = {
  PAPER_I: {
    title: "Paper I — Basic Postal Knowledge and General Awareness",
    audience: "MTS · Postman · Mail Guard",
    duration: "60 minutes",
    marks: "100 marks · 50 questions",
    accent: "from-violet-600 to-fuchsia-500",
  },
  PAPER_II: {
    title: "Paper II — Knowledge of Postal Operations",
    audience: "Postman · Mail Guard only",
    duration: "30 minutes",
    marks: "50 marks · 25 questions",
    accent: "from-rose-500 to-orange-400",
  },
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
      {/* ── Hero — the path, the progress, the next step ─────────── */}
      <section
        aria-labelledby="study-path-title"
        className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-violet-600 via-fuchsia-500 to-rose-500 p-6 text-white shadow-xl sm:p-8"
      >
        <div className="absolute -right-14 -top-16 h-56 w-56 rounded-full bg-fuchsia-300/30 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-rose-500/30 blur-3xl" aria-hidden="true" />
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
                  className="h-full rounded-full bg-white transition-all"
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
        const visibleUnits = section.units.filter(unitVisible);
        if (visibleUnits.length === 0 && filter !== "all") return null;

        const banner = PAPER_BANNERS[section.paperCode];
        const doneInSection = section.units.filter(unitDone).length;
        const sectionPercent = Math.round((doneInSection / section.units.length) * 100);

        return (
          <section
            key={section.id}
            aria-labelledby={`path-${section.id}`}
            className="space-y-3"
          >
            {/* Paper banner (printed once per paper change) */}
            {studyPathSections.indexOf(section) === 0 ||
            studyPathSections[studyPathSections.indexOf(section) - 1].paperCode !==
              section.paperCode ? (
              <div className="relative overflow-hidden rounded-2xl border bg-card pl-6 pr-4 shadow-sm">
                <span
                  className={`absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b ${banner.accent}`}
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-start justify-between gap-2 py-3.5">
                  <div className="min-w-0">
                    <h2 className="text-base font-black tracking-tight sm:text-lg">{banner.title}</h2>
                    <p className="mt-0.5 text-[11px] font-bold text-muted-foreground">{banner.audience}</p>
                  </div>
                  <div className="flex gap-1.5 text-[10px] font-bold text-muted-foreground">
                    <span className="rounded-lg border px-2 py-1">{banner.duration}</span>
                    <span className="rounded-lg border px-2 py-1">{banner.marks}</span>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Section (one source book of the paper) */}
            <article className="relative overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
              <span
                className={`absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b ${banner.accent}`}
                aria-hidden="true"
              />
              <div className="space-y-3 p-5 pl-6 sm:p-6 sm:pl-7">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em]">
                        {section.partLabel}
                      </span>
                      <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold text-muted-foreground">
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
                        className={`h-full rounded-full bg-gradient-to-r ${banner.accent} transition-all`}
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
                        className={`rounded-xl border bg-card transition ${
                          isNext ? "border-rose-400/60 shadow-sm dark:border-rose-500/40" : "border-transparent"
                        } ${done ? "bg-muted/30" : ""}`}
                      >
                        <div className="flex items-start gap-3 p-3 sm:gap-3.5 sm:p-3.5">
                          {/* Status badge — done check / next-up pulse / letter */}
                          <span
                            className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[11px] font-black shadow-sm ${
                              done
                                ? "bg-emerald-500 text-white"
                                : isNext
                                ? "bg-gradient-to-br from-rose-500 to-orange-400 text-white"
                                : "bg-muted text-muted-foreground"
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
                                <span className="shrink-0 rounded-full bg-rose-500/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-rose-700 dark:text-rose-300">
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
                                    className="inline-flex items-center gap-1.5 rounded-lg border bg-background px-2.5 py-1.5 text-[10px] font-black uppercase tracking-[0.08em] text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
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
                                    className="inline-flex items-center gap-1.5 rounded-lg border bg-background px-2.5 py-1.5 text-[10px] font-black uppercase tracking-[0.08em] text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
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
