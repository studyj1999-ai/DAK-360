/**
 * DAK 360 — Chapter 7 — Redirection & Return
 * ─────────────────────────────────────────────────────────────────────────────
 * Sources
 *  • PO Guide Part I, Clauses 64–76 (src/data/manuals/po-guide-part-1.json).
 *  • Post Office Regulations, 2024: regulations 55–58, 62(2), 64–69 and
 *    Schedule I, Table VI.
 * Delivery itself is Ch 6; addressing rules (including "Poste Restante"
 * with initials) are Ch 29.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "When the addressee is somewhere else, the article is redirected. When nobody can be found to take it, the article is held for a fixed time and then returned to the sender, or sent to the Returned Letter Office (RLO) if the sender can't be traced either.",
  why: "Paper I keeps asking the same figures: one month for Poste Restante, 7 days of detention, 3 months of validity for change-of-address instructions, and 15 or 30 days at the RLO.",
  example: "Ms Rao moves from Pune to Bengaluru and gives written instructions at both post offices. Her letters are redirected free for three months. A parcel redirected outside the same post town costs half the prepaid rate under the Guide.",
};

export const sections: ChapterSection[] = [
  /* ───────────────────────────── 7.1 ───────────────────────────── */
  {
    heading: "1. Poste Restante",
    source: "PO Guide Part I, Clauses 64–66",
    blocks: [
      {
        kind: "definition",
        term: "Poste Restante",
        text: "Articles superscribed 'To be kept till called for', 'To await arrival' or similar, and articles addressed 'Post Office'. The addressee's real name must be given; initials, figures, first names without surnames, fictitious names or conventional marks are not accepted.",
        source: "PO Guide Part I, Clause 64",
      },
      {
        kind: "table",
        title: "How long Poste Restante articles are kept",
        columns: ["Article", "Kept for", "Source"],
        rows: [
          ["Poste Restante article (other than V.P.)", "Not more than one month", "Clause 65(1)"],
          ["V.P. article marked 'Poste Restante'", "Seven days only", "Clause 65(2)"],
        ],
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Limited responsibility",
        text: "For articles marked 'To await arrival' or 'To be kept till called for' with nothing more in the address, the Post Office's only responsibility is to keep them for the prescribed period (Clause 66).",
      },
    ],
  },

  /* ───────────────────────────── 7.2 ───────────────────────────── */
  {
    heading: "2. Redirection",
    source: "PO Guide Part I, Clauses 67–71 · Regulations, 2024, regulations 55–58",
    blocks: [
      { kind: "diagram", diagramId: "ch07-redirection-rules" },
      {
        kind: "list",
        title: "The Guide's redirection rules",
        items: [
          "An article undeliverable because the addressee is elsewhere may be redirected free of charge to another post office, except parcels under Clause 71 (Clause 67(1)).",
          "Once the article, or a notice of its arrival, has been tendered to the addressee, it is not redirected (Clause 67(2)).",
          "An article cannot be intercepted in transit. It is redirected only at the post office it is addressed to (Clause 68).",
          "An agent may redirect an unregistered article free if it is unopened and returned to the postman or reposted at the place of delivery. A registered article must be unopened and returned to the postman with the receipt unsigned (Clause 69).",
          "An article reposted after being opened, or reposted somewhere else, is charged as a new posting (Clause 70).",
        ],
      },
      {
        kind: "concept",
        title: "Parcels pay half",
        lead: "Clause 71",
        body: [
          "A redirected parcel pays half the prepaid rate for each redirection, unless the old and new addresses are in the delivery area of the same post office or the same post town. Parcels are redirected only on written instructions.",
          "No fee is charged on inland parcels addressed to troops.",
        ],
        source: "PO Guide Part I, Clause 71",
      },
      {
        kind: "compare",
        title: "Redirection in the Guide and today",
        book: "Free redirection of letter mail by the post office of address; half the prepaid rate on parcels outside the same post town; no interception in transit (Clauses 67–71).",
        today: "For accountable domestic items and international inward items, the sender may recall the item or change the address or addressee's name for a fee (Schedule I, Table VI: ₹6 per item in the Regulations, 2024), without the addressee's consent. The addressee may change the address free within the same delivery office, otherwise for the same fee. No request is accepted once the item is out for delivery, seized, confiscated or destroyed, and fees are not refunded (regulations 55–57).",
        examAnswer: "Guide: no interception in transit. Today: the sender can recall an accountable item or change its address for a fee, as long as it is not yet out for delivery.",
        source: "Clauses 67–71 · Regulations 55–57",
      },
    ],
  },

  /* ───────────────────────────── 7.3 ───────────────────────────── */
  {
    heading: "3. Change of address",
    source: "PO Guide Part I, Clauses 72–73 · Regulations, 2024, regulation 69",
    blocks: [
      {
        kind: "steps",
        title: "Instructions on moving house",
        items: [
          { title: "Both offices", text: "Give written instructions at the office being left and the one being moved to, covering money orders too (Clause 72(1))." },
          { title: "Simple and direct", text: "Say whether they apply to all articles and to family members. Complicated, conditional or tour-programme instructions are ignored (Clause 72(1))." },
          { title: "Valid 3 months", text: "Each change needs separate instructions, valid for 3 months unless renewed. People leaving India may specify a longer period (Clause 73). Regulation 69 keeps the 3-month limit today." },
        ],
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Leaving India",
        text: "Inland letter mail is redirected abroad only on express written instructions and if the foreign-post conditions are met. Unpaid or underpaid inland packets go abroad only if fully prepaid at the foreign rate (Clause 72(2)).",
      },
    ],
  },

  /* ───────────────────────────── 7.4 ───────────────────────────── */
  {
    heading: "4. Return to sender",
    source: "PO Guide Part I, Clauses 74–76 · Regulations, 2024, regulations 62, 64–68",
    blocks: [
      { kind: "diagram", diagramId: "ch07-undelivered-path" },
      {
        kind: "table",
        title: "Undeliverable articles in the post office (Clause 74)",
        columns: ["Situation", "Treatment"],
        rows: [
          ["Illegible or incomplete address, or lost wrapper", "Straight to the RLO, unless fully prepaid with the sender's address outside, then returned to the sender"],
          ["Addressee unknown, moved without notice or not found", "Held 7 days after enquiries fail, then returned to the sender if the sender's address is shown and nothing is due; otherwise to the RLO"],
          ["Redirected article undeliverable at the new office", "Not held once the addressee can't be found"],
          ["Undelivered registered newspaper packets", "Returned direct to the sender after 7 days"],
          ["Refused, gone abroad without instructions, or dead with no one to receive", "Not held; sent to the RLO, with the exceptions below"],
        ],
        source: "PO Guide Part I, Clause 74",
      },
      {
        kind: "list",
        title: "Exceptions that go straight back to the office of posting",
        items: [
          "Refused unregistered articles showing the sender's name and address.",
          "Unclaimed and refused insured articles, and refused registered articles including V.P.; if the sender can't be found, they go to the RLO.",
        ],
      },
      {
        kind: "concept",
        title: "The rule today",
        lead: "Regulations 62, 64–68",
        body: [
          "An undelivered item is held 7 days at the office of address after enquiries fail (regulation 64). Refused and unclaimed items go back at once to the office of posting, then to the RLO if the sender can't be found (regulation 62(2)).",
          "At the RLO, items are detained 15 days if unaccountable and 30 days if accountable (regulation 67).",
          "Then: papers without intrinsic value are sold as waste or destroyed; magazines and newspapers may be used for a public purpose at the Regional Head's option; items of value are auctioned; unpaid postcards and letter cards are destroyed at once (regulation 68).",
        ],
        source: "Post Office Regulations, 2024",
        origin: "current",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The sender pays",
        text: "The sender must pay any postage or other sum due on an article returned to them. If they refuse, the Post Office recovers it as described in Clause 52 (Clause 76).",
      },
    ],
  },

  /* ───────────────────────── Vault ───────────────────────── */
  {
    heading: "5. Memorize — quick-recall vault",
    source: "PO Guide Part I · Regulations, 2024",
    blocks: [
      {
        kind: "table",
        title: "Numbers that are asked",
        columns: ["Point", "Answer", "Source"],
        rows: [
          ["Poste Restante article kept", "Up to 1 month", "Clause 65(1)"],
          ["V.P. Poste Restante article kept", "7 days", "Clause 65(2)"],
          ["Parcel redirection fee (Guide)", "Half the prepaid rate", "Clause 71"],
          ["Change-of-address instructions valid", "3 months", "Clause 73 · Reg 69"],
          ["Detention after enquiries fail", "7 days", "Clause 74(b) · Reg 64"],
          ["RLO detention today", "15 days unaccountable · 30 days accountable", "Reg 67"],
          ["Recall or change-of-address fee today", "Schedule I, Table VI", "Reg 55"],
        ],
      },
    ],
  },

  /* ───────────────────────── Cases ───────────────────────── */
  {
    heading: "6. Worked counter cases",
    source: "Applied from Clauses 64–76 and Regulations, 2024",
    blocks: [
      {
        kind: "steps",
        title: "Case 1 · A sender wants a Speed Post item stopped while it is in transit",
        items: [
          { title: "Guide", text: "No interception in transit (Clause 68)." },
          { title: "Today", text: "A recall request with the fee is accepted unless the item is already out for delivery (regulations 55–56)." },
        ],
      },
      {
        kind: "steps",
        title: "Case 2 · A son opens his father's letter, reseals it and reposts it to the father's new address",
        items: [
          { title: "Rule", text: "An opened article reposted is charged as a fresh posting (Clause 70)." },
        ],
      },
      {
        kind: "steps",
        title: "Case 3 · An unregistered letter with no sender address can't be delivered",
        items: [
          { title: "Path", text: "Held 7 days, then to the RLO. There it is opened to find the sender; if none is found it is disposed of after the fixed period (Clauses 74–75)." },
        ],
      },
    ],
  },

  /* ───────────────────────── Traps ───────────────────────── */
  {
    heading: "7. Exam traps & common mistakes",
    source: "PO Guide Part I, Clauses 64–76",
    blocks: [
      {
        kind: "list",
        ordered: true,
        items: [
          "Poste Restante is one month, but a V.P. Poste Restante article is only seven days.",
          "Letter redirection is free; only parcels pay half the prepaid rate, and not within the same post town.",
          "Once the article or its notice has been tendered, it is not redirected.",
          "Refused insured and refused registered articles go straight to the office of posting, not first to the RLO.",
          "RLO detention is 15 days for unaccountable items and 30 days for accountable items. Don't swap them.",
        ],
      },
    ],
  },

  /* ───────────────────────── Recap ───────────────────────── */
  {
    heading: "8. Chapter recap",
    source: "PO Guide Part I · Regulations, 2024",
    blocks: [
      {
        kind: "list",
        items: [
          "Poste Restante: real names only; kept one month (V.P. seven days).",
          "Redirection happens only at the office of address; letters are redirected free, parcels pay half.",
          "Change-of-address instructions: both offices, simple, valid three months.",
          "Undeliverable: held seven days, then back to the sender or to the RLO.",
          "RLO today: 15 or 30 days, then sold, used, auctioned or destroyed.",
        ],
      },
    ],
  },

  /* ───────────────────────── Practice ───────────────────────── */
  {
    heading: "9. Practice set with solutions",
    source: "PO Guide Part I · Regulations, 2024",
    blocks: [
      { kind: "qa", question: "A Poste Restante article (not V.P.) is kept for at most: (a) 7 days (b) 15 days (c) one month (d) three months", answer: "(c) One month.", source: "Clause 65(1)" },
      { kind: "qa", question: "Under the Guide, a parcel redirected to another post town pays: (a) nothing (b) full prepaid rate (c) half the prepaid rate (d) double rate", answer: "(c) Half the prepaid rate for each redirection.", source: "Clause 71" },
      { kind: "qa", question: "Change-of-address instructions are ordinarily valid for: (a) 1 month (b) 3 months (c) 6 months (d) 1 year", answer: "(b) Three months.", source: "Clause 73 · Regulation 69" },
      { kind: "qa", question: "Where can a postal article be redirected under the Guide? (a) At any office in transit (b) Only at the post office of address (c) At the RLO (d) At the booking office", answer: "(b) Only at the post office to which it is addressed.", source: "Clause 68" },
      { kind: "qa", question: "An accountable item is detained at the RLO today for: (a) 7 days (b) 15 days (c) 30 days (d) 60 days", answer: "(c) 30 days.", source: "Regulation 67" },
      { kind: "qa", question: "Unpaid postcards that reach the RLO are: (a) auctioned (b) destroyed at once (c) returned (d) held 30 days", answer: "(b) Destroyed forthwith.", source: "Regulation 68(1)(d)" },
      { kind: "qa", question: "Who pays postage due on an article returned to the sender? (a) The Post Office (b) The addressee (c) The sender (d) Nobody", answer: "(c) The sender.", source: "Clause 76" },
    ],
  },
];
