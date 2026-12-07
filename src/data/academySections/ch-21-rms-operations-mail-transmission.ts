/**
 * DAK 360 — Chapter 21 — RMS Operations & Mail Transmission
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium v2 chapter file, written to the PLAYBOOK standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the source's own logic — the definition first (Vol V Rule 2),
 *      then the units of a Division, then the set and its four departments,
 *      then the sealed-bag economy, and finally the interruption rule.
 *   2. Study-pack and enrichment material (mail lines, the TMO deep dive, the
 *      bag family, due vs unusual mail, the interruption case studies, every
 *      exam trap and rapid-fire line) is WOVEN into the exact concept it
 *      belongs to — nothing sits in a separate "extra" section.
 *   3. Sorting mechanics (facing, bundles, dispatch lists) live in Chapter 22,
 *      mis-sent procedure in Chapter 22 — no fact is told twice across files.
 *
 * Facts policy: every figure, designation and rule number below is printed in
 * Postal Manual Vol V, Postal Manual Vol VII, the chapter's study pack or its
 * enrichment. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "The Railway Mail Service is the mail-moving arm of India Post. While post offices face the customer, the RMS carries the country's mail — by rail, road, river and air — and sorts it en route through its Mail Offices, Sorting Mail Offices and sections. This chapter sets out the definition Volume V gives, the family of units an RMS Division commands, the set with its four departments, the sealed-bag economy of due and unusual mail, and the rulebook's answer when the mail cannot move.",
  why: "A letter posted in Kerala must reach Assam in days and a parcel from Punjab must be in Tamil Nadu overnight; only a network that synchronises mail movement with train, road and air schedules can do it. The syllabus carries the topic because the definition, the units and the four departments are asked straight from Volumes V and VII, year after year.",
  example: "A letter posted at Trivandrum at 5 PM is bagged for Chennai and dispatched on the 8 PM mail. The set on the train sorts the bag's contents for destinations further on; by 6 AM Chennai RMS opens it, re-sorts and dispatches sub-bags to Bangalore, Hyderabad and Mumbai; by 6 PM next day the letter is at Mumbai RMS — about 1,500 kilometres in 25 hours, all by RMS.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — what the RMS is, who commands it, and how the map is drawn
  // ==========================================================================
  {
    heading: "RMS Operations & Mail Transmission",
    source: "Syllabus topic · Postal Manual Vol V, Chapter I, Rule 2",
    blocks: [
      {
        kind: "para",
        text: "Post offices accept mail from the public; the Railway Mail Service moves it. The RMS network works round the clock, in shifts, over the whole country — carrying sealed bags between offices, sorting their contents en route, and handing them on at every interchange. Two books govern it: Postal Manual Volume V for the general regulations and Volume VII for the RMS-specific rules. Everything in this chapter stands on one definition.",
      },
      {
        kind: "figure",
        src: "/academy/images/nasik-road-rms.jpg",
        alt: "Railway Mail Service setting at Nasik Road railway station",
        caption: "Context image: an India-specific Railway Mail Service setting. Use the original flow diagrams for current sorting, bag and dispatch rules; the photograph is not a procedural manual.",
        credit: "Nasik Road railway station — Railway Mail Service — Wikimedia Commons — licence on file page",
        creditUrl: "https://commons.wikimedia.org/wiki/File:Nasik_Road_railway_station_-_Railway_Mail_Service.jpg",
      },
      {
        kind: "quote",
        label: "Vol V Rule 2 — what 'RMS' actually means",
        text: "RMS means the service responsible for the carriage of mails by rail, road, river and air and for the collection and distribution of mails received from Post Offices by Mail Offices and sections.",
        decode: "Four modes of transport — rail, road, river, air — are written into the definition itself. 'Railway' in the name is a historical surname from 1854, not a job description. If an examiner says the RMS carries mail only by train, the definition itself proves him wrong.",
        source: "Postal Manual Vol V, Chapter I, Rule 2",
      },
      {
        kind: "concept",
        title: "RMS Divisions — who commands the mail arm",
        lead: "The RMS is organised into Divisions, never run by postal officers",
        body: [
          "The RMS is organised into RMS Divisions, each headed by a Senior Superintendent of Railway Mail Service (SSRM) or a Superintendent of Railway Mail Service (SRM). The RMS offices and sections of a Circle are controlled by these officers — the mail arm has its own chain, parallel to the postal divisions.",
          "Learn the pairing the examiner tests: a Postal Division answers to SSPOs or SPI, an RMS Division to SSRM or SRM. RMS divisions are never headed by Superintendents of Post Offices.",
        ],
        points: [
          "RMS Division — headed by an SSRM or SRM",
          "RMS offices and sections — controlled by the Senior Superintendents or Superintendents RMS of the Circle",
          "Never SSPOs or SPI — those officers command Postal Divisions",
        ],
        source: "Postal Manual Vol V & VII — organisation of the RMS",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Mail lines and sections — how the map is drawn",
        lead: "The RMS does not think in post offices; it thinks in lines",
        body: [
          "A mail line is a fixed route — a railway line, a road route or an air route — over which mail runs between two terminal points. Sections are stationed along these lines: a sorting section works the mail on a train between its fixed stations, while the mail offices hold the terminals.",
          "Every line has its own due mail — the scheduled exchanges between the offices on it — so a set reporting for duty knows exactly which bags it owes and which it will receive. When you read RMS questions, picture the map: lines, terminals, and the sets that work them.",
        ],
        points: [
          "Mail line — a fixed rail, road or air route between two terminal points",
          "Sorting section — works the mail on a train between fixed stations",
          "Mail offices — hold the terminals of the line",
          "Every line carries its own due mail",
        ],
        source: "Postal Manual Vol VII — mail lines and sections",
        origin: "manual",
      },
      { kind: "diagram", diagramId: "ch21-mail-line" },
      {
        kind: "concept",
        title: "The RMS today — CRC and AMPC",
        lead: "The machine centres that now carry the bulk of the sorting",
        body: [
          "Today much of the sorting is done at Computerised Registration Sorting Centres (CRC) and Automatic Mail Processing Centres (AMPC), using barcode sorters and OCR. Articles booked at CBS post offices get a barcode at booking; the barcode is read by the AMPC and the article is sorted automatically by destination PIN code.",
          "Manual sorting has not disappeared — it still serves non-barcode articles and the smaller RMS units. The definition in Rule 2 has not changed either: whatever does the sorting, the RMS remains the service that carries and distributes the mail.",
        ],
        points: [
          "CRC — Computerised Registration Sorting Centre, for registered articles",
          "AMPC — Automatic Mail Processing Centre, barcode sorters and OCR",
          "Barcode at booking — read at the AMPC, sorted by PIN code",
          "Manual sorting — survives for non-barcode mail and smaller units",
        ],
        source: "India Post — computerisation of mail sorting",
        origin: "current",
      },
      { kind: "stats" },
      {
        kind: "callout",
        tone: "exam",
        title: "The definitional traps",
        text: "'The Railway Mail Service carries mail only by rail' — false; Rule 2 writes rail, road, river and air into the definition itself. 'The RMS was created with the Post Office' — true, 1854. And note the command chain: RMS Divisions answer to SSRM/SRM, never to SSPOs. Questions on this chapter most often open with the definition or with the four departments — both are printed below.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the units of an RMS Division
  // ==========================================================================
  {
    heading: "The RMS family of units",
    source: "Postal Manual Vol V, Rules 9-B & 15 · Postal Manual Vol VII",
    blocks: [
      {
        kind: "para",
        text: "One RMS Division commands a mixed family: stationary offices that hold the terminals of the mail lines, travelling sections that work the mail on the move, and support units that keep the records. The examiner's favourite three are the Mail Office, the Sorting Mail Office and the Transit Mail Office — learn to tell them apart by a single question: does the unit open and sort the bags, or only pass them on?",
      },
      { kind: "diagram", diagramId: "ch21-rms-family" },
      {
        kind: "table",
        title: "The RMS family of units",
        columns: ["Unit", "What it does with bags", "Sorting done?"],
        rows: [
          ["Mail Office (MO)", "Receives and dispatches closed bags", "No"],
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
      },
      {
        kind: "quote",
        label: "Vol V Rule 9-B — the TMO: the mail office that never sorts",
        text: "A Transit Mail Office is a branch of the RMS where closed bags are received and dispatched and no letter sorting is done; it is in charge of a Mail Agent or Mail Guard, and works in sets.",
        decode: "A TMO is a junction box, not a workshop. Sealed bags come in, sealed bags go out. Two memory anchors: (1) no letter sorting ever happens at a TMO; (2) its boss is a Mail Agent or a Mail Guard — not a Head Sorting Assistant.",
        source: "Postal Manual Vol V, Chapter I, Rule 9-B",
      },
      {
        kind: "concept",
        title: "Inside a Transit Mail Office",
        lead: "The sorting of whole bags — labels read, containers routed",
        body: [
          "A Transit Mail Office is the quiet engine of the network. It receives closed bags against the dispatch list, examines each seal, and forwards the bags onward without ever opening them. Its own 'sorting' is the sorting of whole bags — reading labels and routing containers, not letters.",
          "A TMO may be in charge of a Mail Agent or a Mail Guard, which is why the two roles often blend at small transit points. When a bag is addressed to an office beyond the TMO, it is a forward bag: checked, recorded, and pushed along the line to the next exchange.",
        ],
        points: [
          "Receives closed bags against the dispatch list",
          "Examines each seal, forwards bags unopened",
          "Forward bag — addressed to an office beyond, pushed along the line",
          "In charge — a Mail Agent or a Mail Guard",
        ],
        source: "Postal Manual Vol V, Rule 9-B · RMS transit working",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Mail Offices and Sorting Mail Offices",
        lead: "The terminals of the mail line — one passes, one works",
        body: [
          "A Mail Office receives and dispatches closed bags; it does not sort. A Sorting Mail Office is the workshop of the network: it opens the bags addressed to it, sorts the contents by destination, and re-bags and dispatches them.",
          "Between the terminals, the sorting section — a set of officials on a train — historically worked the mail en route. That classic picture is now mostly history: sorting is done at SMOs, with the machine centres carrying the growing share.",
        ],
        points: [
          "MO — closed bags only, no sorting",
          "SMO — opens, sorts, re-bags, dispatches",
          "Sorting sections — the classic train-borne sets",
        ],
        source: "Postal Manual Vol V & VII — mail offices and sections",
        origin: "manual",
      },
      {
        kind: "compare",
        title: "The sorting section — the book's classic set vs today's network",
        book: "Volume VII's classic picture has sorting sections working the mail on trains between fixed stations — sets of Sorting Assistants facing articles as the carriages roll.",
        today: "Sorting sections are now mostly discontinued; the sorting is done at SMOs, with CRCs and AMPCs carrying the machine share of the work.",
        examAnswer:
          "Read the question's tense: 'What is a sorting section?' expects the classic definition; 'Where is sorting done today?' expects SMOs (and the machine centres).",
        source: "Postal Manual Vol VII · India Post — modernisation of mail sorting",
      },
      {
        kind: "concept",
        title: "Record Offices — the Division's memory",
        lead: "Where the records of mail exchanges are kept",
        body: [
          "Every RMS Division keeps a Record Office, which maintains the records of mail exchanges for the Division. It is also the set's home base: the work-papers, forms, bags and stationery a section needs for its trips issue from the Record Office, and the set's attendance and reports return to it.",
          "For the exam, one sentence is enough: the Record Office maintains the records of mail exchanges for the Division.",
        ],
        points: [
          "Maintains the Division's records of mail exchanges",
          "Issues work-papers, forms, bags and stationery to sections",
        ],
        source: "Postal Manual Vol VII — Record Offices",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The TMO trap, in the examiner's own words",
        text: "Any option that has a TMO 'sorting letters en route' describes an SMO or an old sorting section — never a TMO. Rule 9-B's three facts travel together and any one of them can be lifted as a standalone statement question: closed bags only, no letter sorting, a Mail Agent or Mail Guard in charge.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the set and its four departments
  // ==========================================================================
  {
    heading: "The four departments of a set",
    source: "Postal Manual Vol VII, Chapter I, Rules 1-2",
    blocks: [
      {
        kind: "para",
        text: "The RMS works round the clock because its units work in shifts called sets. A set is a batch of officials — the Head Sorting Assistant, the Sorting Assistants, the Registration Sorting Assistant and the Parcel Sorting Assistant — working one specific shift of a mail office or section. Rule 1 of Volume VII then divides every set the same way, whether it works a great Sorting Mail Office or the smallest transit point.",
      },
      {
        kind: "quote",
        label: "Vol VII Rule 1 — the four departments of a set",
        text: "Each set of a Sorting Mail Office is divided into Mail, Sorting, Registration and Parcel departments. In small sets, one official may handle multiple departments.",
        decode: "Every RMS set is a miniature post office on shift work: the Mail department breathes bags in and out (HSA), Sorting faces articles to destinations (SA), Registration handles the signed-for stream (RSA), and Parcel handles the heavy stream (PSA). Remember M-S-R-P and the four heads together — exams ask for all four in one answer.",
        source: "Postal Manual Vol VII, Chapter I, Rule 1",
      },
      {
        kind: "table",
        title: "The four departments of a set",
        columns: ["Department", "Headed by", "Work"],
        rows: [
          [
            "Mail",
            "Head Sorting Assistant (HSA)",
            "Receipt and dispatch of bags; opening and closing of bags",
          ],
          [
            "Sorting",
            "Sorting Assistant (SA)",
            "Sorting of articles by destination (facing)",
          ],
          [
            "Registration",
            "Registration Sorting Assistant (RSA)",
            "Handling registered articles",
          ],
          [
            "Parcel",
            "Parcel Sorting Assistant (PSA)",
            "Handling parcels",
          ],
        ],
        note: "In small sets one official may handle multiple departments — the departments never disappear, only the number of people running them shrinks.",
        source: "Postal Manual Vol VII, Chapter I, Rule 1",
      },
      {
        kind: "concept",
        title: "The set as a shift",
        lead: "Sets are shifts, not places — and the clock rules them",
        body: [
          "A set is defined by its shift, not by a building. A TMO may run Set No. 1 from 06:00 to 14:00, Set No. 2 from 14:00 to 21:40, and a night set through the night — the network runs 24x7 because sets rotate.",
          "Sets run to a clock; when the clock breaks, the extra hours are counted and paid, not ignored. If a set has to work beyond its scheduled shift — for instance on the late arrival of a train — the officials are paid overtime.",
        ],
        points: [
          "Set — the batch of officials (HSA, SAs, RSA, PSA) working one shift",
          "Example — Set No. 1: 06:00-14:00; Set No. 2: 14:00-21:40; night set through the night",
          "Overtime — paid when a set works beyond its scheduled shift",
        ],
        source: "Postal Manual Vol VII — set working",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "A Sorting Assistant's working day",
        lead: "The sorting case, the sorting list, and the sort-by clock",
        body: [
          "A Sorting Assistant's day is built around the sorting case — a frame of labelled slots, one facing for each destination in his jurisdiction. He reports for his set, takes his place at the case, and works with his sorting list, the printed booklet that maps every office he must sort for to its proper facing.",
          "Article after article is read and dropped into its slot; the filled slots are tied off and passed on for bagging. The discipline lies in the clock: every dispatch has a 'sort by' time, and the SA's work must be ready before the bags are sealed.",
        ],
        points: [
          "Sorting case — the frame of labelled facings",
          "Sorting list — the booklet mapping every office to its facing",
          "Every dispatch has a 'sort by' time",
        ],
        source: "Postal Manual Vol VII — the Sorting Assistant's duties",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "Vol VII Rule 2 — the train letter box",
        text: "Posting of prepaid unregistered articles in train letter-boxes is subject to a late fee in addition to postage.",
        decode: "A letter box fitted on a train is an ordinary-mail facility with a surcharge. Two absolute restrictions hide behind this short rule: only prepaid unregistered articles may go in, and registered or insured articles can never be posted there — no exceptions, and no fee can buy them in.",
        source: "Postal Manual Vol VII, Chapter I, Rule 2",
      },
      {
        kind: "definition",
        term: "Late letter",
        text: "An article accepted after the normal cut-off time on payment of a late fee — the fee buys it a place in the same dispatch.",
        source: "Postal Manual Vol V — late and too-late letters",
      },
      {
        kind: "definition",
        term: "Too-late letter",
        text: "An article presented after the final dispatch time — accepted, but carried by the next dispatch.",
        source: "Postal Manual Vol V — late and too-late letters",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Two swaps the examiner banks on",
        text: "Late letter vs too-late letter: the late fee buys a place in the SAME dispatch; a too-late article waits for the NEXT one — candidates routinely swap these two. And the four departments are Mail, Sorting, Registration and Parcel; options offering 'Delivery', 'Accounts' or 'Cash' departments are manufactured distractors.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — mail bags, due mail and the exchange
  // ==========================================================================
  {
    heading: "The categories of mail bags",
    source: "Postal Manual Vol V, Rules 26-37 · due mail and mail exchange",
    blocks: [
      {
        kind: "para",
        text: "Mail never travels loose. Between offices it travels in sealed canvas bags, exchanged against receipts at every interchange, and the bag's own label tells the whole network which stream of mail rides inside. This section covers the bag family, the seal, the schedule that bags run to, and the four acts every interchange performs.",
      },
      {
        kind: "quote",
        label: "Vol V Rules 26-37 — the bag family at a glance",
        text: "Bags are of different types — mail bag, airmail bag, registered bag, Speed Post bag, insured bag, parcel bag, registered packet bag, transit bag, account bag, Branch Office bag, cash bag, and special or camp bag — each with a distinct label and its own handling stream.",
        decode: "Learn the family as one breath: mail, airmail, registered, Speed Post, insured, parcel, registered packet, transit, account, Branch Office, cash, special and camp. Each name answers one question — what stream of mail rides inside — which is why the label on every bag names its type.",
        source: "Postal Manual Vol V, Chapter I, Rules 26-37",
      },
      {
        kind: "concept",
        title: "The label and the seal",
        lead: "The bag's passport, and the dispatching office's signature",
        body: [
          "Each bag is closed with a wax or plastic seal bearing the dispatching office's seal number, and its label names the bag's stream — an ordinary mail bag never masquerades as a cash bag, because the label tells the receiving office at a glance what it is holding.",
          "Because each bag type carries a different class of contents, each travels in its own stream with its own handling rules. When a question pairs a bag type with the wrong contents — a cash bag carrying parcels, say — the label rule is your instant veto.",
        ],
        points: [
          "Sealed canvas bags — closed with the dispatching office's seal",
          "The label names the bag's stream and destination",
          "Different bag types, different handling rules",
        ],
        source: "Postal Manual Vol V, Rules 26-37 · mail bags",
        origin: "manual",
      },
      {
        kind: "definition",
        term: "Due mail",
        text: "The regular mail exchange scheduled between two offices under the Due Mail List — expected by both sides, needing no notice.",
        source: "Postal Manual Vol V — due mail and unusual mail",
      },
      {
        kind: "definition",
        term: "Unusual mail",
        text: "Any mail sent outside the scheduled due mail exchange — typical in festival and rush seasons — which must be intimated in advance to the offices concerned.",
        source: "Postal Manual Vol V — due mail and unusual mail",
      },
      { kind: "diagram", diagramId: "ch21-due-vs-unusual" },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — Deepavali week: the unusual mail that announced itself",
        text: "Festival week triples the volume at a Head Office. Beyond its scheduled exchange — the due mail fixed in the Due Mail List — the office prepares extra bags of greetings cards for the destination RMS. These are unusual mail: bags outside the schedule, intimated in advance. The destination RMS, warned by the intimation, plans trolley space and extra hands for its night set. The due bags travel exactly as scheduled; the unusual bags simply join them with prior notice. Lesson: due mail is the contractual minimum the network promises itself every day; unusual mail is extra volume that must be intimated in advance — the difference between a planned surge and an unexplained pile of bags.",
      },
      {
        kind: "steps",
        title: "The mail exchange — four acts at every interchange",
        items: [
          {
            title: "Count",
            text: "Count the bags received against the dispatch list (Form MS-1) that travels with them.",
          },
          {
            title: "Examine",
            text: "Examine each bag's seal for tampering before accepting it.",
          },
          {
            title: "Sign",
            text: "Sign the dispatch list as receipt — this signature is the legal proof of custody transfer.",
          },
          {
            title: "Report",
            text: "Note any discrepancy — short receipt, excess receipt, damaged seal — on the dispatch list and intimate the dispatching office immediately.",
          },
        ],
        source: "Postal Manual Vol V — mail exchange procedure",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The interchange, as the examiner frames it",
        text: "Due mail is the scheduled exchange per the Due Mail List; unusual mail is any extra bag outside the schedule, intimated in advance — candidates swap the two. And the mail exchange proof is a four-step act: count bags against the dispatch list, examine seals, sign, and note and intimate discrepancies at once. Skipping the seal examination makes the receiving officer share the blame for any tampering discovered later.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 5 — when the mail cannot move
  // ==========================================================================
  {
    heading: "Interruptions to mail movement",
    source: "Postal Manual Vol VII, Chapter I, Rule 7",
    blocks: [
      {
        kind: "para",
        text: "Floods breach the track, trains are cancelled, accidents block the line — and the mail must still move. Rule 7 of Volume VII is the network's survival instinct, and it is built as a reporting ladder: who reports, to whom, and within what time.",
      },
      {
        kind: "quote",
        label: "Vol VII Rule 7 — interruptions to mail movement (as printed)",
        text: "Interruptions of the mail service due to breaches on the Railway, floods, accidents or any other cause, should be reported by the Head Sorting Assistant of the set on duty to the Superintendent, the Inspector and the Record Office to which the set is attached. If the detention to mails due to breaches or accidents is likely to exceed 6 hours, it should be reported at once by fax/telegraph to the Superintendent and the Record Office. In cases of detentions of less than this period, a report by fax/telegraph should be sent only to the Record Office.",
        decode: "Three facts to carry into the hall: the reporter is the HSA of the set on duty; the routine report goes to the Superintendent, the Inspector and the Record Office; and the 6-hour threshold decides the urgency — a detention likely to exceed it goes AT ONCE to the Superintendent and the Record Office, a shorter one to the Record Office only.",
        source: "Postal Manual Vol VII, Chapter I, Rule 7",
      },
      {
        kind: "concept",
        title: "The reporting ladder",
        lead: "Who reports, to whom, and within what time",
        body: [
          "The Head Sorting Assistant of the set on duty owns the report. In the ordinary course he reports the interruption to three addresses: the Superintendent, the Inspector, and the Record Office to which the set is attached.",
          "The 6-hour threshold then splits the urgency. A detention likely to exceed 6 hours is reported at once to the Superintendent and the Record Office; detentions of less than this period are reported to the Record Office only. The examiner tests the threshold as a number question and the addresses as a list question — learn both.",
        ],
        points: [
          "Reporter — the HSA of the set on duty",
          "Ordinary report — Superintendent, Inspector, Record Office",
          "Detention likely to exceed 6 hours — at once to the Superintendent and the Record Office",
          "Shorter detentions — to the Record Office only",
        ],
        source: "Postal Manual Vol VII, Chapter I, Rule 7",
        origin: "manual",
      },
      {
        kind: "compare",
        title: "The rule's channels — as printed, and as worked today",
        book: "Rule 7 orders the urgent report 'by fax/telegraph' — the channels of the era the rule was drafted in.",
        today: "The channels have modernised, but the rule's ladder — who reports, to whom, and within what time — is unchanged in principle.",
        examAnswer:
          "Quote the rule as printed: the examiner tests the 6-hour threshold and the addresses (Superintendent, Inspector, Record Office), not the brand of the telegraph.",
        source: "Postal Manual Vol VII, Chapter I, Rule 7",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the night the monsoon cancelled the mail train",
        text: "The overnight mail train from an RMS division is cancelled at midnight — a flooded stretch of track. The set on duty reports at once. The RMS Head invokes the interruption rule: road vans are arranged to carry the closed bags to the next junction, an alternative connecting train is identified further down the line, and every destination and transit office on the route is intimated so their sets plan for a late, re-routed receipt. Officials who must work beyond their shift are paid overtime. The bags arrive eight hours late — but they arrive, sealed and counted, and every office knew they were coming. Lesson: Rule 7 orders two actions in one breath — arrange alternative transport, and intimate all concerned offices. A delay that is intimated is management; a delay that surprises the receiving office is a breakdown.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The half of the rule candidates forget",
        text: "Questions love the second half of the interruption duty: arranging the alternative is half the answer, INTIMATING every office downstream is the other half — and it is the half options quietly drop. Pair it with the 6-hour threshold and the overtime rule, and Rule 7 yields its marks.",
      },
    ],
  },
];
