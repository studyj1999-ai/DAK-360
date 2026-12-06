/**
 * DAK 360 — Claim Intelligence Data Store
 *
 * POSB claims (SB, RD, TD, MIS, NSC, KVP) are generated from the cited
 * POSB rule book (src/data/posbRuleBook.ts): closure, premature closure and
 * deceased-claim procedures quote the scheme rules, GSPR Rule 15 as amended
 * by SB Order 16/2023 and the SB Order 01/2023 settlement norm — no invented
 * timelines, cash limits or circular numbers.
 *
 * PLI/RPLI entries below are kept for the insurance journey; the savings
 * Claim screen filters them out.
 */

import {
  CLAIM_TIMELINE,
  NOMINATION_RULES,
  POSB_RULE_BOOK,
  RULE_SOURCES,
  deceasedClaimRoute,
  type PosbCode,
  type RulePoint,
} from "./posbRuleBook";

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
  /** Only set where an official norm exists. */
  duration?: string;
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
  relatedCirculars: { circularNo: string; title: string; url?: string }[];
  eligibilityRules: EligibilityRule[];
  fees?: string;
  notes?: string[];
}

// ============================================================================
// POSB CLAIM PROCEDURES — generated from the rule book
// ============================================================================

type PosbClaimCode = "SB" | "RD" | "TD" | "MIS" | "NSC" | "KVP";

const POSB_CLAIM_PRODUCTS: { code: PosbClaimCode; name: string; icon: string; record: string }[] = [
  { code: "SB", name: "Savings Account", icon: "🏦", record: "SB passbook" },
  { code: "RD", name: "Recurring Deposit", icon: "📅", record: "RD passbook" },
  { code: "TD", name: "Time Deposit", icon: "📆", record: "TD passbook / account statement" },
  { code: "MIS", name: "Monthly Income Scheme", icon: "💰", record: "MIS passbook / account statement" },
  { code: "NSC", name: "National Savings Certificate", icon: "📜", record: "NSC certificate / passbook / statement" },
  { code: "KVP", name: "Kisan Vikas Patra", icon: "🌾", record: "KVP certificate / passbook / statement" },
];

const cite = (r: RulePoint) => `${r.text} — ${RULE_SOURCES[r.src].label}${r.ref ? `, ${r.ref}` : ""}`;
const order = (id: keyof typeof RULE_SOURCES, title: string) => ({ circularNo: RULE_SOURCES[id].label.split(" — ")[0], title, url: RULE_SOURCES[id].url });
const FORMS_WHERE = "Post office counter · India Post Forms page";

function posbClosure(prod: (typeof POSB_CLAIM_PRODUCTS)[number]): ClaimProcedure {
  const book = POSB_RULE_BOOK[prod.code as PosbCode];
  const isSB = prod.code === "SB";
  return {
    productCode: prod.code,
    productName: prod.name,
    productIcon: prod.icon,
    claimType: "maturity",
    claimTypeLabel: isSB ? "Account closure" : "Maturity closure",
    description: isSB
      ? "Close the savings account and take the balance with interest up to the previous month."
      : `Close the ${prod.code} on maturity and receive the deposit with interest.`,
    documents: [
      { name: `${prod.record} — original`, required: true },
      { name: "Closure application (GSPR-9 — Final withdrawal & closure)", required: true },
      { name: "Identity proof of the holder (KYC)", required: true, notes: "Original shown for verification" },
      { name: "SB / bank account details for credit", required: false, notes: "Avoids a second visit for a cheque" },
    ],
    process: [
      { step: 1, title: "Submit at the accounts office", description: "Hand in the closure form with the original passbook/certificate.", responsible: "Holder" },
      { step: 2, title: "Record verified", description: "Counter checks the account record, KYC and signature.", responsible: "Counter / SPM" },
      { step: 3, title: "Payment", description: "Proceeds credited to the SB/bank account, or paid as per permissible mode.", responsible: "Accounts office" },
    ],
    timeline: "Settled on verification at the counter",
    forms: [
      { formNumber: "GSPR-9", formName: "Application Form For Closure Of Account On Maturity", purpose: "Final withdrawal and closure", where: FORMS_WHERE },
      ...(isSB ? [{ formNumber: "SB-7", formName: "Withdrawal form", purpose: "Withdrawals from the SB account", where: FORMS_WHERE }] : []),
    ],
    relatedCirculars: [{ circularNo: "Scheme rules", title: RULE_SOURCES[book.sources[1] ?? "savingsPage"].label, url: RULE_SOURCES[book.sources[1] ?? "savingsPage"].url }],
    eligibilityRules: [],
    notes: [...(book.topics.maturity ?? book.topics["early-exit"] ?? []), ...(book.topics.interest ?? []).slice(0, 1)].map(cite),
  };
}

function posbPremature(prod: (typeof POSB_CLAIM_PRODUCTS)[number]): ClaimProcedure | null {
  if (prod.code === "SB") return null;
  const book = POSB_RULE_BOOK[prod.code as PosbCode];
  const restricted = prod.code === "NSC" || prod.code === "KVP";
  return {
    productCode: prod.code,
    productName: prod.name,
    productIcon: prod.icon,
    claimType: "premature",
    claimTypeLabel: "Premature closure",
    description: restricted
      ? `${prod.code} can close early only on death of a holder, forfeiture by a Gazetted-officer pledgee, or a court order.`
      : `Close the ${prod.code} before maturity — allowed only after the lock-in, with the reduced interest or deduction set by the scheme rules.`,
    documents: [
      { name: `${prod.record} — original`, required: true },
      { name: "Premature closure application (GSPR-8)", required: true },
      { name: "Identity proof of the holder (KYC)", required: true },
      ...(restricted ? [{ name: "Supporting order — death certificate / pledgee forfeiture letter / court order", required: true }] : []),
      { name: "SB / bank account details for credit", required: false },
    ],
    process: [
      { step: 1, title: "Check the door is open", description: "Use the early-exit check in the estimator above with the opening date.", responsible: "Counter" },
      { step: 2, title: "Submit the application", description: "GSPR-8 with the original passbook/certificate.", responsible: "Holder" },
      { step: 3, title: "Amount computed by the system", description: "Reduced interest / deduction applied as per the rules; interest already paid is adjusted where the rule says so.", responsible: "Accounts office" },
    ],
    timeline: "Settled on verification at the counter",
    forms: [{ formNumber: "GSPR-8", formName: "Application Form For Pre-Mature Closure Of Account", purpose: "Premature closure", where: FORMS_WHERE }],
    relatedCirculars: prod.code === "TD"
      ? [order("sb22_2023", "TD premature closure rules (Fourth Amendment) 2023")]
      : [{ circularNo: "Scheme rules", title: RULE_SOURCES[book.sources[1]].label, url: RULE_SOURCES[book.sources[1]].url }],
    eligibilityRules: [],
    notes: (book.topics["early-exit"] ?? []).map(cite),
  };
}

function posbDeath(prod: (typeof POSB_CLAIM_PRODUCTS)[number]): ClaimProcedure {
  const book = POSB_RULE_BOOK[prod.code as PosbCode];
  const nominee = deceasedClaimRoute({ jointSurvivor: false, nomination: true, legalDocument: false, upTo5Lakh: true, dispute: false });
  return {
    productCode: prod.code,
    productName: prod.name,
    productIcon: prod.icon,
    claimType: "death",
    claimTypeLabel: "Death claim",
    description: "Claim by the nominee, surviving joint holder or legal heirs. Open the route finder above to get the exact document set for nomination, amount and dispute status.",
    documents: [
      ...nominee.documents.map((name) => ({ name, required: !name.startsWith("Death certificate of any nominee") })),
      { name: "Without nomination: Forms 13, 14, 15 (≤ ₹5 lakh) or probate / succession / Tahsildar legal-heir certificate (above ₹5 lakh)", required: false, notes: "GSPR Rule 15(6) as substituted by SB Order 16/2023" },
    ],
    process: [
      { step: 1, title: "Submit the claim", description: "Claim form (GSPR-11) with death certificate, original record and claimant KYC; give SB/bank details for credit.", responsible: "Claimant" },
      { step: 2, title: "Documents verified", description: "KYC checked against originals; witnesses need not attend if their signatures are on the KYC copies.", responsible: "Counter" },
      { step: 3, title: "Sanction on Form-11", description: "SPM/PM sanctions on the office-use part of Form-11 — no separate sanction memo.", duration: "1 working day with nomination · 7 working days otherwise", responsible: "SPM / PM" },
    ],
    timeline: "1 working day (nomination) · 7 working days (others) — SB Order 01/2023 norm",
    forms: [
      { formNumber: "GSPR-11", formName: "Application for settlement of deceased claim case", purpose: "Claim form (deceased)", where: FORMS_WHERE },
      { formNumber: "GSPR-13", formName: "Form 13 (Affidavit)", purpose: "No-nomination claim up to ₹5 lakh", where: FORMS_WHERE },
      { formNumber: "GSPR-14", formName: "Form 14 (Letter of disclaimer)", purpose: "No-nomination claim up to ₹5 lakh", where: FORMS_WHERE },
      { formNumber: "GSPR-15", formName: "Form 15 (Letter of indemnity)", purpose: "No-nomination claim up to ₹5 lakh", where: FORMS_WHERE },
      ...(prod.code === "RD" ? [{ formNumber: "PSS", formName: "Claim Under Protected Savings", purpose: "Full maturity value in eligible RD cases", where: FORMS_WHERE }] : []),
    ],
    relatedCirculars: [
      order("sb16_2023", "Rule 15(6) substituted — legal-heir certificate, ₹5 lakh routes"),
      order("sb01_2023", "Deceased claim settlement timeline and procedure"),
      order("sb05_2025", "Nomination change fee removed"),
    ],
    eligibilityRules: [],
    notes: [...(book.topics.death ?? []), CLAIM_TIMELINE, ...NOMINATION_RULES.slice(2)].map(cite),
  };
}

function buildPosbProcedures(): ClaimProcedure[] {
  return POSB_CLAIM_PRODUCTS.flatMap((prod) =>
    [posbClosure(prod), posbPremature(prod), posbDeath(prod)].filter((x): x is ClaimProcedure => x !== null),
  );
}

export const claimProcedures: ClaimProcedure[] = [
  ...buildPosbProcedures(),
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
