"use client";

/**
 * Academy Exam Picker — the first screen of the Academy.
 *
 * One job, done cleanly: choose your exam. Every study page in the app is
 * arranged exam-wise, so the picker opens before any material — no library
 * hero, no bookshelf clutter. Two exam cards, clear status, one tap to
 * enter the exam's own study home.
 */

import { CheckCircle2, ChevronRight, ClipboardList, Clock, GraduationCap, NotebookPen } from "lucide-react";
import { academyBooks, bookStats, type ExamTrack } from "@/data/academyLibrary";

export default function AcademyExamPicker({
  examTracks,
  selectedTrackId,
  lastStudiedTrackId,
  onSelectExam,
}: {
  examTracks: ExamTrack[];
  /** Currently persisted track — shown as "Continue studying" on its card. */
  selectedTrackId: string;
  /** The track the user last opened (may differ from the persisted default). */
  lastStudiedTrackId: string | null;
  onSelectExam: (id: ExamTrack["id"]) => void;
}) {
  const totalChapters = academyBooks.reduce((sum, book) => sum + book.chapters.length, 0);

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      {/* Compact header — one line, no clutter */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl dak-gradient text-white shadow-md">
            <GraduationCap className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <h1 className="text-lg font-black tracking-tight">Choose your exam</h1>
            <p className="text-xs text-muted-foreground">Study materials, syllabus and PYQs are arranged per exam</p>
          </div>
        </div>
        <span className="text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
          {examTracks.length} exams · {totalChapters} chapters
        </span>
      </div>

      {/* Exam cards — the whole screen is this list */}
      <div className="grid gap-4">
        {examTracks.map((track) => {
          const available = track.status === "active";
          const chapterCount = track.bookIds.reduce(
            (sum, id) => sum + bookStats(academyBooks.find((b) => b.id === id) ?? academyBooks[0]).chapters,
            0
          );
          const isLastStudied = track.id === lastStudiedTrackId || (!lastStudiedTrackId && track.id === selectedTrackId);
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => onSelectExam(track.id)}
              className={`group relative overflow-hidden rounded-[1.75rem] border p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg sm:p-6 ${
                available
                  ? "border-border bg-card"
                  : "border-amber-500/30 bg-gradient-to-br from-amber-50/70 via-orange-50/40 to-transparent dark:from-amber-950/20 dark:via-orange-950/10 dark:to-transparent"
              }`}
            >
              {/* Status edge */}
              <span
                className={`absolute inset-y-0 left-0 w-1.5 ${
                  available
                    ? "bg-gradient-to-b from-emerald-500 via-teal-500 to-cyan-500"
                    : "bg-gradient-to-b from-amber-400 to-orange-500"
                }`}
                aria-hidden
              />
              <div className="flex items-start justify-between gap-4 pl-2 sm:pl-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-black tracking-tight sm:text-2xl">{track.title}</h2>
                    {available ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" aria-hidden /> Available now
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
                        <Clock className="h-3 w-3" aria-hidden /> Coming soon
                      </span>
                    )}
                    {isLastStudied && available && (
                      <span className="rounded-full border px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-primary">
                        Continue studying
                      </span>
                    )}
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                    {available ? track.tagline : "Official postal syllabus in — every postal topic with a study note and a YouTube class; the dedicated PA/SA series is being added gradually."}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] font-bold">
                    <span className="rounded-full border px-2.5 py-1 text-muted-foreground">
                      <ClipboardList className="mr-1 inline h-3 w-3" aria-hidden />
                      {track.papers.length === 1 ? "1 paper" : `${track.papers.length} papers`}
                    </span>
                    <span className="rounded-full border px-2.5 py-1 text-muted-foreground">
                      {available ? `${chapterCount} chapters` : "Chapters — not added"}
                    </span>
                    <span className="rounded-full border px-2.5 py-1 text-muted-foreground">
                      <NotebookPen className="mr-1 inline h-3 w-3" aria-hidden />
                      {available ? "PYQs" : "PYQs — with the series"}
                    </span>
                    <span className="rounded-full border px-2.5 py-1 text-muted-foreground">Syllabus</span>
                  </div>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border bg-background text-muted-foreground transition group-hover:border-primary/50 group-hover:text-primary">
                  <ChevronRight className="h-5 w-5 transition group-hover:translate-x-0.5" aria-hidden />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <p className="px-1 text-[10px] leading-4 text-muted-foreground">
        Every chapter is written from the Post Office Guide Part I, Postal Manual Volumes V, VI (Part III) and VII, and
        the POSB scheme rules — arranged inside the exam it serves, paper by paper. The PA · SA track carries no
        chapters until its own series is written.
      </p>
    </div>
  );
}
