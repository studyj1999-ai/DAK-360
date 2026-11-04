"use client";

import { motion } from "framer-motion";
import {
  BookOpenCheck,
  Check,
  Compass,
  Crosshair,
  GraduationCap,
  Minus,
  MoonStar,
  ShieldQuestion,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

/* ─────────────────────────────────────────────────────────────────────
 * Why DAK-360 — the honest-answer infographic
 *
 * The one question every visitor asks: "Why open DAK-360 when the
 * official Dak Sewa app already exists?" This section answers it in
 * public, with numbers that come from the app itself — never invented.
 *
 * Positioning (deliberate, respectful, unaffiliated):
 *   Dak Sewa books the article. DAK-360 builds the expert.
 *   Keep both — one for transactions, one for mastery.
 *
 * Palette follows the landing: navy / India Post red / saffron /
 * india green / gold, on a light section for contrast.
 * ───────────────────────────────────────────────────────────────────── */

const NAVY = "#0A1F44";
const POST_RED = "#C8102E";
const SAFFRON = "#FF9933";
const INDIA_GREEN = "#138808";
const GOLD = "#F5C542";

/* Real counts, verified from the app's own data files:
 *   academyChapters.ts → 34 chapters, 101 embedded PYQs
 *   examKnowledgeBank.ts → 95 PYQs + 34 study notes
 *   examTutorData.ts → 49 PYQs + 12 study topics
 *   currentSchemeRates.ts → 9 savings schemes, Q2 FY 2026-27
 *   bookingRates.ts → 8 article services + eMO + volumetric */
const REAL_NUMBERS = {
  chapters: 34,
  pyqs: 245, // 101 + 95 + 49 across the three banks
  schemes: 9,
  studyNotes: 34,
  calculators: 11,
  workspaces: 6,
};

/* ── The comparison matrix — honest, capability by capability ──
 * ✓ full · ~ partial · ✗ not offered
 * The official app gets full credit for transactions — that is its job. */
const COMPARISON_ROWS: Array<{
  capability: string;
  official: "yes" | "partial" | "no";
  officialNote: string;
  dak360: "yes" | "partial" | "no";
  dak360Note: string;
}> = [
  {
    capability: "Book, track & raise grievances online",
    official: "yes",
    officialNote: "Full transactions — its core job",
    dak360: "partial",
    dak360Note: "Rates, steps & official deep links",
  },
  {
    capability: "Postage before you queue",
    official: "partial",
    officialNote: "Redirects to the official form",
    dak360: "yes",
    dak360Note: "In-app math — slab, GST, POD, eMO",
  },
  {
    capability: "Exam prep — Postman, MTS, Mail Guard, GDS",
    official: "no",
    officialNote: "Nothing for aspirants",
    dak360: "yes",
    dak360Note: "Academy, PYQ bank, mock tests",
  },
  {
    capability: "Why this rate? — method + source shown",
    official: "no",
    officialNote: "A number, no reasoning",
    dak360: "yes",
    dak360Note: "Every quote carries its derivation",
  },
  {
    capability: "Scheme advice matched to your date of birth",
    official: "no",
    officialNote: "Static feature pages",
    dak360: "yes",
    dak360Note: "All schemes (incl. MSSC) priced & ranked per age",
  },
  {
    capability: "Ask any postal question, get a sourced answer",
    official: "no",
    officialNote: "No assistant",
    dak360: "yes",
    dak360Note: "DAK AI + offline knowledge bank",
  },
  {
    capability: "Volumetric weight before the counter weighs it",
    official: "no",
    officialNote: "Not in the calculator",
    dak360: "yes",
    dak360Note: "Box & roll engine, ÷6000",
  },
  {
    capability: "Works with zero network",
    official: "no",
    officialNote: "Needs connectivity",
    dak360: "partial",
    dak360Note: "Knowledge bank answers offline",
  },
];

const MARK = {
  yes: { icon: Check, color: INDIA_GREEN, label: "Full" },
  partial: { icon: Minus, color: SAFFRON, label: "Partial" },
  no: { icon: X, color: "#B91C1C", label: "—" },
} as const;

/* ── The four pillars — each one is a reason to open the app daily ── */
const PILLARS = [
  {
    key: "learn",
    icon: GraduationCap,
    accent: SAFFRON,
    kicker: "LEARN",
    title: "The exam is the door. DAK-360 is the key.",
    stat: `${REAL_NUMBERS.chapters} chapters · ${REAL_NUMBERS.pyqs}+ PYQs`,
    copy: "Postal exams decide careers. The Academy walks every syllabus unit — from the Post Office Guide to financial rules — with chapter quizzes, previous-year questions and mock tests that score you the way the real paper does.",
    nav: "academy",
    navLabel: "Open the Academy",
  },
  {
    key: "understand",
    icon: BookOpenCheck,
    accent: "#2563EB",
    kicker: "UNDERSTAND",
    title: "Not just the rate — the reason behind it.",
    stat: "8 article services · eMO · volumetric ÷6000",
    copy: "Every quote in the Booking workspace shows its slab, its GST treatment, its effective date and the exact source page it came from. You leave knowing the rule, not just the number — the way a counter veteran does.",
    nav: "business",
    navLabel: "See rate intelligence",
  },
  {
    key: "decide",
    icon: Compass,
    accent: INDIA_GREEN,
    kicker: "DECIDE",
    title: "One date of birth. Nine schemes, ranked.",
    stat: `${REAL_NUMBERS.schemes} schemes · rates live for Q2 FY 2026-27`,
    copy: "Enter a customer's age and amount — the advisory engine prices all nine small-savings schemes against current verified rates and ranks what genuinely suits them. PLI, RPLI, claims and maturity timelines included.",
    nav: "business",
    navLabel: "Run the advisory",
  },
  {
    key: "ask",
    icon: Sparkles,
    accent: GOLD,
    kicker: "ASK",
    title: "A postal brain that answers at 2 a.m.",
    stat: "Free AI engines · offline knowledge fallback",
    copy: "DAK AI answers plain-language questions from postal manuals, the Post Office Guide and the knowledge bank — with the engine shown on every reply. If the network drops, the knowledge bank still answers.",
    nav: "assistant",
    navLabel: "Talk to DAK AI",
  },
];

/* ── A day with DAK-360 — the loop that an official app cannot offer ── */
const DAY_LOOP = [
  {
    icon: Sun,
    time: "06:00",
    label: "Morning drill",
    copy: "One chapter and a 10-question PYQ set before breakfast — the streak compounds.",
    accent: SAFFRON,
  },
  {
    icon: Crosshair,
    time: "Any shift",
    label: "At the counter",
    copy: "Rate, scheme or claim doubt — answered in seconds, with the rule and the source.",
    accent: POST_RED,
  },
  {
    icon: MoonStar,
    time: "20:00",
    label: "Evening review",
    copy: "Wrong answers file themselves for revision; tomorrow's drill picks them up first.",
    accent: NAVY,
  },
];

function WhyChip({ children, accent }: { children: React.ReactNode; accent: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em]"
      style={{ borderColor: `${accent}55`, color: accent, background: `${accent}0D` }}
    >
      {children}
    </span>
  );
}

function MarkCell({ level, note }: { level: "yes" | "partial" | "no"; note: string }) {
  const m = MARK[level];
  const Icon = m.icon;
  return (
    <div className="flex items-start gap-2">
      <span
        className="grid h-5 w-5 shrink-0 place-items-center rounded-full"
        style={{ background: `${m.color}18`, color: m.color }}
        aria-label={m.label}
      >
        <Icon className="h-3 w-3" strokeWidth={3} />
      </span>
      <span className="min-w-0 text-[10px] leading-3.5 text-slate-600">{note}</span>
    </div>
  );
}

export default function WhyDak360({ onNavigate }: { onNavigate?: (section: string) => void }) {
  return (
    <section className="relative bg-white py-16 md:py-20 overflow-hidden">
      {/* faint watermark — postal ledger texture */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "repeating-linear-gradient(135deg, #0A1F44 0 1px, transparent 1px 14px)",
        }}
        aria-hidden
      />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* ── 1. The honest question ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <WhyChip accent={POST_RED}>
            <ShieldQuestion className="h-3 w-3" /> The honest question
          </WhyChip>
          <h2 className="mt-4 text-3xl sm:text-4xl font-black tracking-tight leading-[1.15]" style={{ color: NAVY }}>
            Why open DAK-360 when the official app already exists?
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
            Because the official app is a <b>transaction form</b> — it books what you already understand.
            DAK-360 is the <b>mastery layer</b> — it builds the understanding itself. Aspirants study here,
            counter staff verify here, families decide here. The two apps are not rivals; they are different tools
            for different days of your postal life.
          </p>
        </motion.div>

        {/* ── 2. The positioning banner ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-8 grid max-w-4xl overflow-hidden rounded-2xl border border-slate-200 shadow-sm md:grid-cols-2"
        >
          <div className="bg-slate-50 p-5">
            <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Dak Sewa does this</div>
            <div className="mt-1 text-lg font-black text-slate-800">Books the article</div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Booking, tracking, complaints — the official pipeline, done officially.
            </p>
          </div>
          <div className="p-5 text-white" style={{ background: `linear-gradient(135deg, ${NAVY} 0%, #16337A 100%)` }}>
            <div className="text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: GOLD }}>
              DAK-360 adds what it cannot
            </div>
            <div className="mt-1 text-lg font-black">Builds the expert</div>
            <p className="mt-1.5 text-xs leading-relaxed text-white/75">
              Exams cracked, rules understood, decisions verified — the depth a form can never give.
            </p>
          </div>
        </motion.div>

        {/* ── 3. The comparison matrix ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="mt-10"
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-black" style={{ color: NAVY }}>
              Capability, side by side
            </h3>
            <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-wider text-slate-500">
              <span className="inline-flex items-center gap-1"><Check className="h-3 w-3" style={{ color: INDIA_GREEN }} /> Full</span>
              <span className="inline-flex items-center gap-1"><Minus className="h-3 w-3" style={{ color: SAFFRON }} /> Partial</span>
              <span className="inline-flex items-center gap-1"><X className="h-3 w-3 text-red-700" /> None</span>
            </div>
          </div>

          <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200">
            {/* header row */}
            <div className="grid grid-cols-[1.3fr_1fr_1fr] border-b border-slate-200 bg-slate-50 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
              <div className="px-4 py-2.5">Capability</div>
              <div className="px-4 py-2.5 border-l border-slate-200">Dak Sewa (official)</div>
              <div className="px-4 py-2.5 border-l border-slate-200 text-white" style={{ background: NAVY }}>
                DAK-360
              </div>
            </div>
            {COMPARISON_ROWS.map((row, i) => (
              <motion.div
                key={row.capability}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className={`grid grid-cols-[1.3fr_1fr_1fr] border-b border-slate-100 ${i % 2 === 1 ? "bg-slate-50/50" : "bg-white"}`}
              >
                <div className="px-4 py-3 text-xs font-semibold leading-snug text-slate-800">{row.capability}</div>
                <div className="border-l border-slate-100 px-4 py-3"><MarkCell level={row.official} note={row.officialNote} /></div>
                <div className="border-l border-slate-100 px-4 py-3 bg-blue-50/30"><MarkCell level={row.dak360} note={row.dak360Note} /></div>
              </motion.div>
            ))}
          </div>
          <p className="mt-2 text-center text-[10px] text-slate-500">
            Assessed honestly — the official app keeps the transactions; the depth lives here.
          </p>
        </motion.div>

        {/* ── 4. The four pillars ── */}
        <div className="mt-14">
          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="text-center text-lg font-black"
            style={{ color: NAVY }}
          >
            Four reasons people open DAK-360 daily
          </motion.h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {PILLARS.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.key}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.55, delay: i * 0.08 }}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${p.accent}, ${p.accent}33)` }} aria-hidden />
                  <div className="flex items-start gap-3">
                    <div
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                      style={{ background: `${p.accent}15`, color: p.accent }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[9px] font-black uppercase tracking-[0.2em]" style={{ color: p.accent }}>
                        {p.kicker}
                      </div>
                      <div className="mt-0.5 text-sm font-black leading-tight" style={{ color: NAVY }}>
                        {p.title}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-700">
                    {p.stat}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">{p.copy}</p>
                  {onNavigate && (
                    <button
                      type="button"
                      onClick={() => onNavigate(p.nav)}
                      className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold hover:underline"
                      style={{ color: p.accent === GOLD ? "#B8860B" : p.accent }}
                    >
                      {p.navLabel} →
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── 5. The daily loop ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="mt-14 rounded-2xl p-6 text-white"
          style={{ background: `linear-gradient(150deg, ${NAVY} 0%, #16337A 60%, #0B2A5B 100%)` }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-black">A day with DAK-360 — the loop no form can offer</h3>
            <WhyChip accent={GOLD}>The habit engine</WhyChip>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {DAY_LOOP.map((d, i) => {
              const Icon = d.icon;
              return (
                <motion.div
                  key={d.time}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                  className="relative rounded-xl border border-white/15 bg-white/[0.06] p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-lg" style={{ background: `${d.accent}26`, color: d.accent === NAVY ? GOLD : d.accent }}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/50">{d.time}</div>
                      <div className="text-xs font-black">{d.label}</div>
                    </div>
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-white/70">{d.copy}</p>
                  {i < DAY_LOOP.length - 1 && (
                    <div className="absolute -right-1.5 top-1/2 hidden h-3 w-3 -translate-y-1/2 rotate-45 border-t border-r border-white/25 md:block" aria-hidden />
                  )}
                </motion.div>
              );
            })}
          </div>

          <p className="mt-4 text-center text-[11px] text-white/55">
            Transactions end when the article is delivered. Mastery compounds every single day.
          </p>
        </motion.div>

        {/* ── 6. The closing CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col items-center gap-3 text-center"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-bold text-slate-500">
            <span>{REAL_NUMBERS.workspaces} workspaces</span>
            <span className="text-slate-300">•</span>
            <span>{REAL_NUMBERS.calculators} calculators</span>
            <span className="text-slate-300">•</span>
            <span>{REAL_NUMBERS.pyqs}+ previous-year questions</span>
            <span className="text-slate-300">•</span>
            <span>{REAL_NUMBERS.studyNotes} study notes</span>
            <span className="text-slate-300">•</span>
            <span>works offline</span>
          </div>
          {onNavigate && (
            <Button
              type="button"
              size="lg"
              className="h-11 px-8 text-sm font-black"
              style={{ background: POST_RED, color: "white" }}
              onClick={() => onNavigate("dashboard")}
            >
              Step inside DAK-360
            </Button>
          )}
          <p className="max-w-xl text-[10px] leading-relaxed text-slate-500">
            Independent and unaffiliated with the Department of Posts. Every rate, rule and date shown in the app
            carries its reviewed first-party source — the same honesty you just read above.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
