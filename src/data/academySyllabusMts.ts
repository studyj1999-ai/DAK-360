/**
 * MTS / Postman / Mail Guard — the Academy arranged EXACTLY as the official
 * syllabus: same topic names, same order, one chapter per topic.
 *
 *   Paper I  · PO Guide Part I (a)–(k) · Postal Manual Vol V (a) Definitions
 *              Each letter a–k is one syllabus topic chapter. Topic (k)
 *              carries the product chapters (mail products, POSB schemes,
 *              money remittance, insurance and tariff) as its parts.
 *   Paper II · PO Guide Part I (a)–(h) · Vol VI Part III (a)–(r)
 *              · Vol VII (a)–(l)
 *
 * Legacy-ID note: `ch-02-postal-articles-definition-types` supplies topic
 * (k.1), “Mails — postal articles”. It is not topic (b), “Type of Post
 * Offices”, which is composed from sections of legacy `ch-01` below.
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
import {
  refusalDrillSection,
  deceasedDrillSection,
  detentionDrillSection,
  ruralDrillSection,
  saleOfStampsDrillSection,
  receiptsIssuedDrillSection,
  villagePostmanDrillSection,
  portfolioDrillSection,
  mailAbstractDrillSection,
  ordersDrillSection,
  refusalExplanationSection,
  changeOfAddressExplanationSection,
  deceasedExplanationSection,
  detentionExplanationSection,
  ruralExplanationSection,
  receiptsIssuedExplanationSection,
  rp53ExplanationSection,
  villagePostmanExplanationSection,
  portfolioExplanationSection,
  mailAbstractExplanationSection,
  cageTbExplanationSection,
  finalDutiesExplanationSection,
  ordersExplanationSection,
} from "./academySyllabusSectionsV118";


type Pick =
  /** Whole section [chapter, sectionIndex] */
  | { from: string; s: number; heading?: string }
  /** Selected blocks of a section */
  | { from: string; s: number; b: number[]; heading?: string }
  /** New section written for this topic */
  | { section: ChapterSection }
  /** One section taught once: a base section with the matching sections of
   *  other source chapters folded into it, so a topic never appears twice. */
  | { merge: Array<{ from: string; s: number }>; heading?: string };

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
  if ("merge" in pick) {
    const parts = pick.merge.map((part) => resolvePick(part));
    const [first] = parts;
    return {
      ...first,
      heading: pick.heading ?? first.heading,
      source: uniqueBy(
        parts.flatMap((part) => (part.source ?? "").split(" · ")).filter(Boolean),
        (x) => x,
      ).join(" · "),
      blocks: parts.flatMap((part) => part.blocks),
    };
  }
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

/** Prose blocks compared by wording, so a merged section never says the
 *  same thing twice in two boxes (tables, diagrams and drills are exact-only). */
const PROSE_KINDS = new Set(["para", "definition", "concept", "callout", "quote", "card"]);

function proseGrams(block: ChapterSectionBlock): string[] {
  const words = JSON.stringify(
    Object.fromEntries(
      Object.entries(block as unknown as Record<string, unknown>).filter(
        ([key]) => !["kind", "tone", "source", "origin", "icon"].includes(key),
      ),
    ),
  )
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const grams: string[] = [];
  for (let i = 0; i + 3 < words.length; i++) grams.push(words.slice(i, i + 4).join(" "));
  return grams;
}

function deduplicateSectionBlocks(sections: ChapterSection[]): ChapterSection[] {
  const seen = new Set<string>();
  const read = new Set<string>();
  return sections.map((section) => ({
    ...section,
    blocks: section.blocks.filter((block) => {
      const key = blockIdentity(block);
      if (seen.has(key)) return false;
      seen.add(key);
      if (PROSE_KINDS.has(block.kind)) {
        const grams = proseGrams(block);
        if (grams.length >= 6) {
          const hits = grams.filter((gram) => read.has(gram)).length;
          if (hits / grams.length >= 0.7) return false;
        }
        grams.forEach((gram) => read.add(gram));
      }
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

/* ═════════════════════════ Drill sections for thin topics ═════════════════════════
 * Each deepened topic keeps its rule-carrying pick and gains ONE drill
 * section: a short framing para, the topic's own recall diagram (packs
 * keyed by the topic id, so the illustration can never weave into
 * another topic's tail), and an exam callout that compresses the flips
 * the examiner tests. The drill never restates the rule carrier — it
 * visualises it and drills it. */

const headPostmanDrillSection: ChapterSection = {
  heading: "Rule 86 at a glance — the examiner's five marks",
  source: "Postal Manual Vol VI Part III (2021), Rule 86",
  packChapterId: "mts-p2-vol6-a-head-postman",
  blocks: [
    {
      kind: "para",
      text: "Paper II asks Rule 86 as an enumeration: name the head postman's duties, one mark each. The tree carries the five the examiner scores — learn them as five one-line answers, not as one long sentence.",
    },
    { kind: "diagram", diagramId: "vol6a-head-postman-five-jobs" },
    {
      kind: "callout",
      tone: "exam",
      title: "The authority flips of Rule 86",
      text: "The escort for a high-value round is ordered by the POSTMASTER — the head postman does not order it himself. Testing of postmen's work happens only when he can be spared for the purpose. And the modern clause: his services can be utilised in a Nodal Delivery Centre where NDCs are working in a Head Office.",
    },
  ],
};

const knowledgeDrillSection: ChapterSection = {
  heading: "The standard at a glance — and how it is examined",
  source: "Postal Manual Vol VI Part III (2021), Rule 87",
  packChapterId: "mts-p2-vol6-b-knowledge-of-postal-business",
  blocks: [
    {
      kind: "para",
      text: "The rule reads as a list, and the examiner reads it as a list: what must be known by heart, what must be fillable, what must be describable, and what the postman carries to answer with. The tree collects the branches; the callout compresses the flips.",
    },
    { kind: "diagram", diagramId: "vol6b-knowledge-standard" },
    {
      kind: "callout",
      tone: "exam",
      title: "Rule 87 as a list of answers",
      text: "By heart: inland postage rates, e-M.O. commission, insurance charges, registration fee. Fillable: e-M.O. and V.P. forms. Describable: the features and advantages of the savings bank certificate and e-M.O. registration. Kit: the P.O. Pocket Guide and the regional-language chapter, made over to the relieving official on giving over charge. And the modern pair asked together — Mobile Banking rendered to the public in the field, and the Postman Mobile Application after its integration with CSI.",
    },
  ],
};

const supplyOfFormsDrillSection: ChapterSection = {
  heading: "Rule 88 as a three-word story",
  source: "Postal Manual Vol VI Part III (2021), Rule 88",
  packChapterId: "mts-p2-vol6-c-supply-of-forms",
  blocks: [
    {
      kind: "para",
      text: "One sentence of rule, asked word for word: which forms, carried where, supplied when. The flow fixes the three words the answer turns on.",
    },
    { kind: "diagram", diagramId: "vol6c-vp-forms-bag" },
    {
      kind: "callout",
      tone: "exam",
      title: "The distractors write themselves",
      text: "Stamps and stationery travel under the village postman's stock (PO Guide Clause 91) — Rule 88 carries only the VALUE-PAYABLE forms. The stock is SMALL, drawn for the bag, never a counter inventory. Where: the postman bag. When: when the public requires them on the round.",
    },
  ],
};

const addressDrillSection: ChapterSection = {
  heading: "The three disciplines as one picture",
  source: "Postal Manual Vol VI Part III (2021), Rule 90",
  packChapterId: "mts-p2-vol6-f-address-to-be-noted",
  blocks: [
    {
      kind: "para",
      text: "Rule 90 is short enough to memorise whole, and it is asked whole: the notation the postman makes, the articles he must not receive, and the transfers he must not make. The three columns are the rule compressed for recall.",
    },
    { kind: "diagram", diagramId: "vol6f-address-disciplines" },
    {
      kind: "callout",
      tone: "exam",
      title: "The one exception the examiner hides",
      text: "An article given from DEPOSIT for the purpose of enquiry may be received for another beat — and the fact is separately noted in his book. Nothing else crosses: articles of another postman's beat are not received, and transfers between postmen need the delivery Assistant's permission, always.",
    },
  ],
};

const damageDrillSection: ChapterSection = {
  heading: "Timing decides — the two careers of one torn parcel",
  source: "Postal Manual Vol VI Part III (2021), Rule 91",
  packChapterId: "mts-p2-vol6-g-damaged-articles",
  blocks: [
    {
      kind: "para",
      text: "The rule is a duty to examine and to report; the examination question always has the same shape — a damaged parcel, and the moment it was noticed. The two columns are the whole answer.",
    },
    { kind: "diagram", diagramId: "vol6g-damage-timing" },
    {
      kind: "callout",
      tone: "exam",
      title: "The printed phrases that carry the marks",
      text: "Three phrases of Rule 91 quote themselves in an answer: 'carefully examine every article made over to him', 'bring at once to the notice of the postmaster', and 'special care must be taken to observe the condition of insured articles'. An answer that says only that the postman 'should be careful' scores nothing.",
    },
  ],
};

const rp53DrillSection: ChapterSection = {
  heading: "Form R.P. 53 at a glance — the second book's four beats",
  source: "Postal Manual Vol VI Part III (2021), Rule 93",
  packChapterId: "mts-p2-vol6-i-book-of-receipts-intimations",
  blocks: [
    {
      kind: "para",
      text: "The Postman's Book proves what left the office; the book of receipts proves what was delivered as intimation. Rule 93 runs in four beats, and the flow fixes them in order.",
    },
    { kind: "diagram", diagramId: "vol6i-rp53-cycle" },
    {
      kind: "callout",
      tone: "exam",
      title: "The two books the examiner swaps",
      text: "Ms. 27 (Rule 89) — the articles and money entrusted for the round. R.P. 53 (Rule 93) — the intimations and notices delivered, the addressee's signature taken against each entry. Inside Rule 93, the one number worth a mark: an insured article above Rs. 500 delivered at the window is signed on R.P. 31 or R.P. 1 in the postman's presence, endorsed on the back.",
    },
  ],
};

const minorInsuredDrillSection: ChapterSection = {
  heading: "Rule 99's three beats — to, in the presence of, attested by",
  source: "Postal Manual Vol VI Part III (2021), Rule 99",
  packChapterId: "mts-p2-vol6-n-insured-to-minors",
  blocks: [
    {
      kind: "para",
      text: "The rule is three prepositions long, and the examiner builds the paper by swapping them. The flow is the answer key.",
    },
    { kind: "diagram", diagramId: "vol6n-minor-three-beats" },
    {
      kind: "callout",
      tone: "exam",
      title: "The classic flip — Rule 99 against Rule 102",
      text: "An insured article for a minor is delivered TO the minor — the caretaker only attests. An e-M.O. for a minor is paid to the parent or guardian, or to the caretaker against an indemnity, or to the minor himself when old enough. Insured: the child receives. e-M.O.: the adult is paid (see the e-M.O. addressed to minors topic for Rule 102's three situations).",
    },
  ],
};

const emoMinorDrillSection: ChapterSection = {
  heading: "The three situations as one table",
  source: "Postal Manual Vol VI Part III (2021), Rule 102",
  packChapterId: "mts-p2-vol6-p-emo-to-minors",
  blocks: [
    {
      kind: "para",
      text: "Rule 102 decides the payee by the minor's situation, not by his name — living with a guardian, guardian untraceable, or old enough to understand. The table fixes the three payees; the callout fixes the traps.",
    },
    { kind: "diagram", diagramId: "vol6p-emo-minor-situations" },
    {
      kind: "callout",
      tone: "exam",
      title: "No bond, no payment",
      text: "The caretaker who refuses the agreement of indemnity sends the e-M.O. back to the post office — the prescribed form is obtained from the postmaster. Stamp duty follows the latest Stamp Act, the stamp provided by the person who executes the agreement. And one agreement may cover several e-M.O.s paid at one time by one office to the same person on behalf of a minor.",
    },
  ],
};

const lunaticsDrillSection: ChapterSection = {
  heading: "Who may receive — the classes in one table",
  source: "Postal Manual Vol VI Part III (2021), Rules 103-104",
  packChapterId: "mts-p2-vol6-q-lunatics",
  blocks: [
    {
      kind: "para",
      text: "The rules answer one question for every payee who cannot receive in the ordinary way: WHO receives. The table collects the cases; the callout carries the one line the examiner wants.",
    },
    { kind: "diagram", diagramId: "vol6q-who-may-receive" },
    {
      kind: "callout",
      tone: "exam",
      title: "Only the Manager receives",
      text: "Of the four classes of unsound mind, only the court-appointed MANAGER under the Lunacy Act is ever delivered to or paid. Every other class — adjudged without a Manager, committed to a Government asylum or mental hospital, or no steps taken under the Act — returns to the sender or remitter under proper advice. Rule 103 keeps its own pair: the asylum's head signs for a leprosy patient who has lost his fingers; a person without hands or fingers living with family is paid through the responsible person he resides with, before an independent responsible witness.",
    },
  ],
};

const stationeryDrillSection: ChapterSection = {
  heading: "Rule 23 as a cycle — rate list to sealed balance",
  source: "Postal Manual Vol VII, Ch. II, Rule 23",
  packChapterId: "mts-p2-vol7-c-stationery",
  blocks: [
    {
      kind: "para",
      text: "The rule is a stock-keeping cycle, and the examiner asks its stops in order. The flow is the cycle; the callout carries the printed details that turn an average answer into a complete one.",
    },
    { kind: "diagram", diagramId: "vol7c-stationery-cycle" },
    {
      kind: "callout",
      tone: "exam",
      title: "The cycle's printed details",
      text: "The month's supply is drawn on the 1st, against a receipt in the stationery register — never 'as required'. Only a day's stock is given out for a trip; the balance travels in the spare bag, deposited with the Record Officer under lock and key in the box provided. At the month's end the unconsumed articles are detailed and deposited.",
    },
  ],
};

const cageTbDrillSection: ChapterSection = {
  heading: "Rule 41's four beats — and the key that rides apart",
  source: "Postal Manual Vol VII, Ch. II, Rule 41",
  packChapterId: "mts-p2-vol7-g-cage-tb",
  blocks: [
    {
      kind: "para",
      text: "The Cage T.B. procedure is asked as a sequence, and the sequence has exactly four beats. The flow is the sequence; the trap lives in the addressing.",
    },
    { kind: "diagram", diagramId: "vol7g-cage-tb-beats" },
    {
      kind: "callout",
      tone: "exam",
      title: "The addressing trap",
      text: "The Cage T.B. is addressed by the mail office of the ORIGINATING station to the mail office of the TERMINAL station — the examiner swaps the two. And the key never travels inside the cage: it is forwarded in a sealed cover, so the lock and its key never ride together.",
    },
  ],
};

const finalDutiesDrillSection: ChapterSection = {
  heading: "Rule 115 in order — the drill before the door",
  source: "Postal Manual Vol VII, Ch. II, Rule 115",
  packChapterId: "mts-p2-vol7-k-final-duties",
  blocks: [
    {
      kind: "para",
      text: "A trip ends twice — in the van and in the office — and Rule 115 scripts both endings. The flow carries the sequence; the callout carries the two endings the examiner alternates.",
    },
    { kind: "diagram", diagramId: "vol7k-final-duties-drill" },
    {
      kind: "callout",
      tone: "exam",
      title: "The two endings",
      text: "Where the trip ends at a CHANGING STATION, the mails for the relieving set are made over to the official in charge, together with the SECTIONAL MAIL LIST. In the office, the Mail Agent checks the List of Articles, puts away the stationery, stamps, seals and books, labels and seals the empty-bag bag, secures the mail box, sweeps the room and locks it — and where there is no relieving Mail Agent, the KEY remains in his personal custody.",
    },
  ],
};

const changeOfAddressDrillSection: ChapterSection = {
  heading: "Clauses 72–73 as a flow — the customer's side of the handshake",
  source: "PO Guide Part I, Clauses 72–73 · Regulations, 2024, regulation 69",
  packChapterId: "mts-p2-guide-e-change-of-address",
  blocks: [
    {
      kind: "para",
      text: "Redirection (the previous topic) is what the Department does; this topic is what the CUSTOMER does. The flow is the customer's side of the handshake, and the callout carries the lines the examiner quotes.",
    },
    { kind: "diagram", diagramId: "guidee-change-of-address-key" },
    {
      kind: "callout",
      tone: "exam",
      title: "Three ways the instructions fail",
      text: "COMPLICATED, CONDITIONAL or TOUR-PROGRAMME instructions are ignored outright (Clause 72(1)). Each change needs its OWN separate instructions — one set never carries the next move. And the three-month clock still governs: regulation 69 keeps the Guide's limit today, and renewal is the customer's act — no renewal, no further redirection.",
    },
  ],
};

/* ═════════════════════════ Explanation sections — thin Vol VI topics ═════════════════════════
 * Textbook editorial standard: each thin topic keeps its rule carrier and
 * its recall drill, and gains the layer between them — why the rule exists,
 * how it works, and one worked application at the door. Every fact below
 * comes from the Postman's Book material in ch-26, the Guide clauses
 * already quoted, and the 2021 Manual; where a figure or form number is
 * absent from the sources, the passage is written without it. Shared
 * foundations are cross-referenced to their primary topic, never retaught
 * (standard D): the Postman's Book, the attestation table, the payment
 * ritual and the rural counter each live in exactly one topic. */

const knowledgeExplanationSection: ChapterSection = {
  heading: "The doorstep is the counter — the reason for Rule 87",
  source: "Postal Manual Vol VI Part III (2021), Rule 87",
  blocks: [
    {
      kind: "para",
      text: "Rule 87 exists because of where the postman stands. At the counter a doubtful answer has colleagues behind it; on the beat there is no counter behind him at all. The Manual therefore treats the postman's knowledge as part of the postal service itself and fixes a syllabus for the man in the uniform: the inland postage rates, the e-Money Order commission, the insurance charges and the registration fee are to be known by heart because those four are what the public actually asks on the round. The rule then widens from rates to competence — he must be able to fill up the forms with which the public ordinarily deals, especially the e-M.O. and V.P. forms, and describe the features and advantages of the savings bank certificate and the e-M.O. registration.",
    },
    {
      kind: "para",
      text: "The kit half of the rule is a discipline of custody. Every postman is supplied with a copy of the P.O. Pocket Guide and the chapter itself printed in the regional language — supplied for personal use, not ownership: he must be careful not to lose them, and on giving over charge must make them over to the official by whom he is relieved. The handover mirrors the Head Postman's tallies and the treasurer's stamp advances elsewhere in this volume: whatever the Department issues to one man it recovers from him or from his relieving official. A candidate reading Rule 87 should notice that the rule words its standards differently — know by heart, competent to fill, able to describe — because the question paper words its stems the same way.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Amendment note — the 2021 revision",
      text: "The 2021 revision of Volume VI Part III carries two clauses that earlier printings of the rule did not have: the postman's services can be utilised in the field to render Mobile Banking services to members of the public, and the Postman Mobile Application is to be used after its integration with CSI. Answer from the 2021 text when the question asks what a postman may be asked to do today; the Pocket Guide and the regional-language chapter remain the standing part of the rule.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the commission question on the round",
      text: "A customer stops the postman outside her gate: what will it cost to send Rs 1,000 by e-M.O.? The commission rates belong to the Money Order product topic (Paper I, product part k), but Rule 87 decides what happens here — the postman answers from his by-heart list, not from a guess. The reply at the door carries the Department's authority, not the postman's opinion; this is why the knowledge standard sits with the postman's duties and not with the products, and why every product chapter feeds it.",
    },
  ],
};

const supplyFormsExplanationSection: ChapterSection = {
  heading: "Why the forms travel — the distance Rule 88 removes",
  source: "Postal Manual Vol VI Part III (2021), Rule 88 · PO Guide Part I, Clause 91",
  blocks: [
    {
      kind: "para",
      text: "Rule 88 answers a problem of distance. A value-payable article begins with its form: the sender describes the article, the price to be recovered and the address it goes to. If the form exists only at the counter, a sender who lives along the beat must first walk to the post office before the transaction can even be prepared. Rule 88 removes that first journey — when a postman proceeds on his beat he carries a small stock of forms relating to the value-payable system in the postman bag and supplies them to the public when required. The Manual's own word is small: what travels is a working stock for the round, and the form is put into the sender's hand — the booking of the article itself remains the office's work.",
    },
    {
      kind: "table",
      title: "The two stocks that travel — Rule 88 beside Clause 91",
      columns: ["Stock", "Carried by", "What it holds", "How it is accounted"],
      rows: [
        ["Value-payable forms (Rule 88)", "Any postman on his beat, in the postman bag", "A small stock of V.P. forms", "Supplied to the public when required"],
        ["Stamps, stationery and forms (Guide Clause 91)", "The village postman", "Stamps and stationery of the commonly used denominations; common forms such as acknowledgement forms; M.O. forms at 10 paise each (Guide figure)", "Sold on the round — the cash answers to the stock"],
      ],
      note: "The stocks are easily confused because both travel, but they belong to different men and different rules. Rule 88's forms are supplied; Clause 91's stamps are sold — and Clause 91's village postman also books registered letters and collects letters for dispatch, duties the ordinary postman on a town beat does not carry.",
      source: "Postal Manual Vol VI Part III (2021), Rule 88 · PO Guide Part I, Clause 91",
    },
    {
      kind: "para",
      text: "Read the two rules together and the system appears. On a town beat the postman is a supply point for the value-payable form; beyond a single town or village the postman becomes the counter itself — keeping the visit book (Form Ms. 86) and, when the Superintendent directs, a receipt book for booking registered letter articles on the road (Rule 89(5); see the Postman's Book topic and the Village Postman topic for that duty). A shopkeeper on a town beat who wants to send goods by V.P. receives the form from the bag and prepares his article; the booking is completed at the office. The same shopkeeper on a village beat may hand the article to the village postman himself, who can book it on the road under Clause 91.",
    },
  ],
};

const saleOfStampsExplanationSection: ChapterSection = {
  heading: "The imprest principle — a stock that never changes size",
  source: "Postal Manual Vol VI Part III, earlier edition, Rule 109",
  blocks: [
    {
      kind: "para",
      text: "The rule on stamp sales is an accounting rule wearing a shopkeeper's clothes. The stamps and money-order forms made over to the postman are Government property from the moment the treasurer hands them over, and the memo of stamp advances is the ledger that says so — the postman's receipt against the entry of his name is what moves the value from the office's books into his hands. The whole design rests on a fixed quantity: the postmaster fixes the amount in forms and stamps issued to each postman, and from then on the stock is worth the same whether it exists as stamps or as the cash of their sale.",
    },
    {
      kind: "para",
      text: "The cycle closes on return. The postman makes over the money realised by the sale to the treasurer, and receives a fresh supply of forms and stamps equal in value to the amount received — cash in, equal stock out, the figure in the memo unchanged between morning and evening. Because the quantity is fixed, the arithmetic polices itself: any gap between the cash and the missing stamps is visible the moment the bag is tallied, without an audit. The village postman's counter under PO Guide Clause 91 runs on the same principle — his stamps are sold on the round and his cash answers to the stock he drew (see the rural facilities topic).",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the evening that balances itself",
      text: "A postman begins the day with Rs 200 of stamps, post cards and M.O. forms drawn against his name in the memo of stamp advances. By evening he has sold Rs 200 worth; he returns with the cash, the treasurer takes it and makes over Rs 200 of fresh stock, and the memo shows at close the same figure it showed at issue. Had he sold only Rs 150, the Rs 150 of cash and the Rs 50 of unsold stock in his bag together still make Rs 200 — the imprest is worth its sale value whether it was sold or not, and that is the postman's protection: an account that balances by design cannot be argued with afterwards.",
    },
  ],
};

const addressExplanationSection: ChapterSection = {
  heading: "Notation, boundary and custody — Rule 90's three disciplines",
  source: "Postal Manual Vol VI Part III (2021), Rule 90",
  blocks: [
    {
      kind: "para",
      text: "India addresses its letters in many scripts, and a postman may serve a beat whose addresses are written in a language he cannot read. Rule 90's first discipline turns that handicap into a record: whenever he cannot himself read the language of the address, the postman notes the name of the addressee on the article before it leaves the office with him. The notation does two jobs at once. It is his reading list for the round — a name he can match at the door even where he cannot sound out the script — and it is the baseline of the delivery: if a wrong delivery is later alleged, the name noted at issue is the evidence of what the postman was working from, not a memory of what he thought he read.",
    },
    {
      kind: "para",
      text: "The second and third disciplines draw the boundaries of the round itself. A postman does not receive articles addressed to persons residing in another postman's beat — the one exception is an article given to him from deposit for the purpose of enquiry, and even then the fact is separately noted in his book. And the transfer of articles from one postman to another, especially articles brought back undelivered, is strictly prohibited without the permission of the delivery Assistant. The reasoning is custody: every article that enters the delivery branch is followed by the Postman's Book (Rule 89 — see the Postman's Book topic), and the book can only follow what the office knows. A transfer in the street, between two bags, is invisible to the ledger — which is precisely why the rule forbids it.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the letter in a script he cannot read",
      text: "A postman who reads Tamil and English is given a letter addressed in Telugu script for a locality he serves. At the issue counter he writes the addressee's name on the article — the notation is made where the entries can be checked, before the doubt travels. On the round he matches the noted name to the door; if no door answers to the name, the letter returns undelivered rather than being left on a guess. That is the whole discipline: what he cannot read, he does not deliver on speculation.",
    },
  ],
};

const damageExplanationSection: ChapterSection = {
  heading: "The moment of proof — why the examination happens at the counter",
  source: "Postal Manual Vol VI Part III (2021), Rule 91",
  blocks: [
    {
      kind: "para",
      text: "Rule 91 creates a moment at which the condition of every article is known, and it places that moment at the issue counter. The postman's examination covers every article made over to him, and what it looks for is the article that is open or damaged, or bears the appearance of having been tampered with — and the finding goes to the postmaster at once, not at the round's end. Timing is the whole of the rule. Damage reported at the counter belongs to the office's record: the remark enters the Postman's Book at issue (Rule 89's damaged-article remark — see the Postman's Book topic), and the round begins with the condition known to both sides. Damage noticed only afterwards belongs to the round's history, and the article's last recorded condition is then the postman's own signature for it.",
    },
    {
      kind: "para",
      text: "Insured articles are named for special care because they carry declared value: the insurance system works only if the article's condition is known at every handover, and the issue counter is the delivery branch's handover. What the sender declared and paid for at the counter of posting — the insurance product topic (Paper I, product part k) teaches what the fee promises — becomes, on the delivery side, the postman's examination. The rule and the product are two ends of one undertaking, and the postman stands at the second end.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the torn corner that stayed in the book",
      text: "A registered packet with a torn corner is made over. The postman stops at the counter, shows the tear, the remark goes into his book against the article's entry, and the round begins with the damage recorded. The same packet, unremarked at issue and complained of at the door, becomes a dispute the book cannot settle — the addressee's word against the bag. Rule 91 exists so that the Department is never left with only that.",
    },
  ],
};

const realisationExplanationSection: ChapterSection = {
  heading: "Money first — the discipline behind Rule 95",
  source: "Postal Manual Vol VI Part III (2021), Rule 95 · PO Guide Part I, Clause 48",
  blocks: [
    {
      kind: "para",
      text: "The sums recoverable at the door are never the postman's to forgive. Short-paid postage belongs to the Department, customs duty is Government revenue, and the amount of a value-payable article is the seller's price for his goods — in every case the postman is the collecting hand, not the deciding one. Rule 95 therefore forbids delivery until the full amount has been paid, and the Guide's Clause 48 (printed in the section above) states the same prohibition for every delivery agent. The rule is absolute on purpose: if payment and delivery could be separated, every dispute over the money would end at the postman's door — the prohibition protects the honest postman as much as the revenue.",
    },
    {
      kind: "para",
      text: "The rule's second sentence answers a practical question: what if the addressee has the money but not the change? The postman is not obliged to give change — he is not a change-making counter, and the round cannot stand still while change is fetched. The third sentence answers the other one: if payment is unnecessarily delayed, the postman is authorised to take the article back to the post office. The article taken back is not refused — it returns to the office the same day, an intimation goes to the addressee, and the payment is completed at the counter (the case study below ends exactly there). What the postman collects on the round is made over to the treasurer on return and acknowledged in his book — the evening flow is taught with the receipts for registered articles in the next topic (Rule 96).",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the V.P. parcel and the request for a week",
      text: "A value-payable parcel arrives at the door; the addressee wants the goods but asks to pay the following week, when his shop's sales come in. Rule 95 leaves no room for the arrangement: the amount is recoverable in full before the article is released, and the delay clause ends the conversation — the parcel goes back with the postman the same day, with an intimation, and the addressee collects it against payment at the counter. The seller's price travelled in the bag as the Department's charge, and the Department does not extend credit on the seller's behalf.",
    },
  ],
};

const receiptsExplanationSection: ChapterSection = {
  heading: "Proof before the article — what the registration fee buys",
  source: "Postal Manual Vol VI Part III (2021), Rule 96",
  blocks: [
    {
      kind: "para",
      text: "A registered article's fee buys two things: custody on the way and proof at the end. The receipt is that proof, and Rule 96's ordering — the signed receipt first, the article second — is what makes the proof worth anything. An article left before the signature is a delivery on trust, and trust is precisely what the registration fee was paid to replace. The postman is therefore made responsible that the receipt and acknowledgment, in every case, are signed by the addressee or a person authorised to receive on his behalf, and that the signed documents are back in his hands before the article leaves his.",
    },
    {
      kind: "para",
      text: "The two documents travel differently, and the syllabus asks the difference. The receipt stays with the delivery branch — it is the office's record that the article reached its addressee. The acknowledgment, when one is due, travels back to the sender: at issue the letter 'A' was written below the article's number in the Postman's Book (Rule 89 — see the Postman's Book topic), and that 'A' is the flag that a signed acknowledgment is still owed. Two boundary lines complete the rule: the receipts of insured articles are signed in ink or with ball pen, never in pencil; and unregistered parcels take no receipt at all, because no proof of delivery was ever sold for them — the Registration topic (Paper I, product part k) teaches exactly what the fee does and does not buy.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the 'care of' cover at the hostel",
      text: "A registered letter addressed 'A.B., care of C.D.' reaches a hostel where the postman knows the warden but not the student. The care-of discipline (printed with the fine print below) sends him to A.B. himself whenever possible — the warden receives only in A.B.'s absence, and only if he is authorised to receive on A.B.'s behalf. Whichever hand signs, the signature comes first and the letter second; the postman's evening depends on the paper, not on his memory of the door.",
    },
  ],
};

const attestationExplanationSection: ChapterSection = {
  heading: "When the addressee cannot sign — the attestation of Rules 97 and 98",
  source: "Postal Manual Vol VI Part III (2021), Rules 97–98",
  blocks: [
    {
      kind: "para",
      text: "A signature proves a delivery because the law recognises the signer's hand. Where the addressee cannot sign, the proof does not disappear — it changes shape: the seal, the mark or the thumb-impression, each with an attestation supplying what the signature cannot. The Manual grades the proof by the article's value. For a registered article of the letter or parcel mail, the addressee's seal or other mark is taken on the receipt and acknowledgment and attested by the postman himself (Rule 97). For an insured article, the thumb-impression, seal or mark is obtained on the receipt and acknowledgment in the presence of a resident witness, who attests it with his signature (Rule 98).",
    },
    {
      kind: "para",
      text: "The resident witness is the rule's careful half. A witness who belongs to the place can be found again if the delivery is ever disputed — the insured receipt may one day have to answer a claim, and a witness who cannot be produced is no witness. The postman's own position is fixed by the same care: he attests the addressee's mark for the registered article, but he never signs on the addressee's behalf. The prescribed thumb technique — the cleaned and dried left thumb, lightly rolled, the experimental impressions on waste paper — belongs to the payment of e-Money Orders under Rule 100 and is taught in that topic; the principle there is the one learned here.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the insured parcel and the neighbour",
      text: "An illiterate villager is to receive an insured parcel. At his door the postman takes his thumb-impression on the receipt and the acknowledgment; a neighbour who lives at the same place signs beside it as the resident witness. Had the article been registered only, the postman would have attested the mark himself and no witness would be needed — the value decides. The pattern, and the pardanashin case that follows it, are collected in the table at the end of this topic.",
    },
  ],
};

const minorInsuredExplanationSection: ChapterSection = {
  heading: "The child receives, the caretaker vouches — Rule 99's design",
  source: "Postal Manual Vol VI Part III (2021), Rule 99",
  blocks: [
    {
      kind: "para",
      text: "Insurance follows the person: the insured article belongs to the minor it is addressed to, and the rule keeps the delivery with him. But a minor's signature is not the proof an adult's is, so the rule builds the proof around the delivery — the article is made over to the minor himself, in the presence of the person in whose care he is living at the time, and that caretaker attests the minor's signature or thumb-impression on the receipt and the acknowledgment. Two hands, one proof: the child's receipt and the caretaker's vouching, taken together, are what the Department can stand on.",
    },
    {
      kind: "para",
      text: "Rule 99 completes a design that runs through Rules 97 to 99: the proof of delivery adapts to the receiver. For the addressee who cannot write, the postman attests (Rule 97); for the addressee of an article of value, a resident witness (Rule 98); for the minor, the caretaker (Rule 99). The comparison table for all the special addressees is printed in the pardanashin section of the previous topic — learn the ladder once, there, and answer every attestation question from it.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the insured packet for the twelve-year-old",
      text: "An insured packet arrives for a twelve-year-old. The postman does not hand it to the mother who opens the door: the packet is made over to the boy himself, the mother standing by as the person in whose care he lives, and it is her hand that attests his signature on the receipt. If the boy is away at school, the packet is not delivered to the caretaker alone — it comes back with the reason entered, as any undelivered article does, because under this rule the delivery is to the minor or it is no delivery.",
    },
  ],
};

const emoMinorExplanationSection: ChapterSection = {
  heading: "Whose receipt protects the Department — Rule 102's payee",
  source: "Postal Manual Vol VI Part III (2021), Rule 102",
  blocks: [
    {
      kind: "para",
      text: "An article and a payment fail differently, and the Manual prices the difference. An insured article delivered to a minor under Rule 99 can at worst be lost; money paid against a minor's receipt can be claimed again — by a parent returning from another town, by a guardian whose existence nobody knew. A receipt that may not bind is not a discharge, and the Department pays once. Rule 102 therefore decides the payee by the minor's situation: the parent or lawful guardian he lives with; the caretaker, against an agreement of indemnity, where no guardian can be ascertained; or the minor himself, where he is old enough to understand the nature of the transaction.",
    },
    {
      kind: "para",
      text: "The indemnity is the rule's spine, and it is worth understanding rather than memorising. The person who takes the money undertakes to indemnify the Post Office against all adverse claims — if the lawful guardian surfaces after payment, the loss falls on the person who was paid, not on the Department that paid him. This is why a caretaker who refuses to sign sends the e-M.O. back to the office rather than receiving on lesser terms: the bond is not a formality but the substitute for the receipt the minor cannot give.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the six-year-old and the grandmother",
      text: "An e-M.O. arrives for a six-year-old who lives with his grandmother, his parents untraceable. The postman does not count the money into her hands on trust: she is paid only against her agreement of indemnity, the prescribed form obtained from the postmaster. If she refuses to sign, the e-M.O. goes back to the office that day; if she signs, the payment is made and the bond stands behind it. The scene decides itself the moment the situation is named — guardian present, guardian untraceable, or minor of age to understand — and that is how the examiner writes the question too.",
    },
  ],
};

const lunaticsExplanationSection: ChapterSection = {
  heading: "Valid discharge — the four classes of Rule 104",
  source: "Postal Manual Vol VI Part III (2021), Rules 103–104",
  blocks: [
    {
      kind: "para",
      text: "A payment discharges the Department only if the payee can give a valid receipt — a person who cannot understand the transaction cannot give one. Rule 104 turns on the Lunacy Act. The person adjudged a lunatic in inquisition proceedings, for whom the court has appointed a Manager, is the one class whose receipt is safe to take — and it is the Manager who receives: the article is delivered to him and the e-M.O. paid to him. For the classes without a Manager — adjudged without one appointed, committed under the Act to an asylum or mental hospital established or licensed by Government, or with no steps taken under the Act at all — the post office cannot itself decide who may properly give the discharge, and the article or e-M.O. is returned to the sender or remitter under proper advice rather than risk a payment that does not discharge.",
    },
    {
      kind: "para",
      text: "Rule 103 handles the cases where the understanding is present and the signature is physically impossible. The leprosy patient who has lost his fingers and lives in an asylum is paid through the head of the Institution, who signs the e-M.O. on his behalf. The person without hands or fingers — whether on account of war, disease, accident or any other cause — who lives with parents, relatives or friends is paid through the responsible person with whom he resides, in the presence of an independent responsible witness who attests the signature or thumb-impression. The pattern is the one Rules 97 to 99 established: where the ordinary proof cannot be taken, the proof changes shape — and the attestation ladder of the previous topics (the postman, the resident witness, the caretaker) reaches here the head of the Institution, the responsible resident, and the independent witness.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the family's word is not the Act",
      text: "A registered letter arrives for a man whose neighbours say he has been of unsound mind since an illness. The postman does not deliver on the neighbourhood's word: the question is whether a Manager has been appointed under the Act, and the letter is delivered to the Manager alone if one exists. Where the officer tendering the article suspects that the addressee is not of sound mind enough to appreciate the consequences of his acts, the same rule of return applies. The Manual prefers a delivery it can prove to a delivery that binds nobody — and that preference is what Rules 103 and 104 have in common.",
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
  { id: "mts-p1-d-postage-stamps-stationery", letter: "d", title: "Payment of postage, stamps and stationery", paper: "Paper I", subject: "PO Guide Part I", examCode: "MTS", source: "ch-04", classicTail: true,
    picks: [
      ...Array.from({ length: 7 }, (_, s) => ({ from: "ch-04", s })),
      { from: "ch-04", s: 7, heading: "Quick-recall vault — postage and stamps" },
      { from: "ch-04", s: 8, heading: "Worked counter cases — postage and stamps" },
      { from: "ch-04", s: 9, heading: "Exam traps — postage and stamps" },
      { from: "ch-04", s: 10, heading: "Practice set — postage and stamps" },
    ] },
  { id: "mts-p1-e-packing-sealing-posting", letter: "e", title: "General rules as to packing, sealing and posting, manner of affixing postage stamps", paper: "Paper I", subject: "PO Guide Part I", examCode: "MTS", source: "ch-05", classicTail: true,
    picks: [
      ...Array.from({ length: 6 }, (_, s) => ({ from: "ch-05", s })),
      { from: "ch-05", s: 6, heading: "Quick-recall vault — packing, sealing and posting" },
      { from: "ch-05", s: 7, heading: "Worked counter cases — packing, sealing and posting" },
      { from: "ch-05", s: 8, heading: "Exam traps — packing, sealing and posting" },
      { from: "ch-05", s: 9, heading: "Practice set — packing, sealing and posting" },
    ] },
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
 * syllabus's order: Mails, Banking & Remittances, Insurance, Stamps and
 * Business. These are the "extra" product chapters, merged under (k).
 * The first source is legacy ch-02; it is deliberately separate from topic
 * (b)'s ch-01 office-type sections. */
const P1_TOPIC_K_PARTS: Array<[string, string]> = [
  ["ch-02", "Mails — postal articles: letters, cards, Book Post and other classes"],
  ["ch-35", "Mails — Letter"],
  ["ch-36", "Mails — Letter Card, Post Card and Book Post"],
  ["ch-37", "Mails — Periodical Post and Registered Newspaper"],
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

/** Sections of a source chapter, minus any moved to a Paper II topic,
 *  with topic-specific headings where a generic one ("Packing",
 *  "Compensation", the revision families) would otherwise repeat across
 *  product topics. */
function sectionsOf(src: string, except: number[] = []): Pick[] {
  const chapter = SRC[short(src)];
  const headings = TOPIC_K_HEADINGS[src] ?? {};
  return (chapter.sections ?? [])
    .map((_, s) => s)
    .filter((s) => !except.includes(s))
    .map((s) => ({ from: src, s, ...(headings[s] ? { heading: headings[s] } : {}) }));
}

const TOPIC_K_EXCEPT: Record<string, number[]> = {
  "ch-10": [2], // Payment of a money order → Paper II, PO Guide (c)
  "ch-02": [7], // Periodical Post — taught once, in its own product part (ch-37)
};

const TOPIC_K_HEADINGS: Record<string, Record<number, string>> = {
  "ch-02": {
    9: "Practice questions — postal articles",
    10: "Quick-recall vault — postal articles",
    11: "Worked counter cases — postal articles",
    12: "Exam traps — postal articles",
    13: "Chapter recap — postal articles",
    14: "Practice set — postal articles",
  },
  "ch-03": {
    5: "Compensation — registered articles",
    7: "Quick-recall vault — registration",
    8: "Worked counter cases — registration",
    9: "Exam traps — registration",
    10: "Chapter recap — registration",
    11: "Practice set — registration",
  },
  "ch-08": {
    3: "Compensation — insured articles",
    5: "Quick-recall vault — insurance, V.P. and COD",
    6: "Exam traps — insurance, V.P. and COD",
    7: "Chapter recap — insurance, V.P. and COD",
    8: "Practice set — insurance, V.P. and COD",
  },
  "ch-09": {
    2: "Packing — parcels",
    5: "Quick-recall vault — parcel post",
    6: "Exam traps — parcel post",
    7: "Practice set — parcel post",
  },
  "ch-14": { 4: "Premature closure, maturity and death — Time Deposit" },
  "ch-15": { 2: "Premature closure, maturity and death — Monthly Income Scheme" },
};

/** Each mail class is taught ONCE. The PO Guide chapter (ch-02) is the
 *  home of Letter, Letter Card, Post Card, Book Post, Literature for the
 *  Blind and Gyan Post; the India Post website pages for the same classes
 *  (ch-35, ch-36, ch-37) are folded into those same sections instead of
 *  repeating them as separate topics. Periodical Post stays its own part. */
const TOPIC_K_MERGES: Record<number, Array<{ from: string; s: number }>> = {
  2: [{ from: "ch-35", s: 0 }], // Letter
  3: [{ from: "ch-36", s: 0 }], // Letter Card
  4: [{ from: "ch-36", s: 1 }], // Post Card
  5: [{ from: "ch-36", s: 2 }], // Book Post
  6: [{ from: "ch-37", s: 0 }], // Literature for the Blind
  8: [{ from: "ch-37", s: 2 }], // Gyan Post
};
/** Letter's envelope and infringement rules follow the Letter section. */
const TOPIC_K_INSERT_AFTER: Record<number, Pick[]> = {
  2: [
    { from: "ch-35", s: 1 },
    { from: "ch-35", s: 2 },
  ],
};
/** Parts whose sections now live inside another part (their old topic ids
 *  redirect there, so saved progress and links keep working). */
const TOPIC_K_FOLDED = new Set(["ch-35", "ch-36"]);

function topicKPicks(src: string): Pick[] {
  if (src === "ch-02") {
    return sectionsOf(src, TOPIC_K_EXCEPT[src]).flatMap((pick) => {
      const s = (pick as { s: number }).s;
      const merged: Pick = TOPIC_K_MERGES[s]
        ? { merge: [{ from: src, s }, ...TOPIC_K_MERGES[s]], heading: (pick as { heading?: string }).heading }
        : pick;
      return [merged, ...(TOPIC_K_INSERT_AFTER[s] ?? [])];
    });
  }
  if (src === "ch-37") return [{ from: src, s: 1 }];
  return sectionsOf(src, TOPIC_K_EXCEPT[src]);
}

const topicKId = (src: string, i: number) => `mts-p1-k${i + 1}-${short(src).replace(/^ch-\d+-/, "")}`;

const P1_TOPIC_K: TopicSpec[] = P1_TOPIC_K_PARTS.map(([src, title], i) => ({ src, title, id: topicKId(src, i) }))
  .filter(({ src }) => !TOPIC_K_FOLDED.has(src))
  .map(({ src, title, id }, i) => ({
    id,
    letter: `k.${i + 1}`,
    title,
    paper: "Paper I",
    subject: "Products and Services (k)",
    examCode: "MTS",
    source: src,
    classicTail: src !== "ch-37",
    extraTails: src === "ch-02" ? ["ch-35", "ch-36", "ch-37"] : undefined,
    picks: topicKPicks(src),
  }));

/** Old topic (k) ids of the parts folded into k.1. */
const FOLDED_TOPIC_REDIRECTS: Record<string, string> = Object.fromEntries(
  P1_TOPIC_K_PARTS.flatMap(([src], i) =>
    TOPIC_K_FOLDED.has(src) ? [[topicKId(src, i), topicKId("ch-02", 0)]] : [],
  ),
);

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
      { from: "ch-06", s: 5, heading: "Quick-recall vault — delivery" },
      { from: "ch-06", s: 6, heading: "Worked counter cases — delivery" },
      { from: "ch-06", s: 7, heading: "Exam traps — delivery" },
      { from: "ch-06", s: 8, heading: "Practice set — delivery" },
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
    picks: [{ from: "ch-06", s: 4, b: [0], heading: "Refusal and charges in the Guide" }, { section: refusalSection }, { section: refusalExplanationSection }, { section: refusalDrillSection }],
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
    picks: [
      { from: "ch-07", s: 0 }, { from: "ch-07", s: 1 }, { from: "ch-07", s: 3 },
      { from: "ch-07", s: 4, heading: "Quick-recall vault — redirection" },
      { from: "ch-07", s: 5, heading: "Worked counter cases — redirection" },
      { from: "ch-07", s: 6, heading: "Exam traps — redirection" },
      { from: "ch-07", s: 7, heading: "Practice set — redirection" },
    ],
    brief: B(
      "Redirection sends an article on to the addressee's new address. The Guide sets when it is free and when it is charged, and how Poste Restante and undeliverable articles are handled; the 2024 Regulations give today's rules.",
      "A postman redirects mail every day, and the 'free or charged' line is a favourite exam question.",
      "A letter arrives for a family that has moved to another city. It is redirected free; a parcel for the same family pays half the parcel postage."
    ),
  },
  {
    id: "mts-p2-guide-e-change-of-address", letter: "e", title: "Instruction regarding address change", paper: "Paper II", subject: "PO Guide Part I", examCode: "POSTMAN_MG",
    source: "ch-07",
    picks: [{ from: "ch-07", s: 2 }, { section: changeOfAddressExplanationSection }, { section: changeOfAddressDrillSection }],
    brief: B(
      "A person who moves gives written instructions to the post office, and the office redirects his mail for the period allowed. Clauses 72–73 and regulation 69 set the rules.",
      "Without these instructions the postman cannot redirect anything, so the syllabus asks for the procedure separately from redirection itself.",
      "Before moving to Pune, a customer fills the change-of-address request at her delivery office so her letters follow her there."
    ),
  },
  {
    id: "mts-p2-guide-f-deceased", letter: "f", title: "Articles addressed to deceased person", paper: "Paper II", subject: "PO Guide Part I", examCode: "POSTMAN_MG",
    source: "ch-06",
    picks: [{ section: deceasedSection }, { section: deceasedExplanationSection }, { section: deceasedDrillSection }],
    brief: B(
      "An article for a person who has died is treated as unclaimed, unless the postmaster uses his limited discretion to hand it to a near relative (Clause 89; regulation 51).",
      "The postman meets this case at the door; knowing who decides — postmaster or Head of the Circle — is the whole exam point.",
      "A son asks for an ordinary letter addressed to his late father. It is uninsured, nothing valuable, and no one disputes it, so the postmaster may give it to him."
    ),
  },
  {
    id: "mts-p2-guide-g-detention", letter: "g", title: "Liability to detention to certain mails", paper: "Paper II", subject: "PO Guide Part I", examCode: "POSTMAN_MG",
    source: "ch-06",
    picks: [{ section: detentionSection }, { section: detentionExplanationSection }, { section: detentionDrillSection }],
    brief: B(
      "Letters are never held back for heavier mail. If book, pattern or sample packets or parcels would delay the letters, they may wait — one day at the office of posting, and until the next delivery at the office of delivery (Clause 90).",
      "It explains why a postman on a heavy day takes the letters first and the packets on the next delivery.",
      "With a bag full of book packets and only one delivery left, the postman delivers the letters now and the book packets at the next delivery."
    ),
  },
  {
    id: "mts-p2-guide-h-rural-facilities", letter: "h", title: "Facilities provided by Postmen in rural areas", paper: "Paper II", subject: "PO Guide Part I", examCode: "POSTMAN_MG",
    source: "ch-27",
    picks: [{ section: ruralSection }, { section: ruralExplanationSection }, { from: "ch-27", s: 4, b: [0, 1, 2], heading: "The village postman's portfolio" }, { section: ruralDrillSection }],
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
    source: "ch-26", picks: [{ from: "ch-26", s: 0, b: [0, 1, 2] }, { section: headPostmanDrillSection }],
    brief: B("Rule 86 gives larger offices one or more head postmen: they carry cash to and from the treasury or bank, take out returned articles, cover absent postmen, escort high-value rounds and check postmen's work.", "The head postman is the first supervisor in the delivery branch — Paper II asks his duties one by one.", "With several insured articles of large value on one beat, the postmaster orders the head postman to accompany the postman."),
  },
  {
    id: "mts-p2-vol6-b-knowledge-of-postal-business", letter: "b", title: "Knowledge of Postal Business", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 0, b: [3], heading: "The knowledge standard — Rule 87" }, { section: knowledgeExplanationSection }, { section: knowledgeDrillSection }],
    brief: B("Rule 87 lists what every postman must know by heart — postage rates, e-M.O. commission, insurance and registration fees — and the forms he must be able to fill.", "At the doorstep the postman is the Department; a wrong answer from him is the Department's wrong answer.", "A customer asks the postman how much it costs to send ₹1,000 by e-M.O.; he must know the commission without going back to the office."),
  },
  {
    id: "mts-p2-vol6-c-supply-of-forms", letter: "c", title: "Supply of forms to be carried out", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 0, b: [4], heading: "A counter in the bag — Rule 88" }, { section: supplyFormsExplanationSection }, { section: supplyOfFormsDrillSection }],
    brief: B("Rule 88: a postman going out on his beat carries a small stock of value-payable forms in his bag and supplies them to the public when required.", "It is a one-rule topic and a one-line exam question: which forms, and where they are carried.", "A shopkeeper wants to send goods by V.P.; the postman hands him the form from his bag."),
  },
  {
    id: "mts-p2-vol6-d-sale-of-stamps", letter: "d", title: "Sale of stamps", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ section: saleOfStampsSection }, { section: saleOfStampsExplanationSection }, { section: saleOfStampsDrillSection }],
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
    source: "ch-26", picks: [{ from: "ch-26", s: 1, b: [7], heading: "Addresses to be noted — Rule 90" }, { section: addressExplanationSection }, { section: addressDrillSection }],
    brief: B("Rule 90: the postman notes the addressee's name on any article whose address is in a language he cannot read, never takes articles for another postman's beat (except a deposit article for enquiry), and never passes articles to another postman without the delivery Assistant's permission.", "Small as it is, the rule is asked word for word in Paper II.", "A Tamil-speaking postman in Hyderabad gets a letter addressed in Telugu script; he writes the addressee's name on it before going out."),
  },
  {
    id: "mts-p2-vol6-g-damaged-articles", letter: "g", title: "Damaged articles to be noticed", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 1, b: [8], heading: "Damaged articles — Rule 91" }, { section: damageExplanationSection }, { section: damageDrillSection }],
    brief: B("Rule 91: the postman must examine every article given to him and report at once any that is damaged or tampered with — before he signs for it.", "Once he accepts a damaged article without comment, the damage becomes his responsibility.", "A registered packet has a torn corner; the postman points it out before signing, and the office records the damage."),
  },
  {
    id: "mts-p2-vol6-h-receipts-for-articles", letter: "h", title: "Receipts for articles issued for delivery", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 2, b: [0, 1, 2, 3, 4] }, { section: receiptsIssuedExplanationSection }, { section: receiptsIssuedDrillSection }],
    brief: B("Rule 92: the postman signs the registered and parcel abstracts and the other registers for what he takes out, and the office limits how much cash and value he may carry.", "Before the round starts, the office takes its own proof from the postman.", "The postman signs Form R.P. 33 for twelve registered letters before leaving; at night he must account for all twelve."),
  },
  {
    id: "mts-p2-vol6-i-book-of-receipts-intimations", letter: "i", title: "Book of receipts for intimations and notices delivery", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 2, b: [5, 6], heading: "Receipts for intimations and notices — Rule 93" }, { section: rp53ExplanationSection }, { section: rp53DrillSection }],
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
    source: "ch-26",
    picks: [
      { from: "ch-26", s: 3, b: [0, 1], heading: "Money before the article — Rule 95" },
      { from: "ch-26", s: 3, b: [8], heading: "Pay, Sign, Stay — the Guide's three prohibitions (Clause 48)" },
      { section: realisationExplanationSection },
      { from: "ch-26", s: 3, b: [10], heading: "Worked case — the customs-due parcel at the last house" },
    ],
    brief: B("Rule 95: no article on which postage, customs duty or any other sum is due may be handed over until the amount is paid in full.", "Money first, article second — the shortcut of delivering now and collecting later is forbidden.", "A customs-due parcel: the addressee offers to pay tomorrow; the postman brings the parcel back."),
  },
  {
    id: "mts-p2-vol6-l-receipts-for-registered", letter: "l", title: "Receipts of addresses for registered", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26",
    picks: [
      { from: "ch-26", s: 3, b: [2], heading: "The receipt before the article — Rule 96" },
      { section: receiptsExplanationSection },
      { from: "ch-26", s: 3, b: [3, 4, 5, 9], heading: "The fine print — ink, 'care of' covers and the list procedure" },
    ],
    brief: B("Rule 96: the postman is responsible for getting a proper receipt and acknowledgement for every registered and insured article he delivers, including 'care of' covers and lists.", "The receipt is the Department's only proof of delivery.", "A registered letter 'care of' a hostel warden is signed for by the warden, and the postman records it exactly as the rule says."),
  },
  {
    id: "mts-p2-vol6-m-illiterate-pardanashin", letter: "m", title: "Delivery to illiterate addressees, Pardanashin women", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 3, b: [6], heading: "Illiterate addressees — Rules 97 and 98" }, { section: attestationExplanationSection }, { section: pardanashinSection }],
    brief: B("For a registered article, an illiterate addressee's seal or mark is attested by the postman (Rule 97); for an insured article, the thumb-impression is taken before a resident witness who signs (Rule 98). A pardanashin woman without a written agent has her signature or mark attested by a respectable witness, to whom the article is delivered (PO Guide Clause 39).", "The rules protect people who cannot sign or come to the door — and the examiner always asks who attests.", "An illiterate villager receives an insured parcel; his thumb-impression is taken and a neighbour who lives there signs as witness."),
  },
  {
    id: "mts-p2-vol6-n-insured-to-minors", letter: "n", title: "Delivery of insured articles addressed to minors", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 3, b: [7], heading: "The insured article for a minor — Rule 99" }, { section: minorInsuredExplanationSection }, { section: minorInsuredDrillSection }],
    brief: B("Rule 99: an insured article addressed to a minor is delivered to the minor himself, in the presence of the person in whose care he is living, who attests the minor's signature or thumb-impression.", "Insurance means value; the rule keeps the delivery with the child but makes the caretaker vouch for it.", "An insured packet for a 12-year-old is handed to the child while his mother watches and attests his signature."),
  },
  {
    id: "mts-p2-vol6-o-payment-of-emo", letter: "o", title: "Payment of e-Money Orders", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 4, b: [0, 1, 2, 3, 4, 7, 8, 9, 10, 11] }],
    brief: B("Rules 100–101 script the payment of an e-M.O. like a small ceremony: identify the payee, take the signature, pay in his presence, never take a commission — and pay by pay order where allowed.", "The e-M.O. is the highest-proof item a postman carries; each step of the rule is an exam statement.", "A pensioner receives her pension e-M.O.; the postman pays the full amount and refuses the tip she offers."),
  },
  {
    id: "mts-p2-vol6-p-emo-to-minors", letter: "p", title: "e-Money Orders addressed to minors", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 4, b: [5], heading: "e-M.O.s addressed to minors — Rule 102" }, { section: emoMinorExplanationSection }, { section: emoMinorDrillSection }],
    brief: B("Rule 102 has three cases: a young minor living with a parent or guardian — pay the parent or guardian; no guardian can be found — pay the caretaker against an indemnity agreement; a minor old enough to understand — pay the minor himself.", "A minor's receipt may not protect the Post Office, so the rule decides who signs and when an indemnity is needed.", "An e-M.O. for a 6-year-old living with his grandmother, his parents untraceable, is paid to her only after she signs the indemnity agreement."),
  },
  {
    id: "mts-p2-vol6-q-lunatics", letter: "q", title: "Payment of e-MO and delivery of registered letters to lunatics", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-26", picks: [{ from: "ch-26", s: 4, b: [6], heading: "Payees who cannot sign or understand — Rules 103-104" }, { section: lunaticsExplanationSection }, { section: lunaticsDrillSection }],
    brief: B("Rule 104 sorts persons of unsound mind into four classes. Only where a court has appointed a Manager is the article delivered or the e-M.O. paid — to the Manager; in the other cases it is returned to the sender or remitter under proper advice. Rule 103 covers payees without hands or fingers.", "These are the cases where the normal signature rule cannot work, and the four classes are asked directly.", "A registered letter arrives for a person whose estate is run by a court-appointed Manager; it is delivered to the Manager."),
  },
  {
    id: "mts-p2-vol6-r-village-postman", letter: "r", title: "Duties of Village Postman", paper: "Paper II", subject: "Postal Manual Volume VI Part III", examCode: "POSTMAN_MG",
    source: "ch-27", classicTail: true,
    picks: [{ section: villagePostmanRuleSection }, { section: villagePostmanExplanationSection }, { from: "ch-27", s: 4, b: [3, 4, 5, 6], heading: "The village beat" }, { section: villagePostmanDrillSection }],
    brief: B("A postman whose beat runs beyond one town or village takes on the village postman's duties: the visit book Ms. 86, booking of registered letters on the road, and the rural counter.", "Most of India's delivery points are rural; Paper II asks what the village postman keeps and does.", "Each village on the beat signs the visit book, proving the postman actually went there that day."),
  },
];

const P2_VOL7: TopicSpec[] = [
  { id: "mts-p2-vol7-a-stamps-and-seals", letter: "a", title: "Stamps and Seals", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24",
    picks: [{ from: "ch-24", s: 0, b: [0, 1, 2, 3, 4, 12], heading: "Stamps and seals — the set's kit (Rule 20)" }],
    brief: B("Rule 20: every set of a sorting mail office draws its date stamps and seals, including the insurance seal kept in its locked box.", "Seals prove that a bag was not opened; who holds them is an exam favourite.", "Before the trip the Head Sorting Assistant signs for the set's stamps and the boxed insurance seal.") },
  { id: "mts-p2-vol7-b-portfolio", letter: "b", title: "Portfolio and its contents", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24",
    picks: [{ from: "ch-24", s: 0, b: [5, 6, 7, 8], heading: "The portfolio and its books (Rules 21-22)" }, { section: portfolioExplanationSection }, { section: portfolioDrillSection }],
    brief: B("Rules 21–22: the portfolio is the set's locked toolbox, always in the personal custody of the Head Sorting Assistant or Mail Guard, with the books each set must carry.", "If the portfolio is lost, the set loses its authority to work — hence the custody rule.", "The Mail Guard keeps the portfolio with him even during a halt at a station."), },
  { id: "mts-p2-vol7-c-stationery", letter: "c", title: "Stationery", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24",
    picks: [{ from: "ch-24", s: 0, b: [9, 10, 11], heading: "Stationery — a day's stock at a time (Rule 23)" }, { section: stationeryDrillSection }],
    brief: B("Rule 23: stationery is drawn a day's stock at a time and carried in the hand bag.", "A one-rule topic; the 'day's stock' and the hand bag are what is asked.", "The set draws exactly one trip's labels, forms and twine from the Record Office."), },
  { id: "mts-p2-vol7-d-daily-report", letter: "d", title: "Preparation of daily report", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24",
    picks: [{ from: "ch-24", s: 1 }],
    brief: B("Rules 26–29: the Head Sorting Assistant reports every irregularity of the trip to the Superintendent in the daily report.", "The report is how the Division learns of defective seals, late mails and shortages.", "A bag arrives with a broken seal; it goes into the daily report the same day.") },
  { id: "mts-p2-vol7-e-mail-abstract", letter: "e", title: "Mail Abstract", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24",
    picks: [{ from: "ch-24", s: 2 }, { section: mailAbstractExplanationSection }, { section: mailAbstractDrillSection }],
    brief: B("Rules 39 and 46: the mail abstract is the trip's balance sheet — every mail and bag received and dispatched, in two parts.", "It proves the set handed over everything it received.", "At the end of the trip the abstract balances: bags received equal bags dispatched plus bags in hand.") },
  { id: "mts-p2-vol7-f-exchange-of-mails", letter: "f", title: "Exchange of Mails", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24", extraTails: ["ch-21"],
    picks: [{ from: "ch-24", s: 3, b: [0, 1, 2, 3], heading: "Exchange of mails — Rule 40 and its custody details" }, { from: "ch-21", s: 0 }, { from: "ch-21", s: 3 }, { from: "ch-21", s: 4 }],
    brief: B("Rule 40: at every interchange the set takes first and gives first, against receipts. The RMS network, the kinds of mail bags and the rule for interruptions explain the setting.", "Exchange is where bags most often go missing, so the procedure is exact.", "At a station halt the Mail Guard receives the incoming bags and signs for them before handing over his own."), },
  { id: "mts-p2-vol7-g-cage-tb", letter: "g", title: "Cage TB", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24",
    picks: [{ from: "ch-24", s: 3, b: [4, 5], heading: "The Cage T.B. — Rule 41" }, { section: cageTbExplanationSection }, { section: cageTbDrillSection }],
    brief: B("Rule 41: the Cage T.B. is the transit bag kept in the cage of the van for articles that arrive too late to be sorted.", "A small rule with a well-known trap about where the Cage T.B. is addressed.", "Late letters handed in at the last station go into the Cage T.B. instead of being left unsorted."), },
  { id: "mts-p2-vol7-h-disposal-of-mails", letter: "h", title: "Disposal of Mails addressed to a section or a mail office", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24", extraTails: ["ch-22"],
    picks: [{ from: "ch-24", s: 3, b: [6, 10], heading: "Disposal of mails addressed to the section or a mail office (Rules 42-43)" }, { from: "ch-21", s: 1 }, { from: "ch-25", s: 2 }, { from: "ch-22", s: 0 }, { from: "ch-22", s: 1 }, { from: "ch-22", s: 4 }],
    brief: B("Rules 42–43: bags addressed to the section itself are opened and worked; those for a mail office are handled as that office directs. The kinds of RMS units, the transit network and sorting explain where each bag goes.", "Knowing whether to open or forward a bag is the core skill of a set.", "A bag labelled to the section is opened and sorted on the train; one labelled to a Transit Mail Office travels on closed."), },
  { id: "mts-p2-vol7-i-closing-transit-bags", letter: "i", title: "Closing of transit bags", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24", extraTails: ["ch-25"],
    picks: [{ from: "ch-24", s: 3, b: [7, 8, 11], heading: "Closing of transit bags (Rule 45)" }, { from: "ch-25", s: 0 }, { from: "ch-25", s: 1 }, { from: "ch-22", s: 2 }, { from: "ch-22", s: 3 }],
    brief: B("Rule 45: transit bags are closed, labelled and sealed exactly as prescribed. Bundles, check-slips and the bag family show what goes inside.", "A wrongly closed bag goes to the wrong place or can be opened unnoticed.", "The set ties the labelled bundles, puts in the check-slips, closes the bag and seals it before the train stops."), },
  { id: "mts-p2-vol7-j-mail-guard-duties", letter: "j", title: "Duties and responsibilities of Mail Guard/Agent", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24", classicTail: true,
    picks: [{ from: "ch-24", s: 4, b: [0, 1, 2], heading: "The Mail Guard's charge — Rule 105" }, { from: "ch-24", s: 3, b: [9], heading: "Order in the van" }, { from: "ch-21", s: 2 }, { from: "ch-25", s: 3 }],
    brief: B("Rule 105: the Mail Guard or Mail Agent answers for the receipt, custody and delivery of every mail in his charge. The set, its departments and its vocabulary follow.", "This is the Mail Guard's own job description — the core of the Mail Guard paper.", "From the moment he signs for the first bag until he hands over the last, every loss in the van is the Mail Guard's to explain."), },
  { id: "mts-p2-vol7-k-final-duties", letter: "k", title: "Final duties before quitting Van or office", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24",
    picks: [{ from: "ch-24", s: 4, b: [3], heading: "Final duties before quitting the van or office — Rule 115" }, { section: finalDutiesExplanationSection }, { section: finalDutiesDrillSection }],
    brief: B("Rule 115 lists what the Mail Guard must finish before he leaves the van or office.", "A trip isn't over until these steps are done — the exam asks them in order.", "Before leaving the van the Mail Guard checks that no bag or article is left behind and hands over the portfolio."), },
  { id: "mts-p2-vol7-l-a-and-b-orders", letter: "l", title: "‘A’ order and ‘B’ order", paper: "Paper II", subject: "Postal Manual Volume VII", examCode: "POSTMAN_MG", source: "ch-24",
    picks: [{ from: "ch-24", s: 4, b: [4, 5, 6, 7], heading: "The 'A' order and the 'B' order (Rules 137 and 142)" }, { section: ordersExplanationSection }, { section: ordersDrillSection }],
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
  const map: Record<string, string> = { ...FOLDED_TOPIC_REDIRECTS };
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
