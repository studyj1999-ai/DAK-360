'use client'

/* DAK 360 — Academy view: progress strip, exam tracks, subjects, chapter list (Task 2-a) */

import { useState } from 'react'
import type { ComponentType } from 'react'
import { motion } from 'framer-motion'
import {
  BookOpen,
  Building2,
  Check,
  ChevronRight,
  ClipboardList,
  Clock,
  Flame,
  GraduationCap,
  Landmark,
  Layers,
  Package,
  Play,
  Target,
} from 'lucide-react'
import { AppShell } from '@/components/dak/AppShell'
import { Card, Kicker, Pill, ViewHeader, fadeUp } from '@/components/dak/ui/bits'
import { useKnowledge } from '@/components/dak/KnowledgeProvider'
import type { Navigate } from '@/components/dak/types'
import { chapterCount, chaptersBySubject } from '@/lib/knowledge'
import type { ProgressApi } from '@/hooks/useProgress'

type IconType = ComponentType<{ className?: string }>

const SUBJECT_ICONS: Record<string, IconType> = {
  package: Package,
  landmark: Landmark,
  building: Building2,
  clipboard: ClipboardList,
}

const SUBJECT_ACCENTS: Record<string, string> = {
  products: 'from-[#C8102E] to-[#E4572E]',
  banking: 'from-[#0D9488] to-[#2DD4BF]',
  organisation: 'from-[#B8860B] to-[#F5C542]',
  operations: 'from-[#7C3AED] to-[#A855F7]',
}

export default function AcademyView({
  navigate,
  initialSubject,
  progress,
}: {
  navigate: Navigate
  initialSubject?: string
  progress: ProgressApi
}) {
  const { kb } = useKnowledge()
  const TRACKS = kb?.study.tracks ?? []
  const SUBJECTS = kb?.study.subjects ?? []
  const allChapters = kb?.study.chapters ?? []
  const CHAPTER_COUNT = chapterCount(allChapters)

  const [subjectId, setSubjectId] = useState(initialSubject ?? SUBJECTS[0]?.id ?? 'products')
  const [trackId, setTrackId] = useState(TRACKS[0]?.id ?? 'mts')

  const selected = SUBJECTS.find((s) => s.id === subjectId) ?? SUBJECTS[0]
  const chapters = chaptersBySubject(allChapters, selected.id)
  const readInSubject = chapters.filter((c) => progress.readSet.has(c.id)).length
  const totalMinutes = chapters.reduce((sum, c) => sum + c.minutes, 0)
  const resume = progress.resumeChapter

  return (
    <AppShell
      title="Academy"
      subtitle="Study manuals · MTS · Postman · PA/GDS"
      onBack={() => navigate({ name: 'dashboard' })}
      navigate={navigate}
    >
      <div className="flex flex-col gap-8">
        <ViewHeader
          kicker="Postal Academy"
          title="Study the whole syllabus"
          sub="Syllabus-ordered chapters with the latest (Nov 2026) rates, PYQ patterns and memory tricks."
          right={<Pill tone="gold">{CHAPTER_COUNT} chapters · {SUBJECTS.length} subjects</Pill>}
        />

        {/* ── overall progress strip ── */}
        <motion.div {...fadeUp}>
          <Card>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
              <div className="flex items-baseline gap-1">
                <span className="text-[42px] font-black leading-none tracking-tight text-[#F5C542]">
                  {progress.pct}
                </span>
                <span className="text-lg font-black text-[#F5C542]/60">%</span>
              </div>
              <div aria-hidden="true" className="hidden h-10 w-px bg-white/10 sm:block" />
              <div>
                <p className="text-[15px] font-black text-white">
                  {progress.readSet.size} <span className="font-bold text-slate-500">/</span> {CHAPTER_COUNT}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Chapters read</p>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-[#F5C542]/25 bg-[#F5C542]/10">
                  <Flame className="h-4 w-4 text-[#F5C542]" />
                </span>
                <div>
                  <p className="text-[15px] font-black text-white">{progress.streak.days}-day</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Streak</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate({ name: 'chapter', chapterId: resume.id })}
                className="ml-auto inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F5C542] px-4 text-[12.5px] font-black text-[#061029] transition-all hover:brightness-110 active:scale-[0.98]"
              >
                <Play className="h-4 w-4" />
                <span className="max-w-[200px] truncate sm:max-w-[260px]">Resume · {resume.title}</span>
              </button>
            </div>
            <div
              className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"
              role="progressbar"
              aria-valuenow={progress.pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Syllabus completion"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F5C542] to-[#C8102E] transition-all duration-500"
                style={{ width: `${progress.pct}%` }}
              />
            </div>
          </Card>
        </motion.div>

        {/* ── exam tracks ── */}
        <section>
          <Kicker icon={Target}>Exam tracks — pick yours</Kicker>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TRACKS.map((t) => {
              const active = trackId === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTrackId(t.id)}
                  aria-pressed={active}
                  className={`rounded-2xl border p-5 text-left transition-all ${
                    active
                      ? 'border-[#F5C542]/50 bg-white/[0.07] shadow-lg shadow-[#F5C542]/5'
                      : 'border-white/8 bg-white/[0.04] hover:border-white/15 hover:bg-white/[0.06]'
                  }`}
                >
                  <span className={`block h-1.5 w-10 rounded-full bg-gradient-to-r ${t.accent}`} aria-hidden="true" />
                  <p className="mt-3 text-[15px] font-black tracking-tight text-white">{t.name}</p>
                  <p className="mt-0.5 text-[10.5px] font-bold uppercase tracking-wider text-slate-400">{t.full}</p>
                  <p className="mt-3 text-[12px] leading-relaxed text-slate-300">{t.pattern}</p>
                  <p className="mt-3 border-t border-white/8 pt-2.5 text-[11px] leading-relaxed text-slate-400">
                    <span className="font-bold text-slate-300">Eligibility · </span>
                    {t.eligibility}
                  </p>
                </button>
              )
            })}
          </div>
        </section>

        {/* ── subject cards ── */}
        <section>
          <Kicker icon={Layers}>Subjects</Kicker>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {SUBJECTS.map((s) => {
              const total = chaptersBySubject(allChapters, s.id).length
              const done = chaptersBySubject(allChapters, s.id).filter((c) => progress.readSet.has(c.id)).length
              const Icon = SUBJECT_ICONS[s.icon] ?? BookOpen
              const active = s.id === subjectId
              return (
                <Card
                  key={s.id}
                  className={`transition-colors ${active ? 'border-[#F5C542]/40 bg-white/[0.06]' : ''}`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${
                        SUBJECT_ACCENTS[s.id] ?? 'from-[#C8102E] to-[#E4572E]'
                      } shadow-lg`}
                    >
                      <Icon className="h-5 w-5 text-white" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-[14.5px] font-black tracking-tight text-white">{s.name}</p>
                        <Pill tone={done === total ? 'green' : 'gold'}>
                          {done}/{total} read
                        </Pill>
                      </div>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-slate-400">{s.blurb}</p>
                      <div className="mt-3.5 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setSubjectId(s.id)}
                          aria-pressed={active}
                          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 text-[11.5px] font-bold transition-colors ${
                            active
                              ? 'border-[#F5C542]/40 bg-[#F5C542]/15 text-[#F5C542]'
                              : 'border-white/10 bg-white/[0.05] text-slate-200 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          Open manual
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate({ name: 'quiz', subjectId: s.id })}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-3 text-[11.5px] font-bold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                        >
                          <Target className="h-3.5 w-3.5" />
                          Practice
                        </button>
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </section>

        {/* ── chapter list for the selected subject ── */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Kicker icon={GraduationCap}>Chapter list</Kicker>
            <p className="text-[11px] font-semibold text-slate-400">
              {readInSubject} of {chapters.length} read in this subject
            </p>
          </div>
          <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Subjects">
            {SUBJECTS.map((s) => {
              const active = s.id === subjectId
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSubjectId(s.id)}
                  className={`min-h-[36px] rounded-full border px-3.5 text-[11.5px] font-bold transition-colors ${
                    active
                      ? 'border-[#F5C542]/60 bg-[#F5C542]/15 text-[#F5C542]'
                      : 'border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {s.name}
                </button>
              )
            })}
          </div>
          <div className="mt-4 overflow-hidden rounded-2xl border border-white/8 bg-white/[0.04]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 bg-white/[0.03] px-4 py-3 sm:px-5">
              <p className="text-[12.5px] font-black text-white">{selected.name}</p>
              <p className="text-[11px] font-semibold text-slate-400">
                {chapters.length} chapters · {totalMinutes} min total
              </p>
            </div>
            <div className="divide-y divide-white/5">
              {chapters.map((c, i) => {
                const read = progress.readSet.has(c.id)
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => navigate({ name: 'chapter', chapterId: c.id })}
                    className="flex w-full items-center gap-3.5 p-4 text-left transition-colors hover:bg-white/[0.06] sm:p-5"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-[12px] font-black text-slate-300">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="text-[13.5px] font-bold text-white">{c.title}</span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                          <Clock className="h-3 w-3" aria-hidden="true" /> {c.minutes} min
                        </span>
                      </span>
                      <span className="mt-1 block text-[12px] leading-relaxed text-slate-400 line-clamp-2">
                        {c.summary}
                      </span>
                    </span>
                    {read ? (
                      <Check className="h-4 w-4 shrink-0 text-emerald-400" aria-label="Read" />
                    ) : (
                      <span className="w-4 shrink-0" aria-hidden="true" />
                    )}
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                  </button>
                )
              })}
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  )
}
