/**
 * DAK 360 — Chapter 43 — International Mail & Retail Post Services
 * (Official Website)
 * ─────────────────────────────────────────────────────────────────────────────
 * A v2 premium chapter built from two official pages: International Services
 * (Mail Products) and Retail Post Services (Mails & Parcel Services).
 *
 * Authoring rules obeyed here (see ./PLAYBOOK.md):
 *   1. Ordered by the pages' own logic — the international letter-post shelf
 *      first (products, booking, limits, export channel), then the SDR
 *      compensation policy, then the retail counter.
 *   2. Website text is the primary story; verbatim wording appears as quote
 *      blocks with plain-English decodes.
 *   3. Sub-headings are concept cards; weight limits are a factgrid; size
 *      limits and the exam's matching pairs are tables and callouts.
 *
 * Facts policy: every figure below is printed on the official pages carried in
 * the chapter's legacy entry (retrieved 12 Nov 2026). No invented numbers.
 * No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "The international shelf and the retail counter, from the official website. International Letter Post — booked at every post office in the country, carried to 219 destinations, with the weight and size limits and the SDR compensation policy — and Retail Post, where a network of more than 150,000 post offices sells third-party products and collects the country's bills.",
  why: "The exam's habit on this chapter is matching: product to promise, channel to customer, service to fee. The pairings come straight from the website's own wording, preserved exactly in the cards.",
  example: "An artisan cooperative ships handicrafts abroad: the parcels leave through the postal export channel, booked at the counter or through the Dak Ghar Niryat Kendra portal, with registration and insurance as value-added services. Back home, the same village post office doubles as a Retail Post counter — selling the application forms for the cooperative's staff and collecting their electricity bills through e-Payment against the biller id.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the international letter-post shelf
  // ==========================================================================
  {
    heading: "International Letter Post",
    source: "India Post website — Mail Products › International Services",
    blocks: [
      {
        kind: "para",
        text: "The international shelf keeps four product families apart: the letter-post family — letters, postcards, printed papers and literature for the blind; the parcel family organised by speed of conveyance; EMS, the fastest documented service; and the International Tracked Packet Service, sitting between letter post and parcel for lightweight goods. This section takes the letter-post family first, as the official page does, then the limits and the export channel built on top of it.",
      },
      {
        kind: "figure",
        src: "/academy/images/international-cn22-example.jpg",
        alt: "International parcel label with a customs declaration example",
        caption: "International customs example from outside India: use it to recognise declaration fields, not as an India Post CN22/CN23 specimen. India-specific forms and current rules remain linked below.",
        credit: "USPS First Class Package International with Customs Declaration CN 22 — Wikimedia Commons — public domain",
        creditUrl: "https://commons.wikimedia.org/wiki/File:USPS_First_Class_Pkg_Intl_USA-D_with_Customs_Declaration_CN_22.jpg",
      },
      {
        kind: "concept",
        title: "The letter-post family",
        lead: "What the counter books for abroad",
        body: [
          "India Post provides basic international postal services through the International Letter Post Item, Air Parcel, Post Cards, Aerogramme, Blind Literature, Printed Papers and the M Bag. The first six are familiar from the domestic counter; the M Bag is the international specialist — the vehicle for bulk printed matter on its way to a single reader.",
        ],
        points: [
          "International Letter Post Item",
          "Air Parcel",
          "Post Cards",
          "Aerogramme",
          "Blind Literature",
          "Printed Papers",
          "M Bag — bulk printed documentation for one addressee",
        ],
        source: "India Post website — Mail Products › International Services",
        origin: "website",
      },
      {
        kind: "definition",
        term: "M Bag",
        text: "A special bag containing newspapers, periodicals, books and similar printed documentation, sent to the same addressee at the same address — the international vehicle for bulk printed matter.",
        source: "India Post website — Mail Products › International Services",
      },
      {
        kind: "concept",
        title: "Booking and network",
        lead: "Every post office, 219 destinations",
        body: [
          "International Letter Post articles can be booked in all the Post offices across the country — the international counter is not a special counter. The services are available for 219 destinations across the globe and cover all major destinations.",
        ],
        source: "India Post website — Mail Products › International Services",
        origin: "website",
      },
      {
        kind: "factgrid",
        title: "International Letter Post — weight limits",
        facts: [
          { label: "Letters and Printed papers", value: "Up to 2 kg" },
          { label: "Items for the blind", value: "Up to 7 kg" },
          { label: "M Bags", value: "Up to 30 kg" },
        ],
        source: "India Post website — Mail Products › International Services",
      },
      {
        kind: "table",
        title: "International Letter Post — size limits",
        columns: ["Form", "Maximum", "Minimum"],
        rows: [
          [
            "Other than postcards and aerogramme",
            "Length, width and depth combined 900 mm, the greatest dimension not exceeding 600 mm (tolerance 2 mm)",
            "A surface measuring not less than 90 × 140 mm (tolerance 2 mm)",
          ],
          [
            "Roll form",
            "Length plus twice the diameter 1,040 mm, the greatest dimension not exceeding 900 mm (tolerance 2 mm)",
            "Length plus twice the diameter 170 mm, the greatest dimension not less than 100 mm",
          ],
          ["Post Card", "14 cm × 9 cm (length and breadth)", "—"],
        ],
        source: "India Post website — Mail Products › International Services",
        note: "The general size limits apply to items other than postcards and aerogramme; the post card carries its own measure.",
      },
      {
        kind: "concept",
        title: "The export channel for small producers",
        lead: "From the counter or the Dak Ghar Niryat Kendra portal",
        body: [
          "Commercial exporters and small producers book their outward parcels through the postal export channel — at the counter, through the Dak Ghar Niryat Kendra portals, or through the self-service portal. Registration, insurance, proof of delivery and delivery-duty-paid are available as add-ons on the channel.",
        ],
        source: "India Post website — Mail Products › International Services",
        origin: "website",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The weight trio and the number pair",
        text: "The weights read 2-7-30: letters and printed papers 2 kg, items for the blind 7 kg, M Bags 30 kg — the examiner swaps the 7 and the 30 to catch the careless. The network number is 219 destinations. And the post card is the one item with its own printed size, 14 cm × 9 cm.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the SDR compensation policy
  // ==========================================================================
  {
    heading: "Compensation policy for Registered Letter Post",
    source: "India Post website — Mail Products › International Services",
    blocks: [
      {
        kind: "para",
        text: "When an international registered article fails, the compensation policy answers in SDR — Special Drawing Rights — with one rate for the article, a flat rate for the M Bag, and a sterner rule for partial loss.",
      },
      {
        kind: "quote",
        label: "International Services — compensation (word for word)",
        text: "For loss / total theft / total damage of International Registered article - value of contents or 30 SDR*, whichever is less, plus the postage paid. For partial loss or partial damage or partial theft of International Registered article - compensation paid shall be limited to the value of lost or damaged content. In any case it shall not exceed the corresponding amounts mentioned for International Registered Article in case of loss, total theft or total damage. Postage paid will not be refunded. For loss / total theft / total damage of International Registered M Bag - 150 SDR*. * 1 SDR = INR 115.2060 (For 2026).",
        decode: "Two caps and a rate card. A registered article that is lost, totally stolen or totally damaged pays the value of the contents or 30 SDR, whichever is less, plus the postage paid. An M Bag that fails the same way pays a flat 150 SDR. Partial failure pays only the value of what was lost or damaged — never more than the total-loss amount — and the postage is not refunded. The rupee rate for the year 2026: one SDR equals INR 115.2060.",
        source: "India Post website — Mail Products › International Services",
      },
      {
        kind: "concept",
        title: "Partial loss — the sterner rule",
        lead: "Contents value only, capped, and no postage back",
        body: [
          "Partial loss, partial damage or partial theft is compensated only up to the value of the lost or damaged content — and in no case beyond the amounts payable for a total loss of the same article. The postage paid will not be refunded.",
          "Read the two limbs side by side: total failure refunds the postage on top of the capped amount; partial failure does not refund postage at all. That contrast is the examiner's question.",
        ],
        source: "India Post website — Mail Products › International Services",
        origin: "website",
      },
      {
        kind: "concept",
        title: "The SDR yardstick",
        lead: "Why the caps are quoted in SDR",
        body: [
          "The compensation caps are denominated in Special Drawing Rights, and the website prints the conversion alongside: 1 SDR = INR 115.2060. The bracket reading 'For 2026' marks this as the year's figure; the caps themselves — 30 SDR for the registered article, 150 SDR for the M Bag — are the numbers to memorise.",
        ],
        source: "India Post website — Mail Products › International Services",
        origin: "current",
      },
      {
        kind: "concept",
        title: "Enquiries are free",
        lead: "No charge, no fee",
        body: [
          "A customer who desires to enquire about an international registered article may raise the enquiry without any charge or fee. The complaint lane, unlike the compensation lane, costs nothing to enter.",
        ],
        source: "India Post website — Mail Products › International Services",
        origin: "website",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "30 or 150 — and the partial-loss trap",
        text: "The caps pair as 30 and 150: a registered article pays contents value or 30 SDR, whichever is less, PLUS the postage; an M Bag pays a flat 150 SDR. Partial loss pays contents value only, capped at the total-loss amount, with no postage refund. Enquiries about international registered articles cost nothing.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the retail counter
  // ==========================================================================
  {
    heading: "Retail Post Services",
    source: "India Post website — Mail Products › Mails & Parcel Services › Retail Post Services",
    blocks: [
      {
        kind: "para",
        text: "The page opens with a sales line — India Post can help your business grow through Retail Post — and then explains the model: the postal counter turned shopfront, carrying third-party products and services to the customer's vicinity through select post offices.",
      },
      {
        kind: "quote",
        label: "Retail Post — the model (word for word)",
        text: "Through 'Retail Post' Department offers convenience to the general public by making third party products and services available in their vicinity through select Post Offices. Retail Post leverages the vast network of more than 150,000 Post Offices across the country.",
        decode: "Three facts in two sentences: the products are third-party, not the Department's own; the counters are select post offices; and the reach behind those counters is the vast network of more than 150,000 post offices across the country.",
        source: "India Post website — Mail Products › Mails & Parcel Services › Retail Post Services",
      },
      {
        kind: "concept",
        title: "What the counter sells",
        lead: "Forms, tickets, Rakhi envelopes and verification",
        body: [
          "The Post Office network is used to sell third-party products and services: the application forms of various educational institutions and recruiting agencies, Railway Reservation Tickets, Rakhi envelopes, the address verification service, and more. Under Retail Post, the Post Office sells application forms as a standing line of business.",
        ],
        points: [
          "Application forms — educational institutions and recruiting agencies",
          "Railway Reservation Tickets",
          "Rakhi envelopes",
          "Address verification service",
        ],
        source: "India Post website — Retail Post Services",
        origin: "website",
      },
      {
        kind: "concept",
        title: "What the counter collects",
        lead: "Bills, taxes and fees — settled by e-Payment",
        body: [
          "Under Retail Post a range of services is offered, including the collection of electricity bills, the collection of taxes, and the collection of other bills and fees for the Government.",
          "The money does not sit in the post office: the payment to the customer is done through e-Payment according to the biller id — each collection settles electronically against the biller's identity.",
        ],
        source: "India Post website — Retail Post Services",
        origin: "website",
      },
      {
        kind: "concept",
        title: "The one-stop shop",
        lead: "The transformation the page promises",
        body: [
          "Post Offices are being transformed into a one stop shop, providing a range of utility services to customers in association with third partners. Retail Post is the engine of that transformation: the same counter windows that book mail also sell, collect and verify.",
        ],
        source: "India Post website — Retail Post Services",
        origin: "website",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Retail Post — the matching answers",
        text: "The examiner matches service to channel: bills, taxes and Government fees are collected through e-Payment against the biller id; forms, railway tickets, Rakhi envelopes and address verification are the sold third-party products; and the network behind it all is more than 150,000 post offices. Remember the phrasing 'select Post Offices' — the model runs through chosen counters, on the back of the whole network.",
      },
    ],
  },
];
