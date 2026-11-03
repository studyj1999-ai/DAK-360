'use client'

/* DAK 360 — Small Savings view (Task 2-b)
   POSB rate card for Q3 FY 2026-27 + scheme explorer with per-scheme
   rules, exam tricks and quick maturity/payout calculators. */

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calculator, CalendarClock, Check, ListChecks, Percent, ScrollText } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useKnowledge } from '@/components/dak/KnowledgeProvider'
import {
  KVP_MONTHS,
  inr,
  misMonthly,
  nscMaturity,
  ppfProjection,
  rdMaturity,
  scssQuarterly,
  ssaProjection,
  tdMaturity,
} from '@/lib/calcs'
import { AppShell } from '../AppShell'
import type { Navigate } from '../types'
import {
  Card,
  InfoRow,
  Kicker,
  Note,
  Pill,
  RateTable,
  ViewHeader,
  fadeUp,
} from '../ui/bits'

/* ── shared class strings (navy design system) ── */

const LABEL_CLS = 'text-[11px] font-bold uppercase tracking-wider text-slate-400'
const INPUT_CLS =
  'h-11 border-white/15 bg-white/[0.06] text-[13.5px] font-semibold text-slate-100 placeholder:text-slate-500 focus-visible:border-[#F5C542]/60 focus-visible:ring-[#F5C542]/25'
const SELECT_TRIGGER_CLS =
  'h-11 w-full border-white/15 bg-white/[0.06] text-[13.5px] font-semibold text-slate-100 hover:bg-white/[0.09] focus-visible:ring-[#F5C542]/25'
const SELECT_CONTENT_CLS = 'border-white/15 bg-[#0B1B3F] text-slate-100'
const SELECT_ITEM_CLS = 'text-[13px] font-semibold focus:bg-white/10 focus:text-white'

/* ── per-scheme calculator config ── */

const CALC_DEFAULTS: Record<string, number> = {
  sb: 10000,
  rd: 5000,
  td: 100000,
  nsc: 1000,
  kvp: 1000,
  mis: 100000,
  scss: 1000000,
  ppf: 150000,
  ssa: 150000,
}

const TD_TENURES = [
  { years: 1, rate: 6.9 },
  { years: 2, rate: 7.0 },
  { years: 3, rate: 7.1 },
  { years: 5, rate: 7.5 },
] as const

/* exam-focused goodToKnow lines get the gold "exam" tone, memory tricks the green one */
function goodToKnowTone(text: string): 'exam' | 'trick' {
  return /exam|examiner|MCQ|aspirant/i.test(text) ? 'exam' : 'trick'
}

/* ═══ per-scheme quick calculator ═══ */

function SchemeCalc({ schemeId }: { schemeId: string }) {
  const [amount, setAmount] = useState(String(CALC_DEFAULTS[schemeId] ?? 10000))
  const [tdYears, setTdYears] = useState('5')

  const amt = Number(amount) || 0

  const amountLabel =
    schemeId === 'rd'
      ? 'Monthly deposit (₹)'
      : schemeId === 'ppf' || schemeId === 'ssa'
        ? 'Yearly deposit (₹)'
        : 'Deposit amount (₹)'

  let resultLabel = 'Enter an amount to compute'
  let resultValue = '—'
  let resultSub = ''

  if (amt > 0) {
    switch (schemeId) {
      case 'td': {
        const years = Number(tdYears) || 5
        const rate = TD_TENURES.find((t) => t.years === years)?.rate ?? 7.5
        resultLabel = `Maturity after ${years} year${years > 1 ? 's' : ''}`
        resultValue = inr(tdMaturity(amt, years, rate))
        resultSub = `${inr(amt)} at ${rate}% p.a., compounded annually`
        break
      }
      case 'nsc': {
        const maturity = nscMaturity(amt)
        resultLabel = 'Value at maturity (5 years)'
        resultValue = inr(maturity)
        resultSub = `${inr(amt)} grows to ${inr(maturity)} at 7.7% compounded annually`
        break
      }
      case 'kvp': {
        resultLabel = `Value at maturity (${KVP_MONTHS} months)`
        resultValue = inr(amt * 2)
        resultSub = 'Money doubles in 115 months (9 years 7 months) at 7.5%'
        break
      }
      case 'mis': {
        resultLabel = 'Monthly income'
        resultValue = inr(misMonthly(amt))
        resultSub = `${inr(amt)} at 7.4% p.a., paid monthly for 5 years`
        break
      }
      case 'scss': {
        resultLabel = 'Quarterly income'
        resultValue = inr(scssQuarterly(amt))
        resultSub = `${inr(amt)} at 8.2% p.a., paid quarterly`
        break
      }
      case 'ppf': {
        const p = ppfProjection(amt)
        resultLabel = 'Balance after 15 years'
        resultValue = inr(p.total)
        resultSub = `${inr(amt)} a year at 7.1% — interest earned ${inr(p.interest)}`
        break
      }
      case 'ssa': {
        const p = ssaProjection(amt)
        resultLabel = 'Maturity value (21 years)'
        resultValue = inr(p.total)
        resultSub = `Deposits for 15 years, interest for 21 — interest earned ${inr(p.interest)}`
        break
      }
      case 'rd': {
        const maturity = rdMaturity(amt, 120, 6.7)
        resultLabel = 'Maturity after 60 monthly deposits'
        resultValue = inr(maturity)
        resultSub = `${inr(amt)} a month at 6.7% p.a., compounded quarterly`
        break
      }
      case 'sb': {
        resultLabel = 'Interest for one year'
        resultValue = inr(amt * 0.04)
        resultSub = '4.0% p.a. on the minimum balance between the 10th and month-end (indicative)'
        break
      }
    }
  }

  return (
    <div className="mt-4 rounded-xl border border-white/8 bg-white/[0.03] p-4">
      <div className="flex items-center gap-2">
        <Calculator className="h-4 w-4 text-[#F5C542]" />
        <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#F5C542]">Quick calculator</p>
      </div>

      <div className={`mt-3 grid gap-3.5 ${schemeId === 'td' ? 'sm:grid-cols-2' : ''}`}>
        <div>
          <Label htmlFor="scheme-amount" className={LABEL_CLS}>
            {amountLabel}
          </Label>
          <Input
            id="scheme-amount"
            type="number"
            inputMode="decimal"
            min={0}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={`${INPUT_CLS} mt-1.5`}
          />
        </div>
        {schemeId === 'td' && (
          <div>
            <Label htmlFor="td-tenure" className={LABEL_CLS}>
              Tenure
            </Label>
            <Select value={tdYears} onValueChange={setTdYears}>
              <SelectTrigger id="td-tenure" className={`${SELECT_TRIGGER_CLS} mt-1.5`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent className={SELECT_CONTENT_CLS}>
                {TD_TENURES.map((t) => (
                  <SelectItem key={t.years} value={String(t.years)} className={SELECT_ITEM_CLS}>
                    {t.years} year{t.years > 1 ? 's' : ''} · {t.rate}%
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      <div className="mt-3.5 rounded-xl border border-[#F5C542]/30 bg-[#F5C542]/10 px-4 py-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[11px] font-black uppercase tracking-wider text-slate-300">{resultLabel}</span>
          <span className="text-2xl font-black tracking-tight text-[#F5C542]">{resultValue}</span>
        </div>
        {resultSub && amt > 0 && <p className="mt-1 text-[11px] leading-relaxed text-slate-400">{resultSub}</p>}
      </div>
      <p className="mt-2 text-[10.5px] text-slate-500">
        Indicative only — the Department computes interest per its published tables.
      </p>
    </div>
  )
}

/* ═══ view ═══ */

export default function SavingsView({ navigate, initialSchemeId }: { navigate: Navigate; initialSchemeId?: string }) {
  const { kb } = useKnowledge()
  const savings = kb?.savings
  const POSB_SCHEMES = savings?.schemes ?? []
  const POSB_RATE_TABLE = savings?.rateTable ?? []
  const POSB_RATES_NOTE = savings?.note ?? ''
  const POSB_RATES_QUARTER = savings?.quarter ?? ''
  const POSB_SOURCE = savings?.source ?? { rates: '', rules: '' }

  const initial = POSB_SCHEMES.find((s) => s.id === initialSchemeId) ?? POSB_SCHEMES[0]
  const [selectedId, setSelectedId] = useState(initial?.id ?? 'sb')
  const selected = POSB_SCHEMES.find((s) => s.id === selectedId) ?? POSB_SCHEMES[0]

  return (
    <AppShell
      title="Small Savings"
      subtitle="POSB schemes · rates Oct–Dec 2026"
      onBack={() => navigate({ name: 'dashboard' })}
      navigate={navigate}
    >
      <ViewHeader kicker="Post Office Savings Bank" title="Ten schemes, sovereign returns" sub={POSB_RATES_NOTE} />

      {/* ── full rate card ── */}
      <motion.div {...fadeUp} className="mt-4">
        <Card>
          <Kicker icon={Percent}>Rate card — Q3 FY 2026-27</Kicker>
          <RateTable
            head={['Scheme', 'Rate', 'Payout']}
            rows={POSB_RATE_TABLE.map((r) => [r.scheme, r.rate, r.freq])}
            caption={`Rates for ${POSB_RATES_QUARTER} — unchanged since 1 April 2021`}
          />
        </Card>
      </motion.div>

      {/* ── scheme explorer ── */}
      <section className="mt-7" aria-label="Scheme explorer">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-[15px] font-black tracking-tight text-white">Scheme explorer</h2>
          <p className="text-[10.5px] text-slate-400">Tap a scheme — full rules, exam notes & a calculator</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {POSB_SCHEMES.map((s, i) => {
            const isSelected = s.id === selectedId
            return (
              <motion.button
                key={s.id}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: Math.min(i * 0.03, 0.2) }}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(s.id)}
                className={`min-h-[44px] rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 ${
                  isSelected
                    ? 'border-[#F5C542]/60 bg-[#F5C542]/10 shadow-[0_0_28px_-10px_rgba(245,197,66,0.5)]'
                    : 'border-white/8 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.07]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Pill tone={isSelected ? 'gold' : s.status === 'closed' ? 'red' : 'teal'}>{s.short}</Pill>
                  {s.status === 'closed' ? (
                    <span className="rounded-full bg-[#C8102E]/15 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#FDA4AF]">
                      Closed 31·03·2025
                    </span>
                  ) : isSelected ? (
                    <span className="text-[9px] font-black uppercase tracking-wider text-[#F5C542]">Selected</span>
                  ) : null}
                </div>
                <p className="mt-2.5 text-[14px] font-black leading-tight text-white">{s.name}</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-slate-400">{s.headline}</p>
                <p className="mt-3 text-lg font-black tracking-tight text-[#F5C542]">{s.rate}</p>
                <p className="mt-1.5 flex items-center gap-1.5 text-[10.5px] font-semibold text-slate-400">
                  <CalendarClock className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                  {s.tenure}
                </p>
              </motion.button>
            )
          })}
        </div>

        {/* ── detail panel ── */}
        <motion.div key={selected.id} {...fadeUp} className="mt-4">
          <Card className="border-[#F5C542]/25">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <Pill tone="gold">{selected.short}</Pill>
                <h3 className="text-lg font-black tracking-tight text-white">{selected.name}</h3>
              </div>
              <p className="text-[15px] font-black text-[#F5C542]">{selected.rate}</p>
            </div>
            <p className="mt-1.5 text-[12.5px] text-slate-300">{selected.headline}</p>

            <div className="mt-4 grid gap-x-8 sm:grid-cols-2">
              <InfoRow label="Rate" value={selected.rate} />
              <InfoRow label="Tenure" value={selected.tenure} />
              <InfoRow label="Minimum to open" value={selected.minOpen} />
              <InfoRow label="Maximum deposit" value={selected.maxDeposit} />
              <div className="sm:col-span-2">
                <InfoRow label="Who can open" value={selected.who} />
              </div>
              <div className="sm:col-span-2">
                <InfoRow label="Interest & payout" value={selected.interest} />
              </div>
              <div className="sm:col-span-2">
                <InfoRow label="Tax" value={selected.tax} />
              </div>
            </div>

            <div className="mt-4 grid gap-5 lg:grid-cols-2">
              <div>
                <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-slate-400">
                  <ListChecks className="h-3.5 w-3.5 text-[#F5C542]" /> Features
                </p>
                <ul className="mt-2 space-y-1.5">
                  {selected.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-200">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-slate-400">
                  <ScrollText className="h-3.5 w-3.5 text-[#F5C542]" /> Rules
                </p>
                <ul className="mt-2 space-y-1.5">
                  {selected.rules.map((r) => (
                    <li key={r} className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-200">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8102E]" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Note tone={goodToKnowTone(selected.goodToKnow)} text={selected.goodToKnow} />

            <SchemeCalc schemeId={selected.id} />
          </Card>
        </motion.div>
      </section>

      {/* ── common POSB rules (from the official rulebook) ── */}
      {savings?.commonRules?.length ? (
        <motion.section {...fadeUp} className="mt-8">
          <div className="mb-3 flex items-center gap-2">
            <ScrollText className="h-4 w-4 text-[#F5C542]" aria-hidden="true" />
            <h2 className="text-[15px] font-black tracking-tight text-white">Rules common to every POSB scheme</h2>
          </div>
          <Card>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {savings.commonRules.map((r) => (
                <li key={r} className="flex items-start gap-2 text-[12.5px] leading-relaxed text-slate-300">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>
          </Card>
        </motion.section>
      ) : null}

      <div className="mt-8 border-t border-white/8 pt-4">
        <p className="text-[11px] leading-relaxed text-slate-500">
          Rates: {POSB_SOURCE.rates}. Rules: {POSB_SOURCE.rules}.
        </p>
      </div>
    </AppShell>
  )
}
