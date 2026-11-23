"use client";

/**
 * Academy Chapter Reader — the paginated study experience.
 *
 * One chapter, read as a book: the material is split into numbered
 * pages (start → real example → the chain → diagrams → the chapter →
 * official volumes → the book's rules → exam focus → PYQs → revise &
 * finish), each page carrying NEW material — nothing is ever repeated
 * from an earlier page. A fixed bottom bar gives proper Previous /
 * Next buttons (keyboard arrows work too) with the page counter and a
 * thin progress line; the last page's Next becomes the Next chapter
 * button. Page 1 alone carries the gradient hero and the glance stats,
 * so every later page is pure reading. Long lists paginate themselves:
 * rules 3 per page, PYQs 3 per page, dictionary entries 8 per page.
 */

import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Compass,
  GraduationCap,
  Lightbulb,
  ListChecks,
  ListOrdered,
  MapPin,
  NotebookPen,
  Scale,
  Sparkles,
  Timer,
} from "lucide-react";
import type { AcademyChapter } from "@/data/academyChapters";
import { VOL5_SOURCE, type Vol5Definition } from "@/data/academyVol5Definitions";
import {
  alsoAskedIn,
  chapterReadingMinutes,
  nextChapterInTrack,
  previousChapterInTrack,
  type AcademyBook,
  type ExamTrack,
} from "@/data/academyLibrary";
import { getChapterVisualPack } from "@/data/academyDiagrams";
import { getStudyPack } from "@/data/academyStudyPacks";
import {
  ChapterDiagramBoard,
  OfficialVolumesBlock,
} from "@/components/dakos/infographics/ChapterDiagrams";
import { StatTile } from "@/components/dakos/infographics/InfographicKit";

/* ── Rule-card tone cycle — simple and professional ───────────────────
   Three muted tones (warm amber / cool teal / soft rose) rotate slowly
   through the rule list: enough colour to keep a long chapter scannable,
   calm enough to read like a printed book. The verbatim book text
   inside each card is split on blank lines — every sub-clause /
   proviso / Note becomes its own indented block with clear spacing
   between them. */

const RULE_TINTS = [
  {
    edge: "border-amber-200/80 dark:border-amber-900/50",
    head: "border-amber-100 bg-amber-50/60 dark:border-amber-900/40 dark:bg-amber-950/25",
    label: "text-amber-800 dark:text-amber-200",
    chip: "bg-amber-500 dark:bg-amber-600",
    quote: "border-amber-300/90 dark:border-amber-800",
  },
  {
    edge: "border-teal-200/80 dark:border-teal-900/50",
    head: "border-teal-100 bg-teal-50/60 dark:border-teal-900/40 dark:bg-teal-950/25",
    label: "text-teal-800 dark:text-teal-200",
    chip: "bg-teal-600 dark:bg-teal-700",
    quote: "border-teal-300/90 dark:border-teal-800",
  },
  {
    edge: "border-rose-200/80 dark:border-rose-900/50",
    head: "border-rose-100 bg-rose-50/60 dark:border-rose-900/40 dark:bg-rose-950/25",
    label: "text-rose-800 dark:text-rose-200",
    chip: "bg-rose-500 dark:bg-rose-600",
    quote: "border-rose-300/90 dark:border-rose-800",
  },
] as const;

/* ── Dictionary card tones — matching the rule cycle ────────────────── */

const DEF_TINTS = [
  { chip: "bg-amber-500 dark:bg-amber-600", card: "bg-amber-50/60 dark:bg-amber-950/25", edge: "border-amber-200/90 dark:border-amber-900/50", term: "text-amber-900 dark:text-amber-100", label: "text-amber-700 dark:text-amber-300", line: "border-l-amber-400 dark:border-l-amber-700", sub: "bg-amber-100/50 dark:bg-amber-950/40" },
  { chip: "bg-teal-600 dark:bg-teal-700", card: "bg-teal-50/60 dark:bg-teal-950/25", edge: "border-teal-200/90 dark:border-teal-900/50", term: "text-teal-900 dark:text-teal-100", label: "text-teal-700 dark:text-teal-300", line: "border-l-teal-400 dark:border-l-teal-700", sub: "bg-teal-100/50 dark:bg-teal-950/40" },
  { chip: "bg-rose-500 dark:bg-rose-600", card: "bg-rose-50/60 dark:bg-rose-950/25", edge: "border-rose-200/90 dark:border-rose-900/50", term: "text-rose-900 dark:text-rose-100", label: "text-rose-700 dark:text-rose-300", line: "border-l-rose-400 dark:border-l-rose-700", sub: "bg-rose-100/50 dark:bg-rose-950/40" },
] as const;

/* ── The page model ────────────────────────────────────────────────────
   Every page renders material that appears exactly once in the chapter:
   start / example / workflow / diagrams / deep dive / official volumes /
   rules (3 per page) / dictionary (8 per page) / exam focus / PYQs
   (3 per page) / final revise page. */

type PageKind =
  | "start"
  | "example"
  | "workflow"
  | "diagrams"
  | "deep"
  | "volumes"
  | "rules"
  | "dictionary"
  | "exam"
  | "pyq"
  | "final";

interface ReaderPage {
  kind: PageKind;
  /** Short label shown in the sidebar and the bottom bar. */
  label: string;
  /** Slice start (inclusive) for chunked lists. */
  from: number;
  /** Slice end (exclusive) for chunked lists. */
  to: number;
}

const RULES_PER_PAGE = 3;
const PYQS_PER_PAGE = 3;
const DEFS_PER_PAGE = 8;

function chunkLabel(base: string, from: number, to: number, total: number): string {
  return total > 1 ? `${base} ${from + 1}–${to} of ${total}` : base;
}

function SectionHeading({
  index,
  label,
  icon: Icon,
}: {
  index: number;
  label: string;
  icon: typeof Timer;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-primary/10 text-[11px] font-black text-primary">
        {String(index).padStart(2, "0")}
      </span>
      <h2 className="text-xs font-black uppercase tracking-[0.16em] sm:text-sm">{label}</h2>
      <span className="h-px flex-1 bg-border" aria-hidden />
      <Icon className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
    </div>
  );
}

export default function AcademyChapterReader({
  book,
  chapter,
  examTrack,
  read,
  onToggleRead,
  onBackToMaterials,
  onOpenChapter,
}: {
  book: AcademyBook;
  chapter: AcademyChapter;
  /** The exam this chapter is being studied for — scopes prev/next so
   *  reading never drifts into another exam's material. */
  examTrack: ExamTrack;
  read: boolean;
  onToggleRead: () => void;
  onBackToMaterials: () => void;
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
}) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [page, setPage] = useState(0);

  // Premium upgrade layers: the visual pack (infographic diagrams +
  // official data) and the study pack (official-volume extracts, tables,
  // extra rules and extra PYQs) enrich this chapter's lesson.
  const visualPack = getChapterVisualPack(chapter.id);
  const studyPack = getStudyPack(chapter.id);

  // Dictionary chapters (ch-34): the verbatim rule cards ARE the chapter.
  const dictionary: Vol5Definition[] = chapter.vol5Definitions ?? [];
  const hasDictionary = dictionary.length > 0;
  const showVolumes = !hasDictionary && !!studyPack && (studyPack.officialExtracts.length > 0 || studyPack.officialTables.length > 0);

  const rules = useMemo(
    () => [...(chapter.importantRules ?? []), ...(studyPack?.extraRules ?? [])],
    [chapter, studyPack]
  );
  const pyqs = useMemo(
    () => [...chapter.pyqs, ...(studyPack?.extraPyqs ?? [])],
    [chapter, studyPack]
  );

  /* ── Build the page list ─────────────────────────────────────────── */
  const pages = useMemo<ReaderPage[]>(() => {
    const list: ReaderPage[] = [];
    list.push({ kind: "start", label: "Start here", from: 0, to: 1 });
    list.push({ kind: "example", label: "A day at the post office", from: 0, to: 1 });
    list.push({ kind: "workflow", label: hasDictionary ? "The family map" : "The chain, step by step", from: 0, to: 1 });
    if (visualPack) list.push({ kind: "diagrams", label: "Diagrams & official data", from: 0, to: 1 });
    if (hasDictionary) {
      for (let i = 0; i < dictionary.length; i += DEFS_PER_PAGE) {
        const to = Math.min(i + DEFS_PER_PAGE, dictionary.length);
        list.push({ kind: "dictionary", label: chunkLabel("The dictionary", i, to, dictionary.length), from: i, to });
      }
    } else {
      list.push({ kind: "deep", label: "The complete chapter", from: 0, to: 1 });
      if (showVolumes && studyPack) {
        list.push({ kind: "volumes", label: studyPack.sectionLabel ?? "From the official volumes", from: 0, to: 1 });
      }
      for (let i = 0; i < rules.length; i += RULES_PER_PAGE) {
        const to = Math.min(i + RULES_PER_PAGE, rules.length);
        list.push({ kind: "rules", label: chunkLabel("The book's rules", i, to, rules.length), from: i, to });
      }
    }
    list.push({ kind: "exam", label: "Exam focus", from: 0, to: 1 });
    for (let i = 0; i < pyqs.length; i += PYQS_PER_PAGE) {
      const to = Math.min(i + PYQS_PER_PAGE, pyqs.length);
      list.push({ kind: "pyq", label: chunkLabel("PYQ practice", i, to, pyqs.length), from: i, to });
    }
    list.push({ kind: "final", label: "Revise & finish", from: 0, to: 1 });
    return list;
  }, [dictionary, hasDictionary, pyqs, rules, showVolumes, studyPack, visualPack]);

  const totalPages = pages.length;
  const currentPage = Math.min(page, totalPages - 1);
  const activePage = pages[currentPage];
  const isFirstPage = currentPage === 0;
  const isLastPage = currentPage === totalPages - 1;

  const indexInBook = book.chapters.findIndex((c) => c.id === chapter.id);
  const totalInBook = book.chapters.length;
  const minutes = chapterReadingMinutes(chapter);
  const next = nextChapterInTrack(examTrack, chapter.id);
  const previous = previousChapterInTrack(examTrack, chapter.id);
  const crossBookNext = next && next.book.id !== book.id;
  const crossBookPrev = previous && previous.book.id !== book.id;
  const alsoIn = examTrack.papers.length > 1 ? alsoAskedIn(chapter.id) : null;
  const paperTag = examTrack.papers.length === 1 ? "Part A" : chapter.paper;
  const paragraphs = chapter.detailedExplanation.split(/\n\n+/).filter(Boolean);

  /* ── Page navigation ─────────────────────────────────────────────── */
  const goNext = () => {
    if (!isLastPage) setPage(currentPage + 1);
    else if (next) {
      if (!read) onToggleRead();
      onOpenChapter(next.book, next.chapter);
    }
  };
  const goPrev = () => {
    if (!isFirstPage) setPage(currentPage - 1);
  };

  // Note: the parent mounts this reader with key={chapter.id}, so a new
  // chapter remounts the component and page state starts at 0 naturally.

  // Page turn → back to the top of the reading column.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [chapter.id, currentPage]);

  // Keyboard: ← / → turn pages (ignored while typing).
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        if (!isLastPage) setPage((p) => Math.min(p + 1, totalPages - 1));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setPage((p) => Math.max(p - 1, 0));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isLastPage, totalPages]);

  return (
    <div className="space-y-6 pb-28 sm:space-y-8">
      {/* ── Sticky reading bar ─────────────────────────────────────────── */}
      <div className="sticky z-30 -top-4 -mx-1 border-b border-border bg-background lg:-top-6">
        <div className="mx-auto flex max-w-5xl items-center gap-2 px-1 py-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onBackToMaterials}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-bold text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{paperTag} materials</span>
            <span className="sm:hidden">Back</span>
          </button>
          <span className="hidden h-4 w-px bg-border sm:block" aria-hidden />
          <p className="hidden min-w-0 flex-1 truncate text-xs font-bold text-muted-foreground sm:block">
            Chapter {indexInBook + 1} of {totalInBook} · {chapter.syllabusTopic}
          </p>
          <p className="min-w-0 flex-1 truncate text-[11px] font-bold text-muted-foreground sm:hidden">
            Ch {indexInBook + 1}/{totalInBook}
          </p>
          <span className="hidden items-center gap-1 md:flex" aria-label={`Chapter ${indexInBook + 1} of ${totalInBook}`}>
            {book.chapters.map((c, i) => (
              <span
                key={c.id}
                className={`h-1.5 rounded-full transition-all ${
                  i === indexInBook ? "w-5 bg-foreground" : i < indexInBook ? "w-1.5 bg-foreground/45" : "w-1.5 bg-border"
                }`}
              />
            ))}
          </span>
          <button
            type="button"
            onClick={onToggleRead}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-black transition ${
              read
                ? "bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300"
                : "bg-foreground text-background hover:opacity-90"
            }`}
          >
            {read ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" /> Read
              </>
            ) : (
              <>
                <Check className="h-3.5 w-3.5" /> Mark read
              </>
            )}
          </button>
        </div>
      </div>

      {/* ── Page 1 only: chapter hero + glance stats ───────────────────── */}
      {isFirstPage && (
        <>
          <header className={`relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br ${book.palette.gradient} p-6 text-white shadow-xl sm:p-9`}>
            <div className="absolute -right-8 -top-10 select-none text-[11rem] font-black leading-none text-white/15 sm:text-[15rem]" aria-hidden>
              {indexInBook + 1}
            </div>
            <div className="relative max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] backdrop-blur-sm">
                  <BookOpen className="h-3.5 w-3.5" /> {book.shortTitle} · Chapter {indexInBook + 1}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] backdrop-blur-sm">
                  <GraduationCap className="h-3.5 w-3.5" /> {paperTag} · {examTrack.shortLabel}
                </span>
                {alsoIn && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/20 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-amber-50 backdrop-blur-sm">
                    <Compass className="h-3.5 w-3.5" /> Also asked in {alsoIn}
                  </span>
                )}
              </div>
              <h1 className="mt-4 text-2xl font-black leading-tight tracking-tight sm:text-4xl">{chapter.syllabusTopic}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/85">{chapter.subject} · read page by page, exactly as the syllabus and the referred book present it.</p>
              <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.12em]">
                <span className="inline-flex items-center gap-1 rounded-lg border border-white/25 bg-white/10 px-2 py-1 backdrop-blur-sm">
                  <GraduationCap className="h-3 w-3" /> {examTrack.shortLabel}
                </span>
                <ChevronRight className="h-3 w-3 text-white/50" aria-hidden />
                <span className="inline-flex items-center rounded-lg border border-white/25 bg-white/10 px-2 py-1 backdrop-blur-sm">{paperTag}</span>
                <ChevronRight className="h-3 w-3 text-white/50" aria-hidden />
                <span className="inline-flex items-center rounded-lg border border-white/25 bg-white/10 px-2 py-1 backdrop-blur-sm">{book.shortTitle}</span>
                <ChevronRight className="h-3 w-3 text-white/50" aria-hidden />
                <span className="inline-flex items-center gap-1 rounded-lg border border-white/40 bg-white/25 px-2 py-1 text-white backdrop-blur-sm">
                  <ListChecks className="h-3 w-3" /> Syllabus topic
                </span>
              </div>
            </div>
          </header>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Chapter at a glance">
            <StatTile icon={<Clock3 className="h-5 w-5" />} value={minutes} suffix=" min" label="Reading time" />
            <StatTile icon={<ListOrdered className="h-5 w-5" />} value={chapter.visualWorkflow.length} label="Workflow steps" />
            <StatTile icon={<Scale className="h-5 w-5" />} value={hasDictionary ? dictionary.length : rules.length} label={hasDictionary ? "Definitions" : "Key rules"} />
            <StatTile icon={<NotebookPen className="h-5 w-5" />} value={pyqs.length} label="PYQ practice" />
          </div>
        </>
      )}

      {/* ── Reading body: page sidebar + the current page ──────────────── */}
      <div className="mx-auto flex max-w-5xl items-start gap-8">
        <nav
          aria-label="Pages"
          className="sticky top-24 hidden w-48 shrink-0 overflow-y-auto pb-2 pr-1 max-h-[calc(100vh-10.5rem)] xl:block [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border"
        >
          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-muted-foreground">Pages</p>
          <ol className="mt-3 space-y-1">
            {pages.map((p, i) => (
              <li key={`${p.kind}-${i}`}>
                <button
                  type="button"
                  onClick={() => setPage(i)}
                  aria-current={i === currentPage ? "page" : undefined}
                  className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs font-semibold transition ${
                    i === currentPage
                      ? "bg-foreground text-background shadow-sm"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <span className={`text-[9px] font-black ${i === currentPage ? "text-background/70" : "text-muted-foreground/60"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 truncate">{p.label}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <article className="mx-auto w-full max-w-3xl space-y-8" aria-label={`Page ${currentPage + 1} of ${totalPages}`}>
          {/* ── PAGE: Start here ─────────────────────────────────────── */}
          {activePage.kind === "start" && (
            <section aria-label="Start here" className="space-y-4">
              <SectionHeading index={currentPage + 1} label="Start here" icon={Sparkles} />
              <div className="rounded-2xl border border-border border-l-4 border-l-amber-400/90 bg-card p-5 shadow-sm dark:border-l-amber-600/80 sm:p-6">
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">The simple idea</p>
                <p className="mt-2.5 text-base leading-8 text-foreground/90 sm:text-lg sm:leading-9">{chapter.beginnerExplanation}</p>
              </div>
            </section>
          )}

          {/* ── PAGE: Real postal example ────────────────────────────── */}
          {activePage.kind === "example" && (
            <section aria-label="A day at the post office" className="space-y-4">
              <SectionHeading index={currentPage + 1} label="A day at the post office" icon={MapPin} />
              <div className="rounded-2xl border border-border border-l-4 border-l-rose-400/90 bg-card p-5 shadow-sm dark:border-l-rose-600/80 sm:p-6">
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-rose-700 dark:text-rose-300">Real postal example</p>
                <p className="mt-2.5 text-[15px] leading-8 text-foreground/90">{chapter.realPostalExample}</p>
              </div>
            </section>
          )}

          {/* ── PAGE: The chain, step by step ────────────────────────── */}
          {activePage.kind === "workflow" && (
            <section aria-label="The chain, step by step" className="space-y-4">
              <SectionHeading index={currentPage + 1} label={hasDictionary ? "The family map" : "The chain, step by step"} icon={ListOrdered} />
              <ol className="relative space-y-3">
                <span className="absolute bottom-4 left-[15px] top-4 w-0.5 rounded-full bg-border" aria-hidden />
                {chapter.visualWorkflow.map((step, i) => (
                  <li key={step} className="relative flex items-start gap-4">
                    <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-foreground text-[11px] font-black text-background shadow-sm">
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1 rounded-xl border border-border bg-card p-3.5 shadow-sm">
                      <p className="text-sm font-semibold leading-6">{step}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* ── PAGE: Diagrams & official data ───────────────────────── */}
          {activePage.kind === "diagrams" && visualPack && (
            <section aria-label="Diagrams and official data" className="space-y-4">
              <SectionHeading index={currentPage + 1} label={`Diagrams & official data (${visualPack.diagrams.length})`} icon={BarChart3} />
              <ChapterDiagramBoard pack={visualPack} />
            </section>
          )}

          {/* ── PAGE: The complete chapter (deep dive) ───────────────── */}
          {activePage.kind === "deep" && (
            <section aria-label="The complete chapter" className="space-y-4">
              <SectionHeading index={currentPage + 1} label="The complete chapter" icon={BookOpen} />
              <div className={`rounded-2xl border bg-card p-5 shadow-sm sm:p-7 ${book.palette.edge} border-l-4`}>
                <div className="space-y-5">
                  {paragraphs.map((paragraph, i) => (
                    <p key={i} className={`text-[15px] leading-8 text-foreground/90 ${i === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:text-4xl first-letter:font-black first-letter:leading-[0.9] first-letter:text-foreground" : ""}`}>
                      {paragraph}
                    </p>
                  ))}
                  {studyPack?.deepDiveAddendum.map((block) => (
                    <div key={block.heading} className="rounded-xl border border-border/70 bg-muted/30 p-4 sm:p-5">
                      <p className="text-[10px] font-black uppercase tracking-[0.16em] text-primary">
                        Study deeper — {block.heading}
                      </p>
                      <p className="mt-2 text-[15px] leading-8 text-foreground/90">{block.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* ── PAGE: Official volumes / official website ────────────── */}
          {activePage.kind === "volumes" && showVolumes && studyPack && (
            <section aria-label={studyPack.sectionLabel ?? "From the official volumes"} className="space-y-4">
              <SectionHeading index={currentPage + 1} label={studyPack.sectionLabel ?? "From the official volumes"} icon={BookMarked} />
              <OfficialVolumesBlock pack={studyPack} />
            </section>
          )}

          {/* ── PAGES: The book's rules, 3 per page ──────────────────── */}
          {activePage.kind === "rules" && (
            <section aria-label="The book's rules" className="space-y-4">
              <SectionHeading index={currentPage + 1} label={`The book's rules · ${activePage.from + 1}–${activePage.to} of ${rules.length}`} icon={Scale} />
              <div className="space-y-3">
                {rules.slice(activePage.from, activePage.to).map((rule, i) => {
                  const gi = activePage.from + i;
                  const tint = RULE_TINTS[gi % RULE_TINTS.length];
                  const blocks = rule.ruleText.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
                  return (
                    <div key={rule.ruleNumber} className={`overflow-hidden rounded-2xl border bg-card shadow-sm ${tint.edge}`}>
                      <div className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 ${tint.head}`}>
                        <span className={`inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.12em] ${tint.label}`}>
                          <span className={`grid h-6 w-6 place-items-center rounded-full ${tint.chip} text-[10px] font-black text-white shadow-sm`} aria-hidden>
                            {gi + 1}
                          </span>
                          <Scale className="h-3.5 w-3.5" /> {rule.ruleNumber}
                        </span>
                        <span className="font-mono text-[10px] text-muted-foreground">{rule.source}</span>
                      </div>
                      <div className="space-y-3.5 p-4 sm:p-5">
                        {blocks.map((block, bi) => (
                          <p key={bi} className={`border-l-2 ${tint.quote} pl-3 text-sm font-semibold leading-7 italic`}>
                            {block}
                          </p>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* ── PAGES: The dictionary, 8 per page (ch-34) ────────────── */}
          {activePage.kind === "dictionary" && (
            <section aria-label="The definitions dictionary" className="space-y-5">
              <SectionHeading index={currentPage + 1} label={`The dictionary · ${activePage.from + 1}–${activePage.to} of ${dictionary.length}`} icon={BookMarked} />
              <p className="-mt-1 text-xs font-semibold leading-5 text-muted-foreground">
                Extracted exactly as printed in {VOL5_SOURCE} — no paraphrasing, no additions. Every rule is its own card in the book&apos;s own order; the book&apos;s sub-clauses, NOTEs and examples appear as separate blocks inside each card, each with proper space. Nothing here is repeated anywhere else.
              </p>
              <div className="space-y-5">
                {dictionary.slice(activePage.from, activePage.to).map((def, i) => {
                  const t = DEF_TINTS[(activePage.from + i) % DEF_TINTS.length];
                  if (def.deleted) {
                    return (
                      <div key={def.number} className="flex flex-wrap items-center gap-3 rounded-2xl border border-dashed border-muted-foreground/35 bg-muted/40 px-4 py-3 dark:bg-muted/20">
                        <span className="grid h-8 min-w-8 shrink-0 place-items-center rounded-full bg-muted-foreground/15 px-2 text-[10px] font-black text-muted-foreground" aria-hidden>
                          {def.number}
                        </span>
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                          Rule {def.number} — Deleted.
                        </span>
                        <span className="ml-auto hidden font-mono text-[10px] text-muted-foreground/70 sm:block">as printed in the book</span>
                      </div>
                    );
                  }
                  return (
                    <article key={def.number} className={`overflow-hidden rounded-2xl border shadow-sm ${t.edge} ${t.card}`}>
                      <header className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-black/5 bg-white/60 px-4 py-3 dark:border-white/10 dark:bg-black/25 sm:px-5">
                        <span className={`grid h-9 min-w-9 shrink-0 place-items-center rounded-xl px-2 text-[10px] font-black text-white shadow-md ${t.chip}`} aria-hidden>
                          {def.number}
                        </span>
                        <h3 className={`min-w-0 flex-1 text-base font-black leading-tight ${t.term}`}>
                          {def.term}
                          <span className={`ml-2 align-middle font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${t.label}`}>
                            Rule {def.number}
                          </span>
                        </h3>
                      </header>
                      <div className="space-y-3.5 p-4 sm:p-5">
                        <p className="text-[15px] font-medium leading-8 text-foreground/95">{def.text}</p>
                        {def.subs?.map((s, j) => (
                          <div key={j} className={`rounded-xl border-l-[3px] px-3.5 py-3 ${t.line} ${t.sub}`}>
                            {s.label ? (
                              <p className={`mb-1 font-mono text-[10px] font-black uppercase tracking-[0.14em] ${t.label}`}>{s.label}</p>
                            ) : null}
                            <p className="text-sm leading-7 text-foreground/90 [unicode-bidi:plaintext] whitespace-pre-line">{s.text}</p>
                          </div>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* ── PAGE: Exam focus ─────────────────────────────────────── */}
          {activePage.kind === "exam" && (
            <section aria-label="Exam focus" className="space-y-4">
              <SectionHeading index={currentPage + 1} label="Exam focus" icon={GraduationCap} />
              <div className="rounded-2xl border border-red-200/80 bg-red-50/50 p-5 shadow-sm dark:border-red-900/50 dark:bg-red-950/20 sm:p-6">
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-red-700 dark:text-red-300">What the examiner checks</p>
                <ul className="mt-3 space-y-2.5">
                  {chapter.examFocus.map((focus, i) => (
                    <li key={focus} className="flex items-start gap-2.5 text-sm font-semibold leading-6 text-foreground/90">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-red-500 text-[10px] font-black text-white shadow-sm" aria-hidden>
                        {i + 1}
                      </span>
                      {focus}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* ── PAGES: PYQ practice, 3 per page ──────────────────────── */}
          {activePage.kind === "pyq" && (
            <section aria-label="PYQ practice" className="space-y-4">
              <SectionHeading index={currentPage + 1} label={`PYQ practice · ${activePage.from + 1}–${activePage.to} of ${pyqs.length}`} icon={NotebookPen} />
              <div className="space-y-3">
                {pyqs.slice(activePage.from, activePage.to).map((pyq, i) => {
                  const gi = activePage.from + i;
                  const open = !!revealed[String(gi)];
                  return (
                    <div key={`${pyq.year}-${gi}`} className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                      <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/50 px-4 py-2.5 dark:bg-muted/30">
                        <span className="grid h-6 shrink-0 place-items-center rounded-full bg-foreground px-2 text-[10px] font-black text-background shadow-sm" aria-label={`Question ${gi + 1}`}>
                          Q{gi + 1}
                        </span>
                        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">PYQ {pyq.year}</span>
                        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-muted-foreground">{pyq.examCode.replace("_", " ")}</span>
                      </div>
                      <div className="p-4 sm:p-5">
                        <p className="text-sm font-bold leading-7">{pyq.question}</p>
                        <button
                          type="button"
                          onClick={() => setRevealed((state) => ({ ...state, [String(gi)]: !state[String(gi)] }))}
                          className="mt-3 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-black transition hover:bg-muted"
                        >
                          {open ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> Hide answer
                            </>
                          ) : (
                            <>
                              Reveal answer <ChevronRight className="h-3.5 w-3.5" />
                            </>
                          )}
                        </button>
                        {open && (
                          <div className="mt-3 space-y-2 rounded-xl border border-border bg-muted/50 p-3.5 dark:bg-muted/30">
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
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* ── PAGE: Revise & finish ────────────────────────────────── */}
          {activePage.kind === "final" && (
            <>
              <section aria-label="Memory tricks" className="space-y-4">
                <SectionHeading index={currentPage + 1} label="Memory tricks" icon={Lightbulb} />
                <ul className="grid gap-3 sm:grid-cols-2">
                  {chapter.memoryTricks.map((trick) => (
                    <li
                      key={trick}
                      className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-4 shadow-sm dark:border-amber-900/50 dark:bg-amber-950/25"
                    >
                      <p className="flex items-start gap-2 text-sm font-semibold leading-6 text-foreground/90">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
                        {trick}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-label="One-minute revision" className="space-y-4">
                <SectionHeading index={currentPage + 1} label="One-minute revision" icon={Timer} />
                <div className={`overflow-hidden rounded-2xl bg-gradient-to-br ${book.palette.gradient} p-5 text-white shadow-lg sm:p-6`}>
                  <p className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-white/85">
                    <Timer className="h-3.5 w-3.5" /> 60-second recap
                  </p>
                  <p className="mt-2.5 text-[15px] leading-8 text-white/95">{chapter.oneMinuteRevision}</p>
                  {next && (
                    <button
                      type="button"
                      onClick={() => {
                        if (!read) onToggleRead();
                        onOpenChapter(next.book, next.chapter);
                      }}
                      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-black text-gray-900 shadow-md transition hover:opacity-90"
                    >
                      {read ? "Continue" : "Mark read & continue"} · Ch {next.book.chapters.findIndex((c) => c.id === next.chapter.id) + 1}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </section>

              {/* Chapter navigation on the final page */}
              <nav aria-label="Chapter navigation" className="grid gap-3 sm:grid-cols-2">
                {previous ? (
                  <button
                    type="button"
                    onClick={() => onOpenChapter(previous.book, previous.chapter)}
                    className="group flex items-center gap-3 rounded-2xl border bg-card p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground transition group-hover:bg-foreground group-hover:text-background">
                      <ChevronLeft className="h-4.5 w-4.5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
                        {crossBookPrev ? `Previous book · ${previous.book.shortTitle}` : "Previous chapter"}
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-bold">{previous.chapter.syllabusTopic}</span>
                    </span>
                  </button>
                ) : (
                  <span className="hidden sm:block" aria-hidden />
                )}
                {next ? (
                  <button
                    type="button"
                    onClick={() => onOpenChapter(next.book, next.chapter)}
                    className="group flex items-center justify-end gap-3 rounded-2xl border bg-card p-4 text-right shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <span className="min-w-0">
                      <span className="block text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
                        {crossBookNext ? `Next book · ${next.book.shortTitle}` : "Next chapter"}
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-bold">{next.chapter.syllabusTopic}</span>
                    </span>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${book.palette.gradient} text-white shadow-md`}>
                      <ChevronRight className="h-4.5 w-4.5" />
                    </span>
                  </button>
                ) : (
                  <div className="flex items-center justify-end rounded-2xl border border-dashed bg-muted/40 p-4 text-right">
                    <span className="text-xs font-bold text-muted-foreground">You reached the end of this exam&apos;s study materials.</span>
                  </div>
                )}
              </nav>
            </>
          )}
        </article>
      </div>

      {/* ── Fixed bottom pagination bar ──────────────────────────────────
          Always visible at the foot of the viewport (never floating):
          Previous / page counter / Next — the last page's Next turns into
          the Next chapter button. Respects the mobile safe area. */}
      <nav
        aria-label="Page navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 shadow-[0_-4px_16px_-8px_rgba(0,0,0,0.15)] backdrop-blur supports-[backdrop-filter]:bg-background/85"
      >
        <div className="mx-auto flex max-w-5xl items-center gap-2 px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:gap-3 sm:px-4">
          <button
            type="button"
            onClick={goPrev}
            disabled={isFirstPage}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-black transition sm:px-4 ${
              isFirstPage
                ? "cursor-not-allowed border-border/60 text-muted-foreground/40"
                : "border-border bg-card text-foreground hover:bg-muted"
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Previous</span>
          </button>

          <div className="min-w-0 flex-1 text-center">
            <p className="truncate text-[11px] font-black uppercase tracking-[0.12em] text-muted-foreground">
              Page {currentPage + 1} <span className="text-muted-foreground/50">of {totalPages}</span>
            </p>
            <p className="truncate text-[10px] font-semibold text-muted-foreground/70">{activePage.label}</p>
            <div className="mx-auto mt-1.5 flex max-w-md items-center gap-0.5" aria-hidden>
              {pages.map((p, i) => (
                <span
                  key={`${p.kind}-${i}`}
                  className={`h-1 flex-1 rounded-full transition-all ${
                    i === currentPage ? "bg-foreground" : i < currentPage ? "bg-foreground/40" : "bg-border"
                  }`}
                />
              ))}
            </div>
          </div>

          {isLastPage ? (
            next ? (
              <button
                type="button"
                onClick={goNext}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-br px-3 py-2 text-xs font-black text-white shadow-md transition hover:opacity-90 sm:px-4 ${book.palette.gradient}`}
              >
                <span className="hidden sm:inline">Next chapter</span>
                <span className="sm:hidden">Next ch.</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-dashed px-3 py-2 text-xs font-black text-muted-foreground sm:px-4">
                The end
              </span>
            )
          ) : (
            <button
              type="button"
              onClick={goNext}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-foreground px-3 py-2 text-xs font-black text-background shadow-md transition hover:opacity-90 sm:px-4"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </nav>
    </div>
  );
}
