"use client";

import { motion } from "framer-motion";
import {
  Timer, Zap, BadgeCheck, Clock3, MapPin, ReceiptIndianRupee, FileText, Package,
  ArrowRight, AlertTriangle, GraduationCap, ExternalLink, Sun, Banknote,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import StudyExpand from "./StudyExpand";

/* The 24/48 Clock — our own infographic briefing on India Post's time-definite
 * Speed Post tiers (launched 17 March 2026; retail tariffs re-notified with
 * effect from 1 August 2026 vide S.O. 4241(E)). Written in DAK-360's own
 * words: gradient hero, stat blocks, tier cards, price ladder, honest
 * corner, exam corner. Not a copy of any India Post page. */

const PORTAL_URL = "https://www.indiapost.gov.in";

const fade = (i: number) => ({
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, delay: i * 0.05 },
});

/* ── The six metro cities on the guarantee map (PIB order) ── */
const METROS = ["New Delhi", "Mumbai", "Bengaluru", "Chennai", "Kolkata", "Hyderabad"];

/* ── The three premium tiers ── */
const TIERS = [
  {
    icon: Zap,
    title: "24 Speed Post",
    tag: "D+1 documents",
    gradient: "from-red-500 to-orange-500",
    line: "Book before the 4 PM cut-off and your documents are delivered the next day — metro to metro, every pin code of the six cities, Sundays included.",
    why: "The urgent-must-be-there-tomorrow letter: agreements, results, tenders. The clock is the product.",
  },
  {
    icon: Package,
    title: "24 Speed Post Parcel",
    tag: "D+1 goods",
    gradient: "from-amber-500 to-yellow-500",
    line: "The same next-day promise carrying goods instead of paper — opened at ₹200 for a 500 g parcel and revised downward in May 2026. Slabs move; the promise does not.",
    why: "Spare parts, samples, medicines with short shelves — anything where a day saved is money saved.",
  },
  {
    icon: Clock3,
    title: "48 Speed Post",
    tag: "D+2 promise",
    gradient: "from-orange-500 to-amber-600",
    line: "The two-day guarantee on the same corridors — a cheaper clock for mail that matters but does not scream.",
    why: "Two mornings instead of one, at a lower slab. Choose it when tomorrow-evening is still on time.",
  },
];

/* ── Retail price ladder (w.e.f. 1 August 2026, S.O. 4241(E), GST extra) ── */
const PRICE_LADDER = [
  { service: "24 Speed Post", weight: "up to 50 g", price: "₹38 local · ₹94 inter-metro" },
  { service: "24 Speed Post", weight: "51–500 g", price: "₹140–186" },
  { service: "48 Speed Post", weight: "up to 50 g", price: "₹61 — one price, any distance" },
  { service: "48 Speed Post", weight: "51–250 g", price: "₹77–100" },
  { service: "24 Speed Post Parcel", weight: "500 g → heavy", price: "opened ₹200–990 · cut May 2026" },
];

/* ── Rapid-fire exam facts ── */
const EXAM_FACTS = [
  "24/48 Speed Post launched 17 March 2026 — announced by Minister Jyotiraditya M. Scindia",
  "Six metros on the guarantee map: New Delhi, Mumbai, Bengaluru, Chennai, Kolkata, Hyderabad",
  "24 Speed Post = D+1; 48 Speed Post = D+2 — metro to metro, all pin codes of the six cities",
  "Booking cut-off for the guarantee: 4 PM at identified Post Offices",
  "Missed D+1 → full postage refund, claimed online within 7 days",
  "Retail anchors: 24 Speed Post ₹38 local / ₹94 inter-metro up to 50 g; 48 Speed Post ₹61 flat",
  "Document = paper-like, 500 g or less, within 420 × 297 × 24 mm — first-ever definition, July 2026",
  "Tariffs w.e.f. 1 August 2026 vide S.O. 4241(E); the premium tiers deliver on Sundays in the metros",
];

export default function DeliveryClockGuide() {
  return (
    <div className="space-y-2.5">
      {/* ── Hero — the premise ── */}
      <Card className="overflow-hidden border-0 p-0">
        <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 p-4 text-white dak-glow">
          <div className="flex items-start gap-3">
            <div className="h-11 w-11 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center flex-shrink-0 shadow-md">
              <Timer className="h-6 w-6 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h2 className="text-base font-black leading-tight">The 24/48 Clock</h2>
                <span className="rounded-full bg-white/25 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider">Guaranteed Speed Post</span>
              </div>
              <p className="mt-1 text-[11px] leading-4 text-white/90">
                For the first time, India Post has put a clock on Speed Post. Book by the cut-off and
                the delivery date becomes a promise — and a late parcel owes you your postage back.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* ── The clock at a glance — stat blocks ── */}
      <motion.div {...fade(1)} className="grid grid-cols-3 gap-2">
        {[
          { icon: MapPin, big: "6", small: "metro cities on the guarantee map" },
          { icon: Zap, big: "D+1", small: "next-day promise, metro to metro" },
          { icon: Clock3, big: "4 PM", small: "booking cut-off that starts the clock" },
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
            on <span className="font-semibold">17 March 2026</span> the Department of Posts launched three
            premium tiers — <span className="font-semibold">24 Speed Post</span>,{" "}
            <span className="font-semibold">24 Speed Post Parcel</span> and{" "}
            <span className="font-semibold">48 Speed Post</span>. They are the first domestic services
            whose delivery date is <span className="font-semibold">guaranteed</span>, backed by a{" "}
            <span className="font-semibold">money-back promise</span> — not the indicative norms classic
            Speed Post has always carried.
          </p>
        </Card>
      </motion.div>

      {/* ── The three tiers ── */}
      <motion.div {...fade(3)}>
        <div className="mb-1 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider">The three clocks you can buy</h3>
          <span className="text-[9px] text-muted-foreground">what each tier actually promises</span>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {TIERS.map((t) => (
            <Card key={t.title} className="dak-lift p-3">
              <div className="flex items-center gap-2">
                <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${t.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                  <t.icon className="h-4 w-4 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-tight">{t.title}</div>
                  <Badge variant="outline" className="mt-0.5 h-3.5 px-1 text-[8px] py-0">{t.tag}</Badge>
                </div>
              </div>
              <p className="mt-2 text-[10px] leading-4 text-foreground/85">{t.line}</p>
              <p className="mt-1.5 border-l-2 border-primary/30 pl-1.5 text-[9px] leading-3.5 text-muted-foreground">
                <span className="font-semibold text-foreground">Pick it for: </span>{t.why}
              </p>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* ── The guarantee map — six metro chips ── */}
      <motion.div {...fade(4)}>
        <Card className="p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Where the guarantee lives</h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {METROS.map((m) => (
              <span key={m} className="rounded-full border border-primary/30 bg-primary/5 px-2 py-0.5 text-[10px] font-semibold text-primary">
                {m}
              </span>
            ))}
          </div>
          <p className="mt-2 text-[9px] leading-3.5 text-muted-foreground">
            Delivery reaches <span className="font-semibold text-foreground">every pin code of these six cities</span> —
            but the promise runs on <span className="font-semibold text-foreground">metro-to-metro corridors</span> only.
            From the metros outward, classic Speed Post windows hold: local about a day, same state 1–2 days,
            the rest of the country 2–4 days — connectivity decides. The Barcode Scan tool shows each
            family&apos;s honest window.
          </p>
        </Card>
      </motion.div>

      {/* ── The price ladder ── */}
      <motion.div {...fade(5)}>
        <Card className="p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <ReceiptIndianRupee className="h-3.5 w-3.5 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">The retail price ladder</h3>
            <Badge variant="outline" className="ml-auto h-3.5 px-1 text-[8px] py-0">w.e.f. 1 Aug 2026</Badge>
          </div>
          <div className="space-y-1">
            {PRICE_LADDER.map((p, i) => (
              <div key={i} className="flex items-center gap-2 rounded-lg bg-muted/40 p-1.5">
                <span className="min-w-0 flex-1 truncate text-[10px] font-bold">{p.service}</span>
                <span className="shrink-0 text-[9px] text-muted-foreground">{p.weight}</span>
                <span className="shrink-0 rounded bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold text-primary">{p.price}</span>
              </div>
            ))}
          </div>
          <p className="mt-1.5 text-[9px] leading-3.5 text-muted-foreground">
            Notified vide <span className="font-semibold text-foreground">S.O. 4241(E)</span> with effect from
            1 August 2026, GST extra. The 24 Speed Post Parcel slab was cut in May 2026 — slab tables move
            with Gazette orders, so read the day&apos;s counter chart before quoting.
          </p>
        </Card>
      </motion.div>

      {/* ── Document or parcel — the first-ever definition ── */}
      <motion.div {...fade(6)}>
        <Card className="p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Document or parcel — now written down</h3>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-sky-300/50 bg-sky-50/50 p-2 dark:border-sky-900 dark:bg-sky-950/20">
              <div className="text-[10px] font-bold text-sky-700 dark:text-sky-300">Takes the document lane</div>
              <p className="mt-1 text-[9px] leading-3.5">
                Paper-like, <span className="font-semibold">500 g or lighter</span>, no bigger than{" "}
                <span className="font-semibold">420 × 297 × 24 mm</span>. Government documents, Rakhi envelopes,
                greeting cards and similar packets up to 500 g — as long as no goods hide inside.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-300/50 bg-emerald-50/50 p-2 dark:border-emerald-900 dark:bg-emerald-950/20">
              <div className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">Takes the parcel lane</div>
              <p className="mt-1 text-[9px] leading-3.5">
                Anything <span className="font-semibold">heavier than 500 g</span>, anything beyond the document
                size, or anything containing goods — samples, merchandise, presents with weight. Parcel slabs
                and parcel rules apply.
              </p>
            </div>
          </div>
          <p className="mt-1.5 text-[9px] leading-3.5 text-muted-foreground">
            In July 2026 the Department notified, for the first time in its history, what counts as a document
            and what counts as a parcel — settling a question counters had answered by instinct for 170 years.
            Effective 1 August 2026.
          </p>
        </Card>
      </motion.div>

      {/* ── The money-back promise ── */}
      <motion.div {...fade(7)}>
        <Card className="border-emerald-300/50 bg-emerald-50/50 p-3 dark:border-emerald-900 dark:bg-emerald-950/20">
          <div className="mb-1.5 flex items-center gap-1.5">
            <Banknote className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-200">The money-back promise</h3>
          </div>
          <p className="text-[10px] leading-4">
            Miss the D+1 clock and the <span className="font-bold">full postage comes back</span> — a claim filed{" "}
            <span className="font-bold">online within 7 days</span>. Until these tiers arrived, a late Speed Post
            article owed you an apology; now it owes you money. Keep the booking receipt — the article number is
            the claim&apos;s key. The premium clocks also run on <span className="font-bold">Sundays</span> in the
            six metros, while classic norms count working days.
          </p>
          <div className="mt-1.5 flex items-start gap-1.5 rounded-md bg-card/70 p-1.5">
            <Sun className="mt-0.5 h-3 w-3 flex-shrink-0 text-amber-500" />
            <p className="text-[9px] leading-3.5 text-muted-foreground">
              Sunday delivery, six metros, premium tiers only — a first for India Post domestic mail.
            </p>
          </div>
        </Card>
      </motion.div>

      {/* ── Expanded study — tap to go deeper ── */}
      <motion.div {...fade(8)}>
        <StudyExpand
          accent="amber"
          topics={[
            {
              title: "How a delivery date becomes a promise",
              blocks: [
                {
                  h: "The cut-off is the contract",
                  b: "The clock does not start when you decide to post — it starts at the 4 PM booking cut-off at an identified Post Office. Book at 3:50 PM and tomorrow is yours; book at 4:10 PM and the next working day owns the promise. The cut-off exists because metro sorting and dispatch flights are scheduled to the minute.",
                },
                {
                  h: "The metro corridor machine",
                  b: "Bookings from the six cities funnel into metro sorting hubs, ride overnight air or dedicated surface legs between them, and land for next-day or second-day delivery across every pin code of the destination metro — Sundays included, because the premium tiers count calendar days, not working days.",
                },
                {
                  h: "When the promise breaks",
                  b: "A missed D+1 or D+2 date triggers the money-back claim: file online within 7 days, quoting the article number on your booking receipt. The refund covers the postage — the premium you paid for the clock — and it is claimed by the sender.",
                },
              ],
            },
            {
              title: "Reading the price ladder like a clerk",
              blocks: [
                {
                  h: "Two anchors, one ladder",
                  b: "24 Speed Post opens at ₹38 local and ₹94 inter-metro up to 50 g — distance decides the first rung. 48 Speed Post posts one price, ₹61, for any distance up to 50 g — the cheaper clock trades a day for a flat rate. Above 50 g, slab tables take over and the numbers climb by weight.",
                },
                {
                  h: "The GST and Gazette discipline",
                  b: "Every quoted slab excludes GST, which is added at booking. The ladder itself moves only by Gazette order — the current one notified vide S.O. 4241(E) with effect from 1 August 2026, after the May 2026 parcel-slab cut. A clerk quotes from the day's counter chart, never from memory.",
                },
                {
                  h: "Document or parcel — the first test",
                  b: "The July 2026 definition decides the lane before any rate is quoted: paper-like, 500 g or lighter, within 420 × 297 × 24 mm takes the document slabs; anything heavier, bigger or carrying goods takes parcel slabs. Misreading the lane is the classic pricing mistake — and a classic exam question.",
                },
              ],
            },
            {
              title: "Beyond the six metros",
              blocks: [
                {
                  h: "Where the guarantee ends",
                  b: "Book Delhi to Guwahati and the 24/48 clocks do not apply — the guarantee is metro-to-metro only. What applies instead are the classic Speed Post norms: about a day within the same city, 1–2 days within the state, 2–4 days across the country, with connectivity always holding the final word.",
                },
                {
                  h: "How to quote honestly",
                  b: "Outside the six metros, give a window, not a date — and say which one you are giving. Inside the metros, ask what time it is: before 4 PM the promise is real, after it the next working day starts the clock. Honest quoting is the habit the exam tests and customers remember.",
                },
              ],
            },
          ]}
        />
      </motion.div>

      {/* ── Honest corner ── */}
      <motion.div {...fade(9)}>
        <Card className="border-amber-300/60 bg-amber-50/60 p-3 dark:border-amber-900 dark:bg-amber-950/20">
          <div className="mb-1.5 flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-200">Honest corner — before you promise a date</h3>
          </div>
          <ul className="space-y-1.5">
            {[
              "The guarantee is metro-to-metro, booked by 4 PM at identified offices — outside the six cities, delivery dates stay indicative.",
              "D+1 counts from the booked day's cut-off: a 5 PM booking starts on the next working day's clock.",
              "Parcel slabs were reduced in May 2026 and re-notified with effect from 1 August 2026 — always quote from the day's counter chart.",
              "Retail slabs above exclude GST, which is added at booking.",
              "This is our plain-English briefing, not the tariff order — the Gazette notification and the counter are the final word.",
            ].map((h, i) => (
              <li key={i} className="flex gap-1.5 text-[10px] leading-4">
                <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-amber-500" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>

      {/* ── Exam corner ── */}
      <motion.div {...fade(10)}>
        <Card className="border-violet-300/60 bg-violet-50/50 p-3 dark:border-violet-900 dark:bg-violet-950/20">
          <div className="mb-2 flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-violet-800 dark:text-violet-200">Exam corner — rapid-fire facts</h3>
            <Badge variant="outline" className="ml-auto h-3.5 px-1 text-[8px] py-0 border-violet-400/50 dark:border-violet-700 text-violet-600 dark:text-violet-300">8 one-liners</Badge>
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
            Drill these in the Academy exam practice — 24/48 Speed Post facts are postal-exam regulars.
          </p>
        </Card>
      </motion.div>

      {/* ── Footer — verify line ── */}
      <motion.div {...fade(11)} className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 p-2">
        <p className="min-w-0 text-[9px] leading-3.5 text-muted-foreground">
          Our own summary for orientation — tariffs and corridors change by Gazette order, so verify
          today&apos;s chart at the counter or on the India Post portal before booking.
        </p>
        <Button size="sm" variant="outline" className="h-7 shrink-0 text-[10px]" onClick={() => window.open(PORTAL_URL, "_blank", "noopener,noreferrer")}>
          India Post portal <ExternalLink className="ml-1 h-2.5 w-2.5" />
        </Button>
      </motion.div>
    </div>
  );
}
