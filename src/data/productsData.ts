import { pct, RATE_PERIOD_SHORT } from "@/data/currentSchemeRates";
/**
 * DAK 360 — Products & Services Hub Data Store
 * 11 product categories: Savings A/c, RD, TD, MIS, SCSS, NSC, KVP, SSA, PLI, RPLI, IPPB, Postal Services
 * Each with: overview, eligibility, documents, interest rates, claim process, FAQs, official references
 * Plus: historical interest rates (2015-2026) for Financial Intelligence
 */

// ============================================================================
// PRODUCT CATEGORIES
// ============================================================================

export type ProductCategory =
  | "Savings Account"
  | "RD"
  | "TD"
  | "MIS"
  | "SCSS"
  | "NSC"
  | "KVP"
  | "SSA"
  | "PPF"
  | "MSSC"
  | "PMC"
  | "PLI"
  | "RPLI"
  | "IPPB"
  | "Postal Services";

export type ProductTag = "Savings" | "Investment" | "Insurance" | "Banking" | "Mail" | "Parcel" | "Logistics" | "Express" | "Tax Benefit" | "Long Term" | "Women" | "Short Term" | "Benefit" | "Children";

export interface ProductFAQ {
  q: string;
  a: string;
}

export interface ProductDocument {
  name: string;
  required: boolean;
  notes?: string;
}

export interface OfficialReference {
  title: string;
  source: string;
  url?: string;
  date?: string;
}

export interface Product {
  id: string;
  code: string; // SB, RD, TD, MIS, SCSS, NSC, KVP, SSA, PLI, RPLI, IPPB, POSTAL
  name: string;
  fullName: string;
  shortName: string;
  category: ProductCategory;
  tags: ProductTag[];
  icon: string;
  color: string;
  tagline: string;
  overview: string;
  eligibility: string[];
  documents: ProductDocument[];
  interestRate: string;
  interestRateValue: number | null; // numeric for comparison; null if N/A (e.g., IPPB/Postal)
  compounding: string;
  minInvestment: string;
  maxInvestment: string;
  tenure: string;
  taxBenefit: boolean;
  riskLevel: string;
  claimProcess: string[];
  faqs: ProductFAQ[];
  references: OfficialReference[];
  lastUpdated: string;
}

// ============================================================================
// PRODUCTS DATA (24 products)
// ============================================================================

export const products: Product[] = [
  {
    id: "prod-sb",
    code: "SB",
    name: "Savings Account",
    fullName: "Post Office Savings Account (POSB)",
    shortName: "Savings A/c",
    category: "Savings Account",
    tags: ["Savings", "Banking"],
    icon: "🏦",
    color: "#dc2626",
    tagline: "Foundational savings account for every Indian",
    overview:
      "The Post Office Savings Bank (POSB) account is the most accessible savings instrument in India, available at all 1.55 lakh post offices. It serves as the backbone of financial inclusion, allowing any Indian citizen to open an account with just ₹500. Interest is calculated on the minimum balance between the 10th and the last day of each month and credited annually. The account supports cheque facility, ATM-cum-debit cards (in CBS-enabled offices), and seamless fund transfer via NEFT/IMPS. POSB is the gateway account for all other small savings schemes — RD, TD, MIS, SCSS, NSC, KVP, PPF, and SSA can only be opened by an existing POSB account holder. No TDS is deducted on POSB interest, making it tax-efficient for small savers.",
    eligibility: [
      "Single adult or joint account (up to 3 adults)",
      "Guardian on behalf of a minor or person of unsound mind",
      "A minor above 10 years can open in own name",
      "Indian citizenship required; NRI not eligible",
    ],
    documents: [
      { name: "Aadhaar Card", required: true, notes: "Mandatory for KYC" },
      { name: "PAN Card", required: true, notes: "Or Form 60 if PAN not available" },
      { name: "Two recent passport-size photographs", required: true },
      { name: "Address proof (Aadhaar/Voter ID/Utility bill)", required: true },
      { name: "Initial deposit (₹500 minimum)", required: true },
      { name: "Nomination form (Form 1 or 2)", required: false, notes: "Recommended" },
    ],
    interestRate: `${pct("SB")} p.a. (${RATE_PERIOD_SHORT})`,
    interestRateValue: 4.0,
    compounding: "Yearly (calculated on min balance 10th-31st of each month)",
    minInvestment: "₹500",
    maxInvestment: "No limit",
    tenure: "No fixed tenure (continuous)",
    taxBenefit: false,
    riskLevel: "Sovereign Guaranteed",
    claimProcess: [
      "Account holder visits the post office with passbook and ID proof",
      "Submit withdrawal slip (SB-7) or use ATM/cheque",
      "For closure: submit account closure form along with passbook and KYC",
      "Balance is paid in cash (up to ₹20,000) or cheque/NEFT (above ₹20,000)",
      "In case of death: nominee claims via Form B with death certificate",
    ],
    faqs: [
      { q: "Is POSB interest taxable?", a: "Yes, POSB interest is taxable as 'Income from Other Sources'. However, no TDS is deducted. Up to ₹10,000 per year is exempt under Section 80TTA (for individuals/HUF)." },
      { q: "Can I transfer my POSB account to another post office?", a: "Yes, POSB accounts are transferable to any CBS-enabled post office across India free of cost. Submit a transfer request at your home office." },
      { q: "What is the minimum balance penalty?", a: "If balance falls below ₹500 between 10th and last day of month, account enters 'silent' status. After 3 financial years of inactivity, account becomes dormant and is closed." },
      { q: "Can I get ATM card with POSB?", a: "Yes, CBS-enabled post offices issue RuPay ATM-cum-debit cards. Usable at all bank ATMs and for online transactions." },
    ],
    references: [
      { title: "SB Order 12/2026 — Q3 FY 2026-27 rates unchanged", source: "Directorate of Posts", date: "2026-09-30" },
      { title: "POSB Manual — Account Opening & Operations", source: "Department of Posts", date: "2024" },
      { title: "Government Savings Promotion Act, 1873", source: "Ministry of Finance" },
    ],
    lastUpdated: "2026-10-31",
  },
  {
    id: "prod-rd",
    code: "RD",
    name: "Recurring Deposit",
    fullName: "Post Office Recurring Deposit (5-Year RD)",
    shortName: "RD",
    category: "RD",
    tags: ["Savings", "Investment"],
    icon: "📅",
    color: "#ea580c",
    tagline: "Build savings with monthly discipline over 5 years",
    overview:
      "The 5-year Recurring Deposit (RD) is the most popular small savings scheme for salaried individuals and small savers. You deposit a fixed amount every month for 5 years and receive the maturity value with compounded interest at the end. RD is ideal for building a corpus through systematic monthly savings — for goals like children's education, marriage, or a vehicle purchase. The scheme offers a loan facility of up to 50% of the deposit after 1 year. Default on monthly deposit attracts a small penalty (₹1 per ₹100 per month of default). After 3 defaults, the account becomes discontinued but can be revived within 2 months. Interest is compounded quarterly, ensuring steady growth.",
    eligibility: [
      "Single adult or joint account (up to 3 adults)",
      "Guardian on behalf of a minor",
      "Minor above 10 years in own name",
      "NRI not eligible",
    ],
    documents: [
      { name: "Existing POSB Savings Account passbook", required: true, notes: "Mandatory — RD linked to SB" },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true },
      { name: "Passport-size photograph", required: true },
      { name: "RD Account Opening Form (AOF-1)", required: true },
      { name: "Nomination form", required: false, notes: "Recommended" },
      { name: "Monthly deposit mandate (SB debit or cash)", required: true },
    ],
    interestRate: `${pct("RD")} p.a. (${RATE_PERIOD_SHORT})`,
    interestRateValue: 6.7,
    compounding: "Quarterly",
    minInvestment: "₹100/month (multiples of ₹10)",
    maxInvestment: "No limit",
    tenure: "5 years (60 months)",
    taxBenefit: false,
    riskLevel: "Sovereign Guaranteed",
    claimProcess: [
      "On maturity (5 years), the RD account holder visits the post office with passbook",
      "Submit RD closure form (no separate claim needed if SB-linked)",
      "Maturity amount auto-credited to linked POSB account",
      "Premature closure allowed after 3 years (with penalty: interest rate = SB rate for the entire period)",
      "In case of death before maturity: nominee gets deposit + interest up to date of death at RD rate",
    ],
    faqs: [
      { q: "What happens if I miss a monthly deposit?", a: "A default fee of ₹1 per ₹100 per month of default is charged. After 3 defaults, the account becomes discontinued. You can revive it by paying all pending dues + default fees within 2 months." },
      { q: "Can I take a loan against my RD?", a: "Yes, after 1 year of opening and up to 50% of the deposit amount. Loan interest = RD rate + 2%. Repay within the RD tenure." },
      { q: "Is RD interest taxable?", a: "Yes, fully taxable as 'Income from Other Sources'. No TDS deducted by post office; you must declare in ITR." },
      { q: "Can I extend my RD beyond 5 years?", a: "No, 5-year RD cannot be extended. Open a new RD on maturity for continued savings." },
    ],
    references: [
      { title: "SB Order 12/2026 — Q3 FY 2026-27 rates unchanged", source: "Directorate of Posts", date: "2026-09-30" },
      { title: "Government Savings Promotion Act, 1873 (RD Rules)", source: "Ministry of Finance" },
      { title: "POSB Manual — RD Operations", source: "Department of Posts", date: "2024" },
    ],
    lastUpdated: "2026-10-31",
  },
  {
    id: "prod-td",
    code: "TD",
    name: "Time Deposit",
    fullName: "Post Office Time Deposit (1/2/3/5 Year TD)",
    shortName: "TD",
    category: "TD",
    tags: ["Investment"],
    icon: "📆",
    color: "#d97706",
    tagline: "Fixed-term deposit with quarterly compounding",
    overview:
      "The Post Office Time Deposit (TD) is a lump-sum investment for a fixed period — 1, 2, 3, or 5 years. Unlike bank FDs, post office TD compounds interest quarterly, resulting in higher effective yield. The 5-year TD qualifies for Section 80C tax deduction (up to ₹1.5 lakh per year). TD is ideal for parking lump sums — bonus, retirement benefits, matured amounts — for a known period. Premature closure is allowed after 6 months with penalty. Interest is payable annually (credited to linked SB account) or compounded (paid on maturity), depending on the option chosen. TD accounts can be transferred to any CBS-enabled post office.",
    eligibility: [
      "Single adult or joint account (up to 3 adults)",
      "Guardian on behalf of a minor",
      "Minor above 10 years in own name",
      "NRI not eligible",
    ],
    documents: [
      { name: "Existing POSB Savings Account passbook", required: true },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true, notes: "Mandatory for 80C claim" },
      { name: "Passport-size photograph", required: true },
      { name: "TD Account Opening Form", required: true },
      { name: "Lump-sum deposit (cheque/cash/NEFT)", required: true },
    ],
    interestRate: `${pct("TD", 12)}-${pct("TD", 60)} p.a. (${RATE_PERIOD_SHORT}, varies by tenure)`,
    interestRateValue: 7.5,
    compounding: "Quarterly",
    minInvestment: "₹1,000 (multiples of ₹100)",
    maxInvestment: "No limit",
    tenure: "1, 2, 3, or 5 years",
    taxBenefit: true,
    riskLevel: "Sovereign Guaranteed",
    claimProcess: [
      "On maturity, visit post office with TD certificate and SB passbook",
      "Submit TD closure form (or auto-credit if SB-linked)",
      "Maturity amount (principal + compounded interest) credited to linked SB",
      "Premature closure (SB Order 22/2023): none before 6 months; 1/2/3-yr TD between 6–12 months earns the POSA rate; 2/3-yr TD after 1 year earns 2% below the 1-yr/2-yr TD rate; 5-yr TD only after 4 years, at the POSA rate",
      "In case of death: nominee claims with death certificate; interest paid at contracted rate up to death",
    ],
    faqs: [
      { q: "Which TD tenure qualifies for 80C?", a: "Only the 5-year TD qualifies for Section 80C deduction (up to ₹1.5 lakh/year). 1, 2, 3-year TDs do not qualify." },
      { q: "How is TD interest paid?", a: "Interest can be credited annually to your linked SB account (monthly income style) or compounded and paid on maturity. Choose at the time of opening." },
      { q: "Can I break my TD before maturity?", a: "Yes, after 6 months from opening. However, interest will be paid at SB rate (currently 4%) for the entire period — not the TD rate." },
      { q: "Is TD interest taxable?", a: "Yes, fully taxable. TDS of 10% is deducted if interest exceeds ₹40,000/year (₹50,000 for senior citizens). 80C deduction applies only to 5-year TD." },
    ],
    references: [
      { title: "SB Order 12/2026 — Q3 FY 2026-27 rates unchanged", source: "Directorate of Posts", date: "2026-09-30" },
      { title: "Government Savings Promotion Act, 1873 (TD Rules)", source: "Ministry of Finance" },
      { title: "Income Tax Section 80C — TD Deduction", source: "Income Tax Department" },
    ],
    lastUpdated: "2026-10-31",
  },
  {
    id: "prod-mis",
    code: "MIS",
    name: "Monthly Income Scheme",
    fullName: "Post Office Monthly Income Scheme (MIS)",
    shortName: "MIS",
    category: "MIS",
    tags: ["Investment"],
    icon: "💰",
    color: "#b91c1c",
    tagline: "Earn guaranteed monthly income on your lump sum",
    overview:
      "The Monthly Income Scheme (MIS) is designed for retirees, pensioners, and anyone seeking a regular monthly income from a lump-sum investment. You invest once and receive fixed monthly interest payouts for 5 years, with the principal returned at maturity. The interest is credited to your linked POSB account on the same date every month. MIS is ideal for senior citizens who want predictable income without depleting their capital. The scheme allows premature closure after 1 year with deductions (2% if closed between 1-3 years, 1% if closed between 3-5 years). Joint accounts (up to 3 adults) allow shared income. The maximum investment limit is ₹9 lakh for a single account and ₹15 lakh for a joint account.",
    eligibility: [
      "Single adult or joint account (up to 3 adults)",
      "Guardian on behalf of a minor (only after minor turns 10)",
      "NRI not eligible",
    ],
    documents: [
      { name: "Existing POSB Savings Account passbook", required: true, notes: "For monthly interest credit" },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true },
      { name: "Passport-size photograph", required: true },
      { name: "MIS Account Opening Form", required: true },
      { name: "Lump-sum deposit (₹1,000 to ₹9,00,000)", required: true },
    ],
    interestRate: `${pct("MIS")} p.a. (${RATE_PERIOD_SHORT})`,
    interestRateValue: 7.4,
    compounding: "Monthly (paid out, not compounded)",
    minInvestment: "₹1,000 (multiples of ₹1,000)",
    maxInvestment: "₹9,00,000 (single) / ₹15,00,000 (joint)",
    tenure: "5 years",
    taxBenefit: false,
    riskLevel: "Sovereign Guaranteed",
    claimProcess: [
      "Monthly interest auto-credited to linked SB account on the same date each month",
      "On maturity (5 years), principal auto-returned to SB account — no claim needed",
      "Premature closure between 1-3 years: deduction of 2% from deposit",
      "Premature closure between 3-5 years: deduction of 1% from deposit",
      "Death before maturity: principal + interest up to death date paid to nominee at contracted rate",
    ],
    faqs: [
      { q: "How is the monthly interest calculated?", a: "Interest = Principal × 7.4% / 12. For ₹9,00,000 investment, monthly interest = ₹5,550. Credited to your SB account on the same date every month." },
      { q: "Can I get the monthly interest in cash?", a: "No, monthly interest is credited only to your linked POSB SB account. You can withdraw from SB via cheque/ATM." },
      { q: "What if I close MIS prematurely?", a: "Allowed after 1 year. Deduction: 2% of deposit (1-3 years), 1% of deposit (3-5 years). Interest paid at contracted rate up to closure date." },
      { q: "Is MIS interest taxable?", a: "Yes, fully taxable. No TDS deducted by post office. You must declare in ITR as 'Income from Other Sources'." },
    ],
    references: [
      { title: "SB Order 12/2026 — Q3 FY 2026-27 rates unchanged", source: "Directorate of Posts", date: "2026-09-30" },
      { title: "Government Savings Promotion Act, 1873 (MIS Rules)", source: "Ministry of Finance" },
    ],
    lastUpdated: "2026-10-31",
  },
  {
    id: "prod-scss",
    code: "SCSS",
    name: "Senior Citizen Savings Scheme",
    fullName: "Senior Citizen Savings Scheme (SCSS)",
    shortName: "SCSS",
    category: "SCSS",
    tags: ["Investment"],
    icon: "👴",
    color: "#991b1b",
    tagline: "Higher interest for citizens aged 60+",
    overview:
      "The Senior Citizen Savings Scheme (SCSS) is a government-backed scheme exclusively for senior citizens (60+ years). It offers one of the highest interest rates among small savings schemes — currently 8.2% p.a., payable quarterly. The tenure is 5 years, extendable by 3 years on maturity. Investment qualifies for Section 80C deduction (up to ₹1.5 lakh). Maximum investment limit is ₹30 lakh (raised in Budget 2023). Interest is credited quarterly to the linked SB account. Premature closure is allowed after 1 year with penalty (1.5% if 1-2 years, 1% if after 2 years). SCSS is the go-to scheme for retirees seeking regular income with capital protection and tax benefits.",
    eligibility: [
      "Indian citizen aged 60 years or above",
      "Retired civilian employees aged 55+ (within 1 month of retirement)",
      "Retired defence personnel aged 50+ (within 1 month of retirement)",
      "NRI not eligible",
    ],
    documents: [
      { name: "Age proof (Aadhaar/Voter ID/PAN with DOB)", required: true, notes: "Must prove 60+ years" },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true, notes: "Mandatory for 80C" },
      { name: "Passport-size photograph", required: true },
      { name: "Existing POSB Savings Account passbook", required: true },
      { name: "For retired employees: retirement certificate", required: false, notes: "If availing 55+/50+ relaxation" },
    ],
    interestRate: `${pct("SCSS")} p.a. (${RATE_PERIOD_SHORT})`,
    interestRateValue: 8.2,
    compounding: "Quarterly (paid out, not compounded)",
    minInvestment: "₹1,000 (multiples of ₹1,000)",
    maxInvestment: "₹30,00,000",
    tenure: "5 years (extendable by 3 years)",
    taxBenefit: true,
    riskLevel: "Sovereign Guaranteed",
    claimProcess: [
      "Quarterly interest auto-credited to linked SB account (March/June/Sep/Dec)",
      "On maturity (5 years), principal auto-returned to SB — no claim needed",
      "Extension: apply within 1 year of maturity for 3-year extension at prevailing rate",
      "Premature closure 1-2 years: 1.5% penalty on deposit",
      "Premature closure after 2 years: 1% penalty on deposit",
      "Death before maturity: principal + interest paid to nominee at contracted rate",
    ],
    faqs: [
      { q: "Can I open multiple SCSS accounts?", a: "Yes, you can open multiple SCSS accounts (in different post offices/banks), but the total investment across all accounts must not exceed ₹30 lakh." },
      { q: "Is SCSS interest taxable?", a: "Yes, fully taxable. TDS of 10% is deducted if interest exceeds ₹50,000/year (for senior citizens). 80C deduction available on investment." },
      { q: "Can I extend SCSS beyond 5 years?", a: "Yes, you can extend by 3 years. Apply within 1 year of maturity. Extension at the interest rate prevailing on maturity date." },
      { q: "What if I retire at 58 — am I eligible?", a: "Only if you're a retired civilian (55+) or defence personnel (50+), applying within 1 month of retirement. Otherwise, wait until you turn 60." },
    ],
    references: [
      { title: "SB Order 12/2026 — Q3 FY 2026-27 rates unchanged", source: "Directorate of Posts", date: "2026-09-30" },
      { title: "Budget 2023 — SCSS limit raised to ₹30 lakh", source: "Ministry of Finance", date: "2023-02-01" },
      { title: "Government Savings Promotion Act, 1873 (SCSS Rules)", source: "Ministry of Finance" },
    ],
    lastUpdated: "2026-10-31",
  },
  {
    id: "prod-nsc",
    code: "NSC",
    name: "National Savings Certificate",
    fullName: "National Savings Certificate (NSC IX)",
    shortName: "NSC",
    category: "NSC",
    tags: ["Investment"],
    icon: "📜",
    color: "#7c2d12",
    tagline: "5-year compounding investment with 80C benefit",
    overview:
      "The National Savings Certificate (NSC) is a 5-year investment instrument where interest is compounded annually and paid on maturity. NSC offers Section 80C tax deduction on the investment (up to ₹1.5 lakh/year). Additionally, the interest accrued each year (except the final year) is deemed reinvested and also qualifies for 80C — making NSC doubly tax-efficient. The current interest rate is 7.7% p.a. compounded semi-annually, giving an effective yield of ~7.9% at maturity. NSC can be pledged as collateral for loans. Premature closure is allowed only in cases of death of the holder, on court order, or in extreme hardship. NSC VIII (older series) matured; NSC IX is the current scheme.",
    eligibility: [
      "Single adult or joint 'A' type (payable to either)",
      "Joint 'B' type (payable to either or survivor)",
      "Guardian on behalf of a minor",
      "NRI not eligible",
      "HUF and Trust not eligible",
    ],
    documents: [
      { name: "Existing POSB Savings Account passbook", required: true },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true, notes: "Mandatory for 80C" },
      { name: "Passport-size photograph", required: true },
      { name: "NSC Purchase Form (NC-71)", required: true },
      { name: "Lump-sum deposit (₹1,000+)", required: true },
    ],
    interestRate: `${pct("NSC")} p.a. (${RATE_PERIOD_SHORT}, compounded annually)`,
    interestRateValue: 7.7,
    compounding: "Semi-annually",
    minInvestment: "₹1,000 (multiples of ₹100)",
    maxInvestment: "No limit",
    tenure: "5 years",
    taxBenefit: true,
    riskLevel: "Sovereign Guaranteed",
    claimProcess: [
      "On maturity (5 years), present NSC certificate at the post office where purchased",
      "Submit discharge form on the back of the certificate",
      "Maturity amount credited to linked SB account",
      "Lost certificate: file FIR, apply for duplicate via Form NC-29",
      "Death before maturity: nominee encashes at contracted rate up to death date",
      "Premature closure: only on death of a holder, forfeiture by a Gazetted-officer pledgee, or court order (Para 7)",
    ],
    faqs: [
      { q: "How does the 80C double benefit work?", a: "Year 1: Investment up to ₹1.5L qualifies for 80C. Years 2-4: Interest accrued each year is deemed reinvested and also qualifies for 80C (within the ₹1.5L limit). Year 5: Interest is paid out, not eligible for 80C." },
      { q: "Can I pledge NSC as loan collateral?", a: "Yes, NSC can be pledged to banks/financial institutions for loans. The post office records the pledge on the certificate." },
      { q: "What if my NSC certificate is lost?", a: "File an FIR immediately. Apply for a duplicate certificate using Form NC-29 with the FIR copy. The post office issues a duplicate after verification." },
      { q: "Is NSC interest taxable?", a: "Yes, but with the 80C reinvestment benefit (years 2-4), the effective tax is low. Year 5 interest is fully taxable." },
    ],
    references: [
      { title: "SB Order 12/2026 — Q3 FY 2026-27 rates unchanged", source: "Directorate of Posts", date: "2026-09-30" },
      { title: "Income Tax Section 80C — NSC Deduction", source: "Income Tax Department" },
      { title: "Government Savings Promotion Act, 1873 (NSC Rules)", source: "Ministry of Finance" },
    ],
    lastUpdated: "2026-10-31",
  },
  {
    id: "prod-kvp",
    code: "KVP",
    name: "Kisan Vikas Patra",
    fullName: "Kisan Vikas Patra (KVP)",
    shortName: "KVP",
    category: "KVP",
    tags: ["Investment"],
    icon: "🌾",
    color: "#a16207",
    tagline: "Your money doubles in 115 months",
    overview:
      "Kisan Vikas Patra (KVP) is a unique savings instrument where your investment doubles in a fixed period (currently 115 months ≈ 9 years 7 months). The current interest rate is 7.5% p.a. compounded annually. KVP is popular among rural investors who prefer the simplicity of 'money doubles' over interest calculations. The certificate can be encashed prematurely after 2 years and 6 months (with conditions), transferred between post offices, and pledged as loan collateral. KVP does not qualify for Section 80C deduction. Interest is fully taxable. Despite the name 'Kisan' (farmer), KVP is open to all Indian citizens — not just farmers.",
    eligibility: [
      "Single adult or joint 'A' type",
      "Joint 'B' type (payable to either or survivor)",
      "Guardian on behalf of a minor",
      "NRI not eligible",
      "HUF not eligible",
    ],
    documents: [
      { name: "Existing POSB Savings Account passbook", required: true },
      { name: "Aadhaar Card", required: true, notes: "Mandatory for KVP since 2018" },
      { name: "PAN Card", required: true },
      { name: "Passport-size photograph", required: true },
      { name: "KVP Purchase Form", required: true },
      { name: "Lump-sum deposit (₹1,000+)", required: true },
    ],
    interestRate: `${pct("KVP")} p.a. (${RATE_PERIOD_SHORT}, doubles in 115 months)`,
    interestRateValue: 7.5,
    compounding: "Yearly",
    minInvestment: "₹1,000 (multiples of ₹100)",
    maxInvestment: "No limit",
    tenure: "115 months (9 years 7 months) — money doubles",
    taxBenefit: false,
    riskLevel: "Sovereign Guaranteed",
    claimProcess: [
      "On maturity (115 months), present KVP certificate at post office",
      "Submit discharge on the back of the certificate",
      "Maturity amount (2× investment) credited to SB account",
      "Premature closure: only on death, pledgee forfeiture or court order (Para 6(1)); after 2½ years the amount follows the official Para 6(3) table",
      "Lost certificate: file FIR, apply for duplicate",
      "Death before maturity: nominee encashes at contracted rate",
    ],
    faqs: [
      { q: "Does KVP qualify for 80C?", a: "No. KVP investment does not qualify for any tax deduction. Interest is also fully taxable." },
      { q: "Can I encash KVP before 115 months?", a: "KVP Scheme 2019 Para 6(1) allows premature closure only on the death of a holder, forfeiture by a Gazetted-officer pledgee, or a court order. The amount is principal plus POSA simple interest, or the official Para 6(3) table if closed after 2½ years." },
      { q: "Is KVP only for farmers?", a: "No. Despite the name 'Kisan', KVP is open to all Indian citizens. The name is historical." },
      { q: "Can I transfer KVP to another person?", a: "Yes, KVP can be transferred from one person to another once, with proper endorsement at the post office." },
    ],
    references: [
      { title: "SB Order 12/2026 — Q3 FY 2026-27 rates unchanged", source: "Directorate of Posts", date: "2026-09-30" },
      { title: "Government Savings Promotion Act, 1873 (KVP Rules)", source: "Ministry of Finance" },
    ],
    lastUpdated: "2026-10-31",
  },
  {
    id: "prod-ssa",
    code: "SSA",
    name: "Sukanya Samriddhi Account",
    fullName: "Sukanya Samriddhi Yojana (SSA/SSY)",
    shortName: "SSA",
    category: "SSA",
    tags: ["Investment"],
    icon: "👧",
    color: "#dc2626",
    tagline: "For your daughter's education and marriage",
    overview:
      "Sukanya Samriddhi Yojana (SSY) is a flagship government scheme for the girl child, launched on 22 January 2015 as part of the Beti Bachao Beti Padhao campaign. A guardian opens an account for a girl child below 10 years. The current interest rate is 8.2% p.a. (Q4 FY27) — among the highest in small savings schemes. Deposits can be made for 15 years; the account matures after 21 years. Annual deposit: ₹250 to ₹1,50,000. Investment qualifies for Section 80C. Interest is tax-free (EEE status: Exempt-Exempt-Exempt). Premature withdrawal allowed for higher education (up to 50% of balance) after the girl turns 18. Account can be transferred to another post office/bank. Normal closure at 21 years; for marriage, can be closed after the girl turns 18.",
    eligibility: [
      "Girl child below 10 years of age (born after 2 December 2003)",
      "Guardian (parent or legal guardian) opens the account",
      "Maximum 2 accounts per family (3 for twins/triplets from second delivery)",
      "Indian citizenship required",
    ],
    documents: [
      { name: "Girl child's birth certificate", required: true, notes: "To prove age < 10 years" },
      { name: "Guardian's Aadhaar Card", required: true },
      { name: "Guardian's PAN Card", required: true, notes: "Mandatory for 80C" },
      { name: "Guardian's passport-size photograph", required: true },
      { name: "Address proof of guardian", required: true },
      { name: "SSA Account Opening Form (SB-9)", required: true },
      { name: "Initial deposit (₹250+)", required: true },
    ],
    interestRate: `${pct("SSY")} p.a. (${RATE_PERIOD_SHORT}) — highest among small savings`,
    interestRateValue: 8.2,
    compounding: "Yearly",
    minInvestment: "₹250/year",
    maxInvestment: "₹1,50,000/year",
    tenure: "21 years from account opening (deposits for 15 years)",
    taxBenefit: true,
    riskLevel: "Sovereign Guaranteed",
    claimProcess: [
      "Account matures 21 years from opening — no claim needed, auto-closed",
      "Closure for marriage: when she will be 18+ on the marriage date — not earlier than 1 month before or later than 3 months after marriage (Para 9)",
      "Premature withdrawal for higher education: up to 50% of balance, after girl turns 18",
      "Normal closure at 21: full balance + interest paid to the girl child",
      "Death of girl child: account closed, balance paid to guardian",
    ],
    faqs: [
      { q: "What is the EEE tax status?", a: "EEE = Exempt-Exempt-Exempt. (1) Investment qualifies for 80C deduction, (2) Interest earned is tax-free, (3) Maturity amount is tax-free. One of the most tax-efficient schemes in India." },
      { q: "Can I skip deposits in some years?", a: "Yes, but minimum ₹250/year is mandatory. If you deposit less than ₹250, a ₹50 penalty is charged per year of default." },
      { q: "When can I withdraw for education?", a: "After the girl turns 18, you can withdraw up to 50% of the previous year's balance for higher education. Purpose must be proved with admission documents." },
      { q: "Can SSA be transferred to another bank?", a: "Yes, SSA can be transferred between post offices and authorized banks free of cost. The interest rate remains the same." },
    ],
    references: [
      { title: "SB Order — SSY interest rate, 8.2% (Q4 FY27)", source: "Directorate of Posts", date: "2026-10-01" },
      { title: "Sukanya Samriddhi Account Rules, 2016", source: "Ministry of Finance" },
      { title: "Beti Bachao Beti Padhao Campaign", source: "Ministry of Women and Child Development", date: "2015-01-22" },
    ],
    lastUpdated: "2026-10-31",
  },
  {
    id: "prod-ppf",
    code: "PPF",
    name: "Public Provident Fund",
    fullName: "Public Provident Fund (PPF)",
    shortName: "PPF",
    category: "PPF",
    icon: "\u{1F3E6}",
    color: "#16a34a",
    tags: ["Savings", "Tax Benefit", "Long Term"],
    tagline: "15-year tax-free wealth creation with EEE status",
    overview: "The Public Provident Fund (PPF) is a 15-year long-term savings scheme offered by India Post, backed by the Government of India. It offers tax-free interest and maturity (EEE status — Exempt Exempt Exempt). PPF is one of the most popular tax-saving instruments under Section 80C of the Income Tax Act, with a maximum annual deposit of Rs. 1.5 lakh. The account can be extended in 5-year blocks after maturity. Loans are available from the 3rd to 6th year, and partial withdrawals are allowed from the 7th year onwards.",
    interestRate: `${pct("PPF")} p.a. (${RATE_PERIOD_SHORT}, compounded yearly)`,
    interestRateValue: 7.1,
    compounding: "yearly",
    minInvestment: "\u20B9500/year",
    maxInvestment: "\u20B91,50,000/year",
    tenure: "15 years (extendable in 5-year blocks)",
    taxBenefit: true,
    riskLevel: "Sovereign Guaranteed",
    eligibility: [
      "Any Indian citizen (including minors with guardian)",
      "Only one account per person",
      "NRI cannot open new account (existing continues to maturity)",
      "Minimum Rs. 500/year, maximum Rs. 1.5 lakh/year",
    ],
    documents: [
      { name: "Aadhaar card", required: true },
      { name: "PAN card", required: true },
      { name: "Address proof", required: true },
      { name: "Passport-size photograph", required: true },
      { name: "Initial deposit (minimum Rs. 500)", required: true },
    ],
    claimProcess: [
      "Submit Form C (closure form) at the post office on maturity (15 years)",
      "Provide original passbook + identity proof",
      "Amount credited to savings account within 7 working days",
      "For extension: submit Form H within 1 year of maturity",
    ],
    faqs: [
      {
        q: "What is the PPF interest rate for 2026-27?",
        a: "7.1% per annum (compounded yearly), effective Q4 FY27 (1 Jan – 31 Mar 2027). The rate is revised quarterly by the Ministry of Finance.",
      },
      {
        q: "Can I withdraw PPF before 15 years?",
        a: "Partial withdrawal is allowed from the 7th year onwards, up to 50% of the balance at the end of the 4th preceding year or the preceding year, whichever is lower.",
      },
      {
        q: "Is PPF interest taxable?",
        a: "No. PPF has EEE status — the deposit, interest, and maturity are all tax-free.",
      },
      {
        q: "What happens after 15 years?",
        a: "The account can be extended in 5-year blocks indefinitely. Submit Form H within 1 year of maturity to extend.",
      },
    ],
    references: [
      { title: "India Post Savings Schemes", source: "indiapost.gov.in", url: "https://www.indiapost.gov.in/banking-services/savings" },
      { title: "PPF Act 1968", source: "Ministry of Finance" },
      { title: "Section 80C, Income Tax Act", source: "Income Tax Department" },
    ],
    lastUpdated: "2026-10-31",
  },
  {
    id: "prod-mssc",
    code: "MSSC",
    name: "Mahila Samman Savings Certificate",
    fullName: "Mahila Samman Savings Certificate (MSSC)",
    shortName: "MSSC",
    category: "MSSC",
    tags: ["Savings", "Women", "Short Term"],
    icon: "👩",
    color: "#7c3aed",
    tagline: "A 2-year certificate for women, at a high short-term rate",
    overview:
      "The Mahila Samman Savings Certificate was announced in the Union Budget 2023-24 and launched on 31 March 2023. It is a 2-year certificate exclusively for women depositors — any woman can open one for herself, and a guardian can open one for a minor girl. Interest compounds quarterly at 7.5% p.a., one of the highest short-term declared rates in the small-savings shelf. The deposit cap is ₹2 lakh in a financial year, in aggregate across all MSSC accounts of the depositor. Premature closure is allowed after 6 months from opening — in that case the deposit is returned with interest at the SB rate for the elapsed period. On maturity at 2 years the full amount is payable at the counter; in case of death, the nominee claims with the certificate and death certificate.",
    eligibility: [
      "Any woman — resident Indian, any age",
      "A guardian can open for a minor girl",
      "Maximum ₹2,00,000 in a financial year, in aggregate across all MSSC accounts",
      "Multiple accounts allowed within the ₹2 lakh yearly aggregate cap",
    ],
    documents: [
      { name: "Aadhaar card", required: true },
      { name: "PAN card or Form 60", required: true },
      { name: "Passport-size photograph", required: true },
      { name: "Initial deposit (₹1,000 minimum)", required: true },
      { name: "Nomination form", required: false, notes: "Recommended" },
    ],
    interestRate: `${pct("MSSC")} p.a. (${RATE_PERIOD_SHORT}, compounded quarterly)`,
    interestRateValue: 7.5,
    compounding: "quarterly",
    minInvestment: "₹1,000",
    maxInvestment: "₹2,00,000 per financial year (aggregate across accounts)",
    tenure: "2 years (24 months, fixed)",
    taxBenefit: false,
    riskLevel: "Sovereign Guaranteed",
    claimProcess: [
      "On maturity (2 years): encash the certificate at any post office — the full maturity value is paid at the counter",
      "Premature closure: scheme rate on death / life-threatening disease / guardian's death; for any other reason after 6 months, interest 2% below the scheme rate",
      "Death before maturity: nominee claims with the certificate and death certificate; payable within 7 working days",
      "Transfer between post offices follows the same CBS transfer route as other certificates",
    ],
    faqs: [
      { q: "Who can open MSSC?", a: "Any woman for herself, and a guardian for a minor girl. Men cannot open one — the scheme is exclusively for women depositors." },
      { q: "How many MSSC accounts can I hold?", a: "More than one, but the total deposit across all MSSC accounts is capped at ₹2 lakh per financial year." },
      { q: "Can I close it before 2 years?", a: "Yes, after 6 months from opening. You get the deposit back with interest at the SB rate (4.0% p.a.) for the elapsed period — not the full 7.5%." },
      { q: "Is there a Section 80C benefit?", a: "No — MSSC does not carry an 80C deduction. Its edge is the short 2-year tenure at a high declared rate." },
    ],
    references: [
      { title: "Mahila Samman Savings Certificate Scheme, 2023", source: "Ministry of Finance, Gazette notification", date: "2023-03-31" },
      { title: "India Post Saving Schemes", source: "indiapost.gov.in", url: "https://www.indiapost.gov.in/banking-services/savings" },
      { title: "Government of India — Small Savings Rates, Q3 FY 2026-27", source: "Department of Economic Affairs", date: "2026-10-01" },
    ],
    lastUpdated: "2026-10-31",
  },
  {
    id: "prod-pmc",
    code: "PMC",
    name: "PM CARES for Children",
    fullName: "PM CARES for Children Scheme",
    shortName: "PM CARES",
    category: "PMC",
    tags: ["Benefit", "Children"],
    icon: "🧒",
    color: "#0f766e",
    tagline: "A ₹10 lakh corpus for children orphaned by COVID-19 — served by the post office",
    overview:
      "The PM CARES for Children Scheme was announced on 29 May 2021 for children who lost both parents, or the surviving parent, or legal guardian, or adoptive parent(s) to COVID-19 between 11 March 2020 and 28 February 2022. Each eligible child receives a corpus of ₹10 lakh from the PM CARES Fund, held in the child's name and administered through the Department of Posts as a savings-certificate-style account. The child receives a monthly stipend of ₹4,000 from the corpus until the age of 18, and the corpus matures and is paid out when the child turns 23. There is no declared public interest rate on this corpus — it is a benefit scheme, not an openable deposit product: no member of the public can deposit into it. The post office's role is account keeping, maturity payout and claim processing.",
    eligibility: [
      "Children who lost both parents, or the surviving parent, or legal guardian, or adoptive parent(s), to COVID-19",
      "The loss must fall between 11 March 2020 and 28 February 2022",
      "Passport-size photo, death certificate(s) of the parent(s), and the child's Aadhaar are the working papers",
      "Not openable by the general public — enrolment is departmental",
    ],
    documents: [
      { name: "Death certificate(s) of parent(s)/guardian, naming COVID-19", required: true },
      { name: "Child's Aadhaar", required: true },
      { name: "Child's birth certificate (age proof)", required: true },
      { name: "Nominee/guardian KYC where the child is a minor", required: true },
    ],
    interestRate: "No declared public rate — a ₹10 lakh benefit corpus, not a deposit product",
    interestRateValue: null,
    compounding: "Not applicable",
    minInvestment: "Not openable by the public — corpus contributed by the PM CARES Fund",
    maxInvestment: "₹10,00,000 corpus per eligible child (fixed)",
    tenure: "Monthly ₹4,000 stipend till 18 · corpus matures at 23",
    taxBenefit: false,
    riskLevel: "Sovereign Guaranteed",
    claimProcess: [
      "Enrolment is departmental — the district administration verifies the COVID-19 orphan status",
      "The corpus is held in the child's name at the post office from enrolment",
      "A monthly stipend of ₹4,000 is paid from the corpus until the child turns 18",
      "The corpus is paid out on the child turning 23 — the post office settles it like a certificate maturity",
      "On death before maturity, the balance follows the certificate claim route with the death certificate",
    ],
    faqs: [
      { q: "Can I open a PM CARES for Children account?", a: "No. It is not a deposit product — the corpus is contributed by the PM CARES Fund for children orphaned by COVID-19. The post office keeps the account and pays it out." },
      { q: "What does the child receive?", a: "A monthly stipend of ₹4,000 until the age of 18, and the ₹10 lakh corpus when they turn 23." },
      { q: "What interest does it earn?", a: "No public rate is declared for this corpus — it is a benefit scheme, so it is not quoted alongside the small-savings rates." },
      { q: "What is the post office's role?", a: "Account keeping, the monthly stipend disbursement, and the maturity payout at 23 — the same counter that serves the certificate schemes." },
    ],
    references: [
      { title: "PM CARES for Children Scheme — announcement", source: "Prime Minister's Office", date: "2021-05-29" },
      { title: "PM CARES for Children Scheme — operational guidelines", source: "Department of Posts", date: "2021-06" },
      { title: "India Post Saving Schemes", source: "indiapost.gov.in", url: "https://www.indiapost.gov.in/banking-services/savings" },
    ],
    lastUpdated: "2026-10-31",
  },
  {
    id: "prod-pli",
    code: "PLI",
    name: "Postal Life Insurance",
    fullName: "Postal Life Insurance (PLI)",
    shortName: "PLI",
    category: "PLI",
    tags: ["Insurance"],
    icon: "🛡️",
    color: "#ea580c",
    tagline: "India's oldest life insurance (since 1884)",
    overview:
      "Postal Life Insurance (PLI), established on 1 February 1884, is the oldest life insurance scheme in India — predating LIC by over 70 years. Originally for postal employees, PLI now covers all central and state government employees, PSUs, universities, and local bodies. PLI offers 5 policy types: Whole Life Assurance (WLA), Endowment Assurance (EA), Anticipated Endowment Assurance (AEA), Convertible Term Assurance (CTA), and Children Policy. Bonus rates are declared annually (2024-25: WLA ₹80/1000 SA, EA ₹75/1000 SA, AEA ₹70/1000 SA). PLI is known for its low premiums (no agent commission), high bonus rates, and sovereign guarantee. Policy can be surrendered after 3 years; loan available after 1 year. Claims settled within 30 days.",
    eligibility: [
      "Central/State Government employees",
      "Employees of PSUs, universities, local bodies, nationalized banks",
      "Defence personnel, paramilitary forces",
      "Age 19-55 years (varies by policy type)",
      "Now extended to professionals (doctors, engineers, lawyers, CAs) in select categories",
    ],
    documents: [
      { name: "Employer certificate (PLI-2 form)", required: true, notes: "Proves govt/PSU employment" },
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card", required: true },
      { name: "Age proof (birth certificate/matric certificate)", required: true },
      { name: "Passport-size photograph", required: true },
      { name: "Medical report (for high SA)", required: false, notes: "Above ₹25,000 SA" },
      { name: "Nomination form", required: true },
    ],
    interestRate: "Bonus-based (2024-25 declaration: WLA ₹80, EA ₹75, AEA ₹70 per ₹1000 SA)",
    interestRateValue: null,
    compounding: "Bonus-based (declared annually)",
    minInvestment: "Sum assured: ₹20,000 to ₹50,00,000",
    maxInvestment: "₹50,00,000 (sum assured)",
    tenure: "Varies by policy (WLA: lifetime, EA: 5-35 yrs, AEA: 15/20/25 yrs)",
    taxBenefit: true,
    riskLevel: "Sovereign Guaranteed",
    claimProcess: [
      "Death claim: nominee submits claim form + original policy + death certificate",
      "Maturity claim: policyholder submits policy + discharge form on maturity",
      "Claims settled within 30 days of complete documentation",
      "Surrender: allowed after 3 years; surrender value = percentage of premiums paid",
      "Loan: available after 1 year; loan amount up to 90% of surrender value",
      "Online claim submission via PLI portal (pli.indiapost.gov.in)",
    ],
    faqs: [
      { q: "Why are PLI premiums lower than LIC?", a: "PLI has no agent commission (salaried postal staff serve as agents), no advertising costs, and operates on a not-for-profit basis. Savings are passed to policyholders as lower premiums and higher bonuses." },
      { q: "Are PLI proceeds taxable?", a: "No. PLI maturity and death claims are tax-free under Section 10(10D). Premiums also qualify for 80C deduction." },
      { q: "Can I take a loan on my PLI policy?", a: "Yes, after 1 year of policy. Loan amount up to 90% of surrender value. Interest rate = PLI rate + 2%." },
      { q: "What happens if I miss premium?", a: "Grace period of 30 days (15 days for monthly mode). After grace, policy lapses. Revive within 5 years by paying arrears + interest." },
    ],
    references: [
      { title: "PLI Rules, 2011", source: "Department of Posts" },
      { title: "PLI Bonus Declaration 2024-25", source: "Directorate of Posts", date: "2024-12-01" },
      { title: "Indian Postal Life Insurance Act, 1884", source: "Government of India" },
    ],
    lastUpdated: "2026-10-31",
  },
  {
    id: "prod-rpli",
    code: "RPLI",
    name: "Rural Postal Life Insurance",
    fullName: "Rural Postal Life Insurance (RPLI)",
    shortName: "RPLI",
    category: "RPLI",
    tags: ["Insurance"],
    icon: "🛡️",
    color: "#d97706",
    tagline: "Life insurance for rural India (since 1995)",
    overview:
      "Rural Postal Life Insurance (RPLI) was launched on 24 March 1995 to extend life insurance cover to rural India, where insurance penetration was historically low. RPLI covers rural population including farmers, artisans, self-employed, and rural wage earners. RPLI offers the same 5 policy types as PLI: WLA, EA, AEA, CTA, and Children Policy. Bonus rates for 2024-25: WLA ₹75/1000 SA, EA ₹70/1000 SA, AEA ₹65/1000 SA — slightly lower than PLI due to higher servicing costs in rural areas. Premiums are affordable, with monthly, quarterly, half-yearly, and yearly modes. RPLI is sold through Gramin Dak Sevaks (GDS) and postal officials. The scheme has been a major driver of financial inclusion in rural India.",
    eligibility: [
      "Rural residents (age 19-55 years, varies by policy)",
      "Farmers, agricultural labourers, artisans",
      "Self-employed in rural areas",
      "Rural wage earners",
      "No employment condition (unlike PLI)",
    ],
    documents: [
      { name: "Aadhaar Card", required: true },
      { name: "PAN Card or Form 60", required: true },
      { name: "Age proof (birth certificate/matric certificate)", required: true },
      { name: "Address proof (rural address)", required: true },
      { name: "Passport-size photograph", required: true },
      { name: "RPLI Proposal Form", required: true },
      { name: "Medical report (for high SA)", required: false, notes: "Above ₹25,000 SA" },
    ],
    interestRate: "Bonus-based (2024-25 declaration: WLA ₹75, EA ₹70, AEA ₹65 per ₹1000 SA)",
    interestRateValue: null,
    compounding: "Bonus-based (declared annually)",
    minInvestment: "Sum assured: ₹10,000 to ₹5,00,000",
    maxInvestment: "₹5,00,000 (sum assured)",
    tenure: "Varies by policy (WLA: lifetime, EA: 5-35 yrs, AEA: 15/20/25 yrs)",
    taxBenefit: true,
    riskLevel: "Sovereign Guaranteed",
    claimProcess: [
      "Death claim: nominee submits claim form + original policy + death certificate",
      "Maturity claim: policyholder submits policy + discharge form on maturity",
      "Claims settled within 30 days of complete documentation",
      "Surrender: allowed after 3 years; surrender value = percentage of premiums paid",
      "Loan: available after 1 year; loan amount up to 90% of surrender value",
      "GDS/postal officials assist in claim documentation at door-step",
    ],
    faqs: [
      { q: "Why is RPLI bonus lower than PLI?", a: "RPLI services rural areas with higher operational costs (doorstep collection, lower average sum assured). The lower bonus reflects these costs while keeping premiums affordable for rural policyholders." },
      { q: "Are RPLI proceeds taxable?", a: "No. Like PLI, RPLI maturity and death claims are tax-free under Section 10(10D). Premiums also qualify for 80C deduction." },
      { q: "Can urban residents buy RPLI?", a: "No. RPLI is exclusively for rural residents. Urban residents should buy PLI (if eligible) or other insurance." },
      { q: "How do I pay RPLI premiums?", a: "Premiums can be paid to the GDS/postal official who collects door-to-door, at any post office, or online via the PLI portal." },
    ],
    references: [
      { title: "RPLI Rules, 2011", source: "Department of Posts" },
      { title: "RPLI Bonus Declaration 2024-25", source: "Directorate of Posts", date: "2024-12-01" },
      { title: "Rural Postal Life Insurance Launch — 24 March 1995", source: "Department of Posts", date: "1995-03-24" },
    ],
    lastUpdated: "2026-10-31",
  },
  {
    id: "prod-ippb",
    code: "IPPB",
    name: "India Post Payments Bank",
    fullName: "India Post Payments Bank (IPPB)",
    shortName: "IPPB",
    category: "IPPB",
    tags: ["Banking"],
    icon: "📱",
    color: "#dc2626",
    tagline: "Doorstep banking for every Indian",
    overview:
      "India Post Payments Bank (IPPB), launched on 1 September 2018, is a 100% Government of India-owned payments bank under the Department of Posts. IPPB leverages the 1.55 lakh post office network and 3 lakh+ Gramin Dak Sevaks (GDS) to provide doorstep banking services — particularly to rural and unbanked populations. IPPB offers savings accounts (regular, digital, pension), money transfer (DMT), bill payments, DBT (Direct Benefit Transfer), AePS (Aadhaar Enabled Payment System), and third-party products (insurance, mutual funds). Accounts are opened in 2 minutes with Aadhaar + biometric authentication. IPPB does not offer loans or credit cards (payments bank restriction). The bank has over 10 crore customers (as of 2025), with 70% from rural areas. Doorstep banking fee: ₹5-25 per transaction.",
    eligibility: [
      "Any Indian resident (no age restriction — minor accounts via guardian)",
      "Aadhaar mandatory for account opening",
      "PAN or Form 60 required",
      "Existing POSB account not mandatory",
      "NRI not eligible",
    ],
    documents: [
      { name: "Aadhaar Card", required: true, notes: "For biometric authentication" },
      { name: "PAN Card or Form 60", required: true },
      { name: "Mobile number (linked to Aadhaar for OTP)", required: true },
      { name: "Passport-size photograph (captured at branch)", required: false },
      { name: "Address proof (Aadhaar serves as address proof)", required: false },
    ],
    interestRate: "4.0% p.a. — savings balance (IPPB's own bank rate, not the POSB rate)",
    interestRateValue: 4.0,
    compounding: "Yearly",
    minInvestment: "₹0 (zero balance account available)",
    maxInvestment: "₹2,00,000 (payments bank limit per RBI)",
    tenure: "No fixed tenure (continuous)",
    taxBenefit: false,
    riskLevel: "Sovereign Guaranteed",
    claimProcess: [
      "Account closure: visit any IPPB counter or request via doorstep banking",
      "Withdrawals: AEPS biometric, QR card, debit card, cheque",
      "Money transfer: NEFT/IMPS/UPI/Digital Rupee",
      "Bill payments: electricity, water, gas, DTH, mobile — at counter or doorstep",
      "Death: nominee claims via IPPB claim form + death certificate",
      "Balance transferred to nominee's bank account within 7 working days",
    ],
    faqs: [
      { q: "What is the maximum balance in IPPB?", a: "₹2,00,000 per customer (RBI payments bank limit). For higher amounts, use POSB or migrate to a regular bank account." },
      { q: "Does IPPB offer loans?", a: "No. Payments banks cannot lend. IPPB facilitates third-party loans (banks/NBFCs) but does not lend directly." },
      { q: "How does doorstep banking work?", a: "GDS/postal officials visit your home with a biometric device. You authenticate via fingerprint/Iris. Transaction (deposit, withdrawal, money transfer, bill payment) is completed at your door. Fee: ₹5-25 per visit." },
      { q: "Can I link my POSB account to IPPB?", a: "Yes. IPPB accounts can be linked to POSB accounts for seamless fund transfer. Money can move between POSB and IPPB instantly." },
    ],
    references: [
      { title: "IPPB Launch — 1 September 2018", source: "Prime Minister's Office", date: "2018-09-01" },
      { title: "RBI Payments Bank Guidelines", source: "Reserve Bank of India" },
      { title: "IPPB Annual Report 2024-25", source: "India Post Payments Bank", date: "2025-06" },
    ],
    lastUpdated: "2026-10-31",
  },
  {
    id: "prod-postal",
    code: "POSTAL",
    name: "Postal Services",
    fullName: "Postal & Mail Services (Speed Post, Registered, Parcel, etc.)",
    shortName: "Postal",
    category: "Postal Services",
    tags: ["Mail", "Parcel", "Logistics"],
    icon: "📮",
    color: "#ea580c",
    tagline: "Mail, parcels, and logistics for every Indian",
    overview:
      "India Post offers a comprehensive range of postal services covering mail, parcels, logistics, and value-added services. Core services include: Speed Post (express mail, 24-72hr delivery — with the 24/48 Speed Post tiers guaranteeing D+1/D+2 delivery metro-to-metro since 17 March 2026), Registered Post (accountable mail with proof of delivery), Insured Postal Articles (insurance fee ₹4 up to ₹200 insured value, ₹4 + 1.50% of the excess above ₹200 for Speed Post parcels), Value Payable Post (VP — cash on delivery), Money Order (eMO up to ₹10,000 per money order; iMO ₹1,000-₹50,000), International Mail (UPU), Business Parcel (B2B), Logistics Post (3PL), and Dak Niryat Kendras (export facilitation). India Post also offers Philately services (stamp collection), Postal Life Insurance, and operates 1.55 lakh post offices (largest postal network in the world). Mail Network Optimization Project (MNOP) Phase 3 has reduced Speed Post delivery time to 24 hours on 15 new overnight corridors. Track & Trace is available via India Post website and mobile app.",
    eligibility: [
      "Any individual, business, or organization",
      "International mail: restricted to UPU member countries",
      "Money Order: sender and payee both in India (or via UPU for international)",
      "No age restriction for sending mail",
      "Restricted articles: perishables, hazardous materials, illegal goods",
    ],
    documents: [
      { name: "Sender's name and complete address", required: true },
      { name: "Recipient's name and complete address (with PIN code)", required: true },
      { name: "Content declaration (for parcels)", required: true },
      { name: "For insured articles: proof of value (invoice/bill)", required: false, notes: "If insurance > ₹500" },
      { name: "Customs declaration (CN22/CN23) for international mail", required: false, notes: "Mandatory for foreign post" },
      { name: "For Money Order: sender ID proof", required: false, notes: "For transactions > ₹50,000" },
    ],
    interestRate: "N/A (postal services, not financial products)",
    interestRateValue: null,
    compounding: "N/A",
    minInvestment: "Speed Post: ₹19 (local) / ₹47 (national) for documents up to 50 g",
    maxInvestment: "Money Order: ₹50,000 per transaction",
    tenure: "Speed Post: 24-72 hours (guaranteed D+1/D+2 metro-to-metro on the 24/48 tiers); Registered: 2-7 days; Parcel: 2-10 days",
    taxBenefit: false,
    riskLevel: "Zero Risk",
    claimProcess: [
      "Compensation for loss of registered article: ₹100 + registration fee refund",
      "Insured article loss: up to insured value; claim within 1 year of posting",
      "Speed Post delay: refund of postage if delivery exceeds committed time — on the guaranteed 24/48 tiers a missed D+1/D+2 date earns the full postage back, claimed online within 7 days",
      "Money Order non-payment: refund to sender after 30 days",
      "Claim form: submit at originating post office with original receipt + proof of value",
      "Indemnity bond on stamp paper required for claims > ₹500",
    ],
    faqs: [
      { q: "How do I track my Speed Post article?", a: "Visit indiapost.gov.in or India Post mobile app. Enter the 13-digit tracking number (e.g., EE123456789IN). Track & Trace updates every 4-6 hours." },
      { q: "What is the maximum parcel weight?", a: "Inland India Post Parcel: 35 kg (gross or volumetric weight, whichever is more). International parcel: varies by destination country (typically 20-30 kg)." },
      { q: "How long does compensation claim take?", a: "Claims are processed within 6 months of submission. Complex cases (international, high-value) may take up to 1 year. Disbursement via cheque/NEFT." },
      { q: "Can I send valuables by registered post?", a: "Yes, but insure them. Registered post compensation for loss is only ₹100 (ordinary). Insured article compensation = insured value. Gold/diamond: use insured parcel only." },
    ],
    references: [
      { title: "PO Guide Part I — Inland Post Rules", source: "Department of Posts", date: "2023" },
      { title: "PO Guide Part II — Foreign Post Rules", source: "Department of Posts", date: "2023" },
      { title: "MNOP Phase 3 — Speed Post Corridors", source: "Operations Directorate", date: "2025-03-10" },
      { title: "24/48 Speed Post guaranteed delivery — S.O. 4241(E), w.e.f. 1 August 2026", source: "Department of Posts", date: "2026-08-01" },
      { title: "India Post website — Services & Tariff", source: "www.indiapost.gov.in" },
    ],
    lastUpdated: "2026-11-04",
  },
  // ===== SPEED POST =====
  {
    id: "prod-speedpost",
    code: "POSTAL",
    name: "Speed Post",
    fullName: "Speed Post — Express Mail Service",
    shortName: "Speed Post",
    category: "Postal Services",
    tags: ["Mail", "Parcel", "Logistics"],
    icon: "\u26A1",
    color: "#dc2626",
    tagline: "Express time-bound delivery with end-to-end tracking — now with the guaranteed 24/48 clock",
    overview: "Speed Post is India Post's premium express mail service offering time-bound delivery of documents and parcels across India and internationally. Domestic delivery: 24-72 hours depending on destination — and since 17 March 2026 the clock is a promise on the metro corridors: 24 Speed Post guarantees next-day (D+1) delivery of documents metro-to-metro across every pin code of New Delhi, Mumbai, Bengaluru, Chennai, Kolkata and Hyderabad, 24 Speed Post Parcel carries the same D+1 promise for goods, and 48 Speed Post guarantees delivery within 2 days (D+2). Book before the 4 PM cut-off at identified Post Offices; the premium tiers deliver on Sundays too, and a missed guarantee means the full postage back — claimed online within 7 days (tariffs w.e.f. 1 August 2026 vide S.O. 4241(E): 24 Speed Post ₹38 local / ₹94 inter-metro up to 50 g; 48 Speed Post ₹61 flat). Max weight: 35 kg domestic, 30 kg international. Features include real-time tracking via website/app, free pickup for bulk customers, insurance up to Rs 1 lakh, and 24-hour booking in selected major city offices. Speed Post connects over 1,55,000 post offices and serves all PIN codes in India.",
    interestRate: "N/A (postal service)",
    interestRateValue: null,
    compounding: "N/A",
    minInvestment: "₹19 local / ₹47 across the country (documents up to 50 g); 24 Speed Post ₹38 local / ₹94 inter-metro; 48 Speed Post ₹61 flat",
    maxInvestment: "Rs 1,00,000 (insurance limit)",
    tenure: "24-72 hours domestic; guaranteed D+1 (24 Speed Post) / D+2 (48 Speed Post) metro-to-metro",
    taxBenefit: false,
    riskLevel: "Insured up to Rs 1 lakh",
    eligibility: ["Any individual or business", "Max weight 35 kg domestic", "Max weight 30 kg international", "Insurance optional up to Rs 1 lakh"],
    documents: [{ name: "Sender ID proof (for insured articles)", required: false }],
    claimProcess: ["File complaint at origin post office with booking receipt", "Tracking number required", "Compensation for loss: up to Rs 1,000 + postage"],
    faqs: [
      { q: "How long does Speed Post delivery take?", a: "Domestic: 24-72 hours depending on distance — and on the six metro corridors the clock is now guaranteed: 24 Speed Post delivers documents next-day (D+1) and 48 Speed Post within 2 days (D+2), metro-to-metro, Sundays included, when booked before the 4 PM cut-off. A missed D+1/D+2 date earns a full postage refund, claimed online within 7 days. International: 3-7 days depending on destination." },
      { q: "What is the maximum weight for Speed Post?", a: "35 kg for domestic Speed Post, 30 kg for international Speed Post (varies by country)." },
      { q: "Can I track my Speed Post article?", a: "Yes. Visit indiapost.gov.in or use the Dak Sewa app. Enter your 13-character tracking number (e.g., EM123456789IN)." },
    ],
    references: [
      { title: "India Post Speed Post", source: "indiapost.gov.in", url: "https://www.indiapost.gov.in/speedpost" },
      { title: "24/48 Speed Post guaranteed delivery — S.O. 4241(E), w.e.f. 1 August 2026", source: "Department of Posts", date: "2026-08-01" },
    ],
    lastUpdated: "2026-11-04",
  },
  // ===== SPEED POST PARCEL =====
  {
    id: "prod-speedpostparcel",
    code: "POSTAL",
    name: "Speed Post Parcel",
    fullName: "Speed Post Parcel — Express Parcel Service",
    shortName: "SP Parcel",
    category: "Postal Services",
    tags: ["Mail", "Parcel", "Logistics", "Express"],
    icon: "🚚",
    color: "#dc2626",
    tagline: "Air-priority express parcel, zonal tariff from 1 Aug 2026 (S.O. 4241(E))",
    overview: "A Speed Post item presented at the post office that weighs more than 500 g (or meets the parcel minimum dimensions) is booked as Speed Post Parcel. It moves with air priority — surface only where faster, then prioritised over India Post Parcel at every stage. Any non-document item must be declared 'merchandise' under Regulation 99 of the Post Office Regulations, 2024. Insurance up to ₹5.00 lakh, COD for e-commerce and online sellers, and internet-based track and trace from booking to delivery.",
    interestRate: "N/A (postal service)",
    interestRateValue: null,
    compounding: "N/A",
    minInvestment: "₹28 (retail, up to 500 g local)",
    maxInvestment: "₹5,00,000 (insurance limit)",
    tenure: "Local 1–2 days · Metro–Metro 1–3 · Rest of country 4–5 days",
    taxBenefit: false,
    riskLevel: "Insured up to ₹5 lakh",
    eligibility: ["Any individual or business", "Max gross weight 35 kg (or volumetric)", "Length ≤ 1.5 m; length + girth ≤ 3 m", "Non-document items declared as merchandise"],
    documents: [{ name: "Sender ID proof (for insured articles)", required: false }, { name: "Merchandise declaration for non-document items", required: true }],
    claimProcess: ["Compensation for delay: Speed Post charges refunded", "Loss, pilferage or damage: double the charges or ₹1,000, whichever is less", "File at the booking post office with receipt and tracking number"],
    faqs: [
      { q: "What are the retail rates?", a: "Up to 500 g: ₹28 local / ₹76 within state / ₹82 zone-metro / ₹90 other states. Additional kg: ₹35 / ₹60 / ₹95 / ₹120. GST extra. Effective 01.08.2026 (S.O. 4241(E))." },
      { q: "How long does delivery take?", a: "Service standards: Local 1–2 days, Metro–Metro 1–3 days, State Capital to State Capital 1–4 days, Same State 1–4 days, Rest of the Country 4–5 days. Branch Office delivery adds one day." },
      { q: "Are there discounts?", a: "Yes — walk-in customers booking ₹2,000–₹1,00,000 daily get 5%, above ₹1,00,000 get 10% (same sender's address). Contractual customers get 5–15% credit / 7–17% advance slabs by monthly revenue." },
      { q: "What is the maximum weight?", a: "35 kg gross or volumetric weight, whichever is higher. Volumetric divisor: 6,000 cm³ per kg." },
    ],
    references: [{ title: "Speed Post Parcel — India Post", source: "indiapost.gov.in", url: "https://www.indiapost.gov.in/mailproducts/premiumservices/speedpostparcel" }],
    lastUpdated: "2026-08-01",
  },
  // ===== MONEY ORDER =====
  {
    id: "prod-moneyorder",
    code: "POSTAL",
    name: "Money Order",
    fullName: "Money Order Service (eMO, iMO, IMO)",
    shortName: "Money Order",
    category: "Postal Services",
    tags: ["Mail", "Banking"],
    icon: "\uD83D\uDCB8",
    color: "#0891b2",
    tagline: "Send money to any address in India — eMO, iMO, and International MO",
    overview: "India Post Money Order service allows remittance of money to any address in India. Types: (1) Electronic Money Order (eMO) — electronic transmission, max Rs 10,000, commission Rs 1 per Rs 20 or part thereof. (2) Instant Money Order (iMO) — instant transfer, amount Rs 1,000-50,000, commission Rs 100 for Rs 1,000-10,000 and Rs 110 for Rs 10,001-50,000. (3) International Money Order (IMO) — via UPU IFS platform, receive up to Rs 50,000 cash, larger by cheque (max USD 2,500). Smart Money Order via mobile app also available.",
    interestRate: "N/A (remittance service)",
    interestRateValue: null,
    compounding: "N/A",
    minInvestment: "Rs 1 (eMO)",
    maxInvestment: "Rs 50,000 (iMO)",
    tenure: "Instant (iMO) to 1-2 days (eMO)",
    taxBenefit: false,
    riskLevel: "Government-backed remittance",
    eligibility: ["Any individual with valid ID proof", "eMO: max Rs 10,000 per order", "iMO: Rs 1,000-50,000 per order", "IMO: for international remittance via UPU"],
    documents: [{ name: "Sender & receiver ID proof", required: true }, { name: "Money order form (available at PO)", required: true }],
    claimProcess: ["If undelivered: sender can claim refund at origin PO within 1 year", "Bring MO receipt + ID proof", "Refund processed within 30 days"],
    faqs: [
      { q: "What is the maximum amount I can send via Money Order?", a: "eMO: Rs 10,000 per order. iMO: Rs 50,000 per order. International MO: receive up to Rs 50,000 cash, larger by cheque (max USD 2,500)." },
      { q: "What are the charges for Money Order?", a: "eMO: Rs 1 per Rs 20 or part thereof. iMO: Rs 100 (Rs 1,000-10,000) or Rs 110 (Rs 10,001-50,000). IMO: varies by country." },
      { q: "How long does Money Order take?", a: "eMO: 1-2 working days. iMO: instant (within minutes). IMO: 3-7 days depending on destination country." },
    ],
    references: [{ title: "India Post Money Remittance", source: "indiapost.gov.in", url: "https://www.indiapost.gov.in/money-remittance" }],
    lastUpdated: "2026-10-31",
  },
  // ===== BUSINESS PARCEL =====
  {
    id: "prod-bizparcel",
    code: "POSTAL",
    name: "Business Parcel",
    fullName: "Business Parcel — B2B & E-commerce Logistics",
    shortName: "Business Parcel",
    category: "Postal Services",
    tags: ["Parcel", "Logistics"],
    icon: "\uD83D\uDCE6",
    color: "#7c3aed",
    tagline: "Economical parcel delivery for businesses and e-commerce sellers",
    overview: "Business Parcel is India Post's B2B parcel service designed for e-commerce sellers, MSMEs, and bulk mailers. Features: economical rates (lower than Speed Post), pickup from business premises, volume-based discounts, insurance up to Rs 1 lakh, track & trace, COD (Cash on Delivery) facility, and return management. Max weight: 15 kg (domestic). India Post handles last-mile delivery for major e-commerce platforms including Flipkart. Coverage: all PIN codes across India including rural areas.",
    interestRate: "N/A (logistics service)",
    interestRateValue: null,
    compounding: "N/A",
    minInvestment: "Volume-based pricing",
    maxInvestment: "Rs 1,00,000 (insurance)",
    tenure: "2-5 days (domestic)",
    taxBenefit: false,
    riskLevel: "Insured up to Rs 1 lakh",
    eligibility: ["Businesses, e-commerce sellers, MSMEs", "Minimum monthly volume: 50 parcels", "Contract-based pricing", "Max weight 15 kg per parcel"],
    documents: [{ name: "Business registration proof", required: true }, { name: "GST certificate", required: true }, { name: "Contract agreement with India Post", required: true }],
    claimProcess: ["File claim at booking post office within 90 days", "Provide booking receipt + proof of value", "Compensation: up to insured value or Rs 1,000 + postage (whichever is higher)"],
    faqs: [
      { q: "What is the difference between Speed Post and Business Parcel?", a: "Speed Post is faster (24-72 hrs, with the 24/48 tiers guaranteeing D+1/D+2 metro-to-metro) but more expensive. Business Parcel is economical (2-5 days) for bulk B2B shipments with volume discounts." },
      { q: "Does Business Parcel offer COD?", a: "Yes, Cash on Delivery (COD) facility is available for e-commerce sellers. Remittance within 48-72 hours of delivery." },
      { q: "Can I get pickup from my warehouse?", a: "Yes, free pickup is available for contractual customers with minimum 50 parcels per month." },
    ],
    references: [{ title: "India Post Business Parcel", source: "indiapost.gov.in" }],
    lastUpdated: "2026-10-31",
  },
  // ===== PHILATELY =====
  {
    id: "prod-philately",
    code: "POSTAL",
    name: "Philately",
    fullName: "Philately — Stamp Collection & Philatelic Bureau",
    shortName: "Philately",
    category: "Postal Services",
    tags: ["Mail"],
    icon: "\uD83C\uDFAF",
    color: "#059669",
    tagline: "Collect, trade, and invest in commemorative stamps and First Day Covers",
    overview: "Philately is the hobby of stamp collection and study. India Post operates Philatelic Bureaux across India that issue commemorative and definitive stamps, First Day Covers (FDCs), miniature sheets, and philatelic deposit accounts. New stamps are released on occasions of national importance, birth/death anniversaries, and cultural events. Philatelic Deposit Account (PDA) holders receive new issues automatically. India Post also runs SPARSH — an online philately platform for youth. Stamps can be purchased at philatelic bureaux, online via ePostOffice, or through the SPARSH portal.",
    interestRate: "N/A (collectibles)",
    interestRateValue: null,
    compounding: "N/A",
    minInvestment: "Rs 5 (single stamp)",
    maxInvestment: "No limit",
    tenure: "Collectible (no maturity)",
    taxBenefit: false,
    riskLevel: "Collectible value may appreciate",
    eligibility: ["Any individual, institution, or organization", "Philatelic Deposit Account: Rs 200 minimum deposit"],
    documents: [{ name: "PDA application form", required: false }],
    claimProcess: ["Damaged stamps: return within 7 days to philatelic bureau for replacement", "PDA holders: complaints to Superintendent of Post Offices"],
    faqs: [
      { q: "How can I open a Philatelic Deposit Account?", a: "Visit any Head Post Office with Rs 200 minimum deposit. PDA holders receive all new stamp issues automatically by post." },
      { q: "Where can I buy stamps online?", a: "Visit ePostOffice (epostoffice.gov.in) or the SPARSH portal for online purchase of stamps, FDCs, and miniature sheets." },
      { q: "Are old stamps valuable?", a: "Yes, rare and commemorative stamps can appreciate significantly in value. Philatelic exhibitions and auctions are held regularly." },
    ],
    references: [{ title: "India Post Philately", source: "indiapost.gov.in", url: "https://www.indiapost.gov.in/philately" }],
    lastUpdated: "2026-10-31",
  },
  // ===== GANGAJAL =====
  {
    id: "prod-gangajal",
    code: "POSTAL",
    name: "Gangajal Service",
    fullName: "Gangajal — Holy Ganga Water Delivery",
    shortName: "Gangajal",
    category: "Postal Services",
    tags: ["Mail"],
    icon: "\uD83D\uDCA7",
    color: "#0ea5e9",
    tagline: "Holy Ganga water delivered to your doorstep through postal network",
    overview: "Gangajal is a unique service by India Post that delivers holy Ganga water from Gangotri and Rishikesh to devotees across India through the postal network. Customers can order online via ePostOffice or at selected post offices. Water is sourced from the Ganges river, purified, bottled, and dispatched via Speed Post. Available in 500ml and 1 litre bottles. The service was launched to provide easy access to holy water for religious purposes, especially for those who cannot travel to the Ganges.",
    interestRate: "N/A (delivery service)",
    interestRateValue: null,
    compounding: "N/A",
    minInvestment: "Rs 15 (500ml bottle) + Speed Post charges",
    maxInvestment: "N/A",
    tenure: "3-7 days delivery",
    taxBenefit: false,
    riskLevel: "N/A",
    eligibility: ["Any individual in India", "Order via ePostOffice or selected post offices"],
    documents: [],
    claimProcess: ["If bottle is damaged in transit: return to nearest post office for replacement", "Bring Speed Post receipt"],
    faqs: [
      { q: "How can I order Gangajal?", a: "Order online at ePostOffice.gov.in or visit selected Head Post Offices. Pay online or at counter. Delivered via Speed Post." },
      { q: "What sizes are available?", a: "500ml and 1 litre bottles. Water is sourced from Gangotri/Rishikesh, purified and bottled." },
      { q: "How long does delivery take?", a: "3-7 working days via Speed Post, depending on destination." },
    ],
    references: [{ title: "India Post Gangajal Service", source: "indiapost.gov.in" }],
    lastUpdated: "2026-10-31",
  },
  // ===== DIRECT POST =====
  {
    id: "prod-directpost",
    code: "POSTAL",
    name: "Direct Post",
    fullName: "Direct Post — Targeted Advertising Mail",
    shortName: "Direct Post",
    category: "Postal Services",
    tags: ["Mail"],
    icon: "\uD83D\uDCC4",
    color: "#d97706",
    tagline: "Direct mail advertising — reach every household in India",
    overview: "Direct Post is India Post's direct mail advertising service for businesses wanting to reach specific demographics or geographic areas. Unaddressed advertising mail (leaflets, brochures, samples, CDs) is delivered to all addresses in a chosen delivery area. Minimum quantity: 1,000 articles per posting. Pricing is based on weight and quantity. Ideal for product launches, promotional campaigns, government awareness programs, and B2C marketing. India Post's network of 1.55 lakh post offices ensures coverage of even remote rural areas.",
    interestRate: "N/A (advertising service)",
    interestRateValue: null,
    compounding: "N/A",
    minInvestment: "Rs 0.50 per article (minimum 1,000 articles)",
    maxInvestment: "No limit",
    tenure: "2-5 days delivery",
    taxBenefit: false,
    riskLevel: "N/A",
    eligibility: ["Businesses, advertisers, government departments", "Minimum 1,000 articles per posting", "Unaddressed mail only (no personal addresses)"],
    documents: [{ name: "Content approval from Postmaster", required: true }, { name: "Bulk customer registration (optional)", required: false }],
    claimProcess: ["Non-delivery complaints within 30 days to booking post office", "Provide booking receipt and delivery area details"],
    faqs: [
      { q: "What is the minimum quantity for Direct Post?", a: "1,000 articles per posting. This can be distributed across multiple delivery areas." },
      { q: "Can I target specific PIN codes or areas?", a: "Yes, you can select specific delivery areas/PIN codes. India Post covers all 1.55 lakh post office areas." },
      { q: "What type of items can be sent via Direct Post?", a: "Leaflets, brochures, pamphlets, samples, CDs, promotional material. Max weight 50g per article." },
    ],
    references: [{ title: "India Post Direct Post", source: "indiapost.gov.in" }],
    lastUpdated: "2026-10-31",
  },
  // ===== MEDIA POST =====
  {
    id: "prod-mediapost",
    code: "POSTAL",
    name: "Media Post",
    fullName: "Media Post — Magazine & Periodical Distribution",
    shortName: "Media Post",
    category: "Postal Services",
    tags: ["Mail"],
    icon: "\uD83D\uDCF0",
    color: "#6366f1",
    tagline: "Concessional rates for RNI-registered newspapers and periodicals",
    overview: "Media Post is India Post's concessional mail service for registered newspapers, periodicals, and magazines. Offers significantly lower postage rates compared to regular mail for RNI-registered publications. Available in two categories: (1) Registered Newspapers — weekly or more frequent publications registered with RNI. (2) Periodicals — monthly or less frequent publications. Packets containing more than one copy of a registered newspaper are delivered at the post office window, not at residence. Ideal for publishers wanting nationwide distribution at affordable rates.",
    interestRate: "N/A (mail service)",
    interestRateValue: null,
    compounding: "N/A",
    minInvestment: "Concessional rates (RNI registration required)",
    maxInvestment: "No limit",
    tenure: "2-7 days (depending on destination)",
    taxBenefit: false,
    riskLevel: "N/A",
    eligibility: ["RNI-registered newspapers and periodicals", "Published at regular intervals (at least quarterly)", "Max weight 2 kg per packet"],
    documents: [{ name: "RNI registration certificate", required: true }, { name: "Publisher declaration", required: true }],
    claimProcess: ["Non-delivery complaints to booking post office within 30 days", "Provide booking receipt + publication details"],
    faqs: [
      { q: "What is the difference between Media Post and regular mail?", a: "Media Post offers concessional rates for RNI-registered publications. Regular mail is charged standard rates." },
      { q: "Can I send multiple copies to one address?", a: "Packets with more than one copy of a registered newspaper are delivered at the post office window, not at residence." },
      { q: "How do I register for Media Post?", a: "Submit RNI registration certificate and publisher declaration at your nearest Head Post Office. Registration is free." },
    ],
    references: [{ title: "India Post Media Post", source: "indiapost.gov.in" }],
    lastUpdated: "2026-10-31",
  },
  // ===== E-POST =====
  {
    id: "prod-epost",
    code: "POSTAL",
    name: "e-Post",
    fullName: "e-Post — Electronic-to-Physical Mail Delivery",
    shortName: "e-Post",
    category: "Postal Services",
    tags: ["Mail"],
    icon: "\uD83D\uDCE7",
    color: "#2563eb",
    tagline: "Send messages electronically, delivered physically at any post office",
    overview: "e-Post is an electronic-to-physical mail service that bridges the digital divide. Customers can send messages electronically from any e-Post center or online, and the message is printed and physically delivered to the recipient at their nearest post office. Ideal for sending messages to areas without internet access. Features: messages up to 2 pages, delivery within 24-48 hours, available at all e-Post enabled post offices. Cost: Rs 10 per page (up to 2 pages). Particularly useful for rural communication, government notifications, and legal notices.",
    interestRate: "N/A (mail service)",
    interestRateValue: null,
    compounding: "N/A",
    minInvestment: "Rs 10 per page",
    maxInvestment: "Rs 20 (max 2 pages)",
    tenure: "24-48 hours",
    taxBenefit: false,
    riskLevel: "N/A",
    eligibility: ["Any individual or organization", "Message must be text only (no images)", "Max 2 pages per message"],
    documents: [],
    claimProcess: ["Non-delivery: complain at origin e-Post center within 30 days", "Provide e-Post receipt number"],
    faqs: [
      { q: "What is e-Post?", a: "e-Post allows you to send a message electronically that is then printed and physically delivered to the recipient at their nearest post office." },
      { q: "How much does e-Post cost?", a: "Rs 10 per page, up to 2 pages per message (Rs 20 maximum)." },
      { q: "How long does e-Post delivery take?", a: "24-48 hours from sending to physical delivery at the destination post office." },
    ],
    references: [{ title: "India Post e-Post", source: "indiapost.gov.in" }],
    lastUpdated: "2026-10-31",
  },
];

// ============================================================================
// HISTORICAL INTEREST RATES (2015-2026) for Financial Intelligence
// ============================================================================

export interface HistoricalRate {
  quarter: string; // e.g., "Q1 FY16", "Q1 FY27"
  date: string; // e.g., "2015-04-01"
  SB: number;
  RD: number;
  TD1: number; // 1-year TD
  TD2: number;
  TD3: number;
  TD5: number;
  MIS: number;
  SCSS: number;
  NSC: number;
  KVP: number;
  PPF: number;
  SSA: number;
}

// Quarterly historical rates (FY16 Q1 — FY27 Q3). Approximate government-notified rates.
export const historicalRates: HistoricalRate[] = [
  { quarter: "Q1 FY16", date: "2015-04-01", SB: 4.0, RD: 8.4, TD1: 8.4, TD2: 8.3, TD3: 8.3, TD5: 8.5, MIS: 8.4, SCSS: 9.3, NSC: 8.5, KVP: 8.7, PPF: 8.7, SSA: 9.2 },
  { quarter: "Q2 FY16", date: "2015-07-01", SB: 4.0, RD: 8.4, TD1: 8.4, TD2: 8.3, TD3: 8.3, TD5: 8.5, MIS: 8.4, SCSS: 9.3, NSC: 8.5, KVP: 8.7, PPF: 8.7, SSA: 9.2 },
  { quarter: "Q3 FY16", date: "2015-10-01", SB: 4.0, RD: 8.4, TD1: 8.4, TD2: 8.3, TD3: 8.3, TD5: 8.5, MIS: 8.4, SCSS: 9.3, NSC: 8.5, KVP: 8.7, PPF: 8.7, SSA: 9.2 },
  { quarter: "Q4 FY16", date: "2016-01-01", SB: 4.0, RD: 8.4, TD1: 8.4, TD2: 8.3, TD3: 8.3, TD5: 8.5, MIS: 8.4, SCSS: 9.3, NSC: 8.5, KVP: 8.7, PPF: 8.7, SSA: 9.2 },
  { quarter: "Q1 FY17", date: "2016-04-01", SB: 4.0, RD: 7.4, TD1: 7.5, TD2: 7.5, TD3: 7.5, TD5: 7.6, MIS: 7.6, SCSS: 8.6, NSC: 8.1, KVP: 8.1, PPF: 8.1, SSA: 8.6 },
  { quarter: "Q2 FY17", date: "2016-07-01", SB: 4.0, RD: 7.3, TD1: 7.0, TD2: 7.0, TD3: 7.0, TD5: 7.1, MIS: 7.3, SCSS: 8.4, NSC: 7.9, KVP: 7.8, PPF: 8.1, SSA: 8.5 },
  { quarter: "Q3 FY17", date: "2016-10-01", SB: 4.0, RD: 7.0, TD1: 6.75, TD2: 6.75, TD3: 6.75, TD5: 6.85, MIS: 7.0, SCSS: 8.2, NSC: 7.7, KVP: 7.6, PPF: 8.0, SSA: 8.3 },
  { quarter: "Q4 FY17", date: "2017-01-01", SB: 4.0, RD: 7.0, TD1: 6.75, TD2: 6.75, TD3: 6.75, TD5: 6.85, MIS: 7.0, SCSS: 8.2, NSC: 7.7, KVP: 7.6, PPF: 8.0, SSA: 8.3 },
  { quarter: "Q1 FY18", date: "2017-04-01", SB: 4.0, RD: 7.2, TD1: 6.9, TD2: 6.9, TD3: 7.0, TD5: 7.4, MIS: 7.3, SCSS: 8.4, NSC: 7.9, KVP: 7.6, PPF: 7.9, SSA: 8.4 },
  { quarter: "Q2 FY18", date: "2017-07-01", SB: 4.0, RD: 7.1, TD1: 6.6, TD2: 6.7, TD3: 6.9, TD5: 7.2, MIS: 7.2, SCSS: 8.3, NSC: 7.8, KVP: 7.5, PPF: 7.8, SSA: 8.3 },
  { quarter: "Q3 FY18", date: "2017-10-01", SB: 4.0, RD: 6.9, TD1: 6.4, TD2: 6.5, TD3: 6.7, TD5: 7.0, MIS: 7.0, SCSS: 8.2, NSC: 7.7, KVP: 7.4, PPF: 7.8, SSA: 8.2 },
  { quarter: "Q4 FY18", date: "2018-01-01", SB: 4.0, RD: 6.9, TD1: 6.4, TD2: 6.5, TD3: 6.7, TD5: 7.0, MIS: 7.0, SCSS: 8.2, NSC: 7.7, KVP: 7.4, PPF: 7.6, SSA: 8.1 },
  { quarter: "Q1 FY19", date: "2018-04-01", SB: 4.0, RD: 6.7, TD1: 6.6, TD2: 6.7, TD3: 6.9, TD5: 7.3, MIS: 7.3, SCSS: 8.3, NSC: 7.6, KVP: 7.3, PPF: 7.6, SSA: 8.1 },
  { quarter: "Q2 FY19", date: "2018-07-01", SB: 4.0, RD: 6.5, TD1: 6.5, TD2: 6.7, TD3: 6.9, TD5: 7.4, MIS: 7.3, SCSS: 8.3, NSC: 7.6, KVP: 7.3, PPF: 7.6, SSA: 8.1 },
  { quarter: "Q3 FY19", date: "2018-10-01", SB: 4.0, RD: 6.5, TD1: 6.5, TD2: 6.7, TD3: 6.9, TD5: 7.5, MIS: 7.3, SCSS: 8.3, NSC: 7.6, KVP: 7.3, PPF: 7.6, SSA: 8.1 },
  { quarter: "Q4 FY19", date: "2019-01-01", SB: 4.0, RD: 6.5, TD1: 6.5, TD2: 6.7, TD3: 6.9, TD5: 7.5, MIS: 7.3, SCSS: 8.3, NSC: 7.6, KVP: 7.3, PPF: 7.6, SSA: 8.1 },
  { quarter: "Q1 FY20", date: "2019-04-01", SB: 4.0, RD: 7.5, TD1: 6.9, TD2: 6.9, TD3: 6.9, TD5: 7.7, MIS: 7.7, SCSS: 8.7, NSC: 8.0, KVP: 7.7, PPF: 8.0, SSA: 8.5 },
  { quarter: "Q2 FY20", date: "2019-07-01", SB: 4.0, RD: 7.2, TD1: 6.6, TD2: 6.8, TD3: 6.8, TD5: 7.6, MIS: 7.6, SCSS: 8.6, NSC: 7.9, KVP: 7.6, PPF: 7.9, SSA: 8.4 },
  { quarter: "Q3 FY20", date: "2019-10-01", SB: 4.0, RD: 7.2, TD1: 6.6, TD2: 6.8, TD3: 6.8, TD5: 7.6, MIS: 7.6, SCSS: 8.6, NSC: 7.9, KVP: 7.6, PPF: 7.9, SSA: 8.4 },
  { quarter: "Q4 FY20", date: "2020-01-01", SB: 4.0, RD: 5.8, TD1: 5.5, TD2: 5.5, TD3: 5.5, TD5: 6.7, MIS: 6.6, SCSS: 7.4, NSC: 6.8, KVP: 6.9, PPF: 7.1, SSA: 7.6 },
  { quarter: "Q1 FY21", date: "2020-04-01", SB: 4.0, RD: 5.8, TD1: 5.5, TD2: 5.5, TD3: 5.5, TD5: 6.7, MIS: 6.6, SCSS: 7.4, NSC: 6.8, KVP: 6.9, PPF: 7.1, SSA: 7.6 },
  { quarter: "Q2 FY21", date: "2020-07-01", SB: 4.0, RD: 5.8, TD1: 5.5, TD2: 5.5, TD3: 5.5, TD5: 6.7, MIS: 6.6, SCSS: 7.4, NSC: 6.8, KVP: 6.9, PPF: 7.1, SSA: 7.6 },
  { quarter: "Q3 FY21", date: "2020-10-01", SB: 4.0, RD: 5.8, TD1: 5.5, TD2: 5.5, TD3: 5.5, TD5: 6.7, MIS: 6.6, SCSS: 7.4, NSC: 6.8, KVP: 6.9, PPF: 7.1, SSA: 7.6 },
  { quarter: "Q4 FY21", date: "2021-01-01", SB: 4.0, RD: 5.8, TD1: 5.5, TD2: 5.5, TD3: 5.5, TD5: 6.7, MIS: 6.6, SCSS: 7.4, NSC: 6.8, KVP: 6.9, PPF: 7.1, SSA: 7.6 },
  { quarter: "Q1 FY22", date: "2021-04-01", SB: 4.0, RD: 5.8, TD1: 5.5, TD2: 5.5, TD3: 5.5, TD5: 6.7, MIS: 6.6, SCSS: 7.4, NSC: 6.8, KVP: 6.9, PPF: 7.1, SSA: 7.6 },
  { quarter: "Q2 FY22", date: "2021-07-01", SB: 4.0, RD: 5.8, TD1: 5.5, TD2: 5.5, TD3: 5.5, TD5: 6.7, MIS: 6.6, SCSS: 7.4, NSC: 6.8, KVP: 6.9, PPF: 7.1, SSA: 7.6 },
  { quarter: "Q3 FY22", date: "2021-10-01", SB: 4.0, RD: 5.8, TD1: 5.5, TD2: 5.5, TD3: 5.5, TD5: 6.7, MIS: 6.6, SCSS: 7.4, NSC: 6.8, KVP: 6.9, PPF: 7.1, SSA: 7.6 },
  { quarter: "Q4 FY22", date: "2022-01-01", SB: 4.0, RD: 5.8, TD1: 5.5, TD2: 5.5, TD3: 5.5, TD5: 6.7, MIS: 6.6, SCSS: 7.4, NSC: 6.8, KVP: 6.9, PPF: 7.1, SSA: 7.6 },
  { quarter: "Q1 FY23", date: "2022-04-01", SB: 4.0, RD: 5.8, TD1: 5.5, TD2: 5.5, TD3: 5.5, TD5: 6.7, MIS: 6.6, SCSS: 7.4, NSC: 6.8, KVP: 6.9, PPF: 7.1, SSA: 7.6 },
  { quarter: "Q2 FY23", date: "2022-07-01", SB: 4.0, RD: 5.8, TD1: 5.5, TD2: 5.5, TD3: 5.5, TD5: 6.7, MIS: 6.6, SCSS: 7.4, NSC: 6.8, KVP: 6.9, PPF: 7.1, SSA: 7.6 },
  { quarter: "Q3 FY23", date: "2022-10-01", SB: 4.0, RD: 5.8, TD1: 5.5, TD2: 5.5, TD3: 5.5, TD5: 6.7, MIS: 6.6, SCSS: 7.4, NSC: 6.8, KVP: 6.9, PPF: 7.1, SSA: 7.6 },
  { quarter: "Q4 FY23", date: "2023-01-01", SB: 4.0, RD: 5.8, TD1: 5.5, TD2: 5.5, TD3: 5.5, TD5: 6.7, MIS: 6.6, SCSS: 7.4, NSC: 6.8, KVP: 6.9, PPF: 7.1, SSA: 7.6 },
  { quarter: "Q1 FY24", date: "2023-04-01", SB: 4.0, RD: 6.0, TD1: 6.8, TD2: 6.9, TD3: 6.9, TD5: 7.0, MIS: 7.0, SCSS: 8.2, NSC: 7.0, KVP: 7.0, PPF: 7.1, SSA: 8.0 },
  { quarter: "Q2 FY24", date: "2023-07-01", SB: 4.0, RD: 6.5, TD1: 6.9, TD2: 7.0, TD3: 7.0, TD5: 7.5, MIS: 7.4, SCSS: 8.2, NSC: 7.5, KVP: 7.5, PPF: 7.1, SSA: 8.0 },
  { quarter: "Q3 FY24", date: "2023-10-01", SB: 4.0, RD: 6.7, TD1: 6.9, TD2: 7.0, TD3: 7.1, TD5: 7.5, MIS: 7.4, SCSS: 8.2, NSC: 7.5, KVP: 7.5, PPF: 7.1, SSA: 8.0 },
  { quarter: "Q4 FY24", date: "2024-01-01", SB: 4.0, RD: 6.7, TD1: 6.9, TD2: 7.0, TD3: 7.1, TD5: 7.5, MIS: 7.4, SCSS: 8.2, NSC: 7.5, KVP: 7.5, PPF: 7.1, SSA: 8.0 },
  { quarter: "Q1 FY25", date: "2024-04-01", SB: 4.0, RD: 6.7, TD1: 6.9, TD2: 7.0, TD3: 7.1, TD5: 7.5, MIS: 7.4, SCSS: 8.2, NSC: 7.5, KVP: 7.5, PPF: 7.1, SSA: 8.2 },
  { quarter: "Q2 FY25", date: "2024-07-01", SB: 4.0, RD: 6.7, TD1: 6.9, TD2: 7.0, TD3: 7.1, TD5: 7.5, MIS: 7.4, SCSS: 8.2, NSC: 7.5, KVP: 7.5, PPF: 7.1, SSA: 8.2 },
  { quarter: "Q3 FY25", date: "2024-10-01", SB: 4.0, RD: 6.7, TD1: 6.9, TD2: 7.0, TD3: 7.1, TD5: 7.5, MIS: 7.4, SCSS: 8.2, NSC: 7.5, KVP: 7.5, PPF: 7.1, SSA: 8.2 },
  { quarter: "Q4 FY25", date: "2025-01-01", SB: 4.0, RD: 6.7, TD1: 6.9, TD2: 7.0, TD3: 7.1, TD5: 7.5, MIS: 7.4, SCSS: 8.2, NSC: 7.5, KVP: 7.5, PPF: 7.1, SSA: 8.2 },
  { quarter: "Q1 FY26", date: "2025-04-01", SB: 4.0, RD: 6.7, TD1: 6.9, TD2: 7.0, TD3: 7.1, TD5: 7.5, MIS: 7.4, SCSS: 8.2, NSC: 7.7, KVP: 7.5, PPF: 7.1, SSA: 8.2 },
  { quarter: "Q2 FY26", date: "2025-07-01", SB: 4.0, RD: 6.7, TD1: 6.9, TD2: 7.0, TD3: 7.1, TD5: 7.5, MIS: 7.4, SCSS: 8.2, NSC: 7.7, KVP: 7.5, PPF: 7.1, SSA: 8.2 },
  { quarter: "Q3 FY26", date: "2025-10-01", SB: 4.0, RD: 6.7, TD1: 6.9, TD2: 7.0, TD3: 7.1, TD5: 7.5, MIS: 7.4, SCSS: 8.2, NSC: 7.7, KVP: 7.5, PPF: 7.1, SSA: 8.2 },
  { quarter: "Q4 FY26", date: "2026-01-01", SB: 4.0, RD: 6.7, TD1: 6.9, TD2: 7.0, TD3: 7.1, TD5: 7.5, MIS: 7.4, SCSS: 8.2, NSC: 7.7, KVP: 7.5, PPF: 7.1, SSA: 8.2 },
  { quarter: "Q1 FY27", date: "2026-04-01", SB: 4.0, RD: 6.7, TD1: 6.9, TD2: 7.0, TD3: 7.1, TD5: 7.5, MIS: 7.4, SCSS: 8.2, NSC: 7.7, KVP: 7.5, PPF: 7.1, SSA: 8.2 },
  { quarter: "Q2 FY27", date: "2026-07-01", SB: 4.0, RD: 6.7, TD1: 6.9, TD2: 7.0, TD3: 7.1, TD5: 7.5, MIS: 7.4, SCSS: 8.2, NSC: 7.7, KVP: 7.5, PPF: 7.1, SSA: 8.2 },
  { quarter: "Q3 FY27", date: "2026-10-01", SB: 4.0, RD: 6.7, TD1: 6.9, TD2: 7.0, TD3: 7.1, TD5: 7.5, MIS: 7.4, SCSS: 8.2, NSC: 7.7, KVP: 7.5, PPF: 7.1, SSA: 8.2 },
  { quarter: "Q4 FY27", date: "2027-01-01", SB: 4.0, RD: 6.7, TD1: 6.9, TD2: 7.0, TD3: 7.1, TD5: 7.5, MIS: 7.4, SCSS: 8.2, NSC: 7.7, KVP: 7.5, PPF: 7.1, SSA: 8.2 },
];

// ============================================================================
// PROJECTION ENGINE — year-by-year growth calculation
// ============================================================================

export interface ProjectionRow {
  year: number;
  principal: number; // cumulative principal invested
  interest: number; // interest earned this year
  balance: number; // ending balance
  totalInterest: number; // cumulative interest
}

export type SchemeCode = "SB" | "RD" | "TD" | "MIS" | "SCSS" | "NSC" | "KVP" | "SSA" | "PPF" | "PLI" | "RPLI";

export interface ProjectionParams {
  scheme: SchemeCode;
  principal: number; // lump sum (TD, MIS, NSC, KVP, SCSS) or monthly deposit (RD, SSA)
  years: number;
  annualRate: number; // % p.a.
  isMonthlyDeposit: boolean; // RD, SSA: monthly; others: lump sum
}

export function computeProjection(params: ProjectionParams): ProjectionRow[] {
  const { scheme, principal, years, annualRate, isMonthlyDeposit } = params;
  const rows: ProjectionRow[] = [];
  const rate = annualRate / 100;

  if (isMonthlyDeposit) {
    // RD/SSA: monthly deposits, compounded quarterly (RD) or yearly (SSA)
    // Use month-by-month simulation for accuracy
    let balance = 0;
    let cumulativePrincipal = 0;
    let cumulativeInterest = 0;
    const monthlyDeposit = principal;
    const quarterlyRate = rate / 4; // RD compounds quarterly
    const isRD = scheme === "RD";
    const yearlyRate = rate; // SSA compounds yearly

    for (let year = 1; year <= years; year++) {
      let yearInterest = 0;

      for (let month = 1; month <= 12; month++) {
        // Deposit at start of month
        balance += monthlyDeposit;
        cumulativePrincipal += monthlyDeposit;

        // Interest is computed quarterly (every 3 months) for RD
        // For SSA, interest is computed yearly (at end of year)
        if (isRD && month % 3 === 0) {
          // Quarterly compounding: interest on balance for the quarter
          const quarterInterest = balance * quarterlyRate;
          balance += quarterInterest;
          yearInterest += quarterInterest;
        }
      }

      // For SSA: yearly compounding at end of year
      if (!isRD) {
        const yearEndInterest = balance * yearlyRate;
        balance += yearEndInterest;
        yearInterest += yearEndInterest;
      }

      cumulativeInterest += yearInterest;
      rows.push({
        year,
        principal: cumulativePrincipal,
        interest: Math.round(yearInterest),
        balance: Math.round(balance),
        totalInterest: Math.round(cumulativeInterest),
      });
    }
  } else {
    // Lump sum schemes (TD, MIS, NSC, KVP, SCSS, SB)
    // Determine compounding
    let n: number;
    if (scheme === "TD") n = 4; // quarterly
    else if (scheme === "NSC") n = 2; // semi-annually
    else if (scheme === "KVP" || scheme === "SSA" || scheme === "SB") n = 1; // yearly
    else if (scheme === "MIS") {
      // MIS pays out interest monthly — for projection, show balance as principal (returned at maturity)
      // and interest as income
      let balance = principal;
      let cumulativeInterest = 0;
      for (let year = 1; year <= years; year++) {
        const yearInterest = (principal * rate);
        cumulativeInterest += yearInterest;
        rows.push({
          year,
          principal: principal,
          interest: Math.round(yearInterest),
          balance: Math.round(balance),
          totalInterest: Math.round(cumulativeInterest),
        });
      }
      return rows;
    } else {
      n = 1;
    }

    let balance = principal;
    let cumulativeInterest = 0;
    for (let year = 1; year <= years; year++) {
      const yearInterest = balance * rate;
      balance += yearInterest;
      cumulativeInterest += yearInterest;
      rows.push({
        year,
        principal: principal,
        interest: Math.round(yearInterest),
        balance: Math.round(balance),
        totalInterest: Math.round(cumulativeInterest),
      });
    }
  }
  return rows;
}

// ============================================================================
// SCHEME COMPARISON ENGINE
// ============================================================================

export interface ComparisonRow {
  feature: string;
  values: Record<string, string>;
}

export function getComparisonTable(schemeCodes: SchemeCode[]): ComparisonRow[] {
  const selectedProducts = products.filter((p) => schemeCodes.includes(p.code as SchemeCode));
  const rows: ComparisonRow[] = [
    {
      feature: "Interest Rate (Q4 FY27)",
      values: Object.fromEntries(selectedProducts.map((p) => [p.code, p.interestRate])),
    },
    {
      feature: "Compounding",
      values: Object.fromEntries(selectedProducts.map((p) => [p.code, p.compounding])),
    },
    {
      feature: "Min Investment",
      values: Object.fromEntries(selectedProducts.map((p) => [p.code, p.minInvestment])),
    },
    {
      feature: "Max Investment",
      values: Object.fromEntries(selectedProducts.map((p) => [p.code, p.maxInvestment])),
    },
    {
      feature: "Tenure",
      values: Object.fromEntries(selectedProducts.map((p) => [p.code, p.tenure])),
    },
    {
      feature: "Tax Benefit (80C)",
      values: Object.fromEntries(selectedProducts.map((p) => [p.code, p.taxBenefit ? "Yes" : "No"])),
    },
    {
      feature: "Risk Level",
      values: Object.fromEntries(selectedProducts.map((p) => [p.code, p.riskLevel])),
    },
    {
      feature: "Premature Withdrawal",
      values: Object.fromEntries(selectedProducts.map((p) => {
        if (p.code === "SB" || p.code === "IPPB") return [p.code, "Anytime"];
        if (p.code === "MIS") return [p.code, "After 1 yr (penalty)"];
        if (p.code === "SCSS") return [p.code, "Anytime (no interest <1 yr; 1.5%/1% deduction after)"];
        if (p.code === "NSC" || p.code === "KVP") return [p.code, "Only on death/court"];
        if (p.code === "SSA") return [p.code, "After 18 yrs (50%)"];
        if (p.code === "RD") return [p.code, "After 3 yrs"];
        if (p.code === "TD") return [p.code, "After 6 months (5-yr TD: after 4 yrs)"];
        return [p.code, "Varies"];
      })),
    },
  ];
  return rows;
}

// ============================================================================
// POSTAL ADVISORY INTELLIGENCE — Customer Profiling & Recommendation
// ============================================================================

export type CustomerGoal =
  | "Wealth Creation"
  | "Child Education"
  | "Retirement Income"
  | "Tax Saving"
  | "Monthly Income"
  | "Capital Protection"
  | "Marriage Corpus"
  | "Emergency Fund";

export interface CustomerProfile {
  age: number;
  goal: CustomerGoal;
  monthlyInvestment: number; // ₹/month
  lumpSum?: number; // ₹ one-time
  duration: number; // years
  riskTolerance: "Low" | "Medium" | "High";
  taxBracket: "0%" | "10%" | "20%" | "30%";
  gender?: "Male" | "Female";
  hasGirlChild?: boolean;
  girlChildAge?: number;
  isSeniorCitizen?: boolean;
}

export interface SchemeRecommendation {
  schemeCode: SchemeCode;
  schemeName: string;
  icon: string;
  color: string;
  matchScore: number; // 0-100
  reasons: string[];
  projectedValue: number;
  projectedInterest: number;
  monthlyIncome?: number; // for MIS/SCSS
  taxSaving?: number;
  customerExplanation: string;
}

// Recommendation engine — rule-based scoring per scheme
export function recommendSchemes(profile: CustomerProfile): SchemeRecommendation[] {
  const recommendations: SchemeRecommendation[] = [];

  // SSA — for girl child
  if (profile.hasGirlChild && profile.girlChildAge !== undefined && profile.girlChildAge < 10) {
    const deposit = Math.min(profile.monthlyInvestment * 12, 150000);
    const projection = computeProjection({
      scheme: "SSA",
      principal: deposit / 12,
      years: Math.min(profile.duration, 21),
      annualRate: 8.2,
      isMonthlyDeposit: true,
    });
    const finalRow = projection[projection.length - 1];
    recommendations.push({
      schemeCode: "SSA",
      schemeName: "Sukanya Samriddhi Yojana",
      icon: "👧",
      color: "#dc2626",
      matchScore: 98,
      reasons: [
        "Specifically designed for girl child's education and marriage",
        "Highest interest rate among small savings (8.2% p.a.)",
        "EEE tax status — investment, interest, maturity all tax-free",
        `Account can be opened for your daughter (age ${profile.girlChildAge} < 10)`,
        "Premature withdrawal allowed for higher education after she turns 18",
      ],
      projectedValue: finalRow.balance,
      projectedInterest: finalRow.totalInterest,
      taxSaving: Math.min(deposit, 150000) * (parseInt(profile.taxBracket) / 100),
      customerExplanation: `Sir/Madam, for your daughter's future, Sukanya Samriddhi Yojana is the BEST scheme in India today. You deposit ₹${deposit.toLocaleString("en-IN")}/year for 15 years, and at 8.2% interest (among the highest in all government schemes), your daughter will get ₹${finalRow.balance.toLocaleString("en-IN")} when she turns 21. The entire amount — what you invest, the interest, and the maturity — is completely TAX-FREE. No other scheme gives this triple benefit. You can also withdraw up to 50% for her college education after she turns 18.`,
    });
  }

  // SCSS — for senior citizens
  if (profile.isSeniorCitizen || profile.age >= 60) {
    const investment = profile.lumpSum || (profile.monthlyInvestment * 12 * 2);
    const cappedInvestment = Math.min(investment, 3000000);
    const monthlyIncome = (cappedInvestment * 8.2) / 100 / 12;
    recommendations.push({
      schemeCode: "SCSS",
      schemeName: "Senior Citizen Savings Scheme",
      icon: "👴",
      color: "#991b1b",
      matchScore: 95,
      reasons: [
        "Designed exclusively for senior citizens (60+ years)",
        "Highest interest rate for regular income (8.2% p.a.)",
        "Quarterly interest payout — predictable income",
        "Section 80C tax benefit on investment (up to ₹1.5L)",
        `Maximum investment ₹30 lakh — you can invest ₹${cappedInvestment.toLocaleString("en-IN")}`,
      ],
      projectedValue: cappedInvestment,
      projectedInterest: (cappedInvestment * 8.2 * 5) / 100,
      monthlyIncome: monthlyIncome,
      taxSaving: Math.min(cappedInvestment, 150000) * (parseInt(profile.taxBracket) / 100),
      customerExplanation: `Sir/Madam, at your age, Senior Citizen Savings Scheme is PERFECT. Invest ₹${cappedInvestment.toLocaleString("en-IN")} once, and every 3 months you'll get ₹${Math.round(monthlyIncome * 3).toLocaleString("en-IN")} in your savings account — that's ₹${Math.round(monthlyIncome).toLocaleString("en-IN")}/month income. After 5 years, you get your ₹${cappedInvestment.toLocaleString("en-IN")} back. You also save tax under 80C. This is the highest-interest regular income scheme for seniors in India.`,
    });
  }

  // PPF — for long-term wealth + tax saving (we don't have PPF product but recommend it conceptually)
  // Skip — we recommend only schemes in our DB

  // NSC — for tax saving + wealth
  if (profile.goal === "Tax Saving" || profile.goal === "Wealth Creation") {
    const investment = profile.lumpSum || (profile.monthlyInvestment * 12);
    const capped = Math.min(investment, 150000);
    const projection = computeProjection({
      scheme: "NSC",
      principal: capped,
      years: 5,
      annualRate: 7.7,
      isMonthlyDeposit: false,
    });
    const finalRow = projection[projection.length - 1];
    recommendations.push({
      schemeCode: "NSC",
      schemeName: "National Savings Certificate",
      icon: "📜",
      color: "#7c2d12",
      matchScore: profile.goal === "Tax Saving" ? 90 : 78,
      reasons: [
        "Double 80C benefit — investment + accrued interest both deductible",
        "5-year lock-in — forces disciplined savings",
        "7.7% p.a. compounded semi-annually (effective ~7.9%)",
        `Invest ₹${capped.toLocaleString("en-IN")} — save ₹${Math.round(capped * parseInt(profile.taxBracket) / 100).toLocaleString("en-IN")} tax immediately`,
        "Sovereign guaranteed — zero risk",
      ],
      projectedValue: finalRow.balance,
      projectedInterest: finalRow.totalInterest,
      taxSaving: capped * (parseInt(profile.taxBracket) / 100),
      customerExplanation: `Sir/Madam, NSC is excellent for tax saving. Invest ₹${capped.toLocaleString("en-IN")} today and save ₹${Math.round(capped * parseInt(profile.taxBracket) / 100).toLocaleString("en-IN")} in tax this year itself. After 5 years, you get back ₹${finalRow.balance.toLocaleString("en-IN")}. The interest gets compounded — you earn interest on interest. Plus, the interest earned each year also counts for 80C deduction (double benefit). This is the simplest way to save tax while building wealth.`,
    });
  }

  // RD — for monthly savings discipline
  if (profile.goal === "Wealth Creation" || profile.goal === "Child Education" || profile.goal === "Marriage Corpus") {
    const projection = computeProjection({
      scheme: "RD",
      principal: profile.monthlyInvestment,
      years: Math.min(profile.duration, 5),
      annualRate: 6.7,
      isMonthlyDeposit: true,
    });
    const finalRow = projection[projection.length - 1];
    recommendations.push({
      schemeCode: "RD",
      schemeName: "Recurring Deposit (5-Year)",
      icon: "📅",
      color: "#ea580c",
      matchScore: 82,
      reasons: [
        `Perfect for monthly savings of ₹${profile.monthlyInvestment.toLocaleString("en-IN")}/month`,
        "Forces savings discipline — ideal for salaried",
        "6.7% p.a. compounded quarterly — steady growth",
        "Loan facility available after 1 year (up to 50% of deposit)",
        `After ${Math.min(profile.duration, 5)} years: ₹${finalRow.balance.toLocaleString("en-IN")} maturity`,
      ],
      projectedValue: finalRow.balance,
      projectedInterest: finalRow.totalInterest,
      customerExplanation: `Sir/Madam, RD is best for you because you can save monthly. Deposit ₹${profile.monthlyInvestment.toLocaleString("en-IN")} every month for 5 years. Total you invest: ₹${(profile.monthlyInvestment * 60).toLocaleString("en-IN")}. At 6.7% interest compounded quarterly, you get ₹${finalRow.balance.toLocaleString("en-IN")} at maturity — that's ₹${finalRow.totalInterest.toLocaleString("en-IN")} as interest. Plus, after 1 year you can take a loan up to 50% if you need money urgently. RD builds the savings habit.`,
    });
  }

  // MIS — for monthly income
  if (profile.goal === "Monthly Income" || profile.goal === "Retirement Income") {
    const investment = profile.lumpSum || (profile.monthlyInvestment * 12 * 3);
    const capped = Math.min(investment, 900000);
    const monthlyIncome = (capped * 7.4) / 100 / 12;
    recommendations.push({
      schemeCode: "MIS",
      schemeName: "Monthly Income Scheme",
      icon: "💰",
      color: "#b91c1c",
      matchScore: 92,
      reasons: [
        "Guaranteed monthly income — ideal for retirees, pensioners",
        "7.4% p.a. — interest credited monthly to SB account",
        `Invest ₹${capped.toLocaleString("en-IN")} → get ₹${Math.round(monthlyIncome).toLocaleString("en-IN")}/month`,
        "Principal returned after 5 years — capital protected",
        "Premature closure allowed after 1 year (small penalty)",
      ],
      projectedValue: capped,
      projectedInterest: (capped * 7.4 * 5) / 100,
      monthlyIncome: monthlyIncome,
      customerExplanation: `Sir/Madam, if you want monthly income, MIS is the answer. Invest ₹${capped.toLocaleString("en-IN")} once. From next month onwards, every month you get ₹${Math.round(monthlyIncome).toLocaleString("en-IN")} in your savings account — like a salary. This continues for 5 years. After 5 years, you get your ₹${capped.toLocaleString("en-IN")} back. So you earn ₹${Math.round(monthlyIncome * 60).toLocaleString("en-IN")} total interest + your money back. Best for retirees who need regular income.`,
    });
  }

  // KVP — for money doubling
  if (profile.goal === "Wealth Creation" && profile.duration >= 10) {
    const investment = profile.lumpSum || (profile.monthlyInvestment * 12);
    recommendations.push({
      schemeCode: "KVP",
      schemeName: "Kisan Vikas Patra",
      icon: "🌾",
      color: "#a16207",
      matchScore: 72,
      reasons: [
        `Money doubles in 115 months (9 years 7 months)`,
        "7.5% p.a. compounded annually — guaranteed by Government of India",
        "Simple to understand — invest X, get 2X back",
        "Transferable between post offices",
        `Invest ₹${investment.toLocaleString("en-IN")} → get ₹${(investment * 2).toLocaleString("en-IN")} after 9 years 7 months`,
      ],
      projectedValue: investment * 2,
      projectedInterest: investment,
      customerExplanation: `Sir/Madam, KVP is the simplest scheme — your money doubles. Invest ₹${investment.toLocaleString("en-IN")} today, and after 9 years 7 months, you get exactly ₹${(investment * 2).toLocaleString("en-IN")}. No calculations, no confusion. Government guaranteed. Best for long-term goals like children's marriage or retirement corpus.`,
    });
  }

  // Sort by match score descending
  return recommendations.sort((a, b) => b.matchScore - a.matchScore);
}

// Generate a customer-friendly explanation combining top recommendations
export function generateAdvisorySummary(profile: CustomerProfile, recommendations: SchemeRecommendation[]): string {
  if (recommendations.length === 0) {
    return "Based on your profile, we recommend visiting your nearest post office to discuss suitable savings options with our staff.";
  }
  const top = recommendations[0];
  const parts: string[] = [];

  parts.push(`**Customer Profile Summary:**
Age: ${profile.age} years | Goal: ${profile.goal} | Investment: ₹${profile.monthlyInvestment.toLocaleString("en-IN")}/month${profile.lumpSum ? ` + ₹${profile.lumpSum.toLocaleString("en-IN")} lump sum` : ""} | Duration: ${profile.duration} years | Tax bracket: ${profile.taxBracket}`);

  parts.push(`\n**Top Recommendation: ${top.schemeName}** ${top.icon} (Match: ${top.matchScore}%)
${top.customerExplanation}`);

  if (recommendations.length > 1) {
    parts.push(`\n**Alternative Options:**`);
    recommendations.slice(1, 3).forEach((r, i) => {
      parts.push(`${i + 2}. **${r.schemeName}** ${r.icon} (Match: ${r.matchScore}%)
${r.customerExplanation}`);
    });
  }

  parts.push(`\n**Next Steps:**
1. Visit your nearest post office with Aadhaar, PAN, and a passport photo
2. Open a POSB Savings Account (if not already — required for all schemes)
3. Open the recommended scheme account — takes 15-20 minutes
4. Set up standing instruction for monthly deposits (RD/SSA)
5. Download 'PostInfo' mobile app to track your investments

*This recommendation is based on your inputs. For personalised advice, please consult our post office staff. Interest rates are as of Q4 FY27 (1 Jan – 31 Mar 2027) and subject to quarterly revision by Government of India.*`);

  return parts.join("\n\n");
}

// ============================================================================
// AGGREGATE STATS
// ============================================================================

export const productHubStats = {
  totalProducts: products.length,
  savingsSchemes: products.filter((p) => p.tags.includes("Savings") || p.tags.includes("Investment")).length,
  insuranceSchemes: products.filter((p) => p.tags.includes("Insurance")).length,
  bankingServices: products.filter((p) => p.tags.includes("Banking")).length,
  postalServices: products.filter((p) => p.tags.includes("Mail") || p.tags.includes("Parcel")).length,
  taxBenefitSchemes: products.filter((p) => p.taxBenefit).length,
  sovereignGuaranteed: products.filter((p) => p.riskLevel === "Sovereign Guaranteed").length,
  totalFAQs: products.reduce((s, p) => s + p.faqs.length, 0),
  totalReferences: products.reduce((s, p) => s + p.references.length, 0),
  historicalQuarters: historicalRates.length,
};
