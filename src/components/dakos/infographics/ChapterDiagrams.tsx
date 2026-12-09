"use client";

/**
 * DAK 360 — Chapter Diagrams & Official Data renderer
 * ─────────────────────────────────────────────────────────────────────
 * The visual heart of the premium Academy upgrade: every chapter can
 * carry a pack of infographic diagrams (hierarchy trees, step flows,
 * compare columns, timeline rails, reference matrices, stat grids) plus
 * an emerald "official data" strip of verified figures with citations,
 * and an official-volumes block (manual extracts + reference tables).
 *
 * Design rules: colorful but tasteful, fully responsive, dark-mode
 * aware, no emoji, premium coaching-institute poster feel.
 */

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowDown,
  BookMarked,
  ChevronDown,
  ChevronRight,
  Columns3,
  GitBranch,
  History,
  LayoutGrid,
  MousePointerClick,
  ShieldCheck,
  Table2,
  UserRound,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type {
  ChapterDiagram,
  ChapterVisualPack,
  DiagramTone,
  HierarchyBodyDetail,
} from "@/data/academyDiagrams";
import type { StudyPack } from "@/data/academyStudyPacks";

/** Citations shown to the reader speak in manual names and sections,
 *  not clause numbers — "Clause N" wording is stripped from display. */
function declause(citation: string): string {
  return citation
    .replace(/\s*[—–-]\s*Clauses?\s+\d+[A-Za-z]*(?:\s*(?:[-–]|to)\s*\d+[A-Za-z]*)?/gi, "")
    .replace(/,\s*Clauses?\s+\d+[A-Za-z]*(?:\s*(?:[-–]|to)\s*\d+[A-Za-z]*)?/gi, "")
    .replace(/\s*\(\s*Clauses?\s+[^)]*\)/gi, "")
    .trim();
}

/* ── Tone palette — every tone gets a full outfit ─────────────────── */

interface ToneOutfit {
  /** Icon-chip / badge gradient. */
  grad: string;
  /** Soft tinted chip (text + bg). */
  chip: string;
  /** Border tint for cards. */
  edge: string;
  /** Strong text color. */
  text: string;
  /** Soft wash background. */
  soft: string;
  /** Left rail / accent bar. */
  bar: string;
  /** Heading strip wash (light + dark). */
  strip: string;
}

const TONES: Record<DiagramTone, ToneOutfit> = {
  rose: {
    grad: "from-rose-500 to-red-600",
    chip: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
    edge: "border-rose-200 dark:border-rose-900/60",
    text: "text-rose-700 dark:text-rose-300",
    soft: "bg-rose-50/70 dark:bg-rose-950/25",
    bar: "bg-rose-500",
    strip: "from-rose-50 to-transparent dark:from-rose-950/30 dark:to-transparent",
  },
  amber: {
    grad: "from-amber-400 to-orange-500",
    chip: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
    edge: "border-amber-200 dark:border-amber-900/60",
    text: "text-amber-700 dark:text-amber-300",
    soft: "bg-amber-50/70 dark:bg-amber-950/25",
    bar: "bg-amber-500",
    strip: "from-amber-50 to-transparent dark:from-amber-950/30 dark:to-transparent",
  },
  emerald: {
    grad: "from-emerald-500 to-teal-600",
    chip: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    edge: "border-emerald-200 dark:border-emerald-900/60",
    text: "text-emerald-700 dark:text-emerald-300",
    soft: "bg-emerald-50/70 dark:bg-emerald-950/25",
    bar: "bg-emerald-500",
    strip: "from-emerald-50 to-transparent dark:from-emerald-950/30 dark:to-transparent",
  },
  violet: {
    grad: "from-violet-500 to-purple-600",
    chip: "bg-violet-500/10 text-violet-700 dark:text-violet-300",
    edge: "border-violet-200 dark:border-violet-900/60",
    text: "text-violet-700 dark:text-violet-300",
    soft: "bg-violet-50/70 dark:bg-violet-950/25",
    bar: "bg-violet-500",
    strip: "from-violet-50 to-transparent dark:from-violet-950/30 dark:to-transparent",
  },
  teal: {
    grad: "from-teal-500 to-cyan-600",
    chip: "bg-teal-500/10 text-teal-700 dark:text-teal-300",
    edge: "border-teal-200 dark:border-teal-900/60",
    text: "text-teal-700 dark:text-teal-300",
    soft: "bg-teal-50/70 dark:bg-teal-950/25",
    bar: "bg-teal-500",
    strip: "from-teal-50 to-transparent dark:from-teal-950/30 dark:to-transparent",
  },
  orange: {
    grad: "from-orange-500 to-red-500",
    chip: "bg-orange-500/10 text-orange-700 dark:text-orange-300",
    edge: "border-orange-200 dark:border-orange-900/60",
    text: "text-orange-700 dark:text-orange-300",
    soft: "bg-orange-50/70 dark:bg-orange-950/25",
    bar: "bg-orange-500",
    strip: "from-orange-50 to-transparent dark:from-orange-950/30 dark:to-transparent",
  },
  fuchsia: {
    grad: "from-fuchsia-500 to-pink-600",
    chip: "bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300",
    edge: "border-fuchsia-200 dark:border-fuchsia-900/60",
    text: "text-fuchsia-700 dark:text-fuchsia-300",
    soft: "bg-fuchsia-50/70 dark:bg-fuchsia-950/25",
    bar: "bg-fuchsia-500",
    strip: "from-fuchsia-50 to-transparent dark:from-fuchsia-950/30 dark:to-transparent",
  },
  lime: {
    grad: "from-lime-500 to-green-600",
    chip: "bg-lime-500/10 text-lime-700 dark:text-lime-300",
    edge: "border-lime-200 dark:border-lime-900/60",
    text: "text-lime-700 dark:text-lime-300",
    soft: "bg-lime-50/70 dark:bg-lime-950/25",
    bar: "bg-lime-500",
    strip: "from-lime-50 to-transparent dark:from-lime-950/30 dark:to-transparent",
  },
};

const KIND_ICON: Record<ChapterDiagram["kind"], LucideIcon> = {
  hierarchy: GitBranch,
  flow: Workflow,
  compare: Columns3,
  timeline: History,
  matrix: Table2,
  statgrid: LayoutGrid,
};

/* ── Animated number with Indian-locale grouping ──────────────── */

function AnimatedStat({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 1200, bounce: 0 });
  const display = useTransform(spring, (v) => Math.round(v).toLocaleString("en-IN"));

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, mv, value]);

  return (
    <span ref={ref}>
      <motion.span>{display}</motion.span>
    </span>
  );
}

/* ── Shell — one framed diagram card ──────────────────────────── */

function DiagramShell({
  diagram,
  figLabel,
  children,
}: {
  diagram: ChapterDiagram;
  /** Textbook figure number ("Fig 1.1") — the reading layer's plate
   *  numbering, passed only from the single-diagram in-section render. */
  figLabel?: string;
  children: React.ReactNode;
}) {
  const tone = TONES[diagram.tone];
  const Icon = KIND_ICON[diagram.kind];
  return (
    <figure
      className={`overflow-hidden rounded-2xl border bg-card shadow-sm ${tone.edge}`}
    >
      <div className={`bg-gradient-to-r ${tone.strip} border-b ${tone.edge} px-4 py-3 sm:px-5`}>
        <figcaption className="flex items-start gap-3">
          <span
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${tone.grad} text-white shadow-md`}
            aria-hidden
          >
            <Icon className="h-4 w-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className={`block break-words text-sm font-black leading-5 [overflow-wrap:anywhere] ${tone.text}`}>
              {diagram.title}
            </span>
            <span className="mt-0.5 block break-words text-xs leading-5 text-muted-foreground [overflow-wrap:anywhere]">
              {diagram.caption}
            </span>
          </span>
          {figLabel && (
            <span className="shrink-0 self-start rounded-md bg-foreground px-2 py-1 text-[9px] font-black tracking-[0.08em] text-background shadow-sm">
              {figLabel}
            </span>
          )}
        </figcaption>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </figure>
  );
}

/* ── Hierarchy — an expandable command tree. The root is always
      visible; every branch opens one tap at a time to reveal its
      bodies (wings), and every body opens again to unfold its detail
      — a "->" chain renders as connected steps, a "·" list as tags,
      and a structured detail card shows the body's leader, role,
      facts and provenance (the official-website verified version). */

function WingDetail({
  sub,
  detail,
  tone,
}: {
  sub?: string;
  detail?: HierarchyBodyDetail;
  tone: ToneOutfit;
}) {
  return (
    <div className="space-y-2.5">
      {sub ? <WingSubLine sub={sub} tone={tone} /> : null}
      {detail ? <WingDetailCard detail={detail} tone={tone} /> : null}
    </div>
  );
}

/** The classic one-line detail: a "->" chain as connected steps, a "·"
 *  list as tags, anything else as a plain sentence. */
function WingSubLine({ sub, tone }: { sub: string; tone: ToneOutfit }) {
  const chain = sub.split(/\s*(?:->|→)\s*/).filter(Boolean);
  if (chain.length > 1) {
    return (
      <div className="flex flex-wrap items-center gap-1.5">
        {chain.map((step, i) => (
          <span key={step} className="inline-flex max-w-full items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground" aria-hidden />}
            <span
              className={`min-w-0 break-words rounded-lg border-l-[3px] ${tone.bar} bg-card px-2 py-1 text-[11px] font-bold leading-4 [overflow-wrap:anywhere]`}
            >
              {step}
            </span>
          </span>
        ))}
      </div>
    );
  }
  const tags = sub.split(/\s*·\s*/).filter(Boolean);
  if (tags.length > 1) {
    return (
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className={`min-w-0 break-words rounded-lg border-l-[3px] ${tone.bar} bg-card px-2 py-1 text-[11px] font-bold leading-4 [overflow-wrap:anywhere]`}
          >
            {tag}
          </span>
        ))}
      </div>
    );
  }
  return <p className="break-words text-xs font-semibold leading-5 text-foreground/90 [overflow-wrap:anywhere]">{sub}</p>;
}

/** The structured body card: a leader line, a role line, quick facts
 *  and explanatory points — each body's full information, the way the
 *  SO/BO/HO concept cards read. */
function WingDetailCard({ detail, tone }: { detail: HierarchyBodyDetail; tone: ToneOutfit }) {
  const { head, role, facts, points, source } = detail;
  return (
    <div className={`overflow-hidden rounded-xl border ${tone.edge} bg-card`}>
      {/* The leader line — who heads this body */}
      {head ? (
        <div className={`flex items-start gap-2.5 border-b ${tone.edge} ${tone.soft} px-3.5 py-2.5`}>
          <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${tone.grad} text-white shadow-sm`} aria-hidden>
            <UserRound className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <p className="text-[9px] font-black uppercase tracking-[0.14em] text-muted-foreground">Headed by</p>
            <p className="mt-0.5 break-words text-[13px] font-black leading-5 [overflow-wrap:anywhere]">{head}</p>
          </div>
        </div>
      ) : null}

      <div className="space-y-2.5 px-3.5 py-3">
        {/* What this body is and does */}
        {role ? (
          <p className="break-words text-xs font-bold leading-5 text-foreground/90 [overflow-wrap:anywhere]">{role}</p>
        ) : null}

        {/* Quick facts — label / value pairs */}
        {facts && facts.length > 0 ? (
          <dl className="grid gap-1.5 sm:grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.label} className={`rounded-lg border-l-[3px] ${tone.bar} bg-muted/30 px-2.5 py-1.5`}>
                <dt className="text-[9px] font-black uppercase tracking-[0.12em] text-muted-foreground">{fact.label}</dt>
                <dd className="mt-0.5 break-words text-[11px] font-bold leading-4 [overflow-wrap:anywhere]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {/* Explanatory points */}
        {points && points.length > 0 ? (
          <ul className="space-y-1">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${tone.bar}`} aria-hidden />
                <span className="min-w-0 flex-1 break-words text-[11px] font-semibold leading-4 text-foreground/85 [overflow-wrap:anywhere]">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        ) : null}

        {/* Provenance */}
        {source ? (
          <p className="flex items-center gap-1.5 border-t border-border/60 pt-2 text-[9px] font-bold leading-4 text-muted-foreground">
            <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden />
            <span className="min-w-0 break-words [overflow-wrap:anywhere]">{declause(source)}</span>
          </p>
        ) : null}
      </div>
    </div>
  );
}

function HierarchyView({ diagram }: { diagram: Extract<ChapterDiagram, { kind: "hierarchy" }> }) {
  const tone = TONES[diagram.tone];
  const [openBranches, setOpenBranches] = useState<Record<string, boolean>>({});
  const [openWings, setOpenWings] = useState<Record<string, boolean>>({});

  const branchKeys = diagram.branches.map((branch) => branch.label);
  const wingKeys = diagram.branches.flatMap((branch) =>
    branch.children
      .filter((child) => child.sub || child.detail)
      .map((child) => `${branch.label}::${child.label}`)
  );
  const allOpen =
    branchKeys.every((key) => openBranches[key]) && wingKeys.every((key) => openWings[key]);

  const toggleBranch = (label: string) =>
    setOpenBranches((state) => ({ ...state, [label]: !state[label] }));
  const toggleWing = (key: string) =>
    setOpenWings((state) => ({ ...state, [key]: !state[key] }));
  const setAll = (open: boolean) => {
    setOpenBranches(Object.fromEntries(branchKeys.map((key) => [key, open])));
    setOpenWings(Object.fromEntries(wingKeys.map((key) => [key, open])));
  };

  return (
    <div className="space-y-3">
      {/* The root — always visible at the top of the tree */}
      <div className="flex justify-center">
        <span
          className={`inline-flex max-w-full min-w-0 flex-col items-center rounded-2xl bg-gradient-to-br ${tone.grad} px-5 py-2.5 text-center text-white shadow-lg break-words [overflow-wrap:anywhere]`}
        >
          <span className="text-sm font-black leading-5">{diagram.root.label}</span>
          {diagram.root.sub && (
            <span className="mt-0.5 text-[11px] font-semibold leading-4 text-white/85">
              {diagram.root.sub}
            </span>
          )}
        </span>
      </div>
      <div className="flex justify-center" aria-hidden>
        <ArrowDown className={`h-4 w-4 ${tone.text}`} />
      </div>

      {/* One-tap control for the whole tree */}
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={() => setAll(!allOpen)}
          className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[10px] font-black uppercase tracking-wider transition hover:bg-muted"
        >
          <MousePointerClick className="h-3 w-3" aria-hidden />
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>

      {/* The branches — every one expandable into its bodies */}
      <div className="space-y-2.5">
        {diagram.branches.map((branch) => {
          const branchOpen = !!openBranches[branch.label];
          const openBodies = branch.children.filter(
            (child) => openWings[`${branch.label}::${child.label}`]
          ).length;
          return (
            <div key={branch.label} className={`overflow-hidden rounded-xl border ${tone.edge} ${tone.soft}`}>
              <button
                type="button"
                onClick={() => toggleBranch(branch.label)}
                aria-expanded={branchOpen}
                className="flex w-full items-center gap-3 p-3.5 text-left"
              >
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${tone.grad} text-[11px] font-black text-white shadow-sm`}
                >
                  {branch.children.length}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block break-words text-[13px] font-black leading-5 [overflow-wrap:anywhere]">
                    {branch.label}
                  </span>
                  {branch.sub && (
                    <span className="mt-0.5 block break-words text-[11px] font-semibold leading-4 text-muted-foreground [overflow-wrap:anywhere]">
                      {branch.sub}
                    </span>
                  )}
                </span>
                <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-muted-foreground">
                  {branchOpen ? `${openBodies}/${branch.children.length} open` : `${branch.children.length} bodies`}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${branchOpen ? "rotate-180" : ""}`}
                  aria-hidden
                />
              </button>
              {branchOpen && (
                <ul className="space-y-1.5 border-t bg-card px-3 py-3">
                  {branch.children.map((child) => {
                    const wingKey = `${branch.label}::${child.label}`;
                    const wingOpen = !!openWings[wingKey];
                    const expandable = Boolean(child.sub || child.detail);
                    return (
                      <li key={wingKey} className="rounded-lg bg-muted/30">
                        {expandable ? (
                          <>
                            <button
                              type="button"
                              onClick={() => toggleWing(wingKey)}
                              aria-expanded={wingOpen}
                              className="flex w-full items-center gap-2.5 p-2.5 text-left"
                            >
                              <ChevronRight
                                className={`h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform ${wingOpen ? "rotate-90" : ""}`}
                                aria-hidden
                              />
                              <span className="min-w-0 flex-1 break-words text-xs font-bold leading-4 [overflow-wrap:anywhere]">
                                {child.label}
                              </span>
                              <span
                                className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-wider ${tone.chip}`}
                              >
                                {wingOpen ? "Hide" : "Detail"}
                              </span>
                            </button>
                            {wingOpen && (
                              <div className="border-t border-border/60 bg-card px-3 py-2.5 pl-3 sm:pl-9">
                                <WingDetail sub={child.sub} detail={child.detail} tone={tone} />
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="flex items-center gap-2.5 p-2.5">
                            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${tone.bar}`} aria-hidden />
                            <span className="min-w-0 flex-1 break-words text-xs font-bold leading-4 [overflow-wrap:anywhere]">
                              {child.label}
                            </span>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Flow — numbered steps on a rail ───────────────────────────────── */

function FlowView({ diagram }: { diagram: Extract<ChapterDiagram, { kind: "flow" }> }) {
  const tone = TONES[diagram.tone];
  return (
    <ol className="relative space-y-3">
      <span
        className={`absolute bottom-4 left-[15px] top-4 w-0.5 rounded-full ${tone.bar} opacity-30`}
        aria-hidden
      />
      {diagram.steps.map((step, i) => (
        <li key={step.label} className="relative flex items-start gap-4">
          <span
            className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br ${tone.grad} text-[11px] font-black text-white shadow-md`}
          >
            {i + 1}
          </span>
          <div
            className={`min-w-0 flex-1 rounded-xl border ${tone.edge} ${tone.soft} p-3`}
          >
            <p className="text-sm font-bold leading-5">{step.label}</p>
            {step.sub && (
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{step.sub}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ── Compare — side-by-side columns ────────────────────────────── */

function CompareView({ diagram }: { diagram: Extract<ChapterDiagram, { kind: "compare" }> }) {
  const tone = TONES[diagram.tone];
  return (
    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
      {diagram.columns.map((column, i) => (
        <div
          key={column.label}
          className={`overflow-hidden rounded-xl border ${tone.edge} bg-card`}
        >
          <div className={`border-b ${tone.edge} ${tone.soft} px-3.5 py-2.5`}>
            <p className="flex min-w-0 items-center gap-2 text-xs font-black uppercase tracking-wide">
              <span
                className={`grid h-5 w-5 shrink-0 place-items-center rounded-md bg-gradient-to-br ${tone.grad} text-[10px] font-black text-white`}
                aria-hidden
              >
                {i + 1}
              </span>
              <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere]">{column.label}</span>
            </p>
            {column.sub && (
              <p className="mt-1 break-words text-[11px] leading-4 text-muted-foreground [overflow-wrap:anywhere]">{column.sub}</p>
            )}
          </div>
          <ul className="space-y-2 p-3.5">
            {column.rows.map((row) => (
              <li key={row} className="flex min-w-0 items-start gap-2 text-xs font-semibold leading-5">
                <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${tone.bar}`} aria-hidden />
                <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere]">{row}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ── Timeline — dated rail ────────────────────────────────────── */

function TimelineView({ diagram }: { diagram: Extract<ChapterDiagram, { kind: "timeline" }> }) {
  const tone = TONES[diagram.tone];
  return (
    <ol className="relative space-y-4">
      <span
        className={`absolute bottom-3 left-[52px] top-3 w-0.5 rounded-full ${tone.bar} opacity-30 sm:left-[68px]`}
        aria-hidden
      />
      {diagram.events.map((event, i) => (
        <li key={`${event.when}-${i}`} className="relative flex items-start gap-3 sm:gap-4">
          <span
            className={`relative z-10 inline-flex min-w-[44px] shrink-0 justify-center rounded-lg bg-gradient-to-br ${tone.grad} px-2 py-1 text-[10px] font-black text-white shadow-md sm:min-w-[60px] sm:text-[11px]`}
          >
            {event.when}
          </span>
          <div className={`min-w-0 flex-1 break-words rounded-xl border ${tone.edge} ${tone.soft} p-3 [overflow-wrap:anywhere]`}>
            <p className="break-words text-sm font-bold leading-5 [overflow-wrap:anywhere]">{event.label}</p>
            {event.sub && (
              <p className="mt-1 break-words text-xs leading-5 text-muted-foreground [overflow-wrap:anywhere]">{event.sub}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ── Matrix — reference table (handles both pack conventions) ───── */

function MatrixView({ diagram }: { diagram: Extract<ChapterDiagram, { kind: "matrix" }> }) {
  const tone = TONES[diagram.tone];
  // Two authoring conventions exist across the packs:
  //  (a) cells.length === columns.length - 1  → columns[0] heads the label column
  //  (b) cells.length === columns.length      → every column is a data column
  const labelHeaded = diagram.rows.every(
    (row) => row.cells.length === diagram.columns.length - 1
  );
  const dataColumns = labelHeaded ? diagram.columns.slice(1) : diagram.columns;
  return (
    <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <table className="w-full min-w-[520px] border-separate border-spacing-0 text-left">
        <thead>
          <tr>
            <th
              className={`min-w-[150px] border-b ${tone.edge} px-3 py-2 text-[10px] font-black uppercase tracking-[0.12em] ${tone.text}`}
            >
              {labelHeaded ? diagram.columns[0] : <span className="sr-only">Item</span>}
            </th>
            {dataColumns.map((column) => (
              <th
                key={column}
                className={`border-b ${tone.edge} px-3 py-2 text-[10px] font-black uppercase tracking-[0.12em] ${tone.text}`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {diagram.rows.map((row, i) => (
            <tr key={row.label} className={i % 2 === 1 ? "bg-muted/40" : undefined}>
              <td className="border-b border-border/60 px-3 py-2.5 align-top">
                <p className="text-xs font-black leading-4">{row.label}</p>
                {row.sub && (
                  <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">{row.sub}</p>
                )}
              </td>
              {row.cells.map((cell, j) => (
                <td
                  key={`${row.label}-${j}`}
                  className="border-b border-border/60 px-3 py-2.5 align-top text-xs font-semibold leading-5 text-foreground/85"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── Stat grid — big numbers ──────────────────────────────────── */

function StatGridView({ diagram }: { diagram: Extract<ChapterDiagram, { kind: "statgrid" }> }) {
  const tone = TONES[diagram.tone];
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {diagram.stats.map((stat) => (
        <div
          key={stat.label}
          className={`min-w-0 break-words rounded-xl border ${tone.edge} ${tone.soft} p-3 sm:p-3.5 text-center [overflow-wrap:anywhere]`}
        >
          <p className={`break-words text-lg font-black leading-6 sm:text-xl [overflow-wrap:anywhere] ${tone.text}`}>{stat.value}</p>
          <p className="mt-1 break-words text-xs font-bold leading-4 [overflow-wrap:anywhere]">{stat.label}</p>
          {stat.sub && (
            <p className="mt-1 break-words text-[10px] leading-4 text-muted-foreground [overflow-wrap:anywhere]">{stat.sub}</p>
          )}
        </div>
      ))}
    </div>
  );
}

/* ── Official data strip — the emerald credibility bar ────────── */

function OfficialDataStrip({
  stats,
}: {
  stats: ChapterVisualPack["officialData"];
}) {
  return (
    <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-600 to-green-600 p-5 text-white shadow-lg">
      <p className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-white/85">
        <ShieldCheck className="h-4 w-4" /> Official data — verified figures with sources
      </p>
      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((stat) => (
          <div key={stat.label} className="min-w-0">
            <p className="text-xl font-black leading-7 tracking-tight sm:text-2xl">
              {typeof stat.numeric === "number" ? <AnimatedStat value={stat.numeric} /> : stat.value}
            </p>
            <p className="mt-0.5 text-[11px] font-bold leading-4 text-white/90">{stat.label}</p>
            {stat.sub && (
              <p className="text-[10px] leading-4 text-white/70">{stat.sub}</p>
            )}
            <p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-emerald-100/80">
              {declause(stat.source)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── The board — all diagrams of one chapter ────────────────── */

export function ChapterDiagramBoard({ pack }: { pack: ChapterVisualPack }) {
  return (
    <div className="space-y-6">
      {pack.diagrams.map((diagram) => (
        <motion.div
          key={diagram.id}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.35 }}
        >
          <DiagramShell diagram={diagram}>
            {diagram.kind === "hierarchy" && <HierarchyView diagram={diagram} />}
            {diagram.kind === "flow" && <FlowView diagram={diagram} />}
            {diagram.kind === "compare" && <CompareView diagram={diagram} />}
            {diagram.kind === "timeline" && <TimelineView diagram={diagram} />}
            {diagram.kind === "matrix" && <MatrixView diagram={diagram} />}
            {diagram.kind === "statgrid" && <StatGridView diagram={diagram} />}
          </DiagramShell>
        </motion.div>
      ))}
      <OfficialDataStrip stats={pack.officialData} />
    </div>
  );
}

/* ── Single diagram — for structured chapter sections that place each
 *    visual exactly where it belongs in the chapter's own order ──────── */

export function SingleChapterDiagram({
  diagram,
  figLabel,
}: {
  diagram: ChapterDiagram;
  /** Textbook plate number ("Fig 1.1") printed as a corner chip. */
  figLabel?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35 }}
    >
      <DiagramShell diagram={diagram} figLabel={figLabel}>
        {diagram.kind === "hierarchy" && <HierarchyView diagram={diagram} />}
        {diagram.kind === "flow" && <FlowView diagram={diagram} />}
        {diagram.kind === "compare" && <CompareView diagram={diagram} />}
        {diagram.kind === "timeline" && <TimelineView diagram={diagram} />}
        {diagram.kind === "matrix" && <MatrixView diagram={diagram} />}
        {diagram.kind === "statgrid" && <StatGridView diagram={diagram} />}
      </DiagramShell>
    </motion.div>
  );
}

/* ── The official-data strip, on its own — for section blocks ────── */

export function ChapterOfficialDataStrip({ stats }: { stats: ChapterVisualPack["officialData"] }) {
  return <OfficialDataStrip stats={stats} />;
}

/* ── Official volumes block — extracts + tables from the study pack ───── */

export function OfficialVolumesBlock({ pack }: { pack: StudyPack }) {
  return (
    <div className="space-y-5">
      {pack.officialExtracts.length > 0 && (
        <div className="grid gap-3.5 lg:grid-cols-2">
          {pack.officialExtracts.map((extract) => (
            <blockquote
              key={extract.heading}
              className="relative overflow-hidden rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-purple-50/60 p-4 shadow-sm dark:border-violet-900/60 dark:from-violet-950/30 dark:to-purple-950/20 sm:p-5"
            >
              <BookMarked
                className="absolute -right-3 -top-3 h-16 w-16 text-violet-500/10 dark:text-violet-300/10"
                aria-hidden
              />
              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-violet-700 dark:text-violet-300">
                {extract.origin ?? "From the official volume"}
              </p>
              <p className="mt-2 break-words text-sm font-black leading-5 [overflow-wrap:anywhere]">{extract.heading}</p>
              <p className="mt-2 break-words border-l-2 border-violet-400 pl-3 text-sm leading-7 text-foreground/90 dark:border-violet-700 [overflow-wrap:anywhere]">
                {extract.text}
              </p>
              <footer className="mt-2.5 break-words font-mono text-[10px] text-muted-foreground [overflow-wrap:anywhere]">
                {declause(extract.source)}
              </footer>
            </blockquote>
          ))}
        </div>
      )}
      {pack.officialTables.map((table) => (
        <div
          key={table.title}
          className="overflow-hidden rounded-2xl border border-teal-200/80 bg-card shadow-sm dark:border-teal-900/50"
        >
          <div className="border-b border-teal-100 bg-teal-50/70 px-4 py-2.5 dark:border-teal-900/50 dark:bg-teal-950/25">
            <p className="break-words text-xs font-black uppercase tracking-[0.12em] text-teal-800 dark:text-teal-200 [overflow-wrap:anywhere]">
              {table.title}
            </p>
          </div>
          <div className="overflow-x-auto p-4">
            <table className="w-full min-w-[480px] border-separate border-spacing-0 text-left">
              <thead>
                <tr>
                  {table.columns.map((column) => (
                    <th
                      key={column}
                      className="border-b border-teal-100 px-3 py-2 text-[10px] font-black uppercase tracking-[0.12em] text-teal-700 dark:border-teal-900/50 dark:text-teal-300"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, i) => (
                  <tr key={i} className={i % 2 === 1 ? "bg-muted/40" : undefined}>
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className="border-b border-border/60 px-3 py-2.5 align-top text-xs font-semibold leading-5 text-foreground/85"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t border-border/60 px-4 py-2">
            <p className="font-mono text-[10px] text-muted-foreground">{table.source}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
