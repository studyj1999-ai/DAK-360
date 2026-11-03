'use client'

/* DAK 360 — India Post Payments Bank (IPPB) complete guide (task 2-c) */

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Building2,
  Check,
  ChevronDown,
  CircleCheck,
  Clock,
  Fingerprint,
  Info,
  Landmark,
  Link2,
  MessageSquare,
  Phone,
  PhoneCall,
  QrCode,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Truck,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AppShell } from '@/components/dak/AppShell'
import {
  Card,
  InfoRow,
  Kicker,
  Pill,
  SourceLink,
  StatTile,
  ViewHeader,
  fadeUp,
} from '@/components/dak/ui/bits'
import type { Navigate } from '@/components/dak/types'
import { useKnowledge } from '@/components/dak/KnowledgeProvider'
import type { IppbAccount } from '@/lib/knowledge'

/* ── service icon mapping (by data `icon` key) ── */
const SERVICE_ICONS: Record<string, LucideIcon> = {
  fingerprint: Fingerprint,
  send: Send,
  qr: QrCode,
  landmark: Landmark,
  shield: ShieldCheck,
  link: Link2,
}

/* ── app channel icon mapping (by index/name) ── */
const APP_ICONS: LucideIcon[] = [Smartphone, QrCode, PhoneCall, MessageSquare, Phone]

const TAG_TONE: Record<IppbAccount['tag'], 'gold' | 'violet' | 'teal'> = {
  core: 'gold',
  premium: 'violet',
  special: 'teal',
}

const ACCOUNT_TABS: { value: IppbAccount['tag']; label: string }[] = [
  { value: 'core', label: 'Core' },
  { value: 'premium', label: 'Premium' },
  { value: 'special', label: 'Special' },
]

function SectionLabel({ children }: { children: string }) {
  return (
    <h4 className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#F5C542]">{children}</h4>
  )
}

/* ── expandable account card ── */
function AccountCard({ account }: { account: IppbAccount }) {
  const [open, setOpen] = useState(false)
  const detailId = `${account.id}-detail`
  return (
    <div className="flex flex-col rounded-2xl border border-white/8 bg-white/[0.04]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={detailId}
        className="flex w-full flex-col gap-2 rounded-2xl p-5 text-left transition-colors hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542]"
      >
        <span className="flex items-start justify-between gap-3">
          <span className="text-[14.5px] font-bold leading-snug text-white">{account.name}</span>
          <Pill tone={TAG_TONE[account.tag]}>{account.tag}</Pill>
        </span>
        <span className="text-[12px] leading-relaxed text-slate-300">{account.headline}</span>
        <span className="line-clamp-2 text-[12px] font-semibold leading-snug text-[#F5C542]">
          {account.interest}
        </span>
        <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
          {open ? 'Hide details' : 'View details'}
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          />
        </span>
      </button>
      {open && (
        <motion.div
          id={detailId}
          {...fadeUp}
          className="border-t border-white/8 px-5 pb-5 pt-3"
        >
          <InfoRow label="Eligibility" value={account.eligibility} />
          <InfoRow label="Opening" value={account.opening} />
          <InfoRow label="Renewal" value={account.renewal} />
          <InfoRow label="Min. balance" value={account.minBalance} />
          <InfoRow label="Max. balance" value={account.maxEod} />
          <InfoRow label="Interest" value={account.interest} />
          <div className="mt-3">
            <SectionLabel>Highlights</SectionLabel>
            <ul className="mt-2 space-y-1.5">
              {account.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C542]" />
                  <span className="text-[12px] leading-relaxed text-slate-300">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default function IppbView({ navigate }: { navigate: Navigate }) {
  const { kb } = useKnowledge()

  /* the app shell only renders workspaces once the knowledge brain is ready */
  if (!kb) return null

  const IPPB_ABOUT = kb.ippb.about
  const IPPB_ACCOUNTS = kb.ippb.accounts
  const IPPB_APP = kb.ippb.apps
  const IPPB_CHARGES_NOTE = kb.ippb.chargesNote
  const IPPB_DOORSTEP = kb.ippb.doorstep
  const IPPB_EXAM_FACTS = kb.ippb.examFacts
  const IPPB_MILESTONES = kb.ippb.milestones
  const IPPB_SERVICES = kb.ippb.services
  return (
    <AppShell
      title="IPPB"
      subtitle="India Post Payments Bank · complete guide"
      onBack={() => navigate({ name: 'dashboard' })}
      navigate={navigate}
    >
      <div className="flex flex-col gap-5">
        <ViewHeader
          kicker="Payments bank"
          title="India Post Payments Bank"
          sub="Aapka Bank, Aapke Dwaar — accounts, doorstep banking, digital services and charges, all in one place."
        />

        {/* ── hero: about the bank ── */}
        <motion.section {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.05 }}>
          <Card>
            <Kicker icon={Building2}>About the bank</Kicker>
            <h2 className="mt-3 text-xl font-black tracking-tight text-white">{IPPB_ABOUT.name}</h2>
            <p className="mt-1 text-[13px] font-semibold italic text-[#F5C542]">
              {IPPB_ABOUT.tagline}
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-slate-300">{IPPB_ABOUT.setup}</p>
            <p className="mt-2.5 text-[13px] leading-relaxed text-slate-300">{IPPB_ABOUT.model}</p>
            <div className="mt-4 border-t border-white/8 pt-1.5">
              <InfoRow label="MD &amp; CEO" value={IPPB_ABOUT.ceo} />
              <InfoRow label="Phone banking" value={IPPB_ABOUT.contact.phone} />
              <InfoRow label="Email" value={IPPB_ABOUT.contact.email} />
              <InfoRow label="Unauthorised txn helpline" value={IPPB_ABOUT.contact.unauthorizedTxn} />
            </div>
          </Card>
        </motion.section>

        {/* ── milestones ── */}
        <motion.section {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }}>
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[15px] font-black tracking-tight text-white">Milestones</h2>
            <p className="text-[11px] text-slate-400">as on {IPPB_MILESTONES.asOn}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {IPPB_MILESTONES.items.map((m) => (
              <StatTile key={m.label} value={m.value} label={m.label} note={m.note} />
            ))}
          </div>
        </motion.section>

        {/* ── foundation day ── */}
        <motion.section {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.12 }}>
          <Card className="border-[#F5C542]/25 bg-[#F5C542]/[0.05]">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <Kicker icon={Sparkles}>Foundation Day 2026</Kicker>
              <Pill tone="gold">01.09.2026</Pill>
            </div>
            <p className="mt-2.5 text-[13px] leading-relaxed text-slate-200">
              {IPPB_MILESTONES.foundationDay}
            </p>
          </Card>
        </motion.section>

        {/* ── accounts ── */}
        <motion.section {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.14 }}>
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[15px] font-black tracking-tight text-white">Accounts</h2>
            <p className="text-[11px] text-slate-400">
              Savings family + current accounts · ₹2 lakh payments-bank cap
            </p>
          </div>
          <Tabs defaultValue="core">
            <TabsList className="h-auto w-full gap-1 rounded-xl border border-white/8 bg-white/[0.04] p-1 sm:w-fit">
              {ACCOUNT_TABS.map((t) => (
                <TabsTrigger
                  key={t.value}
                  value={t.value}
                  className="min-h-[40px] px-4 text-[12px] font-bold text-slate-300 data-[state=active]:bg-[#F5C542] data-[state=active]:text-[#061029] data-[state=active]:shadow-none"
                >
                  {t.label} ({IPPB_ACCOUNTS.filter((a) => a.tag === t.value).length})
                </TabsTrigger>
              ))}
            </TabsList>
            {ACCOUNT_TABS.map((t) => (
              <TabsContent
                key={t.value}
                value={t.value}
                className="mt-4 grid gap-4 sm:grid-cols-2"
              >
                {IPPB_ACCOUNTS.filter((a) => a.tag === t.value).map((a) => (
                  <AccountCard key={a.id} account={a} />
                ))}
              </TabsContent>
            ))}
          </Tabs>
        </motion.section>

        {/* ── doorstep banking ── */}
        <motion.section {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.16 }}>
          <Card>
            <Kicker icon={Truck}>The postman brings the bank</Kicker>
            <h2 className="mt-3 text-[16px] font-black tracking-tight text-white">
              {IPPB_DOORSTEP.headline}
            </h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">
              {IPPB_DOORSTEP.intro}
            </p>
            <div className="mt-3 flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-3.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C542]" />
              <p className="text-[12.5px] leading-relaxed text-slate-300">{IPPB_DOORSTEP.slots}</p>
            </div>
            <div className="mt-2.5 flex items-start gap-3 rounded-xl border border-emerald-400/25 bg-emerald-400/10 p-3.5">
              <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <p className="text-[12.5px] leading-relaxed text-emerald-100">
                <span className="font-black text-emerald-300">NIL</span>
                {IPPB_DOORSTEP.charges.replace(/^NIL/, '')}
              </p>
            </div>
            <p className="mt-4 text-[10.5px] font-bold uppercase tracking-[0.18em] text-slate-400">
              What the postman can do
            </p>
            <ul className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
              {IPPB_DOORSTEP.services.map((s) => (
                <li
                  key={s.name}
                  className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.03] p-3"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <div>
                    <p className="text-[12.5px] font-bold text-white">{s.name}</p>
                    <p className="mt-0.5 text-[11.5px] leading-snug text-slate-400">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </motion.section>

        {/* ── digital services grid ── */}
        <motion.section {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.18 }}>
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[15px] font-black tracking-tight text-white">Digital services</h2>
            <p className="text-[11px] text-slate-400">AePS, remittances, payments, DBT &amp; more</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {IPPB_SERVICES.map((s, i) => {
              const Icon = SERVICE_ICONS[s.icon] ?? Landmark
              return (
                <motion.div
                  key={s.id}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: Math.min(0.18 + i * 0.04, 0.45) }}
                  className="h-full"
                >
                  <Card className="h-full">
                    <div className="flex items-center gap-3">
                      <span
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#F5C542]/15"
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5 text-[#F5C542]" />
                      </span>
                      <h3 className="text-[14px] font-bold leading-snug text-white">{s.name}</h3>
                    </div>
                    <p className="mt-3 text-[12.5px] leading-relaxed text-slate-300">{s.what}</p>
                    <ul className="mt-3 space-y-1.5">
                      {s.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <span
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#F5C542]"
                            aria-hidden="true"
                          />
                          <span className="text-[12px] leading-relaxed text-slate-400">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.section>

        {/* ── apps strip ── */}
        <motion.section {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.2 }}>
          <Card>
            <Kicker icon={Smartphone}>Apps &amp; access channels</Kicker>
            <ul className="mt-3.5 divide-y divide-white/5">
              {IPPB_APP.map((a, i) => {
                const Icon = APP_ICONS[i] ?? Smartphone
                return (
                  <li key={a.name} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C542]" />
                    <p className="text-[12.5px] leading-relaxed text-slate-300">
                      <span className="font-bold text-white">{a.name} — </span>
                      {a.detail}
                    </p>
                  </li>
                )
              })}
            </ul>
          </Card>
        </motion.section>

        {/* ── exam facts ── */}
        <motion.section {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.22 }}>
          <Card className="border-[#F5C542]/25 bg-[#F5C542]/[0.06]">
            <Kicker icon={Target}>Exam focus — remember these</Kicker>
            <ol className="mt-3.5 space-y-2.5">
              {IPPB_EXAM_FACTS.map((f, i) => (
                <li key={f} className="flex items-start gap-3">
                  <span
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-[#F5C542]/30 bg-[#F5C542]/10 text-[10.5px] font-black text-[#F5C542]"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <p className="text-[12.5px] leading-relaxed text-slate-200">{f}</p>
                </li>
              ))}
            </ol>
          </Card>
        </motion.section>

        {/* ── charges note + source ── */}
        <motion.section {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.24 }}>
          <Card>
            <Kicker icon={Info}>Rates &amp; charges</Kicker>
            <p className="mt-2.5 text-[12px] leading-relaxed text-slate-400">
              {IPPB_CHARGES_NOTE}
            </p>
            <div className="mt-3">
              <SourceLink
                label="ippbonline.bank.in"
                href="https://ippbonline.bank.in/web/ippb/rates-and-charges"
              />
            </div>
          </Card>
        </motion.section>

        {/* ── cross-links ── */}
        <motion.section
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.26 }}
          className="flex flex-wrap gap-3"
        >
          <button
            type="button"
            onClick={() => navigate({ name: 'products', category: 'financial' })}
            className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-[12.5px] font-bold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            <Wallet className="h-4 w-4 text-[#F5C542]" />
            Banking products in the catalogue
          </button>
          <button
            type="button"
            onClick={() => navigate({ name: 'feed' })}
            className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-[12.5px] font-bold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            <Sparkles className="h-4 w-4 text-[#F5C542]" />
            Related official updates
          </button>
        </motion.section>
      </div>
    </AppShell>
  )
}
