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

/**
 * Compact INR for tight infographic slots (donut centres, age rows,
 * chip badges): ₹85k · ₹10.4L · ₹1.2Cr. One decimal, trailing ".0" trimmed,
 * negative values keep their sign so gain/loss rows stay honest.
 */
export function formatInrCompact(value: number): string {
  const sign = value < 0 ? "-" : "";
  const abs = Math.abs(value);
  const oneDecimal = (n: number) => {
    const rounded = Math.round(n * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  };
  if (abs >= 10000000) return `${sign}₹${oneDecimal(abs / 10000000)}Cr`;
  if (abs >= 100000) return `${sign}₹${oneDecimal(abs / 100000)}L`;
  if (abs >= 1000) return `${sign}₹${oneDecimal(abs / 1000)}k`;
  return `${sign}₹${Math.round(abs)}`;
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

// ─────────────────────────────────────────────────────────────────────────
// DOB-DRIVEN SCHEME CHECKING SYSTEM
//
// Shared rules + an INDICATIVE premium estimate engine used by both the
// Business "Postal Insurance Intelligence" workspace and the Calculators
// hub so the two surfaces always agree.
//
// VERIFIED DATA (no invention):
// - Entry-age windows and SA ranges per policy (India Post product pages)
// - FY 2026-27 bonus rates (Gazette notifications, above)
// - PLI EA premium table, ages 19-36 (2022 reference table, above)
// - Money-back schedules per official AEA / Gram Priya structures
//
// ESTIMATE-ONLY DATA (clearly labelled in every UI):
// - Class premium factors approximate WLA / CWLA / AEA / YS / CHILD / PRIYA
//   premiums from the verified EA anchor
// - RPLI family factor approximates rural-pool pricing
// - Mode (frequency) rebates approximate published collection-cost rebates
// All indicative figures carry a tolerance band and the official-quote CTA.
// ─────────────────────────────────────────────────────────────────────────

export interface PolicyLimits {
  entryMin: number;
  entryMax: number;
  saMin: number;
  saMax: number;
  maturityAges?: readonly number[];
  terms?: readonly number[];
  /** WLA family: premiums stop at 60, cover and bonus run to 80. */
  premiumCeasingAge?: number;
  /** Children policies: eligibility is driven by the child's age. */
  childAgeBased?: boolean;
}

export const POSTAL_POLICY_LIMITS: Record<string, PolicyLimits> = {
  "PLI-WLA":    { entryMin: 19, entryMax: 55, saMin: 20000, saMax: 5000000, premiumCeasingAge: 60 },
  "PLI-EA":     { entryMin: 19, entryMax: 55, saMin: 20000, saMax: 5000000, maturityAges: [35, 40, 45, 50, 55, 58, 60] },
  "PLI-CWLA":   { entryMin: 19, entryMax: 50, saMin: 20000, saMax: 5000000, premiumCeasingAge: 60 },
  "PLI-AEA":    { entryMin: 19, entryMax: 45, saMin: 20000, saMax: 5000000, terms: [15, 20] }, // official: 40 for the 20-yr term, 45 for the 15-yr term — the ladder's entryAge+term≤60 cap reproduces this
  "PLI-YS":     { entryMin: 21, entryMax: 45, saMin: 20000, saMax: 5000000, maturityAges: [35, 40, 45, 50, 55, 58, 60] },
  "PLI-CHILD":  { entryMin: 5, entryMax: 20, saMin: 20000, saMax: 300000, terms: [10, 15, 20], childAgeBased: true },
  "RPLI-WLA":   { entryMin: 19, entryMax: 55, saMin: 10000, saMax: 1000000, premiumCeasingAge: 60 },
  "RPLI-EA":    { entryMin: 19, entryMax: 55, saMin: 10000, saMax: 1000000, maturityAges: [35, 40, 45, 50, 55, 58, 60] },
  "RPLI-CWLA":  { entryMin: 19, entryMax: 50, saMin: 10000, saMax: 1000000, premiumCeasingAge: 60 },
  "RPLI-AEA":   { entryMin: 19, entryMax: 45, saMin: 10000, saMax: 1000000, terms: [15, 20] },
  "RPLI-PRIYA": { entryMin: 18, entryMax: 45, saMin: 10000, saMax: 1000000, terms: [10] },
  "RPLI-CHILD": { entryMin: 5, entryMax: 20, saMin: 10000, saMax: 300000, terms: [10, 15, 20], childAgeBased: true },
};

export function policyLimitsKey(family: InsuranceFamily, policyClass: PolicyClass): string {
  return `${family}-${policyClass}`;
}

export function getPolicyLimits(family: InsuranceFamily, policyClass: PolicyClass): PolicyLimits | undefined {
  return POSTAL_POLICY_LIMITS[policyLimitsKey(family, policyClass)];
}

// ─── Smart eligibility verdicts ───────────────────────────────────────────

export type InsuranceFamilyFilter = InsuranceFamily | "ALL";

export interface EligibilityVerdict {
  key: string;
  family: InsuranceFamily;
  policyClass: PolicyClass;
  label: string;
  entryMin: number;
  entryMax: number;
  childAgeBased: boolean;
  /** null = no DOB entered yet; verdict is "needs DOB". */
  eligible: boolean | null;
  chip: string;
  reason: string;
  yearsToEligibility?: number;
  yearsPast?: number;
}

const POLICY_LABELS: Record<string, string> = {
  "PLI-WLA": "Suraksha — Whole Life Assurance",
  "PLI-EA": "Santosh — Endowment Assurance",
  "PLI-CWLA": "Suvidha — Convertible Whole Life",
  "PLI-AEA": "Sumangal — Anticipated Endowment",
  "PLI-YS": "Yugal Suraksha — Joint Life",
  "PLI-CHILD": "Children Policy",
  "RPLI-WLA": "Gram Suraksha — Whole Life",
  "RPLI-EA": "Gram Santosh — Endowment",
  "RPLI-CWLA": "Gram Suvidha — Convertible WLA",
  "RPLI-AEA": "Gram Sumangal — Anticipated Endowment",
  "RPLI-PRIYA": "Gram Priya — 10-Year Money Back",
  "RPLI-CHILD": "Gram Bal Jeevan Bima",
};

export function policyLabel(key: string): string {
  return POLICY_LABELS[key] ?? key;
}

/**
 * DOB → per-policy verdict with a human reason and a short chip.
 * Too young: "opens at 19 — 3 years to go". Too old: "closed at 40 —
 * 2 years past the window". Eligible: window confirmation.
 */
export function eligibilityVerdicts(family: InsuranceFamilyFilter, entryAge: number | null): EligibilityVerdict[] {
  const entries = Object.entries(POSTAL_POLICY_LIMITS)
    .filter(([key]) => family === "ALL" || key.startsWith(family === "PLI" ? "PLI-" : "RPLI-"));

  const verdicts: EligibilityVerdict[] = entries.map(([key, limits]) => {
    const [fam, cls] = key.split("-") as [InsuranceFamily, PolicyClass];
    const base: EligibilityVerdict = {
      key,
      family: fam,
      policyClass: cls,
      label: policyLabel(key),
      entryMin: limits.entryMin,
      entryMax: limits.entryMax,
      childAgeBased: !!limits.childAgeBased,
      eligible: null,
      chip: "Enter DOB",
      reason: limits.childAgeBased
        ? "Entry-age window is checked against the child's age (5 to 20 years)."
        : `Entry-age window: ${limits.entryMin} to ${limits.entryMax} years.`,
    };
    if (entryAge === null) return base;

    const who = limits.childAgeBased ? "child" : "customer";
    if (entryAge < limits.entryMin) {
      const yearsToEligibility = limits.entryMin - entryAge;
      return {
        ...base,
        eligible: false,
        chip: `Opens in ${yearsToEligibility}y`,
        reason: `Entry window opens at age ${limits.entryMin} — the ${who} is ${yearsToEligibility} year${yearsToEligibility > 1 ? "s" : ""} away from it.`,
        yearsToEligibility,
      };
    }
    if (entryAge > limits.entryMax) {
      const yearsPast = entryAge - limits.entryMax;
      return {
        ...base,
        eligible: false,
        chip: `${yearsPast}y past limit`,
        reason: `Entry window closed at age ${limits.entryMax} — the ${who} is ${yearsPast} year${yearsPast > 1 ? "s" : ""} past it.`,
        yearsPast,
      };
    }
    return {
      ...base,
      eligible: true,
      chip: "Eligible now",
      reason: `${who === "child" ? "Child's age" : "Age"} ${entryAge} is inside the ${limits.entryMin}–${limits.entryMax} entry window.`,
    };
  });

  return verdicts;
}

/**
 * For an ineligible policy, the best same-family alternative: the eligible
 * policy with the longest remaining entry runway (most future-proof advice).
 */
export function bestAlternativeFor(verdict: EligibilityVerdict, all: EligibilityVerdict[]): EligibilityVerdict | null {
  const eligible = all.filter((v) => v.family === verdict.family && v.eligible === true);
  if (eligible.length === 0) return null;
  return eligible.reduce((best, v) => (v.entryMax > best.entryMax ? v : best), eligible[0]);
}

// ─── Indicative premium estimate engine ───────────────────────────────────

export const INDICATIVE_TOLERANCE_PERCENT = 15;
export const INDICATIVE_TOLERANCE_PERCENT_CHILD = 20;
export const INDICATIVE_DISCLOSURE =
  "Indicative estimate only — derived from the verified PLI Endowment reference table (2022) with class, family and mode adjustments. It is not an official premium. Get the exact figure from the official PLI/RPLI quote or a Head Post Office PLI counter.";

/**
 * Class multipliers — how each policy class prices relative to the EA anchor
 * for the same entry age and equivalent term:
 * - WLA / CWLA: SA is paid at 80 (not at a chosen maturity), and premiums
 *   cease at 60 → structurally cheaper (≈ 0.72).
 * - AEA: survival benefits are paid before maturity, so the same term costs
 *   more (≈ 1.15).
 * - YS: two lives under one endowment (≈ 1.10).
 * - CHILD: child-age rates are favourable (≈ 0.95).
 * - PRIYA: very short 10-year money-back (≈ 1.12).
 */
const CLASS_PREMIUM_FACTORS: Record<PolicyClass, number> = {
  WLA: 0.72, EA: 1.0, CWLA: 0.72, AEA: 1.15, YS: 1.10, CHILD: 0.95, PRIYA: 1.12,
};

/** RPLI pool pricing relative to PLI for the same class and term (indicative). */
const RPLI_FAMILY_FACTOR = 1.08;

/** Mode rebates: total annual outlay relative to 12 × monthly premium. */
export const MODE_REBATE_FACTORS: Record<PremiumFrequency, number> = {
  Monthly: 1.0,
  Quarterly: 0.99,
  "Half-yearly": 0.985,
  Annual: 0.98,
};

/** First-year premiums carry 4.5% tax vs 2.25% for renewals — blended average. */
const FIRST_YEAR_TAX_BLEND = 0.965;

export function paymentsPerYear(frequency: PremiumFrequency): number {
  return frequency === "Monthly" ? 12 : frequency === "Quarterly" ? 4 : frequency === "Half-yearly" ? 2 : 1;
}

/**
 * EA anchor premium (₹/month per ₹1,00,000 SA) for any (entryAge, maturityAge).
 * - Exact cell inside the table where it exists.
 * - Maturity ages between columns (e.g. 51) interpolate between neighbours.
 * - Entry ages above 36 / below 19 extrapolate along the age axis using the
 *   per-column end slope; short-term cells missing at older entry ages (term
 *   < 10y not offered) continue the same slope past the last offered row.
 * - Hard clamps keep extrapolations sane.
 */
export function eaAnchorMonthlyPremium(entryAge: number, maturityAge: number): number | null {
  const maturities = [...EA_MATURITY_AGES];
  const mLo = maturities[0];
  const mHi = maturities[maturities.length - 1];
  const clampedM = Math.max(mLo, Math.min(mHi, maturityAge));

  const col = (age: number, maturity: number): number | null => {
    const row = EA_PREMIUM_TABLE_SA_100000[age];
    const cell = row?.[maturity as EaMaturityAge];
    return cell ? cell.monthlyInitial : null;
  };

  const ages = Object.keys(EA_PREMIUM_TABLE_SA_100000).map(Number).sort((a, b) => a - b);
  const minAge = ages[0];
  const maxAge = ages[ages.length - 1];

  /** Value of one maturity column at any entry age: exact cell, or slope extrapolation. */
  const columnAt = (maturity: number, age: number): number | null => {
    const exact = col(age, maturity);
    if (exact !== null) return exact;

    // Rows that actually carry this column (columns stop at short terms).
    const rowsWith = ages.filter((a) => col(a, maturity) !== null);
    if (rowsWith.length === 0) return null;

    const slope = (a: number, b: number): number | null => {
      const va = col(a, maturity);
      const vb = col(b, maturity);
      return va !== null && vb !== null && vb > va ? vb - va : null;
    };

    if (age > rowsWith[rowsWith.length - 1]) {
      // Beyond the last offered row (older age, or extrapolating past 36).
      const lastAge = rowsWith[rowsWith.length - 1];
      const prevAge = rowsWith[rowsWith.length - 2] ?? lastAge - 1;
      const edge = col(lastAge, maturity);
      if (edge === null) return null;
      const s = slope(prevAge, lastAge) ?? 18;
      return Math.min(2600, edge + s * (age - lastAge));
    }
    if (age < rowsWith[0]) {
      // Younger than the first row (children policies).
      const firstAge = rowsWith[0];
      const nextAge = rowsWith[1] ?? firstAge + 1;
      const edge = col(firstAge, maturity);
      if (edge === null) return null;
      const s = slope(firstAge, nextAge) ?? 18;
      return Math.max(30, edge - s * (firstAge - age));
    }
    return null; // hole between rows with no slope context — fall through
  };

  // Neighbouring maturity columns around the (clamped) requested maturity.
  const lo = maturities.filter((m) => m <= clampedM).pop();
  const hi = maturities.find((m) => m >= clampedM);
  if (lo === undefined || hi === undefined) return null;

  const a = lo === hi ? columnAt(lo, entryAge) : columnAt(lo, entryAge);
  const b = columnAt(hi, entryAge);
  if (a === null && b === null) return null;
  if (a === null) return b;
  if (b === null) return a;
  if (lo === hi) return Math.max(30, Math.min(a, 2600));

  const t = (clampedM - lo) / (hi - lo);
  const value = a + (b - a) * t;
  return Math.max(30, Math.min(value, 2600));
}

export interface IndicativePremiumInput {
  family: InsuranceFamily;
  policyClass: PolicyClass;
  entryAge: number;
  sumAssured: number;
  frequency?: PremiumFrequency;
  /** EA/YS: chosen maturity age. */
  maturityAge?: number;
  /** AEA/PRIYA/CHILD: chosen term. */
  termYears?: number;
}

export interface IndicativePremium {
  monthlyPremium: number;
  frequency: PremiumFrequency;
  billedPerPeriod: number;
  annualOutlay: number;
  /** Years premiums are actually billed (WLA stops at 60). */
  premiumTermYears: number;
  totalOutlay: number;
  tolerancePercent: number;
  band: { low: number; high: number };
  /** true when the figure comes straight from the verified EA table. */
  fromReferenceTable: boolean;
  methodNote: string;
}

/**
 * Indicative premium for ANY of the 12 PLI/RPLI policy classes.
 * PLI EA inside the table's ages/maturities uses the exact verified figures;
 * everything else is the EA anchor × documented adjustment factors.
 */
export function estimateIndicativePremium(input: IndicativePremiumInput): IndicativePremium | null {
  const { family, policyClass, entryAge, sumAssured } = input;
  const frequency = input.frequency ?? "Monthly";
  const limits = getPolicyLimits(family, policyClass);
  if (!limits || sumAssured <= 0 || entryAge < 0) return null;

  const scale = sumAssured / 100000;

  // Resolve the premium-billing term and the anchor maturity age.
  let premiumTermYears: number;
  let anchorMaturity: number;
  let fromReferenceTable = false;
  let methodNote: string;

  if (policyClass === "WLA" || policyClass === "CWLA") {
    premiumTermYears = Math.max(5, (limits.premiumCeasingAge ?? 60) - entryAge);
    anchorMaturity = 60;
    methodNote =
      policyClass === "CWLA"
        ? "Anchored to the EA table at premium-ceasing age 60 with the whole-life class factor; premium rises to the Endowment rate if converted after 5–6 years."
        : "Anchored to the EA table at premium-ceasing age 60 with the whole-life class factor (SA pays at 80, premiums stop at 60).";
  } else if (policyClass === "EA" || policyClass === "YS") {
    const maturityAge = input.maturityAge ?? limits.maturityAges?.[Math.floor((limits.maturityAges?.length ?? 0) / 2)] ?? 60;
    premiumTermYears = Math.max(5, maturityAge - entryAge);
    anchorMaturity = maturityAge;
    methodNote = policyClass === "YS"
      ? "EA anchor for the same maturity age with the joint-life (two-lives) class factor."
      : "Scaled directly from the verified PLI Endowment reference table (Ver 4, 26.06.2022).";
    if (family === "PLI" && policyClass === "EA") {
      const cell = EA_PREMIUM_TABLE_SA_100000[entryAge]?.[maturityAge as EaMaturityAge];
      if (cell) fromReferenceTable = true;
    }
  } else if (policyClass === "AEA" || policyClass === "PRIYA") {
    const term = input.termYears ?? limits.terms?.[0] ?? 15;
    premiumTermYears = term;
    anchorMaturity = entryAge + term;
    methodNote = `EA anchor for an equivalent ${term}-year term with the money-back class factor (survival benefits paid before maturity).`;
  } else {
    // CHILD
    const term = input.termYears ?? 15;
    premiumTermYears = term;
    anchorMaturity = 35;
    methodNote = "EA young-age anchor with the child-policy class factor; child premiums are favourable and the term is indicative.";
  }

  const anchor = eaAnchorMonthlyPremium(
    policyClass === "CHILD" ? Math.min(entryAge, 19) : entryAge,
    anchorMaturity,
  );
  if (anchor === null) return null;

  const ages = Object.keys(EA_PREMIUM_TABLE_SA_100000).map(Number);
  const extrapolated = entryAge < Math.min(...ages) || entryAge > Math.max(...ages);

  const classFactor = CLASS_PREMIUM_FACTORS[policyClass];
  const familyFactor = family === "RPLI" ? RPLI_FAMILY_FACTOR : 1;
  const childDiscount = policyClass === "CHILD" ? Math.pow(0.97, Math.max(0, 19 - entryAge)) : 1;

  let monthlyPremium: number;
  let totalOutlay: number;

  if (fromReferenceTable) {
    const cell = EA_PREMIUM_TABLE_SA_100000[entryAge]![anchorMaturity as EaMaturityAge]!;
    monthlyPremium = Math.round(cell.monthlyInitial * scale);
    totalOutlay = Math.round(cell.totalPremium * scale);
  } else {
    monthlyPremium = Math.round(anchor * scale * classFactor * familyFactor * childDiscount);
    totalOutlay = Math.round(monthlyPremium * 12 * premiumTermYears * FIRST_YEAR_TAX_BLEND);
  }

  const rebate = MODE_REBATE_FACTORS[frequency];
  const annualOutlay = Math.round(monthlyPremium * 12 * rebate);
  const billedPerPeriod =
    frequency === "Monthly" ? monthlyPremium
    : frequency === "Quarterly" ? Math.round(monthlyPremium * 3 * rebate)
    : frequency === "Half-yearly" ? Math.round(monthlyPremium * 6 * rebate)
    : Math.round(monthlyPremium * 12 * rebate);
  const adjustedTotalOutlay = fromReferenceTable ? totalOutlay : Math.round(totalOutlay * rebate);

  const tolerancePercent =
    fromReferenceTable ? 10
    : policyClass === "CHILD" || extrapolated ? INDICATIVE_TOLERANCE_PERCENT_CHILD
    : INDICATIVE_TOLERANCE_PERCENT;

  return {
    monthlyPremium,
    frequency,
    billedPerPeriod,
    annualOutlay,
    premiumTermYears,
    totalOutlay: adjustedTotalOutlay,
    tolerancePercent,
    band: {
      low: Math.round(monthlyPremium * (1 - tolerancePercent / 100)),
      high: Math.round(monthlyPremium * (1 + tolerancePercent / 100)),
    },
    fromReferenceTable,
    methodNote,
  };
}

// ─── Money-back schedules (official structures) ───────────────────────────

export interface MoneyBackMilestone {
  year: number;
  pct: number;
  isMaturity: boolean;
}

/**
 * Official survival-benefit schedules (PLI & RPLI customer-portal documents):
 * AEA 15-year: 20% at 6/9/12 + 40% with bonus at maturity.
 * AEA 20-year: 20% at 8/12/16 + 40% with bonus at maturity.
 */
export function aeaMoneyBackSchedule(termYears: number): MoneyBackMilestone[] {
  if (termYears === 20) {
    return [8, 12, 16].map((year) => ({ year, pct: 20, isMaturity: false })).concat({ year: 20, pct: 40, isMaturity: true });
  }
  return [6, 9, 12].map((year) => ({ year, pct: 20, isMaturity: false })).concat({ year: 15, pct: 40, isMaturity: true });
}

/** Gram Priya: 20% at 4 and 7, 60% + bonus at 10. */
export function priyaMoneyBackSchedule(): MoneyBackMilestone[] {
  return [
    { year: 4, pct: 20, isMaturity: false },
    { year: 7, pct: 20, isMaturity: false },
    { year: 10, pct: 60, isMaturity: true },
  ];
}

// ─── Maturity ladder ──────────────────────────────────────────────────────

export interface MaturityLadderRow {
  label: string;
  maturityAge: number;
  /** Years cover runs (to maturity, or 80 for whole life). */
  termYears: number;
  /** Years premiums are billed. */
  premiumTermYears: number;
  premium: IndicativePremium;
  bonusEstimate: ReversionaryBonusEstimate;
  moneyBack?: MoneyBackMilestone[];
  premiumCeasingAge?: number;
}

export interface MaturityLadderInput {
  family: InsuranceFamily;
  policyClass: PolicyClass;
  entryAge: number;
  sumAssured: number;
  frequency?: PremiumFrequency;
}

/**
 * Every achievable maturity option for the given DOB-derived entry age,
 * one row per maturity age (EA/YS), term (AEA/PRIYA/CHILD) or the single
 * age-80 whole-life row (WLA/CWLA).
 */
export function maturityLadderRows(input: MaturityLadderInput): MaturityLadderRow[] {
  const { family, policyClass, entryAge, sumAssured } = input;
  const frequency = input.frequency ?? "Monthly";
  const limits = getPolicyLimits(family, policyClass);
  if (!limits || sumAssured <= 0) return [];

  const rows: MaturityLadderRow[] = [];

  if (policyClass === "WLA" || policyClass === "CWLA") {
    const bonus = estimateReversionaryBonus(family, policyClass, sumAssured, 80 - entryAge);
    const premium = estimateIndicativePremium({ family, policyClass, entryAge, sumAssured, frequency });
    if (bonus && premium) {
      rows.push({
        label: "Cover to age 80",
        maturityAge: 80,
        termYears: 80 - entryAge,
        premiumTermYears: premium.premiumTermYears,
        premium,
        bonusEstimate: bonus,
        premiumCeasingAge: 60,
      });
    }
    return rows;
  }

  if (policyClass === "AEA" || policyClass === "PRIYA") {
    for (const term of limits.terms ?? []) {
      // Money-back maturities are capped at age 60 like endowment maturities —
      // a 20-year term is only offered while entryAge + 20 ≤ 60.
      if (entryAge + term > 60) continue;
      const bonus = estimateReversionaryBonus(family, policyClass, sumAssured, term);
      const premium = estimateIndicativePremium({ family, policyClass, entryAge, sumAssured, frequency, termYears: term });
      if (bonus && premium) {
        rows.push({
          label: `${term}-year money back`,
          maturityAge: entryAge + term,
          termYears: term,
          premiumTermYears: term,
          premium,
          bonusEstimate: bonus,
          moneyBack: policyClass === "PRIYA" ? priyaMoneyBackSchedule() : aeaMoneyBackSchedule(term),
        });
      }
    }
    return rows;
  }

  if (policyClass === "CHILD") {
    // Children-policy premiums are driven by the child's age; the term is
    // chosen at underwriting (10–20 yrs). One indicative row avoids implying
    // a term-specific premium that the anchor cannot honestly distinguish.
    const term = 15;
    const bonus = estimateReversionaryBonus(family, policyClass, sumAssured, term);
    const premium = estimateIndicativePremium({ family, policyClass, entryAge, sumAssured, frequency, termYears: term });
    if (bonus && premium) {
      rows.push({
        label: "Child endowment (indicative 15-year term)",
        maturityAge: entryAge + term,
        termYears: term,
        premiumTermYears: term,
        premium,
        bonusEstimate: bonus,
      });
    }
    return rows;
  }

  // EA / YS — one row per achievable maturity age.
  for (const maturityAge of limits.maturityAges ?? []) {
    const termYears = maturityAge - entryAge;
    if (termYears < 5) continue;
    const bonus = estimateReversionaryBonus(family, policyClass, sumAssured, termYears);
    const premium = estimateIndicativePremium({ family, policyClass, entryAge, sumAssured, frequency, maturityAge });
    if (bonus && premium) {
      rows.push({
        label: `Mature at ${maturityAge}`,
        maturityAge,
        termYears,
        premiumTermYears: premium.premiumTermYears,
        premium,
        bonusEstimate: bonus,
      });
    }
  }
  return rows;
}

// ─── Comparison matrix ────────────────────────────────────────────────────

export interface SchemeComparisonRow {
  key: string;
  family: InsuranceFamily;
  policyClass: PolicyClass;
  label: string;
  verdict: EligibilityVerdict;
  entryWindow: string;
  bonusRate: number;
  /** Best indicative monthly premium across the ladder (null if none). */
  startingMonthlyPremium: number | null;
  startingPremiumIsReference: boolean;
  /** Best maturity estimate across the ladder at the given SA. */
  bestMaturity: { value: number; atAge: number; termYears: number } | null;
  loanAfterYrs: number | null;
  surrenderAfterYrs: number | null;
  moneyBack: boolean;
}

export function schemeComparisonRows(
  family: InsuranceFamily,
  entryAge: number | null,
  sumAssured: number,
  frequency?: PremiumFrequency,
): SchemeComparisonRow[] {
  const verdicts = eligibilityVerdicts(family, entryAge);
  return verdicts.map((verdict) => {
    const rows = entryAge !== null && verdict.eligible === true
      ? maturityLadderRows({ family: verdict.family, policyClass: verdict.policyClass, entryAge, sumAssured, frequency })
      : [];
    const bestPremium = rows.length > 0
      ? rows.reduce((min, r) => (r.premium.monthlyPremium < min.premium.monthlyPremium ? r : min), rows[0])
      : null;
    const bestMaturityRow = rows.length > 0
      ? rows.reduce((max, r) => (r.bonusEstimate.maturityEstimate > max.bonusEstimate.maturityEstimate ? r : max), rows[0])
      : null;
    return {
      key: verdict.key,
      family: verdict.family,
      policyClass: verdict.policyClass,
      label: verdict.label,
      verdict,
      entryWindow: `${verdict.entryMin}–${verdict.entryMax}`,
      bonusRate: BONUS_RATES_FY2026_27[verdict.family]?.[verdict.policyClass] ?? 0,
      startingMonthlyPremium: bestPremium ? bestPremium.premium.monthlyPremium : null,
      startingPremiumIsReference: bestPremium?.premium.fromReferenceTable ?? false,
      bestMaturity: bestMaturityRow
        ? { value: bestMaturityRow.bonusEstimate.maturityEstimate, atAge: bestMaturityRow.maturityAge, termYears: bestMaturityRow.termYears }
        : null,
      loanAfterYrs: loanMinimumMonths(verdict.policyClass) !== null ? (loanMinimumMonths(verdict.policyClass) as number) / 12 : null,
      surrenderAfterYrs: isSurrenderPolicyClass(verdict.policyClass) ? 3 : null,
      moneyBack: verdict.policyClass === "AEA" || verdict.policyClass === "PRIYA",
    };
  });
}
