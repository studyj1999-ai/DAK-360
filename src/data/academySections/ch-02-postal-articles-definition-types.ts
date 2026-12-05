/**
 * DAK 360 — Chapter 2 — Postal Articles: Definition & Types
 * ─────────────────────────────────────────────────────────────────────────────
 * Sources: PO Guide Part I, Section II (Letter & Parcel Post) · PO Guide
 * Part II (foreign post) · Domestic Tariff, Schedule I, Post Office
 * Regulations 2024 (as held in src/data/rates.ts, verified 3 Nov 2026).
 *
 * Study-book layout: each fact once, in its lesson; extras as highlighted
 * boxes. Weight and size limits are taught in Ch 5, postage in Ch 4 and
 * parcels in Ch 9 — not repeated here.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "What counts as a postal article, the classes of inland mail, and how the contents — not the wrapper — decide the class.",
  why: "The class fixes the postage, the weight limit and the way an article travels, so every counter and delivery rule starts here.",
  example: "A printed book with a one-line personal note inside is not a book packet any more — the whole article pays letter postage.",
};

export const sections: ChapterSection[] = [
  {
    heading: "1. Classes of inland postal articles",
    source: "PO Guide Part I, Section II",
    blocks: [
      {
        kind: "para",
        text: "Articles sent by inland post are classified as letters, letter cards, postcards, packets, parcels and registered newspapers. The counter decides the class by the contents: a communication in a closed cover is a letter; printed books, periodicals and newspapers alone make a book packet; merchandise makes a parcel.",
      },
      {
        kind: "table",
        title: "The inland classes",
        columns: ["Article", "What it may contain", "Key rule"],
        rows: [
          ["Letter", "Any communication in a closed cover", "May be registered and insured"],
          ["Letter card", "A message on a single folded card", "No enclosures"],
          ["Postcard", "A message on an open card", "Prescribed size 14 × 9 cm; no enclosures"],
          ["Book packet", "Printed books, periodicals, newspapers only", "No written communication; endorsed 'Book Post'"],
          ["Blind literature", "Matter embossed or printed for the blind", "Free of postage; endorsed 'Blind Literature'"],
          ["Parcel", "Merchandise and goods", "Travels in the parcel stream — see Ch 9"],
          ["Registered newspaper", "Newspapers registered with the Department", "Concessional rate"],
        ],
        source: "PO Guide Part I, Section II",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The contents decide",
        text: "Any letter or written communication inside a book packet makes the whole packet chargeable at the letter rate. A letter card or postcard with an enclosure loses its concession and is treated as a letter.",
      },
      {
        kind: "concept",
        title: "First-class and second-class mail",
        lead: "Why letters fly and packets usually do not",
        body: [
          "Letters, letter cards and postcards form first-class mail and are sent by air wherever it is the quicker route, without an air surcharge. Packets, registered newspapers and parcels are second-class mail and normally travel by surface.",
        ],
        points: [
          "First class: letter, letter card, postcard",
          "Second class: book packet, registered newspaper, parcel",
        ],
        source: "PO Guide Part I, Section II",
        origin: "book",
      },
    ],
  },
  {
    heading: "2. Inland post and foreign post",
    source: "PO Guide Part II · Universal Postal Union",
    blocks: [
      {
        kind: "concept",
        title: "Where the inland rules stop",
        lead: "Part I inside India, Part II across the border",
        body: [
          "Inland articles follow PO Guide Part I. Foreign articles follow PO Guide Part II and the Acts of the Universal Postal Union, of which India has been a member since 1876.",
          "Foreign letter post covers letters, postcards, printed papers, small packets, blind literature and aerogrammes; parcels go under parcel agreements. Articles other than documents need a customs declaration.",
        ],
        source: "PO Guide Part II",
        origin: "book",
      },
    ],
  },
  {
    heading: "3. Practice questions",
    source: "PO Guide Part I & II, Section II",
    blocks: [
      { kind: "qa", question: "A book packet contains a printed book and a short personal note. How is it charged?", answer: "As a letter, at letter postage.", source: "PO Guide Part I, Section II (book packets)" },
      { kind: "qa", question: "What postage does inland blind literature pay?", answer: "None — it travels free of postage.", source: "PO Guide Part I, Section II (blind literature)" },
      { kind: "qa", question: "Which articles make up first-class mail?", answer: "Letters, letter cards and postcards.", source: "PO Guide Part I, Section II" },
      { kind: "qa", question: "Under what rules are foreign postal articles dealt with?", answer: "PO Guide Part II and the Acts of the Universal Postal Union.", source: "PO Guide Part II" },
    ],
  },
];
