/**
 * DAK 360 — Chapter 42 — Domestic Tariff Table & Money Order (Official Website)
 * ─────────────────────────────────────────────────────────────────────────────
 * A v2 premium chapter built from two official pages: the Domestic Tariff page
 * (Mail Products › Domestic Services) and the Domestic Money Order page
 * (Banking › Money Remittance Services).
 *
 * Authoring rules obeyed here (see ./PLAYBOOK.md):
 *   1. Ordered by the pages' own logic — the tariff shelves first, then the
 *      money order provisions in the order a clerk needs them: definition,
 *      ceiling, payment, then redirection, stop payment and the unpaid order.
 *   2. Website text is the primary story; the tariff rows and the money order
 *      provisions appear verbatim as quote blocks with plain-English decodes.
 *   3. Tariff slabs are tables; the step system and each provision are concept
 *      cards; the milestone ladder is a callout.
 *
 * Facts policy: every figure below is printed on the official pages carried in
 * the chapter's legacy entry (retrieved 12 Nov 2026). No invented numbers.
 * No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Two official pages in one chapter. The Domestic Tariff table prices the entire counter — letters, letter cards, postcards, book post, periodicals, registered newspapers, Gyan Post and the supplementary fees down to OTP-based delivery. The Money Order provisions then govern the oldest remittance product: the ₹10,000 ceiling, payment, redirection, stop-payment, void and forfeiture.",
  why: "Every article priced at a counter in a day traces to this table, and the money order rules — with their quiet milestones of three months, seven days, two months and three years — are among the most finely examined provisions on the website.",
  example: "A counter assistant prices a mixed bag in one glance: a 60-gram letter is two 20-gram steps at ₹5 each; a book packet of 120 grams is ₹4 plus ₹3; a registered newspaper bundle of 250 grams is 50 paise plus two 20-paise steps; the Gyan Post set of 4 kg is ₹100, exclusive of taxes. The same customer then sends an ₹8,000 money order — within the ten-thousand ceiling, no fraction of a rupee — and asks for the certificate of payment, available because the request came within three months of booking.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the domestic tariff, shelf by shelf
  // ==========================================================================
  {
    heading: "Domestic Tariff",
    source: "India Post website — Mail Products › Domestic Services › Domestic Tariff",
    blocks: [
      {
        kind: "para",
        text: "The official page opens with a single sentence of authority — the following rates of postage shall be chargeable — and then prices the counter shelf by shelf. Learn it in three shelves: the letter family, the printed-matter family, and the supplementary fees that ride on top.",
      },
      {
        kind: "quote",
        label: "Domestic Tariff — the letter family (word for word)",
        text: "Letters — Weight not exceeding twenty grams: ₹ 5/-. Every twenty grams or fraction thereof: ₹ 5/-. Letter Cards — For a letter card: ₹ 2.50/-. Postcards — For a Postcard: 50 paise. Book Post — First fifty grams or fraction thereof: ₹ 4/-. Every additional fifty grams or fraction thereof in excess of fifty grams: ₹ 3/-. Literature for the Blind — Literature for the blind: Exempted from postage. Embossed Envelopes — For each (Domestic) envelope: ₹ 5/-. Air mail fee (chargeable in addition to the postage and other fee payable on items posted for transmission by air at any post office in India) — First fifty grams or fraction thereof: ₹ 2/-. Every additional fifty grams or fraction thereof: ₹ 1/-.",
        decode: "The letter family in one strip. Letters step every twenty grams; book post every fifty; the air mail fee also steps every fifty grams, but it stacks ON TOP of postage and other fees — it is a fee for conveyance by air, not a postage rate. Literature for the blind alone travels free of postage.",
        source: "India Post website — Mail Products › Domestic Services › Domestic Tariff",
      },
      {
        kind: "concept",
        title: "The step system — 'or fraction thereof'",
        lead: "How the counter computes a price",
        body: [
          "Every step in the table is per so many grams or fraction thereof. The fraction rule means a part counts as a whole: a 60-gram letter is two 20-gram steps at ₹5 each — twenty grams, then the forty-gram remainder as a second full step. A book packet of 120 grams is ₹4 for the first fifty grams, then ₹3 for the fraction beyond.",
          "The examiner's statement questions are built on this rule: a fraction of a step is never ignored and never rounded down.",
        ],
        source: "India Post website — Mail Products › Domestic Services › Domestic Tariff",
        origin: "website",
      },
      {
        kind: "table",
        title: "Periodical Post — rates by value band",
        columns: ["Value of contents", "First 100 g (or part)", "Each additional 100 g (or part)"],
        rows: [
          ["₹1 - ₹20", "₹2", "₹3"],
          ["₹21 - ₹50", "₹4", "₹5"],
          ["₹51 and above", "₹8", "₹9"],
        ],
        source: "India Post website — Mail Products › Domestic Services › Domestic Tariff",
        note: "The periodical's own value decides the band — the pricier the periodical, the higher both the opener and the step.",
      },
      {
        kind: "table",
        title: "Registered Newspapers — single copy and packets",
        columns: ["Type", "Weight", "Rate"],
        rows: [
          ["Single copy", "Not exceeding 50 g", "25 paise"],
          ["Single copy", "Exceeding 50 g but not exceeding 100 g", "50 paise"],
          ["Single copy", "Each additional 100 g or fraction beyond 100 g", "20 paise"],
          ["More than one copy of the same issue, in one packet", "Not exceeding 100 g", "50 paise"],
          ["More than one copy of the same issue, in one packet", "Each additional 100 g or fraction beyond 100 g", "20 paise"],
        ],
        source: "India Post website — Mail Products › Domestic Services › Domestic Tariff",
      },
      {
        kind: "concept",
        title: "Where newspaper packets are delivered",
        lead: "The printed Note behind the newspaper rate",
        body: [
          "The tariff page carries a Note with teeth: for registered newspapers, packets shall not be delivered at any addressee's residence but shall be given to a recognized agent at the post office. The 250-gram bundle in the counter scene — 50 paise for the first hundred grams plus two 20-paise steps — is therefore handed over at the post office counter, never at the door.",
        ],
        source: "India Post website — Mail Products › Domestic Services › Domestic Tariff",
        origin: "website",
      },
      {
        kind: "table",
        title: "Gyan Post — rates",
        columns: ["Weight", "Rate"],
        rows: [
          ["Upto 300 grams", "₹20"],
          ["301 - 500 grams", "₹25"],
          ["501 - 1000 grams", "₹35"],
          ["1001 - 2000 grams", "₹50"],
          ["2001 - 3000 grams", "₹65"],
          ["3001 - 4000 grams", "₹80"],
          ["4001 - 5000 grams", "₹100"],
        ],
        source: "India Post website — Mail Products › Domestic Services › Domestic Tariff",
        note: "The rates for Gyan Post are exclusive of applicable taxes.",
      },
      {
        kind: "table",
        title: "Supplementary fees — registration to OTP delivery",
        columns: ["Service", "Fee"],
        rows: [
          ["Registration — Speed Post Document or Speed Post Parcel (in addition to postage)", "₹5"],
          ["Attested copy of the original receipt for a registered item", "₹2"],
          ["Insurance fee — Speed Post Parcels, insured value up to ₹200", "₹4"],
          ["Insurance fee — Speed Post Parcels, insured value above ₹200", "₹4 + 1.50% of the value exceeding ₹200"],
          ["Cash on Delivery (Contractual) — amount up to ₹6,500", "1.6% of the amount recovered"],
          ["Cash on Delivery (Contractual) — amount above ₹6,500", "₹100 + 1% of the amount exceeding ₹6,500"],
          ["Proof of Delivery — per item", "₹10, plus postage and other applicable fees"],
          ["OTP Based Delivery", "₹5"],
        ],
        source: "India Post website — Mail Products › Domestic Services › Domestic Tariff",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The small fees and the two percentages",
        text: "The flat-fee set reads 5-2-10-5: registration ₹5, attested copy ₹2, proof of delivery ₹10, OTP-based delivery ₹5. The two percentage rules are the trickier marks: insurance above ₹200 is ₹4 PLUS 1.50% of the excess, and contractual COD above ₹6,500 is ₹100 PLUS 1% of the excess — never the percentage alone.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the money order: what it is and how it is paid
  // ==========================================================================
  {
    heading: "Money Order — definition, ceiling and payment",
    source: "India Post website — Banking › Money Remittance Services › Domestic Money Order",
    blocks: [
      {
        kind: "para",
        text: "The Money Remittance Services page states the money order's law in the order a clerk needs it: what the instrument is, how much it may carry, the certificate that proves payment, and how the money reaches the payee.",
      },
      {
        kind: "quote",
        label: "Domestic Money Order — definition and ceiling (word for word)",
        text: "Money order (MO) shall be an order issued by the Post Office for the payment of a sum of money to the person in whose name the money order is sent, by the remitter. The maximum amount for which a single money order may be issued shall not exceed ten thousand rupees and shall not include a fraction of a rupee.",
        decode: "Two hard limits stand in one sentence. A single money order cannot exceed ten thousand rupees, and it cannot carry a fraction of a rupee — whole rupees only. The ₹8,000 order in the counter scene clears both bars.",
        source: "India Post website — Banking › Money Remittance Services › Domestic Money Order",
      },
      {
        kind: "concept",
        title: "Certificate of payment — the three-month window",
        lead: "Proof, on request, in time",
        body: [
          "A certificate of payment is issued on the request of the remitter — subject to the request being made within three months from the date of booking. After the window closes, the proof is no longer the remitter's to claim.",
        ],
        source: "India Post website — Banking › Money Remittance Services › Domestic Money Order",
        origin: "website",
      },
      {
        kind: "concept",
        title: "How a money order is paid",
        lead: "At the payee's address, to the payee or an authorised person",
        body: [
          "Payment is ordinarily made at the address of the payee — to the payee, or to any person authorized by the payee. The money follows the name on the order, and only that name's owner or its nominee may receive it.",
          "Where the payee is a minor or illiterate, or where a physical or mental condition renders the payee incapable of providing acquittance of having received the money, the identity of the payee is verified in the manner specified by administrative instructions of the Director General from time to time.",
        ],
        source: "India Post website — Banking › Money Remittance Services › Domestic Money Order",
        origin: "website",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The ceiling pair and the payee rule",
        text: "The examiner tests the ceiling as one compound answer: ten thousand rupees AND no fraction of a rupee. And payment goes to the payee or a person authorized BY THE PAYEE — an authorization from the remitter does not redirect a money order.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the money order that does not go smoothly
  // ==========================================================================
  {
    heading: "Money Order — redirection, stop payment, void and forfeiture",
    source: "India Post website — Banking › Money Remittance Services › Domestic Money Order",
    blocks: [
      {
        kind: "para",
        text: "The provisions that follow govern the money order that does not go smoothly — moved, stopped, refused, undeliverable, unpaid, or claimed after death. They appear in the website's own sequence, and each carries a milestone the examiner numbers.",
      },
      {
        kind: "concept",
        title: "Redirection — free, with identity proof",
        lead: "The address may move; the name never",
        body: [
          "A money order may be redirected to another address of the payee, free of charge, if the payee makes a request as specified by administrative instructions, along with proof of identity.",
          "The counterpart rule is absolute: no alteration in the name of the payee is permitted in the money order. The address can change; the name never does.",
        ],
        source: "India Post website — Banking › Money Remittance Services › Domestic Money Order",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Stop payment — until the postman has it",
        lead: "The remitter's window and the refund's deduction",
        body: [
          "A money order may be stopped and returned to the remitter, free of charge, on the remitter's request — but only until the delivery post office issues it to the postman for delivery. Once the order is in the postman's hands, the window is shut.",
          "When a stop succeeds, the amount of the money order is refunded to the remitter excluding the commission. And in no case is the Post Office responsible for an inability or failure to stop payment of a money order as per the remitter's request.",
        ],
        source: "India Post website — Banking › Money Remittance Services › Domestic Money Order",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Refusal and the seven-day retention",
        lead: "Seven days in the post office, then back to the sender",
        body: [
          "If the payee refuses to take payment on presentation, the amount of the money order is returned to the remitter excluding the commission.",
          "If the payee is unable to take payment and applies for retention, or is not found at the address given on the money order, the order is retained in the post office for a period not exceeding seven days from the date of its presentation to the payee, or from the date it is sent out for payment, as the case may be. If the payee fails to take payment within those seven days, the money order is returned to the remitter on the first working day immediately following the expiry of the period.",
        ],
        source: "India Post website — Banking › Money Remittance Services › Domestic Money Order",
        origin: "website",
      },
      {
        kind: "concept",
        title: "When death closes the order",
        lead: "Payee dead — refund; remitter dead — legal heir",
        body: [
          "If the payee of a money order is dead, the amount of the money order is returned to the remitter. If the remitter is dead, the amount is paid to the legal heir of the remitter, as may be specified by administrative instructions.",
        ],
        source: "India Post website — Banking › Money Remittance Services › Domestic Money Order",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Where the Post Office's liability ends",
        lead: "Wrong names, paid orders, undelivered orders",
        body: [
          "The Post Office is not responsible for the wrong payment of a money order caused by incorrect or incomplete information given by the remitter as to the name and address of the payee. After a money order has been paid, to whosoever it was meant for payment, the Post Office is not liable to any further claim.",
          "The undelivered money order is returned to the remitter, and its amount is paid back excluding the commission.",
        ],
        source: "India Post website — Banking › Money Remittance Services › Domestic Money Order",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Void at two months, forfeited at three years",
        lead: "The order's two clocks",
        body: [
          "When, for any reason, a money order remains unpaid — either to the payee or to the remitter — at the end of the second month following the month of its issue, it is treated as void by the office of issue.",
          "A second, longer clock runs beside the first: the amount of a money order unpaid beyond three years from the date of booking is forfeited, and after the expiry of that period it is treated as revenue to the Government of India.",
        ],
        source: "India Post website — Banking › Money Remittance Services › Domestic Money Order",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Suspension of service — the Circle Head's power",
        lead: "Special circumstances, order in writing",
        body: [
          "The services of money orders by any particular post office, or group of post offices, may in special circumstances be suspended by the Circle Head, by order in writing. The power is local and documented — never silent, never national.",
        ],
        source: "India Post website — Banking › Money Remittance Services › Domestic Money Order",
        origin: "website",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The milestones ladder — 3 months, 7 days, 2 months, 3 years",
        text: "Learn the money order's clocks as one ladder: the certificate of payment window is three months from booking; the retention window is seven days; the void point is the end of the second month following the month of issue; the forfeiture point is three years from booking, when the amount becomes revenue to the Government of India. Every refund along the way excludes the commission — and the stop-payment window closes the moment the delivery post office issues the order to the postman.",
      },
    ],
  },
];
