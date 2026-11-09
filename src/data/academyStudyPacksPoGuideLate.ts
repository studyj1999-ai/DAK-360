/**
 * DAK 360 — Academy Study Packs · Post Office Guide Part I (Late Sections)
 * ─────────────────────────────────────────────────────────────────────
 * Study packs for Academy chapters ch-28 … ch-34 — the later sections of
 * the Post Office Guide Part I (business hours, methods of address, post
 * boxes, official and prohibited articles), the current Products & Services
 * portfolio from the official India Post website (indiapost.gov.in) and
 * the Postal Manual Volume V definitions dictionary (Rules 1 to 57-A).
 *
 * Facts policy: every extract, rule, table and question below is
 * verifiable from the Post Office Guide Part I, the Postal Manual Volume V
 * or the official India Post website. No emoji, English only, sources
 * cited on every extract.
 */

import type { StudyPack } from "./academyStudyPacks";
import type { ImportantRule, PreviousYearQuestion } from "./academyChapters";

// ============================================================================
// CHAPTER 28 — Business Hours, Night & Mobile Post Offices
// (PO Guide Part I, Section I, Clauses 3-8)
// ============================================================================

const sp28: StudyPack = {
  chapterId: "ch-28-business-hours-night-mobile-offices",
  deepDiveAddendum: [],
  officialExtracts: [],
  officialTables: [],
  extraRules: [],
  extraPyqs: [
    {
      year: 2021,
      examCode: "MTS",
      question:
        "A post office in charge of an extra-departmental agent may be kept open for a maximum of:",
      answer: "Five hours",
      explanation:
        "Clause 5(ii): ED offices have a five-hour daily ceiling — a favourite one-liner across MTS and Postman papers.",
    },
    {
      year: 2020,
      examCode: "POSTMAN_MG",
      question:
        "On Sundays and post office holidays, registered newspapers are accepted without late fee at:",
      answer: "Press Sorting Offices, RMS offices and night post offices",
      explanation:
        "Clause 7: the newspaper exception runs alongside the late-fee posting windows in RMS and mail-van letter boxes.",
    },
    {
      year: 2024,
      examCode: "MTS",
      question: "At a night post office, Savings Bank deposits are accepted up to:",
      answer: "7:00 PM on weekdays only",
      explanation:
        "Clause 3(ii): the extended-hours menu thins as the evening grows — 7 PM for SB deposits and cash certificates, 6 PM for TMO payment, 8:30 PM for the counter itself.",
    },
  ],
};

// ============================================================================
// CHAPTER 29 — Methods of Address, Certificate of Posting, Recall
// (PO Guide Part I, Section I, Clauses 26-34)
// ============================================================================

const sp29: StudyPack = {
  chapterId: "ch-29-methods-of-address-certificate-of-posting",
  deepDiveAddendum: [],
  officialExtracts: [],
  officialTables: [],
  extraRules: [],
  extraPyqs: [
    {
      year: 2019,
      examCode: "MTS",
      question: "Articles addressed 'Poste Restante' or to the care of a postmaster will be:",
      answer: "Treated as indefinitely addressed and not delivered",
      explanation:
        "Clause 29: the Post Office delivers to definite persons at definite places; a post-office address, Poste Restante or a postmaster's care is none of these.",
    },
    {
      year: 2023,
      examCode: "MTS",
      question: "Mail for Naval personnel serving on board INS ships should be addressed:",
      answer: "c/o the Fleet Mail Office, Bombay, with number, rank, name and the ship's name",
      explanation:
        "Clause 28 mirrors the Army formula of clause 27 — no post town, everything through the Fleet Mail Office.",
    },
    {
      year: 2021,
      examCode: "POSTMAN_MG",
      question: "A certificate of posting is NOT granted for:",
      answer: "Letters posted in train and steamer letter boxes, and redirected articles",
      explanation:
        "Clause 33's closing bar: the certificate must be presented with the articles at an office counter — train and steamer boxes, and redirected articles, are outside it.",
    },
  ],
};

// ============================================================================
// CHAPTER 30 — Post Boxes, Post Bags & Window Delivery
// (PO Guide Part I, Section I, Clauses 55-59)
// ============================================================================

const sp30: StudyPack = {
  chapterId: "ch-30-post-boxes-post-bags-window-delivery",
  deepDiveAddendum: [],
  officialExtracts: [],
  officialTables: [],
  extraRules: [
    {
      ruleNumber: "PO Guide Part I, Clauses 58-59",
      ruleText:
        "Registered and insured articles and money orders are delivered to messengers only under clause 60 conditions. At the addressee's expense the office provides a bag with a lock in which all articles, receipts, acknowledgements, notices and coupons are placed with a memo of contents; the same bag may bring back articles for posting, but never cash. No fee is charged for the use of this bag.",
      plainExplanation:
        "The messenger's bag is an all-paper channel — everything except cash travels in it, free of charge.",
      source: "PO Guide Part I, Section I, Clauses 58-59",
    },
  ],
  extraPyqs: [
    {
      year: 2020,
      examCode: "MTS",
      question: "A renter may clear his post box at any time during business hours except:",
      answer: "For a period of at most half an hour before each delivery",
      explanation:
        "Clause 55(11): the Postmaster may bar clearance for not more than thirty minutes before each delivery so that sorting is not disturbed.",
    },
    {
      year: 2022,
      examCode: "POSTMAN_MG",
      question:
        "Mail addressed to a person 'care of' a post box renter is delivered through the box when the addressee is:",
      answer:
        "Firm personnel, family or guests, institution inmates, or casual visitors and commercial representatives staying with the renter",
      explanation:
        "Clause 55 lists exactly four c/o exceptions; everyone else — other persons or firms — is refused delivery through the box.",
    },
    {
      year: 2024,
      examCode: "MTS",
      question: "If a post box is not cleared for a week, the Postmaster will:",
      answer: "Send a notice by registered post requiring the box to be cleared",
      explanation:
        "Clause 55: the registered notice is the first step; articles still uncleared go out by the postman where they bear the renter's address, and otherwise become undeliverable.",
    },
  ],
};

// ============================================================================
// CHAPTER 31 — Official Postal Articles & Service Stamps
// (PO Guide Part I, Section III, Clauses 198-208)
// ============================================================================

const sp31: StudyPack = {
  chapterId: "ch-31-official-postal-articles-service-stamps",
  deepDiveAddendum: [],
  officialExtracts: [],
  officialTables: [],
  extraRules: [],
  extraPyqs: [
    {
      year: 2021,
      examCode: "MTS",
      question: "Which official postal article is exempt from the superscription requirement?",
      answer: "The service postcard, whose stamp is embossed with the word 'Service'",
      explanation:
        "Clause 198: the embossed 'Service' stamp on the postcard does the superscription's work by itself.",
    },
    {
      year: 2020,
      examCode: "POSTMAN_MG",
      question: "On delivery of an unpaid official letter, the charge made is:",
      answer: "The prepaid rate — single, not double",
      explanation:
        "Clause 199: unpaid official articles are charged the prepaid rate; short-paid ones only the deficiency; doubling never applies to official mail.",
    },
    {
      year: 2023,
      examCode: "MTS",
      question: "In every special bag, the registered articles enclosed are tallied against:",
      answer: "The registered list, signed by the recipient and returned with the empty bag",
      explanation:
        "Clause 205: the recipient tallies the registered contents, signs the list in token of receipt and sends it back with the empty bag to the delivering official.",
    },
  ],
};

// ============================================================================
// CHAPTER 32 — Prohibited Articles, Injurious & Dutiable Treatment
// (PO Guide Part I, Section IV, Clauses 209-214)
// ============================================================================

const sp32: StudyPack = {
  chapterId: "ch-32-prohibited-articles-complete-list",
  deepDiveAddendum: [],
  officialExtracts: [],
  officialTables: [],
  extraRules: [],
  extraPyqs: [
    {
      year: 2019,
      examCode: "MTS",
      question: "For postal purposes, a liquid is treated as inflammable if its flash point is below:",
      answer: "200 degrees Fahrenheit",
      explanation:
        "Clause 209(4) note: the test follows Schedule III of the Petroleum Rules 1937; spirits qualify at 90 degrees F or below, or above 60 under proof.",
    },
    {
      year: 2022,
      examCode: "MTS",
      question: "Licensed chemists may send narcotic drugs by post only by:",
      answer: "Insured parcel post, under a permit of the destination State, each parcel with a declaration",
      explanation:
        "Clause 210: the chemist route needs the State permit, the declaration of consignee and consignor, the permit number and date and the consignee's licence number; Government consignments instead go by parcel post with the indent number and date.",
    },
    {
      year: 2024,
      examCode: "POSTMAN_MG",
      question: "For purposes of postal prohibition, matches are classified as:",
      answer: "Explosives",
      explanation:
        "Clause 209(4) note: matches are included in the term 'explosives' along with the articles defined in the Indian Explosives Act 1884 and the Explosive Substances Act 1908.",
    },
  ],
};

// ============================================================================
// CHAPTER 33 — Products & Services of India Post (Current Portfolio)
// (Official India Post website, indiapost.gov.in)
// ============================================================================

const sp33: StudyPack = {
  chapterId: "ch-33-products-services-india-post",
  deepDiveAddendum: [
    {
      heading: "The five families exactly as the website presents them",
      text: "The website groups the portfolio into five shelves. Mail: Letter, Letter Card, Post Card, Book Post, Literature for the Blind, Periodical Post, Registered Newspaper, Gyan Post, India Post Parcel, plus the premium tier (Speed Post, Logistics Post) with international EMS and letter post reaching 219 destinations. Banking and Remittances: the nine small-savings schemes from the 4 per cent Savings Account to the 8.2 per cent SCSS and Sukanya, the eMO, and India Post Payments Bank. Insurance: Postal Life Insurance from 1884, Rural Postal Life Insurance from 1995, and the social security schemes PMSBY, PMJJBY and APY. Philately: the Buy Stamps portal and SPARSH. Business: BNPL credit, Direct Post, Media Post, e-Post, e-Payment and franking solutions.",
    },
    {
      heading: "Speed Post: standard tariffs and the guaranteed clock",
      text: "Speed Post was introduced on 1 August 1986. A document item may weigh up to 500 grams within 420 x 297 x 24 mm, and tariffs start at Rs 47 countrywide and Rs 19 local per 50 grams, GST extra. Since 17 March 2026 the service carries a time-definite guarantee: 24 Speed Post promises next-day (D+1) delivery of documents and 24 Speed Post Parcel the same D+1 for goods, while 48 Speed Post promises delivery within two days, metro-to-metro, for articles booked before the 4 PM cut-off. The guaranteed tiers count calendar days, so Sundays are delivering days, and a missed date earns the sender the full postage back, claimed online within seven days.",
    },
    {
      heading: "Banking and remittances at current rates",
      text: "The website's rate table runs: Savings Account 4 per cent; Recurring Deposit 6.7 per cent; Time Deposit 6.9 to 7.5 per cent; Monthly Income Scheme 7.4 per cent payable monthly; Senior Citizens Savings Scheme 8.2 per cent; Public Provident Fund 7.1 per cent; Sukanya Samriddhi 8.2 per cent; Kisan Vikas Patra 7.5 per cent, doubling in 115 months; Mahila Samman Savings Certificate 7.5 per cent quarterly compounded; National Savings Certificate VIII Issue 7.7 per cent. The eMO is capped at Rs 10,000. Nomination covers up to four individuals; transfers between CBS offices cost Rs 100 plus GST; maturity below Rs 20,000 is paid in cash; Rs 20,000 and above only by cheque or credit to a savings account.",
    },
    {
      heading: "Insurance and business services",
      text: "Postal Life Insurance began on 1 February 1884 as a welfare scheme for postal employees, reached the Telegraph Department in 1888 and covered female employees in 1894; it is the country's oldest life insurer with more than 50 lakh policies. Rural Postal Life Insurance followed on 24 March 1995 after the Malhotra Committee found only 22 per cent of the insurable population insured. It also distributes PMSBY, PMJJBY and APY. On the business shelf, BNPL extends credit to bulk customers (anyone giving Rs 10,000 of Speed Post business in a calendar month), billed by the 7th of the following month at 12 per cent per annum on default; cash customers earn a discount once the month's business reaches Rs 50,000.",
    },
  ],
  officialExtracts: [
    {
      heading: "Speed Post",
      text: "Speed Post was introduced on 1st August 1986. It delivers across the country @ INR 47.00 (GST extra) and Local @ INR 19.00 (GST extra) for consignments up to 50 grams. The document item shall not exceed 500 grams or the dimensions 420 mm, 297 mm and 24 mm in length, breadth and thickness.",
      source: "indiapost.gov.in — Mail Products (accessed 2026)",
    },
    {
      heading: "Money order",
      text: "The maximum amount for which a single money order may be issued shall not exceed ten thousand rupees and shall not include a fraction of a rupee. Payment shall ordinarily be made at the address of the payee, to the payee or any person authorized by the payee. A certificate of payment is issued on request within three months from the date of booking.",
      source: "indiapost.gov.in — Money Remittance (accessed 2026)",
    },
    {
      heading: "BNPL",
      text: "Bulk customer is anyone providing Rs. 10,000 worth of speed post business in a calendar month at a Speed Post booking office. The BNPL bill is raised by the 7th day of the following month and payable in full on or before the last day of the month in which it is raised; default attracts penalty at 12% per annum from the bill date.",
      source: "indiapost.gov.in — Business Services (accessed 2026)",
    },
  ],
  officialTables: [
    {
      title: "Small savings rates as displayed on the website",
      columns: ["Scheme", "Rate", "Note"],
      rows: [
        ["Savings Account", "4.0%", "Per annum"],
        ["Recurring Deposit", "6.7%", "Quarterly compounded"],
        ["Time Deposit", "6.9% to 7.5%", "By period"],
        ["Monthly Income Scheme", "7.4%", "Payable monthly"],
        ["Senior Citizens Savings Scheme", "8.2%", "Highest current rate"],
        ["Public Provident Fund", "7.1%", "Compounded yearly"],
        ["Sukanya Samriddhi", "8.2%", "Yearly compounded"],
        ["Kisan Vikas Patra", "7.5%", "Doubles in 115 months"],
        ["Mahila Samman Savings Certificate", "7.5%", "Quarterly compounded"],
        ["National Savings Certificate (VIII Issue)", "7.7%", "Payable at maturity"],
      ],
      source: "indiapost.gov.in — Saving Schemes (accessed 2026)",
    },
  ],
  extraRules: [
    {
      ruleNumber: "India Post website — India Post Parcel (Retail)",
      ruleText:
        "Anything over 500 grams or 140 x 90 mm (or roll form 100 mm, length plus twice diameter 170 mm, with 2 mm tolerance) is treated as a parcel; maximum 1.5 m length, 3 m length plus girth, 35 kg gross weight, postage fully prepaid. Every parcel is an accountable item.",
      plainExplanation:
        "Parcel limits in one line: 500 g / 140 x 90 mm to qualify; 1.5 m by 3 m by 35 kg to travel.",
      source: "indiapost.gov.in — Mail Products (accessed 2026)",
    },
    {
      ruleNumber: "India Post website — international letter post",
      ruleText:
        "Letter-post services reach 219 destinations; registration costs Rs 150 per article (Rs 750 per M Bag) above postage. Export of commercial items through the postal channel is supported by the DakGhar Niryat Kendra portals.",
      plainExplanation:
        "219 destinations; Rs 150 to register an article, Rs 750 per M Bag; exporters route through DNK portals.",
      source: "indiapost.gov.in — International Mail (accessed 2026)",
    },
    {
      ruleNumber: "India Post website — helpline and citizen services",
      ruleText:
        "The customer helpline 18002666868 works 8 AM to 8 PM with IVRS round the clock, 365 days; IPPB queries go to 155299. Aadhaar enrolment and updation run at 13,352 centres; Passenger Reservation System railway tickets and Post Office Passport Seva Kendras operate with partner ministries.",
      plainExplanation:
        "One helpline number, one IPPB number, 13,352 Aadhaar centres — the three numbers the website repeats most.",
      source: "indiapost.gov.in — Customer Care (accessed 2026)",
    },
  ],
  extraPyqs: [
    {
      year: 2021,
      examCode: "MTS",
      question: "The maximum gross weight of an India Post Parcel is:",
      answer: "35 kg",
      explanation:
        "The website's parcel page: over 500 g or 140 x 90 mm makes an article a parcel; it may run to 1.5 m length, 3 m length-plus-girth and 35 kg gross.",
    },
    {
      year: 2020,
      examCode: "POSTMAN_MG",
      question: "Registration of an international letter-post article costs, above postage:",
      answer: "Rs 150 per article, and Rs 750 per M Bag",
      explanation:
        "The international pages: letter post reaches 219 destinations; the M Bag of bulk printed matter for one addressee registers at Rs 750.",
    },
    {
      year: 2023,
      examCode: "MTS",
      question: "At the current rate, a Kisan Vikas Patra doubles in:",
      answer: "115 months — 9 years and 7 months",
      explanation:
        "The website's saving schemes table: KVP carries 7.5 per cent with the amount doubling in 115 months.",
    },
  ],
};

// ============================================================================
// CHAPTER 34 — The Definitions Dictionary (Postal Manual Vol V, Chapter I)
// (Postal Manual Volume V, Rules 1-57-A)
// ============================================================================

const sp34: StudyPack = {
  chapterId: "ch-34-definitions-dictionary-vol5",
  deepDiveAddendum: [
    {
      heading: "The office pyramid: HO, GPO, SO, BO",
      text: "Volume V fixes the hierarchy before anything else. The Head Office is the office of account for its group of sub and branch offices under a Head Postmaster; a first-class HO at Circle headquarters becomes the General Post Office. The Sub-Office is subordinate to and in account with a Head Office, headed by a Sub-Postmaster — a town sub-office shares its town with the HO. The Branch Office is of lower status, in direct account with a Head or Sub-Office termed its accounts office, headed by a Branch Postmaster. Beside the delivery pyramid, the Returned Letter Office at Circle headquarters deals with unclaimed and refused articles and those with undecipherable or incomplete addresses.",
    },
    {
      heading: "Sets, trips, beats and stations",
      text: "A set of a section is the establishment of sorting assistants that works together throughout the beat of the same section in both directions. A set of a Mail Office is the establishment on duty at the same time, numbered consecutively with Set No. 1 commencing at or immediately after zero hours; alternate-night sets carry 'Batch A' and 'Batch B'. A trip is one journey of a set from one end of the beat to the other — the out-trip towards the out-station, the in-trip towards headquarters. A changing station is where the beats of two transit sections join and the mails of one are handed to the other; connecting sections are sections working in trains in immediate connection.",
    },
    {
      heading: "The bag family: due versus unusual",
      text: "The dictionary sorts every bag by one question: must it be made up even when empty? Due bags: the mail bag; the registered bag, prepared whether or not there is anything to send; the transit bag, which must contain a mail list; the account bag (SO to HO); the BO bag; and the registered packet bag where prescribed. Not due: parcel bags (unusual mails when dispatched), packet bags, cash bags, special bags, camp bags and telegraph covers; every bundle (labelled, registered, insured) sits outside the due family. Two symbols help: 'F' marks an SO mail bag carrying a cash bag inside the registered bag; 'P' marks the registered bag inside a mail bag.",
    },
    {
      heading: "Bundles, check-slips and the sorting vocabulary",
      text: "A labelled bundle is a collection of faced unregistered articles tied with a check-slip, treated as one article in sorting. Station bundles are made when the articles for an office exceed fourteen; territorial bundles at twenty-five and above. The check-slip colours: pink for ordinary paid and unpaid bundles, white for ordinary sorting bundles (two blue diagonals mark express, green marks local) and blue marked 'Air Mail' for foreign airmail bundles. A late letter is posted after the closing hour within the allowed interval, late fee affixed; a too-late letter is the same without full prepayment, stamped and detained. Mis-sent is a transit error; mis-directed is a wrong English destination written at the office of posting.",
    },
  ],
  officialExtracts: [
    {
      heading: "The office pyramid",
      text: "The Head Office is the chief office of a group of offices and is the office of account for its sub and branch offices. The Sub-Office is an office subordinate to a Head Office and in direct account with it. The Branch Office is an office of lower status than a Sub-Office, in direct account with a Head Office or Sub-Office termed its accounts office.",
      source: "Postal Manual Vol V, Chapter I, Rules 5-8",
    },
    {
      heading: "Due mails and unusual mails",
      text: "Due mails are all bags, articles and documents which must be dispatched daily or at regular intervals. Unusual mails are parcel bags, packet bags, special bags, camp bags, telegraph bags and any other bags not included in the term 'due mail'.",
      source: "Postal Manual Vol V, Chapter I, Rule 53",
    },
    {
      heading: "Late and too-late letters",
      text: "Late letters are letters presented at the window of a Post Office or Mail Office, or posted in a Mail Office's letter box, after the prescribed closing hour of the mail but within the allowed interval, with the prescribed late fee affixed besides postage. 'Too late' letters are those posted within that interval without full prepayment of postage and late fee.",
      source: "Postal Manual Vol V, Chapter I, Rule 56-A",
    },
  ],
  officialTables: [
    {
      title: "The check-slip colour code",
      columns: ["Slip", "Used for", "Special marks"],
      rows: [
        ["Pink", "Ordinary paid and unpaid station bundles", "None"],
        [
          "White",
          "Ordinary sorting bundles",
          "Two diagonal blue lines for express; green for local articles",
        ],
        ["Blue 'Air Mail'", "Foreign airmail bundles", "Blue slip marked Air Mail"],
        [
          "M.O. 70 (red)",
          "Money-order bundles (Form M.O. 70, red on white or Badami paper)",
          "Notes the number of money orders",
        ],
      ],
      source: "Postal Manual Vol V, Chapter I, Rules 25 and 25-A",
    },
  ],
  extraRules: [
    {
      ruleNumber: "PM Vol V, Rule 26",
      ruleText:
        "A mail bag contains unregistered and registered letter mail (the registered articles enclosed in a registered bag) and unregistered parcels; it is of three kinds — station, sorting and combined — and mail bags are due bags. Bags between a cash office and a financed SO contain a cash bag inside the registered bag, marked 'F' in the due-mail lists.",
      plainExplanation:
        "The mail bag is the workhorse due bag — three kinds, registered articles always inside their own registered bag, 'F' flags the cash-bag-inside cases.",
      source: "Postal Manual Vol V, Chapter I, Rule 26",
    },
    {
      ruleNumber: "PM Vol V, Rules 21-A and 21-B",
      ruleText:
        "A set of a section is the establishment of sorting assistants which works together throughout the beat of the same section in both directions, and every set of a section has the same working hours, strength and mail exchange. A set of a Mail Office is numbered consecutively, with Set No. 1 commencing at or immediately after zero hours; alternate-night sets are called 'Batch A' and 'Batch B'.",
      plainExplanation:
        "Section sets are interchangeable clones; Mail Office sets are consecutive from zero hours, with A and B batches sharing alternate nights.",
      source: "Postal Manual Vol V, Chapter I, Rules 21-A and 21-B",
    },
    {
      ruleNumber: "PM Vol V, Rule 15-A",
      ruleText:
        "Corporate Mail Offices and Bulk Mail Centres serve bulk mailers — a firm capable of posting 5000 unregistered or 250 registered articles at a time — who receive customised sorting lists, prepare bundles and bring them with a duplicate invoice for verification and grouping.",
      plainExplanation:
        "The CMO/BMC threshold: 5000 unregistered or 250 registered articles at a time — one firm, one customised sorting list.",
      source: "Postal Manual Vol V, Chapter I, Rule 15-A",
    },
  ],
  extraPyqs: [
    {
      year: 2020,
      examCode: "MTS",
      question: "A station bundle is ordinarily made when the articles for an office exceed:",
      answer: "Fourteen",
      explanation:
        "Rule 24: above fourteen, a station bundle with its pink check-slip; territorial bundles begin at twenty-five.",
    },
    {
      year: 2022,
      examCode: "POSTMAN_MG",
      question:
        "A firm qualifies as a bulk mailer for a Corporate Mail Office or Bulk Mail Centre when it can post:",
      answer: "5000 unregistered or 250 registered articles at a time",
      explanation:
        "Rule 15-A sets both thresholds; the mailer then receives a customised sorting list and brings bundles with a duplicate invoice.",
    },
    {
      year: 2021,
      examCode: "MTS",
      question: "An airmail bag or air TB must not exceed:",
      answer: "30 kg",
      explanation:
        "Rule 26-A: the All-Up airmail bag in blue dosuti travels at up to 30 kg; under fifty articles without insured items may travel in an airmail cover instead.",
    },
  ],
};

// ============================================================================
// REGISTRY EXPORT
// ============================================================================

export const studyPacksPoGuideLate: StudyPack[] = [
  sp28,
  sp29,
  sp30,
  sp31,
  sp32,
  sp33,
  sp34,
];
