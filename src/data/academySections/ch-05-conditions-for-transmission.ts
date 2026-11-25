/**
 * DAK 360 — Chapter 5 — Conditions for Transmission by Post
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium v2 chapter — the conditions an article must satisfy before the
 * post accepts it: packing and sealing (PO Guide Part I, Section I,
 * Clauses 15-16), valuables insured (Clause 17), the prohibited and
 * restricted lists, the weight and size ladder, the priority of letters
 * (Clause 90) and the address rules (Clause 26).
 *
 * Authoring rules obeyed here (see ./PLAYBOOK.md):
 *   1. Ordered by the Guide's own logic — the preparation trilogy first
 *      (pack strong, seal safe, insure if valuable), then the two lists
 *      that stand guard at the counter, then the limits, the priority rule
 *      and the address.
 *   2. Study-pack and enrichment material (Manual Vault extracts, official
 *      tables, case studies, exam traps, rapid-fire lines, extended rules)
 *      is woven into the exact concepts it belongs to — nothing homeless,
 *      nothing repeated.
 *   3. Sub-headings are concept cards; the booking of a valuable is a steps
 *      block; the Guide's clauses are quoted verbatim with plain-English
 *      decodes; the two lists and the limits land as tables and diagrams.
 *
 * Facts policy: every figure below is printed in PO Guide Part I or carried
 * in the chapter's study pack, enrichment or visual pack. No emoji, English
 * only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Not everything can go in the post, and not everything that can go in may travel as it pleases. PO Guide Part I, Section I sets the conditions an article must satisfy before the post accepts it: pack it strong, seal it safe, insure it if valuable — then two lists stand guard (what can never be posted, and what can be posted only under stated conditions), followed by the weight and size ladder, the priority of letters and the rules for the address itself.",
  why: "Mail travels in closed bags, in trains and aircraft, often for days: a leaky bottle can destroy a bag, an explosive can kill, and a poorly packed fragile item should never be accepted. The conditions protect postal staff, the laws of the land and the customer's own property — and the examiner asks them year after year.",
  example: "A Pune jeweller wants to send a gold chain to Mumbai. He cannot drop it in a letterbox: gold travels only when insured — packed in a strong envelope, its value declared, the article registered and insured for the actual value, and sealed with the Department's insurance seal at the counter in his presence. A student next in line wants to post a bottle of perfume to his sister and is refused outright — perfume is inflammable, and inflammables are prohibited. Two articles, two different doors.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the preparation rules, clauses 15-16
  // ==========================================================================
  {
    heading: "Packing and sealing",
    source: "Syllabus topic · PO Guide Part I, Section I — Clauses 15-16",
    blocks: [
      {
        kind: "para",
        text: "Before an article is posted anywhere, three preparation rules apply — pack it strong, seal it safe, insure it if valuable. The first two are this section's business, in the Guide's own order; the third belongs to the valuables rule that follows. One plain fact of postal life drives them all: once accepted, an article is stamped, squeezed and rubbed inside mail bags for days, and it must be packed to survive that treatment.",
      },
      {
        kind: "quote",
        label: "Clause 15 — Packing (as printed in the Guide)",
        text: "(1) Every letter, packet or parcel has to be stamped with the date stamps of at least two post offices and is liable to a great deal of pressure and friction in the mail bags during transit. All articles, therefore, which are likely to suffer from stamping or pressure should be packed in strong covers. The post office cannot take any special precautions to secure the safety of fragile articles. When wax-cloth is used for the protection of a parcel, packet or letter, it should be used as an inside cover, or there should at least be sufficient strong paper securely fastened outside the wax-cloth to receive the impression of the post office date-stamps, and any postage stamps which have to be affixed to the article. (2) Special rules regarding the packing of particular classes of articles are given in the clauses relating to those articles. These rules are absolute rules, for the breach of which a penalty is prescribed in each case. However, every letter, packet or parcel should be closed in such a manner that it does not give rise to sharp edges which may expose officials to injury, damage correspondence or hinder postal operations.",
        decode: "Packing is the sender's job. Strong covers for anything crushable; wax-cloth inside — or under strong outer paper — so date-stamps and postage stamps have a surface to bite on; no sharp edges that could injure a handler or damage other mail. And the Post Office gives fragile articles no special care: the inscription FRAGILE is a handling instruction, not a promise.",
        source: "PO Guide Part I, Section I — Clause 15",
      },
      {
        kind: "concept",
        title: "Built for the mail bag",
        lead: "Why packing standards exist at all",
        body: [
          "Every letter, packet or parcel is stamped with the date stamps of at least two post offices and then suffers pressure and friction inside the mail bags in transit. Whatever is likely to suffer from that treatment must be packed in strong covers — and the Post Office cannot take any special precautions to secure the safety of fragile articles, which should bear the inscription FRAGILE on all sides.",
          "Packing is a booking condition, not advice: the Department may refuse an article not packed consistently with its safe transmission through the post. The special packing rules for particular classes of articles are absolute rules, each with a prescribed penalty for breach.",
        ],
        points: [
          "At least two post offices' date stamps — plus pressure and friction in the bags",
          "Fragile articles — marked FRAGILE on all sides; no special precautions from the Post Office",
          "Class-specific packing rules — absolute, penalty-backed",
          "The Department may refuse unsafely packed articles",
        ],
        source: "PO Guide Part I, Section I — Clause 15 + Post Office Rules — packing conditions",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Packing by contents — liquids, perishables, parcels",
        lead: "Each fragile class of contents has its own rule",
        body: [
          "Liquids and substances which easily liquefy must be sent in double containers with absorbent material between the two walls, so a leak is contained before it touches a neighbour's mail. Perishable articles travel in ventilated packing and are marked PERISHABLE.",
          "Parcels are packed in wood, hardboard, cardboard or stout canvas and bound with rope or steel strap to bear stacking. Where wax-cloth is used for protection it belongs inside, or strong paper must be securely fastened outside it, so the date-stamps and postage stamps have a surface that will take them.",
        ],
        points: [
          "Liquids — double containers, absorbent material between",
          "Perishables — ventilated packing, marked PERISHABLE",
          "Parcels — wood, hardboard, cardboard or stout canvas; rope or steel strap",
          "Wax-cloth — an inside cover, or under securely fastened strong paper",
        ],
        source: "PO Guide Part I, Section I — Clause 15",
        origin: "book",
      },
      {
        kind: "quote",
        label: "Clause 16 — Sealing (as printed in the Guide)",
        text: "The public are advised not to use sealing wax for seals outside unregistered letters and packets, except when such seals are necessary for the protection of the articles to which they are applied. When sealing wax is used for seals outside unregistered letters and packets, a piece of tissue or other thin paper should be laid on the wax before the seal is applied, as otherwise both the articles themselves and those with which they come in contact in transit are liable to injury from the sealing wax adhering to other articles. The precaution recommended is specially necessary in the case of articles for foreign countries, which have for several days to pass through very hot climates.",
        decode: "Advice, not prohibition: wax on the outside of unregistered mail is discouraged unless the seal genuinely protects the article. Where wax is used, lay tissue or thin paper over it before sealing — melted wax otherwise glues itself to neighbouring articles, a risk the Guide stresses for foreign-bound mail crossing hot climates for days.",
        source: "PO Guide Part I, Section I — Clause 16",
      },
      {
        kind: "concept",
        title: "Sealing — wax for the public, the Department's seal for the accountable services",
        lead: "Tissue over wax; and the insured cover is never sealed at home",
        body: [
          "For the ordinary sender the rule is a caution: sealing wax on the outside of unregistered letters and packets is discouraged except where the seal is genuinely necessary to protect the article, and when wax is used, a slip of tissue or similar thin paper goes on the wax before the seal. The precaution matters most for articles for foreign countries, which pass for several days through very hot climates.",
          "The discipline is stricter for the accountable services. A registered cover is sealed at booking, and an insured cover is sealed with the Department's seal at the counter in the sender's presence — a sender who seals an insured cover beforehand has booked nothing.",
        ],
        points: [
          "Wax on unregistered mail — only where genuinely necessary",
          "Tissue or thin paper over the wax — specially for foreign-bound articles",
          "Registered cover — sealed at booking",
          "Insured cover — the Department's seal, at the counter, in the sender's presence",
        ],
        source: "PO Guide Part I, Section I — Clause 16",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the single-packed shampoo",
        text: "A small-scale seller presents a parcel of shampoo bottles, each wrapped in a single thin polythene. The counter assistant refuses to book it as packed: liquids must travel in double containers with absorbent material between the two layers, so that a breakage inside cannot leak onto other mail in the bag. The seller returns with screw-capped bottles inside sealed polythene, cushioned with absorbent padding in a stout outer box — and the parcel is accepted. Lesson: for liquids, double packing is a booking condition, not a suggestion.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the valuables rule, clause 17
  // ==========================================================================
  {
    heading: "Posting of coins etc.",
    source: "Syllabus topic · PO Guide Part I, Section I — Clause 17",
    blocks: [
      {
        kind: "para",
        text: "The third preparation rule protects the sender's own property. Clause 17 names the classes of valuables that can travel by the inland post only when insured — and its appended Explanation, sorting out what counts as gold, coin, notes and jewellery, is a favourite with examiners.",
      },
      {
        kind: "quote",
        label: "Clause 17 — Posting of coins etc. (as printed in the Guide)",
        text: "Coin, bullion, precious stones, jewellery, articles of gold or silver and currency or Bank Notes, can be sent by the Inland Post, only insured. By sending articles of value in unregistered letters or unregistered parcels, the senders not only ran the risk of losing their property but also expose to temptation every person through whose hands the articles pass. EXPLANATION: In this rule, the expression \"articles of gold or silver\" includes articles made wholly or partly of gold or silver, but not coins and electro or other plated goods. The expression \"Coin\" does not include cut counterfeit coins remitted on behalf of the Currency Departments and Mints. The expression \"Currency Notes\" does not include defaced notes (i.e. notes from which the signature has been cut off after cancellation), remitted on behalf of the Currency Department. The expression \"jewellery\" includes watches the cases of which are entirely or mainly composed of gold, silver or platinum.",
        decode: "Everything of value — money metals, gems, ornaments, notes — travels by inland post only when insured. A sender who entrusts valuables to unregistered mail gambles with his own property and lays temptation in the path of every handler. Learn the Explanation's boundaries: plated goods are never gold or silver articles; cut counterfeit coins going back to the Mints are not coin; defaced notes going back to the Currency Department are not currency notes; and a watch is jewellery when its case is all or mostly gold, silver or platinum.",
        source: "PO Guide Part I, Section I — Clause 17",
      },
      {
        kind: "concept",
        title: "Valuables travel only when insured",
        lead: "The named classes, and why registration alone is not enough",
        body: [
          "Coin, bullion, precious stones, jewellery, articles of gold or silver, and currency or bank notes can be sent by the inland post only when insured. A sender who entrusts such articles to unregistered mail not only risks his own property but exposes to temptation every person through whose hands the article passes.",
          "Registration alone does not satisfy the rule — insurance, with the value declared, is what the law demands for the named valuables.",
        ],
        points: [
          "The named classes — coin, bullion, precious stones, jewellery, gold or silver articles, currency and bank notes",
          "Only insured — registration alone is not enough",
          "Unregistered valuables — the sender's risk, and temptation for every handler",
        ],
        source: "PO Guide Part I, Section I — Clause 17",
        origin: "book",
      },
      {
        kind: "steps",
        title: "Booking a valuable — the counter sequence",
        items: [
          {
            title: "Pack it strong",
            text: "The article goes into a strong envelope or cover built to survive the mail bag.",
          },
          {
            title: "Declare the value",
            text: "The sender declares the article's value at the counter — insurance follows the declared value.",
          },
          {
            title: "Register and insure",
            text: "The article is registered and insured for the actual value; for the named valuables, insurance is compulsory, not optional.",
          },
          {
            title: "Seal it with the Department's seal",
            text: "The insured cover is sealed with the Department's insurance seal at the counter itself, in the sender's presence — never sealed beforehand at home.",
          },
        ],
        source: "PO Guide Part I, Section I — Clause 17 + the booking of insured articles",
      },
      {
        kind: "list",
        title: "The Explanation, decoded",
        items: [
          "Articles of gold or silver — made wholly or partly of those metals; never coins, never electro or other plated goods",
          "Coin — cut counterfeit coins remitted on behalf of the Currency Departments and Mints are outside the term",
          "Currency notes — defaced notes (signature cut off after cancellation) remitted for the Currency Department are outside the term",
          "Jewellery — includes watches whose cases are entirely or mainly composed of gold, silver or platinum",
        ],
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The Explanation as the examiner sees it",
        text: "Three boundary questions recur. Are plated goods articles of gold or silver? No — only articles made wholly or partly of the metals count. Is a gold-cased watch jewellery? Yes, when the case is entirely or mainly gold, silver or platinum. Can gold jewellery go by plain registered post? No — insured post is compulsory for valuables; registration alone is not enough.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the two lists that stand guard
  // ==========================================================================
  {
    heading: "Prohibited vs restricted articles",
    source: "Syllabus topic · PO Guide Part I, Section I",
    blocks: [
      {
        kind: "para",
        text: "Beyond packing, two lists stand guard before anything enters the post: the prohibited articles, which can never be posted at all, and the restricted articles, which travel only under stated conditions — insurance for valuables, a prescription for medicines, a permit for the permitted live creatures. The counter assistant works through both lists, then the size and weight limits and the address, before an article is accepted; the gates close on everything that fails.",
      },
      {
        kind: "quote",
        label: "Manual Vault — prohibited articles",
        text: "No person shall send by post any explosive, inflammable or dangerous substance, any obscene article, print or photograph, any lottery ticket or advertisement of a lottery, any article whose transmission is prohibited by law, or any live animal (except as permitted); posting a prohibited article is an offence.",
        decode: "Prohibited means never — no fee, no packing, no permit can make it postable. The list protects three things: postal staff, the other mail in the bag, and the law of the land.",
        source: "PO Guide Part I — Conditions for Transmission",
      },
      {
        kind: "table",
        title: "Prohibited vs restricted articles",
        columns: ["Article", "Status", "Condition for sending"],
        rows: [
          ["Explosives, inflammables, acids", "Prohibited", "Cannot be posted at all — offence"],
          ["Obscene articles, lottery tickets", "Prohibited", "Cannot be posted at all — offence"],
          ["Counterfeit currency, stamps, narcotics", "Prohibited", "Illegal under law; detention and prosecution"],
          ["Live animals", "Prohibited", "Never — except the permitted live creatures below"],
          ["Live bees, leeches, silkworms, scientific parasites", "Restricted", "Permit from the Head of the Circle + prescribed packing"],
          ["Gold coin, bullion, jewellery, precious stones", "Restricted", "Only by insured post, with declared value"],
          ["Medicines", "Restricted", "Valid prescription and proper packing"],
          ["Perishable articles", "Restricted", "Ventilated packing and PERISHABLE marking"],
        ],
        note: "Prohibited = never, under any condition. Restricted = yes, if the stated condition is met.",
        source: "PO Guide Part I, Clause 17 and related conditions",
      },
      { kind: "diagram", diagramId: "ch05-prohibited-restricted" },
      {
        kind: "concept",
        title: "The live-creatures exception",
        lead: "The only livestock the post carries, and its double gate",
        body: [
          "Live animals are prohibited — but the rule carries one narrow opening. Live bees, leeches and silkworms, and parasites and destroyers of noxious insects for scientific purposes, may be transmitted by post, under permit from the Head of the Circle and in the prescribed packing.",
          "Note the double gate: the creature must be on the permitted list AND travel under a proper permit with prescribed packing. Bees without a permit are as unacceptable as puppies — and the examiner asks exactly this pair.",
        ],
        points: [
          "Permitted creatures — bees, leeches, silkworms, parasites and destroyers of noxious insects for science",
          "Permit — from the Head of the Circle",
          "Packing — as prescribed",
          "Everything else alive — prohibited",
        ],
        source: "PO Guide Part I — Conditions for Transmission",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Consequences of violation — two different fates",
        lead: "Detention and prosecution, or a return with the reason endorsed",
        body: [
          "A prohibited article detected in transit is detained — it goes to the Returned Letter Office — the sender is informed, and may face prosecution. A restricted article sent without complying with its conditions is simply returned to the sender with the reason noted.",
          "Two different fates, and the examiner pairs them deliberately: prohibited articles bring detention and possible prosecution; non-compliant restricted articles come home.",
        ],
        points: [
          "Prohibited, detected in transit — detained, sender informed, prosecution possible",
          "Restricted, sent non-compliantly — returned to the sender with the reason endorsed",
        ],
        source: "PO Guide Part I — Conditions for Transmission",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The right of inspection",
        lead: "The counter question is the law",
        body: [
          "The Department reserves the right to open and inspect any article to verify its contents, in the presence of the sender where possible. Refusal to permit inspection results in refusal of booking.",
          "The counter question 'What is inside?' is not curiosity — it is the law. If the sender will not say or show, the article does not enter the system.",
        ],
        points: [
          "The right — to open and inspect any article, the sender present where possible",
          "Refusal to permit inspection — refusal of booking",
        ],
        source: "PO Guide Part I — Conditions for Transmission",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Infected articles and service mail",
        lead: "Disease barred without disinfection; the Government's own lanes",
        body: [
          "No article infected with a communicable disease shall be transmitted by post unless properly disinfected and certified — a letter from a sickroom can carry disease to a postman's hands. Disinfection first, transmission after.",
          "Government departments may send certain restricted articles — arms and ammunition for the police, medical samples for health departments — under special service stamps and special packaging, subject to separate rules. The rules for the public and for service mail are not identical.",
        ],
        points: [
          "Infected articles — barred unless properly disinfected and certified",
          "Service mail — restricted articles for official purposes, under special service stamps and separate rules",
        ],
        source: "PO Guide Part I — Conditions for Transmission",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the perfume that could not be cured by packing",
        text: "A student wants to send his sister a bottle of perfume for her birthday. The counter assistant refuses it outright: perfume is inflammable, and inflammable substances are prohibited — no packing, fee or declaration can make them acceptable. The student then asks about the gold ring in his other pocket; that, the assistant explains, is merely restricted: it can travel, but only by insured post with declared value. Two articles, two different doors. Lesson: prohibited means no conditions can help; restricted means conditions must be met.",
      },
      { kind: "diagram", diagramId: "ch05-counter-gates" },
      {
        kind: "callout",
        tone: "exam",
        title: "The gates, and one letter-box exception",
        text: "Prohibited articles can never be posted — no cure; restricted articles can, on stated conditions — insured post, permit, prescription. Live animals are prohibited, but bees, leeches, silkworms and scientific parasites are the permitted exception, and even they need a permit from the Head of the Circle. And remember where the gates apply: train and steamer letter boxes accept only prepaid unregistered articles, subject to late fee — never registered, insured or parcel articles.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — the weight and size ladder, and the priority of letters
  // ==========================================================================
  {
    heading: "The weight and size ladder",
    source: "Syllabus topic · PO Guide Part I — weight and size limits by class",
    blocks: [
      {
        kind: "para",
        text: "What the bag can carry is fixed by a ladder of ceilings, one rung per class of article. The limits are worth learning rung by rung — they protect the bag and the sorter, and what exceeds its class must be split, or re-booked in the class built for its weight.",
      },
      {
        kind: "table",
        title: "Weight and size limits by article (inland)",
        columns: ["Article", "Weight limit", "Other limit or condition"],
        rows: [
          ["Letter", "2 kg", "Communication in a closed cover"],
          ["Postcard", "Prescribed size 14 x 9 cm", "Pre-paid card"],
          ["Pattern and sample packet", "2 kg", "Trade samples"],
          ["Book packet", "5 kg", "Printed matter only, no written communication"],
          ["Blind literature", "7 kg", "Transmitted free of postage"],
          ["Parcel", "35 kg", "No dimension over 1 m; length plus girth not over 1.5 m"],
        ],
        source: "PO Guide Part I (conditions of transmission)",
      },
      {
        kind: "concept",
        title: "Reading the ladder",
        lead: "From a 2-kilogram letter to a 35-kilogram parcel",
        body: [
          "The ladder climbs from the letter at 2 kilograms to the inland parcel at 35 kilograms, and two entries stand out for the examiner. Blind literature alone travels free of postage, up to its 7-kilogram limit; and the postcard is fixed by size rather than weight — its prescribed size is 14 by 9 centimetres.",
          "Parcels carry a size limit as well as a weight limit: no single dimension beyond 1 metre, and the length plus girth together not beyond 1.5 metres. These ceilings protect the bag and the sorter — what exceeds its class must be split, or re-booked in the class built for its weight.",
        ],
        points: [
          "Letter and pattern or sample packet — 2 kg each",
          "Book packet — 5 kg; blind literature — 7 kg, and free of postage",
          "Parcel — 35 kg; no dimension over 1 m, length plus girth not over 1.5 m",
          "Postcard — prescribed size 14 x 9 cm",
        ],
        source: "PO Guide Part I — weight and size limits by class",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch05-weight-packing" },
      {
        kind: "quote",
        label: "Clause 90 — the priority of letters (as printed in the Guide)",
        text: "In cases where the transmission or delivery of letters would be delayed by the dispatch or delivery at the same time of books pattern or sample packets (other than registered newspapers) or parcels, such articles may be held back in the office of posting for a period not exceeding one day. These articles, excepting parcels, may also be held over till the next delivery in the office of delivery.",
        decode: "Letters ride first. When the mail is heavy, books, pattern and sample packets and parcels may wait — up to one day at the office of posting, and (except parcels) till the next delivery at the office of delivery — so that letters are never delayed by them.",
        source: "PO Guide Part I, Section I — Clause 90",
      },
      {
        kind: "concept",
        title: "Letters first",
        lead: "When the load is heavy, letters ride first",
        body: [
          "Where the transmission or delivery of letters would be delayed by the dispatch or delivery at the same time of books, pattern or sample packets (other than registered newspapers) or parcels, those articles may be held back in the office of posting for a period not exceeding one day.",
          "The same articles — excepting parcels — may also be held over till the next delivery in the office of delivery. Registered newspapers stand outside the hold-back: letters first, everything else can wait a day.",
        ],
        points: [
          "Hold-back at the office of posting — not exceeding one day",
          "Hold-over at the office of delivery — till the next delivery, except parcels",
          "Registered newspapers — outside the hold-back",
        ],
        source: "PO Guide Part I, Section I — Clause 90",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The numbers ladder — memorise it as one climb",
        text: "Letter 2 kg, sample packet 2 kg, book packet 5 kg, blind literature 7 kg free, parcel 35 kg — and in size, 1 metre for any one parcel dimension, 1.5 metres for length plus girth. Examiner's phrasing: 'The maximum weight of an inland parcel?' — 35 kg. 'Blind literature travels?' — free of postage, up to 7 kg.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 5 — the address as a condition
  // ==========================================================================
  {
    heading: "The address is a condition too",
    source: "Syllabus topic · PO Guide Part I — methods of address",
    blocks: [
      {
        kind: "para",
        text: "Transmission conditions do not stop at contents and packing — the address is policed as strictly. It must be written legibly, in ink, with the PIN code, leaving a clear margin at the top of the cover for stamps and postmarks; and beyond legibility, the law demands a definite address.",
      },
      {
        kind: "quote",
        label: "Clause 26 — Superscription and addressing",
        text: "The address shall be written in a complete and legible manner, in ink or typed, with the PIN code; the sender's name and address shall be written on the back or the flap; no code, cipher or indecipherable marks are permitted.",
        decode: "Six-digit PIN at the bottom, sender on the back, and a human-readable address — this is what lets a machine or a sorter send the article to the right town the first time. Miss the PIN and the article is 'incompletely addressed'.",
        source: "PO Guide Part I, Clause 26 (Addressing)",
      },
      {
        kind: "concept",
        title: "Legible, in ink, with the PIN",
        lead: "What a deliverable address carries",
        body: [
          "The address must be written legibly, in ink or typed — never in pencil — with the PIN code, and the sender's name and address goes on the article, on the back or the flap, so that undelivered mail can come home. A clear margin of at least 3 centimetres is left at the top of the cover for stamps and postmarks.",
          "The PIN code is six digits and was introduced in 1972; its first digit marks one of nine zones, with 9 the functional Army zone. The cover must bear no code, cipher or indecipherable marks, nor any defamatory, obscene or political slogan — anything that misleads a sorter or offends a reader disqualifies the article.",
        ],
        points: [
          "In ink or typed — never pencil; legible and complete, with the PIN",
          "Sender's name and address — on the back or the flap",
          "Top margin — at least 3 cm for stamps and postmarks",
          "PIN — six digits, introduced 1972; the first digit one of nine zones",
          "No code, cipher, indecipherable marks or offensive slogans",
        ],
        source: "PO Guide Part I, Clause 26 + methods of address",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The definite-address rule",
        lead: "An indefinite address is an undeliverable article",
        body: [
          "An article addressed merely to a post office, to 'Poste Restante', or to a class of persons is indefinite and will not be delivered. More than that, nothing tendered for registration, insurance, value-payable post or money orders is accepted without a definite address to a particular person or firm.",
          "A cover addressed only to 'The Postmaster, Pune' and tendered for registration is refused at the counter — the accountable services demand a definite addressee.",
        ],
        points: [
          "Indefinite — addressed to a post office, 'Poste Restante', or a class of persons; will not be delivered",
          "Registration, insurance, value-payable post, money orders — a definite address to a particular person or firm, always",
        ],
        source: "PO Guide Part I — methods of address",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The address traps",
        text: "A missing PIN makes the article 'incompletely addressed' — liable to delay or return, not to a fine. A registered cover addressed to 'The Postmaster, Pune' is refused: registered, insured, value-payable and money order business all demand a definite addressee. And an address written in pencil fails the superscription rule — ink or typescript only.",
      },
      { kind: "stats" },
    ],
  },
];
