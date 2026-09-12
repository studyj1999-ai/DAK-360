"use client";

/**
 * Academy Book Index — one manual opened as a book.
 *
 * A gradient cover banner with the book's study stats, a "what you will
 * learn" strip, and the properly-ordered chapter list with read state,
 * rule/PYQ counts and reading time for every chapter.
 */

import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock3,
  NotebookPen,
  PiggyBank,
  Scale,
  Train,
  Footprints,
} from "lucide-react";
import type { AcademyChapter } from "@/data/academyChapters";
import { bookStats, chapterReadingMinutes, type AcademyBook } from "@/data/academyLibrary";

const BOOK_ICONS = { guide: BookOpen, savings: PiggyBank, rail: Train, postman: Footprints } as const;

export default function AcademyBookIndex({
  book,
  readChapterIds,
  onBack,
  onOpenChapter,
}: {
  book: AcademyBook;
  readChapterIds: string[];
  onBack: () => void;
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
}) {
  const stats = bookStats(book);
  const readInBook = book.chapters.filter((c) => readChapterIds.includes(c.id)).length;
  const BookIcon = BOOK_ICONS[book.icon];

  return (
    <div className="space-y-5">
      {/* ── Cover banner ──────────────────────────────────────────────── */}
      <div className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${book.palette.gradient} p-6 text-white shadow-xl sm:p-8`}>
        <div className="absolute -right-10 -top-14 select-none text-[10rem] font-black leading-none text-white/10 sm:text-[13rem]" aria-hidden>
          {String(stats.chapters).padStart(2, "0")}
        </div>
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] backdrop-blur-sm transition hover:bg-white/25"
            >
              ← All books
            </button>
            <div className="mt-4 flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/30 bg-white/15 backdrop-blur-sm">
                <BookIcon className="h-6 w-6" aria-hidden />
              </span>
              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-white/85">{book.edition}</p>
            </div>
            <h1 className="mt-3 text-2xl font-black leading-tight tracking-tight sm:text-4xl">{book.title}</h1>
            <p className="mt-2 text-sm font-semibold italic text-white/90">“{book.tagline}”</p>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/85">{book.description}</p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:w-64 lg:shrink-0">
            <CoverStat label="Chapters" value={stats.chapters} />
            <CoverStat label="Key rules" value={stats.rules} />
            <CoverStat label="PYQs" value={stats.pyqs} />
            <CoverStat label="Study time" value={`${stats.minutes}m`} />
          </div>
        </div>
        <div className="relative mt-6">
          <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.12em] text-white/85">
            <span>Your progress</span>
            <span>{readInBook}/{stats.chapters} read</span>
          </div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-white transition-all" style={{ width: `${(readInBook / stats.chapters) * 100}%` }} />
          </div>
        </div>
      </div>

      {/* ── What you will learn ───────────────────────────────────────── */}
      <div className={`rounded-[1.5rem] border bg-gradient-to-br ${book.palette.softBanner} p-5 sm:p-6`}>
        <p className="text-[10px] font-black uppercase tracking-[0.16em] text-muted-foreground">What you will learn</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {book.chapters.map((chapter) => (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onOpenChapter(book, chapter)}
              className={`rounded-full border border-border/70 bg-card px-3 py-1.5 text-xs font-bold shadow-sm transition hover:border-primary/40 hover:shadow ${readChapterIds.includes(chapter.id) ? "line-through opacity-60" : ""}`}
            >
              {chapter.syllabusTopic}
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {book.examPapers.map((paper) => (
            <span key={paper} className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${book.palette.chip}`}>{paper}</span>
          ))}
        </div>
      </div>

      {/* ── Chapter list ──────────────────────────────────────────────── */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 px-1">
          <BookOpen className="h-4 w-4 text-primary" aria-hidden />
          <h2 className="text-sm font-black uppercase tracking-[0.12em]">Contents — read in order</h2>
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wider ${book.palette.chip}`}>{stats.chapters} chapters</span>
        </div>
        {book.chapters.map((chapter, index) => {
          const isRead = readChapterIds.includes(chapter.id);
          const minutes = chapterReadingMinutes(chapter);
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onOpenChapter(book, chapter)}
              className={`group flex w-full items-center gap-4 rounded-2xl border bg-card p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5 ${isRead ? "opacity-80" : ""} border-l-4 ${book.palette.edge}`}
            >
              <span className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-sm font-black ${isRead ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300" : `bg-gradient-to-br ${book.palette.gradient} text-white shadow-md`}`}>
                {isRead ? <CheckCircle2 className="h-5 w-5" aria-hidden /> : String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-black uppercase tracking-[0.12em] text-muted-foreground">
                  Chapter {index + 1} · {chapter.examCode.replace("_", " ")} · {chapter.paper}
                </span>
                <span className={`mt-0.5 block text-[15px] font-bold leading-6 ${isRead ? "line-through decoration-1 opacity-70" : ""}`}>
                  {chapter.syllabusTopic}
                </span>
                <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Scale className="h-3 w-3" aria-hidden /> {chapter.importantRules.length} rules</span>
                  <span className="inline-flex items-center gap-1"><NotebookPen className="h-3 w-3" aria-hidden /> {chapter.pyqs.length} PYQs</span>
                  <span className="inline-flex items-center gap-1"><Clock3 className="h-3 w-3" aria-hidden /> {minutes} min</span>
                </span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" aria-hidden />
            </button>
          );
        })}
      </div>

      <p className="px-1 text-[10px] leading-4 text-muted-foreground">
        Source: {book.title} ({book.edition}). Chapters are arranged in the order the manual itself teaches the subject — each one opens as a complete lesson with its own rules, exam focus and revision.
      </p>
    </div>
  );
}

function CoverStat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
      <p className="text-[10px] font-black uppercase tracking-[0.12em] text-white/75">{label}</p>
      <p className="mt-1 text-xl font-black">{value}</p>
    </div>
  );
}
