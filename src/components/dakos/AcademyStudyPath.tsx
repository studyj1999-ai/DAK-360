"use client";

/**
 * DAK 360 Academy — Study Materials (the syllabus index)
 * ──────────────────────────────────────────────────────
 * THE single content list of an exam: the whole official MTS /
 * Postman / Mail Guard syllabus as ONE clean, professional index —
 * every topic letter and label exactly as printed in the
 * notification (Paper I Parts A & B, Paper II), each on one calm
 * line with a dotted leader and its chapter number and reading
 * time, like the contents page of a book. Topics tick themselves
 * off as their lessons are marked read.
 *
 * Each syllabus block opens with a real photograph from the
 * internet — one picked and checked by hand for its subject,
 * a true photograph with no stock watermarks, its source credited
 * in a small chip on the picture itself — so the index reads
 * like an illustrated contents page.
 *
 * A slim header strip carries the exam facts and progress in two
 * lines — no full-screen hero — and each syllabus block keeps its
 * colour identity in a thin edge, its topic letters and its
 * progress bar: quiet accents on a clean card.
 *
 * Data: src/data/academyStudyPath.ts (arrangement) +
 * academyChapters / academyGkMathsNotes (the lessons themselves).
 */

import { useMemo, useState } from "react";
import {
  Check,
  ChevronRight,
  ClipboardList,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import type { AcademyChapter } from "@/data/academyChapters";
import {
  chapterReadingMinutes,
  findBookOfChapter,
  type AcademyBook,
  type ExamTrack,
} from "@/data/academyLibrary";
import {
  isStudyPathUnitDone,
  studyPathSections,
  studyPathStats,
  studyPathUnitTotal,
  type StudyPathUnit,
} from "@/data/academyStudyPath";

/* Paper headers — the two papers of the index, with the official
   audience/duration/marks and a thin spectrum rule beneath. */
const PAPER_BANNERS: Record<
  "PAPER_I" | "PAPER_II",
  { title: string; audience: string; duration: string; marks: string; hairline: string }
> = {
  PAPER_I: {
    title: "Paper I — Basic Postal Knowledge and General Awareness",
    audience: "MTS · Postman · Mail Guard",
    duration: "60 minutes",
    marks: "100 marks · 50 questions",
    hairline: "linear-gradient(90deg,#f0abfc,#e879f9,#f43f5e,#fb923c)",
  },
  PAPER_II: {
    title: "Paper II — Knowledge of Postal Operations",
    audience: "Postman · Mail Guard only",
    duration: "30 minutes",
    marks: "50 marks · 25 questions",
    hairline: "linear-gradient(90deg,#fb7185,#fb923c,#fbbf24,#34d399)",
  },
};

/* One quiet colour family per syllabus block — the thin card edge,
   the topic letters, the Next tag and the progress bar speak it.
   Static Tailwind strings only. */
interface SectionStyle {
  /** The 3px card edge. */
  edge: string;
  /** Soft tint of the topic letter chips and the Next tag. */
  chip: string;
  /** Solid progress-bar colour. */
  bar: string;
  /** The Part A / Part B overline colour. */
  overline: string;
}

const SECTION_STYLE: Record<string, SectionStyle> = {
  "p1a-guide": {
    edge: "bg-rose-500",
    chip: "bg-rose-500/10 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
    bar: "bg-rose-500",
    overline: "text-rose-600 dark:text-rose-400",
  },
  "p1a-manual5": {
    edge: "bg-violet-500",
    chip: "bg-violet-500/10 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
    bar: "bg-violet-500",
    overline: "text-violet-600 dark:text-violet-400",
  },
  "p1b-gk": {
    edge: "bg-emerald-500",
    chip: "bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    bar: "bg-emerald-500",
    overline: "text-emerald-600 dark:text-emerald-400",
  },
  "p1b-maths": {
    edge: "bg-amber-500",
    chip: "bg-amber-500/15 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    bar: "bg-amber-500",
    overline: "text-amber-600 dark:text-amber-400",
  },
  "p2-guide": {
    edge: "bg-fuchsia-500",
    chip: "bg-fuchsia-500/10 text-fuchsia-700 dark:bg-fuchsia-500/15 dark:text-fuchsia-300",
    bar: "bg-fuchsia-500",
    overline: "text-fuchsia-600 dark:text-fuchsia-400",
  },
  "p2-manual6": {
    edge: "bg-orange-500",
    chip: "bg-orange-500/10 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300",
    bar: "bg-orange-500",
    overline: "text-orange-600 dark:text-orange-400",
  },
  "p2-manual7": {
    edge: "bg-teal-500",
    chip: "bg-teal-500/10 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300",
    bar: "bg-teal-500",
    overline: "text-teal-600 dark:text-teal-400",
  },
};

/** Neutral fallback for any block added later without a colour. */
const FALLBACK_STYLE: SectionStyle = {
  edge: "bg-rose-500",
  chip: "bg-muted text-muted-foreground",
  bar: "bg-muted-foreground/60",
  overline: "text-muted-foreground",
};

/* ── Real photographs — one per syllabus block, matched to the block's
   source book: an India Post office for the Guide, a bundle of letters
   for Volume V's definitions, India Gate for General Awareness, an
   abacus for Arithmetic, a postman delivering for Paper II, the red
   GPO letter box for the postmen's Volume VI and a steam locomotive
   for the Railway Mail Service. Each was checked one by one — a real
   photograph, no stock watermarks, no drawings — and carries its
   source as a small chip on the picture. */
const SECTION_PHOTO: Record<string, { src: string; alt: string; credit: string }> = {
  "p1a-guide": {
    src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/1393c0e89285.jpg",
    alt: "An India Post office building with its red postal signboard",
    credit: "X",
  },
  "p1a-manual5": {
    src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/48beec084103.jpeg",
    alt: "A bundle of letters tied with twine",
    credit: "Pexels",
  },
  "p1b-gk": {
    src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/903e799890cd.jpg",
    alt: "India Gate, New Delhi, in daylight",
    credit: "Unsplash",
  },
  "p1b-maths": {
    src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/5f44a23dd188.jpg",
    alt: "A wooden abacus with colourful beads on a desk",
    credit: "The Longevity Store",
  },
  "p2-guide": {
    src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/a4b36c9b3cd8.jpg",
    alt: "A postman handing a letter to a woman at her door, his bicycle beside him",
    credit: "The Hindu",
  },
  "p2-manual6": {
    src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/627c61d57f90.jpg",
    alt: "The red letter box of a General Post Office in India",
    credit: "Unsplash",
  },
  "p2-manual7": {
    src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/af0e5ae57d31.jpeg",
    alt: "A steam locomotive running on the rails",
    credit: "Pexels",
  },
};

const FILTERS = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "done", label: "Completed" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

export default function AcademyStudyPath({
  examTrack,
  readChapterIds,
  readGkMathsTopicIds,
  onOpenChapter,
  onOpenGkMathsTopic,
  onOpenSyllabus,
}: {
  examTrack: ExamTrack;
  readChapterIds: string[];
  readGkMathsTopicIds: string[];
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
  onOpenGkMathsTopic: (topicId: string) => void;
  /** Open the Syllabus sheet (from the Papers III & IV note). */
  onOpenSyllabus?: () => void;
}) {
  const [filter, setFilter] = useState<FilterId>("all");

  const stats = useMemo(
    () => studyPathStats(readChapterIds, readGkMathsTopicIds),
    [readChapterIds, readGkMathsTopicIds]
  );

  /* Chapter lookups resolved once — the row meta and the open
     actions share them. */
  const chapterIndex = useMemo(() => {
    const map = new Map<string, { book: AcademyBook; chapter: AcademyChapter }>();
    for (const section of studyPathSections) {
      for (const unit of section.units) {
        for (const chapterId of unit.lesson.chapterIds ?? []) {
          if (map.has(chapterId)) continue;
          const book = findBookOfChapter(chapterId);
          const chapter = book?.chapters.find((c) => c.id === chapterId);
          if (book && chapter) map.set(chapterId, { book, chapter });
        }
      }
    }
    return map;
  }, []);

  function openChapterById(chapterId: string) {
    const entry = chapterIndex.get(chapterId);
    if (entry) onOpenChapter(entry.book, entry.chapter);
  }

  /** Open a unit's primary lesson — the first unread chapter (or the quick note). */
  function openUnit(unit: StudyPathUnit) {
    if (unit.lesson.kind === "gkmaths" && unit.lesson.gkMathsTopicId) {
      onOpenGkMathsTopic(unit.lesson.gkMathsTopicId);
      return;
    }
    const chapterIds = unit.lesson.chapterIds ?? [];
    if (chapterIds.length === 0) return;
    const target = chapterIds.find((id) => !readChapterIds.includes(id)) ?? chapterIds[0];
    openChapterById(target);
  }

  function unitDone(unit: StudyPathUnit) {
    return isStudyPathUnitDone(unit, readChapterIds, readGkMathsTopicIds);
  }

  function unitVisible(unit: StudyPathUnit) {
    if (filter === "all") return true;
    const done = unitDone(unit);
    return filter === "done" ? done : !done;
  }

  /** The right-hand index meta of a row — chapter number and reading
      time, or the GK & Maths note tag. */
  function unitMeta(unit: StudyPathUnit): string | null {
    if (unit.lesson.kind === "gkmaths") return "GK note";
    const chapterIds = unit.lesson.chapterIds ?? [];
    const first = chapterIds.length > 0 ? chapterIndex.get(chapterIds[0]) : undefined;
    if (!first) return null;
    const indexInBook = first.book.chapters.findIndex((c) => c.id === first.chapter.id) + 1;
    const minutes = chapterReadingMinutes(first.chapter);
    const extra = chapterIds.length > 1 ? ` +${chapterIds.length - 1}` : "";
    return `Ch ${indexInBook}${extra} · ${minutes} min`;
  }

  /* A non-MTS track never opens this view, but the guard keeps the
     component honest on its own. */
  if (examTrack.id !== "mts-pm-mg") {
    return (
      <div className="mx-auto max-w-3xl rounded-xl border border-dashed bg-muted/40 p-5 text-center text-sm text-muted-foreground">
        The syllabus study path follows the official MTS · Postman · Mail Guard notification.
        Switch to that exam from the picker to study it chapter by chapter.
      </div>
    );
  }

  const nextUnit = stats.next;

  return (
    <div className="mx-auto max-w-4xl space-y-3 px-1 pb-4">
      {/* ── The index header — a slim facts strip, not a hero ──── */}
      <section
        aria-labelledby="study-path-title"
        className="relative overflow-hidden rounded-xl border bg-card shadow-sm"
      >
        <span
          className="absolute inset-x-0 top-0 h-[3px]"
          style={{ background: "linear-gradient(90deg,#f43f5e,#fb923c,#fbbf24,#34d399,#22d3ee,#e879f9)" }}
          aria-hidden="true"
        />
        <div className="p-3 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h1 id="study-path-title" className="text-base font-black tracking-tight sm:text-lg">
                Study Materials
              </h1>
              <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                DAK 360 Academy · the official syllabus, topic by topic
              </p>
            </div>
            {nextUnit ? (
              <button
                type="button"
                onClick={() => openUnit(nextUnit.unit)}
                className="inline-flex max-w-full shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-[11px] font-black text-primary-foreground shadow-sm transition hover:opacity-90"
              >
                <PlayCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="min-w-0 truncate">Study next · {nextUnit.unit.label}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  const first = studyPathSections[0]?.units[0];
                  if (first) openUnit(first);
                }}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-black transition hover:bg-muted"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Revise from the top
              </button>
            )}
          </div>

          {/* Exam facts — one calm inline line */}
          <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] font-bold text-muted-foreground sm:text-[11px]">
            <span>{studyPathUnitTotal} topics</span>
            <span aria-hidden="true">·</span>
            <span>150 marks</span>
            <span aria-hidden="true">·</span>
            <span>50 + 25 questions</span>
            <span aria-hidden="true">·</span>
            <span>−0.25 negative marking</span>
          </p>
          <div className="mt-1.5 flex items-center gap-2">
            <div className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400 transition-all"
                style={{ width: `${stats.percent}%` }}
              />
            </div>
            <span className="shrink-0 text-[10px] font-black tabular-nums text-muted-foreground">
              {stats.done}/{stats.total} read
            </span>
          </div>
        </div>
      </section>

      {/* ── Filter row ──────────────────────────────────────────── */}
      <div
        role="group"
        aria-label="Filter index topics"
        className="flex flex-wrap items-center gap-1.5 px-1"
      >
        {FILTERS.map((option) => {
          const isActive = filter === option.id;
          const count =
            option.id === "all"
              ? stats.total
              : option.id === "pending"
                ? stats.total - stats.done
                : stats.done;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setFilter(option.id)}
              aria-pressed={isActive}
              className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.1em] transition sm:text-[11px] ${
                isActive
                  ? "bg-foreground text-background shadow-sm"
                  : "border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {option.label} · {count}
            </button>
          );
        })}
      </div>

      {/* ── The index — paper by paper, block by block ──────────── */}
      {studyPathSections.map((section, sectionIndex) => {
        const style = SECTION_STYLE[section.id] ?? FALLBACK_STYLE;
        const visibleUnits = section.units.filter(unitVisible);
        if (visibleUnits.length === 0 && filter !== "all") return null;

        const banner = PAPER_BANNERS[section.paperCode];
        const doneInSection = section.units.filter(unitDone).length;
        const sectionPercent = Math.round((doneInSection / section.units.length) * 100);
        /* "Paper I · Part A" → the part stands under the paper header. */
        const partOverline = section.partLabel.split("·").pop()?.trim() ?? section.partLabel;
        const photo = SECTION_PHOTO[section.id];

        return (
          <section
            key={section.id}
            id={`path-sec-${section.id}`}
            aria-labelledby={`path-${section.id}`}
            className="scroll-mt-14 space-y-2.5"
          >
            {/* Paper header — clean typographic heading with a thin
                spectrum rule, printed once per paper change. */}
            {sectionIndex === 0 ||
            studyPathSections[sectionIndex - 1].paperCode !== section.paperCode ? (
              <header className="pt-1">
                <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1 pb-1.5">
                  <div className="min-w-0">
                    <h2 className="text-[13px] font-black uppercase leading-tight tracking-[0.05em] sm:text-sm">
                      {banner.title}
                    </h2>
                    <p className="mt-0.5 text-[10px] font-bold text-muted-foreground">{banner.audience}</p>
                  </div>
                  <p className="shrink-0 text-[10px] font-bold text-muted-foreground">
                    {banner.duration} · {banner.marks}
                  </p>
                </div>
                <span
                  className="block h-[3px] rounded-full"
                  style={{ background: banner.hairline }}
                  aria-hidden="true"
                />
              </header>
            ) : null}

            {/* Block — one source book of the paper, a clean contents list,
                opening with its real photograph. */}
            <article className="relative overflow-hidden rounded-xl border bg-card shadow-sm">
              <span
                className={`absolute left-0 top-0 h-full w-[3px] ${style.edge}`}
                aria-hidden="true"
              />
              {photo ? (
                <figure className="relative m-0">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="block h-28 w-full bg-muted object-cover sm:h-36"
                  />
                  {/* The picture melts into the card — a scrim from the
                      card's own colour — and its source sits as a chip. */}
                  <span
                    className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-card via-card/60 to-transparent"
                    aria-hidden="true"
                  />
                  <figcaption className="absolute bottom-1.5 right-2 rounded-full bg-black/40 px-2 py-0.5 text-[8px] font-bold text-white/85 backdrop-blur-sm">
                    Photo · {photo.credit}
                  </figcaption>
                </figure>
              ) : null}
              <div className="p-3 pl-4 sm:p-3.5 sm:pl-[1.1rem]">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <div className="flex min-w-0 items-baseline gap-2">
                    <span
                      className={`shrink-0 text-[9px] font-black uppercase tracking-[0.16em] ${style.overline}`}
                    >
                      {partOverline}
                    </span>
                    <h3
                      id={`path-${section.id}`}
                      className="min-w-0 truncate text-[13px] font-extrabold tracking-tight"
                    >
                      {section.source}
                    </h3>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="text-[10px] font-semibold text-muted-foreground">
                      {section.questionsLabel}
                    </span>
                    <span className="text-[10px] font-black tabular-nums text-muted-foreground">
                      {doneInSection}/{section.units.length}
                    </span>
                    <div className="h-1 w-12 overflow-hidden rounded-full bg-muted sm:w-14">
                      <div
                        className={`h-full rounded-full ${style.bar} transition-all`}
                        style={{ width: `${sectionPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
                {section.note ? (
                  <p className="mt-1 text-[10px] leading-4 text-muted-foreground">{section.note}</p>
                ) : null}

                {/* Topics — one clean index line per lettered topic. */}
                <ul className="mt-2 space-y-0.5">
                  {visibleUnits.map((unit) => {
                    const done = unitDone(unit);
                    const isNext = nextUnit?.unit.id === unit.id;
                    const meta = unitMeta(unit);
                    return (
                      <li key={unit.id}>
                        {/* The whole row opens the lesson */}
                        <button
                          type="button"
                          onClick={() => openUnit(unit)}
                          title={`${unit.label}${unit.note ? ` — ${unit.note}` : ""}`}
                          className="group flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left transition hover:bg-muted/70 focus-visible:bg-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-2.5 sm:px-2.5"
                        >
                          <span
                            className={`grid h-5 w-5 shrink-0 place-items-center rounded-md text-[10px] font-black ${
                              done
                                ? "bg-emerald-500/15 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
                                : style.chip
                            }`}
                            aria-hidden="true"
                          >
                            {done ? <Check className="h-3 w-3" /> : unit.letter}
                          </span>
                          <span
                            className={`min-w-0 truncate text-xs font-semibold leading-snug sm:text-[13px] ${
                              done ? "text-muted-foreground/75" : "text-foreground"
                            }`}
                          >
                            ({unit.letter}) {unit.label}
                          </span>
                          {/* Dotted leader — the contents-page rule */}
                          <span
                            className="mx-0.5 hidden h-0 min-w-3 flex-1 translate-y-[3px] border-b-2 border-dotted border-muted-foreground/30 sm:block"
                            aria-hidden="true"
                          />
                          {isNext ? (
                            <span
                              className={`hidden shrink-0 rounded px-1.5 py-px text-[9px] font-black uppercase tracking-[0.14em] sm:inline ${style.chip}`}
                            >
                              Next
                            </span>
                          ) : null}
                          {meta ? (
                            <span className="shrink-0 text-[10px] font-medium tabular-nums text-muted-foreground sm:w-[4.75rem] sm:text-right">
                              {meta}
                            </span>
                          ) : null}
                          <ChevronRight
                            className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50 transition group-hover:translate-x-0.5 group-hover:text-primary"
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    );
                  })}
                  {visibleUnits.length === 0 ? (
                    <li className="rounded-lg border border-dashed bg-muted/30 p-3 text-center text-xs font-semibold text-muted-foreground">
                      No {filter === "pending" ? "pending" : "completed"} topics in this block yet.
                    </li>
                  ) : null}
                </ul>
              </div>
            </article>
          </section>
        );
      })}

      {/* ── Papers III & IV — the language and skill tests have no
           manual chapters; the Syllabus sheet carries their pattern ── */}
      {onOpenSyllabus ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed bg-muted/40 p-3.5">
          <div className="min-w-0">
            <p className="text-sm font-bold">Papers III &amp; IV — the language and skill tests</p>
            <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
              Not taught by manual chapters: Paper III is the local-language test, Paper IV the typing
              test. See their official pattern and pass marks in the Syllabus sheet.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSyllabus}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-black transition hover:bg-muted"
          >
            <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" /> Open the Syllabus sheet
          </button>
        </div>
      ) : null}

      {/* ── Footnote ─────────────────────────────────────────── */}
      <p className="flex items-center justify-center gap-1.5 px-1 pb-2 text-center text-[10px] font-medium text-muted-foreground">
        <ClipboardList className="h-3 w-3" aria-hidden="true" />
        {studyPathUnitTotal} topics in official order · every topic opens its own lesson.
      </p>
    </div>
  );
}
