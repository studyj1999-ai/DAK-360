"use client";

import { useMemo, useState } from "react";
import { Calculator, CalendarDays, CheckCircle2, CircleAlert, ExternalLink, FileText, Landmark, ShieldCheck, WalletCards } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CURRENT_SCHEME_RATES, CURRENT_SMALL_SAVINGS_SOURCE, type CurrentSchemeRate } from "@/data/currentSchemeRates";
import { CurrentRateStatus } from "./CurrentRateStatus";

type SchemeCode = CurrentSchemeRate["code"];
type ServiceJourney = "overview" | "maturity" | "closure" | "loan" | "death";

interface Props { onOpenCalculators?: () => void; }

const schemes: Array<{ code: SchemeCode; name: string; short: string; icon: string; depositMode: string; tone: string }> = [
  { code: "SB", name: "Savings Account", short: "SB", icon: "🏦", depositMode: "Savings balance", tone: "from-sky-500 to-cyan-500" },
  { code: "RD", name: "Recurring Deposit", short: "RD", icon: "📅", depositMode: "Monthly deposit", tone: "from-orange-500 to-amber-500" },
  { code: "TD", name: "Time Deposit", short: "TD", icon: "📆", depositMode: "Lump-sum deposit", tone: "from-amber-500 to-yellow-500" },
  { code: "MIS", name: "Monthly Income Scheme", short: "MIS", icon: "💰", depositMode: "Lump-sum deposit", tone: "from-rose-500 to-red-500" },
  { code: "SCSS", name: "Senior Citizens Savings Scheme", short: "SCSS", icon: "👴", depositMode: "Lump-sum deposit", tone: "from-violet-500 to-purple-500" },
  { code: "NSC", name: "National Savings Certificate", short: "NSC", icon: "📜", depositMode: "Certificate investment", tone: "from-indigo-500 to-blue-500" },
  { code: "KVP", name: "Kisan Vikas Patra", short: "KVP", icon: "🌾", depositMode: "Certificate investment", tone: "from-lime-500 to-emerald-500" },
  { code: "PPF", name: "Public Provident Fund", short: "PPF", icon: "🛡️", depositMode: "Annual deposit", tone: "from-teal-500 to-cyan-500" },
  { code: "SSY", name: "Sukanya Samriddhi Account", short: "SSA", icon: "👧", depositMode: "Annual deposit", tone: "from-pink-500 to-rose-500" },
];

const journeys: Array<{ id: ServiceJourney; label: string; icon: typeof ShieldCheck }> = [
  { id: "overview", label: "Scheme facts", icon: ShieldCheck },
  { id: "maturity", label: "Maturity", icon: CalendarDays },
  { id: "closure", label: "Closure", icon: WalletCards },
  { id: "loan", label: "Loan / withdrawal", icon: Landmark },
  { id: "death", label: "Death claim", icon: FileText },
];

const INDIA_POST_SAVINGS_URL = "https://www.indiapost.gov.in/banking-services/savings";

function todayIso() { return new Date().toISOString().slice(0, 10); }

export default function SavingsSchemeIntelligence({ onOpenCalculators }: Props) {
  const [selectedCode, setSelectedCode] = useState<SchemeCode>("SB");
  const [journey, setJourney] = useState<ServiceJourney>("overview");
  const [openingDate, setOpeningDate] = useState("");
  const [actionDate, setActionDate] = useState("");
  const [amount, setAmount] = useState("");
  const [showSummary, setShowSummary] = useState(false);

  const selected = useMemo(() => schemes.find((scheme) => scheme.code === selectedCode)!, [selectedCode]);
  const rate = CURRENT_SCHEME_RATES[selectedCode];

  const selectScheme = (code: SchemeCode) => {
    setSelectedCode(code);
    setShowSummary(false);
  };

  const selectJourney = (nextJourney: ServiceJourney) => {
    setJourney(nextJourney);
    setShowSummary(false);
  };

  return <div className="min-w-0 max-w-full space-y-4 overflow-x-hidden">
    <header className="rounded-xl border border-teal-200 bg-gradient-to-br from-teal-50 via-cyan-50 to-sky-50 p-3.5 dark:border-teal-900/70 dark:from-teal-950/30 dark:via-cyan-950/20 dark:to-sky-950/15">
      <div className="flex items-start gap-3"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 text-white shadow-md shadow-teal-500/20"><ShieldCheck className="h-5 w-5" /></div><div className="min-w-0"><div className="flex flex-wrap items-center gap-1.5"><h2 className="text-sm font-black">Savings Scheme Intelligence</h2><Badge variant="outline" className="h-5 border-teal-300 bg-white/70 px-1.5 text-[8px] text-teal-800 dark:bg-background/40 dark:text-teal-200">SAVINGS ONLY</Badge></div><p className="mt-1 text-[11px] leading-4 text-muted-foreground">Select one scheme, review its current rate and take a maturity, closure, loan or death-claim case to the correct official service path. PLI/RPLI remain separate in Postal Insurance Intelligence.</p></div></div>
    </header>

    <Card className="p-3 sm:p-4"><div className="mb-2 flex items-center justify-between gap-2"><div><h3 className="text-xs font-bold">1. Select savings scheme</h3><p className="text-[10px] text-muted-foreground">Small cards keep every scheme visible on mobile.</p></div><Badge variant="outline" className="shrink-0 text-[9px]">9 SCHEMES</Badge></div><div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">{schemes.map((scheme) => <button key={scheme.code} type="button" onClick={() => selectScheme(scheme.code)} className={`min-w-0 rounded-lg border p-2 text-left transition-colors ${selected.code === scheme.code ? "border-teal-400 bg-teal-50 shadow-sm dark:border-teal-600 dark:bg-teal-950/20" : "border-border bg-card hover:border-teal-300"}`}><span className={`mb-1 grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br text-sm shadow-sm ${scheme.tone}`}>{scheme.icon}</span><span className="block truncate text-[11px] font-bold">{scheme.short}</span><span className="block truncate text-[8px] text-muted-foreground">{scheme.name}</span></button>)}</div></Card>

    <div className="flex gap-1.5 overflow-x-auto pb-1 dak-scroll">{journeys.map((item) => { const Icon = item.icon; return <button key={item.id} type="button" onClick={() => selectJourney(item.id)} className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-2 text-left text-[10px] font-semibold transition-colors ${journey === item.id ? "border-teal-400 bg-teal-50 text-teal-900 dark:border-teal-600 dark:bg-teal-950/20 dark:text-teal-100" : "border-border bg-card text-muted-foreground hover:border-teal-300"}`}><Icon className="h-3.5 w-3.5" />{item.label}</button>; })}</div>

    <Card className="p-3 sm:p-4"><div className="flex flex-wrap items-start justify-between gap-2"><div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-wide text-teal-700 dark:text-teal-300">{selected.name} · {journeys.find((item) => item.id === journey)?.label}</p><h3 className="mt-0.5 break-words text-base font-black [overflow-wrap:anywhere]">{rate.label}</h3><p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">Current rate window: 1 Jul–30 Sep 2026. {selected.depositMode}.</p></div><a href={rate.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold text-primary hover:underline">Official rate <ExternalLink className="h-3 w-3" /></a></div>
      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3"><Field label="Account / investment start date" hint="Optional for case preparation"><Input type="date" max={todayIso()} value={openingDate} onChange={(event) => setOpeningDate(event.target.value)} className="h-9 text-xs" /></Field><Field label="Requested action date" hint="Optional; e.g. planned closure date"><Input type="date" max={todayIso()} value={actionDate} onChange={(event) => setActionDate(event.target.value)} className="h-9 text-xs" /></Field><Field label="Deposit / current amount" hint="For record only; no local closure quote"><Input type="number" inputMode="numeric" min="0" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="Optional" className="h-9 text-xs" /></Field></div>
      <Button type="button" onClick={() => setShowSummary(true)} className="mt-3 h-9 w-full bg-gradient-to-r from-teal-600 to-cyan-500 text-xs hover:from-teal-700 hover:to-cyan-600"><CheckCircle2 className="mr-1.5 h-4 w-4" />Build {journeys.find((item) => item.id === journey)?.label.toLowerCase()} summary</Button>
    </Card>

    {showSummary && <Summary journey={journey} selected={selected} rate={rate} openingDate={openingDate} actionDate={actionDate} amount={amount} onOpenCalculators={onOpenCalculators} />}

    <Card className="border-dashed p-3"><p className="text-[10px] font-bold">Official source boundary</p><div className="mt-2"><CurrentRateStatus compact /></div><p className="mt-2 text-[10px] leading-4 text-muted-foreground">Closure, loan and withdrawal eligibility depend on the specific scheme rules and the official account record; the Government Savings Promotion General Rules do not set a universal formula. No entry is stored.</p><div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[10px]"><a href={CURRENT_SMALL_SAVINGS_SOURCE.notificationUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline">Government rate notice</a><a href={INDIA_POST_SAVINGS_URL} target="_blank" rel="noreferrer" className="text-primary hover:underline">India Post savings service path</a><a href="https://dea.gov.in/files/budget_division_documents/GSPR.pdf" target="_blank" rel="noreferrer" className="text-primary hover:underline">General Rules</a></div></Card>
  </div>;
}

function Summary({ journey, selected, rate, openingDate, actionDate, amount, onOpenCalculators }: { journey: ServiceJourney; selected: { name: string; short: string }; rate: CurrentSchemeRate; openingDate: string; actionDate: string; amount: string; onOpenCalculators?: () => void }) {
  const dateFacts = [openingDate ? `Start: ${new Date(openingDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}` : "Start date not entered", actionDate ? `Action: ${new Date(actionDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}` : "Action date not entered", amount ? `Amount recorded: ₹${Number(amount).toLocaleString("en-IN")}` : "Amount not entered"];
  const title = journey === "overview" ? "Selected scheme facts" : journey === "maturity" ? "Maturity route" : journey === "closure" ? "Closure route" : journey === "loan" ? "Loan / withdrawal route" : "Death-claim preparation";
  const detail = journey === "overview" ? `${selected.name} currently shows ${rate.label} in the reviewed India Post rate layer. Open the canonical calculator for a transparent calculation with your chosen amount and term.` : journey === "maturity" ? "India Post states that maturity payment is requested through the account-closure form and passbook. The exact account result must be confirmed against the official account record and applicable scheme terms." : journey === "closure" ? "The General Rules permit premature closure only where the selected scheme provides for it and its conditions are met. A local amount or penalty is not inferred from the entered date or balance." : journey === "loan" ? "Loans and partial withdrawals are allowed only where the selected scheme provides for them and under that scheme’s conditions. India Post lists eBanking routes for RD loan and PPF withdrawal/loan repayment, but eligibility and amount require the official account record." : "India Post lists the general nominee, legal-evidence and no-nomination/no-legal-evidence document routes for a savings death claim. The payment amount and claimant entitlement remain subject to official verification.";
  const documents = journey === "death" ? ["Claim form", "Death certificate", "Passbook / certificate", "Claimant ID and address proof", "Witness / legal-evidence documents where applicable"] : journey === "maturity" || journey === "closure" ? ["Applicable closure form", "Passbook / certificate", "Identity proof", "Official account statement if requested"] : journey === "loan" ? ["GSPR-3 Loan/Withdrawal form", "Passbook / account record", "Identity proof", "Scheme-specific supporting documents if requested"] : ["Account/passbook details", "Current rate period", "Selected term and deposit amount for calculator"];
  return <Card className="overflow-hidden border-teal-200 dark:border-teal-900/70"><div className="border-b border-teal-200 bg-teal-50/60 p-3 dark:border-teal-900/70 dark:bg-teal-950/20"><div className="flex items-start gap-2"><CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-300" /><div><p className="text-xs font-bold">{title} · {selected.short}</p><p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">Information and preparation only—not an account instruction, eligibility decision or sanctioned amount.</p></div></div></div><div className="space-y-3 p-3 sm:p-4"><div className="grid grid-cols-1 gap-2 sm:grid-cols-3">{dateFacts.map((fact) => <div key={fact} className="rounded-md border border-border bg-muted/25 p-2 text-[10px] font-semibold leading-4">{fact}</div>)}</div><p className="rounded-lg border border-teal-200 bg-teal-50/60 p-3 text-xs leading-5 text-teal-950 dark:border-teal-900 dark:bg-teal-950/20 dark:text-teal-100">{detail}</p><div><p className="mb-1.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Prepare these records</p><div className="grid gap-1.5 sm:grid-cols-2">{documents.map((document) => <div key={document} className="flex items-start gap-1.5 rounded-md border border-border bg-card p-2 text-[10px]"><FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />{document}</div>)}</div></div><div className="flex flex-wrap gap-2 border-t border-border pt-3">{onOpenCalculators && <Button type="button" size="sm" className="h-8 text-xs" onClick={onOpenCalculators}>Open Postal Calculators <Calculator className="ml-1 h-3 w-3" /></Button>}<a href={INDIA_POST_SAVINGS_URL} target="_blank" rel="noreferrer" className="inline-flex h-8 items-center rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent">India Post savings service <ExternalLink className="ml-1 h-3 w-3" /></a></div></div></Card>;
}

function Field({ label, hint, children }: { label: string; hint: string; children: React.ReactNode }) { return <div className="min-w-0"><Label className="text-[10px] font-semibold">{label}</Label>{children}<p className="mt-0.5 text-[8px] leading-3 text-muted-foreground">{hint}</p></div>; }
