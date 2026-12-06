/**
 * POSB Rule Book — one source-cited rule layer for every Post Office savings
 * scheme. Savings (scheme rows), Claims (route finder + early-exit door),
 * the Customer Adviser (lock-in screen) and DAK AI (RAG "verified-data" doc)
 * all read from here, so a rule is written once and cited once.
 *
 * Every point carries the official document it comes from. Nothing here is
 * a promise: the counter applies the account record and the rules in force
 * when the account was opened.
 *
 * Sources read in full for this file (Dec 2026):
 *  - India Post savings page scheme panels (indiapost.gov.in/banking-services/savings)
 *  - Scheme Rules 2019 PDFs + amendments linked from that page
 *  - GSPR 2018 Rules 14–15 and SB Order 16/2023 (substituted Rule 15(6))
 *  - SB Order 01/2023 (deceased-claim timeline), SB Order 05/2025 (nomination fee)
 *  - SB Order 22/2023 (TD/SCSS/PPF amendments), SB Order 03/2025 (MSSC)
 *  - SB Order 12/2026 (Q3 FY 2026-27 rates unchanged from Q2)
 */

import { CURRENT_SCHEME_RATES, CURRENT_TD_RATES } from "./currentSchemeRates";

// ─── sources ────────────────────────────────────────────────────────────────

const POSB_DOCS = "https://www.indiapost.gov.in/documents/offerings/schemesandservices/posb/";
const POSB_ORDERS = "https://www.indiapost.gov.in/documents/posb/";

export const RULE_SOURCES = {
  savingsPage: { label: "India Post — Savings schemes (official scheme panels)", url: "https://www.indiapost.gov.in/banking-services/savings" },
  formsPage: { label: "India Post — Forms (POSB claim, closure, nomination forms)", url: "https://www.indiapost.gov.in/documents/reports/forms" },
  gspr2018: { label: "Government Savings Promotion General Rules, 2018", url: `${POSB_DOCS}GSPREnglish2018.pdf` },
  sb16_2023: { label: "SB Order 16/2023 — GSPR (Second Amendment) Rules, 2023", url: `${POSB_ORDERS}ECE_8894_SB_Order_16_2023.pdf` },
  sb01_2023: { label: "SB Order 01/2023 — quick settlement of deceased claim cases", url: "https://utilities.cept.gov.in/dop/pdfbind.ashx?id=7440" },
  sb05_2025: { label: "SB Order 05/2025 — nomination change fee deleted", url: `${POSB_ORDERS}5_25ECE_11638.pdf` },
  sb22_2023: { label: "SB Order 22/2023 — TD, SCSS & PPF amendments (Nov 2023)", url: `${POSB_ORDERS}SB22_2023ECE_9187.pdf` },
  sb07_2023: { label: "SB Order 07/2023 — MIS amendment (deposit limits)", url: `${POSB_ORDERS}SB7_23ECE_7732_SB.pdf` },
  sb06_2023: { label: "SB Order 06/2023 — SCSS amendment (₹30 lakh limit)", url: `${POSB_ORDERS}SB6_2023ECE_7731_SB.pdf` },
  sb03_2025: { label: "SB Order 03/2025 — Mahila Samman Savings Certificate", url: `${POSB_DOCS}Sborder032025.pdf` },
  sb12_2026: { label: "SB Order 12/2026 — Q3 FY 2026-27 rates (unchanged)", url: "https://utilities.cept.gov.in/dop/pdfbind.ashx?id=15533" },
  sbRules: { label: "Post Office Savings Account Scheme, 2019", url: `${POSB_DOCS}PostOfficeSavingsAccountScheme2019English.pdf` },
  rdRules: { label: "National Savings Recurring Deposit Scheme, 2019", url: `${POSB_DOCS}NationalSavingsRecurringDepositScheme2019English.pdf` },
  tdRules: { label: "National Savings Time Deposit Scheme, 2019", url: `${POSB_DOCS}NationalSavingsTimeDepositScheme2019English.pdf` },
  misRules: { label: "National Savings (Monthly Income Account) Scheme, 2019", url: `${POSB_DOCS}MonthlyIncomeAccountScheme2019English.pdf` },
  scssRules: { label: "Senior Citizens' Savings Scheme, 2019", url: `${POSB_DOCS}SeniorCitizensSavingsScheme2019English.pdf` },
  ppfRules: { label: "Public Provident Fund Scheme, 2019", url: `${POSB_DOCS}PublicProvidentFundScheme2019English.pdf` },
  ssaRules: { label: "Sukanya Samriddhi Account Scheme, 2019", url: `${POSB_DOCS}SukanyaSamriddhiAccountScheme2019English.pdf` },
  nscRules: { label: "National Savings Certificates (VIII Issue) Scheme, 2019", url: `${POSB_DOCS}NationalSavingsCertificates(VIIIthIssue)Scheme2019English.pdf` },
  kvpRules: { label: "Kisan Vikas Patra Scheme, 2019", url: `${POSB_DOCS}KisanVikasPatraScheme2019English.pdf` },
  msscRules: { label: "Mahila Samman Savings Certificate, 2023", url: `${POSB_DOCS}Mahila_Samman_Savings_Certificate_2023_English.pdf` },
} as const;

export type RuleSourceId = keyof typeof RULE_SOURCES;

export interface RulePoint {
  text: string;
  src: RuleSourceId;
  /** Paragraph / rule reference inside the source, e.g. "Para 8". */
  ref?: string;
}

export type RuleTopic =
  | "eligibility" | "deposits" | "interest" | "withdrawal" | "early-exit"
  | "maturity" | "death" | "tax";

export const RULE_TOPIC_LABELS: Record<RuleTopic, string> = {
  eligibility: "Who can open",
  deposits: "Deposits & limits",
  interest: "Interest",
  withdrawal: "Loan & withdrawal",
  "early-exit": "Premature closure",
  maturity: "Maturity & extension",
  death: "On death of the holder",
  tax: "Tax",
};

export type PosbCode = "SB" | "RD" | "TD" | "MIS" | "SCSS" | "PPF" | "SSA" | "NSC" | "KVP" | "MSSC";

export interface SchemeRuleBook {
  code: PosbCode;
  name: string;
  /** "closed-new": existing accounts are serviced, no new accounts. */
  status: "open" | "closed-new";
  statusNote?: string;
  rateLabel: string;
  topics: Partial<Record<RuleTopic, RulePoint[]>>;
  sources: RuleSourceId[];
}

const p = (text: string, src: RuleSourceId, ref?: string): RulePoint => ({ text, src, ref });

const JOINT_TYPES = p("Single adult; joint of up to 3 adults (Joint A — operated by all/survivors jointly; Joint B — by any holder/survivor); guardian for a minor or a person of unsound mind; a minor of 10+ in their own name.", "savingsPage");
const MINOR_TO_MAJOR = p("On turning 18, a minor account needs a fresh account opening form and KYC to convert to an adult account.", "savingsPage");
const MATURED_SB_RATE = p("A matured account that is not closed earns only the Post Office Savings Account rate until closure.", "gspr2018", "Rule 9(6)");

const sb = CURRENT_SCHEME_RATES.SB.rate;

export const POSB_RULE_BOOK: Record<PosbCode, SchemeRuleBook> = {
  SB: {
    code: "SB",
    name: "Post Office Savings Account",
    status: "open",
    rateLabel: CURRENT_SCHEME_RATES.SB.label,
    sources: ["savingsPage", "sbRules", "gspr2018", "sb16_2023", "sb05_2025"],
    topics: {
      eligibility: [
        p("Resident Indian citizens only.", "savingsPage"),
        JOINT_TYPES,
        p("Only one single account per individual. A single account cannot be converted to joint or back — except a joint account becomes single when only one holder survives.", "sb16_2023", "GSPR Rule 8(3)"),
        MINOR_TO_MAJOR,
      ],
      deposits: [
        p("Opening ₹500; later deposits at least ₹10; withdrawals at least ₹50; whole rupees only; no maximum.", "savingsPage"),
        p("No withdrawal may take the balance below ₹500. If the balance is under ₹500 at financial-year end, ₹50 is deducted as maintenance fee; a nil balance closes the account automatically.", "savingsPage"),
        p("No deposit or withdrawal for 3 continuous financial years makes the account silent; revival at the post office with KYC and passbook is free.", "savingsPage", "SB Rules 2019, Rule 8"),
      ],
      interest: [
        p(`Current rate ${sb}% p.a., on the minimum balance between the 10th and month-end; no interest for a month in which the balance falls below ₹500 in that window.`, "savingsPage"),
        p("Interest is credited at financial-year end; on closure, interest is paid up to the preceding month.", "savingsPage"),
      ],
      "early-exit": [p("Can be closed on any working day; interest up to the month before closure.", "savingsPage")],
      death: [
        p("Joint account: on a joint holder's death, conversion into a single account is allowed only for a single surviving joint holder.", "sb16_2023", "GSPR Rule 8(3)"),
        p("Single account / all joint holders deceased: paid to nominees, else to legal heirs, under GSPR Rule 15 — see the claim route finder.", "gspr2018", "Rule 15"),
      ],
      tax: [p("Section 80TTA: SB interest up to ₹10,000 a year across all savings accounts is exempt.", "savingsPage")],
    },
  },

  RD: {
    code: "RD",
    name: "Recurring Deposit (5-year)",
    status: "open",
    rateLabel: CURRENT_SCHEME_RATES.RD.label,
    sources: ["savingsPage", "rdRules"],
    topics: {
      eligibility: [p("Resident Indian citizens only; any number of accounts.", "savingsPage"), JOINT_TYPES, MINOR_TO_MAJOR],
      deposits: [
        p("Minimum ₹100 a month, in multiples of ₹10; no maximum. The first deposit fixes the monthly denomination.", "savingsPage"),
        p("Due date: up to the 15th if opened on days 1–15; up to the last working day if opened from the 16th.", "savingsPage"),
        p("Up to 4 defaults: maturity may be extended by the defaulted months. More than 4: account is discontinued; revival only within 2 months of the 4th default, with ₹1 per ₹100 per month of default.", "rdRules", "Para 6"),
        p("Advance deposits up to 5 years allowed; rebate for ₹100 denomination: ₹10 for 6–11 deposits, ₹40 per 12 deposits.", "rdRules", "Para 7"),
      ],
      interest: [p(`Current rate ${CURRENT_SCHEME_RATES.RD.rate}% p.a., compounded quarterly.`, "sb12_2026")],
      withdrawal: [
        p("Loan up to 50% of deposits after 1 year and 12 monthly deposits; interest 2% above the RD rate; repay in lump sum or instalments, else recovered at closure.", "rdRules", "Para 14"),
      ],
      "early-exit": [
        p("Premature closure only after 3 years from opening; interest is then at the POSA rate even if closed one day before maturity.", "rdRules", "Para 8"),
        p("Not allowed until the period covered by advance deposits is over.", "rdRules", "Para 8"),
      ],
      maturity: [
        p("Matures after 5 years (60 deposits). Can be extended for 5 more years, or retained up to 5 years without deposits.", "rdRules", "Paras 10–11"),
      ],
      death: [
        p("Nominee/claimant gets the eligible balance; nominee or legal heirs may also continue the RD till maturity in their name.", "rdRules", "Para 12"),
        p("Protected Savings: full maturity value is repayable on the depositor's death in certain cases — use the 'Claim Under Protected Savings' form.", "rdRules", "Para 13"),
      ],
    },
  },

  TD: {
    code: "TD",
    name: "Time Deposit (1/2/3/5-year)",
    status: "open",
    rateLabel: `1y ${CURRENT_TD_RATES[12]}% · 2y ${CURRENT_TD_RATES[24]}% · 3y ${CURRENT_TD_RATES[36]}% · 5y ${CURRENT_TD_RATES[60]}%`,
    sources: ["savingsPage", "tdRules", "sb22_2023", "sb12_2026"],
    topics: {
      eligibility: [p("Resident Indian citizens only; any number of accounts.", "savingsPage"), JOINT_TYPES, MINOR_TO_MAJOR],
      deposits: [p("Minimum ₹1,000 in multiples of ₹100; no maximum. One deposit per account.", "savingsPage")],
      interest: [
        p(`Current rates: 1y ${CURRENT_TD_RATES[12]}%, 2y ${CURRENT_TD_RATES[24]}%, 3y ${CURRENT_TD_RATES[36]}%, 5y ${CURRENT_TD_RATES[60]}% — compounded quarterly, paid annually.`, "sb12_2026"),
        p("Unwithdrawn annual interest earns no extra interest; it can be auto-credited to an SB/bank account on mandate.", "savingsPage"),
      ],
      withdrawal: [p("A TD can be pledged to the President/Governor, RBI, scheduled/co-operative banks, corporations, local authorities or NHB-approved housing finance companies.", "savingsPage")],
      "early-exit": [
        p("Nothing can be withdrawn before 6 months.", "sb22_2023", "TD Para 8(a)"),
        p("1/2/3-year TD closed after 6 months but before 1 year: POSA rate for completed months.", "sb22_2023", "TD Para 8(b)"),
        p("2/3-year TD closed after 1 year: rate 2% below the 1-year (for 2y) or 2-year (for 3y) TD rate for completed years, quarterly compounding; part-year at POSA rate.", "sb22_2023", "TD Para 8(c)"),
        p("5-year TD: no premature closure before 4 years; after 4 years, POSA rate applies.", "sb22_2023", "TD Para 8(d)"),
        p("Interest already paid is recovered from the closure amount.", "sb22_2023", "TD Para 8(e)"),
      ],
      maturity: [
        p("Extension for the same tenure, at the rate on the maturity date — apply within 6 months (1y), 12 months (2y) or 18 months (3y/5y) of maturity; at most twice.", "tdRules", "Para 6"),
      ],
      death: [
        p("Payable to nominee or legal heirs; up to three surviving nominees/heirs may instead continue the account if eligible. Joint survivors own the account and may continue or close it.", "tdRules", "Para 10"),
      ],
      tax: [p("Only the 5-year TD qualifies for Section 80C.", "savingsPage")],
    },
  },

  MIS: {
    code: "MIS",
    name: "Monthly Income Scheme",
    status: "open",
    rateLabel: CURRENT_SCHEME_RATES.MIS.label,
    sources: ["savingsPage", "misRules", "sb07_2023"],
    topics: {
      eligibility: [p("Resident Indian citizens only; one or more accounts within the overall limit.", "savingsPage"), JOINT_TYPES, MINOR_TO_MAJOR],
      deposits: [
        p("One deposit, minimum ₹1,000, in multiples of ₹1,000.", "savingsPage"),
        p("Maximum ₹9 lakh in single and ₹15 lakh in joint — across all of an individual's MIS accounts.", "sb07_2023"),
      ],
      interest: [
        p(`Current rate ${CURRENT_SCHEME_RATES.MIS.rate}% p.a., paid monthly; unclaimed monthly interest earns nothing extra. Auto-credit to SB or ECS to a bank account.`, "savingsPage"),
      ],
      "early-exit": [
        p("Not before 1 year. Closed on or before 3 years: 2% of the deposit is deducted. After 3 years: 1% deducted.", "misRules", "Para 6"),
      ],
      maturity: [p("Closes after 5 years; no extension.", "savingsPage"), MATURED_SB_RATE],
      death: [p("The account may be closed and the deposit refunded under the General Rules, with interest up to the month before the refund.", "savingsPage")],
    },
  },

  SCSS: {
    code: "SCSS",
    name: "Senior Citizens' Savings Scheme",
    status: "open",
    rateLabel: CURRENT_SCHEME_RATES.SCSS.label,
    sources: ["savingsPage", "scssRules", "sb06_2023", "sb22_2023"],
    topics: {
      eligibility: [
        p("Resident Indian citizen aged 60+ on the opening date.", "savingsPage"),
        p("Aged 55–60 and retired (superannuation or otherwise): open within 3 months of receiving retirement benefits, with proof of the disbursal date.", "sb22_2023"),
        p("Retired Defence personnel (not civilian Defence employees): from age 50, subject to conditions.", "savingsPage"),
        p("Spouse of a government employee who died in harness after reaching 50 may open, subject to conditions.", "sb22_2023"),
        p("Single, or joint with spouse only; the whole deposit in a joint account is attributed to the first holder.", "savingsPage"),
      ],
      deposits: [
        p("One deposit in multiples of ₹1,000; maximum ₹30 lakh across all SCSS accounts of an individual.", "sb06_2023"),
        p("Excess deposit is refunded at once and earns only the POSA rate from deposit to refund.", "savingsPage"),
      ],
      interest: [
        p(`Current rate ${CURRENT_SCHEME_RATES.SCSS.rate}% p.a., paid quarterly (credited on 1 Apr/Jul/Oct/Jan); unclaimed interest earns nothing extra.`, "savingsPage"),
        p("TDS applies above the prescribed limit unless Form 15G/15H is filed.", "savingsPage"),
      ],
      "early-exit": [
        p("Can be closed any time. Before 1 year: no interest, and interest paid is recovered. 1–2 years: 1.5% of the deposit deducted. After 2 years: 1% deducted.", "scssRules", "Para 6"),
        p("Extended account closed within 1 year of extension: 1% deducted.", "sb22_2023"),
      ],
      maturity: [
        p("Matures after 5 years. Can be extended any number of times for 3-year blocks — apply within 1 year of maturity or of each block's end; rate on the maturity date applies.", "sb22_2023", "SCSS Para 8"),
      ],
      death: [p("From the day after death the account earns the POSA rate until it is closed.", "savingsPage")],
      tax: [p("Deposit qualifies for Section 80C.", "savingsPage")],
    },
  },

  PPF: {
    code: "PPF",
    name: "Public Provident Fund",
    status: "open",
    rateLabel: CURRENT_SCHEME_RATES.PPF.label,
    sources: ["savingsPage", "ppfRules", "sb22_2023"],
    topics: {
      eligibility: [
        p("Resident Indian individual; one account per person, plus one on behalf of each minor/person with disability under guardianship. No joint accounts.", "savingsPage"),
      ],
      deposits: [
        p("₹500 to ₹1.5 lakh per financial year, in multiples of ₹50, any number of instalments. The ₹1.5 lakh cap includes deposits in the minor's account.", "savingsPage"),
      ],
      interest: [
        p(`Current rate ${CURRENT_SCHEME_RATES.PPF.rate}% p.a., on the lowest balance between the 5th and month-end; credited yearly; tax-free.`, "savingsPage"),
      ],
      withdrawal: [
        p("Loan: from the end of year 1 until the end of year 5 after the year of opening; up to 25% of the balance at the end of the 2nd preceding year. Principal within 36 months; then 1% p.a. interest (6% if not repaid in 36 months). One loan a year.", "savingsPage"),
        p("Withdrawal: after 5 years from the end of the opening year, once a year, up to 50% of the lower of the balance at end of the 4th preceding year or the preceding year.", "savingsPage"),
      ],
      "early-exit": [
        p("After 5 years from the end of the opening year, only for: life-threatening disease of holder, spouse or dependent children; higher education of holder or dependent children; holder becoming NRI.", "savingsPage"),
        p("Interest is then 1% lower than credited, from opening or from the start of the current 5-year block.", "sb22_2023", "PPF Para 13"),
      ],
      maturity: [
        p("Matures 15 years after the end of the opening year. Retain without deposits indefinitely (one withdrawal a year), or extend in 5-year blocks with deposits — choose within 1 year of maturity.", "savingsPage"),
      ],
      death: [p("The account is closed; nominee/heirs cannot continue it. Interest runs till the end of the month before payment.", "savingsPage")],
      tax: [p("Deposits qualify for Section 80C; interest is tax-free.", "savingsPage")],
    },
  },

  SSA: {
    code: "SSA",
    name: "Sukanya Samriddhi Account",
    status: "open",
    rateLabel: CURRENT_SCHEME_RATES.SSY.label,
    sources: ["savingsPage", "ssaRules"],
    topics: {
      eligibility: [
        p("Opened by a guardian for a girl who has not yet turned 10; one account per girl.", "savingsPage"),
        p("Up to two girls per family; more only for twins/triplets in the first or second birth order, on affidavit with birth certificates.", "savingsPage"),
        p("Guardian operates till 18; then the account holder operates it.", "savingsPage"),
      ],
      deposits: [
        p("₹250 to ₹1.5 lakh per financial year, in multiples of ₹50; deposits allowed for 15 years from opening.", "savingsPage"),
        p("A year without the ₹250 minimum makes it a defaulted account — regularise within 15 years with ₹50 penalty per defaulted year plus the minimum deposits.", "savingsPage"),
      ],
      interest: [p(`Current rate ${CURRENT_SCHEME_RATES.SSY.rate}% p.a., on the lowest balance between the 5th and month-end; credited yearly; tax-free.`, "savingsPage")],
      withdrawal: [
        p("For education: up to 50% of the previous year-end balance, after she turns 18 or passes Class 10 (earlier of the two); lump sum or up to 5 yearly instalments, limited to actual fees.", "ssaRules", "Para 8"),
      ],
      "early-exit": [
        p("After 5 years only on extreme compassionate grounds: life-threatening disease of the holder, death of the operating guardian, or undue hardship.", "ssaRules", "Para 7"),
      ],
      maturity: [
        p("Matures 21 years from opening. May close earlier for her marriage (age 18+ on marriage date), on a notarised declaration — not earlier than 1 month before or later than 3 months after marriage.", "ssaRules", "Para 9"),
      ],
      death: [
        p("Closed on Form-2 with the death certificate; balance plus interest till death is paid to the guardian; POSA rate from death to closure.", "ssaRules", "Para 7"),
      ],
      tax: [p("Deposits qualify for Section 80C; interest is tax-free.", "savingsPage")],
    },
  },

  NSC: {
    code: "NSC",
    name: "National Savings Certificate (VIII Issue)",
    status: "open",
    rateLabel: CURRENT_SCHEME_RATES.NSC.label,
    sources: ["savingsPage", "nscRules"],
    topics: {
      eligibility: [p("Resident Indian citizens only; any number of accounts.", "savingsPage"), JOINT_TYPES, MINOR_TO_MAJOR],
      deposits: [p("Minimum ₹1,000 in multiples of ₹100; no maximum.", "savingsPage")],
      interest: [
        p(`Current rate ${CURRENT_SCHEME_RATES.NSC.rate}% p.a., compounded yearly; interest of years 1–4 is deemed reinvested; paid at maturity.`, "savingsPage"),
        p("Annual interest accrual certificate: from the post office or DoP internet banking.", "savingsPage", "SB Order 08/2025"),
      ],
      withdrawal: [p("Can be pledged/transferred as security to the President/Governor, RBI, banks, corporations, local authorities or NHB-approved housing finance companies.", "savingsPage")],
      "early-exit": [
        p("Only on: death of a holder, forfeiture by a Gazetted-officer pledgee, or court order.", "nscRules", "Para 7(1)"),
        p("Before 1 year: principal only. 1–3 years: POSA simple interest for complete months. After 3 years: the official table for the rate at issue.", "nscRules", "Para 7(2)–(4)"),
      ],
      maturity: [p("Matures 5 years from deposit.", "savingsPage")],
      death: [p("Paid to nominee/legal heirs, or transferred to them; on a joint holder's death, transferred to the survivors.", "nscRules", "Paras 8–9")],
      tax: [p("Deposit qualifies for Section 80C.", "savingsPage")],
    },
  },

  KVP: {
    code: "KVP",
    name: "Kisan Vikas Patra",
    status: "open",
    rateLabel: CURRENT_SCHEME_RATES.KVP.label,
    sources: ["savingsPage", "kvpRules"],
    topics: {
      eligibility: [p("Resident Indian citizens only; any number of accounts.", "savingsPage"), JOINT_TYPES, MINOR_TO_MAJOR],
      deposits: [p("Minimum ₹1,000 in multiples of ₹100; no maximum.", "savingsPage")],
      interest: [
        p(`Current rate ${CURRENT_SCHEME_RATES.KVP.rate}% p.a. compounded yearly — the deposit doubles; the doubling period is fixed by the rate on the opening date (115 months now).`, "savingsPage"),
      ],
      withdrawal: [p("Can be pledged/transferred as security to the same authorities as NSC/TD.", "savingsPage")],
      "early-exit": [
        p("Para 6(1) lists three grounds only: death of a holder, forfeiture by a Gazetted-officer pledgee, or court order.", "kvpRules", "Para 6(1)"),
        p("Payable: principal + POSA simple interest for complete months; if closed after 2½ years, the official Para 6(3) table for the rate at opening.", "kvpRules", "Para 6(2)–(3)"),
      ],
      maturity: [p("The deposit doubles on maturity; maturity period is set by the rate at opening.", "savingsPage")],
      death: [p("Paid to nominee, else legal heirs; or transferred to them / to joint survivors.", "kvpRules", "Paras 8–9")],
    },
  },

  MSSC: {
    code: "MSSC",
    name: "Mahila Samman Savings Certificate",
    status: "closed-new",
    statusNote: "New accounts were available only till 31.03.2025. Existing certificates are serviced till maturity.",
    rateLabel: CURRENT_SCHEME_RATES.MSSC.label,
    sources: ["savingsPage", "msscRules", "sb03_2025"],
    topics: {
      eligibility: [p("A woman for herself, or a guardian for a minor girl — new accounts only till 31.03.2025.", "sb03_2025")],
      deposits: [p("₹1,000 to ₹2 lakh, in multiples of ₹100, per account or across all accounts of the holder; 3-month gap between accounts.", "savingsPage")],
      interest: [p("7.5% p.a., compounded quarterly; TDS above the prescribed limit unless 15G/15H.", "savingsPage")],
      withdrawal: [p("One withdrawal of up to 40% of the eligible balance after 1 year, before maturity.", "savingsPage")],
      "early-exit": [
        p("On death of the holder, or life-threatening disease / death of the guardian: scheme rate applies.", "savingsPage"),
        p("Any other reason after 6 months: interest 2% below the scheme rate.", "savingsPage"),
      ],
      maturity: [p("Paid 2 years from opening.", "savingsPage")],
      death: [p("Death is a premature-closure ground; interest at the scheme rate.", "savingsPage")],
    },
  },
};

// ─── nomination & death-claim rules shared by every scheme ──────────────────

export const NOMINATION_RULES: RulePoint[] = [
  p("Up to four nominees, with a share for each and whether each takes as owner or as trustee for legal heirs (Form GSPR-10).", "savingsPage", "GSPR Rule 14"),
  p("Changing or cancelling a nomination is free — the ₹50 fee was deleted.", "sb05_2025"),
  p("NRIs can be nominees; payment to them is on non-repatriation basis.", "sb16_2023", "GSPR Rule 14(9)"),
  p("Several surviving nominees share as specified, else equally; a deceased nominee's share goes to the survivors in proportion.", "gspr2018", "Rule 15(3)–(4)"),
  p("A minor nominee is paid through the person the depositor appointed, else the minor's guardian.", "gspr2018", "Rule 15(5)"),
];

export const CLAIM_TIMELINE: RulePoint = p(
  "Prescribed norm once documents are complete: one working day where a nomination exists, seven working days otherwise. No separate sanction memo or inspector verification is needed for a complete claim.",
  "sb01_2023",
);

export interface ClaimRouteInput {
  /** A joint holder is still alive. */
  jointSurvivor: boolean;
  nomination: boolean;
  /** Claimant already holds probate / letters of administration / succession certificate / Tahsildar-level legal-heir certificate. */
  legalDocument: boolean;
  /** Eligible balance does not exceed ₹5 lakh. */
  upTo5Lakh: boolean;
  /** A dispute has been raised before the accounts office. */
  dispute: boolean;
}

export interface ClaimRoute {
  id: "survivor" | "nominee" | "dispute" | "legal-document" | "small-balance" | "need-document";
  title: string;
  summary: string;
  documents: string[];
  forms: string[];
  timeline?: string;
  ready: boolean;
  refs: RulePoint[];
}

const CLAIM_FORM = "Claim form — GSPR-11 'Claim Form (Deceased)' (India Post forms page: 'Application for settlement of deceased claim case')";
const ORIGINAL_RECORD = "Passbook / deposit receipt / account statement — original";
const DEATH_CERT = "Death certificate of the account holder";
const HEIR_ID = "Identity proof of the legal heir (KYC document, verified against the original)";

export function deceasedClaimRoute(i: ClaimRouteInput): ClaimRoute {
  if (i.jointSurvivor) {
    return {
      id: "survivor",
      title: "Surviving joint holder",
      summary: "The account continues in the name of the surviving holder(s); where one holder survives, the joint account is converted into a single account. Show the death certificate and the original record at the accounts office.",
      documents: [DEATH_CERT, ORIGINAL_RECORD, "Identity proof of the surviving holder"],
      forms: [],
      ready: true,
      refs: [p("Joint → single conversion allowed for a single surviving joint holder.", "sb16_2023", "GSPR Rule 8(3)"), POSB_RULE_BOOK.SB.topics.death![0]],
    };
  }
  if (i.nomination) {
    return {
      id: "nominee",
      title: "Nominee claim",
      summary: "Nominees apply on the claim form with proof of death; shares follow the nomination, else equal.",
      documents: [DEATH_CERT, "Death certificate of any nominee who has also died", "Identity proof of each surviving nominee", ORIGINAL_RECORD],
      forms: [CLAIM_FORM],
      timeline: "1 working day after a complete claim (prescribed norm)",
      ready: true,
      refs: [p("Nominee applies in Form 11 with proof of death.", "gspr2018", "Rule 15(2)"), p("Surviving nominees submit an identity document.", "sb16_2023", "GSPR Rule 15(7)"), CLAIM_TIMELINE],
    };
  }
  if (i.dispute) {
    return {
      id: "dispute",
      title: "No nomination — dispute raised",
      summary: "Once a dispute is raised before payment, only a court-issued succession certificate is accepted, whatever the amount.",
      documents: ["Succession certificate issued by the court (Indian Succession Act, 1925)", CLAIM_FORM, ORIGINAL_RECORD, DEATH_CERT, HEIR_ID],
      forms: [CLAIM_FORM],
      ready: i.legalDocument,
      ...(i.legalDocument ? { timeline: "7 working days after a complete claim (prescribed norm)" } : {}),
      refs: [p("Dispute before payment → court succession certificate only.", "sb16_2023", "GSPR Rule 15(6) proviso")],
    };
  }
  if (i.legalDocument) {
    return {
      id: "legal-document",
      title: "No nomination — with a legal document",
      summary: "Paid on probate, letters of administration, a court succession certificate, or a legal-heir certificate from a revenue authority not below Tahsildar.",
      documents: ["Probate / letters of administration / succession certificate / legal-heir certificate (Tahsildar or above)", CLAIM_FORM, ORIGINAL_RECORD, DEATH_CERT, HEIR_ID],
      forms: [CLAIM_FORM],
      timeline: "7 working days after a complete claim (prescribed norm)",
      ready: true,
      refs: [p("Legal-heir certificate from Tahsildar-level authority accepted alongside court documents.", "sb16_2023", "GSPR Rule 15(6)"), CLAIM_TIMELINE],
    };
  }
  if (i.upTo5Lakh) {
    return {
      id: "small-balance",
      title: "No nomination — balance up to ₹5 lakh",
      summary: "Where no probate/succession/legal-heir certificate is produced within six months of death, the authorised officer may pay the rightful claimant on affidavit, disclaimer and indemnity (reasons recorded).",
      documents: [DEATH_CERT, ORIGINAL_RECORD, "Affidavit — Form 13 (GSPR-13)", "Letter of disclaimer — Form 14 (GSPR-14), from other legal heirs", "Bond of indemnity — Form 15 (GSPR-15)", HEIR_ID],
      forms: [CLAIM_FORM, "Form 13 (Affidavit)", "Form 14 (Letter of disclaimer)", "Form 15 (Letter of indemnity)"],
      timeline: "7 working days after a complete claim (prescribed norm)",
      ready: true,
      refs: [p("Up to ₹5 lakh without nomination, where no legal document is produced within six months of death: Form 11 + Forms 13, 14, 15 + death certificate + original record + heir's ID.", "sb16_2023", "GSPR Rule 15(6)(i)"), CLAIM_TIMELINE],
    };
  }
  return {
    id: "need-document",
    title: "No nomination — balance above ₹5 lakh",
    summary: "Obtain one of: probate, letters of administration, a court succession certificate, or a legal-heir certificate from a revenue authority not below Tahsildar. Then file with the claim form.",
    documents: ["One of: probate / letters of administration / succession certificate / legal-heir certificate (Tahsildar or above)", CLAIM_FORM, ORIGINAL_RECORD, DEATH_CERT, HEIR_ID],
    forms: [CLAIM_FORM],
    ready: false,
    refs: [p("Above ₹5 lakh: court document or Tahsildar-level legal-heir certificate required.", "sb16_2023", "GSPR Rule 15(6)(ii)")],
  };
}

// ─── early-exit engine — which door is open after N months ─────────────────

export interface EarlyExitVerdict {
  status: "open" | "locked" | "restricted" | "matured";
  headline: string;
  payout: string;
  ref: RulePoint;
  /** Month the door opens, when currently locked. */
  opensAtMonth?: number;
}

export interface EarlyExitOptions {
  /** TD tenure in years. */
  tdYears?: 1 | 2 | 3 | 5;
  /** SCSS: months since the last extension, if extended. */
  monthsSinceExtension?: number;
}

const pick = (code: PosbCode, idx: number) => POSB_RULE_BOOK[code].topics["early-exit"]![idx];

export function earlyExitVerdict(code: PosbCode, monthsHeld: number, opts: EarlyExitOptions = {}): EarlyExitVerdict {
  const m = Math.max(0, Math.floor(monthsHeld));
  switch (code) {
    case "SB":
      return { status: "open", headline: "Close any working day", payout: "Balance with interest up to the previous month.", ref: pick("SB", 0) };
    case "RD":
      if (m >= 60) return { status: "matured", headline: "Matured", payout: "Full maturity value; extension or retention options apply.", ref: POSB_RULE_BOOK.RD.topics.maturity![0] };
      if (m < 36) return { status: "locked", headline: `Locked — opens at 36 months (${36 - m} to go)`, payout: "Premature closure not allowed yet (a death claim is separate).", ref: pick("RD", 0), opensAtMonth: 36 };
      return { status: "open", headline: "Premature closure allowed", payout: `Interest at the POSA rate (${sb}%) instead of the RD rate; not before advance-deposit period ends.`, ref: pick("RD", 0) };
    case "TD": {
      const y = opts.tdYears ?? 5;
      const term = y * 12;
      if (m >= term) return { status: "matured", headline: "Matured", payout: "Deposit with interest; extension window applies.", ref: POSB_RULE_BOOK.TD.topics.maturity![0] };
      if (m < 6) return { status: "locked", headline: `Locked — opens at 6 months (${6 - m} to go)`, payout: "No withdrawal before 6 months.", ref: pick("TD", 0), opensAtMonth: 6 };
      if (y === 5) {
        if (m < 48) return { status: "locked", headline: `5-year TD locked till 4 years (${48 - m} months to go)`, payout: "No premature closure before 4 years.", ref: pick("TD", 3), opensAtMonth: 48 };
        return { status: "open", headline: "Premature closure allowed", payout: `Interest at the POSA rate (${sb}%); interest already paid is recovered.`, ref: pick("TD", 3) };
      }
      if (m < 12) return { status: "open", headline: "Allowed — POSA rate", payout: `POSA rate (${sb}%) for completed months; interest already paid is recovered.`, ref: pick("TD", 1) };
      const base = y === 2 ? CURRENT_TD_RATES[12] : CURRENT_TD_RATES[24];
      return {
        status: "open",
        headline: "Allowed — reduced TD rate",
        payout: `Completed years at ${y === 2 ? "1-year" : "2-year"} TD rate − 2% (today ${base}% − 2 = ${(base - 2).toFixed(1)}%; the rate at deposit governs), quarterly compounding; part-year at POSA rate. Interest paid is recovered.`,
        ref: pick("TD", 2),
      };
    }
    case "MIS":
      if (m >= 60) return { status: "matured", headline: "Matured", payout: "Deposit refunded; after maturity only POSA interest accrues.", ref: POSB_RULE_BOOK.MIS.topics.maturity![0] };
      if (m < 12) return { status: "locked", headline: `Locked — opens at 1 year (${12 - m} months to go)`, payout: "No premature closure before 1 year.", ref: pick("MIS", 0), opensAtMonth: 12 };
      return { status: "open", headline: m <= 36 ? "Allowed — 2% deduction" : "Allowed — 1% deduction", payout: `${m <= 36 ? "2%" : "1%"} of the deposit is deducted; the rest is paid.`, ref: pick("MIS", 0) };
    case "SCSS":
      if (opts.monthsSinceExtension !== undefined && opts.monthsSinceExtension < 12)
        return { status: "open", headline: "Allowed — 1% deduction (within 1 year of extension)", payout: "1% of the deposit is deducted.", ref: pick("SCSS", 1) };
      if (m >= 60 && opts.monthsSinceExtension === undefined) return { status: "matured", headline: "Matured", payout: "Deposit repaid; can extend in 3-year blocks within 1 year.", ref: POSB_RULE_BOOK.SCSS.topics.maturity![0] };
      if (m < 12) return { status: "open", headline: "Allowed — no interest", payout: "No interest; any interest already paid is recovered from the deposit.", ref: pick("SCSS", 0) };
      return { status: "open", headline: m < 24 ? "Allowed — 1.5% deduction" : "Allowed — 1% deduction", payout: `${m < 24 ? "1.5%" : "1%"} of the deposit is deducted.`, ref: pick("SCSS", 0) };
    case "PPF":
      return { status: "restricted", headline: "Only on specified grounds, after 5 years from the end of the opening year", payout: "Life-threatening illness, higher education, or becoming NRI — interest 1% lower than credited.", ref: pick("PPF", 0) };
    case "SSA":
      return { status: "restricted", headline: m < 60 ? `Compassionate closure opens after 5 years (${60 - m} months to go)` : "Only on extreme compassionate grounds", payout: "Life-threatening disease, death of operating guardian, or undue hardship. Death of the girl: closed at once.", ref: pick("SSA", 0), opensAtMonth: m < 60 ? 60 : undefined };
    case "NSC":
      if (m >= 60) return { status: "matured", headline: "Matured", payout: "Maturity value payable.", ref: POSB_RULE_BOOK.NSC.topics.maturity![0] };
      return {
        status: "restricted",
        headline: "Only on death, pledgee forfeiture or court order",
        payout: m < 12 ? "Principal only." : m < 36 ? `Principal + POSA simple interest (${sb}%) for complete months.` : "Amount per official Para 7(4) table for the rate at issue — counter quotes.",
        ref: pick("NSC", 1),
      };
    case "KVP":
      return {
        status: "restricted",
        headline: "Only on death, pledgee forfeiture or court order",
        payout: m < 30 ? `Principal + POSA simple interest (${sb}%) for complete months.` : "Amount per official Para 6(3) table for the rate at opening — counter quotes.",
        ref: pick("KVP", 1),
      };
    case "MSSC":
      if (m >= 24) return { status: "matured", headline: "Matured", payout: "Eligible balance paid.", ref: POSB_RULE_BOOK.MSSC.topics.maturity![0] };
      if (m < 6) return { status: "restricted", headline: `Only on death / compassionate grounds for now (${6 - m} months to general closure)`, payout: "Scheme rate on those grounds.", ref: pick("MSSC", 0), opensAtMonth: 6 };
      return { status: "open", headline: "Allowed for any reason", payout: "Interest 2% below the scheme rate (scheme rate on death/compassionate grounds).", ref: pick("MSSC", 1) };
  }
}

/** Short lock-in line for the Customer Adviser cards. */
export const LOCK_IN_SUMMARY: Record<PosbCode, { label: string; firstExitMonth: number | null }> = {
  SB: { label: "No lock-in", firstExitMonth: 0 },
  RD: { label: "Early exit after 3 years (at POSA rate)", firstExitMonth: 36 },
  TD: { label: "5-yr TD: early exit only after 4 years", firstExitMonth: 48 },
  MIS: { label: "Early exit after 1 year (2% / 1% deduction)", firstExitMonth: 12 },
  SCSS: { label: "Exit any time (no interest before 1 year; 1.5%/1% deduction later)", firstExitMonth: 0 },
  PPF: { label: "Locked 15 years; partial withdrawal from year 6; early closure only on specified grounds", firstExitMonth: null },
  SSA: { label: "Locked till 18 / 21 years; compassionate closure after 5 years", firstExitMonth: null },
  NSC: { label: "Locked 5 years (exit only on death/court/forfeiture)", firstExitMonth: null },
  KVP: { label: "Locked till doubling (exit only on death/court/forfeiture)", firstExitMonth: null },
  MSSC: { label: "Closed to new accounts", firstExitMonth: null },
};

/** Text form for DAK AI — one section per scheme, plus nomination & claims. */
export function ruleBookAsSections(): { heading: string; text: string }[] {
  const cite = (r: RulePoint) => `${r.text} [${RULE_SOURCES[r.src].label}${r.ref ? `, ${r.ref}` : ""}]`;
  const out: { heading: string; text: string }[] = [];
  for (const book of Object.values(POSB_RULE_BOOK)) {
    const lines: string[] = [`${book.name} (${book.code}) — current rate ${book.rateLabel}.`];
    if (book.statusNote) lines.push(book.statusNote);
    for (const [topic, points] of Object.entries(book.topics) as [RuleTopic, RulePoint[]][]) {
      lines.push(`${RULE_TOPIC_LABELS[topic]}: ${points.map(cite).join(" ")}`);
    }
    out.push({ heading: `${book.name} — rules`, text: lines.join("\n") });
  }
  out.push({ heading: "Nomination rules (all POSB schemes)", text: NOMINATION_RULES.map(cite).join("\n") });
  const routes: ClaimRouteInput[] = [
    { jointSurvivor: true, nomination: false, legalDocument: false, upTo5Lakh: true, dispute: false },
    { jointSurvivor: false, nomination: true, legalDocument: false, upTo5Lakh: true, dispute: false },
    { jointSurvivor: false, nomination: false, legalDocument: false, upTo5Lakh: true, dispute: false },
    { jointSurvivor: false, nomination: false, legalDocument: false, upTo5Lakh: false, dispute: false },
    { jointSurvivor: false, nomination: false, legalDocument: true, upTo5Lakh: false, dispute: false },
    { jointSurvivor: false, nomination: false, legalDocument: true, upTo5Lakh: true, dispute: true },
  ];
  out.push({
    heading: "Deceased depositor claims (POSB) — routes and documents",
    text: [
      ...routes.map((r) => {
        const route = deceasedClaimRoute(r);
        return `${route.title}: ${route.summary} Documents: ${route.documents.join("; ")}.${route.timeline ? ` Timeline: ${route.timeline}.` : ""} ${route.refs.map(cite).join(" ")}`;
      }),
      cite(CLAIM_TIMELINE),
    ].join("\n"),
  });
  return out;
}
