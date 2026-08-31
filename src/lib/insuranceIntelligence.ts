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
