/**
 * DAK 360 — Chapter 20 — Public Provident Fund (PPF)
 * ─────────────────────────────────────────────────────────────────────────────
 * A POSB scheme chapter, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the scheme's own structure — the scheme and who may open,
 *      then the deposit rules, the interest machinery, the loan and
 *      withdrawal ladder with premature closure, and maturity with its three
 *      doors, death, transfer and the ELSS/EPF comparison.
 *   2. TODAY'S FIGURES ARE THE PRIMARY STORY. 7.1% (India Post website, Nov
 *      2026) is consistent across every source, so no compare block is
 *      needed; the maturity-corpus figures Rs 40.26 lakh and Rs 40.68 lakh
 *      are two deposit-timing conventions that both round to the exam answer
 *      'about Rs 40 lakh' — the enrichment's case study says so, and the
 *      table note carries it. (The legacy prose's '1st-to-6th of the month'
 *      interest basis is a garble of the 5th-to-month-end rule and is not
 *      carried forward.)
 *   3. Study pack and enrichment material (Manual Vault extracts, fact
 *      tables, case studies, exam traps, rapid-fire oneliners) is woven into
 *      the exact concept it belongs to; nothing homeless, nothing twice.
 *
 * Facts policy: every figure below is printed in the PPF Act 1968 / PPF
 * Rules 2019 material, the chapter's study pack or enrichment, or the India
 * Post website extract those files carry. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "The Public Provident Fund, introduced in 1968, is the longest-standing savings-cum-tax-saving instrument in the country: a fifteen-year account any resident Indian may hold — one per person — fed between Rs 500 and Rs 1.5 lakh a year, earning 7.1% compounded yearly on the 5th-to-month-end minimum balance, with EEE tax status, a loan window in years three to six, withdrawals from year seven, and five-year extension blocks after maturity that repeat indefinitely.",
  why: "PPF is the most popular long-term tax-saving instrument in India and the post office is one of its primary distributors — the Rs 500 minimum, the 5th-of-the-month interest rule, the loan and withdrawal ladder and the three maturity doors are all asked straight from the PPF Rules, year after year.",
  example: "Mrs. Patel, 30, opens a PPF at the post office with Rs 500 and deposits the full Rs 1.5 lakh on the 5th of April every year. Each deposit counts in April's minimum balance, so every rupee earns from the first month; fifteen years later she holds about Rs 40 lakh, entirely tax-free, and chooses whether to withdraw it or extend it in five-year blocks.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the scheme itself: what it is, why it exists, who may open
  // ==========================================================================
  {
    heading: "The Public Provident Fund",
    source: "Syllabus topic · PPF Act 1968 and the PPF Rules 2019",
    blocks: [
      {
        kind: "para",
        text: "The Public Provident Fund, introduced in 1968, is the longest-standing savings-cum-tax-saving instrument in the country: a fifteen-year account any resident Indian may hold, one per person, earning 7.1% compounded yearly and taxed never. India Post, SBI and a few other authorised banks are its distributors, and after fifteen financial years the account either pays out or extends in five-year blocks, indefinitely. This section sets out what the scheme is and who may open it; the sections that follow take up the deposit rules, the interest machinery, the loan and withdrawal ladder, and maturity.",
      },
      {
        kind: "quote",
        label: "PPF Act 1968 / PPF Rules 2019 — who may open",
        text: "Any resident Indian may open a PPF account — an adult in his own name, or a guardian on behalf of a minor. Only one PPF account per person. NRI cannot open; an existing account held on becoming NRI runs to maturity without extension. HUF cannot open.",
        decode: "One person, one PPF, for life. Anyone can hold it — child, adult, senior — and it travels free between post offices and authorised banks.",
        source: "PPF Act 1968 / PPF Rules 2019",
      },
      {
        kind: "concept",
        title: "Why PPF exists",
        lead: "1968: a provident fund for those without one",
        body: [
          "PPF was introduced in 1968 by the National Savings Institute as a long-term savings-cum-tax-saving instrument for the unorganised sector — Indians without an employer's EPF. The aim was a sovereign-guaranteed, tax-free retirement corpus for every citizen, not only the salaried.",
          "The fifteen-year lock-in forces the discipline, the EEE status rewards it, and the extension feature lets the corpus grow indefinitely. Over the decades PPF has become the bedrock of middle-class savings — every salaried Indian has at least one — and India Post, along with SBI and a few other authorised banks, is a primary distributor.",
        ],
        points: [
          "Introduced — 1968, by the National Savings Institute",
          "Purpose — a tax-free retirement corpus for those without EPF",
          "Distributors — India Post, SBI and other authorised banks",
          "Design — 15-year lock-in, then 5-year extension blocks",
        ],
        source: "PPF Act 1968 · the chapter's scheme background",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Who may open — the short list",
        lead: "One per person, no joint accounts, three bars",
        body: [
          "Any resident Indian may open a PPF account — an adult in his or her own name, or a guardian on behalf of a minor, whom the guardian runs until majority. One person may hold only one PPF, and joint accounts are not permitted.",
          "Three classes stay outside. An NRI cannot open. An existing account held on becoming an NRI runs to maturity but cannot be extended. And an HUF cannot open. The one-per-person bar is lifelong — a second PPF in the same name cannot be opened at another office or bank.",
        ],
        points: [
          "Adult — own name; minor — through the guardian",
          "One account per person; joint accounts not permitted",
          "NRI — cannot open; an existing account runs to maturity without extension",
          "HUF — cannot open",
        ],
        source: "PPF Rules 2019, Rule 4",
        origin: "manual",
      },
      {
        kind: "steps",
        title: "The opening file — what the counter takes",
        items: [
          {
            title: "PPF Account Opening Form (Form A)",
            text: "Completed with the depositor's personal and KYC details.",
          },
          {
            title: "KYC documents",
            text: "Aadhaar, PAN, photograph and address proof.",
          },
          {
            title: "The initial deposit",
            text: "Rs 500 minimum — the same figure that must return every financial year.",
          },
          {
            title: "Nomination (Form E)",
            text: "Recommended at opening; a registered nomination is the fastest death-claim settlement there is.",
          },
        ],
        source: "PPF Rules 2019 — documentation at opening",
      },
      {
        kind: "factgrid",
        title: "PPF at a glance",
        facts: [
          { label: "Introduced", value: "1968, by the National Savings Institute" },
          { label: "Law", value: "PPF Act 1968 · PPF Rules 2019" },
          { label: "Accounts", value: "One per person; joint not permitted" },
          { label: "Yearly band", value: "Rs 500 to Rs 1.5 lakh, in up to 12 installments" },
          { label: "Today's rate", value: "7.1% p.a., compounded yearly (Nov 2026)" },
        ],
        source: "PPF Rules 2019 · India Post website — Saving Schemes, Nov 2026",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the deposit rules (the scheme's yearly discipline)
  // ==========================================================================
  {
    heading: "Deposit rules",
    source: "PPF Rules 2019, Rule 5 — deposits",
    blocks: [
      {
        kind: "para",
        text: "One number keeps a PPF alive and one number caps it: Rs 500 and Rs 1.5 lakh. Between them the depositor may deposit in a lump sum or in installments — and the one thing he must never do is skip a year.",
      },
      {
        kind: "quote",
        label: "PPF Rules 2019, Rule 5 — deposits",
        text: "Minimum Rs 500 per financial year; maximum Rs 1.5 lakh; deposits in a lump sum or up to 12 installments. A missed year deactivates the account; revival requires the missed deposits plus Rs 50 per year of default.",
        decode: "Rs 500 keeps the account alive; Rs 1.5 lakh is the yearly ceiling (also the 80C cap). Skip a year and the account goes to sleep — wake it with the arrears plus Rs 50 a year.",
        source: "PPF Rules 2019, Rule 5",
      },
      {
        kind: "concept",
        title: "The yearly band — Rs 500 to Rs 1.5 lakh",
        lead: "Twelve installments at most; above the cap, nothing",
        body: [
          "Every financial year the account must receive at least Rs 500 — the mandatory minimum — and may receive up to Rs 1.5 lakh, deposited in a lump sum or spread over as many as twelve installments. Money paid above the cap earns nothing and gets no 80C: the ceiling is hard.",
          "The Rs 1.5-lakh ceiling and the 80C deduction cap are the same figure, which is why the maximum is also the tax-optimal deposit. A depositor who cannot reach the maximum deposits what he can — the Rs 500 keeps the account in good standing.",
        ],
        points: [
          "Minimum — Rs 500 a financial year, mandatory",
          "Maximum — Rs 1.5 lakh; above it, no interest and no 80C",
          "Installments — up to 12 a year",
        ],
        source: "PPF Rules 2019, Rule 5 · PPF Scheme rules — deposits",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The missed year — deactivation and revival",
        lead: "The account sleeps; it never dies by itself",
        body: [
          "Miss the Rs 500 in any financial year and the account is deactivated — it exists, but it does not work. Revival means paying the missed deposits of every defaulted year, plus a penalty of Rs 50 per year of default.",
          "Deactivation is reversible: the account is never killed by a missed year, only put to sleep, and the depositor who revives it recovers the original opening date, the whole tenure and the interest record with it.",
        ],
        points: [
          "Missed year — the account is deactivated",
          "Revival — the missed deposits plus Rs 50 per year of default",
          "Opening date — preserved through revival",
        ],
        source: "PPF Rules 2019, Rule 5",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — Mrs. Rao's Rs 4,500: the small saver's arithmetic",
        text: "Mrs. Rao, 30, opens a PPF at the post office and deposits Rs 4,500 every year before the 5th of April. Over 15 years she puts in Rs 67,500 and the corpus grows to about Rs 1.22 lakh — roughly Rs 54,500 of interest, every rupee of it tax-free under EEE, with the 80C claims adding up across the years. Her colleague deposits the same Rs 4,500 on the 12th of April: the sum misses the 5th, so each year loses about a month's interest (4,500 x 7.1% / 12 = Rs 26.60) — small at her scale, but the same discipline gap applied to Rs 1.5 lakh is Rs 887.50 a year. Small, early and regular beats large and late.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — interest and tax (the 5th-of-the-month machinery)
  // ==========================================================================
  {
    heading: "Interest and tax",
    source: "PPF Rules 2019, Rule 7 — interest · Income-tax Act, Sections 80C and 10",
    blocks: [
      {
        kind: "para",
        text: "PPF interest runs on one rule the examiner never tires of: the minimum balance between the fifth day of the month and its end. Learn the rule with the date attached — the 5th, not the 10th — and learn beside it the tax story, because PPF is EEE like SSY and EPF and unlike almost everything else on the shelf.",
      },
      {
        kind: "quote",
        label: "PPF Rules 2019, Rule 7 — interest",
        text: "Interest at the notified rate, 7.1% per annum compounded yearly (India Post website, Nov 2026), is calculated on the minimum balance between the 5th and the end of each month and is credited at the end of the financial year.",
        decode: "PPF's cut-off is the 5th (SB's is the 10th). The full year's money should be in before 5 April; everything deposited after the 5th of any month earns nothing for that month.",
        source: "India Post website — Saving Schemes, Nov 2026; PPF Rules 2019, Rule 7",
      },
      {
        kind: "concept",
        title: "The 5th-of-the-month rule",
        lead: "Deposit by the 5th, or the month pays nothing",
        body: [
          "Interest accrues at 7.1% per annum, compounded yearly, on the minimum balance held between the fifth day and the last day of each month. A deposit made on or before the 5th counts in that month's minimum; a deposit made later counts only from the next month. The interest is credited once a year, at the end of the financial year.",
          "The habit this rule creates is the single highest-return move in PPF: the whole year's contribution, in before the 5th of April. Rs 1.5 lakh deposited by 5 April earns a full year — Rs 10,650; the same money deposited on the 12th misses April entirely. And never confuse the two cut-offs: PPF's is the 5th, the savings account's is the 10th.",
        ],
        points: [
          "Rate — 7.1% p.a., compounded yearly (Nov 2026)",
          "Basis — minimum balance between the 5th and the month's end",
          "Credit — once a year, at financial year end",
          "Habit — the year's money in before 5 April",
          "Not the 10th — that cut-off belongs to the savings account",
        ],
        source: "PPF Rules 2019, Rule 7 · India Post website — Saving Schemes, Nov 2026",
        origin: "current",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the 5th of April: Rs 887.50 a year, about Rs 22,000 over 15",
        text: "Mrs. Patel deposits the full Rs 1.5 lakh on 5 April; her colleague deposits the same on 12 April. The 5th-April money counts in April's minimum balance and earns a full year at 7.1%: Rs 10,650. The 12th-April deposit misses April's minimum, so it effectively starts earning from May — one month's interest, Rs 887.50, lost each year; compounded across 15 deposits, the single habit is worth roughly Rs 22,000 of corpus. This is also why the chapter's Rs 40.26 lakh and the start-of-year computation of Rs 40.68 lakh differ — deposit-timing conventions; both round to the exam answer, 'about Rs 40 lakh'.",
      },
      { kind: "stats" },
      {
        kind: "table",
        title: "What the deposit habit earns — PPF growth at 7.1%",
        columns: [
          "Yearly deposit (before 5 April)",
          "Principal over 15 years",
          "Approx maturity",
          "Approx interest",
        ],
        rows: [
          ["Rs 500 (minimum)", "Rs 7,500", "Rs 13,560", "Rs 6,060"],
          ["Rs 4,500", "Rs 67,500", "Rs 1,22,000", "Rs 54,500"],
          ["Rs 12,500", "Rs 1,87,500", "Rs 3,39,000", "Rs 1,51,500"],
          ["Rs 1,50,000 (maximum)", "Rs 22,50,000", "Rs 40,68,000", "Rs 18,18,000"],
        ],
        source: "Computed at the official 7.1%, yearly compounding",
        note: "Factor: about 27.12 per rupee of yearly deposit, deposited at the start of each FY at 7.1% annual compounding. Depositing late in the year lowers the figure — the same Rs 1.5 lakh paid at year-ends gives about Rs 38 lakh. The exam-safe soundbite for Rs 1.5 lakh a year: 'about Rs 40 lakh'.",
      },
      {
        kind: "definition",
        term: "EEE — Exempt, Exempt, Exempt",
        text: "PPF's tax status, shared with SSY and EPF. The deposit qualifies for the Section 80C deduction (up to Rs 1.5 lakh a year); the interest credited each year is exempt; the maturity amount is exempt. No tax touches the corpus at any of the three stages — going in, while growing, or coming out.",
        source: "PPF Rules 2019, read with Income-tax Act, Sections 80C and 10",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — the liquidity ladder: loan, withdrawal, premature closure
  // ==========================================================================
  {
    heading: "Loan, withdrawal and premature closure",
    source: "PPF Rules 2019, Rules 9 and 12 — loan, withdrawal and premature closure",
    blocks: [
      {
        kind: "para",
        text: "PPF is a fifteen-year lock, but the rules build a ladder of liquidity into it: nothing in the first two years, a loan window in years three to six, one withdrawal a year from year seven — and full early exit only on narrow grounds, at a price. The two facilities never overlap: the loan window shuts exactly where withdrawal opens.",
      },
      { kind: "diagram", diagramId: "ch20-ppf-15-year-journey" },
      {
        kind: "quote",
        label: "PPF Rules 2019 — the loan provision",
        text: "A loan is available from the 3rd to the 6th financial year, up to 25% of the balance at the end of the second preceding year, at 2% above the PPF rate (9.1% now), repayable within 36 months.",
        decode: "A four-year loan window that opens at year 3 and shuts at year 6 — after that, withdrawals take over. The base is the two-years-prior balance, never the current one.",
        source: "PPF Rules 2019 — loan provision",
      },
      {
        kind: "concept",
        title: "The loan window — years three to six",
        lead: "A quarter of an old balance, at the rate plus two",
        body: [
          "From the third to the sixth financial year the depositor may borrow against the account: up to 25% of the balance at the end of the second preceding financial year. In year three, that means a quarter of the year-one closing balance — an old, settled figure, never the current balance and never the maturity value.",
          "The loan is priced at 2% above the PPF rate — 9.1% at the current 7.1% — and must be repaid within thirty-six months, failing which it is adjusted against the account balance. After year six the window shuts for good: from year seven the account pays out by withdrawal instead.",
        ],
        points: [
          "Window — the 3rd to the 6th financial year; no loan in years 1-2 or after 6",
          "Quantum — up to 25% of the second-preceding-year closing balance",
          "Price — PPF rate + 2% (9.1% now)",
          "Repayment — within 36 months, else adjusted against the balance",
        ],
        source: "PPF Rules 2019, Rule 9",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "PPF Rules 2019 — the withdrawal provision",
        text: "From the 7th financial year, up to 50% of the balance at the end of the fourth preceding financial year (or the immediately preceding year, whichever is lower) may be withdrawn, once a year.",
        decode: "After year 7 the account starts paying back — half of an old balance, once a year, no questions asked.",
        source: "PPF Rules 2019 — withdrawal provision",
      },
      {
        kind: "concept",
        title: "Withdrawal from year seven",
        lead: "Half of an old balance, once a year",
        body: [
          "From the seventh financial year the depositor may make one withdrawal a year, of up to 50% of the balance at the end of the fourth preceding financial year — or of the immediately preceding year's balance, whichever is lower. The older-of-two measure keeps the withdrawal tied to a settled figure.",
          "The withdrawal does not close the account; the corpus left behind keeps earning the notified rate until maturity. That is the difference from the loan: a loan is borrowed money that must return, a withdrawal is the depositor's own money leaving for good.",
        ],
        points: [
          "From — the 7th financial year",
          "Quantum — up to 50% of the 4th-preceding-FY balance (or the immediately preceding year's, whichever is lower)",
          "Frequency — once a financial year",
          "The account — continues to maturity",
        ],
        source: "PPF Rules 2019 — withdrawal provision",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "PPF Rules 2019 — premature closure",
        text: "Premature closure is allowed after 5 financial years only for the higher education of the account holder or children, serious illness of the holder, spouse or children, or purchase/construction of a residential house (once). The interest paid is 1% lower than the notified rate.",
        decode: "Five years plus one of three grounds — and the price is a 1% haircut on the whole rate (6.1% instead of 7.1%). It is a last resort, not a liquidity feature.",
        source: "PPF Rules 2019 — premature closure provision",
      },
      {
        kind: "concept",
        title: "Premature closure — five years, three grounds, one per cent",
        lead: "The priced exit",
        body: [
          "Since 2018 the account may be closed before fifteen years — but only after five financial years have run, and only on three grounds: the higher education of the account holder or his children; the treatment of serious, life-threatening illness of the holder, spouse or children; or the purchase or construction of a residential house, allowed once.",
          "The price is printed in the rule: interest is paid at 1% below the notified rate — 6.1% instead of 7.1% — for the entire period. Premature closure is a last resort, not a liquidity feature; the ladder above, loan first and withdrawal later, is what the rules expect the depositor to use.",
        ],
        points: [
          "Eligibility — after 5 completed financial years",
          "Grounds — education; serious illness; house purchase or construction (once)",
          "Price — 1% off the rate: 6.1% instead of 7.1%",
        ],
        source: "PPF Rules 2019, Rule 12",
        origin: "manual",
      },
    ],
  },

  // ==========================================================================
  // SECTION 5 — maturity, the three doors, death, transfer, comparisons
  // ==========================================================================
  {
    heading: "Maturity and extension",
    source: "PPF Rules 2019, Rule 11 — maturity and extension",
    blocks: [
      {
        kind: "para",
        text: "Fifteen financial years after opening, the depositor stands at a fork with three paths: take everything and close, extend with fresh deposits, or extend without them. Two of the three keep the 7.1% engine running — and the fork repeats every five years, indefinitely.",
      },
      {
        kind: "quote",
        label: "PPF Rules 2019, Rule 11 — maturity and extension",
        text: "On maturity (15 financial years) the depositor may withdraw everything, extend in 5-year blocks with fresh deposits (Form H, within one year of maturity), or extend without deposits — in which case up to 60% of the balance may be withdrawn each year. The blocks repeat indefinitely.",
        decode: "Fifteen years is only the first innings. 'Forever PPF' is real: with-deposit extensions keep the 80C stream alive; without-deposit extensions turn it into a pension tap at 60% a year.",
        source: "PPF Rules 2019, Rule 11",
      },
      { kind: "diagram", diagramId: "ch20-ppf-maturity-options" },
      {
        kind: "concept",
        title: "The maturity clock",
        lead: "Fifteen financial years, counted from the end of the opening year",
        body: [
          "The account matures fifteen financial years from the end of the financial year in which it was opened. Opened on 1 April 2025, it matures on 31 March 2041 — fifteen full years, 2025-26 to 2039-40. Opened on 31 March 2025, it matures on 31 March 2040, because the opening financial year itself counts as year one.",
          "The clock is fiscal, and it never resets — a point the transfer card below completes.",
        ],
        points: [
          "Tenure — 15 financial years from the end of the opening FY",
          "Opened 1 April 2025 — matures 31 March 2041",
          "Opened 31 March 2025 — matures 31 March 2040 (the opening FY is year 1)",
        ],
        source: "PPF Rules 2019 — tenure provision · the chapter's worked dates",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The three doors after maturity",
        lead: "Close, extend with deposits, or extend without",
        body: [
          "Door one: withdraw the entire balance and close the account. Door two: extend for a five-year block with fresh deposits — the depositor files Form H within one year of maturity, deposits of up to Rs 1.5 lakh a year continue with the 80C benefit, and the compounding runs on. Door three: extend without deposits — the existing balance keeps earning the notified rate, and one withdrawal a year of up to 60% of the balance at the start of the block is allowed.",
          "The five-year block, once chosen, can be repeated indefinitely — this is how a fifteen-year product becomes a retirement corpus. The with-deposit extension keeps the tax-saving stream alive; the without-deposit extension is the pension mode: the corpus earns while paying out.",
        ],
        points: [
          "Door one — withdraw all and close",
          "Door two — extend with deposits: Form H within 1 year; 80C continues",
          "Door three — extend without deposits: up to 60% of the block-start balance, one withdrawal a year",
          "Blocks — repeatable indefinitely",
        ],
        source: "PPF Rules 2019, Rule 11 · PPF Scheme rules — extension",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Death and transfer",
        lead: "The account closes with the depositor; it moves with the depositor's life",
        body: [
          "On the depositor's death the account is closed and the balance is paid to the nominee or the legal heirs. The nominee cannot continue the account — PPF is one person's account from first day to last.",
          "While the depositor lives, the account moves freely: transfer from one post office or authorised bank to another is free of cost. The account number may change on transfer; the original opening date is preserved, so the fifteen-year clock never resets.",
        ],
        points: [
          "Death — the account is closed; balance to nominee or legal heirs",
          "Nominee — cannot continue the account",
          "Transfer — free of cost, post office or bank to post office or bank",
          "On transfer — the number may change; the opening date is preserved",
        ],
        source: "PPF Rules 2019 — death and transfer provisions",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "PPF beside ELSS and EPF",
        lead: "The 80C shelf, and who each product serves",
        body: [
          "PPF and ELSS are the two great 80C instruments. PPF offers 7.1% guaranteed, a fifteen-year lock-in and EEE status — the conservative choice. ELSS offers 12 to 15% expected, market-linked, with a three-year lock-in — the aggressive choice. The balanced 80C portfolio splits between them: PPF for the debt portion, ELSS for the equity.",
          "Beside EPF the contrast is about who may join. EPF belongs to salaried employees — mandatory where the salary is below Rs 15,000 in an EPF-covered establishment — while PPF is for everyone, including the self-employed and professionals. Both carry EEE status. EPF's rate, 8.25%, runs slightly higher; PPF's 7.1% is the more stable, and the more universal.",
        ],
        points: [
          "PPF vs ELSS — 7.1% guaranteed and a 15-year lock-in against 12-15% expected and 3 years",
          "Strategy — split: PPF the debt portion, ELSS the equity",
          "PPF vs EPF — EPF salaried-only (mandatory under Rs 15,000 salary in covered establishments); PPF for everyone",
          "Rates — EPF 8.25% slightly higher; PPF 7.1% more stable; both EEE",
        ],
        source: "The chapter's comparisons with ELSS and EPF",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The examiner's six cuts",
        text: "One: PPF interest uses the minimum balance between the 5th and the month's end — the savings account uses the 10th; the swap is the classic trap. Two: the loan window is years 3-6 only — no loan in years 1-2, none after year 6. Three: the loan base is 25% of the balance TWO YEARS PRIOR — never the current balance. Four: withdrawal from year 7 is up to 50% of the 4th-preceding-FY balance (or the immediately preceding year's, whichever is lower), once a year. Five: a missed year deactivates but never kills the account — revival is the missed deposits plus Rs 50 a year. Six: premature closure needs 5 completed FYs AND one of three grounds, and it costs 1% of rate — 6.1% instead of 7.1%.",
      },
    ],
  },
];
