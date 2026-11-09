/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — Post Office Savings Bank (small savings) data
 * Interest rates: Q3 FY 2026-27 (1 Oct – 31 Dec 2026), unchanged since
 * Q1 CY 2021 per Ministry of Finance quarterly notifications.
 * Scheme rules: National Savings Schemes as amended (2023-2026).
 * ═══════════════════════════════════════════════════════════════════ */

export const POSB_RATES_QUARTER = '1 October – 31 December 2026'
export const POSB_RATES_NOTE =
  'Rates are notified quarterly by the Ministry of Finance and have remained unchanged since 1 April 2021. The table below is the current (Q3 FY 2026-27) notification.'

export interface PosbRateRow {
  scheme: string
  rate: string
  freq: string
}

export const POSB_RATE_TABLE: PosbRateRow[] = [
  { scheme: 'Savings Deposit (SB)', rate: '4.0% p.a.', freq: 'Annual, on minimum balance between the 10th and the last day of each month' },
  { scheme: 'Time Deposit (TD) — 1 year', rate: '6.9% p.a.', freq: 'Annual (quarterly payout option)' },
  { scheme: 'Time Deposit (TD) — 2 years', rate: '7.0% p.a.', freq: 'Annual (quarterly payout option)' },
  { scheme: 'Time Deposit (TD) — 3 years', rate: '7.1% p.a.', freq: 'Annual (quarterly payout option)' },
  { scheme: 'Time Deposit (TD) — 5 years', rate: '7.5% p.a.', freq: 'Annual · qualifies for §80C' },
  { scheme: 'Recurring Deposit (RD) — 5 years', rate: '6.7% p.a.', freq: 'Quarterly compounding' },
  { scheme: 'National Savings Certificate (NSC) — VIII issue, 5 years', rate: '7.7% p.a.', freq: 'Compounded annually, paid at maturity · §80C' },
  { scheme: 'Kisan Vikas Patra (KVP)', rate: '7.5% p.a.', freq: 'Matures in 115 months (9 years 7 months)' },
  { scheme: 'Monthly Income Scheme (POMIS) — 5 years', rate: '7.4% p.a.', freq: 'Monthly payout' },
  { scheme: 'Senior Citizen Savings Scheme (SCSS) — 5 years', rate: '8.2% p.a.', freq: 'Quarterly payout · §80C' },
  { scheme: 'Public Provident Fund (PPF) — 15 years', rate: '7.1% p.a.', freq: 'Compounded annually · §80C' },
  { scheme: 'Sukanya Samriddhi Account (SSA)', rate: '8.2% p.a.', freq: 'Compounded annually · §80C' },
]

export interface PosbScheme {
  id: string
  name: string
  short: string
  headline: string
  rate: string
  minOpen: string
  maxDeposit: string
  tenure: string
  who: string
  interest: string
  tax: string
  features: string[]
  rules: string[]
  goodToKnow: string
}

export const POSB_SCHEMES: PosbScheme[] = [
  {
    id: 'sb',
    name: 'Savings Account',
    short: 'SB',
    headline: 'The gateway account — every postal customer starts here.',
    rate: '4.0% p.a.',
    minOpen: '₹500 (₹500 minimum balance; ₹1,000 for cheque facility)',
    maxDeposit: 'No ceiling',
    tenure: 'No fixed tenure',
    who: 'Single adult, joint (up to 3), minor (10+ can operate), guardian for a minor, illiterate persons (thumb impression), trust / regimental fund accounts (with approval)',
    interest: 'Calculated on the minimum balance between the 10th and the last day of each month; credited annually at the end of the financial year',
    tax: 'Interest up to ₹10,000 a year deductible for individuals under §80TTA (₹50,000 for senior citizens under §80TTB)',
    features: [
      'India’s oldest and largest retail banking network — over 17 crore accounts',
      'eBanking / India Post Payments Bank app linkage available',
      'ATM card, cheque book and standing instructions available',
      'Single account: one per adult across all post offices; joint: one per combination',
      'Free e-statement; nomination facility available',
    ],
    rules: [
      'Minimum balance ₹500 must be maintained; accounts not operated for 3 financial years become silent (dormant)',
      'Maximum 4 withdrawals a month if the account was opened with ₹500',
      'Interest-bearing balance capped for accounts of minors and inoperative accounts per current rules',
    ],
    goodToKnow: 'For exams, remember the “10th to last day” interest rule — a favourite MCQ. SB interest is paid yearly, TD yearly, RD quarterly-compounded, SCSS/MIS quarterly/monthly payouts.',
  },
  {
    id: 'rd',
    name: 'National Savings Recurring Deposit',
    short: 'RD',
    headline: 'Small monthly habits, compounded quarterly.',
    rate: '6.7% p.a. (compounded quarterly)',
    minOpen: '₹100 per month (multiples of ₹10)',
    maxDeposit: 'No ceiling',
    tenure: '5 years (60 monthly deposits)',
    who: 'Single adult, joint (up to 3), guardian for a minor; minor 10+ can operate',
    interest: 'Compounded quarterly at the rate applicable on the date of deposit',
    tax: 'No TDS on interest; interest taxable as per slab. 5-year RD qualifies for §80C deduction',
    features: [
      'Advance deposits allowed — up to 5 installments in advance earn a ₹-per-₹100 rebate',
      'Default fee ₹0.05 per ₹100 per month of default; account continues if regularised within 2 months',
      'Loan up to 50% of deposits after 12 installments',
      'Extension: may be extended for a further 5 years',
    ],
    rules: [
      'Missed installments can be revived by paying the default fee',
      'After 3 consecutive defaults the account cannot be revived if more than 3 months remain',
      'Premature closure allowed after 3 years — interest at SB rate for the period the RD ran',
      'One withdrawal per calendar year of up to 50% of the balance after 12 installments',
    ],
    goodToKnow: 'RD minimum is ₹100/month — the lowest ticket among all schemes. Quarterly compounding makes the effective yield slightly above 6.7%.',
  },
  {
    id: 'td',
    name: 'National Savings Time Deposit',
    short: 'TD',
    headline: 'Four tenures, annual interest, 5-year variant saves tax.',
    rate: '1 yr 6.9% · 2 yr 7.0% · 3 yr 7.1% · 5 yr 7.5% p.a.',
    minOpen: '₹1,000 (multiples of ₹100)',
    maxDeposit: 'No ceiling',
    tenure: '1 / 2 / 3 / 5 years',
    who: 'Single adult, joint (up to 3), guardian for a minor, minor 10+',
    interest: 'Annual (yearly compounded); payout options: annually (at credit of the account) or monthly/quarterly transfer to a linked SB account',
    tax: 'Only the 5-year TD qualifies for §80C. Interest taxable as per slab; no TDS by the Department on TD interest',
    features: [
      'Interest credited to the TD account itself by default; can be auto-swept to SB',
      'Auto-renewal at maturity into a fresh TD at the rate applicable on renewal date',
      'Premature closure: 2-year TD after 6 months; 3/5-year TD after 6 months — 1-year rate or the invested tenure’s rate, whichever is lower, minus a 1% penal reduction',
    ],
    rules: [
      'From 1 April 2025 fresh deposits into 2- and 3-year TDs by cheque credit only (DoP instruction)',
      'A TD account may be pledged as security to specified authorities with pledge/lien noted',
    ],
    goodToKnow: 'The 5-year TD is the only TD with §80C benefit. Exam favourite: which tenures exist (1/2/3/5) and the penal interest rule on premature closure.',
  },
  {
    id: 'nsc',
    name: 'National Savings Certificate (VIII issue)',
    short: 'NSC',
    headline: '₹1,000 grows to about ₹1,449 in 5 years at 7.7%.',
    rate: '7.7% p.a. (compounded annually)',
    minOpen: '₹1,000 (multiples of ₹100)',
    maxDeposit: 'No ceiling',
    tenure: '5 years',
    who: 'Single adult, joint (up to 3), guardian for a minor, minor 10+',
    interest: 'Compounded annually but payable at maturity along with principal',
    tax: 'Investment qualifies for §80C; accrued annual interest also eligible for §80C (continue till maturity) except the final year’s interest',
    features: [
      'Certificate-based (physical/e-CNS) transferable by endorsement',
      'Pledgeable to banks, government bodies and specified institutions',
      'A duplicate certificate can be issued for lost certificates',
      'Premature closure only in exceptional cases (death, court order, forfeiture by a pledgee)',
    ],
    rules: [
      'NSC VIII issue replaced the VI and VII issues in 1992-93',
      'Interest accrues yearly for tax purposes even though paid at maturity',
    ],
    goodToKnow: 'Exam favourite: NSC ₹1,000 → ₹1,449.02 at maturity (7.7%). Reinvestment of annual interest is the §80C trick to remember.',
  },
  {
    id: 'kvp',
    name: 'Kisan Vikas Patra',
    short: 'KVP',
    headline: 'Money doubles in 115 months.',
    rate: '7.5% p.a.',
    minOpen: '₹1,000 (multiples of ₹100)',
    maxDeposit: 'No ceiling',
    tenure: '115 months (9 years 7 months)',
    who: 'Single adult, joint (up to 3), guardian for a minor, minor 10+',
    interest: 'Money doubles at maturity — rate set so that the invested amount doubles in 115 months',
    tax: 'No §80C benefit; interest taxable as per slab',
    features: [
      'Certificate is transferable person-to-person and from person to bank/president of India',
      'Encashable at any post office (not necessarily the issue office) after the minimum lock-in',
      'Premature closure: after 2 years 6 months for full value; earlier only in death/court cases',
      'Loans can be raised against KVP from banks',
    ],
    rules: [
      'KVP purchase requires PAN for amounts of ₹50,000+, Aadhaar-linked KYC for ₹10 lakh+',
      'Sold in the form of certificates at counters and via e-KVP / DOP eBanking',
    ],
    goodToKnow: 'The one-liner examiners love: “KVP doubles your money in 115 months at 7.5%”. Watch for 113/118-month traps in options.',
  },
  {
    id: 'mis',
    name: 'Senior/Monthly Income Account (POMIS)',
    short: 'MIS',
    headline: 'Fixed monthly income for 5 years.',
    rate: '7.4% p.a. (paid monthly)',
    minOpen: '₹1,000 (multiples of ₹100)',
    maxDeposit: '₹9 lakh single · ₹15 lakh joint (combined)',
    tenure: '5 years',
    who: 'Single adult or joint (up to 3). Not for minors, HUF, trusts or companies',
    interest: 'Monthly income ≈ rate/12 of the deposit; credited to a linked SB account or paid by cheque',
    tax: 'Interest taxable as per slab; no TDS by the Department',
    features: [
      'Investment above ₹9 lakh single / ₹15 lakh joint is automatically refunded with SB interest for the excess period',
      'Premature closure after 1 year: before 3 years — 2% of deposit deducted; after 3 years — 1% deducted',
      'Extended: on maturity can be extended for a further 5 years at the rate applicable then',
      'Bonus of 2% of deposit was withdrawn — current payout is interest only',
    ],
    rules: [
      'Monthly payout starts one month after deposit (for deposits after the 1st, from the first of the next month)',
      'Nomination available; the account can be transferred between post offices',
    ],
    goodToKnow: 'Remember the caps — ₹9 lakh / ₹15 lakh. A deposit made in an SB account and then to MIS counts from the date of MIS deposit.',
  },
  {
    id: 'scss',
    name: 'Senior Citizen Savings Scheme',
    short: 'SCSS',
    headline: 'The highest-return post office scheme for 60+.',
    rate: '8.2% p.a. (paid quarterly)',
    minOpen: '₹1,000 (multiples of ₹1,000)',
    maxDeposit: '₹30 lakh (combined across all accounts)',
    tenure: '5 years (extendable by 3 years)',
    who: 'Individual 60+, or 55+ retiring under superannuation (within a month of retirement), or 50+ from defence service (with conditions)',
    interest: 'Quarterly payout (1 Apr, 1 Jul, 1 Oct, 1 Jan) to a linked SB account',
    tax: 'Investment qualifies for §80C. Interest taxable as per slab; TDS deducted if total interest in a year exceeds the threshold',
    features: [
      'Only individuals — no joint with a minor, no HUF/trust',
      'Premature closure: within 1 year — full interest recovered; after 1 year — 1.25% of deposit deducted',
      'On extension, one withdrawal of the balance is allowed after one year of the extended period',
      'Spouse can open a separate account; the combined cap applies',
    ],
    rules: [
      'Open within one month of receiving retirement benefits to count them as a fresh deposit',
      'Account can be opened as single or with the spouse as joint holder',
    ],
    goodToKnow: 'Exam favourite: max ₹30 lakh (since 1 April 2023), min age 60, quarterly payouts, §80C eligible, and only a 1-year lock-in before it is premature-closable.',
  },
  {
    id: 'ppf',
    name: 'Public Provident Fund',
    short: 'PPF',
    headline: 'The sovereign savings staple — EEE tax status.',
    rate: '7.1% p.a. (compounded annually)',
    minOpen: '₹500 per year',
    maxDeposit: '₹1.5 lakh per year (all accounts combined)',
    tenure: '15 years (extendable in blocks of 5, with or without deposit)',
    who: 'Single adult — one account per person; guardians for minors/handicapped',
    interest: 'Compounded annually on the minimum balance between the 5th and the last day of each month; credited 31 March',
    tax: 'EEE — deposit §80C deductible, interest tax-free, maturity tax-free',
    features: [
      'Loan available from the 3rd to the 6th year (25% then 50% of the balance)',
      'Partial withdrawal from the 7th year — up to 50% of the balance at the end of the 4th preceding year or the preceding year, whichever is lower',
      'Extension with deposit: continue earning; without deposit: only the balance earns interest',
      'Premature closure allowed only in specified cases (life-threatening disease, higher education, etc.) after 5 years, with a 1% interest penalty',
    ],
    rules: [
      'Deposit the money before the 5th of a month to earn that month’s interest',
      'One PPF per person across post offices and banks; violations are closed, interest refunded',
    ],
    goodToKnow: 'Two “5th-day” rules confuse aspirants: PPF interest uses the 5th-to-last-day balance; SB uses the 10th-to-last-day minimum. PPF loan window: years 3-6.',
  },
  {
    id: 'ssa',
    name: 'Sukanya Samriddhi Account',
    short: 'SSA',
    headline: 'For the girl child — highest small-savings rate.',
    rate: '8.2% p.a. (compounded annually)',
    minOpen: '₹250 per year',
    maxDeposit: '₹1.5 lakh per year',
    tenure: '21 years from opening, or until marriage after 18',
    who: 'Guardian of a girl child below 10 — maximum two accounts per family (three in cases of twins/triplets)',
    interest: 'Compounded annually on the minimum balance between the 5th and the last day of the month; credited 31 March',
    tax: 'EEE under §80C — deposit, interest and maturity all tax-free',
    features: [
      'Deposits needed for only 15 years; the account keeps earning for 21',
      'Withdrawal of 50% of the balance allowed for the girl’s education/m marriage after she turns 18',
      'Account can operate from anywhere in India — transferable',
      'After the girl turns 18, she becomes the operator of the account',
    ],
    rules: [
      'Minimum ₹250 per financial year; default revivable with ₹50 penalty per year',
      'If the account is not closed on marriage after 18, it stops earning interest',
    ],
    goodToKnow: 'SSA facts examiners test: min age 10, two-account cap, 50% education withdrawal at 18, deposits stop after 15 years, maturity 21 years.',
  },
]

export const POSB_SOURCE = {
  rates: 'Ministry of Finance quarterly small savings notification for 1 Oct – 31 Dec 2026 (Q3 FY 2026-27) — all rates unchanged',
  rules: 'National Small Savings Rules and scheme-specific rules as amended (SCSS cap ₹30 lakh from 1 Apr 2023; SSA min ₹250; KVP 115 months)',
}
