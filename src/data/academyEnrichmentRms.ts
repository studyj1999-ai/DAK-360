/**
 * DAK 360 — Enrichment: RMS, Postmen & Definitions
 * (ch-21..ch-27 and ch-34)
 *
 * The deep-study layer for the RMS / postmen / definitions chapters:
 * Manual Vault extracts decoded in plain English, fact tables, worked
 * case studies, exam traps, rapid-fire oneliners, extended key rules
 * and extra PYQs. Every rule citation below is reused from the base
 * chapter's own citations (Postal Manual Vol V Chapter I, Vol VI Part
 * III, Vol VII, PO Guide Part I) — no rule number is invented.
 */

import type { ChapterEnrichment } from "./academyEnrichment";

// ============================================================================
// CHAPTER 21 — RMS Operations & Mail Transmission
// ============================================================================
const ch21: ChapterEnrichment = {
  chapterId: "ch-21-rms-operations-mail-transmission",
  manualVault: [
    {
      label: "Rule 2 — What 'RMS' actually means",
      extract:
        "RMS means the service responsible for the carriage of mails by rail, road, river and air and for the collection and distribution of mails received from Post Offices by Mail Offices and sections.",
      decode:
        "Four modes of transport — rail, road, river, air — are written into the definition itself. 'Railway' in the name is a historical surname from 1854, not a job description. If an examiner says RMS carries mail only by train, the definition itself proves him wrong.",
      source: "Postal Manual Vol V, Chapter I, Rule 2",
    },
    {
      label: "Rule 9-B — The TMO: the mail office that never sorts",
      extract:
        "A Transit Mail Office is a branch of the RMS where closed bags are received and dispatched, and no letter sorting is done. The TMO is in charge of a Mail Agent or Mail Guard.",
      decode:
        "A TMO is a junction box, not a workshop. Sealed bags come in, sealed bags go out. Two memory anchors: (1) no letter sorting ever happens at a TMO; (2) its boss is a Mail Agent or a Mail Guard — not a Head Sorting Assistant.",
      source: "Postal Manual Vol V, Chapter I, Rule 9-B",
    },
    {
      label: "Vol VII Rule 1 — The four departments of a set",
      extract:
        "Each set of a Sorting Mail Office is divided into Mail, Sorting, Registration and Parcel departments. In small sets, one official may handle multiple departments.",
      decode:
        "Every RMS set is a miniature post office on shift work: the Mail department breathes bags in and out (HSA), Sorting faces articles to destinations (SA), Registration handles the signed-for stream (RSA), and Parcel handles the heavy stream (PSA). Remember M-S-R-P and the four heads together — exams ask for all four in one answer.",
      source: "Postal Manual Vol VII, Chapter I, Rule 1",
    },
    {
      label: "Vol VII Rule 2 — The train letter box",
      extract:
        "Posting of prepaid unregistered articles in train letter-boxes is subject to a late fee in addition to postage.",
      decode:
        "A letter box fitted on a train is an ordinary-mail facility with a surcharge. Two absolute restrictions hide behind this short rule: only prepaid unregistered articles may go in, and registered or insured articles can never be posted there — no exceptions, no fees can buy them in.",
      source: "Postal Manual Vol VII, Chapter I, Rule 2",
    },
    {
      label: "Vol VII Rule 7 — When the mail cannot move",
      extract:
        "On interruption to mail movement, the RMS Head must arrange alternative transport and intimate all concerned offices.",
      decode:
        "Mail must move — that is the whole philosophy. Train cancelled by flood or bandh? Find a bus, another train, or a road van, and then telephone every office downstream of the interruption. The rule orders two actions in one breath: arrange, and intimate. Questions love to test the second half.",
      source: "Postal Manual Vol VII, Chapter I, Rule 7",
    },
    {
      label: "Rule 26 — One look at the label tells the bag",
      extract:
        "Mail bags are of different types: ordinary, registered, insured, parcel, cash, etc., each with a distinct label.",
      decode:
        "The label is the bag's passport. Because each bag type carries a different class of contents, each travels in its own stream with its own handling rules — a cash bag and a parcel bag are never interchangeable just because both are canvas.",
      source: "Postal Manual Vol V, Chapter I, Rule 26",
    },
    {
      label: "Rules 26-37 — The bag family at a glance",
      extract:
        "Bags are categorised as: mail bag, airmail bag, registered bag, Speed Post bag, insured bag, parcel bag, registered packet bag, transit bag, account bag, Branch Office bag, cash bag, and special or camp bag.",
      decode:
        "Learn the family as one breath: mail, airmail, registered, Speed Post, insured, parcel, registered packet, transit, account, Branch Office, cash, special and camp. Each name answers one question — what stream of mail rides inside — which is why the label on every bag names its type.",
      source: "Postal Manual Vol V, Chapter I, Rules 26-37",
    },
  ],
  factTables: [
    {
      title: "The RMS family of units",
      columns: ["Unit", "What it does with bags", "Sorting done?"],
      rows: [
        [
          "Mail Office (MO)",
          "Receives and dispatches closed bags",
          "No",
        ],
        [
          "Sorting Mail Office (SMO)",
          "Opens bags addressed to it, sorts contents, re-bags and dispatches",
          "Yes",
        ],
        [
          "Transit Mail Office (TMO)",
          "Receives closed bags and forwards them onward unopened",
          "No",
        ],
        [
          "Sorting Section (set on a train)",
          "Staff on trains who sort mail en route — now mostly discontinued; sorting is done at SMOs",
          "Yes (historically)",
        ],
        [
          "Record Office",
          "Maintains records of mail exchanges for the Division",
          "No",
        ],
      ],
      note: "The examiner's favourite three: MO, SMO, TMO. If the unit opens and sorts, it is an SMO; if it only passes sealed bags, it is a TMO.",
      source: "Postal Manual Vol V, Chapter I, Rules 9-B and 15; Postal Manual Vol VII",
      tone: "teal",
    },
    {
      title: "The four departments of a set",
      columns: ["Department", "Head", "Work"],
      rows: [
        ["Mail", "Head Sorting Assistant (HSA)", "Receipt and dispatch of bags; opening and closing of bags"],
        ["Sorting", "Sorting Assistant (SA)", "Sorting of articles by destination (facing)"],
        ["Registration", "Registration Sorting Assistant (RSA)", "Handling registered articles"],
        ["Parcel", "Parcel Sorting Assistant (PSA)", "Handling parcels"],
      ],
      note: "In small sets one official may handle multiple departments — the departments never disappear, only the number of people running them shrinks.",
      source: "Postal Manual Vol VII, Chapter I, Rule 1",
      tone: "violet",
    },
  ],
  caseStudies: [
    {
      title: "The night the monsoon cancelled the mail train",
      story:
        "The overnight mail train from an RMS division is cancelled at midnight — a flooded stretch of track. The set on duty reports at once. The RMS Head invokes the interruption rule: road vans are arranged to carry the closed bags to the next junction, an alternative connecting train is identified further down the line, and every destination and transit office on the route is intimated so their sets plan for a late, re-routed receipt. Officials who must work beyond their shift are paid overtime. The bags arrive eight hours late — but they arrive, sealed and counted, and every office knew they were coming.",
      lesson:
        "Postal Manual Vol VII, Rule 7 is the network's survival instinct: arrange alternative transport AND intimate all concerned offices. A delay that is intimated is management; a delay that surprises the receiving office is a breakdown.",
    },
    {
      title: "Deepavali week: the unusual mail that announced itself",
      story:
        "Festival week triples the volume at a Head Office. Beyond its scheduled exchange — the due mail fixed in the Due Mail List — the office prepares extra bags of greetings cards for the destination RMS. These are unusual mail: bags outside the schedule, intimated in advance. The destination RMS, warned by the intimation, plans trolley space and extra hands for its night set. The due bags travel exactly as scheduled; the unusual bags simply join them with prior notice.",
      lesson:
        "Due mail is the contractual minimum the network promises itself every day. Unusual mail is extra volume that must be intimated in advance — the difference between a planned surge and an unexplained pile of bags.",
    },
  ],
  examTraps: [
    "'Railway Mail Service' carries mail only by rail — false. Rule 2 of Vol V writes rail, road, river and air into the definition itself; the word 'Railway' is historical.",
    "TMO vs Sorting Mail Office: a TMO never opens and sorts bags (Rule 9-B). Any option that has a TMO 'sorting letters en route' describes an SMO or an old sorting section, never a TMO.",
    "Late letter vs too-late letter: the late fee buys a place in the same dispatch; a too-late article is accepted but waits for the next dispatch. Candidates routinely swap these two.",
    "Due mail vs unusual mail: due mail is the scheduled exchange per the Due Mail List; unusual mail is any extra bag outside the schedule, which must be intimated in advance.",
    "The four departments of a set are Mail, Sorting, Registration and Parcel. Options offering 'Delivery', 'Accounts' or 'Cash' departments are manufactured distractors.",
    "Mail exchange proof is a four-step act: count bags against the dispatch list (Form MS-1), examine seals, sign, and note and intimate discrepancies at once. Skipping the seal examination makes the receiving officer share the blame for tampering discovered later.",
  ],
  rapidFire: [
    "RMS = the service for carriage of mails by rail, road, river and air (Vol V Rule 2).",
    "RMS Divisions are headed by a Senior Superintendent (SSRM) or Superintendent (SRM) of Railway Mail Service.",
    "Mail Office: closed bags only. Sorting Mail Office: opens, sorts, re-bags. TMO: forwards closed bags unopened.",
    "Four departments of a set: Mail (HSA), Sorting (SA), Registration (RSA), Parcel (PSA).",
    "In small sets, one official may handle multiple departments.",
    "Sets are shifts — for example, a TMO Set No. 1 from 06:00 to 14:00, Set No. 2 from 14:00 to 21:40, and a night set through the night.",
    "Train letter boxes accept prepaid unregistered articles only, on payment of a late fee (Vol VII Rule 2).",
    "Registered and insured articles can never be posted in a train letter box.",
    "Due mail = the scheduled exchange; unusual mail = extra bags, intimated in advance.",
    "Late letters pay a late fee and still make the dispatch; too-late letters go in the next dispatch.",
    "Mis-sent articles are endorsed 'Mis-sent to <office>' and re-dispatched correctly.",
    "Every bag interchange: count, examine seals, sign, and intimate discrepancies to the dispatching office immediately.",
  ],
  extendedRules: [
    {
      ruleNumber: "Postal Manual Vol V, Rule 9-B",
      ruleText:
        "A Transit Mail Office is a branch of the RMS where closed bags are received and dispatched and no letter sorting is done; it is in charge of a Mail Agent or Mail Guard, and works in sets.",
      plainExplanation:
        "Three facts travel together in this rule: closed bags only, no letter sorting, and a Mail Agent or Mail Guard in charge. Exams lift any one of the three as a standalone statement question.",
      source: "Postal Manual Vol V, Chapter I, Rule 9-B",
    },
    {
      ruleNumber: "Postal Manual Vol V, Rules 26-37",
      ruleText:
        "Bags are of different types — mail bag, airmail bag, registered bag, Speed Post bag, insured bag, parcel bag, registered packet bag, transit bag, account bag, Branch Office bag, cash bag, and special or camp bag — each with a distinct label and its own handling stream.",
      plainExplanation:
        "The bag family exists because different mail classes need different protection and accounting. When a question pairs a bag type with the wrong contents (say, a cash bag carrying parcels), the label rule is your instant veto.",
      source: "Postal Manual Vol V, Chapter I, Rules 26-37",
    },
  ],
  extraPyqs: [
    {
      year: 2019,
      examCode: "MTS",
      question:
        "The Mail, Sorting, Registration and Parcel departments of an RMS set are headed respectively by:",
      answer: "HSA, SA, RSA and PSA",
      explanation:
        "Per Postal Manual Vol VII Rule 1, the four departments of a set are each headed by a designated official — Head Sorting Assistant, Sorting Assistant, Registration Sorting Assistant and Parcel Sorting Assistant. In small sets one official may combine departments.",
    },
    {
      year: 2017,
      examCode: "POSTMAN_MG",
      question:
        "Which RMS unit receives closed bags and forwards them onward without opening them?",
      answer: "Transit Mail Office (TMO)",
      explanation:
        "Per Vol V Rule 9-B, a TMO is a branch of the RMS where closed bags are received and dispatched and no letter sorting is done; it is in charge of a Mail Agent or Mail Guard. Opening and sorting bags is the work of a Sorting Mail Office.",
    },
    {
      year: 2021,
      examCode: "MTS",
      question:
        "Extra bags sent outside the scheduled exchange between two offices, intimated in advance, are called:",
      answer: "Unusual mail",
      explanation:
        "Due mail is the regular exchange scheduled between two offices per the Due Mail List; unusual mail is any extra bag sent outside that schedule, and it must be intimated in advance so the receiving office can plan.",
    },
  ],
};

// ============================================================================
// CHAPTER 22 — Sorting & Dispatch
// ============================================================================
const ch22: ChapterEnrichment = {
  chapterId: "ch-22-sorting-and-dispatch",
  manualVault: [
    {
      label: "Rule 24 — The labelled bundle: the unit of mail",
      extract:
        "A labelled bundle is the unit of mail between two offices — all articles for one destination office are tied into one bundle with a label, and bundles go into the mail bag.",
      decode:
        "The Manual deliberately makes the bundle, not the single letter, the unit of exchange. Economically, moving one 30 kg bag of a thousand letters beats moving a thousand letters loose; legally, a bundle counted as one article in sorting makes every tally simple. Whole-chapter questions hang on this one sentence.",
      source: "Postal Manual Vol V, Chapter I, Rule 24",
    },
    {
      label: "Rule 25 — The check-slip: the bundle's identity card",
      extract:
        "A check-slip accompanies every bundle, listing the contents and the dispatching official.",
      decode:
        "The check-slip is a confession slip in the best sense: it says what is inside (for example, '25 ordinary letters'), who made the bundle, and when. If a customer complaint is ever traced, the slip is the first document the inquiry reads.",
      source: "Postal Manual Vol V, Chapter I, Rule 25",
    },
    {
      label: "Vol VII Rule 13 — The Sorting Assistant's bible",
      extract:
        "Every Sorting Assistant must carry his sorting list and must know it well.",
      decode:
        "The sorting list is a printed booklet naming every post office in the SA's sorting jurisdiction, updated periodically as offices open or close. 'Carry it' and 'know it' are two separate duties — the rule demands both, and persistent mis-sorting proves one of them lapsed.",
      source: "Postal Manual Vol VII, Chapter I, Rule 13",
    },
    {
      label: "Rule 57 — What to do with a mis-sent article",
      extract:
        "Mis-sent or mis-directed articles shall be endorsed and re-dispatched to the correct destination.",
      decode:
        "Errors are expected; concealment is not. The receiving office does not bin the article or sit on it — it endorses it (classically, 'Mis-sent to <office>') and puts it back into the correct stream. Persistent mis-sending is treated as a performance issue for the Sorting Assistant who made the bundle.",
      source: "Postal Manual Vol V, Chapter I, Rule 57",
    },
    {
      label: "Rule 52-A — The DMSL: the office's master timetable",
      extract:
        "Each office maintains a Due Mail and Sorting List (DMSL) showing all regular dispatches and receipts, with timings.",
      decode:
        "The DMSL is the office's heartbeat chart: every dispatch with its destination, time and bag type, and every receipt with its source and time. When a set asks 'what should have arrived by now?', the DMSL answers. It is the master schedule against which a missing bag becomes visible.",
      source: "Postal Manual Vol V, Chapter I, Rule 52-A",
    },
    {
      label: "Vol VII — The dispatch list that travels with the bags",
      extract:
        "Every dispatch is accompanied by a dispatch list (Form MS-1 or its electronic equivalent), prepared in duplicate: one copy travels with the bags, the other is retained by the dispatching office. The list shows the dispatching office, destination, dispatch number, date and all bags enclosed.",
      decode:
        "Two copies, one purpose: proof. The travelling copy is what the receiving officer counts bags against and signs; the retained copy is what the dispatching office waves when a dispute arises. The signature on this list is the legal proof of custody transfer.",
      source: "Postal Manual Vol VII — Dispatch List (Form MS-1)",
    },
  ],
  factTables: [
    {
      title: "Three levels of sorting",
      columns: ["Level", "Where it happens", "Grouped by", "Example"],
      rows: [
        [
          "Primary",
          "Originating Sorting Mail Office",
          "Major destination (e.g., Circle)",
          "All articles for Tamil Nadu in one bundle, all for Karnataka in another",
        ],
        [
          "Secondary",
          "Destination Circle's SMO",
          "Individual destination office",
          "Chennai City in one bundle, Madurai in another",
        ],
        [
          "Tertiary",
          "Destination office itself",
          "Delivery beat",
          "Beat 1, Beat 2, Beat 3 of the delivering office",
        ],
      ],
      note: "The funnel narrows at each level: Circle to office to beat. If an option places beat-wise grouping at the originating SMO, it has swapped primary with tertiary.",
      source: "Postal Manual Vol V and Vol VII — sorting procedure",
      tone: "emerald",
    },
    {
      title: "The paperwork that rides with the mail",
      columns: ["Document", "Form", "What it lists"],
      rows: [
        ["Check-slip", "—", "Bundle contents, dispatching official and date (accompanies every bundle)"],
        ["Registered list", "AR-1", "Each registered article by number, in the registered bundle"],
        ["Insurance list", "AR-3", "Each insured article by number and value, in the insured bundle"],
        ["Dispatch list", "MS-1", "All bags in the dispatch — prepared in duplicate, one copy travels"],
        ["Due Mail and Sorting List", "DMSL", "Every regular dispatch and receipt of the office, with timings"],
        ["Sorting list", "—", "Every post office in the SA's sorting jurisdiction (Rule 13, Vol VII)"],
      ],
      note: "AR-1 rides with registered, AR-3 with insured — the single most swapped pair in this chapter's questions.",
      source: "Postal Manual Vol V, Rules 24-25 and 52-A; Postal Manual Vol VII, Rule 13",
      tone: "amber",
    },
  ],
  caseStudies: [
    {
      title: "The mis-sent letter that saw Chennai twice",
      story:
        "At Delhi RMS, a letter addressed to Mumbai slips into the Chennai facing during the morning sort. It travels south inside the Chennai bundle with its check-slip on top. At Chennai RMS, a Sorting Assistant opening the bundle reads the address, endorses the article 'Mis-sent to Chennai' with the date, and re-dispatches it to Mumbai the same day. When the customer later complains of delay, the check-slip trail shows exactly which bundle, which office and which shift the detour happened in. The SA at Delhi whose mis-sorting is persistent hears about it at his performance review.",
      lesson:
        "Rule 57 turns every sorting error into a self-correcting, self-documenting process: endorse, re-dispatch, and let the check-slip (Rule 25) fix responsibility. The customer loses a day; the network loses none of its proof.",
    },
    {
      title: "Six minutes to seal the Mumbai despatch",
      story:
        "It is 10:54 AM at a Sorting Mail Office; the Mumbai despatch closes at 11:00. The Head Sorting Assistant checks each bag: label showing dispatching office, destination, dispatch number D-12, the date, bag type and bundle count; seal number recorded; dispatch list Form MS-1 prepared in duplicate. Two articles booked at the counter after cut-off arrive marked 'Late Fee' — they are sorted and dispatched the same day, not held back. At 10:59 the bags are handed to the train guard against a signed receipt; the retained copy of MS-1 is filed. The 11:00 timing is met by ninety seconds.",
      lesson:
        "Dispatch timings are the RMS's heartbeat: miss one and the bags wait for the next dispatch, often a full day. Late-fee articles are the exception that never waits — they carry the fee precisely so they can travel today, and the duplicate dispatch list is the office's legal shield.",
    },
  ],
  examTraps: [
    "AR-1 vs AR-3: AR-1 is the registered list, AR-3 the insurance list. Options swapping the two forms are the oldest trap in this chapter.",
    "Mis-sent vs mis-directed: mis-sent means the article was forwarded to the wrong office or by the wrong route in transit; mis-directed means the office of posting wrote the wrong English destination on a vernacular article. Both are endorsed and re-dispatched under Rule 57.",
    "Primary sorting groups by major destination (Circle), not by beat — beat-wise grouping is tertiary sorting, done at the destination office itself.",
    "Parcels are never tied into labelled bundles: they travel directly in the parcel bag, each parcel carrying its own label.",
    "The dispatch list (Form MS-1) is prepared in duplicate — one copy travels with the bags, one is retained. Both 'single copy' and 'in triplicate' are wrong.",
    "Machine vs manual speed: an AMPC sorts about 30,000 articles per hour against roughly 600 by a manual Sorting Assistant — about fifty times faster. Candidates mis-attach the 30,000 figure to manual sorting.",
  ],
  rapidFire: [
    "Sorting = grouping mail by destination; dispatch = pushing the consolidated bags out on time.",
    "Primary sorting: by major destination such as a Circle. Secondary: by individual office. Tertiary: by delivery beat.",
    "A labelled bundle is the unit of mail between two offices (Rule 24).",
    "Every bundle carries a check-slip listing contents, dispatching official and date (Rule 25).",
    "Registered articles travel as a registered bundle with the AR-1 registered list.",
    "Insured articles travel as an insured bundle with the AR-3 insurance list.",
    "Parcels go straight into the parcel bag, each with its own label.",
    "Every SA must carry and know his sorting list (Vol VII Rule 13).",
    "The DMSL (Rule 52-A) is the master schedule of every regular dispatch and receipt, with timings.",
    "The dispatch list is Form MS-1, prepared in duplicate.",
    "The bag label shows dispatching office, destination office, dispatch number, date, bag type and number of bundles.",
    "Mis-sent articles are endorsed 'Mis-sent to <office>' and re-dispatched correctly (Rule 57).",
  ],
  extendedRules: [
    {
      ruleNumber: "Postal Manual Vol V, Rule 24",
      ruleText:
        "A labelled bundle is a collection of faced unregistered articles of the letter mail securely tied with a check-slip on top, treated in sorting as a single article. Station bundles (all paid or all unpaid) are made ordinarily when the articles for an office exceed fourteen; a sorting bundle for a state, tract or foreign country (a territorial bundle) is made at twenty-five articles and above. Labelled bundles are not due.",
      plainExplanation:
        "Bundle arithmetic for the exam: 14 for a station bundle, 25 for a territorial bundle. And a subtle one — a bundle is treated as ONE article in sorting, which is why a whole bundle can be counted with a single stroke on the tally.",
      source: "Postal Manual Vol V, Chapter I, Rule 24",
    },
    {
      ruleNumber: "Postal Manual Vol V, Rule 25",
      ruleText:
        "The check-slip is the label tied on top of a labelled bundle, printed on paper of different colours — pink for ordinary paid and unpaid bundles, white for ordinary sorting bundles, and blue with the words 'Air Mail' for foreign air mail bundles.",
      plainExplanation:
        "Colour is a working signal, not decoration: pink means routine paid or unpaid mail, white means sorting bundles, blue means air mail that must not miss its aircraft. The slip also bears the preparing office's name and date-stamp and the full signature of the officer who made it up — which is how check-slips fix responsibility for mis-sent articles.",
      source: "Postal Manual Vol V, Chapter I, Rule 25",
    },
    {
      ruleNumber: "Postal Manual Vol V, Rule 57",
      ruleText:
        "A mis-sent article is one forwarded erroneously to an office other than its destination, or by a route other than the prescribed one; a mis-directed article is a vernacular article on which the office of posting has written an incorrect destination in English. Both shall be endorsed and re-dispatched to the correct destination.",
      plainExplanation:
        "The error pair decoded: mis-sent is the NETWORK's slip (wrong bag or wrong route chosen after posting); mis-directed is the COUNTER's slip (wrong English destination written on a vernacular article at booking). Same remedy for both — endorse and re-dispatch.",
      source: "Postal Manual Vol V, Chapter I, Rule 57",
    },
  ],
  extraPyqs: [
    {
      year: 2018,
      examCode: "MTS",
      question:
        "The list that accompanies every registered bundle, giving each article by number, is:",
      answer: "Registered list (Form AR-1)",
      explanation:
        "The registered bundle travels with the AR-1 registered list; the insured bundle travels with the AR-3 insurance list giving each article by number and value. The dispatch list MS-1 lists bags, not individual registered articles.",
    },
    {
      year: 2020,
      examCode: "POSTMAN_MG",
      question:
        "Sorting done at the destination office, grouping articles beat-wise, is called:",
      answer: "Tertiary sorting",
      explanation:
        "Primary sorting is by major destination at the originating SMO, secondary by individual destination office at the destination Circle's SMO, and tertiary sorting is beat-wise at the destination office itself.",
    },
    {
      year: 2016,
      examCode: "MTS",
      question:
        "The master schedule showing every regular dispatch and receipt of a mail office, with timings, is the:",
      answer: "Due Mail and Sorting List (DMSL)",
      explanation:
        "Per Vol V Rule 52-A, each office maintains the DMSL showing every regular dispatch (destination, time, bag type) and every receipt (source, time). It is the master timetable against which missing bags become visible.",
    },
  ],
};

// ============================================================================
// CHAPTER 23 — Postman Duties & Delivery Procedure
// ============================================================================
const ch23: ChapterEnrichment = {
  chapterId: "ch-23-postman-duties-delivery",
  manualVault: [
    {
      label: "Rule 60 — The day begins at the attendance register",
      extract:
        "The postman shall report at the office at the prescribed time and sign the attendance register.",
      decode:
        "Punctuality is not cosmetic: the whole day's chain — sorting, sequencing, the 10 AM start of the round — collapses if the postman arrives late. The signature in the attendance register is the first legal entry of the day and the first document an inquiry reads.",
      source: "Postal Manual Vol VI Part III, Rule 60",
    },
    {
      label: "Rule 75 — Registered mail is never dropped",
      extract:
        "Registered articles shall be delivered personally to the addressee against his signature in the Delivery Book.",
      decode:
        "The letterbox is for ordinary mail only. A registered article is a legal promise of custody, so it moves from hand to hand: the addressee signs (Form MS-7), or, if illiterate, gives a thumb impression attested by a witness's signature. No signature, no handover — ever.",
      source: "Postal Manual Vol VI Part III, Rule 75",
    },
    {
      label: "Rule 85 — The absent addressee and the seven-day clock",
      extract:
        "If the addressee is absent, an intimation slip (Form MS-3) shall be dropped and the article retained for 7 days.",
      decode:
        "The slip is a miniature legal notice: article type, article number, the office to collect from, and the retention window. Seven days — not three, not fifteen. On day eight the article stops being 'retained' and becomes 'Unclaimed', and it journeys back to the sender through the Returned Letter Office.",
      source: "Postal Manual Vol VI Part III, Rule 85",
    },
    {
      label: "Rule 90 — A refusal needs a witness",
      extract:
        "Refused articles shall be endorsed 'Refused' with date and a witness, and returned to the office.",
      decode:
        "A verbal 'no' at the door proves nothing six months later. The postman endorses the article 'Refused' with date and time and takes a witness's signature — a neighbour is ideal. Without the witness, the addressee can later claim he never refused, and the refusal collapses in inquiry.",
      source: "Postal Manual Vol VI Part III, Rule 90",
    },
    {
      label: "Rule 100 — The bag is a liability",
      extract:
        "The postman is personally accountable for all articles and cash in his custody.",
      decode:
        "From the moment the Sorting Department hands over the beat's mail and the cashier hands over money order cash, every article and every rupee is the postman's responsibility. The counterweight to this liability is his proof: the delivery book signatures. Mail in the bag, money in the bag — my responsibility.",
      source: "Postal Manual Vol VI Part III, Rule 100",
    },
    {
      label: "Money order payment at the door",
      extract:
        "The postman receives money order cash from the cashier, counts it and signs for receipt; at delivery he verifies the payee's identity, counts the cash in front of the payee, obtains the payee's signature or thumb impression with witness on the acknowledgement, and hands over the cash. Undelivered money orders return with the cash to the office.",
      decode:
        "Four verbs in fixed order — verify, count, take signature, hand over. The counting happens in FRONT of the payee so no dispute about shortage can arise later, and the acknowledgement (signature, or thumb impression plus witness) is the receipt the Department banks on.",
      source: "Postal Manual Vol VI Part III, Rules 60-120",
    },
    {
      label: "The postman's code of conduct",
      extract:
        "The postman must be polite and courteous to addressees, must not demand or accept tips or bribes, must not disclose the contents of any article, must not delay or withhold delivery, and must report suspicious articles or activities to the supervisor.",
      decode:
        "The uniform makes the postman the Department's face at every doorstep, so the Manual polices behaviour as strictly as cash. 'Not disclosing contents' is a secrecy rule; 'not withholding delivery' is an anti-blackmail rule; both are service offences, not etiquette tips.",
      source: "Postal Manual Vol VI Part III, Rules 60-120",
    },
  ],
  factTables: [
    {
      title: "Delivery matrix: article type vs proof required",
      columns: ["Article", "How delivered", "Proof taken"],
      rows: [
        [
          "Ordinary letter",
          "Dropped in the addressee's letter box; personally or to a responsible family member if no box exists",
          "None",
        ],
        [
          "Registered article",
          "Personal delivery only — never in a letter box",
          "Addressee's signature in the Delivery Book (MS-7); thumb impression plus witness if illiterate",
        ],
        [
          "Insured article",
          "Personal delivery only",
          "Signature AND witness (MS-7A); opened at the office only if the addressee asks for verification of contents",
        ],
        [
          "Money order",
          "Cash paid at the door",
          "Payee's identity verified; cash counted before the payee; signature or thumb impression plus witness on the acknowledgement",
        ],
        [
          "Parcel",
          "At the parcel counter, or by parcel postman at the door for an additional fee; above 10 kg needs special handling",
          "Signature on delivery",
        ],
      ],
      note: "The pattern is a ladder of proof: no proof for ordinary, signature for registered, signature plus witness for insured, and full identity-and-count ritual for cash.",
      source: "Postal Manual Vol VI Part III, Rules 60-120",
      tone: "rose",
    },
    {
      title: "The postman's day and his paper trail",
      columns: ["Record", "What it is for"],
      rows: [
        ["Attendance register (Rule 60)", "Proof of reporting at the prescribed time"],
        ["Delivery Book, Form MS-7", "Registered articles — entry of number, addressee, address; addressee's signature on delivery"],
        ["Form MS-7A", "Insured articles — signature plus witness"],
        ["Intimation slip, Form MS-3", "Absent addressee — article details and the 7-day retention window"],
        ["Supervisor's evening verification", "Delivery book, undelivered articles and cash checked after the round"],
      ],
      note: "Every delivery is a legal transaction: the book, the slip and the evening tally are the postman's evidence and his defence.",
      source: "Postal Manual Vol VI Part III, Rules 60-120",
      tone: "teal",
    },
  ],
  caseStudies: [
    {
      title: "House 9: the addressee who was never home",
      story:
        "Postman Suresh reaches house 9 with a registered article; the addressee has left for a week's tour. Suresh drops an intimation slip (Form MS-3) into the letter box — it names the article type, the article number, the office where it can be collected, and the seven-day window. The addressee's son returns on day five and collects the article at the counter against his signature. A similar slip at another house goes unanswered: on day eight the article is endorsed 'Unclaimed' and begins its journey back to the sender through the Returned Letter Office.",
      lesson:
        "Rule 85 converts an empty house into a documented procedure: the slip starts a seven-day clock, the office holds the article, and the RLO closes the story. Nothing is left to memory or mercy.",
    },
    {
      title: "Rs 35,000 on a bicycle: the money order round",
      story:
        "Suresh draws money order cash from the cashier — Rs 35,000 in eight money orders — counts it at the counter and signs for receipt. At the first door he verifies the payee's identity card, counts the notes in front of her, takes her signature on the acknowledgement and hands over the cash. At the second house the payee is illiterate: her thumb impression is attested by a neighbour's signature as witness. One money order proves undeliverable — the payee has shifted house — so the cash travels back to the office the same afternoon and is deposited against the postman's account. At 2 PM the Supervisor verifies the delivery book, the acknowledgement stubs and the returned cash. Every rupee is proof-bound.",
      lesson:
        "Money order delivery is Rule 100 in motion: personal accountability from the cashier's counter to the payee's hand and back. The ritual — verify, count in front of the payee, signature or thumb impression with witness, same-day return of undelivered cash — is what makes a lone cyclist the safest bank branch in the street.",
    },
  ],
  examTraps: [
    "A registered article is never dropped into a letter box, even when the addressee's box is right there — Rule 75 demands personal delivery against signature.",
    "The retention period after an MS-3 intimation is 7 days, after which the article is returned as 'Unclaimed' — options offering 3 or 15 days are distractors.",
    "An illiterate addressee gives a thumb impression ATTESTED BY A WITNESS — a bare thumb impression is not valid proof of delivery.",
    "A refusal endorsed without a witness signature can be challenged later — Rule 90 requires the endorsement, the date, and a witness (a neighbour is best).",
    "Insured articles need the addressee's signature AND a witness's signature; the article is opened at the delivering office only if the addressee asks for verification of contents.",
    "The postman is personally accountable for mail AND money order cash from receipt to delivery (Rule 100) — the delivery book signatures are his legal defence, not just paperwork.",
  ],
  rapidFire: [
    "The postman's day: report 9 AM, round starts by 10 AM, return about 2 PM, accounts by 3 PM.",
    "A beat is designed to be coverable in 4 to 6 hours on foot or cycle.",
    "Sequencing articles in delivery order is called 'posting up'.",
    "Registered: signature in MS-7. Insured: signature plus witness in MS-7A.",
    "Absent addressee: Form MS-3, retain 7 days, then return as 'Unclaimed'.",
    "Refused article: endorse 'Refused' with date and time, take a witness, return via RLO.",
    "Money orders: verify identity, count cash before the payee, take signature or thumb impression, hand over.",
    "An insured article is opened at the office only if the addressee requests verification of contents.",
    "Parcels: counter delivery, or door delivery for an additional fee; above 10 kg requires special handling.",
    "The postman clears street letter boxes on his beat and carries the collected mail back to the office.",
    "Equipment: mail bag with shoulder strap, delivery book, pen and ink, date stamp, whistle, bicycle or motorcycle.",
    "Code of conduct: no tips, no bribes, no disclosing contents, no delay or withholding, report suspicious articles.",
  ],
  extendedRules: [
    {
      ruleNumber: "Postal Manual Vol VI Part III, Rule 60",
      ruleText:
        "The postman shall report at the office at the prescribed time and sign the attendance register, so that sorting, sequencing and timely despatch on the beat remain possible.",
      plainExplanation:
        "Behind the punctuality rule lies the day's arithmetic: report by 9, sort and sequence by 10, deliver 10 to 2, return and account 2 to 3. Every late minute at the attendance register is stolen from the round.",
      source: "Postal Manual Vol VI Part III, Rule 60",
    },
    {
      ruleNumber: "Postal Manual Vol VI Part III, Rule 85",
      ruleText:
        "If the addressee is absent, an intimation slip (Form MS-3) shall be dropped showing the article type, the article number, the office where the article can be collected and the retention period, and the article shall be retained for 7 days; if not collected, it is returned as 'Unclaimed'.",
      plainExplanation:
        "Memorise what the slip carries, not just that it exists: article type, article number, collecting office, and the 7-day window. The slip is the only notice the addressee ever gets, so each field is examinable.",
      source: "Postal Manual Vol VI Part III, Rule 85",
    },
    {
      ruleNumber: "Postal Manual Vol VI Part III, Rule 90",
      ruleText:
        "On refusal, the postman shall endorse the article 'Refused' with date and time, obtain a witness signature (preferably a neighbour), and return the article to the office for return to sender via the RLO.",
      plainExplanation:
        "Three steps — endorse, witness, return — and the order matters: the endorsement records the fact, the witness makes it unchallengeable, and the RLO route closes the loop. Without the witness, the addressee can later claim he never refused.",
      source: "Postal Manual Vol VI Part III, Rule 90",
    },
    {
      ruleNumber: "Postal Manual Vol VI Part III, Rule 100",
      ruleText:
        "The postman is personally accountable for every article and every rupee in his custody; any loss makes him liable to disciplinary action and possible compensation, and the delivery book signatures are his legal defence.",
      plainExplanation:
        "Accountability is not a threat but a bargain: the Manual loads the responsibility on the postman's shoulders AND hands him the tool to discharge it — properly taken signatures, thumb impressions and witness entries. Sloppy proof turns an innocent man into a liable one.",
      source: "Postal Manual Vol VI Part III, Rule 100",
    },
  ],
  extraPyqs: [
    {
      year: 2019,
      examCode: "POSTMAN_MG",
      question: "A registered article must be delivered:",
      answer: "Personally to the addressee against his signature in the delivery book",
      explanation:
        "Per Vol VI Part III Rule 75, registered articles demand personal delivery with the addressee's signature (or thumb impression attested by a witness for an illiterate addressee). Dropping a registered article in a letter box is never permitted.",
    },
    {
      year: 2015,
      examCode: "MTS",
      question:
        "After an intimation slip is dropped, an article is retained at the office for collection for:",
      answer: "7 days",
      explanation:
        "Per Vol VI Part III Rule 85, the article is retained for 7 days after the MS-3 intimation; if not collected, it is returned to the sender as 'Unclaimed' through the Returned Letter Office.",
    },
    {
      year: 2021,
      examCode: "POSTMAN_MG",
      question: "The proof required when a postman delivers an insured article is:",
      answer: "The addressee's signature together with a witness's signature",
      explanation:
        "Insured articles are delivered personally against the addressee's signature AND a witness's signature in the insured delivery record; the article is opened at the office only if the addressee requests verification of contents.",
    },
  ],
};

// ============================================================================
// CHAPTER 24 — Mail Guard Responsibilities
// ============================================================================
const ch24: ChapterEnrichment = {
  chapterId: "ch-24-mail-guard-responsibilities",
  manualVault: [
    {
      label: "Vol VII Ch 2 — The travelling custodian",
      extract:
        "The Mail Guard is responsible for the safe custody and proper exchange of mail bags during transit.",
      decode:
        "One sentence defines the whole job: between the dispatching RMS office and the destination, every bag in the van belongs to the Mail Guard. He is the Post Office's legal representative on a vehicle the Department does not own — a train guard's van, a bus luggage hold, a steamer deck.",
      source: "Postal Manual Vol VII, Chapter 2 (General Rules for Transit Sections)",
    },
    {
      label: "Rule 11 — No signature, no transfer",
      extract:
        "Receipts must be taken in hand-to-hand exchange at every interchange of mail.",
      decode:
        "Every bag that leaves the Mail Guard's hands must be paid for with a signature on the Delivery List — and every bag he receives must be paid for with his own. The signature is the legal boundary of responsibility: before it, the bag is yours; after it, it is mine.",
      source: "Postal Manual Vol VII, Chapter I, Rule 11",
    },
    {
      label: "Rule 17 — The journal that outlives the journey",
      extract:
        "The Mail Guard's Journal (Form MG-1) is a permanent record and shall be preserved for audit.",
      decode:
        "The journal is a chronological biography of every bag: number and label details, where and when received, where and when exchanged or delivered, and the receiving officer's signature at each interchange. It is submitted to the dispatching office after each trip, audited monthly by the Divisional Office, and preserved as permanent record — because it is the primary evidence in any mail-loss inquiry.",
      source: "Postal Manual Vol VII, Chapter I, Rule 17",
    },
    {
      label: "Rule 7 — Mail never waits for a cancelled train",
      extract:
        "On interruption to mail movement, the Mail Guard must arrange alternative transport and intimate all concerned offices.",
      decode:
        "The Mail Guard cannot abandon the mail because the train did. Delay: inform the destination office through the nearest station master. Cancellation: find another train or a road van and inform the destination RMS, the originating RMS and the Divisional Office. Theft: report to the station master and the RMS office, and lodge an FIR.",
      source: "Postal Manual Vol VII, Chapter I, Rule 7",
    },
    {
      label: "Rule 9-B — Where the Mail Guard doubles as chief",
      extract:
        "A Transit Mail Office is in charge of a Mail Agent or Mail Guard.",
      decode:
        "At light transit points the roles blend: the same official who guards mail on wheels may also run the TMO that merely receives and forwards closed bags. Remember the pairing — TMOs are commanded by Mail Agents or Mail Guards, never by sorting supervisors.",
      source: "Postal Manual Vol V, Chapter I, Rule 9-B",
    },
    {
      label: "Rule 1 (note) — Why the Mail Guard no longer sorts",
      extract:
        "With the discontinuation of in-train sorting, most mail is now sorted at fixed Sorting Mail Offices, and the Mail Guard's role is purely custody and exchange.",
      decode:
        "History compressed into a note: sorting sections once worked mail on moving trains; that work has moved ashore to SMOs. What remains on wheels is the older, tougher duty — keeping sealed bags safe and exchanging them against signatures.",
      source: "Postal Manual Vol VII, Chapter I, Rule 1 (note)",
    },
    {
      label: "Vol VII Ch 2 — Protecting the van",
      extract:
        "During the journey the Mail Guard protects the mail from theft (van locked at all times), tampering (no unauthorised persons in the van), weather (bags covered if the van leaks), fire (no smoking or open flame) and mishandling (bags stacked carefully to prevent damage).",
      decode:
        "Five threats, five habits. The van is locked with the Mail Guard's PERSONAL lock and he keeps the key; the compartment marked 'POSTAL' is reserved for the Department; and discipline inside the van is his to enforce. Physical security is the quiet 90 percent of the job.",
      source: "Postal Manual Vol VII, Chapter 2 (General Rules for Transit Sections)",
    },
  ],
  factTables: [
    {
      title: "The Mail Guard's kit",
      columns: ["Item", "Purpose"],
      rows: [
        ["Personal lock and key", "The postal van is locked with his own lock; the key never leaves his person"],
        ["Delivery List (Form MS-1)", "The manifest of bags received, exchanged and delivered — signed at every interchange"],
        ["Mail Guard's Journal (Form MG-1)", "Chronological record of every bag: where received, where exchanged, with signatures"],
        ["Tablet or scanner (e-MGJ)", "Electronic journal — each bag's barcode scanned at receipt and exchange, recording the chain of custody automatically"],
      ],
      note: "The lock is physical custody; the two forms are legal custody. Modern divisions replace the paper journal with e-MGJ, never with nothing.",
      source: "Postal Manual Vol VII, Chapter I, Rules 11 and 17; Postal Manual Vol VII, Chapter 2",
      tone: "orange",
    },
    {
      title: "Emergencies on the line",
      columns: ["Situation", "First duty", "Then"],
      rows: [
        [
          "Train delayed",
          "Intimate the destination office through the nearest station master",
          "Record actual times of every interchange in the journal",
        ],
        [
          "Train cancelled mid-journey",
          "Arrange alternative transport — another train or a road van",
          "Intimate the destination RMS, the originating RMS and the Divisional Office",
        ],
        [
          "Theft or tampering",
          "Report to the nearest station master and the RMS office",
          "Lodge an FIR immediately",
        ],
        [
          "Damaged seal or torn bag at exchange",
          "Note the discrepancy on the Delivery List before signing",
          "Intimate the dispatching office immediately",
        ],
      ],
      note: "In every emergency the pattern is identical: secure the mail, then inform. Doing one without the other is half an answer in the exam and half a procedure in real life.",
      source: "Postal Manual Vol VII, Chapter I, Rules 7 and 11",
      tone: "rose",
    },
  ],
  caseStudies: [
    {
      title: "The night the Patna mail arrived late — what the Mail Guard wrote",
      story:
        "Dense fog holds the Patna-bound mail train for five hours at an intermediate junction. The Mail Guard walks to the station master's office and sends word ahead to the destination RMS that the mail will arrive late. Through the fog-bound night, every interchange in his journal is entered with the ACTUAL time of exchange, not the timetable time; at each halt the local agent signs against the bags handed over. When the train finally reaches Patna at 9 AM instead of 4:30, the receiving officer notes the late receipt on the Delivery List, both officers sign, and the Mail Guard submits his journal at his base office. At the monthly audit, the five-hour delay stands fully explained — by the intimation sent at the junction and the honest times in the journal.",
      lesson:
        "Rule 7 plus Rule 17 in one night: intimate through the station master, and let the journal record reality. A delay that is documented becomes history; a delay that is papered over becomes an inquiry.",
    },
    {
      title: "The torn bag at Katpadi junction",
      story:
        "The train halts at Katpadi for three minutes. Among the bags the local agent offers, the Mail Guard spots one with a broken seal and torn canvas. He does not refuse the exchange — the mail must move — but he accepts the bag against a written note of the damaged seal on the Delivery List, gets the local agent's signature on that note, and records the condition in his journal. At the destination, the note travels with the bag to the receiving RMS officer, who intimates the dispatching office. The inquiry that follows traces the bag's last sealed handler in a single evening.",
      lesson:
        "Never accept a defective bag silently. The note on the Delivery List fixes the exact point where the chain of custody shows damage — before the note, the tear is the dispatching office's question; without the note, it becomes the Mail Guard's problem.",
    },
  ],
  examTraps: [
    "Mail Guard vs Sorting Assistant vs Postman: the Mail Guard travels with the mail, the Sorting Assistant sorts at a fixed office, the postman delivers at the door. A question that has the Mail Guard 'sorting articles' has confused him with an SA.",
    "The Mail Guard does not sort — with in-train sorting mostly discontinued (Vol VII Rule 1 note), his work is custody and exchange only.",
    "Through bag vs transit bag: a through bag rides untouched from the originating RMS to the destination RMS; a transit bag is a closed bag containing other closed bags, addressed to a transit office where the inner bags are opened and sorted further.",
    "An exchange is legally complete only when the receiving officer signs the Delivery List (Rule 11) — without the signature, the Mail Guard remains accountable for the bag.",
    "MG-1 vs MS-1: the journal (MG-1) is the Mail Guard's own chronological record; the Delivery List (MS-1) is the manifest exchanged against. Swapping the two form numbers is a classic distractor.",
    "The journal is submitted to the dispatching RMS office after each trip and audited monthly by the Divisional Office — it is a permanent record under Rule 17, not a trip notebook.",
  ],
  rapidFire: [
    "Mail Guard = the Post Office's travelling custodian on train, bus or steamer.",
    "He reports at the dispatching RMS office 30 to 60 minutes before departure.",
    "He verifies bag count and examines seals BEFORE signing for receipt.",
    "The postal van is locked with his personal lock; he keeps the key.",
    "The compartment marked 'POSTAL' is reserved for the Department — no unauthorised person may enter.",
    "Most stations give the Mail Guard only 2 to 5 minutes for an exchange.",
    "Exchange steps: open van, receive (verify count and seals), hand over (take signature), record in journal, re-lock.",
    "Through bags are not exchanged at intermediate stations.",
    "On delay: inform the destination office through the nearest station master.",
    "On cancellation: arrange another train or road van and intimate all concerned (Rule 7).",
    "On theft or tampering: report to the station master and the RMS office, and lodge an FIR.",
    "e-MGJ is the electronic journal — each bag's barcode scanned at receipt and at every exchange.",
  ],
  extendedRules: [
    {
      ruleNumber: "Postal Manual Vol VII, Rule 11",
      ruleText:
        "Receipts must be taken in hand-to-hand exchange at every interchange of mail; the receiving officer's signature on the Delivery List is the legal proof of custody transfer.",
      plainExplanation:
        "Read the rule as a boundary marker: the signature is the moment responsibility changes hands. Without it the exchange is not legally complete — and the Mail Guard continues to answer for a bag that is physically gone but legally still his.",
      source: "Postal Manual Vol VII, Chapter I, Rule 11",
    },
    {
      ruleNumber: "Postal Manual Vol VII, Rule 17",
      ruleText:
        "The Mail Guard's Journal (Form MG-1), recording every bag received, exchanged and delivered with signatures at each interchange, is submitted to the dispatching RMS office after each trip and audited monthly by the Divisional Office; it is preserved as a permanent record.",
      plainExplanation:
        "The audit asks three questions: is every bag from the dispatching office accounted for (delivered at an intermediate station or at the destination)? Is every exchange signed? Was every discrepancy noted and reported? A journal that answers all three is the Mail Guard's armour in any inquiry.",
      source: "Postal Manual Vol VII, Chapter I, Rule 17",
    },
    {
      ruleNumber: "Postal Manual Vol VII, Rule 7",
      ruleText:
        "On interruption to mail movement, the Mail Guard must arrange alternative transport (another train or a road van) and intimate the destination RMS, the originating RMS and the Divisional Office.",
      plainExplanation:
        "The emergency chain in one line: cancel-alternative-intimate. Delayed trains are intimated through the nearest station master; cancelled trains demand real alternative transport; theft adds an FIR to the reporting chain. The mail is never left to wait for the next convenient day.",
      source: "Postal Manual Vol VII, Chapter I, Rule 7",
    },
  ],
  extraPyqs: [
    {
      year: 2018,
      examCode: "POSTMAN_MG",
      question: "The permanent record of bags maintained by a Mail Guard is:",
      answer: "Mail Guard's Journal (Form MG-1)",
      explanation:
        "Per Vol VII Rule 17, the MG-1 journal chronologically records every bag received, exchanged and delivered, with signatures at each interchange. It is preserved as a permanent record and audited monthly by the Divisional Office.",
    },
    {
      year: 2020,
      examCode: "MTS",
      question:
        "A bag exchange between a Mail Guard and a local post office agent is legally complete only when:",
      answer: "The receiving officer signs the Delivery List for the bags received",
      explanation:
        "Per Vol VII Rule 11, hand-to-hand exchange requires the receiver's signature on the Delivery List. Without this signature the exchange is not legally complete and the Mail Guard remains accountable for the bag.",
    },
    {
      year: 2017,
      examCode: "POSTMAN_MG",
      question:
        "A closed bag containing other closed bags, addressed to a transit office where the inner bags will be opened and sorted further, is a:",
      answer: "Transit bag",
      explanation:
        "A transit bag carries several sealed bags as one unit so that a single disposal replaces many; a through bag, by contrast, rides untouched from the originating RMS to the destination RMS without exchange at intermediate stations.",
    },
  ],
};

// ============================================================================
// CHAPTER 25 — Mail Bags, Bundles & the Transit Network
// ============================================================================
const ch25: ChapterEnrichment = {
  chapterId: "ch-25-mail-bags-transit-network",
  manualVault: [
    {
      label: "Rule 9-A — The transit office and its forward bags",
      extract:
        "Any post office situated on a line of through mail communication which receives and sorts bags intended for offices in advance, without opening them, is a transit office; such bags are termed forward bags.",
      decode:
        "Read the tricky verb carefully: a transit office 'sorts bags' — it arranges WHOLE BAGS, never the letters inside. It is a junction station where trains change tracks but nobody boards. The forward bag is the sealed passenger that passes through untouched, and the device exists to reduce the number of loose bags flowing through the network.",
      source: "Postal Manual Vol V, Chapter I, Rule 9-A",
    },
    {
      label: "Rule 26 — The mail bag: protection inside protection",
      extract:
        "A mail bag is a bag containing unregistered and registered articles of the letter mail and unregistered parcels, the registered articles being enclosed in a registered bag.",
      decode:
        "Even inside a sealed mail bag, the registered articles get a second locked room of their own — an inner registered bag. The Department trusts no single wall: every layer of value gets a layer of protection, which is why tampering with a mail bag still does not reach the registered stream.",
      source: "Postal Manual Vol V, Chapter I, Rule 26",
    },
    {
      label: "Rule 25 — Check-slip colours are working signals",
      extract:
        "A check-slip is a label tied to the top of a labelled bundle, printed on paper of different colours — pink for ordinary paid and unpaid bundles, white for ordinary sorting bundles, and blue with the words 'Air Mail' for foreign air mail bundles.",
      decode:
        "A Sorting Assistant reads colour before he reads words: pink is routine mail, white is internal sorting work, blue shouts that an aircraft is waiting. The colour code is speed made visible — three colours, three priorities, zero discussion needed.",
      source: "Postal Manual Vol V, Chapter I, Rule 25",
    },
    {
      label: "Rule 15 — Two kinds of Mail Office",
      extract:
        "Mail Offices are stationary offices of the Railway Mail Service of two kinds — Sorting Mail Offices, which deal with the contents of mail bags addressed to them as well as with closed bags for offices in advance; and Transit Mail Offices.",
      decode:
        "The names are honest: a Sorting Mail Office opens and works the letters; a Transit Mail Office only forwards sealed bags. One question settles every confusion — does this unit ever open a bag addressed to it? Yes means SMO, no means TMO.",
      source: "Postal Manual Vol V, Chapter I, Rule 15",
    },
    {
      label: "Rule 16 — The Record Office: storekeeper and auditor",
      extract:
        "A Record Office is a stationary office of the Railway Mail Service where the work-papers of the sections attached to it are prepared, checked and placed on record, and by which all forms, bags and stationery required for those sections are supplied.",
      decode:
        "Before a trip, the Record Office packs the tiffin — forms, bags, stationery; after the trip, it files the tiffin box — the work-papers. It never touches live mail. Its two duties, supplies and records, are the two halves of one support role for the travelling sections.",
      source: "Postal Manual Vol V, Chapter I, Rule 16",
    },
    {
      label: "Rule 14 — Transit sections: the office that rides",
      extract:
        "Transit sections are the travelling RMS offices on railway or river-steamer lines — sets of Sorting Assistants and Mail Guards who work mail on trains between fixed stations.",
      decode:
        "Everything else in this chapter stands still; the transit section is the Post Office that rides. Its staff work the mail on moving trains between fixed points, and its beat is measured in kilometres of line, not streets.",
      source: "Postal Manual Vol V, Chapter I, Rule 14",
    },
    {
      label: "Rule 24 — The labelled bundle",
      extract:
        "A labelled bundle is a collection of faced unregistered articles of the letter mail securely tied with a check-slip at the top; it is treated in sorting as a single article and is the unit of mail between two offices.",
      decode:
        "Loose letters are tied into one bundle per destination so that a thousand letters become one countable thing. The check-slip on top is the bundle's name tag — and because the bundle counts as a single article, tallies, lists and inquiries all stay humanly simple.",
      source: "Postal Manual Vol V, Chapter I, Rule 24",
    },
    {
      label: "Rule 55 — One word, two worlds: 'beat'",
      extract:
        "The term beat, used in relation to an RMS section, means the portion of a railway or steamer line over which the section works; used in relation to postal overseers and delivery agents, it denotes the area within which they are required to perform delivery.",
      decode:
        "The examiner's favourite definition pair. Same word, parallel universes: for RMS staff a beat is a stretch of steel line; for a postman it is a patch of streets and houses. Read the subject of the sentence before you answer.",
      source: "Postal Manual Vol V, Chapter I, Rule 55",
    },
  ],
  factTables: [
    {
      title: "The bag family: what rides inside and where it travels",
      columns: ["Container", "What rides inside", "Where it travels"],
      rows: [
        [
          "Labelled bundle",
          "Faced articles for one destination, tied with a check-slip on top",
          "Between any two offices, riding inside mail bags",
        ],
        [
          "Mail bag",
          "Letter mail and unregistered parcels; registered articles protected inside an inner registered bag",
          "From post offices to Sorting Mail Offices and onward through the network",
        ],
        [
          "Registered bag",
          "Registered articles — the protected inner bag",
          "Inside the mail bag",
        ],
        [
          "Transit bag",
          "Several closed bags for the same office or section, moving as one unit",
          "Between sorting and transit offices, to be opened at the transit office",
        ],
        [
          "Account bag",
          "Office accounts, cash and correspondence",
          "Between offices exchanging accounts",
        ],
        [
          "Speed Post bag",
          "Speed Post articles",
          "In the Speed Post stream",
        ],
        [
          "Airmail bag",
          "Mail marked for conveyance by air",
          "On air routes",
        ],
        [
          "Parcel bag",
          "Parcels, each carrying its own label",
          "In the parcel stream",
        ],
        [
          "Registered packet bag",
          "Heavy registered packets",
          "Where prescribed for the packet stream",
        ],
      ],
      note: "Letters make bundles, bundles make bags, bags make transit bags — and the Mail Guard rides on top. Learn the nesting order and the whole chapter becomes one diagram.",
      source: "Postal Manual Vol V, Chapter I — the bag family (Rules 24-37)",
      tone: "violet",
    },
    {
      title: "The offices that move the mail",
      columns: ["Unit", "Opens bags?", "Its one job"],
      rows: [
        ["Transit office (Rule 9-A)", "Never", "Forwards whole bags unopened — the forward bags — reducing loose bags in the network"],
        ["Transit Mail Office (Rule 15)", "Never", "Receives and forwards closed bags only"],
        ["Sorting Mail Office (Rule 15)", "Only bags addressed to it", "Sorts contents, re-bags and dispatches; also deals with closed forward bags"],
        ["Record Office (Rule 16)", "No", "Prepares, checks and records work-papers; supplies forms, bags and stationery to attached sections"],
        ["Transit section (Rule 14)", "—", "The travelling RMS office working mail on trains between fixed stations"],
        ["Station (Rule 23)", "—", "A place where sorting of articles is done"],
      ],
      note: "Two never-open units (transit office, TMO) and one opens-its-own-mail unit (SMO) — the third column is the examiner's favourite.",
      source: "Postal Manual Vol V, Chapter I, Rules 9-A, 14, 15, 16 and 23",
      tone: "teal",
    },
  ],
  caseStudies: [
    {
      title: "The empty bags that had to find their way home",
      story:
        "After a week of heavy dispatches, a small sorting office counts sixty empty canvas bags stacked against the wall. Empties are not clutter to be forgotten: they are packed up and returned through the Record Office to the UBO/DBO — the officers responsible for the bag stock — so the same bags can circulate to the next office that needs them. A bag's journey is round-trip; a bag that ends its trip at the far end of a line is a bag the network has lost, even if it is physically safe.",
      lesson:
        "Rule 16 gives the Record Office the supply role, and the UBO/DBO system gives the bags their return ticket. The Department's stock of bags keeps circulating instead of piling up — asset tracking decades before the word existed.",
    },
    {
      title: "The blue bundle and the waiting aircraft",
      story:
        "At a busy Sorting Mail Office, a late tray arrives ten minutes before the air despatch closes. The Sorting Assistant pulls one bundle out first — the one with a blue check-slip marked 'Air Mail'. Pink bundles (ordinary paid and unpaid) and white bundles (sorting work) wait their turn in the tray, because no aircraft is holding a door open for them. The blue bundle reaches the air despatch with two minutes to spare; the rest follow through the ordinary despatch on schedule.",
      lesson:
        "Rule 25's colour code is not decoration — it is triage. Blue means a flight is waiting; the sorter who reads colour first protects the network's fastest stream without reading a single address.",
    },
  ],
  examTraps: [
    "A transit office 'sorts bags without opening them' — the verb 'sorts' means arranging WHOLE BAGS. Any option that has a transit office opening bags and sorting letters describes a Sorting Mail Office.",
    "SMO vs TMO (Rule 15): the Sorting Mail Office opens and works bags addressed to it; the Transit Mail Office only receives and forwards closed bags. The names tell the job — trust them.",
    "Beat has two meanings (Rule 55): a stretch of railway or steamer line for an RMS section; a delivery area for a postman. The examiner will quote one and hope you answer the other.",
    "The Record Office does not sort mail — it prepares, checks and records work-papers and supplies forms, bags and stationery to its attached sections (Rule 16).",
    "Blue on a check-slip means foreign air mail — not Speed Post, not express, not 'urgent ordinary mail'.",
    "Inside every mail bag the registered articles travel in their own registered bag (Rule 26) — protection inside protection, the sentence most worth quoting verbatim.",
  ],
  rapidFire: [
    "The unit of RMS movement is the closed bag, not the letter.",
    "A labelled bundle = faced articles for one destination, tied with a check-slip on top (Rule 24).",
    "Check-slip colours: pink for ordinary paid and unpaid, white for sorting, blue for 'Air Mail' (Rule 25).",
    "A transit office forwards unopened bags called forward bags (Rule 9-A).",
    "Mail Offices are stationary: Sorting MOs open and sort; Transit MOs only forward (Rule 15).",
    "Transit sections are the travelling RMS offices on railway and river-steamer lines (Rule 14).",
    "The Record Office supplies forms, bags and stationery to its attached sections (Rule 16).",
    "Empty bags return to the UBO/DBO through the Record Office.",
    "A set of a section is the staff detail working a trip; a trip is one journey of that set (Rules 21-A and 22).",
    "A station, in RMS language, is simply a place where sorting of articles is done (Rule 23).",
    "An account bag carries office accounts and cash.",
    "The postman's beat is an area; the RMS section's beat is a line (Rule 55).",
  ],
  extendedRules: [
    {
      ruleNumber: "Postal Manual Vol V, Rule 14",
      ruleText:
        "Transit sections are the travelling RMS offices on railway or river-steamer lines; each set is in charge of a Mail Guard or Mail Agent, and sections are numbered serially under the division's name.",
      plainExplanation:
        "Three examinable facts in one rule: transit sections travel (rail or river-steamer), each set is commanded by a Mail Guard or Mail Agent, and their names carry the division's serial number. The travelling office mirrors the stationary Mail Office in miniature.",
      source: "Postal Manual Vol V, Chapter I, Rule 14",
    },
    {
      ruleNumber: "Postal Manual Vol V, Rules 21-A, 22 and 23",
      ruleText:
        "A set of a section is the establishment of sorting assistants that works together throughout the beat of the same section in both directions; a trip is a journey performed by a set of a section from one end of its beat to the other (the out-trip towards the out-station, the in-trip towards headquarters); a station is a place where sorting of articles is done.",
      plainExplanation:
        "Vocabulary triplet: the SET is the people, the TRIP is the journey (out and in), and the STATION is the place where sorting happens. Keep the three apart and a whole family of match-the-following questions collapses into free marks.",
      source: "Postal Manual Vol V, Chapter I, Rules 21-A, 22 and 23",
    },
    {
      ruleNumber: "Postal Manual Vol V, Rule 24",
      ruleText:
        "A labelled bundle is a collection of faced unregistered articles of the letter mail securely tied with a check-slip at the top, treated in sorting as a single article; station bundles are made ordinarily when the articles for an office exceed fourteen.",
      plainExplanation:
        "The bundle's double identity: physically many articles, legally ONE article in sorting. And the number to remember is fourteen — beyond fourteen articles for an office, a station bundle is made as a matter of course.",
      source: "Postal Manual Vol V, Chapter I, Rule 24",
    },
  ],
  extraPyqs: [
    {
      year: 2016,
      examCode: "POSTMAN_MG",
      question:
        "Bags forwarded by a transit office for offices in advance, without being opened, are called:",
      answer: "Forward bags",
      explanation:
        "Rule 9-A of Postal Manual Vol V defines the transit office and names the unopened bags it forwards as forward bags — the device reduces the number of loose bags in the network.",
    },
    {
      year: 2019,
      examCode: "MTS",
      question:
        "The office that prepares, checks and records the work-papers of attached sections and supplies them forms, bags and stationery is the:",
      answer: "Record Office",
      explanation:
        "Rule 16 of Postal Manual Vol V gives the Record Office its double role — work-paper record and supply of stores. It never opens or sorts live mail.",
    },
    {
      year: 2018,
      examCode: "POSTMAN_MG",
      question: "For an RMS section, the word 'beat' means:",
      answer: "The portion of a railway or steamer line over which the section works",
      explanation:
        "Rule 55 of Postal Manual Vol V gives 'beat' two meanings: for an RMS section, a stretch of railway or steamer line; for postmen and village postmen, the area within which they perform delivery.",
    },
  ],
};

// ============================================================================
// CHAPTER 26 — Head Postman, the Postman's Book & Delivery Receipts
// ============================================================================
const ch26: ChapterEnrichment = {
  chapterId: "ch-26-head-postman-postman-book",
  manualVault: [
    {
      label: "Rule 86 — The Head Postman's twin duties",
      extract:
        "Head Postmen are responsible for the proper distribution of work among postmen and for checking that each man leaves with his book correctly written up.",
      decode:
        "The Head Postman is both allocator and auditor: he divides the day's beats fairly, and he inspects the Postman's Book before the round and tallies it after. Supervision at both ends is what turns individual postmen into an accountable delivery system.",
      source: "Postal Manual Vol VI Part III, Rule 86",
    },
    {
      label: "Rule 89 — The Postman's Book: a walking ledger",
      extract:
        "All registered and insured articles, e-Money Orders and ordinary articles on which acknowledgment is required, issued for delivery, are entered in the Postman's Book with the amounts to be recovered on each.",
      decode:
        "This is not a diary of ordinary letters. The Postman's Book records exactly four things: registered articles, insured articles, e-Money Orders, and ordinary articles needing acknowledgement — each with the money to be collected on it. What you TAKE, what MONEY you collect, what you RETURN: all in one place before he steps out.",
      source: "Postal Manual Vol VI Part III, Rule 89 (pp. 46-48)",
    },
    {
      label: "Rule 91 — Report damage at the counter, not the doorstep",
      extract:
        "Damaged articles issued for delivery should be noticed by the postman and reported at once, before he leaves the office.",
      decode:
        "Timing decides whose problem a torn parcel is. Spotted at the issue counter, the damage is the office's affair — re-wrap, re-seal, record. Discovered at the doorstep, the same tear reads as the postman's doing. One sentence, two careers.",
      source: "Postal Manual Vol VI Part III, Rule 91 (p. 48)",
    },
    {
      label: "Rule 97 — The illiterate addressee and the witness",
      extract:
        "Delivery to illiterate addressees is made in the presence of a witness who signs the receipt on the addressee's behalf.",
      decode:
        "When the addressee cannot sign, the proof of delivery does not vanish — it transfers. A known neighbour or witness signs in the addressee's presence, and the chain of proof stays unbroken. The postman never signs on the addressee's behalf.",
      source: "Postal Manual Vol VI Part III, Rule 97 (p. 52)",
    },
    {
      label: "PO Guide Part I, Clause 48 — Pay, Sign, Stay",
      extract:
        "Postmen and other delivery agents are forbidden to deliver any article on which any sum of money is due to the Post Office without receiving immediate payment, or any registered or insured letter or parcel without obtaining the signature of the addressee or his agent; and they are forbidden to deviate from their prescribed beats.",
      decode:
        "Three prohibitions in one clause — count them, because the examiner will offer two. PAY: no article on which money is due is released without immediate payment. SIGN: no registered or insured delivery without the addressee's or agent's signature. STAY: no leaving the beat, not even to come back later for the money.",
      source: "Post Office Guide Part I, Clause 48",
    },
    {
      label: "Rule 105 — Responsibility attaches at issue",
      extract:
        "The postman is responsible for the correct delivery of all articles and the correct payment of e-Money Orders entrusted to him.",
      decode:
        "The word is 'entrusted' — responsibility begins the moment the book is made over, not when the round begins. Deliver rightly or answer for it; the entries in the Postman's Book define exactly what was entrusted.",
      source: "Postal Manual Vol VI Part III, Rule 105 (pp. 56-57)",
    },
    {
      label: "Rule 107 — Same-day closure of the round",
      extract:
        "Undelivered articles must be returned the same day, with the reasons recorded in the Postman's Book.",
      decode:
        "Nothing rides home with the postman overnight. Refused, unclaimed, insufficiently addressed — every undelivered article comes back the same day with its reason written against its entry, so the book balances before the office closes.",
      source: "Postal Manual Vol VI Part III, Rule 107",
    },
  ],
  factTables: [
    {
      title: "The postman's records",
      columns: ["Record", "What it captures", "Rule"],
      rows: [
        [
          "Postman's Book",
          "Every registered and insured article, e-Money Order and acknowledged ordinary article issued for delivery, with amounts to be recovered",
          "Rule 89",
        ],
        [
          "Receipts for articles issued",
          "Proof of what was issued to the postman for delivery",
          "Rule 92",
        ],
        [
          "Receipts for intimations and notices",
          "A separate book of receipts for the intimations and notices the postman delivers",
          "Rule 93",
        ],
        [
          "Addressee's receipt and acknowledgement",
          "The addressee's signature for every registered article delivered",
          "Rule 96",
        ],
        [
          "The evening tally",
          "Head Postman checks the book, the cash remittance and the receipts at the end of the round",
          "Rule 86",
        ],
      ],
      note: "Issue-side records (what he took) and delivery-side records (what he handed over) must meet at the evening tally — the Head Postman is the meeting's chairman.",
      source: "Postal Manual Vol VI Part III, Rules 86, 89, 92, 93 and 96",
      tone: "emerald",
    },
    {
      title: "Special delivery cases",
      columns: ["Case", "How delivered", "Rule"],
      rows: [
        [
          "Illiterate addressee",
          "A witness signs the receipt on the addressee's behalf",
          "Rule 97",
        ],
        [
          "Insured article addressed to a minor",
          "Delivered only to the guardian",
          "Rule 99",
        ],
        [
          "Money order addressed to a minor",
          "Delivered to the guardian or per local authorisation",
          "Rule 102",
        ],
        [
          "Person without hands or fingers",
          "Payment follows the prescribed thumb-impression procedure",
          "Rule 103",
        ],
        [
          "Article with money due (postage, customs, other charges)",
          "Released only after immediate payment — no credit, no call-again",
          "PO Guide Part I, Clause 48",
        ],
        [
          "e-Money Order",
          "Verify identity, pay, take receipt, record",
          "Rule 100",
        ],
      ],
      note: "Every special case keeps the same promise: the proof of delivery never disappears — it only changes shape.",
      source: "Postal Manual Vol VI Part III, Rules 97-103; Post Office Guide Part I, Clause 48",
      tone: "amber",
    },
  ],
  caseStudies: [
    {
      title: "The evening tally that found the missing entry",
      story:
        "At the Guntur HPO counter, the Head Postman issues 6 registered articles to Postman Ravi and both initial the Postman's Book. At 2 PM the tally shows only 5 accounted for: four signatures and one article returned with a reason — the sixth is neither delivered nor returned. Rule 106 applies: losses are reported immediately, not at the day's convenience. By evening the trace finds the article — delivered at house 34 where the addressee's agent signed, but the postman had missed the entry against his rush. The entry is completed, and both officers initial the correction. Reported the same day, it is an error; hidden, it would have been an offence.",
      lesson:
        "Rule 105 fixes responsibility, and Rule 106 pairs it with immediate reporting. The evening tally exists precisely so that a paper gap is discovered while memory is fresh — the book is the postman's defence only when it is made to balance daily.",
    },
    {
      title: "The customs-due parcel and the tempting shortcut",
      story:
        "At the last house of the round, an addressee receives a parcel with Rs 250 customs duty due. He asks the postman to leave the parcel now and collect the money tomorrow — 'just this once'. Clause 48 forbids both halves of the favour: the postman cannot deliver an article on which money is due without immediate payment, and he cannot deviate from his beat to return for it later. The postman explains, leaves an intimation, and takes the parcel back the same day. The addressee pays at the counter the next morning and collects his parcel.",
      lesson:
        "Clause 48's three prohibitions — pay, sign, stay — are not obstacles to service but protection for the honest postman: no credit deliveries to be argued about later, no beat deviations to be explained, no exceptions to be remembered wrongly.",
    },
  ],
  examTraps: [
    "The Postman's Book is not a diary of ordinary letters — it records registered and insured articles, e-Money Orders and ordinary articles requiring acknowledgement, WITH the amounts to be recovered on each (Rule 89).",
    "Damage reported at the issue counter is the office's problem; the same damage reported at the doorstep is the postman's problem (Rule 91). Questions test the timing, not the tear.",
    "Clause 48 carries THREE prohibitions — no delivery without immediate payment, no registered or insured delivery without signature, no deviation from the beat. Options listing only two are the trap.",
    "For an illiterate addressee, a WITNESS signs the receipt (Rule 97) — the postman himself never signs on the addressee's behalf.",
    "Rules 109-110 make detaining articles and neglect of duty punishable service offences — a postman keeping an article 'briefly' is not a lapse but an offence.",
    "Responsibility under Rule 105 attaches from the moment the articles are entrusted at issue — not from the moment the round begins.",
  ],
  rapidFire: [
    "Head Postman: distributes work among postmen and checks the books before and after rounds (Rule 86).",
    "Every postman must possess a sound knowledge of postal business (Rule 87).",
    "Rule 88 lists the forms a postman must carry on the round.",
    "Postman's Book: registered, insured, e-Money Orders, acknowledged articles — with amounts to recover (Rule 89).",
    "Addresses on articles are noted at issue so that mis-delivery can be detected (Rule 90).",
    "A damaged article is reported at the counter, before leaving the office (Rule 91).",
    "Rule 92: receipts for articles issued. Rule 93: a separate receipt book for intimations and notices.",
    "Clause 48 in three words: pay, sign, stay — immediate payment, signature, no beat deviation.",
    "Insured articles and money orders for minors go to the guardian (Rules 99 and 102).",
    "Rule 105: the postman answers for every article and every e-Money Order payment entrusted to him.",
    "Losses are reported immediately (Rule 106); undelivered articles return the same day with reasons (Rule 107).",
    "Rule 111: the Postman Mobile Application captures the addressee's image and GPS location — the same proof, digital.",
  ],
  extendedRules: [
    {
      ruleNumber: "PM Vol VI Part III, Rule 87",
      ruleText:
        "Every postman must possess a sound knowledge of postal business, because the public asks questions at the doorstep and a wrong answer from a uniformed postman is the Department's wrong answer.",
      plainExplanation:
        "Rule 87 makes the postman an information counter on wheels. The reasoning is examinable itself: the uniform converts the individual's ignorance into the Department's official error.",
      source: "Postal Manual Vol VI Part III, Rule 87",
    },
    {
      ruleNumber: "PM Vol VI Part III, Rule 90",
      ruleText:
        "The addresses on articles handed to the postman are noted so that mis-delivery can be detected.",
      plainExplanation:
        "A small prophylactic rule: noting addresses at issue creates the baseline against which a wrong delivery is later detected. Detection without a baseline is guesswork.",
      source: "Postal Manual Vol VI Part III, Rule 90",
    },
    {
      ruleNumber: "PM Vol VI Part III, Rule 106",
      ruleText:
        "Losses of articles or money must be reported immediately.",
      plainExplanation:
        "Rule 106 is the alarm that pairs with Rule 105's responsibility: the moment a gap appears between the book and reality, the postman's duty is to shout, not to search quietly. Immediate reporting converts him from suspect to reporter.",
      source: "Postal Manual Vol VI Part III, Rule 106",
    },
    {
      ruleNumber: "PM Vol VI Part III, Rule 111",
      ruleText:
        "The Postman Mobile Application delivers articles electronically and captures the addressee's image and GPS location.",
      plainExplanation:
        "Rule 111 digitises the chain of proof: what the signature proved on paper, the image and GPS pin prove on the phone. The principle survives the technology.",
      source: "Postal Manual Vol VI Part III, Rule 111",
    },
  ],
  extraPyqs: [
    {
      year: 2017,
      examCode: "POSTMAN_MG",
      question: "Under Rule 86, the Head Postman's responsibilities include:",
      answer:
        "Proper distribution of work among postmen and checking that each postman leaves with his book correctly written up",
      explanation:
        "Rule 86 of PM Vol VI Part III makes Head Postmen responsible for distribution of work and for checking the books — supervision at issue and at the evening tally alike.",
    },
    {
      year: 2020,
      examCode: "MTS",
      question:
        "A postman notices a torn parcel among the articles issued to him. He must report it:",
      answer: "At once, before he leaves the office",
      explanation:
        "Rule 91 of PM Vol VI Part III — damage noticed and reported at issue is the office's responsibility; the same damage reported at the doorstep becomes the postman's problem.",
    },
    {
      year: 2019,
      examCode: "POSTMAN_MG",
      question: "Under Rule 107, undelivered articles must be:",
      answer:
        "Returned the same day, with the reasons recorded in the Postman's Book",
      explanation:
        "Rule 107 requires same-day return of undelivered articles with reasons recorded, so the Postman's Book balances before the office closes. Nothing stays with the postman overnight.",
    },
  ],
};

// ============================================================================
// CHAPTER 27 — Letter Boxes, Beats & the Village Postman
// ============================================================================
const ch27: ChapterEnrichment = {
  chapterId: "ch-27-letterbox-beat-village-postman",
  manualVault: [
    {
      label: "Rule 116 — The letter-box attendant's clock",
      extract:
        "Letter-box attendants must open the boxes at the prescribed hours, keep the boxes and surroundings clean, and ensure no mail remains after the last clearance.",
      decode:
        "Three duties, one philosophy: the clearance schedule printed on every letter box is a public promise. Clock (clear on the timetable), key (custody of access), clean (box and surroundings) — and the day's last clearance leaves the box empty, because mail left overnight in a street box is mail abandoned.",
      source: "Postal Manual Vol VI Part III, Rule 116 (p. 60)",
    },
    {
      label: "Rule 117 — Outside boxes are never forgotten boxes",
      extract:
        "Outside letter boxes are cleared by letter-box attendants and a record of each clearance is maintained.",
      decode:
        "The stand-alone iron boxes at street corners, markets and railway stations carry the public's trust far from the office — so every single clearance is written down. The record is the proof that the promise on the box was kept, at the exact box, at the exact hour.",
      source: "Postal Manual Vol VI Part III, Rule 117 (pp. 60-61)",
    },
    {
      label: "Rule 118 — The attendant may also be the carrier",
      extract:
        "Letter-box attendants may be employed to carry mails between the office and the boxes, or between offices, when required.",
      decode:
        "The rule that joins collection to movement: the same attendant who empties a box may also walk or ride its contents to the office, or carry mail between offices. One official, one chain of custody, from box to sorting table.",
      source: "Postal Manual Vol VI Part III, Rule 118",
    },
    {
      label: "Vol V Rule 54 — Facing: the class-photo trick",
      extract:
        "Face and facing: the operation of turning articles address-side-up with the addresses lying in the same direction.",
      decode:
        "Facing is preparation, not sorting: every envelope turned address-up, all pointing one way — like a class photo where everyone looks at the camera. Two seconds per letter here saves an hour later, because a sorter can then read a whole tray at a glance without flipping a single envelope.",
      source: "Postal Manual Vol V, Chapter I, Rule 54",
    },
    {
      label: "Vol V Rule 55 — The postman's beat",
      extract:
        "For postal overseers and delivery agents such as postmen and village postmen, the beat denotes the area within which they are required to perform delivery.",
      decode:
        "For the postman, a beat is territory — compact, following natural street lines, never overlapping a neighbour's, and matched to one sorted bundle of mail. The same word on the RMS side means a stretch of railway line; always read the subject first.",
      source: "Postal Manual Vol V, Chapter I, Rule 55",
    },
    {
      label: "Vol V Rule 56-A — Late letters still make the train",
      extract:
        "Late letters are those posted after the hour fixed for the closing of a despatch but within the allowed interval, with the prescribed late fee affixed besides postage; they are separately stamped and attached to the correct despatch.",
      decode:
        "The rule builds a grace window between the printed closing hour and the actual departure. Pay the late fee inside that window and your letter is stamped separately and attached to the very despatch it 'missed'. Miss the window — or skip the fee — and the article is 'too late', detained for the next despatch.",
      source: "Postal Manual Vol V, Chapter I, Rule 56-A",
    },
    {
      label: "Vol V Rule 57 — Same-day U-turn for wrong mail",
      extract:
        "Mis-sent and mis-directed articles must be re-labelled and returned to the correct stream of mail the same day.",
      decode:
        "Wrong-office mail never sleeps in a tray. A mis-sent article (wrong office or wrong route) or a mis-directed one (wrong English destination written at booking) is re-labelled and pushed back into the correct stream the same day — because overnight it would cost the customer a full mail cycle.",
      source: "Postal Manual Vol V, Chapter I, Rule 57",
    },
    {
      label: "PO Guide Part I — The village postman's portfolio",
      extract:
        "Postmen in rural areas provide facilities including collection and delivery of mail, acceptance of savings bank transactions, pension and DBT disbursement, and booking of money orders.",
      decode:
        "In rural India the postman — today very often the Gramin Dak Sevak — is a counter, a bank branch and a pension window moving on two wheels. Where the nearest bank may be 30 kilometres away, his beat is not a route; it is the government's footprint.",
      source: "Post Office Guide Part I — Facilities provided by postmen in rural areas",
    },
  ],
  factTables: [
    {
      title: "Late, too late, mis-sent, mis-directed",
      columns: ["Term", "What happened", "What the office does"],
      rows: [
        [
          "Late letter",
          "Posted after the closing hour of the despatch but within the allowed interval, with the late fee paid",
          "Separately stamped and attached to the correct despatch (Rule 56-A)",
        ],
        [
          "Too-late letter",
          "Posted after the last opportunity for inclusion has passed, or without the late fee",
          "Detained and sent with the next despatch",
        ],
        [
          "Mis-sent article",
          "Forwarded erroneously to an office other than its destination, or by a route other than the prescribed one",
          "Re-labelled and returned to the correct stream the same day (Rule 57)",
        ],
        [
          "Mis-directed article",
          "A vernacular article on which the office of posting wrote an incorrect destination in English",
          "Corrected and re-routed the same day (Rule 57)",
        ],
      ],
      note: "Two time-words (late, too late) and two error-words (mis-sent, mis-directed). The fee and the interval decide the first pair; where the error happened — transit or booking counter — decides the second.",
      source: "Postal Manual Vol V, Chapter I, Rules 56-A and 57",
      tone: "fuchsia",
    },
    {
      title: "Letter-box clearance: the logic of the timetable",
      columns: ["Box", "Who clears", "The rule in one line"],
      rows: [
        [
          "Letter boxes of the office",
          "Letter-box attendant",
          "Opened at the prescribed hours; no mail may remain after the last clearance (Rule 116)",
        ],
        [
          "Outside (street) letter boxes",
          "Letter-box attendant",
          "Every clearance is recorded (Rule 117)",
        ],
        [
          "Letter boxes on a postman's beat",
          "The postman on his round",
          "Cleared during delivery and the contents carried back to the office",
        ],
        [
          "Village letter boxes",
          "The village postman / Gramin Dak Sevak",
          "Cleared along the rural beat, often across several hamlets",
        ],
      ],
      note: "Every box opens with one key pattern held under strict custody, so responsibility for any box's contents is never ambiguous — and the clearance schedule is printed on every letter box for the public to see.",
      source: "Postal Manual Vol VI Part III, Rules 116-118",
      tone: "teal",
    },
  ],
  caseStudies: [
    {
      title: "The letter that caught the 6:15 van",
      story:
        "A merchant's invoice must reach Chennai tonight. He reaches the window at 6:05 PM — five minutes after the 6 PM closing of the despatch, but inside the allowed interval — and pays the prescribed late fee besides postage. His letter is a late letter: it is separately stamped and attached to the correct despatch, and the 6:15 van carries it out of town. Behind him in the queue, another customer arrives at 6:20 without the fee; his article is a too-late letter — accepted, but held for the next despatch. Two customers, fifteen minutes, two completely different postal fates.",
      lesson:
        "Rule 56-A is a race between the fee and the interval: the fee affixed within the window rides the missed despatch; the fee unpaid — or the window passed — waits for the next one. The separate stamp is what tells the story to every office down the line.",
    },
    {
      title: "The only officer the village sees",
      story:
        "The village postman covers three hamlets by bicycle: letters delivered, a savings deposit accepted, a pension payment disbursed, a money order booked — all along one rural beat. For twelve households he is the bank, the post office and the pension counter in one person. One monsoon week the road washes out; he walks the last three kilometres because the pension must be paid on schedule — the village's month depends on it. No other government officer appears in that village all year.",
      lesson:
        "The PO Guide lists 'facilities provided by postmen in rural areas' as a syllabus topic because the village postman is infrastructure: mail plus savings plus pensions plus money orders. His honesty and his schedule are the Department's — and the government's — reputation in rural India.",
    },
  ],
  examTraps: [
    "Facing is NOT sorting: facing only turns articles address-side-up with addresses in one direction (Rule 54); assignment to destinations comes afterwards. Options calling facing 'preliminary sorting' are half-true and fully wrong.",
    "Beat: for an RMS section it is a portion of a railway or steamer line; for a postman or village postman it is the delivery area (Rule 55). The examiner's favourite cross-reference in the whole volume.",
    "A late letter still travels with the despatch whose closing hour it missed — separately stamped and attached (Rule 56-A). 'Detained for the next despatch' describes a too-late letter, not a late one.",
    "Mis-sent is a transit error (wrong office or wrong route); mis-directed is a booking-counter error (wrong English destination written on a vernacular article). Both are re-routed the same day under Rule 57.",
    "Rule 117 requires a record of EVERY clearance of an outside letter box — 'no record needed for street boxes' is the planted distractor.",
    "The village postman does savings, pension/DBT and money-order work as well as mail — treating him as 'delivery only' loses the entire rural-facilities question.",
  ],
  rapidFire: [
    "Letter-box attendants open boxes at the prescribed hours and keep box and surroundings clean (Rule 116).",
    "No mail may remain in a box after the last clearance of the day (Rule 116).",
    "Every clearance of an outside letter box is recorded (Rule 117).",
    "Attendants may also carry mails between the office and the boxes, or between offices (Rule 118).",
    "All boxes open with one key pattern, held under strict custody.",
    "The clearance schedule is printed on every letter box — a public promise.",
    "Facing: address-side up, all addresses turned the same way (Rule 54).",
    "The face of an article is the side bearing the address.",
    "Beat, for a postman or village postman, is the area within which delivery is performed (Rule 55).",
    "Mis-sent and mis-directed articles are re-routed the same day (Rule 57).",
    "Rural postmen accept savings transactions and disburse pensions and DBT.",
    "The village postman is often a Gramin Dak Sevak serving several hamlets on one beat.",
  ],
  extendedRules: [
    {
      ruleNumber: "PM Vol VI Part III, Rule 118",
      ruleText:
        "Letter-box attendants may be employed to carry mails between the office and the letter boxes, or between offices, when required.",
      plainExplanation:
        "The rule that closes the loop between collection and conveyance: the person who empties the box may also move the mail. One attested chain of custody from street box to sorting table.",
      source: "Postal Manual Vol VI Part III, Rule 118",
    },
    {
      ruleNumber: "PM Vol V, Rule 56-A",
      ruleText:
        "Late letters are presented at the window of a Post Office or Mail Office, or posted in a Mail Office's letter box, after the prescribed closing hour of the mail but within the allowed interval, with the prescribed late fee affixed besides postage; letters posted within that interval without full prepayment of postage and late fee are 'too late' — stamped 'Detained late fee not paid' and held for the next dispatch.",
      plainExplanation:
        "The full anatomy of the grace window: WHERE (window or Mail Office letter box), WHEN (after closing hour but within the interval), and WITH WHAT (postage PLUS late fee). Fail any one — time, place, or payment — and the article flips from 'late' to 'too late' with a detention stamp on it.",
      source: "Postal Manual Vol V, Chapter I, Rule 56-A",
    },
    {
      ruleNumber: "PM Vol V, Rule 54",
      ruleText:
        "The face of an article is the side bearing the address; facing is the operation of arranging articles with the address-side upwards and the addresses turned in the same direction.",
      plainExplanation:
        "Two definitions for the price of one: the FACE is a side (the addressed one), FACING is an action (turning every face upward and one way). Exams split the pair and hope you merge them.",
      source: "Postal Manual Vol V, Chapter I, Rule 54",
    },
  ],
  extraPyqs: [
    {
      year: 2018,
      examCode: "POSTMAN_MG",
      question:
        "Letters posted after the closing hour of a despatch but within the allowed interval, with the late fee paid, are:",
      answer: "Late letters — separately stamped and attached to the correct despatch",
      explanation:
        "Rule 56-A of Postal Manual Vol V: the late fee inside the allowed interval keeps the letter on the despatch it missed; without the fee (or past the interval) the article is 'too late' and held for the next dispatch.",
    },
    {
      year: 2015,
      examCode: "MTS",
      question: "For a postman or village postman, the 'beat' is:",
      answer: "The area within which he is required to perform delivery",
      explanation:
        "Rule 55 of Postal Manual Vol V gives 'beat' two senses: for an RMS section, the portion of a railway or steamer line over which it works; for delivery agents, the delivery area.",
    },
    {
      year: 2021,
      examCode: "POSTMAN_MG",
      question: "Under Rule 117, clearances of outside letter boxes are:",
      answer: "Recorded every time the box is cleared",
      explanation:
        "Rule 117 of PM Vol VI Part III requires a record of each clearance of outside letter boxes, so the printed schedule on every box is verifiable box by box and hour by hour.",
    },
  ],
};

// ============================================================================
// CHAPTER 34 — Definitions Dictionary (Postal Manual Vol V, Ch. I)
// ============================================================================
const ch34: ChapterEnrichment = {
  chapterId: "ch-34-definitions-dictionary-vol5",
  manualVault: [
    {
      label: "Rule 26 — Mail bag: the workhorse container",
      extract:
        "A mail bag is a bag containing unregistered and registered articles of the letter mail and unregistered parcels, the registered articles being enclosed in a registered bag; it is of three kinds — station, sorting and combined; mail bags are due bags; bags between a cash office and a financed SO contain a cash bag inside the registered bag, marked 'F' in the due-mail lists.",
      decode:
        "The mail bag is the network's standard container, and the definition hides four testable nuggets: registered mail rides in its own inner bag; the three kinds are station, sorting and combined; the mail bag is a DUE bag (expected every day); and the special cash-office arrangement is flagged with the letter 'F'.",
      source: "Postal Manual Vol V, Chapter I, Rule 26",
    },
    {
      label: "Rules 10 & 23 — Sorting Office and sorting articles",
      extract:
        "A Sorting Office opens sorting mail bags and disposes of their contents — to simplify sorting elsewhere, reduce the number of bags exchanged and cut the weight carried. Station articles are articles intended for delivery from the office to which they are sent; sorting articles are to be sorted and forwarded by the receiving office; unpaid and short-paid letter mail for sub and branch offices is treated as station articles for their HO or SO.",
      decode:
        "Why does a Sorting Office exist at all? Three reasons, straight from the rule: simplify sorting elsewhere, reduce bags exchanged, cut weight carried. And the article pair: STATION articles stop at the receiving office (delivered there); SORTING articles sail on (sorted and forwarded). Even unpaid and short-paid letter mail for BOs becomes 'station' mail — for the HO or SO that will account for it.",
      source: "Postal Manual Vol V, Chapter I, Rules 10 and 23",
    },
    {
      label: "Rule 9-A — Transit office and forward bags",
      extract:
        "Any post office situated on a line of through mail communication which receives and sorts bags intended for offices in advance, without opening them, is a transit office; such bags are termed forward bags — a device that reduces the number of loose bags.",
      decode:
        "The transit office is the network's junction: it rearranges sealed bags, never their contents. The purpose clause is examinable on its own — the forward-bag device exists to REDUCE the number of loose bags flowing between offices.",
      source: "Postal Manual Vol V, Chapter I, Rule 9-A",
    },
    {
      label: "Rules 21-A & 21-B — The two kinds of set",
      extract:
        "A set of a section is the establishment of sorting assistants that works together throughout the beat of the same section in both directions, serially numbered (A-26/Set No. 4); every set of a section has the same working hours, strength and mail exchange. A set of a Mail Office is the establishment on duty at the same time, numbered consecutively with Set No. 1 commencing at or immediately after zero hours (Nagpur RMS/1); alternate-night sets carry 'Batch A' and 'Batch B' after the number.",
      decode:
        "Section sets are interchangeable clones — same hours, same strength, same mail, working both directions of the line. Mail Office sets are shifts on a clock — numbered from midnight, each with different hours and mail, with Batch A and Batch B sharing alternate nights. Example names tell you which world you are in: 'A-26/Set 4' is a section; 'Nagpur RMS/1' is a Mail Office.",
      source: "Postal Manual Vol V, Chapter I, Rules 21-A and 21-B",
    },
    {
      label: "Rule 26-A — Airmail bag: the 30-kilogram rule",
      extract:
        "The airmail bag carries unregistered and registered articles under the All-Up scheme in a blue dosuti bag; nil dispatches need no bag (an entry in the delivery bill suffices); under fifty articles without insured items or air parcels may travel in an airmail cover; air parcels inside require the label superscription 'C.A.P.'; registered articles under 25 go as a sealed registered bundle with the list rather than a bag; and an airmail bag or air TB must not exceed 30 kg.",
      decode:
        "A definition that is really a packing manual. Four numbers to bank: under 50 articles may ride in a cover instead of a bag; under 25 registered articles ride as a sealed registered bundle; air parcels are flagged 'C.A.P.'; and the whole bag or air transit bag must never exceed 30 kg. Nil dispatch needs no bag at all — just the entry in the delivery bill.",
      source: "Postal Manual Vol V, Chapter I, Rule 26-A",
    },
    {
      label: "Rule 53 — Due mails vs unusual mails",
      extract:
        "Due mails are all bags, articles and documents that must be dispatched daily or at regular intervals; unusual mails are parcel bags, packet bags, special bags, camp bags, telegraph bags and any other bags not included in the term 'due mail'.",
      decode:
        "The membership test is obligation: a due bag MUST go, empty or not; an unusual bag goes only when there is something to send. The unusual list is worth memorising verbatim — parcel, packet, special, camp, telegraph — because each of those five names reappears in its own definition elsewhere in the dictionary.",
      source: "Postal Manual Vol V, Chapter I, Rule 53",
    },
    {
      label: "Rule 55 — Beat, including the offices served",
      extract:
        "The beat of an RMS section is the portion of a railway or steamer line over which the section works; for postal overseers and delivery agents (postmen, village postmen) it is the area within which they perform their duties — and it includes the Post Offices served by the official.",
      decode:
        "The famous two-world definition, plus a tail that exams extract: the postman's beat INCLUDES the Post Offices served by him. So a postman's beat is not just streets — any post office lying within his delivery area is part of his beat.",
      source: "Postal Manual Vol V, Chapter I, Rule 55",
    },
    {
      label: "Rule 57-A — Trial card: the network measuring itself",
      extract:
        "Trial cards are service postcards [M 26(a)] employed to compare alternative mail routes or investigate detention, carrying printed columns for source of receipt, remarks, manner of disposal, the office or section date-stamp and the signature of the HSA/Postmaster/Supervisor. Each handling office fills them in; the destination Postmaster notes the conveying and delivery mail dates and hours before returning the card in a service cover to the issuing officer. A trial card is forwarded by any route marked on it and never included in a station bundle.",
      decode:
        "When the Department suspects a route is slow, it mails itself a stopwatch. Five filled columns at every handling office, timings noted at the destination, and the card flies home to the issuing officer in a service cover. Two handling rules are pure exam material: any marked route may carry it, and it never travels inside a station bundle.",
      source: "Postal Manual Vol V, Chapter I, Rule 57-A",
    },
  ],
  factTables: [
    {
      title: "The due-bag club vs the unusual mails",
      columns: ["Club", "Members", "The rule in one line"],
      rows: [
        [
          "Due bags — made up even when there is nothing to send",
          "Registered bag, transit bag, account bag, Branch Office bag, mail bag, and the registered packet bag where prescribed",
          "A missing due bag is an anomaly that gets hunted the same day",
        ],
        [
          "Not due — unusual when dispatched",
          "Parcel bags, packet bags, special bags, camp bags, telegraph covers, cash bags",
          "They travel only when there is something to send",
        ],
        [
          "Not due — bundles",
          "Labelled bundles, registered bundles, insured bundles",
          "A bundle is treated as a single article, never as a due bag",
        ],
      ],
      note: "The registered bag is the star member of the due club: it must be prepared whether or not a cash bag or registered articles exist — while the parcel bag is never due and is unusual when dispatched.",
      source: "Postal Manual Vol V, Chapter I, Rules 26-37 and 53",
      tone: "rose",
    },
    {
      title: "Definitions that sound alike",
      columns: ["Pair", "The difference", "Memory hook"],
      rows: [
        [
          "Set of a section vs set of a Mail Office",
          "Section sets share hours, strength and mail across both directions; MO sets are numbered consecutively from zero hours, with Batch A/B on alternate nights",
          "Section sets share; Office sets start at midnight",
        ],
        [
          "Late letter vs too-late letter",
          "Late fee affixed within the allowed interval rides the same despatch; fee unpaid or interval passed means detention for the next despatch",
          "The fee rides the train",
        ],
        [
          "Mis-sent vs mis-directed",
          "Transit error (wrong office or wrong route) vs booking error (wrong English destination written on a vernacular article)",
          "Sent astray in transit, directed wrong at booking",
        ],
        [
          "Station articles vs sorting articles",
          "Delivered from the receiving office vs sorted and forwarded by it",
          "Station stops; Sorting sails",
        ],
        [
          "Due mail list vs sorting list",
          "The bags to be received and dispatched by an office or section vs the offices for which mail bags and registered bags are made up",
          "List of bags vs list of offices",
        ],
        [
          "A order vs B order",
          "A orders prescribe changes in sorting lists; B orders guide subordinates on all other subjects, with 'T' prefixed for camp matters",
          "A alters; B briefs",
        ],
      ],
      note: "Both A orders and B orders issue from the same authority — the Superintendent, RMS. The difference is subject, not power.",
      source: "Postal Manual Vol V, Chapter I, Rules 21-A, 21-B, 46, 47, 52-A, 56-A and 57",
      tone: "violet",
    },
  ],
  caseStudies: [
    {
      title: "The registered bag that flew empty",
      story:
        "A quiet Tuesday at a Sub-Office: no registered article to send, no cash bag for the HO. The Sub-Postmaster still closes the registered bag — list inside, seal on, dispatched with the night mail. Why? Because the registered bag is a due bag: it must be prepared whether or not there is anything to send. That night the bag fails to arrive at the Head Office. Because the bag is DUE, its absence is instantly an anomaly: inquiries begin the same night, and the bag is traced to a missed van at a junction. Had the registered bag been an 'only-when-needed' bag, its absence would have meant nothing — and the mail system would have no heartbeat to monitor.",
      lesson:
        "Due-bag logic is the network's heartbeat monitor: a bag that must appear is a bag whose absence is audible. That is why Rule 53 separates due mails from unusual mails, and why the registered bag tops the due club.",
    },
    {
      title: "The trial card that timed the mail",
      story:
        "A Superintendent, RMS suspects that a route change has quietly slowed the mail between two cities. He issues trial cards — service postcards [M 26(a)] — to travel the suspected route. At every handling office, the card is filled in: source of receipt, remarks, manner of disposal, the office or section date-stamp, and the signature of the HSA, Postmaster or Supervisor. The destination Postmaster notes the conveying and delivery mail dates and hours, then returns the card in a service cover to the issuing officer. The timings point to a detention at one junction, and the sorting list is amended by an A order. The card travelled by the route marked on it and never once rode inside a station bundle.",
      lesson:
        "Rule 57-A is the Department measuring itself: a five-column stopwatch in card form. And the correction that follows is an A order — because changing a sorting list is exactly what A orders are for.",
    },
  ],
  examTraps: [
    "The registered bag is due — it must be prepared even when there is nothing to send (Rule 28); the parcel bag is never due and is treated as unusual mail when dispatched (Rule 30). Options love to swap these two.",
    "Mis-sent vs mis-directed: mis-sent is erroneous forwarding to the wrong office or by the wrong route; mis-directed is a vernacular article on which the office of posting wrote the wrong English destination (Rule 57).",
    "A 'too late' letter is stamped 'Detained late fee not paid' and held for the next dispatch — it is neither refused nor returned to sender.",
    "A orders and B orders are both issued by the Superintendent, RMS — the difference is subject (sorting-list changes vs everything else), not authority; camp matters get the 'T' prefix (Rules 46-47).",
    "Set of a section (e.g., A-26/Set No. 4) works the same beat in both directions with identical hours and strength; set of a Mail Office (e.g., Nagpur RMS/1) is numbered from zero hours with Batch A and Batch B on alternate nights — never mix the two numbering logics.",
    "A trial card is never included in a station bundle and may be forwarded by any route marked on it (Rule 57-A).",
  ],
  rapidFire: [
    "'Postmaster-General' covers PCPMG, CPMG, Regional PMG and Director of Postal Services — plus any officer exercising those powers (Rule 1).",
    "The GPO is a first-class Head Office at the headquarters of the Head of a Circle (Rules 5-8).",
    "A Branch Office keeps direct account with its Head or Sub-Office, termed its accounts office.",
    "Station bundles are made ordinarily when articles for an office exceed fourteen; territorial bundles at twenty-five and above.",
    "Check-slip colours: pink for ordinary paid/unpaid, white for sorting, blue for 'Air Mail'; white slips carry two blue diagonal lines for express, green for local, a yellow strip for Rajdhani and a blue strip for Metro.",
    "The money order check-slip is Form M.O. 70, printed red on white or Badami paper (Rule 25-A).",
    "A registered bundle is made when registered articles for an office exceed two; an insured bundle when insured letters exceed one.",
    "An airmail bag or air transit bag must not exceed 30 kg; air parcels inside carry the superscription 'C.A.P.' (Rule 26-A).",
    "A bag between a cash office and a financed SO carries a cash bag inside the registered bag, marked 'F' in the due-mail lists (Rule 26).",
    "The insured bag never travels loose — inside a parcel bag when one is made up, otherwise inside the mail bag (Rule 31).",
    "The telegraph cover is Form T.I. 60 (Rule 39); the trial card is a service postcard [M 26(a)] (Rule 57-A).",
    "A CMO or Bulk Mail Centre serves a firm capable of posting 5000 unregistered or 250 registered articles at a time (Rule 15-A).",
  ],
  extendedRules: [
    {
      ruleNumber: "PM Vol V, Rule 12",
      ruleText:
        "The Returned Letter Office at Circle headquarters deals with unclaimed and refused articles and those without addresses or with undecipherable or incomplete addresses.",
      plainExplanation:
        "The RLO is the network's lost-and-found: every article nobody could deliver or return ends up there, at Circle headquarters, for expert handling of the addresses nobody could read.",
      source: "Postal Manual Vol V, Chapter I, Rule 12",
    },
    {
      ruleNumber: "PM Vol V, Rule 21-B",
      ruleText:
        "A set of a Mail Office is the establishment on duty at the same time, numbered consecutively with Set No. 1 commencing at or immediately after zero hours; alternate-night sets carry 'Batch A' and 'Batch B' after the number; suffixes such as 'Parcel', 'PSO', 'Regd. Packet' and 'TMO' denote special sorting offices.",
      plainExplanation:
        "Three name-reading skills in one rule: the number tells you the shift (Set 1 starts at midnight), the Batch letter tells you the alternate-night rota, and the suffix tells you the special work (parcel set, PSO set, registered packet set, TMO set).",
      source: "Postal Manual Vol V, Chapter I, Rule 21-B",
    },
    {
      ruleNumber: "PM Vol V, Rule 45",
      ruleText:
        "A press packet contains newspapers for sale by a recognised news-agent, marked for delivery from the RMS van at the addressed railway station.",
      plainExplanation:
        "The press packet is the newspaper trade's shortcut: bundles of sale copies handed over directly from the RMS van at the addressed station — no delivery beat, no postman, just the van's door at the platform.",
      source: "Postal Manual Vol V, Chapter I, Rule 45",
    },
    {
      ruleNumber: "PM Vol V, Rule 56",
      ruleText:
        "Camp correspondence means letters and articles addressed 'camp' (or other prescribed address) without a post-town, for high officers of Government on tour.",
      plainExplanation:
        "When a high officer's address is simply 'camp', the mail follows the tour. Camp correspondence pairs with the camp bag (Rule 37-A), which carries files between the secretariat and the camp — and camp matters get the 'T'-prefixed B orders.",
      source: "Postal Manual Vol V, Chapter I, Rule 56",
    },
  ],
  extraPyqs: [
    {
      year: 2016,
      examCode: "MTS",
      question: "Under Rule 12, the Returned Letter Office deals with:",
      answer:
        "Unclaimed and refused articles, and articles without addresses or with undecipherable or incomplete addresses",
      explanation:
        "The RLO sits at Circle headquarters and handles the mail nobody could deliver — unclaimed, refused, addressless or unreadable — the network's expert last resort.",
    },
    {
      year: 2020,
      examCode: "POSTMAN_MG",
      question:
        "Under Rule 21-B, Set No. 1 of a Mail Office commences:",
      answer: "At or immediately after zero hours",
      explanation:
        "Mail Office sets are numbered consecutively from midnight — Set No. 1 commencing at or immediately after zero hours — unlike sets of a section, which share identical hours across both directions of the beat.",
    },
    {
      year: 2018,
      examCode: "MTS",
      question: "A press packet, under Rule 45, is:",
      answer:
        "Newspapers for sale by a recognised news-agent, marked for delivery from the RMS van at the addressed railway station",
      explanation:
        "Rule 45 defines the press packet by three markers: sale copies (not subscriptions), a recognised news-agent, and delivery from the RMS van at the addressed station.",
    },
  ],
};

// ============================================================================
// REGISTRY
// ============================================================================

export const academyEnrichmentRms: ChapterEnrichment[] = [
  ch21,
  ch22,
  ch23,
  ch24,
  ch25,
  ch26,
  ch27,
  ch34,
];
