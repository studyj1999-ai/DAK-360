/**
 * DAK 360 — Chapter 38 — India Post Parcel: Retail & Last Mile (Official
 *                Website)
 * ─────────────────────────────────────────────────────────────────────────────
 * A WEBSITE CHAPTER. Built from the legacy chapter entry alone — no study
 * pack, no enrichment, no visual pack. The official India Post Parcel pages
 * are the single source, carried here in the pages' own order: the product
 * and its test first; then the packaging, detention and declaration
 * conditions; then the retail tariff and the Last Mile tariff, both
 * effective 01.08.2026 vide S.O. 4241(E).
 *
 * Authoring rules obeyed (see ./PLAYBOOK.md):
 *   1. The website pages' own order — product and conditions first, then
 *      the tariff tables. No invented headings.
 *   2. Sub-headings are concept cards; the tariff and condition sets are
 *      tables; quick figures are factgrids; the regulation text is quoted
 *      verbatim and decoded in plain English.
 *   3. No fact appears twice; the at-the-counter scene lives in the brief.
 *
 * Facts policy: every figure below is printed on the official India Post
 * Parcel pages of indiapost.gov.in (retrieved 12 Nov 2026) as carried in
 * the legacy chapter entry, including the tariff tables effective 01.08.2026
 * vide S.O. 4241(E), Gazette of India dated 31.07.2026. No invented numbers.
 * No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "The official India Post Parcel pages in one chapter: how the old Registered Parcel Service was reintroduced as India Post Parcel (Retail), what makes an item a parcel, the packaging, detention and declaration conditions, the retail tariff effective 01.08.2026, and the separate Last Mile rates for parcels booked or inducted at delivery offices and parcel hubs.",
  why: "The parcel is the Department's merchandise-carrying product, and the exam quotes these pages directly — the 35-kilogram and dimension ceilings, the merchandise declaration, the pre-payment rule, and the tariff slabs with their notifying Sales Order.",
  example:
    "A shopkeeper books a 2.4-kg gift hamper to another state. It weighs more than 500 grams and measures within 1.5 metres length and 3 metres length-plus-girth, so it is an India Post parcel; it is inscribed \"India Post Parcel\", declared as merchandise, fully pre-paid, and booked in the 2001-3000 g slab: ₹337 for Other States plus GST. A lighter 1.2-kg consignment inducted at the delivery office itself for last-mile delivery pays from the separate Last Mile table instead.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — India Post Parcel (Retail): the product and its test
  // ==========================================================================
  {
    heading: "India Post Parcel (Retail)",
    source: "India Post website — Mail Products › Domestic Services › India Post Parcel",
    blocks: [
      {
        kind: "para",
        text: "The page opens with the product's identity and its test. The Post Office offers India Post Parcel-Retail to individual and bulk customers, every parcel is treated as an accountable item, and the Registered Parcel Service which was earlier in operation has now been reintroduced as India Post Parcel (Retail). Then comes the rule that decides what enters the parcel stream.",
      },
      {
        kind: "figure",
        src: "/academy/images/speedpost-ems-label.jpg",
        alt: "India EMS and Speed Post postal label example",
        caption: "Context image: a real India EMS/Speed Post label. The current parcel thresholds, tariffs and service promises remain governed by the cited official pages.",
        credit: "SpeedPostEMS.JPG — Kristoferb / Wikimedia Commons — CC BY-SA 3.0",
        creditUrl: "https://commons.wikimedia.org/wiki/File:SpeedPostEMS.JPG",
      },
      {
        kind: "definition",
        term: "India Post parcel",
        text: "An item shall be treated as an India Post parcel if it complies with at least one of the following: it weighs more than 500 grams; or it has the minimum dimensions — 100 mm in roll form, with the sum of length and twice diameter 170 mm, or 140 × 90 mm in other than roll form, with a tolerance of ±2 mm.",
        source: "India Post website — Mail Products › Domestic Services › India Post Parcel",
      },
      {
        kind: "factgrid",
        title: "The parcel ceilings",
        facts: [
          { label: "Maximum length", value: "1.5 metres" },
          { label: "Maximum length and girth combined", value: "3 metres" },
          {
            label: "Maximum gross weight",
            value: "35 kilograms, or the volumetric weight as defined",
          },
        ],
        source: "India Post website — Mail Products › Domestic Services › India Post Parcel",
      },
      {
        kind: "concept",
        title: "Not a letter? Then it is merchandise",
        lead: "The customer's declaration at the window",
        body: [
          "The page's proviso draws the boundary with the letter family: where the item is not a letter item as defined in sub-regulation (1) of regulation 87 of the Post Office Regulations, 2024, it shall be declared as \"merchandise\" by the customer.",
          "The declaration is the sender's act, not the counter's — the window records what the customer states, and the merchandise label is what separates a goods parcel from personal correspondence in the books.",
        ],
        source: "India Post website — Mail Products › Domestic Services › India Post Parcel",
        origin: "website",
      },
      {
        kind: "concept",
        title: "The inscription and the pre-payment",
        lead: "\"India Post Parcel\" on the face; postage fully pre-paid per rule 9",
        body: [
          "Any India Post parcel presented at the window shall have the inscription \"India Post Parcel\" on it, with such value additions as may be paid for by the sender. And the postage on a parcel shall be fully pre-paid, through any of the modes of payment mentioned in rule 9 of the Post Office Regulations, 2024.",
          "Two printed Notes soften the pre-payment rule at the edges. Franking impressions of such models of franking machines of vendors approved by the Director General are deemed to be a mode of prepayment of postage; and nothing in the rule prevents the booking of parcels where the postage is collected at a later stage, as permitted by the Director General.",
        ],
        points: [
          "Inscription — \"India Post Parcel\", with paid value additions",
          "Postage — fully pre-paid, per the modes in rule 9",
          "Note 1 — DG-approved franking machine impressions deemed prepayment",
          "Note 2 — later collection permitted, as the Director General allows",
        ],
        source: "India Post website — Mail Products › Domestic Services › India Post Parcel",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Surface transmission — and the paid extras",
        lead: "Ordinarily by surface only; four value-added services on fee",
        body: [
          "India Post parcels are ordinarily transmitted by surface only. The premium services ride on top, each on payment of a fee specified by administrative instructions from time to time: addressee specific delivery, cash on delivery, insurance and proof of delivery.",
          "Read the two sentences together and the product's economy shows: a plain parcel moves by surface at the standard tariff, and the sender buys precision — a named addressee, cash collection, cover against loss, proof of reaching — as extras.",
        ],
        source: "India Post website — Mail Products › Domestic Services › India Post Parcel",
        origin: "website",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — packaging, detention and declaration (the page's own
  // condition set)
  // ==========================================================================
  {
    heading: "Parcel — packaging, detention and declaration",
    source: "India Post website — Mail Products › Domestic Services › India Post Parcel",
    blocks: [
      {
        kind: "para",
        text: "Between booking and delivery, the page fixes the operational frame in four strokes: how a parcel must be packed, what happens to one found carrying contraband, the declaration that accompanies every parcel, and the instruction-bound manner of the whole journey.",
      },
      {
        kind: "concept",
        title: "Packaging — conform, or be refused",
        lead: "Packed by the sender or the post office, to specification",
        body: [
          "All India Post parcels shall be packaged by the sender or by the post office, as specified by administrative instructions from time to time. And the rule has teeth: any parcel not packed in conformity with the specifications shall not be accepted for booking.",
          "The refusal happens at the window, before the parcel enters the stream — a badly packed parcel is turned away, not repaired in transit.",
        ],
        source: "India Post website — Mail Products › Domestic Services › India Post Parcel",
        origin: "website",
      },
      {
        kind: "quote",
        label: "Detention in transmission (as the website prints it)",
        text: "If any India post parcel in the course of transmission through post, is found to consist of anything the transmission of which is in contravention of the provisions of the Act or the rules, it shall be detained at the post office nearest to the place at which it is detected shall be dealt in the manner as specified by administrative instructions from time to time.",
        decode:
          "A parcel caught carrying what the Act or the rules forbid is stopped where it is found — at the post office nearest to the point of detection — and held there, its fate decided by administrative instructions. Note the geography: detention happens at the nearest office, not at the destination and not at the booking office.",
        source: "India Post website — Mail Products › Domestic Services › India Post Parcel",
      },
      {
        kind: "concept",
        title: "The declaration that travels with every parcel",
        lead: "A form fixed by instructions, for every parcel addressed to any part of India",
        body: [
          "Every India Post parcel addressed to any part of India shall be accompanied by a declaration, in a form as specified by administrative instructions from time to time. The declaration is not optional and not weighted by distance — it rides with every domestic parcel.",
          "The same instructions govern the whole journey: all India Post parcels shall be booked, transmitted and delivered in the manner as specified by administrative instructions from time to time.",
        ],
        source: "India Post website — Mail Products › Domestic Services › India Post Parcel",
        origin: "website",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the tariff: retail table and Last Mile table
  // ==========================================================================
  {
    heading: "Retail and Last Mile",
    source: "India Post website — India Post Parcel (Retail) tariff · India Post Parcel Last Mile tariff",
    blocks: [
      {
        kind: "para",
        text: "The page ends with the numbers, in two tables. The retail table prices parcels booked across the counter, by weight slab and distance — Local, Within State, Zone/Metro, Other States. The Last Mile table prices a different journey: parcels booked or inducted at a delivery office, or at an identified Parcel Hub or Parcel Processing Centre, for delivery in that very area. Both came into force together, under the authority printed below.",
      },
      {
        kind: "factgrid",
        title: "The tariff's authority",
        facts: [
          { label: "Effective from", value: "01.08.2026" },
          { label: "Notified vide", value: "S.O. 4241 (E)" },
          { label: "Published in", value: "The Gazette of India dated 31.07.2026" },
          {
            label: "Tax",
            value: "Goods and Services Tax levied as applicable",
          },
        ],
        source:
          "indiapost.gov.in — India Post Parcel (Retail) tariff table · Last Mile tariff (retrieved 12 Nov 2026)",
      },
      {
        kind: "table",
        title: "India Post Parcel (Retail) — tariff, effective 01.08.2026",
        columns: ["Weight slab", "Local", "Within State", "Zone/Metro", "Other States"],
        rows: [
          ["Up to 500 grams", "₹28", "₹65", "₹70", "₹72"],
          ["501 - 1000 grams", "₹48", "₹91", "₹106", "₹114"],
          ["1001 - 1500 grams", "₹60", "₹117", "₹142", "₹171"],
          ["1501 - 2000 grams", "₹87", "₹160", "₹198", "₹239"],
          ["2001 - 3000 grams", "₹116", "₹219", "₹277", "₹337"],
          ["3001 - 4000 grams", "₹145", "₹268", "₹344", "₹420"],
          ["4001 - 5000 grams", "₹174", "₹324", "₹420", "₹515"],
          ["Every additional 1 kilogram", "₹30", "₹50", "₹70", "₹90"],
        ],
        source:
          "indiapost.gov.in — India Post Parcel (Retail) tariff table (retrieved 12 Nov 2026)",
        note: "Beyond five kilograms the tariff runs per kilogram on the last row's ladder, each step twenty rupees above the last. Every figure carries GST as applicable.",
      },
      {
        kind: "table",
        title: "India Post Parcel Last Mile — tariff, effective 01.08.2026",
        columns: [
          "Weight slab",
          "Booked or inducted at the Delivery Office",
          "Booked or inducted at an identified Parcel Hub or Parcel Processing Centre",
        ],
        rows: [
          ["Up to 2000 grams", "₹15", "₹20"],
          ["2001 - 5000 grams", "₹22", "₹35"],
        ],
        source:
          "indiapost.gov.in — India Post Parcel Last Mile tariff (retrieved 12 Nov 2026)",
        note: "Two slabs, two induction points — the smallest table on the page, and a favourite short question.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Reading the tariff the examiner's way",
        text: "Anchor the retail table at its corners — Other States opens at ₹72 up to 500 grams and closes at ₹515 at five kilograms — and learn the additional-kilogram ladder 30-50-70-90 from Local to Other States, twenty rupees a step. The Last Mile table is a pair of pairs — 15 and 20 up to two kilograms, 22 and 35 from two to five — asked by induction point: delivery office against parcel hub. Every tariff answer on this page carries the same authority: effective 01.08.2026, vide S.O. 4241(E), GST extra.",
      },
    ],
  },
];
