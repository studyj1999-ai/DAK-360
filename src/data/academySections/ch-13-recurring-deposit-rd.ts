/**
 * DAK 360 — Chapter 13 — Recurring Deposit (RD) Scheme
 * ─────────────────────────────────────────────────────────────────────────────
 * A v2 premium chapter, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the scheme's own logic — the scheme, eligibility, the
 *      installment and the interest first; then the default ladder and
 *      revival; then the three exits (loan, premature closure, maturity,
 *      with death before maturity); and tax plus the bank comparison last.
 *   2. SCHEME-CHAPTER RATE RULE: today's notified rate is the primary
 *      story. The India Post website (Nov 2026) notifies 6.7% p.a.; the
 *      study pack's printed tables and worked examples carry 6.8% (the
 *      Q1 FY27 quarter, including the Rs 7,094 maturity figure). The
 *      conflict is settled honestly in a compare block with the exam
 *      answer spelled out — the outdated figure is never presented as
 *      current, and the exam's figure is never hidden.
 *   3. Enrichment and study pack material is WOVEN in: vault entries as
 *      quotes, the default-fee and essentials tables as tables, the Anita
 *      and Ramesh case studies as insight callouts, traps as exam
 *      callouts.
 *   4. Rule numbers are deliberately NOT cited for RD provisions — the
 *      sources contradict each other on the numbering (the chapter entry
 *      numbers the loan rule 9, the study pack numbers it 6), so only
 *      "RD Rules 2019" with the provision name is quoted.
 *
 * Facts policy: every figure below is printed in the RD Rules 2019
 * extracts, the POSB study pack, or the India Post website extract
 * (Nov 2026) carried in the enrichment. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "The Recurring Deposit turns a monthly habit into a five-year lump sum: Rs 100 a month is the entry ticket, sixty installments make the term, and interest at the notified rate is compounded quarterly. Around the core rhythm sit a default-fee ladder, a loan window after one year, premature closure at the savings rate, and an auto-credit maturity.",
  why: "The RD is the small saver's disciplined instrument, and its numbers — Re 1 per Rs 100 default fee, three defaults to discontinued, revival within two months of the fourth — are among the most precisely tested figures in the POSB syllabus.",
  example: "Anita, a school teacher, opens an RD of Rs 2,000 a month with a standing instruction from her SB account. Sixty months later her Rs 1,20,000 of deposits has grown to roughly Rs 1.42 lakh, auto-credited to her SB account on maturity day — no closure form, no visit.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the scheme, eligibility, the installment and the interest
  // ==========================================================================
  {
    heading: "Recurring Deposit Scheme",
    source: "Syllabus topic · RD Rules 2019",
    blocks: [
      {
        kind: "para",
        text: "A fixed deposit asks for the whole sum today; the Recurring Deposit asks for a little of it every month. Created in 1984 to give small savers a disciplined instrument, the post office RD runs under the Government Savings Promotion Act, 1873, and the RD Rules 2019, on the CBS platform through the POSB network. This section sets out who may open one, the installment and the tenure, and how the interest works; the sections that follow take up defaults, the loan, the exits and the tax.",
      },
      {
        kind: "figure",
        src: "/academy/images/india-post-savings-passbook.png",
        alt: "Real photograph of an Indian postal savings passbook",
        caption: "Real photograph of an Indian postal savings passbook, used here as the record-keeping context for a POSB account. The RD installment, tenure and interest rules are governed by the cited RD Rules 2019 text.",
        credit: "Kokkarani, Wikimedia Commons — CC BY-SA 3.0 and GFDL",
        creditUrl: "https://commons.wikimedia.org/wiki/File:Anchal_savings_bank_passbook.jpg",
      },
      {
        kind: "quote",
        label: "RD Rules 2019 — who may open, how much",
        text: "A single adult, jointly by up to three adults, or a guardian for a minor; a minor above 10 may open in his own name. Minimum monthly installment Rs 100 in multiples of Rs 10; no maximum. Tenure fixed at 5 years (60 installments). NRI not eligible.",
        decode: "Same family as SB: three names maximum on joint accounts, minors from 10 in their own name, no NRI. Rs 100 a month is the entry ticket — and the ticket is monthly for 60 months, never extendable.",
        source: "RD Rules 2019 under the Government Savings Promotion Act, 1873",
      },
      {
        kind: "concept",
        title: "Who may open — the same family as SB",
        lead: "Eligibility mirrors the savings bank account exactly",
        body: [
          "A single adult, up to three adults jointly, or a guardian for a minor may open an RD; a minor who has completed ten years may open one in his or her own name. A non-resident Indian is not eligible.",
          "The list is deliberately identical to the SB account's, and the exam tests it the same way: three names maximum on a joint account, ten years for an own-name minor, and no NRI at the door.",
        ],
        points: [
          "Single adult — yes",
          "Joint — up to three adults",
          "Guardian for a minor — yes",
          "Minor above 10 — in his or her own name",
          "NRI — not eligible",
        ],
        source: "RD Rules 2019 — eligibility provision",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The installment and the tenure",
        lead: "Rs 100 a month to open, sixty months to finish",
        body: [
          "The minimum monthly installment is Rs 100, in multiples of Rs 10, and there is no maximum — the depositor picks the installment that fits the month's savings. The term is fixed at five years, sixty installments, and cannot be extended.",
          "To keep saving beyond maturity, the depositor opens a fresh RD; the old one does not roll over.",
        ],
        points: [
          "Minimum — Rs 100 a month, in multiples of Rs 10",
          "Maximum — none",
          "Tenure — 5 years, 60 installments, fixed",
          "Continuation — open a new RD; no extension of the old",
        ],
        source: "RD Rules 2019 — installment and tenure provisions",
        origin: "manual",
      },
      { kind: "diagram", diagramId: "ch13-rd-installment-flow" },
      {
        kind: "concept",
        title: "Running the RD — due dates, standing instructions, online opening",
        lead: "The monthly rhythm, and how never to miss it",
        body: [
          "Each installment falls due on the same calendar date each month as the date of opening — the monthly anniversary. An installment paid later in the same month is still a default for that month, a distinction the examiner quotes.",
          "Deposits are accepted at any CBS post office, and the practical route for salaried depositors is the standing instruction: the installment is debited from the linked SB account on the due date, automatically. Some CBS post offices also open RDs online through the IndiaPost mobile app or IPPB — the customer must already hold an active SB account, and the installment is then auto-debited on the chosen date. The account can also be transferred free of cost to any CBS-enabled post office.",
        ],
        points: [
          "Due date — the monthly anniversary of opening",
          "Deposits — at any CBS post office",
          "Standing instruction — auto-debit from the linked SB account",
          "Online opening — via the IndiaPost app or IPPB, where available",
          "Transfer — free, to any CBS post office",
        ],
        source: "RD Rules 2019; current CBS operating procedure",
        origin: "current",
      },
      {
        kind: "concept",
        title: "Interest — notified quarterly, compounded quarterly",
        lead: "The rate is the Government's, reset every quarter",
        body: [
          "The Ministry of Finance notifies the RD rate every quarter, on a formula linked to government bond yields; the depositor's rate is whatever the quarter says. Interest is calculated on the running balance monthly and compounded quarterly, so the effective yield sits a shade above the headline rate.",
          "The current notified rate is 6.7% per annum (India Post website, November 2026). The study pack's printed tables carry 6.8% — an earlier quarter's illustration — and the comparison below settles which figure the exam wants.",
        ],
        points: [
          "Notified — by the Ministry of Finance, every quarter",
          "Formula — linked to government bond yields",
          "Compounding — quarterly, on the monthly running balance",
          "Current rate — 6.7% per annum (November 2026)",
        ],
        source: "RD Rules 2019; India Post website — Saving Schemes, Nov 2026",
        origin: "current",
      },
      { kind: "stats" },
      {
        kind: "compare",
        title: "Which rate applies — 6.7% or 6.8%?",
        book: "The study pack's tables and worked maturity examples carry 6.8% per annum, notified for Q1 FY27 — including the Rs 7,094 maturity value for Rs 100 a month, the figure previous papers have tested. The loan illustration at RD rate plus 2% reads 8.8% on the same quarter.",
        today: "The India Post website (November 2026) notifies 6.7% per annum, compounded quarterly. At 6.7%, Rs 100 a month over 60 months matures to about Rs 7,081, and the loan rate reads 8.7%.",
        examAnswer: "When the question says 'currently' or 'as notified now', answer 6.7%. The Rs 7,094 maturity figure belongs to the 6.8% quarter — always read which rate the question quotes before answering.",
        source: "RD Rules 2019; India Post website — Saving Schemes, Nov 2026",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the default ladder and revival
  // ==========================================================================
  {
    heading: "Default and revival",
    source: "RD Rules 2019 — default and revival",
    blocks: [
      {
        kind: "para",
        text: "The RD runs on a strict monthly rhythm, and the default ladder is the most precisely tested part of the scheme. One missed installment starts a fee meter; three stop the interest; and a two-month window after the fourth default decides whether the account lives on or is re-rated to the savings rate.",
      },
      {
        kind: "quote",
        label: "RD Rules 2019 — default and revival",
        text: "A default in payment of an installment attracts a default fee of Re 1 per Rs 100 for each month of default. After three defaults the account becomes discontinued. A discontinued account may be revived within two months of the fourth default on payment of all pending installments with default fees.",
        decode: "The fee meter runs at one rupee per hundred per month on every missed installment. Three misses stop the interest; the revival window opens at the fourth default and closes two months later.",
        source: "RD Rules 2019",
      },
      {
        kind: "concept",
        title: "The default fee — Re 1 per Rs 100 per month",
        lead: "One per cent of the installment, every month it stays unpaid",
        body: [
          "A default in payment of an installment attracts a default fee of Re 1 per Rs 100 for each month of default, charged on the defaulted installment. A missed Rs 1,000 installment therefore costs Rs 10 a month — one per cent per month, the same as twelve per cent a year — for as long as it remains unpaid.",
          "The fee runs per defaulted installment, per month of default. It is never a flat charge, and it never touches installments that were paid on time.",
        ],
        points: [
          "Fee — Re 1 per Rs 100 of the defaulted installment",
          "Per month of default — 1% a month, 12% a year",
          "Rs 1,000 missed — Rs 10 for every month it stays unpaid",
          "Not a flat fee — and never on installments already paid",
        ],
        source: "RD Rules 2019 — default fee provision",
        origin: "manual",
      },
      {
        kind: "table",
        title: "Default fee arithmetic — what a missed month costs",
        columns: ["Monthly installment", "Fee per month of default", "Fee if cleared 3 months late"],
        rows: [
          ["Rs 100 (minimum)", "Re 1", "Rs 3"],
          ["Rs 500", "Rs 5", "Rs 15"],
          ["Rs 1,000", "Rs 10", "Rs 30"],
          ["Rs 2,000", "Rs 20", "Rs 60"],
          ["Rs 5,000", "Rs 50", "Rs 150"],
        ],
        source: "RD Rules 2019 — default fee provision",
        note: "The fee runs per defaulted installment, per month of default — Rs 10 a month for a Rs 1,000 installment, not Rs 1,000 flat.",
      },
      {
        kind: "concept",
        title: "Three defaults — discontinued",
        lead: "Where the interest stops",
        body: [
          "Defaults are counted consecutively. After three defaults the account becomes discontinued, and no further interest accrues until it is revived.",
          "Discontinued is not closed: the deposits sit where they are, and the account can still be revived. What it cannot do is keep earning the RD rate while the installments are unpaid.",
        ],
        points: [
          "Counting — consecutive defaults",
          "Three defaults — the account becomes discontinued",
          "Effect — interest stops accruing until revival",
        ],
        source: "RD Rules 2019 — default provisions",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Revival — two months from the fourth default",
        lead: "The window, the dues, and the brutal alternative",
        body: [
          "A discontinued account may be revived within two months of the fourth default, by paying every pending installment with the default fees. Revived, the account continues in full.",
          "Miss the window and the alternative is brutal: the account is paid out at the savings account rate — 4% — for the entire period. Not the RD rate till the default and the SB rate after: the whole deposit is re-rated, the single biggest loss an RD depositor can suffer.",
        ],
        points: [
          "Window — two months from the fourth default",
          "Payment — all pending installments plus default fees",
          "If not revived — paid out at the SB rate for the entire period",
          "The RD rate is forfeited wholesale, not pro-rated",
        ],
        source: "RD Rules 2019 — revival provision",
        origin: "manual",
      },
      { kind: "diagram", diagramId: "ch13-rd-default-ladder" },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — Ramesh's three defaults: Rs 60 in fees, 2.7 points at risk",
        text: "Ramesh runs an RD of Rs 1,000 a month. A hospital bill makes him miss months 14, 15 and 16 — three defaults, and the account is marked discontinued. He revives it in month 17: the three installments (Rs 3,000) are paid, plus default fees — the month-14 installment has been in default three months (Rs 30), month-15 two months (Rs 20), month-16 one month (Rs 10): Rs 60 in all. The fee is small change; the real punishment would have been missing the revival window, which would have re-rated the entire account to 4% instead of 6.7% — about 2.7 percentage points sacrificed on every rupee deposited.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The default traps",
        text: "The fee is 1% of the installment per month of default — Rs 10 a month for a Rs 1,000 installment — not a flat Rs 1,000 and not Re 1. After three defaults the account is already discontinued; the revival window runs two months from the fourth default, not from the third. The due date is the monthly anniversary of opening — an installment paid later in the same month is still a default. And an unrevived account pays the SB rate for the entire period.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the three exits: loan, premature closure, maturity
  // ==========================================================================
  {
    heading: "Loan, premature closure and maturity",
    source: "RD Rules 2019 — loan, premature closure and maturity provisions",
    blocks: [
      {
        kind: "para",
        text: "There are three ways out of an RD before its time is up: borrow against it, break it, or let it run to maturity. The Rules price all three differently, and the pricing is the exam.",
      },
      {
        kind: "quote",
        label: "Loan against RD — after one year",
        text: "From one year after opening, the depositor may take a loan of up to 50% of the deposits made so far; loan interest is the RD rate plus 2%, and the loan must be repaid before maturity or it is deducted from the maturity value.",
        decode: "The loan is a lifeline that keeps the RD alive through an emergency — 50% of what you have put in, at RD rate plus 2% (8.7% at the current 6.7% RD rate).",
        source: "RD Rules 2019 — loan provision",
      },
      {
        kind: "concept",
        title: "The loan window — after one year, half the deposits",
        lead: "The RD's escape valve, and the only post office time product that lends",
        body: [
          "From one year after opening, the depositor may take a loan of up to 50% of the deposits made so far — never of the maturity value. The loan carries the RD rate plus 2%, which reads 8.7% at the current 6.7% RD rate.",
          "The loan must be repaid before maturity; whatever is unpaid, with interest, is deducted from the maturity value. The loan is the RD's escape valve — it funds an emergency without breaking the deposit — and it is unique: TD offers no loan at all, which makes the RD the only post office time product that lends back its own money.",
        ],
        points: [
          "Eligibility — one year after opening",
          "Ceiling — 50% of the deposits made so far",
          "Rate — RD rate plus 2% (8.7% at the current 6.7%)",
          "Repayment — before maturity, or deducted from the proceeds",
        ],
        source: "RD Rules 2019 — loan provision",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "RD Rules 2019 — premature closure",
        text: "Premature closure of the account is permitted after three years from the date of opening; interest is paid at the rate applicable to the savings account for the entire period.",
        decode: "Break early and the whole term is repriced at the savings rate — as if the money had sat in SB from day one. The RD rate is forfeited entirely, not honoured till the date of closure.",
        source: "RD Rules 2019 — premature closure provision",
      },
      {
        kind: "concept",
        title: "Premature closure — only after three years, and at the SB rate",
        lead: "Break it early and the whole term is repriced",
        body: [
          "Premature closure is permitted only after three years from the date of opening — before that, not at all. And the price is wholesale: interest is paid at the savings account rate for the entire period, as if the money had sat in SB from day one.",
          "The RD rate is forfeited entirely, not honoured till the date of closure and re-rated after. This is why the loan window exists: borrowing against the RD is almost always cheaper than breaking it.",
        ],
        points: [
          "Earliest closure — three years from opening",
          "Interest — SB rate (4%) for the entire period",
          "The RD rate is forfeited wholesale, not pro-rated",
        ],
        source: "RD Rules 2019 — premature closure provision",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Maturity — the auto-credit and the arithmetic",
        lead: "Month 60: the money moves itself",
        body: [
          "On maturity — the sixtieth month — the deposits with interest are auto-credited to the linked savings account. No claim form is needed and no visit is required; to continue saving, the depositor opens a fresh RD.",
          "The arithmetic the exam tests: Rs 100 a month for 60 months is Rs 6,000 of deposits; at the 6.8% quarter it matures to about Rs 7,094 — Rs 1,094 of interest. At the current 6.7%, the figure is about Rs 7,081; Rs 1,000 a month simply multiplies by ten, about Rs 70,810.",
        ],
        points: [
          "Maturity — auto-credited to the linked SB account, no claim form",
          "Rs 100 a month — about Rs 7,094 at the 6.8% quarter (Rs 6,000 + Rs 1,094)",
          "At the current 6.7% — about Rs 7,081",
          "Rs 1,000 a month — about Rs 70,810 at 6.7%",
          "To continue — open a fresh RD",
        ],
        source: "RD Rules 2019 — maturity provision; National Savings Institute maturity tables",
        origin: "current",
      },
      {
        kind: "concept",
        title: "Death before maturity",
        lead: "The RD rate is honoured to the date of death — no penalty",
        body: [
          "If the depositor dies before maturity, the nominee receives the deposits made plus interest at the RD rate up to the date of death. The account is closed and no further installments fall due.",
          "Death claims never attract the premature-closure penalty — the repricing to the SB rate applies only to a living depositor who chooses to break the account.",
        ],
        points: [
          "Nominee receives — deposits plus RD-rate interest to the date of death",
          "No premature-closure penalty on death",
          "The account closes; no further installments fall due",
        ],
        source: "RD Rules 2019 — death provision",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — Anita's Rs 2,000-a-month RD, the full arithmetic",
        text: "Anita, a school teacher, opens an RD of Rs 2,000 a month with a standing instruction from her SB account. Over 60 months she deposits 60 x 2,000, or Rs 1,20,000. At the current 6.7% compounded quarterly the maturity is roughly Rs 1.42 lakh — every Rs 1,000 of monthly installment returns about Rs 71,000 (the exact rupee figure comes from the department's maturity table and moves with each quarterly rate change; the 6.8% illustration gave about Rs 1,42,500). Interest earned: about Rs 22,000. On maturity the whole amount is auto-credited to her linked SB account — no closure form, no visit. The exam asks the method — 60 installments, quarterly compounding, proceeds to SB — never the paisa.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The exit traps",
        text: "The loan is 50% of the deposits made so far — never of the maturity value — and only after one year. Premature closure is possible only after three years, and it pays the SB rate for the ENTIRE period from day one, not the RD rate till closure. Death is the one exit that keeps the RD rate: the nominee is paid deposits plus RD-rate interest to the date of death.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — tax and the bank comparison
  // ==========================================================================
  {
    heading: "Tax and comparison with the bank RD",
    source: "RD Rules 2019 · Income-tax provisions — tax and bank comparison",
    blocks: [
      {
        kind: "para",
        text: "Two closing questions finish the chapter: how the interest is taxed, and why a depositor picks the post office RD over a bank's. The first answer is short; the second is the scheme's real sales pitch.",
      },
      {
        kind: "concept",
        title: "Tax — fully taxable, no TDS, no 80C",
        lead: "Declare the interest; claim nothing",
        body: [
          "RD interest is fully taxable as income from other sources. The post office deducts no TDS; the depositor must declare the interest in the income-tax return.",
          "There is no 80C deduction on the RD — unlike the five-year TD. The 80C club among POSB schemes is the 5-year TD, NSC, SCSS, SSY and PPF; the RD never joins it.",
        ],
        points: [
          "Interest — fully taxable, as income from other sources",
          "TDS — none deducted by the post office",
          "80C — not available on RD",
          "The 80C club — 5-year TD, NSC, SCSS, SSY, PPF",
        ],
        source: "Income-tax Act provisions, as carried in the POSB study pack",
        origin: "current",
      },
      { kind: "diagram", diagramId: "ch13-po-rd-vs-bank-rd" },
      {
        kind: "concept",
        title: "Why the post office RD — and what the bank gives back",
        lead: "Sovereign guarantee, a loan, and a second chance",
        body: [
          "The post office RD holds three cards a bank RD usually does not: the sovereign guarantee of the Government of India on the full deposit (a bank deposit carries DICGC cover only up to Rs 5 lakh), a loan facility against the deposit, and a revival facility after default — a bank RD that defaults is usually simply closed, with no second chance. The post office RD also transfers free of cost to any CBS post office.",
          "The bank's side of the ledger is tenure: banks usually offer RDs from six months to ten years, while the post office RD is five years, fixed — and bank rates are set bank by bank, against a single notified rate for the post office. (The comparison chart carries the 6.8% quarter's rate; the current notified rate is 6.7%.)",
        ],
        points: [
          "Sovereign guarantee — the full deposit, vs DICGC's Rs 5 lakh at banks",
          "Loan — up to 50% of deposits after one year",
          "Revival — within two months of the fourth default; banks usually offer none",
          "Tenure — banks 6 months to 10 years; the post office 5 years, fixed",
          "Transfer — free, to any CBS post office",
        ],
        source: "RD Rules 2019 compared with scheduled bank RD practice",
        origin: "current",
      },
      {
        kind: "table",
        title: "RD essentials — every tested figure in one frame",
        columns: ["Item", "Figure / rule", "Note"],
        rows: [
          ["Minimum installment", "Rs 100 a month, multiples of Rs 10", "No upper limit"],
          ["Tenure", "5 years (60 installments)", "Not extendable; open a new RD to continue"],
          ["Interest rate", "6.7% p.a., compounded quarterly", "India Post website, Nov 2026; reviewed quarterly"],
          ["Default fee", "Re 1 per Rs 100 per month of default", "1% of the installment, per defaulted month"],
          ["Discontinued", "After 3 defaults", "Interest stops until revived"],
          ["Revival", "Within 2 months of the 4th default", "All pending installments + default fees"],
          ["If not revived", "Paid out at SB rate (4%) for the entire period", "The biggest single RD loss"],
          ["Loan", "After 1 year, up to 50% of deposits made", "Rate = RD rate + 2% (8.7% now)"],
          ["Premature closure", "Only after 3 years; SB rate for the whole period", "Emergency only"],
          ["Tax", "Fully taxable; no TDS; no 80C", "Declare interest in the ITR"],
        ],
        source: "RD Rules 2019; India Post website — Saving Schemes, Nov 2026",
        note: "Worked maturity examples at 6.8% belong to an earlier quarter; 'currently' questions expect 6.7%.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The comparison traps",
        text: "Fix the contrast in one line each: post office RD — five years only, revival possible, loan possible, sovereign guarantee; bank RD — flexible tenure, usually no revival, DICGC cover to Rs 5 lakh. And no 80C on the RD, whatever the options say.",
      },
    ],
  },
];
