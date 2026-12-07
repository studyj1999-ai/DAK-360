/**
 * DAK 360 — Chapter 40 — India Post Parcel (Contractual) & Logistics Post
 * (Official Website)
 * ─────────────────────────────────────────────────────────────────────────────
 * A v2 premium chapter built from the official India Post website pages alone:
 * the India Post Parcel (Contractual) page, then the Logistics Post page.
 *
 * Authoring rules obeyed here (see ./PLAYBOOK.md):
 *   1. Ordered by the syllabus topic's own pairing — the contractual parcel
 *      product first, then the full value-chain product.
 *   2. Website text is the primary story; verbatim service wording appears as
 *      quote blocks with plain-English decodes.
 *   3. Sub-headings are concept cards; the dimension figures are a factgrid;
 *      examiner notes are callouts.
 *
 * Facts policy: every figure below is printed on the official pages carried in
 * the chapter's legacy entry (retrieved 12 Nov 2026). No invented numbers.
 * No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "The business tier of the parcel family, straight from the official website: India Post Parcel (Contractual) — the reintroduced Business Parcel Service for customers who sign an agreement with the Department of Posts — and Logistics Post, the full value-chain product that manages a consignment from collection to distribution by road, rail and air.",
  why: "These two pages carry India Post's e-commerce relationship: the agreement that opens the service, the 35-kg ceiling with the volumetric rule, the ₹50,000 cash-on-delivery cap and the four-link value chain are all direct exam questions.",
  example: "An online seller shipping 200 parcels a week signs the India Post Parcel (Contractual) agreement: consignments are picked up from the premises and delivered at the doorstep, and high-value orders ride with cash on delivery — the recovery limit per consignment being ₹50,000. When whole pallets must move, the same seller switches to Logistics Post: full truck load for the festival restock, less-than-truck-load for the slow lanes, warehousing before dispatch and reverse logistics for the returns.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the contractual parcel product
  // ==========================================================================
  {
    heading: "India Post Parcel (Contractual)",
    source: "India Post website — Mail Products › Premium Services › India Post Parcel (Contractual)",
    blocks: [
      {
        kind: "para",
        text: "India Post Parcel (Contractual) is the parcel service for customers who sign on the dotted line. This section follows the official page in its own order: the agreement that defines the product, the weight and dimension rules, the services wrapped around the consignment, and the contact that opens the National Account.",
      },
      {
        kind: "quote",
        label: "India Post Parcel (Contractual) — the offering",
        text: "The Post Office shall offer 'India Post Parcel – Contractual' to contractual customers who enter into an agreement with the Department of Posts. This service is available throughout the country.",
        decode: "The agreement is the ticket — no agreement, no contractual service. Once signed, the same network serves the customer throughout the country. And the name is new but the product is not: the Business Parcel Service, which was earlier in operation, has now been reintroduced as India Post Parcel (Contractual).",
        source: "India Post website — Mail Products › Premium Services › India Post Parcel (Contractual)",
      },
      {
        kind: "concept",
        title: "Weight — 35 kilograms, gross or volumetric, whichever is more",
        lead: "The ceiling and the rule that fixes the tariff",
        body: [
          "A contractual parcel may weigh up to 35 kilograms. The measure is the gross weight or the volumetric weight, whichever is more — and the same rule fixes the price, for the postage or tariff is determined with reference to weight, that is, gross weight or volumetric weight whichever is more.",
          "A light but bulky consignment is therefore charged by its volumetric weight, not by what the scale reads.",
        ],
        points: [
          "Maximum weight — up to 35 kilograms",
          "The measure — gross weight or volumetric weight, whichever is more",
          "The tariff is determined by the same whichever-is-more weight",
        ],
        source: "India Post website — India Post Parcel (Contractual) — weight and dimensions",
        origin: "website",
      },
      {
        kind: "factgrid",
        title: "India Post Parcel (Contractual) — dimensions at a glance",
        facts: [
          { label: "Maximum length", value: "1.5 metres" },
          { label: "Maximum length + girth combined", value: "3 metres" },
          { label: "Minimum, roll form", value: "100 mm, with length plus twice diameter 170 mm" },
          { label: "Minimum, other than roll form", value: "140 × 90 mm" },
          { label: "Tolerance", value: "±2 mm" },
        ],
        source: "India Post website — India Post Parcel (Contractual) — weight and dimensions",
      },
      {
        kind: "concept",
        title: "The services around the consignment",
        lead: "Track it, doorstep it, pick it up, discount it",
        body: [
          "Four services travel with the contractual business. The Internet-based Track and Trace system follows the consignment online from booking to delivery. The consignment itself is delivered at the doorstep.",
          "Eligible customers are provided a pick-up facility from their premises, and attractive volume discounts are available as the traffic grows.",
        ],
        points: [
          "Track and trace — online, from booking to delivery",
          "Delivery — at the doorstep",
          "Pick-up — from the premises, for eligible customers",
          "Volume discount — attractive, for growing traffic",
        ],
        source: "India Post website — India Post Parcel (Contractual)",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Cash on Delivery and insurance",
        lead: "₹50,000 is the recovery cap; insurance is optional",
        body: [
          "Contractual customers — especially e-commerce players — can avail the cash on delivery facility. The COD amount limit for recovery from the customer is up to INR 50,000.",
          "Insurance is the opposite of compulsory: no compulsory coverage of insurance is necessary for India Post Parcel Contractual consignments. The seller insures by choice, not by rule.",
        ],
        points: [
          "COD — up to ₹50,000, the limit for recovery from the customer",
          "Especially for e-commerce players",
          "Insurance — no compulsory coverage",
        ],
        source: "India Post website — India Post Parcel (Contractual)",
        origin: "website",
      },
      {
        kind: "concept",
        title: "The National Account window",
        lead: "Where the agreement begins",
        body: [
          "For the National Account facility, the official page gives one address: the General Manager (Sales and Marketing), Parcel Directorate, Department of Posts, Ministry of Communications, Chanakyapuri Post Office Complex, New Delhi - 110021.",
          "The printed telephone numbers are 91-011-26111180, 26111187 and 1800-11-8282.",
        ],
        points: [
          "General Manager (Sales and Marketing), Parcel Directorate, Chanakyapuri Post Office Complex, New Delhi - 110021",
          "91-011-26111180, 26111187, 1800-11-8282",
        ],
        source: "India Post website — India Post Parcel (Contractual) — National Account",
        origin: "website",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The contractual page's traps",
        text: "The examiner's first question is lineage: India Post Parcel (Contractual) is the reintroduced Business Parcel Service. The second is the cap: COD recovery from the customer, up to ₹50,000. The third is the rule the scale hides — the 35-kg ceiling is tested by whichever is MORE, gross or volumetric weight, and the same measure fixes the tariff. The dimension limits are the same family the retail parcel carries; learn them once.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the value-chain product
  // ==========================================================================
  {
    heading: "Logistics Post",
    source: "India Post website — Mail Products › Premium Services › Logistics Post",
    blocks: [
      {
        kind: "para",
        text: "Where India Post Parcel (Contractual) prices the parcel, Logistics Post sells the journey. It is the Department's product for business customers who want the whole chain managed — and its official page reads as a tour of that chain, from the first collection to the final distribution, with warehouses, fulfilment and return lanes on the way.",
      },
      {
        kind: "quote",
        label: "Logistics Post — the offering",
        text: "Logistics Post provides business customers a cost-effective and efficient solution, which manages the entire value chain from collection to storage to transmission to distribution across the country.",
        decode: "Four links, in the page's own order: collect, store, move, distribute. Every feature card below sits on one of these four links — learn the chain and the features place themselves.",
        source: "India Post website — Mail Products › Premium Services › Logistics Post",
      },
      {
        kind: "concept",
        title: "FTL and LTL — how the consignment rides",
        lead: "A whole truck, or a corner of one",
        body: [
          "Customers can send their consignments either in full truck load (FTL) or less than a truck load (LTL) — one parcel or multi-parcels, based on their requirements. The page sells this as flexibility itself: it is flexible and convenient.",
          "Logistics Post uses a special network for carrying and delivering packages and consignments across the nation — a network kept apart from the ordinary mail stream.",
        ],
        points: [
          "FTL — full truck load",
          "LTL — less than a truck load",
          "One parcel or multi-parcels, by requirement",
          "A special network across the nation",
        ],
        source: "India Post website — Logistics Post — features",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Multi-modal transport — road, rail and air",
        lead: "The mode follows the customer's requirement",
        body: [
          "Consignments are transmitted by road, rail or air, depending upon the requirements of the customer. The promise riding on the mix is the page's own: safe and timely delivery.",
        ],
        source: "India Post website — Logistics Post — multi-modal transport",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Logistics Post Centres — where the chain touches ground",
        lead: "Exclusive centres, found through the CPMG's office",
        body: [
          "Exclusive Logistics Post Centres have been established across the country to service transmission and distribution needs. To find a centre nearby, the customer contacts the office of the Chief Post Master General.",
          "For further details, the page directs the customer to the nearest Logistics Post Centre or the office of the Chief Post Master General — and for PAN India services and other business matters, again to the office of the Chief Post Master General.",
        ],
        points: [
          "Exclusive Logistics Post Centres across the country",
          "Find a centre — through the office of the Chief Post Master General",
          "PAN India services and business matters — the CPMG's office",
        ],
        source: "India Post website — Logistics Post — Logistics Post Centres",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Warehousing and fulfilment",
        lead: "Storage before dispatch, packing before transmission",
        body: [
          "Warehousing options are available for the storage of consignments prior to dispatch or delivery. Fulfilment goes further: order processing and order management solutions take a \"whole of business\" approach.",
          "Logistics Post will make the entire logistics operations smooth by providing 'pick and pack' facilities based on specific requirements of the customers — each consignment packed with the specific goods, as desired by the customer.",
        ],
        points: [
          "Warehousing — storage prior to dispatch or delivery",
          "Fulfilment — order processing and order management, a whole-of-business approach",
          "Pick and pack — each consignment packed with the specific goods, as desired",
        ],
        source: "India Post website — Logistics Post — warehousing and fulfilment",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Reverse logistics — the returns lane",
        lead: "Return services under the same roof",
        body: [
          "Return services are available under Logistics Post. The chain that carries the goods out also carries them back — the returns lane closes the value chain.",
        ],
        source: "India Post website — Logistics Post — reverse logistics",
        origin: "website",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Product to promise — the pairing question",
        text: "The examiner pairs the product with its promise. An agreement parcel up to 35 kg with COD is India Post Parcel (Contractual); FTL, LTL, Logistics Post Centres, multi-modal transport, warehousing, pick-and-pack fulfilment and returns are Logistics Post. Learn the value chain as four words — collect, store, move, distribute — and place every feature on its link.",
      },
    ],
  },
];
