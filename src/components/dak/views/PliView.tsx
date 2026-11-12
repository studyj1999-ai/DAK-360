'use client'

/* DAK 360 — PLI & RPLI view (Task 2-b)
   Postal Life Insurance (since 1884) and Rural PLI (since 1995): the six
   plans per family, FY 2026-27 bonus tables, a maturity estimator,
   eligibility (incl. the Aug 2026 savings-account route), claims journey,
   operations and exam facts. */

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Award,
  Calculator,
  Check,
  ClipboardCheck,
  FileText,
  Settings2,
  ShieldCheck,
  Sprout,
  Target,
  UserCheck,
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { useKnowledge } from '@/components/dak/KnowledgeProvider'
import { inr, pliEstimate } from '@/lib/calcs'
import { AppShell } from '../AppShell'
import type { Navigate } from '../types'
import {
  Card,
  InfoRow,
  Kicker,
  Pill,
  RateTable,
  SourceLink,
  StatTile,
  ViewHeader,
  fadeUp,
} from '../ui/bits'

/* ── helpers ── */

/** Trim a long paragraph at a word boundary and mark the cut with an ellipsis. */
function truncate(text: string, max: number): string {
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  const lastSpace = cut.lastIndexOf(' ')
  const base = lastSpace > 60 ? cut.slice(0, lastSpace) : cut
  return base.replace(/[\s,;:.—–-]+$/, '') + '…'
}

const LABEL_CLS = 'text-[11px] font-bold uppercase tracking-wider text-slate-400'
const INPUT_CLS =
  'h-11 border-white/15 bg-white/[0.06] text-[13.5px] font-semibold text-slate-100 placeholder:text-slate-500 focus-visible:border-[#F5C542]/60 focus-visible:ring-[#F5C542]/25'

/* ═══ view ═══ */

export default function PliView({ navigate }: { navigate: Navigate }) {
  const { kb } = useKnowledge()

  const [family, setFamily] = useState<'PLI' | 'RPLI'>('PLI')

  /* maturity estimator */
  const [sumAssured, setSumAssured] = useState('500000')
  const [bonusRate, setBonusRate] = useState('52')
  const [years, setYears] = useState('20')
  const [terminal, setTerminal] = useState(false)

  /* the app shell only renders workspaces once the knowledge brain is ready */
  if (!kb) return null

  const PLI_INTRO = kb.pli.intro
  const PLI_BONUS_TABLE = kb.pli.bonus
  const PLI_ELIGIBILITY = kb.pli.eligibility
  const PLI_CLAIMS = kb.pli.claims
  const PLI_OPERATIONS = kb.pli.operations
  const PLI_EXAM_FACTS = kb.pli.examFacts
  const PLI_POLICIES = kb.pli.policies.filter((p) => p.family === 'PLI')
  const RPLI_POLICIES = kb.pli.policies.filter((p) => p.family === 'RPLI')
  const policies = family === 'PLI' ? PLI_POLICIES : RPLI_POLICIES

  const sa = Number(sumAssured) || 0
  const rate = Number(bonusRate) || 0
  const yrs = Number(years) || 0
  const estimate = sa > 0 && yrs > 0 ? pliEstimate(sa, rate, yrs, terminal) : null

  return (
    <AppShell
      title="PLI & RPLI"
      subtitle="Postal insurance · bonus FY 2026-27"
      onBack={() => navigate({ name: 'dashboard' })}
      navigate={navigate}
    >
      <ViewHeader
        kicker="Postal Life Insurance"
        title="Low premium, high bonus — since 1884"
        sub={truncate(PLI_INTRO.history, 195)}
      />

      {/* ── PLI vs RPLI strip ── */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <motion.div {...fadeUp}>
          <Card className="h-full">
            <Kicker icon={ShieldCheck}>PLI — since 1884</Kicker>
            <p className="mt-2 text-[15px] font-black text-white">Postal Life Insurance</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <StatTile value="1884" label="Since" />
              <StatTile value="₹50 L" label="Max SA" />
              <StatTile value="6" label="Plans" />
            </div>
            <p className="mt-3 text-[12px] leading-relaxed text-slate-300">{truncate(PLI_INTRO.admin, 150)}</p>
          </Card>
        </motion.div>
        <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.06 }}>
          <Card className="h-full">
            <Kicker icon={Sprout}>RPLI — since 1995</Kicker>
            <p className="mt-2 text-[15px] font-black text-white">Rural Postal Life Insurance</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <StatTile value="1995" label="Since" />
              <StatTile value="₹10 L" label="Max SA" />
              <StatTile value="6" label="Plans" />
            </div>
            <p className="mt-3 text-[12px] leading-relaxed text-slate-300">{truncate(PLI_INTRO.rpliHistory, 150)}</p>
          </Card>
        </motion.div>
      </div>

      {/* ── plans: segmented PLI | RPLI ── */}
      <section className="mt-7" aria-label="PLI and RPLI plans">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-[15px] font-black tracking-tight text-white">
            <FileText className="h-4 w-4 text-[#F5C542]" />
            The six plans
          </h2>
          <div
            className="inline-flex rounded-xl border border-white/10 bg-white/[0.04] p-1"
            role="group"
            aria-label="Choose insurance family"
          >
            {(['PLI', 'RPLI'] as const).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={family === f}
                onClick={() => setFamily(f)}
                className={`min-h-[44px] rounded-lg px-6 text-[12px] font-black uppercase tracking-wider transition-colors ${
                  family === f ? 'bg-[#F5C542] text-[#061029] shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div key={family} {...fadeUp} className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {policies.map((p) => (
            <Card key={p.id} className="flex h-full flex-col">
              <div className="flex items-start justify-between gap-2.5">
                <div className="min-w-0">
                  <p className="text-[15px] font-black leading-tight text-white">{p.name}</p>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-slate-400">{p.hindiName}</p>
                </div>
                <Pill tone={family === 'PLI' ? 'gold' : 'green'}>{p.plan}</Pill>
              </div>

              <div className="mt-2.5">
                <InfoRow label="Entry age" value={p.entryAge} />
                <InfoRow label="Max SA" value={p.maxSa} />
                <InfoRow label="Term" value={p.term} />
              </div>

              <div className="mt-3 rounded-lg border border-[#F5C542]/25 bg-[#F5C542]/10 px-3.5 py-2.5">
                <p className="text-[9.5px] font-black uppercase tracking-wider text-[#F5C542]/80">Bonus</p>
                <p className="mt-0.5 text-[12px] font-bold leading-snug text-[#F5C542]">{p.bonus}</p>
              </div>

              <ul className="mt-3 space-y-1.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[11.5px] leading-relaxed text-slate-300">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    {f}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </motion.div>
      </section>

      {/* ── bonus card ── */}
      <motion.div {...fadeUp} className="mt-6">
        <Card>
          <Kicker icon={Award}>{PLI_BONUS_TABLE.heading}</Kicker>
          <div className="mt-3 grid gap-4 lg:grid-cols-2">
            <RateTable
              head={['Plan', 'Bonus rate']}
              rows={PLI_BONUS_TABLE.pli.map((r) => [r.plan, r.rate])}
              caption="PLI — FY 2026-27"
              dense
            />
            <RateTable
              head={['Plan', 'Bonus rate']}
              rows={PLI_BONUS_TABLE.rpli.map((r) => [r.plan, r.rate])}
              caption="RPLI — latest declaration"
              dense
            />
          </div>
          <p className="mt-2.5 text-[11px] leading-relaxed text-slate-400">{PLI_BONUS_TABLE.note}</p>
        </Card>
      </motion.div>

      {/* ── maturity estimator ── */}
      <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.05 }} className="mt-6">
        <Card>
          <Kicker icon={Calculator}>Maturity estimator</Kicker>
          <p className="mt-1.5 text-[12px] text-slate-400">
            Sum assured + accrued simple reversionary bonus (+ terminal bonus where eligible).
          </p>

          <div className="mt-3 grid gap-3.5 sm:grid-cols-3">
            <div>
              <Label htmlFor="pli-sa" className={LABEL_CLS}>
                Sum assured (₹)
              </Label>
              <Input
                id="pli-sa"
                type="number"
                inputMode="decimal"
                min={0}
                value={sumAssured}
                onChange={(e) => setSumAssured(e.target.value)}
                className={`${INPUT_CLS} mt-1.5`}
              />
            </div>
            <div>
              <Label htmlFor="pli-bonus" className={LABEL_CLS}>
                Bonus per ₹1,000 SA / yr
              </Label>
              <Input
                id="pli-bonus"
                type="number"
                inputMode="decimal"
                min={0}
                value={bonusRate}
                onChange={(e) => setBonusRate(e.target.value)}
                className={`${INPUT_CLS} mt-1.5`}
              />
            </div>
            <div>
              <Label htmlFor="pli-years" className={LABEL_CLS}>
                Years in force
              </Label>
              <Input
                id="pli-years"
                type="number"
                inputMode="numeric"
                min={1}
                value={years}
                onChange={(e) => setYears(e.target.value)}
                className={`${INPUT_CLS} mt-1.5`}
              />
            </div>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3">
            <div className="min-w-0">
              <p className="text-[12.5px] font-bold text-white">Terminal bonus eligible</p>
              <p className="mt-0.5 text-[10.5px] leading-relaxed text-slate-400">
                ₹20 per ₹10,000 SA (max ₹1,000) — only WLA & EA terms of 20+ years
              </p>
            </div>
            <Switch
              checked={terminal}
              onCheckedChange={setTerminal}
              aria-label="Toggle terminal bonus eligibility"
              className="h-6 w-11 shrink-0 data-[state=unchecked]:bg-white/15 data-[state=checked]:bg-[#F5C542] [&_[data-slot=switch-thumb]]:size-5 [&_[data-slot=switch-thumb]]:data-[state=checked]:translate-x-5"
            />
          </div>

          <div className="mt-3.5 rounded-xl border border-[#F5C542]/30 bg-[#F5C542]/10 px-4 py-4">
            <p className="text-[11px] font-black uppercase tracking-wider text-slate-300">Estimated maturity</p>
            <p className="mt-1 text-3xl font-black tracking-tight text-[#F5C542]">
              {estimate === null ? '—' : `≈ ${inr(estimate)}`}
            </p>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
              Bonuses are simple reversionary, declared annually by the Department of Posts — not guaranteed in advance.
              Interim bonus at the same rate applies for in-year claims.
            </p>
          </div>
        </Card>
      </motion.div>

      {/* ── eligibility ── */}
      <section className="mt-6 grid gap-4 lg:grid-cols-2" aria-label="Eligibility">
        <motion.div {...fadeUp}>
          <Card className="h-full">
            <Kicker icon={UserCheck}>Who can buy PLI</Kicker>
            <ul className="mt-3 space-y-2">
              {PLI_ELIGIBILITY.pli.map((e) => (
                <li key={e} className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-slate-200">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  {e}
                </li>
              ))}
            </ul>
            <div className="mt-3">
              <InfoRow label="Max sum assured" value={PLI_ELIGIBILITY.pliMax} />
              <InfoRow label="Minimum SA" value={PLI_ELIGIBILITY.minSa} />
            </div>
          </Card>
        </motion.div>
        <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.06 }}>
          <Card className="h-full">
            <Kicker icon={Sprout}>Who can buy RPLI</Kicker>
            <ul className="mt-3 space-y-2.5">
              {PLI_ELIGIBILITY.rpli.map((e) => {
                const isNewRoute = e.includes('August 2026')
                if (isNewRoute) {
                  return (
                    <li key={e} className="rounded-xl border border-[#F5C542]/35 bg-[#F5C542]/10 p-3.5">
                      <Pill tone="gold">New route · 14 Aug 2026</Pill>
                      <p className="mt-2 text-[12.5px] font-semibold leading-relaxed text-[#F5C542]">{e}</p>
                    </li>
                  )
                }
                return (
                  <li key={e} className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-slate-200">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    {e}
                  </li>
                )
              })}
            </ul>
          </Card>
        </motion.div>
      </section>

      {/* ── claims journey ── */}
      <section className="mt-6" aria-label="Claims journey">
        <h2 className="flex items-center gap-2 text-[15px] font-black tracking-tight text-white">
          <ClipboardCheck className="h-4 w-4 text-[#F5C542]" />
          Claims journey — intimation to settlement
        </h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLI_CLAIMS.map((c, i) => {
            const parts = c.step.split('. ')
            const num = parts[0]
            const title = parts.length > 1 ? parts[1] : c.step
            return (
              <motion.div key={c.step} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.05 }}>
                <Card className="h-full">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#F5C542]/15 text-[13px] font-black text-[#F5C542]">
                      {num}
                    </span>
                    <p className="text-[13.5px] font-black leading-tight text-white">{title}</p>
                  </div>
                  <p className="mt-2.5 text-[12px] leading-relaxed text-slate-300">{c.detail}</p>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* ── operations ── */}
      <motion.div {...fadeUp} className="mt-6">
        <Card>
          <Kicker icon={Settings2}>Operations — premiums, loans, surrender & more</Kicker>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {PLI_OPERATIONS.map((o) => (
              <li
                key={o}
                className="flex items-start gap-2.5 rounded-lg border border-white/5 bg-white/[0.03] p-3 text-[12px] leading-relaxed text-slate-200"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8102E]" />
                {o}
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>

      {/* ── exam facts (Note-tinted, gold target per line) ── */}
      <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.05 }} className="mt-6">
        <div className="rounded-2xl border border-[#F5C542]/25 bg-[#F5C542]/10 p-5">
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-[#F5C542]" />
            <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#F5C542]">
              Exam focus — PLI & RPLI rapid recall
            </p>
          </div>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {PLI_EXAM_FACTS.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-amber-100/90">
                <Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5C542]" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      <div className="mt-8 border-t border-white/8 pt-4">
        <p className="mb-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Official portal</p>
        <SourceLink label="PLI Customer Portal" href="https://pli.indiapost.gov.in/CustomerPortal/" />
      </div>
    </AppShell>
  )
}
