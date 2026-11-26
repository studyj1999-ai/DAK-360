/**
 * DAK 360 — Chapter 2 — Postal Articles: Definition & Types
 * ─────────────────────────────────────────────────────────────────────────────
 * Authoritative, non-repetitive study module aligned with PO Guide Part I (Section II).
 * Corrects statutory limits: Parcel max 20 kg (SO/HO), 10 kg (BO), 4 kg (unregistered).
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Every article entrusted to the Post Office for transmission by inland post is classified under Section II of PO Guide Part I. The classification determines transmission priority, weight ceilings, dimensional standards, and applicable postal tariffs.",
  why: "Counter acceptance, transmission routes, and exam questions hinge on article classification. Questions repeatedly test weight ceilings, enclosure restrictions, and the distinction between First-Class and Second-Class mail.",
  example: "A customer presents three sealed covers: one weighing 250 g containing personal letters, one weighing 3 kg containing printed books, and one 8 kg carton of cloth. The counter accepts them respectively as a Letter (capped at 2 kg), a Book Packet (capped at 5 kg), and an Inland Parcel (capped at 20 kg).",
};

export const sections: ChapterSection[] = [
  // ───────────────────────────────────────────────────────────────────────────
  // SECTION 1: STATUTORY CLASSIFICATION & TRANSMISSION CATEGORIES
  // ───────────────────────────────────────────────────────────────────────────
  {
    heading: "Classification of Inland Postal Articles & Mail Priority",
    source: "PO Guide Part I · Section II, Clauses 9–16",
    blocks: [
      {
        kind: "para",
        text: "Inland postal articles transmitted by Department of Posts are classified into distinct categories based on contents and sealing conditions. The class assigned to an article dictates its tariff schedule, maximum weight, dimensions, and whether it receives free air transmission as First-Class mail.",
      },
      {
        kind: "definition",
        term: "First-Class Mail",
        text: "Comprises Letters, Postcards (Single & Reply), and Inland Letter Cards (ILC). First-Class mail is entitled to free air transmission wherever air services are available within India (all-up scheme), without payment of any air surcharge.",
        source: "PO Guide Part I · Clause 10",
      },
      {
        kind: "definition",
        term: "Second-Class Mail",
        text: "Comprises Book Packets, Pattern & Sample Packets, Blind Literature Packets, Registered Newspapers, and Parcels. Transmitted by surface routes; air conveyance is provided only if a specific air surcharge or Speed Post transmission is paid.",
        source: "PO Guide Part I · Clause 11",
      },
      {
        kind: "diagram",
        diagramId: "ch02-class-limits",
      },
      {
        kind: "steps",
        title: "Counter Acceptance & Verification Protocol",
        items: [
          {
            title: "1. Categorize by Content & Sealing",
            text: "Determine whether the article contains personal communication (closed cover), printed matter (open/unsealed), trade samples, or merchandise.",
          },
          {
            title: "2. Verify Statutory Limits & Prohibitions",
            text: "Check dimensions and weight against the ceiling for the declared class. Ensure no contraband or un-insured valuables (coins, bullion, precious stones) are enclosed.",
          },
          {
            title: "3. Check Enclosure Rules",
            text: "Confirm that Inland Letter Cards contain no enclosures, and Book Packets carry no written personal communication.",
          },
          {
            title: "4. Apply Tariff & Route Dispatch",
            text: "Assess postage based on weight slab and class. Dispatch First-Class mail to air conveyance and Second-Class mail to designated surface bags.",
          },
        ],
        source: "PO Guide Part I · Acceptance Protocol",
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // SECTION 2: SPECIFICATIONS, WEIGHT LIMITS & CONDITIONS MATRIX
  // ───────────────────────────────────────────────────────────────────────────
  {
    heading: "Statutory Specifications, Limits & Conditions Matrix",
    source: "PO Guide Part I · Clauses 17–150",
    blocks: [
      {
        kind: "para",
        text: "The table below establishes the official weight ceilings, size standards, and regulatory conditions for each class of inland postal article under PO Guide Part I.",
      },
      {
        kind: "table",
        title: "Official Inland Article Specifications & Limits",
        columns: ["Class of Article", "Maximum Weight", "Key Statutory Condition / Exception"],
        rows: [
          ["Letter", "2 kg", "Closed cover; any communication allowed; eligible for insurance & registration."],
          ["Postcard (Single / Reply)", "Prescribed card", "14 cm × 9 cm dimensions; no enclosures; open communication."],
          ["Inland Letter Card (ILC)", "Prescribed card", "Folded 3-flap sheet; strictly NO enclosures permitted."],
          ["Book Packet", "5 kg", "Printed books, periodicals; NO personal communication enclosed."],
          ["Pattern & Sample Packet", "2 kg", "Bonafide trade samples only; not intended for resale."],
          ["Blind Literature Packet", "7 kg", "Embossed for blind; exempt from postage & registration fees (air surcharge applies if flown)."],
          ["Unregistered Parcel", "4 kg", "Any parcel exceeding 4 kg must be compulsorily registered."],
          ["Registered Parcel (Branch Office)", "10 kg", "Maximum weight booked at or addressed to a Branch Post Office."],
          ["Registered Parcel (SO / HO)", "20 kg", "Maximum weight when booked and delivered at Departmental Post Offices."],
        ],
        source: "PO Guide Part I · Clauses 9 to 150",
        note: "Crucial rule: A parcel exceeding 4 kg presented unregistered must be refused or converted to registered post.",
      },
      {
        kind: "factgrid",
        title: "Weight Ceilings at a Glance",
        facts: [
          { label: "Postcard / ILC", value: "Standard size" },
          { label: "Letter / Sample Packet", value: "Max 2 kg" },
          { label: "Book Packet", value: "Max 5 kg" },
          { label: "Blind Literature", value: "Max 7 kg" },
          { label: "Parcel (Unregistered)", value: "Max 4 kg" },
          { label: "Parcel (BO limit)", value: "Max 10 kg" },
          { label: "Parcel (HO/SO limit)", value: "Max 20 kg" },
        ],
        source: "PO Guide Part I Weight Ceiling Summary",
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // SECTION 3: EXAM TRAPS & SOLVED MULTI-CIRCLE PYQS
  // ───────────────────────────────────────────────────────────────────────────
  {
    heading: "Exam Traps & Solved Multi-Circle PYQs",
    source: "Departmental Examinations · PA/SA, Postman, MTS (2019–2023)",
    blocks: [
      {
        kind: "callout",
        tone: "exam",
        title: "Examiner Traps to Watch For",
        text: "1. Parcel Ceiling Confusion: Inland parcels are capped at 20 kg (10 kg for BOs). Do NOT confuse this with foreign or freight ceilings (35 kg).\n2. The 2 kg Trap: Both Letters and Pattern/Sample Packets share the 2 kg ceiling, while Book Packets extend to 5 kg.\n3. Enclosures in ILC: If any paper or photo is inserted inside an Inland Letter Card, it is treated as an insufficiently paid letter and taxed at double the deficiency.\n4. Blind Literature Exemption: Postage, registration, and acknowledgement fees are free. Only airmail surcharge (if air conveyance requested) is payable.",
      },
      {
        kind: "qa",
        question: "What is the maximum weight of an inland parcel that can be accepted at a Branch Post Office?",
        answer: "10 kilograms. For departmental offices (HO/SO), the maximum weight is 20 kg. If unregistered, no parcel may exceed 4 kg.",
        source: "PA/SA Exam · All Circles",
      },
      {
        kind: "qa",
        question: "Which of the following articles are considered First-Class mail and granted free air transmission within India?",
        answer: "Letters, Postcards, and Inland Letter Cards (ILCs). All other articles (packets, parcels, newspapers) are Second-Class and move by surface unless an air fee is paid.",
        source: "Postman / Mail Guard Exam",
      },
      {
        kind: "qa",
        question: "What is the maximum weight limit for a Blind Literature packet, and what fees are exempted?",
        answer: "Maximum weight is 7 kg. It is completely exempt from payment of postage, registration fee, and fee for acknowledgement of delivery.",
        source: "MTS to Postman Examination",
      },
      {
        kind: "qa",
        question: "If an Inland Letter Card is posted with a photograph enclosed inside, how is it treated by the postal staff?",
        answer: "It is treated as a Letter. Since the ILC prohibits any enclosure, the concession is forfeited and it is taxed at the applicable letter postage rate, charging double the deficiency.",
        source: "PO Guide Part I · Section II Rules",
      },
    ],
  },
];
