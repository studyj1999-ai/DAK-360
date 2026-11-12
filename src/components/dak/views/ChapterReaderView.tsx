'use client'

/* DAK 360 — Chapter reader: hero, block renderer, Q&A, mark-read & prev/next (Task 2-a) */

import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, ChevronDown, ChevronLeft, ChevronRight, Clock, Target } from 'lucide-react'
import { AppShell } from '@/components/dak/AppShell'
import { Card, Note, Pill, RateTable, fadeUp } from '@/components/dak/ui/bits'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import type { Navigate } from '@/components/dak/types'
import { useKnowledge } from '@/components/dak/KnowledgeProvider'
import { chapterCount, chapterIndex, getChapter } from '@/lib/knowledge'
import type { Block } from '@/lib/knowledge'
import type { ProgressApi } from '@/hooks/useProgress'

/* ── collapsible Q&A card ── */
function QAItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <div className="mt-3 overflow-hidden rounded-xl border border-white/8 bg-white/[0.03]">
        <CollapsibleTrigger className="flex min-h-[44px] w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-white/[0.06]">
          <span className="text-[11px] font-black text-[#F5C542]">Q.</span>
          <span className="flex-1 text-[13px] font-bold leading-snug text-white">{q}</span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="border-t border-white/8 px-4 py-3.5 text-[13px] leading-relaxed text-slate-300">
            <span className="mr-1.5 font-black text-emerald-300">A.</span>
            {a}
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  )
}

/* ── block renderer (switch on the discriminated Block union) ── */
function ChapterBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'h':
      return (
        <h2 className="mt-7 flex items-center gap-2.5 text-lg font-black tracking-tight text-white">
          <span className="h-4 w-1 shrink-0 rounded-full bg-[#F5C542]" aria-hidden="true" />
          {block.text}
        </h2>
      )
    case 'p':
      return <p className="mt-3 text-[14px] leading-relaxed text-slate-300">{block.text}</p>
    case 'list':
      return (
        <ul className="mt-3 space-y-2">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-2.5 text-[13.5px] leading-relaxed text-slate-300">
              <ChevronRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#F5C542]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )
    case 'table':
      return <RateTable head={block.head} rows={block.rows} caption={block.caption} />
    case 'note':
      return <Note tone={block.tone} text={block.text} />
    case 'qa':
      return <QAItem q={block.q} a={block.a} />
  }
}

export default function ChapterReaderView({
  chapterId,
  navigate,
  progress,
}: {
  chapterId: string
  navigate: Navigate
  progress: ProgressApi
}) {
  const { kb } = useKnowledge()
  const CHAPTERS = kb?.study.chapters ?? []
  const CHAPTER_COUNT = chapterCount(CHAPTERS)
  const SUBJECTS = kb?.study.subjects ?? []

  const chapter = getChapter(CHAPTERS, chapterId)

  /* graceful not-found state */
  if (!chapter) {
    return (
      <AppShell
        title="Chapter not found"
        subtitle="Academy"
        onBack={() => navigate({ name: 'dashboard' })}
        navigate={navigate}
      >
        <Card className="mx-auto mt-12 max-w-lg text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.05]">
            <BookOpen className="h-6 w-6 text-[#F5C542]" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-xl font-black tracking-tight text-white">This chapter is off the beat</h1>
          <p className="mt-2 text-[13px] leading-relaxed text-slate-400">
            The chapter you asked for is not in the study manual. Head back to the Academy and pick a chapter from
            the list.
          </p>
          <button
            type="button"
            onClick={() => navigate({ name: 'academy' })}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F5C542] px-5 text-[13px] font-black text-[#061029] transition-all hover:brightness-110 active:scale-[0.98]"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" /> Back to Academy
          </button>
        </Card>
      </AppShell>
    )
  }

  const idx = chapterIndex(CHAPTERS, chapter.id)
  const subject = SUBJECTS.find((s) => s.id === chapter.subjectId)
  const read = progress.readSet.has(chapter.id)
  const prev = idx > 0 ? CHAPTERS[idx - 1] : undefined
  const next = idx < CHAPTER_COUNT - 1 ? CHAPTERS[idx + 1] : undefined

  return (
    <AppShell
      title={chapter.title}
      subtitle={subject?.name ?? 'Academy'}
      onBack={() => navigate({ name: 'dashboard' })}
      navigate={navigate}
    >
      <div className="flex flex-col gap-7">
        {/* ── hero card ── */}
        <motion.div {...fadeUp}>
          <Card className="relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#C8102E] via-[#F5C542] to-[#C8102E]"
            />
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <Pill tone="red">{subject?.name ?? 'Chapter'}</Pill>
                  <Pill tone={read ? 'green' : 'gold'}>{read ? 'Read' : 'Unread'}</Pill>
                </div>
                <h1 className="mt-3 text-[22px] font-black leading-tight tracking-tight text-white sm:text-2xl">
                  {chapter.title}
                </h1>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-300">{chapter.summary}</p>
                <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] font-semibold text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-[#F5C542]" aria-hidden="true" />
                    Chapter {idx + 1} of {CHAPTER_COUNT}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#F5C542]" aria-hidden="true" />
                    {chapter.minutes} min read
                  </span>
                </div>
              </div>
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-[#F5C542]/25 bg-[#F5C542]/10 text-2xl font-black text-[#F5C542]">
                {String(idx + 1).padStart(2, '0')}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* ── chapter blocks ── */}
        <motion.article {...fadeUp}>
          {chapter.blocks.map((b, i) => (
            <ChapterBlock key={i} block={b} />
          ))}
        </motion.article>

        {/* ── sticky action bar ── */}
        <motion.div {...fadeUp} className="sticky bottom-4 z-30">
          <div className="rounded-2xl border border-white/10 bg-[#0B1837]/95 p-4 shadow-2xl shadow-black/50 backdrop-blur-md">
            <div className="flex flex-col gap-3 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-stretch">
              <button
                type="button"
                disabled={!prev}
                onClick={() => prev && navigate({ name: 'chapter', chapterId: prev.id })}
                className="flex min-h-[52px] items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-left transition-colors hover:bg-white/10 disabled:pointer-events-none disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4 shrink-0 text-[#F5C542]" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-[9px] font-black uppercase tracking-wider text-slate-500">
                    Previous
                  </span>
                  <span className="block truncate text-[12px] font-bold text-slate-200">
                    {prev ? prev.title : 'Start of manual'}
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => (read ? progress.unmarkRead(chapter.id) : progress.markRead(chapter.id))}
                className={`inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl px-5 text-[13px] font-black transition-all active:scale-[0.98] ${
                  read
                    ? 'border border-white/10 bg-white/[0.06] text-slate-200 hover:bg-white/10'
                    : 'bg-gradient-to-r from-[#F5C542] to-[#E4A62C] text-[#061029] hover:brightness-110'
                }`}
              >
                {read ? 'Mark unread' : 'Mark as read ✓'}
              </button>

              <button
                type="button"
                disabled={!next}
                onClick={() => next && navigate({ name: 'chapter', chapterId: next.id })}
                className="flex min-h-[52px] items-center justify-end gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-right transition-colors hover:bg-white/10 disabled:pointer-events-none disabled:opacity-35"
              >
                <span className="min-w-0">
                  <span className="block text-[9px] font-black uppercase tracking-wider text-slate-500">Next</span>
                  <span className="block truncate text-[12px] font-bold text-slate-200">
                    {next ? next.title : 'End of manual'}
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-[#F5C542]" aria-hidden="true" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => navigate({ name: 'quiz', subjectId: chapter.subjectId })}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#F5C542]/30 bg-[#F5C542]/10 text-[12.5px] font-bold text-[#F5C542] transition-colors hover:bg-[#F5C542]/20"
            >
              <Target className="h-4 w-4" aria-hidden="true" /> Practice questions for this subject
            </button>
          </div>
        </motion.div>
      </div>
    </AppShell>
  )
}
