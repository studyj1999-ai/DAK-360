"use client";

import { motion } from "framer-motion";
import {
  HeartPulse, ShieldCheck, Landmark, Building2, HandCoins, Stethoscope,
  Zap, Sun, Clock3, Sparkles, Umbrella, ArrowRight, BadgeCheck, AlertTriangle,
  GraduationCap, UserCheck, ReceiptIndianRupee, ExternalLink, Lock,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/* Health Cover at the Postal Counter — our own infographic guide to the
 * IPPB insurance route. Written in DAK-360's own words, our own visual
 * language: gradient hero, stat blocks, stepper, icon tiles, honest
 * corner, exam corner. Not a copy of any insurer or bank page. */

const IPPB_URL = "https://ippbonline.bank.in/web/ippb/insurance";

const fade = (i: number) => ({
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, delay: i * 0.05 },
});

/* ── The six protection layers — our taxonomy, our words ── */
const LAYERS = [
  {
    icon: Stethoscope,
    title: "Hospital Shield",
    tag: "Hospitalisation",
    gradient: "from-rose-500 to-red-500",
    line: "The core promise — room rent, nursing, doctor fees, surgery and medicines while admitted.",
    why: "One admission can cost months of income. This layer exists so a hospital bill never becomes a family debt.",
  },
  {
    icon: Zap,
    title: "The Booster",
    tag: "Super Top-Up",
    gradient: "from-amber-500 to-orange-500",
    line: "A big extra cover that wakes up only after your deductible amount is crossed — e.g. ₹15 lakh over a ₹5 lakh threshold.",
    why: "The cheapest rupee of cover you can buy. Pair a small base plan with a booster for serious illnesses.",
  },
  {
    icon: Sun,
    title: "Day-Care & Modern",
    tag: "No 24-hour stay",
    gradient: "from-sky-500 to-blue-500",
    line: "Cataract, dialysis, chemotherapy sessions and other procedures that no longer need an overnight admission.",
    why: "Modern medicine finishes many treatments in hours — a good plan pays for those hours, not just overnight stays.",
  },
  {
    icon: Clock3,
    title: "Around the Stay",
    tag: "Pre & Post",
    gradient: "from-violet-500 to-purple-500",
    line: "Tests and consultations before admission (typically ~60 days) and recovery after discharge (typically ~90 days).",
    why: "Real treatment starts before the hospital gate and continues after it. Ambulance and organ-donor costs ride here too.",
  },
  {
    icon: Sparkles,
    title: "Wellness Layer",
    tag: "Everyday health",
    gradient: "from-emerald-500 to-teal-500",
    line: "Tele-consultation with a doctor from home, health check-ups and preventive care add-ons.",
    why: "Cover that keeps you out of the hospital is worth more than cover that only meets you inside it.",
  },
  {
    icon: Umbrella,
    title: "Accident Guard",
    tag: "Personal Accident",
    gradient: "from-fuchsia-500 to-pink-500",
    line: "Fixed protection of ₹10–₹15 lakh against accidental death or disability, at a low yearly premium.",
    why: "An accident changes a family's income overnight. This guard pays a lump sum exactly when that happens.",
  },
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
  "It is a payments bank — it can accept savings deposits but cannot lend or issue credit cards",
  "Payments-bank savings balance cap: ₹2 lakh per customer (raised in 2023)",
  "Insurance model: IPPB acts as an IRDAI-registered Corporate Agent — partner insurers issue the policies",
  "Partner insurers seen on the platform include Bajaj Allianz, Niva Bupa and Tata AIG",
  "PMJJBY — ₹436 a year, ₹2 lakh life cover (entry age 18–50)",
  "PMSBY — ₹20 a year, ₹2 lakh accident cover (₹1 lakh for partial disability)",
  "Health premiums earn deduction under Section 80D of the Income Tax Act",
];

export default function HealthCoverGuide() {
  return (
    <div className="space-y-2.5">
      {/* ── Hero — the one-line premise ── */}
      <Card className="overflow-hidden border-0 p-0">
        <div className="bg-gradient-to-br from-rose-500 via-red-500 to-orange-500 p-4 text-white dak-glow">
          <div className="flex items-start gap-3">
            <div className="h-11 w-11 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center flex-shrink-0 shadow-md">
              <HeartPulse className="h-6 w-6 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h2 className="text-base font-black leading-tight">Health Cover at the Postal Counter</h2>
                <span className="rounded-full bg-white/25 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider">IPPB route</span>
              </div>
              <p className="mt-1 text-[11px] leading-4 text-white/90">
                The post office no longer carries only letters. Through India Post Payments Bank, the
                same counter is a doorway to health insurance — and this guide shows the whole route.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* ── The 30-second idea — stat blocks ── */}
      <motion.div {...fade(1)} className="grid grid-cols-3 gap-2">
        {[
          { icon: Building2, big: "2018", small: "IPPB born — 100% Govt of India" },
          { icon: BadgeCheck, big: "Agent", small: "IRDAI-licensed corporate agent — not an insurer" },
          { icon: Landmark, big: "1.5 L+", small: "post offices as reach points" },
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
            its counters and app connect you to plans from partner insurers like Bajaj Allianz, Niva Bupa
            and Tata AIG. IPPB is the bridge; the insurer is the promise.
          </p>
        </Card>
      </motion.div>

      {/* ── How it works — 4-step stepper ── */}
      <motion.div {...fade(3)}>
        <Card className="p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <ArrowRight className="h-3.5 w-3.5 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">How it works — the four steps</h3>
          </div>
          <div className="relative space-y-0">
            {[
              { t: "Ask at the counter — or in the app", d: "Tell the counter staff or open the IPPB app. No separate bank visit, no agent hunting." },
              { t: "Pick a partner-insurer plan together", d: "Staff walk you through what is on offer that day — the layers below explain what each kind does." },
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

      {/* ── The six protection layers — icon tiles ── */}
      <motion.div {...fade(4)}>
        <div className="mb-1 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider">The six protection layers</h3>
          <span className="text-[9px] text-muted-foreground">what each kind of cover actually does</span>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {LAYERS.map((l) => (
            <Card key={l.title} className="dak-lift p-3">
              <div className="flex items-center gap-2">
                <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${l.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                  <l.icon className="h-4 w-4 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-tight">{l.title}</div>
                  <Badge variant="outline" className="mt-0.5 h-3.5 px-1 text-[8px] py-0">{l.tag}</Badge>
                </div>
              </div>
              <p className="mt-2 text-[10px] leading-4 text-foreground/85">{l.line}</p>
              <p className="mt-1.5 border-l-2 border-primary/30 pl-1.5 text-[9px] leading-3.5 text-muted-foreground">
                <span className="font-semibold text-foreground">Why it matters: </span>{l.why}
              </p>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* ── Why the post office route — benefit chips ── */}
      <motion.div {...fade(5)}>
        <Card className="p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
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
      <motion.div {...fade(6)}>
        <Card className="border-amber-300/60 bg-amber-50/60 p-3 dark:border-amber-900 dark:bg-amber-950/20">
          <div className="mb-1.5 flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-200">Honest corner — read before you buy</h3>
          </div>
          <ul className="space-y-1.5">
            {[
              "IPPB is the bridge, not the promise — claims, network hospitals and policy wordings all belong to the partner insurer.",
              "Waiting periods apply — pre-existing conditions commonly wait 2–4 years before cover begins. Early buying is wise buying.",
              "The deductible decides the price — a booster plan only pays after the threshold is crossed, so keep a base plan under it.",
              "Plans and premiums on offer can change — confirm today's options and the exact wording at the counter before paying.",
              "This guide is our plain-English summary for orientation — it is not a policy document and sells you nothing.",
            ].map((h, i) => (
              <li key={i} className="flex gap-1.5 text-[10px] leading-4">
                <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-amber-500" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>

      {/* ── Exam corner — rapid-fire facts ── */}
      <motion.div {...fade(7)}>
        <Card className="border-violet-300/60 bg-violet-50/50 p-3 dark:border-violet-900 dark:bg-violet-950/20">
          <div className="mb-2 flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5 text-violet-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-violet-800 dark:text-violet-200">Exam corner — rapid-fire facts</h3>
            <Badge variant="outline" className="ml-auto h-3.5 px-1 text-[8px] py-0 border-violet-400/50 text-violet-600 dark:text-violet-300">8 one-liners</Badge>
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
      <motion.div {...fade(8)}>
        <Card className="p-3">
          <div className="mb-1.5 flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Beyond health — the same counter, three safety nets</h3>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { name: "PMJJBY", line: "₹436 / year", note: "₹2 lakh life cover" },
              { name: "PMSBY", line: "₹20 / year", note: "₹2 lakh accident cover" },
              { name: "APY", line: "Pension", note: "Guaranteed pension for unorganised workers" },
            ].map((s, i) => (
              <div key={i} className="rounded-lg border border-border bg-muted/30 p-2 text-center">
                <div className="text-[10px] font-black">{s.name}</div>
                <div className="mt-0.5 text-[9px] font-bold text-primary">{s.line}</div>
                <div className="mt-0.5 text-[8px] leading-3 text-muted-foreground">{s.note}</div>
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
      <motion.div {...fade(9)} className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 p-2">
        <p className="min-w-0 text-[9px] leading-3.5 text-muted-foreground">
          Our own summary for orientation — plans, premiums and wordings change, so verify current
          options at an IPPB counter before deciding.
        </p>
        <Button size="sm" variant="outline" className="h-7 shrink-0 text-[10px]" onClick={() => window.open(IPPB_URL, "_blank", "noopener,noreferrer")}>
          IPPB portal <ExternalLink className="ml-1 h-2.5 w-2.5" />
        </Button>
      </motion.div>
    </div>
  );
}
