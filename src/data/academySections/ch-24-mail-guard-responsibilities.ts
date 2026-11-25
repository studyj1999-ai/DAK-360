/**
 * DAK 360 — Chapter 24 — Mail Guard Responsibilities
 * (Postal Manual Vol VII — the Paper II block for Postman / Mail Guard)
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium v2 chapter file, written to the PLAYBOOK standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the source's own logic — the syllabus's twelve topics in
 *      the Manual's own clause order: the set's kit (Rules 20-24), the daily
 *      report (Rules 26-29), the mail abstract (Rules 39, 46), the trip
 *      rules (Rules 31-45), the Mail Guard's charge and final duties
 *      (Ch. IV, Rules 105, 115) and the A & B orders (Ch. V, Rules 137, 142).
 *   2. Study-pack and enrichment material (the books of Rule 21, hand-bags
 *      of Rule 24, attendance of Rule 26, Rules 33, 43, 34, 36, 37, both
 *      case studies, every exam trap and rapid-fire line) is WOVEN into the
 *      exact concept it belongs to — nothing sits in a separate section.
 *   3. Chapter 21 owns the RMS family of units, Chapter 22 the sorting bench
 *      and dispatch routine, Chapter 23 the postman — no fact is retold here.
 *
 * Facts policy: every rule number, form number and figure below is printed
 * in Postal Manual Vol VII, the chapter's study pack or its enrichment.
 * No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "This chapter is the Postal Manual Volume VII block of the Paper II syllabus — the very book the exam names for the Postman and Mail Guard posts. Its twelve topics run from the stamps and seals of a set, through the portfolio, the stationery, the daily report and the mail abstract, to the exchange of mails, the Cage T.B., the disposal and closing of transit bags, the Mail Guard's duties, his final duties and the A and B orders — read here as one working day of a transit section.",
  why: "The syllabus names Volume VII itself, and the examiner quotes its rules word for word: the form numbers, the custody rules and the order of exchange are lifted straight from the printed page into one-mark questions, year after year.",
  example: "A transit section's evening trip: the Mail Guard signs in at the Record Office with his metal token and rough notebook, receives the trip's work-papers and the empty bags, checks the van's fittings and lamps before boarding, takes delivery of the mails at every exchange before giving out his own, opens the transit bags addressed to his set himself, closes the next transit bag under his own eye, balances the mail abstract before the terminal station — and ends the day by making the mails over to the relieving set with the sectional mail list.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — syllabus topics (a)-(c): the set's kit
  // ==========================================================================
  {
    heading: "Stamps, Seals, Portfolio and Stationery",
    source: "Syllabus topics (a)-(c) · Postal Manual Vol VII, Ch. II, Rules 20-24",
    blocks: [
      {
        kind: "para",
        text: "Before a set leaves the Record Office it draws its kit — and Volume VII defines that kit down to the last matchbox, fixing not only what the set carries but who keeps each item and how it is locked. The three opening syllabus topics (stamps and seals, the portfolio, stationery) are that kit, and one printed Note governs them all.",
      },
      {
        kind: "quote",
        label: "The Note below the Chapter II heading — the master key to every rule",
        text: "N.B.: The rules in this chapter, except where they are obviously inapplicable, or where there is something repugnant in the subject or context, apply alike to transit sections and mail offices (sorting and transit); and wherever the Head Sorting Assistant is mentioned, the official in charge of a set is meant, whether a Head Sorting Assistant, Mail Agent or Mail Guard. The duties connected with receipt and dispatch of mails and closing of transit bags will be performed by the Mail Sorting Assistant in the case of sets in charge of a selection grade Head Sorting Assistant.",
        decode: "This is why a Mail Guard is examined on rules that seem to address someone else: in Chapter II, 'Head Sorting Assistant' always means the official in charge of the set — Head Sorting Assistant, Mail Agent or Mail Guard alike. Learn the second sentence too: in sets under a selection grade Head Sorting Assistant, it is the Mail Sorting Assistant who performs receipt, dispatch and the closing of transit bags.",
        source: "Postal Manual Vol VII, Ch. II — Note below the chapter heading",
      },
      {
        kind: "concept",
        title: "Stamps and seals — the four of every set (Rule 20)",
        lead: "Date stamp, name stamp, date-seal and the 'Detained Late Fee Not Paid' stamp",
        body: [
          "Every set is supplied with four stamps and seals: a date stamp, a name stamp, a date-seal and a 'Detained Late Fee Not Paid' stamp — the last also going to mail offices and sections which deal with letter box clearance. With each date-stamp and seal is supplied a type-box, on the lid of which is painted the designation of the section or office and the number of the set; the type not in use and the name stamps are kept in the Record Office, except in offices and sections exempt from Record Office attendance.",
          "The Note to the rule adds special date seals for the registration and parcel departments when separate Registration and Parcel Sorting Assistants are posted, and for the mail departments of a Sorting Mail Office where the exchange of mails is performed by an official other than the Head Sorting Assistant.",
        ],
        points: [
          "The four — date stamp, name stamp, date-seal, 'Detained Late Fee Not Paid' stamp",
          "Type-box lid — painted with the section's designation and the set's number",
          "Type not in use and name stamps — kept in the Record Office",
          "'Detained Late Fee Not Paid' — also for offices and sections clearing letter boxes",
        ],
        source: "Postal Manual Vol VII, Ch. II, Rule 20",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "Rule 20(2) — the insurance seal never leaves the HSA",
        text: "Each set of a Sorting Mail Office is further supplied with an insurance seal, enclosed in a box provided with a lock and key. The insurance seal must always remain in the possession of the Head Sorting Assistant who will be held responsible for its safe custody.",
        decode: "Four stamps and seals for every set — but only the insurance seal has a rule of custody written around it: a locked box, always with the Head Sorting Assistant (remember the chapter Note: whoever commands the set), and personal responsibility for its safe custody. The examiner asks exactly that.",
        source: "Postal Manual Vol VII, Ch. II, Rule 20(2)",
      },
      {
        kind: "table",
        title: "The stamps and seals of a set",
        columns: ["Item", "Who keeps it", "The rule"],
        rows: [
          ["Date stamp, name stamp, date-seal", "The set; type not in use and name stamps in the Record Office", "Rule 20(1), (3)"],
          ["'Detained Late Fee Not Paid' stamp", "Every set; also offices and sections dealing with letter box clearance", "Rule 20(1), Note"],
          ["Insurance seal", "Always in the possession of the HSA, in a box with a lock and key", "Rule 20(2)"],
          ["Special date seals", "Registration, parcel and mail departments, when separately staffed", "Rule 20, Note"],
        ],
        note: "Four stamps and seals for every set; the insurance seal is the only one with a personal-custody rule written around it.",
        source: "Postal Manual Vol VII, Ch. II, Rule 20",
      },
      {
        kind: "concept",
        title: "The portfolio — the set's locked toolbox (Rule 22)",
        lead: "Two kits, two containers: the portfolio for the working kit, the sealed bag for the sweep-and-seal kit",
        body: [
          "Each set of a section is supplied with a portfolio, provided with a lock and key and bearing the designation of the section and the number of the set painted on it. Inside the portfolio travel the working kit — the bundles of work papers, the stamps and seals, the writing materials, the First Aid Box, the Due Mail Lists, the error book and the Order Book among them. A second container, the sealed bag, carries the sweep-and-seal stock: the sweeping brush, the labels for bags, the jute and ball twine, the seal holders and wooden blocks, the sealing wax and the stamp brush.",
          "Both containers travel everywhere with the set: the portfolio, the sack bag containing empty bags, and the sealed bag are dispatched to and received from the mail, record or Post Offices by the set with a remark on the mail list — and these entries are never included in the total struck at the foot of the mail list.",
        ],
        points: [
          "Portfolio — locked, painted with the section's designation and the set's number",
          "Portfolio kit — work papers, stamps and seals, books, writing materials",
          "Sealed bag kit — brush, labels, twine, seal holders, blocks, wax",
          "Both move with a remark on the mail list — outside the mail list total",
        ],
        source: "Postal Manual Vol VII, Ch. II, Rule 22(1), (2), (4), (5)",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "Rule 22(3) — the portfolio is a personal trust",
        text: "The portfolio will always remain in the personal custody of the Head Sorting Assistant/Mail Guard who will be responsible for its safety, and to enable him to do so, the means for locking up or securing the portfolio will be provided both at headquarters and outstation.",
        decode: "The rule names the custodian twice over — Head Sorting Assistant OR Mail Guard, remember, whoever commands the set — and obliges the Department to give him somewhere to lock it, at both ends of the run. Custody travels with the person, not with the office.",
        source: "Postal Manual Vol VII, Ch. II, Rule 22(3)",
      },
      {
        kind: "table",
        title: "The two kits of Rule 22 — what travels where",
        columns: ["Carried in the portfolio", "Carried in the sealed bag"],
        rows: [
          ["Acme covers; bundles of work papers; stamps and seals", "Sweeping brush; labels for bags"],
          ["Writing materials; ink pad with tin case; rubber stamping pad", "Late fee notice board; jute twine; ball twine"],
          ["Parrot-billed scissors; pen knife; poker; type tweezer; brass files", "The seal holders and wooden blocks; sealing wax"],
          ["First Aid Box; box of 'safety' matches; duster; carbolic soap", "Stamp brush; covers, etc."],
          ["Due Mail Lists; memo of distribution of work; error book", "(The sealed bag travels with the set, outside the portfolio)"],
          ["Order Book; book of service message forms; Telegraph Message Code; wax heater", "(Both move by the set with a remark on the mail list, outside the total)"],
        ],
        note: "Two lists, one rule: the portfolio is the locked working kit in the personal custody of the HSA/Mail Guard; the sealed bag carries the sweep-and-seal kit. Type boxes and type stamps travel in the portfolio only of sections exempt from Record Office attendance.",
        source: "Postal Manual Vol VII, Ch. II, Rule 22(2), (4)",
      },
      {
        kind: "list",
        title: "Books supplied to each set (Rule 21)",
        items: [
          "Sorting list — supplied to Sorting Mail Offices",
          "Guidance book — not supplied to transit mail offices and sections",
          "Book of service message forms",
          "Order Book — issued under Note 2 to Rule 157, Postal Manual, Volumes V and VII",
          "A copy of the 'Telegraphic Message Code'",
          "Post Office Guide Volumes I and II — not supplied to sections",
          "Post Office Guide Volume III — the list of Post Offices",
          "Classified List of Post Offices and RMS offices and sections",
          "Due Mail List — contains the sorting list also",
          "PIN Code Directory — not supplied to transit mail offices and sections",
          "MMS schedules / Air schedules — not supplied to transit sections",
        ],
      },
      {
        kind: "concept",
        title: "Stationery — a day's stock at a time (Rule 23)",
        lead: "The day's requirements given out, the balance locked and sealed",
        body: [
          "The stationery rate list issued by the Superintendent shows the quantity of every article of stationery to be supplied to each set of every section and mail office in the Division. The Head Sorting Assistant of a mail office gives out, at the commencement of each day's work, only a stock sufficient for the day's requirements; the remainder is kept under lock and key.",
          "The Head Sorting Assistant of each set attached to a Record Office draws a month's supply from the Record Officer on the 1st of every month, giving a receipt in the stationery register. After he has given out the articles required for one trip, the spare bag holding the balance is closed and sealed with the date seal of the set and deposited with the Record Officer, under lock and key, in the box provided; at the end of the month the unconsumed articles are detailed and deposited.",
        ],
        points: [
          "Day's stock out at the start of the day — the rest under lock and key",
          "Month's supply drawn on the 1st, against a receipt in the stationery register",
          "Balance kept in a spare bag, sealed with the set's date seal",
          "Month's end — unconsumed articles detailed and deposited",
        ],
        source: "Postal Manual Vol VII, Ch. II, Rule 23",
        origin: "manual",
      },
      {
        kind: "definition",
        term: "Hand bag",
        text: "Supplied to each Sorting Assistant, each Mail Guard and each Van Attendant of a section, for personal luggage. With a roll of bedding not exceeding 1 metre by 1.2 metre in girth, it makes up the only personal property that may be taken into the mail van — and any Inspecting Officer may require the official to open the hand bag or the bedding, to see that it contains nothing that should not be there.",
        source: "Postal Manual Vol VII, Ch. II, Rule 24",
      },
      { kind: "stats" },
      {
        kind: "callout",
        tone: "exam",
        title: "The kit's printed numbers — and the seal the examiner swaps",
        text: "Each Order Book has 200, and each Guidance Book 100, serially numbered pages — and the wilful removal of a page is a serious offence rendering the offender liable to dismissal. Then read the seal on the stationery spare bag carefully: the month's balance is closed and sealed with the set's DATE seal — not the insurance seal, not the name stamp. That swap is a manufactured distractor.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — syllabus topic (d): the daily report
  // ==========================================================================
  {
    heading: "The Daily Report",
    source: "Syllabus topic (d) · Postal Manual Vol VII, Ch. II, Rules 26-29",
    blocks: [
      {
        kind: "para",
        text: "The set's working day opens at the Record Office, lives in the rough notebook, and closes as a report. Rule 26 fixes the attendance, Rule 28 the report itself — form M.S.83 — and Rule 29 the catalogue of irregularities that must reach it. Master these three rules together and half the chapter's one-mark questions are already answered.",
      },
      {
        kind: "concept",
        title: "Attendance at the Record Office (Rule 26)",
        lead: "Where the working day begins — token, notebook and portfolio",
        body: [
          "All officials must, unless exempted from Record Office attendance, attend punctually at the record or sub-record office to which they are attached during attendance hours, and sign the attendance book. An official who fails to attend is treated as absent without leave, unless he produces a medical certificate or has obtained leave due beforehand.",
          "Sorting Assistants and Mail Guards bring with them their metal tokens and rough notebooks; the Mail Agent or Mail Guard of a set also sees that the portfolio of the set has been brought to the Record Office.",
        ],
        points: [
          "Sign the attendance book during attendance hours",
          "Bring the metal token and the rough notebook",
          "Mail Guard of the set — sees the portfolio brought too",
          "Failure to attend — absent without leave, unless certified or leave sanctioned",
        ],
        source: "Postal Manual Vol VII, Ch. II, Rule 26",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "Rule 28 — the daily report is M.S.83",
        text: "The Head Sorting Assistant is required to submit to the Superintendent (or the Superintendent (Sorting) as the case may be) through the Record Officer, a daily report in which the irregularities observed by him, or reported to him by the other Sorting Assistants of the set must be brought to notice. The daily report should be written by the Head Sorting Assistant from the rough notebooks of the set.",
        decode: "Three facts carry the marks: the form (M.S.83), the route (through the Record Officer to the Superintendent), and the source (the rough notebooks of the set — the report is compiled, never composed from memory). Even the Supervisor of a Speed Post Centre uses the same form M.S.83 for his daily report.",
        source: "Postal Manual Vol VII, Ch. II, Rule 28",
      },
      {
        kind: "concept",
        title: "How the report is written and routed (Rule 28)",
        lead: "One consecutive series, the office at fault named first, telegrams copied in or attached",
        body: [
          "The entries in the daily report are numbered in one consecutive series, and each entry is neatly copied into a form of extract report bearing the same number. In every entry the Head Sorting Assistant writes, in the appropriate column, first the name of the office or section of the official at fault or otherwise concerned, and then a brief statement of the occurrence — worded as concisely as possible, but furnishing all necessary particulars.",
          "Every telegraph or fax dispatched by the set is copied into the report, with the time of dispatch, its class and the name of the station from which it was sent — the particulars taken from the copy of the message left in the book of service messages. Telegrams or faxes received by the set are attached in original, the action taken on them being stated; where the Head Sorting Assistant is empowered to apply for extra train accommodation, a carbon copy of his requisition travels with the report.",
          "In mail offices where LSG Supervisors have been sanctioned, each submits a daily note which the Head Sorting Assistant forwards to the Divisional Office through the Record Officer along with his own report; the Supervisor of a Speed Post Centre uses the same format M.S.83 for his daily report to the Manager, Speed Post.",
        ],
        points: [
          "Entries numbered in one consecutive series — extract reports bear the same numbers",
          "Name of the office at fault first, then the occurrence, concise",
          "Telegrams sent — copied in, with time, class and station; received — attached in original",
          "LSG Supervisors' daily notes — forwarded with the HSA's report",
          "Speed Post Centre Supervisor — same form M.S.83",
        ],
        source: "Postal Manual Vol VII, Ch. II, Rule 28",
        origin: "manual",
      },
      {
        kind: "list",
        title: "Rule 29 — the irregularities that must reach the daily report (a to u)",
        items: [
          "All irregularities reported by telegraph or fax",
          "Absence of a carrier appointed to receive or deliver mails — the mails detained in consequence being mentioned",
          "Receipt or dispatch of special bags",
          "Non-receipt of a due mail bag or bags",
          "Opening of a bag not intended for the section or office — by mistake, mislabeling, damage or suspicious appearance",
          "Receipt of a bag damaged, insecurely fastened, with defective fastening or seal, or showing signs of tampering",
          "Loss, over-carriage, mis-sending or mis-delivery of a bag, registered bundle, press packet, registered article or parcel mail article",
          "Mis-connection of trains, mail buses or air service serving a Head Post Office or a selection grade or Class I Sub Post Office — the mails delayed or not received being mentioned",
          "Receipt or dispatch of a due bag not of the prescribed description",
          "Insubordination or neglect of rules on the part of staff",
          "Duties assigned to a Sorting Assistant other than those in the memorandum of distribution of work",
          "Illness of an official on duty necessitating his leaving off work or quitting the van, or failure of an official to proceed on duty",
          "Misuse of bags",
          "Disposal of damaged articles, or of an article containing anything injurious or offensive",
          "Receipt of an unregistered article containing anything rendering registration compulsory, or of a parcel mail article damaged, tampered with, or found among letter mail posted in a letter box or received in sorting",
          "Receipt of a parcel mail article without a No. slip, or not bearing the date stamp of the office of posting",
          "Non-preparation of a station or registered bundle — or of an insured bundle — when the number of articles for an office exceeds the prescribed minimum",
          "All irregularities in respect of registered articles, insured parcels or insured bags",
          "Late receipt or dispatch of mail from or to the local Post Office, the cause being stated — mail offices only",
          "Insufficient light in the van, the cause being stated — sections only",
          "Non-supply of a mail van, its removal during a trip by the Railway authorities, or an accident to the train detaining the mails — sections only",
        ],
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the bag with the defective seal",
        text: "At a wayside exchange a Mail Guard receives a bag whose fastening is defective and whose seal shows signs of tampering. He does not refuse the mail — he receives it, notes the condition in his rough notebook then and there, and that evening the entry travels into the daily report under Rule 29(f): receipt of a bag in damaged condition, insecurely fastened, with the fastening or seal defective, or showing signs of tampering. Because the case involves signs of damage, he is guided by the instructions on investigations in Chapter 3 of Postal Manual Volume V, and attaches the seal and twine to his daily report as prescribed. The dispatching office is answerable from the moment the defective seal is documented. Lesson: a damaged bag is not rejected — it is received, noted and reported, with the seal and twine attached where prescribed; the rough notebook entry is the birth certificate of the inquiry.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The report's three anchors",
        text: "M.S.83 is compiled from the rough notebooks of the set — never composed from memory — and it travels through the Record Officer to the Superintendent, never direct. Of the twenty-one irregularities, the examiner's favourites are the quiet ones: non-receipt of a due mail, a defective seal, mis-connection of trains, insufficient light in the van (sections), non-supply of a mail van (sections) and late receipt from the local Post Office (mail offices).",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — syllabus topic (e): the mail abstract
  // ==========================================================================
  {
    heading: "The Mail Abstract",
    source: "Syllabus topic (e) · Postal Manual Vol VII, Ch. II, Rules 39 & 46",
    blocks: [
      {
        kind: "para",
        text: "The mail abstract is the trip's balance sheet: every mail and every bag the set received and dispatched, proved to balance before the day ends. Two forms carry it — M-42 for a transit section, M-43 for a mail office — and both are divided into two parts, 'Mails' and 'Bags', each of which must agree.",
      },
      {
        kind: "concept",
        title: "Two forms, two parts — 'Mails' and 'Bags' (Rule 39)",
        lead: "M-42 rides the trains, M-43 sits in the office",
        body: [
          "The part headed 'Mails' shows, on the left under Receipts, the due mails due to be received and actually received, and the unusual mails received — the bags opened by the section or office and the forward bags shown separately; on the right under Dispatches, the same for the mails sent out. The totals of forward bags on both sides should agree.",
          "The part headed 'Bags' shows, under Receipts, the number of empty bags of each description due to be received from the UBO/DBO, and under Dispatches the bags of each description due with the due mails closed by the section or office, the number actually dispatched and the number returned to the record or sub-record office — the totals on both sides agreeing. Particulars of the bags received and dispatched, including insured bags and bags used as coverings for paid station and registered bundles, are given on the reverse of the form.",
          "The abstract also explains every case in which due mails or forward bags not accompanied by mail lists are received or dispatched short or in excess of the number due, and every case in which the description of bags differs from the description due. The Record Officer supplies, before the abstract is issued to the set, the figures for the due bags to be received or opened and the empty canvas or drill bags to be received with due bags opened; in the case of sections, the entries for the out and in trips are shown separately.",
        ],
        points: [
          "M-42 — the abstract of a transit section; M-43 — of a mail office",
          "Part 'Mails' — totals of forward bags agree on both sides",
          "Part 'Bags' — totals of bags from all sources agree",
          "Bag particulars, insured bags included — on the reverse of the form",
          "Sections — out and in trips shown separately",
        ],
        source: "Postal Manual Vol VII, Ch. II, Rule 39",
        origin: "manual",
      },
      {
        kind: "table",
        title: "The set's working forms — four numbers, four jobs",
        columns: ["Form", "What it is", "Where the Manual names it"],
        rows: [
          ["M.S.83", "The daily report — irregularities from the rough notebooks, submitted through the Record Officer", "Ch. II, Rule 28"],
          ["M-42", "The mail abstract of a transit section — parts 'Mails' and 'Bags'", "Ch. II, Rule 39"],
          ["M-43", "The mail abstract of a mail office", "Ch. II, Rule 39"],
          ["MS-28", "The Mail Peon's Book — the carrier's receipt where a mail list is used", "Ch. II, Rule 40(4)"],
        ],
        note: "Three of these four are the examiner's classic distractor set: swap M.S.83, M-42 and MS-28 in the options, and only the candidate who knows the jobs survives. The Due Mail List completes the family — the section's shows the stations of exchange, the mail office's the hours.",
        source: "Postal Manual Vol VII, Ch. II — Rules 28, 39 and 40(4)",
      },
      {
        kind: "steps",
        title: "Completing the mail abstract (Rule 46)",
        source: "Postal Manual Vol VII, Ch. II, Rule 46",
        items: [
          {
            title: "Write it up in time",
            text: "The Mail Guard or Mail Agent of a section writes up and completes the abstract before arriving at the terminal station; in a mail office, the Head Sorting Assistant completes it before closing work for the day.",
          },
          {
            title: "Reproduce the Record Office figures",
            text: "The columns showing the mails and bags due to be received and dispatched are reproduced in the columns headed 'Actually received' and 'Actually dispatched', with the necessary additions and deductions for excess or short receipts or dispatches, as explained in the mail lists received, the duplicates of those dispatched and the entries made during the trip.",
          },
          {
            title: "Enter the unusual",
            text: "The unusual mails and bags received and dispatched are entered next — the mails from the lists received and the duplicates of those dispatched, the bags from the details on the reverse of the abstract.",
          },
          {
            title: "Total and balance both parts",
            text: "Under 'Mails', the total number of forward mails received and dispatched on each trip should agree. Under 'Bags', the total number of bags received and dispatched to and from all sources should agree, after adding to the dispatches the bags in hand, entered opposite the head 'returned to Record Office'; a section verifies its balance of bags in hand at the end of the out-trip by deducting its dispatches from its receipts, including the supply received from the Record Office.",
          },
          {
            title: "Stitch and attach",
            text: "Finally, the mail lists are stitched together in the order in which they were received or dispatched, and attached to the mail abstract.",
          },
        ],
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The abstract's two marks",
        text: "'M-42 rides the trains, M-43 sits in the office' — the examiner's favourite flip. The timing is the second mark: a section completes its abstract before arriving at the terminal station, a mail office before closing work for the day. And both parts must balance — the forward bags on the 'Mails' side, every bag from every source on the 'Bags' side, with the mail lists stitched in order and attached.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — syllabus topics (f)-(i): the trip rules
  // ==========================================================================
  {
    heading: "Exchange of Mails, the Cage T.B., Disposal and Closing of Transit Bags",
    source: "Syllabus topics (f)-(i) · Postal Manual Vol VII, Ch. II, Rules 31-45",
    blocks: [
      {
        kind: "para",
        text: "The kit is drawn and the papers made out — now the train. The trip rules of Chapter II run from the platform to the last exchange: how mails change hands at a station, what the set does with the bags it receives, and the drill for closing a transit bag. They are the heart of the Mail Guard's working day.",
      },
      {
        kind: "steps",
        title: "Preparing for the trip (Rules 31-33, 106-A and 107)",
        source: "Postal Manual Vol VII, Ch. II and Ch. IV",
        items: [
          {
            title: "Receive the work-papers",
            text: "From the Record Officer the set receives the work-papers for the next trip, and fills in the prescribed entries (Rule 31).",
          },
          {
            title: "Examine the empty bags",
            text: "The empty bags and labels received from the Record Officer are examined, turned inside out, and entered on the receipt side of the mail abstract against 'Received from Record Office' (Rule 32).",
          },
          {
            title: "Be on the platform in time",
            text: "At changing stations the relieving set is present on the platform before the arrival of the train; at other stations where trains are made up, the set is present at least half an hour before departure — and early attendance beyond half an hour, as a regular measure, needs the approval of the Head of the Circle (Rule 33).",
          },
          {
            title: "Examine the van",
            text: "The interior of the van, its fittings, glass-windows and lamps are examined — damage not detected and brought to notice may have to be paid for by the Mail Guard (Rule 106-A).",
          },
          {
            title: "Set the van in order",
            text: "Hand bags and bedding are placed away from the operational area; the portfolio is opened and its articles arranged for the trip; the empty bags are arranged in their proper places (Rule 107).",
          },
        ],
      },
      { kind: "diagram", diagramId: "ch24-set-working-day" },
      {
        kind: "concept",
        title: "Exchange of mails — take first, give first (Rule 40)",
        lead: "The Due Mail List is the timetable; the door of the van is the boundary",
        body: [
          "The Due Mail List of a section shows the stations, and that of a mail office the hours, at which mails are received and dispatched, with the details of the mails and the cases in which they are enclosed in transit bags. On the arrival of the train, the Mail Guard or Mail Agent of a section takes delivery of the mails for the set before giving out those for dispatch; the Mail Agent of a mail office first makes over the bags for dispatch and then takes delivery of those of the office. At important stations where a large number of bags is exchanged, the Head of the Circle may authorise a section's Mail Guard to deliver his mails before receiving those for onward transmission, to make room in the van.",
          "The carrier who exchanges mails with a section — Head Sorting Assistant, Mail Agent, Mail Peon or other official appointed for the purpose — is not permitted to enter the van; whenever possible the bags are passed through the door or window of the van. Mails exchanged between a mail office and the local Post Office are received and delivered at the door of the mail office, the carrier not being permitted to enter. The Postmaster-General may permit officials of a mail office to enter a section's van to help load or unload; a mail office official may enter to open or close Cage T.B.s prescribed in the due mail list; and where necessary and prescribed, exchange is done at both doorways of the main entrance and mail carriage portions.",
          "Where no mail list is used, the receipt for a bag is taken in the receipt book by the Post Office, mail office or section; in other cases the mail carrier takes the receipt in the Mail Peon's Book (Form MS-28). Every section carries spare loose forms of mail list for the triplicate copy when necessary; and in large mail offices and sections, part or whole of the exchange work may be delegated under the Head of the Circle's orders, every bag or article transferred from one official to another being entered in the mail lists with the receiving officer's signature.",
        ],
        points: [
          "Due Mail List — stations for a section, hours for a mail office",
          "Section takes delivery first; mail office gives out first",
          "The carrier never enters the van — bags pass through the door or window",
          "Receipts — receipt book where no mail list is used, otherwise the Mail Peon's Book (MS-28)",
          "Spare loose mail list forms — carried by every section",
        ],
        source: "Postal Manual Vol VII, Ch. II, Rule 40",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The Cage T.B. (Rule 41)",
        lead: "A whole van's cage addressed to the terminal office — four beats and a key that rides apart",
        body: [
          "When the Cage T.B. of a mail van is addressed by the mail office of the originating station to the mail office of the terminal station, the Head Sorting Assistant enters the van and examines the seal and the fastening, to ascertain whether they have been tampered with. Only then does he open the Cage T.B. and examine the seals, cords, labels and condition of the bags, checking them with the mail list contained in it. The bags are then taken delivery of.",
          "The key of the Cage T.B. never travels inside the cage — it is forwarded in a sealed cover.",
        ],
        points: [
          "Examine the seal and fastening for tampering — before opening",
          "Open, then check seals, cords, labels and bag condition against the mail list inside",
          "The key is forwarded in a sealed cover — the lock and its key never travel together",
        ],
        source: "Postal Manual Vol VII, Ch. II, Rule 41",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the Cage T.B. addressed to the terminal office",
        text: "A mail van's Cage T.B. is closed at the originating station by its mail office and addressed to the mail office of the terminal station. On arrival, the Head Sorting Assistant enters the van and reads the outside first — the seal and the fastening — before he touches the lock. Inside, he works through the bags one by one against the mail list found in the cage, and only then takes delivery. The key had come on separately, in a sealed cover, as it always does. Lesson: Rule 41 runs in four beats — examine the outside, open, check the inside against the mail list, take delivery — and the key rides apart: the lock and its key never travel together.",
      },
      {
        kind: "concept",
        title: "Disposal of mails addressed to the section or office (Rules 42 and 43)",
        lead: "Transit bags opened by the Mail Guard himself; forward bags hung in station order",
        body: [
          "The transit bags addressed to a section or mail office are opened by the Mail Guard or Mail Agent himself, and the bags enclosed in them — especially the account bags and branch office bags — are carefully examined and compared with the entries in the mail lists found inside. In a sorting mail office, the bags addressed to the office itself, whether taken out of transit bags or received loose, are dealt with first: parcel bags are entered in the mail abstract and then transferred, under receipt to be taken in the parcel abstract, to the Parcel Sorting Assistant; mail bags, branch office bags and packet bags follow the rules of the next chapter.",
          "The forward bags are then separated. Those to be delivered at stations within the beat of the section go at once into the transit bags in which they are to be forwarded — or, where no transit bag is prescribed, are hung on separate hooks in the order of the stations at which they are to be delivered; those for the terminal station hang together on the hooks at one end of the van; and sacks addressed to the Record Office go into the bag provided for the purpose. In a sorting or transit mail office, the forward bags remain in the custody of the Head Sorting Assistant until it is time to dispatch them, and so long as they are not disposed of they are kept locked up in the mail box, the key of which must always be retained by the Head Sorting Assistant on his person.",
          "One timing rule completes disposal (Rule 43): as soon as the mails received have been disposed of, every forward unusual bag is entered at once in the mail list with which it is to be dispatched — in a section, before the arrival of the train at the next station; in a mail office, before the bags are placed in the mail box. Performed thus, it is impossible for unusual mails to be left behind; where a special mail list is prescribed, one is prepared.",
        ],
        points: [
          "Transit bags addressed to the set — opened by the Mail Guard or Mail Agent himself",
          "Forward bags — hooks in station order; terminal bags at one end; Record Office sacks in the bag provided",
          "Undisposed bags in a mail office — locked in the mail box, key on the HSA's person",
          "Unusual forward bags — entered at once: before the next station, or before the mail box",
        ],
        source: "Postal Manual Vol VII, Ch. II, Rules 42 and 43",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Closing of transit bags (Rule 45)",
        lead: "Check, examine, place, seal — always under the official in charge's eye",
        body: [
          "When a transit bag is to be made up, the bags due and unusual to be dispatched in it are checked with the entries in the mail list. The condition of each bag, the cord with which it is tied, the label and the seal are carefully examined by the Head Sorting Assistant, Mail Guard or Mail Agent, and the bags, with the mail list, are placed by him in the transit bag, which is then labeled, closed and sealed in the manner prescribed.",
          "The rule's second paragraph is the sentence the exam quotes: transit bags must always be closed and sealed in the presence, and under the direct supervision, of the Head Sorting Assistant, Head Mail Guard or Mail Agent.",
        ],
        points: [
          "Check every inner bag against the mail list",
          "Examine the condition, cord, label and seal of each bag",
          "Bags and mail list placed together, then labeled, closed and sealed",
          "Always in the presence and under the direct supervision of the official in charge",
        ],
        source: "Postal Manual Vol VII, Ch. II, Rule 45",
        origin: "manual",
      },
      { kind: "diagram", diagramId: "ch24-closing-transit-bag" },
      {
        kind: "concept",
        title: "Order in the van — three conduct rules (Rules 34, 36 and 37)",
        lead: "How sets change over, how windows are kept, and the two absolute bans",
        body: [
          "At changing stations, when the mails to be delivered by the relieved set have been handed out, the Mail Guard of the relieving set enters the van and takes over the mail bags to be transferred to his charge; only after this do the officials of the relieved set quit the van and the other officials of the relieving set enter. Where the bags received are too many to examine in the halt, the Superintendent — with the prior approval of the Regional or Circle Office — may authorise the Mail Agent to take the bags over in the time available, examine each bag while the train is in motion, and report the irregularities by telegram at the next station.",
          "When the train is drawn up at a station platform, the windows of the van on the side of the platform are closed after the mails have been exchanged and kept closed till the train starts, and staff on duty are prohibited from talking to travellers or acquaintances. Smoking, cooking, the use of naked lights and the entry of unauthorised persons in mail vans are strictly prohibited and render the offender liable to removal; no stove or private lamp may be carried except with the specific written authority of the Divisional Superintendent, and it must on no account contain any combustible substance or be carried unpacked. The Mail Agent or Mail Guard is responsible that the order is strictly observed.",
        ],
        points: [
          "Relieved set hands out first; the relieving Mail Guard takes over the transfer bags",
          "Too many bags to examine — take over in the time available, examine in motion, telegraph from the next station, with prior approval",
          "Platform-side windows closed after the exchange, till the train starts",
          "Smoking, cooking, naked lights, unauthorised entry — prohibited, liable to removal",
          "Stove or private lamp — the Divisional Superintendent's specific written authority only",
        ],
        source: "Postal Manual Vol VII, Ch. II, Rules 34, 36 and 37",
        origin: "manual",
      },
      { kind: "diagram", diagramId: "ch24-section-vs-office" },
      {
        kind: "callout",
        tone: "exam",
        title: "Six sentences, six statement questions",
        text: "The exchange order is the flip the examiner banks on: the SECTION's Mail Guard takes delivery first, the MAIL OFFICE gives out first. Around it stand the custody details: the carrier never enters the van, the bags passing through the door or window; the Cage T.B. key rides in a sealed cover; the transit bags addressed to the set are opened by the Mail Guard himself; undisposed forward bags stay locked in the mail box with the key on the HSA's person; and transit bags are closed only in the presence and under the direct supervision of the official in charge.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 5 — syllabus topics (j)-(l): the charge, the handover, the orders
  // ==========================================================================
  {
    heading: "Mail Guard Duties, Final Duties and the A & B Orders",
    source: "Syllabus topics (j)-(l) · Postal Manual Vol VII, Ch. IV, Rules 105 & 115; Ch. V, Rules 137 & 142",
    blocks: [
      {
        kind: "para",
        text: "Chapter IV of the Manual turns from procedure to the person: the Mail Guard's own charge, defined by when his responsibility begins and ends, and the drill for handing the day over. Chapter V closes the chapter with the orders that steer every set — the B orders in the guidance book, the T.B. orders in the guard file, and the A orders carried into the corrected sorting lists.",
      },
      {
        kind: "quote",
        label: "Rule 105(1) — when the Mail Guard's clock starts and stops",
        text: "The duties of the Mail Guard or Mail Agent comprise the work connected with the receipt, custody, sorting and dispatch of articles posted in the van or office and of closed mails. His responsibility begins when articles are cleared from letter-boxes or when closed mails are made over to him by a section, office or carrier, and continues until the bags are delivered or dispatched to destination. The Mail Guard or Mail Agent has nothing to do with the articles contained in the closed mails made over to him for disposal, but transit bags addressed to the section or office are opened and the bags contained in them are disposed of by him.",
        decode: "One sentence the examiner loves: the Mail Guard answers for the mail from the letter-box — or the first hand-over — to delivery or dispatch to destination. Then note the twin limits: he has NOTHING to do with the articles inside the closed mails made over to him, yet the transit bags addressed to his own section or office ARE his to open and dispose of. Both halves of that sentence are asked.",
        source: "Postal Manual Vol VII, Ch. IV, Rule 105(1)",
      },
      {
        kind: "concept",
        title: "What the Mail Guard answers for (Rule 105(2))",
        lead: "The responsibility list, item by item",
        body: [
          "The Mail Guard or Mail Agent is responsible that the articles and bags dealt with by him are carefully examined, properly treated and correctly disposed of; that the contents of the transit bags closed by him — and, in a transit mail office authorised to perform registration work, of the registered bags and registered bundles closed by him — are correct; and that the bags and bundles are securely fastened, properly labelled and sealed.",
          "He is further responsible that torn or otherwise unserviceable bags are never used, that all irregularities and unusual occurrences connected with his work are promptly detected and brought to notice, and that his work-papers are completed and correctly prepared.",
        ],
        points: [
          "Examined, properly treated, correctly disposed of",
          "Contents of transit bags correct — and of registered bags and bundles where registration work is authorised",
          "Securely fastened, properly labelled and sealed — and never a torn or unserviceable bag",
          "Irregularities promptly detected and brought to notice",
          "Work-papers completed and correctly prepared",
        ],
        source: "Postal Manual Vol VII, Ch. IV, Rule 105(2)",
        origin: "manual",
      },
      {
        kind: "steps",
        title: "Final duties before quitting the van or office (Rule 115)",
        source: "Postal Manual Vol VII, Ch. IV, Rule 115",
        items: [
          {
            title: "Examine the van",
            text: "The Mail Agent or Mail Guard examines the fittings, lamps and everything else in the van, to see that nothing has been damaged or lost.",
          },
          {
            title: "Restore the portfolio",
            text: "The stamps, seals and books go back into the portfolio.",
          },
          {
            title: "Bag the empties",
            text: "The empty bags for return to the Record Office go into the bag provided for the purpose, and the letter bag is labeled and sealed.",
          },
          {
            title: "Give out the mails",
            text: "The mails to be delivered are given out; and where the trip ends at a changing station, the mails for the relieving set are made over to the official in charge, together with the sectional mail list.",
          },
          {
            title: "In the office — check and secure",
            text: "The Mail Agent examines and checks the articles detailed in the List of Articles, puts away the stationery, stamps, seals and books, labels and seals the empty-bag bag, secures the mail box, and leaves the office room swept and everything in tidy order.",
          },
          {
            title: "Lock up",
            text: "He then locks the office room and retains the key in his personal custody if there is no relieving Mail Agent; where there is a succeeding set, he makes over the deposit mails under entry in the mail list and hands over charge of the office to his reliever.",
          },
        ],
      },
      {
        kind: "quote",
        label: "Rule 137(1) — B orders live in the guidance book",
        text: "On receipt of a B order from the Superintendent, the Record Officer should have it neatly copied by one of the Sorting Assistants into the guidance book of each set concerned. The T.B. Orders or the Tour Orders received from the Superintendent should be filed separately in a guard file. The Record Officer should explain the meaning of the order to all Sorting Assistants including the Head Sorting Assistants or to the Mail Guard who should initial the order in evidence of having understood it.",
        decode: "The order family has fixed addresses: B orders are COPIED into the guidance book of every set they concern — and only those sets; T.B. Orders and Tour Orders are FILED separately in a guard file; and the staff initial each order in evidence of having understood it. The examiner flips the two homes — learn them as fixed addresses.",
        source: "Postal Manual Vol VII, Ch. V, Rule 137(1)",
      },
      {
        kind: "concept",
        title: "The Record Officer's care of the orders (Rule 137)",
        lead: "Copy, initial, cancel, file — the paperwork cycle of every order",
        body: [
          "The Record Officer must see that all the B Orders that concern a set — and only these — are copied into the guidance book of the set, and he is responsible for any omission or error in this respect. When B Orders or T.B. Orders become obsolete, cancelled or amended, the remark 'Cancelled (or amended) by B Order or T.B. Order No. ... of 20..., See Page ...' is written, under the Record Officer's signature, across the copies in the guidance books, and a similar remark, omitting the page reference, across the originals in the guard file; the cancelled order is mentioned by the record clerk in his daily report. The B Orders and T.B. Orders for each year are filed in a guard book, in the consecutive order of their numbers.",
          "Spare copies of T.B. Orders go only to a mail office or section whose staff are exempt from Record Office attendance — and even then only where the office is not located in the same building as the Record Office or keeps different working hours — with one guard file maintained for all the sets, rotating from set to set; in important and big mail offices, the Head of the Circle may order a separate guard file for each set. An index of T.B. Orders is maintained with each guard file. By exception, B Orders are not copied into the guidance books of mail offices located in the same building as the sub-record offices and working the same hours.",
        ],
        points: [
          "All B Orders concerning a set — and only those — copied into its guidance book",
          "Cancellation remarked under the Record Officer's signature, across copies and originals",
          "Each year's orders — filed in a guard book, consecutive by number",
          "Spare T.B. copies — exempted offices only; one rotating guard file, or a file per set by the Head of the Circle's order",
          "Exception — no copies for mail offices in the same building as the sub-record office, working the same hours",
        ],
        source: "Postal Manual Vol VII, Ch. V, Rule 137",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "A orders and the corrected sorting lists (Rule 142)",
        lead: "The sorting list kept true — in red ink, quoting the order",
        body: [
          "On the day of the revision of train timings, the Record Officer submits to the Superintendent — and to the Principal of the Training Centre concerned — corrected copies of the sorting lists of all the mail offices attached to the Record Office. The copies must contain all the changes intimated in the monthly sorting orders, the Sorting Memos and the A orders up to date, and the corrections are made legibly and neatly in red ink, quoting the number and date of the order.",
          "The correct and punctual submission of these lists is an important duty, for the performance of which the Record Officer is personally responsible. Learn the order family as one line: A changes the sorting list, in red ink; B guides the set, through the guidance book; T.B. tours the guard file.",
        ],
        points: [
          "Submitted on the day train timings are revised — to the Superintendent and the Training Centre's Principal",
          "Changes from monthly sorting orders, Sorting Memos and A orders, up to date",
          "Corrections in red ink, quoting the number and date of the order",
          "The Record Officer — personally responsible",
        ],
        source: "Postal Manual Vol VII, Ch. V, Rule 142",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The order family flip — and Rule 105's twin halves",
        text: "B Orders are COPIED into the guidance book of each set concerned; T.B. Orders and Tour Orders are FILED in a guard file — never the other way round. A Orders surface only in the corrected sorting lists, in red ink with the order's number and date. And Rule 105's twin halves are asked together: the Mail Guard has nothing to do with the articles contained in the closed mails made over to him — yet the transit bags addressed to his own section or office are his to open.",
      },
    ],
  },
];
