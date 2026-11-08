"use client";

/**
 * Academy Video Classes — the YouTube study route, exam-wise.
 *
 * MTS / Postman / Mail Guard: the free public classes of the Postoffice
 * Coaching channel, mapped unit by unit onto the official syllabus, so
 * every topic has a video to watch AND an in-app lesson whose notes you
 * can read. Classes carry an expandable notes panel (what it teaches, key
 * rules, one-minute revision) set in clean, rich typography, a Watch
 * button straight to YouTube, and PDF links where the class ships them.
 *
 * PA / SA: its own compact video route — every official LDCE syllabus
 * topic as a small accordion row with a YouTube class to watch. Nothing
 * of the MTS course is shown inside the PA/SA track (and vice versa).
 *
 * All data is local and static (src/data/academyVideoClasses.ts and
 * src/data/academyLibrary.ts).
 */

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  GraduationCap,
  Layers,
  ListVideo,
  Lock,
  MousePointerClick,
  NotebookPen,
  Play,
  ShieldCheck,
  Users,
  Youtube,
} from "lucide-react";
import { CountUp, StatTile } from "@/components/dakos/infographics/InfographicKit";
import type { AcademyChapter } from "@/data/academyChapters";
import {
  findBookOfChapter,
  type AcademyBook,
  type ExamTrack,
  type SyllabusGroup,
} from "@/data/academyLibrary";
import {
  demoVideoSets,
  durationMinutes,
  pyqVideoSets,
  videoChannel,
  videoClasses,
  videoCourseStats,
  videoUnits,
  youtubeWatchUrl,
  type VideoClass,
  type VideoUnit,
} from "@/data/academyVideoClasses";

export default function AcademyVideoClasses({
  examTrack,
  onOpenChapter,
}: {
  examTrack: ExamTrack;
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
}) {
  // The PA/SA track gets its own video route — its syllabus topics each
  // carry a YouTube class; no MTS course content inside it.
  if (examTrack.id === "pa-sa") {
    return <PaSaVideoRoute examTrack={examTrack} />;
  }
  return <MtsVideoRoute onOpenChapter={onOpenChapter} />;
}

/* ── The PA/SA video route — every syllabus topic with its class ─────────── */

function PaSaVideoRoute({ examTrack }: { examTrack: ExamTrack }) {
  // Expandable state — every group starts collapsed, one tap opens it.
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const toggleGroup = (key: string) =>
    setOpenGroups((state) => ({ ...state, [key]: !state[key] }));

  const papers = examTrack.papers;
  const groups = papers.flatMap((paper) =>
    paper.groups.map((group) => ({ paper, group, key: `${paper.code}::${group.label}` }))
  );
  const topics = groups.flatMap((entry) => entry.group.items);
  const watchable = topics.filter((item) => item.videoQuery);

  const allOpen = groups.length > 0 && groups.every((g) => openGroups[g.key]);

  return (
    <div className="space-y-4">
      {/* ── Compact hero — the PA/SA video route ─────────────────────── */}
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-500 to-green-500 p-5 text-white shadow-xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em]">
              <Youtube className="h-3.5 w-3.5" /> Video classes — this exam&apos;s syllabus
            </div>
            <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">{examTrack.shortLabel} — video classes</h1>
            <p className="mt-2 max-w-2xl text-[13px] leading-6 text-white/85">
              Every postal topic of this exam&apos;s syllabus, one small row at a time — tap a group, then tap a topic to read
              its note and watch its YouTube class. The general-studies and arithmetic half of Paper I is general exam practice,
              so it stays out of this postal shelf. The dedicated PA/SA video series is being added gradually; until it lands,
              each topic links to a class for exactly that topic. Nothing from the MTS · Postman · Mail Guard course is shown
              inside this track.
            </p>
          </div>
          <div className="grid shrink-0 grid-cols-2 gap-2 sm:w-64">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
              <p className="text-[10px] font-black uppercase tracking-[0.12em] text-white/75">Topics</p>
              <p className="mt-1 text-xl font-black">{topics.length}</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
              <p className="text-[10px] font-black uppercase tracking-[0.12em] text-white/75">With a class</p>
              <p className="mt-1 text-xl font-black">{watchable.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── The watch route — groups expand into topic rows ──────────── */}
      <div className="flex items-center justify-between px-1">
        <h2 className="text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
          Watch the syllabus — {groups.length} topic groups
        </h2>
        <button
          type="button"
          onClick={() => setOpenGroups(Object.fromEntries(groups.map((g) => [g.key, !allOpen])))}
          className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[10px] font-black uppercase tracking-wider transition hover:bg-muted"
        >
          <MousePointerClick className="h-3 w-3" aria-hidden />
          {allOpen ? "Collapse all groups" : "Expand all groups"}
        </button>
      </div>

      <div className="grid gap-2.5">
        {groups.map(({ paper, group, key }) => (
          <PaSaGroupCard
            key={key}
            paperCode={paper.code.replace("_", " ")}
            group={group}
            open={!!openGroups[key]}
            onToggle={() => toggleGroup(key)}
          />
        ))}
      </div>

      {/* ── How to study with this route ────────────────────────── */}
      <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-emerald-50/70 via-teal-50/40 to-transparent p-4 text-sm leading-6 dark:from-emerald-950/20 dark:via-teal-950/10 dark:to-transparent">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-md">
            <CheckCircle2 className="h-4 w-4" aria-hidden />
          </span>
          <p className="text-sm font-black">How to study with this route</p>
        </div>
        <ol className="mt-2.5 space-y-1.5 text-muted-foreground">
          <li className="flex gap-2.5">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-emerald-500/15 text-[10px] font-black text-emerald-700 dark:text-emerald-300">1</span>
            Open a group and tap <span className="font-bold text-foreground">Watch</span> — the class plays on YouTube, exactly on that syllabus topic.
          </li>
          <li className="flex gap-2.5">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-emerald-500/15 text-[10px] font-black text-emerald-700 dark:text-emerald-300">2</span>
            Read the topic note under the same tap — the clear intent and the best explanation, in simple English.
          </li>
          <li className="flex gap-2.5">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-emerald-500/15 text-[10px] font-black text-emerald-700 dark:text-emerald-300">3</span>
            Open the Syllabus door for the full official pattern — question counts, marks and the DEST pass zone.
          </li>
        </ol>
      </div>
    </div>
  );
}

/* ── One PA/SA topic group: compact accordion of topic rows ───────────── */

function PaSaGroupCard({
  paperCode,
  group,
  open,
  onToggle,
}: {
  paperCode: string;
  group: SyllabusGroup;
  open: boolean;
  onToggle: () => void;
}) {
  const watchable = group.items.filter((item) => item.videoQuery).length;
  return (
    <article className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-2.5 p-3 text-left transition hover:bg-muted/40"
      >
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-muted text-[10px] font-black text-muted-foreground">
          {group.items.length}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-black">{group.label}</span>
            <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-muted-foreground">
              {paperCode}
            </span>
            {group.count && (
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-muted-foreground">
                {group.count}
              </span>
            )}
          </span>
          {group.source && (
            <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">{group.source}</span>
          )}
        </span>
        <span className="shrink-0 rounded-full bg-red-500/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-red-700 dark:text-red-300">
          {watchable} classes
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div className="space-y-1.5 border-t bg-background/60 px-3 py-2.5">
          {group.note && (
            <p className="rounded-xl bg-muted/40 px-3 py-2 text-[11px] font-semibold leading-5 text-muted-foreground">
              {group.note}
            </p>
          )}
          {group.items.map((item) => (
            <div key={item.label} className="rounded-xl border border-transparent bg-card p-2.5 transition hover:border-border hover:shadow-sm">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-red-500/10 text-red-600 dark:text-red-400">
                  <Play className="h-3 w-3 translate-x-[1px]" fill="currentColor" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-bold leading-5">{item.label}</p>
                  {item.note && <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">{item.note}</p>}
                  {item.videoQuery && (
                    <a
                      href={`https://www.youtube.com/results?search_query=${encodeURIComponent(item.videoQuery)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-red-600 px-2.5 py-1 text-[10px] font-black text-white transition hover:bg-red-700"
                      aria-label={`Watch a YouTube class for ${item.label}`}
                    >
                      <Youtube className="h-3 w-3" aria-hidden /> Watch
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

/* ── The MTS / Postman / Mail Guard video route ────────────────────────── */

function MtsVideoRoute({
  onOpenChapter,
}: {
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
}) {
  // Expandable state — every unit/section starts collapsed, one tap opens it.
  const [openUnits, setOpenUnits] = useState<Record<string, boolean>>({});
  const [openNotes, setOpenNotes] = useState<Record<string, boolean>>({});
  const [openPyq, setOpenPyq] = useState<Record<string, boolean>>({});
  const [openDemo, setOpenDemo] = useState<Record<string, boolean>>({});

  const toggle = (setter: typeof setOpenUnits, key: string) =>
    setter((state) => ({ ...state, [key]: !state[key] }));

  const stats = videoCourseStats;
  const allUnitKeys = videoUnits.map((u) => u.id);
  const allOpen = allUnitKeys.every((k) => openUnits[k]);

  // Linked-chapter resolution, once — every class finds its notes lesson.
  const chapterOf = useMemo(() => {
    const map = new Map<string, { book: AcademyBook; chapter: AcademyChapter }>();
    for (const vc of videoClasses) {
      const chapterId = vc.chapterIds[0];
      if (!chapterId) continue;
      const book = findBookOfChapter(chapterId);
      const chapter = book?.chapters.find((c) => c.id === chapterId);
      if (book && chapter) map.set(vc.videoId, { book, chapter });
    }
    return map;
  }, []);

  const classesWithNotes = [...chapterOf.keys()].length;

  return (
    <div className="space-y-5">
      {/* ── Hero — the channel and the route ────────────────────────────── */}
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-rose-700 via-red-600 to-orange-500 p-5 text-white shadow-xl sm:p-6">
        <div className="absolute -right-14 -top-16 h-56 w-56 rounded-full bg-amber-400/25 blur-3xl" aria-hidden />
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] backdrop-blur-sm">
              <Youtube className="h-3.5 w-3.5" /> Video classes — mapped to the syllabus
            </div>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-300/40 bg-emerald-400/20 px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-emerald-50 backdrop-blur-sm">
              <ShieldCheck className="h-3.5 w-3.5" /> Links re-verified · classes arranged in syllabus order
            </span>
            <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">Watch the syllabus, read the notes</h1>
            <p className="mt-2 text-[13px] leading-6 text-white/85">
              The free YouTube classes of {videoChannel.name} ({videoChannel.handle}), arranged unit by unit along the
              official MTS · Postman · Mail Guard syllabus. Every class opens the video on YouTube, and every postal
              class also carries its readable notes right here — key rules and a one-minute revision under the same tap.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={videoChannel.courseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-black text-rose-700 transition hover:opacity-90"
              >
                <ListVideo className="h-3.5 w-3.5" /> Open the free course on YouTube
              </a>
              <a
                href={videoChannel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 bg-white/10 px-3.5 py-2 text-xs font-black backdrop-blur-sm transition hover:bg-white/20"
              >
                <ArrowUpRight className="h-3.5 w-3.5" /> Visit the channel
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:w-64">
            <HeroStat label="Free classes" value={String(stats.totalVideos)} />
            <HeroStat label="Units on the route" value={String(videoUnits.length)} />
          </div>
        </div>
      </div>

      {/* ── The course at a glance — infographic strip ──────────────────── */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile icon={<GraduationCap className="h-5 w-5" aria-hidden />} value={stats.teachingClasses} suffix=" classes" label="Syllabus teaching" from="#e11d48" to="#f59e0b" />
        <StatTile icon={<Clock className="h-5 w-5" aria-hidden />} value={stats.teachingMinutes} suffix=" min" label="Watch time (teaching)" from="#6366f1" to="#8b5cf6" />
        <StatTile icon={<NotebookPen className="h-5 w-5" aria-hidden />} value={classesWithNotes} suffix=" classes" label="Carry readable notes" from="#0ea5e9" to="#10b981" />
        <StatTile icon={<Layers className="h-5 w-5" aria-hidden />} value={stats.pyqVideos} suffix=" videos" label="PYQ discussions" from="#f59e0b" to="#eab308" />
      </div>

      {/* ── The honest members-playlist note ────────────────────────────── */}
      <div className="flex flex-col gap-2.5 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-50/70 via-orange-50/40 to-transparent p-4 text-sm leading-6 dark:from-amber-950/20 dark:via-orange-950/10 dark:to-transparent sm:p-5">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-md">
            <Lock className="h-4 w-4" aria-hidden />
          </span>
          <p className="text-sm font-black">About the playlist you shared</p>
        </div>
        <p className="text-muted-foreground">
          The playlist you shared — <span className="font-bold">GDS TO MTS BATCH 02 For Year 2024</span> — is a
          members-only course of 65 lessons on this channel. This page therefore maps the channel&apos;s public,
          freely watchable classes instead: the complete 124-video free course (the same coaching, the same syllabus)
          plus every free demo class. The six demo classes listed inside that playlist&apos;s description — each with
          its downloadable PDF notes — are included below under &quot;Free demo classes with study PDFs&quot;.
        </p>
      </div>

      {/* ── The watch route — units expand into classes ─────────────────── */}
      <div className="flex items-center justify-between px-1">
        <h2 className="text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
          Watch the syllabus — {videoUnits.length} units, class by class
        </h2>
        <button
          type="button"
          onClick={() =>
            setOpenUnits(Object.fromEntries(allUnitKeys.map((k) => [k, !allOpen])))
          }
          className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[10px] font-black uppercase tracking-wider transition hover:bg-muted"
        >
          <MousePointerClick className="h-3 w-3" aria-hidden />
          {allOpen ? "Collapse all units" : "Expand all units"}
        </button>
      </div>

      <div className="grid gap-4">
        {videoUnits.map((unit) => (
          <UnitCard
            key={unit.id}
            unit={unit}
            open={!!openUnits[unit.id]}
            onToggle={() => toggle(setOpenUnits, unit.id)}
            classes={videoClasses.filter((vc) => vc.unitId === unit.id)}
            chapterOf={chapterOf}
            openNotes={openNotes}
            onToggleNotes={(key) => toggle(setOpenNotes, key)}
            onOpenChapter={onOpenChapter}
          />
        ))}
      </div>

      {/* ── PYQ discussions — grouped by exam year ──────────────────────── */}
      <div className="space-y-3">
        <h2 className="px-1 text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
          PYQ discussions — {stats.pyqVideos} videos, year by year
        </h2>
        <p className="px-1 text-xs leading-5 text-muted-foreground">
          Previous year question papers of every circle, solved on video. Watch the paper, then practise the same
          topics in the PYQ bank of this exam.
        </p>
        {pyqVideoSets.map((set) => {
          const key = `pyq-${set.year}`;
          const open = !!openPyq[key];
          const minutes = Math.round(set.videos.reduce((sum, v) => sum + durationMinutes(v.duration), 0));
          return (
            <div key={key} className="overflow-hidden rounded-2xl border bg-card">
              <button
                type="button"
                onClick={() => toggle(setOpenPyq, key)}
                aria-expanded={open}
                className="flex w-full items-center gap-2.5 p-3 text-left transition hover:bg-muted/40"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-emerald-600 to-teal-500 text-xs font-black text-white shadow-sm">
                  {String(set.year).slice(2)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-[13px] font-black">{set.label}</span>
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-muted-foreground">
                      {set.videos.length} videos · {minutes} min
                    </span>
                  </span>
                  <span className="mt-0.5 block text-[11px] text-muted-foreground">
                    Question papers discussed by circle
                  </span>
                </span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
              </button>
              {open && (
                <ul className="space-y-2 border-t bg-background/60 px-3.5 py-3">
                  {set.videos.map((vc) => (
                    <VideoRow
                      key={vc.videoId}
                      videoClass={vc}
                      compact
                      onOpenChapter={onOpenChapter}
                    />
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      {/* ── Demo classes ────────────────────────────────────────────────── */}
      <div className="space-y-3">
        <h2 className="px-1 text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
          Free demo classes — {stats.demoVideos} videos
        </h2>
        {demoVideoSets.map((set) => {
          const key = set.id;
          const open = !!openDemo[key];
          return (
            <div key={key} className="overflow-hidden rounded-2xl border bg-card">
              <button
                type="button"
                onClick={() => toggle(setOpenDemo, key)}
                aria-expanded={open}
                className="flex w-full items-center gap-2.5 p-3 text-left transition hover:bg-muted/40"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white shadow-sm">
                  <Play className="h-3.5 w-3.5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-black">{set.label}</span>
                  <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">{set.note}</span>
                </span>
                <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-muted-foreground">
                  {set.videos.length}
                </span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
              </button>
              {open && (
                <ul className="space-y-2 border-t bg-background/60 px-3.5 py-3">
                  {set.videos.map((vc) => (
                    <VideoRow
                      key={vc.videoId}
                      videoClass={vc}
                      compact
                      onOpenChapter={onOpenChapter}
                    />
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      {/* ── How to study with this route ────────────────────────────────── */}
      <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-emerald-50/70 via-teal-50/40 to-transparent p-4 text-sm leading-6 dark:from-emerald-950/20 dark:via-teal-950/10 dark:to-transparent sm:p-5">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-md">
            <CheckCircle2 className="h-4 w-4" aria-hidden />
          </span>
          <p className="text-sm font-black">How to study with this route</p>
        </div>
        <ol className="mt-3 space-y-2 text-muted-foreground">
          <li className="flex gap-2.5">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-emerald-500/15 text-[10px] font-black text-emerald-700 dark:text-emerald-300">1</span>
            Open a unit and tap <span className="font-bold text-foreground">Watch</span> — the class plays on YouTube, exactly in syllabus order.
          </li>
          <li className="flex gap-2.5">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-emerald-500/15 text-[10px] font-black text-emerald-700 dark:text-emerald-300">2</span>
            Back in the app, expand <span className="font-bold text-foreground">Class notes</span> on the same row — the key rules and one-minute revision, set in clean reading type.
          </li>
          <li className="flex gap-2.5">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-emerald-500/15 text-[10px] font-black text-emerald-700 dark:text-emerald-300">3</span>
            Tap <span className="font-bold text-foreground">Open the full lesson</span> for the complete chapter — then mark it read on the exam home.
          </li>
          <li className="flex gap-2.5">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-emerald-500/15 text-[10px] font-black text-emerald-700 dark:text-emerald-300">4</span>
            Finish with the PYQ videos — watch a circle&apos;s paper, then answer the same topics in the PYQ bank.
          </li>
        </ol>
        <p className="mt-4 text-xs leading-5 text-muted-foreground">
          Source: the public playlists of {videoChannel.name} ({videoChannel.handle}) — the free 124-class GDS to MTS
          course, Demo Classes 2026, the syllabus and eligibility overviews, and the demo classes listed in the
          description of the shared members-only batch 02 playlist. Video titles and durations are as published on
          YouTube.
        </p>
      </div>
    </div>
  );
}

/* ── One unit of the watch route ────────────────────────────────────────── */

function UnitCard({
  unit,
  open,
  onToggle,
  classes,
  chapterOf,
  openNotes,
  onToggleNotes,
  onOpenChapter,
}: {
  unit: VideoUnit;
  open: boolean;
  onToggle: () => void;
  classes: VideoClass[];
  chapterOf: Map<string, { book: AcademyBook; chapter: AcademyChapter }>;
  openNotes: Record<string, boolean>;
  onToggleNotes: (key: string) => void;
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
}) {
  const minutes = Math.round(classes.reduce((sum, vc) => sum + durationMinutes(vc.duration), 0));
  const withNotes = classes.filter((vc) => chapterOf.has(vc.videoId)).length;

  return (
    <article className="relative overflow-hidden rounded-2xl border bg-card shadow-sm">
      <span className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${unit.accent}, ${unit.accent}88)` }} aria-hidden />
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-2.5 p-3 text-left transition hover:bg-muted/40 sm:p-3.5"
      >
        <span
          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-xs font-black text-white shadow-sm"
          style={{ background: `linear-gradient(135deg, ${unit.accent}, ${unit.accent}bb)` }}
        >
          {classes.length}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-black tracking-tight">{unit.label}</span>
            <span className="rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-wider" style={{ background: `${unit.accent}1a`, color: unit.accent }}>
              {classes.length} classes · {minutes} min
            </span>
          </span>
          <span className="mt-1 block text-[11px] font-semibold text-muted-foreground">{unit.source}</span>
          <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">{unit.note}</span>
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div className="space-y-3 border-t bg-background/60 px-3.5 py-3">
          <div className="flex flex-wrap gap-1.5">
            {unit.syllabusTopics.map((topic) => (
              <span key={topic} className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold text-muted-foreground">
                {topic}
              </span>
            ))}
            {withNotes > 0 && (
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                {withNotes} of {classes.length} classes carry in-app notes
              </span>
            )}
          </div>
          <ul className="space-y-2">
            {classes.map((vc) => (
              <li key={vc.videoId}>
                <VideoRow
                  videoClass={vc}
                  chapter={chapterOf.get(vc.videoId)}
                  openNotes={openNotes}
                  onToggleNotes={onToggleNotes}
                  onOpenChapter={onOpenChapter}
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

/* ── One video class row + its expandable notes ─────────────────────────── */

function VideoRow({
  videoClass: vc,
  chapter,
  openNotes,
  onToggleNotes,
  onOpenChapter,
  compact,
}: {
  videoClass: VideoClass;
  chapter?: { book: AcademyBook; chapter: AcademyChapter };
  openNotes?: Record<string, boolean>;
  onToggleNotes?: (key: string) => void;
  onOpenChapter: (book: AcademyBook, chapter: AcademyChapter) => void;
  compact?: boolean;
}) {
  const notesKey = vc.videoId;
  const notesOpen = !!(openNotes && onToggleNotes && openNotes[notesKey]);
  const hasNotes = Boolean(chapter);

  return (
    <div className="rounded-2xl border border-transparent bg-card p-2.5 transition hover:border-border hover:shadow-sm">
      <div className="flex items-start gap-2.5">
        {/* Thumbnail with play overlay */}
        <a
          href={youtubeWatchUrl(vc.videoId)}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block h-[54px] w-[96px] shrink-0 overflow-hidden rounded-lg bg-muted shadow-sm"
          aria-label={`Watch ${vc.title} on YouTube`}
        >
          <img
            src={`https://i.ytimg.com/vi/${vc.videoId}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition group-hover:scale-105"
          />
          <span className="absolute inset-0 grid place-items-center bg-black/25 transition group-hover:bg-black/10">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-red-600 text-white shadow-lg">
              <Play className="h-3 w-3 translate-x-[1px]" fill="currentColor" aria-hidden />
            </span>
          </span>
          {vc.duration && (
            <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1.5 py-0.5 text-[9px] font-black tabular-nums text-white">
              {vc.duration}
            </span>
          )}
        </a>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-md bg-muted px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-muted-foreground">
              Class {vc.classNumber}
            </span>
            {vc.duration && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-muted-foreground">
                <Clock className="h-3 w-3" aria-hidden /> {vc.duration}
              </span>
            )}
          </div>
          <p className="mt-1 text-[13px] font-bold leading-5">{vc.title}</p>
          {!compact && (
            <p className="mt-0.5 text-xs leading-5 text-muted-foreground">{vc.topics.join(" · ")}</p>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <a
              href={youtubeWatchUrl(vc.videoId)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-red-600 px-3 py-1 text-[10px] font-black text-white transition hover:bg-red-700"
            >
              <Youtube className="h-3 w-3" aria-hidden /> Watch
            </a>
            {hasNotes && chapter && onOpenChapter && (
              <>
                {onToggleNotes && (
                  <button
                    type="button"
                    onClick={() => onToggleNotes(notesKey)}
                    aria-expanded={notesOpen}
                    className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[10px] font-black transition hover:bg-muted"
                  >
                    <BookOpen className="h-3 w-3" aria-hidden />
                    {notesOpen ? "Hide class notes" : "Class notes"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onOpenChapter(chapter.book, chapter.chapter)}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/40 px-3 py-1 text-[10px] font-black transition hover:bg-muted"
                >
                  <NotebookPen className="h-3 w-3" aria-hidden /> Open the full lesson
                </button>
              </>
            )}
            {!hasNotes && compact && (
              <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-[10px] font-black text-muted-foreground">
                <FileText className="h-3 w-3" aria-hidden /> {vc.pdfUrls?.length ? "Video + PDF notes" : "Video only"}
              </span>
            )}
            {vc.pdfUrls?.map((pdf, i) => (
              <a
                key={pdf}
                href={pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-violet-500/10 px-2.5 py-1 text-[10px] font-black text-violet-700 transition hover:opacity-80 dark:text-violet-300"
              >
                <FileText className="h-3 w-3" aria-hidden /> PDF {vc.pdfUrls && vc.pdfUrls.length > 1 ? i + 1 : ""}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── The class notes panel — rich reading typography ─────────── */}
      {hasNotes && chapter && notesOpen && (
        <ClassNotesPanel chapter={chapter.chapter} onOpenChapter={() => onOpenChapter(chapter.book, chapter.chapter)} />
      )}
    </div>
  );
}

/* ── Class notes — clean, rich typography for real study ────────────────── */

function ClassNotesPanel({
  chapter,
  onOpenChapter,
}: {
  chapter: AcademyChapter;
  onOpenChapter: () => void;
}) {
  // Verbatim-dictionary chapters preview their first definitions; others
  // keep the summarised key rules.
  const firstDefs = chapter.vol5Definitions?.filter((d) => !d.deleted).slice(0, 3);
  const rules = chapter.vol5Definitions ? [] : (chapter.importantRules ?? []).slice(0, 3);
  return (
    <div className="mt-3 space-y-4 rounded-2xl border border-border/80 bg-gradient-to-br from-muted/30 via-background to-background p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
          <BookOpen className="h-3.5 w-3.5" aria-hidden /> Class notes — read before or after the video
        </p>
        <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-muted-foreground">
          {chapter.syllabusTopic}
        </span>
      </div>

      {/* What this is — the beginner explanation as a lead paragraph */}
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.12em] text-rose-600 dark:text-rose-400">The idea in plain words</p>
        <p className="mt-1.5 text-[15px] font-medium leading-7 text-foreground/90">
          {chapter.beginnerExplanation.split(/(?<=[.!?])\s/).slice(0, 2).join(" ")}
        </p>
      </div>

      {/* Key rules — quote-styled, numbered (verbatim dictionary preview when present) */}
      {firstDefs && firstDefs.length > 0 ? (
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.12em] text-violet-600 dark:text-violet-400">Definitions straight from the book</p>
          <ol className="mt-2 space-y-2.5">
            {firstDefs.map((d, i) => (
              <li key={d.number} className="relative rounded-xl border-l-2 border-violet-400 dark:border-violet-700 bg-card px-3.5 py-2.5 pl-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded bg-violet-500/15 text-[10px] font-black text-violet-700 dark:text-violet-300">
                    {i + 1}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-wider text-muted-foreground">Rule {d.number} — {d.term}</span>
                </div>
                <p className="mt-1 text-sm font-bold leading-6">{d.text}</p>
                <p className="mt-1 text-[10px] font-semibold italic text-muted-foreground/80">Postal Manual Vol V, Chapter I — word by word</p>
              </li>
            ))}
          </ol>
        </div>
      ) : rules.length > 0 && (
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.12em] text-violet-600 dark:text-violet-400">Key rules to remember</p>
          <ol className="mt-2 space-y-2.5">
            {rules.map((rule, i) => (
              <li key={rule.ruleNumber} className="relative rounded-xl border-l-2 border-violet-400 dark:border-violet-700 bg-card px-3.5 py-2.5 pl-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded bg-violet-500/15 text-[10px] font-black text-violet-700 dark:text-violet-300">
                    {i + 1}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-wider text-muted-foreground">{rule.ruleNumber}</span>
                </div>
                <p className="mt-1 text-sm font-bold leading-6">{rule.ruleText}</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  <span className="font-black text-foreground/70">In plain words — </span>
                  {rule.plainExplanation}
                </p>
                <p className="mt-1 text-[10px] font-semibold italic text-muted-foreground/80">{rule.source}</p>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* One-minute revision — the closing memory card */}
      <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-3.5">
        <p className="text-[10px] font-black uppercase tracking-[0.12em] text-amber-700 dark:text-amber-400">One-minute revision</p>
        <p className="mt-1.5 text-sm leading-6 text-foreground/90">{chapter.oneMinuteRevision}</p>
      </div>

      <button
        type="button"
        onClick={onOpenChapter}
        className="inline-flex items-center gap-1.5 rounded-xl bg-foreground px-4 py-2.5 text-xs font-black text-background transition hover:opacity-90"
      >
        <NotebookPen className="h-3.5 w-3.5" aria-hidden /> Open the full lesson — rules, examples, PYQs
      </button>
    </div>
  );
}

/* ── Small shared pieces ────────────────────────────────────────────────── */

function HeroStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/15 p-3 backdrop-blur-sm">
      <p className="text-[10px] font-black uppercase tracking-[0.12em] text-white/75">{label}</p>
      <p className="mt-1 text-xl font-black tabular-nums">{value}</p>
    </div>
  );
}
