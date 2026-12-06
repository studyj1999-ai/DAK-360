"use client";

/* 🔒 DESIGN LOCK (4 Nov 2026, owner instruction): additions only — this
 * component is an ADDITION to the IPPB desk; it reuses the workspace's
 * existing design language and touches nothing else. */
//
// Business · IPPB — the complete module. The Health Cover shelf above
// stays untouched; this guide adds the full picture of India Post
// Payments Bank: the accounts, the services, the limits, the exam
// facts. Every fact is anchored to the app's verified product book
// (productsData.ts, updated Jun 2026) and IPPB public material.

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  GraduationCap,
  Landmark,
  Smartphone,
  Wallet,
  QrCode,
  Fingerprint,
  Home,
  Send,
  ReceiptIndianRupee,
  HandCoins,
  Link2,
  Handshake,
  ExternalLink,
  PiggyBank,
  Store,
  UserRound,
  ShieldCheck,
  ListChecks,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const IPPB_URL = "https://ippbonline.bank.in/";

const fade = (i: number) => ({
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, delay: i * 0.05 },
});

/* ── Small expandable row (same pattern as the Health Cover mechanics) ── */
function TopicRow({ icon: Icon, title, badge, children }: { icon: typeof Send; title: string; badge?: string; children: React.ReactNode }) {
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

/* ── The accounts — names only; a tap unfolds each one ── */
type AccountId = "regular" | "digital" | "pension" | "current" | "qrcard";

const ACCOUNTS: Array<{
  id: AccountId;
  icon: typeof Wallet;
  title: string;
  tag: string;
  oneLiner: string;
  gradient: string;
  lines: string[];
}> = [
  {
    id: "regular",
    icon: Wallet,
    title: "Regular Savings Account",
    tag: "zero balance",
    oneLiner: "The flagship — opened at any postal counter in about 2 minutes",
    gradient: "from-emerald-500 to-teal-600",
    lines: [
      "Zero-balance account — no minimum balance penalty, ever.",
      "Opened at the counter with Aadhaar + PAN (or Form 60) + biometric authentication — about 2 minutes.",
      "Savings interest 4.0% p.a. (Q3 FY27 rate book); balance cap ₹2,00,000 per RBI's payments-bank ceiling.",
      "QR card issued on the spot; works with UPI, AePS, NEFT, IMPS and doorstep banking.",
    ],
  },
  {
    id: "digital",
    icon: Smartphone,
    title: "Digital Savings Account",
    tag: "on the app",
    oneLiner: "Paperless, instant account opening from the IPPB mobile app",
    gradient: "from-sky-500 to-indigo-600",
    lines: [
      "Opened entirely on the IPPB mobile app — paperless eKYC with Aadhaar OTP.",
      "For customers who cannot visit a counter: the account travels to the phone.",
      "Full banking after visit-free KYC: transfers, recharges, bill payments in the app.",
      "Upgrade path to the full-service regular account at any time at a counter.",
    ],
  },
  {
    id: "pension",
    icon: UserRound,
    title: "Pension Savings Account",
    tag: "doorstep",
    oneLiner: "Pension lands in the account; the postman brings the cash",
    gradient: "from-amber-500 to-orange-600",
    lines: [
      "Pension and government benefits credited straight to the account.",
      "Withdrawal at the doorstep — the GDS arrives with a biometric device; fingerprint, cash in hand.",
      "No travel to the branch — built for elderly and mobility-limited pensioners.",
      "Fee for a doorstep visit: ₹5-25 per transaction.",
    ],
  },
  {
    id: "current",
    icon: Store,
    title: "Current Account",
    tag: "for business",
    oneLiner: "Banking for shopkeepers and small businesses at the counter",
    gradient: "from-violet-500 to-purple-600",
    lines: [
      "For merchants, MSMEs and self-help groups banking through the post office.",
      "Deposits, payments and collections routed through the postal counter network.",
      "Pairs with QR-based collections — receive digital payments at the shop.",
      "Same KYC as the savings account: Aadhaar + PAN/Form 60.",
    ],
  },
  {
    id: "qrcard",
    icon: QrCode,
    title: "QR Card",
    tag: "the signature card",
    oneLiner: "Pay by QR + fingerprint — no PIN to remember",
    gradient: "from-rose-500 to-red-600",
    lines: [
      "IPPB's signature card: a QR code on the card itself — pay by QR + biometric at access points.",
      "Works as a regular debit card for withdrawals: AePS biometric, QR card, debit card, cheque.",
      "No PIN to memorise — the fingerprint is the authorisation.",
      "Issued with every regular savings account, at the counter, same visit.",
    ],
  },
];

/* ── Rapid-fire exam facts ── */
const EXAM_FACTS = [
  "IPPB launched 1 September 2018 — 100% Government of India owned, under the Department of Posts.",
  "IPPB is a payments bank — it cannot lend or issue credit cards (RBI rule).",
  "Maximum balance ₹2,00,000 per customer — the RBI payments-bank ceiling.",
  "Over 10 crore customers (2025) — about 70% from rural India.",
  "Doorstep banking rides 3 lakh+ Gramin Dak Sevaks carrying biometric devices.",
  "Accounts open in about 2 minutes — Aadhaar + biometric eKYC.",
  "AePS = Aadhaar Enabled Payment System — card-less banking with a fingerprint.",
  "IPPB savings interest: 4.0% p.a. (Q3 FY27).",
  "POSB ↔ IPPB linkage moves money between post office and bank account instantly.",
  "IPPB distributes third-party insurance and mutual funds — it never underwrites them.",
];

const FAQS: Array<{ q: string; a: string }> = [
  { q: "What is the maximum balance in IPPB?", a: "₹2,00,000 per customer (RBI payments bank limit). For higher amounts, use POSB or migrate to a regular bank account." },
  { q: "Does IPPB offer loans?", a: "No. Payments banks cannot lend. IPPB facilitates third-party loans (banks/NBFCs) but does not lend directly." },
  { q: "How does doorstep banking work?", a: "GDS/postal officials visit your home with a biometric device. You authenticate via fingerprint/iris. Transaction (deposit, withdrawal, money transfer, bill payment) is completed at your door. Fee: ₹5-25 per visit." },
  { q: "Can I link my POSB account to IPPB?", a: "Yes. IPPB accounts can be linked to POSB accounts for seamless fund transfer. Money can move between POSB and IPPB instantly." },
  { q: "Which account should I open — regular or digital?", a: "Visit a counter for the regular account (full service + QR card, ~2 minutes with Aadhaar biometric). Use the app's digital account only when you cannot reach a counter." },
  { q: "What happens to the account on the holder's death?", a: "The nominee claims the balance with the IPPB claim form + death certificate. The balance is transferred to the nominee's bank account within 7 working days." },
];

/* ── The complete module ── */
export default function IppbGuide() {
  const [openAccount, setOpenAccount] = useState<AccountId | null>(null);
  const toggleAccount = (id: AccountId) => setOpenAccount((cur) => (cur === id ? null : id));

  return (
    <div className="space-y-2.5">
      {/* ── Hero ── */}
      <Card className="overflow-hidden border-0 p-0">
        <div className="bg-gradient-to-br from-rose-500 to-emerald-600 p-4 text-white dak-glow">
          <div className="flex items-start gap-3">
            <div className="h-11 w-11 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center flex-shrink-0 shadow-md">
              <Landmark className="h-6 w-6 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h2 className="text-base font-black leading-tight">IPPB — the complete module</h2>
                <span className="rounded-full bg-white/25 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider">payments bank</span>
              </div>
              <p className="mt-1 text-[11px] leading-4 text-white/90">
                The post office that became a bank. Every account, every service, every limit —
                one honest page, names first, details on tap.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* ── The bank at a glance — stat blocks ── */}
      <motion.div {...fade(1)} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { icon: Landmark, big: "1 Sep 2018", small: "launched — 100% Govt of India" },
          { icon: HandCoins, big: "10 crore+", small: "customers (2025), 70% rural" },
          { icon: Wallet, big: "₹2 lakh", small: "max balance — RBI payments-bank cap" },
          { icon: Home, big: "₹20 + GST", small: "doorstep visit charge (₹23.60 total)" },
        ].map((s, i) => (
          <Card key={i} className="p-2.5 text-center">
            <s.icon className="mx-auto h-4 w-4 text-primary" />
            <div className="mt-1 text-sm font-black leading-none">{s.big}</div>
            <div className="mt-1 text-[9px] leading-3 text-muted-foreground">{s.small}</div>
          </Card>
        ))}
      </motion.div>

      {/* ── 30-second idea ── */}
      <motion.div {...fade(2)}>
        <Card className="border-primary/25 bg-primary/5 p-3">
          <p className="text-[11px] leading-relaxed">
            <span className="font-bold text-primary">The 30-second idea: </span>
            IPPB is a <span className="font-semibold">payments bank</span> — a bank that moves money but
            never lends it. 100% owned by the Government of India under the{" "}
            <span className="font-semibold">Department of Posts</span>, it turns the{" "}
            <span className="font-semibold">1.55 lakh post office network</span> and{" "}
            <span className="font-semibold">3 lakh+ Gramin Dak Sevaks</span> into banking touchpoints —
            accounts, transfers, bill payments and cash at the doorstep, with Aadhaar + a fingerprint.
          </p>
        </Card>
      </motion.div>

      {/* ── The accounts ── */}
      <motion.div {...fade(3)}>
        <div className="mb-1 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider">The accounts</h3>
          <span className="text-[9px] text-muted-foreground">tap a name — it explains itself</span>
        </div>
        <div className="space-y-1.5">
          {ACCOUNTS.map((a) => {
            const isOpen = openAccount === a.id;
            const AccIcon = a.icon;
            return (
              <div key={a.id} className={`overflow-hidden rounded-xl border transition-colors ${isOpen ? "border-primary/40" : "border-border bg-card"}`}>
                <button
                  onClick={() => toggleAccount(a.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-2.5 p-2.5 text-left transition-colors hover:bg-muted/40"
                >
                  <div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${a.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                    <AccIcon className="h-4 w-4 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold leading-tight">{a.title}</span>
                    </div>
                    <div className="mt-0.5 truncate text-[9px] leading-3 text-muted-foreground">{a.oneLiner}</div>
                  </div>
                  <Badge variant="outline" className="h-4 shrink-0 px-1.5 text-[8px] py-0 border-primary/30 text-primary">{a.tag}</Badge>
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
                      <div className="border-t border-border/60 p-2.5">
                        <ul className="space-y-1.5">
                          {a.lines.map((line, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary/60" />
                              <span className="text-[10px] leading-4">{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* ── The services ── */}
      <motion.div {...fade(4)}>
        <div className="mb-1 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider">The services</h3>
          <span className="text-[9px] text-muted-foreground">what the counter — and the doorstep — do</span>
        </div>
        <div className="space-y-1.5">
          <TopicRow icon={Fingerprint} title="AePS — Aadhaar Enabled Payment System" badge="card-less">
            <p className="text-[10px] leading-4">
              Balance enquiry, cash withdrawal and mini statement at any IPPB counter or GDS device —
              Aadhaar number + fingerprint, no card needed. Interoperable across banks. It is the
              backbone of rural cash access: any bank's customer can withdraw through the postman's device.
            </p>
          </TopicRow>
          <TopicRow icon={Home} title="Doorstep banking (DSB) &amp; Aadhaar Services" badge="₹20 + GST">
            <div className="space-y-1.5 text-[10px] leading-4">
              <p>
                <strong>How to book:</strong> Via IPPB Mobile App, calling <strong>155299</strong>, or informing your local Gramin Dak Sevak (GDS) / Postman. Delivery window: within 48 hours.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-1 pt-1 border-t border-border/40">
                <div className="rounded bg-muted/40 p-1.5">
                  <div className="font-bold text-foreground">💳 Financial Services at Door:</div>
                  <ul className="list-disc list-inside text-muted-foreground mt-0.5 space-y-0.5">
                    <li>Cash withdrawal &amp; deposit (up to ₹10,000/txn)</li>
                    <li>AePS Aadhaar ATM (any bank account)</li>
                    <li>Domestic money transfer (DMT, IMPS)</li>
                    <li>Utility bill payments &amp; FASTag recharge</li>
                  </ul>
                </div>
                <div className="rounded bg-muted/40 p-1.5">
                  <div className="font-bold text-foreground">📑 Non-Financial &amp; Aadhaar:</div>
                  <ul className="list-disc list-inside text-muted-foreground mt-0.5 space-y-0.5">
                    <li>Digital Life Certificate (DLC / Jeevan Pramaan) for pensioners</li>
                    <li>Aadhaar Mobile Number linkage &amp; update</li>
                    <li>Child Enrolment Lite Client (CELC) below 5 yrs (Free)</li>
                    <li>Nomination &amp; statement generation</li>
                  </ul>
                </div>
              </div>
            </div>
          </TopicRow>
          <TopicRow icon={Send} title="Money transfer — DMT, IMPS, NEFT, UPI, e₹">
            <p className="text-[10px] leading-4">
              Domestic remittance to any bank account in India: IMPS for instant transfer, NEFT for
              scheduled batches, UPI for QR and app payments, and Digital Rupee (e₹) support. At the
              counter, in the app, or arranged at the doorstep.
            </p>
          </TopicRow>
          <TopicRow icon={ReceiptIndianRupee} title="Bill payments & recharges" badge="BBPS">
            <p className="text-[10px] leading-4">
              Electricity, water, gas, DTH and mobile bills — paid at the counter, at the doorstep, or in
              the app. One more reason a villager never needs a city bank branch.
            </p>
          </TopicRow>
          <TopicRow icon={HandCoins} title="DBT — Direct Benefit Transfer" badge="schemes">
            <p className="text-[10px] leading-4">
              Government benefits — pensions, subsidies, scholarships — credited straight to the IPPB
              account and withdrawn at the doorstep. The benefit travels the last mile through the postman.
            </p>
          </TopicRow>
          <TopicRow icon={Link2} title="POSB ↔ IPPB Two-Way Sweep Facility" badge="auto sweep">
            <div className="space-y-1 text-[10px] leading-4">
              <p>
                <strong>Automated Two-Way Sweep:</strong> Integrates the statutory ₹2,00,000 payments bank limit seamlessly with the unlimited deposit capability of Post Office Savings Bank (POSB).
              </p>
              <ul className="list-disc list-inside space-y-0.5 text-muted-foreground">
                <li><strong>Sweep Out:</strong> Day-end balance exceeding ₹2,00,000 is automatically swept into the linked POSB account without any fee or customer intervention.</li>
                <li><strong>Sweep In:</strong> If a merchant payment or withdrawal requires more funds than available in the IPPB account, money is automatically swept from the POSB account into IPPB to honor the transaction.</li>
                <li><strong>Interest:</strong> Swept-out funds earn POSB interest (4.0% p.a.) in the postal book while maintaining full transactional liquidity.</li>
              </ul>
            </div>
          </TopicRow>
          <TopicRow icon={Handshake} title="Third-party products" badge="never its own">
            <p className="text-[10px] leading-4">
              As a corporate agent, IPPB distributes insurance (health cover, PMJJBY, PMSBY, APY — see
              the Health Cover shelf above) and mutual funds, and facilitates loans through partner
              banks/NBFCs. The rule that shapes everything: a payments bank never lends and never
              underwrites — IPPB is the bridge, never the promise.
            </p>
          </TopicRow>
        </div>
      </motion.div>

      {/* ── Limits & rules — the honest ledger ── */}
      <motion.div {...fade(5)}>
        <Card className="p-3">
          <div className="mb-1.5 flex items-center gap-1.5">
            <ListChecks className="h-3.5 w-3.5 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Limits &amp; rules — the honest ledger</h3>
          </div>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {[
              ["Maximum balance", "₹2,00,000 per customer — RBI payments-bank ceiling"],
              ["Minimum balance", "₹0 — zero-balance accounts, no penalty"],
              ["Savings interest", "4.0% p.a. (Q3 FY27 rate book)"],
              ["Lending", "None — payments banks cannot lend; loans only facilitated"],
              ["Doorstep visit", "₹20 + 18% GST (₹23.60) per request; cash limits ₹10,000/txn"],
              ["Nominee claim", "Form + death certificate → paid within 7 working days"],
            ].map(([k, v], i) => (
              <div key={i} className="rounded-md border border-border bg-muted/30 p-2">
                <div className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">{k}</div>
                <div className="mt-0.5 text-[10px] leading-3.5 font-medium">{v}</div>
              </div>
            ))}
          </div>
          <p className="mt-2 flex items-start gap-1 text-[9px] leading-3.5 text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-3 w-3 flex-shrink-0" />
            Sovereign-guaranteed ownership: 100% Government of India, under the Department of Posts.
          </p>
        </Card>
      </motion.div>

      {/* ── Account opening — four steps ── */}
      <motion.div {...fade(6)}>
        <Card className="p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <PiggyBank className="h-3.5 w-3.5 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Account opening — about 2 minutes</h3>
          </div>
          <div className="space-y-1.5">
            {[
              ["Documents", "Aadhaar (mandatory) + PAN or Form 60 + a mobile number linked to Aadhaar for OTP."],
              ["Biometric", "Fingerprint or iris authentication at the counter — the eKYC that replaces paperwork."],
              ["Issue", "Account number and QR card handed over the same visit — roughly two minutes end to end."],
              ["Transact", "UPI, AePS, doorstep banking and bill payments are live from the first minute."],
            ].map(([step, detail], i) => (
              <div key={i} className="flex items-start gap-2 rounded-md border border-border bg-muted/30 p-2">
                <span className="grid h-4 w-4 flex-shrink-0 place-items-center rounded-full bg-primary/15 text-[8px] font-black text-primary">{i + 1}</span>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold">{step}. </span>
                  <span className="text-[10px] leading-3.5">{detail}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[9px] leading-3.5 text-muted-foreground">
            Eligibility: any Indian resident — no age bar (minors via guardian). NRI: not eligible.
          </p>
        </Card>
      </motion.div>

      {/* ── Exam corner ── */}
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
            IPPB is a regular in postal exams — drill these alongside the Academy chapters.
          </p>
        </Card>
      </motion.div>

      {/* ── FAQs ── */}
      <motion.div {...fade(8)}>
        <div className="mb-1 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider">Questions people actually ask</h3>
          <span className="text-[9px] text-muted-foreground">{FAQS.length} answers</span>
        </div>
        <div className="space-y-1.5">
          {FAQS.map((f, i) => (
            <TopicRow key={i} icon={Wallet} title={f.q}>
              <p className="text-[10px] leading-4">{f.a}</p>
            </TopicRow>
          ))}
        </div>
      </motion.div>

      {/* ── Footer — verify line ── */}
      <motion.div {...fade(9)} className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 p-2">
        <p className="min-w-0 text-[9px] leading-3.5 text-muted-foreground">
          Anchored to the app&apos;s verified product book (updated Jun 2026) and IPPB public material —
          rates and rules change, so verify at an IPPB counter before deciding.
        </p>
        <Button size="sm" variant="outline" className="h-7 shrink-0 text-[10px]" onClick={() => window.open(IPPB_URL, "_blank", "noopener,noreferrer")}>
          IPPB official <ExternalLink className="ml-1 h-2.5 w-2.5" />
        </Button>
      </motion.div>
    </div>
  );
}
