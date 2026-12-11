/**
 * DAK 360 — Syllabus Study Path data (MTS / Postman / Mail Guard)
 * ─────────────────────────────────────────────────────────────────
 * The official recruitment syllabus arranged as ONE ordered study plan:
 * every topic letter and label exactly as printed in the notification —
 * Paper I (Part A postal knowledge, Part B awareness + arithmetic) and
 * Paper II (postal operations) — each topic linked to the lesson that
 * teaches it: a premium Academy chapter lesson or a GK & Maths quick
 * note. Studying top to bottom walks the syllabus chapter by chapter,
 * in the exact order the examiner wrote it.
 *
 * Sources of the arrangement: the official syllabus of examination
 * (Paper-I and Paper-II pages as notified) and the chapter mappings of
 * the Academy library (academyChapters + academyGkMathsNotes).
 */

import { resolveChapterId } from "./academySyllabusMts";

export type StudyPathLessonKind = "chapter" | "gkmaths";

export interface StudyPathUnit {
  /** Stable unit id (React keys + deep links). */
  id: string;
  /** Topic letter exactly as printed in the official syllabus (a, b, c …). */
  letter: string;
  /** Topic label, word-for-word from the notification. */
  label: string;
  /** One-line study note: what this topic teaches. */
  note: string;
  /** The lesson that teaches this topic. */
  lesson: {
    kind: StudyPathLessonKind;
    /** Chapter lessons: the Academy chapter ids, in study order. */
    chapterIds?: string[];
    /** GK & Maths quick-note topic id (one per syllabus topic). */
    gkMathsTopicId?: string;
  };
}

export interface StudyPathSection {
  id: string;
  paperCode: "PAPER_I" | "PAPER_II";
  /** Paper + part chip, e.g. "Paper I · Part A". */
  partLabel: string;
  /** The official source book of this syllabus block. */
  source: string;
  /** Questions asked from this block in the exam. */
  questions: number;
  /** Question weight, printed like "23 questions × 2 = 46 marks". */
  questionsLabel: string;
  marks: number;
  /** Optional block-level note from the notification. */
  note?: string;
  units: StudyPathUnit[];
}

/* ════════════════════════════════════════════════════════════════════
   PAPER I — Part A · Post Office Guide Part I (23 questions)
   ════════════════════════════════════════════════════════════════════ */

const paper1GuideSection: StudyPathSection = {
  id: "p1a-guide",
  paperCode: "PAPER_I",
  partLabel: "Paper I · Part A",
  source: "Post Office Guide Part I",
  questions: 23,
  questionsLabel: "23 questions × 2 = 46 marks",
  marks: 46,
  note: "The India Post website is the official reference for the Products and Services topic.",
  units: [
    {
      id: "p1a-guide-a",
      letter: "a",
      label: "Organization of the Department",
      note: "How India Post is run: the Directorate in New Delhi, the Circles, Regions and Divisions — and who commands each level.",
      lesson: { kind: "chapter", chapterIds: ["mts-p1-a-organization"] },
    },
    {
      id: "p1a-guide-b",
      letter: "b",
      label: "Type of Post Offices",
      note: "Head Office, Sub-Office and Branch Office — the three tiers of a post office family and how money and mail flow between them.",
      // Only this topic's own lesson here — the Volume V definitions
      // dictionary opens once, from its own "Vol V — Definitions" block
      // below (owner request: no second Volume 5 entrance on Chapter 2).
      lesson: { kind: "chapter", chapterIds: ["mts-p1-b-types-of-post-offices"] },
    },
    {
      id: "p1a-guide-c",
      letter: "c",
      label: "Business Hours",
      note: "When counters open and close, Sunday and holiday rules, night post offices and mobile post offices.",
      lesson: { kind: "chapter", chapterIds: ["mts-p1-c-business-hours"] },
    },
    {
      id: "p1a-guide-d",
      letter: "d",
      label: "Payment of postage, stamps and stationery",
      note: "Postage stamps, postal stationery, franking and impressed stamps — every legal way to pay for a postal article.",
      lesson: { kind: "chapter", chapterIds: ["mts-p1-d-postage-stamps-stationery"] },
    },
    {
      id: "p1a-guide-e",
      letter: "e",
      label: "General rules as to packing, sealing and posting, manner of affixing postage stamps",
      note: "How an article must be packed, sealed and posted, and how postage stamps must be affixed — the general rules of posting.",
      lesson: { kind: "chapter", chapterIds: ["mts-p1-e-packing-sealing-posting"] },
    },
    {
      id: "p1a-guide-f",
      letter: "f",
      label: "Methods of address",
      note: "Writing addresses correctly, certificates of posting, window delivery and recall of posted articles.",
      lesson: { kind: "chapter", chapterIds: ["mts-p1-f-methods-of-address"] },
    },
    {
      id: "p1a-guide-g",
      letter: "g",
      label: "Post boxes and Post bags",
      note: "Rented post boxes and post bags at the office, and window delivery of mail to the box holders.",
      lesson: { kind: "chapter", chapterIds: ["mts-p1-g-post-boxes-post-bags"] },
    },
    {
      id: "p1a-guide-h",
      letter: "h",
      label: "Duties of Letter Box peon",
      note: "The official who clears letter boxes on a fixed schedule and brings the mail inside — his duties and timings.",
      lesson: { kind: "chapter", chapterIds: ["mts-p1-h-letter-box-peon"] },
    },
    {
      id: "p1a-guide-i",
      letter: "i",
      label: "Official postal articles",
      note: "On-India-Post service: service stamps, official postal articles and how government mail moves.",
      lesson: { kind: "chapter", chapterIds: ["mts-p1-i-official-postal-articles"] },
    },
    {
      id: "p1a-guide-j",
      letter: "j",
      label: "Prohibited postal articles",
      note: "What may never be posted, what is injurious, and what happens when a prohibited article is detected.",
      lesson: { kind: "chapter", chapterIds: ["mts-p1-j-prohibited-postal-articles"] },
    },
    {
      id: "p1a-guide-k",
      letter: "k",
      label: "Products and Services: Mails, Banking & Remittances, Insurance, Stamps and Business",
      note: "The full current India Post portfolio — exactly as published on the official India Post website.",
      lesson: { kind: "chapter", chapterIds: ["mts-p1-k-products-and-services"] },
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════
   PAPER I — Part A · Postal Manual Volume V (7 questions)
   ════════════════════════════════════════════════════════════════════ */

const paper1Manual5Section: StudyPathSection = {
  id: "p1a-manual5",
  paperCode: "PAPER_I",
  partLabel: "Paper I · Part A",
  source: "Postal Manual Volume V",
  questions: 7,
  questionsLabel: "7 questions × 2 = 14 marks",
  marks: 14,
  units: [
    {
      id: "p1a-manual5-a",
      letter: "a",
      label: "Definitions",
      note: "The Volume V dictionary — every office, bag, bundle, slip and order of the mail machine, from Head Office to trial card.",
      lesson: { kind: "chapter", chapterIds: ["mts-p1-vol5-a-definitions"] },
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════
   PAPER I — Part B · General Awareness (10 questions)
   ════════════════════════════════════════════════════════════════════ */

const paper1GkSection: StudyPathSection = {
  id: "p1b-gk",
  paperCode: "PAPER_I",
  partLabel: "Paper I · Part B",
  source: "General Awareness / Knowledge",
  questions: 10,
  questionsLabel: "10 questions × 2 = 20 marks (1 to 3 questions from each topic)",
  marks: 20,
  note: "Topics to be covered (1 to 3 questions from each topic):",
  units: [
    {
      id: "p1b-gk-a",
      letter: "a",
      label: "Indian Geography",
      note: "States, rivers, mountains and neighbours of India.",
      lesson: { kind: "gkmaths", gkMathsTopicId: "gk-geography" },
    },
    {
      id: "p1b-gk-b",
      letter: "b",
      label: "Civics",
      note: "The Constitution, the government structure and citizenship.",
      lesson: { kind: "gkmaths", gkMathsTopicId: "gk-civics" },
    },
    {
      id: "p1b-gk-c",
      letter: "c",
      label: "General knowledge",
      note: "Everyday national and international facts.",
      lesson: { kind: "gkmaths", gkMathsTopicId: "gk-general" },
    },
    {
      id: "p1b-gk-d",
      letter: "d",
      label: "Indian culture & freedom struggle",
      note: "Key movements, personalities and cultural milestones of the freedom struggle.",
      lesson: { kind: "gkmaths", gkMathsTopicId: "gk-culture-freedom" },
    },
    {
      id: "p1b-gk-e",
      letter: "e",
      label: "Ethics and morale study",
      note: "Right conduct in public service — honesty, integrity and responsibility.",
      lesson: { kind: "gkmaths", gkMathsTopicId: "gk-ethics" },
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════
   PAPER I — Part B · Basic Arithmetic (10 questions)
   ════════════════════════════════════════════════════════════════════ */

const paper1MathsSection: StudyPathSection = {
  id: "p1b-maths",
  paperCode: "PAPER_I",
  partLabel: "Paper I · Part B",
  source: "Basic Arithmetic",
  questions: 10,
  questionsLabel: "10 questions × 2 = 20 marks (1 to 2 questions from each topic)",
  marks: 20,
  note: "Topics to be covered (1 to 2 questions from each topic):",
  units: [
    {
      id: "p1b-maths-a",
      letter: "a",
      label: "BODMAS (brackets, orders, division, multiplication, addition, subtraction)",
      note: "The exact order of solving any sum: Brackets first, Orders (powers) next, then Division, Multiplication, Addition and Subtraction.",
      lesson: { kind: "gkmaths", gkMathsTopicId: "maths-bodmas" },
    },
    {
      id: "p1b-maths-b",
      letter: "b",
      label: "Percentage",
      note: "Parts per hundred — increase, decrease and comparison.",
      lesson: { kind: "gkmaths", gkMathsTopicId: "maths-percentage" },
    },
    {
      id: "p1b-maths-c",
      letter: "c",
      label: "Profit and loss",
      note: "Cost price, selling price, profit percent and loss percent.",
      lesson: { kind: "gkmaths", gkMathsTopicId: "maths-profit-loss" },
    },
    {
      id: "p1b-maths-d",
      letter: "d",
      label: "Simple interest",
      note: "Interest = Principal × Rate × Time divided by 100.",
      lesson: { kind: "gkmaths", gkMathsTopicId: "maths-simple-interest" },
    },
    {
      id: "p1b-maths-e",
      letter: "e",
      label: "Average",
      note: "The equal-share value of a group of numbers.",
      lesson: { kind: "gkmaths", gkMathsTopicId: "maths-average" },
    },
    {
      id: "p1b-maths-f",
      letter: "f",
      label: "Time and work",
      note: "How long a job takes when people work together.",
      lesson: { kind: "gkmaths", gkMathsTopicId: "maths-time-work" },
    },
    {
      id: "p1b-maths-g",
      letter: "g",
      label: "Time and distance",
      note: "Speed, distance and time — including trains.",
      lesson: { kind: "gkmaths", gkMathsTopicId: "maths-time-distance" },
    },
    {
      id: "p1b-maths-h",
      letter: "h",
      label: "Unitary method",
      note: "Find the value of one unit first, then the value of many.",
      lesson: { kind: "gkmaths", gkMathsTopicId: "maths-unitary" },
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════
   PAPER II — Post Office Guide Part I (5 questions)
   ════════════════════════════════════════════════════════════════════ */

const paper2GuideSection: StudyPathSection = {
  id: "p2-guide",
  paperCode: "PAPER_II",
  partLabel: "Paper II",
  source: "Post Office Guide Part I — delivery & notes for public information",
  questions: 5,
  questionsLabel: "5 questions × 2 = 10 marks",
  marks: 10,
  units: [
    {
      id: "p2-guide-a",
      letter: "a",
      label: "Delivery of mails",
      note: "When and how articles are delivered — ordinary, registered and special delivery.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-guide-a-delivery-of-mails"] },
    },
    {
      id: "p2-guide-b",
      letter: "b",
      label: "Refusal of article",
      note: "What the postman does when the addressee refuses the article or the charges due on it.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-guide-b-refusal"] },
    },
    {
      id: "p2-guide-c",
      letter: "c",
      label: "Payment of eMoney Order",
      note: "How an e-Money Order is paid to the payee — identity check, witness and receipt.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-guide-c-emoney-order-payment"] },
    },
    {
      id: "p2-guide-d",
      letter: "d",
      label: "Redirection",
      note: "Forwarding mail to a new address and the redirection fee rules.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-guide-d-redirection"] },
    },
    {
      id: "p2-guide-e",
      letter: "e",
      label: "Instruction regarding address change",
      note: "What a customer must do when they change their address, and what the office then does.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-guide-e-change-of-address"] },
    },
    {
      id: "p2-guide-f",
      letter: "f",
      label: "Articles addressed to deceased person",
      note: "Delivery rules when the addressee has died — the nearest-relative rule and the return flow.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-guide-f-deceased"] },
    },
    {
      id: "p2-guide-g",
      letter: "g",
      label: "Liability to detention to certain mails",
      note: "Which mails may be legally detained — unpaid postage, prohibited and suspected articles.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-guide-g-detention"] },
    },
    {
      id: "p2-guide-h",
      letter: "h",
      label: "Facilities provided by Postmen in rural areas",
      note: "What the village postman carries to the doorstep: mail, stamps, forms, small savings and more.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-guide-h-rural-facilities"] },
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════
   PAPER II — Postal Manual Volume VI, Part III (10 questions)
   ════════════════════════════════════════════════════════════════════ */

const paper2Manual6Section: StudyPathSection = {
  id: "p2-manual6",
  paperCode: "PAPER_II",
  partLabel: "Paper II",
  source: "Postal Manual Volume VI – Part III — Postmen & Letter Box Attendants",
  questions: 10,
  questionsLabel: "10 questions × 2 = 20 marks",
  marks: 20,
  units: [
    {
      id: "p2-manual6-a",
      letter: "a",
      label: "Head Postman",
      note: "The senior postman who leads the delivery staff, allots the beats and checks their work.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-a-head-postman"] },
    },
    {
      id: "p2-manual6-b",
      letter: "b",
      label: "Knowledge of Postal Business",
      note: "The postal knowledge a postman must carry to serve the public correctly on his beat.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-b-knowledge-of-postal-business"] },
    },
    {
      id: "p2-manual6-c",
      letter: "c",
      label: "Supply of forms to be carried out",
      note: "The forms a postman carries with him on the beat so the public does not have to visit the office.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-c-supply-of-forms"] },
    },
    {
      id: "p2-manual6-d",
      letter: "d",
      label: "Sale of stamps",
      note: "Selling postage stamps and postal stationery while on the beat.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-d-sale-of-stamps"] },
    },
    {
      id: "p2-manual6-e",
      letter: "e",
      label: "Postman's Book",
      note: "The postman's daily record of every article issued to him for delivery and how each was disposed of.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-e-postmans-book"] },
    },
    {
      id: "p2-manual6-f",
      letter: "f",
      label: "Address to be noted on Postal Articles",
      note: "How the address is noted on articles taken out for delivery.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-f-address-to-be-noted"] },
    },
    {
      id: "p2-manual6-g",
      letter: "g",
      label: "Damaged articles to be noticed",
      note: "Noticing and reporting damaged articles before and after delivery, so blame is fixed correctly.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-g-damaged-articles"] },
    },
    {
      id: "p2-manual6-h",
      letter: "h",
      label: "Receipts for articles issued for delivery",
      note: "Signed receipts for every registered and insured article issued to the postman.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-h-receipts-for-articles"] },
    },
    {
      id: "p2-manual6-i",
      letter: "i",
      label: "Book of receipts for intimations and notices delivery",
      note: "The record book of receipts for intimations and notices delivered to addressees.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-i-book-of-receipts-intimations"] },
    },
    {
      id: "p2-manual6-j",
      letter: "j",
      label: "Instruction for delivery",
      note: "The official delivery instructions — signatures, timing, route and proof of delivery.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-j-instructions-for-delivery"] },
    },
    {
      id: "p2-manual6-k",
      letter: "k",
      label: "Realization of postage before delivery",
      note: "Collecting unpaid or short-paid postage before the article is handed over.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-k-realisation-of-postage"] },
    },
    {
      id: "p2-manual6-l",
      letter: "l",
      label: "Receipts of addresses for registered",
      note: "The addressee's signature that proves a registered article was delivered.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-l-receipts-for-registered"] },
    },
    {
      id: "p2-manual6-m",
      letter: "m",
      label: "Delivery to illiterate addressees, Pardanashin women",
      note: "Delivery through a witness who signs for an illiterate addressee, and the special care due to Pardanashin women.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-m-illiterate-pardanashin"] },
    },
    {
      id: "p2-manual6-n",
      letter: "n",
      label: "Delivery of insured articles addressed to minors",
      note: "Insured articles for minors are delivered to the guardian, never to the child.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-n-insured-to-minors"] },
    },
    {
      id: "p2-manual6-o",
      letter: "o",
      label: "Payment of e-Money Orders",
      note: "Paying e-Money Orders on the beat — identity checks, witnesses and receipts.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-o-payment-of-emo"] },
    },
    {
      id: "p2-manual6-p",
      letter: "p",
      label: "e-Money Orders addressed to minors",
      note: "Money orders addressed to minors are paid to the guardian.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-p-emo-to-minors"] },
    },
    {
      id: "p2-manual6-q",
      letter: "q",
      label: "Payment of e-MO and delivery of registered letters to lunatics",
      note: "Payment and registered-delivery rules for addressees of unsound mind — handled with the same special-addressee care.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-q-lunatics"] },
    },
    {
      id: "p2-manual6-r",
      letter: "r",
      label: "Duties of Village Postman",
      note: "The village postman's full day — mail, stamps, forms, savings and government services at the village door.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol6-r-village-postman"] },
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════
   PAPER II — Postal Manual Volume VII (10 questions)
   ════════════════════════════════════════════════════════════════════ */

const paper2Manual7Section: StudyPathSection = {
  id: "p2-manual7",
  paperCode: "PAPER_II",
  partLabel: "Paper II",
  source: "Postal Manual Vol. VII — Railway Mail Service",
  questions: 10,
  questionsLabel: "10 questions × 2 = 20 marks",
  marks: 20,
  units: [
    {
      id: "p2-manual7-a",
      letter: "a",
      label: "Stamps and Seals",
      note: "The date stamps and seals a mail office uses — their custody, use and care.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol7-a-stamps-and-seals"] },
    },
    {
      id: "p2-manual7-b",
      letter: "b",
      label: "Portfolio and its contents",
      note: "The mail guard's portfolio — the wallet of forms, the journal and the documents he carries on the train.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol7-b-portfolio"] },
    },
    {
      id: "p2-manual7-c",
      letter: "c",
      label: "Stationery",
      note: "The forms and stationery supplied to a mail office and its sections for daily work.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol7-c-stationery"] },
    },
    {
      id: "p2-manual7-d",
      letter: "d",
      label: "Preparation of daily report",
      note: "The report a mail office or section prepares at the close of the day's work.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol7-d-daily-report"] },
    },
    {
      id: "p2-manual7-e",
      letter: "e",
      label: "Mail Abstract",
      note: "The daily summary of bags received and dispatched by a mail office, built from the due-mail and dispatch lists.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol7-e-mail-abstract"] },
    },
    {
      id: "p2-manual7-f",
      letter: "f",
      label: "Exchange of Mails",
      note: "How bags are handed over and taken over between offices and sections — always against signatures.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol7-f-exchange-of-mails"] },
    },
    {
      id: "p2-manual7-g",
      letter: "g",
      label: "Cage TB",
      note: "The locked van compartment that carries many bags past every intermediate section, untouched, to the destination.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol7-g-cage-tb"] },
    },
    {
      id: "p2-manual7-h",
      letter: "h",
      label: "Disposal of Mails addressed to a section or a mail office",
      note: "How mails addressed to a section or a mail office are disposed of on arrival.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol7-h-disposal-of-mails"] },
    },
    {
      id: "p2-manual7-i",
      letter: "i",
      label: "Closing of transit bags",
      note: "Sealing and closing the transit bags that carry several bags together for one destination.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol7-i-closing-transit-bags"] },
    },
    {
      id: "p2-manual7-j",
      letter: "j",
      label: "Duties and responsibilities of Mail Guard/Agent",
      note: "The custodian of the mail in transit — his journal, his custody and his legal responsibility.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol7-j-mail-guard-duties"] },
    },
    {
      id: "p2-manual7-k",
      letter: "k",
      label: "Final duties before quitting Van or office",
      note: "The final checks before quitting the van or office — bags, seals, journal and handover.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol7-k-final-duties"] },
    },
    {
      id: "p2-manual7-l",
      letter: "l",
      label: "'A' order and 'B' order",
      note: "A orders alter sorting lists; B orders guide duties on every other subject — both issued by the Superintendent RMS.",
      lesson: { kind: "chapter", chapterIds: ["mts-p2-vol7-l-a-and-b-orders"] },
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════
   THE PATH — one ordered list, then helpers
   ════════════════════════════════════════════════════════════════════ */

/** Chapter ids saved before the syllabus re-arrangement resolve to the
 *  topic chapters that now carry their content (academySyllabusMts):
 *  normalised once here so every read-check, stat and deep link speaks
 *  the same chapter ids the shelf and the progress store use. */
const withResolvedChapters = (sections: StudyPathSection[]): StudyPathSection[] =>
  sections.map((section) => ({
    ...section,
    units: section.units.map((unit) =>
      unit.lesson.kind === "chapter" && unit.lesson.chapterIds
        ? {
            ...unit,
            lesson: { ...unit.lesson, chapterIds: unit.lesson.chapterIds.map(resolveChapterId) },
          }
        : unit
    ),
  }));

export const studyPathSections: StudyPathSection[] = withResolvedChapters([
  paper1GuideSection,
  paper1Manual5Section,
  paper1GkSection,
  paper1MathsSection,
  paper2GuideSection,
  paper2Manual6Section,
  paper2Manual7Section,
]);

/** Total syllabus topics on the path. */
export const studyPathUnitTotal = studyPathSections.reduce(
  (sum, section) => sum + section.units.length,
  0
);

/** Flat walk of the path in study order — section + unit pairs. */
export function allStudyPathUnits(): { section: StudyPathSection; unit: StudyPathUnit }[] {
  return studyPathSections.flatMap((section) =>
    section.units.map((unit) => ({ section, unit }))
  );
}

/** Is this syllabus topic fully studied — every chapter read / the quick note marked? */
export function isStudyPathUnitDone(
  unit: StudyPathUnit,
  readChapterIds: string[],
  readGkMathsTopicIds: string[]
): boolean {
  if (unit.lesson.kind === "gkmaths") {
    return unit.lesson.gkMathsTopicId ? readGkMathsTopicIds.includes(unit.lesson.gkMathsTopicId) : false;
  }
  const chapterIds = unit.lesson.chapterIds ?? [];
  return chapterIds.length > 0 && chapterIds.every((id) => readChapterIds.includes(id));
}

export interface StudyPathStats {
  done: number;
  total: number;
  percent: number;
  /** The first not-yet-done unit in official order — the "study next" target. */
  next: { section: StudyPathSection; unit: StudyPathUnit } | null;
}

/** Path-wide progress from the two progress stores. */
export function studyPathStats(
  readChapterIds: string[],
  readGkMathsTopicIds: string[]
): StudyPathStats {
  const walk = allStudyPathUnits();
  let done = 0;
  let next: StudyPathStats["next"] = null;
  for (const entry of walk) {
    if (isStudyPathUnitDone(entry.unit, readChapterIds, readGkMathsTopicIds)) {
      done += 1;
    } else if (!next) {
      next = entry;
    }
  }
  return {
    done,
    total: walk.length,
    percent: walk.length > 0 ? Math.round((done / walk.length) * 100) : 0,
    next,
  };
}
