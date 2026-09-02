"use client";
import { type ReactNode, useMemo, useState } from "react";
import {
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CircleAlert,
  ClipboardCheck,
  ExternalLink,
  FileText,
  HeartPulse,
  Landmark,
  ShieldCheck,
  TrendingUp,
  WalletCards,
  Printer,
  Share2,
  BarChart3,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  activeRiskDate,
  ageOnDate,
  BONUS_RATE_SOURCE,
  BONUS_RATES_FY2026_27,
  calculateSurrenderPreview,
  CUSTOMER_GUIDELINES_URL,
  DeathType,
  DEATH_SOP_URL,
  EaPlanOption,
  eaPlanOptionsForEntryAge,
  formatInr,
  InsuranceFamily,
  InsuranceJourney,
  LOAN_SOP_URL,
  MATURITY_SOP_URL,
  monthsBetween,
  PLI_INFO_URL,
  PLI_PORTAL_URL,
  PLI_QUOTE_URL,
  PolicyClass,
  PolicyStatus,
  policyServiceEligibility,
  POSTAL_INSURANCE_POLICIES,
  PREMIUM_TABLE_AVAILABLE_CODES,
  PremiumFrequency,
  RPLI_INFO_URL,
  SURRENDER_SOP_URL,
  TERMINAL_BONUS_MIN_TERM_YEARS,
  TERMINAL_BONUS_SOURCE,
} from "@/lib/insuranceIntelligence";

interface FormState {
  family: InsuranceFamily;
  policyCode: string;
  policyNumber: string;
  dateOfBirth: string;
  policyTermYears: string;
  sumAssured: string;
  premiumAmount: string;
  premiumFrequency: PremiumFrequency;
  acceptanceDate: string;
  revivalDate: string;
  maturityDate: string;
  eventDate: string;
  premiumsPaid: string;
  totalPremiumsPayable: string;
  policyStatus: PolicyStatus;
  outstandingLoan: string;
  deathType: DeathType;
  hasNominee: boolean;
  officialSurrenderFactor: string;
  officialProportionateBonus: string;
  officialMaturityBonus: string;
  officialMaturityDeductions: string;
}

type InsuranceFeature = "new-policy" | "claims";
type ClaimDetailTab = "overview" | "documents" | "branch";

const initialForm: FormState = {
  family: "PLI",
  policyCode: "pli-ea",
  policyNumber: "",
  dateOfBirth: "",
  policyTermYears: "",
  sumAssured: "",
  premiumAmount: "",
  premiumFrequency: "Monthly",
  acceptanceDate: "",
  revivalDate: "",
  maturityDate: "",
  eventDate: "",
  premiumsPaid: "",
  totalPremiumsPayable: "",
  policyStatus: "unknown",
  outstandingLoan: "",
  deathType: "natural",
  hasNominee: true,
  officialSurrenderFactor: "",
  officialProportionateBonus: "",
  officialMaturityBonus: "",
  officialMaturityDeductions: "",
};

const journeys: Array<{ id: InsuranceJourney; label: string; icon: typeof ClipboardCheck; description: string }> = [
  { id: "profile", label: "Policy profile", icon: ClipboardCheck, description: "Record the policy facts" },
  { id: "maturity", label: "Maturity", icon: CalendarDays, description: "Maturity / survival benefit" },
  { id: "surrender", label: "Surrender", icon: WalletCards, description: "Premature closure route" },
  { id: "loan", label: "Loan", icon: Landmark, description: "Official loan quote route" },
  { id: "death", label: "Death claim", icon: HeartPulse, description: "Claim classification and documents" },
];

type OfficialMaturityOption = { value: string; label: string; detail: string; source: string };
const OFFICIAL_MATURITY_OPTIONS: Record<string, OfficialMaturityOption[]> = {
  "pli-wla": [{ value: "age-80", label: "Maturity at age 80", detail: "Assured amount with accrued bonus is payable at age 80 or on earlier death, subject to the policy being in force.", source: "Official plan / quote confirmation required" }],
  "pli-ea": [35, 40, 45, 50, 55, 58, 60].map((age) => ({ value: `age-${age}`, label: `Maturity age ${age}`, detail: "Select only when this maturity age is available for the customer in the official quote.", source: "Official plan / quote confirmation required" })),
  "pli-cwla": [],
  "pli-aea": [],
  "pli-ys": [],
  "pli-child": [],
  "rpli-wla": [{ value: "age-80", label: "Maturity at age 80", detail: "Assured amount with accrued bonus is payable at age 80 or on earlier death, subject to the policy being in force.", source: "RPLI official plan guide" }],
  "rpli-ea": [35, 40, 45, 50, 55, 58, 60].map((age) => ({ value: `age-${age}`, label: `Maturity age ${age}`, detail: "Select only when this maturity age is available for the customer in the official quote.", source: "RPLI official plan guide" })),
  "rpli-cwla": [],
  "rpli-aea": [
    { value: "term-15", label: "15-year term", detail: "Survival milestones at years 6, 9 and 12; 40% with accrued bonus at maturity.", source: "RPLI official plan guide" },
    { value: "term-20", label: "20-year term", detail: "Survival milestones at years 8, 12 and 16; 40% with accrued bonus at maturity.", source: "RPLI official plan guide" },
  ],
  "rpli-priya": [{ value: "term-10", label: "10-year term", detail: "10-year rural money-back policy; confirm current quote before relying on benefits.", source: "RPLI official plan guide" }],
  "rpli-child": [],
};

function officialMaturityOptions(policyCode: string): OfficialMaturityOption[] {
  return OFFICIAL_MATURITY_OPTIONS[policyCode] ?? [];
}
function asNumber(value: string): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}
function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}
function maturityDateFromTerm(startDate: string, policyTermYears: number): string | null {
  if (!startDate || !Number.isInteger(policyTermYears) || policyTermYears <= 0) return null;
  const date = new Date(`${startDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  date.setFullYear(date.getFullYear() + policyTermYears);
  return date.toISOString().slice(0, 10);
}
function paymentsPerYear(frequency: PremiumFrequency): number {
  return frequency === "Monthly" ? 12 : frequency === "Quarterly" ? 4 : frequency === "Half-yearly" ? 2 : 1;
}
function openExternal(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}
function sharePostalSummary(policy: string, family: string) {
  const text = `${family} ${policy} planning summary — For planning reference only. Verify premium, maturity, bonus and claim values through the official policy record or quote.`;
  if (typeof navigator !== "undefined" && navigator.share) {
    void navigator.share({ title: `${family} ${policy} planning summary`, text });
  } else if (typeof navigator !== "undefined" && navigator.clipboard) {
    void navigator.clipboard.writeText(text);
  }
}
function policyDiscussionGuide(policyClass: PolicyClass) {
  const guides: Record<PolicyClass, { title: string; focus: string; confirm: string }> = {
    WLA: { title: "Whole-life policy structure", focus: "Review the longer-duration protection structure and the customer's premium commitment.", confirm: "Ask the official quote for the applicable premium-ceasing / maturity details." },
    EA: { title: "Endowment policy structure", focus: "Compare the customer's selected maturity scenario with the intended sum assured and payment commitment.", confirm: "Ask the official quote for the plan-specific maturity schedule and premium." },
    CWLA: { title: "Convertible policy structure", focus: "Discuss the convertible policy structure before the customer commits to an option.", confirm: "Ask the official quote for the applicable conversion and premium terms." },
    AEA: { title: "Anticipated-endowment structure", focus: "Discuss the anticipated-endowment policy structure and the customer's chosen planning horizon.", confirm: "Ask the official quote for the applicable policy schedule and benefit terms." },
    YS: { title: "Joint-life policy structure", focus: "Review the joint-life policy route and the facts required for an official couple-policy quote.", confirm: "Ask the official quote for joint-life eligibility, term and premium conditions." },
    CHILD: { title: "Children-policy structure", focus: "Review the children-policy route and the policyholder/child facts required for an official quote.", confirm: "Ask the official quote for child-policy eligibility, term and premium conditions." },
    PRIYA: { title: "10-year rural money-back structure", focus: "Review the official 10-year rural policy route and its customer-specific quote details.", confirm: "Ask the official quote to confirm the current Gram Priya term, premium and benefit schedule." },
  };
  return guides[policyClass];
}

// ── Plan-grid card colours by maturity age ──────────────────────────────────
const PLAN_CARD_PALETTE = [
  { border: "border-emerald-200 dark:border-emerald-900/70", bg: "bg-emerald-50/60 dark:bg-emerald-950/20", badge: "bg-emerald-600", highlight: "text-emerald-800 dark:text-emerald-200" },
  { border: "border-sky-200 dark:border-sky-900/70", bg: "bg-sky-50/60 dark:bg-sky-950/20", badge: "bg-sky-600", highlight: "text-sky-800 dark:text-sky-200" },
  { border: "border-violet-200 dark:border-violet-900/70", bg: "bg-violet-50/60 dark:bg-violet-950/20", badge: "bg-violet-600", highlight: "text-violet-800 dark:text-violet-200" },
  { border: "border-amber-200 dark:border-amber-900/70", bg: "bg-amber-50/60 dark:bg-amber-950/20", badge: "bg-amber-600", highlight: "text-amber-800 dark:text-amber-200" },
  { border: "border-rose-200 dark:border-rose-900/70", bg: "bg-rose-50/60 dark:bg-rose-950/20", badge: "bg-rose-600", highlight: "text-rose-800 dark:text-rose-200" },
  { border: "border-teal-200 dark:border-teal-900/70", bg: "bg-teal-50/60 dark:bg-teal-950/20", badge: "bg-teal-600", highlight: "text-teal-800 dark:text-teal-200" },
  { border: "border-orange-200 dark:border-orange-900/70", bg: "bg-orange-50/60 dark:bg-orange-950/20", badge: "bg-orange-600", highlight: "text-orange-800 dark:text-orange-200" },
];

function PlanOptionCard({ plan, index, sumAssured }: { plan: EaPlanOption; index: number; sumAssured: number; key?: number }) {
  const [expanded, setExpanded] = useState(false);
  const pal = PLAN_CARD_PALETTE[index % PLAN_CARD_PALETTE.length];
  const gain = plan.bonus.maturityEstimate - plan.totalPremium;
  const hasTerminal = plan.bonus.terminalBonus > 0;

  return (
    <div className={`rounded-xl border ${pal.border} ${pal.bg} overflow-hidden shadow-sm`}>
      {/* Header */}
      <div className="flex items-center justify-between gap-2 px-3 py-2">
        <div className="flex items-center gap-2">
          <span className={`rounded-md px-2 py-0.5 text-[10px] font-black text-white shadow-sm ${pal.badge}`}>Age {plan.maturityAge}</span>
          {hasTerminal && <span className="rounded-md border border-amber-400/40 bg-amber-100 px-1.5 py-0.5 text-[8px] font-bold text-amber-800 dark:bg-amber-950/30 dark:text-amber-200">+Terminal</span>}
        </div>
        <span className="text-[9px] text-muted-foreground">{plan.termYears} yr term</span>
      </div>

      {/* Monthly premium — the hero number */}
      <div className="px-3 pb-2">
        <p className="text-[8px] uppercase tracking-wide text-muted-foreground">Monthly premium</p>
        <p className={`text-2xl font-black leading-none ${pal.highlight}`}>{formatInr(plan.monthlyPremium)}<span className="ml-1 text-[10px] font-semibold text-muted-foreground">/mo</span></p>
      </div>

      {/* Key stats row */}
      <div className="grid grid-cols-2 gap-1 px-3 pb-2">
        <PlanMini label="Total paid" value={formatInr(plan.totalPremium)} />
        <PlanMini label="Est. maturity" value={formatInr(plan.bonus.maturityEstimate)} bold />
      </div>

      {/* Gain bar */}
      <div className="mx-3 mb-2 flex items-center gap-1.5 rounded-md border border-white/80 bg-white/60 px-2 py-1.5 dark:border-border dark:bg-background/40">
        <TrendingUp className="h-3 w-3 shrink-0 text-emerald-600" />
        <span className="text-[9px] text-muted-foreground">Est. gain</span>
        <span className="ml-auto text-[10px] font-black text-emerald-700 dark:text-emerald-300">{gain > 0 ? "+" : ""}{formatInr(gain)}</span>
      </div>

      {/* Expandable detail */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between gap-1 border-t border-white/60 px-3 py-1.5 text-[9px] text-muted-foreground hover:bg-white/40 dark:border-border dark:hover:bg-white/5"
      >
        <span>Breakdown</span>
        {expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
      </button>

      {expanded && (
        <div className="grid grid-cols-2 gap-1 border-t border-white/60 px-3 py-2 dark:border-border">
          <PlanMini label="Sum assured" value={formatInr(sumAssured)} />
          <PlanMini label={`Bonus (₹52/₹1k × ${plan.termYears}yr)`} value={formatInr(plan.bonus.totalBonusAtMaturity)} />
          {hasTerminal && <PlanMini label={`Terminal (${plan.termYears}yr ≥ ${TERMINAL_BONUS_MIN_TERM_YEARS}yr)`} value={formatInr(plan.bonus.terminalBonus)} />}
          <PlanMini label="Annual bonus" value={`${formatInr(plan.bonus.annualBonusAmount)}/yr`} />
        </div>
      )}
    </div>
  );
}

function PlanMini({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="rounded-md border border-white/80 bg-white/60 px-2 py-1 dark:border-border dark:bg-background/40">
      <p className="text-[8px] leading-3 text-muted-foreground">{label}</p>
      <p className={`mt-0.5 text-[10px] leading-4 ${bold ? "font-black" : "font-semibold"}`}>{value}</p>
    </div>
  );
}

// ── RPLI bonus reference table row ─────────────────────────────────────────
function BonusRateRow({ label, rate }: { label: string; rate: number }) {
  return (
    <div className="flex items-center justify-between rounded-md border border-border bg-muted/25 px-2.5 py-1.5">
      <span className="text-[10px]">{label}</span>
      <span className="text-[10px] font-black text-emerald-700 dark:text-emerald-300">₹{rate}/₹1,000/yr</span>
    </div>
  );
}

export default function PostalInsuranceIntelligence() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [feature, setFeature] = useState<InsuranceFeature | null>(null);
  const [journey, setJourney] = useState<InsuranceJourney>("profile");
  const [claimDetailTab, setClaimDetailTab] = useState<ClaimDetailTab>("overview");
  const [selectedClaim, setSelectedClaim] = useState<InsuranceJourney | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [showCalculationDetails, setShowCalculationDetails] = useState(false);
  const [showBonusRates, setShowBonusRates] = useState(false);

  const policyOptions = useMemo(() => POSTAL_INSURANCE_POLICIES.filter((policy) => policy.family === form.family), [form.family]);
  const selectedPolicy = useMemo(
    () => policyOptions.find((policy) => policy.code === form.policyCode) ?? policyOptions[0],
    [form.policyCode, policyOptions],
  );
  const selectedOfficialMaturityOption = officialMaturityOptions(selectedPolicy.code).find((option) => option.value === form.policyTermYears);
  const sumAssured = asNumber(form.sumAssured);
  const profileAge = ageOnDate(form.dateOfBirth);
  const policyTermYears = selectedOfficialMaturityOption?.value.startsWith("term-")
    ? asNumber(selectedOfficialMaturityOption.value.replace("term-", ""))
    : selectedOfficialMaturityOption?.value.startsWith("age-") && profileAge !== null
      ? Math.max(0, asNumber(selectedOfficialMaturityOption.value.replace("age-", "")) - profileAge)
      : 0;
  const termBasedMaturityDate = maturityDateFromTerm(form.acceptanceDate, policyTermYears);
  const scheduledPremiumCount = policyTermYears > 0 ? policyTermYears * paymentsPerYear(form.premiumFrequency) : null;
  const scheduledPremiumCommitment = scheduledPremiumCount !== null && asNumber(form.premiumAmount) > 0 ? scheduledPremiumCount * asNumber(form.premiumAmount) : null;
  const premiumsPaid = asNumber(form.premiumsPaid);
  const totalPremiumsPayable = asNumber(form.totalPremiumsPayable);
  const journeyDate = journey === "death" ? form.eventDate : journey === "surrender" ? form.eventDate : todayIso();
  const riskDate = activeRiskDate(form.acceptanceDate, form.revivalDate);
  const monthsSinceRiskDate = monthsBetween(riskDate, journeyDate);
  const assessment = policyServiceEligibility(journey, selectedPolicy.policyClass, monthsSinceRiskDate, premiumsPaid, form.policyStatus);
  const surrenderPreview = calculateSurrenderPreview({
    sumAssured,
    premiumsPaid,
    totalPremiumsPayable,
    officialSurrenderFactorPercent: form.officialSurrenderFactor === "" ? undefined : asNumber(form.officialSurrenderFactor),
    officialProportionateBonus: form.officialProportionateBonus === "" ? undefined : asNumber(form.officialProportionateBonus),
  });
  const maturityReached = Boolean(form.maturityDate && form.maturityDate <= todayIso());
  const hasOfficialMaturityInputs = (feature === "new-policy" || journey === "maturity") && sumAssured > 0 && form.officialMaturityBonus !== "" && form.officialMaturityDeductions !== "";
  const officialRecordMaturityArithmetic = hasOfficialMaturityInputs ? sumAssured + asNumber(form.officialMaturityBonus) - asNumber(form.officialMaturityDeductions) : null;
  const officialRecordReturnDifference = officialRecordMaturityArithmetic !== null && scheduledPremiumCommitment !== null
    ? officialRecordMaturityArithmetic - scheduledPremiumCommitment
    : null;

  // ── Plan grid (DOB-driven, PLI EA, ages 19–36) ─────────────────────────
  const planGridOptions = useMemo(() => {
    if (!PREMIUM_TABLE_AVAILABLE_CODES.includes(selectedPolicy.code) || profileAge === null || sumAssured <= 0) return [];
    return eaPlanOptionsForEntryAge(profileAge, sumAssured);
  }, [selectedPolicy.code, profileAge, sumAssured]);
  const planGridAvailable = planGridOptions.length > 0 && feature === "new-policy";
  // ─────────────────────────────────────────────────────────────────────────

  const newPolicyBasicsEntered = Boolean(form.dateOfBirth && form.sumAssured && form.premiumAmount && form.acceptanceDate);
  const newPolicyRoadmapVisible = feature === "new-policy" && newPolicyBasicsEntered && profileAge !== null;
  const featureJourneys = feature === "claims" ? journeys.filter((item) => item.id !== "profile") : [];

  const setValue = <Key extends keyof FormState>(key: Key, value: FormState[Key]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };
  const switchFamily = (family: InsuranceFamily) => {
    const firstPolicy = POSTAL_INSURANCE_POLICIES.find((policy) => policy.family === family)!;
    setForm((current) => ({ ...current, family, policyCode: firstPolicy.code }));
    setShowResult(false);
  };
  const switchFeature = (nextFeature: InsuranceFeature) => {
    setFeature(nextFeature);
    setJourney(nextFeature === "new-policy" ? "profile" : "maturity");
    setClaimDetailTab("overview");
    setSelectedClaim(null);
    setShowResult(false);
  };

  const docs = journey === "death"
    ? ["Death claim application", "Original policy bond or Letter of Indemnity", "Death certificate", "Claimant identity and address proof", "Cancelled cheque / account details", ...(form.hasNominee ? [] : ["Succession certificate, letter of administration or probate of will"]), ...(form.deathType === "unnatural" ? ["FIR", "Post-mortem report", "Indemnity bond"] : [])]
    : journey === "surrender"
      ? ["Surrender claim form", "Consent to the system-generated Surrender Quote", "Original policy bond or Letter of Indemnity", "Identity/address proof", "Premium receipt book or Document of Credit", "Loan receipt book if relevant", "Cancelled cheque / POSB passbook"]
      : journey === "loan"
        ? ["Loan application", "Policy bond", "Premium receipt book or Document of Credit", "Identity/address proof", "Loan repayment receipt book if relevant", "Cancelled cheque / POSB passbook"]
        : ["Maturity/survival benefit claim form", "Original policy bond or Letter of Indemnity", "Identity/address proof", "Premium receipt book or Document of Credit", "Loan receipt book if relevant", "Cancelled cheque / POSB passbook"];
  const sourceForJourney = journey === "death" ? DEATH_SOP_URL : journey === "surrender" ? SURRENDER_SOP_URL : journey === "loan" ? LOAN_SOP_URL : MATURITY_SOP_URL;

  return (
    <div className="space-y-4">
      {/* ── Header ─────────────────────────────────────────────────── */}
      <header className="rounded-xl border border-rose-200 bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50 p-3.5 dark:border-rose-900/70 dark:from-rose-950/30 dark:via-orange-950/20 dark:to-amber-950/15">
        <div className="flex items-start gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 text-white shadow-md shadow-rose-500/20">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <h2 className="text-sm font-black">Postal Insurance Intelligence</h2>
              <Badge variant="outline" className="h-5 border-rose-300 bg-white/70 px-1.5 text-[8px] text-rose-800 dark:bg-background/40 dark:text-rose-200">PLI &amp; RPLI</Badge>
            </div>
            <p className="mt-1 text-[11px] leading-4 text-muted-foreground">Enter DOB + sum assured → see every PLI EA plan option with live premium and maturity estimates. For claims and other policy types, use the case builder below.</p>
          </div>
        </div>
      </header>

      {/* ── FY 2026-27 Bonus Rates reference panel ──────────────────── */}
      <Card className="overflow-hidden border-emerald-200 dark:border-emerald-900/70">
        <button
          type="button"
          onClick={() => setShowBonusRates((v) => !v)}
          className="flex w-full items-center justify-between gap-2 bg-emerald-600 px-3 py-2.5 text-white"
        >
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 shrink-0" />
            <span className="text-xs font-black">FY 2026-27 Bonus Rates — official declared rates</span>
          </div>
          {showBonusRates ? <ChevronUp className="h-4 w-4 shrink-0" /> : <ChevronDown className="h-4 w-4 shrink-0" />}
        </button>
        {showBonusRates && (
          <div className="p-3 space-y-3">
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="space-y-1.5">
                <p className="text-[9px] font-black uppercase tracking-wider text-muted-foreground">PLI (Postal Life Insurance)</p>
                <BonusRateRow label="Suraksha — Whole Life" rate={BONUS_RATES_FY2026_27.PLI.WLA!} />
                <BonusRateRow label="Santosh — Endowment / Yugal Suraksha / Child" rate={BONUS_RATES_FY2026_27.PLI.EA!} />
                <BonusRateRow label="Sumangal — Anticipated Endowment" rate={BONUS_RATES_FY2026_27.PLI.AEA!} />
                <BonusRateRow label="Suvidha — Convertible WLA (pre-conversion)" rate={BONUS_RATES_FY2026_27.PLI.CWLA!} />
              </div>
              <div className="space-y-1.5">
                <p className="text-[9px] font-black uppercase tracking-wider text-muted-foreground">RPLI (Rural Postal Life Insurance)</p>
                <BonusRateRow label="Gram Suraksha — Whole Life" rate={BONUS_RATES_FY2026_27.RPLI.WLA!} />
                <BonusRateRow label="Gram Santosh — Endowment / Bal Jeevan Bima" rate={BONUS_RATES_FY2026_27.RPLI.EA!} />
                <BonusRateRow label="Gram Sumangal / Gram Priya — AEA" rate={BONUS_RATES_FY2026_27.RPLI.AEA!} />
                <BonusRateRow label="Gram Suvidha — CWLA (pre-conversion)" rate={BONUS_RATES_FY2026_27.RPLI.CWLA!} />
              </div>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-2.5 dark:border-amber-900 dark:bg-amber-950/20">
              <p className="text-[9px] font-bold text-amber-950 dark:text-amber-100">Terminal bonus (20-year+ WLA/EA policies)</p>
              <p className="mt-0.5 text-[9px] leading-4 text-amber-950/80 dark:text-amber-100/80">₹20 per ₹10,000 sum assured · max ₹1,000 · payable at maturity or death for eligible Whole Life and Endowment Assurance policies with a term of 20 years or more.</p>
              <p className="mt-1 text-[8px] text-amber-950/60 dark:text-amber-100/60">{TERMINAL_BONUS_SOURCE}</p>
            </div>
            <p className="text-[8px] leading-3 text-muted-foreground">{BONUS_RATE_SOURCE.label} · {BONUS_RATE_SOURCE.detail}</p>
          </div>
        )}
      </Card>

      {/* ── Feature selector ─────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-2 sm:max-w-md">
        {(["PLI", "RPLI"] as InsuranceFamily[]).map((family) => (
          <Button key={family} type="button" variant={form.family === family ? "default" : "outline"} className="h-auto min-h-11 justify-start px-3 py-2 text-left" onClick={() => switchFamily(family)}>
            <div>
              <p className="text-xs font-bold">{family}</p>
              <p className="text-[9px] font-normal text-muted-foreground">{family === "PLI" ? "Govt employee · up to ₹50 lakh" : "Rural residents · up to ₹10 lakh"}</p>
            </div>
          </Button>
        ))}
      </div>

      {feature === null && (
        <div className="grid grid-cols-2 gap-2">
          <button type="button" onClick={() => switchFeature("new-policy")} className="rounded-xl border border-violet-200 bg-gradient-to-br from-violet-50 to-sky-50 p-3 text-left shadow-sm hover:shadow-md dark:border-violet-900/70 dark:from-violet-950/20 dark:to-sky-950/10">
            <ClipboardCheck className="h-5 w-5 text-violet-600 dark:text-violet-400" />
            <p className="mt-1.5 text-xs font-black">New / explore policy</p>
            <p className="mt-0.5 text-[9px] leading-4 text-muted-foreground">DOB-based plan grid with real premium and maturity estimates</p>
          </button>
          <button type="button" onClick={() => switchFeature("claims")} className="rounded-xl border border-rose-200 bg-gradient-to-br from-rose-50 to-orange-50 p-3 text-left shadow-sm hover:shadow-md dark:border-rose-900/70 dark:from-rose-950/20 dark:to-orange-950/10">
            <BadgeCheck className="h-5 w-5 text-rose-600 dark:text-rose-400" />
            <p className="mt-1.5 text-xs font-black">Existing policy / claim</p>
            <p className="mt-0.5 text-[9px] leading-4 text-muted-foreground">Build a claim or service case with document checklist</p>
          </button>
        </div>
      )}

      {/* ── Input form card ──────────────────────────────────────────── */}
      {feature !== null && (
        <Card className="overflow-hidden border-violet-200 dark:border-violet-900/70">
          <div className="flex items-center justify-between gap-2 border-b border-violet-200 bg-violet-600 px-3 py-2.5 text-white dark:border-violet-900">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-violet-100">{form.family} · {feature === "new-policy" ? "Plan explorer" : "Claim builder"}</p>
              <h3 className="mt-0.5 text-sm font-black">{feature === "new-policy" ? "Enter customer details" : "Build case record"}</h3>
            </div>
            <button type="button" onClick={() => { setFeature(null); setShowResult(false); }} className="rounded-md border border-white/30 px-2 py-1 text-[9px] text-white hover:bg-white/10">Back</button>
          </div>

          <div className="space-y-3 p-3 sm:p-4">
            {/* Policy family tabs */}
            <div className="flex gap-1.5 overflow-x-auto">
              {policyOptions.map((policy) => (
                <button key={policy.code} type="button" onClick={() => setValue("policyCode", policy.code)}
                  className={`shrink-0 rounded-md border px-2.5 py-1.5 text-[10px] font-semibold transition-colors ${selectedPolicy.code === policy.code ? "border-violet-600 bg-violet-600 text-white" : "border-border bg-card text-muted-foreground hover:border-violet-300"}`}>
                  {policy.shortLabel}
                </button>
              ))}
            </div>

            {feature === "claims" && (
              <div className="flex gap-1 overflow-x-auto">
                {featureJourneys.map((j) => (
                  <button key={j.id} type="button" onClick={() => { setJourney(j.id); setSelectedClaim(j.id); setShowResult(false); }}
                    className={`flex shrink-0 items-center gap-1 rounded-md border px-2.5 py-1.5 text-[10px] font-semibold transition-colors ${journey === j.id ? "border-rose-500 bg-rose-500 text-white" : "border-border bg-card text-muted-foreground hover:border-rose-300"}`}>
                    <j.icon className="h-3 w-3" />{j.label}
                  </button>
                ))}
              </div>
            )}

            {/* Core fields */}
            <div className="grid gap-2 sm:grid-cols-2">
              <Field label="Date of birth" hint="Determines entry age and available plan terms">
                <Input type="date" value={form.dateOfBirth} onChange={(e) => setValue("dateOfBirth", e.target.value)} className="h-9 text-xs" />
              </Field>
              <Field label="Sum assured (₹)" hint="Amount of cover — not the premium">
                <Input type="number" inputMode="numeric" min="0" value={form.sumAssured} onChange={(e) => setValue("sumAssured", e.target.value)} placeholder="e.g. 500000" className="h-9 text-xs" />
              </Field>
              {feature === "claims" && (
                <>
                  <Field label="Acceptance date" hint="Date from policy bond — start of risk">
                    <Input type="date" value={form.acceptanceDate} onChange={(e) => setValue("acceptanceDate", e.target.value)} className="h-9 text-xs" />
                  </Field>
                  <Field label="Revival date" hint="Latest revival — leave blank if never lapsed">
                    <Input type="date" value={form.revivalDate} onChange={(e) => setValue("revivalDate", e.target.value)} className="h-9 text-xs" />
                  </Field>
                  <Field label="Premiums paid" hint="Number of instalments, not rupee amount">
                    <Input type="number" inputMode="numeric" min="0" value={form.premiumsPaid} onChange={(e) => setValue("premiumsPaid", e.target.value)} placeholder="Count" className="h-9 text-xs" />
                  </Field>
                  <Field label="Policy status" hint="From the official policy record">
                    <select value={form.policyStatus} onChange={(e) => setValue("policyStatus", e.target.value as PolicyStatus)} className="h-9 w-full rounded-md border border-input bg-background px-3 text-xs">
                      <option value="in-force">In force</option>
                      <option value="lapsed">Lapsed</option>
                      <option value="unknown">Unknown</option>
                    </select>
                  </Field>
                  {journey === "surrender" && (
                    <>
                      <Field label="Official surrender factor (%)" hint="From the system-generated Surrender Quote only">
                        <Input type="number" inputMode="numeric" min="0" max="100" value={form.officialSurrenderFactor} onChange={(e) => setValue("officialSurrenderFactor", e.target.value)} placeholder="Official value" className="h-9 text-xs" />
                      </Field>
                      <Field label="Official proportionate bonus (₹)" hint="From the Surrender Quote — do not estimate">
                        <Input type="number" inputMode="numeric" min="0" value={form.officialProportionateBonus} onChange={(e) => setValue("officialProportionateBonus", e.target.value)} placeholder="Official value" className="h-9 text-xs" />
                      </Field>
                    </>
                  )}
                  {journey === "death" && (
                    <>
                      <Field label="Date of death" hint="Enter to classify the case">
                        <Input type="date" value={form.eventDate} onChange={(e) => setValue("eventDate", e.target.value)} className="h-9 text-xs" />
                      </Field>
                      <Field label="Type of death" hint="Affects required documents">
                        <select value={form.deathType} onChange={(e) => setValue("deathType", e.target.value as DeathType)} className="h-9 w-full rounded-md border border-input bg-background px-3 text-xs">
                          <option value="natural">Natural</option>
                          <option value="unnatural">Unnatural / accidental</option>
                        </select>
                      </Field>
                      <Field label="Nominee present?" hint="Affects document list">
                        <select value={form.hasNominee ? "yes" : "no"} onChange={(e) => setValue("hasNominee", e.target.value === "yes")} className="h-9 w-full rounded-md border border-input bg-background px-3 text-xs">
                          <option value="yes">Yes</option>
                          <option value="no">No</option>
                        </select>
                      </Field>
                    </>
                  )}
                  {(journey === "loan" || journey === "maturity" || journey === "surrender") && (
                    <Field label="Outstanding loan (₹)" hint="Do not estimate deductions">
                      <Input type="number" inputMode="numeric" min="0" value={form.outstandingLoan} onChange={(e) => setValue("outstandingLoan", e.target.value)} placeholder="Optional" className="h-9 text-xs" />
                    </Field>
                  )}
                </>
              )}
              {feature === "new-policy" && (
                <>
                  <Field label="Planning start date" hint="Proposed acceptance date">
                    <Input type="date" value={form.acceptanceDate} onChange={(e) => setValue("acceptanceDate", e.target.value)} className="h-9 text-xs" />
                  </Field>
                  <Field label="Premium per instalment (₹)" hint="Enter after you see the plan cards below">
                    <Input type="number" inputMode="numeric" min="0" value={form.premiumAmount} onChange={(e) => setValue("premiumAmount", e.target.value)} placeholder="From plan card" className="h-9 text-xs" />
                  </Field>
                  <Field label="Premium frequency" hint="">
                    <select value={form.premiumFrequency} onChange={(e) => setValue("premiumFrequency", e.target.value as PremiumFrequency)} className="h-9 w-full rounded-md border border-input bg-background px-3 text-xs">
                      <option>Monthly</option>
                      <option>Quarterly</option>
                      <option>Half-yearly</option>
                      <option>Annual</option>
                    </select>
                  </Field>
                </>
              )}
            </div>

            {feature === "claims" && (
              <Button type="button" onClick={() => setShowResult(true)} className="mt-1 h-9 w-full bg-gradient-to-r from-rose-600 to-orange-500 text-xs hover:from-rose-700 hover:to-orange-600">
                <BadgeCheck className="mr-1.5 h-4 w-4" />Build {journey} case summary
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* ── DOB-DRIVEN PLAN GRID — PLI EA, ages 19–36 ──────────────── */}
      {planGridAvailable && (
        <Card className="overflow-hidden border-emerald-200 dark:border-emerald-900/70">
          <div className="border-b border-emerald-200 bg-emerald-700 px-3 py-2.5 text-white dark:border-emerald-900">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-emerald-100">PLI Endowment Assurance — All plans</p>
                <h3 className="mt-0.5 text-sm font-black">Entry age {profileAge} · {formatInr(sumAssured)} sum assured</h3>
              </div>
              <Badge className="h-5 shrink-0 border-white/30 bg-white/15 px-1.5 text-[8px] text-white">{planGridOptions.length} options</Badge>
            </div>
            <p className="mt-1 text-[10px] leading-4 text-emerald-100">Each card shows the monthly premium and estimated maturity for one maturity-age option. All figures scale from the official reference table (₹1 lakh SA basis) and current FY 2026-27 bonus rates.</p>
          </div>

          {/* Source citation strip */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 border-b border-emerald-100 bg-emerald-50/80 px-3 py-1.5 text-[8px] text-emerald-900 dark:border-emerald-900/40 dark:bg-emerald-950/20 dark:text-emerald-200">
            <span><strong>Premium source:</strong> PLI EA table, compiled by Manu VR DPM, revised 26.06.2022 (Ver 4)</span>
            <span>·</span>
            <span><strong>Bonus source:</strong> {BONUS_RATE_SOURCE.detail} — ₹52/₹1,000 SA/yr</span>
            <span>·</span>
            <span>Planning estimate only — actual bonus re-declared annually</span>
          </div>

          <div className="p-3">
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {planGridOptions.map((plan, idx) => (
                <PlanOptionCard key={plan.maturityAge} plan={plan} index={idx} sumAssured={sumAssured} />
              ))}
            </div>

            {/* Terminal bonus note */}
            {planGridOptions.some((p) => p.bonus.terminalBonus > 0) && (
              <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50/70 p-2 dark:border-amber-900 dark:bg-amber-950/20">
                <p className="text-[9px] leading-4 text-amber-950 dark:text-amber-100"><strong>+Terminal bonus</strong> (cards marked with badge): ₹20/₹10,000 SA · max ₹1,000 · included above in "Est. maturity" for policies with 20-year+ terms · {TERMINAL_BONUS_SOURCE.split("·")[0]}</p>
              </div>
            )}

            {/* Age outside table note */}
            {profileAge !== null && (profileAge < 19 || profileAge > 36) && (
              <div className="mt-2 rounded-lg border border-dashed border-amber-300 bg-amber-50/70 p-2 dark:border-amber-800 dark:bg-amber-950/20">
                <p className="text-[10px] text-amber-950 dark:text-amber-100">Entry age {profileAge} is outside the reference table range (19–36). Use the official PLI quote route for an exact premium.</p>
                <Button size="sm" className="mt-2 h-8 text-[10px]" onClick={() => openExternal(PLI_QUOTE_URL)}>Open official PLI quote <ExternalLink className="ml-1 h-3 w-3" /></Button>
              </div>
            )}

            <p className="mt-2 text-[8px] leading-4 text-muted-foreground">Premium figures are for a ₹1,00,000 SA reference policy scaled to {formatInr(sumAssured)}. First-year monthly premium includes 4.5% service tax; renewal years are lower (2.25%). Maturity estimate = sum assured + reversionary bonus (current declared rate assumed for every future year) + terminal bonus where applicable. Verify with the official PLI Portal before any financial commitment.</p>
          </div>
        </Card>
      )}

      {/* ── Planning studio (maturity-age selector) ──────────────────── */}
      {newPolicyRoadmapVisible && !planGridAvailable && (
        <Card className="border-violet-200 bg-gradient-to-br from-violet-50 via-white to-sky-50 p-3 shadow-sm dark:border-violet-900/70 dark:from-violet-950/20 dark:via-background dark:to-sky-950/10 sm:p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-violet-700 dark:text-violet-300">Planning studio</p>
              <h3 className="mt-0.5 text-sm font-black">Official maturity options for this policy</h3>
              <p className="mt-1 max-w-2xl text-[10px] leading-4 text-muted-foreground">Premium and final maturity figures require the official quote for this policy class.</p>
            </div>
            <Badge variant="outline" className="border-violet-300 bg-white/70 text-[9px] text-violet-800 dark:bg-background/50 dark:text-violet-200">{officialMaturityOptions(selectedPolicy.code).length || "quote-required"} official options</Badge>
          </div>
          <div className="mt-3 rounded-lg border border-violet-200 bg-violet-50/60 p-2.5 dark:border-violet-900 dark:bg-violet-950/20">
            <p className="text-[10px] font-bold text-violet-950 dark:text-violet-100">Official maturity options for {selectedPolicy.label}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {officialMaturityOptions(selectedPolicy.code).length > 0
                ? officialMaturityOptions(selectedPolicy.code).map((option) => (
                    <button key={option.value} type="button" onClick={() => setValue("policyTermYears", option.value)}
                      className={"rounded-md border px-2 py-1 text-[9px] font-bold transition-colors " + (form.policyTermYears === option.value ? "border-violet-600 bg-violet-600 text-white" : "border-violet-200 bg-white/80 text-violet-950 hover:border-violet-400 dark:border-violet-800 dark:bg-background/40 dark:text-violet-100")}>
                      {option.label}
                    </button>
                  ))
                : <span className="rounded-md border border-dashed border-violet-300 bg-white/70 px-2 py-1 text-[9px] text-violet-900 dark:border-violet-800 dark:bg-background/40 dark:text-violet-100">No public plan-specific term table — official quote required</span>}
            </div>
          </div>
        </Card>
      )}

      {/* ── Claim result card ────────────────────────────────────────── */}
      {showResult && feature === "claims" && (
        <Card className="overflow-hidden border-rose-200 dark:border-rose-900/70">
          <div className="border-b border-rose-200 bg-rose-50/60 p-3 dark:border-rose-900/70 dark:bg-rose-950/20">
            <div className="flex items-start gap-2">
              <div className={`mt-0.5 rounded-full p-1 ${assessment.status === "ready" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : assessment.status === "not-ready" ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"}`}>
                {assessment.status === "ready" ? <CheckCircle2 className="h-3.5 w-3.5" /> : <CircleAlert className="h-3.5 w-3.5" />}
              </div>
              <div>
                <p className="text-xs font-bold">{assessment.title}</p>
                <p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">{assessment.detail}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-1 overflow-x-auto border-b border-rose-200 px-3 py-2 dak-scroll dark:border-rose-900">
            <ClaimTab active={claimDetailTab === "overview"} label="Overview" onClick={() => setClaimDetailTab("overview")} />
            <ClaimTab active={claimDetailTab === "documents"} label="Documents" onClick={() => setClaimDetailTab("documents")} />
            <ClaimTab active={claimDetailTab === "branch"} label="Branch visit" onClick={() => setClaimDetailTab("branch")} />
          </div>

          <div className="space-y-3 p-3 sm:p-4">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <MiniStat label="Policy" value={`${form.family} · ${selectedPolicy.shortLabel}`} />
              <MiniStat label="Policy duration" value={monthsSinceRiskDate === null ? "Enter dates" : `${monthsSinceRiskDate} months`} />
              <MiniStat label="Sum assured" value={sumAssured > 0 ? formatInr(sumAssured) : "Not entered"} />
              <MiniStat label="Premium record" value={premiumsPaid > 0 ? `${premiumsPaid} paid` : "Not entered"} />
            </div>

            {claimDetailTab === "overview" && journey === "maturity" && (
              <>
                <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-3 text-xs dark:border-blue-900 dark:bg-blue-950/20">
                  <p className="font-bold text-blue-900 dark:text-blue-100">Maturity / survival structure</p>
                  <p className="mt-1 leading-5 text-blue-950/80 dark:text-blue-100/80">The official maturity SOP describes the benefit as <strong>sum assured plus applicable bonus</strong>. {form.maturityDate ? maturityReached ? "Maturity date has arrived — prepare the official claim request." : "Maturity date has not yet arrived." : "Enter the policy-bond maturity date to check timing."}</p>
                </div>
                <div className="rounded-lg border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-3 dark:border-emerald-900 dark:from-emerald-950/25 dark:to-teal-950/20">
                  <p className="text-xs font-bold text-emerald-950 dark:text-emerald-100">Official-record maturity amount check</p>
                  <p className="mt-1 text-[10px] leading-4 text-emerald-950/80 dark:text-emerald-100/80">Copy the applicable bonus and deduction figures from the official policy record or authenticated quote.</p>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    <MiniStat label="Sum assured" value={sumAssured > 0 ? formatInr(sumAssured) : "Enter policy value"} />
                    <MiniStat label="Official bonus" value={form.officialMaturityBonus === "" ? "Required" : formatInr(asNumber(form.officialMaturityBonus))} />
                    <MiniStat label="Official deductions" value={form.officialMaturityDeductions === "" ? "Required" : formatInr(asNumber(form.officialMaturityDeductions))} />
                    <MiniStat label="Recorded arithmetic" value={officialRecordMaturityArithmetic === null ? "Copy both values" : formatInr(officialRecordMaturityArithmetic)} />
                  </div>
                </div>
              </>
            )}
            {claimDetailTab === "overview" && journey === "death" && (
              <div className="rounded-lg border border-violet-200 bg-violet-50/60 p-3 text-xs dark:border-violet-900 dark:bg-violet-950/20">
                <p className="font-bold text-violet-900 dark:text-violet-100">Death-claim case classification — not an approval</p>
                <p className="mt-1 leading-5 text-violet-950/80 dark:text-violet-100/80">{form.eventDate ? `The entered ${form.deathType} death date is assessed against the later of acceptance and revival date. ` : "Enter the death date to classify the case. "}The official approver verifies documents, policy status, premiums, bonus and any loan before a sanction or rejection.</p>
              </div>
            )}
            {claimDetailTab === "overview" && journey === "surrender" && (
              <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3 text-xs dark:border-amber-900 dark:bg-amber-950/20">
                <p className="font-bold text-amber-950 dark:text-amber-100">Surrender / premature closure preview</p>
                <p className="mt-1 leading-5 text-amber-950/80 dark:text-amber-100/80">{surrenderPreview.officialQuotePreview === null ? "Copy the official surrender factor and proportionate bonus to unlock the preview." : `Official-factor preview: ${formatInr(surrenderPreview.officialQuotePreview)} before any outstanding-loan treatment.`} The official Surrender Quote remains authoritative.</p>
              </div>
            )}
            {claimDetailTab === "overview" && journey === "loan" && (
              <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3 text-xs dark:border-sky-900 dark:bg-sky-950/20">
                <p className="font-bold text-sky-950 dark:text-sky-100">Official Loan Quote required</p>
                <p className="mt-1 leading-5 text-sky-950/80 dark:text-sky-100/80">The official loan SOP has the policy system create a Loan Quote with surrender value, admissible percentage, maximum/minimum loan, prior-loan amount and total bonus. Those values are not inferred here.</p>
              </div>
            )}
            {claimDetailTab === "documents" && (
              <div>
                <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Prepare these documents</p>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {docs.map((document) => (
                    <div key={document} className="flex items-start gap-1.5 rounded-md border border-border bg-card p-2 text-[10px]">
                      <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />{document}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {claimDetailTab === "branch" && (
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/40">
                <p className="text-xs font-bold">Before visiting the concerned branch</p>
                <p className="mt-1 text-[10px] leading-4 text-muted-foreground">Take the policy bond, premium receipt book/Document of Credit, photo ID/address proof, bank details and this local summary. Ask the concerned post office or authorised PLI/RPLI servicing branch to verify the official policy record and issue the applicable maturity, surrender or loan quote.</p>
              </div>
            )}

            <div className="flex flex-wrap gap-2 border-t border-border pt-3">
              <Button type="button" size="sm" className="h-8 bg-gradient-to-r from-rose-600 to-orange-500 text-xs hover:from-rose-700 hover:to-orange-600" onClick={() => window.print()}>
                <Printer className="mr-1.5 h-3.5 w-3.5" />Print
              </Button>
              <Button type="button" size="sm" variant="outline" className="h-8 text-xs" onClick={() => sharePostalSummary(selectedPolicy.label, form.family)}>
                <Share2 className="mr-1.5 h-3.5 w-3.5" />Share
              </Button>
              <Button type="button" size="sm" className="h-8 text-xs" onClick={() => openExternal(form.family === "PLI" ? PLI_QUOTE_URL : RPLI_INFO_URL)}>
                Official {form.family} route <ExternalLink className="ml-1 h-3 w-3" />
              </Button>
              <Button type="button" size="sm" variant="outline" className="h-8 text-xs" onClick={() => openExternal(sourceForJourney)}>
                Read official procedure <ExternalLink className="ml-1 h-3 w-3" />
              </Button>
            </div>
            <p className="text-[9px] leading-4 text-muted-foreground">For planning reference only. Final premium, maturity, bonus, surrender, loan and claim amounts are determined by the official India Post policy record and service process.</p>
          </div>
        </Card>
      )}

      {/* ── Official sources footer ──────────────────────────────────── */}
      <Card className="border-dashed p-3">
        <p className="text-[10px] font-bold">Official sources</p>
        <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[10px]">
          <a href={PLI_INFO_URL} target="_blank" rel="noreferrer" className="text-primary hover:underline">PLI information</a>
          <a href={RPLI_INFO_URL} target="_blank" rel="noreferrer" className="text-primary hover:underline">RPLI information</a>
          <a href={PLI_PORTAL_URL} target="_blank" rel="noreferrer" className="text-primary hover:underline">PLI customer portal</a>
          <a href={CUSTOMER_GUIDELINES_URL} target="_blank" rel="noreferrer" className="text-primary hover:underline">Customer guidelines</a>
          <a href={SURRENDER_SOP_URL} target="_blank" rel="noreferrer" className="text-primary hover:underline">Surrender SOP</a>
        </div>
      </Card>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <Label className="text-[10px] font-semibold">{label}</Label>
      {children}
      {hint && <p className="mt-0.5 text-[8px] leading-3 text-muted-foreground">{hint}</p>}
    </div>
  );
}
function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-muted/25 p-2">
      <p className="text-[8px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-0.5 break-words text-[10px] font-bold leading-4">{value}</p>
    </div>
  );
}
function ClaimTab({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick}
      className={`shrink-0 rounded-md border px-2.5 py-1.5 text-[10px] font-semibold transition-colors ${active ? "border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-600 dark:bg-rose-950/30 dark:text-rose-100" : "border-border bg-card text-muted-foreground hover:border-rose-300"}`}>
      {label}
    </button>
  );
}
