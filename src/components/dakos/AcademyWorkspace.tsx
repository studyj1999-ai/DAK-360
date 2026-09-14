"use client";

/**
 * Academy Workspace — the exam-first study home.
 *
 * Clicking Academy opens the exam picker first; each exam then shows
 * exactly three things: its Study Materials (chapters arranged paper by
 * paper, grouped by manual), its Syllabus sheet and its PYQ bank. All
 * content is local (src/data/academyLibrary.ts) so the Academy opens
 * instantly — no backend, no cold start, no loading screens.
 */

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { ArrowLeft, ClipboardList, NotebookPen, RotateCcw } from "lucide-react";
import type { AcademyChapter } from "@/data/academyChapters";
import {
  academyBooks,
  examTracks,
  findBookOfChapter,
  getExamTrack,
  owningTrackOf,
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
import AcademyChapterReader from "@/components/dakos/AcademyChapterReader";
import AcademyExamHome from "@/components/dakos/AcademyExamHome";
import AcademyExamPicker from "@/components/dakos/AcademyExamPicker";

type View = "exams" | "exam" | "chapter" | "syllabus" | "pyqbank";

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
  "Study pages arranged exam-wise: the Academy opens on the exam picker — MTS / Postman / Mail Guard (complete today) or PA / SA (coming next — its study materials are not added yet, and nothing is borrowed from another exam). Each exam shows its own study materials arranged paper by paper from the Post Office Guide Part I, POSB scheme rules and Postal Manual Volumes V, VI (Part III) and VII, plus its syllabus and PYQ bank. Every chapter opens instantly as a complete colorful lesson.";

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
  const [view, setView] = useState<View>(initialView ?? (deepChapter ? "chapter" : "exams"));
  const [chapter, setChapter] = useState<AcademyChapter | null>(deepChapter);
  const [examTrackId, setExamTrackId] = useState<ExamTrackId>(() => {
    const loaded = loadExamTrackId();
    // A deep-linked chapter belongs to the track whose shelf carries its
    // book — never display a chapter under a track that does not own it
    // (the PA/SA track owns nothing yet).
    if (deepBook && !getExamTrack(loaded).bookIds.includes(deepBook.id)) {
      const owner = owningTrackOf(deepBook.id);
      if (owner) {
        saveExamTrackId(owner.id);
        return owner.id;
      }
    }
    return loaded;
  });
  const progress = useSyncExternalStore(subscribeAcademyProgress, loadProgress, getServerProgress);

  // A deep-linked chapter becomes "Continue reading" on the exam home — pure
  // external-store update, no React state is set here. Mount-only by design:
  // deep links arrive through a keyed remount (see page.tsx).
  useEffect(() => {
    if (deepBook && deepChapter) setLastOpened(deepBook.id, deepChapter.id);
  }, []);

  const examTrack = getExamTrack(examTrackId);

  function selectExam(id: ExamTrackId) {
    setExamTrackId(id);
    saveExamTrackId(id);
    setView("exam");
    setChapter(null);
    window.scrollTo({ top: 0 });
  }

  function openChapter(book: AcademyBook, nextChapter: AcademyChapter) {
    // Chapters open under the track that owns their book — the PA/SA track
    // carries no materials, so nothing ever renders as its study page.
    if (!getExamTrack(examTrackId).bookIds.includes(book.id)) {
      const owner = owningTrackOf(book.id);
      if (owner) {
        setExamTrackId(owner.id);
        saveExamTrackId(owner.id);
      }
    }
    setChapter(nextChapter);
    setView("chapter");
    setLastOpened(book.id, nextChapter.id);
  }

  function toggleRead() {
    const book = chapter ? findBookOfChapter(chapter.id) : null;
    if (!book || !chapter) return;
    if (progress.read.includes(chapter.id)) markUnread(chapter.id);
    else markRead(chapter.id, book.id);
  }

  const back = () => {
    if (view === "chapter" || view === "syllabus" || view === "pyqbank") setView("exam");
    else if (view === "exam") setView("exams");
    window.scrollTo({ top: 0 });
  };

  const backLabel =
    view === "chapter" ? (chapter ? `${examTrack.shortLabel} materials` : "Exam") : view === "exam" ? "All exams" : "Exam";

  return (
    <section className="mx-auto max-w-6xl space-y-5 pb-8">
      {view !== "exams" && (
        <button
          type="button"
          onClick={back}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {backLabel}
        </button>
      )}

      {view === "exams" && (
        <AcademyExamPicker
          examTracks={examTracks}
          selectedTrackId={examTrackId}
          lastStudiedTrackId={examTrackId}
          onSelectExam={selectExam}
        />
      )}

      {view === "exam" && (
        <AcademyExamHome
          examTrack={examTrack}
          readChapterIds={progress.read}
          lastOpened={progress.last}
          onBackToExams={() => {
            setView("exams");
            window.scrollTo({ top: 0 });
          }}
          onOpenSyllabus={() => setView("syllabus")}
          onOpenPyqBank={() => setView("pyqbank")}
          onOpenChapter={openChapter}
          onResetProgress={resetProgress}
        />
      )}

      {view === "chapter" && chapter && (
        <AcademyChapterReader
          key={chapter.id}
          book={findBookOfChapter(chapter.id)!}
          chapter={chapter}
          examTrack={examTrack}
          read={progress.read.includes(chapter.id)}
          onToggleRead={toggleRead}
          onBackToMaterials={() => {
            setView("exam");
            window.scrollTo({ top: 0 });
          }}
          onOpenChapter={openChapter}
        />
      )}

      {view === "syllabus" && <SyllabusSheet examTrack={examTrack} />}
      {view === "pyqbank" && <PyqBank examTrack={examTrack} onOpenChapter={openChapter} />}
    </section>
  );
}

/* ── Exam pattern & syllabus (static sheet, per exam track) ──────────── */

function SyllabusSheet({ examTrack }: { examTrack: ExamTrack }) {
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
                ? "The planned PA/SA paper pattern — researched and real. The study materials for this track have not been added yet; nothing from another exam's shelf is shown inside it."
                : "The complete four-paper pattern with marks, duration and topic groups. Every paper topic links back to a chapter in the study materials — study the lessons, and the syllabus takes care of itself."}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:w-64">
            <SheetStat label="Papers" value={String(examTrack.papers.length)} />
            <SheetStat
              label="Chapters"
              value={comingSoon ? "Not added" : String(examTrack.bookIds.reduce((sum, id) => sum + (academyBooks.find((b) => b.id === id)?.chapters.length ?? 0), 0))}
            />
          </div>
        </div>
      </div>

      {comingSoon && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-800 dark:text-amber-200">
          <ClipboardList className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <p className="leading-6">
            <span className="font-black">Study materials not added yet.</span> The pattern below is real and researched, but
            the PA/SA chapter series, PYQ sets and typing-test guidance have not been written. This track shows no chapters
            and borrows nothing from the MTS · Postman · Mail Guard shelf — study that complete track from the exam picker
            until the PA/SA series lands.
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

function SheetStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
      <p className="text-[10px] font-black uppercase tracking-[0.12em] text-white/75">{label}</p>
      <p className="mt-1 text-xl font-black">{value}</p>
    </div>
  );
}

/* ── PYQ bank — this exam's past questions in one place ───────────────── */

function PyqBank({ examTrack, onOpenChapter }: { examTrack: ExamTrack; onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void }) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  // Only this exam's books and PYQ exam codes — the bank is exam-wise.
  const trackBooks = examTrack.bookIds
    .map((id) => academyBooks.find((candidate) => candidate.id === id))
    .filter((candidate): candidate is AcademyBook => Boolean(candidate));

  const groups = useMemo(
    () =>
      trackBooks
        .map((book) => ({
          book,
          questions: book.chapters
            .flatMap((chapter) => chapter.pyqs.map((pyq, i) => ({ key: `${chapter.id}-${i}`, chapter, pyq })))
            .filter((entry) => examTrack.pyqExamCodes.includes(entry.chapter.examCode)),
        }))
        .filter((group) => group.questions.length > 0),
    [trackBooks, examTrack]
  );

  const totalQuestions = groups.reduce((sum, g) => sum + g.questions.length, 0);

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 p-6 text-white shadow-xl sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em]">
              <NotebookPen className="h-3.5 w-3.5" /> Question bank
            </div>
            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">{examTrack.shortLabel} — PYQ practice</h1>
            <p className="mt-3 text-sm leading-6 text-emerald-50/85">
              The past questions of this exam, grouped by manual. Reveal the answer and its source explanation, or jump
              straight to the lesson that teaches it.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:w-56">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
              <p className="text-[10px] font-black uppercase tracking-[0.12em] text-emerald-50/75">Questions</p>
              <p className="mt-1 text-xl font-black">{totalQuestions}</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
              <p className="text-[10px] font-black uppercase tracking-[0.12em] text-emerald-50/75">Manuals</p>
              <p className="mt-1 text-xl font-black">{groups.length}</p>
            </div>
          </div>
        </div>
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
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-muted-foreground">{chapter.paper}</span>
                  <button
                    type="button"
                    onClick={() => onOpenChapter(book, chapter)}
                    className="ml-auto inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[10px] font-black text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                  >
                    Open lesson <ArrowLeft className="h-3 w-3 rotate-180" aria-hidden />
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
          <RotateCcw className="h-4 w-4" aria-hidden /> This exam's PYQ sets arrive with its dedicated chapter series.
        </div>
      )}
    </div>
  );
}
