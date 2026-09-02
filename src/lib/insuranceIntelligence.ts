export type InsuranceFamily = "PLI" | "RPLI";
export type InsuranceJourney = "profile" | "maturity" | "surrender" | "loan" | "death";
export type PremiumFrequency = "Monthly" | "Quarterly" | "Half-yearly" | "Annual";
export type PolicyStatus = "in-force" | "lapsed" | "unknown";
export type DeathType = "natural" | "unnatural";

export type PolicyClass = "WLA" | "EA" | "CWLA" | "AEA" | "YS" | "CHILD" | "PRIYA";

export interface PostalInsurancePolicy {
  code: string;
  family: InsuranceFamily;
  label: string;
  shortLabel: string;
  policyClass: PolicyClass;
  sourceLabel: string;
}

export const POSTAL_INSURANCE_POLICIES: PostalInsurancePolicy[] = [
  { code: "pli-wla", family: "PLI", label: "Whole Life Assurance", shortLabel: "WLA", policyClass: "WLA", sourceLabel: "PLI Whole Life Assurance" },
  { code: "pli-ea", family: "PLI", label: "Endowment Assurance", shortLabel: "EA", policyClass: "EA", sourceLabel: "PLI Endowment Assurance" },
  { code: "pli-cwla", family: "PLI", label: "Convertible Whole Life Assurance", shortLabel: "CWLA", policyClass: "CWLA", sourceLabel: "PLI Convertible WLA" },
  { code: "pli-aea", family: "PLI", label: "Anticipated Endowment Assurance", shortLabel: "AEA", policyClass: "AEA", sourceLabel: "PLI Anticipated Endowment Assurance" },
  { code: "pli-ys", family: "PLI", label: "Yugal Suraksha", shortLabel: "YS", policyClass: "YS", sourceLabel: "PLI Yugal Suraksha" },
  { code: "pli-child", family: "PLI", label: "Children Policy", shortLabel: "Child", policyClass: "CHILD", sourceLabel: "PLI Children policy" },
  { code: "rpli-wla", family: "RPLI", label: "Gram Suraksha", shortLabel: "WLA", policyClass: "WLA", sourceLabel: "RPLI Whole Life Assurance" },
  { code: "rpli-ea", family: "RPLI", label: "Gram Santosh", shortLabel: "EA", policyClass: "EA", sourceLabel: "RPLI Endowment Life Assurance" },
  { code: "rpli-cwla", family: "RPLI", label: "Gram Suvidha", shortLabel: "CWLA", policyClass: "CWLA", sourceLabel: "RPLI Convertible Whole Life Assurance" },
  { code: "rpli-aea", family: "RPLI", label: "Gram Sumangal", shortLabel: "AEA", policyClass: "AEA", sourceLabel: "RPLI Anticipated Endowment Assurance" },
  { code: "rpli-priya", family: "RPLI", label: "Gram Priya", shortLabel: "10Y", policyClass: "PRIYA", sourceLabel: "RPLI 10 Year / Gram Priya" },
  { code: "rpli-child", family: "RPLI", label: "Gram Bal Jeevan Bima", shortLabel: "Child", policyClass: "CHILD", sourceLabel: "RPLI Children policy" },
];

export const PLI_INFO_URL = "https://www.indiapost.gov.in/insurance-services/pli";
export const RPLI_INFO_URL = "https://www.indiapost.gov.in/insurance-services/rpli";
export const PLI_PORTAL_URL = "https://pli.indiapost.gov.in/CustomerPortal/Home.action";
export const PLI_QUOTE_URL = "https://pli.indiapost.gov.in/CustomerPortal/loadQuotePage.action";
export const CUSTOMER_GUIDELINES_URL = "https://pli.indiapost.gov.in/CustomerPortal/mCustomerGuidelines.action";
export const MATURITY_SOP_URL = "https://utilities.cept.gov.in/pli/ExcelReports/SOP/SOP%20for%20handling%20matuirty%20cases%20with%20covering%20letter.pdf";
export const DEATH_SOP_URL = "https://utilities.cept.gov.in/pli/ExcelReports/SOP/SOP%20Death%20Claim%20with%20covering%20letter.pdf";
export const SURRENDER_SOP_URL = "https://utilities.cept.gov.in/dop/pdfbind.ashx?id=9024";
export const LOAN_SOP_URL = "https://utilities.cept.gov.in/pli/ExcelReports/SOP/SOP%20for%20handling%20Loan%20Cases%20with%20covering%20letter.pdf";

export function monthsBetween(startDate: string, endDate: string): number | null {
  if (!startDate || !endDate) return null;
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) return null;

  let months = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth();
  if (end.getDate() < start.getDate()) months -= 1;
  return Math.max(0, months);
}

export function activeRiskDate(acceptanceDate: string, revivalDate: string): string {
  if (!acceptanceDate) return revivalDate;
  if (!revivalDate) return acceptanceDate;
  return revivalDate > acceptanceDate ? revivalDate : acceptanceDate;
}

export function isSurrenderPolicyClass(policyClass: PolicyClass): boolean {
  return policyClass === "WLA" || policyClass === "EA" || policyClass === "CWLA" || policyClass === "YS";
}

export function loanMinimumMonths(policyClass: PolicyClass): number | null {
  if (policyClass === "WLA" || policyClass === "CWLA") return 48;
  if (policyClass === "EA" || policyClass === "YS") return 36;
  return null;
}

export interface SurrenderPreviewInput {
  sumAssured: number;
  premiumsPaid: number;
  totalPremiumsPayable: number;
  officialSurrenderFactorPercent?: number;
  officialProportionateBonus?: number;
}

export interface SurrenderPreview {
  paidUpValue: number | null;
  officialQuotePreview: number | null;
}

/**
 * Based only on the published PLI/RPLI surrender SOP:
 * paid-up value = paid premiums / total premiums payable × sum assured;
 * surrender value = surrender factor × (paid-up value + proportionate bonus).
 * The factor and bonus are deliberately required user-entered official-quote values.
 */
export function calculateSurrenderPreview(input: SurrenderPreviewInput): SurrenderPreview {
  const { sumAssured, premiumsPaid, totalPremiumsPayable, officialSurrenderFactorPercent, officialProportionateBonus } = input;
  if (sumAssured <= 0 || premiumsPaid < 0 || totalPremiumsPayable <= 0) {
    return { paidUpValue: null, officialQuotePreview: null };
  }

  const paidUpValue = Math.round(sumAssured * Math.min(premiumsPaid, totalPremiumsPayable) / totalPremiumsPayable);
  const hasOfficialQuoteInputs = typeof officialSurrenderFactorPercent === "number"
    && officialSurrenderFactorPercent >= 0
    && typeof officialProportionateBonus === "number"
    && officialProportionateBonus >= 0;

  return {
    paidUpValue,
    officialQuotePreview: hasOfficialQuoteInputs
      ? Math.round((paidUpValue + officialProportionateBonus) * officialSurrenderFactorPercent / 100)
      : null,
  };
}

export function formatInr(value: number): string {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

export function policyServiceEligibility(
  journey: InsuranceJourney,
  policyClass: PolicyClass,
  monthsSinceRiskDate: number | null,
  premiumsPaid: number,
  status: PolicyStatus,
): { status: "ready" | "not-ready" | "needs-input"; title: string; detail: string } {
  if (journey === "loan") {
    const minimumMonths = loanMinimumMonths(policyClass);
    if (minimumMonths === null) return { status: "not-ready", title: "Loan route unavailable for this policy class", detail: "India Post customer guidance does not provide a loan route for AEA or Children policies." };
    if (monthsSinceRiskDate === null) return { status: "needs-input", title: "Enter the acceptance / revival date", detail: `The official threshold is ${minimumMonths / 12} years for this policy class.` };
    return monthsSinceRiskDate >= minimumMonths
      ? { status: "ready", title: "Time threshold appears met", detail: `The official loan quote still determines the maximum loan and any prior-loan adjustment.` }
      : { status: "not-ready", title: "Time threshold is not yet met", detail: `This policy class needs ${minimumMonths / 12} completed years from acceptance or latest revival, whichever is later.` };
  }

  if (journey === "surrender") {
    if (!isSurrenderPolicyClass(policyClass)) return { status: "not-ready", title: "Surrender route unavailable for this policy class", detail: "The published PLI/RPLI surrender SOP excludes AEA and Children-policy families from surrender." };
    if (monthsSinceRiskDate === null) return { status: "needs-input", title: "Enter the acceptance / revival date", detail: "The official surrender route needs a policy duration of at least 36 months." };
    if (monthsSinceRiskDate < 36) return { status: "not-ready", title: "Policy duration is below 36 months", detail: "The published surrender SOP requires a minimum policy duration of 36 months." };
    if (premiumsPaid < 36) return { status: "not-ready", title: "Fewer than 36 premiums are recorded", detail: "The published surrender SOP requires at least 36 premiums paid." };
    if (status !== "in-force") return { status: "not-ready", title: "An in-force policy is required", detail: "The published surrender SOP says a lapsed policy cannot be surrendered." };
    return { status: "ready", title: "Preliminary surrender conditions appear met", detail: "Obtain the system-generated Surrender Quote at a Departmental Post Office before submitting consent or expecting payment." };
  }

  if (journey === "death") {
    if (monthsSinceRiskDate === null) return { status: "needs-input", title: "Enter acceptance / revival date and date of death", detail: "The official death-claim SOP classifies the case using the later of acceptance and revival dates." };
    return monthsSinceRiskDate >= 36
      ? { status: "ready", title: "Death date is 3 years or more from the risk date", detail: "The SOP classifies this as a post-three-year case; the approving authority still verifies and sanctions or rejects the claim." }
      : { status: "ready", title: "Death date is within 3 years of the risk date", detail: "The SOP classifies this for inquiry and processing; this is not a claim-approval decision." };
  }

  return { status: "needs-input", title: "Complete the policy profile", detail: "Record policy details locally to prepare the relevant official service request." };
}

// ─────────────────────────────────────────────────────────────────────────
// PLANNING ESTIMATE ENGINE — added to close the "no numbers at all" gap
// vs. third-party PLI calculators, while staying inside verified data.
//
// Two data sources, kept deliberately separate and both cited in the UI:
//
// 1. Reversionary bonus rates for FY 2026-27 (effective 1 April 2026), from
//    the Directorate of Postal Life Insurance — Gazette Notification No. 12
//    dated 16.01.2026 (PLI) and the parallel RPLI notification of the same
//    cycle, based on Fund valuation as on 31.03.2025. These are current and
//    used to project maturity value for ANY policy class / sum assured.
//
// 2. A PLI Endowment Assurance (pli-ea only) premium table compiled by a
//    Divisional PLI Manager, revised 26.06.2022 (Ver 4), for a reference sum
//    assured of ₹1,00,000, ages 19–36. It is the only premium table entered
//    so far — see PREMIUM_TABLE_AVAILABLE_CODES. It is scaled to any sum
//    assured, but not to entry ages beyond 36 or to other policy classes
//    until an equivalent official table is supplied.
// ─────────────────────────────────────────────────────────────────────────

/**
 * ₹ per ₹1,000 sum assured, per completed policy year. Endowment Assurance
 * also covers Yugal Suraksha (joint life) and Children policies; Anticipated
 * Endowment also covers Gram Priya. CWLA/Suvidha earns the Whole Life rate
 * before conversion to Endowment terms, and the Endowment rate after.
 */
export const BONUS_RATES_FY2026_27: Record<InsuranceFamily, Partial<Record<PolicyClass, number>>> = {
  PLI: { WLA: 76, EA: 52, CWLA: 76, AEA: 48, YS: 52, CHILD: 52 },
  RPLI: { WLA: 60, EA: 48, CWLA: 60, AEA: 45, YS: 48, CHILD: 48, PRIYA: 45 },
};

export const BONUS_RATE_SOURCE = {
  label: "FY 2026-27 reversionary bonus, Directorate of Postal Life Insurance",
  detail: "Gazette Notification No. 12 dated 16.01.2026 · effective 1 April 2026",
};

/**
 * WLA and EA policies (and CWLA/YS/CHILD, which earn WLA or EA rates) with a
 * term of 20 years or more also earn a one-time terminal bonus at maturity
 * or death: ₹20 per ₹10,000 sum assured, capped at ₹1,000 — confirmed by
 * both the PLI and RPLI FY 2026-27 notifications. Unlike the reversionary
 * bonus, it does not accrue year by year, so it is added once at maturity,
 * not inside yearWise.
 */
export const TERMINAL_BONUS_PER_10K = 20;
export const TERMINAL_BONUS_MAX = 1000;
export const TERMINAL_BONUS_MIN_TERM_YEARS = 20;
export const TERMINAL_BONUS_SOURCE =
  "PLI Gazette Notification No. 12 dated 16.01.2026 · RPLI Notification No. 04-02/2025-LI dated 14.01.2026 · both effective 1 April 2026";

function isTerminalBonusEligible(policyClass: PolicyClass): boolean {
  return policyClass === "WLA" || policyClass === "EA" || policyClass === "CWLA" || policyClass === "YS" || policyClass === "CHILD";
}

export function estimateTerminalBonus(policyClass: PolicyClass, sumAssured: number, termYears: number): number {
  if (!isTerminalBonusEligible(policyClass) || termYears < TERMINAL_BONUS_MIN_TERM_YEARS || sumAssured <= 0) return 0;
  return Math.min(TERMINAL_BONUS_MAX, Math.round((TERMINAL_BONUS_PER_10K * sumAssured) / 10000));
}

export interface YearlyBonusRow {
  year: number;
  cumulativeBonus: number;
  runningValue: number;
}

export interface ReversionaryBonusEstimate {
  ratePerThousand: number;
  annualBonusAmount: number;
  totalBonusAtMaturity: number;
  terminalBonus: number;
  maturityEstimate: number;
  yearWise: YearlyBonusRow[];
}

/**
 * Planning estimate only — assumes today's declared rate holds for every
 * future policy year. Actual future bonus is re-declared by the Department
 * every financial year and can differ from this rate.
 */
export function estimateReversionaryBonus(
  family: InsuranceFamily,
  policyClass: PolicyClass,
  sumAssured: number,
  termYears: number,
): ReversionaryBonusEstimate | null {
  const rate = BONUS_RATES_FY2026_27[family]?.[policyClass];
  if (!rate || sumAssured <= 0 || termYears <= 0) return null;

  const annualBonusAmount = Math.round((rate * sumAssured) / 1000);
  const yearWise: YearlyBonusRow[] = Array.from({ length: Math.round(termYears) }, (_, i) => {
    const year = i + 1;
    const cumulativeBonus = annualBonusAmount * year;
    return { year, cumulativeBonus, runningValue: sumAssured + cumulativeBonus };
  });
  const totalBonusAtMaturity = annualBonusAmount * Math.round(termYears);
  const terminalBonus = estimateTerminalBonus(policyClass, sumAssured, termYears);

  return {
    ratePerThousand: rate,
    annualBonusAmount,
    totalBonusAtMaturity,
    terminalBonus,
    maturityEstimate: sumAssured + totalBonusAtMaturity + terminalBonus,
    yearWise,
  };
}

export const EA_MATURITY_AGES = [35, 40, 45, 50, 55, 58, 60] as const;
export type EaMaturityAge = (typeof EA_MATURITY_AGES)[number];

export interface EaPremiumCell {
  monthlyInitial: number;
  totalPremium: number;
}

/**
 * PLI Endowment Assurance premium reference, sum assured ₹1,00,000.
 * Source: PLI Premium & Bonus Table, revised 26.06.2022 (Ver 4), compiled
 * by Manu VR, DPM, Changanassery HO, against PLI Directorate bonus
 * notification F.No. 04-01/2019-LI dated 31.03.2020 (₹52/₹1,000 SA — the
 * same rate still declared for FY 2026-27, so the underlying bonus basis
 * is current; the premium figures themselves are the compiler's 2022
 * table and have not been independently re-verified since).
 * "monthlyInitial" is the first-year monthly premium (4.5% tax); renewal
 * years are billed at a lower monthly rate (2.25% tax), which is why
 * totalPremium is less than monthlyInitial × 12 × term.
 * Entry ages 37+ are not yet entered — see PREMIUM_TABLE_AVAILABLE_CODES.
 */
export const EA_PREMIUM_TABLE_SA_100000: Record<number, Partial<Record<EaMaturityAge, EaPremiumCell>>> = {
  19: { 35: { monthlyInitial: 538, totalPremium: 101244 }, 40: { monthlyInitial: 392, totalPremium: 96728 }, 45: { monthlyInitial: 308, totalPremium: 94191 }, 50: { monthlyInitial: 246, totalPremium: 89450 }, 55: { monthlyInitial: 204, totalPremium: 86188 }, 58: { monthlyInitial: 183, totalPremium: 83790 }, 60: { monthlyInitial: 183, totalPremium: 88085 } },
  20: { 35: { monthlyInitial: 559, totalPremium: 98611 }, 40: { monthlyInitial: 413, totalPremium: 97040 }, 45: { monthlyInitial: 329, totalPremium: 96711 }, 50: { monthlyInitial: 266, totalPremium: 93934 }, 55: { monthlyInitial: 204, totalPremium: 83795 }, 58: { monthlyInitial: 204, totalPremium: 90973 }, 60: { monthlyInitial: 183, totalPremium: 85937 } },
  21: { 35: { monthlyInitial: 601, totalPremium: 98929 }, 40: { monthlyInitial: 434, totalPremium: 96861 }, 45: { monthlyInitial: 329, totalPremium: 92846 }, 50: { monthlyInitial: 266, totalPremium: 90806 }, 55: { monthlyInitial: 225, totalPremium: 89752 }, 58: { monthlyInitial: 204, totalPremium: 88581 }, 60: { monthlyInitial: 183, totalPremium: 83790 } },
  22: { 35: { monthlyInitial: 664, totalPremium: 101460 }, 40: { monthlyInitial: 455, totalPremium: 96192 }, 45: { monthlyInitial: 350, totalPremium: 94631 }, 50: { monthlyInitial: 287, totalPremium: 94553 }, 55: { monthlyInitial: 225, totalPremium: 87114 }, 58: { monthlyInitial: 204, totalPremium: 86188 }, 60: { monthlyInitial: 204, totalPremium: 90973 } },
  23: { 35: { monthlyInitial: 726, totalPremium: 102519 }, 40: { monthlyInitial: 496, totalPremium: 99209 }, 45: { monthlyInitial: 371, totalPremium: 95925 }, 50: { monthlyInitial: 287, totalPremium: 91179 }, 55: { monthlyInitial: 246, totalPremium: 92334 }, 58: { monthlyInitial: 204, totalPremium: 83795 }, 60: { monthlyInitial: 204, totalPremium: 88581 } },
  24: { 35: { monthlyInitial: 789, totalPremium: 102106 }, 40: { monthlyInitial: 538, totalPremium: 101244 }, 45: { monthlyInitial: 392, totalPremium: 96728 }, 50: { monthlyInitial: 308, totalPremium: 94191 }, 55: { monthlyInitial: 246, totalPremium: 89450 }, 58: { monthlyInitial: 225, totalPremium: 89752 }, 60: { monthlyInitial: 204, totalPremium: 86188 } },
  25: { 35: { monthlyInitial: 873, totalPremium: 102680 }, 40: { monthlyInitial: 559, totalPremium: 98611 }, 45: { monthlyInitial: 413, totalPremium: 97040 }, 50: { monthlyInitial: 329, totalPremium: 96711 }, 55: { monthlyInitial: 266, totalPremium: 93934 }, 58: { monthlyInitial: 225, totalPremium: 87114 }, 60: { monthlyInitial: 225, totalPremium: 92390 } },
  26: { 35: { monthlyInitial: 977, totalPremium: 103505 }, 40: { monthlyInitial: 601, totalPremium: 98929 }, 45: { monthlyInitial: 434, totalPremium: 96861 }, 50: { monthlyInitial: 329, totalPremium: 92846 }, 55: { monthlyInitial: 266, totalPremium: 90806 }, 58: { monthlyInitial: 246, totalPremium: 92334 }, 60: { monthlyInitial: 225, totalPremium: 89752 } },
  27: { 35: { monthlyInitial: 1102, totalPremium: 103844 }, 40: { monthlyInitial: 664, totalPremium: 101460 }, 45: { monthlyInitial: 455, totalPremium: 96192 }, 50: { monthlyInitial: 350, totalPremium: 94631 }, 55: { monthlyInitial: 287, totalPremium: 94553 }, 58: { monthlyInitial: 246, totalPremium: 89450 }, 60: { monthlyInitial: 246, totalPremium: 95217 } },
  28: { 35: { monthlyInitial: 1270, totalPremium: 104684 }, 40: { monthlyInitial: 726, totalPremium: 102519 }, 45: { monthlyInitial: 496, totalPremium: 99209 }, 50: { monthlyInitial: 371, totalPremium: 95925 }, 55: { monthlyInitial: 287, totalPremium: 91179 }, 58: { monthlyInitial: 266, totalPremium: 93934 }, 60: { monthlyInitial: 246, totalPremium: 92334 } },
  29: { 35: { monthlyInitial: 1500, totalPremium: 106032 }, 40: { monthlyInitial: 789, totalPremium: 102106 }, 45: { monthlyInitial: 538, totalPremium: 101244 }, 50: { monthlyInitial: 392, totalPremium: 96728 }, 55: { monthlyInitial: 308, totalPremium: 94191 }, 58: { monthlyInitial: 266, totalPremium: 90806 }, 60: { monthlyInitial: 266, totalPremium: 97063 } },
  30: { 35: { monthlyInitial: 1792, totalPremium: 105678 }, 40: { monthlyInitial: 873, totalPremium: 102680 }, 45: { monthlyInitial: 580, totalPremium: 102298 }, 50: { monthlyInitial: 413, totalPremium: 97040 }, 55: { monthlyInitial: 329, totalPremium: 96711 }, 58: { monthlyInitial: 287, totalPremium: 94553 }, 60: { monthlyInitial: 266, totalPremium: 93934 } },
  31: { 40: { monthlyInitial: 977, totalPremium: 103505 }, 45: { monthlyInitial: 622, totalPremium: 102370 }, 50: { monthlyInitial: 434, totalPremium: 96861 }, 55: { monthlyInitial: 350, totalPremium: 98741 }, 58: { monthlyInitial: 308, totalPremium: 97810 }, 60: { monthlyInitial: 287, totalPremium: 97928 } },
  32: { 40: { monthlyInitial: 1102, totalPremium: 103844 }, 45: { monthlyInitial: 664, totalPremium: 101460 }, 50: { monthlyInitial: 475, totalPremium: 100614 }, 55: { monthlyInitial: 350, totalPremium: 94631 }, 58: { monthlyInitial: 308, totalPremium: 94191 }, 60: { monthlyInitial: 287, totalPremium: 94553 } },
  33: { 40: { monthlyInitial: 1270, totalPremium: 104684 }, 45: { monthlyInitial: 726, totalPremium: 102519 }, 50: { monthlyInitial: 496, totalPremium: 99209 }, 55: { monthlyInitial: 371, totalPremium: 95925 }, 58: { monthlyInitial: 329, totalPremium: 96711 }, 60: { monthlyInitial: 308, totalPremium: 97810 } },
  34: { 40: { monthlyInitial: 1500, totalPremium: 106032 }, 45: { monthlyInitial: 789, totalPremium: 102106 }, 50: { monthlyInitial: 538, totalPremium: 101244 }, 55: { monthlyInitial: 392, totalPremium: 96728 }, 58: { monthlyInitial: 350, totalPremium: 98741 }, 60: { monthlyInitial: 308, totalPremium: 94191 } },
  35: { 40: { monthlyInitial: 1792, totalPremium: 105678 }, 45: { monthlyInitial: 873, totalPremium: 102680 }, 50: { monthlyInitial: 580, totalPremium: 102298 }, 55: { monthlyInitial: 413, totalPremium: 97040 }, 58: { monthlyInitial: 371, totalPremium: 100280 }, 60: { monthlyInitial: 329, totalPremium: 96711 } },
  36: { 45: { monthlyInitial: 977, totalPremium: 103505 }, 50: { monthlyInitial: 622, totalPremium: 102370 }, 55: { monthlyInitial: 455, totalPremium: 101529 }, 58: { monthlyInitial: 392, totalPremium: 101329 }, 60: { monthlyInitial: 350, totalPremium: 98741 } },
};

/** Policy codes that currently have a real premium table wired in. Everything else still routes to "official quote required". */
export const PREMIUM_TABLE_AVAILABLE_CODES: string[] = ["pli-ea"];

export interface EaPlanOption {
  maturityAge: number;
  termYears: number;
  monthlyPremium: number;
  totalPremium: number;
  bonus: ReversionaryBonusEstimate;
}

/**
 * Age as of today from a DOB string (YYYY-MM-DD). Used to turn a customer's
 * date of birth into "age at entry" for the plan grid below.
 */
export function ageOnDate(dob: string, onDate?: string): number | null {
  if (!dob) return null;
  const birth = new Date(`${dob}T00:00:00`);
  const on = onDate ? new Date(`${onDate}T00:00:00`) : new Date();
  if (Number.isNaN(birth.getTime()) || Number.isNaN(on.getTime()) || on < birth) return null;

  let age = on.getFullYear() - birth.getFullYear();
  const monthDiff = on.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && on.getDate() < birth.getDate())) age -= 1;
  return age;
}

/**
 * The DOB-driven "plan grid": for a given entry age and sum assured, every
 * maturity age the reference table covers, each with scaled premium (from
 * the 2022 EA table) and a live maturity estimate (from the current FY
 * 2026-27 bonus rate). Returns [] outside the table's covered ages (19–36)
 * so the caller can fall back to the existing official-quote flow.
 */
export function eaPlanOptionsForEntryAge(entryAge: number, sumAssured: number): EaPlanOption[] {
  const row = EA_PREMIUM_TABLE_SA_100000[entryAge];
  if (!row || sumAssured <= 0) return [];

  const scale = sumAssured / 100000;
  return EA_MATURITY_AGES.filter((maturityAge) => row[maturityAge] !== undefined).map((maturityAge) => {
    const cell = row[maturityAge]!;
    const termYears = maturityAge - entryAge;
    const bonus = estimateReversionaryBonus("PLI", "EA", sumAssured, termYears)!;
    return {
      maturityAge,
      termYears,
      monthlyPremium: Math.round(cell.monthlyInitial * scale),
      totalPremium: Math.round(cell.totalPremium * scale),
      bonus,
    };
  });
}
