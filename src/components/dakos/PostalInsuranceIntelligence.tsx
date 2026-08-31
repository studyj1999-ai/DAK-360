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
  Printer,
  Share2,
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
	  PolicyClass,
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
    { value: "term-15", label: "15-year term", detail: "Survival milestones are described at years 6, 9 and 12; 40% with accrued bonus is described at maturity.", source: "RPLI official plan guide" },
    { value: "term-20", label: "20-year term", detail: "Survival milestones are described at years 8, 12 and 16; 40% with accrued bonus is described at maturity.", source: "RPLI official plan guide" },
  ],
  "rpli-priya": [{ value: "term-10", label: "10-year term", detail: "The official RPLI guide describes Gram Priya as a 10-year rural money-back policy; confirm the current quote before relying on benefits.", source: "RPLI official plan guide" }],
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
		WLA: { title: "Whole-life policy structure", focus: "Review the longer-duration protection structure and the customer’s premium commitment.", confirm: "Ask the official quote for the applicable premium-ceasing / maturity details." },
		EA: { title: "Endowment policy structure", focus: "Compare the customer’s selected maturity scenario with the intended sum assured and payment commitment.", confirm: "Ask the official quote for the plan-specific maturity schedule and premium." },
		CWLA: { title: "Convertible policy structure", focus: "Discuss the convertible policy structure before the customer commits to an option.", confirm: "Ask the official quote for the applicable conversion and premium terms." },
		AEA: { title: "Anticipated-endowment structure", focus: "Discuss the anticipated-endowment policy structure and the customer’s chosen planning horizon.", confirm: "Ask the official quote for the applicable policy schedule and benefit terms." },
		YS: { title: "Joint-life policy structure", focus: "Review the joint-life policy route and the facts required for an official couple-policy quote.", confirm: "Ask the official quote for joint-life eligibility, term and premium conditions." },
		CHILD: { title: "Children-policy structure", focus: "Review the children-policy route and the policyholder/child facts required for an official quote.", confirm: "Ask the official quote for child-policy eligibility, term and premium conditions." },
		PRIYA: { title: "10-year rural money-back structure", focus: "Review the official 10-year rural policy route and its customer-specific quote details.", confirm: "Ask the official quote to confirm the current Gram Priya term, premium and benefit schedule." },
	};
	return guides[policyClass];
}
export default function PostalInsuranceIntelligence() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [feature, setFeature] = useState<InsuranceFeature | null>(null);
	  const [journey, setJourney] = useState<InsuranceJourney>("profile");
	  const [claimDetailTab, setClaimDetailTab] = useState<ClaimDetailTab>("overview");
	  const [selectedClaim, setSelectedClaim] = useState<InsuranceJourney | null>(null);
		const [showResult, setShowResult] = useState(false);
		const [showCalculationDetails, setShowCalculationDetails] = useState(false);
	  const policyOptions = useMemo(() => POSTAL_INSURANCE_POLICIES.filter((policy) => policy.family === form.family), [form.family]);
	  const selectedPolicy = useMemo(
	    () => policyOptions.find((policy) => policy.code === form.policyCode) ?? policyOptions[0],
	    [form.policyCode, policyOptions],
	  );
		const selectedOfficialMaturityOption = officialMaturityOptions(selectedPolicy.code).find((option) => option.value === form.policyTermYears);
  const sumAssured = asNumber(form.sumAssured);
	const profileAge = calculateAge(form.dateOfBirth);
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
	useEffect(() => {
		if (feature === "new-policy") setShowResult(newPolicyBasicsEntered);
	}, [feature, newPolicyBasicsEntered]);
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
				<button type="button" onClick={() => switchFeature("new-policy")} className={`rounded-lg border px-3 py-2 text-left transition-colors ${feature === "new-policy" ? "border-rose-500 bg-gradient-to-r from-rose-600 to-orange-500 text-white shadow-sm" : "border-border bg-card hover:border-rose-300"}`}><span className="flex items-center gap-1.5"><ClipboardCheck className="h-3.5 w-3.5" /><span className="text-[11px] font-bold">New Policy</span></span><span className={`mt-0.5 block text-[9px] leading-3 ${feature === "new-policy" ? "text-white/85" : "text-muted-foreground"}`}>Enter facts once; view every policy family together.</span></button>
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
		  <div className="mb-3 flex items-start justify-between gap-3"><div><h3 className="text-xs font-bold">{feature === "new-policy" ? "2. Enter customer facts once" : "2. Enter policy facts"}</h3><p className="text-[10px] leading-4 text-muted-foreground">{feature === "new-policy" ? "Use these planning details to open the complete policy comparison below. Exact terms and premium stay with the official quote." : "Use the policy bond, premium receipt book/Document of Credit and any official quote. Fields marked with * improve the case check."}</p></div><Badge variant="outline" className="shrink-0 text-[9px]">LOCAL ONLY</Badge></div>
		<div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
		  {feature === "claims" && <Field label="Policy number" hint="Optional; not stored"><Input value={form.policyNumber} onChange={(event) => setValue("policyNumber", event.target.value)} placeholder="Optional" className="h-9 text-xs" /></Field>}
		  <Field label="Date of birth" hint="Optional age/profile view"><Input type="date" max={todayIso()} value={form.dateOfBirth} onChange={(event) => setValue("dateOfBirth", event.target.value)} className="h-9 text-xs" /></Field>
		  <Field label={feature === "new-policy" ? "Official maturity age / term" : "Policy term"} hint={feature === "new-policy" ? "Only options published for this policy are shown" : "Select only as shown on policy bond"}><select value={form.policyTermYears} onChange={(event) => setValue("policyTermYears", event.target.value)} className="h-9 w-full rounded-md border border-input bg-background px-2 text-xs"><option value="">Choose an official option</option>{officialMaturityOptions(selectedPolicy.code).map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}{officialMaturityOptions(selectedPolicy.code).length === 0 && <option value="" disabled>Official quote required for plan term</option>}</select></Field>
		  <Field label={feature === "new-policy" ? "Desired sum assured" : "Sum assured"} hint={feature === "new-policy" ? "Enter the protection amount to discuss" : "Record from policy bond"}><Input type="number" inputMode="numeric" min="0" value={form.sumAssured} onChange={(event) => setValue("sumAssured", event.target.value)} placeholder="e.g. 100000" className="h-9 text-xs" /></Field>
		  <Field label={feature === "new-policy" ? "Premium commitment" : "Premium amount"} hint={feature === "new-policy" ? "Your intended instalment budget; not an official quote" : "For policy record only"}><Input type="number" inputMode="numeric" min="0" value={form.premiumAmount} onChange={(event) => setValue("premiumAmount", event.target.value)} placeholder="e.g. 850" className="h-9 text-xs" /></Field>
		  <Field label="Premium frequency" hint={feature === "new-policy" ? "Your preferred payment frequency" : "As on policy bond"}><select value={form.premiumFrequency} onChange={(event) => setValue("premiumFrequency", event.target.value as PremiumFrequency)} className="h-9 w-full rounded-md border border-input bg-background px-2 text-xs"><option>Monthly</option><option>Quarterly</option><option>Half-yearly</option><option>Annual</option></select></Field>
		  <Field label={feature === "new-policy" ? "Planning start date" : "Acceptance / start date *"} hint={feature === "new-policy" ? "Used only to explore maturity-date scenarios" : "Use date of acceptance"}><Input type="date" max={todayIso()} value={form.acceptanceDate} onChange={(event) => setValue("acceptanceDate", event.target.value)} className="h-9 text-xs" /></Field>
		  {feature === "claims" && <><Field label="Latest revival date" hint="Only if policy was revived"><Input type="date" max={todayIso()} value={form.revivalDate} onChange={(event) => setValue("revivalDate", event.target.value)} className="h-9 text-xs" /></Field><Field label="Premiums paid *" hint="Actual count, not amount"><Input type="number" inputMode="numeric" min="0" value={form.premiumsPaid} onChange={(event) => setValue("premiumsPaid", event.target.value)} placeholder="e.g. 36" className="h-9 text-xs" /></Field><Field label="Total premiums payable" hint="Needed for paid-up component"><Input type="number" inputMode="numeric" min="0" value={form.totalPremiumsPayable} onChange={(event) => setValue("totalPremiumsPayable", event.target.value)} placeholder="e.g. 120" className="h-9 text-xs" /></Field><Field label="Policy status *" hint="Check policy record"><select value={form.policyStatus} onChange={(event) => setValue("policyStatus", event.target.value as PolicyStatus)} className="h-9 w-full rounded-md border border-input bg-background px-2 text-xs"><option value="unknown">Not known</option><option value="in-force">In force</option><option value="lapsed">Lapsed</option></select></Field></>}
		  {feature === "claims" && (journey === "maturity" || journey === "profile") && <Field label="Maturity date" hint="As shown on policy bond"><Input type="date" value={form.maturityDate} onChange={(event) => setValue("maturityDate", event.target.value)} className="h-9 text-xs" /></Field>}
		  {feature === "claims" && journey === "maturity" && <><Field label="Official applicable bonus" hint="Copy from policy record / official quote"><Input type="number" inputMode="numeric" min="0" value={form.officialMaturityBonus} onChange={(event) => setValue("officialMaturityBonus", event.target.value)} placeholder="Optional" className="h-9 text-xs" /></Field><Field label="Official deductions / loan adjustment" hint="Copy from official record"><Input type="number" inputMode="numeric" min="0" value={form.officialMaturityDeductions} onChange={(event) => setValue("officialMaturityDeductions", event.target.value)} placeholder="0 if official record says none" className="h-9 text-xs" /></Field></>}
          {journey === "death" && <><Field label="Date of death *" hint="Used for case category"><Input type="date" max={todayIso()} value={form.eventDate} onChange={(event) => setValue("eventDate", event.target.value)} className="h-9 text-xs" /></Field><Field label="Death type" hint="For document checklist"><select value={form.deathType} onChange={(event) => setValue("deathType", event.target.value as DeathType)} className="h-9 w-full rounded-md border border-input bg-background px-2 text-xs"><option value="natural">Natural</option><option value="unnatural">Unnatural (suicide, murder or accident)</option></select></Field><label className="flex items-center gap-2 self-end rounded-md border border-border p-2 text-[11px]"><input type="checkbox" checked={form.hasNominee} onChange={(event) => setValue("hasNominee", event.target.checked)} className="h-3.5 w-3.5" />Nomination is available</label></>}
          {journey === "surrender" && <><Field label="Surrender request date *" hint="Today if not known"><Input type="date" max={todayIso()} value={form.eventDate} onChange={(event) => setValue("eventDate", event.target.value)} className="h-9 text-xs" /></Field><Field label="Official surrender factor (%)" hint="Copy only from official Surrender Quote"><Input type="number" inputMode="decimal" min="0" max="100" value={form.officialSurrenderFactor} onChange={(event) => setValue("officialSurrenderFactor", event.target.value)} placeholder="Optional" className="h-9 text-xs" /></Field><Field label="Official proportionate bonus" hint="Copy only from official Surrender Quote"><Input type="number" inputMode="numeric" min="0" value={form.officialProportionateBonus} onChange={(event) => setValue("officialProportionateBonus", event.target.value)} placeholder="Optional" className="h-9 text-xs" /></Field></>}
          {(journey === "loan" || journey === "maturity" || journey === "surrender") && <Field label="Outstanding loan" hint="Do not estimate deductions"><Input type="number" inputMode="numeric" min="0" value={form.outstandingLoan} onChange={(event) => setValue("outstandingLoan", event.target.value)} placeholder="Optional" className="h-9 text-xs" /></Field>}
		</div>
		{feature === "new-policy" && <p className="mt-3 rounded-md border border-dashed border-rose-200 bg-rose-50/40 p-2 text-center text-[10px] leading-4 text-rose-950 dark:border-rose-900 dark:bg-rose-950/20 dark:text-rose-100">Enter the customer facts once. All {form.family} policy families are compared automatically below—no second policy selection is required.</p>}
		  {feature === "new-policy" && <details className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50/60 p-2.5 dark:border-emerald-900 dark:bg-emerald-950/20"><summary className="cursor-pointer text-[10px] font-bold text-emerald-950 dark:text-emerald-100">Official values → unlock the return view</summary><p className="mt-1 text-[9px] leading-4 text-emerald-950/80 dark:text-emerald-100/80">After the official India Post quote or policy record gives the applicable bonus and deductions for the highlighted policy/term, copy them here. DAK 360 shows only transparent arithmetic from those inputs.</p><div className="mt-2 grid gap-2 sm:grid-cols-2"><Field label="Official applicable bonus" hint="Copy only from official quote / record"><Input type="number" inputMode="numeric" min="0" value={form.officialMaturityBonus} onChange={(event) => setValue("officialMaturityBonus", event.target.value)} placeholder="Official value" className="h-8 text-xs" /></Field><Field label="Official deductions / loan adjustment" hint="Copy 0 only if official record confirms none"><Input type="number" inputMode="numeric" min="0" value={form.officialMaturityDeductions} onChange={(event) => setValue("officialMaturityDeductions", event.target.value)} placeholder="Official value" className="h-8 text-xs" /></Field></div>{officialRecordMaturityArithmetic === null ? <p className="mt-2 rounded-md border border-dashed border-emerald-300 bg-white/70 p-2 text-[9px] leading-4 text-emerald-950 dark:border-emerald-800 dark:bg-background/40 dark:text-emerald-100">Return view stays locked until both official values are copied. The premium commitment and date scenario above remain a planning calculation only.</p> : <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4"><MiniStat label="Sum assured" value={formatInr(sumAssured)} /><MiniStat label="Official bonus" value={formatInr(asNumber(form.officialMaturityBonus))} /><MiniStat label="Official maturity arithmetic" value={formatInr(officialRecordMaturityArithmetic)} /><MiniStat label="Difference vs entered commitment" value={officialRecordReturnDifference === null ? "Select a term + premium" : formatInr(officialRecordReturnDifference)} /></div>}<p className="mt-2 text-[8px] leading-3 text-emerald-950/75 dark:text-emerald-100/75">Formula: sum assured + official bonus − official deductions. “Difference” means that official-record arithmetic less the customer-entered premium commitment for the highlighted term; it is not an interest rate or promised return.</p></details>}
			  {feature === "claims" ? <Button type="button" onClick={() => setShowResult(true)} className="mt-3 h-9 w-full bg-gradient-to-r from-rose-600 to-orange-500 text-xs hover:from-rose-700 hover:to-orange-600"><BadgeCheck className="mr-1.5 h-4 w-4" />Build {journey} case summary</Button> : <p className="mt-3 rounded-md border border-dashed border-rose-200 bg-rose-50/40 p-2 text-center text-[10px] leading-4 text-rose-950 dark:border-rose-900 dark:bg-rose-950/20 dark:text-rose-100">Enter DOB, desired sum assured, premium commitment and planning start date. All policy cards and the verified maturity options for the selected policy open automatically below.</p>}
	  </Card>}
	  {newPolicyRoadmapVisible && <Card className="border-violet-200 bg-gradient-to-br from-violet-50 via-white to-sky-50 p-3 shadow-sm dark:border-violet-900/70 dark:from-violet-950/20 dark:via-background dark:to-sky-950/10 sm:p-4">
		<div className="flex flex-wrap items-start justify-between gap-2"><div><p className="text-[9px] font-bold uppercase tracking-[0.15em] text-violet-700 dark:text-violet-300">Planning studio</p><h3 className="mt-0.5 text-sm font-black">Review official maturity options for this policy</h3><p className="mt-1 max-w-2xl text-[10px] leading-4 text-muted-foreground">These cards show only maturity ages or terms published for this policy. Premium and final maturity figures remain quote or record based.</p></div><Badge variant="outline" className="border-violet-300 bg-white/70 text-[9px] text-violet-800 dark:bg-background/50 dark:text-violet-200">{officialMaturityOptions(selectedPolicy.code).length || "quote-required"} official options</Badge></div>
		<div className="mt-3 rounded-lg border border-violet-200 bg-violet-50/60 p-2.5 dark:border-violet-900 dark:bg-violet-950/20"><p className="text-[10px] font-bold text-violet-950 dark:text-violet-100">Official maturity options for {selectedPolicy.label}</p><p className="mt-1 text-[9px] leading-4 text-violet-950/80 dark:text-violet-100/80">Select only a maturity age or term published for this policy. If no public plan-specific table is available here, use the official quote route instead of guessing.</p><div className="mt-2 flex flex-wrap gap-1.5">{officialMaturityOptions(selectedPolicy.code).length > 0 ? officialMaturityOptions(selectedPolicy.code).map((option) => <button key={option.value} type="button" onClick={() => setValue("policyTermYears", option.value)} className={"rounded-md border px-2 py-1 text-[9px] font-bold transition-colors " + (form.policyTermYears === option.value ? "border-violet-600 bg-violet-600 text-white" : "border-violet-200 bg-white/80 text-violet-950 hover:border-violet-400 dark:border-violet-800 dark:bg-background/40 dark:text-violet-100")}>{option.label}</button>) : <span className="rounded-md border border-dashed border-violet-300 bg-white/70 px-2 py-1 text-[9px] text-violet-900 dark:border-violet-800 dark:bg-background/40 dark:text-violet-100">No public plan-specific term table loaded — official quote required</span>}</div></div>
		<div className="mt-4 border-t border-violet-200 pt-3 dark:border-violet-900"><div className="flex flex-wrap items-end justify-between gap-2"><div><p className="text-[10px] font-bold">Step 2 · Open a policy detail</p><p className="mt-0.5 text-[9px] leading-3 text-muted-foreground">Select one family below to focus the next feature card; all policy families remain visible in the full dashboard that follows.</p></div><Badge className="bg-violet-700 text-[8px] text-white">{selectedPolicy.shortLabel} selected</Badge></div><div className="mt-2 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">{policyOptions.map((policy) => <button key={policy.code} type="button" onClick={() => setValue("policyCode", policy.code)} className={`rounded-lg border p-2 text-left transition-colors ${selectedPolicy.code === policy.code ? "border-violet-600 bg-violet-600 text-white shadow-sm" : "border-violet-200 bg-white/70 text-foreground hover:border-violet-400 dark:border-violet-900 dark:bg-background/40"}`}><span className="block text-[8px] font-bold uppercase tracking-wide opacity-75">{policy.shortLabel} · {form.family}</span><span className="mt-0.5 block text-[10px] font-bold leading-4">{policy.label}</span></button>)}</div>{(() => { const guide = policyDiscussionGuide(selectedPolicy.policyClass); return <div className="mt-2 grid gap-2 rounded-xl border border-violet-200 bg-white/70 p-2.5 dark:border-violet-900 dark:bg-background/40 sm:grid-cols-3"><MiniStat label="Focused policy" value={selectedPolicy.shortLabel + " · " + selectedPolicy.label} /><div className="sm:col-span-2"><p className="text-[10px] font-bold text-violet-950 dark:text-violet-100">{guide.title}</p><p className="mt-0.5 text-[9px] leading-4 text-muted-foreground">{guide.focus} {guide.confirm}</p></div></div>; })()}</div>
	  </Card>}
	  {newPolicyRoadmapVisible && <Card className="overflow-hidden border-rose-200 bg-gradient-to-br from-white via-rose-50/60 to-orange-50/50 shadow-sm dark:border-rose-900/70 dark:from-background dark:via-rose-950/15 dark:to-orange-950/10"><div className="border-b border-rose-200 bg-rose-600 px-3 py-2.5 text-white dark:border-rose-900"><div className="flex items-start justify-between gap-2"><div><p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-rose-100">Customer policy dashboard</p><h3 className="mt-0.5 text-sm font-black">All {form.family} options · {profileAge} years</h3></div><Badge className="h-5 border-white/30 bg-white/15 px-1.5 text-[8px] text-white">{policyOptions.length} plans</Badge></div><p className="mt-1 text-[10px] leading-4 text-rose-100">One customer profile, every official {form.family} policy family. Use this for a clear policy discussion; premium and maturity figures require the official quote.</p></div><div className="p-3"><div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><MiniStat label="Customer age" value={`${profileAge} years`} /><MiniStat label="Sum assured base" value={sumAssured > 0 ? formatInr(sumAssured) : "Enter amount"} /><MiniStat label="Premium input" value={form.premiumAmount ? `${formatInr(asNumber(form.premiumAmount))} · ${form.premiumFrequency}` : "Enter premium"} /><MiniStat label="Start date" value={form.acceptanceDate || "Enter date"} /></div><div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{policyOptions.map((policy, index) => { const palette = ["border-rose-200 bg-rose-50/60", "border-amber-200 bg-amber-50/60", "border-sky-200 bg-sky-50/60", "border-violet-200 bg-violet-50/60", "border-emerald-200 bg-emerald-50/60", "border-fuchsia-200 bg-fuchsia-50/60"][index % 6]; return <div key={policy.code} className={`rounded-xl border p-2.5 shadow-sm ${palette} dark:bg-background/30`}><div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="text-[8px] font-bold uppercase tracking-wide text-rose-700 dark:text-rose-300">{policy.shortLabel} · official policy family</p><p className="mt-0.5 text-xs font-black leading-4">{policy.label}</p></div><Badge variant="outline" className="h-5 shrink-0 bg-white/70 px-1.5 text-[8px] dark:bg-background/50">{form.family}</Badge></div><div className="mt-2 grid grid-cols-2 gap-1.5 text-[9px]"><div className="rounded-md border border-white/80 bg-white/70 p-1.5 dark:border-border dark:bg-background/40"><p className="text-muted-foreground">Customer age</p><p className="mt-0.5 font-bold">{profileAge} years</p></div><div className="rounded-md border border-white/80 bg-white/70 p-1.5 dark:border-border dark:bg-background/40"><p className="text-muted-foreground">Benefit base</p><p className="mt-0.5 font-bold">{sumAssured > 0 ? formatInr(sumAssured) : "Enter SA"}</p></div></div><div className="mt-2 flex flex-wrap gap-1">{officialMaturityOptions(policy.code).length > 0 ? officialMaturityOptions(policy.code).map((option) => <span key={option.value} className="rounded border border-white/80 bg-white/65 px-1.5 py-0.5 text-[8px] font-semibold dark:border-border dark:bg-background/40">{option.label}</span>) : <span className="rounded border border-dashed border-white/80 bg-white/65 px-1.5 py-0.5 text-[8px] font-semibold dark:border-border dark:bg-background/40">Official quote required</span>}</div><p className="mt-2 text-[9px] leading-4 text-muted-foreground">{policy.sourceLabel}. Benefit structure: sum assured + applicable official bonus, subject to the policy record.</p></div>; })}</div><div className="mt-3 rounded-lg border border-rose-200 bg-white/70 p-2.5 text-[10px] leading-4 text-rose-950 dark:border-rose-900 dark:bg-rose-950/20 dark:text-rose-100"><p className="font-bold">Maturity & premium summary</p><p className="mt-1">The selected official maturity age or term shows the corresponding date, number of instalments and customer-entered total premium commitment. Where the official source does not publish a public plan-specific option, use the official quote instead of assuming a term.</p></div><div className="mt-3 flex flex-col gap-2 rounded-lg border border-amber-200 bg-amber-50/80 p-2.5 text-[10px] leading-4 text-amber-950 dark:border-amber-900 dark:bg-amber-950/20 dark:text-amber-100"><p><strong>Advisor note:</strong> This compares customer-entered commitment for discussion. It does not confirm that every term is offered for every plan/age and it does not predict maturity or death-claim payment.</p><Button type="button" size="sm" className="h-8 self-start text-[10px]" onClick={() => openExternal(form.family === "PLI" ? PLI_QUOTE_URL : RPLI_INFO_URL)}>Get official {form.family} quote <ExternalLink className="ml-1 h-3 w-3" /></Button></div></div></Card>}
	  {showResult && <Card className="overflow-hidden border-rose-200 dark:border-rose-900/70"><div className="border-b border-rose-200 bg-rose-50/60 p-3 dark:border-rose-900/70 dark:bg-rose-950/20"><div className="flex items-start gap-2"><div className={`mt-0.5 rounded-full p-1 ${assessment.status === "ready" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : assessment.status === "not-ready" ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"}`}>{assessment.status === "ready" ? <CheckCircle2 className="h-3.5 w-3.5" /> : <CircleAlert className="h-3.5 w-3.5" />}</div><div><p className="text-xs font-bold">{assessment.title}</p><p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">{assessment.detail}</p></div></div></div>
		{feature === "claims" && <div className="flex gap-1 overflow-x-auto border-b border-rose-200 px-3 py-2 dak-scroll dark:border-rose-900"><ClaimTab active={claimDetailTab === "overview"} label="Overview" onClick={() => setClaimDetailTab("overview")} /><ClaimTab active={claimDetailTab === "documents"} label="Documents" onClick={() => setClaimDetailTab("documents")} /><ClaimTab active={claimDetailTab === "branch"} label="Branch visit" onClick={() => setClaimDetailTab("branch")} /></div>}
		<div className="space-y-3 p-3 sm:p-4">
		  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><MiniStat label="Policy" value={`${form.family} · ${selectedPolicy.shortLabel}`} /><MiniStat label="Policy duration" value={monthsSinceRiskDate === null ? "Enter dates" : `${monthsSinceRiskDate} months`} /><MiniStat label="Sum assured" value={sumAssured > 0 ? formatInr(sumAssured) : "Not entered"} /><MiniStat label="Premium record" value={premiumsPaid > 0 ? `${premiumsPaid} paid` : "Not entered"} /></div>
		  <div className="rounded-xl border border-rose-200 bg-white/80 shadow-sm dark:border-rose-900/70 dark:bg-background/40"><div className="border-b border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900/70 dark:bg-rose-950/20"><div className="flex items-start gap-2"><div className={`mt-0.5 rounded-full p-1 ${assessment.status === "ready" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : assessment.status === "not-ready" ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"}`}>{assessment.status === "ready" ? <CheckCircle2 className="h-3.5 w-3.5" /> : <CircleAlert className="h-3.5 w-3.5" />}</div><div><p className="text-xs font-bold">{assessment.title}</p><p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">{assessment.detail}</p></div></div></div>{feature === "claims" && <div className="flex gap-1 overflow-x-auto border-b border-rose-200 px-3 py-2 dak-scroll dark:border-rose-900"><ClaimTab active={claimDetailTab === "overview"} label="Overview" onClick={() => setClaimDetailTab("overview")} /><ClaimTab active={claimDetailTab === "documents"} label="Documents" onClick={() => setClaimDetailTab("documents")} /><ClaimTab active={claimDetailTab === "branch"} label="Branch visit" onClick={() => setClaimDetailTab("branch")} /></div>}<div className="space-y-3 p-3 sm:p-4"><div className="rounded-2xl bg-gradient-to-br from-rose-600 via-red-600 to-orange-500 p-4 text-white shadow-lg shadow-rose-500/20"><p className="text-[10px] font-bold uppercase tracking-[0.17em] text-rose-100">{feature === "new-policy" ? `${form.family} planning summary` : "Official case summary"}</p><p className="mt-2 text-sm font-bold">Total maturity amount</p><p className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">{officialRecordMaturityArithmetic === null ? "Official value required" : formatInr(officialRecordMaturityArithmetic)}</p><p className="mt-2 text-[10px] leading-4 text-rose-50">Sum assured + official applicable bonus − official deductions</p><p className="mt-3 rounded-lg border border-white/20 bg-white/10 px-2.5 py-2 text-[9px] leading-4 text-rose-50">This amount appears only after the applicable official bonus and deductions are copied from the policy record or authenticated quote.</p></div><div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><MiniStat label="Policy term" value={policyTermYears > 0 ? `${policyTermYears} years` : "Official quote required"} /><MiniStat label="Premium frequency" value={form.premiumFrequency} /><MiniStat label="Premium / payment" value={asNumber(form.premiumAmount) > 0 ? formatInr(asNumber(form.premiumAmount)) : "Enter premium"} /><MiniStat label="Annual premium" value={asNumber(form.premiumAmount) > 0 ? formatInr(asNumber(form.premiumAmount) * paymentsPerYear(form.premiumFrequency)) : "Enter premium"} /></div><div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><MiniStat label="Total premium paid" value={scheduledPremiumCommitment === null ? "Select official term" : formatInr(scheduledPremiumCommitment)} /><MiniStat label="Sum assured" value={sumAssured > 0 ? formatInr(sumAssured) : "Enter sum assured"} /><MiniStat label="Official bonus" value={form.officialMaturityBonus === "" ? "Required" : formatInr(asNumber(form.officialMaturityBonus))} /><MiniStat label="Official deductions" value={form.officialMaturityDeductions === "" ? "Required" : formatInr(asNumber(form.officialMaturityDeductions))} /></div><div className="flex flex-wrap gap-2"><Button type="button" size="sm" className="h-9 bg-gradient-to-r from-rose-600 to-orange-500 text-xs hover:from-rose-700 hover:to-orange-600" onClick={() => window.print()}><Printer className="mr-1.5 h-3.5 w-3.5" />Print results</Button><Button type="button" size="sm" variant="outline" className="h-9 border-rose-300 text-xs text-rose-700 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-200" onClick={() => sharePostalSummary(selectedPolicy.label, form.family)}><Share2 className="mr-1.5 h-3.5 w-3.5" />Share results</Button></div><div className="rounded-xl border border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/40"><button type="button" className="flex w-full items-center justify-between gap-2 p-3 text-left" aria-expanded={showCalculationDetails} onClick={() => setShowCalculationDetails((open) => !open)}><span><span className="block text-xs font-bold">Premium &amp; benefit calculation details</span><span className="mt-0.5 block text-[9px] text-muted-foreground">Review the exact inputs and source boundary used by this summary.</span></span><ChevronRight className={`h-4 w-4 shrink-0 transition-transform ${showCalculationDetails ? "rotate-90" : ""}`} /></button>{showCalculationDetails && <div className="space-y-2 border-t border-slate-200 p-3 text-[10px] leading-4 dark:border-slate-800"><p><strong>Premium commitment:</strong> {form.premiumAmount ? `${formatInr(asNumber(form.premiumAmount))} × ${scheduledPremiumCount ?? "official-term-required"} instalments` : "Enter the premium amount and choose an official term."}</p><p><strong>Official maturity arithmetic:</strong> {officialRecordMaturityArithmetic === null ? "Locked until official bonus and deductions are supplied." : `${formatInr(sumAssured)} + ${formatInr(asNumber(form.officialMaturityBonus))} − ${formatInr(asNumber(form.officialMaturityDeductions))} = ${formatInr(officialRecordMaturityArithmetic)}`}</p><p><strong>Source boundary:</strong> PLI/RPLI is insurance, not a savings interest-rate product. DAK 360 does not estimate a final payable amount. It does not create a bonus rate, premium quote, surrender value, loan amount or death benefit.</p></div>}</div><p className="text-[9px] leading-4 text-muted-foreground">For planning reference only. Final premium, maturity, bonus, deductions, surrender, loan and claim amounts are determined by the official India Post policy record, quote and service process.</p>{feature === "claims" && claimDetailTab === "overview" && journey === "maturity" && <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-3 text-xs dark:border-blue-900 dark:bg-blue-950/20"><p className="font-bold text-blue-900 dark:text-blue-100">Maturity / survival structure</p><p className="mt-1 leading-5 text-blue-950/80 dark:text-blue-100/80">The official maturity SOP describes the benefit as <strong>sum assured plus applicable bonus</strong>, with survival benefits for applicable AEA policies. {form.maturityDate ? maturityReached ? "The entered maturity date has arrived; prepare the official claim request." : "The entered maturity date has not yet arrived." : "Enter the policy-bond maturity date to check timing."} A final payable amount cannot be produced without the policy-system premium status, applicable bonus record and any official loan adjustment.</p></div>}{feature === "claims" && claimDetailTab === "overview" && journey === "maturity" && <div className="rounded-lg border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-3 dark:border-emerald-900 dark:from-emerald-950/25 dark:to-teal-950/20"><p className="text-xs font-bold text-emerald-950 dark:text-emerald-100">Official-record maturity amount check</p><p className="mt-1 text-[10px] leading-4 text-emerald-950/80 dark:text-emerald-100/80">Copy the applicable bonus and deduction figures from the customer’s official policy record or authenticated quote. This table only adds/subtracts those supplied official values.</p><div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4"><MiniStat label="Sum assured" value={sumAssured > 0 ? formatInr(sumAssured) : "Enter policy value"} /><MiniStat label="Official bonus" value={form.officialMaturityBonus === "" ? "Required" : formatInr(asNumber(form.officialMaturityBonus))} /><MiniStat label="Official deductions" value={form.officialMaturityDeductions === "" ? "Required" : formatInr(asNumber(form.officialMaturityDeductions))} /><MiniStat label="Recorded arithmetic" value={officialRecordMaturityArithmetic === null ? "Copy both official values" : formatInr(officialRecordMaturityArithmetic)} /></div><p className="mt-2 text-[9px] leading-4 text-emerald-950/75 dark:text-emerald-100/75">Final payment remains subject to the official policy record, paid-up status and branch/service approval.</p></div>}{feature === "claims" && claimDetailTab === "overview" && journey === "death" && <div className="rounded-lg border border-violet-200 bg-violet-50/60 p-3 text-xs dark:border-violet-900 dark:bg-violet-950/20"><p className="font-bold text-violet-900 dark:text-violet-100">Death-claim case classification — not an approval</p><p className="mt-1 leading-5 text-violet-950/80 dark:text-violet-100/80">{form.eventDate ? `The entered ${form.deathType} death date is assessed against the later of acceptance and revival date. ` : "Enter the death date to classify the case. "}The official approver verifies documents, policy status, premiums, bonus and any loan before a sanction or rejection. DAK 360 does not promise a death-claim amount.</p></div>} {feature === "claims" && claimDetailTab === "overview" && journey === "surrender" && <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3 text-xs dark:border-amber-900 dark:bg-amber-950/20"><p className="font-bold text-amber-950 dark:text-amber-100">Surrender / premature closure preview</p><p className="mt-1 leading-5 text-amber-950/80 dark:text-amber-100/80">{surrenderPreview.officialQuotePreview === null ? "Copy the official surrender factor and proportionate bonus to unlock the preview." : `Official-factor preview: ${formatInr(surrenderPreview.officialQuotePreview)} before any outstanding-loan treatment.`} The official Surrender Quote remains authoritative; it reflects the current official factor and policy record. Any outstanding-loan treatment must come from that quote.</p></div>}{feature === "claims" && claimDetailTab === "overview" && journey === "loan" && <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3 text-xs dark:border-sky-900 dark:bg-sky-950/20"><p className="font-bold text-sky-950 dark:text-sky-100">Official Loan Quote required</p><p className="mt-1 leading-5 text-sky-950/80 dark:text-sky-100/80">The official loan SOP has the policy system create a Loan Quote with surrender value, the admissible percentage, maximum/minimum loan, prior-loan amount and total bonus. Those authenticated values are not inferred from premium or sum-assured fields here.</p></div>} {feature === "claims" && claimDetailTab === "documents" && <div><p className="mb-1.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Prepare these documents</p><div className="grid gap-1.5 sm:grid-cols-2">{docs.map((document) => <div key={document} className="flex items-start gap-1.5 rounded-md border border-border bg-card p-2 text-[10px]"><FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />{document}</div>)}</div></div>}{(feature === "new-policy" || claimDetailTab === "branch") && <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/40"><p className="text-xs font-bold">Before visiting the concerned branch</p><p className="mt-1 text-[10px] leading-4 text-muted-foreground">Take the policy bond, premium receipt book/Document of Credit, photo ID/address proof, bank details and this local summary. Ask the concerned post office or authorised PLI/RPLI servicing branch to verify the official policy record and issue the applicable maturity, surrender or loan quote before relying on any amount.</p></div>}<div className="flex flex-wrap gap-2 border-t border-border pt-3"><Button type="button" size="sm" className="h-8 text-xs" onClick={() => openExternal(form.family === "PLI" ? PLI_QUOTE_URL : RPLI_INFO_URL)}>Open official {form.family} route <ExternalLink className="ml-1 h-3 w-3" /></Button><Button type="button" size="sm" variant="outline" className="h-8 text-xs" onClick={() => openExternal(PLI_PORTAL_URL)}>PLI customer portal <ExternalLink className="ml-1 h-3 w-3" /></Button><Button type="button" size="sm" variant="outline" className="h-8 text-xs" onClick={() => openExternal(sourceForJourney)}>Read official procedure <ExternalLink className="ml-1 h-3 w-3" /></Button></div><p className="text-[9px] leading-4 text-muted-foreground">For planning reference only — Source boundary: India Post PLI/RPLI customer guidance and published Department of Posts procedures. The case screen is an information and checklist tool only; final eligibility, quote, approval, deductions and payment are determined through the official policy record and service process.</p></div></div>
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
