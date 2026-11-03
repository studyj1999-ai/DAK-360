'use client'

/* DAK 360 — Rates & Bookings view
   Domestic tariff · Speed Post · Parcels · VAS & remittance · International ·
   interactive postage / parcel / VAS calculators. All figures come from the
   verified backend knowledge brain (src/server/knowledge, served by
   /api/knowledge; rates updated 3 Nov 2026). */

import { useState, type ComponentType } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BadgePercent,
  BookOpen,
  Calculator,
  Check,
  Globe,
  GraduationCap,
  HeartHandshake,
  Info,
  Mail,
  MailOpen,
  MapPin,
  Newspaper,
  Package,
  Percent,
  Ruler,
  Scale,
  ScrollText,
  Send,
  ShieldCheck,
  Sparkles,
  Stamp,
  Timer,
  Truck,
  TriangleAlert,
  Zap,
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useKnowledge } from '@/components/dak/KnowledgeProvider'
import type { ParcelZone, SpeedZone } from '@/lib/knowledge'
import {
  bookPostage,
  codFee,
  inr,
  insuranceFee,
  letterPostage,
  parcelRate,
  speedPostDoc,
} from '@/lib/calcs'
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

/* ── shared class strings (navy design system) ── */

const LABEL_CLS = 'text-[11px] font-bold uppercase tracking-wider text-slate-400'
const INPUT_CLS =
  'h-11 border-white/15 bg-white/[0.06] text-[13.5px] font-semibold text-slate-100 placeholder:text-slate-500 focus-visible:border-[#F5C542]/60 focus-visible:ring-[#F5C542]/25'
const SELECT_TRIGGER_CLS =
  'h-11 w-full border-white/15 bg-white/[0.06] text-[13.5px] font-semibold text-slate-100 hover:bg-white/[0.09] focus-visible:ring-[#F5C542]/25'
const SELECT_CONTENT_CLS = 'border-white/15 bg-[#0B1B3F] text-slate-100'
const SELECT_ITEM_CLS = 'text-[13px] font-semibold focus:bg-white/10 focus:text-white'

/* ── tab plumbing ── */

const RATE_TABS = ['domestic', 'speed', 'parcel', 'vas', 'intl', 'calculators'] as const
type RateTab = (typeof RATE_TABS)[number]

const TAB_LABELS: Record<RateTab, string> = {
  domestic: 'Domestic',
  speed: 'Speed Post',
  parcel: 'Parcel',
  vas: 'VAS & Remittance',
  intl: 'International',
  calculators: 'Calculators',
}

const PARCEL_ZONE_KEYS: ParcelZone[] = ['local', 'withinState', 'zoneMetro', 'otherStates']

const DOMESTIC_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  letters: Mail,
  'letter-card': MailOpen,
  postcard: Stamp,
  'book-post': BookOpen,
  'periodical-post': Newspaper,
  'blind-literature': HeartHandshake,
  newspapers: Newspaper,
  'gyan-post': GraduationCap,
}

/* ═══ 1. DOMESTIC — first-class mail & printed matter ═══ */

function DomesticTab() {
  const { kb } = useKnowledge()
  if (!kb) return null
  const DOMESTIC_TARIFF = kb.rates.domesticTariff
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {DOMESTIC_TARIFF.map((t, i) => {
        const Icon = DOMESTIC_ICONS[t.id] ?? Mail
        return (
          <motion.div key={t.id} {...fadeUp} transition={{ ...fadeUp.transition, delay: Math.min(i * 0.04, 0.24) }}>
            <Card className="h-full">
              <Kicker icon={Icon}>{t.item}</Kicker>
              <RateTable head={['Slab', 'Rate']} rows={t.rows.map((r) => [r.label, r.rate])} dense />
              {t.note && <p className="mt-2.5 text-[11.5px] leading-relaxed text-slate-400">{t.note}</p>}
            </Card>
          </motion.div>
        )
      })}
    </div>
  )
}

/* ═══ 2. SPEED POST — documents (effective 1 Oct 2025) ═══ */

function SpeedTab() {
  const { kb } = useKnowledge()
  if (!kb) return null
  const SPEED_POST_DOCS = kb.rates.speedPostDocs
  const SPEED_DOC_ZONES = kb.rates.speedDocZones
  const SPEED_POST_FACTS = kb.rates.speedPostFacts
  const SPEED_2448 = kb.rates.speed2448
  return (
    <div className="space-y-4">
      <motion.div {...fadeUp}>
        <Card>
          <Kicker icon={Zap}>Speed Post — document tariff</Kicker>
          <RateTable
            head={['Weight', ...SPEED_DOC_ZONES.map((z) => z.label)]}
            rows={SPEED_POST_DOCS.map((s) => [s.weight, ...SPEED_DOC_ZONES.map((z) => `₹${s.rates[z.id]}`)])}
            caption="Effective 1 October 2025 · GST extra"
            dense
          />
          <p className="mt-2.5 text-[11.5px] leading-relaxed text-slate-400">
            Documents heavier than 500 g travel as Speed Post Parcel — see the Parcel tab for the 01.08.2026 parcel
            tariff.
          </p>
        </Card>
      </motion.div>

      <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.05 }}>
        <Card>
          <Kicker icon={Info}>Facts, facilities & discounts</Kicker>
          <div className="mt-3">
            <InfoRow label="Effective" value={SPEED_POST_FACTS.effective} />
            <InfoRow label="Notification" value={SPEED_POST_FACTS.gazette} />
            <InfoRow label="Last revised before this" value={SPEED_POST_FACTS.lastRevisedBefore} />
            <InfoRow label="Max document weight" value={SPEED_POST_FACTS.maxDocumentWeight} />
          </div>

          <div className="mt-4 grid gap-5 md:grid-cols-2">
            <div>
              <p className="text-[11px] font-black uppercase tracking-wider text-slate-400">Features</p>
              <ul className="mt-2 space-y-1.5">
                {SPEED_POST_FACTS.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-200">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-wider text-slate-400">Discounts</p>
              <ul className="mt-2 space-y-2">
                {SPEED_POST_FACTS.discounts.map((d) => (
                  <li
                    key={d}
                    className="flex items-center gap-2.5 rounded-lg border border-[#F5C542]/25 bg-[#F5C542]/10 px-3.5 py-2.5 text-[12px] font-bold text-[#F5C542]"
                  >
                    <BadgePercent className="h-4 w-4 shrink-0" />
                    {d}
                  </li>
                ))}
                {SPEED_POST_FACTS.walkInDiscounts.map((w) => (
                  <li
                    key={w.daily}
                    className="flex items-center gap-2.5 rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-2.5 text-[12px] font-bold text-emerald-300"
                  >
                    <BadgePercent className="h-4 w-4 shrink-0" />
                    {w.daily} → {w.discount}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
            <p className="text-[11px] font-black uppercase tracking-wider text-slate-400">Compensation</p>
            <ul className="mt-2 space-y-1.5">
              {SPEED_POST_FACTS.compensation.map((c) => (
                <li key={c} className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-200">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <RateTable
            head={['Value-added service', 'Fee']}
            rows={SPEED_POST_FACTS.vas.map((v) => [v.name, v.fee])}
            caption="Speed Post VAS fees"
            dense
          />
        </Card>
      </motion.div>

      {/* ── 24/48 Speed Post (from 1 Aug 2026) ── */}
      <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.07 }}>
        <Card className="border-[#38BDF8]/25">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Kicker icon={Zap}>24/48 Speed Post — time-definite premium tier</Kicker>
            <Pill tone="teal">effective {SPEED_2448.effective}</Pill>
          </div>
          <p className="mt-2.5 text-[12.5px] leading-relaxed text-slate-300">
            Next-day (24) or 48-hour delivery with a money-back guarantee — currently in{' '}
            <span className="font-bold text-white">{SPEED_2448.cities.join(', ')}</span>. Regular retail Speed Post
            document rates above are unchanged; this is an additional premium tier.
          </p>
          <RateTable
            head={['Service', 'Customer', 'Notified rates (GST extra)']}
            rows={SPEED_2448.products.map((p) => [
              p.name,
              'Retail',
              `${p.retail} — ${p.retailSlabs.join('; ')}`,
            ])}
            caption="Notified ranges by weight and destination"
            dense
          />
          <p className="mt-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">Contractual</p>
          <ul className="mt-1.5 space-y-1.5">
            {SPEED_2448.products.map((p) => (
              <li key={p.id} className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-200">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                {p.name} (contractual): {p.contractual}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[11px] font-black uppercase tracking-wider text-slate-400">Document definition (first-ever notified)</p>
          <ul className="mt-1.5 space-y-1.5">
            {SPEED_2448.documentDefinition.map((d) => (
              <li key={d} className="flex items-start gap-2 text-[11.5px] leading-relaxed text-slate-300">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                {d}
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>
    </div>
  )
}

/* ═══ 3. PARCEL — zonal tariff (effective 1 Aug 2026) ═══ */

function ParcelTab() {
  const { kb } = useKnowledge()

  const [tableId, setTableId] = useState('ipp-retail')

  if (!kb) return null
  const PARCEL_TABLES = kb.rates.parcelTables
  const PARCEL_ZONES = kb.rates.parcelZones
  const PARCEL_ZONE_LABELS = kb.rates.parcelZoneLabels
  const LAST_MILE = kb.rates.lastMile
  const PARCEL_DISCOUNTS = kb.rates.parcelDiscounts
  const PARCEL_WALKIN = kb.rates.parcelWalkinDiscounts
  const PARCEL_STANDARDS = kb.rates.parcelServiceStandards
  const PARCEL_RULES = kb.rates.parcelRules
  const PARCEL_REGULATIONS = kb.rates.parcelRegulations
  const table = PARCEL_TABLES.find((t) => t.id === tableId) ?? PARCEL_TABLES[0]

  return (
    <div className="space-y-4">
      <motion.div {...fadeUp}>
        <Card>
          <Kicker icon={MapPin}>Zones — how your parcel is priced</Kicker>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {PARCEL_ZONES.map((z) => (
              <div key={z.zone} className="rounded-xl border border-white/8 bg-white/[0.03] p-3.5">
                <p className="text-[12.5px] font-black text-[#F5C542]">{z.zone}</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-slate-300">{z.areas}</p>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.04 }}>
        <Card>
          <Kicker icon={Package}>Parcel tariff — {table.name}</Kicker>
          <p className="mt-1.5 text-[12px] text-slate-300">{table.who}</p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose parcel tariff table">
            {PARCEL_TABLES.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={t.id === tableId}
                onClick={() => setTableId(t.id)}
                className={`min-h-[44px] rounded-full border px-4 text-[11.5px] font-bold transition-colors ${
                  t.id === tableId
                    ? 'border-[#F5C542] bg-[#F5C542] text-[#061029] shadow-md'
                    : 'border-white/12 bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
          <RateTable
            head={['Weight', ...PARCEL_ZONE_KEYS.map((z) => PARCEL_ZONE_LABELS[z])]}
            rows={[
              ...table.slabs.map((s) => [s.weight, ...PARCEL_ZONE_KEYS.map((z) => `₹${s.rates[z]}`)]),
              ['Each additional kg', ...PARCEL_ZONE_KEYS.map((z) => `₹${table.addlPerKg[z]}`)],
            ]}
            caption="Effective 01.08.2026 (S.O. 4241(E) dated 31.07.2026) · GST extra"
            dense
          />
        </Card>
      </motion.div>

      <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.06 }}>
        <Card>
          <Kicker icon={Timer}>{PARCEL_STANDARDS.title}</Kicker>
          <RateTable
            head={['Success indicator', 'Average time taken']}
            rows={PARCEL_STANDARDS.rows.map((r) => [r.category, r.time])}
            caption="Official product pages — indiapost.gov.in · 'Local' explained below"
            dense
          />
          <p className="mt-2.5 text-[11.5px] leading-relaxed text-slate-400">{PARCEL_STANDARDS.branchOfficeNote}</p>
          <p className="mt-4 text-[11px] font-black uppercase tracking-wider text-slate-400">“Local” means</p>
          <ul className="mt-2 space-y-1.5">
            {PARCEL_STANDARDS.localMeans.map((l) => (
              <li key={l} className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-300">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                {l}
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>

      <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.08 }}>
        <Card>
          <Kicker icon={Truck}>{LAST_MILE.name}</Kicker>
          <p className="mt-2.5 text-[12.5px] leading-relaxed text-slate-300">{LAST_MILE.intro}</p>
          <RateTable
            head={['Weight', 'At delivery office', 'At parcel hub / PPC']}
            rows={LAST_MILE.slabs.map((s) => [s.weight, `₹${s.deliveryOffice}`, `₹${s.hub}`])}
            caption="Last-mile delivery fee · effective 01.08.2026"
            dense
          />
          <ul className="mt-3 space-y-1.5">
            {LAST_MILE.rules.map((r) => (
              <li key={r} className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-200">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                {r}
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>

      <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.12 }}>
        <Card>
          <Kicker icon={Percent}>{PARCEL_DISCOUNTS.title}</Kicker>
          <RateTable
            head={['Monthly revenue', 'Credit facility', 'Advance deposit']}
            rows={PARCEL_DISCOUNTS.rows.map((r) => [r.monthly, r.credit, r.advance])}
            dense
          />
          <p className="mt-2.5 text-[11.5px] leading-relaxed text-slate-400">{PARCEL_DISCOUNTS.note}</p>

          <p className="mt-5 text-[11px] font-black uppercase tracking-wider text-slate-400">{PARCEL_WALKIN.title}</p>
          <RateTable
            head={['Daily revenue', 'Discount for Speed Post']}
            rows={PARCEL_WALKIN.rows.map((r) => [r.daily, r.discount])}
            dense
          />
          <p className="mt-2.5 text-[11.5px] leading-relaxed text-slate-400">{PARCEL_WALKIN.note}</p>
        </Card>
      </motion.div>

      <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.16 }}>
        <Card>
          <Kicker icon={ScrollText}>How the new structure works</Kicker>
          <ul className="mt-3 space-y-2">
            {PARCEL_RULES.map((r) => (
              <li key={r} className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-slate-200">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5C542]" />
                {r}
              </li>
            ))}
          </ul>

          <p className="mt-5 text-[11px] font-black uppercase tracking-wider text-slate-400">
            Parcel regulations — Post Office Regulations, 2024
          </p>
          <ul className="mt-2 space-y-2">
            {PARCEL_REGULATIONS.map((r) => (
              <li key={r} className="flex items-start gap-2.5 text-[12px] leading-relaxed text-slate-300">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                {r}
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>
    </div>
  )
}

/* ═══ 4. VAS & remittance ═══ */

function VasTab() {
  const { kb } = useKnowledge()
  if (!kb) return null
  const VAS_DOMESTIC = kb.rates.vasDomestic
  const REMITTANCE = kb.rates.remittance
  return (
    <div className="space-y-4">
      <motion.div {...fadeUp}>
        <Card>
          <Kicker icon={Sparkles}>Value-added service fees — domestic</Kicker>
          <RateTable
            head={['Product', 'Value-added service fees']}
            rows={VAS_DOMESTIC.map((v) => [v.product, v.fee])}
            dense
          />
          <p className="mt-2.5 text-[11.5px] leading-relaxed text-slate-400">
            Registration is mandatory for India Post Parcel (Retail) and is bundled into the agreed price for
            contractual customers.
          </p>
        </Card>
      </motion.div>

      <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.05 }}>
        <Card>
          <Kicker icon={Send}>Money remittance</Kicker>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {REMITTANCE.map((r) => (
              <div key={r.name} className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[13.5px] font-black text-white">{r.name}</p>
                  <Pill tone="gold">{r.max}</Pill>
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-slate-300">{r.how}</p>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  )
}

/* ═══ 5. INTERNATIONAL ═══ */

function IntlTab() {
  const { kb } = useKnowledge()
  if (!kb) return null
  const INTERNATIONAL = kb.rates.international
  return (
    <div className="space-y-4">
      <motion.div {...fadeUp}>
        <Card>
          <Kicker icon={Globe}>International mail</Kicker>
          <div className="mx-auto mt-3 max-w-[260px]">
            <StatTile
              value={String(INTERNATIONAL.destinations)}
              label="Destinations"
              note="Every country on the India Post network"
            />
          </div>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-slate-400">
                <Scale className="h-3.5 w-3.5 text-[#F5C542]" /> Weight limits
              </p>
              <ul className="mt-2 space-y-1.5">
                {INTERNATIONAL.weightLimits.map((w) => (
                  <li key={w} className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-200">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5C542]" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-slate-400">
                <Ruler className="h-3.5 w-3.5 text-[#F5C542]" /> Size limits
              </p>
              <ul className="mt-2 space-y-1.5">
                {INTERNATIONAL.sizeLimits.map((w) => (
                  <li key={w} className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-200">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5C542]" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      </motion.div>

      <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.05 }}>
        <Card>
          <Kicker icon={ShieldCheck}>Fees & compensation</Kicker>
          <RateTable
            head={['Product', 'Fees']}
            rows={INTERNATIONAL.fees.map((f) => [f.product, f.fee])}
            caption="Registration & optional service fees"
            dense
          />
          <p className="mt-4 text-[11px] font-black uppercase tracking-wider text-slate-400">Compensation</p>
          <ul className="mt-2 space-y-1.5">
            {INTERNATIONAL.compensation.map((c) => (
              <li key={c} className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-200">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-3.5 text-[12px] leading-relaxed text-slate-300">{INTERNATIONAL.note}</p>
          <div className="mt-3">
            <SourceLink
              label="Official postage calculator"
              href="https://www.indiapost.gov.in/calculate-postage"
            />
          </div>
        </Card>
      </motion.div>
    </div>
  )
}

/* ═══ 6. CALCULATORS ═══ */

const POSTAGE_PRODUCTS = [
  { id: 'letter', label: 'Letter' },
  { id: 'book', label: 'Book Post' },
  { id: 'speed', label: 'Speed Post — document' },
] as const
type PostageProductId = (typeof POSTAGE_PRODUCTS)[number]['id']

function ResultStrip({ label, value }: { label: string; value: string }) {
  return (
    <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-[#F5C542]/30 bg-[#F5C542]/10 px-4 py-3.5">
      <span className="text-[11px] font-black uppercase tracking-wider text-slate-300">{label}</span>
      <span className="text-3xl font-black tracking-tight text-[#F5C542]">{value}</span>
    </div>
  )
}

function WarnBox({ text }: { text: string }) {
  return (
    <div className="mt-4 flex gap-3 rounded-xl border border-[#C8102E]/45 bg-[#C8102E]/15 p-3.5" role="alert">
      <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#FDA4AF]" />
      <p className="text-[12.5px] leading-relaxed text-[#FDA4AF]">{text}</p>
    </div>
  )
}

function CalculatorsTab({ navigate }: { navigate: Navigate }) {
  const { kb } = useKnowledge()
  /* postage: letter / book post / speed post document */
  const [productId, setProductId] = useState<PostageProductId>('letter')
  const [weightG, setWeightG] = useState('100')
  const [speedZone, setSpeedZone] = useState<SpeedZone>('upto200')

  /* parcel */
  const [parcelTableId, setParcelTableId] = useState('ipp-retail')
  const [parcelZone, setParcelZone] = useState<ParcelZone>('withinState')
  const [parcelWeightG, setParcelWeightG] = useState('1000')

  /* VAS fees */
  const [insuredValue, setInsuredValue] = useState('1000')
  const [codAmount, setCodAmount] = useState('1500')

  const SPEED_DOC_ZONES = kb?.rates.speedDocZones ?? []
  const SPEED_POST_DOCS = kb?.rates.speedPostDocs ?? []
  const PARCEL_TABLES = kb?.rates.parcelTables ?? []
  const PARCEL_ZONE_LABELS = kb?.rates.parcelZoneLabels ?? ({} as Record<ParcelZone, string>)

  const weight = Number(weightG) || 0
  const productLabel = POSTAGE_PRODUCTS.find((p) => p.id === productId)?.label ?? 'Letter'
  const postage =
    productId === 'letter'
      ? letterPostage(weight)
      : productId === 'book'
        ? bookPostage(weight)
        : speedPostDoc(SPEED_POST_DOCS, weight, speedZone)
  const postageOverLimit = weight > 0 && postage < 0

  const parcelWeight = Number(parcelWeightG) || 0
  const parcelTotal = parcelRate(PARCEL_TABLES, parcelTableId, parcelWeight, parcelZone)
  const parcelOverLimit = parcelWeight > 0 && parcelTotal < 0

  const insured = Number(insuredValue) || 0
  const cod = Number(codAmount) || 0

  return (
    <div className="space-y-4">
      {/* ── postage calculator ── */}
      <motion.div {...fadeUp}>
        <Card>
          <Kicker icon={Mail}>Postage calculator — letters, book post & Speed Post</Kicker>
          <div className="mt-3 grid gap-3.5 sm:grid-cols-2">
            <div>
              <Label htmlFor="rate-product" className={LABEL_CLS}>
                Product
              </Label>
              <Select value={productId} onValueChange={(v) => setProductId(v as PostageProductId)}>
                <SelectTrigger id="rate-product" className={`${SELECT_TRIGGER_CLS} mt-1.5`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className={SELECT_CONTENT_CLS}>
                  {POSTAGE_PRODUCTS.map((p) => (
                    <SelectItem key={p.id} value={p.id} className={SELECT_ITEM_CLS}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="rate-weight" className={LABEL_CLS}>
                Weight (grams)
              </Label>
              <Input
                id="rate-weight"
                type="number"
                inputMode="numeric"
                min={1}
                value={weightG}
                onChange={(e) => setWeightG(e.target.value)}
                placeholder="e.g. 250"
                className={`${INPUT_CLS} mt-1.5`}
              />
            </div>
            {productId === 'speed' && (
              <div className="sm:col-span-2">
                <Label htmlFor="rate-zone" className={LABEL_CLS}>
                  Speed Post zone (distance between booking and delivery city)
                </Label>
                <Select value={speedZone} onValueChange={(v) => setSpeedZone(v as SpeedZone)}>
                  <SelectTrigger id="rate-zone" className={`${SELECT_TRIGGER_CLS} mt-1.5`}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className={SELECT_CONTENT_CLS}>
                    {SPEED_DOC_ZONES.map((z) => (
                      <SelectItem key={z.id} value={z.id} className={SELECT_ITEM_CLS}>
                        {z.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          {weight > 0 && !postageOverLimit && <ResultStrip label={`${productLabel} · ${weightG} g`} value={inr(postage)} />}
          {postageOverLimit && (
            <WarnBox text="Over the 500 g limit — a letter and a Speed Post document cannot exceed 500 g. Book it as a parcel product (India Post Parcel or Speed Post Parcel) instead — see the parcel calculator below." />
          )}
          <p className="mt-2 text-[11px] text-slate-500">GST extra where applicable · slab fractions round up.</p>
        </Card>
      </motion.div>

      {/* ── parcel calculator ── */}
      <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.05 }}>
        <Card>
          <Kicker icon={Package}>Parcel calculator</Kicker>
          <div className="mt-3 grid gap-3.5 sm:grid-cols-3">
            <div>
              <Label htmlFor="parcel-table" className={LABEL_CLS}>
                Tariff table
              </Label>
              <Select value={parcelTableId} onValueChange={setParcelTableId}>
                <SelectTrigger id="parcel-table" className={`${SELECT_TRIGGER_CLS} mt-1.5`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className={SELECT_CONTENT_CLS}>
                  {PARCEL_TABLES.map((t) => (
                    <SelectItem key={t.id} value={t.id} className={SELECT_ITEM_CLS}>
                      {t.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="parcel-zone" className={LABEL_CLS}>
                Zone
              </Label>
              <Select value={parcelZone} onValueChange={(v) => setParcelZone(v as ParcelZone)}>
                <SelectTrigger id="parcel-zone" className={`${SELECT_TRIGGER_CLS} mt-1.5`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className={SELECT_CONTENT_CLS}>
                  {PARCEL_ZONE_KEYS.map((z) => (
                    <SelectItem key={z} value={z} className={SELECT_ITEM_CLS}>
                      {PARCEL_ZONE_LABELS[z]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="parcel-weight" className={LABEL_CLS}>
                Weight (grams · up to 20,000)
              </Label>
              <Input
                id="parcel-weight"
                type="number"
                inputMode="numeric"
                min={1}
                max={20000}
                value={parcelWeightG}
                onChange={(e) => setParcelWeightG(e.target.value)}
                placeholder="e.g. 1500"
                className={`${INPUT_CLS} mt-1.5`}
              />
            </div>
          </div>

          {parcelWeight > 0 && !parcelOverLimit && (
            <ResultStrip label={`Parcel postage · ${parcelWeightG} g`} value={inr(parcelTotal)} />
          )}
          {parcelOverLimit && (
            <WarnBox text="Over 20 kg — counter parcel booking caps at 20 kg. Heavier or bulky shipments are handled through the parcel hub / PPC, not the retail counter." />
          )}
          <p className="mt-2 text-[11px] text-slate-500">
            Slab rate for the weight band; beyond 5 kg the 5-kg slab plus each-additional-kg steps apply · GST extra.
          </p>
        </Card>
      </motion.div>

      {/* ── VAS mini-calculators ── */}
      <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }}>
        <Card>
          <Kicker icon={ShieldCheck}>Value-added fees — insurance & COD</Kicker>
          <div className="mt-3 grid gap-3.5 sm:grid-cols-2">
            <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
              <p className="text-[13px] font-bold text-white">Insurance fee</p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                ₹10 up to ₹200 declared value, then ₹6 for every additional ₹100 (or part).
              </p>
              <Label htmlFor="ins-value" className={`${LABEL_CLS} mt-3`}>
                Declared value (₹)
              </Label>
              <Input
                id="ins-value"
                type="number"
                inputMode="decimal"
                min={0}
                value={insuredValue}
                onChange={(e) => setInsuredValue(e.target.value)}
                className={`${INPUT_CLS} mt-1.5`}
              />
              <p className="mt-3 text-2xl font-black tracking-tight text-[#F5C542]">
                {insured > 0 ? inr(insuranceFee(insured)) : '—'}
              </p>
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">Insurance fee</p>
            </div>
            <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
              <p className="text-[13px] font-bold text-white">Cash on Delivery fee</p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                1.6% of the COD amount, minimum ₹10 — collected with postage, remitted via eMO.
              </p>
              <Label htmlFor="cod-amount" className={`${LABEL_CLS} mt-3`}>
                COD amount (₹)
              </Label>
              <Input
                id="cod-amount"
                type="number"
                inputMode="decimal"
                min={0}
                value={codAmount}
                onChange={(e) => setCodAmount(e.target.value)}
                className={`${INPUT_CLS} mt-1.5`}
              />
              <p className="mt-3 text-2xl font-black tracking-tight text-[#F5C542]">{cod > 0 ? inr(codFee(cod)) : '—'}</p>
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">COD fee</p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* ── pointer to savings calculators ── */}
      <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.14 }}>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3.5">
          <p className="text-[12.5px] text-slate-300">
            Small-savings calculators — TD, NSC, KVP, MIS, SCSS, PPF, SSA, RD — live in the Savings view.
          </p>
          <button
            type="button"
            onClick={() => navigate({ name: 'savings' })}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#F5C542]/40 bg-[#F5C542]/10 px-4 text-[12px] font-bold text-[#F5C542] transition-colors hover:bg-[#F5C542]/20"
          >
            Open Small Savings <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </div>
  )
}

/* ═══ view ═══ */

export default function RatesView({ navigate, initialTab }: { navigate: Navigate; initialTab?: string }) {
  const { kb } = useKnowledge()

  const [tab, setTab] = useState<RateTab>(
    RATE_TABS.includes(initialTab as RateTab) ? (initialTab as RateTab) : 'domestic',
  )

  return (
    <AppShell
      title="Rates & Bookings"
      subtitle="The verified rate book · updated Nov 2026"
      onBack={() => navigate({ name: 'dashboard' })}
      navigate={navigate}
    >
      <ViewHeader
        kicker="Rate book"
        title="Every current rate, one place"
        sub={`Verified from official sources — India Post tariff page, Gazette notifications and the PIB. Updated ${kb?.rates.updatedAt ?? 'latest check'}.`}
      />

      <Tabs value={tab} onValueChange={(t) => setTab(t as RateTab)} className="mt-5">
        <div className="sticky top-14 z-30 -mx-4 overflow-x-auto border-b border-white/5 bg-[#061029]/90 px-4 py-2 backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6">
          <TabsList className="h-auto w-max gap-1.5 bg-transparent p-0">
            {RATE_TABS.map((t) => (
              <TabsTrigger
                key={t}
                value={t}
                className="h-11 flex-none rounded-lg border border-white/10 bg-white/[0.05] px-4 text-[12.5px] font-bold text-slate-300 data-[state=inactive]:hover:bg-white/10 data-[state=active]:border-[#F5C542] data-[state=active]:bg-[#F5C542] data-[state=active]:text-[#061029] data-[state=active]:shadow-md dark:data-[state=active]:border-[#F5C542] dark:data-[state=active]:bg-[#F5C542] dark:data-[state=active]:text-[#061029]"
              >
                {TAB_LABELS[t]}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="domestic" className="mt-4">
          <DomesticTab />
        </TabsContent>
        <TabsContent value="speed" className="mt-4">
          <SpeedTab />
        </TabsContent>
        <TabsContent value="parcel" className="mt-4">
          <ParcelTab />
        </TabsContent>
        <TabsContent value="vas" className="mt-4">
          <VasTab />
        </TabsContent>
        <TabsContent value="intl" className="mt-4">
          <IntlTab />
        </TabsContent>
        <TabsContent value="calculators" className="mt-4">
          <CalculatorsTab navigate={navigate} />
        </TabsContent>
      </Tabs>

      <div className="mt-8 border-t border-white/8 pt-4">
        <p className="mb-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
          Sources — verified {kb?.rates.updatedAt ?? ''}
        </p>
        <div className="flex flex-wrap gap-2">
          {(kb?.rates.sources ?? []).map((src) => (
            <SourceLink key={src.href} label={src.label} href={src.href} />
          ))}
        </div>
      </div>
    </AppShell>
  )
}
