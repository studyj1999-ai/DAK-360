/**
 * DAK 360 — Chapter 12 — Savings Bank: Operations & Closure
 * ─────────────────────────────────────────────────────────────────────────────
 * A v2 premium chapter, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the account's own life — counter transactions first
 *      (deposits, withdrawals, the cash ladder), then the passbook and the
 *      digital account, then dormancy and reactivation, transfer and
 *      conversion at majority, and closure with the death claim last.
 *   2. Today's operating rules (CBS procedure, the India Post website's
 *      ePassbook and net banking pages, Nov 2026) are the primary story.
 *   3. Enrichment and study pack material is WOVEN in: vault entries as
 *      quotes, the cash-rules and claim-routes tables as tables, the Mr.
 *      Khan and Somaiah case studies as insight callouts, traps as exam
 *      callouts. The lifecycle fact table is carried by the lifecycle
 *      timeline diagram plus the concept cards — each fact once.
 *   4. Eligibility, KYC, the interest rule and nomination-at-opening are
 *      owned by ch-11; they appear here only where an operation needs them.
 *
 * Facts policy: every figure below is printed in the POSB Manual Vol VI
 * extracts, the SB scheme rules, the PMLA thresholds or the India Post
 * website extract carried in the study pack / enrichment. No emoji,
 * English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Once the account is open, its life runs on fixed counter rules: deposits by slip or transfer, withdrawals on Form SB-7 with cash capped at Rs 20,000, the passbook updated at any CBS office, dormancy after three silent financial years, free transfer across the network, and closure — on request or on death — with the nominee paid within thirty days.",
  why: "Daily operations are where the Manual's limits, forms and clocks live, and every figure in this chapter — Rs 20,000, Rs 50,000, three financial years, thirty days — is a standing one-mark question.",
  example: "Mr. Khan, a senior citizen at Mumbai GPO, presents his passbook with a withdrawal slip for Rs 20,000. The PA matches his signature against the CBS record, applies the limits, debits the account, counts out the cash and prints the entry in the passbook — the same verify, apply, record and print sequence that every SB counter transaction follows.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — deposits and withdrawals (the counter's daily work)
  // ==========================================================================
  {
    heading: "Deposits and withdrawals",
    source: "Syllabus topic · POSB Manual Vol VI — deposits and withdrawals",
    blocks: [
      {
        kind: "para",
        text: "Three things happen at every SB counter visit, in the same order: the signature is verified, the limits are applied, and the passbook is printed. The limits come from two different lawbooks — the POSB Manual governs withdrawals, the PMLA governs cash — and the examiner tests the difference between them.",
      },
      {
        kind: "figure",
        src: "/academy/images/india-post-savings-passbook.png",
        alt: "Real photograph of a Travancore Anchal savings bank passbook",
        caption: "Real photograph of an Indian postal savings passbook. It anchors the passbook record discussed here; the current CBS forms, limits and transaction rules come from the cited operating sources, not from this historical photograph.",
        credit: "Kokkarani, Wikimedia Commons — CC BY-SA 3.0 and GFDL",
        creditUrl: "https://commons.wikimedia.org/wiki/File:Anchal_savings_bank_passbook.jpg",
      },
      {
        kind: "quote",
        label: "Withdrawals — SB-7 and the Rs 20,000 cash cap",
        text: "Withdrawals are made on a withdrawal slip (SB-7) or cheque against the available balance; cash up to Rs 20,000 is paid on a slip, amounts above Rs 20,000 are paid by cheque or NEFT. The signature is verified against the CBS signature card.",
        decode: "Rs 20,000 is the cash ceiling at the counter on one slip. Above it, the post office pays by instrument, not notes — a PMLA-compliant rule applied uniformly across all CBS offices.",
        source: "POSB Manual Vol VI / current CBS operating procedure",
      },
      {
        kind: "concept",
        title: "Deposits — how money goes in",
        lead: "Cash, cheque or transfer, credited against a deposit slip",
        body: [
          "The account accepts cash, cheque, NEFT, IMPS and IPPB transfers. The customer fills a deposit slip (Form SB-3), hands over the cash or instrument, and the PA credits the account and updates the passbook.",
          "Cash rides under the PMLA: a single-day cash deposit above Rs 50,000 cannot be accepted without PAN, and the counter watches aggregate cash across the year. The ladder below fixes each figure and the authority behind it.",
        ],
        points: [
          "Modes — cash, cheque, NEFT, IMPS, IPPB transfer",
          "Deposit slip — Form SB-3",
          "Cash above Rs 50,000 a day — PAN mandatory",
          "Aggregate cash above Rs 10 lakh a year — reported to FIU-IND",
        ],
        source: "POSB Manual Vol VI; PMLA, 2002",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Withdrawals — slip, cheque or card",
        lead: "SB-7 for cash, cheque or NEFT above the cap, the RuPay card at the ATM",
        body: [
          "For cash the customer fills a withdrawal slip, Form SB-7, and presents it with the passbook; the PA verifies the signature against the CBS signature card, debits the account and pays. Cash is paid on a slip only up to Rs 20,000 — anything above is paid by cheque or NEFT, never in notes.",
          "The RuPay card carries the third channel: ATM withdrawals up to Rs 25,000 a day, subject to card limits, at any bank ATM on the NFS network.",
        ],
        points: [
          "Cash on SB-7 — up to Rs 20,000",
          "Above Rs 20,000 — cheque or NEFT only",
          "Signature — verified against the CBS record every time",
          "ATM — up to Rs 25,000 a day on the RuPay card",
        ],
        source: "POSB Manual, Rule 17; current CBS operating procedure",
        origin: "manual",
      },
      { kind: "diagram", diagramId: "ch12-sb-transaction-flow" },
      {
        kind: "table",
        title: "The cash rules ladder — 20,000 / 50,000 / 10 lakh",
        columns: ["Threshold", "Rule", "Authority"],
        rows: [
          ["Rs 20,000", "Maximum cash paid on a withdrawal slip (SB-7); closure balances above this go by cheque or NEFT", "POSB Manual / CBS procedure"],
          ["Rs 50,000", "PAN mandatory for a single-day cash deposit", "PMLA, 2002"],
          ["Rs 10 lakh a year", "Aggregate cash deposits reported to FIU-IND", "PMLA, 2002"],
          ["Rs 50 + GST", "Duplicate passbook fee", "POSB Manual"],
          ["Rs 5 lakh", "Death-claim balance up to which heirs may proceed by indemnity without a succession certificate", "POSB Manual (current)"],
        ],
        source: "POSB Manual Vol VI; PMLA, 2002",
        note: "Three different laws, three different numbers — never quote one for the other.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the passbook and its digital twin
  // ==========================================================================
  {
    heading: "The passbook and the ePassbook",
    source: "POSB Manual, Rule 19 · India Post website — ePassbook and net banking",
    blocks: [
      {
        kind: "para",
        text: "The passbook is the customer's primary record, and the Manual is strict about it: it travels to the counter for every transaction, and it can be printed at any CBS office in the country. Its digital twin now travels in the phone.",
      },
      {
        kind: "concept",
        title: "The passbook — the primary record",
        lead: "Presented at every transaction, updated at any CBS office",
        body: [
          "The passbook must be presented at the counter for deposits and withdrawals, and it may be updated at any CBS post office — not just the home office. It shows the account number, the holder's name and photograph, every transaction with the running balance, and the yearly interest credit.",
          "The passbook is evidence. When a signature or a balance is disputed, the printed entries in the passbook are what the customer holds.",
        ],
        points: [
          "Presented — at every counter transaction",
          "Updated — at any CBS post office, not just the home office",
          "Shows — account number, photo, transactions, running balance, interest credits",
        ],
        source: "POSB Manual, Rule 19",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The lost passbook — Rs 50 and a reprint",
        lead: "Report, verify, pay the fee, receive the full history",
        body: [
          "A lost passbook is reported to the home office. After verification, a duplicate is issued on payment of Rs 50 plus GST, with the full transaction history reprinted — the account's record is never lost with the booklet.",
          "The fee is Rs 50, not Rs 500 and not free — a one-mark number that appears in every other paper. The account should not be operated while the loss is being regularised.",
        ],
        points: [
          "Report — to the home office",
          "Fee — Rs 50 plus GST",
          "Duplicate — full transaction history reprinted",
        ],
        source: "POSB Manual, Rule 28",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "ePassbook and net banking (official website)",
        text: "ePassbook: register at the India Post Internet Banking portal using the account number and CIF ID; balance enquiry anytime; mini statement for SB, PPF and SSA showing the last 5 transactions; full statement being introduced in a phased manner; download as PDF. Net banking: operate the Post Office Savings Account online — open RD and TD accounts, deposit into RD, PPF and SSA, view transaction details. Quick links include Interest Rates (New), FAQs, safety guidelines, the Senior Citizen Welfare Fund, previous interest rates and KYC norms in POSB.",
        decode: "The passbook now lives in the phone. Five recent transactions of SB, PPF or SSA on demand, RD and TD accounts opened online, deposits into RD, PPF and SSY from the sofa — the counter is no longer compulsory.",
        source: "India Post website — Saving Schemes / Net Banking, Nov 2026",
      },
      {
        kind: "concept",
        title: "Standing instructions — the autopilot",
        lead: "Register once; the routine transfers run themselves",
        body: [
          "A customer may register a standing instruction for periodic transfers — the commonest being a monthly RD installment debited from the SB account. The instruction is executed automatically on the due date once it is registered at the counter.",
          "This is how most RD accounts stay default-free: the depositor never has to remember a date, because the system debits the installment on schedule.",
        ],
        points: [
          "Registered once — at the counter",
          "Executed — automatically on the due date",
          "Commonest use — the monthly RD installment from SB",
        ],
        source: "POSB Manual Vol VI; RD Rules 2019",
        origin: "current",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — dormancy and reactivation
  // ==========================================================================
  {
    heading: "Dormancy and reactivation",
    source: "SB scheme rules — dormancy and reactivation",
    blocks: [
      {
        kind: "para",
        text: "An account that goes quiet passes through two different sleeps, and only the second one freezes it. The Manual gives each sleep its own trigger and its own remedy, and the examiner's favourite game is to swap them.",
      },
      {
        kind: "quote",
        label: "Dormancy and reactivation",
        text: "An account in which no customer-induced transaction has taken place for three financial years becomes dormant and shall not be operated until it is reactivated. Reactivation requires fresh KYC, a reactivation application and a deposit of not less than Rs 500.",
        decode: "Three full financial years of silence freezes the account — no withdrawal, no ATM. The wake-up file has three pieces: fresh KYC, a reactivation application and at least Rs 500 back into the account.",
        source: "POSB scheme rules (SB operation rules)",
      },
      {
        kind: "concept",
        title: "Silent and dormant — two different sleeps",
        lead: "Silent is about money; dormant is about activity",
        body: [
          "Silent is the money condition: the balance dips below Rs 500 between the 10th and the last day of a month, and the account is flagged — but it still operates fully.",
          "Dormant is the activity condition: no customer-induced transaction for three full financial years. A dormant account cannot be operated at all — no withdrawal, no ATM — until it is reactivated. And the clock counts only customer-induced transactions: system entries such as the yearly interest credit do not reset it.",
        ],
        points: [
          "Silent — balance below Rs 500; the account still works",
          "Dormant — three financial years without a customer-induced transaction",
          "Frozen — no withdrawal, no ATM, until reactivation",
          "Interest credit does not count — only customer-induced transactions",
        ],
        source: "POSB Manual, Rule 22; SB scheme rules",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Reactivation — the three-piece file",
        lead: "Fresh KYC, an application, and Rs 500 back into the account",
        body: [
          "A dormant account is a pause, not a funeral: the money is safe and the balance never lapses. Reactivation takes three things — fresh KYC, a reactivation application, and a deposit of not less than Rs 500.",
          "Once the file is complete, the account wakes and the passbook is reprinted. A dormant account does not have to be closed and opened again.",
        ],
        points: [
          "Fresh KYC — Aadhaar, PAN, photograph",
          "Application — the reactivation form",
          "Deposit — not less than Rs 500",
          "Result — the account revives with its old balance intact",
        ],
        source: "POSB scheme rules (SB operation rules)",
        origin: "manual",
      },
      { kind: "diagram", diagramId: "ch12-sb-lifecycle" },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the dormant account that came back",
        text: "Somaiah, a farmer, opens an SB account in 2019, uses it for two seasons, then moves to the city for work. By 2023 there has been no customer-induced transaction for three financial years — CBS marks the account dormant and the ATM card stops working. On his return he files a reactivation form with fresh KYC (Aadhaar, PAN, photograph) and deposits Rs 500. The account wakes the same day, the passbook is reprinted, and his old balance is intact. Dormancy is a freeze, not a closure.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The dormancy traps",
        text: "Silent vs dormant: a balance below Rs 500 makes the account silent (it still works); three financial years of inactivity makes it dormant (it freezes). Dormant is not dead — reactivation with fresh KYC plus Rs 500 revives it; it does not have to be closed and reopened. And only customer-induced transactions count toward keeping the account alive — the yearly interest credit is a system entry.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — transfer of account and conversion at majority
  // ==========================================================================
  {
    heading: "Transfer of account and conversion at majority",
    source: "POSB Manual — transfer and majority conversion",
    blocks: [
      {
        kind: "para",
        text: "Two lifecycle moves never cost the customer the account: shifting city, and growing up. The Manual prices the first at zero and dates the second at eighteen.",
      },
      {
        kind: "quote",
        label: "Transfer — free, seven working days, any CBS office",
        text: "A POSB account is transferred free of cost to any CBS-enabled post office in India on the depositor's request; the account moves within 7 working days and the passbook is re-issued at the new office. Joint accounts need the consent of all holders.",
        decode: "Shifting city does not mean closing the account. One request at the home office, and CBS carries the account across the country in about a week at zero fee.",
        source: "POSB Manual Vol VI / current CBS operating procedure",
      },
      {
        kind: "concept",
        title: "Transfer — free, any CBS office, about a week",
        lead: "One request at the home office; CBS does the rest",
        body: [
          "A POSB account is transferred free of cost to any CBS-enabled post office in India. The depositor submits the request at the home office; CBS moves the account to the new office within 7 working days, and the passbook is re-issued there.",
          "Joint accounts need the consent of all holders before the account moves.",
        ],
        points: [
          "Fee — nil, always",
          "Request — at the home office",
          "Timeline — within 7 working days",
          "Joint accounts — all holders' consent",
        ],
        source: "POSB Manual, Rule 35",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Conversion at eighteen",
        lead: "The third KYC milestone of a minor's account",
        body: [
          "When a minor account holder turns eighteen, the account must be converted into a regular adult account. The file is fresh KYC and a new specimen signature; until the conversion is done, the guardian continues to operate.",
          "Age 18 is the third KYC milestone of a minor's account — after the opening KYC and, for own-name accounts, the age-10 KYC. One form, one day.",
        ],
        points: [
          "Trigger — the minor turns 18",
          "File — fresh KYC and a new specimen signature",
          "Until conversion — the guardian continues to operate",
        ],
        source: "POSB Manual Vol VI — majority-conversion provision",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The transfer traps",
        text: "Transfer is free and takes about 7 working days — options quoting an 'Rs 100 fee' or promising it 'instantly' are both wrong. The request goes to the home office, and a joint account moves only with every holder's consent.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 5 — closure and the death claim
  // ==========================================================================
  {
    heading: "Closure and the death claim",
    source: "POSB Manual Vol VI — closure and death claims",
    blocks: [
      {
        kind: "para",
        text: "Every account ends one of two ways: the depositor's request, or the depositor's death. The Manual gives each a fixed procedure, and the death procedure forks on one question — was there a nomination?",
      },
      {
        kind: "concept",
        title: "Closing the account",
        lead: "Form, passbook, and the Rs 20,000 cash cap one last time",
        body: [
          "The depositor can close the account at any time by submitting the closure form with the passbook and KYC documents. The balance is paid in cash up to Rs 20,000; above that, by cheque or NEFT.",
          "The passbook is retained by the office and the account is closed in CBS. The closure fee is currently nil for an ordinary SB account, though some special accounts carry one.",
        ],
        points: [
          "File — closure form, passbook, KYC",
          "Cash — up to Rs 20,000; above, cheque or NEFT",
          "Passbook — retained by the office",
          "Fee — currently nil for ordinary SB",
        ],
        source: "POSB Manual Vol VI",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "Death claim — Form B",
        text: "On the death of the depositor the registered nominee claims the balance on Form B with the death certificate and KYC; payment is made within 30 days, without a succession certificate. Where there is no nomination, legal heirs produce a succession certificate or an indemnity bond with surety — the indemnity route currently covers balances up to Rs 5 lakh.",
        decode: "Nomination converts a court case into a counter transaction. No nominee means the family must prove heirship instead — the longer, costlier road.",
        source: "POSB Manual Vol VI / current scheme rules",
      },
      {
        kind: "concept",
        title: "The claim with a nominee — Form B, thirty days",
        lead: "Form B, the death certificate and the claimant's KYC",
        body: [
          "The registered nominee claims the balance on Form B with the death certificate and the claimant's KYC. Payment is made within 30 days, and no succession certificate is needed — the nomination has already answered the heirship question.",
          "The clock matters: the 30 days run from a complete application — form, death certificate and KYC together — not from the date of death.",
        ],
        points: [
          "Form B — the nominee claim form",
          "Attach — death certificate and claimant KYC",
          "Payment — within 30 days, no succession certificate",
          "The clock — starts from a complete application",
        ],
        source: "POSB Manual, Rule 30",
        origin: "manual",
      },
      {
        kind: "table",
        title: "Claim routes after the death of a depositor",
        columns: ["Route", "Documents", "Outcome"],
        rows: [
          ["With nomination", "Form B + death certificate + claimant KYC", "Paid within 30 days"],
          ["No nomination, up to Rs 5 lakh", "Indemnity bond with surety", "Paid without succession certificate"],
          ["No nomination, above Rs 5 lakh", "Succession certificate", "Longer legal process"],
        ],
        source: "POSB scheme rules",
      },
      {
        kind: "concept",
        title: "Joint accounts on death — the mode decides",
        lead: "Survivor mode lives on; strict joint mode locks",
        body: [
          "The operating mode chosen at opening decides what happens when a holder dies. In an either-or-survivor account, the survivor continues to operate on production of the death certificate.",
          "In an account operated 'jointly', the account is frozen until the legal heir is determined.",
        ],
        points: [
          "Either or survivor — the survivor continues, on the death certificate",
          "Jointly — frozen until the legal heir is settled",
        ],
        source: "POSB Manual Vol VI / current scheme rules",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — Mr. Khan's Rs 2.5 lakh, Form B in thirty days",
        text: "Mr. Khan, a Mumbai GPO depositor with Rs 2.5 lakh, passes away. His son files Form B with the death certificate and his KYC on 1 March. The office verifies the nomination register and, because Rs 2.5 lakh exceeds the Rs 20,000 cash cap, pays by NEFT credit to the son's account by 31 March — within the 30-day limit. No succession certificate, no court, no waiting. Had Mr. Khan skipped the nomination form at opening, the same Rs 2.5 lakh would have needed a succession certificate or an indemnity bond with surety, turning a 30-day process into months. Nomination is the cheapest insurance a depositor ever buys.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The death-claim traps",
        text: "The 30-day clock starts from a complete application, not the date of death. Either-or-survivor survives the death of one holder; 'jointly' freezes until the heir is settled. And the indemnity route without a succession certificate reaches only up to Rs 5 lakh — above it, the family goes to court.",
      },
      { kind: "stats" },
    ],
  },
];
