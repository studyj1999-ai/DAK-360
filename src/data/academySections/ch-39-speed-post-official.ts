/**
 * DAK 360 — Chapter 39 — Speed Post (Document) & Speed Post Parcel
 * (Official Website)
 * ─────────────────────────────────────────────────────────────────────────────
 * A v2 premium chapter built from the official India Post website pages alone:
 * the Speed Post (Document) page, then the Speed Post Parcel tariff structure,
 * discount structure and transit norms.
 *
 * Authoring rules obeyed here (see ./PLAYBOOK.md):
 *   1. Ordered by the website's own page order — the document product first,
 *      then the parcel tariff structure, then the transit norms.
 *   2. Website text is the primary story; verbatim service wording appears as
 *      quote blocks with plain-English decodes.
 *   3. Sub-headings are concept cards; tariff slabs are tables; examiner notes
 *      are callouts.
 *   4. Chapter 39 owns the general Speed Post story; the 24/48 guaranteed
 *      variant's specifics belong to chapter 41 and are not repeated here.
 *
 * Facts policy: every figure below is printed on the official pages carried in
 * the chapter's legacy entry (retrieved 12 Nov 2026). No invented numbers.
 * No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "The official Speed Post pages, word for word: the service born on 1 August 1986, the ₹47 country-wide and ₹19 local 50-gram document tariffs, the specification and feature set, and — under Speed Post Parcel — the complete retail and contractual tariff tables, the discount structure and the transit-time norms, all effective 01.08.2026.",
  why: "Speed Post is the product the public knows by name, and the examiner tests it by number: launch date, tariffs, weight slabs, discounts and delivery norms are all asked straight from the official website.",
  example: "A legal firm books a 40-gram agreement by Speed Post document: ₹47 plus GST across the country, OTP-verified at the doorstep, real-time updates all the way. Its e-commerce sister books a 3-kg Speed Post parcel to another state — the 2001-3000 g slab, ₹450 retail plus GST, Proof of Delivery at ₹10 per article — and asks for the walk-in discount because the day's bookings at the same sender's address have crossed ₹2,000.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the document product, in the page's own order
  // ==========================================================================
  {
    heading: "Speed Post (Document)",
    source: "India Post website — Mail Products › Premium Services › Speed Post (Document)",
    blocks: [
      {
        kind: "para",
        text: "Speed Post is the product the public names when it names the Post Office at all. This section follows the official page in its own order: what the service is and where it was born, what a document costs, what the upgraded service now does, what the counter accepts, and what the Department pays back when things go wrong.",
      },
      {
        kind: "concept",
        title: "A service born on 1 August 1986",
        lead: "The origin story, as the official page tells it",
        body: [
          "The Department of Posts introduced Speed Post on 1st August 1986 to provide fast and reliable delivery of letters across the country. The launch was part of India Post's modernization efforts, and the service was designed to be time-bound, efficient and secure.",
          "Over the years it has grown into one of the most popular and trusted mail services in India, standing strong against private courier companies. Since its inception, Speed Post has continued to evolve to meet changing customer needs.",
        ],
        points: [
          "Launch — 1 August 1986",
          "Purpose — fast, time-bound, reliable delivery across the country",
          "Born of India Post's modernization efforts",
          "Standing — among India's most popular and trusted mail services, against private couriers",
        ],
        source: "India Post website — Speed Post (Document)",
        origin: "website",
      },
      {
        kind: "definition",
        term: "Speed Post",
        text: "The market leader in the domestic express industry — an express and time-bound delivery service for letters and parcels weighing up to 35 kg in India.",
        source: "India Post website — Speed Post (Document)",
      },
      {
        kind: "quote",
        label: "Speed Post (Document) — the printed tariff",
        text: "It is an affordable service and delivers across the country @ INR 47.00 (GST extra as applicable) and Local @ INR 19.00 (GST extra as applicable) for consignments up to 50 grams. Speed Post has by far the widest network delivering to every address in the country.",
        decode: "Two prices, one weight: ₹47.00 to anywhere in the country, ₹19.00 within the local area — both for consignments up to 50 grams, both with GST extra as applicable. And reach is the point of the product: by far the widest network, delivering to every address in the country.",
        source: "India Post website — Mail Products › Premium Services › Speed Post (Document)",
      },
      {
        kind: "concept",
        title: "The upgraded feature set",
        lead: "Six additions aimed at reliability, security and customer convenience",
        body: [
          "To strengthen its position as the preferred delivery service in the country, Speed Post has been upgraded with new features. The official page presents them as one set — each one makes the delivery verifiable or the booking effortless.",
          "Learn the six as a single list; the examiner quotes them as a group, often as a 'which is NOT' question.",
        ],
        points: [
          "OTP-based secure delivery",
          "Online payment facility",
          "SMS-based delivery notifications",
          "Convenient online booking services",
          "Real-time delivery updates",
          "Registration facility for users",
        ],
        source: "India Post website — Speed Post (Document)",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Document specifications — what the counter accepts",
        lead: "500 grams, three dimensions, one address",
        body: [
          "A Speed Post document may weigh up to 500 grams. Its size shall not exceed 420 mm in length, 297 mm in breadth and 24 mm in thickness. An item posted under Speed Post is generally address specific — it is delivered at the given address, unless otherwise specified.",
          "The value-added services travel with the document on payment of the fees specified by administrative instructions from time to time: the pick-up facility, Proof of Delivery, Insurance, Registration, OTP-based delivery and other services as specified.",
        ],
        points: [
          "Maximum weight — up to 500 grams",
          "Maximum size — 420 × 297 × 24 mm (length, breadth, thickness)",
          "Delivery — generally address specific",
          "Value-added services on fees — pick-up, POD, insurance, registration, OTP-based delivery",
        ],
        source: "India Post website — Speed Post (Document)",
        origin: "website",
      },
      {
        kind: "concept",
        title: "The corporate and bulk customer's Speed Post",
        lead: "Insurance to ₹5 lakh, round-the-clock booking in chosen cities, pick-up and credit",
        body: [
          "The key-features list on the official page is written for the heavy user. Insurance is available up to INR 5.00 lakh. A 24-hour booking facility operates in selected offices in major cities — and it includes the Internet-based Track and Trace system and delivery information on SMS.",
          "Corporate and bulk customers may have their articles collected free from their premises through the on-call or regular collection service. Under Book Now Pay Later no upfront payment is required — corporate and contract customers may avail the credit facility. Volume-based discounts exist for corporate and other regular customers.",
        ],
        points: [
          "Insurance — up to ₹5.00 lakh",
          "24-hour booking — selected offices in major cities, including track and trace and SMS delivery information",
          "Free pick-up — on-call or regular collection from the customer's premises",
          "BNPL — credit facility, no upfront payment, for corporate and contract customers",
          "Volume discounts — for corporate and other regular customers",
        ],
        source: "India Post website — Speed Post (Document) — key features",
        origin: "website",
      },
      {
        kind: "concept",
        title: "The bulk customer's upfront-payment discount",
        lead: "A calendar month's business above ₹2,00,000, paid in full at booking",
        body: [
          "One discount on the document page carries a printed condition. If the bulk customer chooses not to avail the credit facility and makes full payment at the time of booking Speed Post articles, he or she is eligible for a discount — provided the Speed Post business provided in a calendar month is above ₹2,00,000.",
          "Read the condition as three switches thrown together: refuse the credit facility, pay in full at the counter, and cross two lakh of business in the calendar month.",
        ],
        source: "India Post website — Speed Post (Document) — key features",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Compensation — the printed rule",
        lead: "Delay refunds the fee; loss pays double, capped at ₹1,000",
        body: [
          "The official page carries one compensation sentence with two limbs. For delay, the compensation is the Speed Post charges. For loss of the article, pilferage or damage, it is double the Speed Post charges or INR 1000, whichever is less.",
        ],
        points: [
          "Delay — the Speed Post charges",
          "Loss of article, pilferage or damage — double the Speed Post charges or ₹1,000, whichever is less",
        ],
        source: "India Post website — Speed Post (Document) — key features",
        origin: "website",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The document page's four traps",
        text: "Do not mix the ceilings: a Speed Post document stops at 500 grams, while the Speed Post service as a whole carries up to 35 kg. Do not quote the printed ₹47/₹19 without the tag 'GST extra as applicable'. The compensation cap is 'double the charges OR ₹1,000, whichever is less' — never a bare 'double'. And the bulk-customer discount here counts a calendar month's business above ₹2,00,000 — a different animal from the walk-in customer's daily-revenue threshold on the parcel page, covered in the next section.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the parcel tariff structure and discounts
  // ==========================================================================
  {
    heading: "Speed Post Parcel — Tariff Structure",
    source: "India Post website — Premium Services › Speed Post Parcel › Tariff Structure",
    blocks: [
      {
        kind: "para",
        text: "Speed Post also carries merchandise, and the parcel page prices it in two printed tables — retail and contractual — both effective from 01.08.2026 vide S.O. 4241 (E), published in the Gazette of India dated 31.07.2026. The slabs run from 500 grams to 5 kilograms and then price each additional kilogram. GST is levied as applicable throughout.",
      },
      {
        kind: "table",
        title: "Speed Post Parcel — retail tariff (effective 01.08.2026)",
        columns: ["Weight slab", "Local", "Within State", "Zone/Metro", "Other States"],
        rows: [
          ["Upto 500 grams", "₹28", "₹76", "₹82", "₹90"],
          ["501 - 1000 grams", "₹48", "₹101", "₹137", "₹143"],
          ["1001 - 1500 grams", "₹60", "₹130", "₹182", "₹228"],
          ["1501 - 2000 grams", "₹87", "₹178", "₹254", "₹319"],
          ["2001 - 3000 grams", "₹116", "₹243", "₹355", "₹450"],
          ["3001 - 4000 grams", "₹145", "₹298", "₹441", "₹560"],
          ["4001 - 5000 grams", "₹174", "₹361", "₹539", "₹686"],
          ["Additional 1 kilogram", "₹35", "₹60", "₹95", "₹120"],
        ],
        source: "India Post website — Premium Services › Speed Post Parcel › Tariff Structure",
        note: "GST levied as applicable. Proof of Delivery is ₹10.00 per article in addition to Speed Post charges.",
      },
      {
        kind: "table",
        title: "Speed Post Parcel — contractual tariff (effective 01.08.2026)",
        columns: ["Weight slab", "Local", "Within State", "Zone/Metro", "Other States"],
        rows: [
          ["Upto 500 grams", "₹28", "₹36", "₹40", "₹47"],
          ["501 - 1000 grams", "₹31", "₹49", "₹65", "₹71"],
          ["1001 - 1500 grams", "₹36", "₹64", "₹110", "₹150"],
          ["1501 - 2000 grams", "₹45", "₹89", "₹140", "₹190"],
          ["2001 - 3000 grams", "₹57", "₹111", "₹190", "₹250"],
          ["3001 - 4000 grams", "₹69", "₹133", "₹235", "₹305"],
          ["4001 - 5000 grams", "₹81", "₹156", "₹275", "₹350"],
          ["Additional 1 kilogram", "₹15", "₹25", "₹60", "₹65"],
        ],
        source: "India Post website — Premium Services › Speed Post Parcel › Tariff Structure",
        note: "GST levied as applicable.",
      },
      {
        kind: "concept",
        title: "Two tables, one slab system",
        lead: "The same weight slabs, two price levels",
        body: [
          "Both tables step through the same eight weight slabs, from 'upto 500 grams' to '4001 - 5000 grams', and then price each additional kilogram. The retail table prices the ordinary counter booking; the contractual table prices the contract customer, and beyond the local slab its ladder runs visibly lower — within-State ₹36 against ₹76 at the opening slab.",
        ],
        source: "India Post website — Premium Services › Speed Post Parcel › Tariff Structure",
        origin: "current",
      },
      {
        kind: "concept",
        title: "Discount for walk-in customers",
        lead: "5% or 10%, counted for one day at one address",
        body: [
          "A walk-in customer earns a discount by volume in a single day. Daily revenue between ₹2,000 and ₹1,00,000 carries a 5% discount on Speed Post; above ₹1,00,000 the rate is 10%.",
          "The count is per sender's address — applicable with the same sender's address, irrespective of the number of bookings made in the day. Ten parcels or one, the day's revenue at one address is the measure.",
        ],
        points: [
          "Daily revenue ₹2,000 to ₹1,00,000 — 5% for Speed Post",
          "Daily revenue above ₹1,00,000 — 10% for Speed Post",
          "Measured at the same sender's address, irrespective of the number of bookings in a day",
        ],
        source: "India Post website — Premium Services › Speed Post Parcel › Discount Structure",
        origin: "website",
      },
      {
        kind: "table",
        title: "Discount for contractual customers (effective 01.08.2026)",
        columns: ["Monthly revenue", "Credit facility", "Advance deposit facility"],
        rows: [
          ["₹50,000 - ₹5,00,000", "5%", "7%"],
          ["₹5,00,001 - ₹25,00,000", "7%", "9%"],
          ["₹25,00,001 - ₹1,00,00,000", "10%", "12%"],
          ["₹1,00,00,001 - ₹5,00,00,000", "12%", "14%"],
          ["₹5,00,00,001 and above", "15%", "17%"],
        ],
        source: "India Post website — Premium Services › Speed Post Parcel › Discount Structure",
        note: "Applicable to contractual customers of India Post Parcel and Speed Post Parcel with effect from 01.08.2026, and subject to review from time to time.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The parcel page's arithmetic traps",
        text: "Proof of Delivery is ₹10 per article IN ADDITION to Speed Post charges — not inside them. The walk-in discount is counted per DAY at one sender's address; the bulk-customer discount on the document page is counted per CALENDAR MONTH. And the additional-kilogram ladders are the fastest marks on the page: retail 35-60-95-120, contractual 15-25-60-65, always in the Local / Within State / Zone-Metro / Other States order.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the transit norms
  // ==========================================================================
  {
    heading: "Service standards for delivery (booking to delivery)",
    source: "India Post website — Premium Services › Speed Post Parcel › Transit Norms",
    blocks: [
      {
        kind: "para",
        text: "The parcel page closes with its transit norms — the delivery promise measured from booking to delivery. The table is short, but its footnotes carry the exam's favourite catches.",
      },
      {
        kind: "table",
        title: "Service standards for delivery (booking to delivery)",
        columns: ["Route", "Delivery time"],
        rows: [
          ["Local", "1-2 Days"],
          ["Metro-Metro", "1-3 Days"],
          ["State Capital to State Capital", "1-4 Days"],
          ["Same State", "1-4 Days"],
          ["Rest of the Country", "4-5 Days"],
        ],
        source: "India Post website — Premium Services › Speed Post Parcel › Transit Norms",
        note: "For all categories of mail, delivery in Branch Offices takes one additional day.",
      },
      {
        kind: "quote",
        label: "Transit norms — the printed definition of 'Local'",
        text: "Local shall mean: Articles booked and to be delivered within identified PIN codes for Metro Cities. Articles booked and to be delivered within Municipality limit for cities other than Metro cities. Articles booked and to be delivered within the same PIN code delivery jurisdiction for Small Towns (Kasbas) or Mufussil areas having no defined town delivery area.",
        decode: "Three towns, three tests. In a metro, local means the identified PIN codes; in an ordinary city, the municipality limit; in a small town or mufussil with no defined delivery area, the same PIN code's delivery jurisdiction. 'Local' is never a distance — it is always a boundary.",
        source: "India Post website — Premium Services › Speed Post Parcel › Transit Norms",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Reading the transit table like the examiner",
        text: "State Capital to State Capital and Same State share the same 1-4 day band, and Metro-Metro promises 1-3 — the examiner swaps these routes to test precision. Rest of the Country alone runs 4-5 days. And the +1 day for Branch Offices applies to ALL categories of mail, not only the slow ones.",
      },
    ],
  },
];
