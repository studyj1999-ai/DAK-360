/**
 * MTS / Postman / Mail Guard — the Academy arranged EXACTLY as the official
 * syllabus: same topic names, same order, one chapter per topic.
 *
 *   Paper I  · PO Guide Part I (a)–(k) · Postal Manual Vol V (a) Definitions
 *              Topic (k) carries the product chapters (mail products, POSB
 *              schemes, money remittance, insurance, tariff) as its parts.
 *   Paper II · PO Guide Part I (a)–(h) · Vol VI Part III (a)–(r)
 *              · Vol VII (a)–(l)
 *
 * Nothing is rewritten here: every topic chapter is assembled from the
 * structured sections (or single blocks) of the source chapters in
 * academySections/, so each piece of content appears in exactly one topic.
 * The source chapter's classic study pages (diagram board, official
 * extracts, rules, PYQs, memory aids) are attached to ONE topic chapter
 * only (`classicTail`), so nothing repeats across topics.
 */
import {
  academyChapters,
  type AcademyChapter,
  type ChapterBrief,
  type ChapterSection,
  type ChapterSectionBlock,
} from "./academyChapters";

type Pick =
  /** Whole section [chapter, sectionIndex] */
  | { from: string; s: number; heading?: string }
  /** Selected blocks of a section */
  | { from: string; s: number; b: number[]; heading?: string }
  /** New section written for this topic */
  | { section: ChapterSection };

interface TopicSpec {
  id: string;
  letter: string;
  title: string;
  paper: "Paper I" | "Paper II";
  subject: string;
  examCode: AcademyChapter["examCode"];
  /** Source chapter whose packs / legacy text this topic inherits. */
  source: string;
  picks: Pick[];
  /** Attach the source chapter's classic study pages here. */
  classicTail?: boolean;
  /** Further source chapters whose classic study pages close this topic. */
  extraTails?: string[];
  /** Brief for the opening page; defaults to the source chapter's brief. */
  brief?: ChapterBrief;
}

const SRC: Record<string, AcademyChapter> = Object.fromEntries(academyChapters.map((c) => [c.id, c]));
const short = (id: string) => academyChapters.find((c) => c.id.startsWith(id))!.id;

/** Strip a leading "3. " number from a source heading. */
const clean = (h: string) => h.replace(/^\d+\.\s*/, "");

function resolvePick(pick: Pick): ChapterSection {
  if ("section" in pick) return pick.section;
  const chapter = SRC[short(pick.from)];
  const section = chapter.sections?.[pick.s];
  if (!section) throw new Error(`Syllabus map: ${pick.from} has no section ${pick.s}`);
  const blocks: ChapterSectionBlock[] =
    "b" in pick ? pick.b.map((i) => section.blocks[i]).filter(Boolean) : section.blocks;
  return {
    heading: pick.heading ?? clean(section.heading),
    source: section.source,
    blocks,
    packChapterId: chapter.id,
  };
}

function numbered(sections: ChapterSection[]): ChapterSection[] {
  return sections.map((s, i) => ({ ...s, heading: `${i + 1}. ${s.heading}` }));
}

/**
 * Keep the syllabus composer deterministic when several source chapters
 * contribute the same classic study item.  Manual chapters often repeat a
 * rule or PYQ as context; the single-layer reader should show that item once
 * while retaining its first syllabus placement.
 */
function uniqueBy<T>(items: T[], keyOf: (item: T) => string): T[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = keyOf(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Remove only exact repeated teaching blocks inside one composed chapter. */
function blockIdentity(block: ChapterSectionBlock): string {
  const clean = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(clean);
    if (value && typeof value === "object") {
      return Object.fromEntries(
        Object.entries(value as Record<string, unknown>)
          .filter(([key]) => !["source", "origin", "credit", "creditUrl"].includes(key))
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([key, nested]) => [key, clean(nested)]),
      );
    }
    return value;
  };
  return JSON.stringify(clean(block));
}

function deduplicateSectionBlocks(sections: ChapterSection[]): ChapterSection[] {
  const seen = new Set<string>();
  return sections.map((section) => ({
    ...section,
    blocks: section.blocks.filter((block) => {
      const key = blockIdentity(block);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }),
  }));
}

function studyItemKey(item: unknown): string {
  if (item && typeof item === "object") {
    const record = item as Record<string, unknown>;
    if (typeof record.id === "string" && record.id) return `id:${record.id}`;
    if (typeof record.question === "string" && record.question) return `question:${record.question}`;
    if (typeof record.ruleNumber === "string" && record.ruleNumber) {
      return `rule:${record.ruleNumber}|${record.source ?? ""}|${record.ruleText ?? record.text ?? ""}`;
    }
    if (typeof record.title === "string" && record.title) {
      return `title:${record.title}|${record.source ?? ""}|${record.text ?? record.body ?? ""}`;
    }
    if (typeof record.text === "string" && record.text) return `text:${record.text}`;
  }
  return JSON.stringify(item);
}

function build(spec: TopicSpec, index: number): AcademyChapter {
  const base = SRC[short(spec.source)];
  const sections = deduplicateSectionBlocks(numbered(spec.picks.map(resolvePick)));
  const tails = [...(spec.classicTail ? [base.id] : []), ...(spec.extraTails ?? []).map(short)].filter(
    (id, tailIndex, all) => all.indexOf(id) === tailIndex,
  );
  const tailChapters = tails.map((id) => SRC[id]);
  const brief = spec.brief ?? base.brief;
  const fromTails = <T,>(get: (c: AcademyChapter) => T[] | undefined): T[] =>
    uniqueBy(tailChapters.flatMap((c) => get(c) ?? []), studyItemKey);
  return {
    ...base,
    id: spec.id,
    examCode: spec.examCode,
    paper: spec.paper,
    subject: spec.subject,
    syllabusTopic: spec.title,
    syllabusLetter: spec.letter,
    chapterNumber: index + 1,
    beginnerExplanation: brief?.lead ?? base.beginnerExplanation,
    whyThisTopicExists: brief?.why ?? base.whyThisTopicExists,
    realPostalExample: brief?.example ?? base.realPostalExample,
    detailedExplanation: spec.classicTail
      ? base.detailedExplanation
      : sections
          .flatMap((s) => s.blocks)
          .map((b) => ("text" in b ? (b as { text: string }).text : "body" in b ? (b as { body: string[] }).body.join(" ") : ""))
          .filter(Boolean)
          .join("\n\n"),
    sections,
    brief,
    contentSourceId: base.id,
    tailSources: tails,
    importantRules: fromTails((c) => c.importantRules),
    vol5Definitions: spec.classicTail ? base.vol5Definitions : undefined,
    examFocus: fromTails((c) => c.examFocus),
    pyqs: fromTails((c) => c.pyqs),
    memoryTricks: fromTails((c) => c.memoryTricks),
    oneMinuteRevision: uniqueBy(
      tailChapters.map((c) => c.oneMinuteRevision).filter(Boolean),
      (text) => text,
    ).join(" "),
  };
}

/* ═════════════════════════ New syllabus sections ═════════════════════════
 * Topics the earlier chapters never taught on their own. Text is quoted
 * from PO Guide Part I (1985), the Post Office Regulations, 2024 and
 * Postal Manual Vol VI Part III (2021 revision, CEPT copy).            */

const refusalSection: ChapterSection = {
  heading: "Refusal today — regulation 62",
  source: "Post Office Regulations, 2024, regulations 62–63",
  blocks: [
    {
      kind: "quote",
      label: "Regulation 62 — Refusal of items",
      text: "(1) The addressee of an item shall not be bound to pay the amount due on it to the post office, if he does not want to take delivery of it and in such case, the word \u201cRefused\u201d shall be written by the Postman across the cover. (2) Unclaimed and refused items shall be returned, at once, direct to the offices of posting for delivery to the sender and if the sender of such items so returned to the office of posting cannot be found, the items shall then be sent to the Returned Letter Office. (3) In respect of international item, such item shall be returned to the foreign post office for further disposal.",
      decode: "Refusing is always allowed and costs the addressee nothing. The postman writes 'Refused' across the cover; the item goes straight back to the office of posting, and only if the sender can't be found there does it go to the Returned Letter Office. A foreign item goes back to the foreign post office.",
      source: "Post Office Regulations, 2024, regulation 62",
    },
    {
      kind: "quote",
      label: "Regulation 63 — Obligation to pay sum charged",
      text: "When a person takes delivery of an item on which any sum is due to the Post Office, he shall pay the amount marked upon it.",
      decode: "Refuse or pay — there is no third option. Once the item is accepted, the amount marked on it is owed.",
      source: "Post Office Regulations, 2024, regulation 63",
    },
    {
      kind: "callout",
      tone: "exam",
      title: "The order of return",
      text: "Refused → office of posting → sender. RLO comes in only when the sender cannot be found. 'Refused' is written by the postman, across the cover.",
    },
  ],
};

const deceasedSection: ChapterSection = {
  heading: "Articles addressed to deceased persons",
  source: "PO Guide Part I, Clause 89 · Post Office Regulations, 2024, regulations 51, 65(2)",
  blocks: [
    {
      kind: "quote",
      label: "Clause 89 — Articles addressed to deceased persons",
      text: "Articles addressed to deceased persons are ordinarily dealt with in the same manner as unclaimed articles. Postmasters are, however, authorized to exercise their discretion in delivering such articles to any near relative of the deceased who may have applied for them or who may desire to receive them, so long as the articles are uninsured and do not appear to contain any valuable property and there is no doubt as to the title of the applicant to receive such articles and there is no counter-claimant or likelihood of dispute. In all other cases, applications in respect of such articles should be addressed to the Head of the Circle concerned.",
      decode: "The default is 'treat it as unclaimed'. The postmaster may hand it to a near relative only when every one of four conditions holds; anything else goes to the Head of the Circle.",
      source: "PO Guide Part I, Clause 89 (see also Clause 230)",
    },
    {
      kind: "steps",
      title: "The postmaster's four checks before handing it to a relative",
      items: [
        { title: "Uninsured", text: "An insured article is never released on discretion." },
        { title: "No valuable property", text: "The article must not appear to contain anything of value." },
        { title: "Clear title", text: "There must be no doubt that the applicant is entitled to receive it." },
        { title: "No dispute", text: "No counter-claimant and no likelihood of a dispute." },
      ],
      source: "PO Guide Part I, Clause 89",
    },
    {
      kind: "quote",
      label: "Regulation 51 — Items addressed to deceased persons",
      text: "Items addressed to persons who are dead, shall be treated as if they were unclaimed and disposed of as per provisions of sub-regulation (2) of regulation 65.",
      decode: "The 2024 Regulations keep the Guide's default: an item for a dead person is handled as an unclaimed item.",
      source: "Post Office Regulations, 2024, regulation 51",
    },
    {
      kind: "callout",
      tone: "exam",
      title: "Who decides?",
      text: "Postmaster — only for an uninsured, non-valuable article with clear title and no dispute. Every other case — Head of the Circle. Clause 230 covers money orders of deceased payees separately.",
    },
  ],
};

const detentionSection: ChapterSection = {
  heading: "Liability to detention of certain mails",
  source: "PO Guide Part I, Clause 90",
  blocks: [
    {
      kind: "quote",
      label: "Clause 90 — Liability to detention of certain mails",
      text: "In cases where the transmission or delivery of letters would be delayed by the dispatch or delivery at the same time of books pattern or sample packets (other than registered newspapers) or parcels, such articles may be held back in the office of posting for a period not exceeding one day. These articles, excepting parcels, may also be held over till the next delivery in the office of delivery.",
      decode: "Letters come first. If heavier mail would slow the letters down, the heavier mail waits — at most one day at the office of posting, and (except parcels) until the next delivery at the office of delivery.",
      source: "PO Guide Part I, Clause 90",
    },
    {
      kind: "table",
      title: "What may be detained, where and for how long",
      columns: ["Article", "Office of posting", "Office of delivery"],
      rows: [
        ["Book packets", "Up to one day", "Till the next delivery"],
        ["Pattern and sample packets", "Up to one day", "Till the next delivery"],
        ["Parcels", "Up to one day", "Not held over under this clause"],
        ["Registered newspapers", "Not detained — expressly excluded", "Not detained"],
        ["Letters", "Never — they are what the rule protects", "Never"],
      ],
      source: "PO Guide Part I, Clause 90",
    },
    {
      kind: "callout",
      tone: "exam",
      title: "Two exceptions the examiner tests",
      text: "Registered newspapers are excluded from detention altogether. Parcels may be held at the office of posting but are the exception to 'held over till the next delivery' at the office of delivery.",
    },
  ],
};

const ruralSection: ChapterSection = {
  heading: "Facilities provided by village postmen in rural areas",
  source: "PO Guide Part I, Clause 91",
  blocks: [
    {
      kind: "quote",
      label: "Clause 91 — Facilities provided by village postmen in rural areas",
      text: "In addition to their regular delivery work, village postmen carry a small stock of postage stamps and stationery of the more frequently utilized denominations for sale to the rural public. They also, keep a stock of the commonly required postal forms like acknowledgement forms. Money Order forms may also be obtained from them on payment of ten paise for each form. Village postmen are, also, authorized to book registered letters and post cards tendered to them for dispatch for which a receipt will be issued by them and to collect letters tendered to them for dispatch.",
      decode: "In a village the postman is a walking post office: he sells stamps and stationery, carries common forms, books registered letters (with a receipt) and takes letters for posting — on top of delivering.",
      source: "PO Guide Part I, Clause 91",
    },
    {
      kind: "factgrid",
      title: "The village postman's counter",
      facts: [
        { label: "Sells", value: "Postage stamps and stationery of the commonly used denominations" },
        { label: "Carries", value: "Common postal forms such as acknowledgement forms" },
        { label: "Money Order forms", value: "10 paise per form (Guide figure)" },
        { label: "Books", value: "Registered letters and post cards — issues a receipt" },
        { label: "Collects", value: "Letters tendered for dispatch" },
      ],
      source: "PO Guide Part I, Clause 91",
    },
  ],
};

const saleOfStampsSection: ChapterSection = {
  heading: "Sale of stamps",
  source: "Postal Manual Vol VI Part III — earlier edition, Rule 109 · 2021 revision, Rule 113 · PO Guide Part I, Clause 91",
  blocks: [
    {
      kind: "concept",
      title: "Postmen who sell stamps and M.O. forms",
      lead: "The rule as printed in the earlier edition of Vol VI Part III",
      body: [
        "A postman who is required to sell money order forms and stamps is supplied by the treasurer with a small stock of M.O. forms and postage stamps of the lower denominations, including post cards, letter cards and embossed envelopes, for sale to the public. He gives the treasurer a receipt for them in the memo of stamp advances, against the entry of his name.",
        "On returning to the office he makes over the money realised by the sale to the treasurer, who gives him a fresh supply of forms and stamps equal in value to the amount received. The postmaster fixes the amount in forms and stamps to be issued to each postman.",
      ],
      points: [
        "Supplied by — the treasurer",
        "Stock — M.O. forms and low-denomination stamps, post cards, letter cards, embossed envelopes",
        "Receipt — in the memo of stamp advances",
        "Cash in → equal fresh stock out (an imprest, kept constant)",
        "Amount per postman — fixed by the postmaster",
      ],
      source: "Postal Manual Vol VI Part III, earlier edition, Rule 109 (Sale of M.O. forms and stamps)",
      origin: "book",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Where it sits in the 2021 revision",
      text: "The 2021 revision of Vol VI Part III has no separate rule headed 'Sale of stamps', but it still refers to it: Rule 113 says mail attendants are supplied with postage stamps for sale to the public 'under the rules governing similar supplies to postmen'. PO Guide Clause 91 gives village postmen the same stock for the rural public. Answer from the rule above: treasurer supplies, postmaster fixes the amount, cash is replaced by equal fresh stock.",
    },
  ],
};

const pardanashinSection: ChapterSection = {
  heading: "Pardanashin women — PO Guide Clause 39",
  source: "PO Guide Part I, Clause 39",
  blocks: [
    {
      kind: "quote",
      label: "Clause 39 — Delivery of registered articles addressed to pardanashin women",
      text: "When the addressee of a registered or an insured article is a pardanashin woman who has not an agent appointed in writing to take delivery of such article on her behalf her signature (or mark, if she is illiterate) will have to be attested by a respectable witness (ordinarily a relative known as such to the postman), and the article will be delivered to the witness. When the witness is not personally known to the postman, he or she must before taking delivery of the article, be identified and the person who identifies him (or her) will be required to sign the receipt and acknowledgement as a witness to the delivery of the article.",
      decode: "No written agent? Then a respectable witness — usually a relative the postman knows — attests her signature or mark, and the article is handed to the witness. If the postman doesn't know the witness, someone must identify the witness and sign the receipt too.",
      source: "PO Guide Part I, Clause 39",
    },
    {
      kind: "table",
      title: "Who attests — the four cases side by side",
      columns: ["Addressee", "Article", "Who attests", "Source"],
      rows: [
        ["Illiterate", "Registered", "The postman attests the seal or mark", "Vol VI Rule 97"],
        ["Illiterate", "Insured", "A resident witness, with his signature", "Vol VI Rule 98"],
        ["Pardanashin woman, no written agent", "Registered or insured", "A respectable witness (ordinarily a relative); article handed to the witness", "PO Guide Clause 39"],
        ["Minor", "Insured", "The person in whose care the minor lives", "Vol VI Rule 99"],
      ],
      source: "Postal Manual Vol VI Part III (2021), Rules 97–99 · PO Guide Part I, Clause 39",
    },
  ],
};

const villagePostmanRuleSection: ChapterSection = {
  heading: "A beat beyond one town or village — Rule 89(5)",
  source: "Postal Manual Vol VI Part III (2021), Rule 89(5)",
  blocks: [
    {
      kind: "quote",
      label: "Rule 89(5) — village postman's duties",
      text: "If a postman's beat extends beyond a single town or village, he must, in addition to the postman's book keep a village postman's visit book (Form Ms. 86) and perform all the duties of a village postman in connection therewith, and when the Superintendent so directs he will be supplied with a book of receipts, to enable him to accept and grant receipts for registered articles of the letter mail.",
      decode: "Once a beat crosses village limits, the postman takes on village-postman duties too: he keeps the visit book Ms. 86 and, if the Superintendent directs, a receipt book so he can book registered letters on the road.",
      source: "Postal Manual Vol VI Part III (2021), Rule 89(5)",
    },
  ],
};

/* ═════════════════════════ Briefs for split topics ═════════════════════════ */

const B = (lead: string, why: string, example: string): ChapterBrief => ({ lead, why, example });

/* ═════════════════════════ PAPER I ═════════════════════════ */

const P1_GUIDE: TopicSpec[] = [
  {
    id: "mts-p1-a-organization", letter: "a", title: "Organization of the Department", paper: "Paper I", subject: "PO Guide Part I", examCode: "MTS",
    source: "ch-01", classicTail: true,
    picks: [{ from: "ch-01", s: 0 }],
    brief: B(
      "The Department of Posts works under the Ministry of Communications. This chapter follows the command chain from the Postal Services Board and the Directorate down through Circles, Regions and Divisions to the office that faces the public.",
      "Every later rule assumes you know who is in charge of what: complaints, appeals and powers are all fixed by this chain.",
      "A customer's complaint about a lost Speed Post item goes to the Divisional head first, then the Region, then the Circle — never straight to the Directorate."
    ),
  },
  {
    id: "mts-p1-b-types-of-post-offices", letter: "b", title: "Type of Post Offices", paper: "Paper I", subject: "PO Guide Part I", examCode: "MTS",
    source: "ch-01",
    picks: [{ from: "ch-01", s: 1 }, { from: "ch-01", s: 2 }, { from: "ch-01", s: 3 }, { from: "ch-01", s: 4 }],
    brief: B(
      "Post offices are Head, Sub or Branch Offices, and the Guide adds two special kinds: night post offices and mobile post offices. What separates the classes is who keeps the accounts.",
      "Hours, business allowed and accounts all depend on the office's class, so the syllabus asks for it right after the organisation.",
      "A villager can buy stamps at a Branch Office, but its cash is accounted for by the Sub-Office above it, and that by the Head Office."
    ),
  },
  {
    id: "mts-p1-c-business-hours", letter: "c", title: "Business Hours", paper: "Paper I", subject: "PO Guide Part I", examCode: "MTS",
    source: "ch-28", classicTail: true,
    picks: [{ from: "ch-28", s: 0 }, { from: "ch-28", s: 1 }],
    brief: B(
      "The Guide fixes the hours for each class of business at the counter, and the rules for Sundays and post office holidays.",
      "Counter hours decide whether an article is booked today or tomorrow — and the examiner asks the cut-off times directly.",
      "On a Saturday the registration counter and the MO/SB counter close at different times, so the same customer may be served for one and turned away for the other."
    ),
  },
  { id: "mts-p1-d-postage-stamps-stationery", letter: "d", title: "Payment of postage, stamps and stationery", paper: "Paper I", subject: "PO Guide Part I", examCode: "MTS", source: "ch-04", classicTail: true, picks: Array.from({ length: 12 }, (_, s) => ({ from: "ch-04", s })) },
  { id: "mts-p1-e-packing-sealing-posting", letter: "e", title: "General rules as to packing, sealing and posting, manner of affixing postage stamps", paper: "Paper I", subject: "PO Guide Part I", examCode: "MTS", source: "ch-05", classicTail: true, picks: Array.from({ length: 11 }, (_, s) => ({ from: "ch-05", s })) },
  { id: "mts-p1-f-methods-of-address", letter: "f", title: "Methods of address", paper: "Paper I", subject: "PO Guide Part I", examCode: "MTS", source: "ch-29", classicTail: true, picks: [0, 1, 2, 3].map((s) => ({ from: "ch-29", s })) },
  { id: "mts-p1-g-post-boxes-post-bags", letter: "g", title: "Post boxes and Post bags", paper: "Paper I", subject: "PO Guide Part I", examCode: "MTS", source: "ch-30", classicTail: true, picks: [0, 1, 2].map((s) => ({ from: "ch-30", s })) },
  {
    id: "mts-p1-h-letter-box-peon", letter: "h", title: "Duties of Letter Box peon", paper: "Paper I", subject: "PO Guide Part I", examCode: "MTS",
    source: "ch-27",
    picks: [{ from: "ch-27", s: 0 }, { from: "ch-27", s: 1 }, { from: "ch-27", s: 2 }],
    brief: B(
      "The letter-box peon (letter-box attendant) clears the boxes of his beat at the hours painted on them, under strict custody of keys and bags. Mail attendants and packers, who work beside him in the office, follow.",
      "A letter box is the post office's front door: if it is not cleared on time, every promise about dispatch fails.",
      "The attendant collects the keys and hour-plates before his round, clears each box at its printed time and returns the keys straight to the postmaster's custody."
    ),
  },
  { id: "mts-p1-i-official-postal-articles", letter: "i", title: "Official postal articles", paper: "Paper I", subject: "PO Guide Part I", examCode: "MTS", source: "ch-31", classicTail: true, picks: [0, 1, 2, 3].map((s) => ({ from: "ch-31", s })) },
  { id: "mts-p1-j-prohibited-postal-articles", letter: "j", title: "Prohibited postal articles", paper: "Paper I", subject: "PO Guide Part I", examCode: "MTS", source: "ch-32", classicTail: true, picks: [0, 1, 2, 3].map((s) => ({ from: "ch-32", s })) },
  {
    id: "mts-p1-k-products-and-services", letter: "k", title: "Products and Services: Mails, Banking & Remittances, Insurance, Stamps and Business", paper: "Paper I", subject: "India Post website", examCode: "MTS",
    source: "ch-33", classicTail: true,
    picks: [0, 1, 2, 3, 4].map((s) => ({ from: "ch-33", s })),
  },
];

/** Topic (k) in detail — each product family as its own part, in the
 *  syllabus's order: Mails, Banking & Remittances, Insurance, Stamps and
 *  Business. These are the "extra" product chapters, merged under (k). */
const P1_TOPIC_K_PARTS: Array<[string, string]> = [
  ["ch-02", "Mails — postal articles: letters, cards, Book Post and other classes"],
  ["ch-35", "Mails — Letter"],
  ["ch-36", "Mails — Letter Card, Post Card and Book Post"],
  ["ch-37", "Mails — Literature for the Blind, Periodical Post, Registered Newspaper and Gyan Post"],
  ["ch-03", "Mails — Registration"],
  ["ch-39", "Mails — Speed Post (Document) and Speed Post Parcel"],
  ["ch-41", "Mails — 24/48 Speed Post"],
  ["ch-09", "Mails — Parcel Post (inland)"],
  ["ch-38", "Mails — India Post Parcel: Retail and Last Mile"],
  ["ch-40", "Mails — India Post Parcel (Contractual) and Logistics Post"],
  ["ch-43", "Mails — International Mail and Retail Post"],
  ["ch-42", "Mails — Domestic Tariff and Money Order"],
  ["ch-10", "Banking & Remittances — Money Order and Indian Postal Order"],
  ["ch-11", "Banking & Remittances — Savings Account: opening"],
  ["ch-12", "Banking & Remittances — Savings Account: operations and closure"],
  ["ch-13", "Banking & Remittances — Recurring Deposit"],
  ["ch-14", "Banking & Remittances — Time Deposit"],
  ["ch-15", "Banking & Remittances — Monthly Income Scheme"],
  ["ch-16", "Banking & Remittances — Senior Citizen Savings Scheme"],
  ["ch-17", "Banking & Remittances — National Savings Certificate"],
  ["ch-18", "Banking & Remittances — Kisan Vikas Patra"],
  ["ch-19", "Banking & Remittances — Sukanya Samriddhi Account"],
  ["ch-20", "Banking & Remittances — Public Provident Fund"],
  ["ch-08", "Insurance — Insured articles, Value Payable and COD"],
];

/** Sections of a source chapter, minus any moved to a Paper II topic. */
function sectionsOf(src: string, except: number[] = []): Pick[] {
  const chapter = SRC[short(src)];
  return (chapter.sections ?? []).map((_, s) => s).filter((s) => !except.includes(s)).map((s) => ({ from: src, s }));
}

const TOPIC_K_EXCEPT: Record<string, number[]> = {
  "ch-10": [2], // Payment of a money order → Paper II, PO Guide (c)
};

const P1_TOPIC_K: TopicSpec[] = P1_TOPIC_K_PARTS.map(([src, title], i) => ({
  id: `mts-p1-k${i + 1}-${short(src).replace(/^ch-\d+-/, "")}`,
  letter: `k.${i + 1}`,
  title,
  paper: "Paper I",
  subject: "Products and Services (k)",
  examCode: "MTS",
  source: src,
  classicTail: true,
  picks: sectionsOf(src, TOPIC_K_EXCEPT[src]),
}));

const P1_VOL5: TopicSpec[] = [
  { id: "mts-p1-vol5-a-definitions", letter: "a", title: "Definitions", paper: "Paper I", subject: "Postal Manual Volume V", examCode: "MTS", source: "ch-34", classicTail: true, picks: sectionsOf("ch-34") },
];

/* ═════════════════════════ PAPER II ═════════════════════════ */

const P2_GUIDE: TopicSpec[] = [
  {
    id: "mts-p2-guide-a-delivery-of-mails", letter: "a", title: "Delivery of mails", paper: "Paper II", subject: "PO Guide Part I", examCode: "POSTMAN_MG",
    source: "ch-06", classicTail: true,
    picks: [
      { from: "ch-06", s: 0 }, { from: "ch-06", s: 1 }, { from: "ch-06", s: 2 },
      { from: "ch-06", s: 4, b: [1, 2], heading: "Special addressees and identity checks" },
      { from: "ch-06", s: 5 }, { from: "ch-06", s: 6 }, { from: "ch-06", s: 7 }, { from: "ch-06", s: 8 }, { from: "ch-06", s: 9 },
    ],
    brief: B(
      "When does a delivery count as a delivery, and who may sign for an article? The Guide answers it article by article — ordinary, registered, parcel, insured — and the 2024 Regulations bring it up to date.",
      "Every Paper II question on the postman's work starts here: the definition of delivery decides who is responsible if something goes wrong.",
      "A registered letter handed to the addressee's servant at the house is delivered in law; the same letter left in an unattended verandah is not."
    ),
  },
  {
    id: "mts-p2-guide-b-refusal", letter: "b", title: "Refusal of article", paper: "Paper II", subject: "PO Guide Part I", examCode: "POSTMAN_MG",
    source: "ch-06",
    picks: [{ from: "ch-06", s: 4, b: [0], heading: "Refusal and charges in the Guide" }, { section: refusalSection }],
    brief: B(
      "An addressee may always refuse an article and pay nothing; once he accepts it, he must pay what is marked on it. The Guide (Clauses 50–53) and regulation 62 set out what happens next.",
      "Refusals are daily work for a postman, and the order of return — office of posting first, RLO only if the sender can't be found — is a fixed exam question.",
      "An addressee refuses a bearing letter at the door. The postman writes 'Refused' across the cover and brings it back; it goes straight to the office of posting for return to the sender."
    ),
  },
  {
    id: "mts-p2-guide-c-emoney-order-payment", letter: "c", title: "Payment of eMoney Order", paper: "Paper II", subject: "PO Guide Part I", examCode: "POSTMAN_MG",
    source: "ch-06",
    picks: [{ from: "ch-10", s: 2 }, { from: "ch-06", s: 3 }],
    brief: B(
      "A money order is paid at the payee's address on his signing the acknowledgement, after the postman is satisfied of identity. Offices without a postman and village beats have their own arrangements.",
      "The money order is the most valuable thing a postman carries; the Guide's rules on where and to whom it is paid protect both the payee and the postman.",
      "The postman counts ₹5,000 into the payee's hand only after the payee signs the acknowledgement — and calls a witness when he does not know the payee."
    ),
  },
  {
    id: "mts-p2-guide-d-redirection", letter: "d", title: "Redirection", paper: "Paper II", subject: "PO Guide Part I", examCode: "POSTMAN_MG",
    source: "ch-07", classicTail: true,
    picks: [0, 1, 3, 4, 5, 6, 7, 8].map((s) => ({ from: "ch-07", s })),
    brief: B(
      "Redirection sends an article on to the addressee's new address. The Guide sets when it is free and when it is charged, and how Poste Restante and undeliverable articles are handled; the 2024 Regulations give today's rules.",
      "A postman redirects mail every day, and the 'free or charged' line is a favourite exam question.",
      "A letter arrives for a family that has moved to another city. It is redirected free; a parcel for the same family pays half the parcel postage."
    ),
  },
  {
    id: "mts-p2-guide-e-change-of-address", letter: "e", title: "Instruction regarding address change", paper: "Paper II", subject: "PO Guide Part I", examCode: "POSTMAN_MG",
    source: "ch-07",
    picks: [{ from: "ch-07", s: 2 }],
    brief: B(
      "A person who moves gives written instructions to the post office, and the office redirects his mail for the period allowed. Clauses 72–73 and regulation 69 set the rules.",
      "Without these instructions the postman cannot redirect anything, so the syllabus asks for the procedure separately from redirection itself.",
      "Before moving to Pune, a customer fills the change-of-address request at her delivery office so her letters follow her there."
    ),
  },
  {
    id: "mts-p2-guide-f-deceased", letter: "f", title: "Articles addressed to deceased person", paper: "Paper II", subject: "PO Guide Part I", examCode: "POSTMAN_MG",
    source: "ch-06",
    picks: [{ section: deceasedSection }],
    brief: B(
      "An article for a person who has died is treated as unclaimed, unless the postmaster uses his limited discretion to hand it to a near relative (Clause 89; regulation 51).",
      "The postman meets this case at the door; knowing who decides — postmaster or Head of the Circle — is the whole exam point.",
      "A son asks for an ordinary letter addressed to his late father. It is uninsured, nothing valuable, and no one disputes it, so the postmaster may give it to him."
    ),
  },
  {
    id: "mts-p2-guide-g-detention", letter: "g", title: "Liability to detention to certain mails", paper: "Paper II", subject: "PO Guide Part I", examCode: "POSTMAN_MG",
    source: "ch-06",
    picks: [{ section: detentionSection }],
    brief: B(
      "Letters are never held back for heavier mail. If book, pattern or sample packets or parcels would delay the letters, they may wait — one day at the office of posting, and until the next delivery at the office of delivery (Clause 90).",
      "It explains why a postman on a heavy day takes the letters first and the packets on the next delivery.",
      "With a bag full of book packets and only one delivery left, the postman delivers the letters now and the book packets at the next delivery."
    ),
  },
  {
    id: "mts-p2-guide-h-rural-facilities", letter: "h", title: "Facilities provided by Postmen in rural areas", paper: "Paper II", subject: "PO Guide Part I", examCode: "POSTMAN_MG",
    source: "ch-27",
    picks: [{ section: ruralSection }, { from: "ch-27", s: 4, b: [0, 1, 2], heading: "The village postman's portfolio" }],
    brief: B(
      "In rural areas the postman carries the counter with him: stamps, stationery, forms, booking of registered letters and collection of letters (Clause 91).",
      "For many villages the postman is the only face of the Department, so the syllabus asks exactly what he can do there.",
      "A farmer hands the village postman a registered letter on the road; the postman books it, gives a receipt and takes it to the office."
    ),
  },
];

const P2_VOL6: TopicSpec[] = [
  {
    id: "mts-p2-vol6-a-head-postman", letter: "a", title: "Head Postman", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 0, b: [0, 1, 2] }],
    brief: B("Rule 86 gives larger offices one or more head postmen: they carry cash to and from the treasury or bank, take out returned articles, cover absent postmen, escort high-value rounds and check postmen's work.", "The head postman is the first supervisor in the delivery branch — Paper II asks his duties one by one.", "With several insured articles of large value on one beat, the postmaster orders the head postman to accompany the postman."),
  },
  {
    id: "mts-p2-vol6-b-knowledge-of-postal-business", letter: "b", title: "Knowledge of Postal Business", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 0, b: [3] }],
    brief: B("Rule 87 lists what every postman must know by heart — postage rates, e-M.O. commission, insurance and registration fees — and the forms he must be able to fill.", "At the doorstep the postman is the Department; a wrong answer from him is the Department's wrong answer.", "A customer asks the postman how much it costs to send ₹1,000 by e-M.O.; he must know the commission without going back to the office."),
  },
  {
    id: "mts-p2-vol6-c-supply-of-forms", letter: "c", title: "Supply of forms to be carried out", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 0, b: [4] }],
    brief: B("Rule 88: a postman going out on his beat carries a small stock of value-payable forms in his bag and supplies them to the public when required.", "It is a one-rule topic and a one-line exam question: which forms, and where they are carried.", "A shopkeeper wants to send goods by V.P.; the postman hands him the form from his bag."),
  },
  {
    id: "mts-p2-vol6-d-sale-of-stamps", letter: "d", title: "Sale of stamps", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ section: saleOfStampsSection }],
    brief: B("A postman authorised to sell stamps draws a small stock from the treasurer, accounts for it in the memo of stamp advances and replaces sales with fresh stock each day.", "The stock is government money in the postman's hands, so the rule is about accounting as much as selling.", "The postman returns with ₹200 from stamp sales; the treasurer takes the cash and gives him ₹200 of fresh stamps."),
  },
  {
    id: "mts-p2-vol6-e-postmans-book", letter: "e", title: "Postman's Book", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", classicTail: true,
    picks: [{ from: "ch-26", s: 1, b: [0, 1, 2, 3, 4, 6, 9] }],
    brief: B("Every postman keeps a book in Form Ms. 27: before leaving he enters every e-M.O. and accountable article given to him, and on return accounts for each one (Rule 89).", "The book is the chain of custody — what leaves the office is written, and what is written must come back delivered, paid or returned.", "At the evening tally one registered entry has no delivery note; the book shows exactly which article the postman must still account for."),
  },
  {
    id: "mts-p2-vol6-f-address-to-be-noted", letter: "f", title: "Address to be noted on Postal Articles", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 1, b: [7] }],
    brief: B("Rule 90: the postman notes the addressee's name on any article whose address is in a language he cannot read, never takes articles for another postman's beat (except a deposit article for enquiry), and never passes articles to another postman without the delivery Assistant's permission.", "Small as it is, the rule is asked word for word in Paper II.", "A Tamil-speaking postman in Hyderabad gets a letter addressed in Telugu script; he writes the addressee's name on it before going out."),
  },
  {
    id: "mts-p2-vol6-g-damaged-articles", letter: "g", title: "Damaged articles to be noticed", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 1, b: [8] }],
    brief: B("Rule 91: the postman must examine every article given to him and report at once any that is damaged or tampered with — before he signs for it.", "Once he accepts a damaged article without comment, the damage becomes his responsibility.", "A registered packet has a torn corner; the postman points it out before signing, and the office records the damage."),
  },
  {
    id: "mts-p2-vol6-h-receipts-for-articles", letter: "h", title: "Receipts for articles issued for delivery", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 2, b: [0, 1, 2, 3, 4] }],
    brief: B("Rule 92: the postman signs the registered and parcel abstracts and the other registers for what he takes out, and the office limits how much cash and value he may carry.", "Before the round starts, the office takes its own proof from the postman.", "The postman signs Form R.P. 33 for twelve registered letters before leaving; at night he must account for all twelve."),
  },
  {
    id: "mts-p2-vol6-i-book-of-receipts-intimations", letter: "i", title: "Book of receipts for intimations and notices delivery", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 2, b: [5, 6] }],
    brief: B("Rule 93: intimations and notices that the postman delivers are signed for in a book of receipts, Form R.P. 53.", "A notice the addressee says he never received can only be proved by this receipt.", "The postman leaves a notice for an insured parcel and takes the addressee's signature in R.P. 53."),
  },
  {
    id: "mts-p2-vol6-j-instructions-for-delivery", letter: "j", title: "Instruction for delivery", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-23", classicTail: true,
    picks: [{ from: "ch-23", s: 1 }, { from: "ch-23", s: 0 }, { from: "ch-23", s: 2 }, { from: "ch-23", s: 3 }, { from: "ch-23", s: 4 }, { from: "ch-27", s: 3 }],
    brief: B("Rule 94 is the delivery rulebook: the beat is fixed, articles are delivered in it and nowhere else, and it says exactly what to do when the addressee cannot be found or a V.P. addressee will not pay.", "Every other delivery rule hangs on this one, so the syllabus places it at the centre of Vol VI.", "The addressee of a V.P. parcel is at home but won't pay; Rule 94(3) tells the postman what to write and when to bring it back."),
  },
  {
    id: "mts-p2-vol6-k-realisation-of-postage", letter: "k", title: "Realization of postage before delivery", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 3, b: [0, 1, 8, 10] }],
    brief: B("Rule 95: no article on which postage, customs duty or any other sum is due may be handed over until the amount is paid in full.", "Money first, article second — the shortcut of delivering now and collecting later is forbidden.", "A customs-due parcel: the addressee offers to pay tomorrow; the postman brings the parcel back."),
  },
  {
    id: "mts-p2-vol6-l-receipts-for-registered", letter: "l", title: "Receipts of addresses for registered", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 3, b: [2, 3, 4, 5, 9] }],
    brief: B("Rule 96: the postman is responsible for getting a proper receipt and acknowledgement for every registered and insured article he delivers, including 'care of' covers and lists.", "The receipt is the Department's only proof of delivery.", "A registered letter 'care of' a hostel warden is signed for by the warden, and the postman records it exactly as the rule says."),
  },
  {
    id: "mts-p2-vol6-m-illiterate-pardanashin", letter: "m", title: "Delivery to illiterate addressees, Pardanashin women", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 3, b: [6], heading: "Illiterate addressees — Rules 97 and 98" }, { section: pardanashinSection }],
    brief: B("For a registered article, an illiterate addressee's seal or mark is attested by the postman (Rule 97); for an insured article, the thumb-impression is taken before a resident witness who signs (Rule 98). A pardanashin woman without a written agent has her signature or mark attested by a respectable witness, to whom the article is delivered (PO Guide Clause 39).", "The rules protect people who cannot sign or come to the door — and the examiner always asks who attests.", "An illiterate villager receives an insured parcel; his thumb-impression is taken and a neighbour who lives there signs as witness."),
  },
  {
    id: "mts-p2-vol6-n-insured-to-minors", letter: "n", title: "Delivery of insured articles addressed to minors", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 3, b: [7] }],
    brief: B("Rule 99: an insured article addressed to a minor is delivered to the minor himself, in the presence of the person in whose care he is living, who attests the minor's signature or thumb-impression.", "Insurance means value; the rule keeps the delivery with the child but makes the caretaker vouch for it.", "An insured packet for a 12-year-old is handed to the child while his mother watches and attests his signature."),
  },
  {
    id: "mts-p2-vol6-o-payment-of-emo", letter: "o", title: "Payment of e-Money Orders", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 4, b: [0, 1, 2, 3, 4, 7, 8, 9, 10, 11] }],
    brief: B("Rules 100–101 script the payment of an e-M.O. like a small ceremony: identify the payee, take the signature, pay in his presence, never take a commission — and pay by pay order where allowed.", "The e-M.O. is the highest-proof item a postman carries; each step of the rule is an exam statement.", "A pensioner receives her pension e-M.O.; the postman pays the full amount and refuses the tip she offers."),
  },
  {
    id: "mts-p2-vol6-p-emo-to-minors", letter: "p", title: "e-Money Orders addressed to minors", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 4, b: [5] }],
    brief: B("Rule 102 has three cases: a young minor living with a parent or guardian — pay the parent or guardian; no guardian can be found — pay the caretaker against an indemnity agreement; a minor old enough to understand — pay the minor himself.", "A minor's receipt may not protect the Post Office, so the rule decides who signs and when an indemnity is needed.", "An e-M.O. for a 6-year-old living with his grandmother, his parents untraceable, is paid to her only after she signs the indemnity agreement."),
  },
  {
    id: "mts-p2-vol6-q-lunatics", letter: "q", title: "Payment of e-MO and delivery of registered letters to lunatics", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 4, b: [6] }],
    brief: B("Rule 104 sorts persons of unsound mind into four classes. Only where a court has appointed a Manager is the article delivered or the e-M.O. paid — to the Manager; in the other cases it is returned to the sender or remitter under proper advice. Rule 103 covers payees without hands or fingers.", "These are the cases where the normal signature rule cannot work, and the four classes are asked directly.", "A registered letter arrives for a person whose estate is run by a court-appointed Manager; it is delivered to the Manager."),
  },
  {
    id: "mts-p2-vol6-r-village-postman", letter: "r", title: "Duties of Village Postman", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-27", classicTail: true,
    picks: [{ section: villagePostmanRuleSection }, { from: "ch-26", s: 1, b: [5] }, { from: "ch-27", s: 4, b: [3, 4, 5, 6], heading: "The village beat" }],
    brief: B("A postman whose beat runs beyond one town or village takes on the village postman's duties: the visit book Ms. 86, booking of registered letters on the road, and the rural counter.", "Most of India's delivery points are rural; Paper II asks what the village postman keeps and does.", "Each village on the beat signs the visit book, proving the postman actually went there that day."),
  },
];

const P2_VOL7: TopicSpec[] = [
  { id: "mts-p2-vol7-a-stamps-and-seals", letter: "a", title: "Stamps and Seals", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24",
    picks: [{ from: "ch-24", s: 0, b: [0, 1, 2, 3, 4, 12] }],
    brief: B("Rule 20: every set of a sorting mail office draws its date stamps and seals, including the insurance seal kept in its locked box.", "Seals prove that a bag was not opened; who holds them is an exam favourite.", "Before the trip the Head Sorting Assistant signs for the set's stamps and the boxed insurance seal.") },
  { id: "mts-p2-vol7-b-portfolio", letter: "b", title: "Portfolio and its contents", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24",
    picks: [{ from: "ch-24", s: 0, b: [5, 6, 7, 8] }],
    brief: B("Rules 21–22: the portfolio is the set's locked toolbox, always in the personal custody of the Head Sorting Assistant or Mail Guard, with the books each set must carry.", "If the portfolio is lost, the set loses its authority to work — hence the custody rule.", "The Mail Guard keeps the portfolio with him even during a halt at a station."), },
  { id: "mts-p2-vol7-c-stationery", letter: "c", title: "Stationery", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24",
    picks: [{ from: "ch-24", s: 0, b: [9, 10, 11] }],
    brief: B("Rule 23: stationery is drawn a day's stock at a time and carried in the hand bag.", "A one-rule topic; the 'day's stock' and the hand bag are what is asked.", "The set draws exactly one trip's labels, forms and twine from the Record Office."), },
  { id: "mts-p2-vol7-d-daily-report", letter: "d", title: "Preparation of daily report", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24",
    picks: [{ from: "ch-24", s: 1 }],
    brief: B("Rules 26–29: the Head Sorting Assistant reports every irregularity of the trip to the Superintendent in the daily report.", "The report is how the Division learns of defective seals, late mails and shortages.", "A bag arrives with a broken seal; it goes into the daily report the same day.") },
  { id: "mts-p2-vol7-e-mail-abstract", letter: "e", title: "Mail Abstract", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24",
    picks: [{ from: "ch-24", s: 2 }],
    brief: B("Rules 39 and 46: the mail abstract is the trip's balance sheet — every mail and bag received and dispatched, in two parts.", "It proves the set handed over everything it received.", "At the end of the trip the abstract balances: bags received equal bags dispatched plus bags in hand.") },
  { id: "mts-p2-vol7-f-exchange-of-mails", letter: "f", title: "Exchange of Mails", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24", extraTails: ["ch-21"],
    picks: [{ from: "ch-24", s: 3, b: [0, 1, 2, 3] }, { from: "ch-21", s: 0 }, { from: "ch-21", s: 3 }, { from: "ch-21", s: 4 }],
    brief: B("Rule 40: at every interchange the set takes first and gives first, against receipts. The RMS network, the kinds of mail bags and the rule for interruptions explain the setting.", "Exchange is where bags most often go missing, so the procedure is exact.", "At a station halt the Mail Guard receives the incoming bags and signs for them before handing over his own."), },
  { id: "mts-p2-vol7-g-cage-tb", letter: "g", title: "Cage TB", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24",
    picks: [{ from: "ch-24", s: 3, b: [4, 5] }],
    brief: B("Rule 41: the Cage T.B. is the transit bag kept in the cage of the van for articles that arrive too late to be sorted.", "A small rule with a well-known trap about where the Cage T.B. is addressed.", "Late letters handed in at the last station go into the Cage T.B. instead of being left unsorted."), },
  { id: "mts-p2-vol7-h-disposal-of-mails", letter: "h", title: "Disposal of Mails addressed to a section or a mail office", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24", extraTails: ["ch-22"],
    picks: [{ from: "ch-24", s: 3, b: [6, 10] }, { from: "ch-21", s: 1 }, { from: "ch-25", s: 2 }, { from: "ch-22", s: 0 }, { from: "ch-22", s: 1 }, { from: "ch-22", s: 4 }],
    brief: B("Rules 42–43: bags addressed to the section itself are opened and worked; those for a mail office are handled as that office directs. The kinds of RMS units, the transit network and sorting explain where each bag goes.", "Knowing whether to open or forward a bag is the core skill of a set.", "A bag labelled to the section is opened and sorted on the train; one labelled to a Transit Mail Office travels on closed."), },
  { id: "mts-p2-vol7-i-closing-transit-bags", letter: "i", title: "Closing of transit bags", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24", extraTails: ["ch-25"],
    picks: [{ from: "ch-24", s: 3, b: [7, 8, 11] }, { from: "ch-25", s: 0 }, { from: "ch-25", s: 1 }, { from: "ch-22", s: 2 }, { from: "ch-22", s: 3 }],
    brief: B("Rule 45: transit bags are closed, labelled and sealed exactly as prescribed. Bundles, check-slips and the bag family show what goes inside.", "A wrongly closed bag goes to the wrong place or can be opened unnoticed.", "The set ties the labelled bundles, puts in the check-slips, closes the bag and seals it before the train stops."), },
  { id: "mts-p2-vol7-j-mail-guard-duties", letter: "j", title: "Duties and responsibilities of Mail Guard/Agent", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24", classicTail: true,
    picks: [{ from: "ch-24", s: 4, b: [0, 1, 2] }, { from: "ch-24", s: 3, b: [9], heading: "Order in the van" }, { from: "ch-21", s: 2 }, { from: "ch-25", s: 3 }],
    brief: B("Rule 105: the Mail Guard or Mail Agent answers for the receipt, custody and delivery of every mail in his charge. The set, its departments and its vocabulary follow.", "This is the Mail Guard's own job description — the core of the Mail Guard paper.", "From the moment he signs for the first bag until he hands over the last, every loss in the van is the Mail Guard's to explain."), },
  { id: "mts-p2-vol7-k-final-duties", letter: "k", title: "Final duties before quitting Van or office", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24",
    picks: [{ from: "ch-24", s: 4, b: [3] }],
    brief: B("Rule 115 lists what the Mail Guard must finish before he leaves the van or office.", "A trip isn't over until these steps are done — the exam asks them in order.", "Before leaving the van the Mail Guard checks that no bag or article is left behind and hands over the portfolio."), },
  { id: "mts-p2-vol7-l-a-and-b-orders", letter: "l", title: "‘A’ order and ‘B’ order", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24",
    picks: [{ from: "ch-24", s: 4, b: [4, 5, 6, 7] }],
    brief: B("Rules 137 and 142: 'A' and 'B' orders are the Superintendent's standing instructions to sets; the Record Officer copies, keeps and corrects them.", "The two order families are easily swapped — the classic exam trap.", "A new 'B' order arrives from the Superintendent; the Record Officer has it neatly copied for every set."), },
];

/* ═════════════════════════ Build ═════════════════════════ */

const build_ = (specs: TopicSpec[]) => specs.map((spec, i) => build(spec, i));

export const mtsSyllabusShelves = {
  p1Guide: build_(P1_GUIDE),
  p1TopicK: build_(P1_TOPIC_K),
  p1Vol5: build_(P1_VOL5),
  p2Guide: build_(P2_GUIDE),
  p2Vol6: build_(P2_VOL6),
  p2Vol7: build_(P2_VOL7),
};

export const mtsSyllabusChapters: AcademyChapter[] = Object.values(mtsSyllabusShelves).flat();

/** Old chapter ids (bookmarks, progress, deep links) → the topic chapter
 *  that now carries their classic study pages. */
export const LEGACY_CHAPTER_REDIRECTS: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const chapter of mtsSyllabusChapters) {
    for (const source of chapter.tailSources ?? []) {
      if (!map[source]) map[source] = chapter.id;
    }
  }
  return map;
})();

export function resolveChapterId(id: string): string {
  return LEGACY_CHAPTER_REDIRECTS[id] ?? id;
}
