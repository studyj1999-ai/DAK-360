"use client";

/**
 * Academy Library shelf — the Academy home.
 *
 * A colorful bookshelf of the four study manuals with reading progress,
 * a chapter search that spans every book, and quick doors to the exam
 * pattern sheet and the PYQ bank. Fully local — opens instantly.
 */

import { useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock,
  Footprints,
  HardHat,
  Library,
  NotebookPen,
  PiggyBank,
  PlayCircle,
  RotateCcw,
  Search,
  Target,
  Train,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import type { AcademyChapter } from "@/data/academyChapters";
import {
  academyBooks,
  academyLibraryStats,
  bookStats,
  examTracks,
  searchChapters,
  type AcademyBook,
  type ExamTrack,
  type ExamTrackId,
} from "@/data/academyLibrary";

const BOOK_ICONS = { guide: BookOpen, savings: PiggyBank, rail: Train, postman: Footprints } as const;

export default function AcademyLibraryShelf({
  readChapterIds,
  lastOpened,
  examTrack,
  trackBooks,
  onSelectExamTrack,
  onOpenBook,
  onOpenChapter,
  onOpenSyllabus,
  onOpenPyqBank,
  onResetProgress,
}: {
  readChapterIds: string[];
  lastOpened: { bookId: string; chapterId: string } | null;
  /** The exam track the user is studying for (MTS/PM/MG active · PA/SA coming soon) */
  examTrack: ExamTrack;
  /** Books of the selected track, in shelf order */
  trackBooks: AcademyBook[];
  onSelectExamTrack: (id: ExamTrackId) => void;
  onOpenBook: (book: AcademyBook) => void;
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
  onOpenSyllabus: () => void;
  onOpenPyqBank: () => void;
  onResetProgress: () => void;
}) {
  const [query, setQuery] = useState("");
  const hits = useMemo(() => searchChapters(query), [query]);
  const searching = query.trim().length >= 2;
  const comingSoon = examTrack.status === "coming-soon";

  // "Continue reading" is library-wide — the last chapter may sit in any book,
  // even one outside the currently selected exam track.
  const lastBook = lastOpened ? academyBooks.find((b) => b.id === lastOpened.bookId) ?? null : null;
  const lastChapter = lastBook && lastOpened ? lastBook.chapters.find((c) => c.id === lastOpened.chapterId) ?? null : null;
  const readCount = readChapterIds.length;
  const overallProgress = Math.round((readCount / academyLibraryStats.chapters) * 100);
  const trackChapterCount = trackBooks.reduce((sum, book) => sum + book.chapters.length, 0);

  return (
    <div className="space-y-5">
      {/* ── Library hero ──────────────────────────────────────────────── */}
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-rose-600 via-fuchsia-600 to-violet-700 p-6 text-white shadow-xl sm:p-8">
        <div className="absolute -right-14 -top-16 h-56 w-56 rounded-full bg-orange-400/25 blur-3xl" aria-hidden />
        <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-emerald-400/20 blur-3xl" aria-hidden />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] backdrop-blur-sm">
              <Library className="h-3.5 w-3.5" /> Study library · built manual by manual
            </div>
            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">The Academy Library</h1>
            <p className="mt-3 text-sm leading-6 text-white/85">
              Four colorful study books arranged from the official manuals — every chapter reads as a complete lesson:
              simple idea, history, real example, step-by-step workflow, key rules, exam focus, PYQs and a one-minute revision.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:w-72 lg:shrink-0">
            <Stat label="Books" value={academyLibraryStats.books} />
            <Stat label="Chapters" value={academyLibraryStats.chapters} />
            <Stat label="Key rules" value={academyLibraryStats.rules} />
            <Stat label="PYQs" value={academyLibraryStats.pyqs} />
          </div>
        </div>
      </div>

      {/* ── Exam tracks — study pages arranged exam-wise ─────────────── */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 px-1">
          <h2 className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
            <Target className="h-3.5 w-3.5" aria-hidden /> Your exam track
          </h2>
          <span className="text-[10px] font-semibold text-muted-foreground">{examTrack.shortLabel} · {trackChapterCount} chapters</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {examTracks.map((track) => {
            const selected = track.id === examTrack.id;
            const trackCount = track.bookIds.reduce(
              (sum, id) => sum + (academyBooks.find((b) => b.id === id)?.chapters.length ?? 0),
              0
            );
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => onSelectExamTrack(track.id)}
                className={`group rounded-2xl border p-4 text-left transition ${
                  selected
                    ? "border-primary/60 bg-primary/5 shadow-sm"
                    : "border-border bg-card hover:border-primary/30 hover:shadow-sm"
                }`}
                aria-pressed={selected}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={`text-sm font-black ${selected ? "text-primary" : "text-foreground"}`}>{track.shortLabel}</span>
                      {track.status === "active" ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" aria-hidden /> Available now
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
                          <Clock className="h-3 w-3" aria-hidden /> Coming soon
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-5 text-muted-foreground">{track.tagline}</p>
                  </div>
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition ${
                      selected ? "border-primary bg-primary text-primary-foreground" : "border-border text-transparent group-hover:border-primary/40"
                    }`}
                    aria-hidden
                  >
                    <CheckCircle2 className="h-3 w-3" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Continue reading ──────────────────────────────────────────── */}
      {lastBook && lastChapter ? (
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
            <div className="min-w-0">
              <p className="text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">Continue reading</p>
              <h2 className="mt-0.5 truncate text-base font-black">{lastChapter.syllabusTopic}</h2>
              <p className="mt-0.5 text-xs font-semibold text-muted-foreground">{lastBook.shortTitle} · Chapter {lastBook.chapters.findIndex((c) => c.id === lastChapter.id) + 1}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:flex-col sm:items-end">
            <div className="flex-1 sm:w-44">
              <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.12em] text-muted-foreground">
                <span>Library progress</span>
                <span>{readCount}/{academyLibraryStats.chapters}</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-violet-500 transition-all" style={{ width: `${overallProgress}%` }} />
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
            <span>{readCount} of {academyLibraryStats.chapters} chapters marked read ({overallProgress}%).</span>
            <button type="button" onClick={onResetProgress} className="inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1.5 font-bold transition hover:bg-muted">
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>
        )
      )}

      {/* ── PA / SA track — under construction panel ──────────────────── */}
      {comingSoon && (
        <div className="space-y-4">
          <div className="overflow-hidden rounded-[1.75rem] border border-amber-500/30 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-6 shadow-sm dark:from-amber-950/30 dark:via-orange-950/20 dark:to-yellow-950/10 sm:p-7">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-md">
                <HardHat className="h-6 w-6" aria-hidden />
              </span>
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.14em] text-amber-700 dark:text-amber-300">
                  <Clock className="h-3 w-3" aria-hidden /> Track under construction
                </div>
                <h2 className="mt-2.5 text-2xl font-black tracking-tight">{examTrack.title} — content building next</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                  {examTrack.description} The MTS · Postman · Mail Guard track is complete today — PA/SA chapters,
                  PYQ sets and typing-test guidance start right after it. Postal knowledge overlaps heavily between
                  the exams, so the books below already give you a real head start.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {examTrack.papers.flatMap((paper) => paper.groups.map((group) => (
                    <span key={`${paper.code}-${group.label}`} className="rounded-full border border-amber-500/30 bg-white/60 px-2.5 py-1 text-[10px] font-bold text-amber-800 dark:bg-card/60 dark:text-amber-200">
                      {group.label}{group.count ? ` · ${group.count}` : ""}
                    </span>
                  )))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onOpenSyllabus}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-foreground px-4 py-2.5 text-xs font-black text-background transition hover:opacity-90"
                  >
                    <ClipboardList className="h-3.5 w-3.5" /> View the PA/SA syllabus
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectExamTrack("mts-pm-mg")}
                    className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-black text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Study the complete MTS · PM · MG track
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Books that already teach PA/SA postal knowledge today */}
          <div className="space-y-2.5">
            <h3 className="px-1 text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
              Usable today — these books cover the PA/SA postal-knowledge portion
            </h3>
            {trackBooks.map((book) => {
              const stats = bookStats(book);
              const BookIcon = BOOK_ICONS[book.icon];
              return (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => onOpenBook(book)}
                  className="group flex w-full items-center gap-4 rounded-2xl border bg-card p-4 text-left shadow-sm transition hover:border-primary/40 hover:shadow-md"
                >
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${book.palette.gradient} text-white shadow-md`}>
                    <BookIcon className="h-6 w-6" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="truncate text-sm font-black">{book.title}</span>
                      <span className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-wider ${book.palette.chip}`}>{stats.chapters} chapters</span>
                    </span>
                    <span className="mt-0.5 block line-clamp-1 text-xs text-muted-foreground">{book.tagline}</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-black text-primary">
                    Open <ChevronRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Search (active track only) ─────────────────────────────────── */}
      {!comingSoon && (
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            placeholder="Search every chapter — try 'registration', 'beat', 'Sukanya', 'check-slip'…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-12 pl-10 text-sm"
            aria-label="Search chapters"
          />
        </div>
        {searching && (
          <div className="space-y-2">
            <p className="px-1 text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
              {hits.length} matching chapter{hits.length === 1 ? "" : "s"}
            </p>
            {hits.map(({ book, chapter, snippet }) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onOpenChapter(book, chapter)}
                className="flex w-full items-center gap-3 rounded-2xl border bg-card p-3.5 text-left shadow-sm transition hover:border-primary/40 hover:shadow-md"
              >
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${book.palette.gradient} text-[11px] font-black text-white shadow-sm`}>
                  {book.chapters.findIndex((c) => c.id === chapter.id) + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="truncate text-sm font-bold">{chapter.syllabusTopic}</span>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-wider ${book.palette.chip}`}>{book.shortTitle}</span>
                  </span>
                  <span className="mt-0.5 block truncate text-xs leading-5 text-muted-foreground">{snippet}</span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
              </button>
            ))}
            {hits.length === 0 && (
              <p className="rounded-2xl border border-dashed bg-muted/40 p-4 text-sm text-muted-foreground">
                No chapter matches “{query.trim()}”. Try a postal word — registration, parcel, beat, PPF, mail bag.
              </p>
            )}
          </div>
        )}
      </div>
      )}

      {/* ── The bookshelf — books of the selected exam track ──────────── */}
      {!comingSoon && !searching && (
        <div className="grid gap-4 md:grid-cols-2">
          {trackBooks.map((book) => {
            const stats = bookStats(book);
            const readInBook = book.chapters.filter((c) => readChapterIds.includes(c.id)).length;
            const BookIcon = BOOK_ICONS[book.icon];
            return (
              <button
                key={book.id}
                type="button"
                onClick={() => onOpenBook(book)}
                className="group overflow-hidden rounded-[1.75rem] border bg-card text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Cover */}
                <div className={`relative bg-gradient-to-br ${book.palette.gradient} p-5 text-white`}>
                  <div className="absolute -right-6 -top-8 select-none text-8xl font-black leading-none text-white/15" aria-hidden>
                    {String(stats.chapters).padStart(2, "0")}
                  </div>
                  <div className="relative flex items-center gap-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/30 bg-white/15 backdrop-blur-sm">
                      <BookIcon className="h-7 w-7" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-black uppercase tracking-[0.16em] text-white/85">{book.edition}</p>
                      <h2 className="mt-1 text-xl font-black leading-7 tracking-tight">{book.title}</h2>
                    </div>
                  </div>
                  <p className="relative mt-4 max-w-lg text-sm font-semibold italic leading-6 text-white/90">“{book.tagline}”</p>
                  <div className="relative mt-4 flex flex-wrap gap-1.5 text-[10px] font-black">
                    <span className="rounded-full border border-white/25 bg-white/15 px-2.5 py-1 backdrop-blur-sm">{stats.chapters} chapters</span>
                    <span className="rounded-full border border-white/25 bg-white/15 px-2.5 py-1 backdrop-blur-sm">{stats.rules} rules</span>
                    <span className="rounded-full border border-white/25 bg-white/15 px-2.5 py-1 backdrop-blur-sm">{stats.pyqs} PYQs</span>
                    <span className="rounded-full border border-white/25 bg-white/15 px-2.5 py-1 backdrop-blur-sm">{stats.minutes} min</span>
                  </div>
                </div>
                {/* Body */}
                <div className="space-y-3 p-5">
                  <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">{book.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {book.examPapers.map((paper) => (
                      <span key={paper} className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${book.palette.chip}`}>{paper}</span>
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.12em] text-muted-foreground">
                      <span>{readInBook > 0 ? "Your progress" : "Not started"}</span>
                      <span>{readInBook}/{stats.chapters}</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                      <div className={`h-full rounded-full bg-gradient-to-r ${book.palette.gradient} transition-all`} style={{ width: `${(readInBook / stats.chapters) * 100}%` }} />
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-black text-primary">
                    Open the book <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* ── Quick doors: syllabus + PYQ bank (active track) ────────────── */}
      {!comingSoon && !searching && (
        <div className="grid gap-4 md:grid-cols-2">
          <button
            type="button"
            onClick={onOpenSyllabus}
            className="group rounded-[1.75rem] border bg-card p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-slate-700 via-slate-600 to-slate-500 text-white shadow-md">
                <ClipboardList className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h2 className="text-lg font-black">Exam pattern &amp; syllabus</h2>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{examTrack.title} — {examTrack.papers.length === 1 ? "the single-paper pattern" : "all four papers"} with marks, duration and topic groups.</p>
              </div>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-black text-primary">Open the sheet <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </button>
          <button
            type="button"
            onClick={onOpenPyqBank}
            className="group rounded-[1.75rem] border bg-card p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 text-white shadow-md">
                <NotebookPen className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h2 className="text-lg font-black">PYQ bank</h2>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">Every past question from every chapter in one place — reveal answers with source explanations.</p>
              </div>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-black text-primary">Practise now <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </button>
        </div>
      )}

      {!searching && (
        <p className="px-1 text-[10px] leading-4 text-muted-foreground">
          All {academyLibraryStats.chapters} chapters are written from the Post Office Guide Part I, Postal Manual Volumes V, VI (Part III) and VII, and the POSB scheme rules — arranged
          as lessons, not raw clause dumps. You are studying the {examTrack.shortLabel} track{comingSoon ? " (chapters in building)" : ""}. Progress is saved on this device only.
        </p>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
      <p className="text-[10px] font-black uppercase tracking-[0.12em] text-white/75">{label}</p>
      <p className="mt-1 text-xl font-black">{value}</p>
    </div>
  );
}
