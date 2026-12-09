"use client";

/**
 * Academy Exam Home — one exam, five doors.
 *
 * A clean hub: Study Materials (the merged, syllabus-ordered chapter
 * list), the Syllabus sheet, Video classes, the PYQ bank and the
 * GK & Maths notes. The chapter list itself lives once — inside the
 * Study Materials view — so nothing is shown twice. A track without
 * its own materials (PA/SA today) locks that one door honestly and
 * keeps the rest open.
 */

import { useMemo } from "react";
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  HardHat,
  ListVideo,
  NotebookPen,
  PlayCircle,
  RotateCcw,
  Route,
} from "lucide-react";
import type { AcademyChapter } from "@/data/academyChapters";
import {
  academyBooks,
  academyLibraryStats,
  type AcademyBook,
  type ExamTrack,
} from "@/data/academyLibrary";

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
  onOpenPath,
  pathDone,
  pathTotal,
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
  /** Open the Study Materials view — the merged syllabus-ordered chapter list. */
  onOpenPath?: () => void;
  /** Path progress for the Study Materials door. */
  pathDone?: number;
  pathTotal?: number;
  onResetProgress: () => void;
}) {
  const comingSoon = examTrack.status === "coming-soon";

  // The track's books, in shelf order — for the honest counts.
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
  const pathPercent =
    typeof pathDone === "number" && typeof pathTotal === "number" && pathTotal > 0
      ? Math.round((pathDone / pathTotal) * 100)
      : 0;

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

      {/* ── The hub — exam title plus its five doors, nothing else.
            The chapter list starts inside Study Materials, shown once. */}
      <div className="rounded-2xl border bg-card p-3 shadow-2xs sm:p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.12em] ${
              comingSoon ? "bg-amber-500/15 text-amber-700 dark:text-amber-300" : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
            }`}
          >
            {comingSoon ? <HardHat className="h-2.5 w-2.5" /> : <CheckCircle2 className="h-2.5 w-2.5" />}
            {comingSoon ? "Coming soon" : "Study track"}
          </span>
          <h1 className="min-w-0 break-words text-base font-black leading-snug tracking-tight sm:text-lg [overflow-wrap:anywhere]">
            {examTrack.title}
          </h1>
        </div>

        <div className={`mt-2.5 grid gap-1.5 ${comingSoon ? "grid-cols-4" : "grid-cols-3 sm:grid-cols-5"}`}>
          {!comingSoon && onOpenPath ? (
            <button
              type="button"
              onClick={onOpenPath}
              className="flex flex-col items-center justify-start gap-1 rounded-xl border border-primary/40 bg-primary/5 px-1 py-2.5 text-center transition-colors hover:bg-primary/10"
            >
              <BookOpen className="h-4 w-4 text-primary" aria-hidden />
              <span className="text-[10px] font-bold leading-tight">Study Materials</span>
              {typeof pathTotal === "number" && pathTotal > 0 ? (
                <span className="text-[9px] font-bold leading-tight text-muted-foreground">
                  {pathDone ?? 0}/{pathTotal} topics
                </span>
              ) : null}
            </button>
          ) : null}
          {comingSoon ? (
            <div
              className="flex flex-col items-center justify-start gap-1 rounded-xl border border-dashed bg-muted/30 px-1 py-2.5 text-center"
              aria-label="Study materials coming soon"
            >
              <BookOpen className="h-4 w-4 text-muted-foreground" aria-hidden />
              <span className="text-[10px] font-bold leading-tight text-muted-foreground">Study Materials</span>
              <span className="rounded-full bg-amber-500/15 px-1.5 py-0.5 text-[8px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
                Soon
              </span>
            </div>
          ) : null}
          <button
            type="button"
            onClick={onOpenSyllabus}
            className="flex flex-col items-center justify-start gap-1 rounded-xl border bg-muted/40 px-1 py-2.5 text-center transition-colors hover:bg-muted"
          >
            <ClipboardList className="h-4 w-4 text-primary" aria-hidden />
            <span className="text-[10px] font-bold leading-tight">Syllabus</span>
          </button>
          <button
            type="button"
            onClick={onOpenVideoClasses}
            className="flex flex-col items-center justify-start gap-1 rounded-xl border bg-muted/40 px-1 py-2.5 text-center transition-colors hover:bg-muted"
          >
            <ListVideo className="h-4 w-4 text-primary" aria-hidden />
            <span className="text-[10px] font-bold leading-tight">Videos</span>
          </button>
          <button
            type="button"
            onClick={onOpenPyqBank}
            className="flex flex-col items-center justify-start gap-1 rounded-xl border bg-muted/40 px-1 py-2.5 text-center transition-colors hover:bg-muted"
          >
            <NotebookPen className="h-4 w-4 text-primary" aria-hidden />
            <span className="text-[10px] font-bold leading-tight">PYQs</span>
          </button>
          {!comingSoon ? (
            <button
              type="button"
              onClick={onOpenGkMaths}
              className="flex flex-col items-center justify-start gap-1 rounded-xl border bg-muted/40 px-1 py-2.5 text-center transition-colors hover:bg-muted"
            >
              <Calculator className="h-4 w-4 text-primary" aria-hidden />
              <span className="text-[10px] font-bold leading-tight">GK &amp; Maths</span>
            </button>
          ) : null}
        </div>

        {/* Syllabus path progress — one slim line under the doors */}
        {!comingSoon && typeof pathTotal === "number" && pathTotal > 0 ? (
          <div className="mt-2.5 flex items-center gap-2.5 rounded-xl border bg-muted/40 px-3 py-2">
            <Route className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.12em] text-muted-foreground">
                <span>Syllabus path progress</span>
                <span>
                  {pathDone ?? 0}/{pathTotal} topics · {pathPercent}%
                </span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-rose-500 transition-all"
                  style={{ width: `${pathPercent}%` }}
                />
              </div>
            </div>
          </div>
        ) : null}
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
        readCount > 0 && (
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

      {/* ── A track without its own materials says so, honestly ───────────── */}
      {comingSoon && (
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
      )}
    </div>
  );
}
