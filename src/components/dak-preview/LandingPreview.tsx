'use client'

import { motion } from 'framer-motion'
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  BookOpen,
  Calculator,
  GraduationCap,
  Landmark,
  MapPin,
  ScanBarcode,
  ShieldCheck,
  Sparkles,
  Stamp,
  Sun,
  Moon,
  HeartHandshake,
  ExternalLink,
  Check,
  Minus,
} from 'lucide-react'

/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — redesigned homepage (preview build)
 *
 * Design goals from the critique of the old page:
 *   1. One clear CTA, one clear hierarchy — no competing "Enter" buttons
 *   2. The wall-of-text paragraph becomes a scannable stat strip
 *   3. Noisy background words → quiet postmark texture
 *   4. Confusing "official seal" stamp → clearly decorative postcard
 *   5. WCAG-AA contrast: near-white text on navy
 *   6. Consistent service cards, generous mobile spacing, 44px+ targets
 * Palette: navy #0A1F44 · postal red #C8102E · gold #F5C542
 * ═══════════════════════════════════════════════════════════════════ */

const NAVY = '#0A1F44'

/* ── scroll reveal helper ── */
const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.45, ease: 'easeOut' as const },
}

function SectionTitle({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F5C542]">{kicker}</p>
      <h2 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">{title}</h2>
      {sub && <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-[15px]">{sub}</p>}
    </div>
  )
}

/* ── decorative postcard (clearly a design motif, not an official seal) ── */
function PostcardMock() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotate: -3 }}
      animate={{ opacity: 1, y: 0, rotate: -2 }}
      transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
      className="relative mx-auto w-full max-w-sm select-none"
      aria-hidden="true"
    >
      {/* postcard body — soft ambient shadow, slightly left-shifted mass */}
      <div className="rounded-xl bg-[#FBF6EA] p-4 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.55)] sm:p-5 lg:translate-x-[-10px]">
        {/* stamp row */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5 pt-1">
            <div className="h-1.5 w-20 rounded-full bg-[#0A1F44]/20" />
            <div className="h-1.5 w-14 rounded-full bg-[#0A1F44]/15" />
          </div>
          {/* perforated stamp */}
          <div className="rounded-[4px] bg-white p-1 shadow-[0_1px_4px_rgba(10,31,68,0.25)]">
            <div className="grid h-14 w-12 place-items-center rounded-[3px] bg-gradient-to-br from-[#C8102E] to-[#8f0b20]">
              <Stamp className="h-5 w-5 text-[#F5C542]" />
            </div>
          </div>
        </div>
        {/* message lines */}
        <div className="mt-4 space-y-2">
          <div className="h-1.5 w-full rounded-full bg-[#0A1F44]/12" />
          <div className="h-1.5 w-11/12 rounded-full bg-[#0A1F44]/12" />
          <div className="h-1.5 w-3/4 rounded-full bg-[#0A1F44]/12" />
        </div>
        {/* address + postmark */}
        <div className="mt-4 flex items-end justify-between gap-3 border-t border-dashed border-[#0A1F44]/20 pt-3">
          <div className="space-y-1.5">
            <div className="h-1.5 w-24 rounded-full bg-[#0A1F44]/20" />
            <div className="h-1.5 w-20 rounded-full bg-[#0A1F44]/20" />
            <div className="h-1.5 w-16 rounded-full bg-[#0A1F44]/20" />
          </div>
          {/* postmark ring */}
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full border-[2.5px] border-[#C8102E]/70">
            <div className="grid h-12 w-12 place-items-center rounded-full border border-[#C8102E]/50 text-center">
              <div>
                <p className="text-[7px] font-black leading-tight tracking-widest text-[#C8102E]">DAK·360</p>
                <p className="text-[6px] font-bold tracking-widest text-[#C8102E]/80">POST</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* floating chips — navy pills so they read on any background */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-3 top-8 rounded-lg border border-[#F5C542]/40 bg-[#0A1F44]/90 px-3 py-2 shadow-xl sm:-left-6"
      >
        <p className="flex items-center gap-1.5 text-[11px] font-bold text-white">
          <GraduationCap className="h-4 w-4 text-[#F5C542]" /> MTS · Postman · MG
        </p>
      </motion.div>
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute -right-2 bottom-10 rounded-lg border border-white/15 bg-[#0A1F44]/90 px-3 py-2 shadow-xl sm:-right-5"
      >
        <p className="flex items-center gap-1.5 text-[11px] font-bold text-white">
          <Bot className="h-4 w-4 text-[#7DD3FC]" /> DAK AI · cited answers
        </p>
      </motion.div>
    </motion.div>
  )
}

/* ── popular services ── */
const SERVICES = [
  { icon: Calculator, label: 'Check postage rates', note: 'Letters, parcels & Speed Post — 2026 tariffs', tile: 'from-[#C8102E] to-[#E4572E]' },
  { icon: ShieldCheck, label: 'PLI / RPLI guide', note: 'Plans, FY 2026-27 bonus & maturity estimate', tile: 'from-[#138808] to-[#2FA84F]' },
  { icon: Landmark, label: 'Small savings & IPPB', note: '9 schemes, charges & doorstep banking', tile: 'from-[#B8860B] to-[#F5C542]' },
  { icon: MapPin, label: 'Products catalogue', note: 'The complete India Post shelf, explained', tile: 'from-[#0D9488] to-[#38BDF8]' },
  { icon: GraduationCap, label: 'Study postal exams', note: 'MTS, Postman, PA/GDS — syllabus-wise manuals', tile: 'from-[#7C3AED] to-[#A855F7]' },
  { icon: Bot, label: 'Ask DAK AI', note: 'Plain answers with official sources', tile: 'from-[#BE185D] to-[#EC4899]' },
]

/* ── why DAK-360 ── */
const REASONS = [
  { icon: HeartHandshake, title: 'One loop, not five apps', body: 'Study, calculate, scan and ask — a single place that follows your day from notification to revision.' },
  { icon: BadgeCheck, title: 'Official data, cited', body: 'Every rate, rule and syllabus point traces back to the India Post manual or circular it came from.' },
  { icon: Sparkles, title: 'Plain-language answers', body: 'Counter-grade facts explained the way a senior explains them — no jargon walls, no guesswork.' },
  { icon: Landmark, title: 'Free, forever', body: 'No paywalls on notes or calculators. Aspirants and staff both pay nothing.' },
]

/* ── capability table ── */
const CAP_ROWS: { label: string; official: boolean; dak: boolean }[] = [
  { label: 'Postage & parcel rate calculator', official: false, dak: true },
  { label: 'PLI / RPLI bonus & maturity estimator', official: false, dak: true },
  { label: 'Syllabus-wise study manuals with 2026 tariffs', official: false, dak: true },
  { label: 'AI assistant grounded in the verified rate book', official: false, dak: true },
  { label: 'Official notifications & Gazette summaries', official: true, dak: true },
  { label: 'Small savings & IPPB charge schedules', official: true, dak: true },
]

/* ── a day with DAK-360 ── */
const DAY = [
  { icon: Sun, time: '7 AM', title: 'Wake to the feed', body: 'Fresh India Post orders land as notifications — nothing missed, nothing stale.' },
  { icon: BookOpen, time: '10 AM', title: 'Study a chapter', body: 'Syllabus-ordered notes for MTS, Postman and MG — with PYQs and memory tricks.' },
  { icon: Calculator, time: '2 PM', title: 'Answer at the counter', body: 'Rates, PLI premiums and schemes — verified numbers while the customer waits.' },
  { icon: Moon, time: '9 PM', title: 'Clear the last doubt', body: 'Ask DAK AI anything postal; get an answer with the official source attached.' },
]

const OFFICIAL_LINKS = [
  { label: 'Official India Post', href: 'https://www.indiapost.gov.in' },
  { label: 'PLI Customer Portal', href: 'https://pli.indiapost.gov.in' },
  { label: 'CPGRAMS Grievances', href: 'https://pgportal.gov.in' },
]

export default function LandingPreview({ onEnter }: { onEnter: () => void }) {
  return (
    <div
      className="flex min-h-screen flex-col bg-[#061029] text-white"
      style={{
        backgroundImage: `radial-gradient(1100px 500px at 75% -10%, rgba(200,16,46,0.16), transparent 60%),
                          radial-gradient(900px 480px at 8% 12%, rgba(245,197,66,0.08), transparent 55%),
                          linear-gradient(180deg, ${NAVY} 0%, #061029 46%, #061029 100%)`,
      }}
    >
      {/* ── header — identity only, no competing CTA ── */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#061029]/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 sm:px-6">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#C8102E] to-[#8f0b20] shadow-lg">
            <Stamp className="h-4.5 w-4.5 text-[#F5C542]" />
          </div>
          <div className="leading-none">
            <p className="text-[15px] font-black tracking-tight">DAK 360</p>
            <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Postal knowledge &amp; learning
            </p>
          </div>
          <nav className="ml-auto hidden items-center gap-1 md:flex" aria-label="Official links">
            {OFFICIAL_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[38px] items-center gap-1 rounded-lg px-3 text-[12px] font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                {l.label}
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={onEnter}
            className="ml-auto flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#C8102E] px-4 text-[12px] font-bold text-white shadow-lg shadow-[#C8102E]/25 transition-transform hover:scale-[1.03] active:scale-95 md:ml-3"
          >
            Enter <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* ── hero ── */}
        <section className="relative overflow-hidden">
          {/* quiet postmark texture — replaces the old noisy word-wall */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: `repeating-radial-gradient(circle at 85% 30%, transparent 0, transparent 78px, rgba(255,255,255,0.5) 79px, transparent 81px),
                                repeating-radial-gradient(circle at 10% 85%, transparent 0, transparent 64px, rgba(255,255,255,0.35) 65px, transparent 67px)`,
            }}
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:pb-20 lg:pt-20">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex flex-wrap items-center gap-2"
              >
                <p className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C542]/30 bg-[#F5C542]/10 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#F5C542]">
                  <Sparkles className="h-3 w-3" /> For aspirants &amp; counter staff
                </p>
                <p className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-emerald-300">
                  <BadgeCheck className="h-3 w-3" /> Rates verified · 3 Nov 2026
                </p>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="mt-4 text-[34px] font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[56px]"
              >
                Postal knowledge,
                <br />
                served with <span className="italic text-[#F5C542]">integrity</span>.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16 }}
                className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-200 sm:text-base"
              >
                Exam prep, PLI/RPLI guidance, postage calculators and every post office —
                one place, always free.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24 }}
                className="mt-7 flex flex-col gap-3 sm:flex-row"
              >
                <button
                  type="button"
                  onClick={onEnter}
                  className="group flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C8102E] to-[#E4572E] px-8 text-[16px] font-black tracking-wide text-white shadow-2xl shadow-[#C8102E]/40 ring-1 ring-white/20 transition-transform hover:scale-[1.03] active:scale-95"
                >
                  Enter the Dashboard
                  <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
                </button>
                <a
                  href="#why"
                  className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-8 text-[14px] font-semibold text-slate-200 backdrop-blur transition-colors hover:bg-white/10 hover:text-white"
                >
                  <GraduationCap className="h-4 w-4 text-[#F5C542]" /> Explore the Academy
                </a>
              </motion.div>

              {/* stat strip — the wall of text, made scannable */}
              <motion.dl
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.32 }}
                className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {[
                  ['14', 'study manuals'],
                  ['16', 'calculators'],
                  ['3', 'exam tracks'],
                  ['50', 'PYQ drills'],
                ].map(([v, k]) => (
                  <div key={k} className="rounded-xl border border-white/8 bg-white/[0.04] px-3 py-3">
                    <dt className="sr-only">{k}</dt>
                    <dd className="text-xl font-black text-[#F5C542]">{v}</dd>
                    <dd className="mt-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">{k}</dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            {/* postcard visual */}
            <div className="lg:pl-4">
              <PostcardMock />
            </div>
          </div>
        </section>

        {/* ── popular services ── */}
        <section id="services" className="border-t border-white/5 bg-[#071330]/60 py-14 sm:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div {...fadeUp}>
              <SectionTitle
                kicker="Popular services"
                title="Start with what brought you here"
                sub="Six everyday tools, one tap each — no sign-up, no maze."
              />
            </motion.div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s, i) => (
                <motion.button
                  type="button"
                  key={s.label}
                  onClick={onEnter}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: i * 0.05 }}
                  className="group flex min-h-[44px] items-center gap-3.5 rounded-2xl border border-white/8 bg-white/[0.04] p-4 transition-all hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.07]"
                >
                  <span
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${s.tile} shadow-lg`}
                  >
                    <s.icon className="h-5 w-5 text-white" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14px] font-bold text-white">{s.label}</span>
                    <span className="mt-0.5 block text-[12px] leading-snug text-slate-300">{s.note}</span>
                  </span>
                  <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-slate-600 transition-all group-hover:translate-x-0.5 group-hover:text-[#F5C542]" />
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* ── why DAK-360 ── */}
        <section id="why" className="py-14 sm:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div {...fadeUp}>
              <SectionTitle
                kicker="Why DAK-360"
                title="The official app answers forms. This answers you."
                sub="Four reasons people open DAK-360 daily alongside the official portals."
              />
            </motion.div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {REASONS.map((r, i) => (
                <motion.div
                  key={r.title}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: i * 0.06 }}
                  className="rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-5"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#F5C542]/25 bg-[#F5C542]/10">
                    <r.icon className="h-5 w-5 text-[#F5C542]" />
                  </span>
                  <h3 className="mt-3.5 text-[15px] font-bold">{r.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">{r.body}</p>
                </motion.div>
              ))}
            </div>

            {/* capability table */}
            <motion.div {...fadeUp} className="mt-10 overflow-hidden rounded-2xl border border-white/8">
              <div className="grid grid-cols-[1fr_84px_84px] bg-white/[0.06] text-[10.5px] font-bold uppercase tracking-wider text-slate-300 sm:grid-cols-[1fr_120px_120px] sm:text-[11.5px]">
                <div className="px-4 py-3">Capability</div>
                <div className="px-2 py-3 text-center">Official app</div>
                <div className="bg-[#C8102E]/15 px-2 py-3 text-center text-[#F5C542]">DAK 360</div>
              </div>
              {CAP_ROWS.map((row, i) => (
                <div
                  key={row.label}
                  className={`grid grid-cols-[1fr_84px_84px] items-center text-[12.5px] sm:grid-cols-[1fr_120px_120px] sm:text-[13.5px] ${
                    i % 2 ? 'bg-white/[0.025]' : ''
                  }`}
                >
                  <div className="px-4 py-3.5 font-semibold text-slate-200">{row.label}</div>
                  <div className="grid place-items-center py-3">
                    {row.official ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Minus className="h-4 w-4 text-slate-600" />
                    )}
                  </div>
                  <div className="grid place-items-center bg-[#C8102E]/[0.07] py-3">
                    <Check className="h-4 w-4 text-[#F5C542]" />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── a day with DAK-360 ── */}
        <section className="border-t border-white/5 bg-[#071330]/60 py-14 sm:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div {...fadeUp}>
              <SectionTitle
                kicker="A day with DAK-360"
                title="The loop no form can offer"
                sub="From the morning notification to the night-time doubt — one companion through the whole day."
              />
            </motion.div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {DAY.map((d, i) => (
                <motion.div
                  key={d.title}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: i * 0.07 }}
                  className="relative"
                >
                  {/* connector (desktop) */}
                  {i < DAY.length - 1 && (
                    <div className="absolute left-full top-[22px] hidden h-[3px] w-6 rounded-full bg-gradient-to-r from-[#F5C542]/60 to-[#F5C542]/10 lg:block" />
                  )}
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-[#F5C542]/40 bg-[#F5C542]/10">
                      <d.icon className="h-5 w-5 text-[#F5C542]" />
                    </span>
                    <span className="rounded-md bg-[#F5C542]/15 px-2.5 py-1 text-[11px] font-black uppercase tracking-widest text-[#F5C542]">
                      {d.time}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[15px] font-bold">{d.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">{d.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── final CTA ── */}
        <section className="relative overflow-hidden py-16 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(600px 240px at 50% 100%, rgba(200,16,46,0.22), transparent 70%)`,
            }}
          />
          <motion.div {...fadeUp} className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Step inside DAK-360</h2>
            <p className="mx-auto mt-3 max-w-md text-[14.5px] leading-relaxed text-slate-300">
              No account, no cost, no catch — just the whole postal world, organised the way you work.
            </p>
            <button
              type="button"
              onClick={onEnter}
              className="mt-7 inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#C8102E] to-[#E4572E] px-8 text-[15px] font-bold text-white shadow-xl shadow-[#C8102E]/30 transition-transform hover:scale-[1.03] active:scale-95"
            >
              Enter the Dashboard <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        </section>
      </main>

      {/* ── footer — sticky to bottom on short pages ── */}
      <footer className="mt-auto border-t border-white/8 bg-[#050D20]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <div className="flex items-center gap-2.5">
              <div className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-[#C8102E] to-[#8f0b20]">
                <Stamp className="h-3.5 w-3.5 text-[#F5C542]" />
              </div>
              <p className="text-[12px] font-bold">DAK 360 <span className="ml-1 font-medium text-slate-500">v1.1.0</span></p>
            </div>
            <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2" aria-label="Official links">
              {OFFICIAL_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[36px] items-center gap-1 text-[11.5px] font-semibold text-slate-400 transition-colors hover:text-white"
                >
                  {l.label} <ExternalLink className="h-3 w-3 opacity-50" />
                </a>
              ))}
            </nav>
          </div>
          <p className="mt-5 border-t border-white/5 pt-4 text-center text-[12px] leading-relaxed text-slate-400">
            DAK-360 is an independent study companion for India Post aspirants and staff. Not affiliated with
            India Post or the Government of India. Live status always comes from the official portals.
          </p>
        </div>
      </footer>
    </div>
  )
}
