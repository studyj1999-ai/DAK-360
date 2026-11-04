/**
 * DAK 360 — Academy Library data layer
 *
 * Organizes the educational chapters (src/data/academyChapters.ts) into
 * four study books — one per source manual — with a colorful identity,
 * derived study stats, the static exam pattern sheet, and helpers used
 * by the shelf, book index, reader and PYQ bank.
 *
 * Everything here is local, static and instant: no backend fetches.
 */

import { academyChapters, type AcademyChapter } from "./academyChapters";

// ============================================================================
// BOOK (MANUAL) TYPES
// ============================================================================

export interface BookPalette {
  /** Main cover gradient (hero banners, chapter hero) */
  gradient: string;
  /** Softer banner variant for light backgrounds */
  softBanner: string;
  /** Small accent chip (text + bg) */
  chip: string;
  /** Left border accent for rows */
  edge: string;
  /** Ring / number badge tint */
  badge: string;
}

export interface AcademyBook {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  edition: string;
  /** Lucide icon key resolved by the components */
  icon: "guide" | "savings" | "rail" | "postman";
  palette: BookPalette;
  /** Exam papers this book prepares (display only) */
  examPapers: string[];
  /** Ordered chapters of this book */
  chapters: AcademyChapter[];
}

// ============================================================================
// BOOKS — built manual by manual
// ============================================================================

const byId = (id: string): AcademyChapter => {
  const chapter = academyChapters.find((c) => c.id === id);
  if (!chapter) throw new Error(`Academy chapter missing: ${id}`);
  return chapter;
};

export const academyBooks: AcademyBook[] = [
  {
    id: "book-po-guide-part-i",
    title: "Post Office Guide Part I",
    shortTitle: "PO Guide I",
    tagline: "The Mail Manual — how a letter lives its life",
    description:
      "The complete inland mail story: how the Department is organised, business hours and night post offices, addressing, post boxes and bags, postage, prohibited articles, official mail, and how registration, insurance, parcels and money orders protect what you send — closing with the current Products & Services portfolio from the official website. Sixteen chapters from the first posting to the last delivery.",
    edition: "Classic clauses 1-273 · current website data",
    icon: "guide",
    palette: {
      gradient: "from-rose-600 via-red-500 to-orange-400",
      softBanner: "from-rose-50 via-orange-50 to-amber-50 dark:from-rose-950/40 dark:via-orange-950/30 dark:to-amber-950/20",
      chip: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
      edge: "border-l-rose-500",
      badge: "bg-rose-500/10 text-rose-600 dark:text-rose-300",
    },
    examPapers: ["Paper I · Part A — POG topics", "Paper II — delivery & refusal topics"],
    chapters: [
      byId("ch-01-organization-types-of-offices"),
      byId("ch-02-postal-articles-definition-types"),
      byId("ch-03-registration-of-articles"),
      byId("ch-04-postage-payment-methods"),
      byId("ch-05-conditions-for-transmission"),
      byId("ch-06-posting-and-delivery"),
      byId("ch-07-redirection-and-return"),
      byId("ch-08-insurance-of-articles"),
      byId("ch-09-parcel-post-inland"),
      byId("ch-10-money-order-service"),
      byId("ch-28-business-hours-night-mobile-offices"),
      byId("ch-29-methods-of-address-certificate-of-posting"),
      byId("ch-30-post-boxes-post-bags-window-delivery"),
      byId("ch-31-official-postal-articles-service-stamps"),
      byId("ch-32-prohibited-articles-complete-list"),
      byId("ch-33-products-services-india-post"),
    ],
  },
  {
    id: "book-posb-savings",
    title: "POSB Manual — Savings Bank & Schemes",
    shortTitle: "POSB Schemes",
    tagline: "The Green Book — every rupee's journey",
    description:
      "All ten Small Savings instruments in one book: Savings Bank, Recurring and Time Deposits, MIS, SCSS, NSC, KVP, Sukanya Samriddhi and PPF — eligibility, limits, interest logic, closure and the rules that decide exam questions.",
    edition: "Current scheme rules · 10 instruments",
    icon: "savings",
    palette: {
      gradient: "from-emerald-600 via-teal-500 to-green-400",
      softBanner: "from-emerald-50 via-teal-50 to-lime-50 dark:from-emerald-950/40 dark:via-teal-950/30 dark:to-lime-950/20",
      chip: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
      edge: "border-l-emerald-500",
      badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
    },
    examPapers: ["Paper I · Products & Services — Banking & Remittances"],
    chapters: [
      byId("ch-11-sb-account-opening"),
      byId("ch-12-sb-operations-closure"),
      byId("ch-13-recurring-deposit-rd"),
      byId("ch-14-time-deposit-td"),
      byId("ch-15-monthly-income-scheme-mis"),
      byId("ch-16-senior-citizen-scss"),
      byId("ch-17-national-savings-certificate-nsc"),
      byId("ch-18-kisan-vikas-patra-kvp"),
      byId("ch-19-sukanya-samriddhi-ssy"),
      byId("ch-20-public-provident-fund-ppf"),
    ],
  },
  {
    id: "book-rms-mail-network",
    title: "Postal Manual Vol V & VII — RMS & the Mail Network",
    shortTitle: "RMS Network",
    tagline: "The Violet Book — the night train of bags",
    description:
      "The Railway Mail Service explained: the complete Volume V definitions dictionary, how sorting really works, the bag family from labelled bundles to transit bags, the offices that forward or open them, and the Mail Guard who rides the night train as custodian of the mail.",
    edition: "Vol V Ch. I rules 1-57 · Vol VII Ch. 1-8",
    icon: "rail",
    palette: {
      gradient: "from-violet-600 via-purple-500 to-fuchsia-500",
      softBanner: "from-violet-50 via-purple-50 to-fuchsia-50 dark:from-violet-950/40 dark:via-purple-950/30 dark:to-fuchsia-950/20",
      chip: "bg-violet-500/10 text-violet-700 dark:text-violet-300",
      edge: "border-l-violet-500",
      badge: "bg-violet-500/10 text-violet-600 dark:text-violet-300",
    },
    examPapers: ["Paper II — Mail Abstract, exchange of mails, bags, Mail Guard duties"],
    chapters: [
      byId("ch-34-definitions-dictionary-vol5"),
      byId("ch-21-rms-operations-mail-transmission"),
      byId("ch-22-sorting-and-dispatch"),
      byId("ch-24-mail-guard-responsibilities"),
      byId("ch-25-mail-bags-transit-network"),
    ],
  },
  {
    id: "book-postmen-delivery",
    title: "Postal Manual Vol VI Part III — Postmen & Delivery",
    shortTitle: "Postmen & Delivery",
    tagline: "The Golden Book — the last mile",
    description:
      "The last mile in three acts: the postman's duties and his Book, the Head Postman's supervision, letter boxes and beats, and the village postman who is often the only government a village sees all day.",
    edition: "Vol VI Part III rules 86-118",
    icon: "postman",
    palette: {
      gradient: "from-amber-500 via-orange-400 to-yellow-300",
      softBanner: "from-amber-50 via-orange-50 to-yellow-50 dark:from-amber-950/40 dark:via-orange-950/30 dark:to-yellow-950/20",
      chip: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
      edge: "border-l-amber-500",
      badge: "bg-amber-500/10 text-amber-600 dark:text-amber-300",
    },
    examPapers: ["Paper II — Head Postman, Postman's Book, village postman duties"],
    chapters: [
      byId("ch-23-postman-duties-delivery"),
      byId("ch-26-head-postman-postman-book"),
      byId("ch-27-letterbox-beat-village-postman"),
    ],
  },
];

// ============================================================================
// DERIVED STATS & HELPERS
// ============================================================================

export function chapterWordCount(chapter: AcademyChapter): number {
  const text = [
    chapter.beginnerExplanation,
    chapter.whyThisTopicExists,
    chapter.realPostalExample,
    chapter.detailedExplanation,
    chapter.oneMinuteRevision,
    ...chapter.visualWorkflow,
    ...chapter.importantRules.flatMap((r) => [r.ruleText, r.plainExplanation]),
    ...chapter.pyqs.flatMap((q) => [q.question, q.answer, q.explanation]),
    ...chapter.memoryTricks,
    ...chapter.examFocus,
  ].join(" ");
  return text.trim().split(/\s+/).length;
}

/** Reading minutes at a comfortable study pace (words per minute). */
export function chapterReadingMinutes(chapter: AcademyChapter): number {
  const minutes = Math.round(chapterWordCount(chapter) / 180);
  return Math.max(3, minutes);
}

export function bookStats(book: AcademyBook): {
  chapters: number;
  rules: number;
  pyqs: number;
  minutes: number;
} {
  return {
    chapters: book.chapters.length,
    rules: book.chapters.reduce((sum, c) => sum + c.importantRules.length, 0),
    pyqs: book.chapters.reduce((sum, c) => sum + c.pyqs.length, 0),
    minutes: book.chapters.reduce((sum, c) => sum + chapterReadingMinutes(c), 0),
  };
}

export const academyLibraryStats = {
  get books() {
    return academyBooks.length;
  },
  get chapters() {
    return academyChapters.length;
  },
  get rules() {
    return academyChapters.reduce((sum, c) => sum + c.importantRules.length, 0);
  },
  get pyqs() {
    return academyChapters.reduce((sum, c) => sum + c.pyqs.length, 0);
  },
};

export function findBookOfChapter(chapterId: string): AcademyBook | null {
  return academyBooks.find((b) => b.chapters.some((c) => c.id === chapterId)) ?? null;
}

export function nextChapter(
  book: AcademyBook,
  chapterId: string
): { book: AcademyBook; chapter: AcademyChapter } | null {
  const index = book.chapters.findIndex((c) => c.id === chapterId);
  if (index >= 0 && index < book.chapters.length - 1) {
    return { book, chapter: book.chapters[index + 1] };
  }
  // Roll over to the next book in the library
  const bookIndex = academyBooks.findIndex((b) => b.id === book.id);
  if (bookIndex >= 0 && bookIndex < academyBooks.length - 1) {
    const nextBook = academyBooks[bookIndex + 1];
    return { book: nextBook, chapter: nextBook.chapters[0] };
  }
  return null;
}

export function previousChapter(
  book: AcademyBook,
  chapterId: string
): { book: AcademyBook; chapter: AcademyChapter } | null {
  const index = book.chapters.findIndex((c) => c.id === chapterId);
  if (index > 0) return { book, chapter: book.chapters[index - 1] };
  const bookIndex = academyBooks.findIndex((b) => b.id === book.id);
  if (bookIndex > 0) {
    const prevBook = academyBooks[bookIndex - 1];
    return { book: prevBook, chapter: prevBook.chapters[prevBook.chapters.length - 1] };
  }
  return null;
}

export type ChapterSearchHit = {
  book: AcademyBook;
  chapter: AcademyChapter;
  snippet: string;
};

export function searchChapters(query: string, limit = 12): ChapterSearchHit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const hits: ChapterSearchHit[] = [];
  for (const book of academyBooks) {
    for (const chapter of book.chapters) {
      const haystack = `${chapter.syllabusTopic} ${chapter.beginnerExplanation} ${chapter.detailedExplanation}`.toLowerCase();
      const at = haystack.indexOf(q);
      if (at >= 0) {
        const start = Math.max(0, chapter.beginnerExplanation.toLowerCase().indexOf(q));
        const snippet =
          start > 0
            ? `…${chapter.beginnerExplanation.slice(Math.max(0, start - 40), start + 110)}…`
            : `${chapter.beginnerExplanation.slice(0, 130)}…`;
        hits.push({ book, chapter, snippet });
        if (hits.length >= limit) return hits;
      }
    }
  }
  return hits;
}

// ============================================================================
// EXAM PATTERN — the complete official syllabus sheet (MTS / Postman / Mail Guard)
// ============================================================================
//
// Every topic below is copied WORD-FOR-WORD from the official syllabus pages
// (utilities.cept.gov.in, pages 13-15 of 22) so nothing is missed, then each
// topic is given a plain-English scope note, the official source it comes
// from, and the Academy chapter lesson(s) that teach it. Topic counts,
// question allocations and marks follow the official extract exactly.

export interface SyllabusTopic {
  /** The exact official syllabus wording — kept word-for-word, nothing dropped. */
  label: string;
  /** Plain-English study note: what the topic means and how to prepare it. */
  note?: string;
  /** Academy chapter lesson(s) that teach this topic. */
  chapterIds?: string[];
  /** Marks weight, when the syllabus fixes it at topic level (Paper III skills). */
  marks?: number;
  /** YouTube search query — opens a study class for this exact topic. */
  videoQuery?: string;
}

export interface SyllabusGroup {
  label: string;
  count?: string;
  /** Numeric question allocation (drives the infographic bars). */
  questions?: number;
  /** Official source book / volume / area the topics come from. */
  source?: string;
  /** Extra syllabus wording attached to the whole group (e.g. per-topic question spread). */
  note?: string;
  items: SyllabusTopic[];
}

export interface SyllabusPart {
  label: string;
  headline: string;
  plain: string;
  marks: number;
  questions: number;
}

export interface SyllabusPaper {
  code: string;
  title: string;
  audience: string;
  duration: string;
  marks: string;
  marksNumeric: number;
  minutesNumeric: number;
  questionsNumeric?: number;
  parts?: SyllabusPart[];
  groups: SyllabusGroup[];
  /** The data-entry skill-test band, when this paper is a typing test. */
  skillTest?: SyllabusSkillTest;
}

/** The key-depression pass zone of a data-entry skill test (DEST). */
export interface SyllabusSkillTest {
  /** Target key depressions in the fixed window (e.g. 600 or 1000). */
  target: number;
  /** Lowest passing key depressions (target minus 5 percent). */
  low: number;
  /** Highest passing key depressions (target plus 5 percent). */
  high: number;
}

export const examPapers: SyllabusPaper[] = [
  {
    code: "PAPER_I",
    title: "Basic Postal Knowledge & General Awareness",
    audience: "MTS · Postman · Mail Guard",
    duration: "60 minutes",
    marks: "100 marks · 50 questions",
    marksNumeric: 100,
    minutesNumeric: 60,
    questionsNumeric: 50,
    parts: [
      {
        label: "Part A — Basic Postal Knowledge",
        headline: "60 marks · 30 questions of 2 marks each",
        plain:
          "The postal world: 23 questions from the Post Office Guide Part I and 7 questions from the Postal Manual Volume V definitions.",
        marks: 60,
        questions: 30,
      },
      {
        label: "Part B — General Awareness & Basic Arithmetic",
        headline: "40 marks · 20 questions of 2 marks each",
        plain:
          "10 questions of general awareness and 10 questions of basic arithmetic — no postal manual teaches these, so they are practised separately.",
        marks: 40,
        questions: 20,
      },
    ],
    groups: [
      {
        label: "Post Office Guide Part I",
        count: "23 questions",
        questions: 23,
        source: "Post Office Guide Part I",
        note: "The India Post website is the official reference for the Products and Services topic.",
        items: [
          {
            label: "Organisation of the Department",
            note: "How India Post is run: the Directorate in New Delhi, the Circles, Regions and Divisions — and who commands each level.",
            chapterIds: ["ch-01-organization-types-of-offices"],
          },
          {
            label: "Type of Post Offices",
            note: "Head Office, Sub-Office and Branch Office — the three tiers of a post office family and how money and mail flow between them.",
            chapterIds: ["ch-01-organization-types-of-offices", "ch-34-definitions-dictionary-vol5"],
          },
          {
            label: "Business Hours",
            note: "When counters open and close, Sunday and holiday rules, night post offices and mobile post offices.",
            chapterIds: ["ch-28-business-hours-night-mobile-offices"],
          },
          {
            label: "Payment of postage, stamps and stationery",
            note: "Postage stamps, postal stationery, franking and impressed stamps — every legal way to pay for a postal article.",
            chapterIds: ["ch-04-postage-payment-methods"],
          },
          {
            label: "General rules as to packing, sealing and posting, including the manner of affixing postage stamps",
            note: "How an article must be packed, sealed and posted, and how postage stamps must be affixed — the general rules of posting.",
            chapterIds: ["ch-05-conditions-for-transmission", "ch-06-posting-and-delivery"],
          },
          {
            label: "Methods of address",
            note: "Writing addresses correctly, certificates of posting, window delivery and recall of posted articles.",
            chapterIds: ["ch-29-methods-of-address-certificate-of-posting"],
          },
          {
            label: "Post boxes and Post bags",
            note: "Rented post boxes and post bags at the office, and window delivery of mail to the box holders.",
            chapterIds: ["ch-30-post-boxes-post-bags-window-delivery"],
          },
          {
            label: "Duties of Letter Box Peon",
            note: "The official who clears letter boxes on a fixed schedule and brings the mail inside — his duties and timings.",
            chapterIds: ["ch-27-letterbox-beat-village-postman"],
          },
          {
            label: "Official postal articles",
            note: "On-India-Post service: service stamps, official postal articles and how government mail moves.",
            chapterIds: ["ch-31-official-postal-articles-service-stamps"],
          },
          {
            label: "Prohibited postal articles",
            note: "What may never be posted, what is injurious, and what happens when a prohibited article is detected.",
            chapterIds: ["ch-32-prohibited-articles-complete-list"],
          },
          {
            label: "Products and Services: Mails, Banking and Remittances, Insurance, Stamps and Business",
            note: "The full current India Post portfolio, exactly as published on the official India Post website.",
            chapterIds: ["ch-33-products-services-india-post"],
          },
        ],
      },
      {
        label: "Postal Manual Volume V",
        count: "7 questions",
        questions: 7,
        source: "Postal Manual Volume V, Chapter I",
        items: [
          {
            label: "Definitions (Rules 1-57)",
            note: "The Volume V dictionary — every office, bag, bundle, slip and order of the mail machine, from Head Office to trial card.",
            chapterIds: ["ch-34-definitions-dictionary-vol5"],
          },
        ],
      },
      {
        label: "General Awareness",
        count: "10 questions",
        questions: 10,
        source: "Syllabus — general studies",
        note: "The syllabus specifies one to three questions from each topic.",
        items: [
          {
            label: "Indian Geography",
            note: "States, rivers, mountains and neighbours of India.",
          },
          {
            label: "Civics",
            note: "The Constitution, the government structure and citizenship.",
          },
          {
            label: "General Knowledge",
            note: "Everyday national and international facts.",
          },
          {
            label: "Indian culture and freedom struggle",
            note: "Key movements, personalities and cultural milestones of the freedom struggle.",
          },
          {
            label: "Ethics and morale study",
            note: "Right conduct in public service — honesty, integrity and responsibility.",
          },
        ],
      },
      {
        label: "Basic Arithmetic",
        count: "10 questions",
        questions: 10,
        source: "Syllabus — mathematics",
        note: "The syllabus specifies one to two questions from each topic.",
        items: [
          {
            label: "BODMAS: brackets, orders, division, multiplication, addition and subtraction",
            note: "The exact order of solving any sum: Brackets first, Orders (powers) next, then Division, Multiplication, Addition and Subtraction.",
          },
          {
            label: "Percentage",
            note: "Parts per hundred — increase, decrease and comparison.",
          },
          {
            label: "Profit and loss",
            note: "Cost price, selling price, profit percent and loss percent.",
          },
          {
            label: "Simple interest",
            note: "Interest = Principal x Rate x Time divided by 100.",
          },
          {
            label: "Average",
            note: "The equal-share value of a group of numbers.",
          },
          {
            label: "Time and work",
            note: "How long a job takes when people work together.",
          },
          {
            label: "Time and distance",
            note: "Speed, distance and time — including trains.",
          },
          {
            label: "Unitary method",
            note: "Find the value of one unit first, then the value of many.",
          },
        ],
      },
    ],
  },
  {
    code: "PAPER_II",
    title: "Knowledge of Postal Operations",
    audience: "Postman · Mail Guard only",
    duration: "30 minutes",
    marks: "50 marks · 25 questions",
    marksNumeric: 50,
    minutesNumeric: 30,
    questionsNumeric: 25,
    groups: [
      {
        label: "Post Office Guide Part I",
        count: "5 questions",
        questions: 5,
        source: "Post Office Guide Part I — delivery & notes for public information",
        items: [
          {
            label: "Delivery of mails",
            note: "When and how articles are delivered — ordinary, registered and special delivery.",
            chapterIds: ["ch-06-posting-and-delivery"],
          },
          {
            label: "Refusal of article",
            note: "What the postman does when the addressee refuses the article or the charges due on it.",
            chapterIds: ["ch-06-posting-and-delivery"],
          },
          {
            label: "Payment of eMoney Order",
            note: "How an e-Money Order is paid to the payee — identity check, witness and receipt.",
            chapterIds: ["ch-10-money-order-service", "ch-26-head-postman-postman-book"],
          },
          {
            label: "Redirection",
            note: "Forwarding mail to a new address and the redirection fee rules.",
            chapterIds: ["ch-07-redirection-and-return"],
          },
          {
            label: "Instructions regarding address change",
            note: "What a customer must do when they change their address, and what the office then does.",
            chapterIds: ["ch-07-redirection-and-return", "ch-29-methods-of-address-certificate-of-posting"],
          },
          {
            label: "Articles addressed to a deceased person",
            note: "Delivery rules when the addressee has died — the nearest-relative rule and the return flow.",
            chapterIds: ["ch-06-posting-and-delivery", "ch-07-redirection-and-return"],
          },
          {
            label: "Liability to detention of certain mails",
            note: "Which mails may be legally detained — unpaid postage, prohibited and suspected articles.",
            chapterIds: ["ch-05-conditions-for-transmission", "ch-32-prohibited-articles-complete-list"],
          },
          {
            label: "Facilities provided by Postman in rural areas",
            note: "What the village postman carries to the doorstep: mail, stamps, forms, small savings and more.",
            chapterIds: ["ch-27-letterbox-beat-village-postman"],
          },
        ],
      },
      {
        label: "Postal Manual Volume VI · Part III",
        count: "10 questions",
        questions: 10,
        source: "Postal Manual Volume VI, Part III — Postmen & Letter Box Attendants",
        items: [
          {
            label: "Head Postman",
            note: "The senior postman who leads the delivery staff, allots the beats and checks their work.",
            chapterIds: ["ch-26-head-postman-postman-book"],
          },
          {
            label: "Knowledge of Postal Business",
            note: "The postal knowledge a postman must carry to serve the public correctly on his beat.",
            chapterIds: ["ch-26-head-postman-postman-book"],
          },
          {
            label: "Supply of forms to be carried out",
            note: "The forms a postman carries with him on the beat so the public does not have to visit the office.",
            chapterIds: ["ch-26-head-postman-postman-book"],
          },
          {
            label: "Sale of stamps",
            note: "Selling postage stamps and postal stationery while on the beat.",
            chapterIds: ["ch-23-postman-duties-delivery"],
          },
          {
            label: "Postman's Book",
            note: "The postman's daily record of every article issued to him for delivery and how each was disposed of.",
            chapterIds: ["ch-26-head-postman-postman-book"],
          },
          {
            label: "Address to be noted on Postal Articles",
            note: "How the address is noted on articles taken out for delivery.",
            chapterIds: ["ch-23-postman-duties-delivery", "ch-29-methods-of-address-certificate-of-posting"],
          },
          {
            label: "Damaged articles to be noticed",
            note: "Noticing and reporting damaged articles before and after delivery, so blame is fixed correctly.",
            chapterIds: ["ch-26-head-postman-postman-book"],
          },
          {
            label: "Receipts for articles issued for delivery",
            note: "Signed receipts for every registered and insured article issued to the postman.",
            chapterIds: ["ch-26-head-postman-postman-book"],
          },
          {
            label: "Book of receipts for intimations and notices delivery",
            note: "The record book of receipts for intimations and notices delivered to addressees.",
            chapterIds: ["ch-26-head-postman-postman-book"],
          },
          {
            label: "Instructions for delivery",
            note: "The official delivery instructions — signatures, timing, route and proof of delivery.",
            chapterIds: ["ch-23-postman-duties-delivery"],
          },
          {
            label: "Realization of postage before delivery",
            note: "Collecting unpaid or short-paid postage before the article is handed over.",
            chapterIds: ["ch-26-head-postman-postman-book"],
          },
          {
            label: "Receipts of addresses for registered articles",
            note: "The addressee's signature that proves a registered article was delivered.",
            chapterIds: ["ch-26-head-postman-postman-book"],
          },
          {
            label: "Delivery to illiterate addressees and Pardanashin women",
            note: "Delivery through a witness who signs for an illiterate addressee, and the special care due to Pardanashin women.",
            chapterIds: ["ch-26-head-postman-postman-book"],
          },
          {
            label: "Delivery of insured articles addressed to minors",
            note: "Insured articles for minors are delivered to the guardian, never to the child.",
            chapterIds: ["ch-26-head-postman-postman-book"],
          },
          {
            label: "Payment of e-Money Orders",
            note: "Paying e-Money Orders on the beat — identity checks, witnesses and receipts.",
            chapterIds: ["ch-26-head-postman-postman-book"],
          },
          {
            label: "e-Money Orders addressed to minors",
            note: "Money orders addressed to minors are paid to the guardian.",
            chapterIds: ["ch-26-head-postman-postman-book"],
          },
          {
            label: "Payment of e-MO and delivery of registered letters to lunatics",
            note: "Payment and registered-delivery rules for addressees of unsound mind — handled with the same special-addressee care.",
            chapterIds: ["ch-26-head-postman-postman-book"],
          },
          {
            label: "Duties of Village Postman",
            note: "The village postman's full day — mail, stamps, forms, savings and government services at the village door.",
            chapterIds: ["ch-27-letterbox-beat-village-postman"],
          },
        ],
      },
      {
        label: "Postal Manual Volume VII",
        count: "10 questions",
        questions: 10,
        source: "Postal Manual Volume VII — Railway Mail Service",
        items: [
          {
            label: "Stamps and Seals",
            note: "The date stamps and seals a mail office uses — their custody, use and care.",
            chapterIds: ["ch-24-mail-guard-responsibilities"],
          },
          {
            label: "Portfolio and its contents",
            note: "The mail guard's portfolio — the wallet of forms, the journal and the documents he carries on the train.",
            chapterIds: ["ch-24-mail-guard-responsibilities"],
          },
          {
            label: "Stationery",
            note: "The forms and stationery supplied to a mail office and its sections for daily work.",
            chapterIds: ["ch-24-mail-guard-responsibilities"],
          },
          {
            label: "Preparation of daily report",
            note: "The report a mail office or section prepares at the close of the day's work.",
            chapterIds: ["ch-24-mail-guard-responsibilities"],
          },
          {
            label: "Mail Abstract",
            note: "The daily summary of bags received and dispatched by a mail office, built from the due-mail and dispatch lists.",
            chapterIds: ["ch-21-rms-operations-mail-transmission"],
          },
          {
            label: "Exchange of Mails",
            note: "How bags are handed over and taken over between offices and sections — always against signatures.",
            chapterIds: ["ch-21-rms-operations-mail-transmission"],
          },
          {
            label: "Cage TB",
            note: "The locked van compartment that carries many bags past every intermediate section, untouched, to the destination.",
            chapterIds: ["ch-34-definitions-dictionary-vol5", "ch-25-mail-bags-transit-network"],
          },
          {
            label: "Disposal of Mails addressed to a section or a mail office",
            note: "How mails addressed to a section or a mail office are disposed of on arrival.",
            chapterIds: ["ch-21-rms-operations-mail-transmission"],
          },
          {
            label: "Closing of transit bags",
            note: "Sealing and closing the transit bags that carry several bags together for one destination.",
            chapterIds: ["ch-25-mail-bags-transit-network"],
          },
          {
            label: "Duties and responsibilities of Mail Guard / Agent",
            note: "The custodian of the mail in transit — his journal, his custody and his legal responsibility.",
            chapterIds: ["ch-24-mail-guard-responsibilities"],
          },
          {
            label: "Final duties before quitting Van or office",
            note: "The final checks before quitting the van or office — bags, seals, journal and handover.",
            chapterIds: ["ch-24-mail-guard-responsibilities"],
          },
          {
            label: "'A' order and 'B' order",
            note: "A orders alter sorting lists; B orders guide duties on every other subject — both issued by the Superintendent RMS.",
            chapterIds: ["ch-34-definitions-dictionary-vol5"],
          },
        ],
      },
    ],
  },
  {
    code: "PAPER_III",
    title: "Knowledge of Local Language",
    audience: "MTS · Postman · Mail Guard",
    duration: "60 minutes",
    marks: "50 marks",
    marksNumeric: 50,
    minutesNumeric: 60,
    groups: [
      {
        label: "General circles",
        source: "Official language-test pattern",
        note: "Every circle except the North-East exception below follows this pattern.",
        items: [
          {
            label: "English to local-language translation — 15 MCQs",
            note: "Fifteen multiple-choice questions of 1 mark each.",
            marks: 15,
          },
          {
            label: "Local-language to English translation — 15 MCQs",
            note: "Fifteen multiple-choice questions of 1 mark each.",
            marks: 15,
          },
          {
            label: "Letter writing in local language (40-50 words)",
            note: "One question attempted out of three options.",
            marks: 10,
          },
          {
            label: "Paragraph / short essay in local language",
            note: "One question attempted out of three options.",
            marks: 10,
          },
        ],
      },
      {
        label: "North-East circle exception",
        source: "Official language-test pattern",
        note: "Applies to postal / RMS divisions covering Arunachal Pradesh, Nagaland and Meghalaya of the North-East Circle.",
        items: [
          {
            label: "English comprehension",
            note: "Multiple-choice questions — 10 questions of 2 marks each.",
            marks: 20,
          },
          {
            label: "Letter writing in English",
            note: "One question attempted out of three options.",
            marks: 15,
          },
          {
            label: "Paragraph / short essay in local language",
            note: "One question attempted out of three options.",
            marks: 15,
          },
        ],
      },
    ],
  },
  {
    code: "PAPER_IV",
    title: "Data Entry Skill Test",
    audience: "Postman · Mail Guard only",
    duration: "15 minutes",
    marks: "25 marks",
    marksNumeric: 25,
    minutesNumeric: 15,
    skillTest: { target: 600, low: 570, high: 630 },
    groups: [
      {
        label: "Skill test",
        source: "Official skill-test requirement",
        items: [
          {
            label: "Computer data entry for 15 minutes",
            note: "600 key depressions, plus or minus 5 percent — that is, at least 570 and not more than 630 key depressions in 15 minutes.",
          },
        ],
      },
    ],
  },
];

/** Total topic rows listed across the whole MTS / PM / MG syllabus sheet. */
export function syllabusTopicCount(papers: SyllabusPaper[]): number {
  return papers.reduce((sum, paper) => sum + paper.groups.reduce((gsum, g) => gsum + g.items.length, 0), 0);
}


// ============================================================================
// EXAM TRACKS — study pages arranged exam-wise
// ============================================================================

/**
 * Every study page in the library belongs to an exam track. The first track
 * (MTS / Postman / Mail Guard) is complete and fully built. The PA/SA track's
 * chapter series is being added gradually — its bookIds stay empty and nothing
 * from another exam's shelf is shown inside it — while its Syllabus sheet
 * already carries the standing official LDCE syllabus word-for-word, every
 * topic with a study note and a YouTube class, plus the standing pattern
 * facts (no language paper, merit rules, DEST band, qualifying marks).
 */

export type ExamTrackId = "mts-pm-mg" | "pa-sa";

/**
 * The standing pattern facts of the PA/SA LDCE — taken from the Directorate
 * letters that fix the pattern, not from any single cycle's notification, so
 * they stay true for the coming cycles: no language paper, merit from Paper I
 * alone, the qualifying DEST band and the category-wise qualifying marks.
 */
export interface PaSaPatternFacts {
  /** No-language-paper note (Paper II removed in 2024). */
  noLanguagePaper: string;
  /** Qualifying marks for Paper I by category. */
  qualifyingPaper1: { category: string; marks: string }[];
  /** Qualifying marks for the DEST by category. */
  qualifyingDest: { category: string; marks: string }[];
  /** How selection works. */
  selectionNotes: string[];
  /** The official sources of the standing syllabus. */
  sources: string[];
}

export interface ExamTrack {
  id: ExamTrackId;
  shortLabel: string;
  title: string;
  status: "active" | "coming-soon";
  tagline: string;
  description: string;
  /** Books of this track, in shelf order */
  bookIds: string[];
  /** Papers of this exam's official pattern */
  papers: SyllabusPaper[];
  /** PYQ exam codes served by this track */
  pyqExamCodes: string[];
  /** The standing pattern facts, when the track has them (PA/SA LDCE). */
  pattern?: PaSaPatternFacts;
}

/**
 * The standing PA/SA LDCE pattern facts — from the Directorate letters that
 * fix the pattern (10-05-2019 pattern as amended, 19-12-2022 DEST parameters,
 * 29-05-2024 Paper II removal), not from any single cycle's notification, so
 * they stay valid for the coming cycles.
 */
const paSaPatternFacts: PaSaPatternFacts = {
  noLanguagePaper:
    "There is no language paper — Paper II was removed by the Directorate vide letter No. 17-08/2018-SPN-I dated 29-05-2024. Every PA/SA LDCE since then is Paper I plus the qualifying DEST only.",
  qualifyingPaper1: [
    { category: "SC / ST", marks: "33% in each paper" },
    { category: "OBC", marks: "37% in each paper" },
    { category: "EWS", marks: "35% in each paper" },
    { category: "PwBD", marks: "33% in each paper (except DEST)" },
    { category: "Others", marks: "40% in each paper" },
  ],
  qualifyingDest: [
    { category: "Gen / OBC / EWS", marks: "75%" },
    { category: "SC / ST / PwBD (if not exempted)", marks: "60%" },
  ],
  selectionNotes: [
    "Merit is drawn only on Paper I marks — the DEST is qualifying, and its marks are never added to the merit list.",
    "Candidates shortlisted for the DEST: three times the number of notified vacancies.",
    "Paper I and the DEST must each be qualified separately for final selection.",
    "The DEST is conducted subsequently after the written examination — not on the same day.",
  ],
  sources: [
    "Directorate letter 17-08/2018-SPB-I dated 10-05-2019 — Annexure C pattern and syllabus, as amended (the standing PA/SA LDCE syllabus)",
    "Directorate letter 17-08/2018-SPN-I dated 19-12-2022 — DEST parameters (1000 key depressions)",
    "Directorate letter 17-08/2018-SPN-I dated 29-05-2024 — Paper II removed",
    "India Post website — Products and Services (the named reference of the syllabus)",
  ],
};

/**
 * The official PA/SA LDCE pattern — copied from Annexure C of the Directorate
 * letter 17-08/2018-SPB-I dated 10-05-2019 as amended: Paper I (100 marks in
 * 2 parts, 120 minutes, 100 multiple-choice questions) plus the qualifying
 * DEST. Every topic row is word-for-word from the official table, and each
 * topic carries a full study note plus a YouTube query for its class.
 */
const paSaPapers: SyllabusPaper[] = [
  {
    code: "PAPER_I",
    title: "Postal Knowledge, IT, Arithmetic & Reasoning",
    audience: "PA · SA — the competitive paper (merit)",
    duration: "120 minutes",
    marks: "100 marks · 100 questions · 2 parts",
    marksNumeric: 100,
    minutesNumeric: 120,
    questionsNumeric: 100,
    parts: [
      {
        label: "Part A — Postal Knowledge",
        headline: "50 marks · 50 questions of 1 mark each",
        plain:
          "The postal world plus IT: the Post Office Guide Parts I and II, IT basics and the modernisation project, the Products and Services portfolio, Postal Manual Volume VI with the updated SB Orders, and Postal Manual Volume VII with the Foreign Post Manual.",
        marks: 50,
        questions: 50,
      },
      {
        label: "Part B — Arithmetic, Awareness & Reasoning",
        headline: "50 marks · 50 questions of 1 mark each",
        plain:
          "10 questions of general awareness, 20 questions of basic arithmetic and 20 questions of reasoning and analytical ability — one mark each, no postal manual teaches these, so they are practised separately.",
        marks: 50,
        questions: 50,
      },
    ],
    groups: [
      {
        label: "Post Office Guide Part I",
        count: "10 questions",
        questions: 10,
        source: "Post Office Guide Part I",
        items: [
          {
            label: "Post Office Guide Part I (except Telegraphic Money Order)",
            note: "Guide Part I is the rulebook of domestic post: how the Post Office is organised, its hours of business, the conditions of posting, registration, insurance, VPP, parcels and the prepaid and concessional stamping rules. The examiner asks straight rule questions from it — limits, fees, liability and prohibited articles. Study it as the domestic mail constitution; only the Telegraphic Money Order portion is outside the syllabus.",
            videoQuery: "Post Office Guide Part 1 postal exam class",
          },
        ],
      },
      {
        label: "Post Office Guide Part II",
        count: "10 questions",
        questions: 10,
        source: "Post Office Guide Part II",
        items: [
          {
            label: "Post Office Guide Part II (except British and Irish Postal Orders)",
            note: "Guide Part II governs the foreign side: international mail arrangements, the categories and rates for letters, postcards, printed papers, small packets and parcels to foreign countries, and the documentation for exchanges. The British and Irish Postal Orders portion alone is excluded. Expect questions on what may go abroad, how it is charged and the restrictions that apply.",
            videoQuery: "Post Office Guide Part 2 foreign post postal exam",
          },
        ],
      },
      {
        label: "Basic terminologies related to IT & Modernisation project",
        count: "10 questions",
        questions: 10,
        source: "Information technology — one official row, the two areas share the questions",
        note: "One official row of the syllabus — the two areas together carry the 10 questions.",
        items: [
          {
            label: "Basic terminologies related to IT",
            note: "The everyday vocabulary of computing — hardware (CPU, memory, input and output devices), software (system and application), operating systems, networks (LAN, WAN), the internet, email, browsers and common file formats. Post offices run on computerised systems such as the Core Banking Solution, so these words appear everywhere in postal work. Learn each term with a one-line meaning and an example.",
            videoQuery: "basic computer terminology for postal exams",
          },
          {
            label: "Modernisation project of Department of Posts",
            note: "India Post's IT modernisation — the shift from paper registers to the Core Banking Solution for savings accounts, handheld devices for Gramin Dak Sevaks, e-post and internet banking, and the integrated mail and insurance systems. Know the aims: any-counter service, real-time accounts and doorstep digital payments. Questions check what each project does, not deep technical detail.",
            videoQuery: "India Post IT modernisation project",
          },
        ],
      },
      {
        label: "Products and Services",
        count: "10 questions",
        questions: 10,
        source: "India Post website",
        items: [
          {
            label: "Products and Services: Mails, Banking & Remittances, Insurance, Stamps and Business (Reference: India Post Website)",
            note: "The full India Post portfolio exactly as the website presents it: mail services (letter, parcel, speed post, business mail), banking (savings schemes, recurring and time deposits, PPF, Sukanya Samriddhi), remittances (money order, IMT, international transfers), insurance (PLI and RPLI), stamps and philately, and business solutions (business parcel, direct post, media post). The official website is the named reference — study its Products and Services pages section by section.",
            videoQuery: "India Post products and services full list",
          },
        ],
      },
      {
        label: "Postal Manual Volume VI & updated SB Orders",
        count: "5 questions",
        questions: 5,
        source: "Postal Manual Volume VI · Savings Bank Orders of the Directorate",
        items: [
          {
            label: "Postal Manual Volume VI – Part I",
            note: "Volume VI Part I is the savings-bank rulebook: the kinds of accounts, who may open them, deposits and withdrawals, interest calculation and the transfer of accounts between offices. Every savings-counter question in the exam traces back to these rules, so learn the limits and conditions by heart.",
            videoQuery: "Postal Manual Volume 6 savings bank postal exam",
          },
          {
            label: "Postal Manual Volume VI – Part III (chapter I and II)",
            note: "Only chapters I and II of Part III are in the syllabus — the delivery side of savings work: how savings-bank instruments are delivered, the duties of delivering staff and the records they keep. Study the two chapters as a delivery manual; the rest of the volume is not asked.",
            videoQuery: "Postal Manual Volume 6 Part 3 postal exam",
          },
          {
            label: "Updated SB Orders issued by Directorate till 31st December of the preceding year in which exam is being conducted",
            note: "SB Orders are the standing instructions that keep the savings-bank rules current — new schemes, rate revisions, KYC changes and operational clarifications. The exam asks for the orders issued up to 31 December of the year before the exam year. Read the newest orders first: they carry the freshest rates and rule changes.",
            videoQuery: "SB orders India Post savings bank",
          },
        ],
      },
      {
        label: "Postal Manual Volume VII & Foreign Post Manual",
        count: "5 questions",
        questions: 5,
        source: "Postal Manual Volume VII · Foreign Post Manual",
        items: [
          {
            label: "Postal Manual Volume VII",
            note: "Volume VII is the Railway Mail Service manual — how mail is sorted, exchanged and carried by train: sorting cases, mail guards, bags and their labels, due mails and the special arrangements of the mail network. Visualise the journey of a letter through the RMS and the rules fall into place.",
            videoQuery: "Postal Manual Volume 7 RMS railway mail service",
          },
          {
            label: "Foreign Post Manual",
            note: "The Foreign Post Manual governs international mail inside India — the foreign post offices, exchange offices, customs examination, dispatch and receipt of foreign mails and the accounting with foreign administrations. It explains what happens between a letter posted in India and its flight abroad.",
            videoQuery: "Foreign Post Manual India Post",
          },
        ],
      },
      {
        label: "General Awareness / Knowledge",
        count: "10 questions",
        questions: 10,
        source: "Syllabus — general studies",
        note: "The syllabus specifies two questions from each topic.",
        items: [
          {
            label: "Indian Geography",
            note: "States and capitals, rivers and their basins, mountain ranges, coastal plains, neighbouring countries and important locations — the map of India as every exam expects it. Two questions come from this topic, usually direct facts, so a single well-revised map list covers them.",
            videoQuery: "Indian geography for competitive exams",
          },
          {
            label: "Civics",
            note: "The Constitution's key features — fundamental rights and duties, the Union and State government structure, Parliament, the judiciary and citizenship. Keep the important Articles and the landmark amendments at your fingertips; two questions test exactly this range.",
            videoQuery: "Indian civics polity for competitive exams",
          },
          {
            label: "General knowledge",
            note: "Current national and international affairs, important days, awards, sports, books and famous personalities — the everyday facts a well-read candidate absorbs from the news. Two questions with a wide range: steady reading is the only strategy.",
            videoQuery: "general knowledge for competitive exams",
          },
          {
            label: "Indian culture & freedom struggle",
            note: "The major movements — 1857, the moderate and extremist phases, non-cooperation, civil disobedience and Quit India — with their leaders, dates and outcomes, plus India's cultural heritage in dance, music, art and festivals. Two questions reward a clean timeline and a few cultural milestones.",
            videoQuery: "Indian freedom struggle culture for exams",
          },
          {
            label: "Ethics and morale study",
            note: "Right conduct in public service — honesty, integrity, impartiality, responsibility and respect for the citizen. A postal employee handles money and mail daily, so the questions come as situations: what is the correct, honest action? Judge every option against the citizen's trust.",
            videoQuery: "ethics integrity public service exam",
          },
        ],
      },
      {
        label: "Basic Arithmetic",
        count: "20 questions",
        questions: 20,
        source: "Syllabus — mathematics",
        note: "The syllabus specifies two to three questions from each topic.",
        items: [
          {
            label: "BODMAS: brackets, orders, division, multiplication, addition and subtraction",
            note: "The exact order of solving any sum: Brackets first, Orders (powers and roots) next, then Division, Multiplication, Addition and Subtraction. Every simplification question is BODMAS in disguise; drill mixed-operation sums daily until the order is instinct.",
            videoQuery: "BODMAS simplification tricks",
          },
          {
            label: "Percentage",
            note: "Parts per hundred — converting fractions and decimals to percentages, increase and decrease, and successive changes. Percentage feeds profit-and-loss, interest and data interpretation, so accuracy here lifts the whole arithmetic section.",
            videoQuery: "percentage short tricks",
          },
          {
            label: "Profit and loss",
            note: "Cost price, selling price, profit percent and loss percent — the shopkeeper arithmetic of buying and selling, including discounts and marked prices. Learn the two core relations cold: profit or loss percent is always calculated on the cost price.",
            videoQuery: "profit and loss short tricks",
          },
          {
            label: "Simple interest",
            note: "Interest = Principal x Rate x Time divided by 100 — the plain interest formula with no compounding. Questions give any three of the four quantities and ask for the fourth, so practise rearranging the formula in every direction.",
            videoQuery: "simple interest short tricks",
          },
          {
            label: "Average",
            note: "The equal-share value of a group — total divided by count — including combined groups, missing values and speed averages. Watch the classic traps: averaging averages, and adding a new member that shifts the mean.",
            videoQuery: "average short tricks",
          },
          {
            label: "Time and work",
            note: "How long a job takes when people work together — the unit-rate method (one day's work per person) solves every variant, including pipes filling and emptying tanks. If A finishes in a days, A does 1/a of the work per day; add the rates when they work together.",
            videoQuery: "time and work short tricks",
          },
          {
            label: "Time and distance",
            note: "Speed = Distance / Time — uniform motion, trains crossing poles and platforms, boats with and against the stream, and average speed over a journey. Draw the motion as a simple line and the relation becomes visible.",
            videoQuery: "time speed distance trains short tricks",
          },
          {
            label: "Unitary method",
            note: "Find the value of one unit first, then scale to many — the method behind direct and inverse proportion questions. It also powers time-and-work and time-and-distance sums, so master it before the shortcuts.",
            videoQuery: "unitary method short tricks",
          },
        ],
      },
      {
        label: "Reasoning and Analytical Ability",
        count: "20 questions",
        questions: 20,
        source: "Syllabus — reasoning",
        items: [
          {
            label: "Reasoning and Analytical Ability (Non Verbal / Pictorial)",
            note: "Picture-based reasoning — series of figures, analogy of shapes, mirror and water images, paper folding and cutting, embedded figures and pattern completion. No words are involved; practise daily with timed sets until the transformations become recognisable at a glance. This single official row carries 20 of the 100 questions — the biggest block in Part B.",
            videoQuery: "non verbal reasoning pictorial series tricks",
          },
        ],
      },
    ],
  },
  {
    code: "PAPER_III",
    title: "Data Entry Skill Test (DEST)",
    audience: "PA · SA — qualifying only",
    duration: "15 minutes",
    marks: "25 marks · qualifying",
    marksNumeric: 25,
    minutesNumeric: 15,
    skillTest: { target: 1000, low: 950, high: 1050 },
    groups: [
      {
        label: "Skill test",
        source: "Directorate letter 17-08/2018-SPN-I dated 19-12-2022",
        items: [
          {
            label: "Computer data entry for 15 minutes — 1000 key depressions",
            note: "1000 key depressions plus or minus 5 percent — at least 950 and not more than 1050 key depressions in 15 minutes on the computer. Qualifying marks: 75 percent for Gen / OBC / EWS and 60 percent for SC / ST / PwBD.",
            videoQuery: "data entry typing speed test 15 minutes practice",
          },
        ],
      },
    ],
  },
];

export const examTracks: ExamTrack[] = [
  {
    id: "mts-pm-mg",
    shortLabel: "MTS · Postman · Mail Guard",
    title: "MTS / Postman / Mail Guard",
    status: "active",
    tagline: "Complete — the whole library is arranged for this exam",
    description:
      "The full recruitment track: Paper I (postal knowledge, general awareness and arithmetic), Paper II (postal operations for Postman and Mail Guard), Paper III (local language) and Paper IV (data-entry skill test). Every book, key rule and PYQ in the library today serves this exam.",
    bookIds: academyBooks.map((book) => book.id),
    papers: examPapers,
    pyqExamCodes: ["MTS", "POSTMAN_MG"],
  },
  {
    id: "pa-sa",
    shortLabel: "PA · SA",
    title: "Postal Assistant / Sorting Assistant",
    status: "coming-soon",
    tagline: "Official syllabus with notes and YouTube classes — series being added gradually",
    description:
      "The PA/SA LDCE track: one competitive Paper I of 100 questions in 120 minutes (Part A postal knowledge with IT, Part B arithmetic, awareness and reasoning) plus the qualifying data-entry skill test — no language paper since 2024. The complete official syllabus is in the Syllabus sheet, every topic carrying a study note and a YouTube class to watch. The dedicated chapter series and PYQ sets are being added gradually; nothing from the MTS · Postman · Mail Guard shelf is shown inside this track.",
    bookIds: [],
    papers: paSaPapers,
    pyqExamCodes: ["PA", "SA"],
    pattern: paSaPatternFacts,
  },
];

/** Resolve a track id safely (falls back to the first track). */
export function getExamTrack(id: string | null | undefined): ExamTrack {
  return examTracks.find((track) => track.id === id) ?? examTracks[0];
}

// ============================================================================
// PAPER-WISE STUDY MATERIALS — what belongs to which part of the exam
// ============================================================================

/**
 * Every chapter carries the exam paper it primarily teaches (chapter.paper,
 * e.g. "Paper I"). The official MTS/PM/MG Paper II syllabus additionally
 * lists PO Guide delivery topics — delivery of mails, refusal of articles,
 * payment of e-Money Orders and redirection — which the Guide chapters
 * below teach under Paper I. They are cross-referenced so each paper's
 * study list matches the official syllabus exactly.
 */
export const CHAPTER_CROSS_REFERENCES: Record<string, string> = {
  "ch-06-posting-and-delivery": "Paper II",
  "ch-07-redirection-and-return": "Paper II",
  "ch-10-money-order-service": "Paper II",
};

/** "PAPER_II" → "Paper II" (matches the chapter.paper tagging). */
export function paperLabel(code: string): string {
  return code.replace("_", " ").replace("PAPER", "Paper");
}

export interface PaperChapterGroup {
  /** The manual these chapters come from. */
  book: AcademyBook;
  /** Chapters of this manual that serve the paper, in book order. */
  chapters: AcademyChapter[];
  /** True when the chapters primarily serve another paper but the official
   *  syllabus of this exam also asks them here (e.g. PO Guide delivery
   *  topics inside Paper II). */
  crossReferenced?: boolean;
}

function trackBooksOf(track: ExamTrack): AcademyBook[] {
  return track.bookIds
    .map((id) => academyBooks.find((candidate) => candidate.id === id))
    .filter((candidate): candidate is AcademyBook => Boolean(candidate));
}

/**
 * The study-material chapter groups of one paper of an exam track —
 * chapters grouped by their manual, in shelf order. A track with no books
 * (PA/SA until its series is authored) returns no groups at all, so no
 * other exam's chapters ever appear inside it.
 */
export function paperStudyGroups(track: ExamTrack, paper: SyllabusPaper): PaperChapterGroup[] {
  const books = trackBooksOf(track);
  const singlePaperTrack = track.papers.length === 1;
  const groups: PaperChapterGroup[] = [];
  for (const book of books) {
    const primary = singlePaperTrack
      ? book.chapters
      : book.chapters.filter((chapter) => chapter.paper === paperLabel(paper.code));
    if (primary.length > 0) {
      groups.push({ book, chapters: primary });
      continue;
    }
    // No chapter of this book is tagged for the paper — but the official
    // syllabus may cross-reference chapters taught under the other paper.
    if (!singlePaperTrack && paper.code === "PAPER_II") {
      const crossed = book.chapters.filter((chapter) => CHAPTER_CROSS_REFERENCES[chapter.id] === "Paper II");
      if (crossed.length > 0) groups.push({ book, chapters: crossed, crossReferenced: true });
    }
  }
  return groups;
}

/** The other paper a chapter is also asked in, if any (e.g. "Paper II"). */
export function alsoAskedIn(chapterId: string): string | null {
  return CHAPTER_CROSS_REFERENCES[chapterId] ?? null;
}

/** The track whose shelf actually owns this chapter's book — deep links and
 *  cross-track opens resolve to the owner so a chapter is never displayed
 *  under a track that does not carry it (the PA/SA track owns nothing). */
export function owningTrackOf(bookId: string): ExamTrack | null {
  return examTracks.find((track) => track.bookIds.includes(bookId)) ?? null;
}

/** Prev/next navigation scoped to an exam track's books, so reading never
 *  drifts into another exam's material (e.g. the PA/SA track stops at its
 *  own last chapter instead of rolling into the Postmen manual). */
function trackChapterChain(track: ExamTrack): { book: AcademyBook; chapter: AcademyChapter }[] {
  return trackBooksOf(track).flatMap((book) => book.chapters.map((chapter) => ({ book, chapter })));
}

export function nextChapterInTrack(
  track: ExamTrack,
  chapterId: string
): { book: AcademyBook; chapter: AcademyChapter } | null {
  const chain = trackChapterChain(track);
  const index = chain.findIndex((entry) => entry.chapter.id === chapterId);
  return index >= 0 && index < chain.length - 1 ? chain[index + 1] : null;
}

export function previousChapterInTrack(
  track: ExamTrack,
  chapterId: string
): { book: AcademyBook; chapter: AcademyChapter } | null {
  const chain = trackChapterChain(track);
  const index = chain.findIndex((entry) => entry.chapter.id === chapterId);
  return index > 0 ? chain[index - 1] : null;
}
