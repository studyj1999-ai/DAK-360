/**
 * DAK 360 — Chapter 3 — Registration of Postal Articles
 * ─────────────────────────────────────────────────────────────────────────────
 * Sources: PO Guide Part I, Section II (registration) · India Post domestic
 * value-added service fees (as held in src/data/rates.ts, verified 3 Nov 2026).
 *
 * Study-book layout: each fact once, extras as highlighted boxes. Fees are
 * today's; the earlier Rs 19 / Rs 5 figures were outdated and are removed.
 * Insurance is taught in Ch 8 and is only referred to here.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Registration puts an article on record: it is receipted at booking, handed over under signature at every stage, and delivered only against the addressee's signature.",
  why: "Booking, custody, delivery and compensation questions all turn on whether an article is registered.",
  example: "A candidate sends original certificates by registered post: the receipt proves posting, and an AD card signed by the addressee proves delivery.",
};

export const sections: ChapterSection[] = [
  {
    heading: "1. What registration is and when it is compulsory",
    source: "PO Guide Part I, Section II (registration)",
    blocks: [
      {
        kind: "definition",
        term: "Registration",
        text: "The service by which an article is entered in the Department's records, given a number, passed between offices under signature, and delivered against the signature of the addressee or an authorised person.",
        source: "PO Guide Part I, Section II",
      },
      {
        kind: "para",
        text: "Letters, cards, packets and parcels may all be registered at the sender's choice, provided they meet the ordinary conditions of transmission. Registration does not raise any class limit: a registered letter is still a letter.",
      },
      {
        kind: "concept",
        title: "When registration is compulsory",
        lead: "These articles cannot travel unregistered",
        body: ["Some articles carry too much risk or value to travel on the ordinary, unrecorded route."],
        points: [
          "Every insured article (insurance is taught in Ch 8)",
          "Every value-payable article",
          "Articles containing currency, coin, bullion, jewellery or precious stones — which must also be insured",
          "Parcels: registration is mandatory for India Post Parcel (retail) today",
        ],
        source: "PO Guide Part I, Section II · India Post domestic VAS fees",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "caution",
        title: "Never in a letter box",
        text: "An article for registration must be handed in at the counter of an office that does registration work.",
      },
    ],
  },
  {
    heading: "2. Booking and fees",
    source: "PO Guide Part I, Section II · India Post domestic VAS fees",
    blocks: [
      {
        kind: "steps",
        title: "At the counter",
        items: [
          { title: "Check the article", text: "Fully and correctly addressed, with the sender's name and address on the cover, and properly closed." },
          { title: "Collect charges in full", text: "Postage plus the registration fee — both prepaid. A registered article is never accepted with postage due." },
          { title: "Issue the receipt", text: "The sender gets a receipt bearing the article's registration number." },
        ],
        source: "PO Guide Part I, Section II",
      },
      {
        kind: "table",
        title: "Current fees",
        columns: ["Service", "Fee"],
        rows: [
          ["Registration — letters, letter cards, postcards", "₹5"],
          ["Registration — India Post Parcel (retail)", "₹17 (mandatory)"],
          ["Acknowledgement Due (AD)", "₹3"],
          ["Speed Post", "Registration included; addressee-specific registration ₹5 + GST"],
        ],
        source: "India Post domestic value-added service fees (verified 3 Nov 2026)",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Two proofs, two documents",
        text: "The booking receipt proves posting and is needed for any enquiry or claim. The AD card, signed by the addressee and returned, proves delivery.",
      },
    ],
  },
  {
    heading: "3. Delivery and compensation",
    source: "PO Guide Part I, Section II (registration)",
    blocks: [
      {
        kind: "concept",
        title: "Delivery",
        lead: "In person, against signature",
        body: [
          "A registered article is delivered to the addressee or an authorised person against signature, or a thumb impression attested by a witness. If no one is available an intimation is left; the article is kept at the delivery office for seven days and, if still unclaimed, returned to the sender.",
        ],
        source: "PO Guide Part I, Section II",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Compensation for loss",
        lead: "An act of grace, within limits",
        body: [
          "For loss, mis-delivery or damage of an ordinary registered article, compensation up to Rs 100 or the actual value, whichever is less, may be granted by the Head of the Circle as an act of grace. The claim must be made within three months of posting, with the booking receipt.",
        ],
        points: [
          "Not payable for loss by force majeure",
          "Not payable where the sender's packing was at fault",
          "Not payable for prohibited contents",
          "Valuables need insurance, which covers the insured value",
        ],
        source: "PO Guide Part I, Section II (compensation)",
        origin: "book",
      },
    ],
  },
  {
    heading: "4. Practice questions",
    source: "PO Guide Part I, Section II",
    blocks: [
      { kind: "qa", question: "Can an article for registration be posted in a letter box?", answer: "No. It must be presented at the counter of an office that does registration work.", source: "PO Guide Part I, Section II" },
      { kind: "qa", question: "Name two classes of article that must always be registered.", answer: "Insured articles and value-payable articles.", source: "PO Guide Part I, Section II" },
      { kind: "qa", question: "What proves posting, and what proves delivery, of a registered article?", answer: "The booking receipt proves posting; the AD card signed by the addressee proves delivery.", source: "PO Guide Part I, Section II" },
      { kind: "qa", question: "How long is an unclaimed registered article kept at the delivery office?", answer: "Seven days after intimation, then it is returned to the sender.", source: "PO Guide Part I, Section II" },
      { kind: "qa", question: "Who grants compensation for a lost registered article, and within what time must the claim be made?", answer: "The Head of the Circle, as an act of grace; the claim must be made within three months of posting, with the receipt.", source: "PO Guide Part I, Section II" },
    ],
  },
];
