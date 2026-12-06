/**
 * DAK 360 — Chapter 41 — 24/48 Speed Post — The Guaranteed Express
 * (Official Website)
 * ─────────────────────────────────────────────────────────────────────────────
 * A v2 premium chapter built from the official 24/48 Speed Post pages alone:
 * the Service Features section, the Tariff section (retail and bulk tables for
 * both the 24 and the 48 product) and the FAQs.
 *
 * Authoring rules obeyed here (see ./PLAYBOOK.md):
 *   1. This chapter owns ONLY the 24/48 guaranteed variant's specifics. The
 *      general Speed Post story belongs to chapter 39 and is not repeated.
 *   2. Website text is the primary story; the FAQ's guarantee wording appears
 *      verbatim as a quote block with a plain-English decode.
 *   3. Sub-headings are concept cards; the tariff slabs are tables; the
 *      memorisation anchors are callouts.
 *
 * Facts policy: every figure below is printed on the official pages carried in
 * the chapter's legacy entry (retrieved 12 Nov 2026). No invented numbers —
 * in particular, no delivery promise is attributed to the 48 product beyond
 * what the page itself states. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "24/48 Speed Post is India Post's premium express delivery service — the guaranteed variant of the Speed Post family. This chapter carries the official page word for word: the seven service features, the four tariff tables (retail and bulk, for the 24 and the 48 product alike), and the FAQ answers — the six metros, the OTP-verified handover, the money-back guarantee and the 5-kg parcel ceiling.",
  why: "Where ordinary Speed Post promises speed, the 24 product promises a date — next-day delivery in the six metros, with a full postage refund if the promise fails. The examiner tests the guarantee and its numbers.",
  example: "A broker must get a signed power-of-attorney from Delhi to Mumbai before the market opens. Booked before the cut-off at a participating counter, 24 Speed Post carries it next-day to every pin code of the six metros, the recipient's identity confirmed by SMS OTP before handover. A consignment delayed a week later came back as a full postage refund — claimed online within 7 days quoting the article number.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the service features and the guarantee, in the page's order
  // ==========================================================================
  {
    heading: "Service Features",
    source: "India Post website — 24/48 Speed Post › Service Features",
    blocks: [
      {
        kind: "para",
        text: "The official page opens with a one-line identity — 24/48 Speed Post is India Post's premium express delivery service — and then lists its features as a single set. This section takes the features in the page's own order, then adds the coverage map, the secure handover and the customer lanes that the FAQs supply.",
      },
      {
        kind: "concept",
        title: "Seven features, one promise",
        lead: "The official list, read as three guarantees",
        body: [
          "The page's own positioning completes the picture: 24 Speed Post is India Post's premium next-day service with a money-back guarantee. Read the seven features as three guarantees — speed, security and assurance — and the list stops being seven items to memorise and becomes one product to understand.",
        ],
        points: [
          "Next-Day Delivery — shipments reach by the next day via a dedicated high-speed network",
          "OTP-Based Secure Delivery — SMS OTP verifies the recipient before handover",
          "7-Days-a-Week Delivery — throughout the week, including Sundays",
          "Money Back Guarantee — full refund for delayed deliveries",
          "Priority Handling — top priority processing from booking to final delivery",
          "Priority Air Transmission — accelerated delivery via priority air routing",
          "Real-Time Tracking — live shipment status across the delivery journey",
        ],
        source: "India Post website — 24/48 Speed Post › Service Features",
        origin: "website",
      },
      {
        kind: "quote",
        label: "FAQ — what happens if next-day delivery is delayed?",
        text: "Full postage refund guaranteed as compensation if the D+1 delivery is not met, claimable online within 7 days.",
        decode: "The guarantee has teeth and a deadline. Miss the next-day promise and the sender's compensation is the full postage — but only if the claim goes in online within 7 days, quoting the article. The companion FAQ adds that OTP verification is complimentary, included for secure handover together with the full postage refund if next-day delivery is not met.",
        source: "India Post website — 24/48 Speed Post › FAQs",
      },
      {
        kind: "concept",
        title: "Coverage — every pin code of six metros",
        lead: "Not selected pin codes — all of them",
        body: [
          "24 Speed Post is available for delivery in all pin codes of six metro cities. The wording is the feature: a delivery promise that holds across an entire metro, not merely across its post office quarters.",
        ],
        points: [
          "New Delhi",
          "Mumbai",
          "Bengaluru",
          "Chennai",
          "Kolkata",
          "Hyderabad",
        ],
        source: "India Post website — 24/48 Speed Post › FAQs",
        origin: "website",
      },
      {
        kind: "concept",
        title: "The secure handover and the tracking trail",
        lead: "Complimentary OTP at the door, SMS alerts on the way",
        body: [
          "The OTP check is complimentary — included for secure handover, the recipient verified by SMS OTP before the article changes hands. Real-time end-to-end tracking is available online, with SMS alerts for the key events of the journey: booking, out-for-delivery, and status updates.",
        ],
        source: "India Post website — 24/48 Speed Post › FAQs",
        origin: "website",
      },
      {
        kind: "concept",
        title: "The bulk customer's lane",
        lead: "BNPL, free pickup, volume discounts and an API",
        body: [
          "Bulk and corporate customers can book 24 Speed Post for their shipments. The FAQ's answer to how: BNPL credit, free pickup, volume discounts, and API integration for seamless booking.",
        ],
        points: [
          "BNPL credit",
          "Free pickup",
          "Volume discounts",
          "API integration for seamless booking",
        ],
        source: "India Post website — 24/48 Speed Post › FAQs",
        origin: "website",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The examiner's deliberate swaps",
        text: "Do not let the examiner swap products on you: '24 Speed Post' is the metro next-day product with the money-back guarantee — it is NOT the '24 hours booking facility' offered in selected offices under ordinary Speed Post. Coverage means ALL pin codes of the six metros, not a chosen subset. And the refund is for delayed next-day delivery — the D+1 promise — claimed online within 7 days.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the tariff tables and the parcel ceiling
  // ==========================================================================
  {
    heading: "Tariff",
    source: "India Post website — 24/48 Speed Post › Tariff",
    blocks: [
      {
        kind: "para",
        text: "The tariff section prints four tables: 24 Speed Post for retail and for bulk customers, and 48 Speed Post for retail and for contractual bulk customers. GST is extra as applicable throughout. The weight slabs run to 500 grams — the parcel variant's own ceiling closes this section.",
      },
      {
        kind: "table",
        title: "24 Speed Post — retail customers",
        columns: ["Weight", "Local", "Up to 200 km", "201-500 km", "501-1000 km", "1001-2000 km", "Above 2000 km"],
        rows: [
          ["Up to 50 grams", "₹38", "₹94", "₹94", "₹94", "₹94", "₹94"],
          ["51-250 grams", "₹48", "₹118", "₹126", "₹136", "₹144", "₹154"],
          ["251-500 grams", "₹56", "₹140", "₹150", "₹164", "₹172", "₹186"],
        ],
        source: "India Post website — 24/48 Speed Post › Tariff",
        note: "GST extra as applicable.",
      },
      {
        kind: "table",
        title: "24 Speed Post — bulk customers",
        columns: ["Weight", "Local", "Within State", "Between Metro Cities", "Rest of Country"],
        rows: [
          ["Up to 50 grams", "₹38", "₹50", "₹68", "₹70"],
          ["51-500 grams", "₹48", "₹60", "₹94", "₹100"],
        ],
        source: "India Post website — 24/48 Speed Post › Tariff",
        note: "GST extra as applicable.",
      },
      {
        kind: "table",
        title: "48 Speed Post — retail customers",
        columns: ["Weight", "Local / up to 200 km", "201-500 km", "501-1000 km", "1001-2000 km", "Above 2000 km"],
        rows: [
          ["Up to 50 grams", "₹61", "₹61", "₹61", "₹61", "₹61"],
          ["51-250 grams", "₹77", "₹82", "₹88", "₹94", "₹100"],
          ["251-500 grams", "₹91", "₹98", "₹107", "₹112", "₹121"],
        ],
        source: "India Post website — 24/48 Speed Post › Tariff",
        note: "GST extra as applicable.",
      },
      {
        kind: "table",
        title: "48 Speed Post — contractual bulk customers",
        columns: ["Weight", "Within State", "Between Metro Cities", "Rest of Country"],
        rows: [
          ["Up to 50 grams", "₹48", "₹56", "₹60"],
          ["51-500 grams", "₹59", "₹70", "₹72"],
        ],
        source: "India Post website — 24/48 Speed Post › Tariff",
        note: "GST extra as applicable.",
      },
      {
        kind: "concept",
        title: "Reading the four tables",
        lead: "Flat at the bottom, fanning at the top",
        body: [
          "Two patterns organise the page. First, at the 50-gram row the distance columns barely matter — the 24 product charges one price across every distance band, and the 48 product a flat price for every band; the bands fan out only as the weight grows.",
          "Second, the bulk tables replace the distance ladder with destination classes — Within State, Between Metro Cities, Rest of Country — and the 48 contractual table drops the local column altogether. GST rides extra on every figure.",
        ],
        source: "India Post website — 24/48 Speed Post › Tariff",
        origin: "current",
      },
      {
        kind: "concept",
        title: "The parcel ceiling — up to 5 kg only",
        lead: "The FAQ's answer for Speed Post 24 Parcel",
        body: [
          "The maximum permissible weight under Speed Post 24 Parcel is up to 5 kg only. The tariff tables above price the document stream; the parcel variant carries its own ceiling, and the FAQ's 'only' is the examiner's favourite word in the answer.",
        ],
        source: "India Post website — 24/48 Speed Post › FAQs",
        origin: "website",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The anchors — 38, 94, 61",
        text: "Memorise the 50-gram anchors first: 24 local ₹38, 24 any distance ₹94, 48 flat ₹61 — all GST extra. Then the metros as a six-word list — Delhi, Mumbai, Bengaluru, Chennai, Kolkata, Hyderabad — and the parcel cap: Speed Post 24 Parcel, up to 5 kg only.",
      },
    ],
  },
];
