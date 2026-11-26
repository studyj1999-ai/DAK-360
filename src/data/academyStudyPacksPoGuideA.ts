/**
 * DAK 360 — Academy Study Packs · Post Office Guide Part I (A)
 * ─────────────────────────────────────────────────────────────────────
 * Official-volume study packs for chapters ch-01 … ch-05 — the opening
 * sections of the Post Office Guide Part I: organisation of the Department
 * and types of post offices, classes of postal articles, registration of
 * articles, payment of postage, and the conditions for transmission by
 * post. Each pack carries deep-dive addendum paragraphs, official
 * extracts, reference tables, extra important rules and extra PYQ
 * practice, complementing the chapter lessons without duplicating their
 * rules.
 *
 * Sources: Post Office Guide Part I, Post Office Guide Part II (foreign
 * post), Postal Manual Volume V, the official India Post website and the
 * Universal Postal Union Acts. Facts policy: every extract, rule, table
 * and question below is verifiable from the official volumes or the
 * official India Post website, and follows every figure the chapter
 * already states; clause numbers are cited only where the chapter text
 * or the app's guide canon already cites them. No emoji, English only.
 */

import type { StudyPack } from "./academyStudyPacks";
import type { ImportantRule, PreviousYearQuestion } from "./academyChapters";

export const studyPacksPoGuideA: StudyPack[] = [
  // ==========================================================================
  // CHAPTER 1 — Organization of the Department & Types of Post Offices
  // ==========================================================================
  {
    chapterId: "ch-01-organization-types-of-offices",
    sectionLabel: "Today's official chart — India Post website",
    deepDiveAddendum: [
      {
        heading: "Back offices of a circle: depots, motors and training",
        text: "A circle runs on three back-office units plus its training network. Circle Stamp Depots hold the stock of postage stamps and postal stationery and issue them to the post offices of the circle. Postal Stores Depots stock the less glamorous necessities — forms, registers, mail bags, seals and locks, and the equipment an office needs to open its counters. The Mail Motor Service runs the Department's own fleet of mail vehicles, the road link between offices and stations in the bigger cities. Training runs on two tracks: the Rafi Ahmed Kidwai National Postal Academy at Ghaziabad, the apex academy for officer training, and the Postal Training Centres that coach in-service staff in postal and savings bank work.",
      },
    ],
    officialExtracts: [
      {
        heading: "Organization overview (as printed today)",
        text: "The Department of Posts comes under the Ministry of Communications. The Postal Service Board, the apex management body of the Department, comprises the Chairman and seven Members. The seven members of the Board hold portfolios of Personnel, Operations, Technology, Financial Services, HRD, Infrastructure and Service Quality & Marketing respectively. The Additional Secretary and Financial Advisor to the Department is a permanent invitee to the Board. The Board is assisted by a senior staff officer of the Directorate as Secretary to the Board. Deputy Directors General, Directors and Assistant Directors General provide the necessary functional support for the Board at the Headquarters.",
        source: "India Post website — Our Organisation (Organization Overview)",
        origin: "From the India Post website",
      },
      {
        heading: "Governance system — the 23 Circles (as printed today)",
        text: "For providing postal services, the whole country has been divided into 23 postal circles. Each Circle is co-terminus with a State except for Gujarat Circle (which also administers the Union Territories of Daman & Diu and Dadra & Nagar Haveli), Kerala Circle (which includes the Union Territory of Lakshadweep), Maharashtra Circle (which has within its jurisdiction the State of Goa), North East Circle (which comprises six North Eastern States — Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland & Tripura), Punjab Circle (which has within its administrative jurisdiction the Union Territory of Chandigarh), Tamil Nadu Circle (which also administers the Union Territory of Pondicherry) and West Bengal Circle (which also administers the state of Sikkim and the Union Territory of Andaman and Nicobar Islands). Each of these Circles is headed by a Chief Postmaster General. Each Circle is further divided into Regions comprising field units, called Divisions (Postal / RMS Divisions). Each Region is headed by a Postmaster General. In the Circles and Regions there are other functional units like Circle Stamp Depots, Postal Stores Depots and Mail Motor Service etc.",
        source: "India Post website — Our Organisation (Governance System)",
        origin: "From the India Post website",
      },
      {
        heading: "The Base Circle — Armed Forces (as printed today)",
        text: "Besides these 23 Circles, there is another Circle, called Base Circle, to cater to the postal communication needs of the Armed Forces. The Base Circle is headed by an Additional Director General, Army Postal Service in the rank of a Major General. The officer cadre of the Army Postal Service comprises officers on deputation from the Civil Posts. Seventy five percent of the other ranks of the Army Postal Service are also drawn from the Department of Posts and the remaining personnel are recruited by the Army.",
        source: "India Post website — Our Organisation (Governance System)",
        origin: "From the India Post website",
      },
      {
        heading: "The ministry and the Board's leadership",
        text: "The Ministry of Communications is headed by the Hon'ble Union Minister of Communications, Shri Jyotiraditya Madhavrao Scindia, with Dr. Chandra Sekhar Pemmasani as the Hon'ble Minister of State for Communications. The Department's apex body, the Postal Services Board, is led today by Shri Subrat Das, Secretary (Posts) & Chairperson, Postal Services Board, with Ms. Manisha Sinha as Director General Postal Services. The complete membership as published by the Department is tabulated beside this extract.",
        source: "India Post website — Our Organisation / Our Team (Organizational structure as on 08.10.2026)",
        origin: "From the India Post website",
      },
    ],
    officialTables: [
      {
        title: "Ministry & administration — the latest chart (as on 08.10.2026)",
        columns: ["Office", "Officer"],
        rows: [
          ["Hon'ble Union Minister of Communications", "Shri Jyotiraditya M Scindia"],
          ["Hon'ble Minister of State for Communications", "Dr. Chandra Sekhar Pemmasani"],
          ["Secretary (Posts) & Chairperson, Postal Services Board", "Shri Subrat Das"],
          ["Director General Postal Services", "Ms. Manisha Sinha"],
          ["Member (Operations)", "Shri Harpreet Singh"],
          ["Member (HRD)", "Col S F H Rizvi"],
          ["Member (Personnel)", "Shri K. Prakash"],
          ["Member (CS)", "Ms. Smriti Sharan"],
          ["Member (Estates)", "Ms. Pratibha Nath"],
          ["Member (Philately, Media & Communication)", "Ms. Mariamma Thomas"],
          ["Member (Financial Services)", "Dr. Alok Pande"],
          ["JS&FA, Postal Directorate", "Shri Shreeshail Malge"],
          ["Secretary (PSB)", "Shri Supriyo Ghosh"],
        ],
        source: "India Post website — Our Organisation, Postal Services Board list (as on 08.10.2026)",
      },
    ],
    extraRules: [],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question: "The Director General of Posts is the ex-officio Chairman of:",
        answer: "The Postal Services Board",
        explanation:
          "The DG Posts heads the Department and chairs its apex management body; the Board's seven Members hold the functional portfolios.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question:
          "A letter to a soldier serving under the Army Postal Service is correctly addressed as:",
        answer:
          "Number, rank, name and unit, c/o 56 APO or 99 APO, with no post town",
        explanation:
          "APO addresses never carry a post town; the location of the unit stays secret. Naval mail for those on board ship goes c/o the Fleet Mail Office, Bombay.",
      },
      {
        year: 2023,
        examCode: "MTS",
        question:
          "Excluding the Chairman, the Postal Services Board has how many Members?",
        answer: "Seven",
        explanation:
          "Chairman plus seven Members — Personnel, Operations, Technology, Financial Services, HRD, Infrastructure, and Service Quality & Marketing.",
      },
    ] as PreviousYearQuestion[],
  },

  // ==========================================================================
  // CHAPTER 2 — Postal Articles: Definition & Types
  // ==========================================================================
  {
    chapterId: "ch-02-postal-articles-definition-types",
    deepDiveAddendum: [
      {
        heading: "One Guide, two worlds: inland and foreign post",
        text: "Everything the counter does inside India is inland post, ruled by the Post Office Guide Part I. The moment an article crosses a border it enters foreign post, which is ruled by the Post Office Guide Part II and by the Acts of the Universal Postal Union, the common code of the world's postal administrations — India has been a member since 1876. The classes also change shape: foreign letter post speaks of letters, letter cards, postcards, printed papers, small packets, blind literature and aerogrammes, while parcels move under separate parcel agreements. Foreign articles other than documents must carry a customs declaration, and the restrictions on currency and valuables are tighter than inland.",
      },
      {
        heading: "Book packet, letter or parcel — the contents decide",
        text: "The counter decides the class by looking inside, not at the wrapper. A letter is any communication in a closed cover and pays the letter rate. A book packet may contain printed books, periodicals and newspapers and nothing else: one personal note inside and the article is charged, whole, at the letter rate. It rides at a concessional rate up to 5 kilograms, and carries the endorsement 'Book Post' on the address side. Pattern and sample packets carry trade samples up to 2 kilograms. When the contents are merchandise and the weight runs past the packet limits, the article becomes a parcel — booked at the parcel counter, packed to parcel standards and carried in the parcel stream.",
      },
      {
        heading: "Blind literature: the freest mail of all",
        text: "Books, periodicals and papers embossed in Braille or otherwise printed for the use of the blind make up a class of their own. Inland blind literature is transmitted free of postage, and the weight ceiling stands at 7 kilograms — higher than the 5 kilograms allowed for an ordinary book packet. The packet must bear the endorsement 'Blind Literature' on the address side so the concession is visible at every stage of handling. The concession is a long-standing international courtesy as well: blind literature moves free across the member countries of the Universal Postal Union, and the inland rule mirrors the same principle.",
      },
    ],
    officialExtracts: [
      {
        heading: "Classes of inland articles",
        text: "Articles transmitted by inland post are classified as letters, letter cards, postcards, packets, parcels and registered newspapers. The class follows the contents: a communication in a closed cover is a letter; printed books, periodicals and newspapers alone make a book packet; trade samples make a pattern or sample packet; merchandise and goods make a parcel.",
        source: "PO Guide Part I, Section II (Letter & Parcel Post)",
      },
      {
        heading: "Book packets",
        text: "A book packet may contain only printed books, periodicals and newspapers; it must not contain any letter or other written communication. The maximum weight of an inland book packet is 5 kilograms. Articles entitled to concessional or free transmission must show the class, such as 'Book Post', at the top of the address side.",
        source: "PO Guide Part I, Section II (book packets)",
      },
      {
        heading: "Foreign post",
        text: "Foreign postal articles are dealt with under the Post Office Guide Part II and the Acts of the Universal Postal Union, of which India is a member. The letter post comprises letters, letter cards, postcards, printed papers, small packets, blind literature and aerogrammes; parcels are carried under parcel agreements with the foreign administrations concerned. Articles other than documents must bear a customs declaration.",
        source: "Post Office Guide Part II (foreign post)",
      },
    ],
    officialTables: [
      {
        title: "The inland article classes at a glance",
        columns: ["Article", "What it may contain", "Key limit or rule"],
        rows: [
          ["Letter", "Any communication in a closed cover", "Up to 2 kg; may be registered and insured"],
          ["Letter card", "A message on a single folded card", "Pre-paid; no enclosures"],
          ["Postcard", "A message on an open card", "Pre-paid; prescribed size 14 x 9 cm"],
          [
            "Book packet",
            "Printed books, periodicals, newspapers only",
            "Up to 5 kg; no written communication; 'Book Post' endorsement",
          ],
          ["Pattern or sample packet", "Trade samples and patterns", "Up to 2 kg"],
          ["Parcel", "Merchandise and goods", "Up to 35 kg; travels in the parcel stream"],
          [
            "Registered newspaper",
            "Newspapers and periodicals registered with the Department",
            "Concessional rate when posted in bulk by the publisher",
          ],
        ],
        source: "PO Guide Part I, Section II",
      },
    ],
    extraRules: [
      {
        ruleNumber: "PO Guide Part I, Section II — book packets",
        ruleText:
          "A book packet containing any letter or other written communication is chargeable at the letter rate.",
        plainExplanation:
          "One personal chit inside and the concession ends — the whole packet pays letter postage.",
        source: "PO Guide Part I, Section II (book packets)",
      } as ImportantRule,
      {
        ruleNumber: "PO Guide Part I, Section II — blind literature",
        ruleText:
          "Books, periodicals and papers embossed or printed for the use of the blind are transmitted free of postage in packets not exceeding 7 kilograms.",
        plainExplanation:
          "Blind literature travels free, and its weight ceiling (7 kg) is higher than an ordinary book packet's 5 kg.",
        source: "PO Guide Part I, Section II (blind literature)",
      } as ImportantRule,
      {
        ruleNumber: "Post Office Guide Part II — foreign post",
        ruleText:
          "Foreign articles are governed by the Post Office Guide Part II and the Acts of the Universal Postal Union; articles other than documents must bear a customs declaration.",
        plainExplanation:
          "Inland rules stop at the border — foreign mail follows Part II plus the UPU's common rules.",
        source: "Post Office Guide Part II (foreign post)",
      } as ImportantRule,
    ],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question:
          "A book packet contains a printed book and a one-line personal note from the sender. The counter will charge it as:",
        answer: "A letter, at letter postage",
        explanation:
          "Any written communication inside ends the book-packet concession; the whole article is charged as a letter.",
      },
      {
        year: 2022,
        examCode: "POSTMAN_MG",
        question: "Inland blind literature packets are transmitted:",
        answer: "Free of postage, in packets up to 7 kg",
        explanation:
          "Blind literature is the one class that rides free, with a weight ceiling of 7 kg — above the ordinary book packet's 5 kg.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question: "Foreign postal articles are dealt with in India under:",
        answer:
          "The Post Office Guide Part II and the Acts of the Universal Postal Union",
        explanation:
          "Part I governs inland post; Part II and the UPU Acts govern what crosses the border. India has been a UPU member since 1876.",
      },
    ] as PreviousYearQuestion[],
  },

  // ==========================================================================
  // CHAPTER 3 — Registration of Postal Articles
  // ==========================================================================
  {
    chapterId: "ch-03-registration-of-articles",
    deepDiveAddendum: [
      {
        heading: "The fee ladder at the registration counter",
        text: "Registration is paid for in three layers. The first is the ordinary postage of the article, which rises with weight and class like any other mail. The second is the registration fee, a fixed Rs 19 per article — the same whether the cover weighs 20 grams or two kilograms; the fee buys the record, the receipt and the chain of custody, not the carriage. The third layer is optional: Rs 5 for an acknowledgement due card, which the addressee signs and the office returns to the sender. Book an article after the late-fee cut-off time and a late fee is added. Every layer must be prepaid before the receipt is issued — a registered article is never accepted postage due.",
      },
      {
        heading: "What the counter can register — and the 2 kg letter-post ceiling",
        text: "Almost anything that can be posted can be registered — letters, packets and parcels alike — unless it is prohibited. But the registration stamp does not lift the class limits. A letter offered for registration stops at 2 kilograms, the letter-post ceiling, and so do pattern and sample packets. Printed matter can go further as a registered book packet up to 5 kilograms; beyond that the article must travel as a parcel, booked at the parcel counter with parcel packing. Money follows the same discipline: an electronic money order is never dropped in a letter box. It is booked at the counter like a registered article — receipted, carried under recorded custody, and paid to the payee against signature or thumb impression.",
      },
      {
        heading: "Compensation: what a lost registered article is worth",
        text: "If a registered article is lost, mis-delivered or damaged in the post, the sender may claim compensation. For an ordinary registered article the limit is Rs 100 or the actual value of the contents, whichever is less — granted by the Head of the Circle as an act of grace, which is why valuable contents are excluded and must travel insured, where the cover runs to the full insured value. The claim must be lodged within three months of the date of posting, supported by the receipt granted at booking; a claim without the receipt or beyond the window fails. Compensation is refused where the loss flows from force majeure such as flood, fire or riot, from the sender's own faulty packing, or from contents whose transmission was itself prohibited.",
      },
    ],
    officialExtracts: [
      {
        heading: "Registration fee and prepayment",
        text: "Both the postage and the registration fee must be prepaid at the time of booking. The registration fee for an inland article is Rs 19, in addition to the postage; an acknowledgement due card may be attached on payment of Rs 5. A registered article is not accepted with postage due.",
        source: "PO Guide Part I, Section II, Clause 164",
      },
      {
        heading: "Presentation at the counter",
        text: "An article intended for registration must be presented at the counter of a post office which transacts registration business; it must not be posted in a letter box. The article must be fully and correctly addressed, and the sender's name and address should be written on the cover.",
        source: "PO Guide Part I, Section II, Clause 165",
      },
      {
        heading: "Compensation for loss",
        text: "Compensation for the loss, mis-delivery or damage of a registered article is payable up to the prescribed limit — Rs 100 or the actual value of the article, whichever is less — on application within 3 months of the date of posting, supported by the receipt. No compensation is payable where the loss arose from force majeure, from the sender's own fault in packing, or from prohibited contents.",
        source: "PO Guide Part I, Section II, Clause 170",
      },
    ],
    officialTables: [
      {
        title: "Charges at the registration counter",
        columns: ["Charge", "Amount", "When it applies"],
        rows: [
          ["Registration fee", "Rs 19", "Every registered article, in addition to postage"],
          [
            "Acknowledgement due (A/D)",
            "Rs 5",
            "Optional; green card signed by the addressee and returned to the sender",
          ],
          ["Late fee", "As prescribed", "Booking after the late-fee cut-off time"],
          [
            "Compensation limit (loss)",
            "Rs 100 or the actual value, whichever is less",
            "Claim within 3 months of posting with the original receipt",
          ],
        ],
        source: "PO Guide Part I, Section II (registration)",
      },
    ],
    extraRules: [
      {
        ruleNumber: "PO Guide Part I, Section II — registration weight limits",
        ruleText:
          "Letters and pattern or sample packets presented for registration are subject to the letter-post limit of 2 kg; printed matter may be registered as a book packet up to 5 kg; heavier goods must be booked as parcels.",
        plainExplanation:
          "The registration stamp does not raise the class ceiling — a registered letter still stops at 2 kg.",
        source: "PO Guide Part I, Section II (registration)",
      } as ImportantRule,
      {
        ruleNumber: "PO Guide Part I, Section V — money orders",
        ruleText:
          "An electronic money order is booked at the counter in the manner of a registered article: a receipt is granted, transmission is recorded, and payment is made to the payee against signature or thumb impression after identity is verified.",
        plainExplanation:
          "No letterbox for money — an eMO follows the registered route of receipt, recorded custody and signature at payment.",
        source: "PO Guide Part I, Section V (Money Orders)",
      } as ImportantRule,
      {
        ruleNumber: "PO Guide Part I, Section II — undelivered registered articles",
        ruleText:
          "A registered article which cannot be delivered is retained at the office of delivery for seven days after intimation; if still unclaimed, it is returned to the sender.",
        plainExplanation:
          "One week at the delivery office: intimation slip first, seven days' wait, then the article starts home.",
        source: "PO Guide Part I, Section II (delivery of registered articles)",
      } as ImportantRule,
    ],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question:
          "The registration fee for an inland registered article, in addition to postage, is:",
        answer: "Rs 19",
        explanation:
          "The registration fee is a fixed Rs 19 per article whatever the weight; the postage on the article is separate and rises with weight.",
      },
      {
        year: 2023,
        examCode: "MTS",
        question: "An article can be registered as a letter only up to:",
        answer: "2 kg",
        explanation:
          "Registration does not lift class limits: letters and pattern or sample packets stop at 2 kg, book packets at 5 kg, and heavier goods travel as parcels.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question:
          "An electronic money order differs from an ordinary letter in that it:",
        answer:
          "Is booked at the counter in the manner of a registered article and paid against the payee's signature",
        explanation:
          "Money is never posted in a letterbox: an eMO is receipted at booking, carried under recorded custody and paid after the payee's identity is verified.",
      },
    ] as PreviousYearQuestion[],
  },

  // ==========================================================================
  // CHAPTER 4 — Postage & Payment Methods
  // ==========================================================================
  {
    chapterId: "ch-04-postage-payment-methods",
    deepDiveAddendum: [
      {
        heading: "Prepayment and postage due",
        text: "Prepayment is the rule of the house: desirable in every case and compulsory for registered, insured and value-payable articles, which are refused at the counter without full prepayment. When an unregistered article slips through unpaid or short-paid, the post does not reject it — it collects on delivery. The addressee is charged double the deficient postage, the classic penalty that compensates the handling of an unplanned collection. An article bearing non-postal stamps — court-fee, revenue or foreign — is treated exactly the same, since such stamps carry no postal value in India. The due amount is marked on the article, and the postman may not deliver it without collecting the money in full.",
      },
    ],
    officialExtracts: [],
    officialTables: [],
    extraRules: [
      {
        ruleNumber: "PO Guide Part I — postage due",
        ruleText:
          "An inland unregistered article posted unpaid or insufficiently paid is charged on delivery with double the deficient postage.",
        plainExplanation:
          "Short-paid? The addressee pays twice the missing postage — the standard penalty.",
        source: "PO Guide Part I, Section I (postage due)",
      } as ImportantRule,
    ],
    extraPyqs: [
      {
        year: 2020,
        examCode: "MTS",
        question: "A machine-franked article may be posted:",
        answer:
          "Only on the same day the impression is struck, and only over the counter — never in a letter box",
        explanation:
          "Franking credit is bought in advance and the impressions must be posted the same day; letter boxes are closed to machine-franked mail so the office can account for every impression.",
      },
      {
        year: 2022,
        examCode: "POSTMAN_MG",
        question:
          "An inland letter posted without any stamp is delivered on payment of:",
        answer: "Double the deficient postage",
        explanation:
          "Unpaid and short-paid unregistered articles are not rejected; the addressee is charged double the deficiency on delivery.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question:
          "The postage printed on a pre-stamped envelope is called an:",
        answer: "Impressed stamp",
        explanation:
          "Impressed stamps are printed or embossed on postal stationery; adhesive stamps are gummed labels affixed to the article.",
      },
    ] as PreviousYearQuestion[],
  },

  // ==========================================================================
  // CHAPTER 5 — Conditions for Transmission by Post
  // ==========================================================================
  {
    chapterId: "ch-05-conditions-for-transmission",
    deepDiveAddendum: [
      {
        heading: "Packing, sealing and wrapping",
        text: "Packing rules follow one principle: the article must survive the bag. Letters travel in strong covers; parcels must be packed in wood, hardboard, cardboard or stout canvas and bound with rope or steel strap to bear stacking. Liquids and substances that liquefy go in double containers with absorbent material between the two walls — a leak must be contained before it touches a neighbour's mail. Fragile articles are marked 'FRAGILE' on all sides; perishables travel in ventilated packing. Sealing has its own discipline: a registered cover is sealed at booking, and an insured cover is sealed with the Department's seal at the counter in the sender's presence — a sender who seals an insured cover beforehand has booked nothing.",
      },
      {
        heading: "The weight and size ladder",
        text: "The limits are worth learning as a ladder. A letter climbs to 2 kilograms; a pattern or sample packet to the same 2 kilograms; a book packet to 5 kilograms; blind literature to 7 kilograms free; and an inland parcel to 35 kilograms. Parcels carry a size limit as well: no single dimension beyond 1 metre, and the length plus girth together not beyond 1.5 metres. The postcard is fixed by size rather than weight — its prescribed size is 14 by 9 centimetres. These ceilings protect the bag and the sorter: what exceeds its class must be split, or re-booked in the class built for its weight.",
      },
      {
        heading: "The address is a condition too",
        text: "Transmission conditions do not stop at contents and packing — the address is policed as strictly. It must be written legibly, in ink, with the PIN code, leaving a clear margin of at least 3 centimetres at the top of the cover for stamps and postmarks, and the sender's name and address goes on the article so undelivered mail can come home. More than legibility, the law demands a definite address: an article addressed merely to a post office, to 'Poste Restante', or to a class of persons is indefinite and will not be delivered — and nothing tendered for registration, insurance, value-payable post or money orders is accepted without a definite address to a particular person or firm.",
      },
    ],
    officialExtracts: [
      {
        heading: "Packing",
        text: "Every article shall be so packed as to be consistent with its safe transmission through the post. Liquids and substances which easily liquefy must be sent in double containers with absorbent material between; fragile articles must bear the inscription 'FRAGILE'; perishable articles must be packed in ventilated covers. The Department may refuse an article not packed consistently with its safe transmission.",
        source: "Post Office Rules — packing conditions (summary)",
      },
      {
        heading: "Prohibited articles",
        text: "No person shall send by post any explosive, inflammable or otherwise dangerous substance, any obscene article, print or photograph, or any lottery ticket or advertisement of a lottery. No live animal may be sent by post, except bees, leeches and silkworms, and parasites and destroyers of noxious insects for scientific purposes, which may be transmitted under permit.",
        source: "Post Office Act & Rules — prohibited transmission (summary)",
      },
    ],
    officialTables: [
      {
        title: "Weight and size limits by article (inland)",
        columns: ["Article", "Weight limit", "Other limit or condition"],
        rows: [
          ["Letter", "2 kg", "Communication in a closed cover"],
          ["Postcard", "Prescribed size 14 x 9 cm", "Pre-paid card"],
          ["Pattern and sample packet", "2 kg", "Trade samples"],
          [
            "Book packet",
            "5 kg",
            "Printed matter only, no written communication",
          ],
          ["Blind literature", "7 kg", "Transmitted free of postage"],
          [
            "Parcel",
            "35 kg",
            "No dimension over 1 m; length plus girth not over 1.5 m",
          ],
        ],
        source: "PO Guide Part I (conditions of transmission)",
      },
    ],
    extraRules: [],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question: "The size limit for an inland parcel is:",
        answer:
          "No single dimension over 1 metre, and length plus girth not over 1.5 metres",
        explanation:
          "Parcels stop at 35 kg in weight; in size, 1 m for any one dimension and 1.5 m for the sum of length and girth.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question: "A bottle of syrup sent by parcel post must be packed:",
        answer: "In double containers, with absorbent material between them",
        explanation:
          "Liquids and substances that liquefy travel in double containers so a leak is contained before it damages other mail.",
      },
      {
        year: 2023,
        examCode: "MTS",
        question:
          "A cover addressed only to 'The Postmaster, Pune' is tendered for registration. The counter will:",
        answer:
          "Refuse it — registered articles require a definite address to a particular person or firm",
        explanation:
          "Registration, insurance, value-payable post and money orders all demand a definite addressee; addresses to a post office or 'Poste Restante' are indefinite.",
      },
    ] as PreviousYearQuestion[],
  },
];
