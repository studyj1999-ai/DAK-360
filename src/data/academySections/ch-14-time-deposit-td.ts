/**
 * DAK 360 — Chapter 14 — Time Deposit (TD)
 * ─────────────────────────────────────────────────────────────────────────────
 * A POSB scheme chapter, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the scheme's own structure — what a TD is and who may open,
 *      then the interest rate card, then the payout election, then tax, then
 *      the three endings (premature closure, maturity, death).
 *   2. TODAY'S RATE CARD IS THE PRIMARY STORY. The India Post website (Nov
 *      2026) notifies 6.9 / 7.0 / 7.1 / 7.5 by period; the chapter's Q1 FY27
 *      card (7.0 / 7.1 / 7.1 / 7.6) survives only inside the compare block,
 *      with the exam answer spelled out — never as the main story.
 *   3. Study pack and enrichment material is woven into the exact concepts it
 *      belongs to; nothing homeless, nothing shown twice.
 *
 * Facts policy: every figure below is printed in the TD Rules 2019 material,
 * the chapter's study pack or enrichment, or the India Post website extract
 * those files carry. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "The Time Deposit (TD) is the Post Office's own fixed deposit: one lump sum placed for 1, 2, 3 or 5 years under the Post Office Time Deposit Rules, 2019, earning a period-specific rate compounded quarterly. Four shelves on the rack, four rates — and only the five-year shelf carries the Section 80C tax badge.",
  why: "The syllabus carries TD because it is the scheme where quarterly compounding, the one-time payout election and the premature-closure penalty are all tested — and because its rate card is notified quarter by quarter, exactly the kind of figure the examiner quotes.",
  example: "Mr. Iyer, a retired government employee, spreads Rs 5 lakh across three TDs at one counter — a 5-year block for income and the 80C claim, a 1-year block for liquidity, and a 3-year block in the middle. One passbook, three purposes.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — what a TD is, who may open, the deposit itself
  // ==========================================================================
  {
    heading: "The Time Deposit Scheme",
    source: "Syllabus topic · TD Rules 2019, Government Savings Promotion Act 1873",
    blocks: [
      {
        kind: "para",
        text: "A Time Deposit is the Post Office's answer to the bank fixed deposit: the customer pays in a lump sum once, chooses a fixed period, and the money earns a notified rate until the deposit comes home. The scheme came into being in 1984, alongside the Recurring Deposit, and it now runs under the Government Savings Promotion Act, 1873, and the Post Office Time Deposit Rules, 2019. Where banks are sparse it is the safe fixed-deposit alternative, and like every POSB scheme it carries the sovereign guarantee — the Union of India stands behind the deposit, not a deposit-insurance fund.",
      },
      {
        kind: "figure",
        src: "/academy/images/india-post-savings-passbook.png",
        alt: "Real photograph of an Indian postal savings passbook",
        caption: "Real photograph of an Indian postal savings passbook. It provides a tangible POSB record context alongside the TD certificate and CBS record described in this chapter; it is not a substitute for the current TD rate card or rules.",
        credit: "Kokkarani, Wikimedia Commons — CC BY-SA 3.0 and GFDL",
        creditUrl: "https://commons.wikimedia.org/wiki/File:Anchal_savings_bank_passbook.jpg",
      },
      {
        kind: "quote",
        label: "TD Rules 2019 — tenures, limits and eligibility",
        text: "A TD may be opened for 1, 2, 3 or 5 years by a single adult, jointly by up to three adults, by a guardian for a minor, or by a minor above 10 in own name. Minimum Rs 1,000 in multiples of Rs 100; no maximum. NRI not eligible.",
        decode: "Four shelves on the TD rack. Rs 1,000 starts a deposit, any amount caps it — and the shelf you pick fixes your rate, because TD rates are period-specific.",
        source: "TD Rules 2019 under the Government Savings Promotion Act, 1873",
      },
      {
        kind: "concept",
        title: "Who may open a TD",
        lead: "The standard POSB eligibility family, with one door closed",
        body: [
          "A TD may be held by a single adult, or jointly by up to three adults, or by a guardian on behalf of a minor. A minor who has completed ten years may hold a TD in her own name.",
          "One class stays outside: a non-resident Indian cannot open a TD. The examiner pairs this with the sister schemes — the NRI bar runs through TD, MIS and SCSS alike.",
        ],
        points: [
          "Single adult — the standard account",
          "Joint — up to three adults",
          "Guardian — for a minor; a minor above 10 — in own name",
          "NRI — not eligible",
        ],
        source: "TD Rules 2019 — eligibility provision",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The deposit itself",
        lead: "Rs 1,000 opens a TD; nothing caps it",
        body: [
          "The minimum deposit is Rs 1,000, and accounts are sized in multiples of Rs 100. There is no upper limit — unlike MIS and SCSS, where the rules fix a ceiling, the TD accepts any amount the depositor brings.",
          "At the counter the deposit is routed through the linked savings account and a TD certificate is issued, showing the depositor's name, account number, principal, tenure, rate and maturity date. Under CBS the TD is also visible in the passbook — but the certificate remains the customer's own record, to be preserved.",
        ],
        points: [
          "Minimum — Rs 1,000, in multiples of Rs 100",
          "Maximum — none (MIS and SCSS are the capped schemes)",
          "TD certificate — name, account number, principal, tenure, rate, maturity date",
        ],
        source: "TD Rules 2019, Rule 5 · the chapter's counter procedure",
        origin: "manual",
      },
      {
        kind: "factgrid",
        title: "TD at a glance",
        facts: [
          { label: "Minimum deposit", value: "Rs 1,000, in multiples of Rs 100" },
          { label: "Tenures", value: "1, 2, 3 or 5 years" },
          { label: "Today's top rate", value: "7.5% p.a. on the 5-year shelf (Nov 2026)" },
          { label: "Tax badge", value: "80C only on the 5-year TD, up to Rs 1.5 lakh" },
          { label: "Premature closure", value: "Only after 6 months, at the SB rate" },
        ],
        source: "TD Rules 2019 · India Post website — Saving Schemes, Nov 2026",
      },
      { kind: "diagram", diagramId: "ch14-td-lifecycle" },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the rate card, today's rates as the primary story
  // ==========================================================================
  {
    heading: "Interest rates and compounding",
    source: "TD Rules 2019, Rule 12 · India Post website — Saving Schemes",
    blocks: [
      {
        kind: "para",
        text: "TD rates are notified quarterly by the Ministry of Finance, and they are period-specific: each shelf on the rack carries its own rate, and the two-year and three-year shelves differ by a tenth of a percentage point — a difference the examiner has regularly turned into one mark. The card below is the current notified card as published on the India Post website.",
      },
      {
        kind: "table",
        title: "The TD rate card — official, by period",
        columns: ["Tenure", "Rate (Nov 2026)", "Compounding", "Effective annual yield", "80C?"],
        rows: [
          ["1 year", "6.9%", "Quarterly", "7.08%", "No"],
          ["2 years", "7.0%", "Quarterly", "7.19%", "No"],
          ["3 years", "7.1%", "Quarterly", "7.29%", "No"],
          ["5 years", "7.5%", "Quarterly", "7.71%", "Yes (up to Rs 1.5 lakh a year)"],
        ],
        source: "India Post website — Saving Schemes, Nov 2026",
        note: "Rates are reviewed quarterly. Quarterly compounding is why the effective yield beats the headline rate — a 7.5% headline is 7.71% effective.",
      },
      {
        kind: "compare",
        title: "Which rate card does the question want?",
        book: "The chapter and its study pack print the Q1 FY27 card — 7.0% (1 year), 7.1% (2 years), 7.1% (3 years) and 7.6% (5 years) — and the pack's printed diagrams and official-data strip still carry those figures.",
        today: "The India Post website (Nov 2026) notifies 6.9% (1 year), 7.0% (2 years), 7.1% (3 years) and 7.5% (5 years), compounded quarterly.",
        examAnswer:
          "Read the quarter in the question. For current-rate questions answer 6.9 / 7.0 / 7.1 / 7.5; questions quoting the pack's earlier quarter expect 7.0 / 7.1 / 7.1 / 7.6. TD rates are reviewed every quarter — always anchor the answer to the card the question names.",
        source: "TD Rules 2019 · India Post website — Saving Schemes (Nov 2026) · study pack rate card (Q1 FY27)",
      },
      { kind: "stats" },
      { kind: "diagram", diagramId: "ch14-td-rate-card" },
      {
        kind: "concept",
        title: "Quarterly compounding — the quiet edge over the bank FD",
        lead: "The same headline rate earns more at the post office",
        body: [
          "TD interest is compounded quarterly: every three months the interest is calculated and added, and the next quarter earns on a balance already swollen by the last credit. A bank fixed deposit quoted at the same headline rate but compounded annually never gets that head start.",
          "The guarantee also differs in kind. A post office TD is sovereign-guaranteed for the whole amount; a bank deposit is insured by DICGC only up to Rs 5 lakh per depositor per bank.",
        ],
        points: [
          "Post office TD — compounded quarterly",
          "Bank FD — typically compounded annually, so the headline rate is the whole story",
          "Sovereign guarantee — against DICGC insurance of Rs 5 lakh per depositor per bank",
          "Bank FD payout options — monthly, quarterly, annual or cumulative; the TD offers two",
        ],
        source: "TD Rules 2019, Rule 12 · the chapter's bank-FD comparison",
        origin: "book",
      },
      {
        kind: "steps",
        title: "Working out a maturity value",
        items: [
          {
            title: "Divide the annual rate by 400",
            text: "Quarterly compounding means four interest periods a year: 7.5% a year becomes 7.5/400 = 1.875% per quarter.",
          },
          {
            title: "Raise (1 + r/400) to the power (4 x years)",
            text: "A five-year TD compounds 4 x 5 = 20 times: (1.01875)^20 = 1.44995.",
          },
          {
            title: "Multiply by the principal",
            text: "Rs 1,00,000 x 1.44995 = Rs 1,44,995 — the printed five-year maturity value.",
          },
        ],
        source: "The enrichment's printed method, at the official Nov 2026 rates",
      },
      {
        kind: "table",
        title: "What Rs 1,00,000 becomes — TD maturity at the official rates",
        columns: ["Tenure", "Rate", "Maturity value", "Interest earned"],
        rows: [
          ["1 year", "6.9%", "Rs 1,07,081", "Rs 7,081"],
          ["2 years", "7.0%", "Rs 1,14,888", "Rs 14,888"],
          ["3 years", "7.1%", "Rs 1,23,508", "Rs 23,508"],
          ["5 years", "7.5%", "Rs 1,44,995", "Rs 44,995"],
        ],
        source: "Computed at the official India Post rates, Nov 2026",
        note: "Method: 1,00,000 x (1 + r/400)^(4 x years), compounded quarterly at the card above.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the payout election, chosen once at the counter
  // ==========================================================================
  {
    heading: "Interest payout — annual or on maturity",
    source: "TD Rules 2019, Rules 6 and 12",
    blocks: [
      {
        kind: "para",
        text: "Every TD depositor answers one question at the counter, and answers it once: should the interest arrive as income every year, or stay in and compound? The election is binding for the whole tenure.",
      },
      {
        kind: "quote",
        label: "TD Rules 2019, Rule 12 — the payout election",
        text: "Interest is compounded quarterly. The depositor elects at opening either annual payout (credited yearly to the linked SB account) or reinvestment with the principal paid on maturity; the election cannot be changed mid-tenure.",
        decode: "Income or growth — pick one at the counter and live with it for the whole term. Either way the engine inside is quarterly compounding.",
        source: "TD Rules 2019, Rule 12",
      },
      {
        kind: "concept",
        title: "Income or growth — a one-time choice",
        lead: "Annual payout for the depositor who spends interest; reinvestment for the depositor who saves it",
        body: [
          "The depositor who wants a yearly income elects annual payout: interest accrues quarterly but is credited once a year to the linked savings account, where it can be withdrawn. The depositor who wants the largest maturity value elects reinvestment: the interest stays in and compounds, and everything is paid together at maturity.",
          "The election is made at opening and cannot be altered mid-tenure — there is no switching halfway. A depositor who wants both worlds opens separate TDs and ladders the tenures.",
        ],
        points: [
          "Annual payout — credited yearly to the linked SB account",
          "Reinvestment — compounded, paid with the principal at maturity",
          "Chosen once at opening; no mid-tenure switch",
        ],
        source: "TD Rules 2019, Rules 6 and 12",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — Mr. Iyer's TD ladder: Rs 5 lakh, three purposes",
        text: "Mr. Iyer retires with Rs 5 lakh and splits it at one counter: Rs 2 lakh in a 5-year TD at 7.5% (the 80C claim, capped at Rs 1.5 lakh, falls in the year of investment), Rs 2 lakh in a 1-year TD at 6.9% for liquidity, and Rs 1 lakh in a 3-year TD at 7.1% in the middle. Electing annual payout on the 5-year block, he receives Rs 15,000 a year in his SB account; the 1-year TD matures at Rs 2,14,161; the 3-year at Rs 1,23,508. A ladder matches each rupee to a purpose — income, liquidity and growth — and the same passbook holds all three.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — the 80C window and TDS
  // ==========================================================================
  {
    heading: "80C tax benefit and tax on interest",
    source: "TD Rules 2019, Rule 8 · Income-tax Act, Sections 80C and 194A",
    blocks: [
      {
        kind: "para",
        text: "Two tax facts travel with every TD, and the examiner tests both. The deposit can earn a deduction — but only on one tenure. The interest must be declared — on all four.",
      },
      {
        kind: "quote",
        label: "TD Rules 2019, Rule 8 — the 80C window",
        text: "Only the 5-year TD qualifies for deduction under Section 80C, up to Rs 1.5 lakh in the year of investment. The 1, 2 and 3-year TDs do not qualify.",
        decode: "One shelf and one shelf only carries the tax badge. Want 80C? It is the 5-year TD or nothing.",
        source: "TD Rules 2019, Rule 8, read with Income-tax Act, Section 80C",
      },
      {
        kind: "concept",
        title: "The 80C window — five years or nothing",
        lead: "The most-tested TD fact of all",
        body: [
          "A taxpayer placing money in the five-year TD may claim the principal, up to Rs 1.5 lakh, as a deduction under Section 80C in the year of investment. The one, two and three-year shelves run the same interest machinery but earn no deduction at all.",
          "A depositor who wants deduction and liquidity together ladders tenures and reserves the 80C claim for the five-year block. The bank side matches the shape: a bank tax-saver FD also qualifies — likewise only in its five-year form.",
        ],
        points: [
          "80C — up to Rs 1.5 lakh, in the year of investment",
          "Only the 5-year TD — the 1, 2 and 3-year shelves get nothing",
          "Bank tax-saver FD — the bank's parallel, also five-year only",
        ],
        source: "TD Rules 2019, Rule 8 · Income-tax Act, Section 80C",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "TDS on TD interest",
        lead: "The one POSB scheme where the counter itself withholds tax",
        body: [
          "Interest on a TD is fully taxable, and once it crosses Rs 40,000 in a year the Department deducts tax at source at 10%. For senior citizens the threshold is Rs 50,000.",
          "A depositor whose total income is below the taxable limit can stop the deduction by filing Form 15G — Form 15H for senior citizens. Every other POSB deposit leaves the tax question to the depositor's own return; the TD is the scheme where the Department itself withholds.",
        ],
        points: [
          "TDS 10% — above Rs 40,000 of interest a year",
          "Senior citizens — above Rs 50,000",
          "Form 15G / 15H — stops TDS below the taxable limit",
          "SB and RD interest — carry no TDS",
        ],
        source: "Income-tax Act, Section 194A, read with TD Rules 2019",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The two tax traps",
        text: "First: 80C belongs to the 5-year TD alone — an option offering the deduction on any tenure is wrong. Second: TDS attaches to TD interest above Rs 40,000 (Rs 50,000 for seniors) — SB and RD interest carry no TDS, so a question hanging TDS on those schemes is testing whether you know the difference.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 5 — the three endings: premature closure, maturity, death
  // ==========================================================================
  {
    heading: "Premature closure, maturity and death",
    source: "TD Rules 2019, Rules 10 and 14",
    blocks: [
      {
        kind: "para",
        text: "Every TD ends one of three ways: the depositor breaks it, it matures, or the depositor dies. The rules price each ending differently — and the pricing is the exam.",
      },
      {
        kind: "quote",
        label: "TD Rules 2019, Rule 10 — premature closure",
        text: "Premature closure is permitted after 6 months from opening; interest is paid at the SB rate (4%) for the entire period of deposit.",
        decode: "Six months is the waiting room; the punishment is total. A 5-year TD broken after 2 years earns 4% for all 24 months — the 7.5% never existed.",
        source: "TD Rules 2019, Rule 10",
      },
      {
        kind: "concept",
        title: "Breaking a TD — the six-month rule",
        lead: "Before six months, no exit at all; after, the SB rate for everything",
        body: [
          "A TD cannot be broken at all in its first six months. After six months the depositor may close it, but the interest is recalculated at the savings bank rate — 4%, simple — for the entire period of the deposit. Not the TD rate, and never pro-rated.",
          "The clause reprices the whole deposit from day one, not just the broken part. Bank fixed deposits, by contrast, commonly allow closure after seven days with a small penalty — the TD's six-month bar and whole-period repricing are deliberately stricter.",
        ],
        points: [
          "Before 6 months — closure not possible",
          "After 6 months — SB rate (4%) for the entire period",
          "Never pro-rated — the TD rate is lost outright",
        ],
        source: "TD Rules 2019, Rule 10",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — breaking the 5-year TD after two years",
        text: "A depositor places Rs 1,00,000 in a 5-year TD at 7.5% and breaks it at two years. Premature closure pays the SB rate, simple, for the whole period: 1,00,000 x 4% x 2 = Rs 8,000. Had it run as a TD, two years of quarterly compounding would have earned Rs 14,888; the full five, Rs 44,995. The haircut is 3.5 percentage points a year, applied retrospectively to day one — break a TD only in a genuine emergency.",
      },
      {
        kind: "concept",
        title: "Maturity and renewal",
        lead: "The proceeds land in SB automatically — and start earning 4% unless renewed",
        body: [
          "On maturity the principal and interest are auto-credited to the linked savings account. The depositor who wants to stay invested renews into a fresh TD at the rate prevailing on renewal — a TD cannot be extended; continuation always means a new deposit, and the old rate does not travel forward.",
          "The depositor who does nothing watches the money sit in SB at the savings rate. An unclaimed maturity silently slides down to 4% — renew or reinvest promptly.",
        ],
        points: [
          "Maturity — auto-credit to the linked SB account",
          "Renewal — a fresh TD at the prevailing rate",
          "Unclaimed proceeds — earn only the SB rate",
        ],
        source: "TD Rules 2019 — renewal provision",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Death before maturity",
        lead: "The contracted rate is honoured to the last day",
        body: [
          "When a depositor dies, the TD closes and the nominee is paid the principal plus interest at the contracted rate up to the date of death. The premature-closure haircut never applies to a death claim; the account is closed and no further interest accrues.",
        ],
        points: [
          "Nominee — principal plus contracted-rate interest",
          "Up to the date of death — no penalty, no SB-rate repricing",
        ],
        source: "TD Rules 2019, Rule 14",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Transfer, and the missing loan window",
        lead: "Free to move; impossible to borrow against",
        body: [
          "A TD can be transferred free of cost to any CBS-enabled post office — the depositor who relocates carries the deposit along without charge. What the TD does not offer is a loan: no facility exists to borrow against a post office TD.",
          "The loan window belongs to RD and PPF, not TD. A depositor who needs liquidity out of a TD has exactly one lever — breaking the deposit and accepting the SB-rate repricing above.",
        ],
        points: [
          "Transfer — free, to any CBS-enabled post office",
          "Loan against TD — not available",
          "Liquidity — only by premature closure",
        ],
        source: "TD Rules 2019 · the chapter's facility notes",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Closure — the examiner's three cuts",
        text: "One: six months minimum, then the SB rate for the entire period — 7.5% is never pro-rated. Two: no loan against a TD; the loan belongs to RD and PPF. Three: on death the contracted rate is honoured to the date of death — never the SB rate.",
      },
    ],
  },
];
