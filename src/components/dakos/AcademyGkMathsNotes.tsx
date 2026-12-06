"use client";

/**
 * DAK 360 Academy — GK & Maths Simple Notes
 * ─────────────────────────────────────────────────────────────
 * Paper I · Part B quick-notes viewer for MTS / Postman / Mail
 * Guard: General Awareness (10 Q) + Basic Arithmetic (10 Q).
 * Coaching-institute style — colorful, infographic-flavored and
 * dead simple. 13 expandable topic cards, each with simple
 * sub-topic notes + fact chips, a solved example, a memory trick
 * and reveal-answer practice questions.
 */

import { useMemo, useState, useSyncExternalStore } from "react";
import {
  Banknote,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Coins,
  Divide,
  Flag,
  Globe2,
  Heart,
  Landmark,
  Lightbulb,
  PenLine,
  Percent,
  Route,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { CountUp } from "@/components/dakos/infographics/InfographicKit";
import { gkMathsTopics, type GkMathsTopic } from "@/data/academyGkMathsNotes";
import {
  getServerGkMathsProgress,
  loadGkMathsProgress,
  markGkMathsStudied,
  markGkMathsUnstudied,
  subscribeGkMathsProgress,
} from "@/lib/gkMathsProgress";

/* Icon string → lucide component */
const TOPIC_ICONS: Record<GkMathsTopic["icon"], LucideIcon> = {
  globe: Globe2,
  landmark: Landmark,
  sparkles: Sparkles,
  flag: Flag,
  heart: Heart,
  calculator: Calculator,
  percent: Percent,
  coins: Coins,
  banknote: Banknote,
  users: Users,
  clock: Clock3,
  route: Route,
  divide: Divide,
};

/* Tone → static Tailwind classes (light + dark variants) */
const TONE_STYLES: Record<GkMathsTopic["tone"], { badge: string; chip: string }> = {
  rose: {
    badge: "bg-gradient-to-br from-rose-500 to-pink-600 shadow-rose-500/30",
    chip: "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200",
  },
  amber: {
    badge: "bg-gradient-to-br from-amber-400 to-orange-500 shadow-amber-500/30",
    chip: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200",
  },
  emerald: {
    badge: "bg-gradient-to-br from-emerald-500 to-teal-600 shadow-emerald-500/30",
    chip: "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200",
  },
  violet: {
    badge: "bg-gradient-to-br from-violet-500 to-purple-600 shadow-violet-500/30",
    chip: "border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-200",
  },
  teal: {
    badge: "bg-gradient-to-br from-teal-500 to-cyan-600 shadow-teal-500/30",
    chip: "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-200",
  },
  orange: {
    badge: "bg-gradient-to-br from-orange-500 to-red-500 shadow-orange-500/30",
    chip: "border-orange-200 bg-orange-50 text-orange-800 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-200",
  },
  fuchsia: {
    badge: "bg-gradient-to-br from-fuchsia-500 to-pink-600 shadow-fuchsia-500/30",
    chip: "border-fuchsia-200 bg-fuchsia-50 text-fuchsia-800 dark:border-fuchsia-500/30 dark:bg-fuchsia-500/10 dark:text-fuchsia-200",
  },
  lime: {
    badge: "bg-gradient-to-br from-lime-500 to-green-600 shadow-lime-500/30",
    chip: "border-lime-200 bg-lime-50 text-lime-800 dark:border-lime-500/30 dark:bg-lime-500/10 dark:text-lime-200",
  },
};

const GK_COUNT = gkMathsTopics.filter((topic) => topic.subject === "gk").length;
const MATHS_COUNT = gkMathsTopics.filter((topic) => topic.subject === "maths").length;
const PRACTICE_COUNT = gkMathsTopics.reduce((sum, topic) => sum + topic.practice.length, 0);

const SUBJECT_TABS: { id: GkMathsTopic["subject"]; label: string; count: number }[] = [
  { id: "gk", label: "General Awareness", count: GK_COUNT },
  { id: "maths", label: "Basic Arithmetic", count: MATHS_COUNT },
];

export default function AcademyGkMathsNotes({
  /** Deep link from the syllabus study path — open this topic expanded. */
  initialTopicId,
}: {
  initialTopicId?: string;
} = {}) {
  const [subject, setSubject] = useState<GkMathsTopic["subject"]>(() => {
    const topic = initialTopicId ? gkMathsTopics.find((t) => t.id === initialTopicId) : undefined;
    return topic?.subject ?? "gk";
  });
  const [openTopicId, setOpenTopicId] = useState<string | null>(() => initialTopicId ?? null);
  const [revealedKeys, setRevealedKeys] = useState<string[]>([]);

  const visibleTopics = useMemo(
    () => gkMathsTopics.filter((topic) => topic.subject === subject),
    [subject]
  );
  const activeTab = SUBJECT_TABS.find((tab) => tab.id === subject) ?? SUBJECT_TABS[0];

  const handleSubjectChange = (next: GkMathsTopic["subject"]) => {
    setSubject(next);
    setOpenTopicId(null);
  };

  const toggleTopic = (id: string) =>
    setOpenTopicId((current) => (current === id ? null : id));

  const toggleReveal = (key: string) =>
    setRevealedKeys((current) =>
      current.includes(key) ? current.filter((item) => item !== key) : [...current, key]
    );

  // Studied state lives in an external store so the syllabus study path
  // sees every tick without any prop drilling.
  const studiedTopics = useSyncExternalStore(
    subscribeGkMathsProgress,
    loadGkMathsProgress,
    getServerGkMathsProgress
  );
  const isStudied = (id: string) => studiedTopics.read.includes(id);
  const toggleStudied = (id: string) =>
    isStudied(id) ? markGkMathsUnstudied(id) : markGkMathsStudied(id);

  return (
    <div className="mx-auto max-w-5xl space-y-5 px-1 pb-4">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section
        aria-labelledby="gk-maths-notes-title"
        className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-rose-600 via-orange-500 to-amber-400 p-6 text-white shadow-xl sm:p-8"
      >
        <div className="absolute -right-14 -top-16 h-56 w-56 rounded-full bg-amber-300/30 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-rose-500/30 blur-3xl" aria-hidden="true" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            DAK 360 Academy · MTS / Postman / Mail Guard
          </div>
          <h1
            id="gk-maths-notes-title"
            className="mt-4 text-2xl font-black tracking-tight sm:text-4xl"
          >
            GK &amp; Maths — Simple Notes
          </h1>
          <p className="mt-2 text-sm font-semibold text-white/95 sm:text-base">
            Paper I · Part B — 40 marks · 20 questions (10 General Awareness + 10 Basic Arithmetic).
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/85">
            Coaching-style quick notes anyone can study — plain words, key facts, solved examples and
            memory tricks for every topic. No heavy theory, nothing extra, just what the exam asks.
          </p>
        </div>
      </section>

      {/* ── Stats row ────────────────────────────────────────────── */}
      <section aria-label="Notes at a glance" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border bg-card p-4">
          <p className="text-2xl font-black tracking-tight sm:text-3xl">
            <CountUp value={gkMathsTopics.length} />
          </p>
          <p className="mt-1 text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
            Study topics
          </p>
        </div>
        <div className="rounded-2xl border bg-card p-4">
          <p className="text-2xl font-black tracking-tight sm:text-3xl">
            <CountUp value={GK_COUNT} />
            <span className="text-muted-foreground"> / </span>
            <CountUp value={MATHS_COUNT} />
          </p>
          <p className="mt-1 text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
            GK / Maths topics
          </p>
        </div>
        <div className="rounded-2xl border bg-card p-4">
          <p className="text-2xl font-black tracking-tight sm:text-3xl">
            <CountUp value={gkMathsTopics.length} />
          </p>
          <p className="mt-1 text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
            Solved examples
          </p>
        </div>
        <div className="rounded-2xl border bg-card p-4">
          <p className="text-2xl font-black tracking-tight sm:text-3xl">
            <CountUp value={PRACTICE_COUNT} />
          </p>
          <p className="mt-1 text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
            Practice questions
          </p>
        </div>
      </section>

      {/* ── Subject toggle ───────────────────────────────────────── */}
      <div
        role="group"
        aria-label="Choose subject"
        className="grid grid-cols-2 gap-1 rounded-full border bg-card p-1 shadow-sm sm:mx-auto sm:max-w-md"
      >
        {SUBJECT_TABS.map((tab) => {
          const isActive = subject === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSubjectChange(tab.id)}
              aria-pressed={isActive}
              className={`rounded-full px-3 py-2.5 text-[11px] font-black uppercase tracking-[0.1em] transition sm:text-xs ${
                isActive
                  ? "bg-gradient-to-r from-rose-600 via-orange-500 to-amber-500 text-white shadow-md"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {tab.label} · {tab.count}
            </button>
          );
        })}
      </div>

      {/* ── Topic cards ──────────────────────────────────────────── */}
      <section aria-label={`${activeTab.label} topic notes`} className="space-y-3">
        <h2 className="px-1 text-xs font-black uppercase tracking-[0.14em] text-muted-foreground">
          {activeTab.label} · {activeTab.count} topics
        </h2>
        {visibleTopics.map((topic) => {
          const Icon = TOPIC_ICONS[topic.icon];
          const tone = TONE_STYLES[topic.tone];
          const isOpen = openTopicId === topic.id;
          return (
            <article
              key={topic.id}
              aria-label={topic.label}
              className="overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:shadow-md"
            >
              <h3>
                <button
                  type="button"
                  onClick={() => toggleTopic(topic.id)}
                  aria-expanded={isOpen}
                  aria-controls={`${topic.id}-panel`}
                  className="flex w-full items-start gap-3 p-4 text-left transition hover:bg-muted/50 sm:gap-4 sm:p-5"
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg ${tone.badge}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-black tracking-tight sm:text-lg">
                        {topic.label}
                      </span>
                      <span className="rounded-full border bg-muted px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-muted-foreground">
                        {topic.subject === "gk" ? "GK" : "Arithmetic"}
                      </span>
                      {isStudied(topic.id) ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          Studied
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {topic.tagline}
                    </span>
                  </span>
                  <ChevronDown
                    className={`mt-2 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>

              {isOpen ? (
                <div
                  id={`${topic.id}-panel`}
                  role="region"
                  aria-label={`${topic.label} — notes`}
                  className="space-y-4 border-t bg-muted/40 p-4 sm:p-5"
                >
                  {/* Simple notes */}
                  <div>
                    <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> Simple notes
                    </p>
                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                      {topic.subTopics.map((sub) => (
                        <div key={sub.heading} className="rounded-xl border bg-card p-3.5">
                          <h4 className="text-sm font-black tracking-tight">{sub.heading}</h4>
                          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                            {sub.text}
                          </p>
                          <ul className="mt-2.5 flex flex-wrap gap-1.5">
                            {sub.facts.map((fact) => (
                              <li
                                key={fact.label}
                                className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold leading-snug ${tone.chip}`}
                              >
                                <span className="font-black">{fact.label}:</span> {fact.value}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Solved example */}
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-500/30 dark:bg-emerald-500/10">
                    <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Solved example —
                      see the method
                    </p>
                    <p className="mt-1.5 text-sm font-bold leading-relaxed text-emerald-950 dark:text-emerald-100">
                      {topic.solvedExample.question}
                    </p>
                    <ol className="mt-2.5 max-h-60 space-y-2 overflow-y-auto pr-1 text-sm text-emerald-900 dark:text-emerald-200">
                      {topic.solvedExample.steps.map((step, index) => (
                        <li key={index} className="flex gap-2.5">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-black text-white">
                            {index + 1}
                          </span>
                          <span className="leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ol>
                    <p className="mt-3 inline-flex flex-wrap items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-bold text-white shadow-sm">
                      Answer: {topic.solvedExample.answer}
                    </p>
                  </div>

                  {/* Memory trick */}
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-500/30 dark:bg-amber-500/10">
                    <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-amber-700 dark:text-amber-300">
                      <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" /> Memory trick — stick
                      this in your brain
                    </p>
                    <p className="mt-1.5 text-sm font-semibold leading-relaxed text-amber-950 dark:text-amber-100">
                      {topic.memoryTrick}
                    </p>
                  </div>

                  {/* Practice */}
                  <div>
                    <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
                      <PenLine className="h-3.5 w-3.5" aria-hidden="true" /> Practice — try first,
                      then check
                    </p>
                    <ul className="mt-2 space-y-2">
                      {topic.practice.map((item, index) => {
                        const revealKey = `${topic.id}-${index}`;
                        const isRevealed = revealedKeys.includes(revealKey);
                        return (
                          <li key={revealKey} className="rounded-xl border bg-card p-3.5">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <p className="min-w-0 flex-1 text-sm font-semibold leading-relaxed">
                                <span className="font-black text-muted-foreground">
                                  Q{index + 1}.
                                </span>{" "}
                                {item.question}
                              </p>
                              <button
                                type="button"
                                onClick={() => toggleReveal(revealKey)}
                                aria-expanded={isRevealed}
                                className="shrink-0 rounded-lg border bg-background px-2.5 py-1.5 text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground transition hover:bg-muted hover:text-foreground"
                              >
                                {isRevealed ? "Hide answer" : "Show answer"}
                              </button>
                            </div>
                            {isRevealed ? (
                              <p className="mt-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-bold leading-relaxed text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
                                Answer: {item.answer}
                              </p>
                            ) : null}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  {/* Mark studied — ticks this topic off the syllabus study path */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-3.5">
                    <p className="min-w-0 flex-1 text-xs font-semibold leading-relaxed text-muted-foreground">
                      Mark this topic studied when you can recall its facts and formulas without looking —
                      it ticks the matching syllabus topic off the study path.
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleStudied(topic.id)}
                      aria-pressed={isStudied(topic.id)}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-[11px] font-black uppercase tracking-[0.08em] transition ${
                        isStudied(topic.id)
                          ? "bg-emerald-600 text-white shadow-md hover:bg-emerald-700"
                          : "bg-foreground text-background hover:opacity-90"
                      }`}
                    >
                      {isStudied(topic.id) ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Studied — tap to undo
                        </>
                      ) : (
                        "Mark as studied"
                      )}
                    </button>
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </section>

      <p className="px-1 pb-2 text-center text-xs text-muted-foreground">
        Read one topic a day — {gkMathsTopics.length} topics make two weeks of light revision, and
        every fact here is exam-ready.
      </p>
    </div>
  );
}
