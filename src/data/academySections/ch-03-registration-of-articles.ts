/**
 * DAK 360 — Chapter 3 — Registration of Postal Articles
 * ─────────────────────────────────────────────────────────────────────────────
 * Source: PO Guide Part I (corrected up to 1 July 1985), Clauses 162–171,
 * checked against the Guide's own text. Current fees: India Post domestic
 * value-added service fees (src/data/rates.ts, verified 3 Nov 2026).
 * Insurance (Clause 172 onward) is taught in Ch 8.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Registration makes transmission more secure: the article is receipted at the window and passes through postal hands under special precautions (Clause 162).",
  why: "Which articles may or must be registered, how they are booked, and when compensation is paid are tested straight from Clauses 162–171.",
  example: "A parcel of 5 kg must be registered (Clause 171): if it is posted unregistered, twice the registration fee is charged on delivery.",
};

export const sections: ChapterSection[] = [
  {
    heading: "1. Object and articles that can be registered",
    source: "PO Guide Part I, Clauses 162–164",
    blocks: [
      {
        kind: "definition",
        term: "Object of registration (Clause 162)",
        text: "Registration makes the transmission of an article more secure, as it passes through the hands of postal officers under special precautions. But the Post Office is not responsible for the loss of a registered article, or for injury to its contents in transmission.",
        source: "PO Guide Part I, Clause 162",
      },
      {
        kind: "concept",
        title: "What can be registered (Clause 163)",
        lead: "At any post office, for any other post office",
        body: [
          "Letters, letter cards, postcards, book and pattern packets, blind literature packets, parcels, and newspapers prepaid at newspaper rates may all be registered.",
          "Prepayment of both postage and registration fee is compulsory for every registered article (Clause 164).",
        ],
        source: "PO Guide Part I, Clauses 163–164",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Registration ≠ liability",
        text: "Clause 162 says the Post Office is not responsible for loss of a registered article. Compensation under Clause 170 is an act of grace, not a legal liability.",
      },
    ],
  },
  {
    heading: "2. When registration is compulsory",
    source: "PO Guide Part I, Clause 171",
    blocks: [
      {
        kind: "table",
        title: "Registration is obligatory for (Clause 171(1))",
        columns: ["", "Article"],
        rows: [
          ["(a)", "Any parcel exceeding 4 kg"],
          ["(b)", "Any insured article"],
          ["(c)", "Any parcel to a place for which a customs declaration is required"],
          ["(d)", "Any article containing stamps, a cheque, hundi, bank note, bill of exchange or the like, when the contents are written on the cover or visible to postal staff"],
          ["(e)", "Any article marked 'registered' or with a similar word or mark on the cover"],
          ["(f)", "Any registered article re-posted after delivery"],
          ["(g)", "Any value-payable article"],
        ],
        source: "PO Guide Part I, Clause 171(1)",
      },
      {
        kind: "callout",
        tone: "caution",
        title: "Penalty: twice the fee (Clause 171(2))",
        text: "If an article that must be registered arrives without the registration fee, twice the fee is charged on delivery. If the fee was part-paid, twice the shortfall is charged.",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Today",
        text: "India Post Parcel (retail) carries a mandatory registration fee of ₹17 regardless of weight (India Post domestic VAS fees, verified 3 Nov 2026).",
      },
    ],
  },
  {
    heading: "3. Booking and acknowledgement",
    source: "PO Guide Part I, Clauses 165–169",
    blocks: [
      {
        kind: "steps",
        title: "Booking a registered article",
        items: [
          { title: "At the window (Clause 165(1))", text: "It must be presented at the post office window, with enough clear space on the address side for the official labels." },
          { title: "Valuables need insurance (Clause 165(2))", text: "An article saying it is insured for a sum or holds valuables is not registered unless it is also insured, even if those words are scored out." },
          { title: "Receipt (Clause 166)", text: "The sender gets a receipt when the article is presented during registration hours." },
        ],
        source: "PO Guide Part I, Clauses 165–166",
      },
      {
        kind: "concept",
        title: "Acknowledgement Due (Clause 168)",
        lead: "Proof of delivery, signed in ink",
        body: [
          "For an extra fee, the sender gets back a form signed in ink by the addressee or the authorised agent. If they refuse to sign, the form records the refusal.",
          "The AD form is tied to the article with thread crossways — never through the article. For a registered parcel it is handed over with the parcel, not attached. The sender's receipt is marked 'A.D.', and the cover must carry the sender's name and address and the words 'Acknowledgement Due'.",
        ],
        source: "PO Guide Part I, Clause 168",
        origin: "book",
      },
      {
        kind: "table",
        title: "Related facilities",
        columns: ["Clause", "Facility", "Key number"],
        rows: [
          ["165(3)–(4)", "Limit on articles one person may book at a time", "Fixed by the Postmaster-General"],
          ["167", "Bulk booking — sender writes the receipts", "At least 10 registered (non-insured) articles daily; no extra charge"],
          ["169", "Attested copy of the addressee's signed receipt", "Apply within 6 months; special fee"],
        ],
        source: "PO Guide Part I, Clauses 165, 167, 169",
      },
      {
        kind: "table",
        title: "Current fees",
        columns: ["Service", "Fee"],
        rows: [
          ["Registration — letters, letter cards, postcards", "₹5"],
          ["Registration — India Post Parcel (retail)", "₹17 (mandatory)"],
          ["Acknowledgement Due (AD)", "₹3"],
        ],
        source: "India Post domestic value-added service fees (verified 3 Nov 2026)",
      },
    ],
  },
  {
    heading: "4. Compensation",
    source: "PO Guide Part I, Clause 170",
    blocks: [
      {
        kind: "concept",
        title: "Clause 170(1) — conditions",
        lead: "Head of the Circle, act of grace, up to Rs 100",
        body: [
          "The Head of the Circle may grant compensation up to Rs 100 for loss of, or damage to, an inland registered letter, packet or parcel, solely as an act of grace. It goes to the sender, or to the addressee at the sender's request.",
        ],
        points: [
          "The registration fee must have been prepaid",
          "Claim within 3 months of posting for loss; within 1 month of delivery for loss of contents or damage",
          "Not more than the actual loss",
          "The Director-General's decision is final",
        ],
        source: "PO Guide Part I, Clause 170(1)",
        origin: "book",
      },
      {
        kind: "table",
        title: "No compensation (Clause 170(2) and Notes)",
        columns: ["Case", "Why"],
        rows: [
          ["Sender's fault or negligence", "170(2)(a)"],
          ["Contents not allowed by inland post", "170(2)(a)"],
          ["Damage to liquid, perishable or very fragile contents", "170(2)(b)"],
          ["Contents that had to be insured", "Note 1"],
          ["Postage, registration or packing charges", "Note 2 — never refunded as compensation"],
        ],
        source: "PO Guide Part I, Clause 170(2)",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Time limit exceptions (Note 3)",
        text: "The 3-month limit becomes 1 year for V.P. articles (Clause 197) and 6 months for registered articles to or from members and units of the Armed Forces.",
      },
    ],
  },
  {
    heading: "5. Practice questions",
    source: "PO Guide Part I, Clauses 162–171",
    blocks: [
      { kind: "qa", question: "Is the Post Office legally responsible for loss of a registered article?", answer: "No (Clause 162). Compensation under Clause 170 is only an act of grace.", source: "PO Guide Part I, Clauses 162, 170" },
      { kind: "qa", question: "Above what weight must a parcel be registered?", answer: "Above 4 kg.", source: "PO Guide Part I, Clause 171(1)(a)" },
      { kind: "qa", question: "What is charged on delivery when an article that must be registered was posted without the registration fee?", answer: "Twice the registration fee (twice the shortfall if part-paid).", source: "PO Guide Part I, Clause 171(2)" },
      { kind: "qa", question: "What is the maximum compensation for a lost registered article, and who grants it?", answer: "Rs 100, granted by the Head of the Circle as an act of grace.", source: "PO Guide Part I, Clause 170(1)" },
      { kind: "qa", question: "Within what time must a claim for loss of a registered article be made?", answer: "Within 3 months of posting — 1 year for V.P. articles and 6 months for Armed Forces articles.", source: "PO Guide Part I, Clause 170" },
      { kind: "qa", question: "How many registered articles a day must a firm post to use bulk booking?", answer: "At least ten registered (non-insured) articles daily.", source: "PO Guide Part I, Clause 167" },
      { kind: "qa", question: "Within what period can a sender ask for an attested copy of the addressee's receipt?", answer: "Within six months of the date the addressee signed it.", source: "PO Guide Part I, Clause 169" },
    ],
  },
];
