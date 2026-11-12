"use client";

/**
 * Academy Chapter Reader — the study experience.
 *
 * One chapter, arranged as a calm, professional lesson page:
 * a slim sticky reading bar, a gradient chapter hero with the
 * syllabus position strip, a brand-red "at a glance" stat row,
 * and clearly-labelled study sections in a centered reading
 * column (start here → real example → workflow → diagrams &
 * official data → deep dive → official-volume extracts →
 * numbered rules → exam focus → PYQs → memory tricks →
 * one-minute revision), closing with prev/next navigation.
 * Simple and professional: neutral cards, one brand accent,
 * and a slow three-tone rotation on the rule cards.
 */

import { useEffect, useState } from "react";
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

const SECTION_ANCHORS = [
  { id: "start", label: "Start here" },
  { id: "example", label: "Real example" },
  { id: "workflow", label: "Workflow" },
  { id: "diagrams", label: "Diagrams & data" },
  { id: "deep", label: "Deep dive" },
  { id: "volumes", label: "Official volumes" },
  { id: "rules", label: "Rules" },
  { id: "exam", label: "Exam focus" },
  { id: "pyq", label: "PYQ practice" },
  { id: "tricks", label: "Memory tricks" },
  { id: "revision", label: "One-minute revision" },
] as const;

/* Chapters presented as a per-rule dictionary (ch-34, the 14-mark
   definitions block) replace the deep-dive wall and the rules block with a
   single card gallery — one rule per card, so nothing ever repeats. */
const DICTIONARY_ANCHORS = [
  { id: "start", label: "Start here" },
  { id: "example", label: "Real example" },
  { id: "workflow", label: "Family map" },
  { id: "diagrams", label: "Diagrams & data" },
  { id: "dictionary", label: "The dictionary" },
  { id: "exam", label: "Exam focus" },
  { id: "pyq", label: "PYQ practice" },
  { id: "tricks", label: "Memory tricks" },
  { id: "revision", label: "One-minute revision" },
] as const;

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
    plain: "text-amber-700 dark:text-amber-300",
  },
  {
    edge: "border-teal-200/80 dark:border-teal-900/50",
    head: "border-teal-100 bg-teal-50/60 dark:border-teal-900/40 dark:bg-teal-950/25",
    label: "text-teal-800 dark:text-teal-200",
    chip: "bg-teal-600 dark:bg-teal-700",
    quote: "border-teal-300/90 dark:border-teal-800",
    plain: "text-teal-700 dark:text-teal-300",
  },
  {
    edge: "border-rose-200/80 dark:border-rose-900/50",
    head: "border-rose-100 bg-rose-50/60 dark:border-rose-900/40 dark:bg-rose-950/25",
    label: "text-rose-800 dark:text-rose-200",
    chip: "bg-rose-500 dark:bg-rose-600",
    quote: "border-rose-300/90 dark:border-rose-800",
    plain: "text-rose-700 dark:text-rose-300",
  },
] as const;

/* ── Dictionary card tones — matching the rule cycle ──────────────────
   For the ch-34 card gallery: the same three muted tones as the rule
   cards, on flat surfaces — calm in day mode, deep and quiet at night. */

const DEF_TINTS = [
  { chip: "bg-amber-500 dark:bg-amber-600", card: "bg-amber-50/60 dark:bg-amber-950/25", edge: "border-amber-200/90 dark:border-amber-900/50", term: "text-amber-900 dark:text-amber-100", label: "text-amber-700 dark:text-amber-300", line: "border-l-amber-400 dark:border-l-amber-700", sub: "bg-amber-100/50 dark:bg-amber-950/40" },
  { chip: "bg-teal-600 dark:bg-teal-700", card: "bg-teal-50/60 dark:bg-teal-950/25", edge: "border-teal-200/90 dark:border-teal-900/50", term: "text-teal-900 dark:text-teal-100", label: "text-teal-700 dark:text-teal-300", line: "border-l-teal-400 dark:border-l-teal-700", sub: "bg-teal-100/50 dark:bg-teal-950/40" },
  { chip: "bg-rose-500 dark:bg-rose-600", card: "bg-rose-50/60 dark:bg-rose-950/25", edge: "border-rose-200/90 dark:border-rose-900/50", term: "text-rose-900 dark:text-rose-100", label: "text-rose-700 dark:text-rose-300", line: "border-l-rose-400 dark:border-l-rose-700", sub: "bg-rose-100/50 dark:bg-rose-950/40" },
] as const;

function SectionHeading({
  index,
  label,
  icon: Icon,
  tint,
}: {
  index: number;
  label: string;
  icon: typeof Timer;
  tint: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl text-[11px] font-black ${tint}`}>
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

  // Premium upgrade layers: the visual pack (infographic diagrams +
  // official data) and the study pack (official-volume extracts, tables,
  // extra rules and extra PYQs) enrich this chapter's lesson.
  const visualPack = getChapterVisualPack(chapter.id);
  const studyPack = getStudyPack(chapter.id);
  const showDiagrams = !!visualPack;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [chapter.id]);

  const indexInBook = book.chapters.findIndex((c) => c.id === chapter.id);
  const totalInBook = book.chapters.length;
  const minutes = chapterReadingMinutes(chapter);
  const next = nextChapterInTrack(examTrack, chapter.id);
  const previous = previousChapterInTrack(examTrack, chapter.id);
  const crossBookNext = next && next.book.id !== book.id;
  const crossBookPrev = previous && previous.book.id !== book.id;
  const alsoIn = examTrack.papers.length > 1 ? alsoAskedIn(chapter.id) : null;
  // Single-paper exams (PA/SA) serve chapters as Part A of the one paper;
  // multi-paper exams show the chapter's own paper tag.
  const paperTag = examTrack.papers.length === 1 ? "Part A" : chapter.paper;
  const paragraphs = chapter.detailedExplanation.split(/\n\n+/).filter(Boolean);

  /* Dictionary chapters (ch-34): the verbatim rule cards ARE the chapter —
     the deep dive, official-volume extracts and rules blocks would only
     restate the cards, so they stay off and nothing repeats scrolling. */
  const dictionary: Vol5Definition[] = chapter.vol5Definitions ?? [];
  const hasDictionary = dictionary.length > 0;
  const showVolumes = !hasDictionary && !!studyPack && (studyPack.officialExtracts.length > 0 || studyPack.officialTables.length > 0);
  const anchors = (hasDictionary ? DICTIONARY_ANCHORS : SECTION_ANCHORS).filter(
    (anchor) =>
      (anchor.id !== "diagrams" || showDiagrams) && (anchor.id !== "volumes" || showVolumes)
  );
  const sectionNo = (id: string) => anchors.findIndex((a) => a.id === id) + 1;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* ── Sticky reading bar ───────────────────────────────────────────
          Solid opaque toolbar, flush with the top of the scroll viewport
          (negative top offsets cancel main's p-4/lg:p-6 padding so no
          content sliver shows above it). Content slides cleanly
          underneath — no translucency, no backdrop blur. */}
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

      {/* ── Chapter hero ───────────────────────────────────────────────── */}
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
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/85">{chapter.subject} · arranged as a complete lesson with rules, exam focus and practice.</p>
          {/* Infographic syllabus position — exactly where this chapter sits
              in the official exam syllabus: track → paper → manual → topic. */}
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

      {/* ── Chapter at a glance — animated infographic stat row ───────── */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Chapter at a glance">
        <StatTile icon={<Clock3 className="h-5 w-5" />} value={minutes} suffix=" min" label="Reading time" />
        <StatTile icon={<ListOrdered className="h-5 w-5" />} value={chapter.visualWorkflow.length} label="Workflow steps" />
        <StatTile icon={<Scale className="h-5 w-5" />} value={hasDictionary ? dictionary.length : (chapter.importantRules?.length ?? 0) + (studyPack?.extraRules.length ?? 0)} label={hasDictionary ? "Definitions" : "Key rules"} />
        <StatTile icon={<NotebookPen className="h-5 w-5" />} value={chapter.pyqs.length + (studyPack?.extraPyqs.length ?? 0)} label="PYQ practice" />
      </div>

      {/* ── Reading body: sidebar + centered column ────────────────────── */}
      <div className="mx-auto flex max-w-5xl items-start gap-8">
        <nav aria-label="On this page" className="sticky top-24 hidden w-44 shrink-0 xl:block">
          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-muted-foreground">On this page</p>
          <ol className="mt-3 space-y-1.5">
            {anchors.map((anchor, i) => (
              <li key={anchor.id}>
                <a
                  href={`#${anchor.id}`}
                  className="group flex items-center gap-2 rounded-lg px-2 py-1 text-xs font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                  <span className="text-[9px] font-black text-muted-foreground/60 group-hover:text-primary">{String(i + 1).padStart(2, "0")}</span>
                  {anchor.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="mx-auto w-full max-w-3xl space-y-10 sm:space-y-12">
          {/* Start here */}
          <section id="start" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("start")} label="Start here" icon={Sparkles} tint="bg-primary/10 text-primary" />
            <div className="rounded-2xl border border-border border-l-4 border-l-amber-400/90 bg-card p-5 shadow-sm dark:border-l-amber-600/80 sm:p-6">
              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">The simple idea</p>
              <p className="mt-2.5 text-base leading-8 text-foreground/90 sm:text-lg sm:leading-9">{chapter.beginnerExplanation}</p>
            </div>
          </section>

          {/* Real postal example */}
          <section id="example" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("example")} label="A day at the post office" icon={MapPin} tint="bg-primary/10 text-primary" />
            <div className="rounded-2xl border border-border border-l-4 border-l-rose-400/90 bg-card p-5 shadow-sm dark:border-l-rose-600/80 sm:p-6">
              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-rose-700 dark:text-rose-300">Real postal example</p>
              <p className="mt-2.5 text-[15px] leading-8 text-foreground/90">{chapter.realPostalExample}</p>
            </div>
          </section>

          {/* Workflow: numbered step flow */}
          <section id="workflow" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("workflow")} label="The workflow, step by step" icon={ListOrdered} tint="bg-primary/10 text-primary" />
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

          {/* 05 — Digital diagrams & official data (premium pack) */}
          {visualPack && (
            <section id="diagrams" className="scroll-mt-24 space-y-4">
              <SectionHeading
                index={sectionNo("diagrams")}
                label={`Diagrams & official data (${visualPack.diagrams.length})`}
                icon={BarChart3}
                tint="bg-primary/10 text-primary"
              />
              <ChapterDiagramBoard pack={visualPack} />
            </section>
          )}

          {/* 06 — Deep dive (classic chapters) / The dictionary (ch-34) */}
          {hasDictionary ? (
            <section id="dictionary" aria-label="The definitions dictionary" className="scroll-mt-24 space-y-5">
              <SectionHeading index={sectionNo("dictionary")} label={`The complete dictionary — word by word (${dictionary.length} definitions)`} icon={BookMarked} tint="bg-primary/10 text-primary" />
              <p className="-mt-1 text-xs font-semibold leading-5 text-muted-foreground">
                Extracted exactly as printed in {VOL5_SOURCE} — no paraphrasing, no additions. Every rule is its own card in the book&apos;s own order; the book&apos;s sub-clauses, NOTEs and examples appear as separate blocks inside each card, each with proper space. Nothing here is repeated anywhere else on this page.
              </p>
              <div className="space-y-5">
                {dictionary.map((def, i) => {
                  const t = DEF_TINTS[i % DEF_TINTS.length];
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
          ) : (
            <>
          {/* Deep dive */}
          <section id="deep" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("deep")} label="The complete chapter" icon={BookOpen} tint="bg-primary/10 text-primary" />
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

          {/* 08 — From the official volumes (study pack) */}
          {showVolumes && studyPack && (
            <section id="volumes" className="scroll-mt-24 space-y-4">
              <SectionHeading
                index={sectionNo("volumes")}
                label={`From the official volumes (${studyPack.officialExtracts.length + studyPack.officialTables.length})`}
                icon={BookMarked}
                tint="bg-primary/10 text-primary"
              />
              <OfficialVolumesBlock pack={studyPack} />
            </section>
          )}

          {/* Rules: open premium cards, one per rule/clause. Each card
              carries one of three muted tones; the rule text is split on
              blank lines so every sub-clause, proviso and Note reads as
              its own indented block with clear spacing. */}
          <section id="rules" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("rules")} label={`Rules that matter (${(chapter.importantRules?.length ?? 0) + (studyPack?.extraRules.length ?? 0)})`} icon={Scale} tint="bg-primary/10 text-primary" />
            <div className="space-y-3">
              {[...(chapter.importantRules ?? []), ...(studyPack?.extraRules ?? [])].map((rule, i) => {
                const tint = RULE_TINTS[i % RULE_TINTS.length];
                const blocks = rule.ruleText.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
                return (
                  <div key={rule.ruleNumber} className={`overflow-hidden rounded-2xl border bg-card shadow-sm ${tint.edge}`}>
                    <div className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 ${tint.head}`}>
                      <span className={`inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.12em] ${tint.label}`}>
                        <span className={`grid h-6 w-6 place-items-center rounded-full ${tint.chip} text-[10px] font-black text-white shadow-sm`} aria-hidden>
                          {i + 1}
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
                      <p className="text-sm leading-7 text-muted-foreground">
                        <span className={`font-black ${tint.plain}`}>In plain words — </span>
                        {rule.plainExplanation}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
            </>
          )}

          {/* 09 — Exam focus: numbered target list */}
          <section id="exam" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("exam")} label="Exam focus" icon={GraduationCap} tint="bg-primary/10 text-primary" />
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

          {/* 10 — PYQ practice: numbered question chips */}
          <section id="pyq" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("pyq")} label={`PYQ practice (${chapter.pyqs.length + (studyPack?.extraPyqs.length ?? 0)})`} icon={NotebookPen} tint="bg-primary/10 text-primary" />
            <div className="space-y-3">
              {[...chapter.pyqs, ...(studyPack?.extraPyqs ?? [])].map((pyq, i) => {
                const open = !!revealed[String(i)];
                return (
                  <div key={`${pyq.year}-${i}`} className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                    <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/50 px-4 py-2.5 dark:bg-muted/30">
                      <span className="grid h-6 shrink-0 place-items-center rounded-full bg-foreground px-2 text-[10px] font-black text-background shadow-sm" aria-label={`Question ${i + 1}`}>
                        Q{i + 1}
                      </span>
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">PYQ {pyq.year}</span>
                      <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-muted-foreground">{pyq.examCode.replace("_", " ")}</span>
                    </div>
                    <div className="p-4 sm:p-5">
                      <p className="text-sm font-bold leading-7">{pyq.question}</p>
                      <button
                        type="button"
                        onClick={() => setRevealed((state) => ({ ...state, [String(i)]: !state[String(i)] }))}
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

          {/* Memory tricks: quiet amber note cards */}
          <section id="tricks" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("tricks")} label="Memory tricks" icon={Lightbulb} tint="bg-primary/10 text-primary" />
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

          {/* 12 — One-minute revision */}
          <section id="revision" className="scroll-mt-24 space-y-4">
            <SectionHeading index={sectionNo("revision")} label="One-minute revision" icon={Timer} tint="bg-primary/10 text-primary" />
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
        </article>
      </div>

      {/* ── Prev / next navigation ─────────────────────────────────────── */}
      <nav aria-label="Chapter navigation" className="mx-auto grid max-w-5xl gap-3 sm:grid-cols-2">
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
            <span className="text-xs font-bold text-muted-foreground">You reached the end of this exam's study materials.</span>
          </div>
        )}
      </nav>
    </div>
  );
}
