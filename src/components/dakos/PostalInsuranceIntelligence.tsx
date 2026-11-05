"use client";
import { type ReactNode, useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays, ChevronRight, ShieldCheck, TrendingUp, CheckCircle2,
  FileText, ExternalLink, BadgeCheck, Landmark, WalletCards,
  HeartPulse, BarChart3, Star, ClipboardCheck, ReceiptText, Circle,
  IndianRupee, ArrowRight, Clock3, Scale, AlertTriangle,
  Building2, Factory, GraduationCap, Stethoscope, Briefcase,
  HeartHandshake, Tractor, Wheat, MapPin, Users, HelpCircle,
  ChevronDown, Award, Mail, Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CountUp, DonutChart, HBarList, ProcessFlow, MetricBanner } from "./infographics/InfographicKit";
import DobInput from "./DobInput";
import {
  ageOnDate,
  eaPlanOptionsForEntryAge,
  formatInr,
  formatInrCompact,
  BONUS_RATE_SOURCE,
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
  INDICATIVE_DISCLOSURE,
  INDICATIVE_TOLERANCE_PERCENT,
  type PolicyClass,
  type PremiumFrequency,
  type EligibilityVerdict,
  type MaturityLadderRow,
  eligibilityVerdicts,
  bestAlternativeFor,
  estimateIndicativePremium,
  estimateReversionaryBonus,
  maturityLadderRows,
  schemeComparisonRows,
  paymentsPerYear,
  type InsuranceFamily,
} from "@/lib/insuranceIntelligence";

// ─── Scheme definitions (display layer) ──────────────────────────────────────

type ClaimType = "maturity" | "death" | "surrender" | "loan";

interface Scheme {
  id: string; family: InsuranceFamily; policyClass: PolicyClass;
  name: string; fullName: string; hindi: string; tagline: string;
  pitch: string;
  accent: string;
  textClass: string;
  bgClass: string;
  entryMin: number; entryMax: number;
  saMin: number; saMax: number;
  bonusRate: number;
  maturityAges?: number[];
  terms?: number[];
  moneyBack?: { year: number; pct: number }[];
  features: string[];
  maturityNote: string;
  loanAfterYrs: number | null; surrenderAfterYrs: number | null; loanPct: number;
  hasPremiumTable: boolean;
}

const SCHEMES: Scheme[] = [
  // ── PLI ────────────────────────────────────────────────────────────────────
  {
    id: "pli-wla", family: "PLI", policyClass: "WLA",
    name: "Suraksha", fullName: "Whole Life Assurance", hindi: "सुरक्षा",
    tagline: "Lifelong protection with the highest PLI bonus",
    pitch: "Your family is protected for life — and every year your policy earns ₹76 for every ₹1,000 insured, guaranteed by the Government of India.",
    accent: "#B91C1C", textClass: "text-red-700 dark:text-red-300", bgClass: "bg-red-50 dark:bg-red-950/25",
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
    accent: "#D8232A", textClass: "text-red-600 dark:text-red-300", bgClass: "bg-red-50 dark:bg-red-950/25",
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
      "Widely accepted as collateral — the policy can be assigned to a bank or financial institution for a loan (official facility)",
    ],
  },
  {
    id: "pli-cwla", family: "PLI", policyClass: "CWLA",
    name: "Suvidha", fullName: "Convertible Whole Life Assurance", hindi: "सुविधा",
    tagline: "Whole life cover now — convert to endowment when ready",
    pitch: "Start with the higher whole-life bonus (₹76/₹1,000/yr), then convert to an endowment plan after 5-6 years once you've decided your target maturity age.",
    accent: "#C41E24", textClass: "text-red-700 dark:text-red-300", bgClass: "bg-red-50 dark:bg-red-950/25",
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
    pitch: "Receive 20% of your sum assured at each official milestone. The final instalment with the full accrued bonus arrives at maturity — ready exactly when your biggest life events need it.",
    accent: "#DC2626", textClass: "text-red-600 dark:text-red-300", bgClass: "bg-red-50 dark:bg-red-950/25",
    entryMin: 19, entryMax: 45, saMin: 20000, saMax: 5000000,
    bonusRate: 48, terms: [15, 20],
    moneyBack: [
      { year: 6, pct: 20 }, { year: 9, pct: 20 }, { year: 12, pct: 20 }, { year: 15, pct: 40 },
    ],
    maturityNote: "20% at each official milestone + the final instalment with full bonus at end of term.",
    loanAfterYrs: 3, surrenderAfterYrs: 3, loanPct: 90,
    hasPremiumTable: false,
    features: [
      "20% of sum assured paid at each official milestone during the term",
      "Final payout: remaining SA share + full accrued bonus",
      "Terms: 15 years or 20 years (choose at inception)",
      "Ages 41–45: 15-year term only — the 20-year term closes at entry 40 (official rule)",
      "On death: full SA + bonus — survival benefits already paid are not deducted (official)",
      "Bonus: ₹48 per ₹1,000 SA per year",
      "No medical exam for SA up to ₹25 lakh",
      "Best suited for planning children's education and wedding milestones",
    ],
  },
  {
    id: "pli-ys", family: "PLI", policyClass: "YS",
    name: "Yugal Suraksha", fullName: "Joint Life Endowment Assurance", hindi: "युगल सुरक्षा",
    tagline: "One eligible spouse is enough — both lives covered",
    pitch: "One spouse eligible for PLI is enough — both lives are then covered under a single policy. If either life is lost, the survivor receives the full sum assured and bonus immediately — and continues their own cover.",
    accent: "#991B1B", textClass: "text-red-800 dark:text-red-300", bgClass: "bg-red-50 dark:bg-red-950/25",
    entryMin: 21, entryMax: 45, saMin: 20000, saMax: 5000000,
    bonusRate: 52, maturityAges: [35, 40, 45, 50, 55, 58, 60],
    maturityNote: "Full SA + bonus on first maturity age or on death of either life.",
    loanAfterYrs: 3, surrenderAfterYrs: 3, loanPct: 90,
    hasPremiumTable: false,
    features: [
      "One spouse must be eligible for PLI — both lives are then covered (official rule)",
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
    accent: "#E4323E", textClass: "text-red-600 dark:text-red-300", bgClass: "bg-red-50 dark:bg-red-950/25",
    entryMin: 5, entryMax: 20, saMin: 20000, saMax: 300000,
    bonusRate: 52,
    maturityNote: "SA + bonus paid at child's maturity age. Parent is policyholder.",
    loanAfterYrs: null, surrenderAfterYrs: null, loanPct: 0,
    hasPremiumTable: false,
    features: [
      "Cover for up to 2 children of a PLI policyholder",
      "Child entry age: 5 to 20 years — the child's age decides eligibility",
      "Parent (policyholder) must be 45 or younger — official rule",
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
    accent: "#15803D", textClass: "text-green-700 dark:text-green-300", bgClass: "bg-green-50 dark:bg-green-950/40",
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
    pitch: "India's most accessible endowment plan for rural families. Pick your maturity age, pay affordable premiums, and receive a lump sum with years of guaranteed bonus.",
    accent: "#047857", textClass: "text-emerald-700 dark:text-emerald-300", bgClass: "bg-emerald-50 dark:bg-emerald-950/40",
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
    accent: "#0F766E", textClass: "text-teal-700 dark:text-teal-300", bgClass: "bg-teal-50 dark:bg-teal-950/40",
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
    tagline: "Regular payouts at every official milestone — tailored for rural milestones",
    pitch: "Rural families can now plan education, weddings and home improvements with 20% cash back at each official milestone, plus a final payout with full bonus at end of term.",
    accent: "#4D7C0F", textClass: "text-lime-700 dark:text-lime-300", bgClass: "bg-lime-50 dark:bg-lime-950/40",
    entryMin: 19, entryMax: 45, saMin: 10000, saMax: 1000000,
    bonusRate: 45, terms: [15, 20],
    moneyBack: [
      { year: 6, pct: 20 }, { year: 9, pct: 20 }, { year: 12, pct: 20 }, { year: 15, pct: 40 },
    ],
    maturityNote: "20% SA at each official milestone + final instalment with full bonus.",
    loanAfterYrs: 3, surrenderAfterYrs: 3, loanPct: 90,
    hasPremiumTable: false,
    features: [
      "20% of SA paid at each official milestone during the term",
      "Final payout: remaining SA share + full accrued bonus",
      "Terms: 15 years or 20 years",
      "Ages 41–45: 15-year term only — the 20-year term closes at entry 40 (official rule)",
      "On death: full SA + bonus — survival benefits already paid are not deducted (official)",
      "Bonus: ₹45 per ₹1,000 SA per year",
      "SA range: ₹10,000 to ₹10 lakh",
    ],
  },
  {
    id: "rpli-priya", family: "RPLI", policyClass: "PRIYA",
    name: "Gram Priya", fullName: "10-Year Rural Insurance", hindi: "ग्राम प्रिया",
    tagline: "Fastest return in RPLI — money back in just 10 years",
    pitch: "Need returns quickly? Receive 20% at year 4, 20% at year 7, and the final 60% with bonus at year 10. Designed for rural households with a 10-year planning horizon.",
    accent: "#2E7D32", textClass: "text-green-700 dark:text-green-300", bgClass: "bg-green-50 dark:bg-green-950/40",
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
      "No interest on premium arrears for up to 1 year in natural calamities — flood, drought, earthquake, cyclone (official)",
    ],
  },
  {
    id: "rpli-child", family: "RPLI", policyClass: "CHILD",
    name: "Bal Jeevan Bima", fullName: "RPLI Children Policy", hindi: "बाल जीवन बीमा",
    tagline: "Secure your child's future — affordable rural child cover",
    pitch: "RPLI policyholders can protect their children from age 5. If the parent passes away, all future premiums are waived — the child's cover stays active.",
    accent: "#16A34A", textClass: "text-green-700 dark:text-green-300", bgClass: "bg-green-50 dark:bg-green-950/40",
    entryMin: 5, entryMax: 20, saMin: 10000, saMax: 300000,
    bonusRate: 48,
    maturityNote: "SA + bonus paid at child's maturity age.",
    loanAfterYrs: null, surrenderAfterYrs: null, loanPct: 0,
    hasPremiumTable: false,
    features: [
      "Up to 2 children of an RPLI policyholder can be covered",
      "Child entry age: 5 to 20 years — the child's age decides eligibility",
      "Parent (policyholder) must be 45 or younger — official rule",
      "Maximum sum assured: ₹3 lakh per child",
      "No medical exam required for the child",
      "On parent's death: premiums waived; cover continues to maturity",
      "Bonus: ₹48 per ₹1,000 SA per year",
    ],
  },
];

// ─── Family meta — official heritage, scale and reach (India Post / PIB) ────

const FAMILY_META: Record<InsuranceFamily, {
  originNote: string;
  policiesValue: string;
  policiesLabel: string;
  policiesAsOn: string;
  maxSa: string;
  bonusRange: string;
}> = {
  PLI: {
    originNote: "Introduced on 1 February 1884 with the approval of the Secretary of State — India's oldest life insurer, 142 years young.",
    policiesValue: "50 lakh+",
    policiesLabel: "policies in force",
    policiesAsOn: "India Post figure as on 31.03.2021",
    maxSa: "₹50 lakh",
    bonusRange: "₹48 – ₹76",
  },
  RPLI: {
    originNote: "Introduced on 24 March 1995 on the Malhotra Committee's advice — it had found that only 22% of India's insurable population carried any life cover (1993).",
    policiesValue: "1.46 cr+",
    policiesLabel: "policies issued",
    policiesAsOn: "India Post figure as on 31.03.2017",
    maxSa: "₹10 lakh",
    bonusRange: "₹45 – ₹60",
  },
};

// ─── Who can buy — from the official India Post eligibility list ────────────

const ELIGIBILITY_ICONS = {
  Building2, ShieldCheck, Factory, Landmark, MapPin, GraduationCap,
  Stethoscope, Briefcase, HeartHandshake, Tractor, Mail, Users, Wheat,
} as const;

type EligibilityIcon = keyof typeof ELIGIBILITY_ICONS;

const ELIGIBILITY_CATEGORIES: Record<InsuranceFamily, Array<{ icon: EligibilityIcon; label: string; note: string }>> = {
  PLI: [
    { icon: "Building2", label: "Central & State Government employees", note: "Every regular Central or State Government employee is eligible — the classic PLI audience the scheme has served since 1884." },
    { icon: "ShieldCheck", label: "Defence & Para-Military services", note: "Army, Navy, Air Force, CAPFs and allied services can buy PLI on the same terms as civil servants." },
    { icon: "Factory", label: "Central & State PSUs", note: "Employees of public sector undertakings of the Centre or a State are on the official eligibility list." },
    { icon: "Landmark", label: "Banks & financial institutions", note: "Staff of nationalised banks, regional rural banks and other financial institutions qualify." },
    { icon: "MapPin", label: "Local bodies", note: "Employees of municipalities, district boards, corporations and other local bodies are covered." },
    { icon: "GraduationCap", label: "Aided educational institutions", note: "Teaching and non-teaching staff of Government and Government-aided schools, colleges and universities." },
    { icon: "Stethoscope", label: "Professionals", note: "Doctors, engineers, chartered accountants, architects and other professionals are now expressly eligible." },
    { icon: "Briefcase", label: "Companies with 10%+ Govt / PSU stake", note: "Any company in which the Government or a PSU holds at least 10% of the shares — the official stake rule." },
    { icon: "HeartHandshake", label: "Credit co-operative societies", note: "Employees of credit co-operative societies that satisfy the Department's conditions." },
  ],
  RPLI: [
    { icon: "Tractor", label: "Rural residents", note: "Anyone living in a rural area can buy RPLI — any occupation, and no income proof is needed." },
    { icon: "Mail", label: "Gramin Dak Sevaks (GDS)", note: "GDS can insure themselves under RPLI, and the cover continues after retirement." },
    { icon: "Users", label: "Gram Panchayat & rural staff", note: "Sarpanches, panchayat secretaries and staff of rural local bodies." },
    { icon: "Landmark", label: "Regional rural bank employees", note: "RRB staff who serve rural India are eligible." },
    { icon: "Briefcase", label: "Contract postal staff", note: "India Post staff on contract, including those engaged in rural offices." },
    { icon: "Wheat", label: "Farmers, artisans & self-employed", note: "The heart of RPLI — cultivators, craftspeople, shopkeepers and self-employed villagers." },
  ],
};

// ─── How to buy — the official purchase route in simple steps ────────────────

const HOW_TO_BUY_STEPS = [
  { title: "Check your eligibility", note: "Enter your date of birth above — this page instantly shows which policies match your age and what they cost." },
  { title: "Collect your documents", note: "Keep ready an age proof, ID proof, address proof and recent passport photographs of the person being insured." },
  { title: "Go to the PLI counter", note: "Visit the PLI counter at your nearest Head Post Office, or start online at pli.indiapost.gov.in from home." },
  { title: "Fill the proposal form", note: "Complete the proposal form, sign it and pay the first premium at the counter — the receipt starts your file." },
  { title: "Medical only if needed", note: "No medical examination is required up to ₹25 lakh sum assured for PLI and ₹5 lakh for RPLI." },
  { title: "Receive the policy bond", note: "Once the proposal is accepted, the policy bond is issued and your cover starts from the date of acceptance." },
];

// ─── FAQ — official answers in simple English ───────────────────────────────

const PLI_RPLI_FAQS: Array<{ q: string; a: string }> = [
  {
    q: "Who can buy PLI?",
    a: "Central and State Government employees, defence and para-military personnel, PSU and nationalised-bank employees, aided-school and local-body staff. India Post has now also opened PLI to professionals such as doctors, engineers and chartered accountants, and to employees of companies with at least 10% Government or PSU stake.",
  },
  {
    q: "Who can buy RPLI?",
    a: "Anyone living in a rural area — farmers, artisans, shop owners, Gramin Dak Sevaks and rural staff. There is no income proof, and the maximum sum assured is ₹10 lakh.",
  },
  {
    q: "How do I pay my premium?",
    a: "At any post office, or online through the PLI customer portal at pli.indiapost.gov.in. The portal has maintained a 99.99% transaction success rate since July 2021.",
  },
  {
    q: "What happens if I miss a premium?",
    a: "A policy lapses after 6 unpaid premiums if it was in force for less than 3 years, and after 12 unpaid premiums if it was in force for more than 3 years. A lapsed policy can be revived within 5 years by paying the pending premiums at your post office.",
  },
  {
    q: "How fast is a claim paid?",
    a: "Death claims with nomination are settled within 30 days. Claims without nomination take longer because succession documents are needed.",
  },
  {
    q: "Can I take a loan on my policy?",
    a: "Yes. Endowment and Whole Life type policies allow a loan after 3–4 completed years, up to 90% of the surrender value, at the prescribed interest rate.",
  },
  {
    q: "Are the returns taxable?",
    a: "Premiums qualify for deduction under Section 80C of the Income Tax Act, and maturity, money-back and death proceeds are tax-free under Section 10(10D), subject to its conditions.",
  },
  {
    q: "Where do I get the exact premium?",
    a: "Take an official quote at a Head Post Office PLI counter or on the customer portal. The figures on this page are honest planning estimates — the official quote always governs.",
  },
];

const CLAIM_DOCS: Record<ClaimType, string[]> = {
  maturity: [
    "Maturity claim form (prescribed format)",
    "Original policy bond",
    "Identity and address proof of policyholder",
    "Cancelled cheque or POSB passbook",
    "Discharge voucher (issued by the post office)",
    "NEFT mandate form",
  ],
  death: [
    "Death claim form (prescribed format)",
    "Original policy bond",
    "Death certificate from the competent authority",
    "Identity and address proof of claimant / nominee",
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
const FREQUENCIES: PremiumFrequency[] = ["Monthly", "Quarterly", "Half-yearly", "Annual"];

// ─── Utility helpers ─────────────────────────────────────────────────────────

function schemeKey(s: Scheme): string {
  return `${s.family}-${s.policyClass}`;
}

/** Plain-English policy type shown as a chip on every card. */
function typeLabel(scheme: Scheme): string {
  switch (scheme.policyClass) {
    case "WLA": return "Whole Life";
    case "EA": return "Endowment";
    case "CWLA": return "Convertible";
    case "AEA": return "Money Back";
    case "YS": return "Joint Life";
    case "CHILD": return "Children";
    case "PRIYA": return "Money Back";
    default: return "Insurance";
  }
}

function verdictFor(scheme: Scheme, verdicts: EligibilityVerdict[]): EligibilityVerdict | undefined {
  return verdicts.find((v) => v.key === schemeKey(scheme));
}

/** The family accent used by section bands and the switcher. */
function familyAccent(family: InsuranceFamily): string {
  return family === "PLI" ? "#D8232A" : "#15803D";
}

// ─── DOB entry — the shared DobInput field ──────────────────────────────────
// The digits typing (15071999 → 15-07-1999), the calendar pick and the reset
// all live in the shared DobInput component now — the exact same field serves
// the savings SCSS/SSA age gates and the claim estimator.

// ─── Sub-components ──────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
      {children}
    </p>
  );
}

function DataCell({ label, value, green }: { label: string; value: string; green?: boolean }) {
  return (
    <div className="rounded-xl border border-border bg-card px-2.5 py-2">
      <p className="text-[9px] leading-3 text-muted-foreground">{label}</p>
      <p className={`mt-1 text-xs font-black leading-4 ${green ? "text-emerald-700 dark:text-emerald-300" : ""}`}>{value}</p>
    </div>
  );
}

/** The documents checklist — tap a row to tick each paper as you collect it. */
function DocList({ docs, claimType }: { docs: string[]; claimType: ClaimType }) {
  const [ticked, setTicked] = useState<Record<string, boolean>>({});
  const keyOf = (i: number) => `${claimType}-${i}`;
  const tickedCount = docs.filter((_, i) => ticked[keyOf(i)]).length;

  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between gap-2 rounded-xl border border-border bg-muted/30 px-3 py-2">
        <p className="text-[10px] font-black uppercase tracking-[0.12em] text-muted-foreground">Tick each document as you collect it</p>
        <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-black tabular-nums ${
          tickedCount === docs.length && docs.length > 0
            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
            : "bg-muted text-muted-foreground"
        }`}>
          {tickedCount} of {docs.length} ready
        </span>
      </div>
      <ul className="space-y-1.5">
        {docs.map((d, i) => {
          const done = !!ticked[keyOf(i)];
          return (
            <li key={d}>
              <button
                type="button"
                onClick={() => setTicked((state) => ({ ...state, [keyOf(i)]: !state[keyOf(i)] }))}
                aria-pressed={done}
                className="flex w-full items-start gap-2.5 rounded-xl border border-transparent p-2 text-left transition hover:border-border hover:bg-muted/40"
              >
                {done
                  ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/50" />}
                <span className={`text-[11px] leading-4 ${done ? "text-muted-foreground line-through" : ""}`}>{d}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Premium badge: green when from the verified reference table, amber when indicative. */
function PremiumSourceBadge({ fromReferenceTable, tolerancePercent }: { fromReferenceTable: boolean; tolerancePercent: number }) {
  return fromReferenceTable ? (
    <Badge variant="outline" className="h-5 border-emerald-400 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 px-2 text-[9px] text-emerald-800 dark:text-emerald-300">
      Reference table · ±{tolerancePercent}%
    </Badge>
  ) : (
    <Badge variant="outline" className="h-5 border-amber-400 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/25 px-2 text-[9px] text-amber-800 dark:text-amber-300">
      Indicative · ±{tolerancePercent}%
    </Badge>
  );
}

// ─── Payout timeline infographic (money-back milestones) ─────────────────────

function PayoutFlow({
  milestones, sumAssured, accent, entryAge,
}: {
  milestones: { year: number; pct: number; isMaturity: boolean }[];
  sumAssured: number;
  accent: string;
  entryAge: number;
}) {
  return (
    <div className="rounded-2xl border p-4" style={{ borderColor: `${accent}35`, backgroundColor: `${accent}08` }}>
      <p className="mb-4 text-[11px] font-black uppercase tracking-[0.14em]" style={{ color: accent }}>
        Payout timeline for {formatInr(sumAssured)} sum assured
      </p>
      <div className="relative">
        {/* baseline — horizontal guide only where milestones sit in one row */}
        <div className="absolute left-0 right-0 top-[9px] hidden h-1 rounded-full sm:block" style={{ backgroundColor: `${accent}22` }} />
        <motion.div
          className="absolute left-0 top-[9px] hidden h-1 rounded-full sm:block"
          style={{ backgroundColor: accent }}
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
        {/* Milestones: 2-up grid on phones so text never squeezes or overlaps;
            an even horizontal spread from sm upwards. */}
        <div className="grid grid-cols-2 gap-x-2 gap-y-4 sm:flex sm:justify-between sm:gap-x-0">
          {milestones.map((m, i) => (
            <motion.div
              key={m.year}
              className="flex min-w-0 flex-col items-center text-center"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 + i * 0.18, duration: 0.4 }}
            >
              <div
                className="z-10 grid h-5 w-5 place-items-center rounded-full border-[3px] bg-white dark:bg-card"
                style={{ borderColor: m.isMaturity ? accent : `${accent}aa` }}
              />
              <p className="mt-2 text-[11px] font-black" style={{ color: accent }}>
                {m.isMaturity ? "Maturity" : `Year ${m.year}`}
              </p>
              <p className="text-[9px] text-muted-foreground">age {entryAge + m.year}</p>
              <p className="mt-1 max-w-full rounded-lg px-2 py-1 text-[11px] font-black leading-tight text-white tabular-nums" style={{ backgroundColor: m.isMaturity ? accent : `${accent}cc` }}>
                {m.pct}% = {formatInr((sumAssured * m.pct) / 100)}
              </p>
              {m.isMaturity && (
                <p className="mt-1 text-[9px] font-bold text-emerald-700 dark:text-emerald-300">+ full accrued bonus</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
      <p className="mt-4 text-[10px] text-muted-foreground">
        Survival benefits are paid at the official milestones for each plan; the final instalment carries the full accrued bonus. Official AEA / Gram Priya structures.
      </p>
    </div>
  );
}

// ─── DOB life-timeline infographic (all eligible schemes) ────────────────────

function LifeTimeline({
  schemes, verdicts, entryAge,
}: {
  schemes: Scheme[];
  verdicts: EligibilityVerdict[];
  entryAge: number;
}) {
  const eligibleSchemes = schemes.filter((s) => {
    const v = verdictFor(s, verdicts);
    return v?.eligible === true;
  });
  if (eligibleSchemes.length === 0) return null;

  const from = entryAge;
  const to = 82;
  const x = (age: number) => ((age - from) / (to - from)) * 100;

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="mb-1.5 flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
          <Clock3 className="h-4.5 w-4.5 text-primary" />
        </div>
        <div>
          <p className="text-sm font-black">Your life-of-cover map — age {entryAge} to 80</p>
          <p className="text-[10px] text-muted-foreground">Every eligible policy drawn to scale: bar = cover, node = money back</p>
        </div>
      </div>

      <div className="mt-5 space-y-3.5">
        {eligibleSchemes.map((scheme) => {
          const v = verdictFor(scheme, verdicts)!;
          const limits = { maturityAges: scheme.maturityAges, terms: scheme.terms };
          const maturityAge =
            scheme.policyClass === "WLA" || scheme.policyClass === "CWLA" ? 80
            : limits.maturityAges ? Math.max(...limits.maturityAges.filter((m) => m > entryAge + 4), entryAge + 5)
            : limits.terms ? entryAge + Math.max(...limits.terms) : entryAge + 15;
          const premiumCease = scheme.policyClass === "WLA" || scheme.policyClass === "CWLA" ? 60 : null;
          const isChild = scheme.policyClass === "CHILD";
          return (
            <div key={scheme.id} className="flex items-center gap-2">
              <div className="w-[86px] shrink-0 text-right">
                <p className="truncate text-[11px] font-black" style={{ color: scheme.accent }}>{scheme.name}</p>
                {isChild && <p className="text-[8px] text-muted-foreground">child cover</p>}
              </div>
              <div className="relative h-8 flex-1 rounded-lg bg-muted/50">
                {/* cover bar */}
                <motion.div
                  className="absolute top-1/2 h-2.5 -translate-y-1/2 rounded-full"
                  style={{ background: `linear-gradient(90deg, ${scheme.accent}cc, ${scheme.accent})` }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${x(maturityAge)}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                />
                {/* premium-cease tick */}
                {premiumCease && premiumCease < maturityAge && (
                  <div className="absolute top-1/2 -translate-y-1/2" style={{ left: `${x(premiumCease)}%` }}>
                    <div className="h-4 w-0.5 bg-foreground/50" title="Premiums stop at 60" />
                  </div>
                )}
                {/* maturity node */}
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
                  style={{ left: `${x(maturityAge)}%` }}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.9, type: "spring", stiffness: 300, damping: 16 }}
                >
                  <div className="grid h-4.5 w-4.5 place-items-center rounded-full border-2 border-white shadow-md" style={{ backgroundColor: scheme.accent }}>
                    <span className="h-1 w-1 rounded-full bg-white" />
                  </div>
                </motion.div>
                {/* age label */}
                <span className="absolute -top-0.5 text-[9px] font-black tabular-nums" style={{ left: `${Math.min(x(maturityAge) + 2, 84)}%`, color: scheme.accent }}>
                  @ {maturityAge}
                </span>
                {premiumCease && premiumCease < maturityAge && (
                  <span className="absolute bottom-0 text-[8px] font-bold text-muted-foreground" style={{ left: `${Math.min(x(premiumCease) - 8, 66)}%` }}>
                    pay→60
                  </span>
                )}
              </div>
              <div className="w-[74px] shrink-0">
                <p className="text-[10px] font-black text-emerald-700 dark:text-emerald-300">₹{scheme.bonusRate}/₹1k</p>
                <p className="text-[8px] text-muted-foreground">bonus per yr</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* age ruler */}
      <div className="relative mt-2 ml-[94px] mr-[82px] h-4">
        {[entryAge, 40, 50, 60, 70, 80].filter((a) => a > from && a < to).map((a) => (
          <div key={a} className="absolute top-0 flex flex-col items-center" style={{ left: `${x(a)}%`, transform: "translateX(-50%)" }}>
            <div className="h-1.5 w-px bg-border" />
            <span className="text-[8px] font-bold text-muted-foreground tabular-nums">{a}</span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[9px] text-muted-foreground">
        WLA-type bars show cover to 80 with premiums stopping at 60 (tick mark). EA-type bars show the longest available maturity age for your entry age.
      </p>
    </div>
  );
}

// ─── Maturity ladder card (one row of the ladder) ────────────────────────────

function LadderCard({
  row, scheme, accent, entryAge, sumAssured,
}: {
  row: MaturityLadderRow;
  scheme: Scheme;
  accent: string;
  entryAge: number;
  sumAssured: number;
}) {
  const est = row.bonusEstimate;
  const gain = est.maturityEstimate - row.premium.totalOutlay;

  const donut = [
    { label: "Sum assured", value: sumAssured, color: accent },
    { label: "Accrued bonus", value: est.totalBonusAtMaturity, color: "#059669" },
    ...(est.terminalBonus > 0 ? [{ label: "Terminal bonus", value: est.terminalBonus, color: "#f59e0b" }] : []),
  ];

  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="flex items-center justify-between gap-2 px-4 py-2.5" style={{ backgroundColor: `${accent}12` }}>
        <div className="flex items-center gap-2">
          <span className="text-sm font-black" style={{ color: accent }}>{row.label}</span>
          <span className="text-[10px] text-muted-foreground">{row.termYears} yr cover</span>
        </div>
        <PremiumSourceBadge fromReferenceTable={row.premium.fromReferenceTable} tolerancePercent={row.premium.tolerancePercent} />
      </div>

      <div className="grid gap-4 p-4 md:grid-cols-2">
        {/* Left: premium figures */}
        <div className="space-y-2.5">
          <div>
            <p className="text-[9px] text-muted-foreground">
              Billed {row.premium.frequency.toLowerCase()} (first year)
            </p>
            <p className="text-2xl font-black tabular-nums leading-7">
              {formatInr(row.premium.billedPerPeriod)}
              <span className="text-[10px] font-normal text-muted-foreground">/{row.premium.frequency === "Monthly" ? "mo" : row.premium.frequency === "Quarterly" ? "qtr" : row.premium.frequency === "Half-yearly" ? "half-yr" : "yr"}</span>
            </p>
            {!row.premium.fromReferenceTable && (
              <p className="text-[9px] text-muted-foreground">
                band {formatInr(row.premium.band.low)} – {formatInr(row.premium.band.high)}
              </p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <DataCell label="Premiums billed for" value={`${row.premium.premiumTermYears} yrs${row.premiumCeasingAge ? ` (to ${row.premiumCeasingAge})` : ""}`} />
            <DataCell label="Total outlay (est.)" value={formatInr(row.premium.totalOutlay)} />
            <DataCell label="Annual outlay" value={formatInr(row.premium.annualOutlay)} />
            <DataCell
              label={row.moneyBack ? "Final instalment + bonus" : "Est. maturity value"}
              value={formatInr(est.maturityEstimate)}
              green
            />
          </div>
          <div className="flex items-center gap-1.5 rounded-xl border border-emerald-100 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-2">
            <TrendingUp className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="text-[10px] text-muted-foreground">Est. gain vs outlay</span>
            <span className="ml-auto text-[11px] font-black text-emerald-700 dark:text-emerald-300">{gain > 0 ? "+" : ""}{formatInr(gain)}</span>
          </div>
          <p className="text-[9px] leading-[13px] text-muted-foreground">{row.premium.methodNote}</p>
        </div>

        {/* Right: composition donut + payout flow */}
        <div className="space-y-2.5">
          <div className="rounded-2xl border border-border p-3">
            <p className="mb-2 text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
              Maturity composition at age {row.maturityAge}
            </p>
            {/* Compact centre figure (₹10.4L) + formatted legend values —
                the full-width INR string used to spill over the ring. */}
            <DonutChart
              segments={donut}
              size={124}
              thickness={16}
              centerValue={formatInrCompact(est.maturityEstimate)}
              centerValueClass="text-lg"
              centerLabel="est. maturity"
              formatValue={formatInrCompact}
            />
          </div>
          {row.moneyBack && (
            <PayoutFlow
              milestones={row.moneyBack}
              sumAssured={sumAssured}
              accent={accent}
              entryAge={entryAge}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Age option row (expandable maturity/term choice) ───────────────────────

/**
 * One ladder option (a maturity age, term or whole-life cover) as a
 * collapsed row. Clicking it expands the full LadderCard detail —
 * premiums, outlay, maturity composition and payout timeline.
 */
function AgeOptionRow({
  row, scheme, entryAge, sumAssured, open, onToggle,
}: {
  row: MaturityLadderRow;
  scheme: Scheme;
  entryAge: number;
  sumAssured: number;
  open: boolean;
  onToggle: () => void;
}) {
  const est = row.bonusEstimate;
  const periodShort = row.premium.frequency === "Monthly" ? "mo"
    : row.premium.frequency === "Quarterly" ? "qtr"
    : row.premium.frequency === "Half-yearly" ? "half-yr" : "yr";

  return (
    <div className={`overflow-hidden rounded-2xl border transition-colors ${open ? "shadow-sm" : "border-border bg-card hover:border-muted-foreground/30"}`} style={open ? { borderColor: `${scheme.accent}55` } : {}}>
      {/* Age row header — click to expand/collapse */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full flex-wrap items-center gap-x-2.5 gap-y-1 px-3.5 py-2.5 text-left"
        style={open ? { backgroundColor: `${scheme.accent}12` } : {}}
      >
        <motion.span
          className="flex shrink-0 items-center"
          animate={{ rotate: open ? 90 : 0 }}
          transition={{ duration: 0.18 }}
          style={{ color: scheme.accent }}
        >
          <ChevronRight className="h-4.5 w-4.5" />
        </motion.span>
        <span className="text-[13px] font-black" style={{ color: scheme.accent }}>{row.label}</span>
        <span className="shrink-0 text-[10px] text-muted-foreground">{row.termYears}-yr cover</span>
        <span className="ml-auto flex shrink-0 flex-wrap items-center gap-x-2.5 gap-y-0.5">
          <span className="text-[11px] font-black tabular-nums text-foreground">
            {formatInr(row.premium.billedPerPeriod)}
            <span className="text-[9px] font-normal text-muted-foreground">/{periodShort}</span>
          </span>
          <span className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 text-[10px] font-black tabular-nums text-emerald-700 dark:text-emerald-300">
            {formatInrCompact(est.maturityEstimate)} @ {row.maturityAge}
          </span>
        </span>
      </button>

      {/* Expanded: full details for this age */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="age-detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-border/70 p-3.5">
              <LadderCard row={row} scheme={scheme} accent={scheme.accent} entryAge={entryAge} sumAssured={sumAssured} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Claim value estimator — DOB + SA + years → what the claim pays ─────────

/** The claims-tab calculator: the DOB entered at the top sets the entry age,
 * the SA comes from the hero, and the completed-years chips pick the claim
 * moment. Death pays SA + accrued bonus; maturity adds the terminal bonus
 * where the term earns it. Same bonus engine as the Plans tab — one set of
 * numbers across the whole policy. */
function ClaimValueEstimator({ scheme, entryAge, sa }: { scheme: Scheme; entryAge: number | null; sa: number }) {
  const [years, setYears] = useState(10);
  const effectiveSa = Math.max(scheme.saMin, Math.min(scheme.saMax, sa));

  const est = useMemo(
    () => estimateReversionaryBonus(scheme.family, scheme.policyClass, effectiveSa, years),
    [scheme.family, scheme.policyClass, effectiveSa, years],
  );

  const yearChips = [5, 10, 15, 20, 25].filter((y) => y <= (entryAge !== null ? 80 - entryAge : 60));
  const deathValue = est ? est.yearWise[est.yearWise.length - 1]?.runningValue ?? 0 : 0;

  return (
    <div className="rounded-2xl border p-4" style={{ borderColor: `${scheme.accent}40`, backgroundColor: `${scheme.accent}08` }}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <BarChart3 className="h-4.5 w-4.5" style={{ color: scheme.accent }} />
        <p className="text-[13px] font-black">Claim value estimator</p>
        <Badge variant="outline" className="ml-auto h-5 px-2 py-0 text-[9px]" style={{ borderColor: `${scheme.accent}55`, color: scheme.accent }}>
          DOB · SA · YEARS
        </Badge>
      </div>

      {entryAge === null ? (
        <div className="rounded-2xl border border-dashed border-border p-5 text-center">
          <p className="text-[11px] leading-5 text-muted-foreground">
            Enter the date of birth at the top — the claim values below price every year of this policy for that age and SA {formatInr(effectiveSa)}.
          </p>
        </div>
      ) : est ? (
        <div className="space-y-3.5">
          {/* completed-years chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-muted-foreground">Claim lands in policy year</span>
            {yearChips.map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => setYears(y)}
                className={`rounded-lg border px-3 py-1.5 text-[11px] font-bold transition-colors ${
                  years === y ? "text-white" : "border-border bg-card text-muted-foreground hover:border-muted-foreground/40"
                }`}
                style={years === y ? { backgroundColor: scheme.accent, borderColor: scheme.accent } : {}}
              >
                {y}
              </button>
            ))}
          </div>

          <div className="grid gap-3.5 md:grid-cols-2">
            {/* left: the two claim numbers */}
            <div className="space-y-2.5">
              <div className="rounded-2xl p-4 text-white shadow-sm" style={{ background: `linear-gradient(135deg, ${scheme.accent}, ${scheme.accent}cc)` }}>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/80">Death claim in year {years} pays</p>
                <p className="mt-1 text-3xl font-black leading-8 tabular-nums">
                  <CountUp value={deathValue} prefix="₹" className="tabular-nums" />
                </p>
                <p className="mt-1 text-[11px] leading-4 text-white/80">
                  SA {formatInr(effectiveSa)} + bonus accrued {formatInr(est.totalBonusAtMaturity)} — paid to the nominee immediately, tax-free.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <DataCell label="Bonus per year" value={formatInr(est.annualBonusAmount)} green />
                <DataCell label={years >= TERMINAL_BONUS_MIN_TERM_YEARS ? "Terminal bonus (earned)" : "Terminal bonus"} value={years >= TERMINAL_BONUS_MIN_TERM_YEARS ? formatInr(est.terminalBonus) : "needs 20-yr term"} />
                <DataCell label="Claim if held to maturity" value={formatInr(est.maturityEstimate)} green />
                <DataCell label="Entry age today" value={`${entryAge} → ${entryAge + years}`} />
              </div>

              <p className="text-[10px] leading-4 text-muted-foreground">
                Estimate holds today&apos;s declared bonus (₹{est.ratePerThousand}/₹1,000/yr) constant — the Department re-declares
                it every year. The official quote at the PLI counter governs the final figure.
              </p>
            </div>

            {/* right: composition + growth */}
            <div className="space-y-2.5">
              <div className="rounded-2xl border border-border bg-card p-3">
                <p className="mb-2 text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
                  What the year-{years} claim is made of
                </p>
                <DonutChart
                  segments={[
                    { label: "Sum assured", value: effectiveSa, color: scheme.accent },
                    { label: "Accrued bonus", value: est.totalBonusAtMaturity, color: "#059669" },
                    ...(est.terminalBonus > 0 ? [{ label: "Terminal bonus", value: est.terminalBonus, color: "#f59e0b" }] : []),
                  ]}
                  size={120}
                  thickness={15}
                  centerValue={formatInrCompact(est.maturityEstimate)}
                  centerValueClass="text-lg"
                  centerLabel="at maturity"
                  formatValue={formatInrCompact}
                />
              </div>

              {/* claim-value growth bars — every 5th year of the term */}
              <div className="rounded-2xl border border-border bg-card p-3">
                <p className="mb-2 text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
                  Claim value grows every year
                </p>
                <HBarList
                  items={est.yearWise.filter((r) => r.year % 5 === 0).map((r) => ({
                    label: `Year ${r.year}`,
                    value: Math.round(r.runningValue / 1000),
                    note: `${formatInrCompact(r.runningValue)} if the claim lands here`,
                    color: scheme.accent,
                  }))}
                  unit="k"
                  barHeight="h-2"
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border p-5 text-center">
          <p className="text-[11px] leading-4 text-muted-foreground">Pick a policy year above — the claim values appear here.</p>
        </div>
      )}
    </div>
  );
}

// ─── Scheme Detail Panel ─────────────────────────────────────────────────────

type DetailTab = "plans" | "features" | "claims";

function SchemeDetailPanel({
  scheme, entryAge, sa, frequency,
}: {
  scheme: Scheme;
  entryAge: number | null;
  sa: number;
  frequency: PremiumFrequency;
}) {
  const [tab, setTab] = useState<DetailTab>("plans");
  const [claimType, setClaimType] = useState<ClaimType>("maturity");
  const [localFrequency, setLocalFrequency] = useState<PremiumFrequency>(frequency);
  const [openAge, setOpenAge] = useState<string | null>(null);

  const effectiveSa = Math.max(scheme.saMin, Math.min(scheme.saMax, sa));

  const eaPlans = useMemo(() => {
    if (!scheme.hasPremiumTable || entryAge === null) return [];
    return eaPlanOptionsForEntryAge(entryAge, effectiveSa);
  }, [scheme.hasPremiumTable, entryAge, effectiveSa]);

  const ladder = useMemo(() => {
    if (entryAge === null) return [];
    return maturityLadderRows({
      family: scheme.family,
      policyClass: scheme.policyClass,
      entryAge,
      sumAssured: effectiveSa,
      frequency: localFrequency,
    });
  }, [scheme.family, scheme.policyClass, entryAge, effectiveSa, localFrequency]);

  const claimSop = claimType === "maturity" ? MATURITY_SOP_URL
    : claimType === "death" ? DEATH_SOP_URL
    : claimType === "surrender" ? SURRENDER_SOP_URL
    : LOAN_SOP_URL;

  const tabBtn = (id: DetailTab, label: string, Icon: typeof ShieldCheck) => (
    <button
      type="button"
      onClick={() => setTab(id)}
      className={`flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-[11px] font-bold transition-colors ${
        tab === id ? "text-white shadow-sm" : "text-muted-foreground hover:bg-muted"
      }`}
      style={tab === id ? { backgroundColor: scheme.accent } : {}}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );

  return (
    <div className="mt-0 space-y-4">
      {/* Pitch — the policy's promise in one sentence */}
      <div
        className="rounded-2xl border-l-4 border-y border-r px-4 py-3.5"
        style={{ borderLeftColor: scheme.accent, borderColor: `${scheme.accent}40`, backgroundColor: `${scheme.accent}0D` }}
      >
        <p className="text-xs leading-5 font-semibold" style={{ color: scheme.accent }}>
          {scheme.pitch}
        </p>
      </div>

      {/* Key stats */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <DataCell label="Entry age" value={`${scheme.entryMin} – ${scheme.entryMax} yrs${scheme.policyClass === "CHILD" ? " (child)" : ""}`} />
        <DataCell label="Sum assured range" value={`${formatInr(scheme.saMin)} – ${formatInr(scheme.saMax)}`} />
        <DataCell label={`FY 2026-27 bonus`} value={`₹${scheme.bonusRate} / ₹1,000 / yr`} green />
        <DataCell
          label={scheme.loanAfterYrs ? `Loan after` : "Loan"}
          value={scheme.loanAfterYrs ? `${scheme.loanAfterYrs} years (up to ${scheme.loanPct}%)` : "Not available"}
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-1.5 overflow-x-auto border-b border-border pb-2.5">
        {tabBtn("plans", entryAge === null ? "Ages & Premiums (enter DOB)" : "Ages & Premiums", BarChart3)}
        {tabBtn("features", "Features & Benefits", Star)}
        {tabBtn("claims", "Claim Procedure", ClipboardCheck)}
      </div>

      {/* ── TAB: Plans ────────────────────────────────────────────────────── */}
      {tab === "plans" && (
        <div className="space-y-4">
          {entryAge === null && (
            <div className="rounded-2xl border border-dashed border-border p-5 text-center">
              <p className="text-[11px] leading-5 text-muted-foreground">Enter the date of birth above to unlock every age option — premiums, maturity projections and payout timelines for {scheme.name}.</p>
            </div>
          )}

          {entryAge !== null && (
            <>
              {/* Frequency selector */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold text-muted-foreground">Premium frequency:</span>
                {FREQUENCIES.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setLocalFrequency(f)}
                    className={`rounded-lg border px-3 py-1.5 text-[11px] font-bold transition-colors ${
                      localFrequency === f ? "text-white" : "border-border bg-card text-muted-foreground hover:border-muted-foreground/40"
                    }`}
                    style={localFrequency === f ? { backgroundColor: scheme.accent, borderColor: scheme.accent } : {}}
                  >
                    {f}{f !== "Monthly" && " · rebate"}
                  </button>
                ))}
                <span className="text-[9px] text-muted-foreground">
                  {paymentsPerYear(localFrequency)} payments/yr · {localFrequency === "Monthly" ? "no rebate" : "indicative 1–2% mode rebate"}
                </span>
              </div>

              {/* Age options — expandable one at a time */}
              <SectionLabel>
                All age options for entry age {entryAge} — SA {formatInr(effectiveSa)} · tap an age for full details
              </SectionLabel>
              {ladder.length > 0 ? (
                <div className="grid gap-2">
                  {ladder.map((row) => (
                    <AgeOptionRow
                      key={row.label}
                      row={row}
                      scheme={scheme}
                      entryAge={entryAge}
                      sumAssured={effectiveSa}
                      open={openAge === row.label}
                      onToggle={() => setOpenAge((prev) => (prev === row.label ? null : row.label))}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/25 p-4 text-center">
                  <p className="text-[11px] leading-5 text-amber-900 dark:text-amber-200">
                    No maturity option is available for entry age {entryAge} — the entry window for {scheme.name} is {scheme.entryMin}–{scheme.entryMax}.
                  </p>
                </div>
              )}

              {/* EA reference-table verification strip */}
              {scheme.hasPremiumTable && eaPlans.length > 0 && (
                <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/50 dark:bg-emerald-950/30 p-3.5">
                  <p className="mb-1.5 text-[11px] font-black text-emerald-900 dark:text-emerald-200">Reference-table check (PLI EA, ages 19–36)</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {eaPlans.map((p) => (
                      <span key={p.maturityAge} className="text-[10px] text-emerald-800 dark:text-emerald-300">
                        <b>Mature @ {p.maturityAge}:</b> {formatInr(p.monthlyPremium)}/mo → {formatInr(p.bonus.maturityEstimate)}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Maturity note */}
              <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/60 dark:bg-emerald-950/40 p-3.5">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <p className="text-[11px] leading-5 text-emerald-900 dark:text-emerald-200">{scheme.maturityNote}</p>
                </div>
              </div>

              {/* Estimate methodology disclosure */}
              <div className="rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/60 dark:bg-amber-950/25 p-3.5">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300" />
                  <div>
                    <p className="text-[11px] font-black text-amber-900 dark:text-amber-200">How these numbers are produced</p>
                    <p className="mt-1 text-[10px] leading-4 text-amber-900 dark:text-amber-200">{INDICATIVE_DISCLOSURE}</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* ── TAB: Features ────────────────────────────────────────────────── */}
      {tab === "features" && (
        <div className="space-y-3">
          <ul className="space-y-2.5">
            {scheme.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5">
                <BadgeCheck className="mt-0.5 h-4.5 w-4.5 shrink-0" style={{ color: scheme.accent }} />
                <span className="text-xs leading-5">{f}</span>
              </li>
            ))}
          </ul>
          {/* Tax benefits — the same rules for every policy */}
          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/60 dark:bg-emerald-950/40 p-3.5">
            <div className="mb-1.5 flex items-center gap-2">
              <ReceiptText className="h-4 w-4 text-emerald-700 dark:text-emerald-300" />
              <p className="text-[11px] font-black text-emerald-900 dark:text-emerald-200">Tax benefits on every policy</p>
            </div>
            <p className="text-[11px] leading-5 text-emerald-900 dark:text-emerald-200">
              Premiums paid qualify for deduction under Section 80C of the Income Tax Act (within the overall limit), and the
              maturity, money-back and death proceeds are tax-free under Section 10(10D), subject to its conditions.
            </p>
          </div>
          {/* Surrender & loan rules */}
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/60 dark:bg-amber-950/25 p-3.5">
              <div className="flex items-center gap-2 mb-1.5">
                <WalletCards className="h-4 w-4 text-amber-700 dark:text-amber-300" />
                <p className="text-[11px] font-black text-amber-900 dark:text-amber-200">Surrender</p>
              </div>
              <p className="text-[11px] leading-4 text-amber-900 dark:text-amber-200">
                {scheme.surrenderAfterYrs
                  ? `Allowed after ${scheme.surrenderAfterYrs} completed years with at least 36 premiums paid.`
                  : "Not applicable for this policy."}
              </p>
            </div>
            <div className="rounded-2xl border border-blue-200 dark:border-blue-800/60 bg-blue-50/60 dark:bg-blue-950/40 p-3.5">
              <div className="flex items-center gap-2 mb-1.5">
                <Landmark className="h-4 w-4 text-blue-700 dark:text-blue-300" />
                <p className="text-[11px] font-black text-blue-900 dark:text-blue-200">Loan</p>
              </div>
              <p className="text-[11px] leading-4 text-blue-900 dark:text-blue-200">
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
                  className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-[11px] font-bold transition-colors ${
                    claimType === ct ? "text-white" : "border-border bg-card text-muted-foreground"
                  }`}
                  style={claimType === ct ? { backgroundColor: scheme.accent, borderColor: scheme.accent } : {}}
                >
                  <Icon className="h-3.5 w-3.5" /> {labels[ct]}
                </button>
              );
            })}
          </div>

          {/* Claim value estimator — DOB + SA + years, all inline */}
          <ClaimValueEstimator scheme={scheme} entryAge={entryAge} sa={effectiveSa} />

          {/* Process steps */}
          <ProcessFlow
            accent={scheme.accent}
            steps={[
              { title: "Visit the HPO PLI counter", note: "Nearest designated Head Post Office with a PLI/RPLI counter." },
              { title: "Fill the prescribed form", note: `Claim form for a ${claimType} claim + original policy bond.` },
              { title: "Attach documents", note: "Identity, bank and premium records (list below)." },
              { title: "Sanction & payment", note: "Verified, sanctioned and credited via NEFT — typically within 30 working days." },
            ]}
          />

          {/* Documents */}
          <div>
            <SectionLabel>Documents required for {claimType} claim</SectionLabel>
            <DocList docs={CLAIM_DOCS[claimType]} claimType={claimType} />
          </div>

          {/* SOP link */}
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="h-9 text-[11px]"
            onClick={() => window.open(claimSop, "_blank", "noopener,noreferrer")}
          >
            <FileText className="mr-1.5 h-4 w-4" />
            Official {claimType} SOP (PDF)
            <ExternalLink className="ml-1 h-3.5 w-3.5" />
          </Button>
        </div>
      )}
    </div>
  );
}

// ─── Scheme Card ─────────────────────────────────────────────────────────────

function SchemeCard({
  scheme, verdict, allVerdicts, entryAge, sa, frequency, selected, onSelect,
}: {
  scheme: Scheme;
  verdict: EligibilityVerdict | undefined;
  allVerdicts: EligibilityVerdict[];
  entryAge: number | null;
  sa: number;
  frequency: PremiumFrequency;
  selected: boolean;
  onSelect: () => void;
}) {
  const eligible = verdict?.eligible !== false; // null (no DOB) still explorable
  const effectiveSa = Math.max(scheme.saMin, Math.min(scheme.saMax, sa));
  const startingPremium = useMemo(() => {
    if (entryAge === null || verdict?.eligible !== true) return null;
    return estimateIndicativePremium({
      family: scheme.family,
      policyClass: scheme.policyClass,
      entryAge,
      sumAssured: effectiveSa,
      frequency,
      maturityAge: scheme.maturityAges?.[Math.min(2, scheme.maturityAges.length - 1)],
      termYears: scheme.terms?.[0],
    });
  }, [scheme, entryAge, effectiveSa, frequency, verdict]);

  const alternative = verdict?.eligible === false ? bestAlternativeFor(verdict, allVerdicts) : null;

  return (
    <div
      className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
        selected ? "shadow-xl" : "shadow-sm hover:shadow-md"
      } ${verdict?.eligible === false ? "opacity-70" : ""}`}
      style={{ borderColor: selected ? scheme.accent : undefined }}
    >
      {/* Policy row — the whole row expands the policy */}
      <button
        type="button"
        onClick={eligible ? onSelect : undefined}
        disabled={!eligible}
        aria-expanded={selected}
        className="relative block w-full text-left disabled:cursor-not-allowed"
        style={{ backgroundColor: `${scheme.accent}0C` }}
      >
        {/* Slim left accent bar */}
        <div className="absolute left-0 top-0 h-full w-1" style={{ background: `linear-gradient(180deg, ${scheme.accent}, ${scheme.accent}66)` }} />

        <div className="flex items-center gap-3 py-2.5 pl-4 pr-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="text-[18px] font-black leading-none tracking-tight" style={{ color: scheme.accent }}>{scheme.hindi}</span>
              <span className="text-xs font-bold text-foreground/80">{scheme.name}</span>
              <span
                className="rounded-full px-2 py-0.5 text-[8px] font-black uppercase tracking-wider"
                style={{ backgroundColor: `${scheme.accent}14`, color: scheme.accent }}
              >
                {typeLabel(scheme)}
              </span>
              {scheme.moneyBack && (
                <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[8px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
                  pays as it grows
                </span>
              )}
              {verdict && (
                <Badge
                  variant="outline"
                  className={`h-4.5 px-1.5 text-[8px] ${
                    verdict.eligible === true ? "border-emerald-400 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300"
                    : verdict.eligible === false ? "border-amber-400 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/25 text-amber-800 dark:text-amber-300"
                    : "border-border bg-muted text-muted-foreground"
                  }`}
                >
                  {verdict.chip}
                </Badge>
              )}
            </div>
            <p className="mt-1 truncate text-[10px] font-semibold leading-3.5 text-muted-foreground">{scheme.tagline}</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[9px] font-bold text-muted-foreground">
              <span>Entry {scheme.entryMin}–{scheme.entryMax} yrs{scheme.policyClass === "CHILD" ? " (child)" : ""}</span>
              <span className="text-muted-foreground/40">·</span>
              <span>SA {formatInr(scheme.saMin)} – {formatInr(scheme.saMax)}</span>
            </div>
          </div>
          <div className="shrink-0 rounded-lg border border-border bg-card px-2.5 py-1.5 text-center">
            <p className="text-[7.5px] font-bold uppercase leading-2.5 text-muted-foreground">bonus/₹1k</p>
            <p className="text-base font-black leading-5" style={{ color: scheme.accent }}>₹{scheme.bonusRate}</p>
            <p className="text-[7.5px] leading-2.5 text-muted-foreground">per year</p>
          </div>
          <motion.span
            className="flex shrink-0 items-center text-muted-foreground"
            animate={{ rotate: selected ? 90 : 0 }}
            transition={{ duration: 0.18 }}
          >
            <ChevronRight className="h-4 w-4" />
          </motion.span>
        </div>
      </button>

      {/* Expanded detail panel — age options live inside the Plans tab */}
      <AnimatePresence initial={false}>
        {selected && (
          <motion.div
            key="scheme-detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-border p-4">
              {/* Smart verdict reason line */}
              {verdict && verdict.eligible !== null && (
                <div className="mb-3 flex items-start gap-2 rounded-xl border border-border/70 bg-card/60 px-3 py-2">
                  {verdict.eligible === true
                    ? <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    : <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />}
                  <p className="text-[10px] leading-[14px] text-muted-foreground">{verdict.reason}</p>
                </div>
              )}

              {/* Alternative suggestion */}
              {alternative && (
                <div className="mb-3 flex items-center gap-2 rounded-xl border border-dashed border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/30 px-3 py-2">
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-300" />
                  <p className="text-[10px] leading-4 text-emerald-900 dark:text-emerald-200">
                    Closest open option: <b>{alternative.label}</b> (entry to {alternative.entryMax}).
                  </p>
                </div>
              )}

              {/* Indicative starting premium quick-stat */}
              {startingPremium && (
                <div className="mb-3 flex items-center gap-2 rounded-xl border border-border/70 bg-card px-3 py-2">
                  <IndianRupee className="h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-300" />
                  <span className="text-[9px] text-muted-foreground">From {formatInr(effectiveSa)} SA</span>
                  <span className="ml-auto text-[11px] font-black text-emerald-700 dark:text-emerald-300">{formatInr(startingPremium.monthlyPremium)}/mo</span>
                  <Badge variant="outline" className="h-4 border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/25 px-1.5 text-[8px] text-amber-800 dark:text-amber-300">
                    {startingPremium.fromReferenceTable ? "ref table" : `±${startingPremium.tolerancePercent}%`}
                  </Badge>
                </div>
              )}

              <SchemeDetailPanel scheme={scheme} entryAge={entryAge} sa={sa} frequency={frequency} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Compare matrix view ─────────────────────────────────────────────────────

function CompareMatrix({
  family, entryAge, sa, frequency, verdicts, onOpenScheme,
}: {
  family: InsuranceFamily;
  entryAge: number | null;
  sa: number;
  frequency: PremiumFrequency;
  verdicts: EligibilityVerdict[];
  onOpenScheme: (schemeId: string) => void;
}) {
  const rows = useMemo(
    () => schemeComparisonRows(family, entryAge, Math.max(...rowsSaClamp(family, sa)), frequency),
    [family, entryAge, sa, frequency],
  );

  const eligibleRows = rows.filter((r) => r.verdict.eligible === true);

  return (
    <div className="space-y-4">
      {/* Premium comparison bars — what cover costs per scheme */}
      {eligibleRows.filter((r) => r.startingMonthlyPremium !== null).length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-3.5">
          <div className="mb-3.5 flex flex-wrap items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
              <IndianRupee className="h-4.5 w-4.5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-black">
                Starting monthly premium — SA {formatInr(Math.max(...rowsSaClamp(family, sa)))} · entry age {entryAge ?? "—"}
              </p>
              <p className="text-[10px] text-muted-foreground">Longest available maturity option at this age and sum assured</p>
            </div>
          </div>
          <HBarList
            items={eligibleRows
              .filter((r) => r.startingMonthlyPremium !== null)
              .map((r) => ({
                label: r.label.split(" — ")[0],
                value: Math.round(r.startingMonthlyPremium ?? 0),
                note: `${r.startingPremiumIsReference ? "reference table" : "indicative estimate"} · bonus ₹${r.bonusRate}/₹1k`,
                color: SCHEMES.find((s) => schemeKey(s) === r.key)?.accent ?? "#d8232a",
              }))}
            unit=" /mo"
            barHeight="h-2.5"
          />
          <p className="mt-2.5 text-[10px] leading-4 text-muted-foreground">
            Monthly-billed first-year premium — compare the cost before you compare the bonus.
          </p>
        </div>
      )}

      {/* Bonus-rate comparison bars */}
      {eligibleRows.length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-3.5">
          <div className="mb-3.5 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
              <Scale className="h-4.5 w-4.5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-black">FY 2026-27 bonus rate — ₹ earned per ₹1,000 assured per year</p>
              <p className="text-[10px] text-muted-foreground">Declared by the Directorate · Gazette Notification No. 12 dated 16.01.2026</p>
            </div>
          </div>
          <HBarList
            items={eligibleRows.map((r) => ({
              label: r.label.split(" — ")[0],
              value: r.bonusRate,
              note: `${r.label} · entry ${r.entryWindow}`,
              color: SCHEMES.find((s) => schemeKey(s) === r.key)?.accent ?? "#d8232a",
            }))}
            unit=" /₹1k"
            barHeight="h-2.5"
          />
        </div>
      )}

      {/* Matrix table */}
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full min-w-[720px] text-[11px]">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              <th className="p-3 text-left font-black">Scheme</th>
              <th className="p-3 text-center font-black">Verdict at age {entryAge ?? "—"}</th>
              <th className="p-3 text-right font-black">From ₹/mo (SA {formatInr(Math.max(...rowsSaClamp(family, sa)))})</th>
              <th className="p-3 text-right font-black">Bonus ₹/1k/yr</th>
              <th className="p-3 text-right font-black">Best maturity</th>
              <th className="p-3 text-center font-black">Money back</th>
              <th className="p-3 text-center font-black">Loan / Surrender</th>
              <th className="p-3" />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const scheme = SCHEMES.find((s) => schemeKey(s) === r.key);
              const alt = r.verdict.eligible === false ? bestAlternativeFor(r.verdict, verdicts) : null;
              return (
                <tr key={r.key} className={`border-b border-border/40 last:border-0 ${r.verdict.eligible === true ? "" : "opacity-60"}`}>
                  <td className="p-3">
                    <p className="text-[12px] font-black" style={{ color: scheme?.accent }}>{r.label.split(" — ")[0]}</p>
                    <p className="text-[9px] text-muted-foreground">{r.label.split(" — ")[1] ?? ""}</p>
                  </td>
                  <td className="p-3 text-center">
                    <Badge
                      variant="outline"
                      className={`h-5 px-2 text-[9px] ${
                        r.verdict.eligible === true ? "border-emerald-400 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300"
                        : r.verdict.eligible === false ? "border-amber-400 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/25 text-amber-800 dark:text-amber-300"
                        : "border-border bg-muted text-muted-foreground"
                      }`}
                    >
                      {r.verdict.chip}
                    </Badge>
                    {r.verdict.eligible === false && alt && (
                      <p className="mt-1 text-[8px] text-emerald-800 dark:text-emerald-300">→ {alt.label.split(" — ")[0]}</p>
                    )}
                  </td>
                  <td className="p-3 text-right font-black tabular-nums">
                    {r.startingMonthlyPremium !== null ? (
                      <span className="flex items-center justify-end gap-1">
                        {formatInr(r.startingMonthlyPremium)}
                        <Badge variant="outline" className="h-4 px-1.5 text-[8px] border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/25 text-amber-800 dark:text-amber-300">
                          {r.startingPremiumIsReference ? "ref" : "est"}
                        </Badge>
                      </span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="p-3 text-right text-[12px] font-black tabular-nums">₹{r.bonusRate}</td>
                  <td className="p-3 text-right">
                    {r.bestMaturity ? (
                      <span className="tabular-nums">
                        <b className="text-emerald-700 dark:text-emerald-300">{formatInr(r.bestMaturity.value)}</b>
                        <span className="text-[9px] text-muted-foreground"> @ {r.bestMaturity.atAge} ({r.bestMaturity.termYears}y)</span>
                      </span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="p-3 text-center">{r.moneyBack ? <BadgeCheck className="mx-auto h-4 w-4 text-violet-600 dark:text-violet-400" /> : "—"}</td>
                  <td className="p-3 text-center text-[10px] text-muted-foreground">
                    {r.loanAfterYrs ? `${r.loanAfterYrs}y / ` : "— / "}{r.surrenderAfterYrs ? `${r.surrenderAfterYrs}y` : "—"}
                  </td>
                  <td className="p-3 text-right">
                    {r.verdict.eligible !== false && (
                      <button
                        type="button"
                        onClick={() => onOpenScheme(SCHEMES.find((s) => schemeKey(s) === r.key)!.id)}
                        className="rounded-lg border border-border px-2.5 py-1.5 text-[10px] font-bold text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                      >
                        Open
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="text-[10px] leading-4 text-muted-foreground">
        Premiums marked <b>est</b> are indicative (±{INDICATIVE_TOLERANCE_PERCENT}%) from the DOB-driven estimate engine; <b>ref</b> marks the verified PLI EA reference table. Maturity projections use the declared FY 2026-27 bonus held constant — future bonuses are re-declared every year.
      </p>
    </div>
  );
}

function rowsSaClamp(family: InsuranceFamily, sa: number): number[] {
  const [min, max] = family === "PLI" ? [20000, 5000000] : [10000, 1000000];
  return [Math.max(min, Math.min(max, sa))];
}

// ─── Check rings — light result rings inside the DOB check card ─────────────

function CheckRing({ value, max, label, sublabel, from, to }: {
  value: number; max: number; label: string; sublabel?: string; from: string; to: string;
}) {
  const pct = max > 0 ? Math.min(1, value / max) : 0;
  const size = 92;
  const thickness = 9;
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const gradId = `check-${label.replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={from} />
              <stop offset="100%" stopColor={to} />
            </linearGradient>
          </defs>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth={thickness} />
          <motion.circle
            cx={size / 2} cy={size / 2} r={r} fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={thickness} strokeLinecap="round"
            initial={{ strokeDasharray: `0 ${c}` }}
            animate={{ strokeDasharray: `${c * pct} ${c}` }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="text-xl font-black leading-none tabular-nums">
              <CountUp value={value} />
            </p>
            {sublabel && <p className="text-[8px] font-bold text-muted-foreground">{sublabel}</p>}
          </div>
        </div>
      </div>
      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground text-center leading-tight max-w-[6.5rem]">{label}</p>
    </div>
  );
}

// ─── Collapse band — a section that shows only its heading until tapped ─────

function CollapseBand({
  icon, kicker, title, meta, accent, children,
}: {
  icon: ReactNode;
  kicker: string;
  title: string;
  meta: string;
  accent: string;
  children: ReactNode;
}) {
  // Heading-only band — collapsed until the customer taps the heading; the
  // rows inside are themselves heading-only and expand on their own tap.
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-border bg-card">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center gap-2.5 p-3 text-left"
      >
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
          style={{ backgroundColor: `${accent}14`, border: `1px solid ${accent}33` }}
        >
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[8.5px] font-black uppercase tracking-[0.16em] text-muted-foreground">{kicker}</p>
          <h3 className="text-[13px] font-black leading-tight">{title}</h3>
        </div>
        <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[9px] font-black text-muted-foreground">
          {meta}
        </span>
        <motion.span
          className="flex shrink-0 items-center"
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.18 }}
          style={{ color: open ? accent : "var(--muted-foreground)" }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="collapse-band-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-border/60 px-3.5 pb-3.5 pt-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Official eligibility panel — who can buy ────────────────────────────────

function EligibilityPanel({ family }: { family: InsuranceFamily }) {
  const categories = ELIGIBILITY_CATEGORIES[family];
  const accent = familyAccent(family);
  const infoUrl = family === "PLI" ? PLI_INFO_URL : RPLI_INFO_URL;
  // Compact accordion — every row starts collapsed, one tap opens the note.
  const [open, setOpen] = useState<number | null>(null);

  return (
    <CollapseBand
      accent={accent}
      icon={<Users className="h-4 w-4" style={{ color: accent }} />}
      kicker="Official eligibility"
      title={`Who can buy ${family}`}
      meta={`${categories.length} groups · tap to open`}
    >

      {/* Compact accordion — heading-only rows; the note is one tap away */}
      <div className="space-y-1.5">
        {categories.map((c, i) => {
          const isOpen = open === i;
          const Icon = ELIGIBILITY_ICONS[c.icon];
          return (
            <div
              key={c.label}
              className={`overflow-hidden rounded-xl border transition-colors ${isOpen ? "shadow-sm" : "border-border bg-background/40"}`}
              style={isOpen ? { borderColor: `${accent}55` } : {}}
            >
              <button
                type="button"
                onClick={() => setOpen((prev) => (prev === i ? null : i))}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-2.5 px-2.5 py-2 text-left"
                style={isOpen ? { backgroundColor: `${accent}0C` } : {}}
              >
                <span
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-lg"
                  style={{ backgroundColor: `${accent}14` }}
                >
                  <Icon className="h-3.5 w-3.5" style={{ color: accent }} />
                </span>
                <span className={`min-w-0 flex-1 text-[12px] font-bold leading-4 ${isOpen ? "" : "text-foreground/85"}`}>
                  {c.label}
                </span>
                <motion.span
                  className="flex shrink-0 items-center"
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.18 }}
                  style={{ color: isOpen ? accent : "var(--muted-foreground)" }}
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key={`elig-note-${c.label}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-border/60 px-2.5 py-2 text-[11px] leading-4 text-muted-foreground">
                      {c.note}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-border bg-muted/30 px-3 py-2">
        <p className="text-[10px] leading-4 text-muted-foreground">
          {family === "PLI"
            ? "Not sure if your employer counts? The PLI counter at a Head Post Office confirms eligibility in minutes."
            : "No income proof is needed for RPLI — your rural address is the eligibility key."}
        </p>
        <a
          href={infoUrl}
          target="_blank"
          rel="noreferrer"
          className="flex shrink-0 items-center gap-1 text-[10px] font-bold"
          style={{ color: accent }}
        >
          Official {family} page
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </CollapseBand>
  );
}

// ─── How to buy — official route in simple steps ────────────────────────────

function HowToBuyBand({ family }: { family: InsuranceFamily }) {
  const accent = familyAccent(family);
  // Compact accordion — every step starts collapsed, one tap opens the note.
  const [open, setOpen] = useState<number | null>(null);

  return (
    <CollapseBand
      accent={accent}
      icon={<Sparkles className="h-4 w-4" style={{ color: accent }} />}
      kicker="Getting started"
      title={`How to buy ${family} — six simple steps`}
      meta="6 steps · tap to open"
    >

      {/* Compact accordion — heading-only step rows; the note is one tap away */}
      <div className="space-y-1.5">
        {HOW_TO_BUY_STEPS.map((step, i) => {
          const isOpen = open === i;
          return (
            <div
              key={step.title}
              className={`overflow-hidden rounded-xl border transition-colors ${isOpen ? "shadow-sm" : "border-border bg-background/40"}`}
              style={isOpen ? { borderColor: `${accent}55` } : {}}
            >
              <button
                type="button"
                onClick={() => setOpen((prev) => (prev === i ? null : i))}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-2.5 px-2.5 py-2 text-left"
                style={isOpen ? { backgroundColor: `${accent}0C` } : {}}
              >
                <span
                  className="grid h-6.5 w-6.5 shrink-0 place-items-center rounded-lg text-[11px] font-black text-white"
                  style={{ background: `linear-gradient(135deg, ${accent}, ${accent}cc)` }}
                >
                  {i + 1}
                </span>
                <span className={`min-w-0 flex-1 text-[12px] font-bold leading-4 ${isOpen ? "" : "text-foreground/85"}`}>
                  {step.title}
                </span>
                <motion.span
                  className="flex shrink-0 items-center"
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.18 }}
                  style={{ color: isOpen ? accent : "var(--muted-foreground)" }}
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key={`step-note-${step.title}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-border/60 px-2.5 py-2 text-[11px] leading-4 text-muted-foreground">
                      {step.note}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          className="h-8 text-[11px] text-white"
          style={{ backgroundColor: accent }}
          onClick={() => window.open(PLI_PORTAL_URL, "_blank", "noopener,noreferrer")}
        >
          Open the customer portal
          <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-8 text-[11px]"
          onClick={() => window.open(PLI_QUOTE_URL, "_blank", "noopener,noreferrer")}
        >
          Get an official quote
          <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
        </Button>
      </div>
    </CollapseBand>
  );
}

// ─── FAQ — official answers, one tap to expand ───────────────────────────────

function FaqBand({ family }: { family: InsuranceFamily }) {
  // Every answer starts collapsed — nothing is pre-expanded.
  const [open, setOpen] = useState<number | null>(null);
  const accent = familyAccent(family);

  return (
    <CollapseBand
      accent={accent}
      icon={<HelpCircle className="h-4 w-4" style={{ color: accent }} />}
      kicker={"Questions & answers"}
      title={`${family} — frequently asked questions`}
      meta="tap to open"
    >

      <div className="space-y-2">
        {PLI_RPLI_FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <div
              key={f.q}
              className={`overflow-hidden rounded-xl border transition-colors ${isOpen ? "shadow-sm" : "border-border bg-background/40"}`}
              style={isOpen ? { borderColor: `${accent}55` } : {}}
            >
              <button
                type="button"
                onClick={() => setOpen((prev) => (prev === i ? null : i))}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left"
                style={isOpen ? { backgroundColor: `${accent}0C` } : {}}
              >
                <span className={`text-[11.5px] font-black leading-4 ${isOpen ? "" : "text-foreground/85"}`} style={isOpen ? { color: accent } : {}}>
                  {f.q}
                </span>
                <motion.span
                  className="ml-auto flex shrink-0 items-center"
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.18 }}
                  style={{ color: isOpen ? accent : "var(--muted-foreground)" }}
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-border/60 px-3 py-2.5 text-[11px] leading-4 text-muted-foreground">
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </CollapseBand>
  );
}

// ─── Sovereign trust band — the official-record strip under the hero ────────
// Every line below is verbatim-close to an official document (PLI / RPLI
// customer-portal introduction PDFs or the Malhotra Committee report) — the
// premium trust story told with zero invented facts.

const TRUST_ICONS = { Landmark, Users, TrendingUp, BarChart3, ShieldCheck } as const;
type TrustIcon = keyof typeof TRUST_ICONS;

const SOVEREIGN_TRUST: Record<InsuranceFamily, {
  kicker: string;
  title: string;
  chips: Array<{ icon: TrustIcon; label: string; value: string; note: string }>;
  quote: string;
  quoteSource: string;
}> = {
  PLI: {
    kicker: "The sovereign edge",
    title: "Why PLI stands in a class of its own — on official record",
    chips: [
      {
        icon: "Landmark",
        label: "Exempted insurer",
        value: "Sec 118(c), Insurance Act 1938 · Sec 44(d), LIC Act 1956",
        note: "PLI is an exempted insurer under both Acts — the official customer-portal document.",
      },
      {
        icon: "Users",
        label: "1894 — a first for India",
        value: "Covered female employees when no other insurer would",
        note: "In 1894 PLI extended cover to female employees of the P&T Department — at a time when no other insurance company covered female lives.",
      },
      {
        icon: "TrendingUp",
        label: "Cover ceiling",
        value: "₹4,000 in 1884 → ₹50 lakh today",
        note: "The sum-assured ceiling has grown with the nation — official introduction document.",
      },
    ],
    quote: "PLI is the only insurer in the Indian Life Insurance market today which gives the higher return (bonus) with the low premium charged for any product in the market.",
    quoteSource: "Directorate of Postal Life Insurance — official customer-portal document",
  },
  RPLI: {
    kicker: "The rural mandate",
    title: "Why RPLI exists — the official record",
    chips: [
      {
        icon: "BarChart3",
        label: "The 1993 finding",
        value: "Only 22% of insurable India had life cover",
        note: "The Malhotra Committee found only 22% of the insurable population had been insured — RPLI was the Government's answer.",
      },
      {
        icon: "Users",
        label: "Prime objective",
        value: "Rural public — weaker sections & women first",
        note: "To provide insurance cover to the rural public in general and to benefit weaker sections and women workers of rural areas in particular.",
      },
      {
        icon: "Landmark",
        label: "Delivered through",
        value: "The vast rural post-office network",
        note: "Extended to rural areas from 24.03.1995 mainly because of the vast network of Post Offices and low cost of operations.",
      },
    ],
    quote: "Rural Branch Postmasters who enjoy a position of trust in the community have the capacity to canvass life insurance business within their respective areas.",
    quoteSource: "Malhotra Committee — Official Committee for Reforms in the Insurance Sector, 1993",
  },
};

function SovereignTrustBand({ family }: { family: InsuranceFamily }) {
  const accent = familyAccent(family);
  const data = SOVEREIGN_TRUST[family];
  return (
    <div className="mt-3 overflow-hidden rounded-2xl border bg-card shadow-sm" style={{ borderColor: `${accent}35` }}>
      <div className="px-4 pb-1 pt-3.5" style={{ background: `${accent}0A` }}>
        <div className="flex items-center gap-2.5">
          <span
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg"
            style={{ backgroundColor: `${accent}14`, border: `1px solid ${accent}33` }}
          >
            <ShieldCheck className="h-4 w-4" style={{ color: accent }} />
          </span>
          <div className="min-w-0">
            <p className="text-[8.5px] font-black uppercase tracking-[0.16em]" style={{ color: accent }}>{data.kicker}</p>
            <h3 className="text-[13px] font-black leading-tight">{data.title}</h3>
          </div>
        </div>
      </div>
      <div className="grid gap-2.5 px-4 py-3.5 sm:grid-cols-3">
        {data.chips.map((c) => {
          const Icon = TRUST_ICONS[c.icon];
          return (
            <div key={c.label} className="rounded-xl border border-border/70 bg-background/40 p-3">
              <div className="flex items-center gap-2">
                <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                <p className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground">{c.label}</p>
              </div>
              <p className="mt-1.5 text-[12px] font-black leading-4" style={{ color: accent }}>{c.value}</p>
              <p className="mt-1 text-[10px] leading-4 text-muted-foreground">{c.note}</p>
            </div>
          );
        })}
      </div>
      <div className="mx-4 mb-3.5 rounded-xl border-l-[3px] bg-muted/40 px-3.5 py-2.5" style={{ borderColor: accent }}>
        <p className="text-[11px] font-semibold leading-4 italic text-foreground/90">“{data.quote}”</p>
        <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.1em] text-muted-foreground">— {data.quoteSource}</p>
      </div>
    </div>
  );
}

// ─── Main component ──────────────────────────────────────────────────────────

type MatrixView = "cards" | "compare" | "timeline";

export default function PostalInsuranceIntelligence() {
  const [dob, setDob] = useState("");
  const [family, setFamily] = useState<InsuranceFamily>("PLI");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sa, setSa] = useState(500000);
  const [customSa, setCustomSa] = useState("");
  const [frequency, setFrequency] = useState<PremiumFrequency>("Monthly");
  const [view, setView] = useState<MatrixView>("cards");

  const entryAge = useMemo(() => ageOnDate(dob), [dob]);
  const schemes = useMemo(() => SCHEMES.filter((s) => s.family === family), [family]);
  const verdicts = useMemo(() => eligibilityVerdicts(family, entryAge), [family, entryAge]);
  const eligibleCount = useMemo(
    () => verdicts.filter((v) => v.eligible === true).length,
    [verdicts],
  );

  const effectiveSa = customSa !== "" ? Number(customSa) || 0 : sa;
  const meta = FAMILY_META[family];
  const sinceYear = family === "PLI" ? 1884 : 1995;

  // Cheapest starting premium across eligible schemes (for the hero ring).
  const cheapestPremium = useMemo(() => {
    if (entryAge === null) return null;
    const eligible = schemes.filter((s) => verdictFor(s, verdicts)?.eligible === true);
    let cheapest: number | null = null;
    for (const s of eligible) {
      const est = estimateIndicativePremium({
        family: s.family, policyClass: s.policyClass, entryAge,
        sumAssured: Math.max(s.saMin, Math.min(s.saMax, effectiveSa || 500000)),
        frequency,
        maturityAge: s.maturityAges?.[Math.min(2, s.maturityAges.length - 1)],
        termYears: s.terms?.[0],
      });
      if (est && (cheapest === null || est.monthlyPremium < cheapest)) cheapest = est.monthlyPremium;
    }
    return cheapest;
  }, [schemes, verdicts, entryAge, effectiveSa, frequency]);

  const toggle = useCallback((id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  }, []);

  /** One DOB source of truth: applies an ISO date and resets the open policy. */
  const applyDob = (iso: string) => {
    setDob(iso);
    setSelectedId(null);
  };

  const dobMaxDate = useMemo(() => {
    const d = new Date();
    d.setFullYear(d.getFullYear() - 5);
    return d.toISOString().slice(0, 10);
  }, []);

  const openSchemeFromMatrix = useCallback((schemeId: string) => {
    setSelectedId(schemeId);
    setView("cards");
  }, []);

  return (
    <div className="space-y-0">
      {/* ── FAMILY CHOOSER — the PLI / RPLI picking icons come first ─────── */}
      <div className="grid grid-cols-2 gap-2.5">
        {(["PLI", "RPLI"] as InsuranceFamily[]).map((f) => {
          const activeFamily = family === f;
          const familySchemes = SCHEMES.filter((s) => s.family === f);
          const fMeta = FAMILY_META[f];
          const Icon = f === "PLI" ? Landmark : Tractor;
          return (
            <button
              key={f}
              type="button"
              onClick={() => { setFamily(f); setSelectedId(null); }}
              aria-pressed={activeFamily}
              className={`relative overflow-hidden rounded-2xl border px-3.5 py-3 text-left transition-all ${
                activeFamily
                  ? f === "PLI"
                    ? "border-red-800 text-white shadow-lg shadow-red-900/25"
                    : "border-emerald-800 text-white shadow-lg shadow-emerald-900/25"
                  : f === "PLI"
                    ? "border-border bg-card text-muted-foreground hover:border-red-300 dark:hover:border-red-800"
                    : "border-border bg-card text-muted-foreground hover:border-emerald-300 dark:hover:border-emerald-800"
              }`}
              style={activeFamily ? { background: f === "PLI" ? "linear-gradient(135deg, #D8232A 0%, #7A1A1E 100%)" : "linear-gradient(135deg, #166534 0%, #065F46 100%)" } : {}}
            >
              {activeFamily && (
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.07]"
                  style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "16px 16px" }}
                />
              )}
              <div className="relative flex items-center gap-2.5">
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${activeFamily ? "bg-white/15 text-white ring-1 ring-white/25" : "bg-muted text-muted-foreground"}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-base font-black tracking-tight">{f}</p>
                    <Badge className={`h-4 px-1.5 text-[8px] ${activeFamily ? "border-white/25 bg-white/10 text-white" : "border-border bg-muted text-muted-foreground"}`}>
                      Since {f === "PLI" ? "1884" : "1995"}
                    </Badge>
                  </div>
                  <p className={`truncate text-[10px] font-bold leading-3.5 ${activeFamily ? "text-white/90" : ""}`}>
                    {f === "PLI" ? "Postal Life Insurance" : "Rural Postal Life Insurance"}
                  </p>
                  <p className={`mt-1 text-[8.5px] font-bold leading-3 ${activeFamily ? "text-white/75" : "text-muted-foreground"}`}>
                    {familySchemes.length} policies · max SA {fMeta.maxSa} · bonus {fMeta.bonusRange}/₹1k
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* ── HERO BAND ──────────────────────────────────────────────────────── */}
      <div
        className="relative mt-3 overflow-hidden rounded-3xl"
        style={{
          background: family === "PLI"
            ? "linear-gradient(135deg, #D8232A 0%, #C41E24 60%, #7A1A1E 100%)"
            : "linear-gradient(135deg, #14532D 0%, #065F46 60%, #022C22 100%)",
        }}
      >
        {/* Dot texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "20px 20px" }}
        />
        {/* Large background number */}
        <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[150px] font-black text-white/5 select-none leading-none hidden sm:block">
          {family === "PLI" ? "1884" : "1995"}
        </div>

        <div className="relative px-5 py-7 sm:px-8 sm:py-9">
          {/* Title block */}
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/25 backdrop-blur">
              <ShieldCheck className="h-7 w-7 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-3xl font-black tracking-tight text-white">
                  {family === "PLI" ? "डाक जीवन बीमा" : "ग्रामीण डाक जीवन बीमा"}
                </h2>
                <Badge className="border-white/25 bg-white/10 px-2.5 text-[10px] text-white">Since {family === "PLI" ? "1884" : "1995"}</Badge>
              </div>
              <p className="mt-1 text-[15px] font-bold leading-5 text-white/90">
                {family === "PLI"
                  ? "Postal Life Insurance — government-backed cover for eligible employees"
                  : "Rural Postal Life Insurance — government-backed cover for rural India"}
              </p>
              <p className="mt-1.5 max-w-xl text-[11px] leading-4 text-white/80">
                {meta.originNote}
              </p>
            </div>
          </div>

          {/* Heritage stat strip — official India Post figures */}
          <div className="mt-6">
            <MetricBanner
              variant="dark"
              metrics={[
                { label: `${new Date().getFullYear() - sinceYear} years of trust`, value: `Since ${sinceYear}`, icon: <Award className="h-3 w-3 text-amber-300" /> },
                { label: meta.policiesLabel, value: meta.policiesValue, icon: <ShieldCheck className="h-3 w-3 text-emerald-300" /> },
                { label: "max sum assured", value: meta.maxSa, icon: <IndianRupee className="h-3 w-3 text-amber-300" /> },
                { label: "bonus per ₹1,000 / yr", value: meta.bonusRange, icon: <TrendingUp className="h-3 w-3 text-emerald-300" /> },
              ]}
            />
            <p className="mt-1.5 text-[8px] text-white/75">
              {meta.policiesAsOn} · bonus rates are the declared FY 2026-27 reversionary rates by policy type.
            </p>
          </div>

        </div>
      </div>

      {/* ── SOVEREIGN TRUST BAND — the official-record strip under the hero ─ */}
      <SovereignTrustBand family={family} />

      {/* ── DOB CHECK CARD — a separate card to check, built from small cards ── */}
      <div className="mt-3 rounded-3xl border bg-card px-4 py-4 shadow-sm sm:px-5">
        {/* Card header */}
        <div className="flex items-center gap-2.5">
          <span
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white shadow-sm"
            style={{ backgroundColor: familyAccent(family) }}
          >
            <ClipboardCheck className="h-5 w-5" />
          </span>
          <h3 className="text-[15px] font-black leading-tight tracking-tight">
            Check premiums for your age
          </h3>
        </div>

        {/* Small cards — DOB · sum assured · premium frequency */}
        <div className="mt-3.5 grid gap-2.5 lg:grid-cols-[250px_1fr_auto]">
          {/* Small card: Date of Birth — the shared field: type, calendar or reset */}
          <div className="rounded-2xl border bg-muted/50 p-3">
            <DobInput
              label="Date of Birth"
              iso={dob}
              onIsoChange={applyDob}
              maxDate={dobMaxDate}
            />
          </div>

          {/* Small card: Sum assured to price */}
          <div className="rounded-2xl border bg-muted/50 p-3">
            <label className="mb-2 block text-[10px] font-bold text-muted-foreground">
              <IndianRupee className="mr-0.5 inline h-3 w-3" />
              Sum assured to price
            </label>
            <div className="flex flex-wrap items-center gap-1.5">
              {SA_OPTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => { setSa(s); setCustomSa(""); }}
                  className={`h-10 rounded-lg px-3 text-[11px] font-bold transition-all ${
                    customSa === "" && sa === s
                      ? "text-white shadow"
                      : "border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                  style={customSa === "" && sa === s ? { backgroundColor: familyAccent(family) } : {}}
                >
                  {s >= 100000 ? `${s / 100000}L` : `${s / 1000}k`}
                </button>
              ))}
              <input
                type="number"
                inputMode="numeric"
                placeholder="Custom ₹"
                value={customSa}
                onChange={(e) => setCustomSa(e.target.value.replace(/[^0-9]/g, ""))}
                className="h-10 w-28 rounded-lg border bg-background px-2.5 text-[11px] font-bold tabular-nums placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
          </div>

          {/* Small card: Premium frequency */}
          <div className="rounded-2xl border bg-muted/50 p-3">
            <label className="mb-2 block text-[10px] font-bold text-muted-foreground">
              <WalletCards className="mr-1 inline h-3 w-3" />
              Premium frequency
            </label>
            <div className="flex flex-wrap gap-1.5">
              {FREQUENCIES.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFrequency(f)}
                  className={`h-10 rounded-lg px-2.5 text-[10px] font-bold transition-all ${
                    frequency === f
                      ? "text-white shadow"
                      : "border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                  style={frequency === f ? { backgroundColor: familyAccent(family) } : {}}
                >
                  {f === "Half-yearly" ? "Half-yr" : f}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-3 text-[10px] leading-4 text-muted-foreground">
          Enter a date of birth once — every {family} scheme is checked, ranked and priced for that age: eligibility verdicts, indicative premiums, payout timelines and claim procedures.
        </p>

        {/* Check results — light rings appear inside this card once a DOB is set */}
        {entryAge !== null && (
          <div className="mt-3 flex flex-wrap items-center gap-6 rounded-2xl border bg-muted/40 px-5 py-4">
            <CheckRing value={entryAge} max={55} label="Age today" sublabel="years" from="#f59e0b" to="#d97706" />
            <CheckRing value={eligibleCount} max={schemes.length} label={`${family} schemes open`} sublabel={`of ${schemes.length}`} from="#10b981" to="#059669" />
            {cheapestPremium !== null && (
              <div className="flex flex-col items-center gap-1.5">
                <div className="text-center">
                  <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Cheapest cover from</p>
                  <p className="text-3xl font-black leading-none tabular-nums">
                    ₹<CountUp value={cheapestPremium} />
                  </p>
                  <p className="text-[8px] font-bold text-muted-foreground">per month · {frequency.toLowerCase()}</p>
                </div>
                <Badge variant="outline" className="text-[8px] text-muted-foreground">
                  indicative · SA {formatInr(effectiveSa || 500000)}
                </Badge>
              </div>
            )}
            {/* Verdict summary chips */}
            <div className="flex min-w-[180px] flex-1 flex-wrap content-center gap-1.5">
              {verdicts.map((v) => (
                <span
                  key={v.key}
                  className={`rounded-full px-2.5 py-1 text-[9px] font-bold ${
                    v.eligible === true ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                    : v.eligible === false ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                    : "bg-muted text-muted-foreground"
                  }`}
                  title={v.reason}
                >
                  {v.label.split(" — ")[0]} · {v.chip}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── VIEW SWITCHER — the DOB flows straight into the policies ─────── */}
      <div className="mt-4 flex gap-1.5 overflow-x-auto">
        {([
          { id: "cards", label: "Policies", icon: ShieldCheck },
          { id: "compare", label: "Compare Matrix", icon: Scale },
          { id: "timeline", label: "DOB Timeline", icon: Clock3 },
        ] as Array<{ id: MatrixView; label: string; icon: any }>).map((v) => {
          const Icon = v.icon;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => setView(v.id)}
              className={`flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                view === v.id
                  ? "border-transparent text-white shadow-md"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40"
              }`}
              style={view === v.id ? { backgroundColor: familyAccent(family) } : {}}
            >
              <Icon className="h-4 w-4" />
              {v.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={`${view}-${family}`} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }}>
          {/* ── VIEW: Scheme cards ─────────────────────────────────────────── */}
          {view === "cards" && (
            <div className="mt-4">
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <p className="text-sm font-black">
                  {family === "PLI" ? "PLI policies" : "RPLI policies"}
                  <span className="ml-2 text-[11px] font-semibold text-muted-foreground">— tap a policy to see all ages</span>
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {schemes.length} policies · ages &amp; premiums inside
                </p>
              </div>
              <div className="space-y-2.5">
                {schemes.map((scheme) => (
                  <SchemeCard
                    key={scheme.id}
                    scheme={scheme}
                    verdict={verdictFor(scheme, verdicts)}
                    allVerdicts={verdicts}
                    entryAge={entryAge}
                    sa={effectiveSa || 500000}
                    frequency={frequency}
                    selected={selectedId === scheme.id}
                    onSelect={() => toggle(scheme.id)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* ── VIEW: Compare matrix ───────────────────────────────────────── */}
          {view === "compare" && (
            <div className="mt-4">
              <CompareMatrix
                family={family}
                entryAge={entryAge}
                sa={effectiveSa || 500000}
                frequency={frequency}
                verdicts={verdicts}
                onOpenScheme={openSchemeFromMatrix}
              />
            </div>
          )}

          {/* ── VIEW: DOB timeline ─────────────────────────────────────────── */}
          {view === "timeline" && (
            <div className="mt-4">
              {entryAge === null ? (
                <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center">
                  <Clock3 className="mx-auto mb-2 h-6 w-6 text-muted-foreground" />
                  <p className="text-xs font-bold">Enter a date of birth to draw the life-of-cover map</p>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    Every eligible scheme is drawn to scale from today&apos;s age to 80 — cover bars, premium stops and maturity points.
                  </p>
                </div>
              ) : (
                <LifeTimeline schemes={schemes} verdicts={verdicts} entryAge={entryAge} />
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* ── BOTTOM INFO BANDS — Who can buy · How to buy · FAQ ────────────── */}
      {/* Heading-only bands parked at the bottom: one tap on a heading reveals
          its rows, and each row itself stays collapsed until tapped again. */}
      <div className="mt-5 space-y-3">
        <EligibilityPanel family={family} />
        <HowToBuyBand family={family} />
        <FaqBand family={family} />
      </div>

      {/* ── FOOTER LINKS ───────────────────────────────────────────────────── */}
      <div className="mt-4 rounded-2xl border border-border bg-card p-3.5">
        <div className="mb-2.5 flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Landmark className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-[13px] font-black">Official India Post resources</p>
            <p className="text-[10px] text-muted-foreground">Always confirm figures on the official portal before you commit.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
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
              className="flex items-center gap-1.5 rounded-xl border border-border bg-background/40 px-3 py-2 text-[11px] font-bold text-primary transition-colors hover:border-primary/40 hover:bg-primary/5">
              {label}<ExternalLink className="h-3 w-3" />
            </a>
          ))}
        </div>
        <p className="mt-3.5 text-[9px] leading-4 text-muted-foreground">
          Planning reference only. Bonus rate: {BONUS_RATE_SOURCE.detail}. Terminal bonus: {TERMINAL_BONUS_SOURCE.split("·")[0]}. PLI Endowment premiums (entry ages 19–36) come from the verified reference table (Ver 4, 26.06.2022); all other premium figures are INDICATIVE estimates (±{INDICATIVE_TOLERANCE_PERCENT}–20%) from the DOB-driven engine and must be confirmed with an official quote from a Head Post Office PLI counter. Term ≥ {TERMINAL_BONUS_MIN_TERM_YEARS} years earns the terminal bonus (₹20/₹10,000, capped at ₹1,000).
        </p>
      </div>
    </div>
  );
}
