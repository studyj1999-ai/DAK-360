/**
 * DAK 360 — Claim Intelligence Data Store
 * Claim procedures for 8 product types: PLI, RPLI, NSC, KVP, SB, RD, TD, MIS
 * Each product has 4 claim types: Maturity, Death, Premature Closure, Surrender (insurance only)
 */

export type ClaimProductCode = "PLI" | "RPLI" | "NSC" | "KVP" | "SB" | "RD" | "TD" | "MIS";
export type ClaimType = "maturity" | "death" | "premature" | "surrender";

export interface ClaimDocument {
  name: string;
  required: boolean;
  notes?: string;
}

export interface ClaimStep {
  step: number;
  title: string;
  description: string;
  duration: string;
  responsible: string;
}

export interface ClaimForm {
  formNumber: string;
  formName: string;
  purpose: string;
  where: string;
}

export interface EligibilityRule {
  field: string;
  label: string;
  type: "number" | "date" | "select" | "checkbox";
  options?: string[];
  placeholder?: string;
  validation: (value: any, allValues: Record<string, any>) => { valid: boolean; message: string };
}

export interface ClaimProcedure {
  productCode: ClaimProductCode;
  productName: string;
  productIcon: string;
  claimType: ClaimType;
  claimTypeLabel: string;
  description: string;
  documents: ClaimDocument[];
  process: ClaimStep[];
  timeline: string;
  forms: ClaimForm[];
  relatedCirculars: { circularNo: string; title: string }[];
  eligibilityRules: EligibilityRule[];
  fees?: string;
  notes?: string[];
}

// ============================================================================
// CLAIM PROCEDURES (8 products × 3-4 claim types = 28 procedures)
// ============================================================================

export const claimProcedures: ClaimProcedure[] = [
  // ─── SAVINGS BANK (SB) ─────────────────────────────────────────────
  {
    productCode: "SB",
    productName: "Savings Account",
    productIcon: "🏦",
    claimType: "maturity",
    claimTypeLabel: "Account Closure",
    description: "Close a Post Office Savings Bank account and withdraw the full balance.",
    documents: [
      { name: "SB Passbook", required: true, notes: "Original passbook" },
      { name: "Account Closure Form (SB-7A)", required: true },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true },
      { name: "Withdrawal slip (SB-7)", required: true },
    ],
    process: [
      { step: 1, title: "Visit post office", description: "Account holder visits the post office where the account is held with passbook and KYC documents.", duration: "Same day", responsible: "Account holder" },
      { step: 2, title: "Submit closure form", description: "Submit SB-7A closure form along with passbook and withdrawal slip.", duration: "15 minutes", responsible: "Account holder + Counter PA" },
      { step: 3, title: "Verification", description: "Counter official verifies account details, balance, and KYC in CBS system.", duration: "10 minutes", responsible: "Counter PA" },
      { step: 4, title: "Payment", description: "Balance paid in cash (up to ₹20,000) or cheque/NEFT (above ₹20,000). Passbook retained and cancelled.", duration: "Immediate", responsible: "Counter PA" },
    ],
    timeline: "Same day (immediate closure and payment)",
    forms: [
      { formNumber: "SB-7A", formName: "Account Closure Form", purpose: "Request closure of SB account", where: "Available at all post offices" },
      { formNumber: "SB-7", formName: "Withdrawal Slip", purpose: "Withdraw balance amount", where: "Available at all post offices" },
    ],
    relatedCirculars: [
      { circularNo: "SB Order 09/2026", title: "Interest rate revision Q1 FY27" },
    ],
    eligibilityRules: [
      { field: "accountOpenDate", label: "Account Opening Date", type: "date", placeholder: "DD/MM/YYYY", validation: (v) => v ? { valid: true, message: "Account can be closed anytime" } : { valid: false, message: "Please enter account opening date" } },
      { field: "balance", label: "Current Balance (₹)", type: "number", placeholder: "5000", validation: (v) => v >= 0 ? { valid: true, message: "Balance is valid" } : { valid: false, message: "Invalid balance" } },
    ],
    notes: [
      "If balance is above ₹20,000, payment is made by cheque or NEFT only",
      "Dormant accounts (3+ years inactive) require revival before closure",
      "Nominee can claim with death certificate if account holder is deceased",
    ],
  },
  {
    productCode: "SB",
    productName: "Savings Account",
    productIcon: "🏦",
    claimType: "death",
    claimTypeLabel: "Death Claim",
    description: "Claim the balance of a deceased account holder's SB account by the nominee or legal heir.",
    documents: [
      { name: "Death certificate of account holder", required: true, notes: "Original or certified copy" },
      { name: "SB Passbook", required: true },
      { name: "Claim Form (Form B - Nominee Claim)", required: true },
      { name: "Nominee's Aadhaar Card", required: true },
      { name: "Nominee's PAN Card", required: true },
      { name: "Nominee's photograph", required: true },
      { name: "Succession certificate (if no nominee)", required: false, notes: "Required if no nomination registered" },
      { name: "Legal heir certificate (if no nominee)", required: false, notes: "Alternative to succession certificate" },
    ],
    process: [
      { step: 1, title: "Obtain death certificate", description: "Nominee obtains death certificate from local municipal authority.", duration: "1-7 days", responsible: "Nominee" },
      { step: 2, title: "Visit post office", description: "Nominee visits the post office where the account is held with death certificate, passbook, and KYC.", duration: "Same day", responsible: "Nominee" },
      { step: 3, title: "Submit Form B", description: "Submit nominee claim form (Form B) with death certificate and KYC documents.", duration: "30 minutes", responsible: "Nominee + Counter PA" },
      { step: 4, title: "Verification", description: "Post office verifies nomination details, death certificate, and account status in CBS.", duration: "1-2 hours", responsible: "Counter PA + SPM" },
      { step: 5, title: "Payment", description: "Balance paid to nominee via cheque/NEFT. If no nominee, legal heir succession certificate required.", duration: "Same day (if nominee) / 30+ days (if no nominee)", responsible: "SPM" },
    ],
    timeline: "Same day (with nominee) · 30-90 days (without nominee, via succession certificate)",
    forms: [
      { formNumber: "Form B", formName: "Nominee Claim Form", purpose: "Claim balance by nominee on death of account holder", where: "Available at all post offices" },
      { formNumber: "SB-7A", formName: "Closure Form", purpose: "Close the deceased's account", where: "Available at all post offices" },
    ],
    relatedCirculars: [
      { circularNo: "SB Order 09/2026", title: "Interest rate revision Q1 FY27" },
    ],
    eligibilityRules: [
      { field: "hasNominee", label: "Is there a registered nominee?", type: "checkbox", validation: (v) => v ? { valid: true, message: "Nominee claim — fast track (same day)" } : { valid: true, message: "No nominee — succession certificate required (30-90 days)" } },
      { field: "deathCertificate", label: "Death certificate available?", type: "checkbox", validation: (v) => v ? { valid: true, message: "Death certificate is mandatory" } : { valid: false, message: "Death certificate is required to proceed" } },
    ],
    notes: [
      "If nomination is registered, claim is settled same day",
      "If no nomination, legal heir must produce succession certificate from court",
      "Interest up to date of death is paid at SB rate",
      "If multiple nominees, each must submit separate claim or joint claim",
    ],
  },

  // ─── RD ────────────────────────────────────────────────────────────
  {
    productCode: "RD",
    productName: "Recurring Deposit",
    productIcon: "📅",
    claimType: "maturity",
    claimTypeLabel: "Maturity Claim",
    description: "Claim the maturity amount of a 5-year Recurring Deposit on completion of tenure.",
    documents: [
      { name: "RD Passbook", required: true, notes: "Original passbook" },
      { name: "SB Passbook (linked account)", required: true, notes: "For credit of maturity amount" },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true },
      { name: "RD maturity discharge form", required: true },
    ],
    process: [
      { step: 1, title: "Visit post office on/after maturity", description: "Account holder visits the post office where RD was opened, on or after the maturity date.", duration: "Same day", responsible: "Account holder" },
      { step: 2, title: "Submit passbook + discharge", description: "Submit RD passbook and signed discharge form. No separate claim form needed if SB-linked.", duration: "15 minutes", responsible: "Account holder + Counter PA" },
      { step: 3, title: "Verification", description: "Counter PA verifies RD maturity date, total deposits, and interest in CBS.", duration: "10 minutes", responsible: "Counter PA" },
      { step: 4, title: "Auto-credit to SB", description: "Maturity amount (deposits + compounded interest) auto-credited to linked SB account.", duration: "Immediate", responsible: "CBS system" },
    ],
    timeline: "Same day (auto-credit to linked SB account)",
    forms: [
      { formNumber: "RD Discharge", formName: "RD Maturity Discharge Form", purpose: "Discharge the RD on maturity", where: "Available at post office" },
    ],
    relatedCirculars: [
      { circularNo: "SB Order 09/2026", title: "Interest rate revision Q1 FY27" },
    ],
    eligibilityRules: [
      { field: "accountOpenDate", label: "RD Opening Date", type: "date", placeholder: "DD/MM/YYYY", validation: (v) => v ? { valid: true, message: "Maturity date = opening date + 5 years" } : { valid: false, message: "Please enter RD opening date" } },
      { field: "maturityDate", label: "Maturity Date", type: "date", placeholder: "DD/MM/YYYY", validation: (v, all) => {
        if (!v) return { valid: false, message: "Please enter maturity date" };
        const today = new Date();
        const maturity = new Date(v);
        if (maturity > today) return { valid: false, message: "RD has not matured yet — premature closure required" };
        return { valid: true, message: "RD has matured — eligible for maturity claim" };
      } },
    ],
    notes: [
      "Maturity amount auto-credits to linked SB — no need to claim separately if SB active",
      "If SB is dormant, revive SB first before RD maturity credit",
      "Interest compounds quarterly for the full 5-year period",
    ],
  },
  {
    productCode: "RD",
    productName: "Recurring Deposit",
    productIcon: "📅",
    claimType: "premature",
    claimTypeLabel: "Premature Closure",
    description: "Close an RD before the 5-year maturity period.",
    documents: [
      { name: "RD Passbook", required: true },
      { name: "SB Passbook (linked account)", required: true },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true },
      { name: "Premature closure request form", required: true },
      { name: "Reason for premature closure", required: true, notes: "Written statement of reason" },
    ],
    process: [
      { step: 1, title: "Visit post office", description: "Account holder visits with RD passbook, SB passbook, and KYC.", duration: "Same day", responsible: "Account holder" },
      { step: 2, title: "Submit closure request", description: "Submit premature closure form with reason for early closure.", duration: "15 minutes", responsible: "Account holder" },
      { step: 3, title: "Eligibility check", description: "PA checks: RD must be at least 3 years old. If < 3 years, closure not allowed (except death).", duration: "10 minutes", responsible: "Counter PA" },
      { step: 4, title: "Interest recalculation", description: "Interest recalculated at SB rate (4%) for the entire period — not RD rate.", duration: "CBS automatic", responsible: "CBS system" },
      { step: 5, title: "Payment", description: "Principal + SB-rate interest credited to linked SB account.", duration: "Immediate", responsible: "Counter PA" },
    ],
    timeline: "Same day (if RD > 3 years old)",
    forms: [
      { formNumber: "RD Premature", formName: "RD Premature Closure Form", purpose: "Request early closure of RD", where: "Available at post office" },
    ],
    relatedCirculars: [],
    eligibilityRules: [
      { field: "accountOpenDate", label: "RD Opening Date", type: "date", placeholder: "DD/MM/YYYY", validation: (v) => {
        if (!v) return { valid: false, message: "Please enter RD opening date" };
        const open = new Date(v);
        const threeYearsAgo = new Date();
        threeYearsAgo.setFullYear(threeYearsAgo.getFullYear() - 3);
        if (open > threeYearsAgo) return { valid: false, message: "RD must be at least 3 years old for premature closure" };
        return { valid: true, message: "RD is 3+ years old — eligible for premature closure (interest at SB rate)" };
      } },
    ],
    notes: [
      "RD must be at least 3 years old for premature closure",
      "Interest is paid at SB rate (4%) for the ENTIRE period, not RD rate",
      "No penalty fee, but significant interest loss compared to maturity",
      "Exception: premature closure allowed before 3 years only on death of account holder",
    ],
  },

  // ─── TD ────────────────────────────────────────────────────────────
  {
    productCode: "TD",
    productName: "Time Deposit",
    productIcon: "📆",
    claimType: "maturity",
    claimTypeLabel: "Maturity Claim",
    description: "Claim the maturity amount of a Time Deposit (1/2/3/5 year) on completion of tenure.",
    documents: [
      { name: "TD Certificate", required: true, notes: "Original certificate" },
      { name: "SB Passbook (linked account)", required: true },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true },
      { name: "TD discharge on certificate back", required: true },
    ],
    process: [
      { step: 1, title: "Visit post office", description: "Account holder visits the post office where TD was purchased, on/after maturity.", duration: "Same day", responsible: "Account holder" },
      { step: 2, title: "Submit TD certificate", description: "Submit original TD certificate with signed discharge on the reverse.", duration: "15 minutes", responsible: "Account holder + Counter PA" },
      { step: 3, title: "Verification", description: "PA verifies TD certificate number, maturity date, and amount in CBS.", duration: "10 minutes", responsible: "Counter PA" },
      { step: 4, title: "Credit to SB", description: "Maturity amount (principal + compounded quarterly interest) credited to linked SB.", duration: "Immediate", responsible: "CBS system" },
    ],
    timeline: "Same day",
    forms: [
      { formNumber: "TD Discharge", formName: "Discharge on TD Certificate", purpose: "Discharge the TD on maturity (signed on reverse of certificate)", where: "On the certificate itself" },
    ],
    relatedCirculars: [
      { circularNo: "SB Order 09/2026", title: "Interest rate revision Q1 FY27" },
    ],
    eligibilityRules: [
      { field: "tdTenure", label: "TD Tenure", type: "select", options: ["1 year", "2 years", "3 years", "5 years"], validation: (v) => v ? { valid: true, message: `TD tenure: ${v}` } : { valid: false, message: "Please select TD tenure" } },
      { field: "maturityDate", label: "Maturity Date", type: "date", placeholder: "DD/MM/YYYY", validation: (v) => {
        if (!v) return { valid: false, message: "Please enter maturity date" };
        const today = new Date();
        const maturity = new Date(v);
        if (maturity > today) return { valid: false, message: "TD has not matured yet — premature closure required" };
        return { valid: true, message: "TD has matured — eligible for maturity claim" };
      } },
    ],
    notes: [
      "Interest compounds quarterly — higher effective yield than bank FDs",
      "5-year TD qualifies for 80C deduction — mention in ITR",
      "TD certificate must be presented in original",
    ],
  },
  {
    productCode: "TD",
    productName: "Time Deposit",
    productIcon: "📆",
    claimType: "premature",
    claimTypeLabel: "Premature Closure",
    description: "Close a TD before its maturity date.",
    documents: [
      { name: "TD Certificate", required: true },
      { name: "SB Passbook (linked account)", required: true },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true },
      { name: "Premature closure request letter", required: true },
    ],
    process: [
      { step: 1, title: "Visit post office", description: "Account holder visits with TD certificate and KYC.", duration: "Same day", responsible: "Account holder" },
      { step: 2, title: "Eligibility check", description: "PA checks: TD must be at least 6 months old from opening date.", duration: "10 minutes", responsible: "Counter PA" },
      { step: 3, title: "Interest recalculation", description: "If TD < 6 months: no interest paid. If TD > 6 months: interest at SB rate (4%) for entire period.", duration: "CBS automatic", responsible: "CBS system" },
      { step: 4, title: "Payment", description: "Principal + applicable interest credited to linked SB.", duration: "Immediate", responsible: "Counter PA" },
    ],
    timeline: "Same day (if TD > 6 months old)",
    forms: [
      { formNumber: "TD Premature", formName: "TD Premature Closure Request", purpose: "Request early closure of TD", where: "Available at post office" },
    ],
    relatedCirculars: [],
    eligibilityRules: [
      { field: "accountOpenDate", label: "TD Opening Date", type: "date", placeholder: "DD/MM/YYYY", validation: (v) => {
        if (!v) return { valid: false, message: "Please enter TD opening date" };
        const open = new Date(v);
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
        if (open > sixMonthsAgo) return { valid: false, message: "TD must be at least 6 months old for premature closure. Before 6 months: NO interest paid." };
        return { valid: true, message: "TD is 6+ months old — eligible (interest at SB rate for entire period)" };
      } },
    ],
    notes: [
      "TD must be at least 6 months old — before 6 months, NO interest is paid",
      "After 6 months, interest is paid at SB rate (4%) for the entire period",
      "Significant interest loss compared to maturity — avoid if possible",
      "Exception: premature closure before 6 months allowed on death (interest at TD rate up to death date)",
    ],
  },

  // ─── MIS ───────────────────────────────────────────────────────────
  {
    productCode: "MIS",
    productName: "Monthly Income Scheme",
    productIcon: "💰",
    claimType: "maturity",
    claimTypeLabel: "Maturity (Principal Return)",
    description: "Claim the principal amount of MIS on completion of 5 years.",
    documents: [
      { name: "MIS Passbook/Certificate", required: true },
      { name: "SB Passbook (linked account)", required: true },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true },
    ],
    process: [
      { step: 1, title: "Auto-return of principal", description: "On maturity (5 years from opening), principal is auto-credited to linked SB account.", duration: "Automatic on maturity date", responsible: "CBS system" },
      { step: 2, title: "Visit post office (if needed)", description: "If auto-credit fails, visit post office with MIS passbook and SB passbook.", duration: "Same day", responsible: "Account holder" },
      { step: 3, title: "Verification", description: "PA verifies MIS maturity and SB credit status in CBS.", duration: "10 minutes", responsible: "Counter PA" },
      { step: 4, title: "Manual credit (if needed)", description: "If auto-credit failed, PA processes manual credit to SB.", duration: "Immediate", responsible: "Counter PA" },
    ],
    timeline: "Automatic on maturity date (principal auto-returns to SB)",
    forms: [],
    relatedCirculars: [
      { circularNo: "SB Order 09/2026", title: "Interest rate revision Q1 FY27" },
    ],
    eligibilityRules: [
      { field: "accountOpenDate", label: "MIS Opening Date", type: "date", placeholder: "DD/MM/YYYY", validation: (v) => v ? { valid: true, message: "MIS maturity = opening date + 5 years (principal auto-returns)" } : { valid: false, message: "Please enter MIS opening date" } },
    ],
    notes: [
      "Principal auto-returns to linked SB on maturity — no need to submit claim",
      "Monthly interest stops on maturity date",
      "If SB is dormant, revive SB first to receive principal",
      "No TDS on MIS — but interest is taxable",
    ],
  },
  {
    productCode: "MIS",
    productName: "Monthly Income Scheme",
    productIcon: "💰",
    claimType: "premature",
    claimTypeLabel: "Premature Closure",
    description: "Close an MIS before the 5-year maturity period.",
    documents: [
      { name: "MIS Passbook/Certificate", required: true },
      { name: "SB Passbook (linked account)", required: true },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true },
      { name: "Premature closure request form", required: true },
    ],
    process: [
      { step: 1, title: "Visit post office", description: "Account holder visits with MIS passbook and KYC.", duration: "Same day", responsible: "Account holder" },
      { step: 2, title: "Eligibility check", description: "PA checks: MIS must be at least 1 year old. If < 1 year, premature closure NOT allowed.", duration: "10 minutes", responsible: "Counter PA" },
      { step: 3, title: "Penalty calculation", description: "If 1-3 years: 2% of deposit deducted. If 3-5 years: 1% of deposit deducted.", duration: "CBS automatic", responsible: "CBS system" },
      { step: 4, title: "Payment", description: "Principal (minus penalty) + interest up to closure date credited to SB.", duration: "Immediate", responsible: "Counter PA" },
    ],
    timeline: "Same day (if MIS > 1 year old)",
    forms: [
      { formNumber: "MIS Premature", formName: "MIS Premature Closure Form", purpose: "Request early closure of MIS", where: "Available at post office" },
    ],
    relatedCirculars: [],
    eligibilityRules: [
      { field: "accountOpenDate", label: "MIS Opening Date", type: "date", placeholder: "DD/MM/YYYY", validation: (v) => {
        if (!v) return { valid: false, message: "Please enter MIS opening date" };
        const open = new Date(v);
        const oneYearAgo = new Date();
        oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
        if (open > oneYearAgo) return { valid: false, message: "MIS must be at least 1 year old for premature closure" };
        const threeYearsAgo = new Date();
        threeYearsAgo.setFullYear(threeYearsAgo.getFullYear() - 3);
        if (open > threeYearsAgo) return { valid: true, message: "Eligible — 2% penalty on deposit (1-3 years)" };
        return { valid: true, message: "Eligible — 1% penalty on deposit (3-5 years)" };
      } },
    ],
    notes: [
      "MIS must be at least 1 year old — before 1 year, NO premature closure allowed",
      "Penalty: 2% of deposit (1-3 years), 1% of deposit (3-5 years)",
      "Interest paid at contracted MIS rate up to closure date (minus penalty)",
      "Exception: premature closure before 1 year allowed on death",
    ],
  },

  // ─── NSC ───────────────────────────────────────────────────────────
  {
    productCode: "NSC",
    productName: "National Savings Certificate",
    productIcon: "📜",
    claimType: "maturity",
    claimTypeLabel: "Maturity Claim",
    description: "Encash an NSC on maturity (5 years from purchase).",
    documents: [
      { name: "NSC Certificate (original)", required: true, notes: "Original certificate must be presented" },
      { name: "SB Passbook (linked account)", required: true },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true },
      { name: "Discharge on reverse of certificate", required: true, notes: "Signed by certificate holder" },
    ],
    process: [
      { step: 1, title: "Visit post office", description: "Certificate holder visits the post office where NSC was purchased, on/after maturity.", duration: "Same day", responsible: "Certificate holder" },
      { step: 2, title: "Submit NSC certificate", description: "Present original NSC certificate with signed discharge on the reverse.", duration: "15 minutes", responsible: "Certificate holder + Counter PA" },
      { step: 3, title: "Verification", description: "PA verifies certificate number, purchase date, maturity date, and amount in CBS.", duration: "10 minutes", responsible: "Counter PA" },
      { step: 4, title: "Payment", description: "Maturity amount (principal + compounded semi-annual interest) credited to linked SB.", duration: "Immediate", responsible: "Counter PA" },
    ],
    timeline: "Same day",
    forms: [
      { formNumber: "NC-Discharge", formName: "Discharge on NSC Certificate", purpose: "Discharge the NSC on maturity (signed on reverse)", where: "On the certificate itself" },
    ],
    relatedCirculars: [
      { circularNo: "SB Order 09/2026", title: "Interest rate revision Q1 FY27" },
    ],
    eligibilityRules: [
      { field: "purchaseDate", label: "NSC Purchase Date", type: "date", placeholder: "DD/MM/YYYY", validation: (v) => v ? { valid: true, message: "NSC maturity = purchase date + 5 years" } : { valid: false, message: "Please enter NSC purchase date" } },
      { field: "maturityDate", label: "Maturity Date", type: "date", placeholder: "DD/MM/YYYY", validation: (v) => {
        if (!v) return { valid: false, message: "Please enter maturity date" };
        const today = new Date();
        const maturity = new Date(v);
        if (maturity > today) return { valid: false, message: "NSC has not matured yet" };
        return { valid: true, message: "NSC has matured — eligible for encashment" };
      } },
    ],
    notes: [
      "Interest compounds semi-annually — effective yield ~7.9%",
      "80C double benefit: investment + accrued interest (years 2-4) both deductible",
      "Lost certificate: file FIR, apply for duplicate via Form NC-29",
      "NSC can be pledged as loan collateral — release pledge before encashment",
    ],
  },
  {
    productCode: "NSC",
    productName: "National Savings Certificate",
    productIcon: "📜",
    claimType: "death",
    claimTypeLabel: "Death Claim",
    description: "Encash an NSC on the death of the certificate holder before maturity.",
    documents: [
      { name: "NSC Certificate (original)", required: true },
      { name: "Death certificate", required: true, notes: "Original or certified copy" },
      { name: "Nominee claim form", required: true },
      { name: "Nominee's Aadhaar Card", required: true },
      { name: "Nominee's PAN Card", required: true },
      { name: "Succession certificate (if no nominee)", required: false },
    ],
    process: [
      { step: 1, title: "Obtain death certificate", description: "Nominee obtains death certificate from municipal authority.", duration: "1-7 days", responsible: "Nominee" },
      { step: 2, title: "Visit post office", description: "Nominee visits the post office with NSC certificate, death certificate, and KYC.", duration: "Same day", responsible: "Nominee" },
      { step: 3, title: "Submit claim", description: "Submit nominee claim form with death certificate and NSC certificate.", duration: "30 minutes", responsible: "Nominee + Counter PA" },
      { step: 4, title: "Verification", description: "PA verifies nomination, death certificate, and certificate status.", duration: "1-2 hours", responsible: "Counter PA + SPM" },
      { step: 5, title: "Payment", description: "Principal + interest at NSC rate up to date of death. Paid to nominee via SB credit.", duration: "Same day (with nominee)", responsible: "SPM" },
    ],
    timeline: "Same day (with nominee) · 30-90 days (without nominee)",
    forms: [
      { formNumber: "NC-Claim", formName: "NSC Nominee Claim Form", purpose: "Claim NSC on death of holder", where: "Available at post office" },
    ],
    relatedCirculars: [],
    eligibilityRules: [
      { field: "hasNominee", label: "Is there a registered nominee?", type: "checkbox", validation: (v) => v ? { valid: true, message: "Nominee claim — fast track" } : { valid: true, message: "No nominee — succession certificate required" } },
      { field: "deathCertificate", label: "Death certificate available?", type: "checkbox", validation: (v) => v ? { valid: true, message: "Death certificate available" } : { valid: false, message: "Death certificate is mandatory" } },
    ],
    notes: [
      "Interest paid at NSC rate up to date of death (not maturity date)",
      "If no nominee: succession certificate from court required (30-90 days)",
      "Original NSC certificate must be surrendered",
    ],
  },

  // ─── KVP ───────────────────────────────────────────────────────────
  {
    productCode: "KVP",
    productName: "Kisan Vikas Patra",
    productIcon: "🌾",
    claimType: "maturity",
    claimTypeLabel: "Maturity (Money Doubled)",
    description: "Encash a KVP on maturity (115 months — money doubles).",
    documents: [
      { name: "KVP Certificate (original)", required: true },
      { name: "SB Passbook (linked account)", required: true },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true },
      { name: "Discharge on reverse of certificate", required: true },
    ],
    process: [
      { step: 1, title: "Visit post office", description: "Certificate holder visits the post office where KVP was purchased, on/after maturity (115 months).", duration: "Same day", responsible: "Certificate holder" },
      { step: 2, title: "Submit KVP certificate", description: "Present original KVP certificate with signed discharge on reverse.", duration: "15 minutes", responsible: "Certificate holder + Counter PA" },
      { step: 3, title: "Verification", description: "PA verifies certificate number, purchase date, and maturity (115 months) in CBS.", duration: "10 minutes", responsible: "Counter PA" },
      { step: 4, title: "Payment", description: "Maturity amount (2× investment) credited to linked SB account.", duration: "Immediate", responsible: "Counter PA" },
    ],
    timeline: "Same day",
    forms: [
      { formNumber: "KVP Discharge", formName: "Discharge on KVP Certificate", purpose: "Discharge the KVP on maturity", where: "On the certificate itself" },
    ],
    relatedCirculars: [
      { circularNo: "SB Order 09/2026", title: "Interest rate revision Q1 FY27" },
    ],
    eligibilityRules: [
      { field: "purchaseDate", label: "KVP Purchase Date", type: "date", placeholder: "DD/MM/YYYY", validation: (v) => {
        if (!v) return { valid: false, message: "Please enter KVP purchase date" };
        const purchase = new Date(v);
        const maturity = new Date(purchase);
        maturity.setMonth(maturity.getMonth() + 115);
        const today = new Date();
        if (maturity > today) return { valid: false, message: `KVP matures on ${maturity.toLocaleDateString("en-IN")} — not yet matured` };
        return { valid: true, message: "KVP has matured (115 months) — money has doubled. Eligible for encashment." };
      } },
    ],
    notes: [
      "KVP doubles your money in 115 months (9 years 7 months) at 7.5% p.a.",
      "No 80C tax benefit on KVP",
      "Interest is fully taxable",
      "Lost certificate: file FIR, apply for duplicate",
    ],
  },
  {
    productCode: "KVP",
    productName: "Kisan Vikas Patra",
    productIcon: "🌾",
    claimType: "premature",
    claimTypeLabel: "Premature Encashment",
    description: "Encash a KVP before the 115-month maturity period.",
    documents: [
      { name: "KVP Certificate (original)", required: true },
      { name: "SB Passbook (linked account)", required: true },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true },
      { name: "Premature encashment request", required: true },
    ],
    process: [
      { step: 1, title: "Visit post office", description: "Certificate holder visits with KVP certificate and KYC.", duration: "Same day", responsible: "Certificate holder" },
      { step: 2, title: "Eligibility check", description: "PA checks: KVP must be at least 2 years 6 months old for premature encashment.", duration: "10 minutes", responsible: "Counter PA" },
      { step: 3, title: "Interest calculation", description: "Interest calculated at KVP rate for the period held — not full doubling. Rate adjusted for early exit.", duration: "CBS automatic", responsible: "CBS system" },
      { step: 4, title: "Payment", description: "Principal + adjusted interest credited to linked SB.", duration: "Immediate", responsible: "Counter PA" },
    ],
    timeline: "Same day (if KVP > 2.5 years old)",
    forms: [
      { formNumber: "KVP Premature", formName: "KVP Premature Encashment Form", purpose: "Request early encashment of KVP", where: "Available at post office" },
    ],
    relatedCirculars: [],
    eligibilityRules: [
      { field: "purchaseDate", label: "KVP Purchase Date", type: "date", placeholder: "DD/MM/YYYY", validation: (v) => {
        if (!v) return { valid: false, message: "Please enter KVP purchase date" };
        const purchase = new Date(v);
        const twoHalfYearsAgo = new Date();
        twoHalfYearsAgo.setMonth(twoHalfYearsAgo.getMonth() - 30);
        if (purchase > twoHalfYearsAgo) return { valid: false, message: "KVP must be at least 2 years 6 months old for premature encashment" };
        return { valid: true, message: "KVP is 2.5+ years old — eligible for premature encashment (rate adjusted)" };
      } },
    ],
    notes: [
      "KVP must be at least 2 years 6 months old for premature encashment",
      "Interest rate is adjusted — you will NOT get the full doubling benefit",
      "Before 2.5 years: premature encashment NOT allowed (except death)",
    ],
  },

  // ─── PLI ───────────────────────────────────────────────────────────
  {
    productCode: "PLI",
    productName: "Postal Life Insurance",
    productIcon: "🛡️",
    claimType: "maturity",
    claimTypeLabel: "Maturity Claim",
    description: "Claim the maturity amount of a PLI policy (Endowment Assurance type) on completion of policy term.",
    documents: [
      { name: "Original PLI Policy Bond", required: true },
      { name: "Premium receipt (last paid)", required: true },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true },
      { name: "Discharge voucher (PLI-89)", required: true },
      { name: "Bank account details (NEFT mandate)", required: true },
      { name: "Passport-size photograph", required: true },
    ],
    process: [
      { step: 1, title: "Receive maturity intimation", description: "PLI Directorate sends maturity intimation letter 3 months before maturity date.", duration: "3 months before maturity", responsible: "PLI Directorate" },
      { step: 2, title: "Submit discharge voucher", description: "Policyholder submits discharge voucher (PLI-89) with policy bond and bank details at post office.", duration: "30 minutes", responsible: "Policyholder + Counter PA" },
      { step: 3, title: "Forwarding to PLI branch", description: "Post office forwards documents to the concerned PLI branch/Circle office.", duration: "7-10 days", responsible: "Post office" },
      { step: 4, title: "Verification & processing", description: "PLI branch verifies policy status, premium payment history, and processes claim.", duration: "15-30 days", responsible: "PLI Branch" },
      { step: 5, title: "Payment via NEFT", description: "Maturity amount (SA + bonus) credited directly to policyholder's bank account via NEFT.", duration: "7-15 days after verification", responsible: "PLI Branch" },
    ],
    timeline: "30-45 days from submission of discharge voucher",
    forms: [
      { formNumber: "PLI-89", formName: "Discharge Voucher", purpose: "Discharge the policy on maturity", where: "Available at post office / PLI portal" },
      { formNumber: "NEFT Mandate", formName: "Bank Account Details Form", purpose: "Provide bank details for NEFT credit", where: "Available at post office" },
    ],
    relatedCirculars: [
      { circularNo: "PLI Bonus 2025-26", title: "PLI Bonus Declaration 2024-25" },
    ],
    eligibilityRules: [
      { field: "policyType", label: "Policy Type", type: "select", options: ["Whole Life Assurance (WLA)", "Endowment Assurance (EA)", "Anticipated Endowment (AEA)", "Convertible Term (CTA)", "Children Policy"], validation: (v) => v ? { valid: true, message: `${v} — maturity claim applicable` } : { valid: false, message: "Please select policy type" } },
      { field: "allPremiumsPaid", label: "All premiums paid up to maturity?", type: "checkbox", validation: (v) => v ? { valid: true, message: "All premiums paid — eligible for maturity claim" } : { valid: false, message: "All premiums must be paid before claiming maturity" } },
      { field: "maturityDate", label: "Policy Maturity Date", type: "date", placeholder: "DD/MM/YYYY", validation: (v) => {
        if (!v) return { valid: false, message: "Please enter maturity date" };
        const today = new Date();
        const maturity = new Date(v);
        if (maturity > today) return { valid: false, message: "Policy has not matured yet" };
        return { valid: true, message: "Policy has matured — eligible for maturity claim" };
      } },
    ],
    notes: [
      "Maturity amount = Sum Assured + Accrued Bonus (declared annually)",
      "Maturity proceeds are tax-free under Section 10(10D)",
      "Submit discharge voucher 1-3 months before maturity for faster processing",
      "Track claim status online at pli.indiapost.gov.in",
    ],
  },
  {
    productCode: "PLI",
    productName: "Postal Life Insurance",
    productIcon: "🛡️",
    claimType: "death",
    claimTypeLabel: "Death Claim",
    description: "Claim the death benefit of a PLI policy on the death of the policyholder.",
    documents: [
      { name: "Original PLI Policy Bond", required: true },
      { name: "Death certificate", required: true, notes: "Original or certified copy" },
      { name: "Claim form (PLI-41)", required: true },
      { name: "Nominee's Aadhaar Card", required: true },
      { name: "Nominee's PAN Card", required: true },
      { name: "NEFT mandate form (nominee's bank details)", required: true },
      { name: "Passport-size photograph of nominee", required: true },
      { name: "Medical certificate of death (for early death claims < 2 yrs)", required: false, notes: "Required if death within 2 years of policy" },
      { name: "Police FIR (for accidental death)", required: false, notes: "Required for accidental death claims" },
    ],
    process: [
      { step: 1, title: "Intimate PLI branch", description: "Nominee intimates the death to the post office or PLI branch within 30 days of death.", duration: "Within 30 days of death", responsible: "Nominee" },
      { step: 2, title: "Obtain claim form", description: "Collect PLI-41 death claim form from post office or download from PLI portal.", duration: "Same day", responsible: "Nominee" },
      { step: 3, title: "Submit documents", description: "Submit PLI-41 with death certificate, policy bond, NEFT mandate, and KYC at post office.", duration: "30 minutes", responsible: "Nominee + Counter PA" },
      { step: 4, title: "Forwarding to PLI branch", description: "Post office forwards claim documents to concerned PLI branch.", duration: "7-10 days", responsible: "Post office" },
      { step: 5, title: "Verification", description: "PLI branch verifies: policy in-force, nominee details, cause of death. Early death (< 2 yrs) requires investigation.", duration: "15-30 days (normal) / 60-90 days (early death)", responsible: "PLI Branch" },
      { step: 6, title: "Payment via NEFT", description: "Death benefit (SA + bonus) credited to nominee's bank account via NEFT.", duration: "7-15 days after verification", responsible: "PLI Branch" },
    ],
    timeline: "30-45 days (normal death) · 60-90 days (early death within 2 years of policy)",
    forms: [
      { formNumber: "PLI-41", formName: "Death Claim Form", purpose: "Claim death benefit of PLI policy", where: "Available at post office / PLI portal" },
      { formNumber: "NEFT Mandate", formName: "Bank Account Details Form", purpose: "Provide nominee's bank details for NEFT credit", where: "Available at post office" },
    ],
    relatedCirculars: [
      { circularNo: "PLI Bonus 2025-26", title: "PLI Bonus Declaration 2024-25" },
    ],
    eligibilityRules: [
      { field: "policyInForce", label: "Was the policy in-force (premiums paid) at time of death?", type: "checkbox", validation: (v) => v ? { valid: true, message: "Policy was in-force — death claim eligible" } : { valid: false, message: "If policy was lapsed, claim may be denied or reduced. Check revival status." } },
      { field: "deathCertificate", label: "Death certificate available?", type: "checkbox", validation: (v) => v ? { valid: true, message: "Death certificate available" } : { valid: false, message: "Death certificate is mandatory" } },
      { field: "hasNominee", label: "Is there a registered nominee?", type: "checkbox", validation: (v) => v ? { valid: true, message: "Nominee registered — direct claim" } : { valid: true, message: "No nominee — legal heir succession required" } },
      { field: "policyAge", label: "Policy age at death (years)", type: "number", placeholder: "5", validation: (v) => v < 2 ? { valid: true, message: "Early death (< 2 years) — investigation required (60-90 days)" } : { valid: true, message: "Normal death claim (30-45 days)" } },
    ],
    notes: [
      "Death benefit = Sum Assured + Accrued Bonus",
      "Death proceeds are tax-free under Section 10(10D)",
      "Intimate death within 30 days — delay may cause processing delays",
      "Early death (within 2 years of policy): PLI investigates before paying (60-90 days)",
      "Accidental death: additional documents (FIR, post-mortem report) required",
      "Track claim status at pli.indiapost.gov.in",
    ],
  },
  {
    productCode: "PLI",
    productName: "Postal Life Insurance",
    productIcon: "🛡️",
    claimType: "surrender",
    claimTypeLabel: "Policy Surrender",
    description: "Surrender a PLI policy before maturity and receive the surrender value.",
    documents: [
      { name: "Original PLI Policy Bond", required: true },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true },
      { name: "Surrender form (PLI-45)", required: true },
      { name: "NEFT mandate form", required: true },
      { name: "Premium payment proof", required: true },
    ],
    process: [
      { step: 1, title: "Check eligibility", description: "Policy must be at least 3 years old with all premiums paid. Check surrender value before deciding.", duration: "Same day", responsible: "Policyholder" },
      { step: 2, title: "Submit surrender form", description: "Submit PLI-45 surrender form with policy bond and KYC at post office.", duration: "30 minutes", responsible: "Policyholder + Counter PA" },
      { step: 3, title: "Forwarding to PLI branch", description: "Post office forwards documents to PLI branch.", duration: "7-10 days", responsible: "Post office" },
      { step: 4, title: "Surrender value calculation", description: "PLI branch calculates surrender value (percentage of premiums paid based on policy year).", duration: "15-30 days", responsible: "PLI Branch" },
      { step: 5, title: "Payment via NEFT", description: "Surrender value credited to policyholder's bank account.", duration: "7-15 days", responsible: "PLI Branch" },
    ],
    timeline: "30-45 days from submission",
    forms: [
      { formNumber: "PLI-45", formName: "Policy Surrender Form", purpose: "Surrender PLI policy before maturity", where: "Available at post office / PLI portal" },
    ],
    relatedCirculars: [],
    eligibilityRules: [
      { field: "policyAge", label: "Policy Age (years)", type: "number", placeholder: "3", validation: (v) => v >= 3 ? { valid: true, message: `Policy is ${v} years old — eligible for surrender` } : { valid: false, message: "Policy must be at least 3 years old for surrender" } },
      { field: "allPremiumsPaid", label: "All premiums paid?", type: "checkbox", validation: (v) => v ? { valid: true, message: "All premiums paid — eligible" } : { valid: false, message: "All premiums must be paid before surrender" } },
    ],
    notes: [
      "Surrender value = percentage of premiums paid (increases with policy age)",
      "Surrender before 3 years: NOT allowed",
      "Surrendering a policy results in significant financial loss — consider loan instead",
      "Loan available after 1 year (up to 90% of surrender value) — better alternative",
      "Surrender proceeds may be taxable if they exceed total premiums paid",
    ],
  },

  // ─── RPLI ──────────────────────────────────────────────────────────
  {
    productCode: "RPLI",
    productName: "Rural Postal Life Insurance",
    productIcon: "🛡️",
    claimType: "death",
    claimTypeLabel: "Death Claim",
    description: "Claim the death benefit of an RPLI policy on the death of the policyholder.",
    documents: [
      { name: "Original RPLI Policy Bond", required: true },
      { name: "Death certificate", required: true },
      { name: "Claim form (RPLI-41)", required: true },
      { name: "Nominee's Aadhaar Card", required: true },
      { name: "Nominee's PAN Card or Form 60", required: true },
      { name: "NEFT mandate form", required: true },
      { name: "Passport-size photograph", required: true },
      { name: "Medical certificate (for early death < 2 yrs)", required: false },
    ],
    process: [
      { step: 1, title: "Intimate GDS/post office", description: "Nominee intimates death to the GDS or post office within 30 days. GDS assists with paperwork.", duration: "Within 30 days", responsible: "Nominee + GDS" },
      { step: 2, title: "Collect claim form", description: "GDS helps nominee collect and fill RPLI-41 death claim form.", duration: "Same day", responsible: "Nominee + GDS" },
      { step: 3, title: "Submit documents", description: "Submit RPLI-41 with death certificate, policy bond, NEFT mandate, and KYC at post office.", duration: "30 minutes", responsible: "Nominee + GDS + Counter PA" },
      { step: 4, title: "Forwarding to RPLI branch", description: "Post office forwards claim to RPLI branch/Circle office.", duration: "7-10 days", responsible: "Post office" },
      { step: 5, title: "Verification", description: "RPLI branch verifies policy status, nominee, and cause of death.", duration: "15-30 days (normal) / 60-90 days (early death)", responsible: "RPLI Branch" },
      { step: 6, title: "Payment via NEFT", description: "Death benefit (SA + bonus) credited to nominee's bank account.", duration: "7-15 days", responsible: "RPLI Branch" },
    ],
    timeline: "30-45 days (normal) · 60-90 days (early death < 2 years)",
    forms: [
      { formNumber: "RPLI-41", formName: "RPLI Death Claim Form", purpose: "Claim death benefit of RPLI policy", where: "Available at post office / GDS assists" },
      { formNumber: "NEFT Mandate", formName: "Bank Details Form", purpose: "Nominee's bank account for NEFT", where: "Available at post office" },
    ],
    relatedCirculars: [
      { circularNo: "RPLI Bonus 2025-26", title: "RPLI Bonus Declaration 2024-25" },
    ],
    eligibilityRules: [
      { field: "policyInForce", label: "Was the policy in-force at time of death?", type: "checkbox", validation: (v) => v ? { valid: true, message: "Policy in-force — claim eligible" } : { valid: false, message: "Lapsed policy — claim may be denied" } },
      { field: "deathCertificate", label: "Death certificate available?", type: "checkbox", validation: (v) => v ? { valid: true, message: "Available" } : { valid: false, message: "Mandatory" } },
      { field: "policyAge", label: "Policy age at death (years)", type: "number", placeholder: "5", validation: (v) => v < 2 ? { valid: true, message: "Early death (< 2 yrs) — investigation (60-90 days)" } : { valid: true, message: "Normal claim (30-45 days)" } },
    ],
    notes: [
      "GDS provides doorstep assistance for RPLI claim documentation in rural areas",
      "Death benefit = Sum Assured + Accrued Bonus (RPLI rates slightly lower than PLI)",
      "Tax-free under Section 10(10D)",
      "RPLI claims prioritized for rural policyholders — GDS hand-holding available",
      "Track at pli.indiapost.gov.in",
    ],
  },
  {
    productCode: "RPLI",
    productName: "Rural Postal Life Insurance",
    productIcon: "🛡️",
    claimType: "maturity",
    claimTypeLabel: "Maturity Claim",
    description: "Claim the maturity amount of an RPLI policy on completion of policy term.",
    documents: [
      { name: "Original RPLI Policy Bond", required: true },
      { name: "Last premium receipt", required: true },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card or Form 60", required: true },
      { name: "Discharge voucher (RPLI-89)", required: true },
      { name: "NEFT mandate form", required: true },
    ],
    process: [
      { step: 1, title: "Receive maturity intimation", description: "RPLI branch sends maturity intimation 3 months before maturity.", duration: "3 months before", responsible: "RPLI Branch" },
      { step: 2, title: "Submit discharge voucher", description: "Policyholder submits RPLI-89 with policy bond and bank details. GDS assists in rural areas.", duration: "30 minutes", responsible: "Policyholder + GDS" },
      { step: 3, title: "Forwarding", description: "Post office forwards to RPLI branch.", duration: "7-10 days", responsible: "Post office" },
      { step: 4, title: "Processing", description: "RPLI branch verifies and processes maturity claim.", duration: "15-30 days", responsible: "RPLI Branch" },
      { step: 5, title: "NEFT payment", description: "Maturity amount (SA + bonus) credited to bank account.", duration: "7-15 days", responsible: "RPLI Branch" },
    ],
    timeline: "30-45 days from submission",
    forms: [
      { formNumber: "RPLI-89", formName: "RPLI Discharge Voucher", purpose: "Discharge RPLI policy on maturity", where: "Post office / GDS assists" },
    ],
    relatedCirculars: [
      { circularNo: "RPLI Bonus 2025-26", title: "RPLI Bonus Declaration 2024-25" },
    ],
    eligibilityRules: [
      { field: "allPremiumsPaid", label: "All premiums paid?", type: "checkbox", validation: (v) => v ? { valid: true, message: "All premiums paid — eligible" } : { valid: false, message: "All premiums must be paid" } },
      { field: "maturityDate", label: "Maturity Date", type: "date", placeholder: "DD/MM/YYYY", validation: (v) => {
        if (!v) return { valid: false, message: "Please enter maturity date" };
        return new Date(v) <= new Date() ? { valid: true, message: "Policy matured — eligible" } : { valid: false, message: "Not yet matured" };
      } },
    ],
    notes: [
      "Maturity amount = SA + Accrued Bonus (RPLI bonus rates: WLA ₹80, EA ₹75, AEA ₹70 per 1000 SA)",
      "Tax-free under Section 10(10D)",
      "GDS provides doorstep assistance for document submission in rural areas",
    ],
  },
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

export function getClaimsByProduct(productCode: ClaimProductCode): ClaimProcedure[] {
  return claimProcedures.filter((c) => c.productCode === productCode);
}

export function getClaimTypes(productCode: ClaimProductCode): { type: ClaimType; label: string }[] {
  return getClaimsByProduct(productCode).map((c) => ({ type: c.claimType, label: c.claimTypeLabel }));
}

export function getClaimProcedure(productCode: ClaimProductCode, claimType: ClaimType): ClaimProcedure | undefined {
  return claimProcedures.find((c) => c.productCode === productCode && c.claimType === claimType);
}

export const claimProductList: { code: ClaimProductCode; name: string; icon: string }[] = [
  { code: "SB", name: "Savings Account", icon: "🏦" },
  { code: "RD", name: "Recurring Deposit", icon: "📅" },
  { code: "TD", name: "Time Deposit", icon: "📆" },
  { code: "MIS", name: "Monthly Income Scheme", icon: "💰" },
  { code: "NSC", name: "National Savings Certificate", icon: "📜" },
  { code: "KVP", name: "Kisan Vikas Patra", icon: "🌾" },
  { code: "PLI", name: "Postal Life Insurance", icon: "🛡️" },
  { code: "RPLI", name: "Rural PLI", icon: "🛡️" },
];

export const claimStats = {
  totalProcedures: claimProcedures.length,
  productsCovered: claimProductList.length,
  totalDocuments: claimProcedures.reduce((s, c) => s + c.documents.length, 0),
  totalForms: claimProcedures.reduce((s, c) => s + c.forms.length, 0),
  totalSteps: claimProcedures.reduce((s, c) => s + c.process.length, 0),
};
