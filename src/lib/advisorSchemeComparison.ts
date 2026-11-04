import { CURRENT_SCHEME_RATES, CURRENT_TD_RATES } from "../data/currentSchemeRates";
import { calculatePostalProjection, formatTenure, type PostalCalculatorCode } from "./postalCalculator";

export type AdvisorInvestmentMode = "monthly" | "lumpsum";
export type AdvisorComparisonCode = Exclude<PostalCalculatorCode, "SB">;

export interface AdvisorComparisonInput {
  age: number;
  amount: number;
  mode: AdvisorInvestmentMode;
  hasGirlChild: boolean;
  girlChildAge: number;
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
}

const SCHEME_NAMES: Record<AdvisorComparisonCode, string> = {
  RD: "Recurring Deposit",
  TD: "Time Deposit (5-year)",
  MIS: "Monthly Income Scheme",
  SCSS: "Senior Citizen Savings Scheme",
  NSC: "National Savings Certificate",
  KVP: "Kisan Vikas Patra",
  PPF: "Public Provident Fund",
  SSY: "Sukanya Samriddhi Account",
  MSSC: "Mahila Samman Savings Certificate",
};

function annualContribution(amount: number, mode: AdvisorInvestmentMode): number {
  return mode === "monthly" ? amount * 12 : amount;
}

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
    if (input.mode !== "lumpsum") return null;
    months = 60;
    eligibilityNote = "Monthly payout comparison; confirm account and deposit limits officially.";
  } else if (code === "SCSS") {
    if (input.mode !== "lumpsum" || input.age < 60) return null;
    months = 60;
    eligibilityNote = `Profile age ${input.age}: standard 60+ screen met; verify any retirement-category condition officially.`;
  } else if (code === "NSC") {
    if (input.mode !== "lumpsum") return null;
    months = 60;
  } else if (code === "KVP") {
    if (input.mode !== "lumpsum") return null;
    months = 115;
    eligibilityNote = "The current rate layer states the applicable 115-month doubling period; verify account-opening conditions officially.";
  } else if (code === "PPF") {
    principal = annualAmount;
    months = 180;
    amountBasis = `${input.mode === "monthly" ? `₹${input.amount.toLocaleString("en-IN")}/month → ` : ""}₹${annualAmount.toLocaleString("en-IN")}/year for 15 years`;
    eligibilityNote = "Annual contribution projection; verify annual contribution limits and account eligibility officially.";
  } else if (code === "SSY") {
    if (!input.hasGirlChild || input.girlChildAge > 10) return null;
    principal = annualAmount;
    months = Math.max(0, 21 * 12 - input.girlChildAge * 12);
    amountBasis = `${input.mode === "monthly" ? `₹${input.amount.toLocaleString("en-IN")}/month → ` : ""}₹${annualAmount.toLocaleString("en-IN")}/year; deposits capped at 15 years`;
    eligibilityNote = `Child age ${input.girlChildAge}: preliminary advisor screen only; confirm official SSY eligibility and deposit limits.`;
  } else if (code === "MSSC") {
    if (input.mode !== "lumpsum") return null;
    months = 24;
    compounding = "quarterly";
    eligibilityNote = "MSSC is for women depositors (a guardian can open for a minor girl); ₹2 lakh cap per financial year in aggregate.";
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
  };
}

/** Uses the shared current-rate layer and canonical calculator; it deliberately excludes PLI/RPLI. */
export function buildAdvisorSchemeComparisons(input: AdvisorComparisonInput): AdvisorComparisonRow[] {
  if (input.age < 18 || input.amount <= 0) return [];
  const codes: AdvisorComparisonCode[] = ["RD", "TD", "MIS", "SCSS", "NSC", "KVP", "PPF", "SSY", "MSSC"];
  return codes.map((code) => asRow(input, code)).filter((row): row is AdvisorComparisonRow => row !== null);
}
