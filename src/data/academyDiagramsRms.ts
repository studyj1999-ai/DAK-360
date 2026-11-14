/**
 * DAK 360 — Academy Diagram Packs · RMS, Mail Network & Postmen
 * ─────────────────────────────────────────────────────────────────────
 * Infographic visual packs for chapters ch-21 … ch-27 — RMS operations,
 * sorting and dispatch, postman duties, mail guards, mail bags, the
 * postman's book and letter boxes.
 *
 * Sources: Postal Manual Volume V, Postal Manual Volume VI Part III,
 * Postal Manual Volume VII. Facts policy: every figure is consistent
 * with the official manuals and the chapter text; no emoji, English
 * only, a source cited on every official figure.
 */

import type { ChapterVisualPack } from "./academyDiagrams";

export const visualPacksRms: ChapterVisualPack[] = [
  // ==========================================================================
  // ch-21 — RMS Operations & Mail Transmission
  // ==========================================================================
  {
    chapterId: "ch-21-rms-operations-mail-transmission",
    diagrams: [
      {
        kind: "hierarchy",
        id: "ch21-rms-family",
        title: "The RMS family of offices",
        caption:
          "One RMS Division, headed by an SSRM or SRM, runs a family of stationary offices, travelling sections and support units.",
        tone: "teal",
        root: {
          label: "RMS Division",
          sub: "Headed by an SSRM or SRM",
        },
        branches: [
          {
            label: "Mail Offices",
            sub: "The stationary offices",
            children: [
              {
                label: "Sorting Mail Office",
                sub: "Opens bags addressed to it and sorts the contents",
              },
              {
                label: "Transit Mail Office",
                sub: "Receives closed bags and forwards them unopened",
              },
            ],
          },
          {
            label: "Sections on the move",
            sub: "The travelling arms",
            children: [
              {
                label: "Sorting sections (sets)",
                sub: "Staff who work mail en route between fixed stations",
              },
              {
                label: "Mail Guards",
                sub: "Travel with the bags and exchange them on the way",
              },
            ],
          },
          {
            label: "Support units",
            sub: "Keep the network running",
            children: [
              {
                label: "Record Office",
                sub: "Work-papers, forms, bags and stationery for sections",
              },
              {
                label: "Mail Agents",
                sub: "Share charge of transit mail offices with Mail Guards",
              },
            ],
          },
        ],
      },
      {
        kind: "flow",
        id: "ch21-mail-line",
        title: "One mail line — from closing time to opening time",
        caption:
          "How a sealed bag rides the network: bagged at the post office, worked at the sorting mail office, forwarded in transit, opened only at the destination.",
        tone: "amber",
        steps: [
          {
            label: "Bagged at the post office",
            sub: "Mail sorted by destination and sealed into bags",
          },
          {
            label: "Dispatch to the RMS",
            sub: "Bags sent to the nearest Mail Office or Sorting Mail Office",
          },
          {
            label: "Opened and mixed",
            sub: "Contents mixed with mail from many other offices",
          },
          {
            label: "Faced and re-sorted",
            sub: "Articles sorted by destination into fresh labelled bundles",
          },
          {
            label: "Sealed and dispatched",
            sub: "New bags sealed and sent by train, road or air",
          },
          {
            label: "Transit forwarding",
            sub: "Transit offices pass the closed bags onward unopened",
          },
          {
            label: "Opened at destination",
            sub: "Destination RMS sorts contents to the delivering offices",
          },
          {
            label: "Beat delivery",
            sub: "The post office sorts to beats; the postman delivers",
          },
        ],
      },
      {
        kind: "compare",
        id: "ch21-due-vs-unusual",
        title: "Due mail vs unusual mail",
        caption:
          "The scheduled exchange against the extra one — the first runs on the Due Mail List, the second must be announced in advance.",
        tone: "rose",
        columns: [
          {
            label: "Due mail",
            sub: "The scheduled exchange",
            rows: [
              "Listed in the Due Mail List",
              "Runs regularly between the two offices",
              "Expected by both sides — no notice needed",
            ],
          },
          {
            label: "Unusual mail",
            sub: "The extra exchange",
            rows: [
              "Sent outside the scheduled list",
              "Typical in festival and rush seasons",
              "Must be intimated in advance to the other office",
            ],
          },
        ],
      },
    ],
    officialData: [
      {
        label: "RMS born with the Post Office",
        value: "1854",
        numeric: 1854,
        sub: "Created alongside the Indian Post Office",
        source: "Postal Manual Vol VII, Chapter I",
      },
      {
        label: "Departments in every set",
        value: "4",
        numeric: 4,
        sub: "Mail, Sorting, Registration and Parcel",
        source: "Postal Manual Vol VII, Rule 1",
      },
      {
        label: "Bag types in the mail stream",
        value: "12",
        numeric: 12,
        sub: "From the ordinary mail bag to the camp bag",
        source: "Postal Manual Vol V, Rules 26-37",
      },
      {
        label: "Checks at every mail exchange",
        value: "4",
        numeric: 4,
        sub: "Count bags, examine seals, sign, report discrepancies",
        source: "Postal Manual Vol V — mail exchange procedure",
      },
      {
        label: "The network works",
        value: "24x7",
        sub: "Sets rotate through day and night shifts",
        source: "Postal Manual Vol VII — set working",
      },
    ],
  },

  // ==========================================================================
  // ch-22 — Sorting & Dispatch
  // ==========================================================================
  {
    chapterId: "ch-22-sorting-and-dispatch",
    diagrams: [
      {
        kind: "hierarchy",
        id: "ch22-sorting-levels",
        title: "One letter, three sorts",
        caption:
          "Mail narrows from a whole circle to a single doorstep through primary, secondary and tertiary sorting.",
        tone: "emerald",
        root: {
          label: "Sorting levels",
          sub: "How the net closes on one address",
        },
        branches: [
          {
            label: "Primary sorting",
            sub: "At the originating SMO",
            children: [
              {
                label: "By major destination",
                sub: "Circle-level bundles",
              },
              {
                label: "Example",
                sub: "All Tamil Nadu mail in one bundle",
              },
            ],
          },
          {
            label: "Secondary sorting",
            sub: "At the destination circle's SMO",
            children: [
              {
                label: "By individual office",
                sub: "Office-level bundles",
              },
              {
                label: "Example",
                sub: "Chennai City and Madurai bundles",
              },
            ],
          },
          {
            label: "Tertiary sorting",
            sub: "At the delivering office",
            children: [
              {
                label: "By delivery beat",
                sub: "Beat-wise bundles",
              },
              {
                label: "Example",
                sub: "Beat 1 and Beat 2 bundles",
              },
            ],
          },
        ],
      },
      {
        kind: "flow",
        id: "ch22-bench-to-train",
        title: "From the sorting bench to the train",
        caption:
          "The dispatch routine every set repeats around the clock: face, bundle, bag, seal, list, hand over.",
        tone: "orange",
        steps: [
          {
            label: "Face",
            sub: "Articles turned address-side-up at the sorting case",
          },
          {
            label: "Sort into facings",
            sub: "Each article placed in the slot for its destination",
          },
          {
            label: "Tie the bundle",
            sub: "Labelled bundle with a check-slip on top",
          },
          {
            label: "Bag and seal",
            sub: "Bundles placed in the bag; office seal pressed on",
          },
          {
            label: "Label the bag",
            sub: "Destination, dispatch number and date written up",
          },
          {
            label: "List the dispatch",
            sub: "Form MS-1 prepared in duplicate",
          },
          {
            label: "Hand over",
            sub: "Bags given to the guard or driver against a signed receipt",
          },
        ],
      },
      {
        kind: "statgrid",
        id: "ch22-sorting-in-figures",
        title: "Sorting in figures",
        caption:
          "Why the Department keeps building machine centres: the volumes are past what benches alone can clear.",
        tone: "violet",
        stats: [
          {
            label: "AMPC machine sorting",
            value: "30,000/hr",
            sub: "Barcode sorters at Automatic Mail Processing Centres",
          },
          {
            label: "Manual sorting",
            value: "600/hr",
            sub: "A Sorting Assistant working at the facing case",
          },
          {
            label: "Machine speed advantage",
            value: "50x",
            sub: "AMPC over the manual bench",
          },
          {
            label: "Articles handled a day",
            value: "17 crore",
            sub: "The volume the three levels must narrow",
          },
          {
            label: "Levels of sorting",
            value: "3",
            sub: "Primary, secondary, tertiary",
          },
        ],
      },
    ],
    officialData: [
      {
        label: "Unit of mail between two offices",
        value: "1 labelled bundle",
        numeric: 1,
        sub: "All articles for one destination tied together",
        source: "Postal Manual Vol V, Rule 24",
      },
      {
        label: "Copies of every dispatch list",
        value: "2",
        numeric: 2,
        sub: "One travels with the bags, one stays with the office",
        source: "Postal Manual Vol VII — dispatch procedure",
      },
      {
        label: "Registered list form",
        value: "AR-1",
        sub: "Travels with every registered bundle",
        source: "Postal Manual Vol V — registered bundles",
      },
      {
        label: "Insurance list form",
        value: "AR-3",
        sub: "Lists every insured article by number and value",
        source: "Postal Manual Vol V — insured bundles",
      },
      {
        label: "Master schedule of every office",
        value: "DMSL",
        sub: "Due Mail and Sorting List — all dispatches and receipts",
        source: "Postal Manual Vol V, Rule 52-A",
      },
    ],
  },

  // ==========================================================================
  // ch-23 — Postman Duties & Delivery Procedure
  // ==========================================================================
  {
    chapterId: "ch-23-postman-duties-delivery",
    diagrams: [
      {
        kind: "timeline",
        id: "ch23-postman-day",
        title: "The postman's day — 9, 10, 2, 3",
        caption:
          "Report at nine, on the beat by ten, back by two, accounts done by three — the rhythm Postal Manual Vol VI Part III builds the rules around.",
        tone: "fuchsia",
        events: [
          {
            when: "9:00 AM",
            label: "Reports and signs in",
            sub: "Attendance register; receives his beat's articles from the Sorting Department",
          },
          {
            when: "9-10 AM",
            label: "Sorts for delivery",
            sub: "Counts articles, then arranges them in delivery order — 'posting up'",
          },
          {
            when: "10:00 AM",
            label: "Starts the round",
            sub: "Registered articles entered in the delivery book; money order cash received and signed for",
          },
          {
            when: "10 AM-2 PM",
            label: "On the beat",
            sub: "Ordinary mail to letterboxes; registered against signature; cash paid at the door",
          },
          {
            when: "2:00 PM",
            label: "Returns to the office",
            sub: "Undelivered articles and uncollected money order cash accounted for",
          },
          {
            when: "2-3 PM",
            label: "Book submitted",
            sub: "Delivery book and cash verified by the supervisor",
          },
        ],
      },
      {
        kind: "compare",
        id: "ch23-delivery-rules",
        title: "Delivery rules by article type",
        caption:
          "The higher the value and the proof required, the more personal the delivery becomes.",
        tone: "teal",
        columns: [
          {
            label: "Ordinary mail",
            sub: "Unregistered",
            rows: [
              "Dropped in the addressee's letterbox where one exists",
              "Delivered personally if no letterbox exists",
              "No signature required",
            ],
          },
          {
            label: "Registered article",
            sub: "Signed proof",
            rows: [
              "Personal delivery to the addressee only",
              "Signature in the Delivery Book (MS-7)",
              "Illiterate addressee: thumb impression plus a witness",
            ],
          },
          {
            label: "Insured and e-MO",
            sub: "Highest care",
            rows: [
              "Insured: signature plus witness (MS-7A)",
              "e-MO: identity verified, cash counted before payment",
              "Undelivered cash returned to the office the same day",
            ],
          },
        ],
      },
      {
        kind: "flow",
        id: "ch23-absent-refused",
        title: "Absent and refused — the two exits from a delivery attempt",
        caption:
          "Every failed delivery still ends in ink: an intimation slip for the absent addressee, an endorsement and a witness for the refusing one.",
        tone: "amber",
        steps: [
          {
            label: "Addressee absent",
            sub: "Intimation slip MS-3 dropped in the letterbox",
          },
          {
            label: "Article kept 7 days",
            sub: "Addressee may collect it from the office",
          },
          {
            label: "Still unclaimed",
            sub: "Returned to the sender as 'Unclaimed' through the RLO",
          },
          {
            label: "Addressee refuses",
            sub: "Article endorsed 'Refused' with the date and time",
          },
          {
            label: "Witness signs",
            sub: "Preferably a neighbour attests the refusal",
          },
          {
            label: "Returned the same day",
            sub: "Sent back through the office for return to the sender",
          },
        ],
      },
    ],
    officialData: [
      {
        label: "Retention for unclaimed articles",
        value: "7 days",
        numeric: 7,
        sub: "Then returned to the sender as 'Unclaimed'",
        source: "Postal Manual Vol VI Part III, Rule 85",
      },
      {
        label: "A beat is built to finish in",
        value: "4-6 hours",
        sub: "City beats covered on foot or by cycle",
        source: "Postal Manual Vol VI Part III — beat arrangement",
      },
      {
        label: "Intimation slip for absent addressees",
        value: "MS-3",
        sub: "Shows article type, number and collecting office",
        source: "Postal Manual Vol VI Part III, Rule 85",
      },
      {
        label: "Delivery book for insured articles",
        value: "MS-7A",
        sub: "Registered articles are signed for in MS-7",
        source: "Postal Manual Vol VI Part III — delivery books",
      },
      {
        label: "Heavy parcel threshold",
        value: "10 kg",
        numeric: 10,
        sub: "Above this, a handcart or help is needed",
        source: "Postal Manual Vol VI Part III — parcel delivery",
      },
    ],
  },

  // ch-24 — Postal Manual Vol VII (Paper II syllabus block)
  // Diagrams built strictly on Vol VII rules — no invented forms.
  // ==========================================================================
  {
    chapterId: "ch-24-mail-guard-responsibilities",
    diagrams: [
      {
        kind: "timeline",
        id: "ch24-set-working-day",
        title: "A set's working day — Vol VII Chapter II in one line",
        caption:
          "From Record Office attendance to the final duties before quitting the van or office: the twelve syllabus topics in the order the book arranges them.",
        tone: "teal",
        events: [
          {
            when: "1",
            label: "Record Office attendance",
            sub: "Sign the attendance book; metal token and rough notebook brought; portfolio of the set seen to (Rule 26)",
          },
          {
            when: "2",
            label: "Work-papers and empty bags",
            sub: "Papers for the trip filled in (Rule 31); empty bags examined, turned inside out, entered on the mail abstract (Rule 32)",
          },
          {
            when: "3",
            label: "Platform attendance",
            sub: "Relieving set present before the train arrives; at least half an hour before departure where trains are made up (Rule 33)",
          },
          {
            when: "4",
            label: "Exchange of mails",
            sub: "Section takes delivery before giving out; bags passed through the door or window — the carrier never enters (Rule 40)",
          },
          {
            when: "5",
            label: "Disposal",
            sub: "Transit bags addressed to the set opened by the Mail Guard himself; forward bags hung in station order (Rule 42)",
          },
          {
            when: "6",
            label: "Closing of transit bags",
            sub: "Checked with the mail list, condition, cord, label and seal examined — closed under direct supervision (Rule 45)",
          },
          {
            when: "7",
            label: "Mail abstract completed",
            sub: "M-42 (section) or M-43 (office): 'Mails' and 'Bags' balanced; lists stitched and attached (Rules 39, 46)",
          },
          {
            when: "8",
            label: "Daily report (M.S.83)",
            sub: "Irregularities from the rough notebooks, through the Record Officer, to the Superintendent (Rules 28-29)",
          },
          {
            when: "9",
            label: "Final duties",
            sub: "Fittings examined, stamps and seals back in the portfolio, empty bags bagged, mails over to the relieving set with the sectional mail list (Rule 115)",
          },
        ],
      },
      {
        kind: "compare",
        id: "ch24-section-vs-office",
        title: "Transit section vs Mail office — the book's own contrasts",
        caption:
          "The same rules read differently on wheels and on the ground; the examiner flips these pairs.",
        tone: "amber",
        columns: [
          {
            label: "Transit section",
            sub: "Works the van",
            rows: [
              "Due Mail List shows the STATIONS of exchange (Rule 40(1))",
              "Mail Guard TAKES DELIVERY first, then gives out (Rule 40(2))",
              "Mail abstract in form M-42 (Rule 39)",
              "Forward bags hung on hooks in station order (Rule 42(2))",
              "Abstract completed BEFORE ARRIVING at the terminal station (Rule 46(1))",
              "Irregularity items (t), (u) apply — insufficient light, non-supply or removal of a mail van (Rule 29)",
            ],
          },
          {
            label: "Mail office",
            sub: "Works the premises",
            rows: [
              "Due Mail List shows the HOURS of exchange (Rule 40(1))",
              "Mail Agent GIVES OUT first, then takes delivery (Rule 40(2))",
              "Mail abstract in form M-43 (Rule 39)",
              "Forward bags locked in the mail box, key on the HSA's person (Rule 42(3))",
              "Abstract completed BEFORE CLOSING WORK for the day (Rule 46(1))",
              "Irregularity item (s) applies — late receipt or dispatch from/to the local Post Office (Rule 29)",
            ],
          },
        ],
      },
      {
        kind: "flow",
        id: "ch24-closing-transit-bag",
        title: "Closing a transit bag — Rule 45 step by step",
        caption:
          "The drill that must always happen in the presence, and under the direct supervision, of the official in charge of the set.",
        tone: "rose",
        steps: [
          {
            label: "Check with the mail list",
            sub: "The bags, due and unusual, to be dispatched in the transit bag are checked with the entries in the mail list",
          },
          {
            label: "Examine each inner bag",
            sub: "The condition of each bag, the cord with which it is tied, the label and the seal, carefully examined",
          },
          {
            label: "Place bags and mail list",
            sub: "The bags, with the mail list, placed by the HSA/Mail Guard/Mail Agent in the transit bag",
          },
          {
            label: "Label, close and seal",
            sub: "The transit bag is then labeled and closed and sealed in the manner prescribed",
          },
          {
            label: "Under direct supervision",
            sub: "Always in the presence, and under the direct supervision, of the HSA/Head Mail Guard/Mail Agent — never left to a junior alone",
          },
        ],
      },
    ],
    officialData: [
      {
        label: "Stamps and seals per set",
        value: "4",
        sub: "Date stamp, name stamp, date-seal, 'Detained Late Fee Not Paid' stamp",
        source: "Postal Manual Vol VII, Ch. II, Rule 20(1)",
      },
      {
        label: "Order Book pages",
        value: "200",
        sub: "Guidance Book: 100 serially numbered pages — wilful removal of a page is a serious offence",
        source: "Postal Manual Vol VII, Ch. II, Rule 21(2)",
      },
      {
        label: "Platform attendance before departure",
        value: "1/2 hr",
        sub: "At stations where trains are made up — at least half an hour before departure",
        source: "Postal Manual Vol VII, Ch. II, Rule 33",
      },
      {
        label: "Hand bag and bedding limit",
        value: "1 m x 1.2 m",
        sub: "Roll of bedding girth — the only personal property allowed into the mail van",
        source: "Postal Manual Vol VII, Ch. II, Rule 24",
      },
    ],
  },

  // ==========================================================================
  // ch-25 — Mail Bags, Bundles, Check-Slips & the Transit Network
  // ==========================================================================
  {
    chapterId: "ch-25-mail-bags-transit-network",
    diagrams: [
      {
        kind: "matrix",
        id: "ch25-bag-family",
        title: "The bag family — and what rides inside",
        caption:
          "Letters make bundles, bundles make bags, bags make transit bags — the container vocabulary of the closed-mail system.",
        tone: "teal",
        columns: ["Container", "What rides inside", "Its signature feature"],
        rows: [
          {
            label: "Labelled bundle",
            sub: "Rule 24",
            cells: [
              "Articles for one destination, tied together",
              "The check-slip on top — pink, white or blue",
            ],
          },
          {
            label: "Mail bag",
            sub: "Rule 26",
            cells: [
              "Unregistered and registered letter mail, and unregistered parcels",
              "Registered articles ride in an inner registered bag",
            ],
          },
          {
            label: "Registered packet bag",
            cells: [
              "Small registered packets",
              "A protected stream of its own",
            ],
          },
          {
            label: "Insured bag",
            cells: [
              "Insured bundles",
              "A separate sealed stream for high-value mail",
            ],
          },
          {
            label: "Parcel bag",
            cells: [
              "Parcels travel loose, not bundled",
              "Each parcel keeps its own label",
            ],
          },
          {
            label: "Transit bag",
            cells: [
              "Other closed bags",
              "A closed bag inside a closed bag",
            ],
          },
          {
            label: "Account bag",
            cells: [
              "Office accounts and cash",
              "Moves between offices for accounts work",
            ],
          },
          {
            label: "Airmail bag",
            cells: [
              "Mail marked for air conveyance",
              "Timed to flight connections",
            ],
          },
          {
            label: "Speed post bag",
            cells: [
              "Speed post articles",
              "The premium stream on tight timings",
            ],
          },
        ],
      },
      {
        kind: "compare",
        id: "ch25-smo-vs-tmo",
        title: "Sorting Mail Office vs Transit Mail Office",
        caption:
          "Two stationary mail offices, two opposite jobs: one opens and works the mail, the other only forwards it sealed.",
        tone: "amber",
        columns: [
          {
            label: "Sorting Mail Office",
            sub: "Opens and works the mail",
            rows: [
              "Opens bags addressed to it",
              "Sorts the contents and re-bags for onward offices",
              "Also deals with closed bags for offices in advance",
            ],
          },
          {
            label: "Transit Mail Office",
            sub: "Only forwards",
            rows: [
              "Never opens passing bags",
              "Checks labels and pushes bags onward — forward bags",
              "May be in charge of a Mail Agent or a Mail Guard",
            ],
          },
        ],
      },
      {
        kind: "hierarchy",
        id: "ch25-section-vocabulary",
        title: "Set, trip, station, beat",
        caption:
          "The working vocabulary of the RMS sections — including the two meanings of 'beat' that exams never tire of asking.",
        tone: "lime",
        root: {
          label: "Words that run the sections",
          sub: "Postal Manual Vol V definitions",
        },
        branches: [
          {
            label: "Set and trip",
            sub: "Rules 21-A and 22",
            children: [
              {
                label: "Set",
                sub: "The staff detail working a trip",
              },
              {
                label: "Trip",
                sub: "One journey of that set",
              },
            ],
          },
          {
            label: "Station",
            sub: "Rule 23",
            children: [
              {
                label: "Sorting point",
                sub: "A place where sorting of articles is done",
              },
            ],
          },
          {
            label: "Beat",
            sub: "Rule 55 — two meanings",
            children: [
              {
                label: "For an RMS section",
                sub: "Portion of a railway or steamer line worked",
              },
              {
                label: "For a postman",
                sub: "The area within which he performs delivery",
              },
            ],
          },
        ],
      },
    ],
    officialData: [
      {
        label: "Post offices on the network",
        value: "1.5 lakh",
        numeric: 150000,
        sub: "Every one of them fed by the closed-bag system",
        source: "India Post — network statistics",
      },
      {
        label: "Mail articles moved every week",
        value: "20 crore+",
        numeric: 2000000000,
        sub: "The volume behind the bag vocabulary",
        source: "India Post — network statistics",
      },
      {
        label: "Check-slip colours",
        value: "3",
        numeric: 3,
        sub: "Pink ordinary, white sorting, blue air mail",
        source: "Postal Manual Vol V, Rule 25",
      },
      {
        label: "Meanings of 'beat'",
        value: "2",
        numeric: 2,
        sub: "An RMS line beat and a postman's delivery beat",
        source: "Postal Manual Vol V, Rule 55",
      },
      {
        label: "Registered mail inside a mail bag",
        value: "Inner registered bag",
        sub: "Protection inside protection",
        source: "Postal Manual Vol V, Rule 26",
      },
    ],
  },

  // ==========================================================================
  // ch-26 — Head Postman, Postman's Book, Receipts & Responsible Delivery
  // ==========================================================================
  {
    chapterId: "ch-26-head-postman-postman-book",
    diagrams: [
      {
        kind: "hierarchy",
        id: "ch26-proof-chain",
        title: "The chain of proof around one delivery round",
        caption:
          "Before, during and after the round — the entries, signatures and tallies that make a delivery legally unanswerable.",
        tone: "emerald",
        root: {
          label: "The chain of proof",
          sub: "Postal Manual Vol VI Part III",
        },
        branches: [
          {
            label: "Before the round",
            children: [
              {
                label: "Postman's Book entries",
                sub: "Rule 89 — registered, insured, e-MO, amounts to recover",
              },
              {
                label: "Damage reported at issue",
                sub: "Rule 91 — before he leaves the office",
              },
            ],
          },
          {
            label: "On the round",
            children: [
              {
                label: "Signature before handover",
                sub: "Rule 96 — receipt and acknowledgement signed",
              },
              {
                label: "Money first, article next",
                sub: "PO Guide Clause 48 — no delivery without payment",
              },
              {
                label: "Witness for the illiterate",
                sub: "Rule 97 — witness signs on his behalf",
              },
            ],
          },
          {
            label: "After the round",
            children: [
              {
                label: "Same-day return",
                sub: "Rule 107 — undelivered articles back with reasons",
              },
              {
                label: "Head Postman's tally",
                sub: "Rule 86 — book, cash and receipts checked",
              },
            ],
          },
        ],
      },
      {
        kind: "flow",
        id: "ch26-registered-journey",
        title: "A registered article's journey through the Postman's Book",
        caption:
          "From the issue counter to the day-end tally — every stop adds one more line of defence for the postman.",
        tone: "orange",
        steps: [
          {
            label: "Entered in the book",
            sub: "Article number and amount to recover noted (Rule 89)",
          },
          {
            label: "Initialled by both",
            sub: "Head Postman and postman initial the entries",
          },
          {
            label: "Checked at issue",
            sub: "Damage reported now, not at the doorstep (Rule 91)",
          },
          {
            label: "Signature obtained",
            sub: "Addressee signs — or a witness signs for him (Rules 96-97)",
          },
          {
            label: "Charges realised",
            sub: "Postage due collected before release (Rule 95)",
          },
          {
            label: "Undelivered? Same-day return",
            sub: "Reason recorded in the book (Rule 107)",
          },
          {
            label: "Tallied at day end",
            sub: "Head Postman checks book, cash and receipts",
          },
        ],
      },
      {
        kind: "matrix",
        id: "ch26-special-cases",
        title: "Special delivery cases",
        caption:
          "When the addressee cannot sign in the ordinary way, the rules supply another hand that can.",
        tone: "rose",
        columns: ["Special case", "Rule", "How delivery is made"],
        rows: [
          {
            label: "Illiterate addressee",
            cells: [
              "Rule 97",
              "A witness signs the receipt on his behalf",
            ],
          },
          {
            label: "Insured article for a minor",
            cells: [
              "Rule 99",
              "Delivered to the guardian",
            ],
          },
          {
            label: "e-Money Order for a minor",
            cells: [
              "Rule 102",
              "Guardian, or per local authorisation",
            ],
          },
          {
            label: "Addressee without hands or fingers",
            cells: [
              "Rule 103",
              "Prescribed thumb-impression procedure",
            ],
          },
          {
            label: "Digital delivery proof",
            cells: [
              "Rule 111",
              "Postman Mobile App captures image and GPS",
            ],
          },
        ],
      },
    ],
    officialData: [
      {
        label: "The postman's ledger",
        value: "Postman's Book",
        sub: "Registered, insured and e-MO entries with amounts to recover",
        source: "Postal Manual Vol VI Part III, Rule 89",
      },
      {
        label: "Prohibitions on every delivery agent",
        value: "3",
        numeric: 3,
        sub: "No credit delivery, no signature-less registered delivery, no beat deviation",
        source: "Post Office Guide Part I, Clause 48",
      },
      {
        label: "Undelivered articles must return",
        value: "Same day",
        sub: "With reasons recorded in the Postman's Book",
        source: "Postal Manual Vol VI Part III, Rule 107",
      },
      {
        label: "Digital proof of delivery",
        value: "PMA",
        sub: "Postman Mobile Application — addressee image and GPS location",
        source: "Postal Manual Vol VI Part III, Rule 111",
      },
    ],
  },

  // ==========================================================================
  // ch-27 — Letter Boxes, Beats, Late Letters & the Village Postman
  // ==========================================================================
  {
    chapterId: "ch-27-letterbox-beat-village-postman",
    diagrams: [
      {
        kind: "flow",
        id: "ch27-village-beat",
        title: "The village postman's beat",
        caption:
          "A counter, a bank and a post office moving on two wheels — the round that carries the government's footprint into the villages.",
        tone: "violet",
        steps: [
          {
            label: "Sets out from the office",
            sub: "Letters, savings kit and pension list on the bicycle",
          },
          {
            label: "Delivers along the hamlets",
            sub: "Mail to every village on the beat",
          },
          {
            label: "Savings work",
            sub: "Accepts deposits and withdrawals at the doorstep",
          },
          {
            label: "Pension and DBT",
            sub: "Disburses payments to waiting villagers",
          },
          {
            label: "Money orders",
            sub: "Books new money orders along the route",
          },
          {
            label: "Stamps and stationery",
            sub: "Sells postage stamps and postal forms",
          },
          {
            label: "Collection",
            sub: "Clears village letter boxes on the way back",
          },
          {
            label: "Accounts at the office",
            sub: "Mail and cash both tallied at day end",
          },
        ],
      },
      {
        kind: "timeline",
        id: "ch27-last-despatch",
        title: "The last hour of a despatch",
        caption:
          "From the final letter-box clearance to the moment the van leaves — where facing, late letters and mis-sent mail all meet.",
        tone: "fuchsia",
        events: [
          {
            when: "Last clearance",
            label: "Box emptied on schedule",
            sub: "Rule 116 — no mail remains in the box after the last clearance",
          },
          {
            when: "Minutes later",
            label: "Facing",
            sub: "Rule 54 — every article address-side-up, all in one direction",
          },
          {
            when: "Then",
            label: "Beat-wise sorting",
            sub: "Each postman receives only his own beat's articles",
          },
          {
            when: "After the closing hour",
            label: "Late letters",
            sub: "Rule 56-A — stamped separately and attached to the correct despatch",
          },
          {
            when: "After the last chance",
            label: "Too-late letters",
            sub: "Accepted, but they wait for the next despatch",
          },
          {
            when: "Same day",
            label: "Mis-sent mail re-routed",
            sub: "Rule 57 — never kept overnight in the wrong office",
          },
        ],
      },
      {
        kind: "matrix",
        id: "ch27-disposals",
        title: "Late, too late, mis-sent",
        caption:
          "Three disposal categories that decide whether a letter travels today, tonight or tomorrow.",
        tone: "teal",
        columns: ["Category", "When it happens", "Disposal"],
        rows: [
          {
            label: "Late letter",
            cells: [
              "Posted after the closing hour but before the despatch leaves",
              "Separately stamped and attached to the correct despatch (Rule 56-A)",
            ],
          },
          {
            label: "Too-late letter",
            cells: [
              "Posted after the last opportunity for inclusion",
              "Goes in the next despatch",
            ],
          },
          {
            label: "Mis-sent article",
            cells: [
              "Reached the wrong office or carries a wrong address",
              "Re-labelled and returned to the correct stream the same day (Rule 57)",
            ],
          },
        ],
      },
    ],
    officialData: [
      {
        label: "Outside-box clearances",
        value: "Recorded",
        sub: "A record of every clearance is maintained",
        source: "Postal Manual Vol VI Part III, Rule 117",
      },
      {
        label: "Key patterns per letter box",
        value: "1",
        numeric: 1,
        sub: "Held under strict custody — responsibility never ambiguous",
        source: "Postal Manual Vol VI Part III, Rules 116-118",
      },
      {
        label: "Mis-sent articles re-routed within",
        value: "Same day",
        sub: "Never kept overnight in the wrong office",
        source: "Postal Manual Vol V, Rule 57",
      },
      {
        label: "Hats worn by the village postman",
        value: "4+",
        numeric: 4,
        sub: "Mail, savings, pension and money orders in one round",
        source: "Post Office Guide Part I — rural facilities",
      },
    ],
  },
];
