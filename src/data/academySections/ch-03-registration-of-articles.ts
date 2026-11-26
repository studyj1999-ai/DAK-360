/**
 * DAK 360 — Chapter 3 — Registration of Postal Articles
 * ─────────────────────────────────────────────────────────────────────────────
 * Authoritative, non-repetitive study module aligned with PO Guide Part I (Clauses 162–171).
 * Corrects statutory limits: ₹100 max compensation (Clause 170), 3-month claim window,
 * flat ₹19 registration fee, and compulsory registration triggers (Clause 171).
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Registration replaces trust with accountability: for a flat fee, an article is recorded in Departmental books, assigned a unique barcode, conveyed under an unbroken signed chain of custody, and delivered only against the addressee's or authorized person's signature. The statutory framework lives in Clauses 162 to 171 of PO Guide Part I.",
  why: "Registration is a core syllabus subject tested in every MTS, Postman, and PA/SA exam. Examiners repeatedly quiz compulsory registration triggers (Clause 171), the flat ₹19 fee, the ₹100 compensation ceiling (Clause 170), the 3-month claim window, and delivery/retention protocols.",
  example: "A candidate in Nagpur sends their original degree to a recruitment office in Bengaluru. At the post office counter, they prepay the letter postage plus the ₹19 registration fee and receive a receipt (Form RP-51) bearing the unique barcode. The article travels in sealed registered bags, signed for at every handover, and is delivered only when the receiving official signs the delivery sheet. If lost, the sender can claim compensation up to ₹100 within 3 months using the original receipt.",
};

export const sections: ChapterSection[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // SECTION 1: STATUTORY FRAMEWORK & COMPULSORY REGISTRATION
  // ─────────────────────────────────────────────────────────────────────────
  {
    heading: "Statutory Framework & Compulsory Registration",
    source: "PO Guide Part I · Section II, Clauses 162–165 & 171",
    blocks: [
      {
        kind: "para",
        text: "Any postal article—letters, postcards, book packets, pattern packets, or parcels—may be registered at the sender's option, provided it complies with the general conditions of transmission. However, under Clause 171, registration is compulsory for specific high-value or regulated articles; failure to register them before posting is a statutory violation.",
      },
      {
        kind: "definition",
        term: "Registration",
        text: "The service whereby a postal article is entered into the Department's records, assigned a distinctive barcode/number, transferred between offices under a verified signature chain of custody, and delivered against the physical signature or attested thumb impression of the addressee or their authorized representative.",
        source: "PO Guide Part I · Clause 162",
      },
      {
        kind: "diagram",
        diagramId: "ch03-ordinary-vs-registered",
      },
      {
        kind: "steps",
        title: "Compulsory Registration Triggers (Clause 171 Checklist)",
        items: [
          {
            title: "1. Parcels Exceeding 4 kg",
            text: "Any inland parcel weighing more than 4 kg must be compulsorily registered. Unregistered parcels above 4 kg will not be accepted.",
          },
          {
            title: "2. Insured Articles",
            text: "Every postal article intended for insurance must be registered prior to transmission.",
          },
          {
            title: "3. Value Payable (VP) Articles",
            text: "All Value Payable letters and parcels must be booked as registered articles.",
          },
          {
            title: "4. Valuables (Cash, Gold & Precious Stones)",
            text: "Any article containing currency notes, gold coin or bullion, jewellery, or precious stones must be compulsorily registered (and insured where mandated by Clause 17).",
          },
          {
            title: "5. Articles Marked 'Registered'",
            text: "Any article found in a letterbox bearing the word 'Registered' or any phrase to that effect, or appearing to be intended for registration, will be compulsorily registered and taxed at the delivery office.",
          },
        ],
        source: "PO Guide Part I · Clause 171",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Article Dropped in Letterbox (Clause 165 Trap)",
        text: "Registered articles must NEVER be posted in a letterbox. They must be presented across the counter. If an article marked 'Registered' or containing compulsory items is dropped in a letterbox, it is forwarded to the delivery office marked 'Compulsorily Registered', where it is charged a compulsory registration fee from the addressee.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // SECTION 2: BOOKING ROUTINE, TARIFFS & DELIVERY PROTOCOL
  // ─────────────────────────────────────────────────────────────────────────
  {
    heading: "Booking Routine, Tariffs & 7-Day Delivery Protocol",
    source: "PO Guide Part I · Section II, Clauses 164–169",
    blocks: [
      {
        kind: "para",
        text: "Registration operates on strict counter protocol, uniform pricing, and recorded delivery. The sender must prepay all charges in full; unpaid or insufficiently prepaid registered articles are never accepted.",
      },
      {
        kind: "table",
        title: "Registration Rules, Tariffs & Operational Limits",
        columns: ["Feature / Parameter", "Prescribed Rule / Fee", "Statutory Clause / Authority"],
        rows: [
          ["Inland Registration Fee", "₹19.00 (Flat fee regardless of weight/distance)", "Clause 164 (Postage extra)"],
          ["Acknowledgment Due (AD) Fee", "₹5.00 (Optional signed proof of delivery)", "Clause 167"],
          ["Prepayment of Postage & Fee", "Mandatory in full prior to receipt issuance", "Clause 164"],
          ["Booking Receipt Issued", "Form RP-51 (with unique registration barcode/ID)", "Clause 165"],
          ["Sender Address on Cover", "Mandatory (recommended bottom left corner or back)", "Clause 165"],
          ["Delivery Mode", "In person against signature (or witness-attested thumb impression)", "Clause 168"],
          ["Unclaimed / Absent Retention", "Kept in deposit for 7 days before RLO return", "Clause 169"],
          ["Registered Parcel Limit (BO)", "Max 10 kg", "Clause 103"],
          ["Registered Parcel Limit (SO/HO)", "Max 20 kg", "Clause 103"],
        ],
        source: "PO Guide Part I · Clauses 164 to 169",
      },
      {
        kind: "factgrid",
        title: "Registration Numbers at a Glance",
        facts: [
          { label: "Registration Fee", value: "₹19 flat" },
          { label: "Acknowledgment (AD)", value: "₹5 flat" },
          { label: "Deposit Period", value: "7 days" },
          { label: "Ordinary Parcel Cap", value: "4 kg unregistered" },
          { label: "BO Parcel Ceiling", value: "10 kg" },
          { label: "HO/SO Parcel Ceiling", value: "20 kg" },
        ],
        source: "PO Guide Part I Tariff & Operational Summary",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Two Distinct Proofs: Receipt vs A/D",
        text: "The booking receipt (Form RP-51) is proof of POSTING. The signed A/D card (or electronic delivery status) is proof of DELIVERY. Do not confuse them: the booking receipt is retained by the sender and is mandatory for any future enquiry or compensation claim.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // SECTION 3: COMPENSATION, CLAIMS & SOLVED MULTI-CIRCLE PYQs
  // ─────────────────────────────────────────────────────────────────────────
  {
    heading: "Compensation Rules, Claim Window & Solved Exam PYQs",
    source: "PO Guide Part I · Clause 170 & Departmental Exam Papers",
    blocks: [
      {
        kind: "para",
        text: "Clause 170 governs compensation for loss or damage to registered articles. Understanding the statutory ceiling, the authority who grants it, and the strict time limit is vital for scoring full marks in departmental examinations.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Examiner Traps to Watch For (Clause 170)",
        text: "1. The Ceiling Trap: Maximum compensation for loss or damage of an ordinary inland registered article is ₹100 (raised from ₹50), or actual value, whichever is less. Do NOT write ₹1,000 (which applies to Speed Post).\n2. The Authority Trap: Compensation is granted solely by the Head of the Circle (CPMG) as an act of grace, not as a legal liability.\n3. The 3-Month Claim Window: Under Clause 170(1)(b), the application for compensation must be made within THREE MONTHS from the date of posting.\n4. Invalidation: No compensation is payable for force majeure (natural disasters), sender's defective packing, prohibited contents, or if the claim is time-barred.",
      },
      {
        kind: "qa",
        question: "What is the maximum compensation payable for the loss or damage of an ordinary inland registered article under PO Guide Part I?",
        answer: "₹100 (or the actual value of the contents, whichever is less). It is granted solely by the Head of the Circle as an act of grace and not as a legal liability (Clause 170).",
        source: "PA/SA & IPO Examination",
      },
      {
        kind: "qa",
        question: "Within what period must an application for compensation for a lost registered article be submitted?",
        answer: "Within 3 months from the date of posting of the article. The sender must produce the original booking receipt (Clause 170).",
        source: "Postman / Mail Guard Exam",
      },
      {
        kind: "qa",
        question: "What happens if an article bearing the word 'Registered' is found dropped in a street letterbox?",
        answer: "It will not be treated as ordinary mail. It is compulsorily registered at the post office, forwarded to the delivery office marked 'Compulsorily Registered', and delivered to the addressee only on payment of the prescribed compulsory registration fee.",
        source: "MTS to Postman Exam",
      },
      {
        kind: "qa",
        question: "Which of the following articles must be compulsorily registered under Clause 171 of PO Guide Part I?",
        answer: "Any parcel exceeding 4 kg, any insured article, any value-payable (VP) article, and any article containing currency notes, jewellery, gold, or precious stones.",
        source: "LGO Departmental Exam",
      },
    ],
  },
];
