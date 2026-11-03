'use client'

/* DAK 360 — shared UI primitives (navy design system) */

import { motion } from 'framer-motion'
import { ExternalLink, Lightbulb, Sparkles, Target, TriangleAlert } from 'lucide-react'
import type { ReactNode } from 'react'

export const GOLD = '#F5C542'
export const RED = '#C8102E'

export const fadeUp = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, ease: 'easeOut' as const },
}

export function ViewHeader({
  kicker,
  title,
  sub,
  right,
}: {
  kicker: string
  title: string
  sub?: string
  right?: ReactNode
}) {
  return (
    <motion.div {...fadeUp} className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#F5C542]">{kicker}</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-white sm:text-3xl">{title}</h1>
        {sub && <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-slate-300">{sub}</p>}
      </div>
      {right}
    </motion.div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-white/8 bg-white/[0.04] p-5 ${className}`}>{children}</div>
  )
}

export function Kicker({ icon: Icon, children }: { icon?: React.ComponentType<{ className?: string }>; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      {Icon && <Icon className="h-4 w-4 text-[#F5C542]" />}
      <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#F5C542]">{children}</p>
    </div>
  )
}

export function Pill({ tone = 'gold', children }: { tone?: 'gold' | 'red' | 'green' | 'teal' | 'violet'; children: ReactNode }) {
  const tones: Record<string, string> = {
    gold: 'bg-[#F5C542]/15 text-[#F5C542]',
    red: 'bg-[#C8102E]/20 text-[#FDA4AF]',
    green: 'bg-emerald-500/15 text-emerald-300',
    teal: 'bg-teal-500/15 text-teal-300',
    violet: 'bg-violet-500/15 text-violet-300',
  }
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[9.5px] font-black uppercase tracking-wider ${tones[tone]}`}>
      {children}
    </span>
  )
}

export function RateTable({
  head,
  rows,
  caption,
  dense = false,
}: {
  head: string[]
  rows: string[][]
  caption?: string
  dense?: boolean
}) {
  return (
    <figure className="mt-3 overflow-hidden rounded-xl border border-white/8">
      {caption && (
        <figcaption className="border-b border-white/8 bg-white/[0.05] px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-300">
          {caption}
        </figcaption>
      )}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] text-left">
          <thead>
            <tr className="bg-white/[0.03] text-[10px] font-black uppercase tracking-wider text-slate-400">
              {head.map((h, i) => (
                <th key={h} className={`px-3 ${dense ? 'py-2' : 'py-2.5'} ${i > 0 ? 'text-right' : ''}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-[12px]">
            {rows.map((r, ri) => (
              <tr key={ri} className={`border-t border-white/5 ${ri % 2 ? 'bg-white/[0.015]' : ''}`}>
                {r.map((c, ci) => (
                  <td
                    key={ci}
                    className={`px-3 ${dense ? 'py-2' : 'py-2.5'} ${
                      ci === 0 ? 'font-semibold text-slate-200' : 'text-right font-bold ' + (c.includes('₹') || c.includes('%') ? 'text-[#F5C542]' : 'text-slate-200')
                    }`}
                  >
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

export function Note({ tone, text }: { tone: 'info' | 'warn' | 'exam' | 'trick'; text: string }) {
  const map = {
    info: { icon: Sparkles, cls: 'border-sky-400/25 bg-sky-400/10 text-sky-200', label: 'Did you know' },
    warn: { icon: TriangleAlert, cls: 'border-amber-400/25 bg-amber-400/10 text-amber-200', label: 'Watch out' },
    exam: { icon: Target, cls: 'border-[#F5C542]/25 bg-[#F5C542]/10 text-[#F5C542]', label: 'Exam focus' },
    trick: { icon: Lightbulb, cls: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-200', label: 'Memory trick' },
  }[tone]
  const Icon = map.icon
  return (
    <div className={`mt-3 flex gap-3 rounded-xl border p-3.5 ${map.cls}`}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="text-[12.5px] leading-relaxed">
        <span className="mr-1.5 font-black uppercase tracking-wider opacity-80">{map.label} —</span>
        {text}
      </div>
    </div>
  )
}

export function SourceLink({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-[11.5px] font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
    >
      {label} <ExternalLink className="h-3 w-3 opacity-60" />
    </a>
  )
}

export function StatTile({ value, label, note }: { value: string; label: string; note?: string }) {
  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.04] px-4 py-3.5 text-center">
      <p className="text-xl font-black text-[#F5C542]">{value}</p>
      <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">{label}</p>
      {note && <p className="mt-1 text-[10px] text-slate-500">{note}</p>}
    </div>
  )
}

export function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/5 py-2.5 last:border-0">
      <span className="text-[12px] font-semibold uppercase tracking-wide text-slate-400">{label}</span>
      <span className="max-w-[65%] text-right text-[13px] font-semibold text-slate-100">{value}</span>
    </div>
  )
}
