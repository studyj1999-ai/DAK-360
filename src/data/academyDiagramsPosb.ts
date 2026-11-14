/**
 * DAK 360 — Academy Diagram Packs · POSB Savings Schemes
 * ─────────────────────────────────────────────────────────────────────
 * Visual packs for the POSB savings scheme chapters ch-11 to ch-20:
 * SB account opening, SB operations and closure, RD, TD, MIS, SCSS,
 * NSC, KVP, SSY and PPF. Each chapter carries 2-3 infographic diagrams
 * (hierarchy / flow / compare / timeline / matrix / statgrid) plus a
 * strip of verified official figures with source citations.
 *
 * Facts policy: every figure in a pack is verifiable from the official
 * volumes (POSB scheme rules for SB / RD / TD / MIS / SCSS / NSC / KVP /
 * SSY / PPF, the POSB Manual), National Savings Institute publications
 * or the official India Post website, and is cross-checked against the
 * chapter text it accompanies. No emoji, English only, source cited on
 * every stat.
 */

import type { ChapterVisualPack } from "./academyDiagrams";

export const visualPacksPosb: ChapterVisualPack[] = [
  // ==========================================================================
  // CHAPTER 11 — Savings Bank: Account Opening
  // ==========================================================================
  {
    chapterId: "ch-11-sb-account-opening",
    diagrams: [
      {
        kind: "hierarchy",
        id: "ch11-sb-account-family",
        title: "The POSB account family",
        caption:
          "Every savings account at the post office fits one of these four household shapes, and a non-resident Indian fits none of them.",
        tone: "teal",
        root: {
          label: "POSB Savings Account",
          sub: "Opened with Rs 500 at any CBS post office",
        },
        branches: [
          {
            label: "Single adult",
            sub: "One resident Indian holder",
            children: [
              { label: "Operated by the holder", sub: "Signature held in CBS" },
            ],
          },
          {
            label: "Joint account (up to 3)",
            sub: "Two or three adults",
            children: [
              { label: "Jointly", sub: "All holders sign every transaction" },
              { label: "Either or survivor", sub: "Any one holder can operate" },
            ],
          },
          {
            label: "Guardian account",
            sub: "For a minor or a person of unsound mind",
            children: [
              { label: "Guardian operates", sub: "Until the minor turns 18" },
            ],
          },
          {
            label: "Minor 10+ in own name",
            sub: "Separate KYC and signature specimen",
            children: [
              { label: "Converts at majority", sub: "Fresh KYC at 18" },
            ],
          },
        ],
      },
      {
        kind: "flow",
        id: "ch11-sb-opening-flow",
        title: "Account opening: form to active account",
        caption:
          "A POSB account moves from application to activation in a single counter visit whenever Aadhaar eKYC succeeds.",
        tone: "amber",
        steps: [
          { label: "Form AOF-1", sub: "Personal details, KYC and nomination" },
          { label: "eKYC", sub: "Aadhaar biometric, or paper KYC on failure" },
          { label: "CBS entry", sub: "Unique account number generated" },
          { label: "Initial deposit", sub: "Rs 500 minimum, cash capped at Rs 50,000" },
          { label: "Passbook printed", sub: "Photo, account number, first entry" },
          { label: "Nomination registered", sub: "Form 1 single, Form 2 multiple" },
          { label: "RuPay ATM card", sub: "Request raised, card in 7-10 days" },
          { label: "Account active", sub: "Gateway to RD, TD, MIS and the rest" },
        ],
      },
      {
        kind: "statgrid",
        id: "ch11-sb-stats",
        title: "Savings Bank in five numbers",
        caption:
          "The POSB account is the cheapest full-service savings account in India to open and to hold.",
        tone: "rose",
        stats: [
          { label: "Minimum to open", value: "Rs 500" },
          { label: "Interest rate", value: "4% p.a.", sub: "On the monthly minimum balance" },
          { label: "80TTA exemption", value: "Rs 10,000", sub: "Rs 50,000 for seniors under 80TTB" },
          { label: "Joint holders allowed", value: "3" },
          { label: "Post office network", value: "1.55 lakh", sub: "All on the CBS platform" },
        ],
      },
    ],
    officialData: [
      {
        label: "Minimum opening deposit",
        value: "Rs 500",
        numeric: 500,
        sub: "Also the minimum balance to hold",
        source: "POSB scheme rules",
      },
      {
        label: "Interest rate",
        value: "4% p.a.",
        numeric: 4,
        sub: "On the monthly minimum balance, credited annually",
        source: "India Post website",
      },
      {
        label: "Tax-free interest cap",
        value: "Rs 10,000",
        numeric: 10000,
        sub: "Section 80TTA; Rs 50,000 for seniors under 80TTB",
        source: "National Savings Institute publications",
      },
      {
        label: "Joint account limit",
        value: "3 adults",
        numeric: 3,
        sub: "Jointly or either-or-survivor",
        source: "POSB scheme rules",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 12 — Savings Bank: Operations & Closure
  // ==========================================================================
  {
    chapterId: "ch-12-sb-operations-closure",
    diagrams: [
      {
        kind: "flow",
        id: "ch12-sb-transaction-flow",
        title: "A day at the counter: deposit to passbook",
        caption:
          "Every SB counter transaction follows the same verify, apply limits, record and print sequence under PMLA-compliant cash rules.",
        tone: "violet",
        steps: [
          { label: "Customer at counter", sub: "Passbook with SB-7 slip or cheque" },
          { label: "Signature verified", sub: "Matched against the CBS record" },
          { label: "Limits applied", sub: "Cash to Rs 20,000, PAN above Rs 50,000" },
          { label: "Entry passed in CBS", sub: "Account debited or credited" },
          { label: "Passbook updated", sub: "Running balance printed" },
          { label: "Payment made", sub: "Cash, or cheque and NEFT above Rs 20,000" },
        ],
      },
      {
        kind: "timeline",
        id: "ch12-sb-lifecycle",
        title: "The life of an SB account",
        caption:
          "An account that goes quiet moves from silent to dormant within three financial years, and only fresh KYC plus Rs 500 wakes it up.",
        tone: "orange",
        events: [
          { when: "Day one", label: "Account active", sub: "Opened with Rs 500 and full KYC" },
          { when: "Any month", label: "Silent", sub: "Balance under Rs 500 between the 10th and last day" },
          { when: "After 3 FY", label: "Dormant", sub: "No customer-induced transaction" },
          { when: "On request", label: "Reactivated", sub: "Fresh KYC, reactivation form, Rs 500 deposit" },
          { when: "At the end", label: "Closed", sub: "Cash to Rs 20,000, above by cheque or NEFT" },
          { when: "On death", label: "Claim settled", sub: "Form B paid to the nominee within 30 days" },
        ],
      },
      {
        kind: "matrix",
        id: "ch12-sb-cash-limits",
        title: "Cash rules at the SB counter",
        caption:
          "Four ceilings govern cash movement at the counter, and each one has a clean bypass through cheque or NEFT.",
        tone: "emerald",
        columns: ["Up to the limit", "Above the limit"],
        rows: [
          {
            label: "Withdrawal by SB-7 slip",
            sub: "Counter cash",
            cells: ["Rs 20,000 in cash", "Cheque or NEFT only"],
          },
          {
            label: "Cash deposit, single day",
            sub: "PMLA rule",
            cells: ["Rs 50,000 without PAN", "PAN mandatory"],
          },
          {
            label: "ATM withdrawal",
            sub: "RuPay card",
            cells: ["Rs 25,000 per day", "Subject to card limits"],
          },
          {
            label: "Closure payout",
            sub: "Final balance",
            cells: ["Rs 20,000 in cash", "Cheque or NEFT only"],
          },
        ],
      },
    ],
    officialData: [
      {
        label: "Cash withdrawal by slip",
        value: "Rs 20,000",
        numeric: 20000,
        sub: "Above this, payment by cheque or NEFT",
        source: "POSB scheme rules",
      },
      {
        label: "Dormancy trigger",
        value: "3 FY",
        numeric: 3,
        sub: "No customer-induced transaction",
        source: "POSB scheme rules",
      },
      {
        label: "ATM daily limit",
        value: "Rs 25,000",
        numeric: 25000,
        sub: "RuPay card at any bank ATM",
        source: "India Post website",
      },
      {
        label: "Nominee payment window",
        value: "30 days",
        numeric: 30,
        sub: "Form B with death certificate",
        source: "POSB scheme rules",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 13 — Recurring Deposit (RD) Scheme
  // ==========================================================================
  {
    chapterId: "ch-13-recurring-deposit-rd",
    diagrams: [
      {
        kind: "flow",
        id: "ch13-rd-installment-flow",
        title: "One installment a month, sixty times",
        caption:
          "The RD runs on a strict monthly rhythm where every missed beat costs Re 1 per Rs 100 and three misses stop the music.",
        tone: "fuchsia",
        steps: [
          { label: "Open RD", sub: "Rs 100 minimum monthly installment" },
          { label: "Installment due", sub: "Same date each month as opening day" },
          { label: "Paid on time", sub: "Interest accrues, compounded quarterly" },
          { label: "Defaulted", sub: "Fee of Re 1 per Rs 100 per month of default" },
          { label: "Three defaults", sub: "Account becomes discontinued" },
          { label: "Revival window", sub: "Two months from the 4th default" },
          { label: "Month 60", sub: "Maturity auto-credited to linked SB" },
        ],
      },
      {
        kind: "matrix",
        id: "ch13-rd-default-ladder",
        title: "The default ladder and its exits",
        caption:
          "Each rung of missed installments carries its own fee, its own remedy and, past the window, its own losses.",
        tone: "lime",
        columns: ["Consequence", "The depositor's move"],
        rows: [
          {
            label: "1-2 defaults",
            sub: "Installments missed",
            cells: ["Default fee Re 1 per Rs 100 each month", "Pay dues and continue"],
          },
          {
            label: "3 defaults",
            sub: "Discontinued",
            cells: ["No further interest accrues", "Revive, or let it lapse"],
          },
          {
            label: "Within 2 months of 4th default",
            sub: "Revival window open",
            cells: ["All dues plus default fees payable", "Account revived in full"],
          },
          {
            label: "Window missed",
            sub: "Discontinued for good",
            cells: ["Paid out at SB rate (4%) for the entire period", "Major loss against the 6.8% RD rate"],
          },
        ],
      },
      {
        kind: "compare",
        id: "ch13-po-rd-vs-bank-rd",
        title: "Post office RD vs typical bank RD",
        caption:
          "Sovereign guarantee, a loan window and a second chance after default are what the post office adds to a plain RD.",
        tone: "teal",
        columns: [
          {
            label: "Post office RD",
            sub: "RD Rules 2019",
            rows: [
              "5-year fixed tenure",
              "6.8% p.a., compounded quarterly",
              "Sovereign guarantee on the full deposit",
              "Loan up to 50% of deposits after 1 year",
              "Revival within 2 months of the 4th default",
              "Free transfer to any CBS post office",
            ],
          },
          {
            label: "Typical bank RD",
            sub: "Bank deposit rules",
            rows: [
              "Tenures usually 1 to 10 years",
              "Rates set bank by bank",
              "DICGC cover up to Rs 5 lakh",
              "Loan not offered by every bank",
              "Usually no revival after defaults",
              "Transfers within the same bank only",
            ],
          },
        ],
      },
    ],
    officialData: [
      {
        label: "Minimum monthly installment",
        value: "Rs 100",
        numeric: 100,
        sub: "In multiples of Rs 10, no maximum",
        source: "RD Rules 2019",
      },
      {
        label: "Interest rate",
        value: "6.8% p.a.",
        numeric: 6.8,
        sub: "Compounded quarterly (Q1 FY27)",
        source: "India Post website",
      },
      {
        label: "Tenure",
        value: "60 months",
        numeric: 60,
        sub: "Five years, fixed",
        source: "POSB scheme rules",
      },
      {
        label: "Maturity of Rs 100 a month",
        value: "Rs 7,094",
        numeric: 7094,
        sub: "At 6.8% over 60 months",
        source: "National Savings Institute publications",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 14 — Time Deposit (TD) Scheme
  // ==========================================================================
  {
    chapterId: "ch-14-time-deposit-td",
    diagrams: [
      {
        kind: "matrix",
        id: "ch14-td-rate-card",
        title: "The TD rate card by tenure",
        caption:
          "Four tenures, four rates, and the 80C column lights up only on the fifth year.",
        tone: "amber",
        columns: ["Rate (Q1 FY27)", "Compounding", "80C eligible"],
        rows: [
          { label: "1-year TD", cells: ["7.0% p.a.", "Quarterly", "No"] },
          { label: "2-year TD", cells: ["7.1% p.a.", "Quarterly", "No"] },
          { label: "3-year TD", cells: ["7.1% p.a.", "Quarterly", "No"] },
          { label: "5-year TD", cells: ["7.6% p.a.", "Quarterly", "Yes, up to Rs 1.5 lakh"] },
        ],
      },
      {
        kind: "flow",
        id: "ch14-td-lifecycle",
        title: "A TD from lump sum to maturity",
        caption:
          "A TD locks the payout choice at opening and never lets the depositor switch horses mid-tenure.",
        tone: "rose",
        steps: [
          { label: "Lump sum deposited", sub: "Rs 1,000 minimum, multiples of Rs 100" },
          { label: "Tenure chosen", sub: "1, 2, 3 or 5 years" },
          { label: "Payout option fixed", sub: "Annual to SB, or compounded on maturity" },
          { label: "Interest compounds quarterly", sub: "Effective yield above the headline rate" },
          { label: "Exit only after 6 months", sub: "Premature exit pays SB rate throughout" },
          { label: "Maturity auto-credit", sub: "Principal and interest to linked SB" },
          { label: "Renew or reinvest", sub: "Fresh TD at the prevailing rate" },
        ],
      },
      {
        kind: "statgrid",
        id: "ch14-td-stats",
        title: "Time Deposit in five numbers",
        caption:
          "Quarterly compounding quietly adds about 19 basis points to the 1-year headline rate.",
        tone: "violet",
        stats: [
          { label: "Minimum deposit", value: "Rs 1,000" },
          { label: "Tenures", value: "1 / 2 / 3 / 5 years" },
          { label: "Top rate, 5-year", value: "7.6% p.a.", sub: "Compounded quarterly" },
          { label: "80C cap", value: "Rs 1.5 lakh", sub: "Only on the 5-year TD" },
          { label: "1-year effective yield", value: "7.19%", sub: "From a 7.0% headline rate" },
        ],
      },
    ],
    officialData: [
      {
        label: "Minimum deposit",
        value: "Rs 1,000",
        numeric: 1000,
        sub: "In multiples of Rs 100, no maximum",
        source: "TD Rules 2019",
      },
      {
        label: "5-year TD rate",
        value: "7.6% p.a.",
        numeric: 7.6,
        sub: "The top TD rate (Q1 FY27)",
        source: "India Post website",
      },
      {
        label: "80C on the 5-year TD",
        value: "Rs 1.5 lakh",
        numeric: 150000,
        sub: "Principal, in the year of deposit",
        source: "National Savings Institute publications",
      },
      {
        label: "Premature closure wait",
        value: "6 months",
        numeric: 6,
        sub: "Then SB rate for the entire period",
        source: "POSB scheme rules",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 15 — Monthly Income Scheme (MIS)
  // ==========================================================================
  {
    chapterId: "ch-15-monthly-income-scheme-mis",
    diagrams: [
      {
        kind: "flow",
        id: "ch15-mis-income-flow",
        title: "How the monthly income is manufactured",
        caption:
          "MIS turns one deposit into sixty monthly credits and hands the principal back untouched at the end.",
        tone: "emerald",
        steps: [
          { label: "Lump sum deposited", sub: "Rs 1,000 to Rs 9 lakh single, Rs 15 lakh joint" },
          { label: "Rate locked", sub: "7.5% p.a. for the full five years" },
          { label: "Interest computed", sub: "Principal x rate / 12" },
          { label: "Credited to SB", sub: "Same date every month" },
          { label: "Withdrawn as needed", sub: "ATM, cheque or cash from SB" },
          { label: "Principal returned", sub: "Auto-credit at maturity, no claim form" },
        ],
      },
      {
        kind: "compare",
        id: "ch15-mis-vs-scss",
        title: "MIS vs SCSS for a retiree",
        caption:
          "For a senior, SCSS wins on rate, cap and tax; MIS is the overflow parking for money beyond Rs 30 lakh.",
        tone: "orange",
        columns: [
          {
            label: "MIS",
            sub: "Monthly Income Scheme",
            rows: [
              "Any adult can invest",
              "7.5% p.a. (Q1 FY27)",
              "Paid monthly to SB",
              "Rs 9 lakh single, Rs 15 lakh joint",
              "No 80C deduction",
              "Closure only after 1 year",
            ],
          },
          {
            label: "SCSS",
            sub: "Senior Citizen Savings Scheme",
            rows: [
              "Seniors 60+ (and some retirees)",
              "8.2% p.a. (Q1 FY27)",
              "Paid quarterly to SB",
              "Rs 30 lakh combined",
              "80C up to Rs 1.5 lakh",
              "5 years plus 3-year extension",
            ],
          },
        ],
      },
      {
        kind: "matrix",
        id: "ch15-mis-closure-deductions",
        title: "Premature closure: what you get back",
        caption:
          "The longer the MIS has run, the smaller the haircut, moving from 2% to 1% to nothing.",
        tone: "teal",
        columns: ["Deduction from deposit", "Amount returned"],
        rows: [
          {
            label: "Before 1 year",
            sub: "Not permitted",
            cells: ["Closure not allowed", "Account continues"],
          },
          {
            label: "1 to 3 years",
            sub: "Early closure",
            cells: ["2% of deposit", "98% of deposit"],
          },
          {
            label: "3 to 5 years",
            sub: "Late closure",
            cells: ["1% of deposit", "99% of deposit"],
          },
          {
            label: "At 5 years",
            sub: "Maturity",
            cells: ["Nil", "Full principal auto-credited"],
          },
        ],
      },
    ],
    officialData: [
      {
        label: "Single account maximum",
        value: "Rs 9 lakh",
        numeric: 900000,
        sub: "Per depositor across all MIS accounts",
        source: "MIS Rules 2019",
      },
      {
        label: "Joint account maximum",
        value: "Rs 15 lakh",
        numeric: 1500000,
        sub: "Up to three adults",
        source: "MIS Rules 2019",
      },
      {
        label: "Interest rate",
        value: "7.5% p.a.",
        numeric: 7.5,
        sub: "Locked at opening for five years",
        source: "India Post website",
      },
      {
        label: "Monthly income on Rs 9 lakh",
        value: "Rs 5,625",
        numeric: 5625,
        sub: "Credited to the linked SB account",
        source: "National Savings Institute publications",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 16 — Senior Citizen Savings Scheme (SCSS)
  // ==========================================================================
  {
    chapterId: "ch-16-senior-citizen-scss",
    diagrams: [
      {
        kind: "hierarchy",
        id: "ch16-scss-eligibility-tree",
        title: "Three doors into SCSS",
        caption:
          "Age 60 is the main door; the other two open for one month only, on retirement.",
        tone: "violet",
        root: {
          label: "SCSS eligibility",
          sub: "SCSS Rules 2019",
        },
        branches: [
          {
            label: "Age 60 or above",
            sub: "Any senior citizen",
            children: [
              { label: "Open any time", sub: "No window restriction" },
            ],
          },
          {
            label: "Retiree aged 55-60",
            sub: "Superannuation or VRS",
            children: [
              { label: "Within 1 month of retirement", sub: "Investment capped at the retirement benefit" },
            ],
          },
          {
            label: "Defence retiree aged 50-60",
            sub: "Retired defence personnel",
            children: [
              { label: "Within 1 month of retirement", sub: "Same one-month window" },
            ],
          },
          {
            label: "Not eligible",
            sub: "Excluded classes",
            children: [
              { label: "NRI", sub: "Non-resident Indians" },
              { label: "HUF", sub: "Hindu Undivided Family" },
            ],
          },
        ],
      },
      {
        kind: "timeline",
        id: "ch16-scss-journey",
        title: "The SCSS journey from deposit to extension",
        caption:
          "SCSS pays every quarter, returns the principal at five years and offers one three-year encore at the prevailing rate.",
        tone: "fuchsia",
        events: [
          { when: "Day 0", label: "Deposit made", sub: "Rs 1,000 minimum, Rs 30 lakh maximum" },
          { when: "Quarterly", label: "Interest credited", sub: "1st April, July, October, January" },
          { when: "Year of investment", label: "80C claimed", sub: "Up to Rs 1.5 lakh" },
          { when: "End of year 5", label: "Maturity", sub: "Principal auto-returned to SB" },
          { when: "Within 1 year of maturity", label: "Extension option", sub: "Three more years at the prevailing rate" },
          { when: "Any time after opening", label: "Premature closure", sub: "1.5% penalty in year 1, 1% later" },
        ],
      },
      {
        kind: "matrix",
        id: "ch16-scss-penalty-card",
        title: "Premature closure penalties",
        caption:
          "Closing in the first year costs every rupee of interest; from year two the price is a fixed slice of the deposit.",
        tone: "amber",
        columns: ["Deduction", "Interest treatment"],
        rows: [
          {
            label: "Within 1 year",
            sub: "Earliest exit",
            cells: ["No interest paid", "Paid interest recovered from principal"],
          },
          {
            label: "After 1 year, before 2",
            sub: "Second-year exit",
            cells: ["1.5% of deposit", "Contracted rate up to closure"],
          },
          {
            label: "After 2 years",
            sub: "Later exit",
            cells: ["1% of deposit", "Contracted rate up to closure"],
          },
          {
            label: "On death",
            sub: "No penalty",
            cells: ["Nil", "Principal plus interest to the nominee"],
          },
        ],
      },
    ],
    officialData: [
      {
        label: "Maximum investment",
        value: "Rs 30 lakh",
        numeric: 3000000,
        sub: "Combined across all SCSS accounts",
        source: "SCSS 2019 rules",
      },
      {
        label: "Interest rate",
        value: "8.2% p.a.",
        numeric: 8.2,
        sub: "The top small savings rate (Q1 FY27)",
        source: "India Post website",
      },
      {
        label: "Main entry age",
        value: "60 years",
        numeric: 60,
        sub: "55-60 and 50-60 retiree windows also exist",
        source: "SCSS 2019 rules",
      },
      {
        label: "Tenure with extension",
        value: "5 + 3 years",
        sub: "Extension applied for within 1 year of maturity",
        source: "SCSS 2019 rules",
      },
      {
        label: "Annual interest on Rs 30 lakh",
        value: "Rs 2,46,000",
        numeric: 246000,
        sub: "Rs 61,500 every quarter",
        source: "National Savings Institute publications",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 17 — National Savings Certificate (NSC)
  // ==========================================================================
  {
    chapterId: "ch-17-national-savings-certificate-nsc",
    diagrams: [
      {
        kind: "timeline",
        id: "ch17-nsc-rolling-80c",
        title: "NSC: the rolling 80C ride",
        caption:
          "NSC keeps earning fresh 80C room for four straight years as its own accrued interest is treated as new investment.",
        tone: "lime",
        events: [
          { when: "Year 1", label: "80C on principal", sub: "Up to Rs 1.5 lakh in the year of purchase" },
          { when: "Years 2-4", label: "80C on reinvested interest", sub: "Accrued interest counts as fresh investment" },
          { when: "Year 5", label: "Final interest paid out", sub: "Taxable, no 80C" },
          { when: "End of year 5", label: "Maturity credited", sub: "Auto-credit to the linked SB account" },
          { when: "Only exceptions", label: "Premature encashment", sub: "Death, court order or seizure" },
        ],
      },
      {
        kind: "compare",
        id: "ch17-nsc-vs-5yr-td",
        title: "NSC vs the 5-year TD",
        caption:
          "Two 80C products, two personalities: NSC compounds the tax breaks while TD compounds the interest faster.",
        tone: "rose",
        columns: [
          {
            label: "NSC",
            sub: "VIII issue, 5-year",
            rows: [
              "7.7% p.a., compounded annually",
              "Rolling 80C on reinvested interest",
              "No voluntary premature closure",
              "Pledgeable as loan collateral",
              "Maturity auto-credit at 5 years",
            ],
          },
          {
            label: "5-year TD",
            sub: "Time Deposit",
            rows: [
              "7.6% p.a., compounded quarterly",
              "80C on principal only",
              "Premature closure after 6 months",
              "No loan, not pledgeable",
              "Annual payout to SB or on maturity",
            ],
          },
        ],
      },
      {
        kind: "statgrid",
        id: "ch17-nsc-stats",
        title: "NSC in five numbers",
        caption:
          "The 1.4473 multiplier turns any NSC purchase into its own maturity figure in a single step.",
        tone: "emerald",
        stats: [
          { label: "Minimum purchase", value: "Rs 1,000" },
          { label: "Interest rate", value: "7.7% p.a.", sub: "Compounded annually" },
          { label: "Rs 1,000 grows to", value: "Rs 1,447", sub: "In five years" },
          { label: "Rs 1.5 lakh grows to", value: "Rs 2.17 lakh", sub: "In five years" },
          { label: "Year-1 interest on Rs 1.5 lakh", value: "Rs 11,550", sub: "Gets 80C in year 2" },
        ],
      },
    ],
    officialData: [
      {
        label: "Minimum purchase",
        value: "Rs 1,000",
        numeric: 1000,
        sub: "In multiples of Rs 100, no maximum",
        source: "NSC (VIII issue) rules",
      },
      {
        label: "Interest rate",
        value: "7.7% p.a.",
        numeric: 7.7,
        sub: "Compounded annually (Q1 FY27)",
        source: "India Post website",
      },
      {
        label: "Tenure",
        value: "5 years",
        numeric: 5,
        sub: "Fixed, no extension",
        source: "NSC (VIII issue) rules",
      },
      {
        label: "80C cap",
        value: "Rs 1.5 lakh",
        numeric: 150000,
        sub: "Principal and reinvested interest",
        source: "National Savings Institute publications",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 18 — Kisan Vikas Patra (KVP)
  // ==========================================================================
  {
    chapterId: "ch-18-kisan-vikas-patra-kvp",
    diagrams: [
      {
        kind: "timeline",
        id: "ch18-kvp-doubling-journey",
        title: "KVP: the road to double",
        caption:
          "KVP offers the simplest contract in small savings: one amount in, exactly twice the amount out, in 115 months.",
        tone: "orange",
        events: [
          { when: "Month 0", label: "Lump sum purchased", sub: "Rs 1,000 minimum, PAN above Rs 50,000" },
          { when: "Every year", label: "Interest compounds", sub: "7.5% p.a., reinvested annually" },
          { when: "After 2.5 years", label: "Premature exit possible", sub: "Death, court order, forfeiture or voluntary" },
          { when: "Month 115", label: "Money doubles", sub: "Exactly twice the purchase price" },
          { when: "Maturity", label: "Auto-credit to SB", sub: "No claim form needed" },
        ],
      },
      {
        kind: "compare",
        id: "ch18-kvp-vs-nsc",
        title: "KVP vs NSC: two certificates, two jobs",
        caption:
          "NSC is the tax saver's certificate; KVP is the patient saver's doubling machine.",
        tone: "violet",
        columns: [
          {
            label: "KVP",
            sub: "Kisan Vikas Patra",
            rows: [
              "No 80C deduction",
              "7.5% p.a., compounded annually",
              "115 months to double",
              "Premature closure after 2.5 years",
              "Suits non-taxpayers and long horizons",
            ],
          },
          {
            label: "NSC",
            sub: "National Savings Certificate",
            rows: [
              "Rolling 80C benefit",
              "7.7% p.a., compounded annually",
              "5-year fixed maturity",
              "Closure only on death or court order",
              "Suits salaried taxpayers",
            ],
          },
        ],
      },
      {
        kind: "statgrid",
        id: "ch18-kvp-stats",
        title: "KVP in five numbers",
        caption:
          "No 80C and no TDS, but the interest is fully taxable, trading tax efficiency for simplicity.",
        tone: "fuchsia",
        stats: [
          { label: "Minimum purchase", value: "Rs 1,000" },
          { label: "Doubling period", value: "115 months", sub: "9 years 7 months" },
          { label: "Interest rate", value: "7.5% p.a.", sub: "Compounded annually" },
          { label: "Premature closure lock-in", value: "2.5 years" },
          { label: "PAN threshold", value: "Rs 50,000", sub: "PAN mandatory above this" },
        ],
      },
    ],
    officialData: [
      {
        label: "Doubling period",
        value: "115 months",
        numeric: 115,
        sub: "9 years 7 months at 7.5%",
        source: "KVP Rules 2019",
      },
      {
        label: "Interest rate",
        value: "7.5% p.a.",
        numeric: 7.5,
        sub: "Compounded annually (Q1 FY27)",
        source: "India Post website",
      },
      {
        label: "Minimum purchase",
        value: "Rs 1,000",
        numeric: 1000,
        sub: "In multiples of Rs 100, no maximum",
        source: "KVP Rules 2019",
      },
      {
        label: "Premature closure lock-in",
        value: "2.5 years",
        numeric: 2.5,
        sub: "Two years and six months",
        source: "POSB scheme rules",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 19 — Sukanya Samriddhi Yojana (SSY)
  // ==========================================================================
  {
    chapterId: "ch-19-sukanya-samriddhi-ssy",
    diagrams: [
      {
        kind: "timeline",
        id: "ch19-ssy-girl-journey",
        title: "SSY: a girl's 21-year ladder",
        caption:
          "Deposits ride the first 15 years, compounding runs six more, and the girl herself collects at the top.",
        tone: "teal",
        events: [
          { when: "Before age 10", label: "Account opened", sub: "Birth certificate mandatory" },
          { when: "Years 1-15", label: "Deposit window", sub: "Rs 250 to Rs 1.5 lakh per financial year" },
          { when: "Age 18", label: "50% withdrawal opens", sub: "Education or marriage, lump sum or 5 installments" },
          { when: "After year 15", label: "Deposits stop", sub: "Corpus compounds six more years" },
          { when: "21 years from opening", label: "Maturity", sub: "Full balance paid to the girl" },
          { when: "If unclaimed", label: "Continues at SB rate", sub: "4% until closed" },
        ],
      },
      {
        kind: "matrix",
        id: "ch19-ssy-vs-ppf",
        title: "SSY vs PPF: the two EEE schemes",
        caption:
          "Both are EEE; the girl child gets the higher rate, and PPF answers with loans and a wider entry door.",
        tone: "amber",
        columns: ["SSY", "PPF"],
        rows: [
          { label: "Who can invest", cells: ["Girl child under 10", "Any resident Indian"] },
          { label: "Interest rate (Q1 FY27)", cells: ["8.3% p.a.", "7.1% p.a."] },
          { label: "Maturity", cells: ["21 years from opening", "15 years, extendable in blocks"] },
          { label: "Tax status", cells: ["EEE", "EEE"] },
          { label: "Early withdrawal", cells: ["50% at age 18", "From year 7"] },
          { label: "Loan facility", cells: ["Not available", "Years 3 to 6"] },
        ],
      },
      {
        kind: "statgrid",
        id: "ch19-ssy-stats",
        title: "SSY in five numbers",
        caption:
          "At 8.3% with EEE status, Rs 1.5 lakh a year grows to about Rs 1.05 crore by year 21.",
        tone: "rose",
        stats: [
          { label: "Interest rate", value: "8.3% p.a.", sub: "The highest small savings rate" },
          { label: "Minimum yearly deposit", value: "Rs 250" },
          { label: "Maximum yearly deposit", value: "Rs 1.5 lakh", sub: "80C eligible" },
          { label: "Deposit period", value: "15 years" },
          { label: "Maturity", value: "21 years", sub: "From the date of opening" },
        ],
      },
    ],
    officialData: [
      {
        label: "Interest rate",
        value: "8.3% p.a.",
        numeric: 8.3,
        sub: "The top small savings rate (Q1 FY27)",
        source: "India Post website",
      },
      {
        label: "Minimum annual deposit",
        value: "Rs 250",
        numeric: 250,
        sub: "Lowered from Rs 1,000 in 2018",
        source: "SSY Rules 2019",
      },
      {
        label: "Maximum annual deposit",
        value: "Rs 1.5 lakh",
        numeric: 150000,
        sub: "Eligible for 80C",
        source: "SSY Rules 2019",
      },
      {
        label: "Maturity horizon",
        value: "21 years",
        numeric: 21,
        sub: "15 deposit years plus 6 compounding years",
        source: "SSY Rules 2019",
      },
      {
        label: "Accounts per family",
        value: "2 girls",
        numeric: 2,
        sub: "3 where the second birth is twins or triplets",
        source: "SSY Rules 2019",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 20 — Public Provident Fund (PPF)
  // ==========================================================================
  {
    chapterId: "ch-20-public-provident-fund-ppf",
    diagrams: [
      {
        kind: "timeline",
        id: "ch20-ppf-15-year-journey",
        title: "PPF: the 15-year relay",
        caption:
          "PPF hands the depositor a new facility every few years, first a loan, then withdrawal, then endless extension blocks.",
        tone: "emerald",
        events: [
          { when: "Year 1", label: "Account opened", sub: "Rs 500 minimum annual deposit" },
          { when: "Years 1-2", label: "Corpus only", sub: "No loan, no withdrawal" },
          { when: "Years 3-6", label: "Loan window", sub: "Up to 25% of the 2-years-prior balance" },
          { when: "Year 7 onwards", label: "Partial withdrawal", sub: "Up to 50%, once a year" },
          { when: "End of 15 FYs", label: "Maturity", sub: "Withdraw, or extend in 5-year blocks" },
          { when: "Form H within 1 year", label: "Extension with deposits", sub: "80C and compounding continue" },
        ],
      },
      {
        kind: "matrix",
        id: "ch20-ppf-maturity-options",
        title: "Three doors after maturity",
        caption:
          "At maturity the depositor picks one of three doors, and two of them keep the 7.1% engine running.",
        tone: "lime",
        columns: ["Deposits", "Interest", "Withdrawals"],
        rows: [
          {
            label: "Close and withdraw",
            sub: "Take the money",
            cells: ["Stop", "Stops on closure", "Full balance paid out"],
          },
          {
            label: "Extend with deposits",
            sub: "Form H within 1 year",
            cells: ["Up to Rs 1.5 lakh a year", "Continues at the PPF rate", "Up to 60% of block-start balance"],
          },
          {
            label: "Extend without deposits",
            sub: "No fresh money",
            cells: ["None required", "Continues at the PPF rate", "One a year, up to 60% of block-start balance"],
          },
        ],
      },
      {
        kind: "statgrid",
        id: "ch20-ppf-stats",
        title: "PPF in five numbers",
        caption:
          "Rs 1.5 lakh parked before the 5th of April every year compounds into about Rs 40 lakh of tax-free maturity money.",
        tone: "orange",
        stats: [
          { label: "Minimum annual deposit", value: "Rs 500", sub: "Miss a year and the account deactivates" },
          { label: "Maximum annual deposit", value: "Rs 1.5 lakh", sub: "80C eligible" },
          { label: "Interest rate", value: "7.1% p.a.", sub: "Compounded annually" },
          { label: "Tenure", value: "15 years", sub: "Then 5-year extension blocks" },
          { label: "Rs 1.5 lakh a year becomes", value: "Rs 40.26 lakh", sub: "In 15 years, fully tax-free" },
        ],
      },
    ],
    officialData: [
      {
        label: "Minimum annual deposit",
        value: "Rs 500",
        numeric: 500,
        sub: "Mandatory every financial year",
        source: "PPF Scheme rules",
      },
      {
        label: "Maximum annual deposit",
        value: "Rs 1.5 lakh",
        numeric: 150000,
        sub: "Up to 12 installments a year",
        source: "PPF Scheme rules",
      },
      {
        label: "Interest rate",
        value: "7.1% p.a.",
        numeric: 7.1,
        sub: "On the minimum balance from the 5th of each month",
        source: "India Post website",
      },
      {
        label: "Loan rate (years 3-6)",
        value: "9.1%",
        numeric: 9.1,
        sub: "PPF rate plus 2%",
        source: "PPF Scheme rules",
      },
      {
        label: "Maturity corpus",
        value: "Rs 40.26 lakh",
        numeric: 4026000,
        sub: "Rs 1.5 lakh a year at 7.1% for 15 years",
        source: "National Savings Institute publications",
      },
    ],
  },
];
