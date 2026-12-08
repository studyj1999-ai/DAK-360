/**
 * DAK 360 — Chapter 16 — Senior Citizen Savings Scheme (SCSS)
 * ─────────────────────────────────────────────────────────────────────────────
 * A POSB scheme chapter, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the scheme's own structure — what SCSS is and the law it
 *      stands on, then the three eligibility doors, then the deposit, the
 *      quarterly interest and tax, then the endings: maturity, extension,
 *      premature closure and death.
 *   2. TODAY'S RATE IS THE PRIMARY STORY. The India Post website (Nov 2026)
 *      notifies 8.2% — the same figure the chapter carries, so the scheme's
 *      own rate needs no compare block. The one stale figure in the legacy
 *      material is the MIS rate printed in the chapter's comparison (7.5%,
 *      an earlier quarter; the website now prints 7.4%) — it survives only
 *      inside the compare block, with the exam answer spelled out.
 *   3. The premature-closure ladder is told exactly as the SCSS Rules 2019
 *      print it — no interest in year 1, 1.5% to the second year, 1%
 *      thereafter — and the legacy workflow's simplified "1.5% in year 1"
 *      line is not reproduced anywhere.
 *   4. Study pack and enrichment material (Manual Vault entries, fact
 *      tables, case studies, exam traps, rapid-fire oneliners) is woven into
 *      the exact concept it belongs to; nothing homeless, nothing twice.
 *
 * Facts policy: every figure below is printed in the SCSS Rules 2019
 * material, the chapter's study pack or enrichment, or the India Post
 * website extract those files carry. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "The Senior Citizen Savings Scheme (SCSS) is the small savings family's retirement-income plan: a citizen of sixty or more — with two one-month retirement windows for the younger — deposits a lump sum of Rs 1,000 to Rs 30 lakh and receives the family's highest rate, 8.2% a year, credited to the savings account every quarter for five years, with the principal returned at maturity and one three-year extension on offer.",
  why: "A retiree with a lump sum needs four things at once — regular income, safety, a rate above the ordinary deposit and some tax relief — and SCSS, launched in 2004, is the government's flagship answer. The eligibility windows, the Rs 30 lakh ceiling and the penalty steps are asked from the rules year after year.",
  example: "Mr. Subramaniam, 65, walks in with Rs 25 lakh of provident fund and gratuity money. The counter opens his SCSS account and links it to his savings passbook; every quarter Rs 51,250 of interest lands in that account, while his investment-year 80C claim saves him about Rs 46,800 at the 30% slab.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the scheme itself and the law it stands on
  // ==========================================================================
  {
    heading: "The Senior Citizen Savings Scheme",
    source: "Syllabus topic · SCSS Rules 2019, Government Savings Promotion Act 1873",
    blocks: [
      {
        kind: "para",
        text: "Retirement converts a salary into a lump sum. The provident fund and the gratuity arrive at once, the monthly pay cheque stops, and the retiree must live off capital for the first time. The Senior Citizen Savings Scheme, launched in 2004, is built for exactly that moment: one deposit, the highest interest rate in the small savings family, paid out every quarter like a pension, and the principal back at the end of five years. It runs under the Government Savings Promotion Act, 1873, and the Senior Citizen Savings Scheme Rules, 2019.",
      },
      {
        kind: "figure",
        src: "/academy/images/senior-citizen-savings-scheme.jpg",
        alt: "India Post Senior Citizen Savings Scheme display",
        caption: "A real India Post Senior Citizen Savings Scheme display. Use the chapter's rules and current rate card for exam answers; this photograph is a visual anchor, not a rate source.",
        credit: "Photo: Rajasekhar1961 · CC BY-SA 4.0 · via Wikimedia Commons",
        creditUrl: "https://commons.wikimedia.org/wiki/File:Senior_Citizen_Savings_Scheme.jpg",
      },
      {
        kind: "concept",
        title: "The law the scheme stands on",
        lead: "One Act, one ruleset, one sovereign guarantee",
        body: [
          "SCSS is governed by the Senior Citizen Savings Scheme Rules, 2019, notified under the Government Savings Promotion Act, 1873 — the parent law of the whole small savings family. Every deposit in the scheme carries the sovereign guarantee of the Government of India.",
          "That is the structural difference from the bank fixed deposit a retiree is usually weighing: a bank deposit is insured by the DICGC only up to Rs 5 lakh, while a post office deposit is backed by the Government itself, in full.",
        ],
        points: [
          "Parent law — Government Savings Promotion Act, 1873",
          "Scheme rules — SCSS Rules, 2019",
          "Guarantee — sovereign, on the full deposit",
          "Bank contrast — DICGC insurance stops at Rs 5 lakh",
        ],
        source: "Government Savings Promotion Act, 1873 · SCSS Rules 2019",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "A pension rhythm for the retirement corpus",
        lead: "Four needs of a retiree, answered by one scheme",
        body: [
          "The retiree needs four things at once: an income that arrives as regularly as a salary, safety with no market risk, a rate above the ordinary deposit, and some relief at tax time. SCSS was designed to answer all four.",
          "The rate is the family's highest — 8.2% per annum at present — credited every quarter to the linked savings account. The principal returns whole at five years, the investment earns a Section 80C deduction in the year it is made, and a three-year extension is on offer at maturity.",
        ],
        points: [
          "Launched — 2004, the government's retirement-income flagship",
          "Rate — the highest among the small savings schemes",
          "Payout — quarterly, like a pension",
          "Principal — back at five years",
          "Tax — 80C in the year of investment",
        ],
        source: "SCSS Rules 2019 · the chapter's planning notes",
        origin: "book",
      },
      {
        kind: "definition",
        term: "Senior Citizen Savings Scheme (SCSS)",
        text: "The POSB scheme for citizens of sixty and above (with two one-month retirement windows): a lump-sum deposit of Rs 1,000 to Rs 30 lakh paying the family's highest rate — currently 8.2% — quarterly to the linked savings account, with the principal returned at five years and one three-year extension available.",
        source: "SCSS Rules 2019",
      },
      { kind: "stats" },
    ],
  },

  // ==========================================================================
  // SECTION 2 — who may open: the three doors
  // ==========================================================================
  {
    heading: "Eligibility — who may open an account",
    source: "SCSS Rules 2019, Rule 3 — eligibility",
    blocks: [
      {
        kind: "para",
        text: "The scheme's name announces its first rule: the depositor must be old enough. The rules paint three doors into SCSS — one general, two tied to a retirement date — and bar two classes by name. The examiner reads the ages and the windows closely, because every wrong option in the paper is a variation of them.",
      },
      {
        kind: "quote",
        label: "SCSS Rules 2019 — the three doors (who may open)",
        text: "(i) Any senior citizen aged 60 or above. (ii) A person retired on superannuation or under VRS, aged 55-60, within one month of retirement, the investment not exceeding the retirement benefit. (iii) A retired defence employee aged 50-60, within one month of retirement. NRI and HUF not eligible.",
        decode:
          "Door one needs only a birthday (60). Doors two and three need a retirement date — and the paperwork must reach the counter within one month of that date. Miss the month, lose the door.",
        source: "SCSS Rules 2019 under the Government Savings Promotion Act, 1873",
      },
      { kind: "diagram", diagramId: "ch16-scss-eligibility-tree" },
      {
        kind: "concept",
        title: "Doors two and three — the one-month windows",
        lead: "Two retirement routes, each open for thirty days only",
        body: [
          "A person who retires on superannuation or under a voluntary retirement scheme between the ages of 55 and 60 may open an account within one month of retirement — and the investment cannot exceed the retirement benefit received. The counter must see the benefit statement before accepting the money: the early-retirement door is sized to the retirement cheque, and no outside money can be pushed through it.",
          "Retired defence personnel get their own door: aged 50 to 60, the same one-month window after retirement, with the general Rs 30 lakh ceiling applying. A depositor who misses the month simply waits for the general door at sixty.",
        ],
        points: [
          "55-60, superannuation or VRS — within one month of retirement",
          "Cap on this route — not more than the retirement benefit",
          "Defence retiree, 50-60 — the same one-month window",
          "Miss the month — the door reopens only at 60",
        ],
        source: "SCSS Rules 2019, Rule 3",
        origin: "manual",
      },
      {
        kind: "table",
        title: "SCSS entry routes",
        columns: ["Route", "Age", "Window", "Cap"],
        rows: [
          ["Senior citizen", "60 or above", "Any time", "Rs 30 lakh combined"],
          ["Retiree (superannuation / VRS)", "55 to 60", "1 month of retirement", "Not more than the retirement benefit"],
          ["Defence retiree", "50 to 60", "1 month of retirement", "Rs 30 lakh combined"],
        ],
        source: "SCSS 2019 rules",
        note: "The 55-60 route is sized to the retirement cheque — no outside money can be added through it.",
      },
      {
        kind: "concept",
        title: "Joint SCSS with the spouse",
        lead: "The senior sits in the first-name seat",
        body: [
          "An SCSS account may be held jointly with the spouse. The first holder must be the senior citizen, and the spouse's age does not matter — a younger spouse can ride along, but only in the second seat.",
          "The entire investment is deemed, for the Rs 30 lakh ceiling and for tax, to belong to the first holder. The spouse's name creates no extra room under the cap and carries no part of the tax file.",
        ],
        points: [
          "First holder — must be the senior citizen",
          "Spouse's age — irrelevant",
          "Whole deposit — deemed the first holder's, for the cap and for tax",
        ],
        source: "SCSS Rules 2019, Rule 4",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The eligibility traps",
        text: "The 55-60 and defence 50-60 doors close one month after retirement — options offering six months, or any time at all, are wrong; and for the 55-60 route the investment cannot exceed the retirement benefit. Non-resident Indians and HUFs are barred by name. In a joint account the first holder must be the senior — options that swap the seats, or make the spouse's age matter, are wrong.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the deposit, the quarterly interest, and the tax pair
  // ==========================================================================
  {
    heading: "Deposit, interest and tax",
    source: "SCSS Rules 2019, Rules 5, 7, 8 and 14 · India Post website — Saving Schemes",
    blocks: [
      {
        kind: "para",
        text: "Three numbers govern the money once the door is open — Rs 1,000 in, Rs 30 lakh at most, 8.2% out every quarter — and one tax pair rides on top: a Section 80C deduction at entry and TDS on the interest stream.",
      },
      {
        kind: "quote",
        label: "Investment limits — Rs 1,000 to Rs 30 lakh",
        text: "Minimum Rs 1,000 in multiples of Rs 1,000; maximum Rs 30 lakh (raised from Rs 15 lakh in Budget 2023). Multiple accounts are allowed but the aggregate across all SCSS accounts of a person cannot exceed Rs 30 lakh.",
        decode:
          "Several passbooks, one ceiling. A senior may split Rs 30 lakh across offices and certificates — the cap follows the person, never the account.",
        source: "SCSS Rules 2019, Rule 5",
      },
      {
        kind: "concept",
        title: "The Rs 30 lakh ceiling follows the person",
        lead: "Several passbooks, one ceiling",
        body: [
          "The maximum investment is Rs 30 lakh — doubled from Rs 15 lakh in Budget 2023. A senior may open more than one SCSS account, at the same post office or at different ones, but the aggregate across all of them must not exceed Rs 30 lakh.",
          "The joint account changes nothing on this count: the whole deposit of a joint account counts against the first holder, the senior. Splitting is allowed; over-shooting is not — the ceiling travels with the person.",
        ],
        points: [
          "Maximum — Rs 30 lakh, raised from Rs 15 lakh in Budget 2023",
          "Multiple accounts — allowed, at the same or different offices",
          "The reckoning — the aggregate across all SCSS accounts",
          "Joint deposits — count against the first holder",
        ],
        source: "SCSS Rules 2019, Rule 5 · Budget 2023",
        origin: "current",
      },
      {
        kind: "concept",
        title: "8.2%, credited every quarter",
        lead: "The highest small savings rate, arriving on four fixed dates",
        body: [
          "The current notified rate is 8.2% per annum — the highest among the small savings schemes — fixed at opening for the full five-year tenure. The interest is credited to the linked savings account on 1 April, 1 July, 1 October and 1 January.",
          "The arithmetic on the maximum deposit is one multiplication and one division: Rs 30,00,000 x 8.2% is Rs 2,46,000 a year, and a quarter of that is Rs 61,500 — the figure the examiner asks for again and again.",
        ],
        points: [
          "Rate — 8.2% per annum, locked at opening for five years",
          "Credit dates — 1 April / 1 July / 1 October / 1 January",
          "Rs 30 lakh — Rs 61,500 a quarter, Rs 2,46,000 a year",
          "Method — multiply by the rate, then divide by four",
        ],
        source: "India Post website — Saving Schemes, Nov 2026 · SCSS Rules 2019, Rule 7",
        origin: "current",
      },
      {
        kind: "table",
        title: "SCSS quarterly income at 8.2% — arithmetic without the decimal slip",
        columns: ["Deposit", "Quarterly interest", "Annual interest", "Interest over 5 years"],
        rows: [
          ["Rs 30,00,000 (maximum)", "Rs 61,500", "Rs 2,46,000", "Rs 12,30,000"],
          ["Rs 25,00,000", "Rs 51,250", "Rs 2,05,000", "Rs 10,25,000"],
          ["Rs 15,00,000", "Rs 30,750", "Rs 1,23,000", "Rs 6,15,000"],
          ["Rs 10,00,000", "Rs 20,500", "Rs 82,000", "Rs 4,10,000"],
          ["Rs 1,000 (minimum)", "Rs 20.50", "Rs 82", "Rs 410"],
        ],
        note: "30,00,000 x 8.2% / 4 = Rs 61,500 a quarter — sixty-one and a half thousand, never six lakh fifteen thousand. Divide by 4, then sanity-check the magnitude.",
        source: "India Post website — Saving Schemes, Nov 2026",
      },
      {
        kind: "concept",
        title: "Tax — 80C at entry, TDS on the stream",
        lead: "The deduction comes once; the interest is taxed every year",
        body: [
          "The investment qualifies for deduction under Section 80C — up to Rs 1.5 lakh — in the year of investment, and only in that year. The interest itself is fully taxable as income from other sources.",
          "Once the interest crosses Rs 50,000 in a financial year, the post office deducts tax at source at 10% — the senior-citizen threshold, which rises to Rs 1,00,000 for a super senior citizen of eighty or above. A senior whose total income is below the taxable limit files Form 15H and stops the deduction; everyone else lets the TDS run and adjusts it in the return.",
        ],
        points: [
          "80C — up to Rs 1.5 lakh, in the year of investment only",
          "Interest — fully taxable, income from other sources",
          "TDS — 10% once interest crosses Rs 50,000 a year (Rs 1,00,000 for 80+)",
          "Form 15H — where total income is below the taxable limit",
        ],
        source:
          "SCSS Rules 2019, Rules 8 and 14, read with Sections 80C and 194A of the Income-tax Act",
        origin: "current",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — Mr. Subramaniam's Rs 25 lakh, every rupee reconciled",
        text: "Mr. Subramaniam deposits Rs 25 lakh at 8.2%. Quarterly interest: 25,00,000 x 8.2% / 4 = Rs 51,250 — about Rs 17,083 a month equivalent — and Rs 10,25,000 of interest over the five years. His investment-year 80C claim saves about Rs 46,800 at the 30% slab with cess. But the interest of Rs 2,05,000 a year sits far above the Rs 50,000 TDS trigger: the office deducts 10% — Rs 20,500 a year — unless he files Form 15H, which is allowed only if his total income is below the taxable limit; otherwise the TDS is adjusted against his final tax in the return. The planning pair is 80C at entry, 15H or return adjustment every year after.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The arithmetic and tax traps",
        text: "8.2% on Rs 30 lakh is Rs 61,500 a quarter — never Rs 6.15 lakh; the decimal slip is the single most common SCSS error. 80C applies once, in the year of investment, on the investment — never on the interest. And SCSS is the scheme of this family where TDS bites: interest above Rs 50,000 a year loses 10% at source unless Form 15H is on file.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — the endings: maturity, extension, premature closure, death
  // ==========================================================================
  {
    heading: "Maturity, extension and premature closure",
    source: "SCSS Rules 2019, Rules 11 and 12 — extension and premature closure",
    blocks: [
      {
        kind: "para",
        text: "The account runs five years. At maturity the principal is auto-returned to the linked savings account, and the depositor chooses between one three-year extension and a fresh account. Leaving before maturity is possible but priced in steps — and death closes the account without penalty.",
      },
      {
        kind: "quote",
        label: "Tenure — 5 years plus a 3-year extension",
        text: "The account runs 5 years and may be extended for 3 more years; the application for extension must be submitted within one year of maturity. During the extension the rate prevailing at the time of extension applies.",
        decode:
          "Eight years maximum under one passbook. The extension is a fresh rate contract — the original locked rate does not travel with it.",
        source: "SCSS Rules 2019 — extension provision",
      },
      {
        kind: "concept",
        title: "The three-year extension",
        lead: "One encore, applied for within a year of maturity",
        body: [
          "At five years the principal returns automatically to the linked savings account. The depositor may extend the account for a further three years on application — Form B — submitted within one year of maturity; during the extension the rate prevailing at the time of extension applies, still paid quarterly.",
          "The alternative is to close and open a fresh five-year account, which locks the new rate for five years instead of three. Either way, the same Rs 30 lakh combined cap governs everything the senior holds.",
        ],
        points: [
          "Maturity — principal auto-returned to SB at five years",
          "Extension — once, three years, applied for within one year of maturity (Form B)",
          "Rate during extension — the rate prevailing at extension, paid quarterly",
          "Alternative — a fresh five-year account, within the same Rs 30 lakh cap",
        ],
        source: "SCSS Rules 2019, Rule 11",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "Premature closure — the penalty steps",
        text: "Within 1 year of opening: no interest is paid, and interest already credited is recovered from the principal. After 1 year but before 2 years: 1.5% of the deposit is deducted. After 2 years, till maturity: 1% of the deposit is deducted. On death, the account closes without penalty.",
        decode:
          "Year 1 is cruel (interest clawed back), year 2 is 1.5%, and from the third year the exit fine settles at 1%. Death is always penalty-free.",
        source: "SCSS Rules 2019, Rule 12",
      },
      {
        kind: "table",
        title: "Premature closure penalty matrix",
        columns: ["When closed", "Deduction", "On Rs 10 lakh"],
        rows: [
          ["Within 1 year", "No interest; interest already credited is recovered from principal", "Principal returned minus the interest already paid"],
          ["After 1 year, before 2 years", "1.5% of the deposit", "Rs 15,000 deducted — receives Rs 9,85,000"],
          ["After 2 years, till maturity", "1% of the deposit", "Rs 10,000 deducted — receives Rs 9,90,000"],
          ["On death of the depositor", "No penalty", "Principal plus contracted-rate interest paid to the nominee"],
        ],
        note: "The steps: year 1 no interest, year 2 1.5%, year 3 onwards 1%. An exit at eighteen months lands in the 1.5% band.",
        source: "SCSS Rules 2019, Rule 12",
      },
      { kind: "diagram", diagramId: "ch16-scss-penalty-card" },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — eighteen months, Rs 45,000: the step that costs six months",
        text: "A senior closes a Rs 30 lakh SCSS after 18 months. Eighteen months sits in the after-1-year / before-2-years band, so the deduction is 1.5%: Rs 45,000 — he receives Rs 29,55,000 plus contracted-rate interest to the date of closure. Had he waited until the 2-year mark, the band would drop to 1%: Rs 30,000. Six months of patience on Rs 30 lakh is worth Rs 15,000. The penalty steps at 1 year and 2 years — never exit just before a step, least of all in year 1, when all interest is clawed back.",
      },
      {
        kind: "concept",
        title: "Death before maturity — closure without penalty",
        lead: "The one exit that costs nothing",
        body: [
          "On the depositor's death the account closes. The principal and the accrued interest, at the contracted rate up to the date of death, are paid to the nominee or the legal heirs — no penalty attaches to a closure caused by death.",
        ],
        points: [
          "Account closes on death",
          "Paid — principal plus contracted-rate interest to the date of death",
          "To — the nominee or the legal heirs",
          "Penalty — none",
        ],
        source: "SCSS Rules 2019 — closure on death",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Transfer and loan",
        lead: "Free to move, impossible to borrow against",
        body: [
          "An SCSS account can be transferred from one post office to another free of cost; a joint account moves only with both holders' consent. No loan facility is available against the deposit — SCSS cannot be pledged the way an NSC or a KVP can.",
        ],
        points: [
          "Transfer — free of cost, between post offices",
          "Joint transfer — both holders' consent",
          "Loan against SCSS — not available",
        ],
        source: "SCSS Rules 2019 — transfer · the chapter's operating notes",
        origin: "book",
      },
      {
        kind: "compare",
        title: "SCSS or MIS for a senior — the rate the lesson printed and today's",
        book: "The chapter's comparison printed MIS at 7.5% payable monthly and concluded that SCSS beats MIS on every metric for a senior — higher rate, higher cap (Rs 30 lakh against Rs 9 lakh), an 80C deduction MIS lacks, quarterly payouts that suit the pensioner, and an extendable tenure. Seniors should prefer SCSS first and use MIS for amounts beyond Rs 30 lakh.",
        today:
          "The India Post website (Nov 2026) prints MIS at 7.4% payable monthly — the lesson's 7.5% was an earlier quarter. On today's figures the gap is wider still: 8.2% against 7.4%.",
        examAnswer:
          "The order of preference never changes — SCSS first for every senior, MIS for the overflow beyond Rs 30 lakh or for the depositor under sixty. If the question asks MIS's current rate, answer 7.4% (Nov 2026).",
        source: "The chapter's comparison · India Post website — Saving Schemes, Nov 2026",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The endings ladder — memorise it as one rung-climb",
        text: "Maturity at five years: principal auto-returned to SB. Extension: once, three years, applied for within one year of maturity, at the prevailing rate — never the original locked rate. Voluntary exit: no interest in year 1, 1.5% to the second year, 1% thereafter. Death: principal plus contracted-rate interest to the nominee, no penalty. Each rung has been asked as a one-marker.",
      },
    ],
  },
];
