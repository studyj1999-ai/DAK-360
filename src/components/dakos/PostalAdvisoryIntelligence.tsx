"use client";

import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Sparkles,
  IndianRupee,
  TrendingUp,
  Award,
  RefreshCw,
  Bot,
  Loader2,
  Copy,
  CheckCheck,
  Calendar,
  FileCheck,
  ShieldCheck,
  Target,
  PiggyBank,
	  ChevronDown,
	  ChevronRight,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { products, computeProjection } from "@/data/productsData";
import { buildAdvisorSchemeComparisons } from "@/lib/advisorSchemeComparison";

// ============================================================================
// TYPES
// ============================================================================

interface AdvisoryResult {
  // Customer profile (auto-derived)
  age: number;
  isSeniorCitizen: boolean;
  isGirlChildEligible: boolean; // derived if age < 10 and "girl child" auto-detected via separate flag
  investmentMode: "monthly" | "lumpsum";

  // Best match
  bestMatch: SchemeRec;
  alternatives: SchemeRec[];

  // AI explanation
  customerPitch: string;
}

interface SchemeRec {
  code: string;
  name: string;
  matchScore: number;
  reasons: string[];
  projectedValue: number;
  projectedInterest: number;
  monthlyIncome?: number;
  taxSaving: number;
  documents: string[];
  eligibility: string[];
  benefits: string[];
  interestRate: number;
  tenure: string;
  customerExplanation: string;
}

// ============================================================================
// ELIGIBILITY ENGINE
// ============================================================================

function calculateAge(dob: string): number {
  if (!dob) return 0;
  const birth = new Date(dob);
  if (isNaN(birth.getTime())) return 0;
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return Math.max(0, age);
}

function recommendForCustomer(
  age: number,
  investmentAmount: number,
  investmentMode: "monthly" | "lumpsum",
  hasGirlChild: boolean,
  girlChildAge: number,
): SchemeRec[] {
  const isSenior = age >= 60;
  const isAdult = age >= 18;
  const recs: SchemeRec[] = [];

  // SSA (Sukanya Samriddhi) - for girl child under 10
  if (hasGirlChild && girlChildAge <= 10) {
    const rate = 8.3;
    const months = 21 * 12 - girlChildAge * 12;
    const monthlyAmt = investmentMode === "monthly" ? investmentAmount : Math.round(investmentAmount / (15 * 12));
    const projection = computeProjection({
      scheme: "SSA",
      principal: monthlyAmt,
      years: 21 - girlChildAge,
      annualRate: rate,
      isMonthlyDeposit: true,
    });
    const finalVal = projection[projection.length - 1]?.balance || 0;
    const totalInvested = monthlyAmt * 12 * 15;
    recs.push({
      code: "SSA",
      name: "Sukanya Samriddhi Yojana (SSA)",
      matchScore: 98,
      interestRate: rate,
      tenure: "21 years (deposit for 15 years)",
      reasons: [
        `Highest interest rate among all small savings schemes (${rate}% p.a.)`,
        `Girl child aged ${girlChildAge} is eligible (must be under 10)`,
        "Tax-free maturity (EEE status - Exempt Exempt Exempt)",
        "Partial withdrawal allowed for education after 18",
      ],
      projectedValue: Math.round(finalVal),
      projectedInterest: Math.round(finalVal - totalInvested),
      taxSaving: Math.round(Math.min(monthlyAmt * 12, 150000) * 0.3),
      documents: ["Girl child's birth certificate", "Parent/guardian's Aadhaar", "PAN of depositor", "Passport-size photo of child", "Address proof"],
      eligibility: [
        `Girl child must be under 10 years (current age: ${girlChildAge})`,
        "Account can be opened up to 2 girls per family (3 for twins/triplets)",
        "Only one account per girl child across India",
        "Parent or legal guardian can open",
      ],
      benefits: [
        "Highest small savings interest rate (8.3% p.a.)",
        "Tax deduction up to ₹1.5 lakh under Section 80C",
        "Tax-free interest and maturity (EEE)",
        "Partial withdrawal up to 50% for higher education after age 18",
        "Account transferable anywhere in India",
      ],
      customerExplanation: `For your ${girlChildAge}-year-old daughter, SSA is the best choice. At ₹${monthlyAmt.toLocaleString("en-IN")}/month for 15 years, she will receive ₹${Math.round(finalVal).toLocaleString("en-IN")} at age 21 - perfect for higher education or marriage. The 8.3% interest is the highest among all government schemes and the entire amount is tax-free.`,
    });
  }

  // SCSS - for senior citizens (lumpsum)
  if (isSenior) {
    const rate = 8.2;
    const principal = Math.min(investmentMode === "lumpsum" ? investmentAmount : investmentAmount * 12 * 5, 3000000);
    const monthlyIncome = (principal * rate) / 100 / 4; // quarterly payout
    const projection = computeProjection({
      scheme: "SCSS",
      principal,
      years: 5,
      annualRate: rate,
      isMonthlyDeposit: false,
    });
    recs.push({
      code: "SCSS",
      name: "Senior Citizen Savings Scheme (SCSS)",
      matchScore: 96,
      interestRate: rate,
      tenure: "5 years (extendable by 3 years)",
      reasons: [
        `Customer is ${age} years old (eligible: 60+)`,
        `Quarterly income of ₹${Math.round(monthlyIncome).toLocaleString("en-IN")} starts immediately`,
        "Government-backed, capital fully protected",
        "Tax deduction under Section 80C",
      ],
      projectedValue: principal,
      projectedInterest: Math.round(principal * rate / 100 * 5),
      monthlyIncome: Math.round(monthlyIncome),
      taxSaving: Math.round(Math.min(principal, 150000) * 0.3),
      documents: ["Aadhaar card", "PAN card", "Age proof (Voter ID/Birth Certificate)", "Passport-size photograph", "Address proof", "Initial deposit cheque/cash"],
      eligibility: [
        `Age 60 years or above (your age: ${age})`,
        "Age 55-60 allowed if retired under VRS/superannuation",
        "Age 50-60 for retired defence personnel (with conditions)",
        "Maximum investment ₹30 lakh across all accounts",
        "Only one account per individual (joint with spouse allowed)",
        "NRI and HUF not eligible",
      ],
      benefits: [
        "Quarterly interest payout (directly to savings account)",
        "8.2% p.a. - higher than FD",
        "Section 80C tax deduction up to ₹1.5 lakh",
        "Premature closure allowed after 1 year (with penalty)",
        "Extendable for 3 more years after maturity",
      ],
      customerExplanation: `Since you are ${age} years old, Senior Citizen Savings Scheme is ideal. Invest ₹${principal.toLocaleString("en-IN")} and receive ₹${Math.round(monthlyIncome).toLocaleString("en-IN")} every quarter for 5 years. Your principal is returned at maturity. The 8.2% rate is guaranteed by the Government of India and gives you regular income for daily expenses.`,
    });
  }

  // MIS - Monthly Income Scheme (for non-senior adults needing monthly income)
  if (isAdult && !isSenior && investmentMode === "lumpsum") {
    const rate = 7.4;
    const principal = Math.min(investmentAmount, 900000);
    const monthlyIncome = (principal * rate) / 100 / 12;
    recs.push({
      code: "MIS",
      name: "Monthly Income Scheme (MIS)",
      matchScore: 90,
      interestRate: rate,
      tenure: "5 years",
      reasons: [
        "Provides guaranteed monthly income",
        `₹${Math.round(monthlyIncome).toLocaleString("en-IN")}/month for 5 years`,
        "Capital fully protected (returned at maturity)",
        "Joint account allowed (max ₹15 lakh joint)",
      ],
      projectedValue: principal,
      projectedInterest: Math.round(monthlyIncome * 60),
      monthlyIncome: Math.round(monthlyIncome),
      taxSaving: 0,
      documents: ["Aadhaar card", "PAN card", "Address proof", "Passport-size photograph", "Initial deposit (cash/cheque)"],
      eligibility: [
        "Single adult or joint account (up to 3 adults)",
        "Minor account (with guardian) for age 10+",
        "NRI not eligible",
        "Maximum investment ₹9 lakh (single) / ₹15 lakh (joint)",
      ],
      benefits: [
        "Monthly interest payout to savings account",
        "7.4% guaranteed interest rate",
        "Premature closure allowed after 1 year",
        "Auto-credit of monthly interest",
        "Loan facility up to 90% of deposit (after 1 year)",
      ],
      customerExplanation: `With ₹${principal.toLocaleString("en-IN")} in MIS, you get ₹${Math.round(monthlyIncome).toLocaleString("en-IN")} every month for 5 years - perfect for household expenses or as steady income. After 5 years, your full ₹${principal.toLocaleString("en-IN")} is returned. Total interest earned: ₹${Math.round(monthlyIncome * 60).toLocaleString("en-IN")}.`,
    });
  }

  // PPF - Long-term wealth creation
  if (isAdult && age <= 55) {
    const rate = 7.1;
    const monthlyAmt = investmentMode === "monthly" ? investmentAmount : Math.round(investmentAmount / 15 / 12);
    const yearlyDeposit = Math.min(monthlyAmt * 12, 150000);
    // Calculate PPF maturity manually (yearly deposit, annual compounding, 15 years)
    let bal = 0;
    for (let y = 0; y < 15; y++) bal = (bal + yearlyDeposit) * (1 + rate / 100);
    const finalVal = bal;
    const totalInvested = yearlyDeposit * 15;
    recs.push({
      code: "PPF",
      name: "Public Provident Fund (PPF)",
      matchScore: isSenior ? 75 : 88,
      interestRate: rate,
      tenure: "15 years (extendable in 5-year blocks)",
      reasons: [
        "EEE tax status - fully tax-free",
        "Long-term wealth creation (15+ years)",
        `Annual deposit ₹${yearlyDeposit.toLocaleString("en-IN")} qualifies for 80C`,
        "Loan facility available from 3rd to 6th year",
      ],
      projectedValue: Math.round(finalVal),
      projectedInterest: Math.round(finalVal - totalInvested),
      taxSaving: Math.round(Math.min(yearlyDeposit, 150000) * 0.3),
      documents: ["Aadhaar card", "PAN card", "Address proof", "Passport-size photograph", "Initial deposit (minimum ₹500)"],
      eligibility: [
        "Any Indian citizen (including minors with guardian)",
        "Only one account per person",
        "NRI cannot open new account (existing continues to maturity)",
        "Minimum ₹500/year, maximum ₹1.5 lakh/year",
      ],
      benefits: [
        "Tax deduction under Section 80C (up to ₹1.5 lakh)",
        "Tax-free interest and maturity (EEE)",
        "Risk-free government-backed returns",
        "Loan available from 3rd year",
        "Partial withdrawal allowed from 7th year",
        "Account extendable indefinitely in 5-year blocks",
      ],
      customerExplanation: `PPF is perfect for long-term wealth creation. Depositing ₹${monthlyAmt.toLocaleString("en-IN")}/month (₹${yearlyDeposit.toLocaleString("en-IN")}/year) for 15 years gives you ₹${Math.round(finalVal).toLocaleString("en-IN")} at maturity - all tax-free. You save ₹${Math.round(Math.min(yearlyDeposit, 150000) * 0.3).toLocaleString("en-IN")} in tax every year under Section 80C.`,
    });
  }

  // NSC - 5-year lumpsum investment with tax benefit
  if (isAdult && investmentMode === "lumpsum") {
    const rate = 7.7;
    const principal = investmentAmount;
    const maturity = principal * Math.pow(1 + rate / 100, 5);
    recs.push({
      code: "NSC",
      name: "National Savings Certificate (NSC)",
      matchScore: isSenior ? 80 : 85,
      interestRate: rate,
      tenure: "5 years",
      reasons: [
        "5-year lock-in good for medium-term goals",
        "Tax deduction under 80C",
        "Compound interest (annual)",
        "Easy to buy at any post office",
      ],
      projectedValue: Math.round(maturity),
      projectedInterest: Math.round(maturity - principal),
      taxSaving: Math.round(Math.min(principal, 150000) * 0.3),
      documents: ["Aadhaar card", "PAN card", "Address proof", "Passport-size photograph", "Cash/cheque for purchase"],
      eligibility: [
        "Any Indian citizen (single or joint)",
        "Minor account with guardian",
        "NRI not eligible",
        "No maximum limit on investment",
      ],
      benefits: [
        "Section 80C tax deduction",
        "Compound interest at 7.7% p.a.",
        "Can be pledged as collateral for loans",
        "Easy transfer between post offices",
        "Premature closure only on death of holder",
      ],
      customerExplanation: `NSC is a 5-year investment. Your ₹${principal.toLocaleString("en-IN")} grows to ₹${Math.round(maturity).toLocaleString("en-IN")} at 7.7% compound interest. You get tax deduction under 80C this year. Good if you want a lumpsum at end of 5 years for a specific goal.`,
    });
  }

  // TD - Time Deposit (1/2/3/5 year)
  if (isAdult) {
    const rate = investmentMode === "lumpsum" ? 7.5 : 7.0; // 2-year TD rate
    const principal = investmentMode === "lumpsum" ? investmentAmount : investmentAmount * 12;
    const maturity = principal * Math.pow(1 + rate / 100 / 4, 4 * 2);
    recs.push({
      code: "TD",
      name: "Time Deposit (2-Year TD)",
      matchScore: 75,
      interestRate: rate,
      tenure: "1, 2, 3, or 5 years",
      reasons: [
        "Short-term lock-in with guaranteed return",
        "Quarterly compounding",
        "80C benefit only on 5-year TD",
        "Premature closure allowed after 6 months",
      ],
      projectedValue: Math.round(maturity),
      projectedInterest: Math.round(maturity - principal),
      taxSaving: 0,
      documents: ["Aadhaar card", "PAN card", "Address proof", "Photograph", "Initial deposit"],
      eligibility: [
        "Any Indian citizen (single/joint)",
        "Minor with guardian",
        "NRI not eligible",
        "Minimum ₹1,000, no maximum",
      ],
      benefits: [
        "Guaranteed return on investment",
        "Quarterly compounding",
        "Multiple tenure options (1/2/3/5 years)",
        "Loan against TD available",
        "Easy renewal on maturity",
      ],
      customerExplanation: `Time Deposit at ${rate}% p.a. with quarterly compounding turns ₹${principal.toLocaleString("en-IN")} into ₹${Math.round(maturity).toLocaleString("en-IN")} in 2 years. Best for short-term goals where you need money back in 1-5 years.`,
    });
  }

  // KVP - doubles in 115 months
  if (isAdult && investmentMode === "lumpsum") {
    const rate = 7.5;
    const principal = investmentAmount;
    const maturity = principal * 2; // doubles in 115 months (~9.6 years)
    recs.push({
      code: "KVP",
      name: "Kisan Vikas Patra (KVP)",
      matchScore: 70,
      interestRate: rate,
      tenure: "115 months (9 years 7 months)",
      reasons: [
        "Doubles your money in 9 years 7 months",
        "Easy to encash after 2.5 years",
        "No upper limit",
        "Available as certificate or passbook",
      ],
      projectedValue: Math.round(maturity),
      projectedInterest: Math.round(maturity - principal),
      taxSaving: 0,
      documents: ["Aadhaar card", "PAN card", "Address proof", "Photograph", "Initial deposit"],
      eligibility: [
        "Any Indian citizen (single/joint)",
        "Minor with guardian",
        "NRI not eligible",
        "Minimum ₹1,000, no maximum",
      ],
      benefits: [
        "Money doubles in 115 months",
        "Premature encashment after 2.5 years",
        "Easy transfer between post offices",
        "Can be pledged as collateral",
        "Passbook or certificate format",
      ],
      customerExplanation: `KVP is the simplest investment: ₹${principal.toLocaleString("en-IN")} becomes ₹${Math.round(maturity).toLocaleString("en-IN")} (double) in 9 years 7 months. No tax benefits, but easy to understand and can be encashed after 2.5 years if needed.`,
    });
  }

  // RD - for monthly savings
  if (isAdult && investmentMode === "monthly") {
    const rate = 6.7;
    const monthlyAmt = investmentAmount;
    const months = 60; // 5-year RD
    const i = rate / 100 / 4;
    const maturityValue = monthlyAmt * (((Math.pow(1 + i, months / 3) - 1) / i) * (1 + i));
    const totalInvested = monthlyAmt * months;
    recs.push({
      code: "RD",
      name: "Recurring Deposit (RD)",
      matchScore: 78,
      interestRate: rate,
      tenure: "5 years",
      reasons: [
        `₹${monthlyAmt}/month for 5 years builds discipline`,
        "Quarterly compounding",
        "Loan up to 90% available",
        "Premature closure allowed",
      ],
      projectedValue: Math.round(maturityValue),
      projectedInterest: Math.round(maturityValue - totalInvested),
      taxSaving: 0,
      documents: ["Aadhaar card", "PAN card", "Address proof", "Photograph", "Initial monthly deposit"],
      eligibility: [
        "Any Indian citizen (single/joint)",
        "Minor with guardian",
        "NRI not eligible",
        "Minimum ₹100/month, no maximum",
      ],
      benefits: [
        "Builds monthly savings habit",
        "6.7% p.a. with quarterly compounding",
        "Loan up to 90% of balance",
        "Premature closure allowed",
        "Auto-debit from savings account",
      ],
      customerExplanation: `RD builds disciplined savings. ₹${monthlyAmt}/month for 5 years (60 months) gives ₹${Math.round(maturityValue).toLocaleString("en-IN")} at maturity. Total invested: ₹${totalInvested.toLocaleString("en-IN")}. Best for those who want to save regularly from their salary.`,
    });
  }

  // Sort by match score
  return recs.sort((a, b) => b.matchScore - a.matchScore).filter(r => r.matchScore > 0);
}

function generatePitch(
  age: number,
  investmentAmount: number,
  investmentMode: "monthly" | "lumpsum",
  bestMatch: SchemeRec,
  alternatives: SchemeRec[],
): string {
  const amt = `₹${investmentAmount.toLocaleString("en-IN")}${investmentMode === "monthly" ? "/month" : ""}`;
  return `Good day Sir/Madam! Based on your age (${age} years) and your investment of ${amt}, I would recommend ${bestMatch.name}.

REASON FOR RECOMMENDATION:
${bestMatch.customerExplanation}

WHY NOT OTHERS:
${alternatives.slice(0, 2).map(alt => `• ${alt.name}: ${alt.reasons[0]}`).join("\n")}

DOCUMENTS NEEDED:
${bestMatch.documents.slice(0, 5).map(d => `• ${d}`).join("\n")}

ESTIMATED RETURNS:
• Invested: ${investmentMode === "monthly" ? `₹${(investmentAmount * 12 * 15).toLocaleString("en-IN")} (over 15 years)` : `₹${investmentAmount.toLocaleString("en-IN")}`}
• ${bestMatch.code === "MIS" || bestMatch.code === "SCSS" ? "Principal returned" : "Maturity value"}: ₹${bestMatch.projectedValue.toLocaleString("en-IN")}
• ${bestMatch.code === "MIS" || bestMatch.code === "SCSS" ? "Total interest/payout" : "Interest earned"}: ₹${bestMatch.projectedInterest.toLocaleString("en-IN")}
${bestMatch.monthlyIncome ? `• Regular income: ₹${bestMatch.monthlyIncome.toLocaleString("en-IN")}/month\n` : ""}${bestMatch.taxSaving > 0 ? `• Tax saved: ₹${bestMatch.taxSaving.toLocaleString("en-IN")}/year\n` : ""}
NEXT STEPS:
1. Visit any post office with above documents
2. Fill the account opening form (free of cost)
3. Submit documents + initial deposit
4. Account activated same day; passbook issued immediately
5. Online access via IndiaPost Payments app after activation

Feel free to ask if you have any questions. Would you like to know about any specific scheme in detail?`;
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function PostalAdvisoryIntelligence() {
  const [dob, setDob] = useState<string>("");
  const [investmentAmountStr, setInvestmentAmountStr] = useState<string>("");
  const [investmentMode, setInvestmentMode] = useState<"monthly" | "lumpsum">("monthly");
  const [hasGirlChild, setHasGirlChild] = useState(false);
  const [girlChildAge, setGirlChildAge] = useState<string>("");
  const [result, setResult] = useState<AdvisoryResult | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);
	  const [aiPitch, setAiPitch] = useState<string | null>(null);
	  const [copied, setCopied] = useState(false);
	  const [comparisonOpen, setComparisonOpen] = useState(false);
	  const [selectedComparisonCodes, setSelectedComparisonCodes] = useState<string[]>([]);

  const age = useMemo(() => calculateAge(dob), [dob]);
  const investmentAmount = parseInt(investmentAmountStr) || 0;
	  const canGenerate = age >= 18 && investmentAmount >= 100;
	  const comparisonRows = useMemo(() => buildAdvisorSchemeComparisons({
		age,
		amount: investmentAmount,
		mode: investmentMode,
		hasGirlChild,
		girlChildAge: parseInt(girlChildAge) || 0,
	  }), [age, investmentAmount, investmentMode, hasGirlChild, girlChildAge]);
	  const selectedComparisonRows = comparisonRows.filter((row) => selectedComparisonCodes.includes(row.code));

	  useEffect(() => {
		setSelectedComparisonCodes((current) => {
			const available = current.filter((code) => comparisonRows.some((row) => row.code === code));
			return available.length > 0 ? available : comparisonRows.slice(0, Math.min(3, comparisonRows.length)).map((row) => row.code);
		});
	  }, [comparisonRows]);

  const generateAdvice = async () => {
    if (!canGenerate) return;
    const girlAge = parseInt(girlChildAge) || 0;
    const recs = recommendForCustomer(age, investmentAmount, investmentMode, hasGirlChild, girlAge);
    if (recs.length === 0) return;
    const bestMatch = recs[0];
    const alternatives = recs.slice(1);
    const localPitch = generatePitch(age, investmentAmount, investmentMode, bestMatch, alternatives);
    setResult({
      age,
      isSeniorCitizen: age >= 60,
      isGirlChildEligible: hasGirlChild && girlAge <= 10,
      investmentMode,
      bestMatch,
      alternatives,
      customerPitch: localPitch,
    });
    setAiPitch(localPitch); // default to local pitch, then fetch AI version
    // Try AI enhancement
    setLoadingAI(true);
    try {
      const res = await fetch("/api/advisory/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile: {
            age,
            monthlyInvestment: investmentMode === "monthly" ? investmentAmount : 0,
            lumpSum: investmentMode === "lumpsum" ? investmentAmount : 0,
            duration: 15,
            goal: age >= 60 ? "Retirement Income" : "Wealth Creation",
            riskTolerance: "Low",
            taxBracket: "20%",
            hasGirlChild,
            girlChildAge: girlAge,
            isSeniorCitizen: age >= 60,
          },
          recommendations: recs.map(r => ({
            schemeCode: r.code,
            schemeName: r.name,
            matchScore: r.matchScore,
            projectedValue: r.projectedValue,
            projectedInterest: r.projectedInterest,
            reasons: r.reasons,
            customerExplanation: r.customerExplanation,
          })),
        }),
      });
      const data = await res.json();
      if (data.status === "success" && data.data?.explanation) {
        setAiPitch(data.data.explanation);
      }
    } catch {
      // keep local pitch
    } finally {
      setLoadingAI(false);
    }
  };

  const reset = () => {
    setDob("");
    setInvestmentAmountStr("");
    setHasGirlChild(false);
    setGirlChildAge("");
	    setResult(null);
	    setAiPitch(null);
		setComparisonOpen(false);
		setSelectedComparisonCodes([]);
  };

  const copyPitch = () => {
    if (aiPitch) {
      navigator.clipboard.writeText(aiPitch);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-4">
      <header className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
          <User className="h-6 w-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-base font-bold tracking-tight">Smart Postal Advisor</h1>
            <Badge variant="outline" className="text-[10px] py-0">CUSTOMER-FACING</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Tell us customer's DOB and investment amount. We'll recommend the best scheme automatically.
          </p>
        </div>
      </header>

      {/* Input form - super simple */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* DOB - native date picker */}
          <div>
            <Label className="text-xs flex items-center gap-1">
              <Calendar className="h-3 w-3" /> Customer Date of Birth
            </Label>
            <Input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="mt-1"
              max={new Date().toISOString().split("T")[0]}
            />
            {dob && age > 0 && (
              <p className="text-[10px] text-primary mt-0.5 font-semibold">
                Age: {age} years {age >= 60 && "(Senior Citizen)"}
              </p>
            )}
          </div>

          {/* Investment amount */}
          <div>
            <Label className="text-xs flex items-center gap-1">
              <IndianRupee className="h-3 w-3" /> Investment Amount
            </Label>
            <Input
              type="number"
              inputMode="numeric"
              placeholder="Enter amount"
              value={investmentAmountStr}
              onChange={(e) => {
                const v = e.target.value.replace(/[^0-9]/g, "");
                setInvestmentAmountStr(v);
              }}
              className="mt-1"
            />
            <p className="text-[10px] text-muted-foreground mt-0.5">
              {investmentMode === "monthly" ? "Per month (for RD, SSA, PPF)" : "One-time (for SCSS, MIS, NSC, KVP, TD)"}
            </p>
          </div>

          {/* Mode */}
          <div>
            <Label className="text-xs">Investment Mode</Label>
            <div className="grid grid-cols-2 gap-1.5 mt-1">
              <Button
                type="button"
                variant={investmentMode === "monthly" ? "default" : "outline"}
                size="sm"
                className="h-9"
                onClick={() => setInvestmentMode("monthly")}
              >
                Monthly
              </Button>
              <Button
                type="button"
                variant={investmentMode === "lumpsum" ? "default" : "outline"}
                size="sm"
                className="h-9"
                onClick={() => setInvestmentMode("lumpsum")}
              >
                One-time
              </Button>
            </div>
          </div>
        </div>

        {/* Girl child toggle (auto-detects SSA eligibility) */}
        <div className="mt-3 pt-3 border-t border-border flex items-center gap-3 flex-wrap">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={hasGirlChild}
              onChange={(e) => setHasGirlChild(e.target.checked)}
              className="h-4 w-4"
            />
            <span className="text-xs">Customer has a girl child (under 10) — check for SSA eligibility</span>
          </label>
	          {hasGirlChild && (
	            <div className="flex items-center gap-2">
              <Label className="text-xs">Child's age:</Label>
              <Input
                type="number"
                inputMode="numeric"
                placeholder="Age"
                value={girlChildAge}
                onChange={(e) => setGirlChildAge(e.target.value.replace(/[^0-9]/g, ""))}
                className="w-20 h-8"
              />
            </div>
	          )}
	        </div>

				<div className="mt-3 border-t border-border pt-2">
					<button type="button" onClick={() => setComparisonOpen((open) => !open)} className="flex w-full items-center justify-between rounded-md px-1 py-1.5 text-left hover:bg-muted/40">
						<span><span className="text-[11px] font-bold text-primary">Best schemes comparison</span><span className="ml-1.5 text-[9px] text-muted-foreground">Select schemes; view the entered amount side by side.</span></span><ChevronDown className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${comparisonOpen ? "rotate-180" : ""}`} />
					</button>
					{comparisonOpen && (
						<div className="mt-2 rounded-lg border border-primary/20 bg-primary/[0.025] p-2.5">
							{comparisonRows.length === 0 ? <p className="text-[10px] leading-4 text-muted-foreground">Enter a valid adult DOB and amount first. The available small boxes will then reflect the selected monthly or one-time contribution mode.</p> : <>
								<div className="flex flex-wrap items-center justify-between gap-1.5"><p className="text-[10px] font-bold">Choose schemes to compare</p><Badge variant="outline" className="text-[9px] py-0">Q2 FY 2026–27 current rate layer</Badge></div>
								<div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-5">{comparisonRows.map((row) => { const checked = selectedComparisonCodes.includes(row.code); return <button type="button" key={row.code} onClick={() => setSelectedComparisonCodes((current) => checked ? current.filter((code) => code !== row.code) : [...current, row.code])} className={`flex items-center gap-1.5 rounded-md border p-1.5 text-left transition-colors ${checked ? "border-primary bg-primary/10 text-primary" : "border-border bg-card hover:border-primary/40"}`}><span className={`grid h-3.5 w-3.5 place-items-center rounded border ${checked ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/50"}`}>{checked && <CheckCheck className="h-2.5 w-2.5" />}</span><span className="min-w-0"><span className="block truncate text-[10px] font-bold">{row.code}</span><span className="block truncate text-[8px] text-muted-foreground">{row.name}</span></span></button>; })}</div>
								{selectedComparisonRows.length > 0 && <div className="mt-2.5 overflow-x-auto rounded-md border border-border dak-scroll"><div className="min-w-[760px]"><div className="border-b border-border bg-muted/40 px-2.5 py-2"><span className="text-[10px] font-bold">Comparison for {investmentMode === "monthly" ? "monthly contribution" : "one-time amount"}: ₹{investmentAmount.toLocaleString("en-IN")}</span><span className="ml-2 text-[9px] text-muted-foreground">Scroll left to right to view selected schemes.</span></div><table className="w-full border-collapse text-left"><thead><tr><th className="sticky left-0 z-10 w-36 border-b border-r border-border bg-card px-2.5 py-2 text-[9px] uppercase text-muted-foreground">Comparison</th>{selectedComparisonRows.map((row) => <th key={row.code} className="min-w-36 border-b border-border px-2.5 py-2 text-[10px] font-bold">{row.code}<span className="mt-0.5 block text-[8px] font-normal text-muted-foreground">{row.name}</span></th>)}</tr></thead><tbody>{[
									["Entered amount", (row: typeof selectedComparisonRows[number]) => row.amountBasis],
									["Current rate", (row: typeof selectedComparisonRows[number]) => row.currentRate],
									["Term", (row: typeof selectedComparisonRows[number]) => row.term],
									["Result", (row: typeof selectedComparisonRows[number]) => `${row.resultLabel}: ₹${row.resultValue.toLocaleString("en-IN")}`],
									["Periodic payout", (row: typeof selectedComparisonRows[number]) => row.periodicPayout > 0 ? `₹${row.periodicPayout.toLocaleString("en-IN")}` : "Not a periodic-payout projection"],
									["Eligibility note", (row: typeof selectedComparisonRows[number]) => row.eligibilityNote],
								].map(([label, value]) => <tr key={label as string}><th className="sticky left-0 z-10 border-b border-r border-border bg-card px-2.5 py-2 align-top text-[9px] font-semibold text-muted-foreground">{label as string}</th>{selectedComparisonRows.map((row) => <td key={row.code} className="border-b border-border px-2.5 py-2 align-top text-[10px] leading-4">{(value as (item: typeof row) => string)(row)}</td>)}</tr>)}</tbody></table></div></div>}
								<p className="mt-2 text-[8px] leading-3 text-muted-foreground">Comparison uses the shared current small-savings rate layer and the existing canonical calculator. It is an illustrative comparison, not an account-opening, tax, maturity or closure guarantee. PLI/RPLI are intentionally excluded and remain in Postal Insurance Intelligence.</p>
							</>}
						</div>
					)}
				</div>

		        <div className="flex gap-2 mt-4">
          <Button
            className="flex-1"
            size="lg"
            disabled={!canGenerate || loadingAI}
            onClick={generateAdvice}
          >
            {loadingAI ? (
              <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Generating Recommendation...</>
            ) : (
              <><Sparkles className="h-4 w-4 mr-2" /> Get Best Recommendation</>
            )}
          </Button>
          {result && (
            <Button variant="outline" size="lg" onClick={reset}>
              <RefreshCw className="h-4 w-4 mr-1" /> Reset
            </Button>
          )}
        </div>

        {!canGenerate && (
          <p className="text-[10px] text-muted-foreground mt-2 text-center">
            Enter customer's DOB (must be 18+) and investment amount (min ₹100) to generate recommendation.
          </p>
        )}
      </Card>

      {/* RESULTS */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {/* BEST MATCH - prominent card */}
          <Card className="border-2 border-primary overflow-hidden">
            <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-4 border-b border-primary/20">
              <div className="flex items-center gap-2 mb-1">
                <div className="h-8 w-8 rounded-lg dak-gradient flex items-center justify-center flex-shrink-0">
                  <Award className="h-4 w-4 text-white" />
                </div>
                <Badge variant="default" className="text-[10px] py-0">BEST MATCH · {result.bestMatch.matchScore}% MATCH</Badge>
              </div>
              <h2 className="text-lg font-bold">{result.bestMatch.name}</h2>
              <div className="flex items-center gap-2 mt-1 flex-wrap text-xs">
                <Badge variant="outline" className="py-0">{result.bestMatch.interestRate}% p.a.</Badge>
                <Badge variant="outline" className="py-0">{result.bestMatch.tenure}</Badge>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {/* Key Numbers */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="p-3 rounded-lg dak-gradient text-white">
                  <div className="text-[10px] uppercase text-white/70 mb-1">
                    {result.bestMatch.code === "MIS" || result.bestMatch.code === "SCSS" ? "Principal" : "Maturity Value"}
                  </div>
                  <div className="text-xl font-extrabold flex items-center gap-0.5">
                    <IndianRupee className="h-4 w-4" />
                    {result.bestMatch.projectedValue.toLocaleString("en-IN")}
                  </div>
                </div>
                <div className="p-3 rounded-lg border border-green-300 bg-green-50/50 dark:bg-green-950/20">
                  <div className="text-[10px] uppercase font-bold text-green-700 dark:text-green-300 mb-1">
                    {result.bestMatch.code === "MIS" || result.bestMatch.code === "SCSS" ? "Total Payout" : "Interest Earned"}
                  </div>
                  <div className="text-xl font-bold text-green-700 dark:text-green-300 flex items-center gap-0.5">
                    <IndianRupee className="h-4 w-4" />
                    {result.bestMatch.projectedInterest.toLocaleString("en-IN")}
                  </div>
                </div>
                {result.bestMatch.monthlyIncome && (
                  <div className="p-3 rounded-lg border border-blue-300 bg-blue-50/50 dark:bg-blue-950/20">
                    <div className="text-[10px] uppercase font-bold text-blue-700 dark:text-blue-300 mb-1">Monthly Income</div>
                    <div className="text-xl font-bold text-blue-700 dark:text-blue-300 flex items-center gap-0.5">
                      <IndianRupee className="h-4 w-4" />
                      {result.bestMatch.monthlyIncome.toLocaleString("en-IN")}
                    </div>
                  </div>
                )}
                {result.bestMatch.taxSaving > 0 && (
                  <div className="p-3 rounded-lg border border-amber-300 bg-amber-50/50 dark:bg-amber-950/20">
                    <div className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-300 mb-1">Tax Saved/Yr</div>
                    <div className="text-xl font-bold text-amber-700 dark:text-amber-300 flex items-center gap-0.5">
                      <IndianRupee className="h-4 w-4" />
                      {result.bestMatch.taxSaving.toLocaleString("en-IN")}
                    </div>
                  </div>
                )}
              </div>

              {/* Customer Explanation */}
              <div className="p-3 rounded-md bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
                <div className="text-[10px] uppercase font-bold text-blue-700 dark:text-blue-300 mb-1 flex items-center gap-1">
                  <Target className="h-3 w-3" /> Why this is best for this customer
                </div>
                <p className="text-xs leading-relaxed">{result.bestMatch.customerExplanation}</p>
              </div>

              {/* Reasons */}
              <div>
                <h3 className="font-bold text-sm mb-2">Reasons for Recommendation</h3>
                <ul className="space-y-1.5">
                  {result.bestMatch.reasons.map((reason, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs">
                      <CheckMark />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits & Eligibility side by side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3 rounded-md border border-border">
                  <h4 className="font-bold text-xs mb-2 flex items-center gap-1">
                    <Sparkles className="h-3 w-3 text-primary" /> Benefits
                  </h4>
                  <ul className="space-y-1">
                    {result.bestMatch.benefits.map((b, i) => (
                      <li key={i} className="text-[11px] flex items-start gap-1.5">
                        <ChevronRight className="h-3 w-3 mt-0.5 text-primary flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-3 rounded-md border border-border">
                  <h4 className="font-bold text-xs mb-2 flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3 text-primary" /> Eligibility
                  </h4>
                  <ul className="space-y-1">
                    {result.bestMatch.eligibility.map((e, i) => (
                      <li key={i} className="text-[11px] flex items-start gap-1.5">
                        <ChevronRight className="h-3 w-3 mt-0.5 text-primary flex-shrink-0" />
                        <span>{e}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Documents */}
              <div className="p-3 rounded-md bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900">
                <h4 className="font-bold text-xs mb-2 flex items-center gap-1">
                  <FileCheck className="h-3 w-3 text-amber-700 dark:text-amber-300" /> Documents Required
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                  {result.bestMatch.documents.map((d, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-[11px]">
                      <CheckMark small />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* ALTERNATIVES - compact row */}
          {result.alternatives.length > 0 && (
            <Card className="p-4">
              <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
                <PiggyBank className="h-4 w-4 text-primary" /> Alternative Options ({result.alternatives.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                {result.alternatives.slice(0, 6).map((alt, i) => (
                  <div key={i} className="p-3 rounded-lg border border-border hover:border-primary/40 transition-colors">
                    <div className="flex items-start justify-between mb-1.5">
                      <h4 className="font-bold text-xs leading-tight">{alt.name}</h4>
                      <Badge variant="outline" className="text-[9px] py-0 ml-1 flex-shrink-0">{alt.matchScore}%</Badge>
                    </div>
                    <p className="text-[10px] text-muted-foreground mb-1.5">{alt.interestRate}% p.a. · {alt.tenure}</p>
                    <p className="text-[10px] text-muted-foreground line-clamp-2 mb-2">{alt.reasons[0]}</p>
                    <div className="flex justify-between text-[10px]">
                      <span className="text-muted-foreground">Maturity:</span>
                      <span className="font-bold text-green-700 dark:text-green-300">₹{alt.projectedValue.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Customer Pitch - read-aloud script */}
          <Card className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm flex items-center gap-2">
                <Bot className="h-4 w-4 text-primary" /> Customer Pitch (Read this to customer)
              </h3>
              <Button size="sm" variant="outline" onClick={copyPitch}>
                {copied ? <CheckCheck className="h-3.5 w-3.5 mr-1" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
                {copied ? "Copied!" : "Copy"}
              </Button>
            </div>
            {loadingAI ? (
              <div className="flex items-center gap-2 p-3 text-xs text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                Enhancing pitch with AI...
              </div>
            ) : (
              <div className="p-3 rounded-md bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
                <pre className="text-xs leading-relaxed whitespace-pre-wrap font-sans">{aiPitch}</pre>
              </div>
            )}
          </Card>
        </motion.div>
      )}
    </div>
  );
}

// ============================================================================
// HELPERS
// ============================================================================

function CheckMark({ small }: { small?: boolean }) {
  return (
    <span className={`rounded-full bg-green-500 flex items-center justify-center text-white flex-shrink-0 mt-0.5 ${small ? "h-3 w-3" : "h-4 w-4"}`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className={small ? "h-2 w-2" : "h-2.5 w-2.5"}>
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </span>
  );
}
