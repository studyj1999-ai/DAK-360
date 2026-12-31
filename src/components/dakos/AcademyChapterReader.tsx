"use client";

/**
 * Academy Chapter Reader — the continuous-scroll study experience.
 *
 * One chapter, read like an open book: the content flows down a single
 * continuous column and the page number follows the scroll. Chapters
 * authored with `sections` (the structured model) render in the
 * syllabus's own order — each section's heading comes verbatim from the
 * syllabus topic list, the referred guide/manual's own section title or
 * the official website's page title, never invented. Inside a section,
 * sub-headings become cards, tables and diagrams placed exactly where
 * they belong, and material from the India Post website is woven in
 * beside the book's text instead of living on a separate page.
 *
 * Single-layer chapters (owner request): the classic study material —
 * the diagram board, the official-volume extracts, the reference
 * tables, the deep-dive notes and the rule cards — is woven into the
 * section that teaches its topic (see academyChapterTail), so a
 * structured chapter is one continuous layer of study material with no
 * separate study pages appended after the lesson.
 *
 * Chapters still on the legacy prose fields get the same discipline with
 * standard textbook headings: Introduction, the complete lesson, the
 * official extracts, the important rules, Points to remember and
 * Memory aids — every list on its own single page, nothing repeated.
 * The chapter is pure theory (owner request): PYQ practice lives in the
 * PYQs door, never inside the reading flow.
 *
 * The reading HUD is Kindle-style: the top bar and the floating page
 * pill fade away while the reader reads (any scroll of their own) and
 * return on a tap on the reading area, auto-hiding again after 3.5
 * seconds of stillness. The pill carries the Previous / Next buttons
 * (plus the ← / → keys); its counter ("Page N of M") is pinned to the
 * section in view by a scroll-spy, and the last page's Next becomes
 * the Next chapter button. The chapter's outline — the path — is shown
 * once, on the Introduction page.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  ListOrdered,
  Mail,
  Scale,
  Sparkles,
  Timer,
} from "lucide-react";
import type {
  AcademyChapter,
  ChapterSection,
} from "@/data/academyChapters";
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
import { chapterRecap, weaveChapterTail } from "@/components/dakos/academyChapterTail";
import {
  ChapterDiagramBoard,
  OfficialVolumesBlock,
} from "@/components/dakos/infographics/ChapterDiagrams";
import { StatTile } from "@/components/dakos/infographics/InfographicKit";
import {
  DEF_TINTS,
  RuleCardView,
  SectionBlockView,
  SectionHeading,
  WovenTailItemView,
} from "@/components/dakos/AcademyChapterReaderBlocks";

/* ── The page model ────────────────────────────────────────────────────
   The chapter is laid out as an ordered list of sections. Long lists
   are never split: the rules, the questions and the dictionary each
   occupy exactly one page, so no heading ever repeats itself down the
   flow. */

type PageKind =
  | "opening"
  | "section"
  | "bookmap"
  | "lesson"
  | "diagrams"
  | "volumes"
  | "rules"
  | "dictionary"
  | "pointers"
  | "memory";

interface ReaderPage {
  kind: PageKind;
  /** Short label shown in the bottom bar. */
  label: string;
  /** For "section" pages: the section data itself. */
  section?: ChapterSection;
  /** For "diagrams" / "volumes" pages: the source chapter whose pack it shows. */
  packId?: string;
}

/** The vertical line (px from the viewport top) a section must cross
 *  before it counts as "in view" — comfortably below the sticky reading
 *  bar and the sections' scroll offset, so both free scrolling and the
 *  Next / Previous buttons land sections on the right number. */
const SPY_LINE = 160;

/** The app scrolls inside <main> (the shell keeps the sidebar fixed),
 *  so the reader spies and scrolls that container, not the window. */
function scrollRoot(): HTMLElement {
  return (document.querySelector("main") as HTMLElement | null) ?? document.documentElement;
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
  const [page, setPage] = useState(0);
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);

  /* ── Auto-hiding Kindle-style HUD ────────────────────────────────
     The top bar and the floating page pill fade out while the reader
     reads (any scroll of their own) and come back on a tap on the
     reading area, then auto-hide again after 3.5 seconds of stillness.
     Programmatic glides (the pill's own Next / Previous, and the
     fresh-chapter scroll reset) hold the HUD visible until they
     settle. */
  const [showControls, setShowControls] = useState(true);
  const controlsTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const glideHold = useRef(false);
  const glideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearControlsTimer = useCallback(() => {
    if (controlsTimer.current) {
      clearTimeout(controlsTimer.current);
      controlsTimer.current = null;
    }
  }, []);

  const hideControls = useCallback(() => {
    clearControlsTimer();
    setShowControls(false);
  }, [clearControlsTimer]);

  const revealControls = useCallback(() => {
    setShowControls(true);
    clearControlsTimer();
    controlsTimer.current = setTimeout(() => setShowControls(false), 3500);
  }, [clearControlsTimer]);

  // The HUD greets the reader (it starts visible), then fades on its
  // own — only the auto-hide timer needs arming here.
  useEffect(() => {
    controlsTimer.current = setTimeout(() => setShowControls(false), 3500);
    return () => {
      if (controlsTimer.current) clearTimeout(controlsTimer.current);
      if (glideTimer.current) clearTimeout(glideTimer.current);
    };
  }, []);

  // Upgrade layers: the visual pack (infographic diagrams + official
  // data) and the study pack (official-volume extracts, tables, extra
  // rules and extra questions) enrich this chapter's lesson.
  // A syllabus topic chapter borrows its content (and so its packs) from
  // one or more source chapters; its classic study pages come from the
  // source chapters listed in tailSources, each attached to one topic only.
  const visualPack = getChapterVisualPack(chapter.contentSourceId ?? chapter.id);
  const tailIds = useMemo(() => chapter.tailSources ?? [chapter.id], [chapter]);
  const tailVisualPacks = useMemo(
    () => tailIds.map((id) => ({ id, pack: getChapterVisualPack(id) })).filter((t) => t.pack),
    [tailIds]
  );
  const tailStudyPacks = useMemo(
    () =>
      tailIds
        .map((id) => ({ id, pack: getStudyPack(id) }))
        .filter(
          (t): t is { id: string; pack: NonNullable<ReturnType<typeof getStudyPack>> } =>
            !!t.pack &&
            (t.pack.officialExtracts.length > 0 || t.pack.officialTables.length > 0 || t.pack.deepDiveAddendum.length > 0)
        ),
    [tailIds]
  );

  // Structured chapters render their own syllabus-ordered sections; the
  // legacy prose fields stay in the data as the AI assistant's source.
  const sections = chapter.sections ?? [];
  const sectionsMode = sections.length > 0;

  // Single-layer chapters: the classic study material — diagrams without
  // a home in the sections, official-volume extracts, reference tables,
  // deep-dive notes and rule cards — is woven into the section that
  // teaches its topic. Deterministic: the same weave on every load.
  const wovenTail = useMemo(
    () => (sectionsMode ? weaveChapterTail(chapter, sections) : []),
    [chapter, sections, sectionsMode]
  );

  // The closing recap, minus every line the chapter already showed.
  const recap = useMemo(() => chapterRecap(chapter), [chapter]);

  // Dictionary chapters (ch-34): the verbatim rule cards ARE the chapter.
  const dictionary: Vol5Definition[] = chapter.vol5Definitions ?? [];
  const hasDictionary = dictionary.length > 0;

  const rules = useMemo(
    () => [...(chapter.importantRules ?? []), ...tailIds.flatMap((id) => getStudyPack(id)?.extraRules ?? [])],
    [chapter, tailIds]
  );
  const studyCards = useMemo(
    () =>
      sections.reduce(
        (n, s) =>
          n +
          s.blocks.filter((b) =>
            ["card", "concept", "quote", "definition", "compare", "steps"].includes(b.kind)
          ).length,
        0
      ),
    [sections]
  );

  /* ── Build the page list — one section per kind, nothing split ──── */
  const pages = useMemo<ReaderPage[]>(() => {
    const list: ReaderPage[] = [{ kind: "opening", label: "Introduction" }];
    if (sectionsMode) {
      // Dictionary chapters (ch-34): the definitions come first — straight
      // after the short introduction — and the exam sections follow them.
      if (hasDictionary) {
        list.push({ kind: "dictionary", label: `Definitions (${dictionary.length})` });
      }
      sections.forEach((section) => list.push({ kind: "section", label: section.heading, section }));
      // The sections are the chapter's single layer: the classic study
      // material — diagram board, official-volume extracts, reference
      // tables, deep-dive notes and rule cards — is woven into the
      // section that teaches its topic (weaveChapterTail) instead of
      // following the lesson as separate pages. Owner request: merge the
      // many layers into one single-layered study material.
    } else {
      if (hasDictionary) list.push({ kind: "bookmap", label: "How the book is organised" });
      if (!hasDictionary)
        list.push({ kind: "lesson", label: chapter.syllabusTopic });
      tailVisualPacks.forEach((t) => list.push({ kind: "diagrams", label: "Diagrams and official data", packId: t.id }));
      tailStudyPacks.forEach((t) =>
        list.push({ kind: "volumes", label: t.pack.sectionLabel ?? "From the official volumes", packId: t.id })
      );
      if (hasDictionary) {
        list.push({ kind: "dictionary", label: `The dictionary (${dictionary.length})` });
      } else if (rules.length > 0) {
        list.push({ kind: "rules", label: `Important rules (${rules.length})` });
      }
    }
    // Points to remember and Memory aids close every chapter — structured
    // chapters exactly like the legacy ones. The chapter stays pure theory
    // (owner request): the section practice sets carry their own solved
    // MCQs, and the year-tagged PYQ bank lives in the PYQs door, not in
    // the reading flow.
    if (recap.examFocus.length > 0) list.push({ kind: "pointers", label: "Points to remember" });
    if (recap.memoryTricks.length > 0 || recap.oneMinuteRevision)
      list.push({ kind: "memory", label: recap.memoryTricks.length > 0 ? "Memory aids" : "One-minute revision" });
    return list;
  }, [chapter.syllabusTopic, recap.examFocus.length, recap.memoryTricks.length, recap.oneMinuteRevision, dictionary.length, hasDictionary, rules.length, sections, sectionsMode, tailStudyPacks, tailVisualPacks]);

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
  const alsoIn = examTrack.papers.length > 1 ? alsoAskedIn(chapter.id) : null;
  const paperTag = examTrack.papers.length === 1 ? "Part A" : chapter.paper;
  const paragraphs = chapter.detailedExplanation.split(/\n\n+/).filter(Boolean);

  /* ── Page navigation — glide to the neighbouring section ────────── */
  const scrollToPage = (i: number) => {
    const idx = Math.max(0, Math.min(i, totalPages - 1));
    // The counter updates immediately; the scroll-spy confirms it as
    // the glide settles (and keeps following free scrolls afterwards).
    setPage(idx);
    const el = sectionRefs.current[idx];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    // Hold the HUD through the glide so its own scroll cannot fade it
    // out; release once the glide has had time to settle.
    glideHold.current = true;
    if (glideTimer.current) clearTimeout(glideTimer.current);
    glideTimer.current = setTimeout(() => {
      glideHold.current = false;
    }, 800);
  };

  const goNext = () => {
    revealControls();
    if (!isLastPage) scrollToPage(currentPage + 1);
    else if (next) {
      if (!read) onToggleRead();
      onOpenChapter(next.book, next.chapter);
    }
  };
  const goPrev = () => {
    revealControls();
    if (!isFirstPage) scrollToPage(currentPage - 1);
  };

  // Latest handlers for the keyboard listener without re-binding it.
  const navRef = useRef({ goNext, goPrev });
  useEffect(() => {
    navRef.current = { goNext, goPrev };
  });

  // A fresh chapter always opens at the top of the flow. The reset is
  // held as a glide so its own scroll event cannot instantly fade the
  // freshly-revealed HUD.
  useEffect(() => {
    glideHold.current = true;
    scrollRoot().scrollTop = 0;
    const release = setTimeout(() => {
      glideHold.current = false;
    }, 120);
    return () => clearTimeout(release);
  }, []);

  /* ── Scroll-spy: the page number follows the scroll ─────────────── */
  useEffect(() => {
    let raf = 0;
    const root = scrollRoot();
    const measure = () => {
      const els = sectionRefs.current;
      let current = 0;
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        if (el && el.getBoundingClientRect().top <= SPY_LINE) current = i;
        else break;
      }
      // Scrolled to the very bottom → the last section is in view even
      // when it is too short to cross the spy line on its own.
      if (root.scrollTop + root.clientHeight >= root.scrollHeight - 8) {
        current = els.length - 1;
      }
      setPage((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      // The reader is reading under their own steam — fade the HUD.
      // (Programmatic glides from the pill itself hold it visible.)
      if (!glideHold.current) hideControls();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    root.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [totalPages, hideControls]);

  // Keyboard: ← / → turn pages (ignored while typing).
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        navRef.current.goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        navRef.current.goPrev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const setSectionRef = (i: number) => (el: HTMLElement | null) => {
    sectionRefs.current[i] = el;
  };

  /* ── End-of-chapter completion & navigation — rendered once, as the
      chapter's closing element in every mode (structured chapters end
      here too; their solved practice questions and memory hooks live
      inside the sections themselves). */
  const chapterEndBar = (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Left: Back to materials + Mark as completed status toggle */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={onBackToMaterials}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-muted/40 px-3.5 py-2 text-xs font-bold text-foreground transition hover:bg-muted"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All {paperTag} chapters</span>
          </button>
          <button
            type="button"
            onClick={onToggleRead}
          className={`inline-flex items-center gap-2 self-start rounded-xl border px-3.5 py-2 text-xs font-bold transition sm:self-auto ${
            read
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
              : "border-border bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <CheckCircle2 className={`h-4 w-4 ${read ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"}`} />
          <span>{read ? "Chapter completed" : "Mark as completed"}</span>
        </button>
        </div>

        {/* Right: Chapter navigation */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          {previous && (
            <button
              type="button"
              onClick={() => onOpenChapter(previous.book, previous.chapter)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-2 text-xs font-bold text-foreground transition hover:bg-muted"
              title={previous.chapter.syllabusTopic}
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Prev Chapter</span>
              <span className="sm:hidden">Prev</span>
            </button>
          )}
          {next ? (
            <button
              type="button"
              onClick={() => {
                if (!read) onToggleRead();
                onOpenChapter(next.book, next.chapter);
              }}
              className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-br ${book.palette.gradient} px-4 py-2 text-xs font-black text-white shadow-sm transition hover:opacity-90`}
            >
              <span>
                Next: Ch {next.book.chapters.findIndex((c) => c.id === next.chapter.id) + 1}
              </span>
              <span className="hidden max-w-[180px] truncate md:inline opacity-90">
                · {next.chapter.syllabusTopic}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <span className="inline-flex items-center rounded-xl border border-dashed px-3 py-2 text-xs font-bold text-muted-foreground">
              Course completed
            </span>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full min-w-0 max-w-full space-y-6 overflow-x-clip pb-8 sm:space-y-8">
      {/* ── Sticky reading bar — permanently anchored so back navigation is always 1 tap away ── */}
      <div
        className="sticky z-30 -top-4 -mx-1 border-b border-border bg-background/95 backdrop-blur-md px-1 py-1.5 shadow-2xs lg:-top-6"
      >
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

      {/* ── Chapter hero + glance stats (the flow's opening) ───────────── */}
      <header className={`relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br ${book.palette.gradient} p-5 text-white shadow-lg sm:p-7`}>
        <div className="absolute -right-8 -top-10 select-none text-[8rem] font-black leading-none text-white/10 sm:text-[12rem]" aria-hidden>
          {indexInBook + 1}
        </div>
        <div className="relative max-w-3xl">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
              <BookOpen className="h-3 w-3" /> {book.shortTitle} · Ch {indexInBook + 1}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
              <GraduationCap className="h-3 w-3" /> {paperTag}
            </span>
            {alsoIn && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-100 backdrop-blur-sm">
                <Compass className="h-3 w-3" /> Also in {alsoIn}
              </span>
            )}
          </div>
          <h1 className="mt-2.5 break-words text-xl font-black leading-tight tracking-tight [overflow-wrap:anywhere] sm:text-2xl md:text-3xl">{chapter.syllabusTopic}</h1>
          <p className="mt-1.5 max-w-2xl text-xs sm:text-sm leading-relaxed text-white/90">{chapter.subject} · syllabus-aligned continuous study.</p>
        </div>
      </header>

      {/* ── Streamlined, compact glance stats bar ── */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Chapter at a glance">
        <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 sm:p-3 shadow-2xs">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
            <Clock3 className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-black tabular-nums tracking-tight leading-none">{minutes} min</p>
            <p className="mt-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground truncate">Reading time</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 sm:p-3 shadow-2xs">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <ListOrdered className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-black tabular-nums tracking-tight leading-none">{recap.examFocus.length}</p>
            <p className="mt-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground truncate">Exam pointers</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 sm:p-3 shadow-2xs">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
            <Scale className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-black tabular-nums tracking-tight leading-none">
              {hasDictionary ? dictionary.length : sectionsMode ? studyCards + rules.length : rules.length}
            </p>
            <p className="mt-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground truncate">
              {hasDictionary ? "Definitions" : sectionsMode ? "Cards & rules" : "Key rules"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 sm:p-3 shadow-2xs">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <BookOpen className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-black tabular-nums tracking-tight leading-none">{totalPages}</p>
            <p className="mt-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground truncate">Study pages</p>
          </div>
        </div>
      </div>

      {/* ── Reading body — the continuous flow in one column ──────────
          The chapter's outline is shown once (the path on the
          Introduction page); page-to-page travel is the HUD pill. */}
        <article
          className="mx-auto w-full min-w-0 max-w-3xl space-y-8 sm:space-y-10"
          aria-label={`Chapter content — ${totalPages} pages`}
          onClick={(event) => {
            // Kindle-style: a tap on the reading area toggles the HUD;
            // taps on interactive elements keep their own behaviour.
            const target = event.target as HTMLElement;
            if (target.closest("button, a, input, textarea, select, [contenteditable='true']")) return;
            if (showControls) hideControls();
            else revealControls();
          }}
        >
          {pages.map((p, i) => (
            <section
              key={`${p.kind}-${i}`}
              ref={setSectionRef(i)}
              id={`reader-page-${i + 1}`}
              aria-label={`${p.label} — page ${i + 1} of ${totalPages}`}
              className="min-w-0 max-w-full scroll-mt-24 space-y-4"
            >
              {/* ── PAGE: Introduction — the chapter brief ─────────────── */}
              {p.kind === "opening" && (
                <>
                  <SectionHeading index={i + 1} label="Introduction" icon={Sparkles} tag={chapter.subject} />
                  {/* The lead — what this chapter is, with a drop cap */}
                  <div className="rounded-2xl border border-border border-l-4 border-l-amber-400/90 bg-card p-5 shadow-sm dark:border-l-amber-600/80 sm:p-7">
                    <p className="text-sm sm:text-base leading-relaxed text-foreground/90 first-letter:float-left first-letter:mr-2 first-letter:text-4xl first-letter:font-black first-letter:leading-[0.9] first-letter:text-foreground sm:text-base sm:leading-relaxed">
                      {chapter.brief?.lead ?? chapter.beginnerExplanation}
                    </p>
                  </div>
                  {/* The path — this chapter's own sections, in order */}
                  {sectionsMode && sections.length > 0 && (
                    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
                      <p className="text-[10px] font-black uppercase tracking-[0.16em] text-muted-foreground">The path through this chapter</p>
                      <ol className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        {sections.map((s, si) => (
                          <li key={si} className="flex items-center gap-3 rounded-xl border border-border/70 bg-muted/30 px-3.5 py-2.5">
                            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-foreground text-[11px] font-black text-background">
                              {String(si + 1).padStart(2, "0")}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="break-words text-sm font-bold leading-snug text-foreground [overflow-wrap:anywhere]">{s.heading}</p>
                              {s.source && <p className="mt-1 break-words text-[11px] font-medium leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">{s.source}</p>}
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                  {/* Why it is examined + the counter scene — one woven pair */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-border border-l-4 border-l-emerald-400/90 bg-card p-5 shadow-sm dark:border-l-emerald-600/80">
                      <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
                        <Compass className="h-3.5 w-3.5" aria-hidden /> Why this topic is examined
                      </p>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-foreground/85">
                        {chapter.brief?.why ?? chapter.whyThisTopicExists}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-border border-l-4 border-l-rose-400/90 bg-card p-5 shadow-sm dark:border-l-rose-600/80">
                      <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-rose-700 dark:text-rose-300">
                        <Mail className="h-3.5 w-3.5" aria-hidden /> Seen at the counter
                      </p>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-foreground/85">
                        {chapter.brief?.example ?? chapter.realPostalExample}
                      </p>
                    </div>
                  </div>
                </>
              )}

              {/* ── PAGE: A structured section (syllabus-ordered) ───────── */}
              {p.kind === "section" && p.section && (
                <>
                  <SectionHeading index={i + 1} label={p.section.heading} icon={BookMarked} tag={p.section.source} />
                  <div className="space-y-4 sm:space-y-5">
                    {p.section.blocks.map((block, bi) => (
                      <SectionBlockView
                        key={bi}
                        block={block}
                        toneIndex={bi}
                        pack={p.section?.packChapterId ? getChapterVisualPack(p.section.packChapterId) : visualPack}
                      />
                    ))}
                    {/* The chapter's classic study material, woven into the
                        section that teaches its topic — one continuous
                        layer, nothing appended after the lesson. */}
                    {wovenTail[p.section ? sections.indexOf(p.section) : -1]?.map((item, wi) => (
                      <WovenTailItemView
                        key={`woven-${wi}`}
                        item={item}
                        toneIndex={(p.section?.blocks.length ?? 0) + wi}
                      />
                    ))}
                  </div>
                </>
              )}

              {/* ── PAGE: How the book is organised (dictionary chapters) ── */}
              {p.kind === "bookmap" && (
                <>
                  <SectionHeading index={i + 1} label="How the book is organised" icon={ListOrdered} tag={chapter.subject} />
                  <ol className="relative space-y-3">
                    <span className="absolute bottom-4 left-[15px] top-4 w-0.5 rounded-full bg-border" aria-hidden />
                    {chapter.visualWorkflow.map((step, si) => (
                      <li key={step} className="relative flex items-start gap-4">
                        <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-foreground text-[11px] font-black text-background shadow-sm">
                          {si + 1}
                        </span>
                        <div className="min-w-0 flex-1 rounded-xl border border-border bg-card p-3.5 shadow-sm">
                          <p className="text-sm font-semibold leading-6">{step}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </>
              )}

              {/* ── PAGE: The lesson (legacy chapters) — headed by the
                  chapter's own syllabus topic, never an invented title ── */}
              {p.kind === "lesson" && (
                <>
                  <SectionHeading index={i + 1} label={chapter.syllabusTopic} icon={BookOpen} tag={chapter.subject} />
                  {chapter.visualWorkflow.length > 0 && (
                    <ol className="relative space-y-3">
                      <span className="absolute bottom-4 left-[15px] top-4 w-0.5 rounded-full bg-border" aria-hidden />
                      {chapter.visualWorkflow.map((step, si) => (
                        <li key={step} className="relative flex items-start gap-4">
                          <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-foreground text-[11px] font-black text-background shadow-sm">
                            {si + 1}
                          </span>
                          <div className="min-w-0 flex-1 rounded-xl border border-border bg-card p-3.5 shadow-sm">
                            <p className="text-sm font-semibold leading-6">{step}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                  <div className={`rounded-2xl border bg-card p-5 shadow-sm sm:p-7 ${book.palette.edge} border-l-4`}>
                    <div className="space-y-5">
                      {paragraphs.map((paragraph, pi) => (
                        <p key={pi} className={`text-sm sm:text-[15px] leading-relaxed text-foreground/90 ${pi === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:text-4xl first-letter:font-black first-letter:leading-[0.9] first-letter:text-foreground" : ""}`}>
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* ── PAGE: Diagrams and official data (legacy chapters) ──── */}
              {p.kind === "diagrams" && (() => {
                const pagePack = getChapterVisualPack(p.packId ?? chapter.id);
                if (!pagePack) return null;
                return (
                  <>
                    <SectionHeading index={i + 1} label={`Diagrams and official data (${pagePack.diagrams.length})`} icon={BarChart3} />
                    <ChapterDiagramBoard pack={pagePack} />
                  </>
                );
              })()}

              {/* ── PAGE: Official extracts / official website ─────────── */}
              {p.kind === "volumes" && (() => {
                const pageStudy = getStudyPack(p.packId ?? chapter.id);
                if (!pageStudy) return null;
                return (
                <>
                  <SectionHeading index={i + 1} label={pageStudy.sectionLabel ?? "From the official volumes"} icon={BookMarked} />
                  <OfficialVolumesBlock pack={pageStudy} />
                  {pageStudy.deepDiveAddendum.length > 0 && (
                    <div className="mt-4 space-y-3">
                      {pageStudy.deepDiveAddendum.map((block) => (
                        <div key={block.heading} className="rounded-xl border border-border/70 bg-muted/30 p-4 sm:p-5">
                          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-primary">
                            Study deeper — {block.heading}
                          </p>
                          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-foreground/90">{block.text}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </>
                );
              })()}

              {/* ── PAGE: Important rules — all on one page (legacy) ────── */}
              {p.kind === "rules" && (
                <>
                  <SectionHeading index={i + 1} label={`Important rules (${rules.length})`} icon={Scale} tag={chapter.subject} />
                  <div className="space-y-3">
                    {rules.map((rule, gi) => (
                      <RuleCardView key={rule.ruleNumber} rule={rule} tone={gi} number={gi + 1} />
                    ))}
                  </div>
                </>
              )}

              {/* ── PAGE: The dictionary — the whole book, one page ─────── */}
              {p.kind === "dictionary" && (
                <>
                  <SectionHeading index={i + 1} label={`Definitions (${dictionary.length})`} icon={BookMarked} tag={VOL5_SOURCE} />
                  <p className="-mt-1 text-xs font-semibold leading-5 text-muted-foreground">
                    Word for word from {VOL5_SOURCE}, in the book&apos;s order.
                  </p>
                  <div className="space-y-4">
                    {dictionary.map((def, di) => {
                      const t = DEF_TINTS[di % DEF_TINTS.length];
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
                          <div className="space-y-3 p-4 sm:p-5">
                            <p className="text-[15px] font-medium leading-7 text-foreground/95">{def.text}</p>
                            {def.subs?.map((s, sj) => (
                              <div key={sj} className={`rounded-xl border-l-[3px] px-3.5 py-3 ${t.line} ${t.sub}`}>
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
                </>
              )}

              {/* ── PAGE: Points to remember ────────────────────────────── */}
              {p.kind === "pointers" && (
                <>
                  <SectionHeading index={i + 1} label="Points to remember" icon={GraduationCap} />
                  <div className="rounded-2xl border border-red-200/80 bg-red-50/50 p-5 shadow-sm dark:border-red-900/50 dark:bg-red-950/20 sm:p-6">
                    <p className="text-[10px] font-black uppercase tracking-[0.16em] text-red-700 dark:text-red-300">What the examiner checks</p>
                    <ul className="mt-3 space-y-2.5">
                      {recap.examFocus.map((focus, fi) => (
                        <li key={focus} className="flex min-w-0 items-start gap-2.5 text-sm font-semibold leading-6 text-foreground/90">
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-red-500 text-[10px] font-black text-white shadow-sm" aria-hidden>
                            {fi + 1}
                          </span>
                          <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere]">{focus}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              {/* ── PAGE: Memory aids + the one-minute revision ─────────── */}
              {p.kind === "memory" && (
                <>
                  <SectionHeading index={i + 1} label={p.label} icon={Lightbulb} />
                  {recap.oneMinuteRevision && (
                    <div className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-5 shadow-sm dark:border-amber-900/50 dark:bg-amber-950/25 sm:p-6">
                      <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">
                        <Timer className="h-3.5 w-3.5" aria-hidden /> One-minute revision
                      </p>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-foreground/90">{recap.oneMinuteRevision}</p>
                    </div>
                  )}
                  {recap.memoryTricks.length > 0 && (
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {recap.memoryTricks.map((trick) => (
                        <li
                          key={trick}
                          className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-4 shadow-sm dark:border-amber-900/50 dark:bg-amber-950/25"
                        >
                          <p className="flex min-w-0 items-start gap-2 text-sm font-semibold leading-6 text-foreground/90">
                            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
                            <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere]">{trick}</span>
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}
            </section>
          ))}

          {/* The chapter's closing element in every mode. */}
          {chapterEndBar}
        </article>

      {/* ── Floating page pill (auto-hiding Kindle-style HUD) ────────────
          Fades away while reading; a tap on the reading area brings it
          back. Prev / counter (follows the scroll) / Next — the last
          page's Next becomes the Next chapter button. The strip itself
          never blocks the content beneath it; only the pill is
          clickable. Respects the mobile safe area. */}
      <nav
        aria-label="Page navigation"
        className={`pointer-events-none sticky bottom-0 z-40 flex justify-center px-4 pb-[max(0.625rem,env(safe-area-inset-bottom))] transition-all duration-300 ${
          showControls ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <div
          className={`flex max-w-full items-center gap-1 rounded-full border border-border bg-background/95 py-1.5 pl-1.5 pr-2 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.35)] backdrop-blur supports-[backdrop-filter]:bg-background/85 ${
            showControls ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <button
            type="button"
            onClick={goPrev}
            disabled={isFirstPage}
            aria-label="Previous page"
            title="Previous page"
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition ${
              isFirstPage
                ? "cursor-not-allowed text-muted-foreground/40"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="min-w-0 flex-1 px-1 text-center">
            <p className="truncate text-[10px] font-black uppercase tracking-[0.08em] sm:text-[11px] sm:tracking-[0.1em] text-muted-foreground">
              Page {currentPage + 1} <span className="text-muted-foreground/50">of {totalPages}</span>
              <span className="mx-1.5 text-muted-foreground/40">·</span>
              <span className="text-foreground/80">{activePage.label}</span>
            </p>
            <div className="mx-auto mt-1 flex max-w-[240px] items-center gap-0.5" aria-hidden>
              {pages.map((p, i) => (
                <span
                  key={`${p.kind}-${i}`}
                  className={`h-0.5 flex-1 rounded-full transition-all ${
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
                title={`Next chapter — ${next.chapter.syllabusTopic}`}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-br px-3.5 py-2 text-[11px] font-black text-white shadow-md transition hover:opacity-90 ${book.palette.gradient}`}
              >
                <span className="hidden sm:inline">Next chapter</span>
                <span className="sm:hidden">Next</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-dashed px-3.5 py-2 text-[11px] font-black text-muted-foreground">
                The end
              </span>
            )
          ) : (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next page"
              title="Next page"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-foreground text-background shadow-md transition hover:opacity-90"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </nav>
    </div>
  );
}
