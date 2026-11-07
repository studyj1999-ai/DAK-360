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
  deepDiveAddendum: [
    {
      heading: "The 8:30 PM ceiling and the night post office timetable",
      text: "A night post office is not a separate class of office — it is an ordinary office whose hours the Director-General has extended. The counter may stay open up to 8:30 PM and work on Sundays, transacting only the business the DG has authorised. In extended hours it books registered and value-payable articles, issues telegraphic money orders, and sells Indian Postal Orders and stamps. Two inner clocks matter: Savings Bank deposits and the sale of cash certificates are accepted up to 7:00 PM on weekdays only, and payment of telegraphic money orders stops at 6:00 PM. On Sundays and holidays the office runs one restricted shift, 10:00 to 17:00, with delivery, money-order payment and Savings Bank work suspended.",
    },
    {
      heading: "Sundays, holidays and the late-fee window",
      text: "Except night post offices, every office closes on Sundays and post office holidays: no business is transacted, no street letter box is cleared, no mail is delivered. For urgent mailers the Guide leaves a late-fee window: letters may be posted with the prescribed late fee during specified hours in the letter boxes of RMS offices, selected offices and mail vans. Machine-franked articles must never be posted in a post-office or mail-van letter box. Registered newspapers are accepted on these days without late fee at Press Sorting Offices, RMS offices and night post offices. The compulsory list has eleven fixed days — Republic Day, Independence Day, Gandhi Jayanti and eight festivals — plus five circle-varying days.",
    },
    {
      heading: "Mobile post office vans and the five-hour cap",
      text: "Mobile post offices are vans that serve a city on a published schedule, giving late posting facility in different areas at different timings. The Guide names twelve cities: Bombay, Calcutta, Delhi, Madras, Ahmedabad, Nagpur, Hyderabad, Bangalore, Kanpur, Poona, Jaipur and Bhilai Industrial Township. A van sells stamps and stationery, grants certificates of posting, books surface and air registered letter-mail articles and air parcels, and accepts unregistered letter mail, but never insured or value-payable articles. The Madras and Nagpur vans also booked money orders. The vans close on Sundays and postal holidays. Remember the other cap: offices in charge of extra-departmental agents (today's GDS branch offices) may be kept open for a maximum of five hours only.",
    },
  ],
  officialExtracts: [
    {
      heading: "Night post offices",
      text: "The Director-General may extend the working hours of any post office up to 8:30 P.M. and keep them open on Sundays also. These post offices will be termed 'night post offices' and will transact those transactions which have been authorized by the Director-General.",
      source: "PO Guide Part I, Section I, Clause 3",
    },
    {
      heading: "Business hours",
      text: "The public business hours are fixed with regard to local convenience and the arrival and departure timings of the mails, and all work at the post office counters is stopped precisely at the latest hours fixed. Post offices in charge of extra-departmental agents are kept open for a maximum period of five hours only.",
      source: "PO Guide Part I, Section I, Clause 5",
    },
    {
      heading: "Sundays and holidays",
      text: "Except the night post offices, all post offices are generally closed on Sundays and P.O. holidays, and no business is transacted with the public. There is also no clearance of street letter boxes or delivery of mails on such days.",
      source: "PO Guide Part I, Section I, Clause 7",
    },
  ],
  officialTables: [
    {
      title: "The eleven compulsory post office holidays",
      columns: ["Holiday", "Date or note"],
      rows: [
        ["Republic Day", "26 January"],
        ["Independence Day", "15 August"],
        ["Mahatma Gandhi's Birthday", "2 October"],
        ["Idul-Zuha (Bakr-Id)", "Date varies"],
        ["Muharram", "Date varies"],
        ["Idul-Fitr", "Date varies"],
        ["Good Friday", "Friday before Easter Sunday"],
        ["Christmas Day", "25 December"],
        ["Budha Purnima", "Date varies"],
        ["Guru Nanak Birthday", "Date varies"],
        ["Mahavir Jayanti", "Date varies"],
        ["Five additional days", "Vary from circle to circle"],
      ],
      source: "PO Guide Part I, Section I, Clause 8",
    },
  ],
  extraRules: [
    {
      ruleNumber: "PO Guide Part I, Clause 3(ii)",
      ruleText:
        "During extended hours the night post office will generally book registered articles including value-payable articles, issue telegraphic money orders, and sell Indian Postal Orders and postage stamps. Savings Bank deposits and sale of cash certificates are available up to 7:00 P.M. on week days only, and payment of telegraphic money orders is effected up to 6:00 P.M.",
      plainExplanation:
        "The night-office ladder: counter 8:30, savings 7:00, TMO payment 6:00 — each closing earlier than the last.",
      source: "PO Guide Part I, Section I, Clause 3",
    },
    {
      ruleNumber: "PO Guide Part I, Clause 4",
      ruleText:
        "Mobile Post Offices provide late posting facility in different areas of a city at different timings according to a fixed schedule, excluding insured and value-payable articles. They remain closed on Sundays and postal holidays. The Mobile Post Offices at Madras and Nagpur were also permitted to book money orders.",
      plainExplanation:
        "The van's menu: stamps, certificates of posting, registered letter mail and air parcels — no insured, no VP; two cities added money orders.",
      source: "PO Guide Part I, Section I, Clause 4",
    },
    {
      ruleNumber: "PO Guide Part I, Clause 5(ii)(a)-(c)",
      ruleText:
        "Reference and enquiries, sale of postage stamps and stationery and grant of certificates of posting are available during the entire working hours; booking of registered and insured articles, parcels and telegraphic money orders for about six to seven hours on weekdays and about five hours on Saturdays; issue of money orders, Savings Bank and certificate transactions for about five hours on weekdays and about three hours on Saturdays.",
      plainExplanation:
        "The counter clock: all day stamps, 6-7 hours registering, 5 hours transacting — Saturday trims each and pulls the stops to 3 PM and 1 PM.",
      source: "PO Guide Part I, Section I, Clause 5",
    },
  ],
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
  deepDiveAddendum: [
    {
      heading: "Why letters die at the Returned Letter Office",
      text: "Most dead mail is not lost — it is unaddressable. An article addressed to a class of persons, to initials, to a clearly fictitious name, or to a Christian name without a surname bears an indefinite address, and the Post Office will not deliver it. Articles addressed merely to a post office, or 'Poste Restante', or to the care of a postmaster, are equally undeliverable. The rescue line is the sender's address at the lower left, marked 'From': an undelivered article with a legible sender comes back unopened; with no clue to the sender it is destroyed at the Returned Letter Office. Registration, insurance, value-payable transmission and money orders are refused outright unless definitely addressed.",
    },
    {
      heading: "Recall of articles: procedure and fee",
      text: "A sender who has posted a letter in error can pull it back — but only before delivery, confiscation or seizure. The application is made by the sender or a person authorised by him in writing, through any post office, with a statement of the reasons, which may travel in a sealed cover opened only by the authority empowered to order redelivery. The prescribed fee for recall or alteration of address is Rs 19. The order can come only from the Central Government, the Director-General, a Postmaster-General, or another authorised authority: a first-class Postmaster for his own office, or the Superintendent of Post Offices of the area. Foreign articles qualify only in countries the Director-General has notified.",
    },
    {
      heading: "What a certificate of posting proves — and does not",
      text: "The certificate of posting is a stamped receipt for unregistered mail. It proves only one thing: that the articles listed on it were actually posted. It does not certify prepayment, does not guarantee same-day dispatch, confers no claim to compensation for loss, damage or delay, and proves nothing about the contents. The form must be written in ink, carry an exact copy of each address, bear a fee stamp or franking impression, state the number of articles in words at the foot, and cover no more than three articles. Each certificate is presented with its articles during the fixed hours. Certificates are never granted for letters posted in train or steamer letter boxes, nor for redirected articles.",
    },
  ],
  officialExtracts: [
    {
      heading: "Method of address",
      text: "The address should be written parallel to the length of the cover and in the lower half and towards the right-hand side of the front of the article, leaving a clear margin of at least 3 centimetres at the top for the postage stamps and labels, postmarks and other indications. The post town should be noted in block letters according to the approved spelling and should be underlined. The PIN code should be noted below.",
      source: "PO Guide Part I, Section I, Clause 26",
    },
    {
      heading: "Certificate of posting",
      text: "The certificate written in ink must be presented to an officer on duty along with the articles; it must contain an exact copy of the addresses on the articles and have a postage stamp affixed in payment of the prescribed fee; the actual number of articles must be written in words at the foot; no more than three articles should be entered in a single certificate.",
      source: "PO Guide Part I, Section I, Clause 33",
    },
    {
      heading: "Recall of articles",
      text: "The sender of a postal article posted in India may have it withdrawn from the post, or have its address altered, so long as the article has not been delivered to the addressee, confiscated, destroyed or seized. No article shall be recalled except under the orders of the Central Government, the Director-General, a Postmaster-General or such other authorised authority.",
      source: "PO Guide Part I, Section I, Clause 34",
    },
  ],
  officialTables: [
    {
      title: "Definite versus indefinite addresses — the Guide's own examples",
      columns: ["Address as written", "Treated as", "Why"],
      rows: [
        [
          "The Chief Secretary to the Govt. of H.P., Ellerslie, Simla",
          "Definite",
          "A particular officer at a particular place",
        ],
        ["Chief Secretary, Shimla", "Indefinite", "A class of person, no definite place"],
        [
          "The Occupant, No. 10 Park Street, Calcutta-700016",
          "Definite",
          "Specifies a definite place of delivery",
        ],
        ["The non-commissioned officer, Meerut", "Indefinite", "A class of person, no definite place"],
        ["Poste Restante, or care of the Postmaster", "Indefinite", "Never delivered by the Post Office"],
      ],
      source: "PO Guide Part I, Section I, Clause 29",
    },
  ],
  extraRules: [
    {
      ruleNumber: "PO Guide Part I, Clause 26(c)-(d)",
      ruleText:
        "For urban delivery the order is: name; profession; house and street; locality; post box; post town and PIN; district and state. For rural delivery: name; father's or husband's name; profession; house; village and firka; post office and PIN; taluk; district and state — the taluk and district may be omitted when the correct PIN is written. Indications of route like 'via' should not be given.",
      plainExplanation:
        "Two ladders to learn: the rural one inserts father's or husband's name after the addressee and the village before the office; a correct PIN waives the last two rural lines.",
      source: "PO Guide Part I, Section I, Clause 26",
    },
    {
      ruleNumber: "PO Guide Part I, Clause 28",
      ruleText:
        "Mails for Naval personnel on board INS ships should be addressed c/o the Fleet Mail Office, Bombay, with the number, rank and name of the addressee and the name of the ship.",
      plainExplanation:
        "The sailor's address has no post town either — everything rides the Fleet Mail Office at Bombay.",
      source: "PO Guide Part I, Section I, Clause 28",
    },
    {
      ruleNumber: "PO Guide Part I, Clause 32",
      ruleText:
        "The object of the certificate of posting is to afford the public an assurance that letters and articles entrusted to servants or messengers have actually been posted. It does not certify that the articles were fully prepaid, does not guarantee same-day dispatch, confers no claim to compensation for loss, damage or delay, and proves nothing about the contents.",
      plainExplanation:
        "One sentence of purpose followed by four disclaimers — the certificate covers the messenger risk and nothing else.",
      source: "PO Guide Part I, Section I, Clause 32",
    },
  ],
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
  deepDiveAddendum: [
    {
      heading: "Rent, deposit and the renewal clock",
      text: "Rent is payable in advance with the application or renewal, and once allotted it is not refunded; a written claim reaching the Postmaster before allotment may still be admitted. The deposit is paid on allotment before the key is made over, normally only at first rental, and never adjusts against another box. The rental period runs from the first day of the month in which the box is allotted; renewals run from the first day of the following month. A renewal arriving within fifteen days after expiry, with the further rent, may be entertained for sufficient cause if the same box is available; otherwise it is a fresh application.",
    },
    {
      heading: "Window delivery and the messenger system",
      text: "Where the post box system is not in force, any resident inside the postman's ordinary beat can ask in writing that his mail be kept at the office and handed over at the window during business hours, free. For places not served daily, residents may send messengers: unregistered articles are delivered to the messenger, who pays postage due unless money is deposited in advance, the office keeping an account and adjusting it at intervals. At the addressee's expense the office provides a locked bag (one key with the Postmaster, one with the addressee) holding articles, receipts and acknowledgements with a memo of contents. The same bag may bring back articles for posting, but never cash.",
    },
    {
      heading: "Heavy receivers, allied concerns and the uncleared box",
      text: "A renter whose mail outgrows the box may take an additional box bearing the same number, on the same terms. Through the same box he may also receive the mail of allied concerns he owns or agents for, on a separate fee per concern. Mail for other persons 'care of' the box enters only for firm personnel, family and guests, institution inmates, and casual visitors and commercial representatives staying with him. If the box is not cleared for a week, the Postmaster sends a registered notice; articles still uncleared go out by the postman where they bear the renter's address, and otherwise become undeliverable. Too-frequent registered notices or frequent redirection of box mail amounts to misuse.",
    },
  ],
  officialExtracts: [
    {
      heading: "Articles delivered through a post box",
      text: "Only fully prepaid unregistered articles of the letter mail bearing the post box number are delivered through the post box. Registered, insured and value-payable articles as also money orders addressed payable to the person or firm in whose name the post box stands registered will be delivered or paid through the postman.",
      source: "PO Guide Part I, Section I, Clause 55(1)",
    },
    {
      heading: "Post bags",
      text: "The system of delivery of postal articles in a bag, which along with a lock and duplicate key is to be supplied by the renter, is available at all delivery post offices. These bags, except those rented in combination with a post box with the same number, may be used by the renter for dispatching to the post office fully prepaid unregistered letters, postcards, inland letter cards, newspapers and packets for posting.",
      source: "PO Guide Part I, Section I, Clause 56",
    },
    {
      heading: "Window delivery",
      text: "Except where the post box system is in force, any person residing within the ordinary beat of the postmen can have all letters and other postal articles received to his address delivered to him regularly, during business hours at the window of a post office, free of any charge, provided the articles are taken over loose and the addressee makes a written application.",
      source: "PO Guide Part I, Section I, Clause 57",
    },
  ],
  officialTables: [
    {
      title: "Post box numeric anchors",
      columns: ["Number", "What it governs"],
      rows: [
        ["7 days", "Reporting a change of business address to the Postmaster — Clause 55(4)"],
        [
          "15 days",
          "Surrendering the lock and key after expiry, or a late renewal with sufficient cause — Clause 55(7)",
        ],
        ["Half an hour", "Maximum bar on clearing the box before each delivery — Clause 55(11)"],
        ["One week", "An uncleared box before the Postmaster's registered notice — Clause 55"],
      ],
      source: "PO Guide Part I, Section I, Clause 55",
    },
  ],
  extraRules: [
    {
      ruleNumber: "PO Guide Part I, Clause 55(2)",
      ruleText:
        "The applicant should state the exact nature of his business, certified by two respectable gentlemen not connected with him, and furnish his business address. The Post Office may withdraw a box without notice if the information furnished is incorrect or the box is misused.",
      plainExplanation:
        "The gate-keeping pair: two respectable strangers vouch for the business; wrong information or misuse loses the box without notice.",
      source: "PO Guide Part I, Section I, Clause 55",
    },
    {
      ruleNumber: "PO Guide Part I, Clause 55(7)(i)-(ii)",
      ruleText:
        "If the key or lock is lost or damaged, the renter must immediately notify the Postmaster and credit the cost of both lock and key, failing which the deposit is forfeited; on crediting the cost, a new lock and key is supplied. Failure to intimate loss or damage entails cancellation of the allotment.",
      plainExplanation:
        "Lose the key, pay for the lock and key pair at once — silence forfeits the deposit and cancels the allotment.",
      source: "PO Guide Part I, Section I, Clause 55",
    },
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
  deepDiveAddendum: [
    {
      heading: "The validity trio and franking of official articles",
      text: "An official postal article travels on three elements: the superscription, the signature and the designation. The sending officer writes 'On India Government Service' — or 'On Service' for other authorised bodies — at the top, and enters his full signature and official designation at the lower left corner; a responsible officer assigned the dispatch may sign instead. Prepayment is made with service stamps or a licensed franking machine impression. Service postcards, whose stamp is embossed with the word 'Service', need no superscription. Postmasters may recognise well-known abbreviated designations and facsimile signature stamps; printed names are accepted only for official gazettes in open covers. Service stamps on an article lacking the trio are not recognised in payment of postage.",
    },
    {
      heading: "'Service Unpaid' in both directions",
      text: "Where it is not advisable to entrust postage stamps to a subordinate official, the superior may allow him to post official articles other than parcels without prepayment, the charge falling on the receiving office; parcel postage is always prepaid. An unpaid postcard, letter or packet is charged the prepaid rate on delivery, and a short-paid one only the deficiency — never double. Upward too: a private citizen sending a communication required by law or rule may superscribe 'Service Unpaid', addressed to the officer's full official designation and endorsed under the sender's full signature, paying single rates on delivery. The postage marked due is initialed by the Postmaster. Service stamps are never accepted in payment of postage due.",
    },
    {
      heading: "Camp bags and their three booking modes",
      text: "Camp bags of office files travel under the sender's arrangements in one of three modes. Booked as a parcel, the bag is charged as a 10-kg parcel plus the registration fee and an incidental charge of Rs 16, sent by surface. Booked as an air parcel, it carries air parcel rates plus registration and an incidental charge of Rs 6. Booked as letter mail, only the registration fee applies. All charges are prepaid in service stamps, and the bag carries two labels — an address label and a tag label reading 'To be forwarded loose'. Camp bags are booked and delivered on all days including Sundays and holidays, and no camp-addressed article may be redirected in transit.",
    },
  ],
  officialExtracts: [
    {
      heading: "Official postal articles",
      text: "Every official postal article, prepaid or not, must bear the superscription 'On India Government Service' when posted by Government officials authorized to use service postage stamps, or 'On Service' when posted by all others so authorized. The superscription must be supported by the signature and official designation of the sender. Service stamps affixed to an article which does not bear the prescribed superscription will not be recognized in payment of postage.",
      source: "PO Guide Part I, Section III, Clause 198",
    },
    {
      heading: "Who may use service stamps",
      text: "All Government officials, except those who are on leave, or have retired from the service, are entitled to use service postage stamps on official postal articles relating to the Government service, official duties or official business of that Government, institution or body.",
      source: "PO Guide Part I, Section III, Clause 200",
    },
    {
      heading: "Camp articles and special bags",
      text: "The Post Office will deliver to the President, Vice-President, Ministers of the Central Government and certain high officers of Government, wherever they may be, fully prepaid uninsured inland camp articles of the letter mail addressed 'Camp' without the addition of the name of any post town. Special bags will be delivered on all days including Sundays and holidays.",
      source: "PO Guide Part I, Section III, Clause 205",
    },
  ],
  officialTables: [
    {
      title: "Camp bag booking modes",
      columns: ["Booked as", "Charges", "Mode"],
      rows: [
        [
          "Parcel",
          "10-kg parcel rate + registration + Rs 16 incidental",
          "Surface, maximum 10 kg, loose with other bags",
        ],
        ["Air parcel", "Air parcel rates + registration + Rs 6 incidental", "By air"],
        ["Letter mail", "Registration fee only", "Ordinary letter-mail channel"],
      ],
      source: "PO Guide Part I, Section III, Clause 205(4)",
    },
  ],
  extraRules: [
    {
      ruleNumber: "PO Guide Part I, Clause 199",
      ruleText:
        "On delivery of an unpaid postcard, letter card, letter or packet, the prepaid rate is charged; on an insufficiently paid one, only the deficiency. Prepayment of postage on parcels is compulsory.",
      plainExplanation:
        "Unpaid official mail pays single rates on delivery, short-paid pays only the gap — and parcels are always prepaid.",
      source: "PO Guide Part I, Section III, Clause 199",
    },
    {
      ruleNumber: "PO Guide Part I, Clause 202",
      ruleText:
        "If an ordinary postage stamp is used instead of a service stamp, the Post Office still recognises the article as official but reports the irregularity to the officer concerned, and to the Head of the Circle if it recurs.",
      plainExplanation:
        "Wrong stamps do not kill the article — they only generate an irregularity report that climbs to the Head of the Circle when frequent.",
      source: "PO Guide Part I, Section III, Clause 202",
    },
    {
      ruleNumber: "PO Guide Part I, Clause 205(4)",
      ruleText:
        "Camp bags booked as parcel are charged as a 10-kg parcel plus registration fee and an incidental charge of Rs 16 irrespective of weight (maximum 10 kg); as air parcel, at air parcel rates plus registration and an incidental charge of Rs 6; as letter mail, only the registration fee applies. All charges are prepaid in service stamps.",
      plainExplanation:
        "'16 surface, 6 air, 0 letter' — the camp-bag money ladder, all paid in service stamps.",
      source: "PO Guide Part I, Section III, Clause 205",
    },
  ],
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
  deepDiveAddendum: [
    {
      heading: "The ten general prohibitions, with their technical anchors",
      text: "Clause 209 fixes ten heads. Anything sent in contravention of an enactment goes first. Obscene prints and cards follow, along with covers bearing indecent, obscene, seditious, scurrilous, threatening or grossly offensive matter. The dangerous head carries technical notes: a liquid is inflammable if its flash point is below 200 degrees Fahrenheit; spirits flash at 90 degrees or below, or exceed about 60 under proof; turpentine and varnishes are inflammable; matches count as explosives. Unprotected sharp instruments — pins may never fasten a cover — noxious living creatures, lottery material (Government lotteries excepted with an outside declaration), non-compliant newspapers, gold coin or bullion above Rs 10,000, and covers with the address side divided for successive addresses complete the list.",
    },
    {
      heading: "Injurious articles: detention and the pin rule",
      text: "Clause 211 lets the postmaster detain, not decide. With good reason to suspect that contents are likely to injure the mails or harm postal staff, he detains the suspected article and refers the case at once for the orders of the Head of the Circle. Pin-fastened articles follow a separate track: detected at the office of posting, the article is returned at once to the sender; detected later, it goes back through the Returned Letter Office with the pins first removed. The clause-212 track then sorts contraband: confirmed cases return to the sender, suspects travel onward marked 'Doubtful' and are opened in the presence of the addressee, and dutiable imports are held until the customs duty payable has been paid.",
    },
    {
      heading: "Local prohibitions: same article, different geography",
      text: "Clause 210 bans by place what clause 209 bans by nature. Between places in India, the narcotic drugs of the Dangerous Drugs Act 1930 cannot move by post: Government consignments travel only by parcel post with a declaration naming consignee and consignor and the indent number and date; licensed chemists may send them by insured parcel post under a destination-State permit. Bird skins and feathers are barred to and from Port Blair and Nancowry. Coca leaf and hemp are barred for Punjab and Delhi. Kutch may not leave Jammu and Kashmir except under a Conservator of Forests permit. Three plant quarantines close the list: San Jose scale, Icerya Purchasi and Bunchy Top bananas from the notified states.",
    },
  ],
  officialExtracts: [
    {
      heading: "General prohibitions",
      text: "The transmission by the inland post is prohibited of: anything sent in contravention of any enactment; indecent or obscene articles; explosive, inflammable, dangerous, filthy, noxious or deleterious substances; sharp instruments not properly protected; living creatures or other things noxious or likely to injure postal articles or officers; lottery tickets and inducements; newspapers that have not complied with the Press and Registration of Books Act 1867; gold coin or bullion of a value exceeding Rs 10,000; and letter-mail articles of which the address side has been marked off into divisions intended to receive successive addresses.",
      source: "PO Guide Part I, Section IV, Clause 209",
    },
    {
      heading: "Injurious articles",
      text: "In any case in which a postmaster has good reason to suspect that the contents of any postal article are likely to injure the mails or harm the person of any one engaged in the postal service, he is directed to detain the suspected article and to refer the case at once for the orders of the Head of the Circle.",
      source: "PO Guide Part I, Section IV, Clause 211",
    },
    {
      heading: "Prohibited or dutiable articles",
      text: "Any postal article found to contain goods being imported or transmitted in contravention of any enactment will be returned to the sender, and if only suspected to contain such goods will be forwarded marked 'Doubtful' to the office of destination, where it will be opened in the presence of the addressee. Imported postal articles containing coin, bullion, precious stones, jewellery, articles of gold or silver or other articles liable to customs duty will not be transmitted unless and until the customs duty payable has been paid.",
      source: "PO Guide Part I, Section IV, Clause 212",
    },
  ],
  officialTables: [
    {
      title: "Local prohibitions by geography",
      columns: ["Article", "Restriction"],
      rows: [
        [
          "Narcotic drugs",
          "Between places in India: Government by parcel post with declaration; licensed chemists by insured parcel post with State permits",
        ],
        [
          "Bird skins and feathers",
          "Prohibited to or from Port Blair and Nancowry (ostrich feathers and natural-history specimens excepted)",
        ],
        ["Coca leaves and hemp", "Prohibited to or from Punjab and Delhi"],
        [
          "Kutch (mineral resin)",
          "Not out of Jammu and Kashmir except under a Conservator of Forests permit",
        ],
        [
          "Plant material carrying pests",
          "San Jose scale, Icerya Purchasi and Bunchy Top bananas from the notified states",
        ],
      ],
      source: "PO Guide Part I, Section IV, Clause 210",
    },
  ],
  extraRules: [
    {
      ruleNumber: "PO Guide Part I, Clause 209(4) note",
      ruleText:
        "A liquid is inflammable if its flash point is below 200 degrees Fahrenheit when tested according to Schedule III of the Petroleum Rules 1937. Spirits with a flash point of 90 degrees F or below, or of strength greater than about 60 degrees under proof, turpentine and its products and varnishes of all kinds, are inflammable. Matches are included in the term 'explosives'.",
      plainExplanation:
        "The three technical anchors: 200 F for liquids, 90 F / 60 under proof for spirits, and matches riding with explosives.",
      source: "PO Guide Part I, Section IV, Clause 209",
    },
    {
      ruleNumber: "PO Guide Part I, Clause 213",
      ruleText:
        "No article will be transmitted which bears, on itself or its cover, matter prejudicial to the maintenance of law and order, in furtherance of the aims of a political party or organisation, or tending directly to cause loss or injury to any community or class of persons; nor any pictorial representation of a proclaimed offender or of a person convicted of an offence, in circumstances inviting admiration or sympathy for the person represented.",
      plainExplanation:
        "The political-and-public-order bar sits above the obscene bar of clause 209 — seditious covers are caught twice over.",
      source: "PO Guide Part I, Section IV, Clause 213",
    },
    {
      ruleNumber: "PO Guide Part I, Clause 209(5)",
      ruleText:
        "Any sharp instrument not properly protected is prohibited. Pins may not fasten the two halves of a reply postcard or a cover, being liable to injure other mail.",
      plainExplanation:
        "Sharp must be sheathed; pins never fasten covers or reply postcards — the classic one-mark trap.",
      source: "PO Guide Part I, Section IV, Clause 209",
    },
  ],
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
