/**
 * DAK 360 — Chapter 34 — The Definitions Dictionary: Postal Manual Vol V, Ch. I
 * ─────────────────────────────────────────────────────────────────────────────
 * A v2 premium chapter, written to the PLAYBOOK.md standard.
 *
 * SPECIAL NATURE: this chapter's heart is the verbatim dictionary — Postal
 * Manual Volume V, Chapter I, Rules 1 to 57-A — which the reader renders as
 * its own page of one-card-per-rule definitions AFTER these sections. The
 * sections below are therefore the GUIDE to the dictionary, never a second
 * telling of it: why fixed vocabulary runs the machine, how the dictionary's
 * six families are arranged, the due-versus-unusual master key that sorts
 * the bag family, the sound-alike pairs the examiner swaps, and the method
 * for studying a dictionary that alone carries 14 marks of Paper I Part-A.
 *
 * Weaving: the study pack's deep-dive teachings, its check-slip colour
 * table and its extra rules, and the enrichment's fact tables, case
 * studies, exam traps and rapid-fire lines are all woven in at their exact
 * homes. The pack's verbatim rule extracts stay housed on the dictionary
 * page (Rules 1-57-A) — repeating them here would break the no-repetition
 * law, so the sections carry only the teaching around them.
 *
 * Facts policy: every figure below is printed in the chapter's entry, its
 * study pack, its enrichment or its visual pack. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "This chapter is the dictionary of the entire mail machine — Postal Manual Volume V, Chapter I, Rules 1 to 57-A — and it alone carries 14 marks of Paper I Part-A (seven questions at two marks each). The dictionary itself follows this guide as one card per rule, word for word from the manual, grouped into the manual's own six families; these sections teach you why the vocabulary is fixed, how the families arrange themselves, and which pairs the examiner loves to swap.",
  why: "The mail network is a single machine made of thousands of offices and hundreds of moving parts; it runs only if every officer means exactly the same thing by 'set', 'trip', 'beat', 'due bag' and 'unusual mail'. A bag wrongly counted as due would be hunted as lost when it is simply not made up that day; an article wrongly called mis-sent instead of mis-directed goes back to the wrong office for correction. Chapter I therefore fixes the words before Volume V teaches any procedure — and the exam, knowing this, tests the vocabulary straight.",
  example: "Follow one evening through the dictionary. At Nagpur RMS, Set No. 1 faces a tray of articles address-side up and ties up paid station articles for Wardha — over fourteen, so a station bundle with a pink check-slip goes on top. The bundle travels in a mail bag to Bhusaval, a changing station where the mails of one transit section are handed to another. At Madras, 350 bags await Howrah inside a mail-van partition — a Cage TB — opened only by the Mail Agent at destination. A letter that missed the closing hour but carried the late fee rides as a late letter; one without the fee is 'too late', stamped and detained. And the Superintendent alters the sorting list by an A order.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — what the dictionary is and how it is arranged
  // ==========================================================================
  {
    heading: "Definitions — Rules 1 to 57-A",
    source: "Syllabus topic · Postal Manual Volume V, Chapter I",
    blocks: [
      {
        kind: "para",
        text: "Volume V teaches procedure; Chapter I first fixes the words the procedures use. The dictionary runs from Rule 1 (Postmaster-General) to Rule 57-A (the trial card), and the reader renders it after these guide sections as a card gallery — one rule per card, never a mixed paragraph. Study it family by family: cover a card, recite the definition aloud, then check yourself against the card. Nothing else in this chapter repeats the cards, so all recitation happens right there in the gallery.",
      },
      {
        kind: "concept",
        title: "Why a dictionary runs the machine",
        lead: "Fixed vocabulary before procedure — the manual's own design",
        body: [
          "A 'set' of a Mail Office is not a 'set' of a section; a 'due' bag is hunted as missing while an 'unusual' bag is not; a 'station' article is delivered, a 'sorting' article is forwarded. The dictionary exists so that these distinctions never blur across thousands of offices.",
          "Modern definitions ride the same shelf: V-SAT and ESMO centres for satellite money orders, the Hybrid Mail Service, the Automatic Mail Processing Centres and Computerised Registration Centres for machine and computer sorting, Nodal Post Offices and the Kendriya Bag Unit that spares every city office from bagging for every destination. The vocabulary grows with the network, but the discipline stays the same — one word, one meaning, everywhere.",
        ],
        points: [
          "Rules 1 to 57-A — the complete vocabulary of the mail machine",
          "Chapter I fixes the words; the rest of Volume V teaches the procedures",
          "Modern units (AMPC, CRC, Nodal PO, KBU) ride the same shelf",
        ],
        source: "Postal Manual Vol V, Chapter I — Rules 1 to 57-A",
        origin: "manual",
      },
      {
        kind: "list",
        title: "The six families, in the manual's own order",
        items: [
          "People and offices — Postmaster-General (Rule 1); HO, GPO, SO, BO (Rules 5-8); Sorting Office, TMO, Sorting sub-office, Nodal PO, KBU, RLO, Transcription Centre (Rules 9-12-B)",
          "The travelling side — Transit Sections under Mail Guards (Rule 14); Sorting and Transit Mail Offices under HSAs and Mail Agents (Rule 15); CMO and BMC for bulk mailers of 5000 unregistered or 250 registered articles (Rule 15-A); the Record Office family (Rules 16-18-A)",
          "Sets and journeys — set of a section working both directions; set of a Mail Office numbered from zero hours, Batch A and Batch B on alternate nights; out-trip and in-trip (Rules 21-A-22)",
          "Bundles and bags — labelled bundles with pink, white and blue check-slips (Rules 24-25-A); the bag family from mail bag to camp bag (Rules 26-37-A)",
          "Orders and lists — A orders altering sorting lists, B orders guiding duties (Rules 46-47); due mail and sorting lists; due versus unusual mails (Rules 52-53)",
          "Quality terms — face and facing, beat, camp correspondence, late and too-late letters, mis-sent versus mis-directed, trial cards (Rules 54-57-A)",
        ],
      },
      { kind: "diagram", diagramId: "ch34-dictionary-shelves" },
      { kind: "stats" },
      {
        kind: "callout",
        tone: "exam",
        title: "Fourteen marks live in this dictionary",
        text: "Paper I Part-A carries seven questions at two marks each straight from Rules 1 to 57-A — the single richest rule-book in the syllabus. The examiner's favourites: the Postmaster-General ranks, the office pyramid, the bag family's due-bag memberships, the bundle thresholds, the two kinds of set, the A/B order pair, and the mis-sent/mis-directed split. Every one of them is a definition you can recite from a card.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the due-bag master key
  // ==========================================================================
  {
    heading: "Due bags and unusual mails — the dictionary's master key",
    source: "Postal Manual Vol V, Chapter I — Rules 26-37-A and 53",
    blocks: [
      {
        kind: "para",
        text: "One question sorts the whole bag family, and Rule 53 asks it: must this bag be dispatched even when there is nothing inside? A due bag must — its absence is an anomaly that gets hunted the same day. An unusual bag travels only when there is something to send. Learn the membership of each club and half the dictionary's bag family answers itself.",
      },
      {
        kind: "concept",
        title: "The due-bag test",
        lead: "Obligation, not content, decides the club",
        body: [
          "Due mails are all bags, articles and documents which must be dispatched daily or at regular intervals; unusual mails are parcel bags, packet bags, special bags, camp bags, telegraph bags and any other bag not included in the term 'due mail'. The registered bag is the star member of the due club — it must be prepared with its registered list whether or not a cash bag or registered articles exist.",
          "The due club: the mail bag (letter mail with unregistered parcels, in station, sorting and combined kinds); the registered bag; the transit bag, which must contain a mail list; the account bag running between a Sub-Office and its Head Office; the BO bag; and the registered packet bag where prescribed. Every bundle — labelled, registered, insured — sits outside the due family. Two symbols help: 'F' marks an SO mail bag carrying a cash bag inside the registered bag; 'P' marks the registered bag inside a mail bag.",
        ],
        points: [
          "Due club — mail bag, registered bag, transit bag, account bag, BO bag, registered packet bag where prescribed",
          "Unusual when dispatched — parcel, packet, special, camp, telegraph, cash bags",
          "A missing due bag is an anomaly hunted the same day",
          "Symbol 'F' — cash bag inside the registered bag; 'P' — registered bag inside the mail bag",
        ],
        source: "Postal Manual Vol V, Chapter I — Rules 26-37-A and 53",
        origin: "manual",
      },
      { kind: "diagram", diagramId: "ch34-due-bag-board" },
      {
        kind: "callout",
        tone: "insight",
        title: "The registered bag that flew empty",
        text: "A quiet Tuesday at a Sub-Office: no registered article to send, no cash bag for the HO. The Sub-Postmaster still closes the registered bag — list inside, seal on, dispatched with the night mail. That night the bag fails to arrive at the Head Office; because the bag is DUE, its absence is instantly an anomaly, inquiries begin the same night, and the bag is traced to a missed van at a junction. Due-bag logic is the network's heartbeat monitor: a bag that must appear is a bag whose absence is audible.",
      },
      {
        kind: "table",
        title: "The check-slip colour code",
        columns: ["Slip", "Used for", "Special marks"],
        rows: [
          ["Pink", "Ordinary paid and unpaid station bundles", "None"],
          ["White", "Ordinary sorting bundles", "Two diagonal blue lines for express; green for local articles"],
          ["Blue 'Air Mail'", "Foreign airmail bundles", "Blue slip marked Air Mail"],
          ["M.O. 70 (red)", "Money-order bundles (Form M.O. 70, red on white or Badami paper)", "Notes the number of money orders"],
        ],
        source: "Postal Manual Vol V, Chapter I, Rules 25 and 25-A",
        note: "On white sorting slips the examiner also finds a yellow strip for Rajdhani and a blue strip for Metro. The bundle thresholds ride beside the colours: station bundles above fourteen articles, territorial bundles at twenty-five and above.",
      },
      {
        kind: "concept",
        title: "The bag family's quiet numbers",
        lead: "The figures hiding inside the definitions",
        body: [
          "The airmail bag carries unregistered and registered articles under the All-Up scheme in a blue dosuti bag, and an airmail bag or air TB must not exceed 30 kg; under fifty articles without insured items or air parcels may travel in an airmail cover instead, and air parcels inside carry the label superscription 'C.A.P.' Registered articles under twenty-five go as a sealed registered bundle with the list rather than a bag; nil dispatches need no bag at all — an entry in the delivery bill suffices.",
          "A registered bundle is made when the registered articles for an office exceed two; an insured bundle when insured letters exceed one. The insured bag never travels loose — inside a parcel bag when one is made up, otherwise inside the mail bag. The telegraph cover is Form T.I. 60.",
        ],
        points: [
          "Airmail bag or air TB — never above 30 kg; air parcels flagged 'C.A.P.'",
          "Registered bundle above two articles; insured bundle above one",
          "Under 50 articles may ride in an airmail cover; nil dispatch needs only the delivery-bill entry",
          "Insured bag — inside the parcel bag or the mail bag, never loose",
        ],
        source: "Postal Manual Vol V, Chapter I — Rules 26-A, 27, 29, 31 and 39",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The bag-family traps",
        text: "The registered bag is due even when empty; the parcel bag is never due and is unusual when dispatched — options love to swap these two. And remember which containers are 'bags' at all: every bundle — labelled, registered, insured — is treated as a single article, never as a due bag.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the pairs the examiner swaps, and how to study them
  // ==========================================================================
  {
    heading: "The pairs the examiner swaps — and how to study them",
    source: "Postal Manual Vol V, Chapter I — the confusable definitions",
    blocks: [
      {
        kind: "para",
        text: "The dictionary's most dangerous questions never ask for one definition — they ask you to separate two that sound alike. Six pairs cover almost every trap ever set from this chapter. Learn each pair as a pair, with the memory hook, and the options lose their power.",
      },
      {
        kind: "table",
        title: "Definitions that sound alike",
        columns: ["Pair", "The difference", "Memory hook"],
        rows: [
          ["Set of a section vs set of a Mail Office", "Section sets share hours, strength and mail across both directions of the beat; Mail Office sets are numbered consecutively from zero hours, with Batch A and Batch B on alternate nights", "Section sets share; Office sets start at midnight"],
          ["Late letter vs too-late letter", "Late fee affixed within the allowed interval rides the same despatch; fee unpaid or interval passed means detention for the next despatch", "The fee rides the train"],
          ["Mis-sent vs mis-directed", "Transit error (wrong office or wrong route taken after posting) vs booking error (wrong English destination written on a vernacular article)", "Sent astray in transit, directed wrong at booking"],
          ["Station articles vs sorting articles", "Delivered from the receiving office vs sorted and forwarded by it", "Station stops; Sorting sails"],
          ["Due mail list vs sorting list", "The bags to be received and dispatched by an office or section vs the offices for which mail bags and registered bags are made up", "List of bags vs list of offices"],
          ["A order vs B order", "A orders prescribe changes in sorting lists; B orders guide subordinates on all other subjects, with 'T' prefixed for camp matters", "A alters; B briefs"],
        ],
        source: "Postal Manual Vol V, Chapter I — Rules 21-A, 21-B, 46, 47, 52-A, 56-A and 57",
        note: "Both A orders and B orders issue from the same authority — the Superintendent, RMS. The difference is subject, not power; camp-article and camp-bag disposals take the 'T'-prefixed B order.",
      },
      {
        kind: "concept",
        title: "The rarer entries worth a second look",
        lead: "Four definitions the examiner digs out of the back shelves",
        body: [
          "The Returned Letter Office, at Circle headquarters, is the network's lost-and-found: unclaimed and refused articles, and those without addresses or with undecipherable or incomplete addresses, end up there. A transit office on a line of through mail communication receives and sorts bags for offices in advance without opening them — the forward-bag device exists to reduce the number of loose bags.",
          "Read set names like a roster: the number tells the shift (Set No. 1 commences at or immediately after zero hours), the Batch letter the alternate-night rota, and suffixes such as 'Parcel', 'PSO', 'Regd. Packet' and 'TMO' the special work. A press packet contains newspapers for sale by a recognised news-agent, marked for delivery from the RMS van at the addressed railway station. Camp correspondence — letters addressed 'camp' for high officers of Government on tour — pairs with the camp bag and travels under 'T'-prefixed orders.",
        ],
        points: [
          "RLO — Circle headquarters; unclaimed, refused and unreadable-address mail",
          "Transit office — rearranges sealed bags, never their contents; forward bags cut loose-bag numbers",
          "Set suffixes — Parcel, PSO, Regd. Packet, TMO denote the special work",
          "Press packet — sale copies handed from the RMS van at the addressed station",
          "Camp correspondence — follows the tour; camp matters take the 'T'-prefixed B order",
        ],
        source: "Postal Manual Vol V, Chapter I — Rules 9-A, 12, 21-B, 45 and 56",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "The trial card that timed the mail",
        text: "A Superintendent, RMS suspects a route change has quietly slowed the mail. He issues trial cards — service postcards [M 26(a)] — to travel the suspected route. At every handling office the card is filled in: source of receipt, remarks, manner of disposal, the office or section date-stamp, and the signature of the HSA, Postmaster or Supervisor. The destination Postmaster notes the conveying and delivery mail dates and hours, then returns the card in a service cover to the issuing officer. The timings point to a detention at one junction — and the sorting list is amended by an A order, because changing a sorting list is exactly what A orders are for.",
      },
      {
        kind: "steps",
        title: "How to study the dictionary",
        items: [
          { title: "Walk the families in order", text: "People and offices, the travelling side, sets and journeys, bundles and bags, orders and lists, quality terms — the manual's own order is the memory's own ladder." },
          { title: "Cover, recite, check", text: "Cover a card, recite the definition aloud in one sentence, then check yourself against the card. Recitation, not re-reading, is what fixes a definition." },
          { title: "Test at random", text: "Open any three cards at random and restate each definition in one sentence — the exam does not ask in the manual's order, so neither should your revision." },
          { title: "Sixty seconds before moving on", text: "Recite the six families in order, then move to the next chapter. The card gallery after these sections is the entire syllabus — no other section repeats it." },
        ],
        source: "The card gallery — Postal Manual Vol V, Chapter I, Rules 1 to 57-A",
      },
      { kind: "diagram", diagramId: "ch34-examined-definitions" },
      {
        kind: "callout",
        tone: "exam",
        title: "The closing traps",
        text: "A 'too late' letter is stamped 'Detained late fee not paid' and held for the next dispatch — it is neither refused nor returned to sender. A trial card is never included in a station bundle and may be forwarded by any route marked on it. And never mix the two set-numbering logics: 'A-26/Set No. 4' names a section's set; 'Nagpur RMS/1' names a Mail Office's Set No. 1, which commences at or immediately after zero hours.",
      },
    ],
  },
];
