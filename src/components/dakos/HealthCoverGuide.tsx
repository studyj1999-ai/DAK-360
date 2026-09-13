"use client";

import { motion } from "framer-motion";
import {
  HeartPulse, ShieldCheck, Landmark, Building2, HandCoins, Stethoscope,
  Zap, Sun, Clock3, Sparkles, Umbrella, ArrowRight, BadgeCheck, AlertTriangle,
  GraduationCap, UserCheck, ReceiptIndianRupee, ExternalLink, Lock, Layers,
  RefreshCw, FileText, Banknote, Leaf, Video, Ambulance,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import StudyExpand from "./StudyExpand";

/* Health Cover at the Postal Counter — our own infographic guide to the
 * IPPB insurance route, rebuilt around the plan shelf IPPB actually
 * offers: the Niva Bupa Super Top-Up (₹15 lakh over a deductible, from
 * ₹899 a year), Tata AIG Medicare with its 100% Restore Benefit, the
 * postal personal-accident covers and the Shramik Suraksha scheme.
 * Facts anchored to IPPB's public material; words, layout and taxonomy
 * are DAK-360's own. Not a copy of any insurer or bank page. */

const IPPB_HEALTH_URL = "https://ippbonline.bank.in/web/ippb/health-insurance";

const fade = (i: number) => ({
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, delay: i * 0.05 },
});

/* ── The plan shelf — what IPPB actually offers ── */
const PLAN_SHELF = [
  {
    icon: Zap,
    title: "Super Top-Up",
    partner: "Niva Bupa",
    tag: "₹15 lakh booster",
    gradient: "from-amber-500 to-orange-600",
    price: "from ₹899 / yr",
    line: "A ₹15 lakh umbrella that wakes up after your deductible is crossed — from ₹899 a year, GST included. Premium slabs at ₹899 / ₹1,399 / ₹1,799 move with the deductible you choose; inpatient care, day-care, pre and post-hospitalisation and organ-donor costs ride along.",
  },
  {
    icon: ShieldCheck,
    title: "Medicare",
    partner: "Tata AIG",
    tag: "family cover",
    gradient: "from-emerald-500 to-teal-600",
    price: "family floater",
    line: "Family health insurance carrying the 100% Restore Benefit — the sum insured refills itself after it is exhausted. Pre-existing diseases join cover after a 36-month wait, and claim-free years grow the cover through cumulative bonus.",
  },
  {
    icon: Umbrella,
    title: "Personal Accident",
    partner: "India Post",
    tag: "lump-sum guard",
    gradient: "from-sky-500 to-cyan-600",
    price: "₹549 / ₹749 / yr",
    line: "₹10 lakh of accident cover for ₹549 a year, or ₹15 lakh for ₹749 — a lump sum paid on accidental death or disability, bought at the postal counter itself.",
  },
  {
    icon: HandCoins,
    title: "Shramik Suraksha",
    partner: "IPPB (ASSY)",
    tag: "for gig & day workers",
    gradient: "from-rose-500 to-pink-600",
    price: "₹289 / ₹499 / yr",
    line: "Antyodaya Shramik Suraksha Yojana: ₹5 lakh of accident cover for ₹289 a year, ₹10 lakh for ₹499 — built for shramik and gig workers, enrolled through the IPPB network.",
  },
];

/* ── What the cover pays — the coverage spectrum ── */
const COVERAGE = [
  { icon: Stethoscope, name: "Inpatient care", note: "room rent, nursing, doctor fees, surgery, medicines while admitted", tint: "bg-rose-500/10 text-rose-600 dark:text-rose-300" },
  { icon: Sun, name: "Day-care procedures", note: "cataract, dialysis, chemotherapy — no 24-hour stay required", tint: "bg-amber-500/10 text-amber-600 dark:text-amber-300" },
  { icon: Clock3, name: "Pre & post hospitalisation", note: "typically ~60 days before admission, ~90 days after discharge", tint: "bg-violet-500/10 text-violet-600 dark:text-violet-300" },
  { icon: HeartPulse, name: "Organ donor costs", note: "donor screening, surgery and hospital expenses", tint: "bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-300" },
  { icon: Leaf, name: "AYUSH treatment", note: "recognised Ayurveda, Yoga, Unani, Siddha and Homeopathy care", tint: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300" },
  { icon: Ambulance, name: "Ambulance", note: "road ambulance charges to the hospital, capped by the policy", tint: "bg-sky-500/10 text-sky-600 dark:text-sky-300" },
  { icon: Video, name: "Tele-consultation", note: "doctor consults from home — the wellness layer", tint: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-300" },
  { icon: Sparkles, name: "Preventive check-ups", note: "health checks that catch trouble before it costs", tint: "bg-pink-500/10 text-pink-600 dark:text-pink-300" },
];

/* ── Why the post office route — benefit chips ── */
const WHY_CHIPS = [
  { icon: Landmark, text: "Trust of India Post — the counter that already holds your savings" },
  { icon: UserCheck, text: "Doorstep help — Dak Sevaks and counter staff assist forms and renewals" },
  { icon: HandCoins, text: "Pay premiums straight from your IPPB savings account — no separate banking" },
  { icon: ReceiptIndianRupee, text: "Tax relief — health premiums qualify under Section 80D (up to ₹25,000; ₹50,000 for senior citizens)" },
  { icon: ShieldCheck, text: "IRDAI-regulated — policies come from licensed insurers, not the post office itself" },
  { icon: Building2, text: "One counter for everything — savings, remittance and now protection" },
];

/* ── Rapid-fire exam facts ── */
const EXAM_FACTS = [
  "IPPB = India Post Payments Bank — launched September 2018, 100% Government of India owned",
  "Payments bank: accepts savings deposits but cannot lend or issue credit cards — savings cap ₹2 lakh",
  "Insurance capacity: IRDAI-registered corporate agent — partner insurers issue every policy",
  "Partner insurers on the platform: Niva Bupa, Tata AIG and Bajaj Allianz",
  "Niva Bupa Super Top-Up on IPPB: ₹15 lakh cover from ₹899 a year (GST included), over a ₹2 lakh deductible",
  "Tata AIG Medicare: 100% Restore Benefit refills the sum insured; pre-existing diseases covered after 36 months",
  "Personal accident via the postal counter: ₹10 lakh for ₹549 a year; ₹15 lakh for ₹749",
  "IRDAI 2024 reforms cap pre-existing-disease waiting at 3 years across the industry",
  "PMJJBY — ₹436 a year, ₹2 lakh life cover; PMSBY — ₹20 a year, ₹2 lakh accident cover",
  "Health premiums earn deduction under Section 80D — ₹25,000, or ₹50,000 for senior citizens",
];

export default function HealthCoverGuide() {
  return (
    <div className="space-y-2.5">
      {/* ── Hero — the one-line premise ── */}
      <Card className="overflow-hidden border-0 p-0">
        <div className="bg-gradient-to-br from-rose-500 via-fuchsia-500 to-violet-600 p-4 text-white dak-glow">
          <div className="flex items-start gap-3">
            <div className="h-11 w-11 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center flex-shrink-0 shadow-md">
              <HeartPulse className="h-6 w-6 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h2 className="text-base font-black leading-tight">Health Cover at the Postal Counter</h2>
                <span className="rounded-full bg-white/25 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider">IPPB × partner insurers</span>
              </div>
              <p className="mt-1 text-[11px] leading-4 text-white/90">
                The post office no longer carries only letters. Through India Post Payments Bank, the same
                counter sells real health cover — and this guide walks the whole shelf, price tags and all.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* ── The shelf at a glance — stat blocks ── */}
      <motion.div {...fade(1)} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { icon: ReceiptIndianRupee, big: "₹899", small: "yearly super top-up premium, GST included" },
          { icon: Layers, big: "₹15 L", small: "booster cover over a ₹2 lakh deductible" },
          { icon: Clock3, big: "36 mo", small: "pre-existing disease wait on the Medicare shelf" },
          { icon: Building2, big: "2018", small: "IPPB born — 100% Govt of India" },
        ].map((s, i) => (
          <Card key={i} className="p-2.5 text-center">
            <s.icon className="mx-auto h-4 w-4 text-primary" />
            <div className="mt-1 text-sm font-black leading-none">{s.big}</div>
            <div className="mt-1 text-[9px] leading-3 text-muted-foreground">{s.small}</div>
          </Card>
        ))}
      </motion.div>

      <motion.div {...fade(2)}>
        <Card className="border-primary/25 bg-primary/5 p-3">
          <p className="text-[11px] leading-relaxed">
            <span className="font-bold text-primary">The 30-second idea: </span>
            IPPB is a <span className="font-semibold">payments bank</span>, so it never writes insurance
            itself. It holds an IRDAI <span className="font-semibold">corporate-agent licence</span> — meaning
            its counters and app connect you to plans from partner insurers like{" "}
            <span className="font-semibold">Niva Bupa, Tata AIG and Bajaj Allianz</span>. IPPB is the bridge;
            the insurer is the promise.
          </p>
        </Card>
      </motion.div>

      {/* ── The plan shelf — what IPPB actually offers ── */}
      <motion.div {...fade(3)}>
        <div className="mb-1 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider">The plan shelf</h3>
          <span className="text-[9px] text-muted-foreground">what the counter actually sells</span>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {PLAN_SHELF.map((p) => (
            <Card key={p.title} className="dak-lift overflow-hidden p-0">
              <div className={`h-1 w-full bg-gradient-to-r ${p.gradient}`} />
              <div className="p-3">
                <div className="flex items-center gap-2">
                  <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${p.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                    <p.icon className="h-4 w-4 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold leading-tight">{p.title}</div>
                    <div className="text-[9px] text-muted-foreground">{p.partner}</div>
                  </div>
                  <Badge variant="outline" className="shrink-0 h-3.5 px-1 text-[8px] py-0 border-primary/30 text-primary">{p.tag}</Badge>
                </div>
                <p className="mt-2 text-[10px] leading-4 text-foreground/85">{p.line}</p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <Banknote className="h-3 w-3 flex-shrink-0 text-primary" />
                  <span className="text-[9px] font-bold text-primary">{p.price}</span>
                  <span className="text-[8px] text-muted-foreground">— verify today&apos;s slab at the counter</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* ── How it works — the four steps ── */}
      <motion.div {...fade(4)}>
        <Card className="p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <ArrowRight className="h-3.5 w-3.5 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">How it works — the four steps</h3>
          </div>
          <div className="relative space-y-0">
            {[
              { t: "Ask at the counter — or in the app", d: "Tell the counter staff or open the IPPB app. No separate bank visit, no agent hunting." },
              { t: "Pick a partner-insurer plan together", d: "Staff walk you through the shelf on offer that day — the spectrum below explains what each kind pays." },
              { t: "Pay the premium from your IPPB account", d: "One account handles the payment — and renewals later — through the postal network itself." },
              { t: "The insurer issues the policy", d: "Your document, claim process and cashless network all belong to the insurer. IPPB connected you; the insurer protects you." },
            ].map((step, i) => (
              <div key={i} className="flex gap-2.5">
                <div className="flex flex-col items-center">
                  <div className="grid h-5 w-5 place-items-center rounded-full dak-gradient text-[9px] font-black text-white shadow-sm">{i + 1}</div>
                  {i < 3 && <div className="my-0.5 w-px flex-1 bg-border" />}
                </div>
                <div className="pb-2.5 min-w-0">
                  <div className="text-[11px] font-bold leading-4">{step.t}</div>
                  <p className="mt-0.5 text-[10px] leading-3.5 text-muted-foreground">{step.d}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* ── What the cover pays — the coverage spectrum ── */}
      <motion.div {...fade(5)}>
        <Card className="p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <Stethoscope className="h-3.5 w-3.5 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">What the cover pays</h3>
            <Badge variant="outline" className="ml-auto h-3.5 px-1 text-[8px] py-0">the coverage spectrum</Badge>
          </div>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {COVERAGE.map((c) => (
              <div key={c.name} className="rounded-lg border border-border bg-card p-2">
                <div className={`mx-auto grid h-7 w-7 place-items-center rounded-lg ${c.tint}`}>
                  <c.icon className="h-3.5 w-3.5" />
                </div>
                <div className="mt-1.5 text-center text-[9px] font-bold leading-3">{c.name}</div>
                <p className="mt-0.5 text-center text-[8px] leading-3 text-muted-foreground">{c.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[9px] leading-3.5 text-muted-foreground">
            Exact limits — room-rent caps, ambulance ceilings, the number of covered day-care procedures —
            live in each policy&apos;s wording. The spectrum is the map; the policy document is the territory.
          </p>
        </Card>
      </motion.div>

      {/* ── The deductible picture ── */}
      <motion.div {...fade(6)}>
        <Card className="p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">The deductible picture</h3>
          </div>
          <div className="flex h-8 overflow-hidden rounded-lg border border-border text-[8px] font-bold text-white">
            <div className="flex w-[14%] items-center justify-center bg-muted-foreground/60 text-foreground/80">₹2 L</div>
            <div className="flex flex-1 items-center justify-center bg-gradient-to-r from-amber-500 to-orange-600">₹15 lakh — the booster&apos;s job</div>
          </div>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5 text-[8px] leading-3 text-muted-foreground">
            <div className="rounded bg-muted/40 p-1.5">
              <span className="font-bold text-foreground">Narrow bar: </span>the deductible — your base plan
              or your pocket pays the first ₹2 lakh of a claim.
            </div>
            <div className="rounded bg-muted/40 p-1.5">
              <span className="font-bold text-foreground">Wide bar: </span>everything beyond it is the super
              top-up&apos;s liability — ₹899 a year buys the wide bar, not the narrow one.
            </div>
          </div>
          <p className="mt-1.5 text-[9px] leading-3.5 text-muted-foreground">
            A super top-up counts every claim in the policy year toward the deductible — unlike a plain
            top-up, which measures each hospitalisation separately. Serious illness rarely sends one bill.
          </p>
        </Card>
      </motion.div>

      {/* ── Claims — the two doors ── */}
      <motion.div {...fade(7)}>
        <Card className="p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Claims — the two doors</h3>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-emerald-300/50 bg-emerald-50/50 p-2 dark:border-emerald-900 dark:bg-emerald-950/20">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">Door 1 — Cashless</span>
              </div>
              <p className="mt-1 text-[9px] leading-3.5">
                Walk into a <span className="font-semibold">network hospital</span>, show the insurer&apos;s
                e-card, and eligible bills settle directly between hospital and insurer. You sign; you do
                not pay.
              </p>
            </div>
            <div className="rounded-lg border border-sky-300/50 bg-sky-50/50 p-2 dark:border-sky-900 dark:bg-sky-950/20">
              <div className="flex items-center gap-1.5">
                <ReceiptIndianRupee className="h-3.5 w-3.5 text-sky-600" />
                <span className="text-[10px] font-bold text-sky-700 dark:text-sky-300">Door 2 — Reimbursement</span>
              </div>
              <p className="mt-1 text-[9px] leading-3.5">
                Pay at any hospital, then submit bills, discharge summary and prescriptions to the insurer
                within the claim window — the insurer repays you.
              </p>
            </div>
          </div>
          <p className="mt-1.5 text-[9px] leading-3.5 text-muted-foreground">
            Either door, the claim relationship is with the <span className="font-semibold text-foreground">insurer</span> —
            IPPB connected you; the insurer settles you.
          </p>
        </Card>
      </motion.div>

      {/* ── Why the post office route — benefit chips ── */}
      <motion.div {...fade(8)}>
        <Card className="p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <BadgeCheck className="h-3.5 w-3.5 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Why people buy it at the post office</h3>
          </div>
          <div className="space-y-1.5">
            {WHY_CHIPS.map((c, i) => (
              <div key={i} className="flex items-start gap-2 rounded-lg bg-muted/40 p-2">
                <c.icon className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary" />
                <p className="text-[10px] leading-4">{c.text}</p>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* ── Honest corner — our signature ── */}
      <motion.div {...fade(9)}>
        <Card className="border-amber-300/60 bg-amber-50/60 p-3 dark:border-amber-900 dark:bg-amber-950/20">
          <div className="mb-1.5 flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-200">Honest corner — read before you buy</h3>
          </div>
          <ul className="space-y-1.5">
            {[
              "IPPB is the bridge, not the promise — claims, network hospitals and policy wordings all belong to the partner insurer.",
              "Waiting periods are real — an initial 30-day wait is standard; the Medicare shelf covers pre-existing diseases after 36 months, and IRDAI's 2024 reforms cap PED waits at 3 years industry-wide.",
              "Restore is a refill, not a fountain — the 100% Restore Benefit typically triggers once a policy year, after the sum insured is exhausted.",
              "Premiums are age-linked and revisable — the ₹899 anchor moves with age, deductible choice and insurer revision; renewals reprice too.",
              "The plan shelf changes — partners, slabs and offers are confirmed at the counter on the day you buy. This guide is our plain-English summary for orientation — not a policy document, and it sells you nothing.",
            ].map((h, i) => (
              <li key={i} className="flex gap-1.5 text-[10px] leading-4">
                <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-amber-500" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>

      {/* ── Expanded study — tap to go deeper ── */}
      <motion.div {...fade(10)}>
        <StudyExpand
          accent="rose"
          topics={[
            {
              title: "Payments bank vs a full bank",
              blocks: [
                {
                  h: "What a payments bank may do",
                  b: "Take small savings deposits, issue debit cards, move remittances and sell third-party products like insurance and mutual funds. IPPB does all of this through 155,000+ post-office touchpoints and the Dak Sevak network.",
                },
                {
                  h: "What it may not do",
                  b: "Lend money or issue credit cards — the licence forbids it, and the per-customer savings balance is capped at ₹2 lakh. That is why the health cover on its shelf is always someone else's underwriting: a payments bank distributes protection; it cannot create it.",
                },
              ],
            },
            {
              title: "The corporate-agent licence — who promises what",
              blocks: [
                {
                  h: "The licence",
                  b: "IRDAI registers IPPB as a corporate agent — a distribution licence, not an underwriting one. IPPB can explain, solicit and service policies from its partner insurers; every policy document, claim and cashless network belongs to the insurer whose name is on it.",
                },
                {
                  h: "Why that division matters to you",
                  b: "When a claim is disputed, the conversation is with the insurer under IRDAI's protection framework — grievance redress, the insurance ombudsman and the policy wording. The counter that sold you the plan helps you navigate; it does not adjudicate.",
                },
              ],
            },
            {
              title: "Deductible math, worked out",
              blocks: [
                {
                  h: "The setup",
                  b: "You hold a ₹2 lakh base policy (or are willing to self-pay that much) and add the ₹15 lakh super top-up with a ₹2 lakh deductible at ₹899 a year, GST included.",
                },
                {
                  h: "A ₹9 lakh hospital bill lands",
                  b: "The first ₹2 lakh is consumed by the base plan or your pocket — the deductible. The super top-up wakes up beyond it and carries the remaining ₹7 lakh. Total exposure handled: ₹9 lakh, for a booster premium smaller than one family dinner.",
                },
                {
                  h: "Why super beats plain",
                  b: "A plain top-up measures each hospitalisation against the deductible separately; a super top-up sums every claim in the year. Two ₹1.2 lakh admissions would defeat a plain top-up's ₹2 lakh threshold — the super top-up pays on the second, because the year's total crossed the line.",
                },
              ],
            },
            {
              title: "Tax: Section 80D",
              blocks: [
                {
                  h: "The deduction",
                  b: "Health premiums paid by any mode other than cash earn a deduction under Section 80D — up to ₹25,000 for self and family, plus ₹25,000 more for parents, which rises to ₹50,000 when the parents are senior citizens.",
                },
                {
                  h: "The fine print worth knowing",
                  b: "Preventive health check-ups count within the overall limit (up to ₹5,000). Paying from the IPPB account keeps the trail clean for the tax claim — and for auto-renewal, which is how most policies quietly lapse-proof themselves.",
                },
              ],
            },
          ]}
        />
      </motion.div>

      {/* ── Exam corner — rapid-fire facts ── */}
      <motion.div {...fade(11)}>
        <Card className="border-violet-300/60 bg-violet-50/50 p-3 dark:border-violet-900 dark:bg-violet-950/20">
          <div className="mb-2 flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5 text-violet-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-violet-800 dark:text-violet-200">Exam corner — rapid-fire facts</h3>
            <Badge variant="outline" className="ml-auto h-3.5 px-1 text-[8px] py-0 border-violet-400/50 text-violet-600 dark:text-violet-300">10 one-liners</Badge>
          </div>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {EXAM_FACTS.map((f, i) => (
              <div key={i} className="flex items-start gap-1.5 rounded-md border border-violet-200/60 bg-card p-1.5 dark:border-violet-900/60">
                <span className="grid h-3.5 w-3.5 flex-shrink-0 place-items-center rounded-full bg-violet-500/15 text-[8px] font-black text-violet-600 dark:text-violet-300">{i + 1}</span>
                <p className="text-[9px] leading-3.5">{f}</p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[9px] text-muted-foreground">
            Practice these inside Virtual Counter — IPPB questions are now in the queue.
          </p>
        </Card>
      </motion.div>

      {/* ── Beyond health — one strip for the social-security trio ── */}
      <motion.div {...fade(12)}>
        <Card className="p-3">
          <div className="mb-1.5 flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Beyond health — the same counter, three safety nets</h3>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { name: "PMJJBY", line: "₹436 / year", note: "₹2 lakh life cover", tint: "from-sky-500 to-blue-600" },
              { name: "PMSBY", line: "₹20 / year", note: "₹2 lakh accident cover", tint: "from-emerald-500 to-teal-600" },
              { name: "APY", line: "Pension", note: "guaranteed pension for unorganised workers", tint: "from-amber-500 to-orange-600" },
            ].map((s, i) => (
              <div key={i} className="overflow-hidden rounded-lg border border-border bg-muted/30">
                <div className={`h-1 w-full bg-gradient-to-r ${s.tint}`} />
                <div className="p-2 text-center">
                  <div className="text-[10px] font-black">{s.name}</div>
                  <div className="mt-0.5 text-[9px] font-bold text-primary">{s.line}</div>
                  <div className="mt-0.5 text-[8px] leading-3 text-muted-foreground">{s.note}</div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-1.5 text-[9px] leading-3.5 text-muted-foreground">
            Government social-security schemes — life and accident protection and pension — enrolled through
            the same IPPB network. Health cover is the newest reason the counter matters.
          </p>
        </Card>
      </motion.div>

      {/* ── Footer — verify line ── */}
      <motion.div {...fade(13)} className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 p-2">
        <p className="min-w-0 text-[9px] leading-3.5 text-muted-foreground">
          Our own summary for orientation — plans, premiums and wordings change, so verify current
          options at an IPPB counter before deciding.
        </p>
        <Button size="sm" variant="outline" className="h-7 shrink-0 text-[10px]" onClick={() => window.open(IPPB_HEALTH_URL, "_blank", "noopener,noreferrer")}>
          IPPB health page <ExternalLink className="ml-1 h-2.5 w-2.5" />
        </Button>
      </motion.div>
    </div>
  );
}
