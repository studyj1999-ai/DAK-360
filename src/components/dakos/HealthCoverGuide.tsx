"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeartPulse, ShieldCheck, Landmark, Building2, HandCoins, Stethoscope,
  Zap, Sun, Clock3, Sparkles, Umbrella, ArrowRight, BadgeCheck, AlertTriangle,
  GraduationCap, UserCheck, ReceiptIndianRupee, ExternalLink, Lock, Layers,
  RefreshCw, FileText, Banknote, Leaf, Video, Ambulance, ChevronDown,
  Calculator as CalcIcon, CheckCircle2,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import StudyExpand from "./StudyExpand";

/* Health Cover at the Postal Counter — our own infographic guide to the
 * IPPB insurance route. The shelf IPPB actually offers, arranged as
 * expandable scheme rows: the name is all you see; a tap unfolds the
 * whole scheme with its facts and its own inline calculator — no
 * separate calculator anywhere. Facts anchored to IPPB's public
 * material; words, layout and taxonomy are DAK-360's own. */

const IPPB_HEALTH_URL = "https://ippbonline.bank.in/web/ippb/health-insurance";

const fade = (i: number) => ({
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, delay: i * 0.05 },
});

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const lakhChip = (n: number) => (n % 100000 === 0 ? `₹${n / 100000} L` : inr(n));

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

/* ── The scheme rows — name only, everything unfolds below ── */
type SchemeId = "super-topup" | "medicare" | "accident" | "shramik";

const SCHEMES: Array<{
  id: SchemeId;
  icon: typeof Zap;
  title: string;
  partner: string;
  price: string;
  gradient: string;
  oneLiner: string;
}> = [
  { id: "super-topup", icon: Zap, title: "Super Top-Up", partner: "Niva Bupa", price: "from ₹899 / yr", gradient: "from-amber-500 to-orange-600", oneLiner: "₹15 lakh booster that wakes up after your deductible is crossed" },
  { id: "medicare", icon: ShieldCheck, title: "Medicare", partner: "Tata AIG", price: "family floater", gradient: "from-emerald-500 to-teal-600", oneLiner: "Family cover with the 100% Restore Benefit and a 36-month PED wait" },
  { id: "accident", icon: Umbrella, title: "Personal Accident", partner: "India Post", price: "₹549 / ₹749 / yr", gradient: "from-sky-500 to-cyan-600", oneLiner: "A lump-sum guard bought at the postal counter itself" },
  { id: "shramik", icon: HandCoins, title: "Shramik Suraksha", partner: "IPPB (ASSY)", price: "₹289 / ₹499 / yr", gradient: "from-rose-500 to-pink-600", oneLiner: "Antyodaya Shramik Suraksha Yojana — built for gig & day workers" },
];

const DEDUCTIBLE = 200000;
const TOPUP_COVER = 1500000;

/* ── Calculator 1 — Super Top-Up: what a claim pays ── */
function SuperTopUpCalc() {
  const [billInput, setBillInput] = useState("");
  const bill = Number(billInput);
  const valid = bill > 0;
  const deductiblePart = valid ? Math.min(bill, DEDUCTIBLE) : 0;
  const topUpPart = valid ? Math.max(0, Math.min(bill - DEDUCTIBLE, TOPUP_COVER)) : 0;
  const beyondPart = valid ? Math.max(0, bill - DEDUCTIBLE - TOPUP_COVER) : 0;
  const total = DEDUCTIBLE + TOPUP_COVER;

  return (
    <div className="rounded-xl border border-amber-300/60 bg-amber-50/50 p-2.5 dark:border-amber-900 dark:bg-amber-950/20">
      <div className="mb-1.5 flex items-center gap-1.5">
        <CalcIcon className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">Calculate — what a claim pays</span>
      </div>
      <Label className="text-[10px]">Hospital bill for the year (₹)</Label>
      <Input
        type="number" inputMode="numeric" min="1"
        value={billInput}
        onChange={(e) => setBillInput(e.target.value.replace(/[^0-9]/g, ""))}
        placeholder="e.g. 900000"
        className="mt-1 h-9 text-xs"
      />
      <div className="mt-1.5 flex flex-wrap gap-1">
        {[300000, 600000, 900000, 1200000].map((chip) => (
          <button key={chip} type="button" onClick={() => setBillInput(String(chip))}
            className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold transition-colors ${
              billInput === String(chip) ? "border-amber-600 bg-amber-600 text-white" : "border-border bg-card text-muted-foreground hover:border-amber-400"
            }`}>
            {lakhChip(chip)}
          </button>
        ))}
      </div>

      {valid ? (
        <div className="mt-2.5 space-y-1.5">
          <div className="flex h-8 overflow-hidden rounded-lg border border-border text-[8px] font-bold">
            {deductiblePart > 0 && (
              <div style={{ width: `${(deductiblePart / Math.max(bill, 1)) * 100}%` }}
                className="flex items-center justify-center bg-muted-foreground/60 text-foreground/80">₹2 L deductible</div>
            )}
            {topUpPart > 0 && (
              <div style={{ width: `${(topUpPart / Math.max(bill, 1)) * 100}%` }}
                className="flex items-center justify-center bg-gradient-to-r from-amber-500 to-orange-600 text-white">booster pays {lakhChip(topUpPart)}</div>
            )}
            {beyondPart > 0 && (
              <div style={{ width: `${(beyondPart / Math.max(bill, 1)) * 100}%` }}
                className="flex items-center justify-center bg-red-500/80 text-white">beyond cover</div>
            )}
          </div>
          <p className="text-[10px] leading-4">
            A bill of <span className="font-bold">{lakhChip(bill)}</span> splits as: your base plan or pocket
            carries the first <span className="font-bold">₹2 lakh</span> (the deductible), the super top-up
            wakes up beyond it{beyondPart > 0 ? `, and ${lakhChip(beyondPart)} rides above even the ₹17 lakh combined line — that part stays with you` : ""}.
            Total exposure handled by one policy year: <span className="font-bold">{lakhChip(total)}</span>.
          </p>
        </div>
      ) : (
        <p className="mt-2 text-[10px] leading-4 text-muted-foreground">
          Enter the bill — the split between the deductible and the booster appears here.
        </p>
      )}

      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <span className="text-[9px] font-bold text-muted-foreground">Yearly premium slabs (GST included):</span>
        {["₹899", "₹1,399", "₹1,799"].map((p) => (
          <span key={p} className="rounded-full border border-amber-400/50 dark:border-amber-700 bg-amber-500/10 px-1.5 py-0.5 text-[9px] font-bold text-amber-700 dark:text-amber-300">{p}</span>
        ))}
        <span className="text-[8px] leading-3 text-muted-foreground">— the slab moves with the deductible choice; the counter confirms the day&apos;s slab.</span>
      </div>
    </div>
  );
}

/* ── Calculator 2 — Medicare: the restore refill ── */
function MedicareCalc() {
  const [si, setSi] = useState(500000);
  const [claimInput, setClaimInput] = useState("");
  const claim = Number(claimInput);
  const valid = claim > 0;
  const restoreFired = valid && claim >= si;
  const afterRestore = valid ? (restoreFired ? Math.max(0, 2 * si - claim) : si - claim) : 0;

  return (
    <div className="rounded-xl border border-emerald-300/60 bg-emerald-50/50 p-2.5 dark:border-emerald-900 dark:bg-emerald-950/20">
      <div className="mb-1.5 flex items-center gap-1.5">
        <CalcIcon className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Calculate — the 100% Restore refill</span>
      </div>
      <div className="flex flex-wrap gap-1">
        {[300000, 500000, 750000, 1000000].map((v) => (
          <button key={v} type="button" onClick={() => setSi(v)}
            className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold transition-colors ${
              si === v ? "border-emerald-600 bg-emerald-600 text-white" : "border-border bg-card text-muted-foreground hover:border-emerald-400"
            }`}>
            {lakhChip(v)} sum insured
          </button>
        ))}
      </div>
      <Label className="mt-2 text-[10px]">One big claim this year (₹)</Label>
      <Input
        type="number" inputMode="numeric" min="1"
        value={claimInput}
        onChange={(e) => setClaimInput(e.target.value.replace(/[^0-9]/g, ""))}
        placeholder="e.g. 500000"
        className="mt-1 h-9 text-xs"
      />

      {valid ? (
        <div className="mt-2.5 space-y-1.5">
          <div className="h-2.5 overflow-hidden rounded-full bg-muted">
            <div
              className={`h-full rounded-full ${restoreFired ? "bg-gradient-to-r from-emerald-500 to-teal-500" : "bg-gradient-to-r from-emerald-400 to-emerald-500"}`}
              style={{ width: `${Math.min(100, (claim / si) * 100)}%` }}
            />
          </div>
          {restoreFired ? (
            <p className="text-[10px] leading-4">
              <span className="font-bold text-emerald-700 dark:text-emerald-300">The sum insured was exhausted — 100% Restore Benefit refilled the full {lakhChip(si)} once this policy year. </span>
              Cover still standing after the refill: <span className="font-bold">{lakhChip(afterRestore)}</span>.
              A second refill waits for the next policy year — restore is a refill, not a fountain.
            </p>
          ) : (
            <p className="text-[10px] leading-4">
              The claim eats <span className="font-bold">{lakhChip(Math.min(claim, si))}</span> of the {lakhChip(si)} cover —
              <span className="font-bold"> {lakhChip(afterRestore)} still stands</span>, and the 100% Restore Benefit stays armed for a bigger blow.
            </p>
          )}
          <p className="text-[9px] leading-3.5 text-muted-foreground">
            Claim-free years also grow the cover through the cumulative bonus — and pre-existing diseases
            join after the 36-month wait.
          </p>
        </div>
      ) : (
        <p className="mt-2 text-[10px] leading-4 text-muted-foreground">
          Pick a sum insured and enter a claim — watch whether the restore fires.
        </p>
      )}
    </div>
  );
}

/* ── Calculator 3 — Personal Accident: pick the cover ── */
function AccidentCalc() {
  const [cover, setCover] = useState<1000000 | 1500000>(1000000);
  const premium = cover === 1000000 ? 549 : 749;
  const perDay = premium / 365;

  return (
    <div className="rounded-xl border border-sky-300/60 bg-sky-50/50 p-2.5 dark:border-sky-900 dark:bg-sky-950/20">
      <div className="mb-1.5 flex items-center gap-1.5">
        <CalcIcon className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">Calculate — pick your lump sum</span>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {([
          { v: 1000000 as const, cover: "₹10 lakh", price: "₹549 / yr" },
          { v: 1500000 as const, cover: "₹15 lakh", price: "₹749 / yr" },
        ]).map((opt) => (
          <button key={opt.v} type="button" onClick={() => setCover(opt.v)}
            className={`rounded-lg border px-2.5 py-2 text-left transition-colors ${
              cover === opt.v ? "border-sky-600 bg-sky-600/10" : "border-border bg-card hover:border-sky-400"
            }`}>
            <div className={`text-xs font-black leading-tight ${cover === opt.v ? "text-sky-700 dark:text-sky-300" : ""}`}>{opt.cover}</div>
            <div className="text-[9px] leading-3 text-muted-foreground">{opt.price}</div>
          </button>
        ))}
      </div>
      <div className="mt-2 flex items-end justify-between gap-2 rounded-lg border border-border bg-card p-2">
        <div>
          <div className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">yearly premium</div>
          <div className="text-xl font-black text-sky-700 dark:text-sky-300 leading-tight">{inr(premium)}</div>
          <div className="text-[9px] text-muted-foreground">lump sum on accidental death or disability</div>
        </div>
        <div className="text-right">
          <div className="text-[9px] text-muted-foreground">that is</div>
          <div className="text-sm font-black text-foreground">{perDay < 1 ? `${Math.round(perDay * 100)} paise` : `₹${perDay.toFixed(2)}`} a day</div>
          <div className="text-[9px] text-muted-foreground">for the guard</div>
        </div>
      </div>
    </div>
  );
}

/* ── Calculator 4 — Shramik Suraksha: the worker's price ── */
function ShramikCalc() {
  const [cover, setCover] = useState<500000 | 1000000>(500000);
  const premium = cover === 500000 ? 289 : 499;
  const perDay = premium / 365;

  return (
    <div className="rounded-xl border border-rose-300/60 bg-rose-50/50 p-2.5 dark:border-rose-900 dark:bg-rose-950/20">
      <div className="mb-1.5 flex items-center gap-1.5">
        <CalcIcon className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
        <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">Calculate — the worker&apos;s price</span>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {([
          { v: 500000 as const, cover: "₹5 lakh", price: "₹289 / yr" },
          { v: 1000000 as const, cover: "₹10 lakh", price: "₹499 / yr" },
        ]).map((opt) => (
          <button key={opt.v} type="button" onClick={() => setCover(opt.v)}
            className={`rounded-lg border px-2.5 py-2 text-left transition-colors ${
              cover === opt.v ? "border-rose-600 bg-rose-600/10" : "border-border bg-card hover:border-rose-400"
            }`}>
            <div className={`text-xs font-black leading-tight ${cover === opt.v ? "text-rose-700 dark:text-rose-300" : ""}`}>{opt.cover}</div>
            <div className="text-[9px] leading-3 text-muted-foreground">{opt.price}</div>
          </button>
        ))}
      </div>
      <div className="mt-2 flex items-end justify-between gap-2 rounded-lg border border-border bg-card p-2">
        <div>
          <div className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">yearly premium</div>
          <div className="text-xl font-black text-rose-700 dark:text-rose-300 leading-tight">{inr(premium)}</div>
          <div className="text-[9px] text-muted-foreground">accident cover, enrolled through the IPPB network</div>
        </div>
        <div className="text-right">
          <div className="text-[9px] text-muted-foreground">that is</div>
          <div className="text-sm font-black text-foreground">{perDay < 1 ? `${Math.round(perDay * 100)} paise` : `₹${perDay.toFixed(2)}`} a day</div>
          <div className="text-[9px] text-muted-foreground">for shramik &amp; gig workers</div>
        </div>
      </div>
    </div>
  );
}

/* ── The shared mechanics — expandable topics under the schemes ── */
function TopicRow({ icon: Icon, title, badge, children }: { icon: typeof Zap; title: string; badge?: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <Card className="overflow-hidden p-0">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center gap-2 p-2.5 text-left transition-colors hover:bg-muted/40"
      >
        <Icon className="h-4 w-4 flex-shrink-0 text-primary" />
        <span className="min-w-0 flex-1 text-xs font-bold leading-4">{title}</span>
        {badge && <Badge variant="outline" className="h-4 shrink-0 px-1.5 text-[8px] py-0">{badge}</Badge>}
        <ChevronDown className={`h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="border-t border-border/60 p-2.5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

export default function HealthCoverGuide() {
  const [openScheme, setOpenScheme] = useState<SchemeId | null>(null);
  const toggleScheme = (id: SchemeId) => setOpenScheme((cur) => (cur === id ? null : id));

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
                counter sells real health cover — every scheme below unfolds with its own calculator.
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

      {/* ── The schemes — names only; a tap unfolds the whole scheme ── */}
      <motion.div {...fade(3)}>
        <div className="mb-1 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider">The schemes</h3>
          <span className="text-[9px] text-muted-foreground">tap a name — it explains itself</span>
        </div>
        <div className="space-y-1.5">
          {SCHEMES.map((s) => {
            const isOpen = openScheme === s.id;
            const SchemeIcon = s.icon;
            return (
              <div key={s.id} className={`overflow-hidden rounded-xl border transition-colors ${isOpen ? "border-primary/40" : "border-border bg-card"}`}>
                <button
                  onClick={() => toggleScheme(s.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-2.5 p-2.5 text-left transition-colors hover:bg-muted/40"
                >
                  <div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${s.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                    <SchemeIcon className="h-4 w-4 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold leading-tight">{s.title}</span>
                      <span className="text-[9px] text-muted-foreground">· {s.partner}</span>
                    </div>
                    <div className="mt-0.5 truncate text-[9px] leading-3 text-muted-foreground">{s.oneLiner}</div>
                  </div>
                  <Badge variant="outline" className="h-4 shrink-0 px-1.5 text-[8px] py-0 border-primary/30 text-primary">{s.price}</Badge>
                  <ChevronDown className={`h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="space-y-2 border-t border-border/60 p-2.5">
                        {s.id === "super-topup" && (
                          <>
                            <p className="text-[10px] leading-4 text-foreground/85">
                              A ₹15 lakh umbrella that wakes up after your deductible is crossed — from ₹899 a
                              year, GST included. Premium slabs at ₹899 / ₹1,399 / ₹1,799 move with the deductible
                              you choose; inpatient care, day-care, pre and post-hospitalisation and organ-donor
                              costs ride along. A super top-up counts <span className="font-semibold">every claim in the policy year</span> toward
                              the deductible — unlike a plain top-up, which measures each hospitalisation separately.
                            </p>
                            <SuperTopUpCalc />
                          </>
                        )}
                        {s.id === "medicare" && (
                          <>
                            <p className="text-[10px] leading-4 text-foreground/85">
                              Family health insurance carrying the <span className="font-semibold">100% Restore Benefit</span> — the sum
                              insured refills itself after it is exhausted. Pre-existing diseases join cover after a{" "}
                              <span className="font-semibold">36-month wait</span>, and claim-free years grow the cover through the
                              cumulative bonus. Family floater: one pool of cover shared by the whole family.
                            </p>
                            <MedicareCalc />
                          </>
                        )}
                        {s.id === "accident" && (
                          <>
                            <p className="text-[10px] leading-4 text-foreground/85">
                              ₹10 lakh of accident cover for ₹549 a year, or ₹15 lakh for ₹749 — a lump sum paid on
                              accidental death or disability, bought at the postal counter itself. No medical tests
                              at these entry covers; the money lands as one lump sum, to spend as the family needs.
                            </p>
                            <AccidentCalc />
                          </>
                        )}
                        {s.id === "shramik" && (
                          <>
                            <p className="text-[10px] leading-4 text-foreground/85">
                              Antyodaya Shramik Suraksha Yojana: ₹5 lakh of accident cover for ₹289 a year, ₹10 lakh
                              for ₹499 — built for shramik and gig workers, enrolled through the IPPB network. The
                              premium is priced like a daily wage&apos;s rounding error, because the people it protects
                              earn by the day.
                            </p>
                            <ShramikCalc />
                          </>
                        )}
                        <p className="flex items-start gap-1.5 text-[9px] leading-3.5 text-muted-foreground">
                          <CheckCircle2 className="mt-0.5 h-2.5 w-2.5 shrink-0" />
                          <span>Price anchors from IPPB&apos;s public material — verify today&apos;s slab at the counter before buying.</span>
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* ── How the cover works — the shared mechanics, folded away ── */}
      <motion.div {...fade(4)}>
        <div className="mb-1 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider">How the cover works</h3>
          <span className="text-[9px] text-muted-foreground">shared by every scheme — tap to unfold</span>
        </div>
        <div className="space-y-1.5">
          <TopicRow icon={ArrowRight} title="How it works — the four steps" badge="4 steps">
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
          </TopicRow>

          <TopicRow icon={Stethoscope} title="What the cover pays" badge="the coverage spectrum">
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
          </TopicRow>

          <TopicRow icon={Layers} title="The deductible picture" badge="₹2 L → ₹15 L">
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
          </TopicRow>

          <TopicRow icon={FileText} title="Claims — the two doors" badge="cashless · reimbursement">
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg border border-emerald-300/50 bg-emerald-50/50 p-2 dark:border-emerald-900 dark:bg-emerald-950/20">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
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
                  <ReceiptIndianRupee className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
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
          </TopicRow>

          <TopicRow icon={BadgeCheck} title="Why people buy it at the post office" badge="6 reasons">
            <div className="space-y-1.5">
              {WHY_CHIPS.map((c, i) => (
                <div key={i} className="flex items-start gap-2 rounded-lg bg-muted/40 p-2">
                  <c.icon className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary" />
                  <p className="text-[10px] leading-4">{c.text}</p>
                </div>
              ))}
            </div>
          </TopicRow>
        </div>
      </motion.div>

      {/* ── Honest corner — our signature ── */}
      <motion.div {...fade(5)}>
        <Card className="border-amber-300/60 bg-amber-50/60 p-3 dark:border-amber-900 dark:bg-amber-950/20">
          <div className="mb-1.5 flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-200">Honest corner — read before you buy</h3>
          </div>
          <ul className="space-y-1.5">
            {[
              "IPPB is the bridge, not the promise — claims, network hospitals and policy wordings all belong to the partner insurer.",
              "Waiting periods are real — an initial 30-day wait is standard; the Medicare shelf covers pre-existing diseases after 36 months, and IRDAI's 2024 reforms cap PED waits at 3 years industry-wide.",
              "Restore is a refill, not a fountain — the 100% Restore Benefit typically triggers once a policy year, after the sum insured is exhausted.",
              "Premiums are age-linked and revisable — the ₹899 anchor moves with age, deductible choice and insurer revision; renewals reprice too.",
              "The scheme shelf changes — partners, slabs and offers are confirmed at the counter on the day you buy. This guide is our plain-English summary for orientation — not a policy document, and it sells you nothing.",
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
      <motion.div {...fade(6)}>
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
      <motion.div {...fade(7)}>
        <Card className="border-violet-300/60 bg-violet-50/50 p-3 dark:border-violet-900 dark:bg-violet-950/20">
          <div className="mb-2 flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-violet-800 dark:text-violet-200">Exam corner — rapid-fire facts</h3>
            <Badge variant="outline" className="ml-auto h-3.5 px-1 text-[8px] py-0 border-violet-400/50 dark:border-violet-700 text-violet-600 dark:text-violet-300">10 one-liners</Badge>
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
            Drill these in the Academy exam practice — IPPB questions are regulars in the postal exams.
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
      <motion.div {...fade(9)} className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 p-2">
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
