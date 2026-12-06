/**
 * DAK 360 — Chapter 8 — Insurance & Value Payable / COD
 * ─────────────────────────────────────────────────────────────────────────────
 * Sources
 *  • PO Guide Part I, Clauses 172–197 (src/data/manuals/po-guide-part-1.json).
 *  • Post Office Regulations, 2024: regulations 74, 75, 77, 133, 135 and
 *    Schedule IV, Tables II–III.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Insurance makes the Post Office answerable for the declared value of what's inside an article. Value Payable (V.P.) post, now Cash on Delivery (COD), lets the Post Office collect money from the addressee and pay it to the sender.",
  why: "Questions usually ask for limits (₹600/₹10,000 in the Guide, up to ₹1 lakh today), compulsory insurance for valuables, the sealing rules, the conditions under which no compensation is paid, and the V.P. time limits.",
  example: "A jeweller sends a gold chain worth ₹40,000. It must be insured, and for its actual value. Under today's Regulations that's allowed because it's under ₹1 lakh. If the jeweller insures it for less, no compensation is paid on loss.",
};

export const sections: ChapterSection[] = [
  /* ───────────────────────────── 8.1 ───────────────────────────── */
  {
    heading: "1. What may be insured, and for how much",
    source: "PO Guide Part I, Clauses 172–175, 184–185 · Regulations, 2024, regulation 133",
    blocks: [
      {
        kind: "definition",
        term: "Insurance",
        text: "Covers all risks in the course of transmission by post (Clause 173). Today it covers all risks except acts of God, war, riots, civil commotion, and seizure or restraint under legal process or Government order (regulation 133(7)).",
        source: "Clause 173 · Regulation 133(7)",
      },
      {
        kind: "compare",
        title: "Limits",
        book: "Registered letters, registered parcels and their V.P. versions may be insured up to ₹600 at authorised branch offices and ₹10,000 at other authorised offices, never above the real value. Army Post Office articles: up to ₹500 (Clauses 172, 174).",
        today: "Any accountable item may be insured up to ₹1 lakh at identified offices. Currency or bank notes: up to ₹20,000. Never above the real value; precious metals, stones and jewellery must be insured for their actual value (regulation 133(1)–(2)).",
        examAnswer: "Guide: ₹600 at a BO, ₹10,000 elsewhere. Today: up to ₹1,00,000, and ₹20,000 for currency notes.",
        source: "Clauses 172, 174 · Regulation 133",
      },
      {
        kind: "concept",
        title: "When insurance is compulsory",
        lead: "Clause 184 · Regulation 133(2)",
        body: [
          "Coin, bullion, platinum, precious stones, jewellery, currency or bank notes, and articles of gold or silver may go only in insured letters or insured parcels.",
          "If such an article is presented uninsured at the window, it is refused unless insured. If found in transit, it is either returned to the sender or delivered on payment of a ₹2 fee, which is recovered from the sender if the addressee refuses (Clause 184).",
          "The sender must declare the value of gold, bullion, ornaments or notes on the article at the time of posting (Clause 185; regulation 133(4)).",
        ],
        source: "PO Guide Part I · Regulations, 2024",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Documents count too",
        text: "Securities and legal documents may be regarded as having a real value (Clause 172). Today, deeds, plans, contracts and rare manuscripts may be insured up to the cost of replacing them (regulation 133(6)).",
      },
    ],
  },

  /* ───────────────────────────── 8.2 ───────────────────────────── */
  {
    heading: "2. Packing, sealing and booking",
    source: "PO Guide Part I, Clauses 175–181",
    blocks: [
      { kind: "diagram", diagramId: "ch08-sealing" },
      {
        kind: "steps",
        title: "How an insured letter is prepared",
        items: [
          { title: "Strong cover", text: "Securely fastened. No black-bordered, coloured-bordered or window envelopes (Clause 176(1))." },
          { title: "Identical wax seals", text: "Seals in fine wax with a private mark over every flap and seam, so it can't be opened without visible damage. If tied with string or tape, a seal goes over the knot." },
          { title: "Stamps apart", text: "Stamps are spaced apart so they can't hide damage to the cover (Clause 175)." },
          { title: "Insured value on top", text: "Written in words and figures, without erasure, at the top of the address side. Sender's name and address in the lower left-hand corner (Clause 178)." },
          { title: "At the window", text: "Fully prepaid (postage, registration and insurance fee). A receipt is given; mistakes must be pointed out at once (Clauses 175, 180)." },
        ],
      },
      {
        kind: "list",
        title: "Not accepted for insurance",
        items: [
          "Not properly packed, not fully prepaid, or not meeting Clauses 176–178 (Clause 179).",
          "So small or so covered with writing or wax that the official labels can't be affixed (Clause 177).",
        ],
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Free acknowledgement",
        text: "The sender of an insured article gets an acknowledgement of delivery free of charge (Clause 181). Today the sender gets a free proof of delivery, and if it doesn't arrive the delivery postmaster issues a certificate of delivery electronically (regulation 133(8)).",
      },
    ],
  },

  /* ───────────────────────────── 8.3 ───────────────────────────── */
  {
    heading: "3. Insurance fee today",
    source: "Post Office Regulations, 2024, Schedule IV, Table II",
    blocks: [
      {
        kind: "table",
        title: "Insurance fee (domestic), in addition to postage",
        columns: ["Item", "Fee"],
        rows: [
          ["Speed Post parcels, insured value up to ₹200", "₹4"],
          ["Speed Post parcels, above ₹200", "₹4 + 1.5% of the value above ₹200"],
          ["Other items, up to ₹200", "₹10"],
          ["Other items, each extra ₹100 or part", "₹6"],
        ],
        source: "Post Office Regulations, 2024, Schedule IV, Table II",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Loss-only insurance",
        text: "Liquids, perishables and fragile items such as glassware may be insured against loss only, not damage, at the same fee (regulation 133(9)). The sender may also waive the claim in favour of the addressee (regulation 133(10)).",
      },
    ],
  },

  /* ───────────────────────────── 8.4 ───────────────────────────── */
  {
    heading: "4. Compensation",
    source: "PO Guide Part I, Clauses 182–183 · Regulations, 2024, regulations 74, 75, 77",
    blocks: [
      {
        kind: "para",
        text: "Compensation is paid for loss or damage in transit, up to the insured amount, but never more than the real value lost or the actual damage. In a loss case, the sender must give full particulars of the contents and their value (Clause 182; regulation 74).",
      },
      {
        kind: "table",
        title: "No compensation is paid when (Clause 182)",
        columns: ["#", "Situation"],
        rows: [
          ["a", "Misdelivery caused by the sender's wrong or incomplete address"],
          ["b", "Fraud by the sender or addressee"],
          ["c", "The addressee took delivery and signed the receipt"],
          ["d", "Loss not reported within three months of posting"],
          ["e", "Improper or insecure packing"],
          ["f", "No visible damage to the cover or seals"],
          ["g", "Notes, gold coin or bullion not insured for their actual value"],
          ["h", "Loss of halves of currency notes"],
          ["i", "Damage arising from the nature of the article"],
          ["j", "The article contained something prohibited"],
        ],
        source: "PO Guide Part I, Clause 182",
      },
      {
        kind: "compare",
        title: "Time limits",
        book: "Loss to be reported within three months of posting. Compensation paid one month after the loss is reported, unless the Head of the Circle withholds it pending enquiry (Clauses 182(d), 183(1)).",
        today: "Complain for non-receipt after 15 days and within 60 days of booking; for damage or loss of contents within 2 days of receipt. No claim after 60 days. An item is treated as lost 60 days after booking or 30 days after the complaint, whichever is later, and compensation is paid within 10 days (regulations 75, 77).",
        examAnswer: "Guide: 3 months to report, paid after 1 month. Today: 60-day claim limit, payment within 10 days of being declared lost.",
        source: "Clauses 182–183 · Regulations 75, 77",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Recovered after payment",
        text: "If the contents turn up after compensation is paid: when the recovered value plus compensation doesn't exceed the loss, the contents go back to the sender. If it exceeds the loss, the sender repays the excess or the Post Office keeps that part (Clause 183(2)).",
      },
    ],
  },

  /* ───────────────────────────── 8.5 ───────────────────────────── */
  {
    heading: "5. Value Payable post and COD",
    source: "PO Guide Part I, Clauses 186–197 · Regulations, 2024, regulation 135",
    blocks: [
      {
        kind: "definition",
        term: "Value Payable (V.P.) post",
        text: "A system for people who want to pay for goods when they receive them, and for traders who want the Post Office to recover the value of what they supply (Clause 186).",
        source: "Clause 186",
      },
      {
        kind: "table",
        title: "V.P. rules to learn",
        columns: ["Point", "Rule", "Clause"],
        rows: [
          ["Eligible articles", "Registered parcels, letters, book packets and newspapers; recovery up to ₹1,000", "187"],
          ["Declaration", "Sent against a bona fide order; documents with no intrinsic value (bills, railway receipts) may also go V.P.", "188"],
          ["Marking", "'VP' and the amount in words and figures at upper left; sender's address at lower left", "190"],
          ["Bulk booking", "Firms posting at least 10 uninsured V.P. articles daily, at no extra charge", "191"],
          ["Insurance", "Compulsory if the amount to be recovered exceeds ₹100", "192(2)"],
          ["Payment", "Remitted to the sender by money order", "193"],
          ["Detention", "Returned on the 8th day if not taken within 7 days; the addressee may pay for 7 more days", "194"],
          ["Complaints", "Within six months of posting; fee refunded if well-grounded", "196"],
        ],
        source: "PO Guide Part I, Clauses 186–196",
      },
      {
        kind: "compare",
        title: "V.P. then, COD now",
        book: "V.P. registered articles with a V.P. money order form; the Post Office pays the sender by money order (Clauses 187–193).",
        today: "Cash on Delivery for customers who sign an agreement with the Post Office. Fee: 1.6% of the amount recovered up to ₹6,500; above that, ₹100 + 1% of the amount over ₹6,500. COD items may also be insured (regulation 135; Schedule IV, Table III).",
        examAnswer: "Guide: V.P. limit ₹1,000, insurance compulsory above ₹100. Today: COD, by agreement, 1.6% fee up to ₹6,500.",
        source: "Clauses 187–193 · Regulation 135",
      },
    ],
  },

  /* ───────────────────────── Vault ───────────────────────── */
  {
    heading: "6. Memorize — quick-recall vault",
    source: "PO Guide Part I · Regulations, 2024",
    blocks: [
      {
        kind: "table",
        title: "Figures that are asked",
        columns: ["Point", "Answer", "Source"],
        rows: [
          ["Guide limit (BO / other office)", "₹600 / ₹10,000", "Clause 172"],
          ["APO insured articles", "₹500", "Clause 174 note"],
          ["Limit today", "₹1 lakh; notes ₹20,000", "Reg 133"],
          ["Uninsured valuable found in transit", "Delivered on ₹2 fee or returned", "Clause 184"],
          ["Report loss (Guide)", "3 months from posting", "Clause 182(d)"],
          ["Compensation paid (Guide)", "1 month after report", "Clause 183"],
          ["Claim limit today", "60 days from booking", "Reg 75"],
          ["V.P. limit", "₹1,000; insure above ₹100", "Clauses 187, 192"],
          ["V.P. kept", "7 days, +7 on request", "Clause 194"],
        ],
      },
    ],
  },

  /* ───────────────────────── Traps ───────────────────────── */
  {
    heading: "7. Exam traps & common mistakes",
    source: "PO Guide Part I, Clauses 172–197",
    blocks: [
      {
        kind: "list",
        ordered: true,
        items: [
          "Insurance can never exceed the real value, but valuables must be insured for their full actual value.",
          "No visible damage to the cover or seals means no compensation, even if contents are missing.",
          "Insurance requires full prepayment: postage, registration and insurance fee.",
          "Window envelopes and black-bordered envelopes are not allowed for insured letters.",
          "The acknowledgement for an insured article is free; for a plain registered article it is paid.",
          "V.P. insurance is compulsory only above ₹100 of recovery, not for every V.P. article.",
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
          "Insurance covers all transit risks up to the insured value.",
          "Valuables must be insured, for their actual value.",
          "Strong cover, identical wax seals, stamps apart, value written at the top.",
          "Ten situations bar compensation; know them by letter.",
          "V.P. (now COD) collects the price from the addressee for the sender.",
        ],
      },
    ],
  },

  /* ───────────────────────── Practice ───────────────────────── */
  {
    heading: "9. Practice set with solutions",
    source: "PO Guide Part I · Regulations, 2024",
    blocks: [
      { kind: "qa", question: "Under the PO Guide, the maximum insurance at an authorised branch post office is: (a) ₹500 (b) ₹600 (c) ₹1,000 (d) ₹10,000", answer: "(b) ₹600.", source: "Clause 172" },
      { kind: "qa", question: "Under the Regulations, 2024, currency notes may be sent insured up to: (a) ₹10,000 (b) ₹20,000 (c) ₹50,000 (d) ₹1,00,000", answer: "(b) ₹20,000.", source: "Regulation 133(2)" },
      { kind: "qa", question: "An uninsured letter clearly containing jewellery is found in transit. It is: (a) destroyed (b) sent to the RLO (c) returned to the sender or delivered on a ₹2 fee (d) confiscated", answer: "(c) Returned to the sender, or delivered to the addressee on payment of ₹2.", source: "Clause 184" },
      { kind: "qa", question: "Which of these bars compensation on an insured article? (a) Loss reported in two months (b) No visible damage to the seals (c) Insured for actual value (d) Delivered after delay", answer: "(b) No visible damage to the cover or seals.", source: "Clause 182(f)" },
      { kind: "qa", question: "A V.P. article must be insured when the amount to be recovered exceeds: (a) ₹50 (b) ₹100 (c) ₹500 (d) ₹1,000", answer: "(b) ₹100.", source: "Clause 192(2)" },
      { kind: "qa", question: "If the addressee doesn't take a V.P. article within 7 days, it is returned on the: (a) 7th day (b) 8th day (c) 15th day (d) 30th day", answer: "(b) 8th day, unless detention for 7 more days is requested and paid for.", source: "Clause 194" },
      { kind: "qa", question: "Today a non-receipt complaint can be made: (a) within 7 days (b) after 15 and within 60 days of booking (c) within 6 months (d) any time", answer: "(b) After 15 days and within 60 days of booking.", source: "Regulation 75" },
    ],
  },
];
