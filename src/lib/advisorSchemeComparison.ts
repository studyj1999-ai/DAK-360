import { CURRENT_SCHEME_RATES, CURRENT_TD_RATES } from "../data/currentSchemeRates";
import { calculatePostalProjection, formatTenure, type PostalCalculatorCode } from "./postalCalculator";
import { LOCK_IN_SUMMARY, type PosbCode } from "../data/posbRuleBook";

export type AdvisorInvestmentMode = "monthly" | "lumpsum";
export type AdvisorComparisonCode = Exclude<PostalCalculatorCode, "SB">;

export interface AdvisorComparisonInput {
  age: number;
  amount: number;
  mode: AdvisorInvestmentMode;
  hasGirlChild: boolean;
  girlChildAge: number;
  /** SCSS 55–60 route: retired, opening within 3 months of retirement benefits (Defence: from 50). */
  retiredEarly?: boolean;
}

export interface AdvisorComparisonRow {
  code: AdvisorComparisonCode;
  name: string;
  term: string;
  currentRate: string;
  amountBasis: string;
  resultLabel: string;
  resultValue: number;
  periodicPayout: number;
  eligibilityNote: string;
  /** Plain-language lock-in / early-exit line from the POSB rule book. */
  lockIn: string;
  /** Earliest month a voluntary exit is possible; null = only on specified grounds / long lock-in. */
  firstExitMonth: number | null;
  /** Total months the money is committed for the projection. */
  months: number;
  /** Set when the amount breaks a scheme limit — the row is shown as capped. */
  limitNote?: string;
}

const SCHEME_NAMES: Record<AdvisorComparisonCode, string> = {
  RD: "Recurring Deposit",
  TD: "Time Deposit (5-year)",
  MIS: "Monthly Income Scheme",
  SCSS: "Senior Citizen Savings Scheme",
  NSC: "National Savings Certificate",
  KVP: "Kisan Vikas Patra",
  PPF: "Public Provident Fund",
  SSY: "Sukanya Samriddhi Yojana",
  MSSC: "Mahila Samman Savings Certificate",
};

function annualContribution(amount: number, mode: AdvisorInvestmentMode): number {
  return mode === "monthly" ? amount * 12 : amount;
}

const RULE_CODE: Record<AdvisorComparisonCode, PosbCode> = { RD: "RD", TD: "TD", MIS: "MIS", SCSS: "SCSS", NSC: "NSC", KVP: "KVP", PPF: "PPF", SSY: "SSA", MSSC: "MSSC" };
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function asRow(input: AdvisorComparisonInput, code: AdvisorComparisonCode): AdvisorComparisonRow | null {
  const rate = code === "TD" ? CURRENT_TD_RATES[60] : CURRENT_SCHEME_RATES[code].rate;
  const baseRate = CURRENT_SCHEME_RATES[code];
  const annualAmount = annualContribution(input.amount, input.mode);
  let months = 60;
  let principal = input.amount;
  let monthlyDeposit = 0;
  let compounding = "annual";
  let amountBasis = input.mode === "monthly" ? `₹${input.amount.toLocaleString("en-IN")}/month` : `₹${input.amount.toLocaleString("en-IN")} one-time`;
  let eligibilityNote = "Verify scheme-specific account-opening conditions at the post office.";
  let limitNote: string | undefined;

  if (code === "RD") {
    if (input.mode !== "monthly") return null;
    monthlyDeposit = input.amount;
    principal = 0;
    compounding = "quarterly";
    amountBasis = `₹${input.amount.toLocaleString("en-IN")}/month for 5 years`;
  } else if (code === "TD") {
    if (input.mode !== "lumpsum") return null;
    months = 60;
    compounding = "quarterly";
  } else if (code === "MIS") {
    if (input.mode !== "lumpsum" || input.amount < 1000) return null;
    months = 60;
    principal = Math.floor(Math.min(input.amount, 900000) / 1000) * 1000;
    if (input.amount > 900000) limitNote = `Capped at ₹9 lakh (single); ₹15 lakh only in a joint account.`;
    eligibilityNote = "One deposit in multiples of ₹1,000; ₹9 lakh single / ₹15 lakh joint across all MIS accounts.";
  } else if (code === "SCSS") {
    const retiredRoute = input.retiredEarly && input.age >= 50 && input.age < 60;
    if (input.mode !== "lumpsum" || input.amount < 1000 || (input.age < 60 && !retiredRoute)) return null;
    months = 60;
    principal = Math.floor(Math.min(input.amount, 3000000) / 1000) * 1000;
    if (input.amount > 3000000) limitNote = "Capped at ₹30 lakh across all SCSS accounts.";
    eligibilityNote = retiredRoute
      ? `Age ${input.age}: retired route — open within 3 months of receiving retirement benefits (55–60; retired Defence from 50), with employer certificate.`
      : `Age ${input.age}: 60+ route. Single or joint with spouse; ₹30 lakh cap per individual.`;
  } else if (code === "NSC") {
    if (input.mode !== "lumpsum" || input.amount < 1000) return null;
    months = 60;
    eligibilityNote = "Minimum ₹1,000 in multiples of ₹100; §80C eligible; 5-year lock-in.";
  } else if (code === "KVP") {
    if (input.mode !== "lumpsum" || input.amount < 1000) return null;
    months = 115;
    eligibilityNote = "Doubles in 115 months at today's rate (period fixed at opening). Early exit only on death, pledgee forfeiture or court order.";
  } else if (code === "PPF") {
    const yearly = Math.min(annualAmount, 150000);
    if (yearly < 500) return null;
    principal = yearly;
    months = 180;
    if (annualAmount > 150000) limitNote = "Capped at ₹1.5 lakh per financial year.";
    amountBasis = `${input.mode === "monthly" ? `${inr(input.amount)}/month → ` : ""}${inr(yearly)}/year for 15 years`;
    eligibilityNote = "One account per person; ₹500–₹1.5 lakh a year; §80C, tax-free interest.";
  } else if (code === "SSY") {
    // Eligible only while the girl has not turned 10 (SSA Scheme 2019).
    if (!input.hasGirlChild || input.girlChildAge >= 10) return null;
    const yearly = Math.min(annualAmount, 150000);
    if (yearly < 250) return null;
    principal = yearly;
    months = 21 * 12;
    if (annualAmount > 150000) limitNote = "Capped at ₹1.5 lakh per financial year.";
    amountBasis = `${input.mode === "monthly" ? `${inr(input.amount)}/month → ` : ""}${inr(yearly)}/year; deposits for 15 years, matures at 21 years`;
    eligibilityNote = `Girl aged ${input.girlChildAge}: eligible (account must open before she turns 10). Max two girls per family.`;
  } else if (code === "MSSC") {
    // New accounts closed on 31.03.2025 (SB Order 03/2025) — never offered as a new investment.
    return null;
  }

  const calculation = calculatePostalProjection({
    code,
    interestRate: rate,
    compounding,
    principal,
    monthlyDeposit,
    months,
  });
  if (!calculation) return null;
  const lock = LOCK_IN_SUMMARY[RULE_CODE[code]];

  const isPayout = code === "MIS" || code === "SCSS";
  return {
    code,
    name: SCHEME_NAMES[code],
    term: code === "KVP" ? "115 months" : formatTenure(months),
    currentRate: code === "TD" ? `${rate.toFixed(1)}% p.a. · 5-year TD` : baseRate.label,
    amountBasis,
    resultLabel: isPayout ? "Principal at maturity" : "Illustrative maturity value",
    resultValue: calculation.maturityValue,
    periodicPayout: calculation.periodicPayout,
    eligibilityNote,
    lockIn: lock.label,
    firstExitMonth: lock.firstExitMonth,
    months,
    limitNote,
  };
}

/** Uses the shared current-rate layer and canonical calculator; it deliberately excludes PLI/RPLI. */
export function buildAdvisorSchemeComparisons(input: AdvisorComparisonInput): AdvisorComparisonRow[] {
  if (input.age < 18 || input.amount <= 0) return [];
  const codes: AdvisorComparisonCode[] = ["RD", "TD", "MIS", "SCSS", "NSC", "KVP", "PPF", "SSY"];
  return codes.map((code) => asRow(input, code)).filter((row): row is AdvisorComparisonRow => row !== null);
}
