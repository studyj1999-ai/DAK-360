/**
 * DAK 360 — Chapter 25 — Mail Bags, Bundles & the Transit Network
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium v2 chapter file, written to the PLAYBOOK standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the source's own logic — the closed bag first (what it is
 *      and why the network runs on it), then the container family, then the
 *      check-slip colour code, then the offices of the transit network
 *      (Rules 9-A, 14, 15, 16), and finally the working vocabulary of the
 *      sections (Rules 21-A, 22, 23 and 55).
 *   2. Study-pack and enrichment material (the deep dives on the bag family,
 *      the colour code, the old network and the new, the empty-bag return,
 *      both case studies, every exam trap and rapid-fire line) is WOVEN into
 *      the exact concept it belongs to — nothing sits in a separate section.
 *   3. Chapter 21 owns the RMS family of units and Rule 9-B's Transit Mail
 *      Office, Chapter 22 the sorting bench — the bundle arithmetic and the
 *      verbatim Rule 24 and Rule 25 quotations — and Chapter 23 the postman's
 *      round. This chapter owns only what is uniquely its own: the container
 *      vocabulary, the transit office and forward bags, the two kinds of
 *      mail office, the Record Office's supply role, and the words set, trip,
 *      station and beat.
 *
 * Facts policy: every definition, colour and figure below is printed in
 * Postal Manual Vol V, the chapter's study pack or its enrichment. No emoji,
 * English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Between the office of posting and the office of delivery, a letter travels inside a sealed world of bags within bags: articles tied into labelled bundles, bundles closed inside mail bags, mail bags riding inside transit bags, and the whole watched over by Mail Guards and their sets. This chapter carries the vocabulary of that world — the container family, the check-slip's colour code, the transit office and its forward bags, the two kinds of mail office, the Record Office, and the words set, trip, station and beat.",
  why: "The exam tests this vocabulary word for word: define a transit office, name the colour of an air mail check-slip, tell a Sorting Mail Office from a Transit Mail Office. India moves over twenty crore articles a week across about 1.5 lakh offices, and only the closed-bag system makes that possible — which is exactly why the syllabus carries these definitions.",
  example: "A student posts a birthday card in Vijayawada for her grandmother in Guwahati: the card is tied into a labelled bundle, the bundle sealed into a mail bag, the bag handed forward sealed at every intermediate exchange, and opened only at the destination sorting office — five containers later, zero confusion.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the closed bag and its family
  // ==========================================================================
  {
    heading: "The closed bag and its family",
    source: "Syllabus topic · Postal Manual Vol V, Chapter I, Rules 24-37",
    blocks: [
      {
        kind: "para",
        text: "In the Railway Mail Service the unit of movement is not the letter — it is the closed bag. No single office could sort the country's mail for every destination, so the Department built a hub-and-spoke network of sealed containers: an office opens only the bags addressed to it, and everything else flows forward, sealed. The seal is also the network's conscience — an unbroken chain of custody in which a broken seal shows exactly which section touched the mail last, which makes fraud traceable.",
      },
      { kind: "stats" },
      {
        kind: "quote",
        label: "Rule 26 — the mail bag: protection inside protection",
        text: "A mail bag is a bag containing unregistered and registered articles of the letter mail and unregistered parcels, the registered articles being enclosed in a registered bag.",
        decode: "Even inside a sealed mail bag, the registered articles get a second locked room of their own — an inner registered bag. The Department trusts no single wall: every layer of value carries a layer of protection, which is why tampering with a mail bag still does not reach the registered stream. This is the sentence of the rule most worth quoting verbatim.",
        source: "Postal Manual Vol V, Chapter I, Rule 26",
      },
      {
        kind: "concept",
        title: "The container family — every bag exists for a reason",
        lead: "Each class of mail needed its own protection or its own accounting",
        body: [
          "Around the core mail bag the Manual builds a family: speed post bags for the premium stream, insured bags with their own seals, parcel bags where parcels travel loose with their own labels, registered packet bags for small registered packets, account bags carrying office accounts and cash, airmail bags marked for flight connections — and the transit bag, a closed bag containing other closed bags, addressed to a transit office where the inner bags will be dealt with further. The transit bag's outer seal protects the inner seals on long journeys.",
          "Learn the family by what rides inside each member and the handling it demands, and every RMS sentence becomes readable. The nesting order is the shortest memory aid the chapter owns: letters make bundles, bundles make bags, bags make transit bags — and the Mail Guard rides on top.",
        ],
        points: [
          "Mail bag — letter mail and unregistered parcels, the registered articles protected inside an inner registered bag",
          "Transit bag — a closed bag containing other closed bags, opened at the transit office",
          "Account bag — office accounts and cash",
          "Every bag type — its own stream, its own handling",
        ],
        source: "Postal Manual Vol V, Chapter I — the bag family",
        origin: "manual",
      },
      {
        kind: "table",
        title: "The bag family: what rides inside and where it travels",
        columns: ["Container", "What rides inside", "Where it travels"],
        rows: [
          ["Labelled bundle", "Faced articles for one destination, tied with a check-slip on top", "Between any two offices, riding inside mail bags"],
          ["Mail bag", "Letter mail and unregistered parcels; registered articles protected inside an inner registered bag", "From post offices to Sorting Mail Offices and onward through the network"],
          ["Registered bag", "Registered articles — the protected inner bag", "Inside the mail bag"],
          ["Transit bag", "Several closed bags for the same office or section, moving as one unit", "Between sorting and transit offices, to be opened at the transit office"],
          ["Account bag", "Office accounts, cash and correspondence", "Between offices exchanging accounts"],
          ["Speed Post bag", "Speed Post articles", "In the Speed Post stream"],
          ["Airmail bag", "Mail marked for conveyance by air", "On air routes"],
          ["Parcel bag", "Parcels, each carrying its own label", "In the parcel stream"],
          ["Registered packet bag", "Heavy registered packets", "Where prescribed for the packet stream"],
        ],
        note: "Letters make bundles, bundles make bags, bags make transit bags — learn the nesting order and the whole chapter becomes one diagram.",
        source: "Postal Manual Vol V, Chapter I — the bag family (Rules 24-37)",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — one birthday card, five containers",
        text: "A student in Vijayawada posts a birthday card to her grandmother in Guwahati. The Sub-Office ties the card into a labelled bundle for Guwahati and drops it into a mail bag for the Vijayawada Sorting Office, which is sealed. The Sorting Mail Office opens that bag, re-bundles the card with the other Guwahati-bound letters, and despatches it as a closed bag on the nightly mail train. At every intermediate exchange the Mail Guard simply hands the sealed bag forward — nobody opens it. In Guwahati, the destination Sorting Office opens the final bag, faces the bundle, and the postman delivers the card. Lesson: five kinds of container, one birthday card, zero confusion — the nesting does the sorting, and the seals do the guarding.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Two sentences that carry the section's marks",
        text: "Inside every mail bag the registered articles travel in their own registered bag (Rule 26) — protection inside protection, the sentence most worth quoting verbatim. And a transit bag is a closed bag containing other closed bags — the outer seal protects the inner seals. Both are asked as definitions and as statement questions.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — check-slips and the colour code
  // ==========================================================================
  {
    heading: "Check-slips and the colour code",
    source: "Syllabus topic · Postal Manual Vol V, Chapter I, Rule 25",
    blocks: [
      {
        kind: "para",
        text: "A mail bag is never filled with loose letters. Articles travel as labelled bundles — faced articles for one destination, tied together, the bundle counting in sorting as a single article — and the check-slip tied on top is the bundle's face. Its colour is a working signal: a sorting assistant reads colour before he reads words, three colours standing for three priorities.",
      },
      {
        kind: "definition",
        term: "Check-slip",
        text: "The label tied to the top of a labelled bundle — the bundle's face. It names the contents and the dispatching official, which is what makes tracing possible when a bundle goes missing, and it is printed on paper of different colours, one colour for each class of bundle.",
        source: "Postal Manual Vol V, Chapter I, Rule 25",
      },
      {
        kind: "table",
        title: "The check-slip colour code",
        columns: ["Colour", "Bundle type", "Signal to the sorter"],
        rows: [
          ["Pink", "Ordinary paid and unpaid bundles", "The routine stream — handle in normal course"],
          ["White", "Ordinary sorting bundles", "Internal sorting work of the office"],
          ["Blue ('Air Mail')", "Foreign air mail bundles", "Must not be delayed — a flight is waiting"],
        ],
        note: "Fix the triplet in order — pink for the ordinary stream, white for sorting work, blue for the flight. The bundle arithmetic of the sorting bench belongs to the sorting chapter; on the transit network, what matters is the signal.",
        source: "Postal Manual Vol V, Chapter I, Rule 25",
      },
      {
        kind: "definition",
        term: "Airmail bag",
        text: "A bag marked for conveyance by air; the blue 'Air Mail' check-slip on the bundles inside warns every handler that the mail must not be delayed, because a flight is waiting. The colour code exists to protect the timetable.",
        source: "Postal Manual Vol V — airmail",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the blue bundle and the waiting aircraft",
        text: "At a busy Sorting Mail Office, a late tray arrives ten minutes before the air despatch closes. The Sorting Assistant pulls one bundle out first — the one with the blue check-slip marked 'Air Mail'. The pink bundles (ordinary paid and unpaid) and the white bundles (sorting work) wait their turn in the tray, because no aircraft is holding a door open for them. The blue bundle reaches the air despatch with two minutes to spare; the rest follow through the ordinary despatch on schedule. Lesson: the colour code is triage, not decoration — blue means a flight is waiting, and the sorter who reads colour first protects the network's fastest stream without reading a single address.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The colour the examiner swaps",
        text: "Blue on a check-slip means foreign air mail — not Speed Post, not express, not 'urgent ordinary mail'. Remember the triplet as a rhythm: pink for the ordinary stream, white for sorting work, blue for the flight.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the offices that move the mail
  // ==========================================================================
  {
    heading: "The transit network",
    source: "Syllabus topic · Postal Manual Vol V, Chapter I, Rules 9-A, 14-16",
    blocks: [
      {
        kind: "para",
        text: "The office network divides the labour the way a railway does: stationary nodes and travelling units. Mail offices open and work the bags; the Record Office anchors every set's paperwork and stores; transit sections work the trains between fixed stations — and the transit office stands as the pure forwarding point that never opens a through bag.",
      },
      {
        kind: "quote",
        label: "Rule 9-A — the transit office and its forward bags",
        text: "Any post office situated on a line of through mail communication which receives and sorts bags intended for offices in advance, without opening them, is a transit office; such bags are termed forward bags.",
        decode: "Read the tricky verb carefully: a transit office 'sorts bags' — it arranges WHOLE BAGS, never the letters inside. It is a junction station where trains change tracks but nobody boards, and the forward bag is the sealed passenger that passes through untouched. The device exists to reduce the number of loose bags flowing through the network.",
        source: "Postal Manual Vol V, Chapter I, Rule 9-A",
      },
      {
        kind: "quote",
        label: "Rule 15 — two kinds of Mail Office",
        text: "Mail Offices are stationary offices of the Railway Mail Service of two kinds — Sorting Mail Offices, which deal with the contents of mail bags addressed to them as well as with closed bags for offices in advance; and Transit Mail Offices.",
        decode: "The names are honest: a Sorting Mail Office opens and works the letters, a Transit Mail Office only forwards sealed bags. One question settles every confusion — does this unit ever open a bag addressed to it? Yes means a Sorting Mail Office, no means a Transit Mail Office.",
        source: "Postal Manual Vol V, Chapter I, Rule 15",
      },
      { kind: "diagram", diagramId: "ch25-smo-vs-tmo" },
      {
        kind: "definition",
        term: "Record Office",
        text: "A stationary office of the Railway Mail Service where the work-papers of the sections attached to it are prepared, checked and placed on record, and by which all forms, bags and stationery required for those sections are supplied. Before a trip it packs the set's stores; after the trip it files the set's papers — and it never touches live mail.",
        source: "Postal Manual Vol V, Chapter I, Rule 16",
      },
      {
        kind: "definition",
        term: "Transit section",
        text: "The travelling office of the RMS — sets of Sorting Assistants and Mail Guards who work mail on trains and river-steamer lines between fixed stations, as against the stationary Mail Offices. Each set is in charge of a Mail Guard or Mail Agent, and sections are numbered serially under the division's name.",
        source: "Postal Manual Vol V, Chapter I, Rule 14",
      },
      {
        kind: "concept",
        title: "The two circulations — mail forward, empties back",
        lead: "A bag's journey is round-trip",
        body: [
          "Mail circulates forward in closed bags; empties circulate back. A bag's job does not end when it is opened — emptied bags accumulate at every office on the line, and the Department cannot afford to let them pile up at the far end. After each trip, the empty bags remaining from previous trips are returned through the Record Office to the UBO/DBO — the officers responsible for the bag stock — so that sound bags re-enter circulation and damaged ones are condemned.",
          "The Record Office keeps the ledger of this circulation exactly as it keeps the work-papers of the sections: supply before the trip, accounting after it.",
        ],
        points: [
          "Mail forward — in closed bags, sealed at the office that made them",
          "Empties back — through the Record Office to the UBO/DBO",
          "Sound bags re-circulate; damaged bags are condemned",
        ],
        source: "Postal Manual Vol V — empty bag return",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the empty bags that had to find their way home",
        text: "After a week of heavy dispatches, a small sorting office counts sixty empty canvas bags stacked against the wall. Empties are not clutter to be forgotten: they are packed up and returned through the Record Office to the UBO/DBO, so the same bags can circulate to the next office that needs them. A bag's journey is round-trip — a bag that ends its trip at the far end of a line is a bag the network has lost, even if it is physically safe. Lesson: the UBO/DBO system gives every bag its return ticket, and the Department's stock keeps circulating instead of piling up — asset tracking decades before the word existed.",
      },
      {
        kind: "compare",
        title: "The classic network and the modern layer",
        book: "The manuals' classic network is built on two poles — the Sorting Mail Office, which opens bags addressed to it and re-sorts their contents, and the Transit Mail Office, which only forwards closed bags along the line.",
        today: "The modern network adds a further layer — National Sorting Hubs (NSH), the high-volume sorting centres of the major cities, along with Computerised Registration Sorting Centres and Automatic Mail Processing Centres that sort barcoded articles by machine.",
        examAnswer:
          "The principles did not change with the technology — open only what is addressed to you, seal everything you dispatch, record every exchange. The definitions of Rules 9-A, 15 and 16 are asked verbatim from the Manual, not from the modern layer.",
        source: "Postal Manual Vol V, Chapter I, Rules 9-A & 15 · chapter study pack — the old network and the new",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The verb trap, the near-names and the storekeeper",
        text: "The verb trap: a transit office 'sorts bags without opening them' — 'sorts' means arranging WHOLE BAGS; any option that has a transit office opening bags and sorting letters describes a Sorting Mail Office. Keep the near-names apart: Rule 9-A's transit office is a post office on a line of through mail communication, while the Transit Mail Office is an RMS office. And the Record Office never sorts mail — it prepares, checks and records work-papers and supplies forms, bags and stationery to its attached sections.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — the working vocabulary of the sections
  // ==========================================================================
  {
    heading: "Set, trip, station and beat",
    source: "Syllabus topic · Postal Manual Vol V, Chapter I, Rules 21-A, 22, 23 & 55",
    blocks: [
      {
        kind: "para",
        text: "Four words run every section's timetable, and the examiner lifts each of them into match-the-following questions. Keep the three apart — the set is the people, the trip is the journey, the station is the sorting point — and then keep the pair apart: 'beat' means one thing on the rails and another on the streets.",
      },
      {
        kind: "definition",
        term: "Set",
        text: "The establishment of Sorting Assistants that works together throughout the beat of the same section, in both directions — the staff detail working a trip.",
        source: "Postal Manual Vol V, Chapter I, Rule 21-A",
      },
      {
        kind: "definition",
        term: "Trip",
        text: "One journey of a set of a section, from one end of its beat to the other — the out-trip towards the out-station, the in-trip towards headquarters.",
        source: "Postal Manual Vol V, Chapter I, Rule 22",
      },
      {
        kind: "definition",
        term: "Station",
        text: "In RMS language, simply a place where sorting of articles is done.",
        source: "Postal Manual Vol V, Chapter I, Rule 23",
      },
      {
        kind: "definition",
        term: "Beat",
        text: "Used in relation to an RMS section — the portion of a railway or steamer line over which the section works; used in relation to postal overseers and delivery agents — the area within which they are required to perform delivery. One word, two worlds: read the subject of the sentence before answering.",
        source: "Postal Manual Vol V, Chapter I, Rule 55",
      },
      { kind: "diagram", diagramId: "ch25-section-vocabulary" },
      {
        kind: "callout",
        tone: "exam",
        title: "The pair the examiner never tires of",
        text: "For an RMS section, 'beat' means a stretch of railway or steamer line; for a postman, an area of streets — the examiner will quote one and hope you answer the other. And the triplet: the set is the people, the trip is the journey (out and in), the station is the place where sorting is done.",
      },
    ],
  },
];
