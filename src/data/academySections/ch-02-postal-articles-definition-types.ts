/**
 * DAK 360 — Chapter 2 — Postal Articles: Definition & Types
 * ─────────────────────────────────────────────────────────────────────────────
 * Sources: PO Guide Part I, Clauses 97–100, 125, 137 (checked against the
 * Guide's text) · PO Guide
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
  example: "A book packet found to contain a personal letter is charged on delivery with letter or parcel postage, whichever is less (Clause 127).",
};

export const sections: ChapterSection[] = [
  {
    heading: "1. Classes of inland postal articles",
    source: "PO Guide Part I, Clauses 97–98",
    blocks: [
      {
        kind: "para",
        text: "The Guide describes ten inland classes, each with its own rate of postage: letters, letter cards, postcards, book and pattern packets, book packets containing printed books, book packets containing periodicals, sample packets, blind literature packets, registered newspapers and parcels (Clause 97). The contents decide the class.",
      },
      {
        kind: "table",
        title: "The inland classes and where the Guide deals with them",
        columns: ["Article", "Mail class", "Clauses"],
        rows: [
          ["Letter", "First", "99–105"],
          ["Letter card", "First", "106–108"],
          ["Postcard", "First", "109–112"],
          ["Book packet (printed books, periodicals)", "Second", "119–129"],
          ["Pattern and sample packet", "Second", "130–135"],
          ["Blind literature packet", "Second · free of postage", "136–138"],
          ["Registered newspaper", "Second", "139–144"],
          ["Parcel", "Parcel post — see Ch 9", "145–156"],
        ],
        source: "PO Guide Part I, Clauses 97–156 (contents)",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The contents decide",
        text: "A book packet found with anything not permitted (such as a written letter) is charged on delivery with letter or parcel postage, whichever is less (Clause 127). Unpaid book packets pay double postage on delivery (Clause 119).",
      },
      {
        kind: "concept",
        title: "First-class and second-class mail",
        lead: "Why letters fly and packets usually do not",
        body: [
          "Letters, postcards and letter cards are first-class mail. Under the 'All-up' scheme they go by air within India wherever that speeds delivery, with no air surcharge (Clause 98).",
          "Book packets, registered newspapers, pattern and sample packets and blind literature packets are second-class mail. They go by air only when marked for it and the air surcharge is paid.",
        ],
        points: [
          "First class: letter, letter card, postcard",
          "Second class: book packet, registered newspaper, pattern and sample packet, blind literature",
        ],
        source: "PO Guide Part I, Clause 98",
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
    source: "PO Guide Part I & II",
    blocks: [
      { kind: "qa", question: "A book packet contains a printed book and a short personal note. How is it charged?", answer: "It is charged on delivery with letter or parcel postage, whichever is less.", source: "PO Guide Part I, Clause 127" },
      { kind: "qa", question: "What postage does inland blind literature pay?", answer: "None. It is also exempt from the registration fee, the AD fee and the fee for an attested copy of the receipt — but goes by surface unless airmail charges are paid.", source: "PO Guide Part I, Clause 136" },
      { kind: "qa", question: "Which articles make up first-class mail, and how do they travel?", answer: "Letters, letter cards and postcards — by air within India under the All-up scheme, with no air surcharge.", source: "PO Guide Part I, Clause 98" },
      { kind: "qa", question: "How many classes of inland postal articles does the Guide describe?", answer: "Ten, each with its own rate of postage.", source: "PO Guide Part I, Clause 97" },
      { kind: "qa", question: "Under what rules are foreign postal articles dealt with?", answer: "PO Guide Part II and the Acts of the Universal Postal Union.", source: "PO Guide Part II" },
    ],
  },
];
