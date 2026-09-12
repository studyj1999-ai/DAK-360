"use client";

/**
 * Academy Workspace — the library-first study home.
 *
 * Views: library shelf → book index → chapter reader, plus the static
 * exam pattern sheet and the aggregated PYQ bank. All content is local
 * (src/data/academyLibrary.ts) so the Academy opens instantly — no
 * backend, no cold start, no loading screens.
 */

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { ArrowLeft, ClipboardList, NotebookPen, RotateCcw } from "lucide-react";
import type { AcademyChapter } from "@/data/academyChapters";
import {
  academyBooks,
  findBookOfChapter,
  getExamTrack,
  type AcademyBook,
  type ExamTrack,
  type ExamTrackId,
} from "@/data/academyLibrary";
import {
  getServerProgress,
  loadProgress,
  markRead,
  markUnread,
  resetProgress,
  setLastOpened,
  subscribeAcademyProgress,
} from "@/lib/academyProgress";
import AcademyBookIndex from "@/components/dakos/AcademyBookIndex";
import AcademyChapterReader from "@/components/dakos/AcademyChapterReader";
import AcademyLibraryShelf from "@/components/dakos/AcademyLibraryShelf";

type View = "library" | "book" | "chapter" | "syllabus" | "pyqbank";

const EXAM_TRACK_STORAGE_KEY = "dak360.academy.examTrack.v1";

/** Persisted exam-track choice (study pages are arranged exam-wise). */
function loadExamTrackId(): ExamTrackId {
  if (typeof window === "undefined") return "mts-pm-mg";
  try {
    const saved = window.localStorage.getItem(EXAM_TRACK_STORAGE_KEY);
    if (saved === "pa-sa") return "pa-sa";
  } catch {
    // Storage unavailable — default track.
  }
  return "mts-pm-mg";
}

function saveExamTrackId(id: ExamTrackId) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(EXAM_TRACK_STORAGE_KEY, id);
  } catch {
    // Private browsing — track choice just won't persist.
  }
}

export const academyWorkspaceLibraryDescription =
  "Study pages arranged exam-wise: pick your exam track — MTS / Postman / Mail Guard (complete today) or PA / SA (coming next) — then study four books built manual by manual from the Post Office Guide Part I, POSB scheme rules and Postal Manual Volumes V, VI (Part III) and VII. Every chapter opens instantly as a complete colorful lesson.";

export default function AcademyWorkspace({
  initialChapterId,
  initialView,
}: {
  /** Deep link from GlobalSearch — open this chapter's lesson directly. */
  initialChapterId?: string;
  /** Deep link from GlobalSearch — open a named view (PYQ bank / syllabus). */
  initialView?: "syllabus" | "pyqbank";
} = {}) {
  // Deep links arrive via a keyed remount (page.tsx switches the component
  // key per deep-link nonce), so the chapter is resolved once at mount —
  // no setState-in-effect, and no stale view when the link changes.
  const deepBook = initialChapterId ? findBookOfChapter(initialChapterId) : null;
  const deepChapter = deepBook?.chapters.find((candidate) => candidate.id === initialChapterId) ?? null;
  const [view, setView] = useState<View>(initialView ?? (deepChapter ? "chapter" : "library"));
  const [book, setBook] = useState<AcademyBook | null>(deepChapter ? deepBook : null);
  const [chapter, setChapter] = useState<AcademyChapter | null>(deepChapter);
  const [examTrackId, setExamTrackId] = useState<ExamTrackId>(() => loadExamTrackId());
  const progress = useSyncExternalStore(subscribeAcademyProgress, loadProgress, getServerProgress);

  // A deep-linked chapter becomes "Continue reading" on the shelf — pure
  // external-store update, no React state is set here. Mount-only by design:
  // deep links arrive through a keyed remount (see page.tsx).
  useEffect(() => {
    if (deepBook && deepChapter) setLastOpened(deepBook.id, deepChapter.id);
  }, []);

  const examTrack = getExamTrack(examTrackId);
  const trackBooks = useMemo(
    () =>
      examTrack.bookIds
        .map((id) => academyBooks.find((candidate) => candidate.id === id))
        .filter((candidate): candidate is AcademyBook => Boolean(candidate)),
    [examTrack]
  );

  function selectExamTrack(id: ExamTrackId) {
    setExamTrackId(id);
    saveExamTrackId(id);
    // Switching tracks always returns to that track's shelf view.
    setView("library");
    setBook(null);
    setChapter(null);
  }

  function openBook(nextBook: AcademyBook) {
    setBook(nextBook);
    setView("book");
    window.scrollTo({ top: 0 });
  }

  function openChapter(nextBook: AcademyBook, nextChapter: AcademyChapter) {
    setBook(nextBook);
    setChapter(nextChapter);
    setView("chapter");
    setLastOpened(nextBook.id, nextChapter.id);
  }

  function toggleRead() {
    if (!book || !chapter) return;
    if (progress.read.includes(chapter.id)) markUnread(chapter.id);
    else markRead(chapter.id, book.id);
  }

  const back = () => {
    if (view === "chapter") setView("book");
    else if (view === "book" || view === "syllabus" || view === "pyqbank") setView("library");
  };

  return (
    <section className="mx-auto max-w-6xl space-y-5 pb-8">
      {view !== "library" && (
        <button
          type="button"
          onClick={back}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {view === "chapter" ? "Back to the book" : view === "book" ? "All books" : view === "syllabus" ? "Library" : "Library"}
        </button>
      )}

      {view === "library" && (
        <AcademyLibraryShelf
          readChapterIds={progress.read}
          lastOpened={progress.last}
          examTrack={examTrack}
          trackBooks={trackBooks}
          onSelectExamTrack={selectExamTrack}
          onOpenBook={openBook}
          onOpenChapter={openChapter}
          onOpenSyllabus={() => setView("syllabus")}
          onOpenPyqBank={() => setView("pyqbank")}
          onResetProgress={resetProgress}
        />
      )}

      {view === "book" && book && (
        <AcademyBookIndex
          book={book}
          readChapterIds={progress.read}
          onBack={() => setView("library")}
          onOpenChapter={openChapter}
        />
      )}

      {view === "chapter" && book && chapter && (
        <AcademyChapterReader
          key={`${book.id}-${chapter.id}`}
          book={book}
          chapter={chapter}
          read={progress.read.includes(chapter.id)}
          onToggleRead={toggleRead}
          onBackToBook={() => setView("book")}
          onOpenChapter={openChapter}
        />
      )}

      {view === "syllabus" && <SyllabusSheet examTrack={examTrack} trackBookCount={trackBooks.length} />}
      {view === "pyqbank" && <PyqBank onOpenChapter={openChapter} />}
    </section>
  );
}

/* ── Exam pattern & syllabus (static sheet, per exam track) ──────────── */

function SyllabusSheet({ examTrack, trackBookCount }: { examTrack: ExamTrack; trackBookCount: number }) {
  const comingSoon = examTrack.status === "coming-soon";
  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-800 via-slate-700 to-slate-600 p-6 text-white shadow-xl sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em]">
              <ClipboardList className="h-3.5 w-3.5" /> Official exam pattern
            </div>
            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">{examTrack.title}</h1>
            <p className="mt-3 text-sm leading-6 text-slate-100/85">
              {comingSoon
                ? "The planned PA/SA paper pattern — the dedicated chapters for this track are being built after the MTS · Postman · Mail Guard track. The books already on the shelf cover a large share of Part A today."
                : "The complete four-paper pattern with marks, duration and topic groups. Every paper topic links back to a chapter in the library books — study the book, and the syllabus takes care of itself."}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:w-64">
            <SheetStat label="Papers" value={examTrack.papers.length} />
            <SheetStat label="Books" value={trackBookCount} />
          </div>
        </div>
      </div>

      {comingSoon && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-800 dark:text-amber-200">
          <ClipboardList className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <p className="leading-6">
            <span className="font-black">Track under construction.</span> The pattern below is real and researched, but the
            PA/SA chapter series, PYQ sets and typing-test guidance are still being written. Until then, the PO Guide, POSB
            and RMS books on the shelf already teach most of Part A — postal knowledge is shared across exams.
          </p>
        </div>
      )}

      <div className="grid gap-4">
        {examTrack.papers.map((paper, index) => (
          <article key={paper.code} className="relative overflow-hidden rounded-3xl border bg-card p-5 shadow-sm sm:p-6">
            <div className={`absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b ${index % 2 === 0 ? "from-slate-700 to-slate-500" : "from-rose-500 to-orange-400"}`} aria-hidden />
            <div className="ml-2 space-y-4 sm:ml-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em]">{paper.code.replace("_", " ")}</span>
                    <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold text-muted-foreground">{paper.audience}</span>
                  </div>
                  <h2 className="mt-2.5 text-xl font-black">{paper.title}</h2>
                </div>
                <div className="flex gap-2 text-[11px] font-bold text-muted-foreground">
                  <span className="rounded-lg border px-2.5 py-1.5">{paper.duration}</span>
                  <span className="rounded-lg border px-2.5 py-1.5">{paper.marks}</span>
                </div>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {paper.groups.map((group) => (
                  <div key={group.label} className="rounded-2xl border bg-background/60 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xs font-black uppercase tracking-[0.08em]">{group.label}</h3>
                      {group.count && (
                        <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[9px] font-black text-muted-foreground">{group.count}</span>
                      )}
                    </div>
                    <ul className="mt-2.5 space-y-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-2 text-xs leading-5 text-muted-foreground">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function SheetStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
      <p className="text-[10px] font-black uppercase tracking-[0.12em] text-white/75">{label}</p>
      <p className="mt-1 text-xl font-black">{value}</p>
    </div>
  );
}

/* ── PYQ bank — every chapter's PYQs in one place ─────────────────────── */

function PyqBank({ onOpenChapter }: { onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void }) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [examFilter, setExamFilter] = useState<string>("ALL");

  const allFilters = useMemo(() => {
    const codes = new Set<string>();
    for (const book of academyBooks) for (const chapter of book.chapters) codes.add(chapter.examCode);
    return ["ALL", ...Array.from(codes).sort()];
  }, []);

  const groups = useMemo(() => {
    return academyBooks
      .map((book) => ({
        book,
        questions: book.chapters.flatMap((chapter) =>
          chapter.pyqs.map((pyq, i) => ({ key: `${chapter.id}-${i}`, chapter, pyq }))
        ),
      }))
      .map((group) => ({
        ...group,
        questions: group.questions.filter((entry) => examFilter === "ALL" || entry.chapter.examCode === examFilter),
      }))
      .filter((group) => group.questions.length > 0);
  }, [examFilter]);

  const totalQuestions = groups.reduce((sum, g) => sum + g.questions.length, 0);

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 p-6 text-white shadow-xl sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em]">
              <NotebookPen className="h-3.5 w-3.5" /> Question bank
            </div>
            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Every PYQ, one place</h1>
            <p className="mt-3 text-sm leading-6 text-emerald-50/85">
              All past questions from every chapter, grouped by book. Reveal the answer and its source explanation, or
              jump straight to the chapter that teaches it.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:w-56">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
              <p className="text-[10px] font-black uppercase tracking-[0.12em] text-emerald-50/75">Questions</p>
              <p className="mt-1 text-xl font-black">{totalQuestions}</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
              <p className="text-[10px] font-black uppercase tracking-[0.12em] text-emerald-50/75">Books</p>
              <p className="mt-1 text-xl font-black">{groups.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 px-1">
        <span className="text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">Exam</span>
        {allFilters.map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => setExamFilter(code)}
            className={`rounded-full px-3 py-1.5 text-[11px] font-black transition ${
              examFilter === code ? "bg-foreground text-background" : "border bg-card text-muted-foreground hover:border-primary/40"
            }`}
          >
            {code === "ALL" ? "All" : code.replace("_", " ")}
          </button>
        ))}
      </div>

      {groups.map(({ book, questions }) => (
        <div key={book.id} className="space-y-2.5">
          <div className="flex items-center gap-2 px-1">
            <span className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.12em] ${book.palette.chip}`}>{book.shortTitle}</span>
            <h2 className="text-sm font-black">{book.title}</h2>
            <span className="text-[10px] font-bold text-muted-foreground">{questions.length} Qs</span>
          </div>
          {questions.map(({ key, chapter, pyq }) => {
            const open = !!revealed[key];
            return (
              <div key={key} className="rounded-2xl border bg-card p-4 shadow-sm sm:p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">PYQ {pyq.year}</span>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-muted-foreground">{pyq.examCode.replace("_", " ")}</span>
                  <button
                    type="button"
                    onClick={() => onOpenChapter(book, chapter)}
                    className="ml-auto inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[10px] font-black text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                  >
                    Open chapter <ArrowLeft className="h-3 w-3 rotate-180" aria-hidden />
                  </button>
                </div>
                <p className="mt-2.5 text-sm font-bold leading-7">{pyq.question}</p>
                <button
                  type="button"
                  onClick={() => setRevealed((state) => ({ ...state, [key]: !state[key] }))}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-black transition hover:bg-muted"
                >
                  {open ? "Hide answer" : "Reveal answer"}
                </button>
                {open && (
                  <div className="mt-3 space-y-2 rounded-xl bg-muted/40 p-3.5">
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
            );
          })}
        </div>
      ))}

      {totalQuestions === 0 && (
        <div className="flex items-center gap-2 rounded-2xl border border-dashed bg-muted/40 p-5 text-sm text-muted-foreground">
          <RotateCcw className="h-4 w-4" aria-hidden /> No questions for this exam filter — switch back to All.
        </div>
      )}
    </div>
  );
}
