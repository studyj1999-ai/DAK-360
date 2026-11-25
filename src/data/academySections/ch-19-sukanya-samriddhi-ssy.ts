/**
 * DAK 360 — Chapter 19 — Sukanya Samriddhi Yojana (SSY)
 * ─────────────────────────────────────────────────────────────────────────────
 * A POSB scheme chapter, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the scheme's own structure — the scheme and its law first,
 *      then who may open, deposits and interest, the withdrawal and closure
 *      doors, maturity, and the PPF comparison that closes the chapter.
 *   2. TODAY'S RATE IS THE PRIMARY STORY. The India Post website (Nov 2026)
 *      notifies 8.2% compounded yearly; the 8.3% of the Q1 FY27 notification
 *      that rides in the study pack's deep-dive and the visual pack survives
 *      only inside the compare block, with the exam answer spelled out —
 *      never as the main story.
 *   3. Study pack and enrichment material (Manual Vault extracts, fact
 *      tables, case studies, exam traps, rapid-fire oneliners) is woven into
 *      the exact concept it belongs to; nothing homeless, nothing twice. The
 *      enrichment's grandfather worked example (at the official 8.2%) is the
 *      chapter's arithmetic; the legacy prose's Rs 65/104 lakh figures come
 *      from a simplified computation and are not carried forward.
 *
 * Facts policy: every figure below is printed in the SSY Rules 2019 material,
 * the chapter's study pack or enrichment, or the India Post website extract
 * those files carry. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Sukanya Samriddhi Yojana is the small-savings scheme built for one depositor and one purpose: a girl child, and her education and marriage. A parent or guardian opens the account before the girl turns ten, funds it between Rs 250 and Rs 1.5 lakh a year for fifteen financial years, and the corpus compounds for six more — maturing twenty-one years from the date of opening, paid to the girl herself, and taxed never, because the scheme enjoys EEE status at the family's highest small-savings rate.",
  why: "The scheme's numbers are the most-tested set in the POSB paper: the under-10 door, the two-girl family limit, the 15/21 split, the 50% withdrawal at eighteen and the rate itself are asked straight from the SSY Rules 2019, year after year.",
  example: "A grandfather walks in with his six-year-old granddaughter's birth certificate and Rs 1.5 lakh. The counter opens her SSY account — one of the two his family may hold — and tells him the deposits will run fifteen years, that she may draw half the balance for college at eighteen, and that twenty-one years from today the whole corpus, every rupee tax-free, is paid to her alone.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the scheme itself: what it is, why it exists, the law
  // ==========================================================================
  {
    heading: "Sukanya Samriddhi Yojana",
    source: "Syllabus topic · SSY Rules 2019, Government Savings Promotion Act 1873",
    blocks: [
      {
        kind: "para",
        text: "Sukanya Samriddhi Yojana is the girl-child scheme of the small-savings family. A parent or guardian opens the account before the girl turns ten, funds it for fifteen financial years, and the corpus compounds for six more — maturing twenty-one years from the date of opening, paid to the girl, and taxed never. This section sets out what the scheme is and where it comes from; the sections that follow take up who may open it, the deposit and interest rules, the withdrawal and closure doors, and maturity.",
      },
      {
        kind: "concept",
        title: "Why the scheme exists — Beti Bachao Beti Padhao",
        lead: "A savings corpus for every girl child, by design",
        body: [
          "SSY was launched on 22 January 2015 by the Prime Minister as part of the Beti Bachao Beti Padhao campaign. The aim was that every girl child in India should have a dedicated savings corpus for her education and her marriage by the time she becomes an adult.",
          "The design achieves this in four deliberate moves. The scheme pays the highest interest rate among the small-savings schemes, to draw parents in. The money is locked until the girl turns eighteen, with a partial withdrawal for education, so it cannot be frittered away midway. The corpus grows tax-free under EEE status. And the deposit window is fifteen years inside an account that lives twenty-one — so the corpus compounds for six more years without a fresh rupee.",
        ],
        points: [
          "Launched — 22 January 2015, under Beti Bachao Beti Padhao",
          "Purpose — a dedicated corpus for her education and marriage",
          "Bait — the highest small-savings rate",
          "Lock — until 18, with a 50% education door",
          "Design — 15 deposit years inside a 21-year account",
        ],
        source: "SSY Rules 2019 · the chapter's scheme background",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The law it stands on",
        lead: "The 1873 Act, the 2019 rules, and the sovereign guarantee",
        body: [
          "The scheme is governed by the Sukanya Samriddhi Account Rules — framed in 2015 and recast as the SSY Rules 2019 — under the Government Savings Promotion Act, 1873, the parent statute of every post office savings scheme. Deposits carry the sovereign guarantee of the Government of India.",
          "The rate is not fixed by the rules forever: the Government reviews and notifies it every quarter, which is why every rate in this chapter travels with its date. The rules fix the structure — who, how much, how long — and the notification fixes the price.",
        ],
        points: [
          "Parent law — Government Savings Promotion Act, 1873",
          "Scheme rules — SSY Rules 2019 (originally framed 2015)",
          "Guarantee — sovereign, from the Government of India",
          "Rate — reviewed and notified every quarter",
        ],
        source: "SSY Rules 2019 under the Government Savings Promotion Act, 1873",
        origin: "manual",
      },
      {
        kind: "factgrid",
        title: "SSY at a glance",
        facts: [
          { label: "Who it serves", value: "A girl child under 10, resident Indian" },
          { label: "Deposit window", value: "15 financial years, Rs 250 to Rs 1.5 lakh a year" },
          { label: "Maturity", value: "21 years from the date of opening" },
          { label: "Today's rate", value: "8.2% p.a., compounded yearly (Nov 2026)" },
          { label: "Tax status", value: "EEE — exempt at every stage" },
        ],
        source: "SSY Rules 2019 · India Post website — Saving Schemes, Nov 2026",
      },
      { kind: "diagram", diagramId: "ch19-ssy-girl-journey" },
    ],
  },

  // ==========================================================================
  // SECTION 2 — who may open, and how many accounts (the rules' own order)
  // ==========================================================================
  {
    heading: "Who may open the account",
    source: "SSY Rules 2019, Rules 3 and 4 — opening of account",
    blocks: [
      {
        kind: "para",
        text: "The eligibility list is the shortest in the POSB family and the most strictly policed. One girl, one account; one family, two accounts — with a single narrow exception for multiple births. Every clause of it is exam material.",
      },
      {
        kind: "quote",
        label: "SSY Rules 2019 — the girl-child rule",
        text: "The account is opened by the natural or legal guardian of a girl child below 10 years of age; the girl must be a resident Indian. One account per girl; a family may open accounts for a maximum of two girls (three where the second birth brings twins or triplets).",
        decode: "The clock starts before her 10th birthday — every year earlier means one more year of compounding. Two girls per family is the hard limit, with a triple-door only for multiple births.",
        source: "SSY Rules 2019 under the Government Savings Promotion Act, 1873",
      },
      {
        kind: "concept",
        title: "The guardian and the girl",
        lead: "Who stands at the counter, and who the account belongs to",
        body: [
          "The account is opened and run by the guardian — the natural guardian, a parent, or a legal guardian — in the girl's name. The girl must be under ten years old at the time of opening, and she must be a resident Indian: a non-resident girl cannot hold the account.",
          "Her birth certificate is mandatory at opening — it is the document that proves she is inside the ten-year door. And the earlier the account is opened, the better: the maturity clock runs twenty-one years from opening, not from her birthday, so every year earlier is one more year of compounding at the family's highest rate.",
        ],
        points: [
          "Opener — the natural or legal guardian, in the girl's name",
          "The girl — under 10 at opening, resident Indian (NRI not eligible)",
          "Birth certificate — mandatory at opening",
          "Earlier opening — one more year of compounding",
        ],
        source: "SSY Rules 2019, Rule 3",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The family limit — two girls, three for multiple births",
        lead: "A strict ceiling with one narrow exception",
        body: [
          "One girl can hold only one SSY account in her name. A family may open accounts for a maximum of two girl children — the ceiling sits on the family, not on each parent separately.",
          "The exception is born, not chosen: where the second birth itself brings twin or triplet girls, the family may open accounts for three. The limit keeps the scheme aimed at the girl child and guards against misuse — and the examiner's favourite wrong option is the one that offers three as a general rule.",
        ],
        points: [
          "One account per girl — never two in the same name",
          "Family ceiling — two girls",
          "Exception — twins or triplets at the second birth: three",
        ],
        source: "SSY Rules 2019, Rule 4",
        origin: "manual",
      },
      {
        kind: "steps",
        title: "The opening file — what the counter takes",
        items: [
          {
            title: "SSY Account Opening Form",
            text: "Completed and signed by the guardian, with the girl named as the account holder.",
          },
          {
            title: "The girl's birth certificate",
            text: "Mandatory — it proves she is under ten at opening.",
          },
          {
            title: "The guardian's KYC",
            text: "Aadhaar, PAN, photograph and address proof of the parent or legal guardian.",
          },
          {
            title: "The initial deposit",
            text: "Rs 250 minimum, to start the first financial year's account.",
          },
          {
            title: "Nomination",
            text: "Recommended at opening — on the girl's death the balance is paid to the nominee.",
          },
        ],
        source: "SSY Rules 2019 — documentation at opening",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — deposits, interest and tax (today's rate as the primary story)
  // ==========================================================================
  {
    heading: "Deposits, interest and tax",
    source: "SSY Rules 2019, Rules 5 to 7 — deposits, interest and tax",
    blocks: [
      {
        kind: "para",
        text: "Two numbers govern the account year after year: Rs 250, the smallest ticket in POSB, and Rs 1.5 lakh, the 80C ceiling. Between them run fifteen financial years of deposits and the highest rate in the small-savings family — and none of it is ever taxed.",
      },
      {
        kind: "quote",
        label: "SSY Rules 2019, Rule 5 — deposits",
        text: "Minimum Rs 250 per financial year; maximum Rs 1.5 lakh (the 80C cap). Deposits must be made for 15 financial years from the year of opening; thereafter no further deposits are required.",
        decode: "The smallest ticket in POSB (Rs 250) and one of the largest ceilings (Rs 1.5 lakh). The deposit window is 15 years — the account itself lives longer.",
        source: "SSY Rules 2019, Rule 5",
      },
      {
        kind: "concept",
        title: "The yearly band — Rs 250 to Rs 1.5 lakh",
        lead: "Any number of deposits, inside one band",
        body: [
          "Every financial year the account must receive at least Rs 250; it may receive up to Rs 1.5 lakh and not a rupee more. The minimum was lowered from Rs 1,000 in 2018, opening the scheme to the smallest saver.",
          "Deposits may be made in one lump sum or in as many installments as the family likes within the year — Rule 6 puts no cap on the number of visits. And the deposit clock is fiscal, not birthday-based: a deposit made in the opening financial year counts as year one, even if it is made in March.",
        ],
        points: [
          "Minimum — Rs 250 a financial year (lowered from Rs 1,000 in 2018)",
          "Maximum — Rs 1.5 lakh, the 80C ceiling",
          "Installments — any number within the year (Rule 6)",
          "The clock — financial years, from the year of opening",
        ],
        source: "SSY Rules 2019, Rules 5 and 6",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The 15-year deposit window",
        lead: "Fifteen years of deposits, six more of free compounding",
        body: [
          "Deposits run for fifteen financial years from the year of opening, then stop; no further deposit is required or counted. The account does not stop with them — the corpus keeps compounding at the notified rate for six more years, until the twenty-first year from opening.",
          "This is the scheme's engine: fifteen years of the family's money growing, then six years in which the largest balance earns the highest rate untouched. The maturity section works the arithmetic.",
        ],
        points: [
          "Deposit window — 15 financial years, the minimum every year",
          "After year 15 — no deposits; interest continues",
          "The 15/21 split — the scheme's deliberate design",
        ],
        source: "SSY Rules 2019, Rule 5 · the chapter's scheme design",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "SSY Rules 2019, Rule 7 — interest",
        text: "Interest at the notified rate is compounded yearly. The current notified rate is 8.2% per annum (India Post website, Nov 2026). Investment gets 80C; interest is exempt; maturity is exempt — EEE status, shared only with PPF.",
        decode: "8.2% now — the chapter's 8.3% figures belong to an earlier quarter. EEE means the corpus is never taxed at any of the three stages: in, growing, out.",
        source: "India Post website — Saving Schemes, Nov 2026; SSY Rules 2019, Rule 7",
      },
      {
        kind: "concept",
        title: "The rate — the family's highest",
        lead: "8.2% compounded yearly, notified quarter by quarter",
        body: [
          "The account earns 8.2% per annum at the current notification (India Post website, November 2026), compounded yearly — the highest rate among the small-savings schemes, tied with SCSS. The Government reviews and notifies the rate every quarter, so the figure always travels with its date.",
          "Compounding is yearly: each year's interest joins the corpus and itself earns the rate. For the girl's family this is the price the scheme pays for their patience — no other POSB scheme matches it.",
        ],
        points: [
          "Current rate — 8.2% p.a., compounded yearly (Nov 2026)",
          "Standing — the highest in the small-savings family, tied with SCSS",
          "Notification — quarterly, by the Government",
        ],
        source: "India Post website — Saving Schemes, Nov 2026 · SSY Rules 2019, Rule 7 · the chapter's scheme brief",
        origin: "current",
      },
      {
        kind: "compare",
        title: "SSY's rate — 8.3% or 8.2%?",
        book: "The chapter's printed examples, the study pack's deep-dive and the visual pack's Q1 FY27 figures quote 8.3% per annum, compounded yearly — an earlier quarter's notification, which still rides in the official-data strip below.",
        today: "The India Post website (November 2026) notifies 8.2% per annum, compounded yearly — the figure the enrichment's rapid-fire and fact tables carry as current.",
        examAnswer:
          "Read the date in the question. 'Currently' (Nov 2026) expects 8.2%; questions quoting the Q1 FY27 quarter expect 8.3%. The enrichment's own note: the chapter's 8.3% examples belong to an earlier quarter — currently answers are 8.2%.",
        source:
          "SSY Rules 2019, Rule 7 · India Post website — Saving Schemes, Nov 2026 · the study pack's Q1 FY27 figures",
      },
      { kind: "stats" },
      {
        kind: "definition",
        term: "EEE — Exempt, Exempt, Exempt",
        text: "The tax status SSY shares only with PPF among the small-savings schemes. The deposit qualifies for the Section 80C deduction (up to Rs 1.5 lakh a year); the interest credited each year is exempt; and the maturity amount is exempt. The corpus is never taxed at any of the three stages — going in, while growing, or coming out.",
        source: "SSY Rules 2019, Rule 7, read with Income-tax Act, Sections 80C and 10",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — withdrawal at 18, premature closure, maturity and death
  // ==========================================================================
  {
    heading: "Withdrawal, premature closure and maturity",
    source: "SSY Rules 2019, Rules 10 to 13 — withdrawal, closure and maturity",
    blocks: [
      {
        kind: "para",
        text: "The scheme locks the family's money for the girl's benefit, but it is not a wall — it is a building with doors. One opens on her eighteenth birthday. Three narrow ones close the account early. The last opens twenty-one years from the day the account was opened.",
      },
      {
        kind: "quote",
        label: "SSY Rules 2019, Rule 11 — partial withdrawal at 18",
        text: "When the girl turns 18, up to 50% of the balance at the end of the preceding financial year may be withdrawn for higher education or marriage — in a lump sum or up to five annual installments. The account must be at least 5 years old.",
        decode: "Half the balance can come out for her degree or her wedding — measured on the preceding year-end figure, not on whatever is in the account on the day she asks.",
        source: "SSY Rules 2019, Rule 11",
      },
      {
        kind: "concept",
        title: "The eighteenth-birthday withdrawal",
        lead: "Half the balance, for her education or her marriage",
        body: [
          "On turning eighteen the girl may withdraw up to 50% of the balance at the end of the preceding financial year — the measure is that closing figure, never the balance on the day of asking. The purpose must be higher education or marriage, and the account must have run at least five years.",
          "The withdrawal may be taken in one lump sum or spread over a maximum of five annual installments — which turns one balance into a five-year education fee plan. The account itself continues after the withdrawal; only the balance stands reduced.",
        ],
        points: [
          "When — the girl turns 18",
          "How much — up to 50% of the preceding-FY closing balance",
          "Why — higher education or marriage",
          "How — lump sum, or up to 5 annual installments",
          "Condition — account at least 5 years old",
        ],
        source: "SSY Rules 2019, Rule 11",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "SSY Rules 2019 — premature closure",
        text: "Premature closure is allowed only on the death of the girl, on compassionate grounds (life-threatening illness requiring treatment), or where the girl, after turning 18, intends to marry — subject to 30 days' notice.",
        decode: "No voluntary exit for the parents, ever. The only early doors are tragedy or her own marriage after 18.",
        source: "SSY Rules 2019 — premature closure provision",
      },
      {
        kind: "concept",
        title: "Premature closure — the three doors",
        lead: "Death, compassionate illness, or her own marriage",
        body: [
          "The account cannot be closed early at the family's convenience. Three grounds alone open the door: the death of the girl; compassionate grounds, meaning a life-threatening illness requiring treatment; and her marriage after she turns eighteen — for which thirty days' notice is required.",
          "The notice period is the scheme's guard against a hasty closure. Notice also the deeper point: the only voluntary early exit belongs to the girl herself, never to the parents who deposited. Normal closure is at maturity, twenty-one years from opening.",
        ],
        points: [
          "Ground one — the girl's death",
          "Ground two — compassionate: life-threatening illness requiring treatment",
          "Ground three — her marriage after 18, on 30 days' notice",
          "No parental exit — the deposit is hers, not theirs to recall",
        ],
        source: "SSY Rules 2019 — premature closure provision",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "SSY Rules 2019 — maturity",
        text: "The account matures 21 years from the date of opening. The entire balance is paid to the girl (the account holder). If not claimed, the balance continues to earn only the savings bank rate until closed.",
        decode: "The clock runs from OPENING, not from her birthday — opened at 6, it matures when she is 27. And the money belongs to her; the depositor-parent never owned it.",
        source: "SSY Rules 2019 — maturity provision",
      },
      {
        kind: "concept",
        title: "The maturity clock — and who collects",
        lead: "Twenty-one years from opening, paid to the girl",
        body: [
          "Maturity runs twenty-one years from the date of opening, whatever her age on that day. Opened at birth, the account matures when she is 21; opened at six, when she is 27; opened at nine, when she is 30. Counter staff stress early opening for exactly this reason — more years of the deposits, and the same twenty-one-year clock.",
          "On maturity the entire balance — every deposit and every rupee of interest — is paid to the girl, the account holder. The parent who ran the account for two decades has no claim on it; the empowerment is the scheme's whole point.",
        ],
        points: [
          "Clock — 21 years from the date of opening, not her birthday",
          "Opened at 6 — maturity at 27; opened at 9 — at 30",
          "Payment — the entire balance, to the girl alone",
        ],
        source: "SSY Rules 2019 — maturity provision · the enrichment's timeline note",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Unclaimed maturity, death and transfer",
        lead: "What happens if nobody claims, if she dies, or if the family moves",
        body: [
          "If the account is not closed at maturity, the balance continues to earn only the savings-bank rate — 4% — until it is claimed. The 8.2% stops the day the account matures, so a prompt claim at twenty-one years is advised.",
          "On the death of the girl the account is closed: the principal and interest up to the date of death are paid to the nominee, and where there is no nomination, to the parent or guardian who ran the account. And the account moves with the family: transfer from one post office to another, anywhere in India, is free of cost, and the account runs on to maturity regardless of a change of residence — even on marriage.",
        ],
        points: [
          "Unclaimed at maturity — earns only the SB rate (4%) until closed",
          "Death — closed; principal and interest to date of death to the nominee; no nominee, to the guardian",
          "Transfer — free of cost, to any post office in India; runs to maturity",
        ],
        source: "SSY Rules 2019, Rules 10 and 13 · transfer provision",
        origin: "manual",
      },
      {
        kind: "table",
        title: "A grandfather's SSY for a six-year-old — the full timeline with numbers",
        columns: [
          "Her age",
          "Stage",
          "Approx corpus (Rs 1.5 lakh a year, deposited at the start of each FY)",
        ],
        rows: [
          ["6", "Account opened; deposits begin", "Rs 1.5 lakh"],
          [
            "18",
            "May withdraw up to 50% of the preceding-FY balance (about Rs 13.7 lakh of a Rs 27.3 lakh balance)",
            "Rs 27.3 lakh",
          ],
          [
            "20-21",
            "15th deposit made — deposits stop; total deposited Rs 22.5 lakh",
            "Rs 44.8 lakh",
          ],
          [
            "27",
            "Maturity — 21 years from opening; paid to the girl, tax-free",
            "Rs 71.8 lakh",
          ],
        ],
        source: "Computed at the official 8.2%, yearly compounding",
        note: "At 8.2% yearly compounding: Rs 44.76 lakh when deposits end, x (1.082)^6 = 1.6046, giving Rs 71.8 lakh at maturity — about Rs 49.3 lakh of interest on Rs 22.5 lakh deposited, all exempt (EEE).",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the six years that cost nothing: Rs 44.8 lakh to Rs 71.8 lakh",
        text: "Take the grandfather's account and freeze it the moment deposits stop: about Rs 44.8 lakh. Now do nothing for six years. At 8.2% yearly compounding the corpus multiplies by (1.082)^6 = 1.6046 — Rs 71.8 lakh. The last six years alone add about Rs 27 lakh, without one fresh deposit, because the deposit window (15 years) is deliberately shorter than the account's life (21 years). Deposits stop at 15; interest never does — the final six years are the account's highest-yielding, because the money is largest.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 5 — the PPF comparison (the chapter's own closing sub-topic)
  // ==========================================================================
  {
    heading: "Comparison with PPF",
    source: "The chapter's comparison · SSY Rules 2019 and PPF Rules 2019",
    blocks: [
      {
        kind: "para",
        text: "SSY is one of only two EEE schemes in the small-savings family — the other is PPF, the subject of the next chapter. The examiner regularly sets the two against each other, and for one customer the comparison has a fixed answer.",
      },
      {
        kind: "concept",
        title: "The two EEE schemes",
        lead: "Same tax status, different doors, rates and clocks",
        body: [
          "Both schemes enjoy EEE status, both take deposits under the Rs 1.5-lakh 80C cap, and both run a fifteen-year deposit horizon. The differences decide which counter a family chooses. SSY pays the higher rate — 8.2% against PPF's 7.1%. SSY's door is narrow: only a girl child under ten; PPF opens to any resident Indian. SSY matures twenty-one years from opening; PPF matures in fifteen financial years, extendable in five-year blocks. SSY gives the girl her 50% withdrawal at eighteen; PPF allows partial withdrawal from year seven — and PPF alone offers a loan, in years three to six.",
          "The matrix below prints the Q1 FY27 quarter's rate card — 8.3% against 7.1%; at today's notification the pair reads 8.2% against 7.1%. Either way the ranking holds: for a girl child under ten, SSY is strictly the better choice — and for everyone else, PPF is the only one of the two that will open.",
        ],
        points: [
          "EEE — both; the Rs 1.5-lakh 80C cap — both",
          "Rate — SSY 8.2% (Nov 2026) against PPF 7.1%",
          "Door — SSY: a girl under 10; PPF: any resident Indian",
          "Clock — SSY: 21 years from opening; PPF: 15 FYs, extendable",
          "Liquidity — SSY: 50% at 18; PPF: withdrawal from year 7, loan in years 3-6",
          "Verdict — for a girl child, SSY strictly better",
        ],
        source: "The chapter's comparison of SSY with PPF · SSY Rules 2019 and PPF Rules 2019",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch19-ssy-vs-ppf" },
      {
        kind: "concept",
        title: "The market alternative",
        lead: "Equity may earn more; SSY guarantees what it prints",
        body: [
          "Over a horizon of fifteen to twenty-one years, equity mutual funds can return 12 to 15 per cent a year — well above SSY's 8.2%. But the market corpus can fall in a bad year, and no schedule is promised to anyone.",
          "SSY is sovereign-guaranteed, with fixed, tax-free returns. The strategy the chapter prints is to hold both: SSY as the guaranteed base of the girl's corpus, market products for the upside above it.",
        ],
        points: [
          "Equity funds — 12-15% possible, market risk attached",
          "SSY — 8.2% fixed, sovereign-guaranteed, tax-free",
          "Strategy — both: the guaranteed base first",
        ],
        source: "The chapter's comparison with mutual funds",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The examiner's six cuts",
        text: "One: deposits run 15 financial years — not 14, not 21 — and maturity is 21 years from OPENING, so a girl whose account opens at 9 matures at 30, not 21. Two: the family limit is two girls; three only where the second birth brings twins or triplets. Three: the minimum is Rs 250 a year, not Rs 500 — that figure belongs to PPF and SB. Four: the 18-year withdrawal is 50% of the PRECEDING financial year's closing balance, not the day-of balance. Five: at maturity the money is paid to the GIRL — the parent who deposited has no claim. Six: if unclaimed at maturity, the balance earns only the SB rate — the 8.2% stops the day the account matures.",
      },
    ],
  },
];
