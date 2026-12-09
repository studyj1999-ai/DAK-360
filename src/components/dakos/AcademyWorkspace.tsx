/* 🔓 DESIGN LOCK LIFTED (7 Dec 2026, owner instruction): the UI freeze is over — content may be merged, de-duplicated and arranged per syllabus for the single-layer study material. Keep the established visual language; restyle nothing for its own sake. */
"use client";

/**
 * Academy Workspace — the exam-first study home.
 *
 * Clicking Academy opens the exam picker first; each exam then opens
 * its own hub of five doors — Study Materials (the syllabus-ordered
 * chapter list), the Syllabus sheet, Video classes, the PYQ bank and
 * the GK & Maths notes. All content is local
 * (src/data/academyLibrary.ts) so the Academy opens instantly — no
 * backend, no cold start, no loading screens.
 */

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { ArrowLeft, NotebookPen, RotateCcw } from "lucide-react";
import BackBar from "./BackBar";
import type { AcademyChapter } from "@/data/academyChapters";
import {
  academyBooks,
  findShelfChapter,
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
import { studyPathStats } from "@/data/academyStudyPath";
import {
  getServerGkMathsProgress,
  loadGkMathsProgress,
  subscribeGkMathsProgress,
} from "@/lib/gkMathsProgress";
import AcademyChapterReader from "@/components/dakos/AcademyChapterReader";
import AcademyExamHome from "@/components/dakos/AcademyExamHome";
import AcademyExamPicker from "@/components/dakos/AcademyExamPicker";
import AcademyGkMathsNotes from "@/components/dakos/AcademyGkMathsNotes";
import AcademyStudyPath from "@/components/dakos/AcademyStudyPath";
import AcademySyllabusSheet from "@/components/dakos/AcademySyllabusSheet";
import AcademyVideoClasses from "@/components/dakos/AcademyVideoClasses";

type View = "exams" | "exam" | "chapter" | "syllabus" | "pyqbank" | "videoclasses" | "gkmaths" | "path";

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
  "Study pages arranged exam-wise: the Academy opens on the exam picker — MTS / Postman / Mail Guard (complete today) or PA / SA (its postal-knowledge LDCE syllabus is in with a study note and a YouTube class for every postal topic; its chapter series is being added gradually, and nothing is borrowed from another exam). Each exam opens on its own hub of five doors — Study Materials (the syllabus-ordered chapter list, shown once), the Syllabus sheet, Video classes, the PYQ bank and the GK & Maths notes. Every chapter opens instantly as a complete colorful lesson.";

export default function AcademyWorkspace({
  initialChapterId,
  initialView,
  onBack,
}: {
  /** Deep link from GlobalSearch — open this chapter's lesson directly. */
  initialChapterId?: string;
  /** Deep link from GlobalSearch — open a named view (PYQ bank / syllabus / video classes). */
  initialView?: "syllabus" | "pyqbank" | "videoclasses";
  /** Back to the dashboard — the shelf-level back row (owner request 6 Nov). */
  onBack?: () => void;
} = {}) {
  // Deep links arrive via a keyed remount (page.tsx switches the component
  // key per deep-link nonce), so the chapter is resolved once at mount —
  // no setState-in-effect, and no stale view when the link changes.
  const deepBook = initialChapterId ? findBookOfChapter(initialChapterId) : null;
  const deepChapter = initialChapterId && deepBook ? findShelfChapter(initialChapterId) : null;
  const [view, setView] = useState<View>(initialView ?? (deepChapter ? "chapter" : "exams"));
  const [viewHistory, setViewHistory] = useState<View[]>([]);
  const [chapter, setChapter] = useState<AcademyChapter | null>(deepChapter);
  // Deep-linked GK & Maths topic from the syllabus study path — rendered
  // through a keyed remount so the notes open exactly on that topic.
  const [gkMathsTopicId, setGkMathsTopicId] = useState<string | null>(null);

  function pushView(nextView: View) {
    setViewHistory((prev) => [...prev, view]);
    setView(nextView);
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  }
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
  // Part B quick-note progress — feeds the syllabus study path.
  const gkMathsProgress = useSyncExternalStore(
    subscribeGkMathsProgress,
    loadGkMathsProgress,
    getServerGkMathsProgress
  );
  // Whole-path progress (chapters + quick notes) for the exam-home banner.
  const pathStats = useMemo(
    () => studyPathStats(progress.read, gkMathsProgress.read),
    [progress.read, gkMathsProgress.read]
  );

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
    pushView("exam");
    setChapter(null);
  }

  function openChapter(book: AcademyBook, nextChapter: AcademyChapter) {
    if (!getExamTrack(examTrackId).bookIds.includes(book.id)) {
      const owner = owningTrackOf(book.id);
      if (owner) {
        setExamTrackId(owner.id);
        saveExamTrackId(owner.id);
      }
    }
    setChapter(nextChapter);
    pushView("chapter");
    setLastOpened(book.id, nextChapter.id);
  }

  /** Open the GK & Maths notes straight on one topic (study-path deep link). */
  function openGkMathsTopic(topicId: string) {
    setGkMathsTopicId(topicId);
    pushView("gkmaths");
  }

  function toggleRead() {
    const book = chapter ? findBookOfChapter(chapter.id) : null;
    if (!book || !chapter) return;
    if (progress.read.includes(chapter.id)) markUnread(chapter.id);
    else markRead(chapter.id, book.id);
  }

  const back = () => {
    if (viewHistory.length > 0) {
      const prev = viewHistory[viewHistory.length - 1];
      setViewHistory((h) => h.slice(0, -1));
      setView(prev);
    } else {
      if (view === "chapter" || view === "syllabus" || view === "pyqbank" || view === "videoclasses" || view === "gkmaths" || view === "path") {
        setView("exam");
      } else if (view === "exam") {
        setView("exams");
      } else if (onBack) {
        onBack();
      }
    }
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  };

  const prevView = viewHistory.length > 0 ? viewHistory[viewHistory.length - 1] : null;
  const backLabel =
    prevView === "exams"
      ? "All exams"
      : view === "chapter"
      ? (chapter ? `${examTrack.shortLabel} materials` : "Exam")
      : view === "exam"
      ? "All exams"
      : "Exam home";

  return (
    <div className="min-w-0 max-w-full">
      {/* Sticky back row — pinned to the top of the scroll area so the way
          back stays one tap away even deep inside a long sheet. At the exam
          shelf (top level) the row leads to the dashboard — the same named
          row every feature uses, never an icon in the main bar. Chapter
          lessons are excluded: the reader carries its own sticky reading bar
          with the same back road. */}
      {view === "chapter" ? null : view === "exams" ? (
        onBack && <BackBar onBack={onBack} label="Dashboard" />
      ) : (
        <BackBar onBack={back} label={backLabel} />
      )}

      <section className="mx-auto max-w-6xl space-y-5 pb-8">
      {view === "exams" && (
        <AcademyExamPicker
          examTracks={examTracks}
          selectedTrackId={examTrackId}
          lastStudiedTrackId={examTrackId}
          onSelectExam={selectExam}
          onOpenSyllabus={(id) => {
            setExamTrackId(id);
            saveExamTrackId(id);
            pushView("syllabus");
          }}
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
          onOpenSyllabus={() => pushView("syllabus")}
          onOpenPyqBank={() => pushView("pyqbank")}
          onOpenVideoClasses={() => pushView("videoclasses")}
          onOpenGkMaths={() => pushView("gkmaths")}
          onOpenPath={() => pushView("path")}
          pathDone={pathStats.done}
          pathTotal={pathStats.total}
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

      {view === "syllabus" && <AcademySyllabusSheet examTrack={examTrack} onOpenChapter={openChapter} />}
      {view === "pyqbank" && <PyqBank examTrack={examTrack} onOpenChapter={openChapter} />}
      {view === "videoclasses" && <AcademyVideoClasses examTrack={examTrack} onOpenChapter={openChapter} />}
      {view === "gkmaths" && (
        <AcademyGkMathsNotes
          key={gkMathsTopicId ?? "gkmaths"}
          initialTopicId={gkMathsTopicId ?? undefined}
        />
      )}
      {view === "path" && (
        <AcademyStudyPath
          examTrack={examTrack}
          readChapterIds={progress.read}
          readGkMathsTopicIds={gkMathsProgress.read}
          onOpenChapter={openChapter}
          onOpenGkMathsTopic={openGkMathsTopic}
          onOpenSyllabus={() => pushView("syllabus")}
        />
      )}
      </section>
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
