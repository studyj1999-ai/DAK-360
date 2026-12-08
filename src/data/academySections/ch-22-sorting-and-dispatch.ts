/**
 * DAK 360 — Chapter 22 — Sorting & Dispatch
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium v2 chapter file, written to the PLAYBOOK standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the operation's own logic — the bench first (sorting case,
 *      three levels, the machine centres), then the SA's tools (sorting list),
 *      then the bundle economy, then the dispatch routine, then the errors.
 *   2. Study-pack and enrichment material (the frame and the list deep dive,
 *      the registered/insured streams, error circulars, the bundle arithmetic
 *      of Rule 24, the check-slip colours of Rule 25, both case studies, every
 *      exam trap and rapid-fire line) is WOVEN into the exact concept it
 *      belongs to.
 *   3. The mail-exchange four-step routine lives in Chapter 21; this chapter
 *      keeps only the dispatch side of the proof — the duplicate dispatch
 *      list and the signed handover.
 *
 * Facts policy: every figure, form number and rule number below is printed in
 * Postal Manual Vol V, Postal Manual Vol VII, the chapter's study pack or its
 * enrichment. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Sorting groups mail by destination; dispatch pushes the consolidated bags out on time. This chapter walks the Sorting Assistant's bench — the sorting case and its facings, the three levels of sorting, the labelled bundle with its check-slip — and then the dispatch routine: bagging, sealing, labelling, the dispatch list in duplicate, and the master timetable every mail office works to.",
  why: "India Post handles about 17 crore articles a day, and consolidation is what makes the economics work: one sealed bag of a thousand letters travels cheaper than a thousand loose letters ever could. Every set works to a 'sort by' and a 'dispatch by' time, and missing either delays the entire downstream chain.",
  example: "At Delhi RMS a set of eight Sorting Assistants starts at 6 AM and faces about 50,000 letters received overnight — one SA for Tamil Nadu's destinations, one for Karnataka's, one for Maharashtra's. By 10 AM the faced letters are tied into labelled bundles; by 11 AM the sealed bags are listed on the dispatch list and loaded — the Mumbai Rajdhani, the Bangalore Duronto, the Chennai Garib Rath — against the train guard's signed receipt.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the sorting operation: bench, levels, machine
  // ==========================================================================
  {
    heading: "Sorting & Dispatch",
    source: "Syllabus topic · Postal Manual Vol V & VII — sorting procedure",
    blocks: [
      {
        kind: "figure",
        src: "/academy/images/nasik-road-rms.jpg",
        alt: "Railway Mail Service setting at Nasik Road railway station",
        caption: "A real RMS setting gives the sorting lesson a physical anchor. The chapter's diagrams carry the exact sorting levels, figures and dispatch rules.",
        credit: "Nasik Road railway station — Railway Mail Service — Wikimedia Commons — licence on file page",
        creditUrl: "https://commons.wikimedia.org/wiki/File:Nasik_Road_railway_station_-_Railway_Mail_Service.jpg",
      },
      {
        kind: "para",
        text: "Sorting is the process of grouping mail by destination; dispatch is the process of sending the grouped mail onward. Every mail office does both, multiple times a day, and the pairing is what makes the network affordable: it is cheaper to move one 30 kg bag of a thousand letters than to move a thousand individual letters loose. India Post handles about 17 crore articles a day — only consolidation keeps that volume moving.",
      },
      {
        kind: "concept",
        title: "The sorting case and the facing",
        lead: "The bench where every article finds its slot",
        body: [
          "The Sorting Assistant works at a sorting case — a wooden or metal frame with labelled slots, one facing for each destination. He picks up each article, reads the address — or scans the barcode in the modern centres — identifies the destination office, and places the article in the corresponding facing.",
          "Facing is the verb that carries the whole operation: articles turned address-side-up, read, and dropped into the slot that owns their destination. The full bench routine, from facing to the sealed bag, is the dispatch section's story below.",
        ],
        points: [
          "Sorting case — the frame of labelled slots (facings)",
          "One facing for each destination in the SA's jurisdiction",
          "Read the address, or scan the barcode in the modern centres",
        ],
        source: "Postal Manual Vol V & VII — sorting procedure",
        origin: "manual",
      },
      {
        kind: "table",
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
      },
      { kind: "diagram", diagramId: "ch22-sorting-levels" },
      {
        kind: "concept",
        title: "Machine and bench — the same sort, two speeds",
        lead: "How CRC and AMPC changed the bench without abolishing it",
        body: [
          "At Computerised Registration Sorting Centres (CRC) and Automatic Mail Processing Centres (AMPC), sorting is done by machine. Articles booked at CBS post offices get a barcode at booking; the AMPC's barcode sorter reads it and the article is automatically placed in the correct facing — sorted by destination PIN code.",
          "Manual sorting is needed only for non-barcode articles and at smaller offices. The bench has not gone; it has been given the volumes the machines cannot economically reach.",
        ],
        points: [
          "Barcode at booking — read by the AMPC's barcode sorter",
          "Sorted automatically by destination PIN code",
          "Manual bench — still serves non-barcode articles and small offices",
        ],
        source: "India Post — modernisation of mail sorting",
        origin: "current",
      },
      { kind: "diagram", diagramId: "ch22-sorting-in-figures" },
      {
        kind: "callout",
        tone: "exam",
        title: "The two level traps and the speed trap",
        text: "Primary sorting groups by major destination such as a Circle — NOT by beat; beat-wise grouping is tertiary sorting, done at the destination office itself. And the machine figures belong to the machine: an AMPC sorts about 30,000 articles per hour against roughly 600 by a manual Sorting Assistant. Candidates mis-attach the 30,000 figure to the manual bench — the diagram above is the correction.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the SA's two tools: the frame and the sorting list
  // ==========================================================================
  {
    heading: "The sorting list and the frame",
    source: "Postal Manual Vol VII, Chapter I, Rules 12-13",
    blocks: [
      {
        kind: "para",
        text: "Every Sorting Assistant works two tools at once: the frame and the sorting list. The frame is the sorting case — a stand of labelled pigeonholes, one facing for each destination office. The sorting list is the printed booklet that tells him which office goes into which facing. Volume VII makes the second tool a duty in itself, in two consecutive rules the examiner quotes together.",
      },
      {
        kind: "quote",
        label: "Vol VII Rules 12-13 — knowledge and supply of the sorting list (as printed)",
        text: "12. Knowledge of Sorting List and 'List of Indian Post Offices' — It is essentially necessary that every Sorting Assistant should commit the sorting list for memory. He should be able to readily repeat or write down from memory the particulars of the due mails received and delivered at each receipt and dispatch. Every Sorting Assistant should be conversant with the PIN CODE of all Pin Sorting Districts in India. No Sorting Assistant can be efficient unless he knows the sorting list by heart, and has an intimate acquaintance with the list of Indian Post Offices. 13. Supply of sorting list to Sorting Assistants — Every Sorting Assistant in RMS will be supplied with a copy of the sorting list of the Mail Office to which he is attached and will be required to grant a receipt for it.",
        decode: "Two rules, one demand: the SA commits the sorting list to memory — due mails at each receipt and dispatch, PIN codes of all Pin Sorting Districts — and receives his own copy of the list against a receipt. Rule 12 demands the knowledge; Rule 13 supplies the book.",
        source: "Postal Manual Vol VII, Chapter I, Rules 12 and 13",
      },
      {
        kind: "concept",
        title: "The frame and the list — two tools, one jurisdiction",
        lead: "The list is the SA's certificate of jurisdiction",
        body: [
          "The sorting list names every post office within the SA's sorting jurisdiction and the destination bag each office must reach. The list is revised whenever offices open, close or change their mail line — so an SA working from an outdated list will mis-sort with perfect confidence.",
          "That is why the rule demands both carriage and knowledge. The list is carried on duty, granted against a receipt, and committed to memory — an intimate acquaintance with the List of Indian Post Offices is part of the same duty.",
        ],
        points: [
          "Frame — the sorting case, one facing per destination office",
          "List — every office in the jurisdiction, mapped to its bag",
          "Revised as offices open, close or change their mail line",
          "Supplied against a receipt; carried and known",
        ],
        source: "Postal Manual Vol VII, Rules 12-13 · RMS sorting lists",
        origin: "manual",
      },
      {
        kind: "definition",
        term: "Sorting list",
        text: "The printed booklet naming every post office in a Sorting Assistant's sorting jurisdiction and the destination bag each must reach — carried on duty, granted against a receipt, and updated periodically as offices open or close.",
        source: "Postal Manual Vol VII, Rule 13",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "'Carry it' and 'know it' are two separate duties",
        text: "Rule 13 supplies the list and takes a receipt for it; Rule 12 demands it be committed to memory — due mails at each receipt and dispatch, and the PIN codes of all Pin Sorting Districts in India. Persistent mis-sorting proves one of the two duties lapsed, and the PIN-code clause is a favourite one-mark statement.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the bundle economy
  // ==========================================================================
  {
    heading: "Bundles, bags and their paperwork",
    source: "Postal Manual Vol V, Rules 24-25 · registered and insured bundles",
    blocks: [
      {
        kind: "para",
        text: "The faced articles in a single slot are tied into one labelled bundle — and the Manual deliberately makes the bundle, not the single letter, the unit of exchange between two offices. Ordinary mail is bundled; registered mail is listed; insured mail is listed and sealed. Each stream carries the paperwork that matches its risk.",
      },
      {
        kind: "quote",
        label: "Vol V Rule 24 — the labelled bundle: the unit of mail",
        text: "A labelled bundle is a collection of faced unregistered articles of the letter mail securely tied with a check-slip on top, treated in sorting as a single article. Station bundles (all paid or all unpaid) are made ordinarily when the articles for an office exceed fourteen; a sorting bundle for a state, tract or foreign country (a territorial bundle) is made at twenty-five articles and above. Labelled bundles are not due.",
        decode: "Bundle arithmetic for the exam: 14 for a station bundle, 25 for a territorial bundle. And a subtle one — a bundle is treated as ONE article in sorting, which is why a whole bundle can be counted with a single stroke on the tally.",
        source: "Postal Manual Vol V, Chapter I, Rule 24",
      },
      {
        kind: "quote",
        label: "Vol V Rule 25 — the check-slip and its colours",
        text: "The check-slip is the label tied on top of a labelled bundle, printed on paper of different colours — pink for ordinary paid and unpaid bundles, white for ordinary sorting bundles, and blue with the words 'Air Mail' for foreign air mail bundles.",
        decode: "Colour is a working signal, not decoration: pink means routine paid or unpaid mail, white means sorting bundles, blue means air mail that must not miss its aircraft. The slip also bears the preparing office's name and date-stamp and the full signature of the officer who made it up.",
        source: "Postal Manual Vol V, Chapter I, Rule 25",
      },
      {
        kind: "concept",
        title: "The check-slip — the bundle's identity card",
        lead: "What it lists, and why inquiries read it first",
        body: [
          "A check-slip accompanies every bundle, listing the contents and the dispatching official — for example, '25 ordinary letters', the officer who made the bundle, and the date. It is the bundle's identity card, used for tracing whenever a bundle is lost or a complaint is made.",
          "If a customer complaint is ever traced, the check-slip is the first document the inquiry reads — the preparing office's name, date-stamp and the maker's full signature fix responsibility for a mis-sent bundle before any inquiry asks a single question.",
        ],
        points: [
          "Accompanies every bundle — contents, dispatching official, date",
          "Colours — pink (ordinary paid/unpaid), white (sorting), blue (foreign air mail)",
          "Bears the preparing office's name, date-stamp and the maker's signature",
        ],
        source: "Postal Manual Vol V, Rule 25",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Registered, insured and parcels — the streams that never travel loose",
        lead: "Ordinary bundled, registered listed, insured listed and sealed",
        body: [
          "Registered articles never travel loose among the ordinary mail. The Registration Department of the set works them separately: each registered article is entered on the registered list (Form AR-1) and made up into a registered bundle that travels in the protected registered section of the mail bag.",
          "Insured articles get the same treatment with the insurance list (Form AR-3) and their own sealed stream — a separate insured bag. Parcels are the exception that proves the bundling rule: they are never tied into bundles at all, but placed directly in the parcel bag, each parcel carrying its own label.",
        ],
        points: [
          "Registered bundle — protected registered section of the bag, with the AR-1 list",
          "Insured bundle — separate insured bag, with the AR-3 list",
          "AR-1 lists each registered article by number; AR-3 each insured article by number and value",
          "Parcels — never bundled; loose in the parcel bag with their own labels",
        ],
        source: "Postal Manual Vol V — registered and insured bundles",
        origin: "manual",
      },
      {
        kind: "table",
        title: "Bundles, bags and their paperwork",
        columns: ["Mail category", "How it travels", "Its paperwork"],
        rows: [
          [
            "Ordinary articles",
            "Labelled bundle with a check-slip on top",
            "Check-slip (contents and dispatching official)",
          ],
          [
            "Registered articles",
            "Registered bundle in the registered section",
            "Registered list (Form AR-1)",
          ],
          [
            "Insured articles",
            "Insured bundle in a separate insured bag",
            "Insurance list (Form AR-3)",
          ],
          [
            "Parcels",
            "Loose in the parcel bag, not bundled",
            "Parcel labels",
          ],
          [
            "Whole dispatch",
            "Sealed bags addressed to the destination",
            "Dispatch list (Form MS-1), in duplicate",
          ],
        ],
        source: "Postal Manual Vol V — bundles and bags",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The oldest trap in this chapter",
        text: "AR-1 vs AR-3: AR-1 is the registered list, AR-3 the insurance list — options swapping the two forms appear year after year. And parcels are never tied into labelled bundles; any option that bundles them contradicts the rule outright.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — the dispatch routine
  // ==========================================================================
  {
    heading: "From the sorting bench to the train",
    source: "Postal Manual Vol VII — dispatch procedure · Vol V, Rule 52-A",
    blocks: [
      {
        kind: "para",
        text: "After sorting, the labelled bundles are placed in mail bags and the bags are pushed out — and every dispatch runs against a fixed timing. The bags must be sealed, listed and handed over by that time; missing it means the bags wait for the next dispatch, often a full day. The Head Sorting Assistant is responsible for ensuring dispatches go on time.",
      },
      { kind: "diagram", diagramId: "ch22-bench-to-train" },
      {
        kind: "concept",
        title: "The bag and its label",
        lead: "Six fields tell the network everything about a dispatch",
        body: [
          "Bundles are placed in a mail bag addressed to the destination office — or to a transit office for onward carriage — and the bag is closed under the dispatching office's own seal, the seal the next interchange will examine.",
          "The bag label then carries six fields: the dispatching office (for example, DELHI RMS), the destination office (for example, CHENNAI RMS), the dispatch number (for example, D-12), the date of dispatch, the bag type, and the number of bundles enclosed. One label, one bag, one accountable custody.",
        ],
        points: [
          "Sealed with the dispatching office's seal number",
          "Label — dispatching office, destination, dispatch number, date, bag type, bundle count",
          "Destination may be a transit office for onward carriage",
        ],
        source: "Postal Manual Vol VII — dispatch procedure",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The dispatch list — Form MS-1, in duplicate",
        lead: "Two copies, one purpose: proof",
        body: [
          "Every dispatch is accompanied by a dispatch list (Form MS-1 or its electronic equivalent), prepared in duplicate: one copy travels with the bags and the other is retained by the dispatching office. The list shows the dispatching office, the destination, the dispatch number, the date and all the bags enclosed.",
          "The travelling copy is what the receiving officer counts bags against and signs; the retained copy is what the dispatching office produces when a dispute arises. That signature is the legal proof of custody transfer — the same four-act interchange routine Chapter 21 sets out is what turns this list into proof.",
        ],
        points: [
          "Form MS-1 — prepared in duplicate, one travels, one is retained",
          "Lists dispatching office, destination, dispatch number, date, all bags",
          "The receiving officer's signature — legal proof of custody transfer",
        ],
        source: "Postal Manual Vol VII — dispatch procedure",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Dispatch timings and the late fee",
        lead: "The heartbeat the whole downstream chain leans on",
        body: [
          "Every dispatch has a fixed timing — a 'sort by' time before it and a 'dispatch by' time at its end. Articles booked at the counter after the normal cut-off, on payment of a late fee, are marked 'Late Fee'; the fee buys a place in today's mail, so they must still be sorted and dispatched the same day, never held back.",
          "The marking keeps the promise visible: the late-fee article is the exception that never waits, and it carries its fee precisely so it can travel today.",
        ],
        points: [
          "Every dispatch — a fixed 'sort by' and 'dispatch by' time",
          "Late-fee articles — marked 'Late Fee', dispatched the same day",
          "HSA — responsible for dispatches going on time",
        ],
        source: "Postal Manual Vol V & VII — dispatch timings and late fee articles",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "Vol V Rule 52-A — the DMSL: the office's master timetable",
        text: "Each office maintains a Due Mail and Sorting List (DMSL) showing all regular dispatches and receipts, with timings.",
        decode: "The DMSL is the office's heartbeat chart: every dispatch with its destination, time and bag type, and every receipt with its source and time. When a set asks 'what should have arrived by now?', the DMSL answers — it is the master schedule against which a missing bag becomes visible.",
        source: "Postal Manual Vol V, Chapter I, Rule 52-A",
      },
      {
        kind: "concept",
        title: "The office's records",
        lead: "Every dispatch and receipt, written and audited",
        body: [
          "Every dispatch and every receipt is recorded in the Dispatch Register and the Receipt Register. These registers are audited monthly by the Divisional Office — the written record of what left and what arrived is never allowed to drift.",
          "Read the three documents as one system: the DMSL says what should happen, the MS-1 says what was handed over, and the registers say what did happen.",
        ],
        points: [
          "Dispatch Register and Receipt Register — every dispatch and receipt recorded",
          "Audited monthly by the Divisional Office",
        ],
        source: "Postal Manual Vol V & VII — office records",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — six minutes to seal the Mumbai despatch",
        text: "It is 10:54 AM at a Sorting Mail Office; the Mumbai despatch closes at 11:00. The Head Sorting Assistant checks each bag: label showing dispatching office, destination, dispatch number D-12, the date, bag type and bundle count; seal number recorded; dispatch list Form MS-1 prepared in duplicate. Two articles booked at the counter after cut-off arrive marked 'Late Fee' — they are sorted and dispatched the same day, not held back. At 10:59 the bags are handed to the train guard against a signed receipt; the retained copy of MS-1 is filed. The 11:00 timing is met by ninety seconds. Lesson: dispatch timings are the RMS's heartbeat — miss one and the bags wait for the next dispatch, often a full day. Late-fee articles are the exception that never waits, and the duplicate dispatch list is the office's legal shield.",
      },
      { kind: "stats" },
      {
        kind: "callout",
        tone: "exam",
        title: "The paperwork, as the examiner numbers it",
        text: "The dispatch list (Form MS-1) is prepared in duplicate — both 'single copy' and 'in triplicate' are wrong. The labelled bundle is THE unit of mail between two offices (Rule 24). The DMSL (Rule 52-A) is asked as 'the master schedule of all regular dispatches and receipts' — learn the three together as one mark-cluster.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 5 — when the bench errs
  // ==========================================================================
  {
    heading: "Errors, mis-sent mail and error circulars",
    source: "Postal Manual Vol V, Chapter I, Rule 57",
    blocks: [
      {
        kind: "para",
        text: "However good the bench, some articles land in the wrong facing. The Manual's philosophy is that errors are expected and concealment is not: the receiving office does not bin the article or sit on it — it endorses it and puts it back into the correct stream, and reports the fault so the bench that erred is corrected too.",
      },
      {
        kind: "quote",
        label: "Vol V Rule 57 — what to do with a mis-sent article",
        text: "A mis-sent article is one forwarded erroneously to an office other than its destination, or by a route other than the prescribed one; a mis-directed article is a vernacular article on which the office of posting has written an incorrect destination in English. Both shall be endorsed and re-dispatched to the correct destination.",
        decode: "The error pair decoded: mis-sent is the NETWORK's slip — the wrong bag or the wrong route chosen after posting; mis-directed is the COUNTER's slip — the wrong English destination written on a vernacular article at booking. The remedy is the same for both: endorse and re-dispatch.",
        source: "Postal Manual Vol V, Chapter I, Rule 57",
      },
      {
        kind: "concept",
        title: "The endorsement and the error circular",
        lead: "Endorse, re-dispatch, report back",
        body: [
          "The receiving office endorses the article 'Mis-sent to <office>' — classically with the date — and re-dispatches it to the correct destination the same day. The fault is also reported back to the dispatching office, so the error can be traced to the section and the sorting list corrected.",
          "Such reports travel as error circulars — short notes that point out wrong sorting before it hardens into habit. Persistent mis-sending is treated as a performance issue for the Sorting Assistant who made the bundle.",
        ],
        points: [
          "Endorse — 'Mis-sent to <office>', re-dispatch correctly the same day",
          "Error circular — the report back to the dispatching office",
          "Persistent mis-sending — a performance issue for the SA concerned",
        ],
        source: "Postal Manual Vol V, Rule 57 · error circulars",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the mis-sent letter that saw Chennai twice",
        text: "At Delhi RMS, a letter addressed to Mumbai slips into the Chennai facing during the morning sort. It travels south inside the Chennai bundle with its check-slip on top. At Chennai RMS, a Sorting Assistant opening the bundle reads the address, endorses the article 'Mis-sent to Chennai' with the date, and re-dispatches it to Mumbai the same day. When the customer later complains of delay, the check-slip trail shows exactly which bundle, which office and which shift the detour happened in. The SA at Delhi whose mis-sorting is persistent hears about it at his performance review. Lesson: Rule 57 turns every sorting error into a self-correcting, self-documenting process — endorse, re-dispatch, and let the check-slip (Rule 25) fix responsibility. The customer loses a day; the network loses none of its proof.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The pair the options blur",
        text: "Mis-sent = the network forwarded it wrongly — wrong office or wrong route in transit. Mis-directed = the office of posting wrote the wrong English destination on a vernacular article. Both are endorsed and re-dispatched under Rule 57 — but only one of them is the counter's fault, and that distinction is the mark.",
      },
    ],
  },
];
