"use client";
import { type ReactNode, useState, useMemo, useCallback } from "react";
import {
  CalendarDays, ChevronDown, ChevronUp, ChevronRight,
  ShieldCheck, TrendingUp, CheckCircle2, FileText,
  ExternalLink, ArrowRight, Info, BadgeCheck,
  Landmark, WalletCards, HeartPulse, BarChart3,
  RefreshCcw, Star, Baby, Users, ClipboardCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ageOnDate,
  eaPlanOptionsForEntryAge,
  estimateReversionaryBonus,
  estimateTerminalBonus,
  formatInr,
  BONUS_RATES_FY2026_27,
  BONUS_RATE_SOURCE,
  EA_MATURITY_AGES,
  PLI_PORTAL_URL,
  PLI_QUOTE_URL,
  RPLI_INFO_URL,
  PLI_INFO_URL,
  MATURITY_SOP_URL,
  DEATH_SOP_URL,
  SURRENDER_SOP_URL,
  LOAN_SOP_URL,
  CUSTOMER_GUIDELINES_URL,
  TERMINAL_BONUS_MIN_TERM_YEARS,
  TERMINAL_BONUS_SOURCE,
  type PolicyClass,
} from "@/lib/insuranceIntelligence";

// ─── Scheme definitions ────────────────────────────────────────────────────────

type Family = "PLI" | "RPLI";
type ClaimType = "maturity" | "death" | "surrender" | "loan";

interface Scheme {
  id: string; family: Family; policyClass: PolicyClass;
  name: string; fullName: string; hindi: string; tagline: string;
  pitch: string;         // Business-oriented selling sentence
  accent: string;        // Hex colour for borders/badges
  textClass: string;     // Tailwind text colour class for light bg
  bgClass: string;       // Tailwind bg colour class (light tint)
  entryMin: number; entryMax: number;
  saMin: number; saMax: number;
  bonusRate: number;
  maturityAges?: number[];
  terms?: number[];
  moneyBack?: { year: number; pct: number }[];
  features: string[];
  maturityNote: string;
  loanAfterYrs: number | null; surrenderAfterYrs: number | null;
  loanPct: number;
  hasPremiumTable: boolean;
}

const SCHEMES: Scheme[] = [
  // ── PLI ────────────────────────────────────────────────────────────────────
  {
    id: "pli-wla", family: "PLI", policyClass: "WLA",
    name: "Suraksha", fullName: "Whole Life Assurance", hindi: "सुरक्षा",
    tagline: "Lifelong protection with the highest PLI bonus",
    pitch: "Your family is protected for life — and every year your policy earns ₹76 for every ₹1,000 insured, guaranteed by the Government of India.",
    accent: "#B91C1C", textClass: "text-red-700", bgClass: "bg-red-50",
    entryMin: 19, entryMax: 55, saMin: 20000, saMax: 5000000,
    bonusRate: 76,
    maturityNote: "Sum assured + full accrued bonus paid at age 80 or on earlier death.",
    loanAfterYrs: 4, surrenderAfterYrs: 3, loanPct: 90,
    hasPremiumTable: false,
    features: [
      "Cover continues for your entire life — matures at age 80",
      "Highest PLI bonus: ₹76 per ₹1,000 sum assured per year",
      "No medical examination for sum assured up to ₹25 lakh",
      "Loan up to 90% of surrender value after 4 completed years",
      "Surrender allowed after 3 completed years",
      "Tax deduction on premium under Section 80C",
      "Maturity and death proceeds tax-free under Section 10(10D)",
    ],
  },
  {
    id: "pli-ea", family: "PLI", policyClass: "EA",
    name: "Santosh", fullName: "Endowment Assurance", hindi: "संतोष",
    tagline: "Choose your maturity age, receive a guaranteed lump sum",
    pitch: "Pick the age you want your money back — at 35, 40, 45, 50, 55, 58 or 60 — and every year your cover earns ₹52 per ₹1,000 assured. Most popular PLI plan.",
    accent: "#C2410C", textClass: "text-orange-700", bgClass: "bg-orange-50",
    entryMin: 19, entryMax: 55, saMin: 20000, saMax: 5000000,
    bonusRate: 52, maturityAges: [35, 40, 45, 50, 55, 58, 60],
    maturityNote: "Sum assured + full accrued bonus paid at your chosen maturity age.",
    loanAfterYrs: 3, surrenderAfterYrs: 3, loanPct: 90,
    hasPremiumTable: true,
    features: [
      "Choose maturity age: 35, 40, 45, 50, 55, 58 or 60 years",
      "Bonus ₹52 per ₹1,000 SA per year · terminal bonus for 20-year+ policies",
      "No medical examination for sum assured up to ₹25 lakh",
      "Loan up to 90% of surrender value after 3 completed years",
      "Premium commitments clearly predictable from day one",
      "Tax benefit on premium (Sec 80C) · tax-free maturity (Sec 10(10D))",
      "Widely accepted as collateral at most nationalised banks",
    ],
  },
  {
    id: "pli-cwla", family: "PLI", policyClass: "CWLA",
    name: "Suvidha", fullName: "Convertible Whole Life Assurance", hindi: "सुविधा",
    tagline: "Whole life cover now — convert to endowment when ready",
    pitch: "Start with the higher whole-life bonus (₹76/₹1,000/yr), then convert to an endowment plan after 5-6 years once you've decided your target maturity age.",
    accent: "#B45309", textClass: "text-amber-700", bgClass: "bg-amber-50",
    entryMin: 19, entryMax: 50, saMin: 20000, saMax: 5000000,
    bonusRate: 76,
    maturityNote: "Whole life before conversion; endowment maturity at chosen age after conversion.",
    loanAfterYrs: 4, surrenderAfterYrs: 3, loanPct: 90,
    hasPremiumTable: false,
    features: [
      "Earns the higher WLA bonus (₹76/₹1,000/yr) before conversion",
      "Convert to Endowment Assurance after 5 to 6 completed years",
      "Bonus rate shifts to EA rate (₹52/₹1,000) after conversion",
      "Ideal if you want flexibility before committing to a maturity age",
      "Loan after 4 years · surrender after 3 years",
      "No medical exam for SA up to ₹25 lakh",
    ],
  },
  {
    id: "pli-aea", family: "PLI", policyClass: "AEA",
    name: "Sumangal", fullName: "Anticipated Endowment Assurance", hindi: "सुमंगल",
    tagline: "Money back at life milestones — children, education, marriage",
    pitch: "Receive 20% of your sum assured every 5 years. The final 40% with the full accrued bonus arrives at maturity — ready exactly when your biggest life events need it.",
    accent: "#7C3AED", textClass: "text-violet-700", bgClass: "bg-violet-50",
    entryMin: 19, entryMax: 40, saMin: 20000, saMax: 5000000,
    bonusRate: 48, terms: [15, 20],
    moneyBack: [
      { year: 6, pct: 20 }, { year: 9, pct: 20 }, { year: 12, pct: 20 }, { year: 15, pct: 40 },
    ],
    maturityNote: "Money back every 5 years (20% each) + final 40% with full bonus at end of term.",
    loanAfterYrs: 3, surrenderAfterYrs: 3, loanPct: 90,
    hasPremiumTable: false,
    features: [
      "20% of sum assured paid every 5 years during the policy term",
      "Final payout: 40% of sum assured + full accrued bonus",
      "Terms: 15 years or 20 years (choose at inception)",
      "Maximum entry age 40 years",
      "Bonus: ₹48 per ₹1,000 SA per year",
      "No medical exam for SA up to ₹25 lakh",
      "Best suited for planning children's education and wedding milestones",
    ],
  },
  {
    id: "pli-ys", family: "PLI", policyClass: "YS",
    name: "Yugal Suraksha", fullName: "Joint Life Endowment Assurance", hindi: "युगल सुरक्षा",
    tagline: "One policy protecting both lives in a government-employee family",
    pitch: "Both spouses covered under one policy. If either life is lost, the survivor receives the full sum assured and bonus immediately — and continues their own cover.",
    accent: "#BE185D", textClass: "text-pink-700", bgClass: "bg-pink-50",
    entryMin: 21, entryMax: 45, saMin: 20000, saMax: 5000000,
    bonusRate: 52, maturityAges: [35, 40, 45, 50, 55, 58, 60],
    maturityNote: "Full SA + bonus on first maturity age or on death of either life.",
    loanAfterYrs: 3, surrenderAfterYrs: 3, loanPct: 90,
    hasPremiumTable: false,
    features: [
      "Both spouses must be central government employees or eligible categories",
      "Bonus: ₹52 per ₹1,000 SA per year (same as Santosh/EA)",
      "Death benefit: full SA + bonus paid immediately to survivor",
      "Survivor's cover continues until maturity",
      "Choose maturity age: 35 to 60 years",
      "Loan and surrender available on the joint policy",
    ],
  },
  {
    id: "pli-child", family: "PLI", policyClass: "CHILD",
    name: "Children Policy", fullName: "PLI Children Endowment", hindi: "बाल जीवन बीमा",
    tagline: "Secure your child's future — premiums waived if parent dies",
    pitch: "Cover up to 2 children under your PLI. If you pass away during the term, all future premiums are waived and the child's cover remains intact until maturity.",
    accent: "#0369A1", textClass: "text-sky-700", bgClass: "bg-sky-50",
    entryMin: 5, entryMax: 20, saMin: 20000, saMax: 300000,
    bonusRate: 52,
    maturityNote: "SA + bonus paid at child's maturity age. Parent is policyholder.",
    loanAfterYrs: null, surrenderAfterYrs: null, loanPct: 0,
    hasPremiumTable: false,
    features: [
      "Cover for up to 2 children of a PLI policyholder",
      "Child entry age: 5 to 20 years",
      "Maximum sum assured per child: ₹3 lakh",
      "No medical examination required for the child",
      "On parent's death: future premiums waived, child's cover continues",
      "Bonus: ₹52 per ₹1,000 SA per year",
    ],
  },
  // ── RPLI ───────────────────────────────────────────────────────────────────
  {
    id: "rpli-wla", family: "RPLI", policyClass: "WLA",
    name: "Gram Suraksha", fullName: "RPLI Whole Life Assurance", hindi: "ग्राम सुरक्षा",
    tagline: "Lifelong rural protection — ₹60 earned per ₹1,000 insured",
    pitch: "Designed for rural residents and Gramin Dak Sevaks — lower premiums than PLI, with ₹60 bonus per ₹1,000 per year guaranteed by the Government of India.",
    accent: "#15803D", textClass: "text-green-700", bgClass: "bg-green-50",
    entryMin: 19, entryMax: 55, saMin: 10000, saMax: 1000000,
    bonusRate: 60,
    maturityNote: "SA + accrued bonus payable at age 80 or on earlier death.",
    loanAfterYrs: 4, surrenderAfterYrs: 3, loanPct: 90,
    hasPremiumTable: false,
    features: [
      "Open to rural residents, GDS, contract postal staff and rural artisans",
      "Sum assured: ₹10,000 to ₹10 lakh",
      "Bonus: ₹60 per ₹1,000 SA per year (FY 2026-27)",
      "No medical exam for SA up to ₹5 lakh",
      "Loan up to 90% of surrender value after 4 years",
      "Premiums can be paid at any post office",
      "GDS can enrol during service — cover continues post-retirement",
    ],
  },
  {
    id: "rpli-ea", family: "RPLI", policyClass: "EA",
    name: "Gram Santosh", fullName: "RPLI Endowment Assurance", hindi: "ग्राम संतोष",
    tagline: "Rural savings plan — choose maturity and grow your money",
    pitch: "India's most accessible endowment plan for rural families. Pick your maturity age, pay affordable premiums, and receive a lump sum with 48 years of guaranteed bonus.",
    accent: "#047857", textClass: "text-emerald-700", bgClass: "bg-emerald-50",
    entryMin: 19, entryMax: 55, saMin: 10000, saMax: 1000000,
    bonusRate: 48, maturityAges: [35, 40, 45, 50, 55, 58, 60],
    maturityNote: "SA + full accrued bonus paid at chosen maturity age.",
    loanAfterYrs: 3, surrenderAfterYrs: 3, loanPct: 90,
    hasPremiumTable: false,
    features: [
      "Choose maturity age: 35, 40, 45, 50, 55, 58 or 60 years",
      "Bonus: ₹48 per ₹1,000 SA per year",
      "Sum assured: ₹10,000 to ₹10 lakh",
      "Available at every branch post office in India",
      "No medical exam for SA up to ₹5 lakh",
      "Loan and surrender facility available",
    ],
  },
  {
    id: "rpli-cwla", family: "RPLI", policyClass: "CWLA",
    name: "Gram Suvidha", fullName: "RPLI Convertible WLA", hindi: "ग्राम सुविधा",
    tagline: "Rural whole life — convert to endowment at your convenience",
    pitch: "Start with the whole-life bonus rate, then convert to an endowment plan after 5-6 years. Perfect for GDS and rural residents who want flexibility first.",
    accent: "#0F766E", textClass: "text-teal-700", bgClass: "bg-teal-50",
    entryMin: 19, entryMax: 50, saMin: 10000, saMax: 1000000,
    bonusRate: 60,
    maturityNote: "Whole life until conversion; endowment maturity after conversion.",
    loanAfterYrs: 4, surrenderAfterYrs: 3, loanPct: 90,
    hasPremiumTable: false,
    features: [
      "Earns WLA bonus (₹60/₹1,000/yr) before conversion",
      "Convert to endowment after 5-6 completed years",
      "SA range: ₹10,000 to ₹10 lakh",
      "Ideal for GDS with uncertain future plans",
      "Loan after 4 years · surrender after 3 years",
    ],
  },
  {
    id: "rpli-aea", family: "RPLI", policyClass: "AEA",
    name: "Gram Sumangal", fullName: "RPLI Anticipated Endowment", hindi: "ग्राम सुमंगल",
    tagline: "Regular payouts every 5 years — tailored for rural milestones",
    pitch: "Rural families can now plan education, weddings and home improvements with 20% cash back every 5 years, plus a final payout with full bonus at end of term.",
    accent: "#4D7C0F", textClass: "text-lime-700", bgClass: "bg-lime-50",
    entryMin: 19, entryMax: 45, saMin: 10000, saMax: 1000000,
    bonusRate: 45, terms: [15, 20],
    moneyBack: [
      { year: 6, pct: 20 }, { year: 9, pct: 20 }, { year: 12, pct: 20 }, { year: 15, pct: 40 },
    ],
    maturityNote: "20% SA every 5 years + final 40% with full bonus.",
    loanAfterYrs: 3, surrenderAfterYrs: 3, loanPct: 90,
    hasPremiumTable: false,
    features: [
      "Money back every 5 years (20% of SA each time)",
      "Final payout: 40% of SA + full accrued bonus",
      "Terms: 15 years or 20 years",
      "Entry up to age 45 years",
      "Bonus: ₹45 per ₹1,000 SA per year",
      "SA range: ₹10,000 to ₹10 lakh",
    ],
  },
  {
    id: "rpli-priya", family: "RPLI", policyClass: "PRIYA",
    name: "Gram Priya", fullName: "10-Year Rural Insurance", hindi: "ग्राम प्रिया",
    tagline: "Fastest return in RPLI — money back in just 10 years",
    pitch: "Need returns quickly? Receive 20% at year 4, 20% at year 7, and the final 60% with bonus at year 10. Designed for rural households with a 10-year planning horizon.",
    accent: "#0E7490", textClass: "text-cyan-700", bgClass: "bg-cyan-50",
    entryMin: 18, entryMax: 45, saMin: 10000, saMax: 1000000,
    bonusRate: 45, terms: [10],
    moneyBack: [{ year: 4, pct: 20 }, { year: 7, pct: 20 }, { year: 10, pct: 60 }],
    maturityNote: "20% at year 4 · 20% at year 7 · 60% + bonus at year 10.",
    loanAfterYrs: 3, surrenderAfterYrs: 3, loanPct: 90,
    hasPremiumTable: false,
    features: [
      "Shortest RPLI term — matures in 10 years",
      "20% SA at year 4, 20% at year 7, 60% + full bonus at year 10",
      "Entry age 18 to 45 years",
      "Bonus: ₹45 per ₹1,000 SA per year",
      "SA range: ₹10,000 to ₹10 lakh",
      "No medical exam for SA up to ₹5 lakh",
    ],
  },
  {
    id: "rpli-child", family: "RPLI", policyClass: "CHILD",
    name: "Bal Jeevan Bima", fullName: "RPLI Children Policy", hindi: "बाल जीवन बीमा",
    tagline: "Secure your child's future — affordable rural child cover",
    pitch: "RPLI policyholders can protect their children from age 5. If the parent passes away, all future premiums are waived — the child's cover stays active.",
    accent: "#1D4ED8", textClass: "text-blue-700", bgClass: "bg-blue-50",
    entryMin: 5, entryMax: 20, saMin: 10000, saMax: 300000,
    bonusRate: 48,
    maturityNote: "SA + bonus paid at child's maturity age.",
    loanAfterYrs: null, surrenderAfterYrs: null, loanPct: 0,
    hasPremiumTable: false,
    features: [
      "Up to 2 children of an RPLI policyholder can be covered",
      "Child entry age: 5 to 20 years",
      "Maximum sum assured: ₹3 lakh per child",
      "No medical exam required for the child",
      "On parent's death: premiums waived; cover continues to maturity",
      "Bonus: ₹48 per ₹1,000 SA per year",
    ],
  },
];

const CLAIM_DOCS: Record<ClaimType, string[]> = {
  maturity: [
    "Maturity claim form (prescribed format)",
    "Original policy bond",
    "Identity and address proof of policyholder",
    "Last premium receipt book or Document of Credit",
    "Cancelled cheque or POSB passbook (for NEFT credit)",
    "Loan repayment record (if loan was ever availed)",
  ],
  death: [
    "Death claim form (prescribed format)",
    "Original policy bond or Letter of Indemnity",
    "Certified copy of death certificate",
    "Nominee's identity and address proof",
    "Cancelled cheque or POSB passbook",
    "Succession certificate if no nomination (probate or court-issued)",
    "FIR + post-mortem report (unnatural death only)",
  ],
  surrender: [
    "Surrender claim form (prescribed format)",
    "Consent form acknowledging the system-generated Surrender Quote",
    "Original policy bond or Letter of Indemnity",
    "Identity and address proof",
    "Last premium receipt book",
    "Cancelled cheque or POSB passbook",
  ],
  loan: [
    "Loan application (prescribed format)",
    "Original policy bond",
    "Identity and address proof",
    "Last premium receipt book",
    "Previous loan receipt book (if any prior loan)",
    "Cancelled cheque or POSB passbook",
  ],
};

const SA_OPTIONS = [100000, 200000, 500000, 1000000, 2000000] as const;

// ─── Utility helpers ───────────────────────────────────────────────────────────

function isEligible(s: Scheme, age: number | null): boolean {
  if (age === null) return true;
  return age >= s.entryMin && age <= s.entryMax;
}

function bestMaturityEstimate(s: Scheme, age: number, sa: number): { value: number; termYears: number; age: number } | null {
  const family = s.family;
  const pc = s.policyClass;
  if (s.maturityAges && s.maturityAges.length > 0) {
    const availableAges = s.maturityAges.filter((ma) => ma > age + 5);
    if (availableAges.length === 0) return null;
    const maturityAge = availableAges[Math.floor(availableAges.length / 2)];
    const termYears = maturityAge - age;
    const est = estimateReversionaryBonus(family, pc, sa, termYears);
    if (!est) return null;
    return { value: est.maturityEstimate, termYears, age: maturityAge };
  }
  if (s.terms && s.terms.length > 0) {
    const term = s.terms[s.terms.length - 1];
    const est = estimateReversionaryBonus(family, pc, sa, term);
    if (!est) return null;
    return { value: est.maturityEstimate, termYears: term, age: age + term };
  }
  // WLA: project to age 80
  if (pc === "WLA") {
    const termYears = Math.max(1, 80 - age);
    const est = estimateReversionaryBonus(family, pc, sa, termYears);
    if (!est) return null;
    return { value: est.maturityEstimate, termYears, age: 80 };
  }
  return null;
}

// ─── Sub-components ────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
      {children}
    </p>
  );
}

function DataCell({ label, value, green }: { label: string; value: string; green?: boolean }) {
  return (
    <div className="rounded-lg border border-border bg-card px-3 py-2">
      <p className="text-[8px] leading-3 text-muted-foreground">{label}</p>
      <p className={`mt-1 text-[11px] font-black leading-4 ${green ? "text-emerald-700" : ""}`}>{value}</p>
    </div>
  );
}

function DocList({ docs }: { docs: string[] }) {
  return (
    <ul className="space-y-1.5">
      {docs.map((d) => (
        <li key={d} className="flex items-start gap-2 text-[10px] leading-4">
          <FileText className="mt-0.5 h-3 w-3 shrink-0 text-blue-600" />
          {d}
        </li>
      ))}
    </ul>
  );
}

function MoneyBackTimeline({ items, saExample }: { items: { year: number; pct: number }[]; saExample: number }) {
  return (
    <div className="relative mt-3 pl-4">
      <div className="absolute left-1.5 top-0 h-full w-0.5 rounded-full bg-violet-200" />
      {items.map((item, idx) => (
        <div key={idx} className="relative mb-3 flex items-start gap-3">
          <div className="absolute -left-2.5 top-1 h-3 w-3 rounded-full border-2 border-violet-400 bg-white" />
          <div>
            <p className="text-[10px] font-bold text-violet-900">Year {item.year}</p>
            <p className="text-[10px] text-muted-foreground">
              {item.pct}% of SA = <span className="font-semibold text-emerald-700">{formatInr(saExample * item.pct / 100)}</span>
              {idx === items.length - 1 && " + full bonus"}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Scheme Detail Panel ────────────────────────────────────────────────────────

type DetailTab = "plans" | "features" | "claims";

function SchemeDetailPanel({ scheme, entryAge }: { scheme: Scheme; entryAge: number | null }) {
  const [tab, setTab] = useState<DetailTab>("plans");
  const [claimType, setClaimType] = useState<ClaimType>("maturity");
  const [chosenSa, setChosenSa] = useState(500000);
  const [customSa, setCustomSa] = useState("");

  const effectiveSa = customSa !== "" ? Math.max(scheme.saMin, Math.min(scheme.saMax, Number(customSa) || 0)) : chosenSa;

  const eaPlans = useMemo(() => {
    if (!scheme.hasPremiumTable || entryAge === null) return [];
    return eaPlanOptionsForEntryAge(entryAge, effectiveSa);
  }, [scheme.hasPremiumTable, entryAge, effectiveSa]);

  const maturityRows = useMemo(() => {
    if (scheme.hasPremiumTable) return []; // shown via eaPlans
    const rows: { label: string; sa: number; value: number; termYears: number; matAge: number }[] = [];
    const testSas = [100000, 200000, 500000, 1000000].filter((s) => s >= scheme.saMin && s <= scheme.saMax);
    for (const sa of testSas) {
      const est = bestMaturityEstimate(scheme, entryAge ?? 30, sa);
      if (est) rows.push({ label: formatInr(sa), sa, value: est.value, termYears: est.termYears, matAge: est.age });
    }
    return rows;
  }, [scheme, entryAge]);

  const claimSop = claimType === "maturity" ? "https://utilities.cept.gov.in/pli/ExcelReports/SOP/SOP%20for%20handling%20matuirty%20cases%20with%20covering%20letter.pdf"
    : claimType === "death" ? DEATH_SOP_URL
    : claimType === "surrender" ? SURRENDER_SOP_URL
    : LOAN_SOP_URL;

  const tabBtn = (id: DetailTab, label: string, Icon: typeof ShieldCheck) => (
    <button
      type="button"
      onClick={() => setTab(id)}
      className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-[10px] font-bold transition-colors ${
        tab === id ? "text-white shadow-sm" : "text-muted-foreground hover:bg-muted"
      }`}
      style={tab === id ? { backgroundColor: scheme.accent } : {}}
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
    </button>
  );

  return (
    <div className="mt-0 space-y-4">
      {/* Pitch */}
      <div
        className="rounded-xl border px-4 py-3"
        style={{ borderColor: `${scheme.accent}40`, backgroundColor: `${scheme.accent}0D` }}
      >
        <p className="text-[11px] leading-5" style={{ color: scheme.accent }}>
          {scheme.pitch}
        </p>
      </div>

      {/* Key stats */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <DataCell label="Entry age" value={`${scheme.entryMin} – ${scheme.entryMax} yrs`} />
        <DataCell label="Sum assured range" value={`${formatInr(scheme.saMin)} – ${formatInr(scheme.saMax)}`} />
        <DataCell label={`FY 2026-27 bonus`} value={`₹${scheme.bonusRate} / ₹1,000 / yr`} green />
        <DataCell
          label={scheme.loanAfterYrs ? `Loan after` : "Loan"}
          value={scheme.loanAfterYrs ? `${scheme.loanAfterYrs} years (up to ${scheme.loanPct}%)` : "Not available"}
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-1.5 overflow-x-auto border-b border-border pb-2">
        {tabBtn("plans", scheme.hasPremiumTable ? "Premium & Maturity Plans" : "Maturity Projections", BarChart3)}
        {tabBtn("features", "Features & Benefits", Star)}
        {tabBtn("claims", "Claim Procedure", ClipboardCheck)}
      </div>

      {/* ── TAB: Plans ────────────────────────────────────────────────────── */}
      {tab === "plans" && (
        <div className="space-y-4">
          {/* SA selector */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-semibold text-muted-foreground">Sum assured:</span>
            {SA_OPTIONS.filter((s) => s >= scheme.saMin && s <= scheme.saMax).map((sa) => (
              <button
                key={sa}
                type="button"
                onClick={() => { setChosenSa(sa); setCustomSa(""); }}
                className={`rounded-md border px-2.5 py-1 text-[10px] font-bold transition-colors ${
                  effectiveSa === sa && customSa === ""
                    ? "text-white"
                    : "border-border bg-card text-muted-foreground hover:border-muted-foreground/40"
                }`}
                style={effectiveSa === sa && customSa === "" ? { backgroundColor: scheme.accent, borderColor: scheme.accent } : {}}
              >
                {formatInr(sa)}
              </button>
            ))}
            <Input
              type="number"
              inputMode="numeric"
              placeholder="Custom ₹"
              value={customSa}
              onChange={(e) => setCustomSa(e.target.value)}
              className="h-7 w-28 text-[10px]"
            />
          </div>

          {/* Money-back timeline (AEA / PRIYA) */}
          {scheme.moneyBack && (
            <div className="rounded-xl border border-violet-200 bg-violet-50/50 p-3">
              <p className="text-xs font-black text-violet-900">Payout schedule for {formatInr(effectiveSa)} SA</p>
              <MoneyBackTimeline items={scheme.moneyBack} saExample={effectiveSa} />
              <p className="mt-2 text-[9px] text-violet-700">+ Full accrued bonus on final payout. Bonus computed at ₹{scheme.bonusRate}/₹1,000/yr × full term.</p>
            </div>
          )}

          {/* EA premium + maturity cards */}
          {scheme.hasPremiumTable && eaPlans.length > 0 && (
            <>
              <SectionLabel>All maturity-age options for entry age {entryAge} — SA {formatInr(effectiveSa)}</SectionLabel>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {eaPlans.map((plan, idx) => {
                  const gain = plan.bonus.maturityEstimate - plan.totalPremium;
                  const hasTerminal = plan.bonus.terminalBonus > 0;
                  return (
                    <div
                      key={plan.maturityAge}
                      className="rounded-xl border bg-card shadow-sm overflow-hidden"
                      style={{ borderColor: idx === 3 ? `${scheme.accent}60` : undefined }}
                    >
                      <div className="flex items-center justify-between px-3 py-2" style={{ backgroundColor: `${scheme.accent}12` }}>
                        <span className="text-xs font-black" style={{ color: scheme.accent }}>Mature at {plan.maturityAge}</span>
                        <span className="text-[9px] text-muted-foreground">{plan.termYears} yr term</span>
                        {hasTerminal && <span className="text-[8px] font-bold text-amber-700 bg-amber-100 rounded px-1">+Terminal</span>}
                      </div>
                      <div className="p-3 space-y-2">
                        <div>
                          <p className="text-[8px] text-muted-foreground">Monthly premium (yr 1)</p>
                          <p className="text-xl font-black text-foreground">{formatInr(plan.monthlyPremium)}<span className="text-[9px] font-normal text-muted-foreground">/mo</span></p>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          <DataCell label="Total paid" value={formatInr(plan.totalPremium)} />
                          <DataCell label="Est. maturity" value={formatInr(plan.bonus.maturityEstimate)} green />
                        </div>
                        <div className="flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-100 px-2 py-1.5">
                          <TrendingUp className="h-3 w-3 text-emerald-600 shrink-0" />
                          <span className="text-[9px] text-muted-foreground">Est. gain</span>
                          <span className="ml-auto text-[10px] font-black text-emerald-700">{gain > 0 ? "+" : ""}{formatInr(gain)}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              {eaPlans.length === 0 && entryAge !== null && (
                <div className="rounded-xl border border-dashed border-amber-300 bg-amber-50/60 p-3 text-center">
                  <p className="text-[10px] text-amber-900">Entry age {entryAge} is outside the reference premium table (ages 19–36). Use the official PLI portal for an exact quote.</p>
                </div>
              )}
              <p className="text-[8px] leading-4 text-muted-foreground">
                Premium source: PLI EA reference table, 26.06.2022 (Ver 4). Bonus: {BONUS_RATE_SOURCE.detail}. Planning estimate — verify at official portal before commitment.
              </p>
            </>
          )}

          {/* Non-EA maturity table */}
          {!scheme.hasPremiumTable && !scheme.moneyBack && maturityRows.length > 0 && (
            <>
              <SectionLabel>Estimated maturity at different sum assured amounts</SectionLabel>
              <div className="overflow-x-auto">
                <table className="w-full text-[10px]">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="pb-1.5 text-left font-bold text-muted-foreground">Sum assured</th>
                      <th className="pb-1.5 text-right font-bold text-muted-foreground">Term / Maturity age</th>
                      <th className="pb-1.5 text-right font-bold text-emerald-700">Est. maturity value</th>
                      <th className="pb-1.5 text-right font-bold text-muted-foreground">Total bonus</th>
                    </tr>
                  </thead>
                  <tbody>
                    {maturityRows.map((row) => (
                      <tr key={row.sa} className="border-b border-border/40 last:border-0">
                        <td className="py-1.5 font-semibold">{row.label}</td>
                        <td className="py-1.5 text-right text-muted-foreground">
                          {row.termYears} yr {row.matAge < 80 ? `(age ${row.age})` : "(age 80)"}
                        </td>
                        <td className="py-1.5 text-right font-black text-emerald-700">{formatInr(row.value)}</td>
                        <td className="py-1.5 text-right text-muted-foreground">{formatInr(row.value - row.sa)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[8px] text-muted-foreground">Based on entry age {entryAge ?? 30}. Bonus rate: ₹{scheme.bonusRate}/₹1,000/yr ({BONUS_RATE_SOURCE.detail}). Premium requires official quote — only maturity projected here.</p>
            </>
          )}

          {/* Non-EA, non-moneyback fallback */}
          {!scheme.hasPremiumTable && !scheme.moneyBack && maturityRows.length === 0 && (
            <div className="rounded-xl border border-dashed border-border p-4 text-center">
              <p className="text-[10px] text-muted-foreground">Enter your date of birth to see maturity projections.</p>
            </div>
          )}

          {/* Maturity note */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <p className="text-[10px] leading-5 text-emerald-900">{scheme.maturityNote}</p>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB: Features ────────────────────────────────────────────────── */}
      {tab === "features" && (
        <div className="space-y-3">
          <ul className="space-y-2">
            {scheme.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5">
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: scheme.accent }} />
                <span className="text-[11px] leading-5">{f}</span>
              </li>
            ))}
          </ul>
          {/* Surrender & loan rules */}
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <WalletCards className="h-3.5 w-3.5 text-amber-700" />
                <p className="text-[10px] font-bold text-amber-900">Surrender</p>
              </div>
              <p className="text-[10px] text-amber-900">
                {scheme.surrenderAfterYrs
                  ? `Allowed after ${scheme.surrenderAfterYrs} completed years with at least 36 premiums paid.`
                  : "Not applicable for this policy."}
              </p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Landmark className="h-3.5 w-3.5 text-blue-700" />
                <p className="text-[10px] font-bold text-blue-900">Loan</p>
              </div>
              <p className="text-[10px] text-blue-900">
                {scheme.loanAfterYrs
                  ? `Up to ${scheme.loanPct}% of surrender value after ${scheme.loanAfterYrs} completed years. Interest: 10% p.a.`
                  : "Not applicable for this policy."}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB: Claims ──────────────────────────────────────────────────── */}
      {tab === "claims" && (
        <div className="space-y-4">
          {/* Claim type selector */}
          <div className="flex flex-wrap gap-1.5">
            {(["maturity", "death", "surrender", "loan"] as ClaimType[]).map((ct) => {
              const icons = { maturity: TrendingUp, death: HeartPulse, surrender: WalletCards, loan: Landmark };
              const Icon = icons[ct];
              const labels = { maturity: "Maturity", death: "Death", surrender: "Surrender", loan: "Loan" };
              return (
                <button
                  key={ct}
                  type="button"
                  onClick={() => setClaimType(ct)}
                  className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[10px] font-bold transition-colors ${
                    claimType === ct ? "text-white" : "border-border bg-card text-muted-foreground"
                  }`}
                  style={claimType === ct ? { backgroundColor: scheme.accent, borderColor: scheme.accent } : {}}
                >
                  <Icon className="h-3 w-3" /> {labels[ct]}
                </button>
              );
            })}
          </div>

          {/* Process steps */}
          <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-3">
            <p className="mb-2 text-[10px] font-bold text-blue-900">How to file a {claimType} claim</p>
            <ol className="space-y-2">
              {[
                "Visit the nearest designated Head Post Office with the PLI/RPLI counter.",
                "Collect and fill the prescribed claim form for this claim type.",
                "Attach original policy bond and required identity/bank documents (see list below).",
                "The post office verifies the policy record, premium history and claim eligibility.",
                "Claim sanctioned by the designated authority — payment credited to your bank via NEFT within 30 working days of submission.",
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-2 text-[10px] leading-4">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[8px] font-black text-white" style={{ backgroundColor: scheme.accent }}>{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          {/* Documents */}
          <div>
            <SectionLabel>Documents required for {claimType} claim</SectionLabel>
            <DocList docs={CLAIM_DOCS[claimType]} />
          </div>

          {/* SOP link */}
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="h-8 text-[10px]"
            onClick={() => window.open(claimSop, "_blank", "noopener,noreferrer")}
          >
            <FileText className="mr-1.5 h-3.5 w-3.5" />
            Official {claimType} SOP (PDF)
            <ExternalLink className="ml-1 h-3 w-3" />
          </Button>
        </div>
      )}
    </div>
  );
}

// ─── Scheme Card ───────────────────────────────────────────────────────────────

function SchemeCard({
  scheme, entryAge, selected, onSelect,
}: {
  scheme: Scheme; entryAge: number | null; selected: boolean; onSelect: () => void;
}) {
  const eligible = isEligible(scheme, entryAge);
  const est = entryAge !== null && eligible ? bestMaturityEstimate(scheme, entryAge, 500000) : null;

  return (
    <div
      className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
        selected ? "shadow-xl" : "shadow-sm hover:shadow-md"
      } ${!eligible ? "opacity-50" : ""}`}
      style={{ borderColor: selected ? scheme.accent : undefined }}
    >
      {/* Card header — scheme identity */}
      <div
        className="relative flex items-start gap-3 p-4"
        style={{ backgroundColor: `${scheme.accent}0F` }}
      >
        {/* Thick left accent bar */}
        <div className="absolute left-0 top-0 h-full w-1 rounded-r-sm" style={{ backgroundColor: scheme.accent }} />

        <div className="flex-1 pl-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-base font-black leading-none" style={{ color: scheme.accent }}>{scheme.hindi}</span>
                {!eligible && entryAge !== null && (
                  <Badge variant="outline" className="h-4 border-amber-400 bg-amber-50 px-1.5 text-[8px] text-amber-800">
                    Age {scheme.entryMin}–{scheme.entryMax} only
                  </Badge>
                )}
                {eligible && entryAge !== null && (
                  <Badge variant="outline" className="h-4 border-emerald-400 bg-emerald-50 px-1.5 text-[8px] text-emerald-800">
                    ✓ Eligible
                  </Badge>
                )}
              </div>
              <p className="mt-0.5 text-[11px] font-semibold text-foreground/80">{scheme.name}</p>
              <p className="text-[9px] text-muted-foreground">{scheme.fullName}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[8px] text-muted-foreground">FY 26-27 bonus</p>
              <p className="text-base font-black" style={{ color: scheme.accent }}>₹{scheme.bonusRate}</p>
              <p className="text-[7px] text-muted-foreground">/₹1k/yr</p>
            </div>
          </div>

          <p className="mt-2 text-[9px] leading-4 text-muted-foreground">{scheme.tagline}</p>

          {/* Est. maturity quick-stat */}
          {est && (
            <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-100 px-2 py-1.5">
              <TrendingUp className="h-3 w-3 text-emerald-600 shrink-0" />
              <span className="text-[8px] text-muted-foreground">₹5L SA → est. maturity</span>
              <span className="ml-auto text-[10px] font-black text-emerald-700">{formatInr(est.value)}</span>
              <span className="text-[8px] text-muted-foreground">at {est.age}</span>
            </div>
          )}
        </div>
      </div>

      {/* Expand button */}
      <button
        type="button"
        onClick={eligible ? onSelect : undefined}
        disabled={!eligible}
        className={`flex w-full items-center justify-between px-4 py-2.5 text-[10px] font-bold transition-colors ${
          selected ? "text-white" : "text-muted-foreground hover:bg-muted/60"
        }`}
        style={selected ? { backgroundColor: scheme.accent } : {}}
      >
        <span>{selected ? `Viewing ${scheme.name}` : `Explore ${scheme.name}`}</span>
        {selected ? <ChevronUp className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
      </button>

      {/* Expanded detail panel */}
      {selected && (
        <div className="border-t border-border p-4">
          <SchemeDetailPanel scheme={scheme} entryAge={entryAge} />
        </div>
      )}
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────

export default function PostalInsuranceIntelligence() {
  const [dob, setDob] = useState("");
  const [family, setFamily] = useState<Family>("PLI");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const entryAge = useMemo(() => ageOnDate(dob) , [dob]);
  const schemes = useMemo(() => SCHEMES.filter((s) => s.family === family), [family]);
  const eligibleCount = useMemo(
    () => schemes.filter((s) => isEligible(s, entryAge)).length,
    [schemes, entryAge],
  );

  const toggle = useCallback((id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  }, []);

  const dobMaxDate = useMemo(() => {
    const d = new Date();
    d.setFullYear(d.getFullYear() - 18);
    return d.toISOString().slice(0, 10);
  }, []);

  return (
    <div className="space-y-0">
      {/* ── HERO BAND ──────────────────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden rounded-2xl"
        style={{ background: "linear-gradient(135deg, #991B1B 0%, #7C2D12 60%, #1C0A06 100%)" }}
      >
        {/* Dot texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "20px 20px" }}
        />
        {/* Large background number */}
        <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[120px] font-black text-white/5 select-none leading-none hidden sm:block">
          1884
        </div>

        <div className="relative px-5 py-6 sm:px-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
              <ShieldCheck className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-black text-white">डाक जीवन बीमा</h2>
                <Badge className="border-white/20 bg-white/10 text-[9px] text-white">Since 1884</Badge>
              </div>
              <p className="text-sm font-bold text-white/75">Postal Life Insurance & Rural Postal Life Insurance</p>
              <p className="mt-1 max-w-lg text-[10px] leading-4 text-white/50">
                Government-backed insurance for postal employees and rural residents. Enter your date of birth to see every scheme you qualify for, with premiums, maturity projections and claim procedures.
              </p>
            </div>
          </div>

          {/* DOB entry */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1 max-w-xs">
              <label className="mb-1.5 block text-[10px] font-bold text-white/70">
                <CalendarDays className="mr-1 inline h-3 w-3" />
                Date of Birth
              </label>
              <input
                type="date"
                value={dob}
                max={dobMaxDate}
                onChange={(e) => { setDob(e.target.value); setSelectedId(null); }}
                className="h-11 w-full rounded-xl border border-white/20 bg-white/10 px-3 text-sm font-bold text-white placeholder:text-white/40 backdrop-blur focus:outline-none focus:ring-2 focus:ring-white/30"
              />
            </div>
            {entryAge !== null && (
              <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/8 px-4 py-2.5 backdrop-blur">
                <div>
                  <p className="text-[8px] text-white/60">Your age</p>
                  <p className="text-2xl font-black text-white leading-none">{entryAge}<span className="text-sm font-bold text-white/70"> yrs</span></p>
                </div>
                <div className="h-8 w-px bg-white/20" />
                <div>
                  <p className="text-[8px] text-white/60">Eligible schemes</p>
                  <p className="text-2xl font-black text-emerald-300 leading-none">{eligibleCount}<span className="text-sm font-bold text-emerald-300/70"> of {schemes.length}</span></p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── FAMILY TOGGLE ──────────────────────────────────────────────────── */}
      <div className="mt-4 flex gap-2">
        {(["PLI", "RPLI"] as Family[]).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => { setFamily(f); setSelectedId(null); }}
            className={`flex-1 rounded-xl border py-3 text-sm font-black transition-all ${
              family === f
                ? "border-red-700 bg-red-700 text-white shadow-md shadow-red-700/25"
                : "border-border bg-card text-muted-foreground hover:border-red-200"
            }`}
          >
            {f === "PLI" ? "PLI — Postal Life Insurance" : "RPLI — Rural Postal Life Insurance"}
          </button>
        ))}
      </div>

      {/* Sub-header for family */}
      <div className="mt-2 rounded-xl border border-border bg-muted/30 px-4 py-2.5">
        <p className="text-[10px] leading-4 text-muted-foreground">
          {family === "PLI"
            ? "PLI is open to central and state government employees, defence and paramilitary personnel, employees of nationalised banks, financial institutions, local bodies and aided educational institutions. Sum assured up to ₹50 lakh. Premiums are lower than private insurers for equivalent cover."
            : "RPLI is open to rural residents, Gramin Dak Sevaks, employees of gram panchayats, rural banks, and contract postal staff. Sum assured up to ₹10 lakh. Premiums are among the lowest for any life insurance product in India — fully backed by the Government."}
        </p>
      </div>

      {/* ── SCHEME GRID ────────────────────────────────────────────────────── */}
      <div className="mt-4 space-y-3">
        {schemes.map((scheme) => (
          <SchemeCard
            key={scheme.id}
            scheme={scheme}
            entryAge={entryAge}
            selected={selectedId === scheme.id}
            onSelect={() => toggle(scheme.id)}
          />
        ))}
      </div>

      {/* ── FOOTER LINKS ───────────────────────────────────────────────────── */}
      <div className="mt-4 rounded-xl border border-border bg-card p-4">
        <p className="mb-2 text-[10px] font-bold text-foreground">Official India Post resources</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {[
            { label: "PLI Customer Portal", url: PLI_PORTAL_URL },
            { label: "Get an official quote", url: PLI_QUOTE_URL },
            { label: "PLI information", url: PLI_INFO_URL },
            { label: "RPLI information", url: RPLI_INFO_URL },
            { label: "Customer guidelines", url: CUSTOMER_GUIDELINES_URL },
            { label: "Maturity SOP", url: MATURITY_SOP_URL },
            { label: "Death claim SOP", url: DEATH_SOP_URL },
          ].map(({ label, url }) => (
            <a key={url} href={url} target="_blank" rel="noreferrer"
              className="flex items-center gap-1 text-[10px] text-primary hover:underline">
              {label}<ExternalLink className="h-2.5 w-2.5" />
            </a>
          ))}
        </div>
        <p className="mt-3 text-[8px] leading-4 text-muted-foreground">
          Planning reference only. Bonus rate: {BONUS_RATE_SOURCE.detail}. Terminal bonus: {TERMINAL_BONUS_SOURCE.split("·")[0]}. Premium and maturity figures shown for PLI Endowment Assurance (ages 19–36) are scaled from an official reference table (Ver 4, 26.06.2022). All other schemes show maturity projections only — premiums require an official quote from your nearest Head Post Office PLI counter.
        </p>
      </div>
    </div>
  );
}
