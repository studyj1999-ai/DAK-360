'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Bell,
  BookOpen,
  Bot,
  CalendarDays,
  FileText,
  Flame,
  GraduationCap,
  Landmark,
  Package,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Stamp,
  Target,
  Users,
} from 'lucide-react'
import { BAND_ORDER, GREETING_BANDS, useGreeting, type BandId } from '../../dak-preview/greeting'
import { useKnowledge } from '@/components/dak/KnowledgeProvider'
import { feedSorted } from '@/lib/knowledge'
import type { Navigate } from '../types'
import type { ProgressApi } from '@/hooks/useProgress'

const fadeUp = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, ease: 'easeOut' as const },
}

export default function DashboardView({ navigate, progress }: { navigate: Navigate; progress: ProgressApi }) {
  const { kb } = useKnowledge()
  const chapters = kb?.study.chapters ?? []
  const quizCount = kb?.quiz.bank.length ?? 0
  const feedItems = feedSorted(kb?.feed.items ?? [])
  const ratesUpdated = kb?.meta.updatedAt ?? ''

  const [role] = useState('Aspirant')
  const greeting = useGreeting(role)
  const [previewBand, setPreviewBand] = useState<BandId | null>(null)
  const band = previewBand ? GREETING_BANDS[previewBand] : greeting.band

  const accuracy =
    progress.stats.quizAnswered > 0
      ? Math.round((progress.stats.quizCorrect / progress.stats.quizAnswered) * 100)
      : 0

  const QUICK_ACTIONS = [
    { icon: Send, label: 'Rate book', note: 'Nov 2026 tariffs', tile: 'from-[#C8102E] to-[#E4572E]', go: () => navigate({ name: 'rates' }) },
    { icon: ShieldCheck, label: 'PLI / RPLI', note: 'Bonus FY 2026-27', tile: 'from-[#15803D] to-[#4ADE80]', go: () => navigate({ name: 'pli' }) },
    { icon: Landmark, label: 'Small savings', note: 'Schemes + calc', tile: 'from-[#B8860B] to-[#F5C542]', go: () => navigate({ name: 'savings' }) },
    { icon: Bot, label: 'IPPB guide', note: 'Complete module', tile: 'from-[#0D9488] to-[#2DD4BF]', go: () => navigate({ name: 'ippb' }) },
  ]

  const WORKSPACES = [
    { icon: GraduationCap, label: 'Academy', note: `${chapters.length} manuals · 3 exam tracks`, tile: 'from-[#7C3AED] to-[#A855F7]', go: () => navigate({ name: 'academy' }) },
    { icon: Send, label: 'Rates & Bookings', note: 'Tariffs + 6 calculators', tile: 'from-[#C8102E] to-[#F43F5E]', go: () => navigate({ name: 'rates' }) },
    { icon: Package, label: 'Products', note: 'The full India Post shelf', tile: 'from-[#0D9488] to-[#38BDF8]', go: () => navigate({ name: 'products' }) },
    { icon: Users, label: 'Business & IPPB', note: 'Serve customers end-to-end', tile: 'from-[#15803D] to-[#34D399]', go: () => navigate({ name: 'ippb' }) },
    { icon: Bell, label: 'Notifications', note: 'Verified official feed', tile: 'from-[#B45309] to-[#FBBF24]', go: () => navigate({ name: 'feed' }) },
    { icon: Target, label: 'Practice', note: `${quizCount} PYQ-style drills`, tile: 'from-[#BE185D] to-[#F472B6]', go: () => navigate({ name: 'quiz' }) },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-[#061029] text-white">
      {/* ambient glow follows the time of day */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] transition-colors duration-700"
        style={{ backgroundImage: `radial-gradient(900px 380px at 50% -80px, ${band.glow}, transparent 70%)` }}
      />

      {/* ── top bar ── */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#061029]/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-2.5 px-4 sm:px-6">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#C8102E] to-[#8f0b20] shadow-lg">
            <Stamp className="h-4 w-4 text-[#F5C542]" />
          </div>
          <div className="leading-none">
            <p className="text-[14px] font-black tracking-tight">DAK 360</p>
            <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">Dashboard</p>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => navigate({ name: 'feed' })}
              aria-label={`Notifications, ${feedItems.length} updates`}
              className="relative grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-[#C8102E] text-[8px] font-black">
                {feedItems.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ name: 'landing' })}
              aria-label="About DAK-360"
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="relative mx-auto w-full max-w-6xl flex-1 px-4 pb-10 pt-5 sm:px-6">
        {/* ── time-aware greeting banner ── */}
        <motion.section
          key={band.id}
          initial={{ opacity: 0.6, scale: 0.995 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${band.gradient} p-5 shadow-2xl sm:p-6`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                'repeating-radial-gradient(circle at 90% 20%, transparent 0, transparent 72px, #fff 73px, transparent 75px)',
            }}
          />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15 backdrop-blur-sm">
                  <band.icon className="h-5 w-5 text-white" />
                </span>
                <div className="min-w-0">
                  <h1 className="truncate text-xl font-black tracking-tight sm:text-2xl">{band.title}, {role}</h1>
                  <p className="mt-0.5 text-[12px] font-medium text-white/85">{greeting.dateLabel}</p>
                </div>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-[13.5px] font-semibold italic text-white/90 sm:text-[14.5px]">
                <Sparkles className="h-3.5 w-3.5 shrink-0 opacity-80" />
                {previewBand ? GREETING_BANDS[previewBand].subLines[0] : greeting.sub}
              </p>
              <div className="mt-3.5 flex items-center gap-2">
                <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/60">Greeting follows time</span>
                <div className="flex items-center gap-1.5">
                  {BAND_ORDER.map((id) => (
                    <button
                      key={id}
                      type="button"
                      aria-label={`Preview ${GREETING_BANDS[id].title} greeting`}
                      aria-pressed={band.id === id}
                      onClick={() => setPreviewBand(previewBand === id ? null : id)}
                      className={`h-6 w-6 rounded-full bg-gradient-to-br ${GREETING_BANDS[id].tile} transition-all ${
                        band.id === id ? 'ring-2 ring-white ring-offset-2 ring-offset-transparent' : 'opacity-60 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
                {previewBand && (
                  <button
                    type="button"
                    onClick={() => setPreviewBand(null)}
                    className="rounded-full bg-white/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white/90 transition-colors hover:bg-white/25"
                  >
                    Live ✕
                  </button>
                )}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
              <p className="font-mono text-3xl font-black tabular-nums tracking-tight sm:text-4xl">{greeting.clock}</p>
              <span className="rounded-full bg-black/25 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white/90">
                {role} · IST
              </span>
            </div>
          </div>
        </motion.section>

        {/* ── primary row: resume studying + ask DAK AI ── */}
        <section className="mt-4 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <motion.div {...fadeUp} className="rounded-2xl border border-white/8 bg-white/[0.04] p-5">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#F5C542]" />
              <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#F5C542]">Continue where you left off</p>
            </div>
            <div className="mt-3.5 flex items-center gap-4">
              <div className="hidden h-20 w-14 shrink-0 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#A855F7] p-1.5 shadow-lg sm:block">
                <div className="grid h-full w-full place-items-center rounded-md bg-[#0A1F44]/30">
                  <GraduationCap className="h-6 w-6 text-white/90" />
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-bold">{progress.resumeChapter.title}</p>
                <p className="mt-0.5 truncate text-[12px] text-slate-300">
                  Chapter {chapters.findIndex((c) => c.id === progress.resumeChapter.id) + 1} of {chapters.length} · ~{progress.resumeChapter.minutes} min
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#F5C542] to-[#F97316] transition-all"
                      style={{ width: `${progress.pct}%` }}
                    />
                  </div>
                  <p className="shrink-0 text-[11px] font-bold text-[#F5C542]">{progress.pct}%</p>
                </div>
                <p className="mt-1.5 text-[10.5px] text-slate-400">
                  {progress.progress.read.length} of {chapters.length} manuals complete · {progress.streak.days}-day streak
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate({ name: 'chapter', chapterId: progress.resumeChapter.id })}
                className="hidden min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-5 text-[13px] font-bold text-white shadow-lg transition-transform hover:scale-[1.03] active:scale-95 sm:flex"
              >
                Resume <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => navigate({ name: 'chapter', chapterId: progress.resumeChapter.id })}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-5 text-[13px] font-bold text-white shadow-lg transition-transform hover:scale-[1.01] active:scale-95 sm:hidden"
            >
              Resume studying <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>

          <motion.button
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.06 }}
            type="button"
            onClick={() => navigate({ name: 'ai' })}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#BE185D] to-[#EC4899] p-5 text-left shadow-xl"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.10]"
              style={{
                backgroundImage:
                  'repeating-radial-gradient(circle at 85% 25%, transparent 0, transparent 56px, #fff 57px, transparent 59px)',
              }}
            />
            <div className="relative">
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15">
                  <Bot className="h-5 w-5 text-white" />
                </span>
                <p className="text-[15px] font-black">Ask DAK AI</p>
                <ArrowRight className="ml-auto h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
              <p className="mt-3 text-[12.5px] font-medium leading-relaxed text-white/90">
                Plain answers grounded in the verified Nov 2026 rate book — rates, rules, syllabus, claims.
              </p>
              <div className="mt-3.5 flex items-center gap-2 rounded-xl bg-black/20 px-3 py-2.5">
                <Sparkles className="h-3.5 w-3.5 text-[#F5C542]" />
                <p className="text-[11.5px] font-medium text-white/80">Ask anything postal…</p>
              </div>
            </div>
          </motion.button>
        </section>

        {/* ── quick actions ── */}
        <motion.section {...fadeUp} className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {QUICK_ACTIONS.map((q) => (
            <button
              key={q.label}
              type="button"
              onClick={q.go}
              className="group flex min-h-[44px] items-center gap-3 rounded-xl border border-white/8 bg-white/[0.04] p-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.07]"
            >
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${q.tile} shadow-md`}>
                <q.icon className="h-4.5 w-4.5 text-white" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-bold">{q.label}</span>
                <span className="mt-0.5 block truncate text-[10.5px] text-slate-400">{q.note}</span>
              </span>
            </button>
          ))}
        </motion.section>

        {/* ── workspaces ── */}
        <motion.section {...fadeUp} className="mt-7">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-[15px] font-black tracking-tight">Workspaces</h2>
            <p className="text-[10.5px] text-slate-400">Everything DAK-360 does, one tap deep</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WORKSPACES.map((w) => (
              <button
                key={w.label}
                type="button"
                onClick={w.go}
                className="group flex min-h-[44px] items-center gap-3.5 rounded-2xl border border-white/8 bg-white/[0.04] p-4 text-left transition-all hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.07]"
              >
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${w.tile} shadow-lg`}>
                  <w.icon className="h-5 w-5 text-white" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-bold">{w.label}</span>
                  <span className="mt-0.5 block text-[11.5px] leading-snug text-slate-300">{w.note}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-600 transition-all group-hover:translate-x-0.5 group-hover:text-[#F5C542]" />
              </button>
            ))}
          </div>
        </motion.section>

        {/* ── official feed + exam corner ── */}
        <section className="mt-7 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <motion.div {...fadeUp} className="rounded-2xl border border-white/8 bg-white/[0.04] p-5">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#F5C542]" />
              <h2 className="text-[14px] font-black tracking-tight">Official feed</h2>
              <span className="ml-auto rounded-full bg-[#C8102E]/20 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#FDA4AF]">
                Verified · updated {ratesUpdated}
              </span>
            </div>
            <div className="mt-3.5 space-y-2">
              {feedItems.slice(0, 3).map((f, i) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => navigate({ name: 'feed' })}
                  className="flex w-full items-start gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3 text-left transition-colors hover:border-white/15 hover:bg-white/[0.06]"
                >
                  <span className="mt-0.5 rounded-md bg-[#F5C542]/15 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#F5C542]">
                    {f.tag}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold leading-snug text-slate-100">{f.title}</span>
                    <span className="mt-0.5 flex items-center gap-1.5">
                      {i === 0 && (
                        <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[#F87171]" aria-label="New" />
                      )}
                      <span className="text-[10px] text-slate-400">{f.date}</span>
                    </span>
                  </span>
                  <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-slate-600" />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => navigate({ name: 'feed' })}
              className="mt-3 flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] text-[12.5px] font-bold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              View all {feedItems.length} updates <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.06 }}
            className="rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-5"
          >
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-[#F5C542]" />
              <h2 className="text-[14px] font-black tracking-tight">Exam corner</h2>
              <CalendarDays className="ml-auto h-3.5 w-3.5 text-slate-500" />
            </div>
            <p className="mt-1 text-[10.5px] text-slate-400">MTS · Postman · PA/GDS — your progress</p>
            <div className="mt-3.5 space-y-3">
              <div>
                <div className="flex items-baseline justify-between">
                  <p className="text-[11.5px] font-semibold text-slate-300">Manuals covered</p>
                  <p className="text-[12px] font-black text-[#F5C542]">{progress.pct}%</p>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#4ADE80] to-[#16A34A] transition-all"
                    style={{ width: `${progress.pct}%` }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-white/[0.04] p-3 text-center">
                  <p className="text-xl font-black text-white">{progress.stats.quizAnswered}</p>
                  <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-slate-400">PYQs done</p>
                </div>
                <div className="rounded-xl bg-white/[0.04] p-3 text-center">
                  <p className="text-xl font-black text-white">{accuracy}%</p>
                  <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-slate-400">Accuracy</p>
                </div>
                <div className="rounded-xl bg-white/[0.04] p-3 text-center">
                  <p className="flex items-center justify-center gap-1 text-xl font-black text-white">
                    <Flame className="h-4 w-4 text-orange-400" />
                    {progress.streak.days}
                  </p>
                  <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-slate-400">Day streak</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate({ name: 'quiz' })}
                className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#F5C542]/40 bg-[#F5C542]/10 text-[13px] font-bold text-[#F5C542] transition-colors hover:bg-[#F5C542]/20"
              >
                Take today&apos;s 5-question drill <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="mt-auto border-t border-white/8 bg-[#050D20]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-3.5 text-center sm:px-6">
          <p className="text-[10.5px] font-semibold text-slate-500">
            DAK 360 · rates verified {ratesUpdated} · independent study companion — not affiliated with India Post
          </p>
          <button
            type="button"
            onClick={() => navigate({ name: 'landing' })}
            className="text-[10.5px] font-bold text-[#F5C542]/80 transition-colors hover:text-[#F5C542]"
          >
            About DAK-360
          </button>
        </div>
      </footer>
    </div>
  )
}
