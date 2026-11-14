'use client'

/* DAK 360 — Practice view: PYQ-style drills with instant feedback (Task 2-a) */

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Check,
  ChevronRight,
  GraduationCap,
  ListChecks,
  RotateCcw,
  Target,
  Trophy,
  X,
  Zap,
} from 'lucide-react'
import { AppShell } from '@/components/dak/AppShell'
import { Card, Kicker, Pill, StatTile, ViewHeader, fadeUp } from '@/components/dak/ui/bits'
import { Progress } from '@/components/ui/progress'
import type { Navigate } from '@/components/dak/types'
import { useKnowledge } from '@/components/dak/KnowledgeProvider'
import { dailyDrill } from '@/lib/knowledge'
import type { QuizQuestion } from '@/lib/knowledge'
import type { ProgressApi } from '@/hooks/useProgress'

type Phase = 'setup' | 'active' | 'done'
const LETTERS = ['A', 'B', 'C', 'D'] as const

export default function QuizView({
  navigate,
  initialSubject,
  progress,
}: {
  navigate: Navigate
  initialSubject?: string
  progress: ProgressApi
}) {
  const { kb } = useKnowledge()
  const QUIZ_BANK = kb?.quiz.bank ?? []
  const SUBJECTS = kb?.study.subjects ?? []

  const [filter, setFilter] = useState<string>(initialSubject ?? 'all')
  const [phase, setPhase] = useState<Phase>('setup')
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [current, setCurrent] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [results, setResults] = useState<boolean[]>([])

  const pool = useMemo(
    () => (filter === 'all' ? QUIZ_BANK : QUIZ_BANK.filter((q) => q.subjectId === filter)),
    [filter, QUIZ_BANK],
  )

  const accuracy =
    progress.stats.quizAnswered > 0
      ? Math.round((progress.stats.quizCorrect / progress.stats.quizAnswered) * 100)
      : 0

  const start = (set: QuizQuestion[]) => {
    setQuestions(set)
    setCurrent(0)
    setPicked(null)
    setResults([])
    setPhase('active')
  }

  const changeFilter = (f: string) => {
    setFilter(f)
    setQuestions([])
    setCurrent(0)
    setPicked(null)
    setResults([])
    setPhase('setup')
  }

  const pick = (i: number) => {
    if (picked !== null) return
    setPicked(i)
    const ok = i === questions[current].answer
    setResults((r) => [...r, ok])
    progress.recordQuiz(ok)
  }

  const goNext = () => {
    if (current + 1 >= questions.length) {
      setPhase('done')
    } else {
      setCurrent((c) => c + 1)
      setPicked(null)
    }
  }

  const reset = () => {
    setQuestions([])
    setCurrent(0)
    setPicked(null)
    setResults([])
    setPhase('setup')
  }

  const q = questions[current]
  const answered = picked !== null
  const correctCount = results.filter(Boolean).length

  return (
    <AppShell
      title="Practice"
      subtitle="PYQ-style drills · instant feedback"
      onBack={() => navigate({ name: 'dashboard' })}
      navigate={navigate}
    >
      <div className="flex flex-col gap-6">
        <ViewHeader
          kicker="PYQ drills"
          title="Practice like it is exam day"
          sub="Previous-year-style questions across every subject — every answer explained instantly."
        />

        {/* ── all-time stats strip ── */}
        <motion.div {...fadeUp} className="grid grid-cols-3 gap-3">
          <StatTile value={String(progress.stats.quizAnswered)} label="Answered" />
          <StatTile value={String(progress.stats.quizCorrect)} label="Correct" />
          <StatTile value={`${accuracy}%`} label="Accuracy" note="all time" />
        </motion.div>

        {/* ── subject filter pills ── */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by subject">
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            onClick={() => changeFilter('all')}
            className={`min-h-[36px] rounded-full border px-3.5 text-[11.5px] font-bold transition-colors ${
              filter === 'all'
                ? 'border-[#F5C542]/60 bg-[#F5C542]/15 text-[#F5C542]'
                : 'border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            All · {QUIZ_BANK.length}
          </button>
          {SUBJECTS.map((s) => {
            const n = QUIZ_BANK.filter((qq) => qq.subjectId === s.id).length
            const active = filter === s.id
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => changeFilter(s.id)}
                className={`min-h-[36px] rounded-full border px-3.5 text-[11.5px] font-bold transition-colors ${
                  active
                    ? 'border-[#F5C542]/60 bg-[#F5C542]/15 text-[#F5C542]'
                    : 'border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {s.name} · {n}
              </button>
            )
          })}
        </div>

        {/* ── setup: choose a mode ── */}
        {phase === 'setup' && (
          <motion.div {...fadeUp}>
            <Card>
              <Kicker icon={Target}>Choose your drill</Kicker>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={pool.length === 0}
                  onClick={() => start(pool)}
                  className="flex min-h-[120px] flex-col justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-left transition-all hover:border-[#F5C542]/40 hover:bg-white/[0.07] disabled:pointer-events-none disabled:opacity-40"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#F5C542]/15">
                    <ListChecks className="h-5 w-5 text-[#F5C542]" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[14.5px] font-black text-white">
                      Full set ({pool.length} questions)
                    </span>
                    <span className="mt-0.5 block text-[11.5px] leading-relaxed text-slate-400">
                      {filter === 'all'
                        ? 'Every subject — the complete question bank.'
                        : `${SUBJECTS.find((s) => s.id === filter)?.name ?? 'Selected subject'} only, in bank order.`}
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => start(dailyDrill(QUIZ_BANK, 5))}
                  className="flex min-h-[120px] flex-col justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-left transition-all hover:border-[#F5C542]/40 hover:bg-white/[0.07]"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#C8102E]/20">
                    <Zap className="h-5 w-5 text-[#FDA4AF]" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[14.5px] font-black text-white">Today&apos;s drill (5)</span>
                    <span className="mt-0.5 block text-[11.5px] leading-relaxed text-slate-400">
                      A mixed five that changes every day — keep the streak alive.
                    </span>
                  </span>
                </button>
              </div>
            </Card>
          </motion.div>
        )}

        {/* ── active question ── */}
        {phase === 'active' && q && (
          <motion.div {...fadeUp} key={current}>
            <Card>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] font-black uppercase tracking-[0.15em] text-slate-400">
                  Question {current + 1} of {questions.length}
                </p>
                <div className="flex items-center gap-2">
                  <Pill tone="teal">{SUBJECTS.find((s) => s.id === q.subjectId)?.name ?? 'General'}</Pill>
                  <Pill tone="green">{correctCount} correct</Pill>
                </div>
              </div>
              <Progress
                value={((current + (answered ? 1 : 0)) / questions.length) * 100}
                className="mt-3 h-1.5 bg-white/10 [&>div]:bg-[#F5C542]"
              />
              <h2 className="mt-5 text-[15.5px] font-bold leading-relaxed text-white sm:text-[17px]">{q.q}</h2>
              <div className="mt-4 grid gap-2.5">
                {q.options.map((opt, i) => {
                  const isCorrect = i === q.answer
                  const isPicked = i === picked
                  let cls = 'border-white/10 bg-white/[0.04] text-slate-200 hover:border-white/25 hover:bg-white/[0.09]'
                  if (answered) {
                    if (isCorrect) cls = 'border-emerald-400/50 bg-emerald-500/15 text-emerald-100'
                    else if (isPicked) cls = 'border-red-400/50 bg-red-500/15 text-red-100'
                    else cls = 'border-white/8 bg-white/[0.02] text-slate-500'
                  }
                  return (
                    <button
                      key={i}
                      type="button"
                      disabled={answered}
                      onClick={() => pick(i)}
                      className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl border p-3.5 text-left transition-all ${cls}`}
                    >
                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[11px] font-black ${
                          answered && isCorrect
                            ? 'bg-emerald-400/20 text-emerald-200'
                            : answered && isPicked
                              ? 'bg-red-400/20 text-red-200'
                              : 'bg-white/[0.07] text-slate-300'
                        }`}
                      >
                        {LETTERS[i] ?? String(i + 1)}
                      </span>
                      <span className="flex-1 text-[13.5px] font-semibold leading-snug">{opt}</span>
                      {answered && isCorrect && <Check className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />}
                      {answered && isPicked && !isCorrect && <X className="h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />}
                    </button>
                  )
                })}
              </div>

              {answered && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                  <div
                    className={`mt-4 rounded-xl border p-4 ${
                      picked === q.answer
                        ? 'border-emerald-400/25 bg-emerald-400/10'
                        : 'border-red-400/25 bg-red-400/10'
                    }`}
                    role="status"
                  >
                    <p
                      className={`text-[10.5px] font-black uppercase tracking-wider ${
                        picked === q.answer ? 'text-emerald-300' : 'text-red-300'
                      }`}
                    >
                      {picked === q.answer ? 'Correct — well played' : 'Not quite — here is why'}
                    </p>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-200">{q.explain}</p>
                  </div>
                  <button
                    type="button"
                    onClick={goNext}
                    className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#F5C542] px-6 text-[13px] font-black text-[#061029] transition-all hover:brightness-110 active:scale-[0.99] sm:w-auto"
                  >
                    {current + 1 >= questions.length ? 'See results' : 'Next question'}
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </motion.div>
              )}
            </Card>
          </motion.div>
        )}

        {/* ── end screen ── */}
        {phase === 'done' && questions.length > 0 && (
          <motion.div {...fadeUp}>
            <Card>
              <div className="text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-[#F5C542] to-[#C8102E] shadow-lg shadow-[#F5C542]/10">
                  <Trophy className="h-7 w-7 text-[#061029]" aria-hidden="true" />
                </div>
                <p className="mt-4 text-4xl font-black tracking-tight text-[#F5C542]">
                  {Math.round((correctCount / questions.length) * 100)}%
                </p>
                <p className="mt-1 text-[13px] font-semibold text-slate-300">
                  {correctCount} of {questions.length} correct —{' '}
                  {correctCount === questions.length
                    ? 'flawless round, examiner material.'
                    : correctCount / questions.length >= 0.8
                      ? 'strong attempt, nearly exam-ready.'
                      : correctCount / questions.length >= 0.6
                        ? 'solid base — brush up the misses.'
                        : 'early days — revise the chapters and go again.'}
                </p>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3">
                <StatTile value={String(correctCount)} label="Correct" />
                <StatTile value={String(questions.length - correctCount)} label="Missed" />
                <StatTile value={`${Math.round((correctCount / questions.length) * 100)}%`} label="Score" />
              </div>
              <div className="mt-5">
                <p className="text-[10.5px] font-black uppercase tracking-[0.15em] text-slate-400">Breakdown</p>
                <div className="mt-2.5 max-h-72 space-y-2 overflow-y-auto pr-1 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/15">
                  {questions.map((qq, i) => (
                    <div
                      key={qq.id}
                      className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5"
                    >
                      {results[i] ? (
                        <Check className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                      ) : (
                        <X className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                      )}
                      <span className="min-w-0 flex-1 truncate text-[12px] font-semibold text-slate-300">{qq.q}</span>
                      <Pill tone={results[i] ? 'green' : 'red'}>{results[i] ? 'Right' : 'Wrong'}</Pill>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#F5C542] px-5 text-[13px] font-black text-[#061029] transition-all hover:brightness-110 active:scale-[0.99]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" /> Practice again
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'academy', subjectId: filter !== 'all' ? filter : undefined })}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-5 text-[13px] font-bold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <GraduationCap className="h-4 w-4" aria-hidden="true" /> Back to Academy
                </button>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </AppShell>
  )
}
