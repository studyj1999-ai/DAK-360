"use client";

/**
 * Academy Exam Home — one exam, three things.
 *
 * Study Materials (chapters arranged paper by paper, grouped by the manual
 * they come from), the Syllabus sheet, and the PYQ practice bank. The user
 * always knows what they are studying and which part of the exam it serves.
 */

import { useMemo } from "react";
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock,
  FileText,
  Footprints,
  HardHat,
  ListVideo,
  NotebookPen,
  PiggyBank,
  PlayCircle,
  RotateCcw,
  Train,
} from "lucide-react";
import type { AcademyChapter } from "@/data/academyChapters";
import {
  academyBooks,
  academyLibraryStats,
  alsoAskedIn,
  chapterReadingMinutes,
  chapterRuleCount,
  chapterStudyCardCount,
  paperStudyGroups,
  type AcademyBook,
  type ExamTrack,
  type SyllabusPaper,
} from "@/data/academyLibrary";
const BOOK_ICONS = { guide: BookOpen, savings: PiggyBank, rail: Train, postman: Footprints } as const;

export default function AcademyExamHome({
  examTrack,
  readChapterIds,
  lastOpened,
  onBackToExams,
  onOpenSyllabus,
  onOpenPyqBank,
  onOpenVideoClasses,
  onOpenGkMaths,
  onOpenChapter,
  onResetProgress,
}: {
  examTrack: ExamTrack;
  readChapterIds: string[];
  lastOpened: { bookId: string; chapterId: string } | null;
  onBackToExams: () => void;
  onOpenSyllabus: () => void;
  onOpenPyqBank: () => void;
  onOpenVideoClasses: () => void;
  onOpenGkMaths: () => void;
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
  onResetProgress: () => void;
}) {
  const comingSoon = examTrack.status === "coming-soon";

  // The track's books, in shelf order — chapters are grouped by these manuals.
  const trackBooks = useMemo(
    () =>
      examTrack.bookIds
        .map((id) => academyBooks.find((candidate) => candidate.id === id))
        .filter((candidate): candidate is AcademyBook => Boolean(candidate)),
    [examTrack]
  );

  const trackChapterCount = trackBooks.reduce((sum, book) => sum + book.chapters.length, 0);
  const readCount = readChapterIds.length;
  const overallProgress = Math.round((readCount / academyLibraryStats.chapters) * 100);

  // Continue reading — the last chapter opened anywhere in the library.
  const lastBook = lastOpened ? trackBooks.find((b) => b.id === lastOpened.bookId) ?? null : null;
  const lastChapter = lastBook && lastOpened ? lastBook.chapters.find((c) => c.id === lastOpened.chapterId) ?? null : null;

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      {/* ── Exam header ─────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <button
          type="button"
          onClick={onBackToExams}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All exams
        </button>
        <span className="text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
          {comingSoon
            ? "Study materials not added yet"
            : `${trackChapterCount} chapters · ${academyLibraryStats.rules} rules · ${academyLibraryStats.pyqs} PYQs`}
        </span>
      </div>

      <div
        className={`relative overflow-hidden rounded-[1.75rem] p-5 text-white shadow-lg sm:p-7 ${
          comingSoon
            ? "bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500"
            : "bg-gradient-to-br from-red-800 via-rose-600 to-amber-500"
        }`}
      >
        <div className="absolute -right-14 -top-16 h-56 w-56 rounded-full bg-orange-400/25 blur-3xl" aria-hidden />
        <div className="relative flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.14em] backdrop-blur-sm">
              {comingSoon ? (
                <>
                  <HardHat className="h-3 w-3" /> Coming soon
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-3 w-3" /> Complete study track
                </>
              )}
            </div>
            <h1 className="mt-2 text-xl font-black tracking-tight leading-snug sm:text-2xl md:text-3xl">{examTrack.title}</h1>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-white/90">
              {comingSoon
                ? "The official exam pattern and the DEST pass-zone are ready in the Syllabus door — every postal topic with a study note and a YouTube class to watch. The dedicated chapter series and PYQ sets are being added gradually. Until then, study the complete MTS · Postman · Mail Guard track beside this one; nothing is borrowed between tracks."
                : examTrack.description}
            </p>
          </div>
          {/* Streamlined, compact feature door cards */}
          <div className={`grid gap-1.5 sm:gap-2 ${comingSoon ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-4"} lg:w-[22rem] lg:shrink-0`}>
            <button
              type="button"
              onClick={onOpenVideoClasses}
              className="flex items-center gap-2 rounded-xl border border-white/25 bg-white/15 p-2 text-left backdrop-blur-sm transition hover:bg-white/25"
            >
              <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/20">
                <ListVideo className="h-3.5 w-3.5 text-white" aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[9px] font-bold uppercase tracking-wider text-white/75 truncate">Video classes</p>
                <p className="text-xs font-black truncate leading-tight">Watch + notes</p>
              </div>
            </button>
            <button
              type="button"
              onClick={onOpenSyllabus}
              className="flex items-center gap-2 rounded-xl border border-white/25 bg-white/15 p-2 text-left backdrop-blur-sm transition hover:bg-white/25"
            >
              <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/20">
                <ClipboardList className="h-3.5 w-3.5 text-white" aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[9px] font-bold uppercase tracking-wider text-white/75 truncate">Syllabus</p>
                <p className="text-xs font-black truncate leading-tight">{examTrack.papers.length === 1 ? "1 paper" : `${examTrack.papers.length} papers`}</p>
              </div>
            </button>
            <button
              type="button"
              onClick={onOpenPyqBank}
              className="flex items-center gap-2 rounded-xl border border-white/25 bg-white/15 p-2 text-left backdrop-blur-sm transition hover:bg-white/25"
            >
              <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/20">
                <NotebookPen className="h-3.5 w-3.5 text-white" aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[9px] font-bold uppercase tracking-wider text-white/75 truncate">PYQ practice</p>
                <p className="text-xs font-black truncate leading-tight">{comingSoon ? "Not added" : `${academyLibraryStats.pyqs} Qs`}</p>
              </div>
            </button>
            {!comingSoon && (
              <button
                type="button"
                onClick={onOpenGkMaths}
                className="flex items-center gap-2 rounded-xl border border-white/25 bg-white/15 p-2 text-left backdrop-blur-sm transition hover:bg-white/25"
              >
                <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/20">
                  <Calculator className="h-3.5 w-3.5 text-white" aria-hidden />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-white/75 truncate">GK &amp; Maths</p>
                  <p className="text-xs font-black truncate leading-tight">Simple notes</p>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Continue reading — hidden on a track without its own materials ── */}
      {!comingSoon && (lastBook && lastChapter ? (
        <div className="flex flex-col gap-4 rounded-[1.75rem] border bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex min-w-0 items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenChapter(lastBook, lastChapter)}
              className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${lastBook.palette.gradient} text-white shadow-md transition hover:scale-105`}
              aria-label={`Continue ${lastChapter.syllabusTopic}`}
            >
              <PlayCircle className="h-6 w-6" />
            </button>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">Continue reading</p>
              <h2 className="mt-0.5 break-words text-base font-black leading-snug [overflow-wrap:anywhere]">{lastChapter.syllabusTopic}</h2>
              <p className="mt-0.5 break-words text-xs font-semibold text-muted-foreground [overflow-wrap:anywhere]">
                {lastBook.shortTitle} · {lastChapter.paper} · Chapter {lastBook.chapters.findIndex((c) => c.id === lastChapter.id) + 1}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:flex-col sm:items-end">
            <div className="flex-1 sm:w-44">
              <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.12em] text-muted-foreground">
                <span>Progress</span>
                <span>
                  {readCount}/{academyLibraryStats.chapters}
                </span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-violet-500 transition-all"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenChapter(lastBook, lastChapter)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-foreground px-4 py-2.5 text-xs font-black text-background transition hover:opacity-90"
            >
              Resume <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : (
        !comingSoon && readCount > 0 && (
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-dashed bg-muted/40 p-4 text-xs font-semibold text-muted-foreground">
            <span>
              {readCount} of {academyLibraryStats.chapters} chapters marked read ({overallProgress}%).
            </span>
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1.5 font-bold transition hover:bg-muted"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>
        )
      ))}

      {/* ── Study materials — active tracks list chapters paper by paper;
           a track without its own materials says so, honestly ───────── */}
      <div className="space-y-4">
        <h2 className="px-1 text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">Study materials</h2>
        {comingSoon ? (
          <div className="flex flex-col gap-3 rounded-[1.75rem] border border-amber-500/30 bg-gradient-to-br from-amber-50/70 via-orange-50/40 to-transparent p-5 dark:from-amber-950/20 dark:via-orange-950/10 dark:to-transparent sm:p-6">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-md">
                <HardHat className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="text-base font-black">PA/SA study materials being added gradually</p>
                <p className="text-xs font-semibold text-muted-foreground">Nothing is borrowed from another exam&apos;s shelf</p>
              </div>
            </div>
            <p className="text-sm leading-6 text-muted-foreground">
              The syllabus sheet carries the postal-knowledge topics of the official PA/SA syllabus — each with a study note and a
              YouTube class; the general-studies and arithmetic half of Paper I is general exam practice, so it stays out of this
              postal shelf. The dedicated chapter series, PYQ sets and typing-test guidance are being written gradually — until
              they land, this track shows no chapters. The MTS · Postman · Mail Guard track beside it is complete with
              {academyLibraryStats.chapters} chapters, {academyLibraryStats.rules} rules and {academyLibraryStats.pyqs} PYQs;
              study it from the exam picker while the PA/SA series grows here.
            </p>
            <button
              type="button"
              onClick={onBackToExams}
              className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-foreground px-4 py-2.5 text-xs font-black text-background transition hover:opacity-90"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Switch to the complete track
            </button>
          </div>
        ) : (
          examTrack.papers.map((paper, index) => (
            <PaperSection
              key={paper.code}
              paper={paper}
              track={examTrack}
              accent={index % 2 === 0 ? "from-violet-600 to-fuchsia-500" : "from-rose-500 to-orange-400"}
              readChapterIds={readChapterIds}
              onOpenChapter={onOpenChapter}
              onOpenSyllabus={onOpenSyllabus}
            />
          ))
        )}
      </div>
    </div>
  );
}

/* ── One paper of the exam: its chapters grouped by manual ─────────────── */

function PaperSection({
  paper,
  track,
  accent,
  readChapterIds,
  onOpenChapter,
  onOpenSyllabus,
}: {
  paper: SyllabusPaper;
  track: ExamTrack;
  accent: string;
  readChapterIds: string[];
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
  onOpenSyllabus: () => void;
}) {
  const groups = paperStudyGroups(track, paper);
  const chapterCount = groups.reduce((sum, g) => sum + g.chapters.length, 0);
  const singlePaperTrack = track.papers.length === 1;

  return (
    <article className="relative overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
      <span className={`absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b ${accent}`} aria-hidden />
      <div className="space-y-4 p-5 pl-6 sm:p-6 sm:pl-7">
        {/* Paper header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em]">
                {paper.code.replace("_", " ")}
              </span>
              <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold text-muted-foreground">{paper.audience}</span>
            </div>
            <h3 className="mt-2 text-xl font-black tracking-tight">{paper.title}</h3>
          </div>
          <div className="flex gap-2 text-[11px] font-bold text-muted-foreground">
            <span className="rounded-lg border px-2.5 py-1.5">{paper.duration}</span>
            <span className="rounded-lg border px-2.5 py-1.5">{paper.marks}</span>
          </div>
        </div>

        {groups.length > 0 ? (
          <>
            {groups.map((group) => {
              const BookIcon = BOOK_ICONS[group.book.icon];
              const readInGroup = group.chapters.filter((c) => readChapterIds.includes(c.id)).length;
              return (
                <div key={`${paper.code}-${group.book.id}`} className="rounded-2xl border bg-background/60 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${group.book.palette.gradient} text-white shadow-sm`}>
                        <BookIcon className="h-4 w-4" aria-hidden />
                      </span>
                      <h4 className="text-xs font-black uppercase tracking-[0.08em]">From {group.book.title}</h4>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold">
                      {group.crossReferenced && (
                        <span className="rounded-full bg-amber-500/10 px-2 py-0.5 font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
                          taught under {singlePaperTrack ? "the exam" : "Paper I"}
                        </span>
                      )}
                      <span className={`rounded-full px-2 py-0.5 font-black uppercase tracking-wider ${group.book.palette.chip}`}>
                        {readInGroup}/{group.chapters.length} read
                      </span>
                    </div>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {group.chapters.map((chapter) => {
                      const indexInBook = group.book.chapters.findIndex((c) => c.id === chapter.id);
                      const read = readChapterIds.includes(chapter.id);
                      const alsoIn = singlePaperTrack ? null : alsoAskedIn(chapter.id);
                      return (
                        <li key={chapter.id}>
                          <button
                            type="button"
                            onClick={() => onOpenChapter(group.book, chapter)}
                            className="group flex w-full items-center gap-3 rounded-xl border border-transparent bg-card p-3 text-left transition hover:border-primary/30 hover:bg-muted/40 hover:shadow-sm"
                          >
                            <span
                              className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[11px] font-black text-white shadow-sm transition group-hover:scale-105 ${
                                read ? "bg-emerald-500" : `bg-gradient-to-br ${group.book.palette.gradient}`
                              }`}
                            >
                              {read ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : indexInBook + 1}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex flex-wrap items-center gap-2">
                                <span className="break-words text-sm font-bold leading-snug [overflow-wrap:anywhere]">{chapter.syllabusTopic}</span>
                                {!singlePaperTrack && (
                                  <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-muted-foreground">
                                    {chapter.paper}
                                  </span>
                                )}
                                {alsoIn && (
                                  <span className="shrink-0 rounded-full bg-amber-500/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
                                    also in {alsoIn}
                                  </span>
                                )}
                              </span>
                              <span className="mt-0.5 flex items-center gap-2 text-[11px] text-muted-foreground">
                                <Clock className="h-3 w-3" aria-hidden /> {chapterReadingMinutes(chapter)} min ·{" "}
                                {chapter.sections?.length
                                  ? `${chapterStudyCardCount(chapter)} study cards`
                                  : `${chapterRuleCount(chapter)} rules`}{" "}
                                · {chapter.pyqs.length} PYQs
                              </span>
                            </span>
                            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" aria-hidden />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
            <p className="text-[10px] leading-4 text-muted-foreground">
              {chapterCount} chapter{chapterCount === 1 ? "" : "s"} of the {paper.code.replace("_", " ")} syllabus · every chapter opens
              as a complete lesson with rules, exam focus and PYQs.
            </p>
          </>
        ) : (
          /* Papers without manual chapters (local language, data entry, arithmetic,
             general awareness) — honest "practice separately" guidance. */
          <button
            type="button"
            onClick={onOpenSyllabus}
            className="flex w-full items-center gap-3 rounded-2xl border border-dashed bg-muted/30 p-4 text-left transition hover:border-primary/40"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground">
              <ClipboardList className="h-4 w-4" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold">No manual chapters — practice separately</span>
              <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">
                {paper.title} is not taught by the postal manuals on this shelf. See the syllabus sheet for the official
                pattern and what to practise.
              </span>
            </span>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
          </button>
        )}
      </div>
    </article>
  );
}
