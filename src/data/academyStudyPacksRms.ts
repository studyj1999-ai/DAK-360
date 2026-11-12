/**
 * DAK 360 — Academy Study Packs · RMS, Mail Network & Postmen
 * ─────────────────────────────────────────────────────────────────────
 * Official-volume study packs for chapters ch-21 … ch-27 — deep-dive
 * addenda, manual extracts, reference tables, extra important rules and
 * extra PYQ practice for RMS operations, sorting and dispatch, postman
 * duties, mail guards, mail bags, the postman's book and letter boxes.
 *
 * Sources: Postal Manual Volume V, Postal Manual Volume VI Part III,
 * Postal Manual Volume VII. Facts policy: extracts are faithful to the
 * manual language as given in the chapters; rule and clause numbers are
 * cited only where the chapter text already cites them; no emoji,
 * English only.
 */

import type { StudyPack } from "./academyStudyPacks";
import type { ImportantRule, PreviousYearQuestion } from "./academyChapters";

export const studyPacksRms: StudyPack[] = [
  // ==========================================================================
  // ch-21 — RMS Operations & Mail Transmission
  // ==========================================================================
  {
    chapterId: "ch-21-rms-operations-mail-transmission",
    deepDiveAddendum: [
      {
        heading: "Mail lines and sections — how the map is drawn",
        text: "The RMS does not think in individual post offices; it thinks in mail lines. A mail line is a fixed route — a railway line, a road route or an air route — over which mail runs between two terminal points. Sections are stationed along these lines: a sorting section works the mail on a train between its fixed stations, while the mail offices hold the terminals. Every line has its own due mail — the scheduled exchanges between the offices on it — so a set reporting for duty knows exactly which bags it owes and which it will receive. When you read RMS questions, picture the map: lines, terminals, and the sets that work them.",
      },
      {
        heading: "A Sorting Assistant's working day",
        text: "A Sorting Assistant's day is built around the sorting case — a frame of labelled slots, one facing for each destination in his jurisdiction. He reports for his set, takes his place at the case, and works with his sorting list, the printed booklet that maps every office he must sort for to its proper facing. Article after article is faced, read and dropped into a slot; the filled slots are tied into labelled bundles and passed on for bagging. The discipline lies in the clock: every dispatch has a 'sort by' time, and the SA's bundles must be ready before the bags are sealed.",
      },
      {
        heading: "Inside a Transit Mail Office",
        text: "A Transit Mail Office is the quiet engine of the network. It receives closed bags against the dispatch list, examines each seal, and forwards the bags onward without ever opening them. Its own 'sorting' is the sorting of whole bags — reading labels and routing containers, not letters. A TMO may be in charge of a Mail Agent or a Mail Guard, which is why the roles often blend at small transit points. When a bag is addressed to an office beyond the TMO, it is a forward bag: checked, recorded, and pushed along the line to the next exchange.",
      },
    ],
    officialExtracts: [
      {
        heading: "Who runs a Transit Mail Office",
        text: "A Transit Mail Office is a branch of the Railway Mail Service in charge of a Mail Agent or Mail Guard, where closed bags are received and dispatched but no sorting of letters is done.",
        source: "Postal Manual Vol V, Rule 9-B",
      },
      {
        heading: "The categories of mail bags",
        text: "Mail bags are of different types — the ordinary mail bag, airmail bag, registered bag, speed post bag, insured bag, parcel bag, registered packet bag, transit bag, account bag, branch office bag, cash bag, and the special or camp bag — each bearing a distinct label showing the dispatching office, destination office, dispatch number, dispatch date and bag type.",
        source: "Postal Manual Vol V, Rules 26-37",
      },
      {
        heading: "Due mail and unusual mail",
        text: "'Due mail' is the regular mail exchange scheduled between two offices under the Due Mail List. Any mail sent outside that schedule is 'unusual mail', and it must be intimated in advance to the offices concerned.",
        source: "Postal Manual Vol V — due mail and unusual mail",
      },
    ],
    officialTables: [
      {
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
            "Sorting of articles by destination",
          ],
          [
            "Registration",
            "Registration Sorting Assistant (RSA)",
            "Handling of registered articles",
          ],
          [
            "Parcel",
            "Parcel Sorting Assistant (PSA)",
            "Handling of parcels",
          ],
        ],
        source: "Postal Manual Vol VII, Rule 1",
      },
    ],
    extraRules: [
      {
        ruleNumber: "Postal Manual Vol V — unusual mail",
        ruleText:
          "Unusual mail — any bag sent outside the scheduled due mail exchange — must be intimated in advance to the offices concerned.",
        plainExplanation:
          "Extra bags are expected in festival seasons, but the other office must be told beforehand so it can plan custody and transport.",
        source: "Postal Manual Vol V — due mail and unusual mail",
      },
      {
        ruleNumber: "Postal Manual Vol VII — overtime duty",
        ruleText:
          "When a set has to work beyond its scheduled shift, for instance on the late arrival of a train, the officials are paid overtime.",
        plainExplanation:
          "Sets run to a clock; when the clock breaks, the extra hours are counted and paid, not ignored.",
        source: "Postal Manual Vol VII — set working",
      },
      {
        ruleNumber: "Postal Manual Vol VII — sorting lists",
        ruleText:
          "Each Sorting Assistant works with a printed sorting list naming every office in his sorting jurisdiction, and the list is updated periodically.",
        plainExplanation:
          "The sorting list is the SA's map — without it he would be guessing destinations at the facing case.",
        source: "Postal Manual Vol VII — sorting lists",
      },
    ],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question: "In the Railway Mail Service, a 'set' is:",
        answer:
          "The batch of officials — HSA, SAs, RSA and PSA — working a particular shift of a mail office or section",
        explanation:
          "Sets are the shift units of the RMS. Each set carries the four departments: Mail, Sorting, Registration and Parcel (Vol VII Rule 1).",
      },
      {
        year: 2019,
        examCode: "POSTMAN_MG",
        question: "Mail exchanged between two RMS offices travels in:",
        answer:
          "Sealed canvas bags, exchanged against receipts at every interchange",
        explanation:
          "The receiving officer counts the bags against the dispatch list (MS-1), examines the seals, signs for receipt and reports any discrepancy at once.",
      },
      {
        year: 2022,
        examCode: "MTS",
        question: "'Unusual mail' in the RMS means:",
        answer:
          "Any mail sent outside the scheduled due mail exchange, intimated to the other office in advance",
        explanation:
          "Due mail is the scheduled exchange under the Due Mail List; anything beyond it is unusual mail and must be intimated in advance.",
      },
    ],
  },

  // ==========================================================================
  // ch-22 — Sorting & Dispatch
  // ==========================================================================
  {
    chapterId: "ch-22-sorting-and-dispatch",
    deepDiveAddendum: [
      {
        heading: "The sorting list and the frame",
        text: "Every Sorting Assistant works two tools at once: the frame and the sorting list. The frame is the sorting case — a stand of labelled pigeonholes, one facing for each destination office. The sorting list is the printed booklet that tells him which office goes into which facing, listing every post office in his jurisdiction with the bag it must reach. The list is revised whenever offices open, close or change their mail line, so an SA working from an outdated list will mis-sort with perfect confidence. Rule 13 of Volume VII requires every SA to carry his list and know it well — the list is his certificate of jurisdiction.",
      },
      {
        heading: "Registered and unregistered — two streams on one bench",
        text: "Unregistered articles are faced and tied into labelled bundles like any other mail, but registered articles never travel loose among them. The Registration Department of the set works them separately: each registered article is entered on the registered list (Form AR-1) and made up into a registered bundle that travels in the protected registered section of the mail bag. Insured articles get the same treatment with the insurance list (Form AR-3) and their own sealed stream. The rule of thumb for the exam: ordinary mail is bundled, registered mail is listed, insured mail is listed and sealed.",
      },
      {
        heading: "Errors, mis-sent mail and error circulars",
        text: "However good the bench, some articles land in the wrong facing. A mis-sent article is one sorted into the wrong bundle or bag; a mis-directed one carries a wrong or incomplete address. The receiving office endorses the article 'Mis-sent to <office>' and re-dispatches it correctly, and reports the fault back to the dispatching office so the error can be traced to the section and the sorting list corrected. Such reports travel as error circulars — short notes that point out wrong sorting before it hardens into habit. Persistent mis-sending is a performance issue for the SA concerned.",
      },
    ],
    officialExtracts: [
      {
        heading: "The labelled bundle",
        text: "A labelled bundle is the unit of mail between two offices. All articles for one destination are tied into one bundle, whose label shows the destination office, its PIN code and the dispatching office.",
        source: "Postal Manual Vol V, Rule 24",
      },
      {
        heading: "The check-slip on every bundle",
        text: "A check-slip accompanies every bundle, listing the contents and the dispatching official. It is the bundle's identity card, used for tracing whenever a bundle is lost or a complaint is made.",
        source: "Postal Manual Vol V, Rule 25",
      },
      {
        heading: "The sorting list",
        text: "Every Sorting Assistant must carry his sorting list while on duty and must know it well. The list names every post office within his sorting jurisdiction and the destination bag each office must reach, and it is updated as offices open or close.",
        source: "Postal Manual Vol VII, Rule 13",
      },
    ],
    officialTables: [
      {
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
        title: "Machine and bench — sorting speeds",
        columns: ["Method", "Articles per hour", "Where it works"],
        rows: [
          [
            "Manual Sorting Assistant",
            "About 600",
            "At the facing case in smaller RMS units",
          ],
          [
            "AMPC barcode sorter",
            "About 30,000",
            "Automatic Mail Processing Centres at major centres",
          ],
        ],
        source: "India Post — modernisation of mail sorting",
      },
    ],
    extraRules: [
      {
        ruleNumber: "Postal Manual Vol VII — the dispatch list",
        ruleText:
          "Every dispatch is accompanied by a dispatch list (Form MS-1) prepared in duplicate — one copy travels with the bags and the other is retained by the dispatching office.",
        plainExplanation:
          "Two copies, two proofs: the travelling copy is signed at every exchange, the office copy shows what left home.",
        source: "Postal Manual Vol VII — dispatch procedure",
      },
      {
        ruleNumber: "Postal Manual Vol V — registered and insured lists",
        ruleText:
          "The registered bundle is accompanied by a registered list (Form AR-1) and the insured bundle by an insurance list (Form AR-3), each listing the articles by number.",
        plainExplanation:
          "AR-1 for registered, AR-3 for insured — the lists travel with the bundles so every article is countable.",
        source: "Postal Manual Vol V — registered and insured bundles",
      },
      {
        ruleNumber: "Postal Manual Vol V — late fee articles",
        ruleText:
          "Articles booked after the normal cut-off on payment of a late fee are marked 'Late Fee' and must still be sorted and dispatched the same day.",
        plainExplanation:
          "The late fee buys a place in today's mail, not tomorrow's — the marking keeps the promise visible.",
        source: "Postal Manual Vol V — late fee articles",
      },
    ],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question: "The registered list accompanying a registered bundle is on form:",
        answer: "AR-1",
        explanation:
          "Registered articles travel in a registered bundle with the registered list (AR-1); insured bundles carry the insurance list (AR-3).",
      },
      {
        year: 2023,
        examCode: "POSTMAN_MG",
        question: "At an Automatic Mail Processing Centre, articles are sorted by:",
        answer: "Barcode sorters that read the PIN code of barcoded articles",
        explanation:
          "Articles booked at CBS post offices carry a barcode; the AMPC reads and sorts them automatically, reserving manual sorting for non-barcode articles and small offices.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question:
          "The master schedule of all regular dispatches and receipts of a mail office is called:",
        answer: "The Due Mail and Sorting List (DMSL)",
        explanation:
          "Volume V Rule 52-A requires every office to maintain the DMSL — the timetable every set works to.",
      },
    ],
  },

  // ==========================================================================
  // ch-23 — Postman Duties & Delivery Procedure
  // ==========================================================================
  {
    chapterId: "ch-23-postman-duties-delivery",
    deepDiveAddendum: [],
    officialExtracts: [],
    officialTables: [],
    extraRules: [],
    extraPyqs: [],
  },

  // ==========================================================================
  // ch-24 — Postal Manual Vol VII (Paper II syllabus block)
  // Pack carries ONLY genuine Vol VII extras, each attributed: the books and
  // hand-bags rules that sit between the syllabus topics in Ch. II, the
  // Record-Office attendance rule, the forms table, and book-based PYQs.
  // The twelve syllabus topics themselves live verbatim in the chapter.
  // ==========================================================================
  {
    chapterId: "ch-24-mail-guard-responsibilities",
    deepDiveAddendum: [
      {
        heading: "How Volume VII organises the twelve syllabus topics",
        text: "The exam's Volume VII block is not one chapter of the manual but three: Chapter II, 'General Rules for Transit Sections and Mail Offices', supplies topics (a) to (i) as its Rules 20 to 46; Chapter IV, 'Transit Sections and Transit Mail Offices', supplies the Mail Guard's duties (Rule 105) and his final duties (Rule 115); and Chapter V, 'Record Offices', supplies the B Orders, T.B. Orders and the A orders of Rules 137 and 142. Read in that order, the twelve topics form one working day of a set — from the stamps and seals and the portfolio, through the exchange and disposal of mails, to the mail abstract, the daily report and the final duties before quitting the van or office.",
      },
    ],
    officialExtracts: [
      {
        heading: "Books supplied to each set (the rule between syllabus topics a and b)",
        text: "The following books are supplied to each set: (a) Sorting list (to be supplied to Sorting Mail Offices); (b) Guidance book (not supplied to transit mail offices/sections); (c) Book of service message forms; (d) Order Book (see Note 2 to Rule 157, Postal Manual, Volumes V and VII); (e) A copy of the 'Telegraphic Message Code'; (f) Post Office Guide Volumes I and II (not supplied to Sections); (g) Post Office Guide Volume III (list of Post Offices); (h) Classified List of Post Offices and RMS offices and sections; (i) Due Mail List (contains the sorting list also); (j) PIN Code Directory (not supplied to Transit mail offices/sections); (k) MMS schedules/Air schedules (not to be supplied to transit sections). Each Order Book has 200, and each Guidance Book 100 serially numbered pages. The wilful removal of a page will be regarded as a serious offence and render the offender liable to dismissal.",
        source: "Additional information — Postal Manual Vol VII, Ch. II, Rule 21",
      },
      {
        heading: "Hand-bags (the rule after Stationery)",
        text: "A hand bag is supplied to each Sorting Assistant, each Mail Guard and each Van Attendant of a section in which to keep his personal luggage. This hand bag and roll of bedding not exceeding 1 metre by 1.2 metre in girth are the only articles of personal property that may be taken into the mail van. Any Inspecting Officer has authority to require a Sorting Assistant, Mail Guard or Van Attendant to open his hand bag or bedding to see whether it contains any article which is not supposed to be with the official.",
        source: "Additional information — Postal Manual Vol VII, Ch. II, Rule 24",
      },
      {
        heading: "Attendance at the Record Office",
        text: "All officials must, unless exempted from Record Office attendance, attend punctually at the record or sub-record office to which they are attached during attendance hours, and sign the attendance book. Any such official failing to attend will be treated as absent without leave, unless he produces a medical certificate or obtains leave due beforehand. Sorting Assistants/Mail Guards should bring with them their metal tokens and rough notebooks. The Mail Agent/Mail Guard of a set of a section should also see that the portfolio of the set has been brought to the Record Office.",
        source: "Additional information — Postal Manual Vol VII, Ch. II, Rule 26",
      },
    ],
    officialTables: [
      {
        title: "The set's working forms — as named in Volume VII",
        columns: ["Form", "What it is", "Where the book names it"],
        rows: [
          [
            "M.S.83",
            "The daily report of the set, written from the rough notebooks and submitted through the Record Officer",
            "Ch. II, Rule 28",
          ],
          [
            "M-42",
            "The mail abstract of a transit section — two parts, 'Mails' and 'Bags'",
            "Ch. II, Rule 39",
          ],
          [
            "M-43",
            "The mail abstract of a mail office",
            "Ch. II, Rule 39",
          ],
          [
            "MS-28",
            "The Mail Peon's Book — receipt taken by the mail carrier where a mail list is used",
            "Ch. II, Rule 40(4)",
          ],
          [
            "Due Mail List",
            "Shows the stations (section) or hours (mail office) of receipt and dispatch, and when mails travel in transit bags",
            "Ch. II, Rules 21 and 40(1)",
          ],
          [
            "Guidance book",
            "100 serially numbered pages; the B Orders concerning a set are copied into it",
            "Ch. II, Rule 21; Ch. V, Rule 137",
          ],
          [
            "Order Book",
            "200 serially numbered pages; issued under Note 2 to Rule 157, Postal Manual, Volumes V and VII",
            "Ch. II, Rule 21",
          ],
        ],
        source: "Postal Manual Vol VII, Ch. II — Rules 21, 28, 39, 40",
      },
    ],
    extraRules: [
      {
        ruleNumber: "Rule 43 · Prompt entry of unusual mails in mail lists",
        ruleText:
          "43. Prompt entry of unusual mails in mail lists — (1) As soon as the mails received have been disposed of, the forward unusual bags received should be at once entered in the mail lists with which they are to be dispatched. This duty must invariably be performed before the arrival of the train at the next station in the case of a section, and before the bags are placed in the mail box in the case of a mail office; if this is done, it will be impossible for unusual mails to be left behind.\n\n(2) If a special mail list is prescribed, one should be prepared.",
        plainExplanation:
          "Enter every unusual forward bag at once — before the next station or the mail box — and an unusual mail can never be left behind.",
        source: "Additional information — Postal Manual Vol VII, Ch. II, Rule 43",
      },
      {
        ruleNumber: "Rule 33 · Attendance of set on Railway Platform",
        ruleText:
          "33. Attendance of set on Railway Platform — At all changing stations, the relieving set should be present on the platform before the arrival of the train by which it has to proceed. At all other stations where trains are made up, the set about to proceed on a trip should be present at the hour fixed by the Superintendent which will be at least half an hour before the departure of the train. Approval of the Head of the Circle must be obtained if early attendance beyond half an hour is required, as a regular measure.",
        plainExplanation:
          "Relieving set on the platform before the train arrives; elsewhere at least half an hour before departure — and anything earlier needs the Head of the Circle's approval.",
        source: "Additional information — Postal Manual Vol VII, Ch. II, Rule 33",
      },
    ],
    extraPyqs: [
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question:
          "The set about to proceed on a trip must be present at the station where trains are made up at least ______ before the departure of the train:",
        answer: "Half an hour",
        explanation:
          "Rule 33 of Postal Manual Vol VII — the hour is fixed by the Superintendent but will be at least half an hour before departure; earlier attendance beyond half an hour as a regular measure needs the Head of the Circle's approval.",
      },
      {
        year: 2019,
        examCode: "POSTMAN_MG",
        question:
          "Wilful removal of a page from the Order Book or Guidance Book supplied to a set is regarded as:",
        answer:
          "A serious offence rendering the offender liable to dismissal",
        explanation:
          "Rule 21(2) of Postal Manual Vol VII — each Order Book has 200 and each Guidance Book 100 serially numbered pages, and wilful removal of a page is a serious offence punishable up to dismissal.",
      },
    ],
  },

  // ==========================================================================
  // ch-25 — Mail Bags, Bundles, Check-Slips & the Transit Network
  // ==========================================================================
  {
    chapterId: "ch-25-mail-bags-transit-network",
    deepDiveAddendum: [
      {
        heading: "The closed bag and its family",
        text: "The unit of movement in the RMS is not the letter but the closed bag — a container locked and sealed so that its contents cannot be touched between two offices. Around the core mail bag the Manual builds a family: speed post bags for the premium stream, insured bags with their own seals, parcel bags where parcels travel loose, registered packet bags for small registered packets, account bags carrying office accounts and cash, airmail bags marked for flight connections, and the transit bag — a closed bag holding other closed bags. Learn the family by what rides inside each member and the handling it demands, and every RMS sentence becomes readable.",
      },
      {
        heading: "Check-slips and labels — the colour code",
        text: "Every labelled bundle carries a check-slip on top, and the slip's colour is a working signal. Pink marks ordinary paid and unpaid bundles — the routine stream. White marks ordinary sorting bundles moving inside the office's own sorting work. Blue, printed with the words 'Air Mail', marks foreign air mail bundles that must not be delayed because an aircraft is waiting. The slip also names the contents and the dispatching official, which is what makes tracing possible when a bundle goes missing. For the exam, fix the triplet in order: pink for the ordinary stream, white for sorting work, blue for the flight.",
      },
      {
        heading: "The old network and the new — from the TMO to the NSH",
        text: "The classic network of the manuals is built on two poles: the Sorting Mail Office, which opens bags addressed to it and re-sorts their contents, and the Transit Mail Office, which only forwards closed bags along the line. The modern network adds a further layer: National Sorting Hubs (NSH) — the high-volume sorting centres of the major cities — along with Computerised Registration Sorting Centres (CRC) and Automatic Mail Processing Centres (AMPC) that sort barcoded articles by machine. The principles did not change with the technology: open only what is addressed to you, seal everything you dispatch, and record every exchange.",
      },
      {
        heading: "Empty bags — the return journey",
        text: "A bag's job does not end when it is opened. Emptied bags accumulate at every office on the line, and the Department cannot afford to let them pile up at the far end. After each trip the empty bags remaining from previous trips are therefore returned through the Record Office to the UBO/DBO — the officers handling unserviceable and durable bags — so that sound bags re-enter circulation and damaged ones are condemned. The Record Office keeps the ledger of this circulation just as it keeps the work-papers of the sections: supply before the trip, accounting after it.",
      },
    ],
    officialExtracts: [
      {
        heading: "Transit sections",
        text: "Transit sections are the travelling arms of the service — sets of Sorting Assistants and Mail Guards who work mail on trains between fixed stations, as against the stationary Mail Offices.",
        source: "Postal Manual Vol V, Rule 14",
      },
      {
        heading: "Set, trip and station",
        text: "A set of a section is the staff detail working a trip; a trip is one journey of that set; and a station is a place where sorting of articles is done.",
        source: "Postal Manual Vol V, Rules 21-A to 23",
      },
      {
        heading: "The transit office and forward bags",
        text: "Any post office situated on a line of through mail communication which receives and sorts bags intended for offices in advance, without opening them, is a transit office; such bags are termed forward bags.",
        source: "Postal Manual Vol V, Rule 9-A",
      },
    ],
    officialTables: [
      {
        title: "The check-slip colour code",
        columns: ["Colour", "Bundle type", "Signal to the sorter"],
        rows: [
          [
            "Pink",
            "Ordinary paid and unpaid bundles",
            "The routine stream — handle in normal course",
          ],
          [
            "White",
            "Ordinary sorting bundles",
            "Internal sorting work of the office",
          ],
          [
            "Blue ('Air Mail')",
            "Foreign air mail bundles",
            "Must not be delayed — a flight is waiting",
          ],
        ],
        source: "Postal Manual Vol V, Rule 25",
      },
    ],
    extraRules: [
      {
        ruleNumber: "Postal Manual Vol V — transit bags",
        ruleText:
          "A transit bag is a closed bag containing other closed bags, addressed to a transit office where the inner bags will be dealt with further.",
        plainExplanation:
          "Bag inside bag — the outer seal protects the inner seals on long journeys.",
        source: "Postal Manual Vol V — bag definitions",
      },
      {
        ruleNumber: "Postal Manual Vol V — airmail bundles",
        ruleText:
          "Airmail bags are marked for air conveyance, and the blue 'Air Mail' check-slip warns handlers that the bundle must not be delayed.",
        plainExplanation:
          "Blue means a flight is waiting — the colour code exists to protect the timetable.",
        source: "Postal Manual Vol V — airmail",
      },
      {
        ruleNumber: "Postal Manual Vol V — empty bag return",
        ruleText:
          "Empty bags remaining from previous trips are returned through the Record Office to the UBO/DBO so that the Department's stock of bags keeps circulating.",
        plainExplanation:
          "Bags are assets, not wrappers — empties must journey home to be used again.",
        source: "Postal Manual Vol V — empty bags",
      },
    ],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question: "A closed bag containing other closed bags is called a:",
        answer: "Transit bag",
        explanation:
          "The transit bag is addressed to a transit office, where the inner bags are opened and dealt with further.",
      },
      {
        year: 2019,
        examCode: "POSTMAN_MG",
        question: "Inside a mail bag, the registered articles travel:",
        answer: "Protected in a separate registered bag enclosed in the mail bag",
        explanation:
          "Vol V Rule 26 — the mail bag carries unregistered and registered letter mail, with the registered articles locked inside their own inner bag.",
      },
      {
        year: 2024,
        examCode: "MTS",
        question: "In RMS working, a 'trip' is:",
        answer: "One journey of a set of a section",
        explanation:
          "Vol V Rules 21-A to 23 — the set is the staff detail, the trip is its single journey, and the station is a place where sorting is done.",
      },
    ],
  },

  // ==========================================================================
  // ch-26 — Head Postman, Postman's Book, Receipts & Responsible Delivery
  // ==========================================================================
  {
    chapterId: "ch-26-head-postman-postman-book",
    deepDiveAddendum: [],
    officialExtracts: [],
    officialTables: [],
    extraRules: [],
    extraPyqs: [],
  },

  // ==========================================================================
  // ch-27 — Letter Boxes, Beats, Late Letters & the Village Postman
  // ==========================================================================
  {
    chapterId: "ch-27-letterbox-beat-village-postman",
    deepDiveAddendum: [],
    officialExtracts: [],
    officialTables: [],
    extraRules: [],
    extraPyqs: [],
  },
];
