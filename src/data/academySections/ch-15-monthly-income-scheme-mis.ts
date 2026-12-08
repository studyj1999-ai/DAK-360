/**
 * DAK 360 — Chapter 15 — Monthly Income Scheme (MIS)
 * ─────────────────────────────────────────────────────────────────────────────
 * A POSB scheme chapter, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the scheme's own structure — what MIS is and who may open,
 *      then the monthly interest mechanics, then the three endings, then the
 *      scheme set against its rivals (SCSS, Mahila Samman, the bank FD).
 *   2. TODAY'S RATE IS THE PRIMARY STORY. The India Post website (Nov 2026)
 *      notifies 7.4% payable monthly; the chapter's 7.5% (Q1 FY27) survives
 *      only inside the compare block, with the exam answer spelled out —
 *      never as the main story.
 *   3. Study pack and enrichment material is woven into the exact concepts it
 *      belongs to; nothing homeless, nothing shown twice.
 *
 * Facts policy: every figure below is printed in the MIS Rules 2019 material,
 * the chapter's study pack or enrichment, or the India Post website extract
 * those files carry. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "The Monthly Income Scheme (MIS) is the one POSB scheme built to pay a salary: a single deposit of Rs 1,000 to Rs 9 lakh — Rs 15 lakh joint — earns interest credited to the savings account every month for five years, and the principal returns intact at maturity. The rate is locked at opening; the interest is paid out, never compounded.",
  why: "MIS exists for the depositor who lives off savings. Introduced in 1984, it remains the most predictable monthly-income option in the family — sovereign-guaranteed, rate fixed for five years, principal back in full — and its per-depositor cap and closure ladder are repeated exam material.",
  example: "Mrs. Lakshmi, a 62-year-old widow, deposits Rs 9 lakh from her husband's provident fund. From that month, on the same date every month, the interest lands in her savings account — grocery money that never touches her capital.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — what MIS is, who may open, the deposit and its cap
  // ==========================================================================
  {
    heading: "The Monthly Income Scheme",
    source: "Syllabus topic · MIS Rules 2019, Government Savings Promotion Act 1873",
    blocks: [
      {
        kind: "para",
        text: "Before 1984 a retiree with a lump sum had two poor choices: leave it in the savings bank at a modest 4%, or lock it in a fixed deposit that paid nothing until maturity. Neither produced a monthly cash flow. The Monthly Income Scheme, introduced that year, filled the gap — deposit once, receive interest every month, take the principal back at the end. It now runs under the Government Savings Promotion Act, 1873, and the Post Office Monthly Income Scheme Rules, 2019, and it remains the only small savings scheme designed specifically for monthly income.",
      },
      {
        kind: "figure",
        src: "/academy/images/india-post-savings-passbook.png",
        alt: "Real photograph of an Indian postal savings passbook",
        caption: "Real photograph of an Indian postal savings passbook, shown as the linked-savings record context for MIS interest credits. The MIS cap, monthly-credit mechanics and maturity rules remain those stated in the cited MIS Rules 2019 material.",
        credit: "Kokkarani, Wikimedia Commons — CC BY-SA 3.0 and GFDL",
        creditUrl: "https://commons.wikimedia.org/wiki/File:Anchal_savings_bank_passbook.jpg",
      },
      {
        kind: "quote",
        label: "MIS Rules 2019 — who may open, how much",
        text: "A single adult or jointly by up to three adults; a guardian may open for a minor above 10. Minimum Rs 1,000 in multiples of Rs 1,000; maximum Rs 9 lakh for a single account and Rs 15 lakh for a joint account. The cap is per depositor — a person's share across all MIS accounts, joint holdings counted proportionally, cannot exceed Rs 9 lakh.",
        decode: "Rs 1,000 in, Rs 9 lakh ceiling for one name, Rs 15 lakh for three. The ceiling follows the person, not the passbook — opening a second MIS elsewhere does not double your room.",
        source: "MIS Rules 2019 under the Government Savings Promotion Act, 1873",
      },
      {
        kind: "concept",
        title: "Who may open an MIS",
        lead: "Any adult — the scheme has no age door",
        body: [
          "A single adult may open an MIS; so may up to three adults jointly. A guardian may open one for a minor who has turned ten. Non-resident Indians stay outside.",
          "There is no age bar — the scheme's standing contrast with SCSS. A forty-five-year-old living off savings cannot enter SCSS; the MIS door is open to her.",
        ],
        points: [
          "Single adult",
          "Joint — up to three adults",
          "Guardian — for a minor above 10",
          "NRI — not eligible",
          "No age bar — unlike SCSS",
        ],
        source: "MIS Rules 2019, Rule 3",
        origin: "manual",
      },
      {
        kind: "definition",
        term: "Monthly Income Scheme (MIS)",
        text: "The POSB scheme that converts a lump sum into a monthly income: one deposit, interest credited to the linked savings account every month for five years, and the principal returned in full at maturity.",
        source: "MIS Rules 2019",
      },
      {
        kind: "concept",
        title: "The per-depositor cap — Rs 9 lakh that follows the person",
        lead: "Two passbooks do not create two ceilings",
        body: [
          "The maximum is Rs 9 lakh in a single name and Rs 15 lakh in a joint account — but the rule the counter applies is the per-depositor reckoning: a person's single accounts plus the proportionate share of joint accounts must together stay within Rs 9 lakh.",
          "Joint holdings count proportionally: one person's share of a Rs 15 lakh three-holder joint account is treated as Rs 5 lakh against his Rs 9 lakh limit. Opening a second MIS at another post office does not raise the ceiling — the combined holding is what the counter must verify before accepting the deposit.",
        ],
        points: [
          "Single maximum — Rs 9 lakh",
          "Joint maximum — Rs 15 lakh",
          "Joint shares — proportional (Rs 15 lakh among three holders = Rs 5 lakh each)",
          "The cap follows the depositor, not the account",
        ],
        source: "MIS Rules 2019, Rules 4 and 5",
        origin: "manual",
      },
      {
        kind: "factgrid",
        title: "MIS at a glance",
        facts: [
          { label: "Minimum deposit", value: "Rs 1,000, in multiples of Rs 1,000" },
          { label: "Maximum", value: "Rs 9 lakh single · Rs 15 lakh joint (per depositor)" },
          { label: "Tenure", value: "5 years, fixed" },
          { label: "Interest", value: "7.4% p.a. payable monthly (Nov 2026), locked at opening" },
          { label: "Premature closure", value: "Barred in year 1; then 2% (1-3 years), 1% (3-5 years)" },
        ],
        source: "MIS Rules 2019 · India Post website — Saving Schemes, Nov 2026",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the monthly interest: rate, credit rhythm, arithmetic, tax
  // ==========================================================================
  {
    heading: "Monthly interest — the rate, the payout and the arithmetic",
    source: "MIS Rules 2019, Rules 7 and 8 · India Post website — Saving Schemes",
    blocks: [
      {
        kind: "para",
        text: "MIS interest is the simplest arithmetic in the small savings family: the deposit times the rate, divided by twelve. Nothing compounds and nothing accumulates — each month's interest is computed, credited to the linked savings account on the same date every month, and left for the depositor to spend or move. The rate in force is the one notified on the India Post website today.",
      },
      {
        kind: "quote",
        label: "MIS Rules 2019, Rule 7 — monthly interest",
        text: "Interest at the notified rate is payable monthly to the linked SB account, calculated as principal x rate / 12, credited on the same date every month. The current notified rate is 7.4% per annum (India Post website, Nov 2026); the rate is fixed at opening and remains so for the full 5 years.",
        decode: "Monthly in the SB passbook, never compounded — the interest leaves the scheme the moment it is born. The chapter's 7.5% was an earlier quarter; current-rate answers are 7.4%.",
        source: "India Post website — Saving Schemes, Nov 2026 · MIS Rules 2019, Rule 7",
      },
      {
        kind: "concept",
        title: "How the monthly credit works",
        lead: "Credited on the monthly anniversary of the deposit date",
        body: [
          "Deposit on the 5th of a month, and the interest arrives on the 5th of every month — the monthly anniversary of the deposit date is the credit date. The depositor withdraws it from the savings account by ATM, cheque or cash, exactly as any SB money.",
          "Once credited, the interest earns only the savings bank rate, 4%, until withdrawn — MIS never compounds. In a joint account the monthly credit goes to the savings account linked to the first holder; on the death of one holder the survivors continue the account.",
        ],
        points: [
          "Credit date — the monthly anniversary of the deposit",
          "Withdrawal — ATM, cheque or cash from SB",
          "After credit — earns the SB rate (4%), never MIS interest",
          "Joint account — credit to the first holder's linked SB",
        ],
        source: "MIS Rules 2019, Rules 7 and 8",
        origin: "manual",
      },
      {
        kind: "steps",
        title: "Working out the monthly income",
        items: [
          {
            title: "Multiply the deposit by the rate",
            text: "Rs 4,50,000 x 7.4% = Rs 33,300 — the annual interest.",
          },
          {
            title: "Divide by twelve",
            text: "33,300 / 12 = Rs 2,775 — the monthly credit, the table's third row.",
          },
          {
            title: "Check the rhythm",
            text: "The credit lands on the monthly anniversary of the deposit date, and the principal itself is untouched — it returns in full at maturity.",
          },
        ],
        source: "The enrichment's official arithmetic, India Post website, Nov 2026",
      },
      {
        kind: "table",
        title: "MIS monthly income at 7.4% — the official arithmetic",
        columns: ["Deposit", "Monthly income", "Annual interest", "Interest over 5 years"],
        rows: [
          ["Rs 9,00,000 (single maximum)", "Rs 5,550", "Rs 66,600", "Rs 3,33,000"],
          ["Rs 15,00,000 (joint maximum)", "Rs 9,250", "Rs 1,11,000", "Rs 5,55,000"],
          ["Rs 4,50,000", "Rs 2,775", "Rs 33,300", "Rs 1,66,500"],
          ["Rs 1,50,000", "Rs 925", "Rs 11,100", "Rs 55,500"],
        ],
        source: "India Post website — Saving Schemes, Nov 2026",
        note: "Monthly income = deposit x 7.4% / 12. The principal returns in full at maturity — Rs 9 lakh pays Rs 5,550 a month for sixty months, then Rs 9 lakh back. The chapter's 7.5% examples (Rs 5,625 a month) belong to an earlier quarter.",
      },
      {
        kind: "compare",
        title: "7.5% or 7.4% — which rate does the question want?",
        book: "The chapter and its study pack print 7.5% p.a. (Q1 FY27): Rs 9 lakh paid Rs 5,625 a month, and the pack's official strip still carries that pair.",
        today: "The India Post website (Nov 2026) notifies 7.4% p.a.: Rs 9 lakh pays Rs 5,550 a month, and Rs 15 lakh pays Rs 9,250.",
        examAnswer:
          "For current-rate questions answer 7.4% (Rs 5,550 on Rs 9 lakh); questions keyed to the pack's earlier quarter expect 7.5% (Rs 5,625). The rate is anyway locked at opening — a running MIS never changes when the card moves.",
        source: "MIS Rules 2019, Rule 7 · India Post website — Saving Schemes (Nov 2026) · study pack (Q1 FY27)",
      },
      { kind: "stats" },
      { kind: "diagram", diagramId: "ch15-mis-income-flow" },
      {
        kind: "concept",
        title: "Tax on MIS interest — the three no's",
        lead: "No compounding, no 80C, no TDS",
        body: [
          "MIS interest is paid out monthly and is fully taxable as income from other sources. The post office deducts no tax at source — the depositor must declare the interest in the return.",
          "There is no Section 80C deduction for MIS. The 80C group in POSB is SCSS, NSC, the 5-year TD, SSY and PPF; a question attaching 80C to MIS is testing exactly this exclusion.",
        ],
        points: [
          "No compounding — the compounding scheme is TD",
          "No 80C — that group is SCSS, NSC, the 5-year TD, SSY and PPF",
          "No TDS — declare the interest yourself",
        ],
        source: "MIS Rules 2019 read with the Income-tax Act",
        origin: "manual",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the three endings: premature closure, maturity, death
  // ==========================================================================
  {
    heading: "Premature closure, maturity and death",
    source: "MIS Rules 2019, Rules 9, 11 and 12",
    blocks: [
      {
        kind: "para",
        text: "An MIS ends one of three ways — broken early, matured, or closed by death. The ladder of deductions is the most-tested MIS table: barred entirely in the first year, then 2% or 1% of the deposit depending on how long the money has stayed. The account itself is portable throughout — it transfers free of cost to any CBS-enabled post office.",
      },
      { kind: "diagram", diagramId: "ch15-mis-closure-deductions" },
      {
        kind: "quote",
        label: "MIS Rules 2019, Rule 9 — premature closure",
        text: "Premature closure is not allowed at all in the first year. Between 1 and 3 years the deduction is 2% of the deposit; between 3 and 5 years it is 1%. Interest is paid at the contracted rate up to the date of closure.",
        decode: "Year 1 is locked. After that the exit fine falls from 2% to 1% as you hold longer — on Rs 9 lakh that is Rs 18,000 against Rs 9,000.",
        source: "MIS Rules 2019, Rule 9",
      },
      {
        kind: "concept",
        title: "The closure ladder",
        lead: "One year locked, then a falling exit fine",
        body: [
          "In the first year there is no exit at all — the money is committed. From the first anniversary the account may be closed: 2% of the deposit is deducted between one and three years, 1% between three and five, nothing at maturity.",
          "The deduction hits the principal refund; the interest already earned, at the contracted rate to the date of closure, is not clawed back. On Rs 9 lakh: closed at two years, Rs 18,000 deducted and Rs 8,82,000 returned; closed at four, Rs 9,000 deducted and Rs 8,91,000 returned.",
        ],
        points: [
          "Year 1 — closure not permitted",
          "1 to 3 years — 2% deducted (98% returned)",
          "3 to 5 years — 1% deducted (99% returned)",
          "Interest to the date of closure — paid, not clawed back",
        ],
        source: "MIS Rules 2019, Rule 9",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — one month, Rs 9,000: the 2y11m versus 3y cliff",
        text: "A depositor needs his Rs 9 lakh back in month 35 of an MIS — two years eleven months, still inside the 1-to-3-year band, so the deduction is 2%: Rs 18,000. Had he waited one more month to complete three years, the band would drop to 1%: Rs 9,000. One month of patience is worth Rs 9,000 on Rs 9 lakh — time any exit just after a step, never just before it.",
      },
      {
        kind: "concept",
        title: "Maturity — the scheme that closes itself",
        lead: "The principal lands in SB; no claim form, no visit",
        body: [
          "On maturity the deposit is returned to the linked savings account automatically — no claim form is needed. MIS is the only POSB scheme that closes itself: at five years the principal simply lands in SB.",
          "The account ceases to earn anything beyond maturity, and money left in SB earns only the SB rate. A depositor who wants the income to continue opens a fresh MIS with the returned amount — the scheme cannot be extended.",
        ],
        points: [
          "Auto-return — no claim form",
          "Beyond maturity — nothing accrues; SB rate only",
          "To continue — open a new MIS; no extension",
        ],
        source: "MIS Rules 2019, Rule 11",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Death before maturity",
        lead: "The monthly income stops; the capital is paid whole",
        body: [
          "On the depositor's death the nominee is paid the deposit with interest at the contracted rate up to the date of death, with no deduction. The monthly income stops from that date and the account closes.",
        ],
        points: [
          "Nominee — principal plus contracted-rate interest to the date of death",
          "No deduction on death closure",
          "Monthly credits stop from the date of death",
        ],
        source: "MIS Rules 2019, Rule 12",
        origin: "manual",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — MIS set against SCSS, Mahila Samman and the bank FD
  // ==========================================================================
  {
    heading: "Comparison with SCSS and the bank FD",
    source: "MIS Rules 2019 and SCSS Rules 2019 compared · India Post website — Saving Schemes",
    blocks: [
      {
        kind: "para",
        text: "MIS is one of three regular-income options a saver meets at the post office counter, and the examiner sets them against each other. The table prints the current card side by side.",
      },
      {
        kind: "table",
        title: "Monthly payers compared — MIS, SCSS, Mahila Samman",
        columns: ["Scheme", "Who", "Rate (Nov 2026)", "Payout rhythm", "Tenure"],
        rows: [
          ["MIS", "Any adult, single or joint (up to 3)", "7.4% payable monthly", "Monthly to linked SB", "5 years"],
          ["SCSS", "60+ and specified retirees (55/50 routes)", "8.2%", "Quarterly (1 Apr / Jul / Oct / Jan)", "5 years + 3-year extension"],
          ["Mahila Samman Savings Certificate, 2023", "Women and girls", "7.5% compounded quarterly", "Compounded; paid with maturity proceeds", "2 years"],
        ],
        source: "India Post website — Saving Schemes, Nov 2026",
        note: "For a senior citizen the order is SCSS first, MIS for overflow; for a woman saving short-term, the Mahila Samman certificate is the 2023 option.",
      },
      { kind: "diagram", diagramId: "ch15-mis-vs-scss" },
      {
        kind: "concept",
        title: "The senior's order of preference",
        lead: "SCSS first, MIS for the overflow — and for those under sixty",
        body: [
          "For a depositor of sixty or more, SCSS wins on every metric: a higher rate, a higher cap (Rs 30 lakh against Rs 9 lakh), an 80C deduction MIS lacks, and quarterly payouts that match the pension rhythm. The senior fills SCSS first and parks the overflow in MIS.",
          "For everyone younger the order reverses by necessity — SCSS is closed to them, and MIS is the monthly-income scheme within reach. A retiree with Rs 30 lakh to place can ladder the family: Rs 15 lakh in SCSS for quarterly income and 80C, Rs 9 lakh in MIS for monthly income, Rs 6 lakh in a TD for annual or maturity income — income arriving across months and quarters.",
          "Against the bank FD monthly-income option, MIS pays a sovereign-guaranteed return on the full amount — the bank deposit is insured by DICGC only up to Rs 5 lakh — and bank rates for the monthly option have generally run below the MIS rate.",
        ],
        points: [
          "SCSS first for 60+ — higher rate, higher cap, 80C, quarterly",
          "MIS — for the overflow and for the under-60s",
          "Vs the bank FD — sovereign guarantee on the full amount against DICGC's Rs 5 lakh",
          "A ladder — monthly (MIS), quarterly (SCSS), annual or maturity (TD)",
        ],
        source: "MIS Rules 2019 and SCSS Rules 2019 compared · the chapter's planning notes",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — Mrs. Lakshmi's Rs 9 lakh: income, not growth",
        text: "Mrs. Lakshmi, 62, deposits Rs 9 lakh — the single-name ceiling. At 7.4% the monthly credit to her SB account is 9,00,000 x 0.074 / 12 = Rs 5,550; over sixty months that is Rs 3,33,000 of income, and at maturity the Rs 9 lakh returns automatically — Rs 12,33,000 in all. The lesson: MIS converts a lump sum into a salary. It never compounds, so each month's credit is spending money, not reinvested growth.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "How the examiner asks MIS",
        text: "Maximum in a single name — Rs 9 lakh; in a joint account — Rs 15 lakh; and the reckoning is per depositor, joint shares counted proportionally. Closure after two years — 2% deducted; after four — 1%. Monthly interest — credited to the linked SB account on the same date every month, never compounded. Each has been asked as a one-marker, and each wrong option quietly swaps one word: compounded for payable, account for depositor, four years for two.",
      },
    ],
  },
];
