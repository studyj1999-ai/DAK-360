/**
 * DAK 360 — Chapter 18 — Kisan Vikas Patra (KVP)
 * ─────────────────────────────────────────────────────────────────────────────
 * A POSB scheme chapter, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the scheme's own structure — what KVP is and who may buy
 *      (with the 1988-2011-2014 KYC story), then the doubling period and its
 *      arithmetic, then the plain taxation with the scheme set against NSC
 *      and PPF, then encashment, pledge and transfer.
 *   2. TODAY'S RATE IS THE PRIMARY STORY. The India Post website (Nov 2026)
 *      notifies 7.5% compounded annually and a doubling period of 115
 *      months — the same figures the chapter carries, so the scheme's own
 *      rate needs no compare block.
 *   3. Study pack and enrichment material (Manual Vault entries, fact
 *      tables, case studies, exam traps, rapid-fire oneliners) is woven into
 *      the exact concept it belongs to; nothing homeless, nothing twice.
 *
 * Facts policy: every figure below is printed in the KVP Rules 2019
 * material, the chapter's study pack or enrichment, or the India Post
 * website extract those files carry. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Kisan Vikas Patra (KVP) is the small savings family's money-doubling certificate: a lump sum from Rs 1,000 with no maximum compounds at 7.5% a year and returns exactly twice the purchase price on completion of the notified period — currently 115 months, nine years and seven months. Despite the name, every resident citizen may buy one; there is no 80C, no TDS, and the interest is fully taxable.",
  why: "KVP's promise is its arithmetic — the doubling period is reverse-engineered from the notified rate — and its story is its history: withdrawn in December 2011 as an anonymous-cash instrument and relaunched in November 2014 only after it agreed to know its customer. The doubling period, the PAN threshold and the two-and-a-half-year lock-in are repeated exam material.",
  example: "Mr. Gupta, a 50-year-old shopkeeper, buys a Rs 5 lakh patra in April 2025 for his daughter's wedding. Nothing to calculate and nothing to track: one hundred and fifteen months later, in November 2034, Rs 10 lakh is auto-credited to his savings account.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the certificate, its buyers, and the KYC story
  // ==========================================================================
  {
    heading: "Kisan Vikas Patra — the doubling certificate",
    source: "Syllabus topic · KVP Rules 2019, Government Savings Promotion Act 1873",
    blocks: [
      {
        kind: "para",
        text: "The certificate's name says farmer; its rules say citizen. Kisan Vikas Patra is a savings certificate open to every resident of India, with the simplest contract in the family: one amount in, exactly twice the amount out. Launched in 1988 to encourage the habit of saving in the countryside, it now runs under the Government Savings Promotion Act, 1873, and the Kisan Vikas Patra Rules, 2019 — and the paper certificate of the early years is today an electronic entry in CBS.",
      },
      {
        kind: "quote",
        label: "KVP Rules 2019 — who may buy, how much",
        text: "A single adult, jointly by up to three adults, by a guardian for a minor, or by a minor above 10 in own name. Minimum Rs 1,000 in multiples of Rs 100; no maximum; PAN is mandatory for investment above Rs 50,000. NRI and HUF not eligible.",
        decode:
          "Despite the name, no farmer certificate is needed — any citizen walks in. Rs 1,000 starts a patra; above Rs 50,000 the counter wants your PAN, full stop.",
        source: "KVP Rules 2019 under the Government Savings Promotion Act, 1873",
      },
      {
        kind: "concept",
        title: "No land, no occupation test — the name is heritage",
        lead: "'Kisan' is the scheme's history, not its eligibility",
        body: [
          "The scheme's title is its widest misreading. 'Kisan' is heritage from the 1988 launch, not an eligibility test: nowhere do the rules ask what the purchaser farms, holds or earns. Any resident adult may buy, singly or jointly, and the two barred classes are the family's standard barred classes — non-resident Indians and HUFs.",
          "The examiner's phrasing is direct: 'KVP can be purchased by?' — any resident individual, never 'farmers only'. No option suggesting a landholding test is correct.",
        ],
        points: [
          "'Kisan' — heritage from 1988, not eligibility",
          "Test — none on land or occupation",
          "Barred — NRI and HUF",
        ],
        source: "KVP Rules 2019, Rule 3",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "1988, 2011, 2014 — the KYC story",
        lead: "The scheme that came back only after it agreed to carry identity papers",
        body: [
          "KVP was launched in 1988 to encourage farmers to save. In December 2011 the scheme was discontinued: certificates could be bought anonymously, and the instrument was misused for parking unaccounted money.",
          "It returned in November 2014 only after it agreed to know its customer — KYC was built in, and PAN became mandatory for every purchase above Rs 50,000. The 2011-14 gap remains the examiner's favourite frame for the scheme: the certificate that came back carrying identity papers.",
        ],
        points: [
          "1988 — launched, to encourage saving in the countryside",
          "December 2011 — discontinued, black-money concerns",
          "November 2014 — relaunched, PAN mandatory above Rs 50,000",
        ],
        source: "KVP Rules 2019 — scheme history · the chapter's history notes",
        origin: "book",
      },
      {
        kind: "definition",
        term: "Kisan Vikas Patra (KVP)",
        text: "The money-doubling certificate: a lump-sum purchase that pays exactly twice the purchase price on completion of the notified period — currently 115 months at 7.5% compounded annually. Open to every resident citizen despite the name.",
        source: "KVP Rules 2019",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the counter that asked for PAN",
        text: "A customer walks in to buy a Rs 1 lakh KVP without a PAN card. The counter refuses: since the November 2014 relaunch, PAN is mandatory for every purchase above Rs 50,000 — the anti-black-money condition on which the scheme's comeback was allowed. He returns with his PAN, the certificate is issued in CBS, and the purchase is reported like any other large transaction. The 2011-14 story in one scene: KVP returned only after it agreed to know its customer — 'no KYC certificate' is a dead option.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the doubling period and its arithmetic
  // ==========================================================================
  {
    heading: "The doubling period — 115 months",
    source: "KVP Rules 2019, Rule 7 · India Post website — Saving Schemes",
    blocks: [
      {
        kind: "para",
        text: "KVP's tenure is not fixed in years but by the doubling promise. The Ministry of Finance notifies the rate and the doubling period together — at present 7.5% per annum compounded annually, and a period of 115 months, nine years and seven months. On completion of that period the holder is paid exactly twice the purchase price, credited to the linked savings account.",
      },
      {
        kind: "quote",
        label: "7.5% compounded annually — doubles in 115 months",
        text: "Interest at the notified rate, 7.5% per annum compounded yearly (India Post website, Nov 2026). The amount invested doubles in 115 months (9 years and 7 months).",
        decode:
          "The doubling is the product: money in, exactly double out, no fractions to remember. At 7.5%, (1.075) to the power of 115/12 equals 2.00 — the tenure is reverse-engineered from the rate.",
        source: "India Post website — Saving Schemes, Nov 2026 · KVP Rules 2019, Rule 7",
      },
      {
        kind: "concept",
        title: "How the doubling period is set",
        lead: "The rate and the period are notified together",
        body: [
          "The rate and the period are notified together, and the period is reverse-engineered from the rate: 115 months is simply the time in which a principal doubles at 7.5% compounded annually. When the rate changes, the doubling period changes with it — 115 months is not a fixed constant of the scheme.",
          "Certificates already issued keep their own period. A patra bought today runs to its own 115 months whatever the Ministry notifies afterwards, so the counter quotes the period in force on the date of purchase.",
        ],
        points: [
          "Notified together — the rate and the doubling period",
          "Reverse-engineered — the time in which the principal doubles at the rate",
          "115 months — tied to 7.5%, changes when the rate changes",
          "Issued certificates — keep their own period",
        ],
        source: "KVP Rules 2019, Rule 7 · the notified period",
        origin: "current",
      },
      {
        kind: "table",
        title: "The doubling table — money in, double out",
        columns: ["You invest", "You get at 115 months", "Doubling period"],
        rows: [
          ["Rs 1,000 (minimum)", "Rs 2,000", "115 months"],
          ["Rs 10,000", "Rs 20,000", "115 months"],
          ["Rs 50,000", "Rs 1,00,000", "115 months"],
          ["Rs 1,00,000", "Rs 2,00,000", "115 months"],
          ["Rs 5,00,000", "Rs 10,00,000", "115 months"],
        ],
        note: "115 months = 9 years 7 months. The mathematics: ln 2 / ln 1.075 = 9.583 years, i.e. 115 months at 7.5% — the doubling period is notified afresh whenever the rate changes.",
        source: "India Post website — Saving Schemes, Nov 2026",
      },
      { kind: "diagram", diagramId: "ch18-kvp-doubling-journey" },
      { kind: "stats" },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — Mr. Gupta's wedding fund: April 2025 to November 2034",
        text: "Mr. Gupta buys a Rs 5 lakh patra in April 2025. The doubling clock runs 115 months: April 2025 plus nine years is April 2034, plus seven months is November 2034 — when exactly Rs 10 lakh is auto-credited to his savings account, in time for the wedding. The Rs 5 lakh of interest accrues along the way, about Rs 52,000 a year, and being fully taxable with no TDS it must be declared in each year's return. Had he been forced to encash after two and a half years, he would have been paid at the rate applicable to the period run — no doubling, and the wedding arithmetic would collapse. The doubling is a full-term promise.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — taxation, and the scheme set against NSC and PPF
  // ==========================================================================
  {
    heading: "Taxation — no 80C, no TDS, fully taxable",
    source: "KVP Rules 2019, Rule 13, read with the Income-tax Act",
    blocks: [
      {
        kind: "para",
        text: "KVP is the plain-vanilla scheme of the family: no shelter at entry, none at source. The purchase earns no Section 80C deduction, the post office deducts no TDS, and the interest is fully taxable — year by year, in the holder's own return.",
      },
      {
        kind: "quote",
        label: "Taxation — no 80C, no TDS, fully taxable",
        text: "No Section 80C deduction on the investment. Interest is fully taxable as income from other sources; no TDS is deducted, and the accrued interest must be declared each year in the ITR.",
        decode:
          "KVP suits those in the 0% or 5% slab, or savers whose 80C room is already full — for a high-bracket taxpayer the same money works harder in NSC or PPF.",
        source: "KVP Rules 2019 read with Income-tax Act",
      },
      {
        kind: "concept",
        title: "Why choose KVP — and why avoid it",
        lead: "The saver it fits, and the taxpayer it does not",
        body: [
          "Choose KVP for the simplest guarantee in small savings — money in, double out, no calculations left to the depositor; for the 0% or 5% tax slab, where an 80C deduction is worth little; for the saver whose 80C ceiling is already exhausted elsewhere; and as collateral, for banks accept a pledged patra readily.",
          "Avoid it for the same reasons turned around: no 80C, interest fully taxable, a lock-in of at least two and a half years — and a lower after-tax yield than SCSS or PPF for anyone who pays tax.",
        ],
        points: [
          "Fits — conservative savers and long horizons",
          "Fits — non-taxpayers and savers with 80C already full",
          "Fits — collateral, widely accepted by banks",
          "Avoid — no 80C, taxable interest, 2.5-year floor, lower after-tax yield than SCSS or PPF",
        ],
        source: "The chapter's planning notes · KVP Rules 2019",
        origin: "book",
      },
      {
        kind: "table",
        title: "KVP vs NSC vs PPF — the long-lock-in trio",
        columns: ["Scheme", "Rate (Nov 2026)", "Tenure", "80C", "Interest taxation", "Early exit"],
        rows: [
          ["KVP", "7.5% compounded annually", "115 months (9 yr 7 mo)", "No", "Fully taxable, no TDS — declare annually", "After 2.5 years; death / court / forfeiture any time"],
          ["NSC (VIII Issue)", "7.7% compounded annually", "5 years", "Yes — rolling (years 1-4)", "Year-5 interest taxable; no TDS", "Only death / court / seizure"],
          ["PPF", "7.1% compounded yearly", "15 years (+5-year blocks)", "Yes", "EEE — fully exempt", "After 5 FYs on limited grounds, minus 1%"],
        ],
        note: "Highest rate: NSC. Longest horizon: PPF. Simplest promise: KVP — double in 115 months.",
        source: "India Post website — Saving Schemes, Nov 2026",
      },
      { kind: "diagram", diagramId: "ch18-kvp-vs-nsc" },
    ],
  },

  // ==========================================================================
  // SECTION 4 — encashment, pledge and transfer
  // ==========================================================================
  {
    heading: "Premature encashment, pledge and transfer",
    source: "KVP Rules 2019, Rules 11, 4 and 10 — encashment, pledge, transfer",
    blocks: [
      {
        kind: "para",
        text: "The patra cannot be encashed before two years and six months from its issue — that is the voluntary door, and it is the only one the holder can open alone. Three other doors have no waiting period: death, a pledgee's forfeiture and a court order. Between the living, the certificate never changes hands.",
      },
      {
        kind: "quote",
        label: "Premature encashment — after 2 years 6 months",
        text: "Premature encashment is allowed after 2 years and 6 months from issue. On the death of the depositor, on forfeiture by a pledgee, or on a court order, it may be encashed any time. Voluntary closure after 2.5 years pays interest at the rate applicable to the period the patra has run.",
        decode:
          "Two and a half years is the voluntary door. The death, pledgee and court doors have no waiting period. Leave early by choice and you are paid at the table rate for the period run — no doubling.",
        source: "KVP Rules 2019, Rule 11",
      },
      {
        kind: "concept",
        title: "The rate you get on an early exit",
        lead: "The doubling promise is off the moment you leave early",
        body: [
          "Voluntary encashment after two and a half years pays the rate applicable to the period the patra has actually run — generally lower than the contracted 7.5%. The exit is allowed, therefore, but the doubling is a full-term promise only: leave early and it is off.",
        ],
        points: [
          "Voluntary door — opens at 2 years 6 months",
          "Paid at — the rate applicable to the period run",
          "Generally lower — than the contracted 7.5%",
          "The doubling — off on early exit",
        ],
        source: "KVP Rules 2019, Rule 11",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Pledge — the liquidity valve",
        lead: "Collateral registered at the issuing office",
        body: [
          "A patra may be pledged to a bank, a cooperative society or the post office as loan collateral — education and housing loans are the common uses. The pledge is registered at the issuing post office and released when the loan is cleared.",
          "On default the pledgee may forfeit and encash the certificate, and that right of forfeiture is one of the three no-waiting-period exit doors — the pledge route is KVP's liquidity valve.",
        ],
        points: [
          "Pledge to — banks, cooperative societies, the post office",
          "Registered — at the issuing post office",
          "Common uses — education and housing loans",
          "Forfeiture — a no-waiting-period exit door",
        ],
        source: "KVP Rules 2019, Rule 4",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Transfer only on death — and the lost certificate",
        lead: "The nominee steps into the depositor's shoes",
        body: [
          "There is no transfer during the holder's lifetime: a patra cannot be gifted or sold to another living person. On the holder's death it passes to the nominee or legal heir, who thereupon becomes the registered holder; otherwise it moves only under an order of a court.",
          "In a joint holding, the death of the first holder makes the second the owner. And a lost certificate is replaced with a duplicate on application in Form NC-71 at the issuing office — the same form, and the same verification, as the NSC.",
        ],
        points: [
          "Lifetime transfer — not allowed",
          "On death — the nominee or legal heir becomes the registered holder",
          "Otherwise — only by an order of a court",
          "Lost certificate — Form NC-71 duplicate",
        ],
        source: "KVP Rules 2019 — transfer provision · Rule 10",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The KVP traps",
        text: "'Kisan' does not restrict the scheme to farmers — no land or occupation test exists. 115 months is tied to 7.5%: the doubling period is notified afresh whenever the rate changes, so it is not a fixed constant of the scheme. Encashment before 2 years 6 months is not possible at any penalty — only death, forfeiture by a pledgee or a court order open the early door. The PAN trigger is ABOVE Rs 50,000 — a purchase of exactly Rs 50,000 does not require PAN. And there is no transfer between the living.",
      },
    ],
  },
];
