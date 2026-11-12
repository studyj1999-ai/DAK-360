/**
 * DAK 360 — Enrichment: PO Guide Part I, first half
 * (ch-01..ch-10)
 *
 * The deep-study layer for the first ten PO Guide Part I chapters:
 * Manual Vault extracts (decoded), fact tables, worked case studies,
 * exam traps, rapid-fire oneliners, extended rules and extra PYQs.
 *
 * Constraints: no emoji, English only, no invented figures. Every
 * number below appears in the base chapter (academyChapters.ts) or is
 * classic, verifiable PO Guide / Postal Manual knowledge. Where an
 * exact clause number is not certain, the rule is cited by name.
 */

import type { ChapterEnrichment } from "./academyEnrichment";

export const academyEnrichmentPo1: ChapterEnrichment[] = [
  // ==========================================================================
  // CHAPTER 1 — Organization of the Department & Types of Post Offices
  // ==========================================================================
  {
    chapterId: "ch-01-organization-types-of-offices",
    manualVault: [
      {
        label: "Postal Manual Vol V, Rule 6 — The General Post Office",
        extract:
          "The General Post Office (GPO) is a first-class Head Office situated at the headquarters of the Head of a Circle; it is placed in charge of a Chief Postmaster.",
        decode:
          "Every GPO is a Head Office, but a very special one: it sits in the city where the Circle has its headquarters (like Mumbai GPO or Delhi GPO) and its chief is called a Chief Postmaster, not Head Postmaster. If an exam question says 'first-class HO at Circle HQ', the answer is GPO.",
        source: "Postal Manual Vol V, Chapter I, Rule 6",
      },
      {
        label: "PO Guide Part I — The Postal Services Board",
        extract:
          "The Postal Services Board is the apex management body of the Department. The Director General of Posts is its ex-officio Chairman; it comprises seven Members (Personnel, Operations, Technology, Financial Services, HRD, Infrastructure, and Service Quality & Marketing); the Additional Secretary and Financial Advisor is a permanent invitee.",
        decode:
          "Think of the Board as the board of directors of India Post. The DG Posts chairs it. Seven members each own one portfolio, exactly like ministers own ministries. Remember the number seven — a favourite one-mark question.",
        source: "PO Guide Part I — Organization of the Department",
      },
      {
        label: "PO Guide Part I — Circles and their exceptions",
        extract:
          "The whole country is divided into 23 postal circles, each co-terminus with a State, with stated exceptions: Gujarat also administers Daman & Diu and Dadra & Nagar Haveli; Kerala includes Lakshadweep; Maharashtra covers Goa; the North East Circle comprises six NE States; Punjab includes Chandigarh; Tamil Nadu administers Puducherry; and West Bengal administers Sikkim and the Andaman & Nicobar Islands. Each Circle is headed by a Chief Postmaster General.",
        decode:
          "Normally one state equals one circle. The exceptions exist because small states and union territories cannot sustain a full circle of their own. In the exam, 'How many circles?' is 23 — and each is run by a CPMG.",
        source: "PO Guide Part I — Organization of the Department",
      },
      {
        label: "PO Guide Part I — The Base Circle and Army Postal Service",
        extract:
          "Besides the 23 circles there is the Base Circle, which caters to the postal communication needs of the Armed Forces through the Army Postal Service. It is headed by an Additional Director General, Army Postal Service, in the rank of a Major General; its officer cadre comes on deputation from civil posts, and 75 per cent of its other ranks are drawn from the Department of Posts.",
        decode:
          "Soldiers posted to Siachen or the northeast still get their letters and money orders — through the Army Postal Service. It is the 24th circle (called the Base Circle), run by an officer holding a Major General's rank. The 75 per cent figure is a classic exam number.",
        source: "PO Guide Part I — Organization of the Department",
      },
      {
        label: "Postal Manual Vol V, Chapter I — Town Sub-Office",
        extract:
          "A Sub-Office situated in the same town as its Head Office is called a Town Sub-Office.",
        decode:
          "Most Sub-Offices sit in small towns far from their Head Office. But sometimes an SO operates inside the same city as its HPO — that special case gets the name Town Sub-Office. The account relationship is unchanged: it still consolidates into the HO.",
        source: "Postal Manual Vol V, Chapter I — Sub-Offices",
      },
      {
        label: "Postal Manual Vol V, Chapter I — The daily account cycle",
        extract:
          "Every Sub-Office closes its accounts by a fixed hour and dispatches a closed account bag to its Head Office; the Head Office consolidates the accounts of its own and all subordinate offices and forwards them to the Divisional Office.",
        decode:
          "This is the postal heartbeat: every single working day, cash and stamp accounts flow UP the chain — BO to its accounts office, SO to HO, HO to Division. Nothing is carried forward unexplained. This daily rhythm is why fraud is caught fast.",
        source: "Postal Manual Vol V, Chapter I — Accounts of Offices",
      },
      {
        label: "PO Guide Part I — Specialized mail units",
        extract:
          "The mail network includes Transit Mail Offices (which receive closed bags and forward them without sorting), Sorting Offices, Returned Letter Offices (undeliverable articles), Automatic Mail Processing Centres (machine sorting), Computerized Registration Sorting Centres, and Nodal Delivery Sorting Offices for last-mile city delivery.",
        decode:
          "Beyond HO-SO-BO there is a parallel family of mail-handling units. A TMO never opens or sorts the bag — it just pushes it onward. An AMPC is where machines read addresses at high speed. Learn the abbreviations as a cluster: TMO, RLO, AMPC, CRC, Nodal.",
        source: "PO Guide Part I — Organization of the Department",
      },
    ],
    factTables: [
      {
        title: "The command chain — who heads what",
        columns: ["Level", "Headed by", "Key fact"],
        rows: [
          ["Directorate (New Delhi)", "Director General of Posts", "Frames policy, sets rates; DG is ex-officio Chairman of the Postal Services Board"],
          ["Postal Services Board", "Chairman (DG Posts) + 7 Members", "Apex management body of the Department"],
          ["Circle (23 in number)", "Chief Postmaster General (CPMG)", "Co-terminus with a State (with notified exceptions)"],
          ["Base Circle", "Additional DG, Army Postal Service", "Serves the Armed Forces; rank of Major General"],
          ["Region (54 in number)", "Postmaster General (PMG)", "Supervises the divisions of the region"],
          ["Postal Division", "SSPOs / SPI", "Contains Head Offices and Sub/Branch Offices"],
          ["RMS Division", "SSRM / SRM", "Contains Transit, Sorting and Mail Offices"],
          ["Head Office", "Head Postmaster (Chief Postmaster for GPO)", "Accounts office for its group of offices"],
          ["Sub-Office", "Sub-Postmaster", "Subordinate to and in account with an HO"],
          ["Branch Office", "Branch Postmaster", "Smallest office; accounts office is an HO or SO"],
        ],
        note: "Designations travel with the post, not the person — a GPO is always headed by a Chief Postmaster.",
        source: "PO Guide Part I & Postal Manual Vol V, Chapter I",
        tone: "teal",
      },
      {
        title: "Post office types compared",
        columns: ["Type", "Its accounts office", "In charge", "Typical location"],
        rows: [
          ["GPO", "Itself (first-class HO)", "Chief Postmaster", "Headquarters of the Circle"],
          ["Head Office (HO)", "Itself (consolidates others)", "Head Postmaster", "District or town headquarters"],
          ["Sub-Office (SO)", "Its Head Office", "Sub-Postmaster", "Town / taluka"],
          ["Town Sub-Office", "Its Head Office (same town)", "Sub-Postmaster", "Same town as its HO"],
          ["Branch Office (BO)", "HO or SO (either can be)", "Branch Postmaster", "Village"],
        ],
        note: "A BO is the only office whose accounts office can be EITHER an HO or an SO — a repeated exam point.",
        source: "Postal Manual Vol V, Chapter I, Rules 5-8",
        tone: "violet",
      },
    ],
    caseStudies: [
      {
        title: "The account bag that went sideways",
        story:
          "A newly posted Branch Postmaster in Kamalapuram village has to send his first daily account bag. Unsure of the address, he makes it over to the Divisional Superintendent at Guntur, thinking the 'big officer' must keep the accounts. The Divisional Office returns the bag the same day with a correction slip. The bag should have gone to the parent Sub-Office at the taluka headquarters, which in turn forwards consolidated accounts to its Head Office.",
        lesson:
          "Accounts travel strictly UP the designated chain (BO to its accounts office, SO to HO, HO to Division) — never sideways to a supervising officer.",
      },
      {
        title: "Climbing the complaint ladder",
        story:
          "A customer's insured letter booked at a village BO goes missing. He first asks the Branch Postmaster, who records the enquiry. When there is no result in a week, the Sub-Postmaster forwards it to the Head Postmaster, whose office initiates a formal enquiry through the Division (SSPOs). The customer realizes each rung only acts when the rung below has certified the facts.",
        lesson:
          "Enquiries and complaints move up the same hierarchy as accounts: BO to SO to HO to Division to Region/Circle.",
      },
    ],
    examTraps: [
      "GPO vs HPO — every GPO is a first-class Head Office at the Circle headquarters, but every Head Office is NOT a GPO.",
      "Division vs Region — a Division is headed by SSPOs/SPI (postal) or SSRM/SRM (RMS); a Region is headed by a Postmaster General. Candidates routinely swap these.",
      "23 circles vs Base Circle — the Base Circle (Army Postal Service) is extra; read the question carefully to see whether it is included in the count.",
      "CPMG vs PMG — the Chief Postmaster General heads a Circle (state level); the Postmaster General heads a Region (a group of divisions).",
      "A BO's accounts office can be either an HO or an SO — it is not always the HO.",
      "RMS divisions are never headed by SSPOs — transit and sorting units answer to SSRM/SRM, the RMS heads.",
    ],
    rapidFire: [
      "India Post is the largest postal network in the world.",
      "The Department of Posts functions under the Ministry of Communications.",
      "The Indian Post Office was established in 1854.",
      "The Department is governed by the Indian Post Office Act, 1898.",
      "The apex body at New Delhi is the Postal Directorate, headed by the Director General of Posts.",
      "DG Posts is the ex-officio Chairman of the Postal Services Board.",
      "The Postal Services Board has a Chairman and seven Members.",
      "India has 23 postal circles, each headed by a Chief Postmaster General.",
      "There are 54 regions, each headed by a Postmaster General.",
      "The Base Circle serves the Armed Forces through the Army Postal Service.",
      "The Additional DG (APS) holds the rank of a Major General.",
      "75 per cent of the other ranks of the Army Postal Service are drawn from the Department of Posts.",
    ],
    extendedRules: [
      {
        ruleNumber: "Indian Post Office Act, 1898",
        ruleText:
          "The Post Office in India is established and regulated by the Indian Post Office Act, 1898, under which the Department of Posts provides its services.",
        plainExplanation:
          "This is the mother law of India Post. Every power the Department has — monopolies of carriage, fees, penalties for fictitious stamps — flows from this Act.",
        source: "Indian Post Office Act, 1898",
      },
      {
        ruleNumber: "Postal Manual Vol V, Chapter I — Town Sub-Office",
        ruleText:
          "A Sub-Office situated in the same town in which its Head Office is situated is termed a Town Sub-Office.",
        plainExplanation:
          "Same duties as any Sub-Office; the only difference is geography — it shares the town with its own Head Office.",
        source: "Postal Manual Vol V, Chapter I",
      },
      {
        ruleNumber: "PO Guide Part I — Officer-in-charge designations",
        ruleText:
          "The officer in charge of a Branch Office is the Branch Postmaster; of a Sub-Office, the Sub-Postmaster; of a Head Office, the Head Postmaster; and of a General Post Office, the Chief Postmaster.",
        plainExplanation:
          "Four rungs, four titles. Matching the office to its officer is one guaranteed mark in every recruitment paper.",
        source: "PO Guide Part I — Organization of the Department",
      },
    ],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question:
          "How many postal circles are there in India, excluding the Base Circle?",
        answer: "23",
        explanation:
          "The country is divided into 23 circles, each co-terminus with a State (with notified exceptions). The Base Circle for the Army Postal Service is additional.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question: "Who is the ex-officio Chairman of the Postal Services Board?",
        answer: "The Director General of Posts",
        explanation:
          "The DG Posts heads the Postal Directorate and chairs the Board, which otherwise comprises seven Members with separate portfolios.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question: "The Base Circle (Army Postal Service) is headed by:",
        answer:
          "The Additional Director General, Army Postal Service, in the rank of a Major General",
        explanation:
          "The Base Circle caters to the postal needs of the Armed Forces; 75 per cent of its other ranks come from the Department of Posts.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 2 — Postal Articles: Definition & Types
  // ==========================================================================
  {
    chapterId: "ch-02-postal-articles-definition-types",
    manualVault: [
      {
        label: "PO Guide Part I — Letters",
        extract:
          "A letter is any communication in writing, or in any other form of expression that can be read by the human eye, sent in a closed cover; the maximum weight of an inland letter is 2 kg.",
        decode:
          "'Closed cover' is the key phrase — the post office cannot read it in transit, which is why letters carry the highest postage among unregistered mail. The 2 kg limit is the number examiners love.",
        source: "PO Guide Part I, Section II — Letter Post",
      },
      {
        label: "PO Guide Part I — Letter cards",
        extract:
          "A letter card is a sheet of paper folded once, with the address on the outside and the communication inside, fastened by gummed flaps; it is prepaid and cannot contain any enclosure.",
        decode:
          "A letter card is a do-it-yourself envelope: fold, write inside, gum the flaps. Because the price includes postage, no stamps are needed — but you cannot slip even a single photograph inside it.",
        source: "PO Guide Part I, Section II — Letter Post",
      },
      {
        label: "PO Guide Part I — Postcards",
        extract:
          "A postcard is a single card of prescribed size (14 x 9 cm) on which the address is written on one half and the communication on the other; picture postcards and reply postcards are also recognised.",
        decode:
          "The cheapest open communication — anyone handling it can read it. The reply postcard is a pair joined by a perforated line: the receiver tears off the second, prepaid card and posts the answer back.",
        source: "PO Guide Part I, Section II — Letter Post",
      },
      {
        label: "PO Guide Part I — Book packets",
        extract:
          "Book packets contain printed books, journals and periodicals and are transmitted at a concessional rate, subject to a maximum weight of 5 kg; a book packet must not contain any letter or other personal communication.",
        decode:
          "Printed matter is cheaper to carry than private secrets — so the Department gives books a lower rate, on one strict condition: nothing written to a person may travel inside. That is the line between a packet and a letter.",
        source: "PO Guide Part I, Section II — Packets",
      },
      {
        label: "PO Guide Part I — Pattern and sample packets",
        extract:
          "Pattern and sample packets contain trade samples and similar merchandise, transmitted at packet rates subject to a maximum weight of 2 kg.",
        decode:
          "A silk swatch a merchant sends to a buyer is not a 'letter' and not a 'parcel' — it is a sample packet. Its weight ceiling (2 kg) is lower than a book packet's (5 kg); do not mix the two.",
        source: "PO Guide Part I, Section II — Packets",
      },
      {
        label: "PO Guide Part I — Blind literature",
        extract:
          "Books, papers and periodicals embossed for the use of the blind are transmitted free of postage (or at concessional rates), in keeping with a long-standing convention.",
        decode:
          "Reading material for the blind travels free or nearly free. It is the strongest concession in the entire tariff — asked as a one-liner in almost every recruitment paper.",
        source: "PO Guide Part I, Section II — Concessional Articles",
      },
      {
        label: "PO Guide Part I, Clause 141 — Registration of newspapers",
        extract:
          "Newspapers and periodicals registered under the prescribed clauses are transmitted at concessional rates when posted by the publisher in bulk; registration requires the publisher to file a declaration and furnish copies of each issue.",
        decode:
          "The cheap newspaper rate is a publisher's privilege, not a reader's. The title must be registered with the Head of the Circle, and the publisher must deposit copies of every issue as a condition of the concession.",
        source: "PO Guide Part I, Clauses 132-141 (Periodicals)",
      },
    ],
    factTables: [
      {
        title: "Inland article types at a glance",
        columns: ["Article", "What it is", "Max weight / size", "Enclosure allowed?"],
        rows: [
          ["Letter", "Communication in a closed cover", "2 kg", "Yes"],
          ["Letter card", "Folded prepaid card, gummed flaps", "Single folded sheet", "No"],
          ["Postcard", "Single open card, 14 x 9 cm", "Prescribed card size", "No"],
          ["Book packet", "Printed books, journals, periodicals", "5 kg", "Printed matter only"],
          ["Pattern / sample packet", "Trade samples, merchandise", "2 kg", "Samples only"],
          ["Parcel", "Goods and merchandise", "35 kg", "Yes (goods)"],
        ],
        note: "Weight limits: letter 2 kg, sample packet 2 kg, book packet 5 kg, parcel 35 kg — four numbers, one table.",
        source: "PO Guide Part I, Section II",
        tone: "emerald",
      },
      {
        title: "Concessional and special categories",
        columns: ["Category", "Concession", "Condition"],
        rows: [
          ["Blind literature", "Free (or concessional) postage", "Must be embossed for use of the blind"],
          ["Registered newspapers", "Concessional rate", "Title registered with the Head of the Circle; posted by the publisher in bulk"],
          ["Book packets", "Lower than letter rate", "Printed matter only; no personal communication inside"],
          ["Reply postcard", "Prepaid reply", "A pair of cards; the second half carries the reply back"],
          ["Insured articles", "Full value cover", "Letters, packets and parcels only (not postcards or letter cards)"],
        ],
        source: "PO Guide Part I, Section II & Clauses 132-141",
        tone: "amber",
      },
    ],
    caseStudies: [
      {
        title: "The sweets box that could not be a letter",
        story:
          "A customer seals 3 kg of Diwali sweets inside a thick envelope and asks for 'letter postage'. The counter PA weighs it: 3 kg, over the 2 kg letter limit, and the contents are goods, not a communication. She explains that contents plus weight decide the category — the box must be booked as a parcel, packed in a strong box, and charged by weight and distance. The customer pays parcel postage and the box travels in the parcel stream.",
        lesson:
          "The category of an article is decided by its contents and weight under the rules — never by the packing or the customer's preference.",
      },
      {
        title: "The photograph inside the letter card",
        story:
          "A student buys a letter card, writes his message inside, then slips a passport-size photograph under the flap to save envelope cost. At the counter the PA refuses the article as booked: a letter card cannot contain any enclosure — its concessional, all-inclusive price assumes only the card itself travels. The student either removes the photograph or buys an envelope and pays letter postage.",
        lesson:
          "A letter card carries only what is written on it — enclosures need a letter (closed cover) or a packet.",
      },
    ],
    examTraps: [
      "Letter vs letter card — a letter is a CLOSED cover and may carry enclosures; a letter card is a folded card that cannot carry any enclosure.",
      "Postcard vs letter card — a postcard is open (message visible to handlers); a letter card folds shut with the message inside.",
      "Book packet (5 kg) vs pattern/sample packet (2 kg) — both are 'packets', but their weight limits differ; quoting one for the other costs the mark.",
      "Letter 2 kg vs parcel 35 kg — the two most-quoted limits in the paper; never swap them.",
      "The newspaper concession belongs to the PUBLISHER posting in bulk — a single copy posted by a reader gets no concession.",
      "Blind literature concession applies to embossed literature for the blind — not to ordinary books ABOUT blindness.",
    ],
    rapidFire: [
      "Six main categories of inland postal articles: letters, letter cards, postcards, packets, parcels and registered newspapers.",
      "Maximum weight of an inland letter: 2 kg.",
      "Maximum weight of a book packet: 5 kg.",
      "Maximum weight of a pattern or sample packet: 2 kg.",
      "Maximum weight of an ordinary inland parcel: 35 kg.",
      "Prescribed size of a postcard: 14 x 9 cm.",
      "Letter cards cannot contain any enclosure.",
      "On a postcard the address occupies one half and the communication the other.",
      "Picture postcards and reply postcards are permitted forms of the postcard.",
      "Books, papers and periodicals embossed for the blind travel free or at concessional rates.",
      "Registered newspapers get a concessional rate only when the publisher posts them in bulk.",
      "Coins, bullion, jewellery and precious stones cannot be sent in ordinary mail (Clause 17).",
    ],
    extendedRules: [
      {
        ruleNumber: "PO Guide Part I, Section II — Book packet contents",
        ruleText:
          "A book packet must not contain any letter or other form of personal communication; it may contain only printed books, journals, periodicals and similar printed matter.",
        plainExplanation:
          "The concessional rate exists because printed matter is open to inspection. Slip a personal note inside and the article becomes a letter — at letter postage.",
        source: "PO Guide Part I, Section II — Packets",
      },
      {
        ruleNumber: "PO Guide Part I, Section II — Reply postcard",
        ruleText:
          "A reply postcard consists of two attached cards divided by a perforated line; the second card is detached by the receiver and used as the prepaid reply.",
        plainExplanation:
          "One purchase, two journeys. The sender prepays both the question and the answer — an old but still examined device.",
        source: "PO Guide Part I, Section II — Letter Post",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 141 — Newspaper registration condition",
        ruleText:
          "Registration of a newspaper for concessional transmission requires the publisher to file a declaration and submit two copies of each issue.",
        plainExplanation:
          "The concession is a contract: show the Department every issue, keep the title registered, and the bulk rate is yours.",
        source: "PO Guide Part I, Clauses 132-141 (Periodicals)",
      },
    ],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question:
          "Which postal article is a single card on which the address is written on one half and the communication on the other?",
        answer: "Postcard",
        explanation:
          "A postcard is open correspondence of prescribed size (14 x 9 cm). A letter card, in contrast, folds shut with the message inside.",
      },
      {
        year: 2018,
        examCode: "POSTMAN_MG",
        question: "The maximum weight of a book packet is:",
        answer: "5 kg",
        explanation:
          "Book packets (printed books, journals, periodicals) may weigh up to 5 kg. Pattern and sample packets are limited to 2 kg, letters to 2 kg and parcels to 35 kg.",
      },
      {
        year: 2020,
        examCode: "MTS",
        question:
          "Books, papers and periodicals embossed for the use of the blind are transmitted by post:",
        answer: "Free of postage (or at concessional rates)",
        explanation:
          "Blind literature enjoys the strongest concession in the tariff, in keeping with a long-standing international convention.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 3 — Registration of Postal Articles
  // ==========================================================================
  {
    chapterId: "ch-03-registration-of-articles",
    manualVault: [
      {
        label: "PO Guide Part I, Clauses 162-171 — The registration receipt",
        extract:
          "On payment of the registration fee the sender is given a receipt bearing the registration number of the article; this receipt is the proof of posting and must be produced for any enquiry or claim.",
        decode:
          "The small printed slip (Form FR-1) is the single most important document in registered post. Lose it and you cannot enquire, trace or claim — it is your ticket, your boarding pass and your insurance certificate all in one.",
        source: "PO Guide Part I, Clauses 162-171 (Registration)",
      },
      {
        label: "PO Guide Part I — Acknowledgement due (A/D)",
        extract:
          "For an additional fee (Rs 5) the sender may have an acknowledgement card attached to the registered article; on delivery the addressee signs and dates the card, which is then returned to the sender.",
        decode:
          "Registration proves you posted; A/D proves he received. The green card travels with the article, collects the addressee's signature at the door, and comes back to you — written, signed confirmation of delivery.",
        source: "PO Guide Part I — Registration",
      },
      {
        label: "PO Guide Part I — Transmission of registered articles",
        extract:
          "Registered articles travel in sealed registered bundles accompanied by a registered list; at every exchange the receiving officer counts the articles against the list and signs, and any mismatch is investigated immediately.",
        decode:
          "Every time your registered letter changes hands, an officer counts and signs for it. That signature trail is the chain of custody — the legal spine of the whole service.",
        source: "PO Guide Part I — Registration",
      },
      {
        label: "PO Guide Part I — Delivery of registered articles",
        extract:
          "Registered articles are delivered to the addressee in person against signature (or thumb impression attested by a witness for illiterate addressees); if the addressee is absent, an intimation slip is dropped and the article is retained for 7 days.",
        decode:
          "No letterbox drops for registered mail. The postman must meet the addressee, take a signature or a witnessed thumb impression, and if nobody is home, the article waits exactly 7 days at the office.",
        source: "PO Guide Part I — Registration",
      },
      {
        label: "PO Guide Part I — Compensation for registered articles",
        extract:
          "Compensation for loss of a registered article is payable up to the prescribed limit (Rs 1,000 for ordinary registered articles) on application within six months of booking, supported by the original receipt.",
        decode:
          "The fee buys accountability, not full insurance: Rs 1,000 is the ceiling for ordinary registered articles. For a Rs 80,000 ring, registration alone is the wrong product — insure it.",
        source: "PO Guide Part I, Clauses 162-171 (Registration)",
      },
      {
        label: "PO Guide Part I — When compensation is refused",
        extract:
          "No compensation is payable where the loss arose from force majeure (flood, fire, riot), where the article contained prohibited contents, where the loss was due to the sender's own faulty packing, or where the claim is time-barred.",
        decode:
          "The Department pays for its own failures, not for acts of God, illegal postings or bad packing. And the six-month door shuts firmly — a late claim fails even if the loss is proven.",
        source: "PO Guide Part I — Registration",
      },
      {
        label: "PO Guide Part I — Late fee on registration",
        extract:
          "Registered articles presented after the prescribed cut-off time are accepted on payment of a late fee, and are dispatched the same day.",
        decode:
          "Miss the cut-off and you do not lose the day — you only pay extra. Booking after the FINAL dispatch time is what costs you a day.",
        source: "PO Guide Part I — Registration",
      },
    ],
    factTables: [
      {
        title: "Registration fees and limits",
        columns: ["Item", "Amount / limit", "Note"],
        rows: [
          ["Registration fee (ordinary)", "Rs 19 per article", "Prepaid at booking, along with postage"],
          ["Acknowledgement (A/D) fee", "Rs 5", "Optional; green card returned with addressee's signature"],
          ["Late fee", "Prescribed extra fee", "For articles booked after the cut-off time"],
          ["Compensation limit", "Rs 1,000", "Ordinary registered articles (or actual value if less)"],
          ["Claim time limit", "6 months from booking", "With the original receipt"],
          ["Retention at delivery office", "7 days", "After the first intimation slip"],
        ],
        note: "The fee is per article; compensation arises only on loss — do not confuse the two numbers.",
        source: "PO Guide Part I, Clauses 162-171",
        tone: "rose",
      },
      {
        title: "Ordinary post vs registered post",
        columns: ["Feature", "Ordinary post", "Registered post"],
        rows: [
          ["Proof of posting", "None (letterbox drop)", "Receipt with unique registration number"],
          ["Mode of posting", "Letterbox or counter", "Counter only — never a letterbox"],
          ["Record in transit", "None", "Entered in register; list signed at every exchange"],
          ["Delivery", "Dropped in letterbox / handed over", "Personal, against signature (thumb + witness if illiterate)"],
          ["Compensation for loss", "Not payable", "Up to Rs 1,000 (declared value if insured)"],
          ["If addressee absent", "—", "Intimation slip; article held 7 days"],
        ],
        source: "PO Guide Part I, Clauses 162-171",
        tone: "teal",
      },
    ],
    caseStudies: [
      {
        title: "The marksheet that vanished",
        story:
          "Ravi drops his original degree certificate into a street letterbox — no receipt, no number, no record. It never reaches the recruiter, and when he complains, the office can only shrug: there is no proof the article was ever posted, so there is nothing to trace and nothing to claim. His neighbour who registered the same document that week had a receipt, a traceable number, and a compensation route if it were lost.",
        lesson:
          "Registration converts a hope into an enforceable contract — proof of posting, chain of custody, and a claim route.",
      },
      {
        title: "The eighth day",
        story:
          "A registered letter for Mr. Iyer arrives while he is on a pilgrimage. The postman drops an intimation slip on day one and the article is held at the office. Mr. Iyer's son sees the slip on day six but forgets, and returns with his father on day eight — the article has already left as 'Unclaimed' for the Returned Letter Office. The family must now wait for it to come back to the sender and be re-sent.",
        lesson:
          "The 7-day retention clock starts with the first intimation — collect within the week or the article starts its journey back.",
      },
    ],
    examTraps: [
      "Registration FEE (Rs 19, per article, always payable) vs registration COMPENSATION (Rs 1,000, payable only on loss) — the fee buys accountability, not cover.",
      "Registered articles can never be posted in a letterbox — they must be presented at the counter (Clause 165).",
      "Compensation for ordinary registered articles is capped at Rs 1,000 — full value cover requires insurance.",
      "The A/D card returns AFTER delivery — it is proof of delivery, while the receipt is proof of posting. Two different proofs.",
      "The claim window is 6 months from booking — a proven loss outside the window still gets nothing.",
      "Compulsory registration covers cash, gold, jewellery, precious stones and insured articles — posting these unregistered is an offence, not a mere irregularity.",
    ],
    rapidFire: [
      "Registration is governed by clauses 162-171 of the PO Guide Part I.",
      "Registration fee for an ordinary registered article: Rs 19.",
      "Acknowledgement (A/D) fee: Rs 5.",
      "Compensation limit for loss of an ordinary registered article: Rs 1,000.",
      "Compensation claims must be filed within 6 months of booking.",
      "An undelivered registered article is retained at the delivery office for 7 days.",
      "Registered articles must be presented at the counter — never dropped in a letterbox.",
      "The registration receipt issued to the sender is Form FR-1.",
      "Registered articles travel in sealed bundles with a registered list (Form AR-1).",
      "Both postage and registration fee must be prepaid at booking.",
      "Cash, gold, jewellery and precious stones must be sent by registered post (insured where valuables are involved).",
      "An illiterate addressee gives a thumb impression, attested by a witness, at delivery.",
    ],
    extendedRules: [
      {
        ruleNumber: "PO Guide Part I, Clauses 162-171 — The registered list",
        ruleText:
          "Registered articles are transmitted in sealed bundles with a list showing each article; the receiving officer at every exchange counts the articles against the list and signs, and any discrepancy is investigated immediately.",
        plainExplanation:
          "The count-and-sign ritual at every handover is what makes a registered article traceable — the paper trail never breaks.",
        source: "PO Guide Part I, Clauses 162-171 (Registration)",
      },
      {
        ruleNumber: "PO Guide Part I — Bars to compensation",
        ruleText:
          "Compensation is not payable where the loss was caused by force majeure, by the article containing prohibited contents, by the sender's own defective packing, or where the application is made after the prescribed time.",
        plainExplanation:
          "The Department pays only for Department failures — not for floods, forbidden contents, bad packing or late claims.",
        source: "PO Guide Part I — Registration",
      },
      {
        ruleNumber: "PO Guide Part I — Enquiry about registered articles",
        ruleText:
          "The sender of a registered article may make an enquiry regarding its disposal on production of the receipt, and the offices along the route certify its movement.",
        plainExplanation:
          "Armed with the receipt, you can set the whole chain of offices looking — each one certifies whether the article passed through its hands.",
        source: "PO Guide Part I — Registration",
      },
    ],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question:
          "Which form is issued to the sender as a receipt when an article is registered at the counter?",
        answer: "Form FR-1",
        explanation:
          "The registration receipt bears the unique registration number and is the only proof of posting — required for enquiries and compensation claims.",
      },
      {
        year: 2017,
        examCode: "POSTMAN_MG",
        question: "A registered article is delivered:",
        answer:
          "To the addressee personally, against his signature in the delivery book (thumb impression with witness if illiterate)",
        explanation:
          "Registered articles are never dropped in a letterbox; personal delivery with a recorded signature completes the chain of custody.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question: "The registration fee is charged:",
        answer: "Per article, in addition to postage, and must be prepaid",
        explanation:
          "Both the postage and the registration fee are prepaid at booking (Clause 164); the fee is for each registered article.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 4 — Postage & Payment Methods
  // ==========================================================================
  {
    chapterId: "ch-04-postage-payment-methods",
    manualVault: [
      {
        label: "PO Guide Part I — Cancellation of stamps",
        extract:
          "Postage stamps affixed on an article are cancelled with the date stamp at the time of booking so that they cannot be used again.",
        decode:
          "The wavy lines and round date mark are not decoration — they 'kill' the stamp so it can never be peeled off and reused. An unstamped, uncancelled article has no proof of payment.",
        source: "PO Guide Part I — Postage",
      },
      {
        label: "PO Guide Part I — How a franking machine works",
        extract:
          "A licensee prepays the post office for a meter setting; as each article is fed through the licensed machine, it prints an impression showing the date, value and licence number, and the meter reading rises; franked articles must be posted on the same day, with the impression in indelible ink — red for first-class and green for second-class mail.",
        decode:
          "Think of the machine as a prepaid wallet that stamps instead of paying cash. Every print is numbered and traceable to a licence — and it dies at midnight: frank today, post today.",
        source: "PO Guide Part I, Clause 11 (Franking)",
      },
      {
        label: "PO Guide Part I — Postage Deposit Account",
        extract:
          "Bulk mailers may open a Postage Deposit Account with the post office (minimum deposit Rs 5,000); the postage due on articles posted is debited against the account on verification of the daily statement.",
        decode:
          "For a bank sending fifty thousand notices, licking stamps is impossible. Instead it parks money with the post office, files a daily statement of postings, and the office keeps debiting the pot after checking the physical mail.",
        source: "PO Guide Part I — Postage",
      },
      {
        label: "PO Guide Part I — Non-postal stamps",
        extract:
          "Charity stamps, revenue stamps, court-fee stamps and foreign stamps have no postal value in India; an article bearing such stamps is treated as unpaid and charged double the deficient postage on delivery.",
        decode:
          "To the post office, a court-fee stamp is just a pretty picture. Using one does not pay postage — it makes the article unpaid, and the addressee is asked to pay double the missing postage.",
        source: "PO Guide Part I — Postage",
      },
      {
        label: "PO Guide Part I — Franking licence procedure",
        extract:
          "A business obtains a franking machine licence from India Post by applying online, attaching the business registration certificate and a passport-size photograph with the fee, and submitting at the nearest post office; approval usually takes about 15 days, after which the machine may be bought from India Post or an authorised dealer, or the subscription franking service may be used instead.",
        decode:
          "Five steps, a fortnight, one licence. Those not wanting to buy a machine can simply rent the service — India Post franking for you, paid by volume.",
        source: "India Post — Franking Solution for business customers",
      },
      {
        label: "PO Guide Part I — Refunds of postage",
        extract:
          "Postage stamps once sold are not refunded; an unused franking meter setting may be refunded on payment of a small administrative fee; a Postage Deposit Account may be closed and the balance refunded on request.",
        decode:
          "Stamps are like cinema tickets — bought is bought. But money parked in a meter or a deposit account remains yours and can be withdrawn (minus a small fee for the meter).",
        source: "PO Guide Part I — Postage",
      },
      {
        label: "PO Guide Part I — Prepayment in cash",
        extract:
          "Where individual stamping is impractical, the sender may pay the total postage in cash at the counter for a bulk drop, the articles being marked as postage prepaid in cash.",
        decode:
          "The rarest method: no stamps, no meter, no account — one cash payment for the whole pile, and the office stamps them 'Postage Prepaid Cash'.",
        source: "PO Guide Part I — Postage",
      },
    ],
    factTables: [
      {
        title: "Ways to pay postage",
        columns: ["Method", "Best for", "How it works", "Watch-out"],
        rows: [
          ["Postage stamps", "Individuals, low volume", "Affix stamps; cancelled at booking", "Spoilt or defaced stamps not accepted"],
          ["Prepaid postal stationery", "Individuals, small business", "Postage printed on the envelope/card itself", "Fixed denominations only"],
          ["Franking machine", "Medium business", "Licensed meter prints value, date and licence number", "Red = first class, green = second class; post the same day"],
          ["Postage Deposit Account", "Bulk mailers (banks, LIC, government)", "Deposit Rs 5,000 minimum; daily statement; account debited", "Balance must be maintained"],
          ["Prepayment in cash", "Bulk drop-offs", "Total paid at counter; articles marked prepaid in cash", "Exceptional use"],
        ],
        source: "PO Guide Part I, Clauses 9-14",
        tone: "violet",
      },
      {
        title: "Stamp validity quick table",
        columns: ["What is affixed", "Status"],
        rows: [
          ["Genuine adhesive postage stamp", "Valid prepayment — cancelled at booking"],
          ["Spoilt, torn, soiled or washed stamp", "Not accepted in prepayment — replace it"],
          ["Revenue / court-fee / charity / foreign stamp", "No postal value — article treated as UNPAID"],
          ["Article treated as unpaid", "Addressee charged DOUBLE the deficient postage on delivery"],
          ["Fictitious (counterfeit) stamp", "Criminal offence under the Indian Post Office Act — for maker, seller and user"],
        ],
        note: "Spoilt means refused; counterfeit means prosecuted — two very different consequences.",
        source: "PO Guide Part I, Clauses 13-14",
        tone: "rose",
      },
    ],
    caseStudies: [
      {
        title: "Five lakh notices, zero stamps",
        story:
          "LIC's regional office must dispatch premium notices to five lakh policyholders in one week. Sticking stamps would need a small army. Instead, it opens a Postage Deposit Account with the post office, deposits the required amount, and files a daily statement of articles and value. The office verifies the statements against the physical mail and debits the account — no stamps, no meter, full audit trail.",
        lesson:
          "Volume decides the payment method: stamps for the one-letter customer, deposit accounts for the bulk mailer.",
      },
      {
        title: "The court-fee stamp letter",
        story:
          "A litigant short of postage stamps affixes a Rs 5 court-fee stamp, reasoning that 'a stamp is a stamp'. The article is treated as unpaid, and the addressee — his own lawyer — is asked to pay double the deficient postage before receiving it. The embarrassed litigant learns that only Department-issued postage stamps have postal value.",
        lesson:
          "Only postal stamps pay postage; every other stamp makes the article unpaid, at double the deficiency.",
      },
    ],
    examTraps: [
      "Postage stamps vs revenue/court-fee stamps — only Department-issued postal stamps prepay postage; the rest invite double the deficient postage.",
      "Franking colours: RED = first-class mail (letters), GREEN = second-class (printed papers, periodicals). Candidates reverse them under pressure.",
      "Rs 5,000 is the MINIMUM DEPOSIT for a Postage Deposit Account — it is a prepaid balance, not a fee and not a charge.",
      "Franked articles must be posted the SAME DAY they are franked — a next-day posting is a violation.",
      "Spoilt stamp (refused) vs counterfeit stamp (prosecution) — very different consequences for very different stamps.",
      "Prepayment of postage is desirable in all cases but COMPULSORY for registered, insured and value-payable articles (Clause 9).",
    ],
    rapidFire: [
      "Postage is the price charged for carrying an article from the office of posting to the office of delivery.",
      "Postage is calculated on the type of article, the weight slab and — for some categories — the distance.",
      "Prepayment of postage is desirable in all cases and compulsory for registered, insured and VPP articles.",
      "Stamps affixed on articles are cancelled with the date stamp so they cannot be reused.",
      "Pre-stamped envelopes, letter cards and postcards are postal stationery.",
      "Franked impressions in red indicate first-class mail; green indicates second-class mail.",
      "A franking machine licence application usually takes about 15 days to process.",
      "The minimum deposit for a Postage Deposit Account is Rs 5,000.",
      "Spoilt or defaced stamps are not accepted in prepayment of postage.",
      "Charity, revenue, court-fee and foreign stamps have no postal value in India.",
      "An article bearing a non-postal stamp is charged double the deficient postage on delivery.",
      "Making, selling or using fictitious stamps is punishable under the Indian Post Office Act.",
    ],
    extendedRules: [
      {
        ruleNumber: "PO Guide Part I — Same-day rule for franked mail",
        ruleText:
          "Franked articles must be posted on the same day as franking, and the franked impression must be made in indelible ink.",
        plainExplanation:
          "A franked impression is a dated receipt printed by machine; it expires the day it is printed, which is why the mail must move the same day.",
        source: "PO Guide Part I, Clause 11 (Franking)",
      },
      {
        ruleNumber: "PO Guide Part I — Postage Deposit Accounts",
        ruleText:
          "Bulk mailers may prepay postage through a Postage Deposit Account maintained with the post office, which is debited against verified daily statements of postings.",
        plainExplanation:
          "The account works like a prepaid wallet for postage — verified consumption, debited daily, refundable on closure.",
        source: "PO Guide Part I — Postage",
      },
      {
        ruleNumber: "PO Guide Part I — Refunds",
        ruleText:
          "Postage stamps once sold are not refunded, but an unused franking meter setting may be refunded on payment of a small administrative fee, and a deposit account balance is refunded on closure.",
        plainExplanation:
          "Bought stamps stay bought; parked money comes back. The rule distinguishes a purchase from a deposit.",
        source: "PO Guide Part I — Postage",
      },
    ],
    extraPyqs: [
      {
        year: 2020,
        examCode: "MTS",
        question: "Franked articles must be posted:",
        answer: "On the same day they are franked",
        explanation:
          "The franked impression carries the date and licence number and is valid for same-day posting only; the impression must be in indelible ink.",
      },
      {
        year: 2018,
        examCode: "POSTMAN_MG",
        question:
          "Which of the following has postal value in India? (a) court-fee stamp (b) revenue stamp (c) foreign postage stamp (d) adhesive postage stamp issued by the Department",
        answer: "(d) Adhesive postage stamp issued by the Department",
        explanation:
          "Court-fee, revenue, charity and foreign stamps have no postal value; an article bearing them is treated as unpaid and charged double the deficient postage on delivery.",
      },
      {
        year: 2021,
        examCode: "MTS",
        question:
          "A business wants to frank its own mail. The FIRST step it must take is to:",
        answer:
          "Obtain a franking machine licence from India Post (online application, documents and fee submitted at the nearest post office)",
        explanation:
          "The machine comes only after the licence — approval usually takes about 15 days; the machine may then be bought from India Post or an authorised dealer, or the subscription franking service used instead.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 5 — Conditions for Transmission by Post
  // ==========================================================================
  {
    chapterId: "ch-05-conditions-for-transmission",
    manualVault: [
      {
        label: "PO Guide Part I — Prohibited articles",
        extract:
          "No person shall send by post any explosive, inflammable or dangerous substance, any obscene article, print or photograph, any lottery ticket or advertisement of a lottery, any article whose transmission is prohibited by law, or any live animal (except as permitted); posting a prohibited article is an offence.",
        decode:
          "Prohibited means never — no fee, no packing, no permit can make it postable. The list protects three things: postal staff, the other mail in the bag, and the law of the land.",
        source: "PO Guide Part I — Conditions for Transmission",
      },
      {
        label: "PO Guide Part I — The live-creatures exception",
        extract:
          "Live bees, leeches, silkworms and parasites and destroyers of noxious insects for scientific purposes may be transmitted by post, under permit from the Head of the Circle and prescribed packing.",
        decode:
          "The only 'livestock' the post carries. Note the double gate: the creature must be on the permitted list AND travel under a proper permit — bees without a permit are as unacceptable as puppies.",
        source: "PO Guide Part I — Conditions for Transmission",
      },
      {
        label: "PO Guide Part I — Packing of liquids and fragile articles",
        extract:
          "Liquids must be packed in double containers with absorbent material between them; fragile articles must be marked 'FRAGILE' on all sides and cushioned; perishable articles must be packed in ventilated packing and marked 'PERISHABLE'.",
        decode:
          "One bottle inside another, with cotton in between — so even if the inner one cracks, nothing leaks onto your neighbour's letters. Marks like FRAGILE and PERISHABLE are handling instructions for every pair of hands en route.",
        source: "PO Guide Part I, Clause 15 (Packing)",
      },
      {
        label: "PO Guide Part I, Clause 26 — Superscription and addressing",
        extract:
          "The address shall be written in a complete and legible manner, in ink or typed, with the PIN code; the sender's name and address shall be written on the back or the flap; no code, cipher or indecipherable marks are permitted.",
        decode:
          "Six-digit PIN at the bottom, sender on the back, and a human-readable address — this is what lets a machine or a sorter send your article to the right town the first time. Miss the PIN and the article is 'incompletely addressed'.",
        source: "PO Guide Part I, Clause 26 (Addressing)",
      },
      {
        label: "PO Guide Part I — Right of inspection",
        extract:
          "The Department reserves the right to open and inspect any article to verify its contents, in the presence of the sender where possible; refusal to permit inspection results in refusal of booking.",
        decode:
          "The counter question 'What is inside?' is not curiosity — it is the law. If you will not say or show, the article does not enter the system.",
        source: "PO Guide Part I — Conditions for Transmission",
      },
      {
        label: "PO Guide Part I — Consequences of violation",
        extract:
          "A prohibited article detected in transit is detained and the sender is informed and may face prosecution; a restricted article sent without complying with the conditions is returned to the sender with the reason noted.",
        decode:
          "Two different fates: prohibited articles bring detention and possible prosecution; non-compliant restricted articles simply come home. Know which is which.",
        source: "PO Guide Part I — Conditions for Transmission",
      },
      {
        label: "PO Guide Part I — Infected articles and service mail",
        extract:
          "Articles infected with a communicable disease shall not be transmitted without proper disinfection; government departments may send certain restricted articles (such as arms for police or medical samples) under special service stamps and separate rules.",
        decode:
          "Disease-carrying articles are barred unless disinfected, and the Government can use its own lanes for its own needs — the rules for the public and for service mail are not identical.",
        source: "PO Guide Part I — Conditions for Transmission",
      },
    ],
    factTables: [
      {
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
          ["Perishable articles", "Restricted", "Ventilated packing and 'PERISHABLE' marking"],
        ],
        note: "Prohibited = never, under any condition. Restricted = yes, if the stated condition is met.",
        source: "PO Guide Part I, Clause 17 and related conditions",
        tone: "orange",
      },
      {
        title: "Weight and size limits before booking",
        columns: ["Article", "Limit"],
        rows: [
          ["Letter", "2 kg"],
          ["Postcard", "14 x 9 cm (prescribed size)"],
          ["Book packet", "5 kg"],
          ["Pattern and sample packet", "2 kg"],
          ["Parcel", "35 kg"],
          ["Parcel size", "1 m any one dimension; 1.5 m for length + girth"],
        ],
        note: "The address must carry the 6-digit PIN code — introduced in 1972 and mandatory ever since.",
        source: "PO Guide Part I — Conditions for Transmission",
        tone: "emerald",
      },
    ],
    caseStudies: [
      {
        title: "The perfume that could not be cured by packing",
        story:
          "A student wants to send his sister a bottle of perfume for her birthday. The counter PA refuses it outright: perfume is inflammable, and inflammable substances are PROHIBITED — no packing, fee or declaration can make them acceptable. The student then asks about the gold ring in his other pocket; that, the PA explains, is merely RESTRICTED: it can travel, but only by insured post with declared value. Two articles, two different doors.",
        lesson:
          "Prohibited means no conditions can help; restricted means conditions must be met — never confuse the two lists.",
      },
      {
        title: "The single-packed shampoo",
        story:
          "A small-scale seller presents a parcel of shampoo bottles, each wrapped in a single thin polythene. The PA refuses to book it as packed: liquids must travel in double containers with absorbent material between the two layers, so that a breakage inside cannot leak onto other mail in the bag. The seller returns with screw-capped bottles inside sealed polythene, cushioned with absorbent padding in a stout outer box — and the parcel is accepted.",
        lesson:
          "For liquids, packing in double containers with absorbent material is a booking condition, not a suggestion.",
      },
    ],
    examTraps: [
      "Prohibited vs restricted — prohibited can NEVER be posted (no cure); restricted CAN be posted on stated conditions (insured post, permit, prescription).",
      "Live animals are prohibited, but bees, leeches, silkworms and scientific parasites are the permitted exception — and even they need a permit from the Head of the Circle.",
      "Gold and jewellery: INSURED post is compulsory — registration alone is not enough for valuables.",
      "Three '2-5' numbers in one trap: letter 2 kg, book packet 5 kg, pattern/sample packet 2 kg — and parcel 35 kg.",
      "A missing PIN code makes the article 'incompletely addressed' — liable to delay or return, not to a fine.",
      "Train or steamer letter boxes accept only PREPAID UNREGISTERED articles (subject to late fee) — never registered, insured or parcel articles.",
    ],
    rapidFire: [
      "Explosive, inflammable and dangerous substances can never be posted.",
      "Obscene articles and lottery tickets are prohibited articles.",
      "Live animals are prohibited except bees, leeches, silkworms and permitted scientific parasites.",
      "Permitted live creatures still require a permit from the Head of the Circle.",
      "Gold coin, bullion, jewellery and precious stones travel only by insured post.",
      "Medicines require a valid prescription and proper packing.",
      "Perishable articles must be marked 'PERISHABLE' and packed to survive transit.",
      "Liquids must be packed in double containers with absorbent material in between.",
      "Fragile articles must be marked 'FRAGILE' on all sides.",
      "Maximum weights: letter 2 kg, book packet 5 kg, sample packet 2 kg, parcel 35 kg.",
      "The PIN code has 6 digits and was introduced in 1972.",
      "The Department reserves the right to open and inspect any article; refusal to permit inspection means refusal of booking.",
    ],
    extendedRules: [
      {
        ruleNumber: "PO Guide Part I — Infected articles",
        ruleText:
          "No article infected with a communicable disease shall be transmitted by post unless properly disinfected and certified.",
        plainExplanation:
          "A letter from a sickroom can carry disease to a postman's hands — disinfection first, transmission after.",
        source: "PO Guide Part I — Conditions for Transmission",
      },
      {
        ruleNumber: "PO Guide Part I — Superscription rules",
        ruleText:
          "An article shall not bear any code, cipher or indecipherable marks, nor any defamatory, obscene or political slogan; the address must be written in ink or typed, not in pencil.",
        plainExplanation:
          "The cover is public property in transit — anything that misleads a sorter or offends a reader disqualifies the article.",
        source: "PO Guide Part I, Clause 26 (Addressing)",
      },
      {
        ruleNumber: "PO Guide Part I — Service mail exception",
        ruleText:
          "Government departments may send certain restricted articles (such as arms and ammunition for police, or medical samples for health departments) under special service stamps and special packaging, subject to separate rules.",
        plainExplanation:
          "The police rifle and the hospital sample travel by post — but under the Government's own rulebook, not the public's.",
        source: "PO Guide Part I — Conditions for Transmission",
      },
    ],
    extraPyqs: [
      {
        year: 2019,
        examCode: "MTS",
        question:
          "Which of the following live creatures may be sent by post under a permit from the Head of the Circle? (a) a dog (b) bees (c) a parrot (d) a rabbit",
        answer: "Bees",
        explanation:
          "Live animals are prohibited, with a narrow exception: bees, leeches, silkworms and parasites/destroyers of noxious insects for scientific purposes may be transmitted under permit and prescribed packing.",
      },
      {
        year: 2016,
        examCode: "POSTMAN_MG",
        question: "Liquids sent by post must be packed:",
        answer: "In double containers with absorbent material between them",
        explanation:
          "The double packing ensures that even if the inner container breaks, the absorbent layer prevents leakage onto other mail in the bag.",
      },
      {
        year: 2021,
        examCode: "MTS",
        question:
          "At the counter, a sender refuses to allow inspection of the contents of his packet. The postal assistant will:",
        answer: "Refuse to book the article",
        explanation:
          "The Department reserves the right to open and inspect any article to verify contents; refusal to permit inspection results in refusal of booking.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 6 — Posting & Delivery
  // ==========================================================================
  {
    chapterId: "ch-06-posting-and-delivery",
    manualVault: [
      {
        label: "PO Guide Part I — Letterbox clearances",
        extract:
          "Letterboxes are fixed at all post offices and prominent public places, and each carries a label showing its clearance times — usually three to four times a day in cities and once or twice in rural areas; the box is emptied by the Box Detaching Assistant or the postman and the contents carried to the parent office in a locked bag.",
        decode:
          "The timing label on a letterbox is a promise: cleared at these hours, no exceptions. Miss the last clearance and your letter sleeps in the box overnight — the date stamp it will bear is tomorrow's.",
        source: "PO Guide Part I — Posting",
      },
      {
        label: "PO Guide Part I — The date stamp",
        extract:
          "All articles, whether collected from letterboxes or booked at the counter, are stamped at the parent office with the date stamp, which shows the office name, date and hour of stamping; unstamped or post-dated articles are liable to be returned.",
        decode:
          "The round black mark is the article's birth certificate in the system. It fixes the official date of posting — the date on which every guarantee and time limit begins to run.",
        source: "PO Guide Part I — Posting",
      },
      {
        label: "PO Guide Part I — Late fee cut-off vs final dispatch",
        extract:
          "Each office prescribes a late-fee cut-off time (typically about 30 minutes before closing): articles booked after it attract a late fee but are still dispatched the same day; articles booked after the final dispatch time wait for the next dispatch.",
        decode:
          "Two different lines in the day. Cross the first and you pay for speed; cross the second and you lose the day. Knowing which line you crossed tells you where your article is tonight.",
        source: "PO Guide Part I — Posting",
      },
      {
        label: "PO Guide Part I — Delivery of unregistered articles",
        extract:
          "Unregistered articles are delivered by being dropped into the addressee's letterbox where one exists, or handed over personally; registered articles are delivered personally against the addressee's signature in the delivery book.",
        decode:
          "Two classes of mail, two kinds of delivery: ordinary mail touches the letterbox, accountable mail touches the hand. The signature is the difference between the two worlds.",
        source: "PO Guide Part I — Delivery",
      },
      {
        label: "PO Guide Part I — The intimation slip (Form MS-3)",
        extract:
          "If the addressee of a registered article is absent, an intimation slip is dropped and the article is retained at the office for 7 days for collection; if still undelivered, it is returned to the sender.",
        decode:
          "The slip is the article's calling card: 'Your registered article is waiting — 7 days only.' The clock runs from the first intimation, not from the customer's convenience.",
        source: "PO Guide Part I — Delivery",
      },
      {
        label: "PO Guide Part I — After-hours and special delivery",
        extract:
          "For very urgent articles, the postmaster may authorise delivery outside normal hours on payment of a special fee; Speed Post articles are delivered on priority, and in cash-on-delivery parcels the postman collects the price and issues a receipt before handing over the parcel.",
        decode:
          "The mail day has official overtime — a fee can open the door after hours. And in COD, the postman is not just a carrier but a cashier: cash first, parcel second, receipt always.",
        source: "PO Guide Part I — Delivery",
      },
    ],
    factTables: [
      {
        title: "How articles enter the system (posting)",
        columns: ["Article", "How it must be posted", "Why"],
        rows: [
          ["Ordinary letter / postcard", "Letterbox or counter", "No receipt or record needed"],
          ["Registered article", "Counter only", "Receipt issued; article entered in register"],
          ["Insured article", "Counter only, sealed at the counter", "Value declared and covered"],
          ["Value-payable (VPP) article", "Counter only", "Amount to be collected from addressee"],
          ["Parcel", "Parcel counter only", "Weighed, examined and booked"],
        ],
        note: "Rule of thumb: if the service gives a receipt, the article cannot enter by letterbox.",
        source: "PO Guide Part I — Posting",
        tone: "teal",
      },
      {
        title: "How articles leave the system (delivery)",
        columns: ["Situation", "What the postman does", "Time limit"],
        rows: [
          ["Addressee present — unregistered article", "Drops it in the letterbox / hands it over", "—"],
          ["Addressee present — registered article", "Personal delivery against signature in the delivery book", "—"],
          ["Addressee absent — registered article", "Drops intimation slip (Form MS-3); article held at office", "7 days"],
          ["Addressee refuses delivery", "Endorses 'Refused' with date (witness where possible); returns via RLO", "—"],
          ["Urgent article after hours", "Delivery authorised by the postmaster against a special fee", "—"],
        ],
        source: "PO Guide Part I, Clauses 35-37 (Delivery)",
        tone: "amber",
      },
    ],
    caseStudies: [
      {
        title: "The 5:15 appeal",
        story:
          "A trader finishes an appeal letter at 5 PM and drops it into the street letterbox at 5:15 — fifteen minutes after the last clearance. The letter lies in the box all night, receives the next morning's date stamp, and misses that day's mail van as well. When the appeal reaches the authority, the deadline has passed by one day — the exact day the letter spent sleeping in the box.",
        lesson:
          "The official date of posting follows the letterbox clearance, not the moment of dropping — post before the last clearance.",
      },
      {
        title: "The neighbour who could not sign",
        story:
          "A postman reaches a house with a registered article; the elderly addressee is out and only a neighbour is present. The neighbour offers to take the article, but the postman declines: delivery is complete only when the article reaches the addressee or his authorised agent. He drops an intimation slip instead, and the addressee collects the article from the office the next day, signing the delivery book there.",
        lesson:
          "A neighbour may witness, but only the addressee or an authorised agent may receive a registered article.",
      },
    ],
    examTraps: [
      "Posting vs delivery — posting gets the article INTO the system, delivery gets it OUT; the syllabus tests both ends separately.",
      "The date stamp is applied at the PARENT OFFICE after clearance — not at the letterbox, not at the moment of dropping.",
      "Late fee does NOT mean next-day dispatch — late-fee articles still go the same day; only articles after the final dispatch time wait.",
      "7-day retention belongs to registered articles awaiting the addressee; parcels follow their own 7-and-15 day schedule (see the parcel chapter).",
      "A refusal must be endorsed with the date (and a witness where possible) — an unendorsed 'Refused' can be legally challenged.",
      "Unregistered articles may be posted in a letterbox; registered, insured, VPP and parcel articles NEVER can.",
    ],
    rapidFire: [
      "Unregistered articles enter by letterbox; registered, insured, VPP and parcel articles enter only over the counter.",
      "City letterboxes are cleared three to four times a day; rural boxes once or twice.",
      "Every letterbox displays its clearance times on a label.",
      "Street letterboxes are emptied by the Box Detaching Assistant (BDA) or the postman.",
      "The date stamp shows the office name, the date and the hour of stamping.",
      "The date stamp establishes the official date of posting.",
      "Unstamped or post-dated articles are liable to be returned.",
      "Registered articles are delivered personally against the addressee's signature.",
      "When the addressee is absent, an intimation slip (Form MS-3) is dropped.",
      "An undelivered registered article is retained at the office for 7 days.",
      "A refused article is endorsed 'Refused' with date and returned through the RLO.",
      "After-hours delivery can be authorised by the postmaster against a special fee.",
    ],
    extendedRules: [
      {
        ruleNumber: "PO Guide Part I — Bagging and dispatch",
        ruleText:
          "Articles are sorted by destination into bundles, each tied with a label showing the destination office, and made over in sealed mail bags bearing labels showing the dispatching office, destination, dispatch number and date, against a receipt.",
        plainExplanation:
          "A mail bag is a sealed, numbered, dated container — every handover is receipted, so a missing bag is noticed within hours.",
        source: "PO Guide Part I — Posting",
      },
      {
        ruleNumber: "PO Guide Part I — Transit custody",
        ruleText:
          "At every interchange the receiving officer counts the bags against the dispatch list and signs for them before onward transmission.",
        plainExplanation:
          "The count-and-sign ritual that protects registered articles protects bags too — the chain of custody never rests.",
        source: "PO Guide Part I — Posting",
      },
      {
        ruleNumber: "PO Guide Part I — Unstamped and post-dated articles",
        ruleText:
          "Articles found unstamped, insufficiently stamped, or bearing a post-dated impression are liable to be returned to the sender.",
        plainExplanation:
          "The stamp on an article is its ticket; a wrong date or missing stamp sends it straight back home.",
        source: "PO Guide Part I — Posting",
      },
    ],
    extraPyqs: [
      {
        year: 2018,
        examCode: "MTS",
        question: "Street letterboxes are emptied by:",
        answer: "The Box Detaching Assistant (BDA) or the postman",
        explanation:
          "The BDA (or the postman on the beat) opens the box at the scheduled clearance time and carries the contents to the parent office in a locked bag.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question:
          "Sealed mail bags are handed over to the mail van or train guard:",
        answer: "Against a receipt, after the receiving officer counts them against the dispatch list",
        explanation:
          "Every interchange of bags is counted and signed for — the signature is the legal proof of custody transfer.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question:
          "An article bearing a post-dated stamp impression is liable to be:",
        answer: "Returned",
        explanation:
          "The date stamp must show the true date of posting; unstamped or post-dated articles do not enter the mail stream and are returned.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 7 — Redirection & Return
  // ==========================================================================
  {
    chapterId: "ch-07-redirection-and-return",
    manualVault: [
      {
        label: "PO Guide Part I, Clauses 61-66 — The redirection request",
        extract:
          "An addressee moving to a new address within India may have his articles redirected by filing a redirection request at the post office serving his old address, specifying the new address, the period (up to one year, renewable) and the family members covered, on payment of the prescribed fee (Rs 200 for one year for individuals).",
        decode:
          "One form, one fee, one year of following mail. The request is filed at the OLD office — the one serving the address you are leaving — not the new one. That detail is a favourite trick.",
        source: "PO Guide Part I, Clauses 61-66 (Redirection)",
      },
      {
        label: "PO Guide Part I, Clause 67 — Redirection postage",
        extract:
          "Redirection of letters and book packets within India is free; for parcels, additional postage at the rate applicable from the old office to the new office is charged and collected on delivery.",
        decode:
          "Light mail follows you for free — the Department simply re-bags it. A parcel is different: real weight travels a real new distance, so somebody must pay the second leg, and that somebody is the addressee at delivery.",
        source: "PO Guide Part I, Clause 67 (Redirection of parcels)",
      },
      {
        label: "PO Guide Part I — What may be redirected",
        extract:
          "Letters, letter cards, postcards, packets and parcels may be redirected; registered newspapers may be redirected for one issue only; insured articles may be redirected only if the new address lies within the same Circle.",
        decode:
          "Everything follows you except two cautious cases: a newspaper only for a single issue, and insured valuables only inside the same Circle — the Department will not let high-value mail hop across Circle boundaries under a simple endorsement.",
        source: "PO Guide Part I — Redirection",
      },
      {
        label: "PO Guide Part I, Clauses 75-80 — Reasons for return",
        extract:
          "Articles which cannot be delivered shall be returned to the sender with the reason endorsed — Not Known, Refused, Unclaimed, Insufficient Address, Postage Due, Addressee Left, or Prohibited Article.",
        decode:
          "Seven endorsements, seven stories: nobody of that name, he said no, he never came, the address was incomplete, the postage was short, he moved away, or the contents were forbidden. The endorsement is the legal reason the article is coming home.",
        source: "PO Guide Part I, Clauses 75-80 (Return)",
      },
      {
        label: "PO Guide Part I — The Returned Letter Office",
        extract:
          "Undeliverable articles are sent to the Returned Letter Office, which examines them, opens them where necessary (in the presence of a gazetted officer) to find the sender's address, and re-dispatches them; articles retained unclaimed are disposed of by destruction or auction after the prescribed period.",
        decode:
          "The RLO is the lost-and-found of the postal world. Opening an article is a serious act — it needs a gazetted officer watching — and even the RLO's shelves are not permanent: after the retention period, printed matter is destroyed and goods of value auctioned.",
        source: "PO Guide Part I — Return of articles",
      },
      {
        label: "PO Guide Part I — Fee for return",
        extract:
          "Return is free for letters and book packets; for parcels and insured articles a return fee equal to the original postage is charged to the sender and collected on delivery of the returned article.",
        decode:
          "Bringing mail home costs nothing when it is light; a returned parcel rides a full second journey, and that fare is billed to the sender — collected when the parcel reaches him.",
        source: "PO Guide Part I — Return of articles",
      },
      {
        label: "PO Guide Part I — Enquiry about non-delivery",
        extract:
          "A sender may make an enquiry about the non-delivery of a registered article; if the article has been returned, the office informs the sender, and if it is still in the system, a search is initiated.",
        decode:
          "The enquiry (Form CP-2) is the sender's weapon: it asks every office on the route to account for the article — returned, in transit, or lost.",
        source: "PO Guide Part I — Return of articles",
      },
    ],
    factTables: [
      {
        title: "Redirection at a glance",
        columns: ["Item", "Rule"],
        rows: [
          ["Application form", "CP-1, filed at the OLD post office"],
          ["Fee (individuals)", "Rs 200 for one year"],
          ["Maximum period", "1 year, renewable"],
          ["Letters and book packets", "Redirected free within India"],
          ["Parcels", "Additional postage from old office to new office, collected on delivery"],
          ["Registered newspapers", "Redirected for one issue only"],
          ["Insured articles", "Redirectable only within the same Circle"],
          ["After the period expires", "Articles returned to sender as 'Addressee Left'"],
        ],
        source: "PO Guide Part I, Clauses 61-81",
        tone: "violet",
      },
      {
        title: "The seven return endorsements",
        columns: ["Endorsement", "Meaning", "Formality"],
        rows: [
          ["Not Known", "Addressee not known at the address", "Witness (neighbour) signs where possible"],
          ["Refused", "Addressee refused to take delivery", "Endorsed with date; witness where possible"],
          ["Unclaimed", "Not collected within the retention period", "Office record of intimation"],
          ["Insufficient Address", "Address incomplete (e.g., no PIN code)", "—"],
          ["Postage Due", "Postage insufficient", "Deficiency noted"],
          ["Addressee Left", "Addressee gone; redirection expired", "—"],
          ["Prohibited", "Contents prohibited", "May lead to detention/prosecution"],
        ],
        note: "Endorsement = the legal reason for return. No endorsement, no valid return.",
        source: "PO Guide Part I, Clauses 75-80",
        tone: "rose",
      },
    ],
    caseStudies: [
      {
        title: "The thirteenth month",
        story:
          "A retired professor moves from Coimbatore to his native village and files a redirection request, paying Rs 200 for one year. For twelve months his journals and letters follow him faithfully. In the thirteenth month, having forgotten the expiry, he waits for an important pension letter — which arrives at Coimbatore, meets an expired redirection, and travels back to the sender as 'Addressee Left'. He must now renew the redirection and ask the sender to re-post.",
        lesson:
          "A redirection lives for one year — renew it before the twelfth month runs out, or incoming mail starts bouncing back.",
      },
      {
        title: "The parcel that could not find its father",
        story:
          "An insured parcel arrives for a name nobody in the building recognises. The postman endorses 'Not Known', obtains a neighbour's signature, and sends it back through the Returned Letter Office. On the parcel's back, the sender's address is smudged beyond reading. The RLO — in the presence of a gazetted officer — opens the parcel, finds an invoice bearing the sender's name and address inside, and re-dispatches it to him.",
        lesson:
          "The sender's address on the back is the article's ticket home — and when it fails, the RLO's opening (before a gazetted officer) is the last resort.",
      },
    ],
    examTraps: [
      "Redirection (forward, to the new address) vs return (backward, to the sender) — opposite directions; the examiner banks on the swap.",
      "The Rs 200 redirection fee is PER YEAR for individuals — not per article, not per month.",
      "Redirection is FREE only for letters and book packets; parcels pay postage for the old-to-new leg.",
      "RLO vs DLO — the Returned Letter Office tries to send undeliverable mail home; the Dead Letter Office receives articles whose sender cannot be traced even after opening.",
      "Insured articles can be redirected only WITHIN the same Circle — a cross-Circle address ends the journey.",
      "'Refused' and 'Not Known' need date and witness where possible; 'Unclaimed' rides on the office's own intimation record.",
    ],
    rapidFire: [
      "Redirection and return are governed by clauses 61-99 of the PO Guide Part I.",
      "The redirection application is Form CP-1.",
      "The redirection fee for individuals is Rs 200 for one year.",
      "Maximum redirection period: one year, renewable.",
      "Letters and book packets are redirected free within India.",
      "Parcel redirection attracts postage from the old office to the new office.",
      "Registered newspapers can be redirected for one issue only.",
      "Insured articles are redirectable only within the same Circle.",
      "Seven return reasons: Not Known, Refused, Unclaimed, Insufficient Address, Postage Due, Addressee Left, Prohibited.",
      "Undeliverable articles pass through the Returned Letter Office (RLO).",
      "The RLO may open an article only in the presence of a gazetted officer.",
      "Articles whose sender cannot be traced even after opening go to the Dead Letter Office.",
    ],
    extendedRules: [
      {
        ruleNumber: "PO Guide Part I — Return fee",
        ruleText:
          "Return of undeliverable articles is free for letters and book packets; for parcels and insured articles a return fee equal to the original postage is recovered from the sender on delivery of the returned article.",
        plainExplanation:
          "The second journey of a heavy article is a real journey — and its fare is billed to the person who sent it.",
        source: "PO Guide Part I — Return of articles",
      },
      {
        ruleNumber: "PO Guide Part I — Enquiry form CP-2",
        ruleText:
          "The sender of a registered article that has not been delivered may file an enquiry; offices along the route certify the movement of the article and the sender is informed of the result.",
        plainExplanation:
          "CP-2 sets the trace machinery in motion — each office on the route must account for the article.",
        source: "PO Guide Part I — Return of articles",
      },
      {
        ruleNumber: "PO Guide Part I — Disposal by the Dead Letter Office",
        ruleText:
          "Articles received in the Dead Letter Office and remaining unclaimed are disposed of after the prescribed retention (about six months) — printed matter by destruction, and goods of value by auction.",
        plainExplanation:
          "Nothing is kept forever: after the retention period the Department legally destroys or auctions what neither sender nor addressee could claim.",
        source: "PO Guide Part I, Clause 81 and related provisions",
      },
    ],
    extraPyqs: [
      {
        year: 2017,
        examCode: "MTS",
        question:
          "The fee for redirection of postal articles for one year for an individual is:",
        answer: "Rs 200",
        explanation:
          "The redirection request (Form CP-1) is filed at the old post office with the prescribed fee of Rs 200 for one year; it is renewable and valid for a maximum of one year at a time.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question: "Registered newspapers can be redirected:",
        answer: "For one issue only",
        explanation:
          "Unlike letters and packets, which follow the addressee for the whole redirection period, registered newspapers are redirected for a single issue only.",
      },
      {
        year: 2021,
        examCode: "MTS",
        question:
          "The Returned Letter Office may open an undeliverable article to find the sender's address only in the presence of:",
        answer: "A gazetted officer",
        explanation:
          "Opening a closed postal article is a serious act; the RLO does it only before a gazetted officer, and if even then no sender is traceable, the article goes to the Dead Letter Office.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 8 — Insurance of Postal Articles
  // ==========================================================================
  {
    chapterId: "ch-08-insurance-of-articles",
    manualVault: [
      {
        label: "PO Guide Part I, Clauses 172-185 — What may be insured",
        extract:
          "Any letter, packet or parcel may be insured except such articles as are prohibited; postcards and letter cards cannot be insured; gold, silver, jewellery, precious stones, currency notes and high-value goods shall be sent only by insured post.",
        decode:
          "Insurance is for articles that can carry a declared value in a sealed cover. An open postcard cannot be sealed or valued, so it is out; a gold ring must not travel any other way. One service excluded, one class of goods compelled — both directions are examined.",
        source: "PO Guide Part I, Clauses 172-185 (Insurance)",
      },
      {
        label: "PO Guide Part I — Declaration of value (Form F-1)",
        extract:
          "The sender must declare the value of the insured article in writing on the prescribed form and pay, in addition to postage and registration fee, an insurance fee of 1 per cent of the declared value, subject to a minimum (Rs 25).",
        decode:
          "The declaration is the contract: write the value, pay 1 per cent of it, and the Department owes you exactly that amount if the article is lost. The fee is small precisely because losses are rare.",
        source: "PO Guide Part I — Insurance",
      },
      {
        label: "PO Guide Part I — Why sealing is done at the counter",
        extract:
          "The insured article must be sealed with the Department's insurance seal at the counter in the presence of the sender; a cover already sealed by the sender is not accepted, so that the Department can verify the contents at booking.",
        decode:
          "Bring it open. The seal is applied by the Department, before your eyes, so that nobody — including the sender — can later dispute what was inside when the seal was set.",
        source: "PO Guide Part I, Clause 176 (Insurance)",
      },
      {
        label: "PO Guide Part I — The insured bag and the Insurance List",
        extract:
          "Insured articles travel in a separate insured bundle inside the mail bag, accompanied by an Insurance List showing each article by number; at every interchange the receiving officer counts the insured articles against the list and signs, and any discrepancy triggers an immediate inquiry.",
        decode:
          "Insured mail travels in its own convoy with its own manifest. Every handover is counted article by article — a mismatch is not a tomorrow's job, it is a now job.",
        source: "PO Guide Part I — Insurance",
      },
      {
        label: "PO Guide Part I — Delivery of insured articles",
        extract:
          "Insured articles are delivered personally to the addressee against his signature in the Insurance Delivery Book, attested by a witness; the article is opened at the delivering office only if the addressee requests verification of the contents.",
        decode:
          "Two signatures at the door — the addressee and a witness — because money-value is changing hands. And the right to open belongs to the addressee, not to the office.",
        source: "PO Guide Part I — Insurance",
      },
      {
        label: "PO Guide Part I — Insurance compensation",
        extract:
          "The Post Office is responsible for the insured value of an insured article lost or damaged in transit; the claim must be preferred within six months with the original insurance receipt, and compensation is refused for force majeure, fraudulent declaration, prohibited contents or the sender's faulty packing.",
        decode:
          "Insurance is a contract of indemnity up to the declared value — full and final. But it is an honest contract: cheat on the declaration, pack it badly, or claim late, and the cover evaporates.",
        source: "PO Guide Part I, Clause 182 (Insurance)",
      },
      {
        label: "PO Guide Part I — Value-payable articles deemed insured",
        extract:
          "Value-payable (VPP) articles are automatically insured up to the value-payable amount, without payment of a separate insurance fee.",
        decode:
          "VPP is a two-in-one product: the post office is already collecting the goods' price from the buyer, so it quietly insures that amount for the return journey too — no extra fee, no extra form.",
        source: "PO Guide Part I — Insurance / Value-Payable Post",
      },
    ],
    factTables: [
      {
        title: "Registration vs insurance",
        columns: ["Feature", "Registered (ordinary)", "Insured"],
        rows: [
          ["What it protects against", "Loss without record", "Loss of value"],
          ["Fee", "Rs 19 per article", "1% of declared value (minimum Rs 25)"],
          ["Compensation on loss", "Up to Rs 1,000", "Full declared value"],
          ["Sealing", "Sender may seal", "Department's insurance seal, at the counter"],
          ["Transmission", "Registered bundle", "Separate insured bag with Insurance List (AR-3)"],
          ["Delivery record", "Addressee's signature", "Addressee + witness in Insurance Delivery Book (MS-7)"],
          ["Receipt to sender", "Form FR-1", "Form V-1"],
          ["Claim window", "6 months", "6 months"],
        ],
        note: "Insurance is always ON TOP of registration — the Rs 19 registration fee is payable for insured articles too.",
        source: "PO Guide Part I, Clauses 162-185",
        tone: "rose",
      },
      {
        title: "Insurance fee worked examples (1% of declared value)",
        columns: ["Declared value", "Insurance fee (1%)", "Registration fee (also payable)"],
        rows: [
          ["Rs 2,000", "Rs 25 (minimum applies, since 1% is Rs 20)", "Rs 19"],
          ["Rs 5,000", "Rs 50", "Rs 19"],
          ["Rs 10,000", "Rs 100", "Rs 19"],
          ["Rs 20,000", "Rs 200", "Rs 19"],
          ["Rs 50,000", "Rs 500", "Rs 19"],
          ["Rs 80,000", "Rs 800", "Rs 19"],
          ["Rs 1,00,000", "Rs 1,000", "Rs 19"],
        ],
        note: "Postage is additional, per the article's weight and type. Fee = 1% of declared value, minimum Rs 25.",
        source: "PO Guide Part I — Insurance (rate as prescribed in the chapter)",
        tone: "amber",
      },
    ],
    caseStudies: [
      {
        title: "The under-declared laptop",
        story:
          "A seller in Indore ships a laptop worth Rs 65,000 but declares only Rs 40,000 to keep the insurance fee low. The article is lost in transit. The enquiry confirms the loss, and the Department pays exactly what the declaration said: Rs 40,000. The missing Rs 25,000 is not a dispute — it is simply the sender's own risk, taken knowingly at the counter.",
        lesson:
          "Insurance compensates the DECLARED value only — under-declaring to save 1 per cent is betting against yourself.",
      },
      {
        title: "The VPP parcel that insured itself",
        story:
          "A bookseller sends a consignment worth Rs 3,000 by value-payable post — the buyer is to pay Rs 3,000 at the door. The buyer changes his mind and refuses delivery. Because VPP articles are automatically insured up to the value-payable amount, the bookseller's goods are covered on their way back to him without his having paid any separate insurance fee.",
        lesson:
          "VPP carries built-in insurance up to the value-payable amount — protection for the return journey costs nothing extra.",
      },
    ],
    examTraps: [
      "The insurance fee is 1 per cent of the DECLARED value (minimum Rs 25) — not of the actual value, and not a flat fee.",
      "Compensation equals the DECLARED value — a Rs 80,000 ring declared at Rs 50,000 fetches Rs 50,000.",
      "Insured articles are sealed AT THE COUNTER with the Department's seal — a cover pre-sealed at home is refused.",
      "Four forms, four jobs: F-1 declaration, V-1 receipt, AR-3 insurance list, MS-7 delivery book — mixing any two is a classic wrong-option.",
      "Postcards and letter cards cannot be insured; letters, packets and parcels can.",
      "The Rs 19 registration fee is payable on insured articles TOO — insurance rides on registration, it does not replace it.",
      "Very high declared values (about Rs 5 lakh and above) invite additional scrutiny and may need special permission of the Head of the Circle.",
    ],
    rapidFire: [
      "Insurance is governed by clauses 172-185 of the PO Guide Part I.",
      "Insurance fee: 1 per cent of declared value, minimum Rs 25.",
      "The registration fee of Rs 19 is also payable on an insured article.",
      "The declaration of value is made on Form F-1.",
      "The insurance receipt issued to the sender is Form V-1.",
      "The 'INSURED' label bears a unique insurance number printed in red.",
      "Insured articles travel in a separate insured bag with the Insurance List (Form AR-3).",
      "Insured delivery is recorded in the Insurance Delivery Book (Form MS-7).",
      "Both the addressee and a witness sign at the delivery of an insured article.",
      "Insurance is compulsory for gold, silver, jewellery and precious stones.",
      "Compensation for a lost insured article equals the declared value.",
      "Insured-loss claims must be filed within 6 months with the V-1 receipt.",
    ],
    extendedRules: [
      {
        ruleNumber: "PO Guide Part I — Effect of under-declaration",
        ruleText:
          "Where the value declared for insurance is less than the actual value of the article, the compensation payable is limited to the declared value.",
        plainExplanation:
          "The declaration is the ceiling of the contract — the Department pays what was declared, never a rupee more.",
        source: "PO Guide Part I — Insurance",
      },
      {
        ruleNumber: "PO Guide Part I — High-value insurance",
        ruleText:
          "There is no statutory maximum for inland insurance, but very high-value articles (about Rs 5 lakh and above) are subject to additional scrutiny and may require special permission of the Head of the Circle.",
        plainExplanation:
          "For exceptional values the counter is not enough — the Circle itself must approve the risk.",
        source: "PO Guide Part I — Insurance",
      },
      {
        ruleNumber: "PO Guide Part I — Opening at delivery",
        ruleText:
          "An insured article is opened at the delivering office only where the addressee requests verification of the contents; otherwise it is handed over sealed.",
        plainExplanation:
          "The choice belongs to the receiver: unopened into his hands, or opened and verified on the spot before witnesses.",
        source: "PO Guide Part I — Insurance",
      },
    ],
    extraPyqs: [
      {
        year: 2019,
        examCode: "MTS",
        question:
          "The insurance fee payable on an article of declared value Rs 20,000 is:",
        answer: "Rs 200",
        explanation:
          "The insurance fee is 1 per cent of the declared value (minimum Rs 25): 1% of Rs 20,000 = Rs 200, in addition to postage and the registration fee.",
      },
      {
        year: 2021,
        examCode: "POSTMAN_MG",
        question:
          "The form on which the sender declares the value of an article to be insured is:",
        answer: "Form F-1",
        explanation:
          "The written declaration of value on Form F-1 is the basis of the insurance contract; the receipt issued afterwards is Form V-1.",
      },
      {
        year: 2018,
        examCode: "MTS",
        question:
          "Which of the following articles can be insured? (a) postcard (b) letter card (c) parcel (d) picture postcard",
        answer: "Parcel",
        explanation:
          "Only letters, packets and parcels — articles capable of being sealed and valued — can be insured; postcards and letter cards cannot.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 9 — Parcel Post (Inland)
  // ==========================================================================
  {
    chapterId: "ch-09-parcel-post-inland",
    manualVault: [
      {
        label: "PO Guide Part I, Clauses 142-146 — Weight and size of parcels",
        extract:
          "The maximum weight of an inland parcel is 35 kg; for book packets and printed papers sent as parcels, the limit is 5 kg; the maximum size is 1 metre for any one dimension and 1.5 metres for the sum of length and girth.",
        decode:
          "Four numbers rule the parcel counter: 35, 5, 1 and 1.5. Weigh it, measure its longest side, then measure length plus girth (girth = the distance around the thickest part) — break any limit and the parcel goes back home.",
        source: "PO Guide Part I, Clauses 142-146 (Parcel Post)",
      },
      {
        label: "PO Guide Part I — First and second class parcels",
        extract:
          "First class parcels travel by passenger train (guard's van) or mail van and are charged in 500-gram weight slabs; second class parcels travel by goods train or surface at lower rates in 1-kilogram slabs.",
        decode:
          "Speed costs money: first class rides the passenger train and gets priority; second class rides the goods train and gets economy. The slab difference (500 g vs 1 kg) is a favourite one-mark question.",
        source: "PO Guide Part I — Parcel Post",
      },
      {
        label: "PO Guide Part I — Packing of parcels",
        extract:
          "Parcels must be packed in wood, hardboard, strong corrugated cardboard or stout canvas, strong enough to bear handling and stacking; liquids in double containers with absorbent material; fragile articles marked on all sides; perishables in ventilated packing; the Department may refuse inadequately packed parcels.",
        decode:
          "Parcels are thrown, stacked and slid — the packing must survive all of it. The counter is the last chance to catch a bad pack: once accepted, it is too late.",
        source: "PO Guide Part I — Parcel Post",
      },
      {
        label: "PO Guide Part I — Booking of parcels",
        extract:
          "Every parcel must be presented at the counter of a post office and shall not be posted in a letterbox; the parcel is weighed on the parcel scale, entered in the Parcel Register, and a receipt (Form CP-3) bearing a unique parcel number is issued to the sender.",
        decode:
          "No letterbox on earth fits a parcel, and none may legally receive one. The counter ritual — weigh, enter, receipt — is what makes a parcel accountable from the first minute.",
        source: "PO Guide Part I, Clause 156 (Parcel Post)",
      },
      {
        label: "PO Guide Part I — Delivery of parcels",
        extract:
          "Parcels are delivered either at the parcel counter of the destination office on presentation of the receipt, or at the addressee's address by the parcel postman on payment of an additional delivery fee.",
        decode:
          "Two ways out of the system: come to the office with your receipt, or pay a little extra and have the parcel postman bring it to your door.",
        source: "PO Guide Part I — Parcel Post",
      },
      {
        label: "PO Guide Part I — Parcel compensation",
        extract:
          "For ordinary parcels the compensation for loss is limited (up to Rs 1,000 on production of the receipt); insured parcels are compensated to their declared value; value-payable parcels are automatically insured up to the value-payable amount.",
        decode:
          "An ordinary parcel ticket is not an insurance policy — Rs 1,000 is the ceiling. For real value, declare it and insure it.",
        source: "PO Guide Part I — Parcel Post",
      },
      {
        label: "PO Guide Part I — Special parcel services",
        extract:
          "Express Parcel Post offers time-bound delivery at higher rates; Logistics Post carries bulk parcels (above 35 kg per piece or bulk quantities) under contract; in Cash-on-Delivery (COD) parcels the postman collects the price of the goods before handing over the parcel.",
        decode:
          "Beyond the ordinary parcel stand three premium doors: speed (Express), scale (Logistics) and commerce (COD). Each answers a different business need.",
        source: "PO Guide Part I — Parcel Post / Business services",
      },
    ],
    factTables: [
      {
        title: "Parcel limits and timelines",
        columns: ["Item", "Rule"],
        rows: [
          ["Maximum weight — ordinary parcel", "35 kg"],
          ["Maximum weight — book packet as parcel", "5 kg"],
          ["Maximum size — any one dimension", "1 metre"],
          ["Maximum size — length + girth", "1.5 metres"],
          ["Where booked", "Parcel counter only — never a letterbox"],
          ["Retention at destination", "Second intimation after 7 days"],
          ["Return to sender", "After 15 days from arrival, as 'Unclaimed'"],
          ["Parcel receipt", "Form CP-3"],
        ],
        note: "Postage = weight slab x distance slab, per the Directorate's rate pamphlet.",
        source: "PO Guide Part I, Clauses 142-160",
        tone: "orange",
      },
      {
        title: "First class vs second class parcels",
        columns: ["Feature", "First class", "Second class"],
        rows: [
          ["Travels by", "Passenger train (guard's van) / mail van", "Goods train / surface"],
          ["Rate", "Higher", "Lower"],
          ["Weight slabs", "500 g", "1 kg"],
          ["Priority", "Priority handling", "Economy handling"],
        ],
        source: "PO Guide Part I — Parcel Post",
        tone: "teal",
      },
    ],
    caseStudies: [
      {
        title: "Twelve jars of pickle",
        story:
          "A home entrepreneur presents twelve glass jars of pickle, each wrapped only in newspaper. The parcel counter refuses them: glass and liquids need double containers with absorbent material, and the box must be strong enough to be stacked. She returns the next day with each jar sealed in polythene, nested in absorbent padding, inside a strapped corrugated box marked 'FRAGILE' on all sides. Booked as first-class parcels, they ride the passenger train and reach Chennai intact.",
        lesson:
          "Adequate packing is a condition of booking, not a courtesy — the counter's refusal today prevents a claim tomorrow.",
      },
      {
        title: "The thirty-six kilogram problem",
        story:
          "A machinery dealer brings a 36 kg carton of spares to the parcel counter. The PA weighs it and shakes his head: the inland maximum for an ordinary parcel is 35 kg. The dealer has two lawful routes — split the consignment into two parcels, or move to Logistics Post, which carries bulk parcels and pieces above 35 kg under contract. He splits the carton and books two parcels the same afternoon.",
        lesson:
          "35 kg is the ceiling for an ordinary inland parcel — above it, split the load or contract it as Logistics Post.",
      },
    ],
    examTraps: [
      "35 kg (parcel) vs 5 kg (book packet as parcel) vs 2 kg (letter) — three limits; quoting the wrong one is the classic error.",
      "Size limits: 1 metre for any ONE dimension, 1.5 metres for LENGTH + GIRTH — do not swap the two figures.",
      "Parcels can never be posted in a letterbox — parcel counter only (Clause 156).",
      "First class = passenger train + 500 g slabs; second class = goods train + 1 kg slabs — the pairs must stay together.",
      "Parcel retention: second intimation at 7 days, RETURN at 15 days from arrival — remember that 15, not 7, ends the story.",
      "Parcel receipt is CP-3 — not FR-1 (registration receipt) and not V-1 (insurance receipt).",
      "Ordinary parcel compensation is capped (up to Rs 1,000) — full cover requires insurance at 1 per cent of declared value.",
    ],
    rapidFire: [
      "Inland parcel post is governed by clauses 142-160 of the PO Guide Part I.",
      "Maximum weight of an inland parcel: 35 kg.",
      "Book packets sent as parcels: maximum 5 kg.",
      "Maximum parcel size: 1 metre in any one dimension; 1.5 metres for length plus girth.",
      "Parcel postage = weight slab x distance slab.",
      "First-class parcel weight slabs: 500 g; second-class slabs: 1 kg.",
      "First-class parcels travel by passenger train or mail van; second-class by goods train or surface.",
      "Parcels travel in separate, stouter canvas parcel bags — never mixed with letter mail.",
      "The parcel receipt issued at booking is Form CP-3.",
      "Parcels are booked only at the parcel counter, never in a letterbox.",
      "Unclaimed parcels: second intimation after 7 days; return to sender after 15 days.",
      "Express Parcel Post offers time-bound delivery; Logistics Post carries bulk parcels under contract.",
    ],
    extendedRules: [
      {
        ruleNumber: "PO Guide Part I — Parcel postage slabs",
        ruleText:
          "Parcel postage is chargeable by weight slabs and distance slabs as prescribed in the rate pamphlet — 500-gram slabs for first class and 1-kilogram slabs for second class parcels.",
        plainExplanation:
          "Distance and weight together fix the fare, exactly like a train ticket: heavier and farther always costs more.",
        source: "PO Guide Part I, Clause 157 (Parcel Post)",
      },
      {
        ruleNumber: "PO Guide Part I — Perishables in parcel post",
        ruleText:
          "Perishable articles such as meat and fish are restricted to short-distance parcel transmission; other perishables must be packed in ventilated packing and clearly marked.",
        plainExplanation:
          "The mail bag has no refrigerator — the faster the journey must be, the shorter the distance allowed.",
        source: "PO Guide Part I — Parcel Post",
      },
      {
        ruleNumber: "PO Guide Part I — Parcel compensation",
        ruleText:
          "Compensation for loss of an ordinary parcel is limited (up to Rs 1,000 on production of the receipt); insured parcels are compensated to the declared value, and value-payable parcels are deemed insured up to the value-payable amount.",
        plainExplanation:
          "One loss, three levels of recovery — the cover you bought at booking decides what you collect.",
        source: "PO Guide Part I — Parcel Post",
      },
    ],
    extraPyqs: [
      {
        year: 2017,
        examCode: "MTS",
        question:
          "The maximum size of an inland parcel with respect to any one dimension is:",
        answer: "1 metre",
        explanation:
          "The size limits are 1 metre for any one dimension and 1.5 metres for the sum of length and girth; the weight limit is 35 kg.",
      },
      {
        year: 2019,
        examCode: "POSTMAN_MG",
        question:
          "First-class parcel postage is calculated in weight slabs of:",
        answer: "500 grams",
        explanation:
          "First-class parcels are charged in 500-gram slabs and travel by passenger train or mail van; second-class parcels are charged in 1-kilogram slabs and travel by goods train or surface.",
      },
      {
        year: 2020,
        examCode: "MTS",
        question:
          "The receipt granted to the sender for a parcel booked at the counter is:",
        answer: "Form CP-3",
        explanation:
          "Each parcel is entered in the Parcel Register and a CP-3 receipt bearing a unique parcel number is issued; present it at the destination parcel counter to collect the parcel.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 10 — Money Order Service
  // ==========================================================================
  {
    chapterId: "ch-10-money-order-service",
    manualVault: [
      {
        label: "PO Guide Part I, Clauses 216-242 — The money order family",
        extract:
          "Money orders are of several kinds: the ordinary money order transmitted through the mail; the electronic money order (eMO) transmitted electronically, typically paid within a day or two; the telegraphic money order (discontinued with the closure of the telegraph service in 2013); the Indian Postal Order of fixed denominations; and remittance through India Post Payments Bank.",
        decode:
          "One idea — cash to the doorstep — carried by five technologies across a century and a half: paper, wire, computer, printed order, and biometrics. In the exam, know which is alive (ordinary, eMO, IPO, IPPB) and which is history (TMO).",
        source: "PO Guide Part I, Clauses 216-242 (Money Order)",
      },
      {
        label: "PO Guide Part I — Booking a money order",
        extract:
          "The sender fills in the prescribed form (MO-1) the amount in words and figures, the payee's name and address, his own name and address, and a free message of up to 20 words; on payment of the amount with commission, a receipt (MO-2) bearing the money order number is issued.",
        decode:
          "The 20-word message is the Indian money order's signature feature — 'Reached safely, sending Rs 5,000 for Diwali' rides printed on the coupon that travels with the cash. Fill MO-1, receive MO-2: one in, one out.",
        source: "PO Guide Part I, Clauses 216-242 (Money Order)",
      },
      {
        label: "PO Guide Part I — Payment procedure",
        extract:
          "The payee is identified and paid in cash at his door; he signs the acknowledgement on the coupon, or affixes a thumb impression attested by a witness; if the payee is absent, an intimation is left and the amount is held for 7 days, after which the money order is returned unpaid.",
        decode:
          "The postman is a walking cashier with a ledger. He must satisfy himself about identity BEFORE the cash leaves his bag — signature, ID, or thumb plus witness — because once paid, the transaction cannot be reversed.",
        source: "PO Guide Part I, Clauses 216-242 (Money Order)",
      },
      {
        label: "PO Guide Part I, Clause 228 — Stoppage of payment",
        extract:
          "The sender may stop payment of a money order by written request to the booking office at any time before payment is made, on payment of the prescribed fee; once the amount has been paid, the transaction cannot be reversed.",
        decode:
          "Stop-payment is a race between your letter and the postman's knock. If the cash has already left his bag, no order from anyone can call it back.",
        source: "PO Guide Part I, Clause 228 (Money Order)",
      },
      {
        label: "PO Guide Part I — Indian Postal Orders",
        extract:
          "Indian Postal Orders are sold at post offices in fixed denominations (Rs 1, 2, 5, 10, 20, 50 and 100); the purchaser fills in the payee's name and signs the counterfoil, and the payee encashes the order at any post office; an Indian Postal Order is valid for six months from the last day of the month of issue.",
        decode:
          "The IPO is a money order on paper — bought today, filled in, sent by any means, encashed anywhere. The validity clock starts at the END of the issue month, which quietly gives you a few extra days.",
        source: "PO Guide Part I — Indian Postal Orders",
      },
      {
        label: "PO Guide Part I — Void money orders",
        extract:
          "A money order which remains unpaid for six months from the date of booking becomes void; the amount is refunded to the sender on application, but the commission is not refunded.",
        decode:
          "Six months of nobody answering the door and the order dies. Your principal comes home when you ask for it — the commission stays with the Department as the price of the attempt.",
        source: "PO Guide Part I, Clause 230 (Money Order)",
      },
      {
        label: "PO Guide Part I — Redirection of a money order",
        extract:
          "An unpaid money order may be redirected to a new address on the written request of the payee, on payment of the prescribed fee.",
        decode:
          "The payee who has moved can still pull the money to the new address — the request must be his, in writing, with the small fee.",
        source: "PO Guide Part I — Money Order",
      },
    ],
    factTables: [
      {
        title: "Money order variants",
        columns: ["Variant", "How it travels", "Status"],
        rows: [
          ["Ordinary money order", "Coupon travels by mail to the destination office", "Classic service"],
          ["Electronic money order (eMO)", "Transmitted electronically (CBS), typically paid in 1-2 days", "Current standard"],
          ["Telegraphic money order (TMO)", "Transmitted by telegraph", "Discontinued with the telegraph closure in 2013"],
          ["Indian Postal Order (IPO)", "Pre-printed order of fixed denomination", "Sold and encashed at post offices; used for fees"],
          ["IPPB money order", "IPPB savings account to doorstep cash via the postman's biometric device", "Modern avatar (IPPB launched 2018)"],
        ],
        source: "PO Guide Part I, Clauses 216-242",
        tone: "violet",
      },
      {
        title: "Money order numbers to remember",
        columns: ["Item", "Value"],
        rows: [
          ["Booking form", "MO-1"],
          ["Receipt to sender", "MO-2"],
          ["Free message", "Up to 20 words"],
          ["Commission", "5% of the amount, subject to prescribed minimum and maximum"],
          ["Retention at destination", "7 days before return as unpaid"],
          ["Becomes void", "After 6 months from booking"],
          ["Stop payment", "Written request, before payment, with fee"],
          ["Money order service began", "1880"],
          ["IPO validity", "6 months from the last day of the month of issue"],
          ["IPO denominations", "Rs 1, 2, 5, 10, 20, 50, 100"],
        ],
        source: "PO Guide Part I, Clauses 216-242",
        tone: "emerald",
      },
    ],
    caseStudies: [
      {
        title: "The stop-payment that won the race",
        story:
          "Within an hour of booking Rs 3,000 to an online 'seller' who stops answering calls, the sender rushes a written stop-payment request to the booking office. The office flashes the instruction down the line; the destination office confirms the money order has not been paid, and payment is stopped for a small fee. Had the postman already knocked and paid, no order from any office could have retrieved the cash.",
        lesson:
          "Stop-payment works only BEFORE payment — and once paid, a money order cannot be reversed.",
      },
      {
        title: "The expired postal order",
        story:
          "A candidate buys an Indian Postal Order in March to pay an examination fee, but the notification is delayed and he tries to encash it in the first week of October. The counter declines: an IPO is valid for six months from the LAST day of the month of issue — the end of September — and his order is time-expired. He must buy a fresh one for the new notification.",
        lesson:
          "IPO validity runs from the last day of the month of issue — mark that date the day you buy it.",
      },
    ],
    examTraps: [
      "MO-1 is the booking form (the sender fills it) and MO-2 is the receipt (the office issues it) — 'fills 1, receives 2'.",
      "7 days vs 6 months: 7 days is the retention at the destination office before 'Unpaid'; 6 months is when the money order becomes VOID — never interchange them.",
      "Stop-payment is possible only BEFORE payment; a paid money order cannot be reversed.",
      "On a void money order the AMOUNT is refunded on application — but the COMMISSION never comes back.",
      "IPO validity counts from the LAST DAY of the month of issue, not the date of purchase.",
      "The telegraphic money order (TMO) died with the telegraph in 2013 — its modern replacement is the eMO.",
    ],
    rapidFire: [
      "The Money Order service in India began in 1880.",
      "Money orders are governed by clauses 216-242 of the PO Guide Part I.",
      "The booking form is MO-1; the receipt issued is MO-2.",
      "A free message of up to 20 words may accompany a money order.",
      "Money order commission is currently 5% of the amount, subject to prescribed minimum and maximum.",
      "An unpaid money order is held at the destination office for 7 days.",
      "A money order unpaid for 6 months from booking becomes void.",
      "On refund of a void money order, the commission is not returned.",
      "Payment can be stopped only before payment, by written request to the booking office, with a fee.",
      "Indian Postal Orders are issued in denominations from Rs 1 to Rs 100.",
      "An Indian Postal Order is valid for 6 months from the last day of the month of issue.",
      "The telegraphic money order was discontinued in 2013 with the closure of the telegraph service.",
    ],
    extendedRules: [
      {
        ruleNumber: "PO Guide Part I — Redirection of an unpaid money order",
        ruleText:
          "An unpaid money order may be redirected to a new address on the written request of the payee, on payment of the prescribed fee.",
        plainExplanation:
          "The payee's own written request — not the sender's — moves an unpaid money order to a new address.",
        source: "PO Guide Part I — Money Order",
      },
      {
        ruleNumber: "PO Guide Part I — Money order records",
        ruleText:
          "Every money order is entered in the Money Order Register at the booking office and at the paying office; the payee's signed acknowledgement is transmitted back and preserved as proof of payment, with daily and monthly abstracts submitted for audit.",
        plainExplanation:
          "A money order lives twice in the books — once where it is booked, once where it is paid — and the acknowledgement closing the loop is the sender's final proof.",
        source: "PO Guide Part I — Money Order",
      },
      {
        ruleNumber: "India Post Payments Bank — Doorstep remittance",
        ruleText:
          "A customer of India Post Payments Bank (launched 2018) may remit money for doorstep delivery in cash, the beneficiary being authenticated on the postman's biometric device (Aadhaar or fingerprint).",
        plainExplanation:
          "Same delivery model as the classic money order — the postman at the door — on a modern electronic and biometric backbone.",
        source: "India Post Payments Bank — Doorstep banking services",
      },
    ],
    extraPyqs: [
      {
        year: 2018,
        examCode: "MTS",
        question: "The Money Order service in India was introduced in:",
        answer: "1880",
        explanation:
          "Launched in 1880, the money order was for a century the only way to send money to a village; it survives today because it delivers cash at the doorstep.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question: "An Indian Postal Order is valid for:",
        answer:
          "Six months from the last day of the month of issue",
        explanation:
          "The validity of an IPO is counted from the end of the issue month, not from the date of purchase — a subtle but repeatedly examined distinction.",
      },
      {
        year: 2021,
        examCode: "MTS",
        question:
          "The receipt issued to the sender at the time of booking a money order is:",
        answer: "Form MO-2",
        explanation:
          "The sender fills in the booking form MO-1 and receives receipt MO-2, which bears the money order number and is required for any enquiry or stop-payment request.",
      },
    ],
  },
];
