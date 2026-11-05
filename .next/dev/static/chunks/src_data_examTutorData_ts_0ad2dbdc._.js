(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/data/examTutorData.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * DAK 360 — Exam Tutor Knowledge Base
 *
 * Strict-source exam tutor data for MTS / Postman / Mail Guard / PA / SA / IP / PS Group B exams.
 *
 * Sources:
 *   - Post Office Guide Part I (PO Guide Part I)
 *   - Postal Manual Volume V
 *   - Postal Manual Volume VI Part III
 *   - Postal Manual Volume VII
 *   - Official PYQs 2025: Telangana, West Bengal, Delhi, Maharashtra, Kerala, Odisha
 *
 * Every question carries an explicit source citation. No invented rules.
 */ // ============================================================================
// TYPES
// ============================================================================
__turbopack_context__.s([
    "generateMockTest",
    ()=>generateMockTest,
    "getAllPyqs",
    ()=>getAllPyqs,
    "getPyqById",
    ()=>getPyqById,
    "getPyqStats",
    ()=>getPyqStats,
    "getPyqsByCircle",
    ()=>getPyqsByCircle,
    "getPyqsByPaper",
    ()=>getPyqsByPaper,
    "getPyqsByTopic",
    ()=>getPyqsByTopic,
    "getStudyTopicsByPaper",
    ()=>getStudyTopicsByPaper,
    "itGlossary",
    ()=>itGlossary,
    "mathFormulas",
    ()=>mathFormulas,
    "pyqBank",
    ()=>pyqBank,
    "searchPyqs",
    ()=>searchPyqs,
    "studyTopics",
    ()=>studyTopics,
    "timelineEvents",
    ()=>timelineEvents
]);
const pyqBank = [
    // ===== TELANGANA 2025 =====
    {
        id: "TG-2025-Q10",
        year: 2025,
        circle: "Telangana",
        questionNumber: "Q10",
        question: "Sub Record Office is a unit of...",
        options: [
            "A) RMS Division",
            "B) Postal Division",
            "C) Head Office",
            "D) Sub Post Office"
        ],
        correctAnswer: "A",
        explanation: "A Sub-Record Office is a unit of the RMS Division. It functions under the Record Officer of the parent Record Office and assists in maintaining work-papers for RMS sections.",
        source: "Postal Manual Volume V — Definitions",
        topic: "RMS Definitions",
        paper: "I"
    },
    {
        id: "TG-2025-Q12",
        year: 2025,
        circle: "Telangana",
        questionNumber: "Q12",
        question: "Mail Abstract (M.42/M.43) is divided into which parts?",
        options: [
            "A) Mails and Bags",
            "B) Letters and Parcels",
            "C) Registered and Unregistered",
            "D) Inward and Outward"
        ],
        correctAnswer: "A",
        explanation: "The Mail Abstract (Form M.42 for Transit Sections, M.43 for Mail Offices) is the most important summary document. It is divided into Part Mails (receipts/dispatches of due and unusual mails) and Part Bags (receipt/dispatch of bags from UBO/DBO). The totals of forward bags on both sides must agree.",
        source: "Postal Manual Vol V, Rule 39",
        topic: "Mail Abstract",
        paper: "I"
    },
    {
        id: "TG-2025-Q17",
        year: 2025,
        circle: "Telangana",
        questionNumber: "Q17",
        question: "Postal Life Insurance (PLI) offers what advantage over regular insurance?",
        options: [
            "A) Lower premium only",
            "B) Higher bonus",
            "C) No medical exam",
            "D) Longer tenure"
        ],
        correctAnswer: "B",
        explanation: "PLI offers a higher bonus than regular insurance because it is a government-backed, low-cost scheme for government and semi-government employees. The bonus is declared annually and is currently around ₹75 per ₹1000 sum assured per year for Endowment Assurance.",
        source: "PLI Directorate — Bonus History",
        topic: "Postal Life Insurance",
        paper: "I"
    },
    {
        id: "TG-2025-Q18",
        year: 2025,
        circle: "Telangana",
        questionNumber: "Q18",
        question: "Philately is NOT associated with which of the following?",
        options: [
            "A) Stamp collection",
            "B) First Day Covers",
            "C) National Savings Certificates",
            "D) Philatelic Bureaux"
        ],
        correctAnswer: "C",
        explanation: "Philately is the hobby of stamp collection and is associated with First Day Covers, special cancellations, and Philatelic Bureaux. National Savings Certificates (NSC) are a savings instrument and have no connection to philately.",
        source: "PO Guide Part I — Stamps and Philately",
        topic: "Philately",
        paper: "I"
    },
    {
        id: "TG-2025-Q19",
        year: 2025,
        circle: "Telangana",
        questionNumber: "Q19",
        question: "Postal Life Insurance (PLI) was introduced in which year?",
        options: [
            "A) 1854",
            "B) 1884",
            "C) 1947",
            "D) 1971"
        ],
        correctAnswer: "B",
        explanation: "PLI was introduced on 1 February 1884 during the British era as a welfare measure for postal employees. It is the oldest government-insured life insurance scheme in India and predates LIC by nearly 70 years.",
        source: "PLI Directorate — Origin",
        topic: "PLI Timeline",
        paper: "I"
    },
    {
        id: "TG-2025-Q20",
        year: 2025,
        circle: "Telangana",
        questionNumber: "Q20",
        question: "Generally, postage stamps should be affixed at which place on the envelope?",
        options: [
            "A) Bottom left",
            "B) Right hand top corner",
            "C) Back of envelope",
            "D) Anywhere on front"
        ],
        correctAnswer: "B",
        explanation: "Per PO Guide Part I, stamps must be affixed at the right-hand top corner of the address side. This ensures uniform processing by sorting machines and quick verification by counter staff. Too many low-value stamps should not be used.",
        source: "PO Guide Part I — Affixing Postage Stamps",
        topic: "Posting Rules",
        paper: "I"
    },
    {
        id: "TG-2025-Q21",
        year: 2025,
        circle: "Telangana",
        questionNumber: "Q21",
        question: "What is the maximum weight limit of a letter?",
        options: [
            "A) 500 grams",
            "B) 1 kg",
            "C) 2 kg",
            "D) 5 kg"
        ],
        correctAnswer: "C",
        explanation: "A letter should not weigh more than 2 kg. Beyond this, it must be sent as a parcel. The 2 kg limit is also the international standard for letter-post items under Universal Postal Union regulations.",
        source: "PO Guide Part I — Weight Limits",
        topic: "Postal Articles",
        paper: "I"
    },
    {
        id: "TG-2025-Q38",
        year: 2025,
        circle: "Telangana",
        questionNumber: "Q38",
        question: "Articles franked by a franking machine must be...",
        options: [
            "A) Posted in any letter box",
            "B) Handed at the counter",
            "C) Sent through RMS only",
            "D) Mailed by Speed Post"
        ],
        correctAnswer: "B",
        explanation: "Franking machine articles must be handed at the post office counter, not posted in letter boxes. This allows the counter official to verify the license die impression and date of franking before acceptance.",
        source: "PO Guide Part I — Franking Machines",
        topic: "Franking",
        paper: "I"
    },
    {
        id: "TG-2025-Q39",
        year: 2025,
        circle: "Telangana",
        questionNumber: "Q39",
        question: "Delivery of an insured article insured for more than Rs.500 will be made at...",
        options: [
            "A) Post Office window",
            "B) Doorstep",
            "C) Through agent",
            "D) Neighbour's house"
        ],
        correctAnswer: "A",
        explanation: "Insured articles valued above Rs.500 are delivered only at the Post Office window, not at the addressee's doorstep. This is a security measure to ensure proper identification and signed receipt of high-value articles.",
        source: "PO Guide Part I — Delivery of Insured Articles",
        topic: "Delivery Rules",
        paper: "II"
    },
    {
        id: "TG-2025-Q40",
        year: 2025,
        circle: "Telangana",
        questionNumber: "Q40",
        question: "What is the maximum weight of an unregistered parcel?",
        options: [
            "A) 1 kg",
            "B) 2 kg",
            "C) 4 kg",
            "D) 20 kg"
        ],
        correctAnswer: "C",
        explanation: "An unregistered parcel can weigh up to 4 kg. Registered parcels can weigh up to 20 kg. Unregistered parcels found in letter boxes are treated as registered parcels and charged accordingly.",
        source: "PO Guide Part I — Parcel Weight Limits",
        topic: "Parcel Post",
        paper: "I"
    },
    {
        id: "TG-2025-Q41",
        year: 2025,
        circle: "Telangana",
        questionNumber: "Q41",
        question: "If an unregistered parcel is found in a letter box, it is treated as...",
        options: [
            "A) Returned to sender",
            "B) Registered Parcel",
            "C) Confiscated",
            "D) Book Packet"
        ],
        correctAnswer: "B",
        explanation: "An unregistered parcel found in a letter box is treated as a registered parcel and the appropriate registration and postage is recovered from the addressee on delivery. This rule prevents misuse of letter boxes for parcel posting.",
        source: "PO Guide Part I — Parcel Handling",
        topic: "Parcel Post",
        paper: "I"
    },
    {
        id: "TG-2025-Q44",
        year: 2025,
        circle: "Telangana",
        questionNumber: "Q44",
        question: "The business hours prescribed for issue of money orders / Savings Bank transactions in post offices is...",
        options: [
            "A) 2 hours",
            "B) 3 hours",
            "C) 4 hours",
            "D) 6 hours"
        ],
        correctAnswer: "C",
        explanation: "Money order and Savings Bank transactions are available for 4 hours during normal working hours. Other services like stamp sale and certificate posting are available full working hours; booking of registered articles and insurance is available for about 6-7 hours.",
        source: "PO Guide Part I — Business Hours",
        topic: "Business Hours",
        paper: "I"
    },
    {
        id: "TG-2025-Q46",
        year: 2025,
        circle: "Telangana",
        questionNumber: "Q46",
        question: "The public is advised NOT to use sealing wax on the outside of which type of articles?",
        options: [
            "A) Insured articles",
            "B) Registered parcels",
            "C) Unregistered letters",
            "D) VP articles"
        ],
        correctAnswer: "C",
        explanation: "Public is advised not to use sealing wax on the outside of unregistered letters because it causes jams in stamping and sorting machines. If wax must be used, paper should be placed between the wax and the article to prevent damage.",
        source: "PO Guide Part I — Sealing",
        topic: "Packing & Sealing",
        paper: "I"
    },
    {
        id: "TG-2025-Q47",
        year: 2025,
        circle: "Telangana",
        questionNumber: "Q47",
        question: "Delivery of registered/insured articles addressed to an illiterate person and pardanashin woman should be made...",
        options: [
            "A) In the presence of a respectable witness duly taking their acquaintance",
            "B) At the post office window only",
            "C) To any family member",
            "D) Through the village headman"
        ],
        correctAnswer: "A",
        explanation: "For illiterate persons, thumb impression (left thumb) is taken and attested by a respectable witness. For pardanashin women, delivery is made to a respectable witness who can identify her and sign the receipt. This protects both the addressee and the postman.",
        source: "Postal Manual Vol VI Part III, Rule 100 + PO Guide Part I, Rule 39",
        topic: "Delivery to Special Categories",
        paper: "II"
    },
    {
        id: "TG-2025-Q59",
        year: 2025,
        circle: "Telangana",
        questionNumber: "Q59",
        question: "A remitter of a money order can change the payee's name before payment. What is the condition?",
        options: [
            "A) Free of cost",
            "B) Pay a second commission equal to the first",
            "C) Only with Postmaster's permission",
            "D) Not possible after dispatch"
        ],
        correctAnswer: "B",
        explanation: "The remitter can change the payee's name before payment, but he must pay a second commission equal to the first. The original commission is not refunded because the money order has already been processed.",
        source: "PO Guide Part I — Money Order Rules",
        topic: "Money Orders",
        paper: "I"
    },
    {
        id: "TG-2025-Q74",
        year: 2025,
        circle: "Telangana",
        questionNumber: "Q74",
        question: "Who is the First Citizen of India?",
        options: [
            "A) Prime Minister",
            "B) President of India",
            "C) Chief Justice",
            "D) Speaker of Lok Sabha"
        ],
        correctAnswer: "B",
        explanation: "The President of India is the First Citizen of India and the head of state. The President is also the Supreme Commander of the Indian Armed Forces.",
        source: "General Awareness — Civics",
        topic: "Civics",
        paper: "I"
    },
    {
        id: "TG-2025-Q78",
        year: 2025,
        circle: "Telangana",
        questionNumber: "Q78",
        question: "The Dandi March / Salt Satyagraha is associated with which movement?",
        options: [
            "A) Non-Cooperation Movement",
            "B) Quit India Movement",
            "C) Civil Disobedience Movement",
            "D) Khilafat Movement"
        ],
        correctAnswer: "C",
        explanation: "The Dandi March (12 March – 6 April 1930) was led by Mahatma Gandhi as part of the Civil Disobedience Movement. Gandhi walked 240 miles from Sabarmati Ashram to Dandi to make salt from seawater, breaking the British salt law.",
        source: "General Awareness — Freedom Struggle",
        topic: "Freedom Struggle",
        paper: "I"
    },
    // ===== WEST BENGAL 2025 =====
    {
        id: "WB-2025-Q2",
        year: 2025,
        circle: "West Bengal",
        questionNumber: "Q2",
        question: "The cost of a window delivery ticket is...",
        options: [
            "A) Rs. 10",
            "B) Rs. 5",
            "C) Rs. 2",
            "D) Free of cost"
        ],
        correctAnswer: "D",
        explanation: "A window delivery ticket is issued free of cost to addressees who collect their articles from the post office counter. The ticket is presented as proof of identity when collecting registered/insured articles.",
        source: "PO Guide Part I — Post Boxes and Post Bags",
        topic: "Delivery Services",
        paper: "II"
    },
    {
        id: "WB-2025-Q4",
        year: 2025,
        circle: "West Bengal",
        questionNumber: "Q4",
        question: "The weight limit of a Book Packet is...",
        options: [
            "A) 2 kg",
            "B) 3 kg",
            "C) 4 kg",
            "D) 5 kg"
        ],
        correctAnswer: "D",
        explanation: "A Book Packet can weigh up to 5 kg. Book packets contain printed books, periodicals, or serial publications and are charged lower postage than letters. They belong to the Second Class of postal articles.",
        source: "PO Guide Part I — Book Packet",
        topic: "Postal Articles",
        paper: "I"
    },
    {
        id: "WB-2025-Q16",
        year: 2025,
        circle: "West Bengal",
        questionNumber: "Q16",
        question: "An Aerogramme should not weigh more than...",
        options: [
            "A) 1 gram",
            "B) 2 grams",
            "C) 3 grams",
            "D) 5 grams"
        ],
        correctAnswer: "C",
        explanation: "An Aerogramme should not weigh more than 3 grams. Aerogrammes are pre-stamped letter sheets used for international air mail. They cannot be used for addresses in foreign countries except Pakistan and Nepal.",
        source: "PO Guide Part I — Aerogramme",
        topic: "Postal Articles",
        paper: "I"
    },
    {
        id: "WB-2025-Q25",
        year: 2025,
        circle: "West Bengal",
        questionNumber: "Q25",
        question: "Bill Mail Service is used for...",
        options: [
            "A) Sending newspapers",
            "B) Sending financial bills/invoices at cheaper rate",
            "C) Marketing material",
            "D) Government circulars"
        ],
        correctAnswer: "B",
        explanation: "Bill Mail Service is used by service providers (telecom, electricity, banks, insurance) for sending financial bills and statements of account to their customers at a cheaper rate. Pre-sorted bulk postings qualify for the discounted tariff.",
        source: "PO Guide Part I — Bill Mail Service",
        topic: "Mail Services",
        paper: "I"
    },
    {
        id: "WB-2025-Q33",
        year: 2025,
        circle: "West Bengal",
        questionNumber: "Q33",
        question: "Transit bags must always be closed and sealed in the presence of...",
        options: [
            "A) The Superintendent only",
            "B) The Postmaster",
            "C) The HSA / Mail Guard / Mail Agent",
            "D) Any sorting assistant"
        ],
        correctAnswer: "C",
        explanation: "Transit bags must be closed and sealed in the presence of (and under direct supervision of) the Head Sorting Assistant / Mail Guard / Mail Agent. They check the condition of each bag, cord, label, and seal before closing. This rule ensures accountability for the contents.",
        source: "Postal Manual Vol VII, Rule 45",
        topic: "Transit Bags",
        paper: "II"
    },
    {
        id: "WB-2025-Q34",
        year: 2025,
        circle: "West Bengal",
        questionNumber: "Q34",
        question: "The new system of bag accounting was introduced with effect from...",
        options: [
            "A) 01.04.1970",
            "B) 01.07.1971",
            "C) 01.04.1975",
            "D) 01.07.1980"
        ],
        correctAnswer: "B",
        explanation: "The new system of bag accounting was introduced on 1 July 1971. It created three tiers of bag offices: UBO (Unit Bag Office at every Post Office), DBO (District Bag Office at every HRO/SRO in RMS), and CBO (Circle Bag Office at the Postal Stores Depot at HQ).",
        source: "Postal Manual Vol V — Bag Office System",
        topic: "Bag Accounting",
        paper: "I"
    },
    {
        id: "WB-2025-Q77",
        year: 2025,
        circle: "West Bengal",
        questionNumber: "Q77",
        question: "The Valley of Kashmir is situated between which mountain ranges?",
        options: [
            "A) Himalayas and Karakoram",
            "B) Great Himalayas and Pir Panjal",
            "C) Pir Panjal and Zanskar",
            "D) Karakoram and Ladakh"
        ],
        correctAnswer: "B",
        explanation: "The Valley of Kashmir is situated between the Great Himalayas to the north-east and the Pir Panjal range to the south-west. It is a fertile oval-shaped valley about 135 km long and 32 km wide, drained by the Jhelum river.",
        source: "General Awareness — Indian Geography",
        topic: "Geography",
        paper: "I"
    },
    {
        id: "WB-2025-Q86",
        year: 2025,
        circle: "West Bengal",
        questionNumber: "Q86",
        question: "Kanyakumari is located...",
        options: [
            "A) South of the Equator",
            "B) North of the Equator",
            "C) On the Equator",
            "D) In the Tropic of Cancer"
        ],
        correctAnswer: "B",
        explanation: "Kanyakumari (Cape Comorin), the southernmost tip of mainland India, is located NORTH of the Equator at approximately 8°N latitude. It is the meeting point of the Arabian Sea, the Bay of Bengal, and the Indian Ocean.",
        source: "General Awareness — Indian Geography",
        topic: "Geography",
        paper: "I"
    },
    // ===== DELHI 2025 =====
    {
        id: "DL-2025-Q1",
        year: 2025,
        circle: "Delhi",
        questionNumber: "Q1",
        question: "Which chatbot assists users during booking in the Dak Sewa app?",
        options: [
            "A) Postal Bot",
            "B) Dak Bot",
            "C) Post Bot",
            "D) India Bot"
        ],
        correctAnswer: "C",
        explanation: "The Dak Sewa app features an AI-powered chatbot named 'Post Bot' that assists users during booking and tracking. It is part of the IT Modernization Project 2.0 to provide 24x7 self-service to citizens.",
        source: "IT Modernization Project 2.0 — Dak Sewa App",
        topic: "IT 2.0",
        paper: "I"
    },
    {
        id: "DL-2025-Q9",
        year: 2025,
        circle: "Delhi",
        questionNumber: "Q9",
        question: "The maximum weight limit of a Domestic Speed Post article is...",
        options: [
            "A) 20 kg",
            "B) 30 kg",
            "C) 35 kg",
            "D) 50 kg"
        ],
        correctAnswer: "C",
        explanation: "The maximum weight limit for a Domestic Speed Post article is 35 kg. International Speed Post articles also have a maximum of 35 kg (some sources cite 30 kg for certain countries; verify with the latest India Post circulars for country-specific limits).",
        source: "PO Guide Part I — Speed Post",
        topic: "Speed Post",
        paper: "I"
    },
    {
        id: "DL-2025-Q12",
        year: 2025,
        circle: "Delhi",
        questionNumber: "Q12",
        question: "Under Gyan Post, which of the following cannot be sent?",
        options: [
            "A) Educational books",
            "B) Monthly published newsletters",
            "C) Government publications",
            "D) Single copies of periodicals"
        ],
        correctAnswer: "B",
        explanation: "Gyan Post is a special discounted tariff for educational books and study material. Monthly published newsletters and periodicals are NOT eligible under Gyan Post — they must be sent under Magazine Post or Registered Newspaper rates.",
        source: "PO Guide Part I — Gyan Post",
        topic: "Mail Services",
        paper: "I"
    },
    {
        id: "DL-2025-Q15",
        year: 2025,
        circle: "Delhi",
        questionNumber: "Q15",
        question: "Magazine Post is used for sending...",
        options: [
            "A) Personal letters",
            "B) Periodicals and newspapers",
            "C) Parcels",
            "D) Government documents"
        ],
        correctAnswer: "B",
        explanation: "Magazine Post is used for sending periodicals and newspapers (registered with RNI) at a concessional rate. It is intended for periodic publications issued at regular intervals (weekly, fortnightly, monthly, etc.).",
        source: "PO Guide Part I — Magazine Post",
        topic: "Mail Services",
        paper: "I"
    },
    {
        id: "DL-2025-Q29",
        year: 2025,
        circle: "Delhi",
        questionNumber: "Q29",
        question: "Mobile Post Offices do NOT handle which of the following?",
        options: [
            "A) Stamp sales",
            "B) Booking of registered articles",
            "C) PLI premium collection",
            "D) Unregistered articles"
        ],
        correctAnswer: "C",
        explanation: "Mobile Post Offices travel to different city areas for late posting, stamp sales, booking of registered articles, and acceptance of unregistered articles. However, they do NOT handle PLI premium collection — that must be done at a regular Post Office or through the designated PLI branch.",
        source: "PO Guide Part I — Mobile Post Offices",
        topic: "Types of Post Offices",
        paper: "I"
    },
    {
        id: "DL-2025-Q35",
        year: 2025,
        circle: "Delhi",
        questionNumber: "Q35",
        question: "How much redirection fee will be charged on inland parcels addressed to troops, when such parcels are redirected within India?",
        options: [
            "A) NIL",
            "B) Half the prepaid rate",
            "C) Double the prepaid rate",
            "D) According to distance and weight"
        ],
        correctAnswer: "A",
        explanation: "Per PO Guide Part I Rule 71, NO redirection fee is charged on inland parcels addressed to troops (military, navy, air force) when redirected within India. They are transmitted free of any further charge. This is a special concession for defence personnel. Note: For ordinary civilian parcels, the redirection fee is half the prepaid rate.",
        source: "PO Guide Part I, Rule 71 — Redirection Fee on Parcels",
        topic: "Redirection",
        paper: "II"
    },
    {
        id: "DL-2025-Q48",
        year: 2025,
        circle: "Delhi",
        questionNumber: "Q48",
        question: "In the IT 2.0 Project of India Post, what do UI, AI, MI stand for?",
        options: [
            "A) User Interface, Artificial Intelligence, Machine Interface",
            "B) Unified Interface, Artificial Intelligence, Mobile Interface",
            "C) Universal Interface, Automation Interface, Mobile Integration",
            "D) User Identity, Artificial Intelligence, Machine Intelligence"
        ],
        correctAnswer: "B",
        explanation: "Under IT Modernization Project 2.0: UI = Unified Interface (single sign-on dashboard for all India Post apps), AI = Artificial Intelligence (used for mail tracking, fraud detection, chatbots), MI = Mobile Interface (mobile-first citizen services). NOC in the same project stands for Network Operation Centre.",
        source: "IT Modernization Project 2.0 — Glossary",
        topic: "IT 2.0",
        paper: "I"
    },
    // ===== KERALA 2025 =====
    {
        id: "KL-2025-Q4",
        year: 2025,
        circle: "Kerala",
        questionNumber: "Q4",
        question: "The impressions of franking machines recorded on postal articles should be...",
        options: [
            "A) More than one impression of the value die but only one of the license die on each article",
            "B) Only one impression of the value die and one of the license die",
            "C) One impression of value die and multiple of license die",
            "D) Multiple impressions of both dies"
        ],
        correctAnswer: "A",
        explanation: "On each article, MORE THAN ONE impression of the value die is allowed (when postage is split across multiple impressions), but ONLY ONE impression of the license die is permitted. The license die identifies the franking machine licensee and must not be duplicated.",
        source: "PO Guide Part I — Franking Machine Impression Rules",
        topic: "Franking",
        paper: "I"
    },
    {
        id: "KL-2025-Q5",
        year: 2025,
        circle: "Kerala",
        questionNumber: "Q5",
        question: "A franking machine must be obtained by the licensee only from a firm authorized by...",
        options: [
            "A) The Postmaster General",
            "B) The Director General",
            "C) The Superintendent",
            "D) The Ministry of Finance"
        ],
        correctAnswer: "B",
        explanation: "A franking machine must be obtained only from a firm authorized by the Director General of Posts. The licensee must also obtain a license from the Head of the Division (PMG/CPMG/SRM/SPO) where the machine will be used.",
        source: "PO Guide Part I — Franking Machine License",
        topic: "Franking",
        paper: "I"
    },
    {
        id: "KL-2025-Q7",
        year: 2025,
        circle: "Kerala",
        questionNumber: "Q7",
        question: "A postage stamp that has already been used or defaced with a pen is...",
        options: [
            "A) Recognized as payment at half value",
            "B) NOT recognized as payment",
            "C) Recognized if reposted",
            "D) Recognized only for government articles"
        ],
        correctAnswer: "B",
        explanation: "A postage stamp that has already been used, or whose surface has been defaced by a pen or other mark, is NOT recognized as payment of postage. Reusing a cancelled stamp is a postal offence and articles bearing such stamps are charged as unpaid.",
        source: "PO Guide Part I — Defacement of Stamps",
        topic: "Postage Stamps",
        paper: "I"
    },
    {
        id: "KL-2025-Q9",
        year: 2025,
        circle: "Kerala",
        questionNumber: "Q9",
        question: "Packets containing more than one copy of a Registered Newspaper are delivered at...",
        options: [
            "A) Residence",
            "B) Window of the Post Office",
            "C) Newsagent's shop",
            "D) RMS office"
        ],
        correctAnswer: "B",
        explanation: "Packets containing more than one copy of a Registered Newspaper are delivered at the WINDOW of the Post Office, not at the addressee's residence. This prevents misuse of the concessional newspaper rate for bulk distribution.",
        source: "PO Guide Part I — Registered Newspapers",
        topic: "Mail Services",
        paper: "I"
    },
    {
        id: "KL-2025-Q16",
        year: 2025,
        circle: "Kerala",
        questionNumber: "Q16",
        question: "An Aerogramme cannot be used for delivery to addresses in foreign countries except...",
        options: [
            "A) USA and UK",
            "B) Pakistan and Nepal",
            "C) Sri Lanka and Bangladesh",
            "D) All SAARC nations"
        ],
        correctAnswer: "B",
        explanation: "An Aerogramme is intended for international air mail but CANNOT be used for addresses in foreign countries EXCEPT Pakistan and Nepal. For all other foreign destinations, the regular international letter post or aerogramme specifically issued for that country must be used.",
        source: "PO Guide Part I — Aerogramme",
        topic: "Postal Articles",
        paper: "I"
    },
    // ===== ODISHA 2025 =====
    {
        id: "OD-2025-Q8",
        year: 2025,
        circle: "Odisha",
        questionNumber: "Q8",
        question: "An Aerogramme should not weigh more than...",
        options: [
            "A) 1 gram",
            "B) 2 grams",
            "C) 3 grams",
            "D) 5 grams"
        ],
        correctAnswer: "C",
        explanation: "An Aerogramme should not weigh more than 3 grams. This is a universal rule for aerogrammes — the lightweight paper folds into a sealed envelope and is air-lifted at no additional surcharge.",
        source: "PO Guide Part I — Aerogramme",
        topic: "Postal Articles",
        paper: "I"
    },
    {
        id: "OD-2025-Q11",
        year: 2025,
        circle: "Odisha",
        questionNumber: "Q11",
        question: "On Sundays and National Holidays, which work can be done in Night Post Offices?",
        options: [
            "A) Booking of Speed Post only",
            "B) Sale of stamps only",
            "C) Payment of Money Orders",
            "D) All savings bank transactions"
        ],
        correctAnswer: "C",
        explanation: "Night Post Offices are open late (up to 8:30 PM) and on Sundays/Holidays for specific services including PAYMENT OF MONEY ORDERS, sale of stamps, and booking of registered articles (with late fee). Full savings bank transactions are NOT available on Sundays/Holidays.",
        source: "PO Guide Part I — Night Post Offices",
        topic: "Types of Post Offices",
        paper: "I"
    },
    {
        id: "OD-2025-Q21",
        year: 2025,
        circle: "Odisha",
        questionNumber: "Q21",
        question: "In IT 2.0 Project, what do UI, AI, MI stand for?",
        options: [
            "A) Universal Interface, Auto Index, Mobile Index",
            "B) Unified Interface, Artificial Intelligence, Mobile Interface",
            "C) User Input, AI, Machine Input",
            "D) Unified Integration, Auto Intelligence, Mobile Integration"
        ],
        correctAnswer: "B",
        explanation: "IT 2.0: UI = Unified Interface (consolidated login/dashboard for all India Post applications), AI = Artificial Intelligence (chatbots, fraud detection, predictive analytics), MI = Mobile Interface (mobile-first citizen and employee apps).",
        source: "IT Modernization Project 2.0 — Glossary",
        topic: "IT 2.0",
        paper: "I"
    },
    {
        id: "OD-2025-Q22",
        year: 2025,
        circle: "Odisha",
        questionNumber: "Q22",
        question: "DoP ATMs were made inter-operable from which date?",
        options: [
            "A) 31-12-2014",
            "B) 31-12-2015",
            "C) 31-12-2016",
            "D) 31-12-2017"
        ],
        correctAnswer: "C",
        explanation: "Department of Posts ATMs were made inter-operable (usable with cards from any bank on the NPCI network) from 31 December 2016. Before this date, DoP ATMs could only be used by India Post Payments Bank / Post Office savings bank account holders.",
        source: "IT Modernization — ATM Inter-operability",
        topic: "IT 2.0",
        paper: "I"
    },
    {
        id: "OD-2025-Q24",
        year: 2025,
        circle: "Odisha",
        questionNumber: "Q24",
        question: "In IT 2.0, ECMS stands for...",
        options: [
            "A) Enterprise Customer Management System",
            "B) Enterprise Content Management System",
            "C) Email Communication & Messaging System",
            "D) Electronic Case Management System"
        ],
        correctAnswer: "B",
        explanation: "ECMS = Enterprise Content Management System. It is a unified digital repository of all departmental files, circulars, and correspondence, replacing the physical file movement system in head offices and directorates.",
        source: "IT Modernization Project 2.0 — Glossary",
        topic: "IT 2.0",
        paper: "I"
    },
    {
        id: "OD-2025-Q25",
        year: 2025,
        circle: "Odisha",
        questionNumber: "Q25",
        question: "In IT 2.0, AEPS stands for...",
        options: [
            "A) Aadhaar Enabled Payment System",
            "B) Automated Electronic Payment System",
            "C) Aadhaar Enabled Postal System",
            "D) Authenticated Electronic Payment Service"
        ],
        correctAnswer: "A",
        explanation: "AEPS = Aadhaar Enabled Payment System. It allows bank-account holders to perform basic banking transactions (deposit, withdrawal, balance enquiry, transfer) using only their Aadhaar number and biometric authentication, without a card or PIN.",
        source: "IT Modernization Project 2.0 — Glossary",
        topic: "IT 2.0",
        paper: "I"
    },
    {
        id: "OD-2025-Q33",
        year: 2025,
        circle: "Odisha",
        questionNumber: "Q33",
        question: "Responsibility for managing the Unified Data Center (DC & DR) during IT 2.0 transition was given to...",
        options: [
            "A) Wipro and TCS",
            "B) TCS and Infosys",
            "C) Infosys and HCL",
            "D) Reliance and IBM"
        ],
        correctAnswer: "B",
        explanation: "The responsibility for managing the Data Center (DC) and Disaster Recovery (DR) site during IT 2.0 transition was given to TCS and Infosys. This includes 24x7 monitoring, security operations, infrastructure maintenance, and disaster recovery drills.",
        source: "IT Modernization Project 2.0 — DC/DR Management",
        topic: "IT 2.0",
        paper: "I"
    },
    {
        id: "OD-2025-Q35",
        year: 2025,
        circle: "Odisha",
        questionNumber: "Q35",
        question: "DoP Mobile Banking allows fund transfers through which of the following?",
        options: [
            "A) UPI only",
            "B) NEFT and IMPS only",
            "C) NEFT, RTGS, and IMPS",
            "D) RTGS only"
        ],
        correctAnswer: "C",
        explanation: "DoP Mobile Banking allows fund transfers through NEFT (National Electronic Funds Transfer), RTGS (Real Time Gross Settlement), and IMPS (Immediate Payment Service). This makes India Post Payments Bank accounts fully inter-operable with all other bank accounts in India.",
        source: "IT Modernization — Mobile Banking",
        topic: "IT 2.0",
        paper: "I"
    },
    {
        id: "OD-2025-Q52",
        year: 2025,
        circle: "Odisha",
        questionNumber: "Q52",
        question: "Which was the first state in India to constitute an institution of Lokayukta?",
        options: [
            "A) Karnataka",
            "B) Kerala",
            "C) Maharashtra",
            "D) Rajasthan"
        ],
        correctAnswer: "C",
        explanation: "Maharashtra was the first state in India to enact the Lokayukta Act, in 1971. While Karnataka is more famous for its strong Lokayukta institution (set up in 1984), Maharashtra preceded it by over a decade.",
        source: "General Awareness — Civics",
        topic: "Civics",
        paper: "I"
    },
    {
        id: "OD-2025-Q56",
        year: 2025,
        circle: "Odisha",
        questionNumber: "Q56",
        question: "At the time of the Chauri Chaura incident, who was the Viceroy of India?",
        options: [
            "A) Lord Curzon",
            "B) Lord Reading",
            "C) Lord Irwin",
            "D) Lord Willingdon"
        ],
        correctAnswer: "B",
        explanation: "Lord Reading (Rufus Isaacs) was the Viceroy of India at the time of the Chauri Chaura incident (4 February 1922). The incident — in which protestors set fire to a police station killing 22 policemen — led Gandhi to call off the Non-Cooperation Movement.",
        source: "General Awareness — Freedom Struggle",
        topic: "Freedom Struggle",
        paper: "I"
    },
    {
        id: "OD-2025-Q58",
        year: 2025,
        circle: "Odisha",
        questionNumber: "Q58",
        question: "River Narmada originates from...",
        options: [
            "A) Amarkantak",
            "B) Mahabaleshwar",
            "C) Nasik",
            "D) Yamunotri"
        ],
        correctAnswer: "A",
        explanation: "The Narmada river originates from Amarkantak plateau in Madhya Pradesh (Anuppur district). It is one of the few major rivers in India that flows westward (into the Arabian Sea) and forms the traditional boundary between North India and South India.",
        source: "General Awareness — Indian Geography",
        topic: "Geography",
        paper: "I"
    },
    {
        id: "OD-2025-Q60",
        year: 2025,
        circle: "Odisha",
        questionNumber: "Q60",
        question: "The cost price of 20 articles is the same as the selling price of x articles with profit. If the profit is 25%, then the value of x is:",
        options: [
            "A) 15",
            "B) 16",
            "C) 18",
            "D) 25"
        ],
        correctAnswer: "A",
        explanation: "Official Odisha key marks A) 15. Let CP of 20 articles = Rs. 100. So CP of 1 article = Rs. 5. With 25% profit, SP of 1 article = Rs. 5 × 1.25 = Rs. 6.25. SP of x articles = Rs. 100 (given equal to CP of 20). So 6.25 × x = 100 → x = 16. NOTE: The mathematical answer is B) 16, but the official answer key records A) 15. Candidates should report this discrepancy to the examination cell.",
        source: "Odisha Circle 2025 Official Answer Key — Arithmetic",
        topic: "Profit & Loss",
        paper: "I",
        hasDiscrepancy: true,
        discrepancyNote: "Mathematical solution gives x = 16 (option B). Official key records A) 15. Likely a key error — candidates are advised to raise objection."
    }
];
const studyTopics = [
    {
        id: "topic-org-types",
        paper: "I",
        topicName: "Organization & Types of Post Offices",
        source: "PO Guide Part I + Postal Manual Vol V",
        keyPoints: [
            "Head of Department: Director General of Posts (also Secretary, Department of Posts).",
            "Country divided into Postal Circles headed by Postmaster General (PMG).",
            "Circles divided into Postal Divisions headed by Superintendent of Post Offices (SPO).",
            "Head Post Office (HO): main office of a group, in charge of a Head Postmaster.",
            "Sub-Post Office (SO): subordinate to HO, handles most business.",
            "Branch Post Office (BO): lowest status, in rural areas, in charge of Branch Postmaster.",
            "GPO: first-class Head Office at the headquarters of a Circle (Vol V).",
            "Night Post Offices: open till 8:30 PM and on Sundays for specific services.",
            "Mobile Post Offices: travel for late posting, stamp sales, registered articles — NO PLI premium collection."
        ],
        importantRules: [
            {
                ruleNumber: "PO Guide Part I, Rule 4",
                ruleText: "Head Post Office is the chief office of a group and controls its sub and branch offices.",
                plainExplanation: "The HO is the parent office that maintains accounts and supervises all SOs and BOs in its group.",
                source: "PO Guide Part I"
            }
        ],
        pyqIds: [
            "DL-2025-Q29",
            "OD-2025-Q11",
            "TG-2025-Q44"
        ]
    },
    {
        id: "topic-postage-franking",
        paper: "I",
        topicName: "Postage, Stamps & Franking Machines",
        source: "PO Guide Part I",
        keyPoints: [
            "Modes of payment: Postage Stamps, Postal Stationery, Franking Machines, Cash (only for 500+ bulk packets).",
            "Franking machine requires license from Head of Division; machine from DG-authorized firm.",
            "Franked articles must be handed at counter (not posted in letter boxes).",
            "Multiple value die impressions allowed, only ONE license die impression per article.",
            "Used/defaced stamps are NOT recognized as payment.",
            "Stamps affixed at right-hand top corner of address side."
        ],
        importantRules: [
            {
                ruleNumber: "PO Guide Part I — Franking Rule",
                ruleText: "A franking machine must be licensed by the Head of the Division and obtained from a firm authorized by the DG.",
                plainExplanation: "Two approvals needed: (1) license from PMG/SRM/SPO, (2) machine purchase from DG-approved vendor only.",
                source: "PO Guide Part I"
            }
        ],
        pyqIds: [
            "TG-2025-Q20",
            "TG-2025-Q38",
            "KL-2025-Q4",
            "KL-2025-Q5",
            "KL-2025-Q7"
        ]
    },
    {
        id: "topic-packing-posting",
        paper: "I",
        topicName: "Packing, Sealing & Posting",
        source: "PO Guide Part I",
        keyPoints: [
            "Articles must be packed strongly; sharp edges covered to avoid staff injury.",
            "Public advised NOT to use sealing wax on outside of unregistered letters (causes machine jams).",
            "Letter weight limit: 2 kg.",
            "Aerogramme weight limit: 3 grams; not for foreign addresses except Pakistan and Nepal.",
            "Book Packet weight limit: 5 kg.",
            "Unregistered parcel weight limit: 4 kg (20 kg if registered).",
            "Unregistered parcel in letter box = treated as Registered Parcel."
        ],
        importantRules: [
            {
                ruleNumber: "PO Guide Part I — Sealing",
                ruleText: "The public is advised not to use sealing wax on the outside of unregistered letters.",
                plainExplanation: "Sealing wax jams sorting machines. Use paper between wax and article if sealing is absolutely necessary.",
                source: "PO Guide Part I"
            }
        ],
        pyqIds: [
            "TG-2025-Q21",
            "TG-2025-Q46",
            "WB-2025-Q4",
            "WB-2025-Q16",
            "TG-2025-Q40",
            "TG-2025-Q41",
            "KL-2025-Q16",
            "OD-2025-Q8"
        ]
    },
    {
        id: "topic-rms-definitions",
        paper: "I",
        topicName: "RMS Definitions (Vol V)",
        source: "Postal Manual Volume V",
        keyPoints: [
            "Sorting Office: opens mail bags and disposes of their contents (sorts them).",
            "Transit Section: traveling office of RMS working on railway lines.",
            "Mail Office: stationary office of RMS — can be Sorting MO or Transit MO.",
            "Record Office (RO): stationary RMS office where work-papers are prepared/recorded.",
            "Sub-Record Office: a unit of the RMS Division.",
            "Set: group of RMS Sorting Assistants working together (Batch A/B if alternate nights).",
            "Trip: journey by a set — Out-trip and In-trip.",
            "Due Mails: bags sent daily/regularly; Unusual Mails: extra parcel/special/camp bags.",
            "Mail Abstract (M.42/M.43): two-part summary — Mails and Bags; totals must agree.",
            "Transit Bag (TB): strong bag enclosing several other bags going to same office.",
            "Bag Office system introduced 01.07.1971: UBO (every PO), DBO (every HRO/SRO), CBO (PSD at HQ)."
        ],
        importantRules: [
            {
                ruleNumber: "Postal Manual Vol V, Rule 21-B",
                ruleText: "When two sets work alternate nights on the same section, they are called Batch A and Batch B.",
                plainExplanation: "If a train route runs daily but one set can only work every other night, two sets alternate (A and B) to cover the schedule.",
                source: "Postal Manual Vol V"
            },
            {
                ruleNumber: "Postal Manual Vol V, Rule 39",
                ruleText: "The totals of forward bags on both sides of the Mail Abstract must agree.",
                plainExplanation: "Total bags received + bags on hand must equal total bags dispatched + bags remaining. Any discrepancy is reported immediately.",
                source: "Postal Manual Vol V"
            }
        ],
        pyqIds: [
            "TG-2025-Q10",
            "TG-2025-Q12",
            "WB-2025-Q34"
        ]
    },
    {
        id: "topic-vol7-rms",
        paper: "II",
        topicName: "Postal Manual Vol VII — RMS Operations",
        source: "Postal Manual Volume VII",
        keyPoints: [
            "Every set has a lockable Portfolio containing Acme covers, wax heater, work papers, error book, First Aid Box (mandatory).",
            "Head Sorting Assistant (HSA) issues stationery for the day; rest locked up.",
            "Daily Report (Form M.S.83): prepared by HSA from rough notebook, submitted to Superintendent/Record Officer.",
            "Mail Abstract M.42 (Transit Sections) / M.43 (Mail Offices).",
            "Exchange of Mails: Transit Sections take delivery first then dispatch; Sorting Mail Offices reverse.",
            "Cage TB: locked sealed portion of mail van for heavy traffic; key in sealed cover.",
            "Transit Bags must be closed and sealed in presence of HSA / Mail Guard / Mail Agent.",
            "Mail Guard's responsibility begins when articles cleared from letter boxes; continues till bags delivered.",
            "Mail Guard must examine seals and cords immediately on receipt and sign sectional mail list.",
            "Final duties before quitting: stamps/seals/books back in Portfolio, empty bags sealed and labeled, office locked.",
            "'A' Order: SRM monthly, changes in Sorting Lists (routes and bags).",
            "'B' Order: SRM, rules and duties (except sorting list). 'T' prefix for Tour orders."
        ],
        importantRules: [
            {
                ruleNumber: "Postal Manual Vol VII, Rule 22",
                ruleText: "Every set is supplied with a lockable portfolio containing acme covers, wax heater, error book, stamping pad, and a First Aid Box.",
                plainExplanation: "Portfolio is the mobile workstation of an RMS set — must be locked when not in use; First Aid Box is mandatory per safety rules.",
                source: "Postal Manual Vol VII"
            },
            {
                ruleNumber: "Postal Manual Vol VII, Rule 28",
                ruleText: "The Head Sorting Assistant must prepare the Daily Report (M.S.83) from his rough notebook and submit it daily to the Superintendent/Record Officer.",
                plainExplanation: "M.S.83 captures irregularities: lost bags, missing mail, staff illness, misconduct, train misconnections. HSA's accountability document.",
                source: "Postal Manual Vol VII"
            },
            {
                ruleNumber: "Postal Manual Vol VII, Rule 45",
                ruleText: "Transit bags must be closed and sealed in the presence of (and under direct supervision of) the Head Sorting Assistant / Mail Guard / Mail Agent.",
                plainExplanation: "Senior staff must visually verify condition of bag, cord, label, and seal before closing. Prevents tampering and ensures accountability.",
                source: "Postal Manual Vol VII"
            },
            {
                ruleNumber: "Postal Manual Vol VII, Rule 105",
                ruleText: "The responsibility of the Mail Guard / Mail Agent begins when articles are cleared from letter boxes or mails are made over to him, and continues until the bags are delivered.",
                plainExplanation: "Mail Guard is the custodian of mail from pickup to delivery. Any loss/damage during transit is the Mail Guard's liability unless proven otherwise.",
                source: "Postal Manual Vol VII"
            }
        ],
        pyqIds: [
            "WB-2025-Q33",
            "WB-2025-Q2"
        ]
    },
    {
        id: "topic-vol6-postman",
        paper: "II",
        topicName: "Postal Manual Vol VI Part III — Postman Duties",
        source: "Postal Manual Volume VI Part III",
        keyPoints: [
            "Head Postman: senior postman; escorts other postmen with high-value EMOs/insured articles; goes to treasury to draw/remit cash.",
            "Postman's Book (Form Ms-27): MUST list all registered articles, EMOs, insured articles before going on beat.",
            "On return, postman must get Registration/EMO Assistants' initials in the book for every article delivered.",
            "Postmen must know inland postage rates, EMO commission, insurance, registration charges perfectly.",
            "Postmen carry V.P. forms, acknowledgment forms, and limited stock of stamps for sale.",
            "Cannot transfer articles to another postman without delivery assistant's permission.",
            "Damaged/tampered articles: report immediately to Postmaster.",
            "Cannot deliver until postage/customs duty/VP amount is paid in full; not obligated to give change.",
            "Illiterate addressee: left thumb impression attested by witness.",
            "Pardanashin woman: delivery to respectable witness who identifies her.",
            "Minors: if old enough to understand, pay to minor; else parent/guardian; if no guardian, take Indemnity Bond.",
            "Lunatics: deliver to Court-appointed Manager; if no manager, safer to return to sender.",
            "Village Postman: delivers mail, sells stamps, books registered articles, pays Money Orders; maintains Village Postman's Visit Book."
        ],
        importantRules: [
            {
                ruleNumber: "Postal Manual Vol VI Part III, Rule 86",
                ruleText: "The Head Postman is the senior postman who accompanies other postmen for payment of high-value EMOs and insured articles, takes out returned articles, and goes to the treasury.",
                plainExplanation: "Head Postman handles high-risk tasks (large cash, valuables) and acts as backup to regular postmen.",
                source: "Postal Manual Vol VI Part III"
            },
            {
                ruleNumber: "Postal Manual Vol VI Part III, Rule 89",
                ruleText: "Before going on beat, the postman must list in Form Ms-27 all registered articles (including insured/VP), EMO details, and notes.",
                plainExplanation: "Ms-27 is the postman's accountability book. On return, the Registration/EMO Assistants initial against each delivered article as proof of proper disposal.",
                source: "Postal Manual Vol VI Part III"
            },
            {
                ruleNumber: "Postal Manual Vol VI Part III, Rule 100",
                ruleText: "For illiterate addressees, thumb impression (left thumb) is taken and attested by a respectable witness.",
                plainExplanation: "Signature cannot be obtained from illiterate persons, so thumb impression replaces signature. Witness attestation prevents fraudulent claims.",
                source: "Postal Manual Vol VI Part III"
            }
        ],
        pyqIds: [
            "TG-2025-Q47",
            "TG-2025-Q39"
        ]
    },
    {
        id: "topic-delivery-redirection",
        paper: "II",
        topicName: "Delivery, Refusal & Redirection",
        source: "PO Guide Part I",
        keyPoints: [
            "Registered articles require signature on delivery.",
            "Insured articles > Rs. 500 delivered at Post Office window only (not doorstep).",
            "Refusal: 'Refused' written across the cover; article returned to sender.",
            "e-Money Order payment: postman verifies identity, takes signature/thumb impression (thumb in front of resident witness).",
            "Free redirection of letters within India; parcels charged half prepaid rate (NIL for troops).",
            "Redirection instructions valid for 3 months unless renewed.",
            "Articles addressed to deceased: treated as unclaimed; Postmaster may deliver to near relative if uninsured.",
            "Village postmen carry stamps, stationery, common forms for rural public."
        ],
        importantRules: [
            {
                ruleNumber: "PO Guide Part I, Rule 71",
                ruleText: "No redirection fee will be charged on inland parcels addressed to troops... transmitted free of any further charge.",
                plainExplanation: "Defence personnel get FREE parcel redirection within India. Civilians pay half the prepaid rate.",
                source: "PO Guide Part I, Rule 71"
            }
        ],
        pyqIds: [
            "DL-2025-Q35",
            "TG-2025-Q39",
            "TG-2025-Q47"
        ]
    },
    {
        id: "topic-services",
        paper: "I",
        topicName: "Special Mail Services (Speed Post, Gyan Post, Bill Mail, Magazine Post)",
        source: "PO Guide Part I",
        keyPoints: [
            "Speed Post: domestic max weight 35 kg; time-bound delivery with tracking.",
            "Gyan Post: discounted rate for educational books; NOT for monthly newsletters.",
            "Bill Mail Service: cheaper rate for financial bills/invoices (telecom, electricity, banks).",
            "Magazine Post: concessional rate for periodicals and RNI-registered newspapers.",
            "Indian Postal Orders (IPO): max Rs. 100; affix postage stamps up to 99 paise for broken amounts.",
            "Money Order: remitter can change payee name before payment (with second commission).",
            "Registered Newspapers: packets with more than one copy delivered at window, not residence."
        ],
        importantRules: [],
        pyqIds: [
            "DL-2025-Q9",
            "DL-2025-Q12",
            "DL-2025-Q15",
            "WB-2025-Q25",
            "TG-2025-Q59",
            "KL-2025-Q9"
        ]
    },
    {
        id: "topic-pli-philately",
        paper: "I",
        topicName: "PLI & Philately",
        source: "PO Guide Part I + PLI Directorate",
        keyPoints: [
            "PLI introduced in 1884 (1 February).",
            "PLI offers higher bonus than regular insurance — currently ~Rs. 75/1000 SA/year for Endowment Assurance.",
            "Philately = stamp collection; associated with First Day Covers, special cancellations, Philatelic Bureaux.",
            "Philately NOT associated with National Savings Certificates (NSC)."
        ],
        importantRules: [],
        pyqIds: [
            "TG-2025-Q17",
            "TG-2025-Q18",
            "TG-2025-Q19"
        ]
    },
    {
        id: "topic-it2",
        paper: "I",
        topicName: "IT Modernization Project 2.0",
        source: "IT Modernization Project 2.0 — DoP",
        keyPoints: [
            "UI = Unified Interface (single sign-on for all India Post apps).",
            "AI = Artificial Intelligence (chatbots, fraud detection, predictive analytics).",
            "MI = Mobile Interface (mobile-first citizen and employee apps).",
            "NOC = Network Operation Centre (24x7 monitoring).",
            "ECMS = Enterprise Content Management System (digital file repository).",
            "AEPS = Aadhaar Enabled Payment System (biometric banking).",
            "DoP ATMs inter-operable from 31-12-2016.",
            "DoP Mobile Banking: NEFT, RTGS, IMPS fund transfers.",
            "Unified Data Center (DC & DR) managed by TCS and Infosys.",
            "Dak Sewa App chatbot: 'Post Bot' — assists users during booking."
        ],
        importantRules: [],
        pyqIds: [
            "DL-2025-Q1",
            "DL-2025-Q48",
            "OD-2025-Q21",
            "OD-2025-Q22",
            "OD-2025-Q24",
            "OD-2025-Q25",
            "OD-2025-Q33",
            "OD-2025-Q35"
        ]
    },
    {
        id: "topic-gk-civics",
        paper: "I",
        topicName: "General Awareness — Civics & History",
        source: "General Awareness",
        keyPoints: [
            "First Citizen of India: President of India.",
            "First state to constitute Lokayukta: Maharashtra (1971).",
            "Chauri Chaura incident (4 Feb 1922): Viceroy was Lord Reading.",
            "Dandi March / Salt Satyagraha (1930): part of Civil Disobedience Movement."
        ],
        importantRules: [],
        pyqIds: [
            "TG-2025-Q74",
            "OD-2025-Q52",
            "OD-2025-Q56",
            "TG-2025-Q78"
        ]
    },
    {
        id: "topic-gk-geography",
        paper: "I",
        topicName: "General Awareness — Indian Geography",
        source: "General Awareness",
        keyPoints: [
            "Valley of Kashmir: between Great Himalayas and Pir Panjal ranges.",
            "Kanyakumari: north of the Equator (8°N latitude).",
            "Narmada originates from Amarkantak (Madhya Pradesh); flows westward."
        ],
        importantRules: [],
        pyqIds: [
            "WB-2025-Q77",
            "WB-2025-Q86",
            "OD-2025-Q58"
        ]
    }
];
const mathFormulas = [
    {
        id: "f-bodmas",
        name: "BODMAS",
        formula: "Brackets → Orders → Division → Multiplication → Addition → Subtraction",
        example: "Solve 8 + 4 × 3 − 6 ÷ 2. Step 1: 6 ÷ 2 = 3. Step 2: 4 × 3 = 12. Step 3: 8 + 12 = 20. Step 4: 20 − 3 = 17."
    },
    {
        id: "f-percentage",
        name: "Percentage",
        formula: "Percentage = (Value / Total Value) × 100",
        example: "What % is 25 of 200? (25/200) × 100 = 12.5%"
    },
    {
        id: "f-profit",
        name: "Profit %",
        formula: "Profit % = (Profit / Cost Price) × 100",
        example: "CP = Rs. 200, SP = Rs. 250. Profit = 50. Profit % = (50/200) × 100 = 25%"
    },
    {
        id: "f-loss",
        name: "Loss %",
        formula: "Loss % = (Loss / Cost Price) × 100",
        example: "CP = Rs. 400, SP = Rs. 320. Loss = 80. Loss % = (80/400) × 100 = 20%"
    },
    {
        id: "f-sp-from-cp",
        name: "Selling Price from CP",
        formula: "SP = CP × (1 + Profit%) OR SP = CP × (1 − Loss%)",
        example: "CP = Rs. 1000, Profit = 15%. SP = 1000 × 1.15 = Rs. 1150"
    },
    {
        id: "f-si",
        name: "Simple Interest",
        formula: "SI = (Principal × Rate × Time) / 100",
        example: "P = Rs. 5000, R = 8% p.a., T = 3 years. SI = (5000 × 8 × 3) / 100 = Rs. 1200. Total = 5000 + 1200 = Rs. 6200."
    },
    {
        id: "f-average",
        name: "Average",
        formula: "Average = Sum of observations / Number of observations",
        example: "Average of 10, 20, 30, 40, 50 = (10+20+30+40+50) / 5 = 150 / 5 = 30"
    },
    {
        id: "f-time-work",
        name: "Time & Work",
        formula: "If A does work in x days, A's 1-day work = 1/x. Combined work = 1/T1 + 1/T2 = 1/Total Time",
        example: "A does work in 10 days, B in 15 days. Combined 1-day work = 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6. Together they finish in 6 days."
    },
    {
        id: "f-speed",
        name: "Speed, Time & Distance",
        formula: "Speed = Distance / Time; Distance = Speed × Time; Time = Distance / Speed",
        example: "A train covers 240 km in 4 hours. Speed = 240 / 4 = 60 km/h."
    },
    {
        id: "f-unitary",
        name: "Unitary Method",
        formula: "Find value of 1 unit first, then multiply to find value of many units",
        example: "If 5 pens cost Rs. 100, cost of 1 pen = 100/5 = Rs. 20. Cost of 8 pens = 20 × 8 = Rs. 160.",
        pyqReference: "Used in Odisha Q60 — Cost price of 20 articles = Selling price of x articles with 25% profit. CP of 20 = 100 → CP of 1 = 5. SP of 1 = 5 × 1.25 = 6.25. SP of x = 100 → x = 16."
    }
];
const itGlossary = [
    {
        term: "UI",
        fullForm: "Unified Interface",
        description: "Single sign-on dashboard consolidating all India Post applications."
    },
    {
        term: "AI",
        fullForm: "Artificial Intelligence",
        description: "Used for mail tracking, fraud detection, chatbots, predictive analytics."
    },
    {
        term: "MI",
        fullForm: "Mobile Interface",
        description: "Mobile-first citizen and employee service apps."
    },
    {
        term: "NOC",
        fullForm: "Network Operation Centre",
        description: "24x7 monitoring center for India Post IT infrastructure."
    },
    {
        term: "ECMS",
        fullForm: "Enterprise Content Management System",
        description: "Unified digital repository of departmental files, circulars, correspondence."
    },
    {
        term: "AEPS",
        fullForm: "Aadhaar Enabled Payment System",
        description: "Biometric banking — deposit, withdrawal, balance, transfer using Aadhaar only."
    },
    {
        term: "Post Bot",
        fullForm: "DAK Sewa App Chatbot",
        description: "AI chatbot in the Dak Sewa app assisting users during booking and tracking."
    }
];
const timelineEvents = [
    {
        date: "01-02-1884",
        event: "PLI Introduced",
        description: "Postal Life Insurance started as welfare for postal employees."
    },
    {
        date: "01-07-1971",
        event: "Bag Office System",
        description: "UBO/DBO/CBO three-tier bag accounting introduced."
    },
    {
        date: "31-12-2016",
        event: "DoP ATM Inter-operability",
        description: "DoP ATMs made inter-operable with NPCI network — usable with any bank card."
    },
    {
        date: "01-09-2018",
        event: "IPPB Established",
        description: "India Post Payments Bank began operations."
    },
    {
        date: "2020",
        event: "IPPB Full Launch",
        description: "IPPB expanded to all circles with doorstep banking."
    },
    {
        date: "2023-2024",
        event: "IT 2.0 Rollout",
        description: "IT Modernization Project 2.0 began — UI/AI/MI, ECMS, NOC, Post Bot."
    }
];
function getAllPyqs() {
    return pyqBank;
}
function getPyqsByCircle(circle) {
    return pyqBank.filter((q)=>q.circle === circle);
}
function getPyqsByPaper(paper) {
    return pyqBank.filter((q)=>q.paper === paper);
}
function getPyqsByTopic(topicId) {
    const topic = studyTopics.find((t)=>t.id === topicId);
    if (!topic) return [];
    return pyqBank.filter((q)=>topic.pyqIds.includes(q.id));
}
function getStudyTopicsByPaper(paper) {
    return studyTopics.filter((t)=>t.paper === paper);
}
function searchPyqs(query) {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return pyqBank.filter((p)=>p.question.toLowerCase().includes(q) || p.topic.toLowerCase().includes(q) || p.source.toLowerCase().includes(q) || p.circle.toLowerCase().includes(q) || p.explanation.toLowerCase().includes(q));
}
function generateMockTest(topicIds, count = 10) {
    let pool = topicIds && topicIds.length > 0 ? topicIds.flatMap((tid)=>getPyqsByTopic(tid)) : [
        ...pyqBank
    ];
    // Deduplicate by id
    const seen = new Set();
    pool = pool.filter((q)=>{
        if (seen.has(q.id)) return false;
        seen.add(q.id);
        return true;
    });
    // Fisher-Yates shuffle
    for(let i = pool.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [
            pool[j],
            pool[i]
        ];
    }
    return pool.slice(0, Math.min(count, pool.length));
}
function getPyqById(id) {
    return pyqBank.find((q)=>q.id === id);
}
function getPyqStats() {
    return {
        total: pyqBank.length,
        byCircle: {
            Telangana: pyqBank.filter((q)=>q.circle === "Telangana").length,
            "West Bengal": pyqBank.filter((q)=>q.circle === "West Bengal").length,
            Delhi: pyqBank.filter((q)=>q.circle === "Delhi").length,
            Maharashtra: pyqBank.filter((q)=>q.circle === "Maharashtra").length,
            Kerala: pyqBank.filter((q)=>q.circle === "Kerala").length,
            Odisha: pyqBank.filter((q)=>q.circle === "Odisha").length
        },
        byPaper: {
            I: pyqBank.filter((q)=>q.paper === "I").length,
            II: pyqBank.filter((q)=>q.paper === "II").length,
            III: pyqBank.filter((q)=>q.paper === "III").length,
            IV: pyqBank.filter((q)=>q.paper === "IV").length
        },
        totalTopics: studyTopics.length,
        totalFormulas: mathFormulas.length,
        totalItTerms: itGlossary.length,
        totalTimelineEvents: timelineEvents.length
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_data_examTutorData_ts_0ad2dbdc._.js.map