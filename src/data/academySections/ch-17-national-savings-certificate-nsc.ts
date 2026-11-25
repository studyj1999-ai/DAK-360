/**
 * DAK 360 — Chapter 17 — National Savings Certificate (NSC)
 * ─────────────────────────────────────────────────────────────────────────────
 * A POSB scheme chapter, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the scheme's own structure — the certificate and its rules,
 *      then the annual compounding and the maturity arithmetic, then the
 *      rolling 80C (the scheme's signature), then maturity and premature
 *      encashment with the scheme set against the 5-year TD and ELSS.
 *   2. TODAY'S RATE IS THE PRIMARY STORY. The India Post website (Nov 2026)
 *      notifies 7.7% compounded annually — the same figure the chapter
 *      carries, so the scheme's own rate needs no compare block.
 *   3. The maturity arithmetic follows the enrichment's exact year-by-year
 *      ledger: Rs 1,000 matures at Rs 1,449.03 and Rs 1.5 lakh at
 *      Rs 2,17,355 (1.077 to the fifth power is 1.449). The study pack's
 *      rounded "1.4473 factor" is not used.
 *   4. Study pack and enrichment material (Manual Vault entries, fact
 *      tables, case studies, exam traps, rapid-fire oneliners) is woven into
 *      the exact concept it belongs to; nothing homeless, nothing twice.
 *
 * Facts policy: every figure below is printed in the NSC (VIII Issue) Rules
 * 2019 material, the chapter's study pack or enrichment, or the India Post
 * website extract those files carry. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "The National Savings Certificate (NSC) is the small savings family's five-year tax-saving certificate: the current VIII Issue compounds the purchase price at 7.7% a year and pays everything at maturity — Rs 1,000 becomes Rs 1,449 — while its signature feature, the rolling 80C, keeps generating fresh deduction room out of the certificate's own reinvested interest for four of its five years.",
  why: "NSC is the most tax-efficient Section 80C instrument among the small savings schemes and, at the same time, the strictest lock-in — no voluntary exit at any price. The compounding arithmetic, the rolling 80C ledger and the encashment exceptions are all asked straight from the rules.",
  example: "Mr. Sharma, a salaried employee in the 30% slab, buys an NSC of Rs 1.5 lakh across the counter in April. His 80C claim that year saves him about Rs 46,800; the year's accrued interest of Rs 11,550 becomes next year's deduction, and the year after that the interest on the interest — one certificate feeding the return for five straight years.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the certificate itself, its rules and its paper machinery
  // ==========================================================================
  {
    heading: "The National Savings Certificate (VIII Issue)",
    source: "Syllabus topic · NSC (VIII Issue) Rules 2019, Government Savings Promotion Act 1873",
    blocks: [
      {
        kind: "para",
        text: "A National Savings Certificate is bought across the counter for as little as Rs 1,000: the interest compounds inside the certificate year after year, and the whole value — principal plus every rupee of interest — is paid at the end of five years. The certificate on sale today is the VIII Issue; the old 6-year and 10-year issues are history. NSC runs under the Government Savings Promotion Act, 1873, and the NSC (VIII Issue) Rules, 2019, with the sovereign guarantee of the Government of India behind every certificate, and it is one of the most popular Section 80C instruments in the country.",
      },
      {
        kind: "quote",
        label: "NSC Rules 2019 (VIII Issue) — who may buy, how much",
        text: "A single adult, jointly by up to three adults, by a guardian for a minor, or by a minor above 10 in own name. Minimum Rs 1,000 in multiples of Rs 100; no maximum. NRI and HUF not eligible.",
        decode:
          "The VIII Issue is the current 5-year certificate. Rs 1,000 is the floor and there is no ceiling — the Rs 1.5 lakh you hear about is the 80C cap on tax, not a scheme cap.",
        source: "NSC (VIII Issue) Rules 2019 under the Government Savings Promotion Act, 1873",
      },
      {
        kind: "concept",
        title: "Who may buy — and who owns the tax file",
        lead: "Four purchasers, one barred pair, and the first-name rule",
        body: [
          "The doors are the family's standard doors: a single adult, up to three adults jointly, a guardian for a minor, and a minor above ten buying in his or her own name. Non-resident Indians and HUFs stay outside.",
          "Where a certificate is held jointly, the first holder is treated as the owner for income-tax purposes — the interest and the 80C claims sit with holder one — and on the first holder's death the surviving holder becomes the owner.",
        ],
        points: [
          "Single adult, or jointly — up to three adults",
          "Guardian — for a minor; minor above 10 — in own name",
          "Not eligible — NRI and HUF",
          "Joint certificate — the first holder owns the tax file",
          "On the first holder's death — the surviving holder becomes the owner",
        ],
        source: "NSC Rules 2019, Rules 3 and 12",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Pledge — collateral a bank will take",
        lead: "The certificate you cannot encash, you can borrow against",
        body: [
          "NSC may be pledged as security for loans from banks, cooperative societies and the post office itself. The pledge is registered at the issuing office on application, and released when the loan is cleared.",
          "Banks accept it readily — the paper with no voluntary exit still holds value as collateral.",
        ],
        points: [
          "Pledge to — banks, cooperative societies, the post office",
          "Registered — at the issuing office",
          "Released — when the loan is repaid",
        ],
        source: "NSC Rules 2019, Rule 4",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Transfer and the lost certificate",
        lead: "No gifts between the living; Form NC-71 for the lost paper",
        body: [
          "Transfer from one person to another is allowed only on the death of the holder — to the nominee or legal heir — or by an order of a court; there is no transfer during the holder's lifetime. NSC is not a gift instrument.",
          "A lost certificate is replaced with a duplicate on application in Form NC-71: the issuing office verifies and issues the duplicate, and the lost original stands cancelled.",
        ],
        points: [
          "Transfer — only on death, or by an order of a court",
          "No transfer — during the holder's lifetime",
          "Lost certificate — Form NC-71",
          "Duplicate — issued after verification; the original cancelled",
        ],
        source: "NSC Rules 2019 — transfer provision · Rule 10",
        origin: "manual",
      },
      {
        kind: "definition",
        term: "National Savings Certificate (NSC)",
        text: "The small savings family's five-year tax-saving certificate (current VIII Issue): interest compounds annually inside the certificate and the whole maturity value is paid at the end of five years, while both the principal and the reinvested interest earn Section 80C deductions.",
        source: "NSC (VIII Issue) Rules 2019",
      },
      { kind: "stats" },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the interest: annual compounding, the maturity arithmetic
  // ==========================================================================
  {
    heading: "Interest — compounded annually, payable at maturity",
    source: "NSC Rules 2019, Rule 7 · India Post website — Saving Schemes",
    blocks: [
      {
        kind: "para",
        text: "One line of the rules carries the whole interest story: the notified rate, 7.7% per annum at present, compounded annually, with the maturity amount paid after five years. The rate is fixed at purchase for the full tenure, and the interest never leaves the certificate — each year it is added to the balance, and the next year's interest is calculated on the sum.",
      },
      {
        kind: "quote",
        label: "NSC interest — 7.7% compounded yearly, payable at maturity",
        text: "Interest at the notified rate is compounded annually and reinvested; the maturity amount is paid after 5 years. The current notified rate is 7.7% per annum (India Post website, Nov 2026), fixed at purchase for the full tenure.",
        decode:
          "One line, three facts: 7.7%, yearly compounding, everything paid at maturity. Per Rs 1,000 that is Rs 1,449 at the end of year 5 — Rs 449 of interest.",
        source: "India Post website — Saving Schemes, Nov 2026 · NSC Rules 2019, Rule 7",
      },
      {
        kind: "concept",
        title: "Rs 1,000 becomes Rs 1,449",
        lead: "The five-year multiplier is 1.449 — any purchase price times it is the maturity value",
        body: [
          "At 7.7% compounded annually, one rupee grows to 1.449 in five years, so the maturity value is simply 1.449 times the purchase price: Rs 1,000 matures at Rs 1,449, and Rs 1.5 lakh — the 80C-sized purchase — matures at Rs 2,17,355.",
          "Because the compounding is annual, the balance steps up once a year and the fifth year's interest is the largest slice. It is also the slice that gets no 80C — a distinction the next section turns into the scheme's signature lesson.",
        ],
        points: [
          "Multiplier — 1.449 times the purchase price",
          "Rs 1,000 — Rs 1,449 (interest Rs 449)",
          "Rs 1.5 lakh — Rs 2,17,355",
          "Annual steps — the fifth year's slice is the largest",
        ],
        source: "Computed at the official 7.7%, annual compounding · India Post website, Nov 2026",
        origin: "current",
      },
      {
        kind: "table",
        title: "Rs 1,000 through five years — the year-by-year ledger",
        columns: ["Year", "Closing value of Rs 1,000", "Interest earned that year", "That interest's 80C status"],
        rows: [
          ["Year 1 (investment year)", "Rs 1,077.00", "Rs 77.00", "Eligible — claimed the next FY, alongside the Rs 1,000 principal claimed in the investment year"],
          ["Year 2", "Rs 1,159.93", "Rs 82.93", "Eligible — claimed the next FY"],
          ["Year 3", "Rs 1,249.24", "Rs 89.31", "Eligible — claimed the next FY"],
          ["Year 4", "Rs 1,345.43", "Rs 96.19", "Eligible — claimed the next FY"],
          ["Year 5 (maturity)", "Rs 1,449.03", "Rs 103.60", "NOT eligible — paid out at maturity and taxable"],
        ],
        note: "Same ledger for Rs 1.5 lakh: interest 11,550 / 12,439 / 13,397 / 14,429 / 15,540; maturity Rs 2,17,355.",
        source: "Computed at the official 7.7%, annual compounding",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The compounding trap",
        text: "NSC compounds ANNUALLY — the 5-year TD compounds quarterly and SCSS merely PAYS quarterly; never mix compounding frequency with payout rhythm, for the options swap them deliberately. And because NSC compounds only once a year, a TD with a lower headline rate can still edge it on raw maturity — the comparison card at the end of this chapter shows by how little.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the rolling 80C, the scheme's signature feature
  // ==========================================================================
  {
    heading: "The rolling 80C — NSC's signature feature",
    source: "NSC Rules 2019, Rule 8, read with Section 80C of the Income-tax Act",
    blocks: [
      {
        kind: "para",
        text: "What separates NSC from every other 80C instrument is that the certificate keeps generating fresh deduction room out of its own interest. The purchase is claimed once, at the start; the interest accrued in each of the first four years is deemed reinvested and claimed in its own right; only the fifth year's interest — paid out at maturity — gets nothing.",
      },
      {
        kind: "quote",
        label: "The rolling 80C — NSC's signature feature",
        text: "The investment qualifies for 80C in the year of investment. The interest reinvested in years 2-4 is treated as fresh investment and also qualifies for 80C (within the overall Rs 1.5 lakh cap). The final year's interest is paid out at maturity — it is taxable and gets no 80C.",
        decode:
          "No other instrument does this: the certificate keeps generating new 80C claims out of its own interest, for four of the five years. Year 5's interest is the only taxable slice.",
        source: "NSC Rules 2019, Rule 8, read with Income-tax Act, Section 80C",
      },
      { kind: "diagram", diagramId: "ch17-nsc-rolling-80c" },
      {
        kind: "concept",
        title: "Declare the interest, claim the deduction",
        lead: "No TDS does not mean no tax",
        body: [
          "The post office deducts no TDS on NSC. The tax law still sees the reinvested interest as income first and investment second: each year's return should show that year's accrued interest as income from other sources, with the matching 80C claim in each of the first four years.",
          "In the fifth year the final interest is paid out at maturity — taxable, with no 80C and no TDS. 'No TDS' has never meant 'no tax'; it only moves the reporting duty to the depositor.",
        ],
        points: [
          "No TDS — deducted at source",
          "Show — each year's accrued interest as income",
          "Claim — the matching 80C in years 1-4",
          "Year 5 — taxable at maturity, no 80C",
        ],
        source: "NSC Rules 2019 read with the Income-tax Act, Section 80C",
        origin: "current",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — Mr. Sharma's rolling 80C ledger: Rs 2.02 lakh of deductions from one certificate",
        text: "Mr. Sharma, in the 30% slab, buys an NSC of Rs 1.5 lakh. In the first financial year the 80C claim on the full principal saves about Rs 46,800 with cess. Then the certificate feeds the return for four more years: each year's accrued interest is deemed reinvested and claimed in the following financial year, adding Rs 51,815 of deductions, so the claims sum to Rs 2,01,815 across five years — about Rs 60,500 of tax saved at 30%, roughly Rs 63,000 with cess. Only the final year's interest, Rs 15,540, is taxable at maturity, with no TDS deducted at source. One certificate, five consecutive 80C claims — the principal once and the interest four times.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The 80C traps",
        text: "The rolling 80C covers the interest of years 1-4 only — the year-5 interest gets no 80C and is taxable at maturity. There is no maximum investment: Rs 1.5 lakh is the 80C cap, not a scheme ceiling. And 'no TDS' is not 'no tax' — the accrued interest must still be declared annually in the return.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — maturity, premature encashment, and the rivals
  // ==========================================================================
  {
    heading: "Maturity and premature encashment",
    source: "NSC Rules 2019, Rules 7 and 11 — maturity and premature encashment",
    blocks: [
      {
        kind: "para",
        text: "The certificate has two endings. The one the holder chooses arrives at five years, when the maturity value lands in the savings account by itself. The other is forced — and before five years it opens only for death, a court or the law itself, never for a price.",
      },
      {
        kind: "concept",
        title: "Maturity — the money lands by itself",
        lead: "Auto-credit at five years; to continue, buy a fresh certificate",
        body: [
          "On completion of five years the maturity value — principal plus the compounded interest — is credited to the linked savings account automatically.",
          "The tenure is fixed and cannot be extended. A depositor who wants to continue simply buys a fresh NSC with the maturity amount, at the rate then prevailing — the same route a first-time buyer takes.",
        ],
        points: [
          "Maturity — five years, fixed",
          "Payment — auto-credit to the linked savings account",
          "Extension — none; a fresh certificate instead",
          "Reinvestment — at the rate prevailing on the new purchase date",
        ],
        source: "NSC Rules 2019, Rule 7",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "Premature encashment — the only three doors",
        text: "A certificate shall not be encashed before maturity except on the death of the holder, under an order of a court, or on seizure by an authority empowered by law.",
        decode:
          "The strictest lock-in in POSB — there is no voluntary exit at any price, so no penalty percentage exists to quote. Plan the five years before signing; the three doors that open early all need papers, not payment.",
        source: "NSC (VIII issue) rules",
      },
      {
        kind: "concept",
        title: "NSC and the 5-year TD — tax or liquidity",
        lead: "Two 80C products, a hundred and thirty-seven rupees apart",
        body: [
          "Both are Section 80C instruments with five-year tenures, and on raw maturity they are a coin toss. At the current official rates, Rs 1.5 lakh in NSC at 7.7% compounded annually matures at Rs 2,17,355; the 5-year TD at 7.5% compounded quarterly matures at Rs 2,17,492 — the TD wins by Rs 137, because quarterly compounding edges out the higher headline rate.",
          "The real difference is elsewhere. NSC wins on tax — the rolling 80C is worth about Rs 2 lakh of extra deductions over the five years — and it can be pledged as collateral. The TD wins on liquidity: it can be closed prematurely after six months, at the savings-bank rate, where NSC has no voluntary exit at all.",
        ],
        points: [
          "NSC — 7.7% compounded annually; TD — 7.5% compounded quarterly",
          "On Rs 1.5 lakh — Rs 137 apart, the TD ahead",
          "NSC — the rolling 80C and pledgeability",
          "TD — exit after six months at the SB rate",
        ],
        source: "NSC and TD scheme rules · India Post website — Saving Schemes, Nov 2026",
        origin: "current",
      },
      {
        kind: "concept",
        title: "Against ELSS — guarantee versus growth",
        lead: "The other 80C route, with market risk attached",
        body: [
          "The Equity-Linked Savings Scheme is the mutual-fund route to Section 80C, and NSC is the sovereign route. ELSS carries market risk — the return can swing or turn negative — while NSC guarantees 7.7% compounded annually under the Government's promise.",
          "ELSS holds the shortest lock-in in the 80C family, three years against NSC's five. The risk-averse saver takes the certificate; the long-horizon wealth builder takes the fund — and remember that the Rs 1.5 lakh cap is shared across 80C instruments in a year.",
        ],
        points: [
          "Both — Section 80C instruments",
          "ELSS — market risk, three-year lock-in",
          "NSC — sovereign guarantee, five-year tenure",
          "The choice — guarantee versus growth",
        ],
        source: "The chapter's comparison notes",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "How the examiner asks NSC",
        text: "Compounding — annual, at 7.7%, payable only at maturity; the TD compounds quarterly and SCSS merely pays quarterly — never mix the two ideas. Rolling 80C — principal in year 1, interest in years 2-4, nothing in year 5. Encashment — only death, court order or statutory seizure; an option offering exit 'after 3 years with penalty' describes the TD, never the NSC. And the current certificate is the VIII Issue, five years — the old 6-year and 10-year issues are history.",
      },
    ],
  },
];
