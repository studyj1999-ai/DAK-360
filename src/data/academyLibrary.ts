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
// EXAM PATTERN — static syllabus sheet (MTS / Postman / Mail Guard)
// ============================================================================

export interface SyllabusGroup {
  label: string;
  count?: string;
  items: string[];
}

export interface SyllabusPaper {
  code: string;
  title: string;
  audience: string;
  duration: string;
  marks: string;
  groups: SyllabusGroup[];
}

export const examPapers: SyllabusPaper[] = [
  {
    code: "PAPER_I",
    title: "Basic Postal Knowledge & General Awareness",
    audience: "MTS · Postman · Mail Guard",
    duration: "60 minutes",
    marks: "100 marks · 50 questions",
    groups: [
      {
        label: "Post Office Guide Part I",
        count: "23 questions",
        items: [
          "Organisation of the Department & Types of Post Offices",
          "Business Hours",
          "Payment of postage, stamps and stationery",
          "Packing, sealing, posting; affixing postage stamps",
          "Methods of address; post boxes and post bags",
          "Duties of Letter Box peon; official postal articles",
          "Prohibited postal articles",
          "Products & Services: Mails, Banking & Remittances, Insurance, Stamps, Business",
        ],
      },
      { label: "Postal Manual Volume V", count: "7 questions", items: ["Definitions (Rules 1-57)"] },
      {
        label: "General Awareness",
        count: "10 questions",
        items: [
          "Indian Geography · Civics · General knowledge",
          "Indian culture & freedom struggle · Ethics",
        ],
      },
      {
        label: "Basic Arithmetic",
        count: "10 questions",
        items: [
          "BODMAS · Percentage · Profit & loss",
          "Simple interest · Average · Time & work · Time & distance · Unitary method",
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
    groups: [
      {
        label: "Post Office Guide Part I",
        count: "5 questions",
        items: [
          "Delivery of mails · Refusal of article",
          "Payment of e-Money Order · Redirection",
          "Instructions regarding address change",
          "Articles addressed to deceased persons",
          "Liability to detention of certain mails",
          "Facilities provided by postmen in rural areas",
        ],
      },
      {
        label: "Postal Manual Volume VI · Part III",
        count: "10 questions",
        items: [
          "Head Postman · Knowledge of Postal Business",
          "Supply of forms · Sale of stamps",
          "Postman's Book · Address on postal articles",
          "Damaged articles · Receipts for delivery",
          "Instructions for delivery · Realisation of postage",
          "Delivery to special addressees · Payment of e-Money Orders",
          "Duties of Village Postman",
        ],
      },
      {
        label: "Postal Manual Volume VII",
        count: "10 questions",
        items: [
          "Stamps and seals · Portfolio and contents · Stationery",
          "Daily report · Mail Abstract",
          "Exchange of mails · Cage TB · Disposal of mails",
          "Closing transit bags · Mail Guard / Agent duties",
          "Final duties · A order and B order",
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
    groups: [
      {
        label: "General circles",
        items: [
          "English to local-language translation — 15 MCQs",
          "Local-language to English translation — 15 MCQs",
          "Letter writing in local language (40-50 words)",
          "Paragraph / short essay in local language",
        ],
      },
      {
        label: "North-East circle exception",
        items: ["Arunachal Pradesh, Nagaland, Meghalaya: English comprehension, letter writing and essay"],
      },
    ],
  },
  {
    code: "PAPER_IV",
    title: "Data Entry Skill Test",
    audience: "Postman · Mail Guard only",
    duration: "15 minutes",
    marks: "25 marks",
    groups: [
      { label: "Skill test", items: ["Computer data entry for 15 minutes", "600 key depressions (±5%)"] },
    ],
  },
];

// ============================================================================
// EXAM TRACKS — study pages arranged exam-wise
// ============================================================================

/**
 * Every study page in the library belongs to an exam track. The first track
 * (MTS / Postman / Mail Guard) is complete and fully built. The PA/SA track
 * carries NO study materials yet — its bookIds stay empty and nothing from
 * another exam's shelf is shown inside it; the track exists only to show
 * the researched paper pattern and an honest "materials not added yet"
 * state until the dedicated PA/SA series is authored.
 */

export type ExamTrackId = "mts-pm-mg" | "pa-sa";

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
}

/** The PA/SA single-paper pattern (2025 circle notifications). */
const paSaPapers: SyllabusPaper[] = [
  {
    code: "PAPER_I",
    title: "Postal Knowledge, Arithmetic & General Awareness",
    audience: "PA · SA — single paper",
    duration: "120 minutes",
    marks: "100 marks · 100 questions · −0.25 per wrong answer",
    groups: [
      {
        label: "Part A — Postal Knowledge",
        count: "50 questions",
        items: [
          "Post Office Guide Part I — all clauses",
          "Postal Manual Vol V — definitions",
          "Postal Manual Vol VI Part III — delivery & postman duties",
          "Postal Manual Vol VII — RMS rules",
          "POSB schemes & remittances · PLI / RPLI · Philately",
          "IT Modernization 2.0",
        ],
      },
      {
        label: "Part B — Arithmetic",
        count: "25 questions",
        items: [
          "Profit & loss · Simple & compound interest",
          "Time & work · Time & distance · Average",
          "Percentage · Ratio & proportion · BODMAS",
        ],
      },
      {
        label: "Part C — General Awareness",
        count: "25 questions",
        items: [
          "Indian Constitution & polity · Freedom struggle",
          "Indian geography · General science",
          "Current affairs (last 6 months)",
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
    tagline: "Coming next — study materials not added yet",
    description:
      "The PA/SA recruitment track: a single 120-minute paper of 100 questions — postal knowledge, arithmetic and general awareness. The dedicated PA/SA chapter series, PYQ sets and typing-test guidance have not been added yet; nothing from the MTS · Postman · Mail Guard shelf is shown inside this track. Study that complete track in the meantime.",
    bookIds: [],
    papers: paSaPapers,
    pyqExamCodes: ["PA", "SA"],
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
