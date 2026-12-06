"use client";

/**
 * Academy Syllabus Sheet — the official exam pattern as a rich,
 * digital-infographic syllabus poster.
 *
 * Every paper, part, topic group and single topic of the official
 * MTS / Postman / Mail Guard syllabus is listed word-for-word (nothing
 * dropped), then made visual: marks donuts, question-allocation bars,
 * the exam-day journey, per-paper stat tiles, expandable topic groups
 * whose rows deep-link straight into the Academy chapter lessons, the
 * Paper III language-test marks bars with the North-East exception,
 * and the Paper IV 600-key-depression band meter.
 *
 * All content is local and static (src/data/academyLibrary.ts).
 */

import { useState } from "react";
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock,
  FileText,
  GraduationCap,
  Keyboard,
  MapPin,
  MousePointerClick,
  Sparkles,
  Target,
  Timer,
  Trophy,
  Youtube,
} from "lucide-react";
import {
  CountUp,
  DonutChart,
  HBarList,
  ProcessFlow,
  StatTile,
} from "@/components/dakos/infographics/InfographicKit";
import type { AcademyChapter } from "@/data/academyChapters";
import {
  academyBooks,
  findBookOfChapter,
  syllabusTopicCount,
  type AcademyBook,
  type ExamTrack,
  type PaSaPatternFacts,
  type SyllabusGroup,
  type SyllabusPaper,
  type SyllabusPart,
  type SyllabusTopic,
} from "@/data/academyLibrary";

/* Group accent colours — one per official source book of the syllabus. */
const GROUP_COLORS: Record<string, string> = {
  "Post Office Guide Part I": "#e11d48",
  "Post Office Guide Part II": "#be123c",
  "Postal Manual Volume V": "#8b5cf6",
  "Postal Manual Volume VI – Part III": "#f97316",
  "Postal Manual Vol. VII": "#6366f1",
  "General Awareness": "#f59e0b",
  "Basic Arithmetic": "#10b981",
  /* PA/SA LDCE syllabus groups */
  "Basic terminologies related to IT & Modernisation project": "#0ea5e9",
  "Products and Services": "#14b8a6",
  "Postal Manual Volume VI & updated SB Orders": "#f97316",
  "Postal Manual Volume VII & Foreign Post Manual": "#6366f1",
  "General Awareness / Knowledge": "#f59e0b",
  "Reasoning and Analytical Ability": "#8b5cf6",
  "Skill test": "#0f766e",
};

const PAPER_DONUT_COLORS = ["#e11d48", "#f59e0b", "#10b981", "#6366f1"];

function groupColor(group: SyllabusGroup): string {
  return GROUP_COLORS[group.label] ?? "#e11d48";
}

export default function AcademySyllabusSheet({
  examTrack,
  onOpenChapter,
}: {
  examTrack: ExamTrack;
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
}) {
  const comingSoon = examTrack.status === "coming-soon";
  const papers = examTrack.papers;
  const pattern = examTrack.pattern ?? null;
  const isPaSa = examTrack.id === "pa-sa";

  const totalMarks = papers.reduce((sum, p) => sum + p.marksNumeric, 0);
  const totalMinutes = papers.reduce((sum, p) => sum + p.minutesNumeric, 0);
  const totalQuestions = papers.reduce((sum, p) => sum + (p.questionsNumeric ?? 0), 0);
  const totalTopics = syllabusTopicCount(papers);

  // The syllabus reads two ways: arranged exactly as the official notification
  // prints it (papers, parts, manuals, lettered topics — the default), or as
  // the visual poster below. The PA/SA track keeps its poster sheet as before.
  const [viewMode, setViewMode] = useState<"notification" | "poster">("notification");
  const noticeMode = !isPaSa && viewMode === "notification";

  // Expandable groups — every group starts collapsed, one tap opens it.
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const toggleGroup = (key: string) =>
    setOpenGroups((state) => ({ ...state, [key]: !state[key] }));

  const allGroupKeys = papers.flatMap((paper) =>
    paper.groups.map((group) => `${paper.code}::${group.label}`)
  );
  const allOpen = allGroupKeys.every((key) => openGroups[key]);
  const setAllGroups = (open: boolean) =>
    setOpenGroups(Object.fromEntries(allGroupKeys.map((key) => [key, open])));

  return (
    <div className="space-y-5">
      {/* ── Hero — the whole exam on one poster ─────────────────────────── */}
      <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-red-800 via-rose-600 to-amber-500 p-6 text-white shadow-xl sm:p-8">
        <div className="absolute -right-14 -top-16 h-56 w-56 rounded-full bg-orange-400/25 blur-3xl" aria-hidden />
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em]">
              <ClipboardList className="h-3.5 w-3.5" /> Official syllabus — every postal topic listed
            </div>
            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">{examTrack.title}</h1>
            <p className="mt-3 text-sm leading-6 text-white/85">
              {comingSoon
                ? "The standing official PA/SA LDCE pattern with the postal-knowledge syllabus — every postal paper part, topic group and single topic copied word-for-word, each with a study note and a YouTube class to watch. The general-studies and arithmetic half of Paper I is general exam practice, so it stays out of this postal sheet. The last cycle's exam day has passed; this sheet stays ready for the next cycle. Study materials are being added gradually; nothing from another exam's shelf is shown inside it."
                : "The complete official pattern with every paper, part, topic group and single topic — copied word-for-word from the syllabus, then made visual. Tap any group to expand it; topics that have a lesson open it directly."}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:w-72">
            <SheetStat label="Papers" value={String(papers.length)} />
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
            <span className="font-black">Study materials being added gradually.</span> The pattern and the postal syllabus below
            are real and official — every postal topic carries a study note and a YouTube class — while the PA/SA chapter series,
            PYQ sets and typing-test guidance are still being written. The general-studies and arithmetic half of Paper I is
            general exam practice, not postal material, so it is not carried here. This track borrows nothing from the
            MTS · Postman · Mail Guard shelf — study that complete track from the exam picker until the PA/SA series lands.
          </p>
        </div>
      )}

      {/* ── View switch — the notification arrangement or the visual poster ── */}
      {!isPaSa && (
        <div className="flex flex-col items-center gap-2">
          <div className="inline-flex rounded-2xl border bg-card p-1 shadow-sm" role="tablist" aria-label="Syllabus view">
            <button
              type="button"
              role="tab"
              aria-selected={noticeMode}
              onClick={() => setViewMode("notification")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[11px] font-black uppercase tracking-wider transition ${
                noticeMode ? "bg-foreground text-background shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <FileText className="h-3.5 w-3.5" aria-hidden /> Official notification
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!noticeMode}
              onClick={() => setViewMode("poster")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[11px] font-black uppercase tracking-wider transition ${
                !noticeMode ? "bg-foreground text-background shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" aria-hidden /> Visual poster
            </button>
          </div>
          <p className="max-w-md text-center text-[11px] font-semibold leading-4 text-muted-foreground">
            {noticeMode
              ? "Arranged exactly as printed in the official notification — papers, parts, manuals and every topic, letter by letter."
              : "The same syllabus as a visual poster — marks donuts, allocation bars and expandable topic groups."}
          </p>
        </div>
      )}

      {noticeMode ? (
        <NotificationSyllabus papers={papers} onOpenChapter={onOpenChapter} />
      ) : (
      <>
      {/* ── The exam at a glance — infographic strip ─────────────────────── */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatTile icon={<Target className="h-5 w-5" aria-hidden />} value={totalMarks} suffix=" marks" label="Total marks" from="#e11d48" to="#f59e0b" />
          <StatTile icon={<Timer className="h-5 w-5" aria-hidden />} value={totalMinutes} suffix=" min" label="Total exam time" from="#6366f1" to="#8b5cf6" />
          <StatTile icon={<GraduationCap className="h-5 w-5" aria-hidden />} value={totalQuestions} suffix=" MCQs" label={isPaSa ? "Paper I questions" : "Papers I + II questions"} from="#0ea5e9" to="#10b981" />
          <StatTile icon={<FileText className="h-5 w-5" aria-hidden />} value={totalTopics} suffix=" topics" label="Syllabus topics listed" from="#f59e0b" to="#eab308" />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* Marks split — donut */}
          <div className="rounded-[1.75rem] border bg-card p-5 shadow-sm sm:p-6">
            <h2 className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.1em]">
              <Target className="h-4 w-4 text-rose-500" aria-hidden /> Marks — paper by paper
            </h2>
            <div className="mt-4">
              <DonutChart
                segments={papers.map((paper, i) => ({
                  label: paper.code.replace("_", " "),
                  value: paper.marksNumeric,
                  color: PAPER_DONUT_COLORS[i % PAPER_DONUT_COLORS.length],
                }))}
                centerValue={String(totalMarks)}
                centerLabel="total marks"
              />
            </div>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">
              {isPaSa
                ? `Paper I carries the 100 competitive marks — the merit list is made from Paper I alone. The DEST is qualifying: its ${papers[1]?.marksNumeric ?? 25} marks must be passed but are never added to the merit.`
                : `MTS writes Paper I and Paper III (${papers[0]?.marksNumeric ?? 0} + ${papers[2]?.marksNumeric ?? 0} marks). Postman and Mail Guard write all ${papers.length} papers (${totalMarks} marks) — Paper II and Paper IV are only for them.`}
            </p>
          </div>

          {/* Exam-day journey — process flow */}
          <div className="rounded-[1.75rem] border bg-card p-5 shadow-sm sm:p-6">
            <h2 className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.1em]">
              <MapPin className="h-4 w-4 text-violet-500" aria-hidden /> Your exam day — paper by paper
            </h2>
            <div className="mt-4">
              <ProcessFlow
                steps={papers.map((paper) => ({
                  title: `${paper.code.replace("_", " ")} — ${paper.minutesNumeric} min`,
                  note: `${paper.marksNumeric} marks${paper.questionsNumeric ? ` · ${paper.questionsNumeric} questions` : ""}`,
                }))}
                accent="#6366f1"
              />
            </div>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">
              {isPaSa
                ? "Paper I is one sitting of 120 minutes on exam day. The DEST is conducted later, separately, for the shortlisted candidates — three times the notified vacancies."
                : `One after the other: ${papers.map((p) => `${p.minutesNumeric} min`).join(" + ")} = ${totalMinutes} minutes of examination in a single day, and every paper is qualifying in its own right.`}
            </p>
          </div>
        </div>
      {/* ── Paper cards — the full official topic list, expandable ───────── */}
      <div className="flex items-center justify-between px-1">
        <h2 className="text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
          Papers &amp; topics — expandable
        </h2>
        <button
          type="button"
          onClick={() => setAllGroups(!allOpen)}
          className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[10px] font-black uppercase tracking-wider transition hover:bg-muted"
        >
          <MousePointerClick className="h-3 w-3" aria-hidden />
          {allOpen ? "Collapse all groups" : "Expand all groups"}
        </button>
      </div>

      <div className="grid gap-4">
        {papers.map((paper, index) => (
          <PaperCard
            key={paper.code}
            paper={paper}
            accent={index % 2 === 0 ? "from-violet-600 to-fuchsia-500" : "from-rose-500 to-orange-400"}
            groupKey={`${paper.code}`}
            openGroups={openGroups}
            onToggleGroup={toggleGroup}
            onOpenChapter={onOpenChapter}
          />
        ))}
      </div>

      {/* ── The standing pattern facts — no language paper, qualifying, selection */}
      {pattern && <PatternFactsCard pattern={pattern} />}
      </>
      )}

      {/* ── Completeness footer — the honest source line ────────────────── */}
      <div className="rounded-[1.75rem] border border-emerald-500/25 bg-gradient-to-br from-emerald-50/70 via-teal-50/40 to-transparent p-5 text-sm leading-6 dark:from-emerald-950/20 dark:via-teal-950/10 dark:to-transparent sm:p-6">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-md">
            <CheckCircle2 className="h-4 w-4" aria-hidden />
          </span>
          <p className="text-base font-black">Nothing missed — {totalTopics} postal topics, word-for-word</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          {comingSoon
            ? "Every topic above is copied word-for-word from the official PA/SA LDCE syllabus — the paper structure, parts, question counts, per-topic question spread, marks, duration and the DEST parameters. Each postal topic carries a study note and a YouTube class; the general-studies and arithmetic half of Paper I is general exam practice and stays out of this postal shelf. The dedicated chapter series is being added gradually."
            : "Every topic above is copied word-for-word from the official syllabus of this recruitment — the paper structure, parts, question counts, per-topic question spread, marks, duration and the North-East and skill-test exceptions. Topics that a manual lesson teaches carry an Open lesson button; general awareness, arithmetic, the language test and the skill test honestly say so instead of pretending to have lessons."}
        </p>
        <p className="mt-3 text-xs leading-5 text-muted-foreground">
          {pattern
            ? `Official sources: ${pattern.sources.join(" · ")}.`
            : "Official sources: the recruitment syllabus pages (utilities.cept.gov.in) · Post Office Guide Part I · Postal Manual Volume V · Volume VI Part III · Volume VII · the India Post website for Products and Services."}
        </p>
      </div>
    </div>
  );
}

/* ── One paper: stat strip, allocation bars, expandable topic groups ────── */

function PaperCard({
  paper,
  accent,
  groupKey,
  openGroups,
  onToggleGroup,
  onOpenChapter,
}: {
  paper: SyllabusPaper;
  accent: string;
  groupKey: string;
  openGroups: Record<string, boolean>;
  onToggleGroup: (key: string) => void;
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
}) {
  const topicCount = paper.groups.reduce((sum, g) => sum + g.items.length, 0);
  const lessonCount = paper.groups.reduce(
    (sum, g) => sum + g.items.filter((item) => (item.chapterIds?.length ?? 0) > 0).length,
    0
  );

  return (
    <article className="relative overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
      <span className={`absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b ${accent}`} aria-hidden />
      <div className="space-y-4 p-5 pl-6 sm:p-6 sm:pl-7">
        {/* Paper header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em]">
                {paper.code.replace("_", " ")}
              </span>
              <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold text-muted-foreground">{paper.audience}</span>
            </div>
            <h3 className="mt-2 text-xl font-black tracking-tight">{paper.title}</h3>
          </div>
          <div className="flex gap-2 text-[11px] font-bold text-muted-foreground">
            <span className="rounded-lg border px-2.5 py-1.5">{paper.duration}</span>
            <span className="rounded-lg border px-2.5 py-1.5">{paper.marks}</span>
          </div>
        </div>

        {/* Paper stat strip */}
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          <MiniStat icon={<Clock className="h-3.5 w-3.5" aria-hidden />} label="Duration" value={`${paper.minutesNumeric} min`} />
          <MiniStat icon={<Target className="h-3.5 w-3.5" aria-hidden />} label="Marks" value={String(paper.marksNumeric)} />
          <MiniStat
            icon={<FileText className="h-3.5 w-3.5" aria-hidden />}
            label={paper.questionsNumeric ? "Questions" : "Topics"}
            value={paper.questionsNumeric ? String(paper.questionsNumeric) : String(topicCount)}
          />
          <MiniStat
            icon={<BookOpen className="h-3.5 w-3.5" aria-hidden />}
            label="Taught lessons"
            value={`${lessonCount}/${topicCount}`}
          />
        </div>

        {/* Parts (Paper I: Part A / Part B) */}
        {paper.parts && (
          <div className="grid gap-2 sm:grid-cols-2">
            {paper.parts.map((part) => (
              <div key={part.label} className="rounded-2xl border bg-background/60 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-black uppercase tracking-[0.08em]">{part.label}</p>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-black text-muted-foreground">
                    <CountUp value={part.marks} suffix=" marks" />
                  </span>
                </div>
                <p className="mt-1 text-[11px] font-bold text-muted-foreground">{part.headline}</p>
                <p className="mt-1.5 text-xs leading-5 text-muted-foreground">{part.plain}</p>
              </div>
            ))}
          </div>
        )}

        {/* Question allocation bars */}
        {paper.groups.some((g) => g.questions) && (
          <div className="rounded-2xl border bg-background/60 p-4">
            <p className="mb-3 text-[10px] font-black uppercase tracking-[0.12em] text-muted-foreground">
              Question allocation — where the {paper.questionsNumeric} questions come from
            </p>
            <HBarList
              items={paper.groups
                .filter((g) => g.questions)
                .map((g) => ({
                  label: g.label,
                  value: g.questions ?? 0,
                  note: g.source,
                  color: groupColor(g),
                }))}
              unit=" Qs"
            />
          </div>
        )}

        {/* Skill test special — the key-depression band meter */}
        {paper.skillTest && (
          <KeyDepressionMeter target={paper.skillTest.target} low={paper.skillTest.low} high={paper.skillTest.high} />
        )}

        {/* Topic groups — expandable */}
        <div className="space-y-2.5">
          {paper.groups.map((group) => {
            const key = `${groupKey}::${group.label}`;
            const open = !!openGroups[key];
            const color = groupColor(group);
            return (
              <div key={key} className="overflow-hidden rounded-2xl border bg-background/60">
                <button
                  type="button"
                  onClick={() => onToggleGroup(key)}
                  aria-expanded={open}
                  className="flex w-full items-center gap-3 p-4 text-left transition hover:bg-muted/40"
                >
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[11px] font-black text-white shadow-sm"
                    style={{ background: `linear-gradient(135deg, ${color}, ${color}bb)` }}
                  >
                    {group.items.length}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-black">{group.label}</span>
                      {group.count && (
                        <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-muted-foreground">
                          {group.count}
                        </span>
                      )}
                      <span className="rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-wider" style={{ background: `${color}1a`, color }}>
                        {group.items.length} topics
                      </span>
                    </span>
                    {group.source && (
                      <span className="mt-0.5 block break-words text-[11px] text-muted-foreground [overflow-wrap:anywhere]">{group.source}</span>
                    )}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                </button>
                {open && (
                  <div className="space-y-2 border-t bg-card px-4 py-3.5">
                    {group.note && (
                      <p className="rounded-xl bg-muted/40 px-3 py-2 text-[11px] font-semibold leading-5 text-muted-foreground">
                        {group.note}
                      </p>
                    )}
                    {paper.code === "PAPER_III" && (
                      <div className="rounded-xl border bg-background/60 p-3.5">
                        <p className="mb-3 text-[10px] font-black uppercase tracking-[0.12em] text-muted-foreground">
                          Marks split — 50 in total
                        </p>
                        <HBarList
                          items={group.items.map((item, i) => ({
                            label: item.label,
                            value: item.marks ?? 0,
                            note: item.note,
                            color: i % 2 === 0 ? "#10b981" : "#0ea5e9",
                          }))}
                          unit=" marks"
                        />
                      </div>
                    )}
                    {group.items.map((item, i) => (
                      <TopicRow
                        key={item.label}
                        index={i}
                        item={item}
                        color={color}
                        onOpenChapter={onOpenChapter}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}

/* ── One topic row: exact wording + note + lesson links ─────────────────── */

function TopicRow({
  index,
  item,
  color,
  onOpenChapter,
}: {
  index: number;
  item: SyllabusTopic;
  color: string;
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
}) {
  const lessons = (item.chapterIds ?? [])
    .map((chapterId) => {
      const book = findBookOfChapter(chapterId);
      const chapter = book?.chapters.find((c) => c.id === chapterId);
      return book && chapter ? { book, chapter } : null;
    })
    .filter((entry): entry is { book: AcademyBook; chapter: AcademyChapter } => entry !== null);

  return (
    <div className="rounded-xl border border-transparent bg-card p-3 transition hover:border-border hover:shadow-sm">
      <div className="flex items-start gap-3">
        <span
          className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md text-[10px] font-black text-white"
          style={{ background: `${color}cc` }}
        >
          {index + 1}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold leading-6">{item.label}</p>
          {item.note && <p className="mt-0.5 text-xs leading-5 text-muted-foreground">{item.note}</p>}
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {lessons.length > 0 ? (
              <>
                {lessons.map(({ book, chapter }) => (
                  <button
                    key={`${item.label}-${chapter.id}`}
                    type="button"
                    onClick={() => onOpenChapter(book, chapter)}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-black transition hover:opacity-80 ${book.palette.chip}`}
                  >
                    <BookOpen className="h-3 w-3" aria-hidden />
                    Open lesson · {book.shortTitle}
                  </button>
                ))}
              </>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-[10px] font-black text-muted-foreground">
                <Sparkles className="h-3 w-3" aria-hidden />
                {item.marks !== undefined ? "Official pattern — practised by writing" : "From the syllabus — practice separately"}
              </span>
            )}
            {item.videoQuery && (
              <a
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(item.videoQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-red-500/10 px-2.5 py-1 text-[10px] font-black text-red-700 transition hover:bg-red-500/20 dark:text-red-300"
                aria-label={`Watch a YouTube class for ${item.label}`}
              >
                <Youtube className="h-3 w-3" aria-hidden />
                Watch on YouTube
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── The key-depression band meter (600 for MTS/PM/MG, 1000 for PA/SA) ─── */

function KeyDepressionMeter({ target = 600, low = 570, high = 630 }: { target?: number; low?: number; high?: number }) {
  // Band meter: the passing zone on a comfortably larger scale.
  const scale = Math.ceil((high * 1.15) / 100) * 100;
  const bandLeft = (low / scale) * 100;
  const bandWidth = ((high - low) / scale) * 100;
  const targetLeft = (target / scale) * 100;
  return (
    <div className="rounded-2xl border bg-background/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.12em] text-muted-foreground">
          <Keyboard className="h-3.5 w-3.5" aria-hidden /> Typing speed — the pass zone
        </p>
        <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-[10px] font-black text-indigo-700 dark:text-indigo-300">
          plus or minus 5 percent
        </span>
      </div>
      <div className="mt-3 flex items-end gap-4">
        <div className="min-w-0 flex-1">
          <div className="relative h-9 overflow-hidden rounded-full bg-muted">
            <div
              className="absolute inset-y-0 bg-gradient-to-r from-indigo-500 to-violet-500 opacity-40"
              style={{ left: `${bandLeft}%`, width: `${bandWidth}%` }}
              aria-hidden
            />
            <div
              className="absolute inset-y-0 w-1 rounded-full bg-indigo-600 dark:bg-indigo-300"
              style={{ left: `calc(${targetLeft}% - 2px)` }}
              aria-hidden
            />
          </div>
          <div className="mt-2 flex justify-between text-[10px] font-black text-muted-foreground">
            <span>{low} low</span>
            <span className="text-indigo-600 dark:text-indigo-300">{target} target</span>
            <span>{high} high</span>
          </div>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-3xl font-black tabular-nums tracking-tight text-indigo-600 dark:text-indigo-300">
            <CountUp value={target} />
          </p>
          <p className="text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">key depressions · 15 min</p>
        </div>
      </div>
      <p className="mt-3 text-xs leading-5 text-muted-foreground">
        You type on a computer for 15 minutes. The pass zone is {target} key depressions plus or minus 5 percent — at least
        {" "}{low} and not more than {high}. Slower or faster than the zone both lose marks: aim at the target, not past it.
      </p>
    </div>
  );
}

/* ── The standing pattern facts — no language paper, merit rules, qualifying ── */

function PatternFactsCard({ pattern }: { pattern: PaSaPatternFacts }) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2.5 px-1">
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md">
          <ClipboardList className="h-4 w-4" aria-hidden />
        </span>
        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.1em]">How the exam works — the standing pattern</h2>
          <p className="text-[10px] font-semibold text-muted-foreground">
            From the Directorate letters that fix the PA/SA LDCE pattern — true for every cycle.
          </p>
        </div>
      </div>

      {/* No language paper — the change candidates must not miss */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-800 dark:text-amber-200">
        <FileText className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        <div>
          <p className="font-black">No language paper — Paper II removed</p>
          <p className="mt-1 leading-6">{pattern.noLanguagePaper}</p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Qualifying marks */}
        <div className="rounded-[1.75rem] border bg-card p-5 shadow-sm sm:p-6">
          <h3 className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.1em]">
            <Trophy className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden /> Qualifying marks
          </h3>
          <p className="mt-2 text-[10px] font-black uppercase tracking-[0.12em] text-muted-foreground">Paper I</p>
          <ul className="mt-1.5 space-y-1">
            {pattern.qualifyingPaper1.map((row) => (
              <li key={row.category} className="flex items-center justify-between gap-2 rounded-lg border bg-background/60 px-3 py-1.5 text-xs">
                <span className="font-semibold">{row.category}</span>
                <span className="font-black text-emerald-700 dark:text-emerald-300">{row.marks}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[10px] font-black uppercase tracking-[0.12em] text-muted-foreground">DEST (skill test)</p>
          <ul className="mt-1.5 space-y-1">
            {pattern.qualifyingDest.map((row) => (
              <li key={row.category} className="flex items-center justify-between gap-2 rounded-lg border bg-background/60 px-3 py-1.5 text-xs">
                <span className="font-semibold">{row.category}</span>
                <span className="font-black text-emerald-700 dark:text-emerald-300">{row.marks}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* How selection works */}
        <div className="rounded-[1.75rem] border bg-card p-5 shadow-sm sm:p-6">
          <h3 className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.1em]">
            <Trophy className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden /> How selection works
          </h3>
          <ul className="mt-4 space-y-2">
            {pattern.selectionNotes.map((note) => (
              <li key={note} className="flex items-start gap-2.5 rounded-xl border bg-background/60 p-3 text-xs font-semibold leading-5">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ── Small shared pieces ────────────────────────────────────────────────── */

function SheetStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
      <p className="text-[10px] font-black uppercase tracking-[0.12em] text-white/75">{label}</p>
      <p className="mt-1 text-xl font-black">{value}</p>
    </div>
  );
}

function MiniStat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-background/60 px-3 py-2.5">
      <p className="flex items-center gap-1 text-[9px] font-black uppercase tracking-[0.12em] text-muted-foreground">
        {icon}
        {label}
      </p>
      <p className="mt-0.5 text-sm font-black tabular-nums">{value}</p>
    </div>
  );
}

/* ══ Official notification view — the syllabus exactly as the notification
   prints it: paper headings with duration and audience lines, Part-A /
   Part-B with their own maximum-marks lines, each manual with its question
   count, and every single topic letter by letter (a, b, c …). Every topic
   still deep-links into the Academy lesson that teaches it. ─────────────── */

const NOTICE_LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");

function NotificationSyllabus({
  papers,
  onOpenChapter,
}: {
  papers: SyllabusPaper[];
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
}) {
  return (
    <div className="grid gap-4 sm:gap-5">
      {papers.map((paper, index) => (
        <NoticePaper
          key={paper.code}
          paper={paper}
          accent={index % 2 === 0 ? "from-violet-600 to-fuchsia-500" : "from-rose-500 to-orange-400"}
          onOpenChapter={onOpenChapter}
        />
      ))}
    </div>
  );
}

function NoticePaper({
  paper,
  accent,
  onOpenChapter,
}: {
  paper: SyllabusPaper;
  accent: string;
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
}) {
  const heading = paper.noticeHeading ?? `${paper.code.replace("_", " ")}: ${paper.title}`;
  const durationLine = paper.noticeDuration ?? `(Duration: ${paper.minutesNumeric} Minutes)`;
  const audienceLine = paper.noticeAudience ?? paper.audience;

  // Paper I prints its marks part by part; the other papers print one line.
  const partGroups = (code: "A" | "B") => paper.groups.filter((group) => group.partLabel === code);
  const looseGroups = paper.parts ? paper.groups.filter((group) => !group.partLabel) : paper.groups;

  return (
    <article className="relative overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
      <span className={`absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b ${accent}`} aria-hidden />
      <div className="space-y-4 p-5 pl-6 sm:p-6 sm:pl-7">
        {/* Document header — centred, exactly as the notification prints it */}
        <header className="border-b border-dashed pb-4">
          <h3 className="text-center text-xl font-black leading-tight tracking-tight sm:text-2xl">{heading}</h3>
          <div className="mt-2 space-y-0.5 text-center">
            <p className="text-[13px] font-semibold text-muted-foreground">{durationLine}</p>
            <p className="text-[13px] font-semibold text-muted-foreground">{audienceLine}</p>
          </div>
          {!paper.parts && (
            <div className="mt-2.5 text-center">
              <p className="text-sm font-black">Maximum Marks – {paper.marksNumeric}</p>
              {paper.questionsNumeric ? (
                <p className="text-xs font-bold text-muted-foreground">[{paper.questionsNumeric} questions of 2 marks each]</p>
              ) : null}
            </div>
          )}
        </header>

        {/* Paper I — Part-A and Part-B, each with its own marks lines */}
        {paper.parts?.map((part) => (
          <NoticePart key={part.label} part={part}>
            {partGroups(part.code ?? "A").map((group) => (
              <NoticeGroup key={`${paper.code}-${group.label}`} group={group} onOpenChapter={onOpenChapter} />
            ))}
          </NoticePart>
        ))}

        {/* Papers without parts — the manuals follow the heading directly */}
        {(!paper.parts || looseGroups.length > 0) && (
          <div className="space-y-3">
            {looseGroups.map((group) => (
              <NoticeGroup key={`${paper.code}-${group.label}`} group={group} onOpenChapter={onOpenChapter} />
            ))}
          </div>
        )}

        {paper.skillTest && (
          <KeyDepressionMeter target={paper.skillTest.target} low={paper.skillTest.low} high={paper.skillTest.high} />
        )}
      </div>
    </article>
  );
}

function NoticePart({ part, children }: { part: SyllabusPart; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border bg-background/60 p-4 sm:p-5">
      <div className="text-center">
        <h4 className="text-base font-black tracking-tight">Part-{part.code}</h4>
        <p className="mt-1 text-sm font-black">Maximum Marks – {part.marks}</p>
        <p className="mt-0.5 text-xs font-bold text-muted-foreground">[{part.questions} questions of 2 marks each]</p>
      </div>
      <div className="mt-4 space-y-3">{children}</div>
    </section>
  );
}

function NoticeGroup({
  group,
  onOpenChapter,
}: {
  group: SyllabusGroup;
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
}) {
  const color = groupColor(group);
  return (
    <div className="overflow-hidden rounded-2xl border">
      <div
        className="flex flex-wrap items-center gap-2 border-b px-4 py-3"
        style={{ background: `${color}14`, borderColor: `${color}40` }}
      >
        <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: color }} aria-hidden />
        <h5 className="min-w-0 flex-1 text-sm font-black tracking-tight" style={{ color }}>
          {group.label}
        </h5>
        {group.count && (
          <span className="shrink-0 text-xs font-black tabular-nums" style={{ color }}>
            — {group.count}
          </span>
        )}
      </div>
      <div className="bg-card px-2.5 py-3 sm:px-4">
        {group.note && (
          <p className="px-1.5 pb-2 text-xs font-semibold italic leading-5 text-muted-foreground">{group.note}</p>
        )}
        <ol className="space-y-0.5">
          {group.items.map((item, index) => (
            <NoticeTopic
              key={item.label}
              letter={NOTICE_LETTERS[index] ?? String(index + 1)}
              item={item}
              color={color}
              onOpenChapter={onOpenChapter}
            />
          ))}
        </ol>
      </div>
    </div>
  );
}

function NoticeTopic({
  letter,
  item,
  color,
  onOpenChapter,
}: {
  letter: string;
  item: SyllabusTopic;
  color: string;
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
}) {
  const lessons = (item.chapterIds ?? [])
    .map((chapterId) => {
      const book = findBookOfChapter(chapterId);
      const chapter = book?.chapters.find((c) => c.id === chapterId);
      return book && chapter ? { book, chapter } : null;
    })
    .filter((entry): entry is { book: AcademyBook; chapter: AcademyChapter } => entry !== null);

  return (
    <li className="rounded-xl px-1.5 py-2 transition hover:bg-muted/40 sm:px-2">
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 w-4 shrink-0 text-right text-xs font-black tabular-nums" style={{ color }}>
          {letter})
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold leading-6">{item.label}</p>
          {item.reference && (
            <p className="mt-0.5 text-xs italic leading-5 text-muted-foreground">(Reference: {item.reference})</p>
          )}
          {item.note && <p className="mt-0.5 text-xs leading-5 text-muted-foreground">{item.note}</p>}
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            {item.marks !== undefined && (
              <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-black text-muted-foreground">
                {item.marks} marks
              </span>
            )}
            {lessons.length > 0 ? (
              lessons.map(({ book, chapter }) => (
                <button
                  key={`${item.label}-${chapter.id}`}
                  type="button"
                  onClick={() => onOpenChapter(book, chapter)}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-black transition hover:opacity-80 ${book.palette.chip}`}
                >
                  <BookOpen className="h-3 w-3" aria-hidden />
                  Open lesson · {book.shortTitle}
                </button>
              ))
            ) : item.marks === undefined && !item.videoQuery ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-[10px] font-black text-muted-foreground">
                <Sparkles className="h-3 w-3" aria-hidden />
                From the syllabus — practice separately
              </span>
            ) : null}
            {item.videoQuery && (
              <a
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(item.videoQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-red-500/10 px-2.5 py-1 text-[10px] font-black text-red-700 transition hover:bg-red-500/20 dark:text-red-300"
                aria-label={`Watch a YouTube class for ${item.label}`}
              >
                <Youtube className="h-3 w-3" aria-hidden />
                Watch on YouTube
              </a>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
