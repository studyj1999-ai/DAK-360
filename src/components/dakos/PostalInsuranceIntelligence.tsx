"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  ClipboardCheck,
  ExternalLink,
  FileText,
  HeartPulse,
  Landmark,
  ShieldCheck,
  WalletCards,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  CUSTOMER_GUIDELINES_URL,
  DEATH_SOP_URL,
  formatInr,
  InsuranceFamily,
  InsuranceJourney,
  LOAN_SOP_URL,
  MATURITY_SOP_URL,
  monthsBetween,
  PLI_INFO_URL,
  PLI_PORTAL_URL,
  PLI_QUOTE_URL,
  POSTAL_INSURANCE_POLICIES,
  PremiumFrequency,
  policyServiceEligibility,
  RPLI_INFO_URL,
  SURRENDER_SOP_URL,
  calculateSurrenderPreview,
  activeRiskDate,
  DeathType,
  PolicyStatus,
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

const TERM_PLANNER_YEARS = [7, 10, 15, 20, 25] as const;

function asNumber(value: string): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function calculateAge(dateOfBirth: string): number | null {
	if (!dateOfBirth) return null;
	const date = new Date(`${dateOfBirth}T00:00:00`);
	if (Number.isNaN(date.getTime())) return null;
	const today = new Date();
	let age = today.getFullYear() - date.getFullYear();
	if (today.getMonth() < date.getMonth() || (today.getMonth() === date.getMonth() && today.getDate() < date.getDate())) age -= 1;
	return age >= 0 ? age : null;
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

export default function PostalInsuranceIntelligence() {
  const [form, setForm] = useState<FormState>(initialForm);
	const [feature, setFeature] = useState<InsuranceFeature | null>(null);
	const [journey, setJourney] = useState<InsuranceJourney>("profile");
	const [claimDetailTab, setClaimDetailTab] = useState<ClaimDetailTab>("overview");
	const [newPolicyPlanChosen, setNewPolicyPlanChosen] = useState(false);
	const [selectedClaim, setSelectedClaim] = useState<InsuranceJourney | null>(null);
	const [showResult, setShowResult] = useState(false);

  const policyOptions = useMemo(() => POSTAL_INSURANCE_POLICIES.filter((policy) => policy.family === form.family), [form.family]);
  const selectedPolicy = useMemo(
    () => policyOptions.find((policy) => policy.code === form.policyCode) ?? policyOptions[0],
    [form.policyCode, policyOptions],
  );
  const sumAssured = asNumber(form.sumAssured);
	const policyTermYears = asNumber(form.policyTermYears);
	const profileAge = calculateAge(form.dateOfBirth);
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
	const hasOfficialMaturityInputs = journey === "maturity" && sumAssured > 0 && form.officialMaturityBonus !== "" && form.officialMaturityDeductions !== "";
	const officialRecordMaturityArithmetic = hasOfficialMaturityInputs ? sumAssured + asNumber(form.officialMaturityBonus) - asNumber(form.officialMaturityDeductions) : null;
	const newPolicyBasicsEntered = Boolean(newPolicyPlanChosen && form.dateOfBirth && form.policyTermYears && form.sumAssured && form.premiumAmount && form.acceptanceDate);
	const newPolicyRoadmapVisible = feature === "new-policy" && newPolicyPlanChosen && profileAge !== null;
	const featureJourneys = feature === "claims" ? journeys.filter((item) => item.id !== "profile") : [];

  const setValue = <Key extends keyof FormState>(key: Key, value: FormState[Key]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const switchFamily = (family: InsuranceFamily) => {
    const firstPolicy = POSTAL_INSURANCE_POLICIES.find((policy) => policy.family === family)!;
    setForm((current) => ({ ...current, family, policyCode: firstPolicy.code }));
    setNewPolicyPlanChosen(false);
    setShowResult(false);
  };

	useEffect(() => {
		if (feature === "new-policy") setShowResult(newPolicyBasicsEntered);
	}, [feature, newPolicyBasicsEntered]);

	const switchFeature = (nextFeature: InsuranceFeature) => {
		setFeature(nextFeature);
		setJourney(nextFeature === "new-policy" ? "profile" : "maturity");
		setClaimDetailTab("overview");
		setNewPolicyPlanChosen(false);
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
      <header className="rounded-xl border border-rose-200 bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50 p-3.5 dark:border-rose-900/70 dark:from-rose-950/30 dark:via-orange-950/20 dark:to-amber-950/15">
        <div className="flex items-start gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 text-white shadow-md shadow-rose-500/20"><ShieldCheck className="h-5 w-5" /></div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5"><h2 className="text-sm font-black">Postal Insurance Intelligence</h2><Badge variant="outline" className="h-5 border-rose-300 bg-white/70 px-1.5 text-[8px] text-rose-800 dark:bg-background/40 dark:text-rose-200">PLI &amp; RPLI SEPARATE</Badge></div>
            <p className="mt-1 text-[11px] leading-4 text-muted-foreground">Build a local policy case record, check the applicable service path, and take the official checklist or quote to the post office. No policy number or personal data is stored.</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-2 sm:max-w-md">
        {(["PLI", "RPLI"] as InsuranceFamily[]).map((family) => (
          <Button key={family} type="button" variant={form.family === family ? "default" : "outline"} className="h-auto min-h-11 justify-start px-3 py-2 text-left" onClick={() => switchFamily(family)}>
            <span><span className="block text-xs font-bold">{family === "PLI" ? "PLI" : "RPLI"}</span><span className="block text-[9px] font-normal opacity-80">{family === "PLI" ? "Postal Life Insurance" : "Rural Postal Life Insurance"}</span></span>
          </Button>
        ))}
      </div>

		<div className="rounded-xl border border-rose-200 bg-white/75 p-2 shadow-sm dark:border-rose-900/70 dark:bg-background/40">
			<div className="grid grid-cols-2 gap-1.5">
				<button type="button" onClick={() => switchFeature("new-policy")} className={`rounded-lg border px-3 py-2 text-left transition-colors ${feature === "new-policy" ? "border-rose-500 bg-gradient-to-r from-rose-600 to-orange-500 text-white shadow-sm" : "border-border bg-card hover:border-rose-300"}`}><span className="flex items-center gap-1.5"><ClipboardCheck className="h-3.5 w-3.5" /><span className="text-[11px] font-bold">New Policy</span></span><span className={`mt-0.5 block text-[9px] leading-3 ${feature === "new-policy" ? "text-white/85" : "text-muted-foreground"}`}>Choose a plan, then enter customer facts.</span></button>
				<button type="button" onClick={() => switchFeature("claims")} className={`rounded-lg border px-3 py-2 text-left transition-colors ${feature === "claims" ? "border-rose-500 bg-gradient-to-r from-rose-600 to-orange-500 text-white shadow-sm" : "border-border bg-card hover:border-rose-300"}`}><span className="flex items-center gap-1.5"><HeartPulse className="h-3.5 w-3.5" /><span className="text-[11px] font-bold">Policy Claims</span></span><span className={`mt-0.5 block text-[9px] leading-3 ${feature === "claims" ? "text-white/85" : "text-muted-foreground"}`}>Choose Maturity, Surrender, Loan or Death Claim.</span></button>
			</div>
			{feature === null && <p className="px-1 pt-2 text-center text-[10px] leading-4 text-muted-foreground">Start with one option. Details open only after you choose the journey.</p>}
		</div>

	  {feature === "claims" && <div className="flex gap-1.5 overflow-x-auto pb-1 dak-scroll">
        {featureJourneys.map((item) => {
          const Icon = item.icon;
	          return <button key={item.id} type="button" onClick={() => { setJourney(item.id); setSelectedClaim(item.id); setClaimDetailTab("overview"); setShowResult(false); }} className={`flex min-w-[112px] items-center gap-1.5 rounded-lg border px-2.5 py-2 text-left transition-colors ${journey === item.id && selectedClaim === item.id ? "border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-600 dark:bg-rose-950/20 dark:text-rose-100" : "border-border bg-card text-muted-foreground hover:border-rose-300"}`}><Icon className="h-3.5 w-3.5 shrink-0" /><span><span className="block text-[10px] font-bold">{item.label}</span><span className="block text-[8px] leading-3 opacity-80">{item.description}</span></span></button>;
        })}
      </div>}

	  {(feature === "new-policy" || (feature === "claims" && selectedClaim !== null)) && <Card className="p-3 sm:p-4">
	    <div className="mb-3 flex items-start justify-between gap-3"><div><h3 className="text-xs font-bold">2. Enter policy facts</h3><p className="text-[10px] leading-4 text-muted-foreground">Use the policy bond, premium receipt book/Document of Credit and any official quote. Fields marked with * improve the case check.</p></div><Badge variant="outline" className="shrink-0 text-[9px]">LOCAL ONLY</Badge></div>
		<div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
		  <Field label="Policy number" hint="Optional; not stored"><Input value={form.policyNumber} onChange={(event) => setValue("policyNumber", event.target.value)} placeholder="Optional" className="h-9 text-xs" /></Field>
		  <Field label="Date of birth" hint="Optional age/profile view"><Input type="date" max={todayIso()} value={form.dateOfBirth} onChange={(event) => setValue("dateOfBirth", event.target.value)} className="h-9 text-xs" /></Field>
		  <Field label="Policy term" hint="Select only as shown on policy bond"><select value={form.policyTermYears} onChange={(event) => setValue("policyTermYears", event.target.value)} className="h-9 w-full rounded-md border border-input bg-background px-2 text-xs"><option value="">Select term</option><option value="7">7 years</option><option value="10">10 years</option><option value="15">15 years</option><option value="20">20 years</option><option value="25">25 years</option></select></Field>
		  <Field label="Sum assured" hint="Record from policy bond"><Input type="number" inputMode="numeric" min="0" value={form.sumAssured} onChange={(event) => setValue("sumAssured", event.target.value)} placeholder="e.g. 100000" className="h-9 text-xs" /></Field>
          <Field label="Premium amount" hint="For policy record only"><Input type="number" inputMode="numeric" min="0" value={form.premiumAmount} onChange={(event) => setValue("premiumAmount", event.target.value)} placeholder="e.g. 850" className="h-9 text-xs" /></Field>
          <Field label="Premium frequency" hint="As on policy bond"><select value={form.premiumFrequency} onChange={(event) => setValue("premiumFrequency", event.target.value as PremiumFrequency)} className="h-9 w-full rounded-md border border-input bg-background px-2 text-xs"><option>Monthly</option><option>Quarterly</option><option>Half-yearly</option><option>Annual</option></select></Field>
          <Field label="Acceptance / start date *" hint="Use date of acceptance"><Input type="date" max={todayIso()} value={form.acceptanceDate} onChange={(event) => setValue("acceptanceDate", event.target.value)} className="h-9 text-xs" /></Field>
		  {feature === "claims" && <><Field label="Latest revival date" hint="Only if policy was revived"><Input type="date" max={todayIso()} value={form.revivalDate} onChange={(event) => setValue("revivalDate", event.target.value)} className="h-9 text-xs" /></Field><Field label="Premiums paid *" hint="Actual count, not amount"><Input type="number" inputMode="numeric" min="0" value={form.premiumsPaid} onChange={(event) => setValue("premiumsPaid", event.target.value)} placeholder="e.g. 36" className="h-9 text-xs" /></Field><Field label="Total premiums payable" hint="Needed for paid-up component"><Input type="number" inputMode="numeric" min="0" value={form.totalPremiumsPayable} onChange={(event) => setValue("totalPremiumsPayable", event.target.value)} placeholder="e.g. 120" className="h-9 text-xs" /></Field><Field label="Policy status *" hint="Check policy record"><select value={form.policyStatus} onChange={(event) => setValue("policyStatus", event.target.value as PolicyStatus)} className="h-9 w-full rounded-md border border-input bg-background px-2 text-xs"><option value="unknown">Not known</option><option value="in-force">In force</option><option value="lapsed">Lapsed</option></select></Field></>}
		  {(journey === "maturity" || journey === "profile") && <Field label="Maturity date" hint="As shown on policy bond"><Input type="date" value={form.maturityDate} onChange={(event) => setValue("maturityDate", event.target.value)} className="h-9 text-xs" /></Field>}
		  {feature === "claims" && journey === "maturity" && <><Field label="Official applicable bonus" hint="Copy from policy record / official quote"><Input type="number" inputMode="numeric" min="0" value={form.officialMaturityBonus} onChange={(event) => setValue("officialMaturityBonus", event.target.value)} placeholder="Optional" className="h-9 text-xs" /></Field><Field label="Official deductions / loan adjustment" hint="Copy from official record"><Input type="number" inputMode="numeric" min="0" value={form.officialMaturityDeductions} onChange={(event) => setValue("officialMaturityDeductions", event.target.value)} placeholder="0 if official record says none" className="h-9 text-xs" /></Field></>}
          {journey === "death" && <><Field label="Date of death *" hint="Used for case category"><Input type="date" max={todayIso()} value={form.eventDate} onChange={(event) => setValue("eventDate", event.target.value)} className="h-9 text-xs" /></Field><Field label="Death type" hint="For document checklist"><select value={form.deathType} onChange={(event) => setValue("deathType", event.target.value as DeathType)} className="h-9 w-full rounded-md border border-input bg-background px-2 text-xs"><option value="natural">Natural</option><option value="unnatural">Unnatural (suicide, murder or accident)</option></select></Field><label className="flex items-center gap-2 self-end rounded-md border border-border p-2 text-[11px]"><input type="checkbox" checked={form.hasNominee} onChange={(event) => setValue("hasNominee", event.target.checked)} className="h-3.5 w-3.5" />Nomination is available</label></>}
          {journey === "surrender" && <><Field label="Surrender request date *" hint="Today if not known"><Input type="date" max={todayIso()} value={form.eventDate} onChange={(event) => setValue("eventDate", event.target.value)} className="h-9 text-xs" /></Field><Field label="Official surrender factor (%)" hint="Copy only from official Surrender Quote"><Input type="number" inputMode="decimal" min="0" max="100" value={form.officialSurrenderFactor} onChange={(event) => setValue("officialSurrenderFactor", event.target.value)} placeholder="Optional" className="h-9 text-xs" /></Field><Field label="Official proportionate bonus" hint="Copy only from official Surrender Quote"><Input type="number" inputMode="numeric" min="0" value={form.officialProportionateBonus} onChange={(event) => setValue("officialProportionateBonus", event.target.value)} placeholder="Optional" className="h-9 text-xs" /></Field></>}
          {(journey === "loan" || journey === "maturity" || journey === "surrender") && <Field label="Outstanding loan" hint="Do not estimate deductions"><Input type="number" inputMode="numeric" min="0" value={form.outstandingLoan} onChange={(event) => setValue("outstandingLoan", event.target.value)} placeholder="Optional" className="h-9 text-xs" /></Field>}
		</div>
		{feature === "new-policy" && <div className="mt-3 border-t border-rose-100 pt-3 dark:border-rose-900"><div className="flex items-center justify-between gap-2"><p className="text-[11px] font-bold">2. Select policy</p><span className="text-[9px] text-muted-foreground">Tap a policy name to view its details below</span></div><div className="mt-2 flex flex-wrap gap-1.5">{policyOptions.map((policy) => <button key={policy.code} type="button" onClick={() => { setValue("policyCode", policy.code); setNewPolicyPlanChosen(true); setShowResult(false); }} className={`rounded-md border px-2 py-1.5 text-left text-[10px] font-semibold transition-colors ${selectedPolicy.code === policy.code && newPolicyPlanChosen ? "border-rose-500 bg-rose-600 text-white shadow-sm" : "border-border bg-card text-foreground hover:border-rose-300"}`}><span className="mr-1 text-[8px] opacity-75">{policy.shortLabel}</span>{policy.label}</button>)}</div></div>}
		{feature === "claims" ? <Button type="button" onClick={() => setShowResult(true)} className="mt-3 h-9 w-full bg-gradient-to-r from-rose-600 to-orange-500 text-xs hover:from-rose-700 hover:to-orange-600"><BadgeCheck className="mr-1.5 h-4 w-4" />Build {journey} case summary</Button> : <p className="mt-3 rounded-md border border-dashed border-rose-200 bg-rose-50/40 p-2 text-center text-[10px] leading-4 text-rose-950 dark:border-rose-900 dark:bg-rose-950/20 dark:text-rose-100">Enter DOB, policy term, sum assured, premium and acceptance date. The policy idea table opens automatically below.</p>}
	  </Card>}

	  {newPolicyRoadmapVisible && <Card className="overflow-hidden border-rose-200 bg-gradient-to-br from-white via-rose-50/60 to-orange-50/50 shadow-sm dark:border-rose-900/70 dark:from-background dark:via-rose-950/15 dark:to-orange-950/10"><div className="border-b border-rose-200 bg-rose-600 px-3 py-2.5 text-white dark:border-rose-900"><div className="flex items-start justify-between gap-2"><div><p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-rose-100">Customer roadmap</p><h3 className="mt-0.5 text-sm font-black">{selectedPolicy.label} · {profileAge} years</h3></div><Badge className="h-5 border-white/30 bg-white/15 px-1.5 text-[8px] text-white">{form.family}</Badge></div><p className="mt-1 text-[10px] leading-4 text-rose-100">Term discussion planner from entered DOB and policy facts. Confirm plan availability and premium through the official quote.</p></div><div className="p-3"><div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><MiniStat label="Selected policy" value={`${selectedPolicy.shortLabel} · ${selectedPolicy.sourceLabel}`} /><MiniStat label="Customer age" value={`${profileAge} years`} /><MiniStat label="Sum assured base" value={sumAssured > 0 ? formatInr(sumAssured) : "Enter amount"} /><MiniStat label="Premium input" value={form.premiumAmount ? `${formatInr(asNumber(form.premiumAmount))} · ${form.premiumFrequency}` : "Enter premium"} /></div><div className="dak-scroll mt-3 overflow-x-auto rounded-lg border border-rose-200 bg-card dark:border-rose-900"><table className="min-w-[670px] w-full border-collapse text-left"><thead><tr className="bg-rose-50 text-[9px] uppercase tracking-wide text-rose-950 dark:bg-rose-950/30 dark:text-rose-100"><th className="px-2.5 py-2">Explore term</th><th className="px-2.5 py-2">Maturity-date check</th><th className="px-2.5 py-2">Premium instalments</th><th className="px-2.5 py-2">Entered premium commitment</th><th className="px-2.5 py-2">Benefit view</th></tr></thead><tbody>{TERM_PLANNER_YEARS.map((term) => { const instalments = term * paymentsPerYear(form.premiumFrequency); const commitment = asNumber(form.premiumAmount) > 0 ? instalments * asNumber(form.premiumAmount) : null; const date = maturityDateFromTerm(form.acceptanceDate, term); const selected = term === policyTermYears; return <tr key={term} className={`text-[10px] leading-4 ${selected ? "bg-rose-50/70 dark:bg-rose-950/20" : ""}`}><td className="border-t border-rose-100 px-2.5 py-2 font-bold dark:border-rose-900">{term} years{selected ? " · selected" : ""}</td><td className="border-t border-rose-100 px-2.5 py-2 dark:border-rose-900">{date ?? "Enter start date"}</td><td className="border-t border-rose-100 px-2.5 py-2 dark:border-rose-900">{instalments} · {form.premiumFrequency}</td><td className="border-t border-rose-100 px-2.5 py-2 dark:border-rose-900">{commitment === null ? "Enter premium" : formatInr(commitment)}</td><td className="border-t border-rose-100 px-2.5 py-2 font-semibold text-rose-900 dark:border-rose-900 dark:text-rose-100">{sumAssured > 0 ? `${formatInr(sumAssured)} + applicable official bonus` : "Enter sum assured"}</td></tr>; })}</tbody></table></div><div className="mt-3 flex flex-col gap-2 rounded-lg border border-amber-200 bg-amber-50/80 p-2.5 text-[10px] leading-4 text-amber-950 dark:border-amber-900 dark:bg-amber-950/20 dark:text-amber-100"><p><strong>Advisor note:</strong> This compares customer-entered commitment for discussion. It does not confirm that every term is offered for this plan/age and it does not predict maturity or death-claim payment.</p><Button type="button" size="sm" className="h-8 self-start text-[10px]" onClick={() => openExternal(form.family === "PLI" ? PLI_QUOTE_URL : RPLI_INFO_URL)}>Get official {form.family} quote <ExternalLink className="ml-1 h-3 w-3" /></Button></div></div></Card>}

	  {showResult && <Card className="overflow-hidden border-rose-200 dark:border-rose-900/70"><div className="border-b border-rose-200 bg-rose-50/60 p-3 dark:border-rose-900/70 dark:bg-rose-950/20"><div className="flex items-start gap-2"><div className={`mt-0.5 rounded-full p-1 ${assessment.status === "ready" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : assessment.status === "not-ready" ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"}`}>{assessment.status === "ready" ? <CheckCircle2 className="h-3.5 w-3.5" /> : <CircleAlert className="h-3.5 w-3.5" />}</div><div><p className="text-xs font-bold">{assessment.title}</p><p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">{assessment.detail}</p></div></div></div>
		{feature === "claims" && <div className="flex gap-1 overflow-x-auto border-b border-rose-200 px-3 py-2 dak-scroll dark:border-rose-900"><ClaimTab active={claimDetailTab === "overview"} label="Overview" onClick={() => setClaimDetailTab("overview")} /><ClaimTab active={claimDetailTab === "documents"} label="Documents" onClick={() => setClaimDetailTab("documents")} /><ClaimTab active={claimDetailTab === "branch"} label="Branch visit" onClick={() => setClaimDetailTab("branch")} /></div>}
		<div className="space-y-3 p-3 sm:p-4">
		  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><MiniStat label="Policy" value={`${form.family} · ${selectedPolicy.shortLabel}`} /><MiniStat label="Policy duration" value={monthsSinceRiskDate === null ? "Enter dates" : `${monthsSinceRiskDate} months`} /><MiniStat label="Sum assured" value={sumAssured > 0 ? formatInr(sumAssured) : "Not entered"} /><MiniStat label="Premium record" value={premiumsPaid > 0 ? `${premiumsPaid} paid` : "Not entered"} /></div>
		  <div className="rounded-lg border border-rose-200 bg-rose-50/50 p-3 dark:border-rose-900 dark:bg-rose-950/20">
				<p className="text-xs font-bold text-rose-950 dark:text-rose-100">Policy idea from the details entered</p>
				<p className="mt-1 text-[10px] leading-4 text-rose-950/75 dark:text-rose-100/75">This helps explain the selected policy record. It is not an official premium chart, benefit quotation or claim sanction.</p>
				<div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3"><MiniStat label="Premium commitment" value={scheduledPremiumCommitment === null ? "Enter premium + term" : `${formatInr(asNumber(form.premiumAmount))} × ${scheduledPremiumCount} instalments = ${formatInr(scheduledPremiumCommitment)}`} /><MiniStat label="Policy duration" value={policyTermYears > 0 ? `${policyTermYears} years · ${policyTermYears * 12} months` : "Select policy term"} /><MiniStat label="Benefit base" value={sumAssured > 0 ? `${formatInr(sumAssured)} sum assured + applicable official bonus` : "Enter sum assured"} /></div>
				<div className="dak-scroll mt-2 overflow-x-auto rounded-md border border-rose-200/80 bg-card dark:border-rose-900/80"><table className="min-w-[600px] w-full border-collapse text-left"><thead><tr className="bg-rose-100/60 text-[9px] uppercase tracking-wide text-rose-950 dark:bg-rose-950/40 dark:text-rose-100"><th className="px-2.5 py-2">Age / DOB</th><th className="px-2.5 py-2">Plan</th><th className="px-2.5 py-2">Term</th><th className="px-2.5 py-2">Premium record</th><th className="px-2.5 py-2">Maturity date</th><th className="px-2.5 py-2">Benefit structure</th></tr></thead><tbody><tr className="text-[10px] leading-4"><td className="border-t border-rose-100 px-2.5 py-2 dark:border-rose-900">{profileAge === null ? "Enter DOB" : `${profileAge} years`}</td><td className="border-t border-rose-100 px-2.5 py-2 dark:border-rose-900">{form.family} · {selectedPolicy.shortLabel}</td><td className="border-t border-rose-100 px-2.5 py-2 dark:border-rose-900">{policyTermYears > 0 ? `${policyTermYears} years — verify policy bond` : "Select from policy bond"}</td><td className="border-t border-rose-100 px-2.5 py-2 dark:border-rose-900">{form.premiumAmount ? `${formatInr(asNumber(form.premiumAmount))} · ${form.premiumFrequency}` : "Enter premium"}{premiumsPaid > 0 ? ` · ${premiumsPaid} paid` : ""}</td><td className="border-t border-rose-100 px-2.5 py-2 dark:border-rose-900">{form.maturityDate || termBasedMaturityDate || "Enter bond maturity date"}{!form.maturityDate && termBasedMaturityDate ? " (term-based check)" : ""}</td><td className="border-t border-rose-100 px-2.5 py-2 font-semibold text-rose-900 dark:border-rose-900 dark:text-rose-100">Sum assured + applicable bonus, less official deductions where applicable</td></tr></tbody></table></div>
				<p className="mt-2 text-[10px] leading-4 text-rose-950/75 dark:text-rose-100/75">Maturity, surrender and death-claim values depend on the authenticated policy record, premium status, declared bonus, loan adjustment and official case review. DAK 360 does not estimate a final payable amount from DOB, premium or sum assured alone.</p>
		  </div>

		  {feature === "claims" && claimDetailTab === "overview" && journey === "maturity" && <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-3 text-xs dark:border-blue-900 dark:bg-blue-950/20"><p className="font-bold text-blue-900 dark:text-blue-100">Maturity / survival structure</p><p className="mt-1 leading-5 text-blue-950/80 dark:text-blue-100/80">The official maturity SOP describes the benefit as <strong>sum assured plus applicable bonus</strong>, with survival benefits for applicable AEA policies. {form.maturityDate ? maturityReached ? "The entered maturity date has arrived; prepare the official claim request." : "The entered maturity date has not yet arrived." : "Enter the policy-bond maturity date to check timing."} A final payable amount cannot be produced without the policy-system premium status, applicable bonus record and any official loan adjustment.</p></div>}
		  {feature === "claims" && claimDetailTab === "overview" && journey === "maturity" && <div className="rounded-lg border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-3 dark:border-emerald-900 dark:from-emerald-950/25 dark:to-teal-950/20"><p className="text-xs font-bold text-emerald-950 dark:text-emerald-100">Official-record maturity amount check</p><p className="mt-1 text-[10px] leading-4 text-emerald-950/80 dark:text-emerald-100/80">Copy the applicable bonus and deduction figures from the customer’s official policy record or authenticated quote. This table only adds/subtracts those supplied official values.</p><div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4"><MiniStat label="Sum assured" value={sumAssured > 0 ? formatInr(sumAssured) : "Enter policy value"} /><MiniStat label="Official bonus" value={form.officialMaturityBonus === "" ? "Required" : formatInr(asNumber(form.officialMaturityBonus))} /><MiniStat label="Official deductions" value={form.officialMaturityDeductions === "" ? "Required" : formatInr(asNumber(form.officialMaturityDeductions))} /><MiniStat label="Recorded arithmetic" value={officialRecordMaturityArithmetic === null ? "Copy both official values" : formatInr(officialRecordMaturityArithmetic)} /></div><p className="mt-2 text-[9px] leading-4 text-emerald-950/75 dark:text-emerald-100/75">Final payment remains subject to the official policy record, paid-up status and branch/service approval.</p></div>}

		  {feature === "claims" && claimDetailTab === "overview" && journey === "death" && <div className="rounded-lg border border-violet-200 bg-violet-50/60 p-3 text-xs dark:border-violet-900 dark:bg-violet-950/20"><p className="font-bold text-violet-900 dark:text-violet-100">Death-claim case classification — not an approval</p><p className="mt-1 leading-5 text-violet-950/80 dark:text-violet-100/80">{form.eventDate ? `The entered ${form.deathType} death date is assessed against the later of acceptance and revival date. ` : "Enter the death date to classify the case. "}The official approver verifies documents, policy status, premiums, bonus and any loan before a sanction or rejection. DAK 360 does not promise a death-claim amount.</p></div>}

		  {feature === "claims" && claimDetailTab === "overview" && journey === "surrender" && <div className="space-y-2 rounded-lg border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900 dark:bg-amber-950/20"><p className="text-xs font-bold text-amber-950 dark:text-amber-100">Surrender value: transparent components only</p><p className="text-[10px] leading-4 text-amber-950/80 dark:text-amber-100/80">Published formula: paid-up value = premiums paid ÷ total premiums payable × sum assured; surrender value = official surrender factor × (paid-up value + official proportionate bonus).</p><div className="grid grid-cols-1 gap-2 sm:grid-cols-2"><MiniStat label="Paid-up value component" value={surrenderPreview.paidUpValue === null ? "Enter sum assured + premium counts" : formatInr(surrenderPreview.paidUpValue)} /><MiniStat label="Quote-value equation check" value={surrenderPreview.officialQuotePreview === null ? "Copy factor + bonus from official quote" : formatInr(surrenderPreview.officialQuotePreview)} /></div><p className="text-[10px] leading-4 text-amber-950/80 dark:text-amber-100/80">This is not the sanctioned surrender amount. The post office’s system-generated Surrender Quote remains authoritative; it reflects the current official factor and policy record. Any outstanding-loan treatment must come from that quote.</p></div>}

		  {feature === "claims" && claimDetailTab === "overview" && journey === "loan" && <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3 text-xs dark:border-sky-900 dark:bg-sky-950/20"><p className="font-bold text-sky-950 dark:text-sky-100">Official Loan Quote required</p><p className="mt-1 leading-5 text-sky-950/80 dark:text-sky-100/80">The official loan SOP has the policy system create a Loan Quote with surrender value, the admissible percentage, maximum/minimum loan, prior-loan amount and total bonus. Those authenticated values are not inferred from premium or sum-assured fields here.</p></div>}

		  {feature === "claims" && claimDetailTab === "documents" && <div><p className="mb-1.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Prepare these documents</p><div className="grid gap-1.5 sm:grid-cols-2">{docs.map((document) => <div key={document} className="flex items-start gap-1.5 rounded-md border border-border bg-card p-2 text-[10px]"><FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />{document}</div>)}</div></div>}

		  {(feature === "new-policy" || claimDetailTab === "branch") && <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/40"><p className="text-xs font-bold">Before visiting the concerned branch</p><p className="mt-1 text-[10px] leading-4 text-muted-foreground">Take the policy bond, premium receipt book/Document of Credit, photo ID/address proof, bank details and this local summary. Ask the concerned post office or authorised PLI/RPLI servicing branch to verify the official policy record and issue the applicable maturity, surrender or loan quote before relying on any amount.</p></div>}

          <div className="flex flex-wrap gap-2 border-t border-border pt-3"><Button type="button" size="sm" className="h-8 text-xs" onClick={() => openExternal(form.family === "PLI" ? PLI_QUOTE_URL : RPLI_INFO_URL)}>Open official {form.family} route <ExternalLink className="ml-1 h-3 w-3" /></Button><Button type="button" size="sm" variant="outline" className="h-8 text-xs" onClick={() => openExternal(PLI_PORTAL_URL)}>PLI customer portal <ExternalLink className="ml-1 h-3 w-3" /></Button><Button type="button" size="sm" variant="outline" className="h-8 text-xs" onClick={() => openExternal(sourceForJourney)}>Read official procedure <ExternalLink className="ml-1 h-3 w-3" /></Button></div>
          <p className="text-[9px] leading-4 text-muted-foreground">Source boundary: India Post PLI/RPLI customer guidance and published Department of Posts procedures. The case screen is an information and checklist tool only; final eligibility, quote, approval, deductions and payment are determined through the official policy record and service process.</p>
        </div></Card>}

      <Card className="border-dashed p-3"><p className="text-[10px] font-bold">Official sources</p><div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[10px]"><a href={PLI_INFO_URL} target="_blank" rel="noreferrer" className="text-primary hover:underline">PLI information</a><a href={RPLI_INFO_URL} target="_blank" rel="noreferrer" className="text-primary hover:underline">RPLI information</a><a href={CUSTOMER_GUIDELINES_URL} target="_blank" rel="noreferrer" className="text-primary hover:underline">Customer guidelines</a><a href={SURRENDER_SOP_URL} target="_blank" rel="noreferrer" className="text-primary hover:underline">Surrender SOP</a></div></Card>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint: string; children: React.ReactNode }) {
  return <div className="min-w-0"><Label className="text-[10px] font-semibold">{label}</Label>{children}<p className="mt-0.5 text-[8px] leading-3 text-muted-foreground">{hint}</p></div>;
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return <div className="rounded-md border border-border bg-muted/25 p-2"><p className="text-[8px] uppercase tracking-wide text-muted-foreground">{label}</p><p className="mt-0.5 break-words text-[10px] font-bold leading-4">{value}</p></div>;
}

function ClaimTab({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
	return <button type="button" onClick={onClick} className={`shrink-0 rounded-md border px-2.5 py-1.5 text-[10px] font-semibold transition-colors ${active ? "border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-600 dark:bg-rose-950/30 dark:text-rose-100" : "border-border bg-card text-muted-foreground hover:border-rose-300"}`}>{label}</button>;
}
