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
    deepDiveAddendum: [
      {
        heading: "The round and the art of posting up",
        text: "A postman's efficiency is decided before he leaves the office. After counting his articles against the sorting list, he arranges them in delivery order — the exact sequence of houses on his beat — a practice called posting up. Articles for the first house sit on top and the rest follow in walking order, so that on the street he works down the pile instead of searching it. Beats themselves are engineered for this: compact, following natural street lines, and sized for four to six hours on foot or cycle. A well-posted bag and a well-drawn beat together turn three hundred houses into one smooth walk.",
      },
      {
        heading: "Delivering registered articles and money orders",
        text: "Registered articles and money orders are where delivery becomes a legal transaction. The registered article is entered in the Delivery Book with its number and addressee; it is handed over only against the addressee's signature, or a thumb impression attested by a witness for an illiterate addressee. Money orders add cash discipline: the postman receives the amount from the cashier against signature, verifies the payee's identity, counts the money in front of him, takes his signature on the acknowledgement, and hands it over. Undelivered money orders return to the office the same day with their cash — a postman never carries unaccounted money overnight.",
      },
      {
        heading: "The intimation slip — particulars that matter",
        text: "When the addressee is absent, the postman drops Form MS-3 in the letterbox, and the slip's completeness decides whether the article is ever collected. It must show the article type — registered, parcel or money order — the article number, the office where it can be collected, and the fact that it will be kept for seven days. After seven days the article is returned to the sender as 'Unclaimed'. In the exam, remember the pairing: MS-3 is the intimation, seven days is the retention, 'Unclaimed' is the return reason, and the RLO handles the journey back to the sender.",
      },
      {
        heading: "Refusing articles — the witness procedure",
        text: "Refusal is a delivery too, and it needs proof. When an addressee refuses a registered article or refuses to pay for a VPP article, the postman endorses the article 'Refused' with the date and time, obtains the signature of a witness — preferably a neighbour — and returns the article to the office the same day for return to sender. The witness is not decoration: without an attesting signature, the addressee can later deny that he ever refused, and the postman is left defending himself alone. Refused articles travel back through the Return Letter Office like unclaimed ones, but with a different reason recorded.",
      },
    ],
    officialExtracts: [
      {
        heading: "Personal delivery of registered articles",
        text: "Registered articles shall be delivered personally to the addressee against his signature in the Delivery Book. Where the addressee is illiterate, his thumb impression is obtained, attested by the signature of a witness.",
        source: "Postal Manual Vol VI Part III, Rule 75",
      },
      {
        heading: "The absent addressee",
        text: "If the addressee is absent, an intimation slip (Form MS-3) shall be dropped and the article retained at the office for 7 days. If it is not collected within that period, it is returned to the sender as 'Unclaimed'.",
        source: "Postal Manual Vol VI Part III, Rule 85",
      },
      {
        heading: "Refused articles",
        text: "Refused articles shall be endorsed 'Refused' with the date and time, attested by the signature of a witness, and returned to the office for return to the sender.",
        source: "Postal Manual Vol VI Part III, Rule 90",
      },
    ],
    officialTables: [
      {
        title: "Forms the postman carries",
        columns: ["Form", "Used for", "Key point"],
        rows: [
          [
            "MS-7",
            "Delivery Book for registered articles",
            "Addressee's signature, or thumb impression with a witness",
          ],
          [
            "MS-7A",
            "Delivery Book for insured articles",
            "Signature plus witness",
          ],
          [
            "MS-3",
            "Intimation to an absent addressee",
            "Article kept 7 days, then returned as 'Unclaimed'",
          ],
        ],
        source: "Postal Manual Vol VI Part III, Rules 75-90",
      },
    ],
    extraRules: [
      {
        ruleNumber: "Postal Manual Vol VI Part III — parcel delivery",
        ruleText:
          "Parcels are delivered either at the parcel counter or by the parcel postman at the door for an additional fee; parcels above 10 kg require special handling.",
        plainExplanation:
          "Small parcels can go to the counter; heavy ones need a handcart or help — the office plans for both.",
        source: "Postal Manual Vol VI Part III — parcel delivery",
      },
      {
        ruleNumber: "Postal Manual Vol VI Part III — collection on the round",
        ruleText:
          "On his round the postman clears outbound mail from the street letter boxes on his beat and carries it back to the office for sorting and dispatch.",
        plainExplanation:
          "The postman is a two-way channel — he delivers down the beat and collects up it.",
        source: "Postal Manual Vol VI Part III — postman's round",
      },
      {
        ruleNumber: "Postal Manual Vol VI Part III — postman's conduct",
        ruleText:
          "The postman must be polite and courteous, must not demand or accept tips, must not disclose the contents of articles, and must not delay or withhold delivery.",
        plainExplanation:
          "Courtesy and secrecy are conditions of the job, not courtesies — breaking them is a service offence.",
        source: "Postal Manual Vol VI Part III — code of conduct",
      },
    ],
    extraPyqs: [
      {
        year: 2021,
        examCode: "POSTMAN_MG",
        question:
          "Delivery of a registered article to an illiterate addressee is complete when:",
        answer:
          "His thumb impression is attested by a witness's signature in the delivery book",
        explanation:
          "Rule 75 of Vol VI Part III — the proof of delivery never disappears; the witness substitutes for the addressee's signature.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question:
          "An intimation (MS-3) having been dropped, an unclaimed registered article is kept at the office for:",
        answer:
          "7 days, after which it is returned to the sender as 'Unclaimed'",
        explanation:
          "Rule 85 of Vol VI Part III fixes the seven-day retention; the return journey is made through the RLO.",
      },
      {
        year: 2022,
        examCode: "POSTMAN_MG",
        question: "A parcel weighing more than 10 kg is delivered:",
        answer: "With special handling — the postman may use a handcart or take help",
        explanation:
          "Parcels go to the counter or the door; heavy parcels above 10 kg need special handling arrangements.",
      },
    ],
  },

  // ==========================================================================
  // ch-24 — Mail Guard Responsibilities
  // ==========================================================================
  {
    chapterId: "ch-24-mail-guard-responsibilities",
    deepDiveAddendum: [
      {
        heading: "The mail guard's manifest — MS-1 on the move",
        text: "Before the train moves, the paperwork must be complete. The dispatching officer makes over the night's bags to the Mail Guard against the Delivery List, Form MS-1, which enumerates every bag by number, label and destination. The Mail Guard counts the bags, examines each seal, and only then signs — his signature is the moment custody passes. The same list travels with him: at every wayside exchange he endorses it, and at the destination station the receiving officer signs it again. Between the two signatures, every bag in the van is legally his, and the MS-1 is the map of that responsibility.",
      },
      {
        heading: "Custody during the run",
        text: "Once the van door locks, the Mail Guard is a treasury on wheels. The van is locked with his personal lock and the key never leaves him; no unauthorised person may enter, and through bags — those addressed to offices beyond the route — stay untouched on the rack. He guards the mail against theft, tampering, rain and dust, stacks the bags so labels stay readable and damage stays away, and allows no flame in or near the van. If anything goes wrong — delay, cancellation, theft — his first duties are the same: protect the mail, inform the nearest station master, and report to the RMS office.",
      },
      {
        heading: "Exchanges at wayside stations",
        text: "A wayside exchange is a drill performed against the clock. The train halts for two to five minutes; the Mail Guard opens the van, receives the local agent's bags after counting them and examining their seals, hands over the bags addressed to that station against the agent's signature, enters every movement in his MG-1 journal, and re-locks the van before the train moves. Nothing may be left undone, because an unrecorded bag becomes an untraceable bag. In computerised divisions the same drill runs on the e-MGJ tablet: each bag's barcode is scanned at receipt and at handover, and the chain of custody writes itself.",
      },
    ],
    officialExtracts: [
      {
        heading: "Receipts at every interchange",
        text: "Receipts must be taken in hand-to-hand exchange at every interchange of mail. The receiving officer's signature on the Delivery List is the legal proof that custody of the bags has passed.",
        source: "Postal Manual Vol VII, Rule 11",
      },
      {
        heading: "The Mail Guard's Journal",
        text: "The Mail Guard's Journal (Form MG-1) is a permanent record. It shows, for every bag in custody, the bag number and label particulars, where it was received, where it was exchanged or delivered, and the signature of the receiving officer at each exchange; it is preserved for audit by the Divisional Office.",
        source: "Postal Manual Vol VII, Rule 17",
      },
      {
        heading: "Exchange at wayside stations",
        text: "At each interchange station the Mail Guard opens the van, receives bags from the local post office agent after verifying their count and seals, hands over the bags addressed to that station against signature, records the exchange in his journal, and re-locks the van.",
        source: "Postal Manual Vol VII — transit section working",
      },
    ],
    officialTables: [
      {
        title: "The mail guard's records",
        columns: ["Record", "What it captures", "When it is used"],
        rows: [
          [
            "Delivery List (MS-1)",
            "Every bag made over — by number, label and destination",
            "At receipt, at each exchange, at final handover",
          ],
          [
            "Mail Guard's Journal (MG-1)",
            "Chronological record of all bags in custody",
            "Throughout the trip; submitted for audit after",
          ],
          [
            "e-MGJ",
            "The same journal, electronic, with barcode scans",
            "In computerised divisions",
          ],
        ],
        source: "Postal Manual Vol VII — transit sections",
      },
      {
        title: "Emergencies on the run",
        columns: ["Situation", "The Mail Guard's duty"],
        rows: [
          [
            "Train delayed",
            "Intimate the destination office through the nearest station master",
          ],
          [
            "Train cancelled",
            "Arrange alternative transport for the mail and intimate all concerned offices",
          ],
          [
            "Theft or tampering",
            "Report immediately to the nearest station master and the RMS office, and lodge an FIR",
          ],
        ],
        source: "Postal Manual Vol VII, Rule 7",
      },
    ],
    extraRules: [
      {
        ruleNumber: "Postal Manual Vol VII — custody of the postal van",
        ruleText:
          "The postal van is locked with the Mail Guard's personal lock and the key remains with him; no unauthorised person may enter the van.",
        plainExplanation:
          "One lock, one key, one custodian — that is what makes responsibility for the mail traceable.",
        source: "Postal Manual Vol VII — transit sections",
      },
      {
        ruleNumber: "Postal Manual Vol VII — running allowance",
        ruleText:
          "Mail Guards receive a running allowance based on the distance travelled, in addition to basic pay.",
        plainExplanation:
          "The job is measured in kilometres and unusual hours; the allowance pays for both.",
        source: "Postal Manual Vol VII — running allowance",
      },
      {
        ruleNumber: "Postal Manual Vol VII — through bags",
        ruleText:
          "Bags addressed to offices beyond the route travel as through bags: they are not exchanged at intermediate stations and remain in the van.",
        plainExplanation:
          "Through bag = no wayside exchange; it rides sealed from origin to destination.",
        source: "Postal Manual Vol VII — transit sections",
      },
    ],
    extraPyqs: [
      {
        year: 2021,
        examCode: "POSTMAN_MG",
        question: "The postal van of a train carrying mail is locked:",
        answer: "With the Mail Guard's personal lock, and the key stays with him",
        explanation:
          "One lock and one key make the Mail Guard the sole custodian of the van between exchanges.",
      },
      {
        year: 2023,
        examCode: "MTS",
        question: "After each trip, the Mail Guard's Journal is:",
        answer:
          "Submitted to the dispatching office and audited monthly by the Divisional Office",
        explanation:
          "Vol VII Rule 17 — the journal is a permanent record and the primary evidence in any inquiry into loss of mail.",
      },
      {
        year: 2019,
        examCode: "POSTMAN_MG",
        question: "A 'through bag' is one which:",
        answer:
          "Travels from the originating RMS to the destination RMS without exchange at intermediate stations",
        explanation:
          "Through bags stay in the van at wayside stations; only bags addressed to those stations are exchanged.",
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
    deepDiveAddendum: [
      {
        heading: "Inside the Postman's Book",
        text: "Before a postman steps out, his day is written down. The Postman's Book records every registered article, insured article and e-Money Order issued to him, together with the amounts to be recovered on each — postage due, customs charges, money order values. The Head Postman enters the registered numbers and both officials initial the entries, so the book is agreed evidence, not private memory. On the round it is the postman's working ledger: receipts are taken as articles are delivered, and undelivered ones come back with their reasons. At day end the Head Postman tallies the book against the cash remittance and the receipts, and only then does the round close.",
      },
      {
        heading: "Receipts — the signatures that defend the postman",
        text: "Every delivery of consequence ends in ink. Receipts are taken for articles issued for delivery; a separate book of receipts is kept for intimations and notices delivered; and for every registered article the addressee signs the receipt and the acknowledgement before the article leaves the postman's hand. Where the addressee cannot sign, the proof does not disappear — a witness signs on his behalf. The reasoning runs through the whole chapter: the postman is responsible for correct delivery, and the delivery book signatures are his legal defence. A postman who delivers without proof is convicting himself in advance of any complaint.",
      },
      {
        heading: "The Head Postman's supervision",
        text: "The Head Postman is the quality-control layer of delivery. He distributes the work among the postmen, so that beats are covered and no round is left unbalanced; he checks that each man leaves the office with his book correctly written up; and he receives the returning round — tallying entries, cash and receipts, and noting discrepancies at once. Damage spotted at the issue counter is the office's problem; damage first noticed at the doorstep is the postman's — which is why the Head Postman watches the counter check as closely as the day-end tally. Underneath the supervision sits accountability: Rule 105 fixes responsibility on the postman, and Rules 109-110 punish detaining articles and neglect of duty.",
      },
    ],
    officialExtracts: [
      {
        heading: "Knowledge of postal business",
        text: "Every postman is required to possess a sound knowledge of postal business.",
        source: "Postal Manual Vol VI Part III, Rule 87",
      },
      {
        heading: "Losses and undelivered articles",
        text: "Any loss of an article or of money entrusted to a postman must be reported immediately, and undelivered articles must be returned to the office the same day with the reasons for non-delivery recorded.",
        source: "Postal Manual Vol VI Part III, Rules 106-107",
      },
      {
        heading: "Receipts for intimations and notices",
        text: "A separate book of receipts is maintained for intimations and notices delivered by postmen.",
        source: "Postal Manual Vol VI Part III, Rule 93",
      },
    ],
    officialTables: [
      {
        title: "The postman's books and receipts",
        columns: ["Record", "What it captures", "Rule"],
        rows: [
          [
            "Postman's Book",
            "Registered, insured and e-MO articles issued, with amounts to recover",
            "Rule 89",
          ],
          [
            "Receipts for articles",
            "Signature when articles are issued for delivery",
            "Rule 92",
          ],
          [
            "Receipts for intimations and notices",
            "A separate book for notices delivered",
            "Rule 93",
          ],
          [
            "Receipt and acknowledgement",
            "The addressee's signature for every registered article",
            "Rule 96",
          ],
        ],
        source: "Postal Manual Vol VI Part III, Rules 89-96",
      },
      {
        title: "Rules 105 to 110 — the accountability ladder",
        columns: ["Rule", "What it fixes"],
        rows: [
          [
            "Rule 105",
            "The postman is responsible for correct delivery of articles and correct payment of e-Money Orders",
          ],
          [
            "Rule 106",
            "Losses must be reported immediately",
          ],
          [
            "Rule 107",
            "Undelivered articles return the same day, with reasons",
          ],
          [
            "Rule 109",
            "Penalty for detaining articles",
          ],
          [
            "Rule 110",
            "Penalty for neglect of duty",
          ],
        ],
        source: "Postal Manual Vol VI Part III, Rules 105-110",
      },
    ],
    extraRules: [
      {
        ruleNumber: "PM Vol VI Part III, Rule 96",
        ruleText:
          "The addressee's signature on the receipt and acknowledgement is obtained for every registered article before it is handed over.",
        plainExplanation:
          "No signature, no article — the receipt is the postman's proof and the Department's evidence.",
        source: "Postal Manual Vol VI Part III, Rule 96",
      },
      {
        ruleNumber: "PM Vol VI Part III, Rule 95",
        ruleText:
          "Postage or other charges due on an article are realised before delivery — the money is collected and the postage stamp pasted before the article is released.",
        plainExplanation:
          "Collect first, deliver second; the same order protects the postman and the Department.",
        source: "Postal Manual Vol VI Part III, Rule 95",
      },
      {
        ruleNumber: "PM Vol VI Part III, Rule 99",
        ruleText: "Insured articles addressed to minors are delivered only to the guardian.",
        plainExplanation:
          "A minor cannot give a valid discharge for valuables — the guardian signs instead.",
        source: "Postal Manual Vol VI Part III, Rule 99",
      },
    ],
    extraPyqs: [
      {
        year: 2021,
        examCode: "POSTMAN_MG",
        question: "Under Rule 86, the Head Postman is responsible for:",
        answer:
          "Proper distribution of work among postmen and checking that each leaves with his book correctly written up",
        explanation:
          "Supervision begins before the round — the Head Postman initials the Postman's Book entries with the postman at issue.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question: "Electronic proof of delivery under Rule 111 is captured through:",
        answer:
          "The Postman Mobile Application, recording the addressee's image and GPS location",
        explanation:
          "The PMA digitises the same chain of proof — what was issued, to whom delivered, when and where.",
      },
      {
        year: 2023,
        examCode: "POSTMAN_MG",
        question: "A postman finds Rs 42 postage due on a parcel. He must:",
        answer:
          "Realise the money and paste the postage stamp before delivering the parcel",
        explanation:
          "Rule 95 read with PO Guide Clause 48 — no article on which money is due may be delivered without immediate payment.",
      },
    ],
  },

  // ==========================================================================
  // ch-27 — Letter Boxes, Beats, Late Letters & the Village Postman
  // ==========================================================================
  {
    chapterId: "ch-27-letterbox-beat-village-postman",
    deepDiveAddendum: [
      {
        heading: "Letter box clearance — a timetable, not a habit",
        text: "Every letter box, from the wall box in the office to the iron box at the bus stand, is cleared on a printed timetable. The attendant opens the box at the prescribed hours, keeps the box and its surroundings clean, and must see that no mail remains after the last clearance of the day. Outside boxes are cleared by attendants who record each clearance, so that a missed box is detectable. Every box opens with one key pattern held under strict custody, which keeps responsibility for any box's contents unambiguous. The public trusts the timings shown on the box; the Department runs on keeping that trust exact.",
      },
      {
        heading: "Late, too late — and the notice on the box",
        text: "The last hour before a despatch has its own vocabulary. A late letter is posted after the hour fixed for closing the despatch but before the despatch actually leaves; Rule 56-A requires it to be separately stamped and attached to the correct despatch, so a letter that misses the six o'clock bag may still catch the six-fifteen van. A too-late letter is one presented after the last opportunity for inclusion has passed; it is accepted, but waits for the next despatch. The letter box itself carries the boundary: the clearance hours shown on it tell the public exactly when ordinary postings become late, and when they become too late.",
      },
      {
        heading: "Facing and the shape of a good beat",
        text: "Two mechanical operations decide whether delivery flows or jams. Facing turns every article address-side-up with all addresses lying the same way, so a sorter reads a whole tray at a glance instead of flipping envelopes. Beat-wise sorting then gives each postman only his own area's articles. The beats themselves are drawn to be compact and connected, following natural street lines, starting and ending at sensible points, and never overlapping — an overlap means either double delivery or double confusion. The same word 'beat' means something different in the RMS, where it is the stretch of a railway or steamer line a section works; the exam loves this exact distinction.",
      },
      {
        heading: "The village postman — the government on two wheels",
        text: "In much of rural India the postman — today very often the Gramin Dak Sevak — is the only government officer a villager sees all week. Along a beat that may cross several hamlets he collects and delivers mail, sells postage stamps and postal stationery, accepts savings bank deposits and withdrawals, distributes small savings forms, books money orders, and disburses pensions and DBT payments. For many villagers he is, in practical terms, their bank branch and information desk. That is why the PO Guide lists 'facilities provided by postmen in rural areas' as a syllabus topic in its own right: the village postman is a counter, a bank and a post office moving on two wheels.",
      },
    ],
    officialExtracts: [
      {
        heading: "Letter-box attendants may carry mails",
        text: "Letter-box attendants may be employed to carry mails between the office and the letter boxes, or between one office and another, when required.",
        source: "Postal Manual Vol VI Part III, Rule 118",
      },
      {
        heading: "Late letters",
        text: "Late letters — those posted after the hour fixed for the closing of a despatch but before the despatch leaves — are separately stamped and attached to the correct despatch.",
        source: "Postal Manual Vol V, Rule 56-A",
      },
      {
        heading: "Mis-sent and mis-directed articles",
        text: "Mis-sent and mis-directed articles must be re-labelled and returned to the correct stream of mail the same day.",
        source: "Postal Manual Vol V, Rule 57",
      },
    ],
    officialTables: [
      {
        title: "The village postman's kit of facilities",
        columns: ["Facility", "What he does on the beat"],
        rows: [
          [
            "Mail",
            "Collects from village letter boxes and delivers to every hamlet on the beat",
          ],
          [
            "Savings",
            "Accepts deposits and withdrawals, distributes small savings forms",
          ],
          [
            "Pension and DBT",
            "Disburses payments to villagers along the route",
          ],
          [
            "Money orders",
            "Books new money orders and pays incoming ones",
          ],
          [
            "Stamps and stationery",
            "Sells postage stamps and postal forms",
          ],
        ],
        source: "Post Office Guide Part I — facilities provided by postmen in rural areas",
      },
    ],
    extraRules: [
      {
        ruleNumber: "Postal Manual Vol V, Rule 56-A",
        ruleText:
          "Late letters are separately stamped and attached to the correct despatch, so that a letter missing one bag may still catch the connecting one.",
        plainExplanation:
          "Late does not mean lost — the separate stamping routes it to the fastest despatch still open.",
        source: "Postal Manual Vol V, Rule 56-A",
      },
      {
        ruleNumber: "Postal Manual Vol VI Part III, Rule 118",
        ruleText:
          "Letter-box attendants may be employed to carry mails between the office and the letter boxes, or between one office and another, when required.",
        plainExplanation:
          "The attendant who knows the boxes is the natural carrier for the short hauls between them and the office.",
        source: "Postal Manual Vol VI Part III, Rule 118",
      },
      {
        ruleNumber: "Postal Manual Vol VI Part III — letter-box keys",
        ruleText:
          "Every letter box opens with one key pattern, held under strict custody, so that responsibility for a box's contents is never ambiguous.",
        plainExplanation:
          "One key, one custodian — that is why a box's contents can always be traced to a named official.",
        source: "Postal Manual Vol VI Part III — custody of keys",
      },
    ],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question:
          "Letters posted after the last opportunity for inclusion in a despatch has passed are:",
        answer: "Too-late letters; they are sent in the next despatch",
        explanation:
          "Late letters (posted after the closing hour but before the despatch leaves) are stamped and attached to the despatch under Rule 56-A; too-late letters wait for the next.",
      },
      {
        year: 2019,
        examCode: "POSTMAN_MG",
        question: "Under Rule 117, outside letter boxes are cleared and:",
        answer: "A record of each clearance is maintained",
        explanation:
          "Street-corner boxes are cleared by letter-box attendants on a timetable, and every clearance is written down.",
      },
      {
        year: 2022,
        examCode: "POSTMAN_MG",
        question: "Besides mail, the village postman disburses along his beat:",
        answer: "Pensions and DBT payments, along with savings and money order work",
        explanation:
          "The village postman combines mail duties with agency work — savings bank transactions, small savings forms, money orders and pension disbursement.",
      },
    ],
  },
];
