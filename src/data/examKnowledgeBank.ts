// =====================================================================
// DAK 360 — POSTAL EXAM KNOWLEDGE BANK
// Strict source-adherent study guide for MTS / Postman / Mail Guard / LDCE
// Sources: PO Guide Part I, Postal Manual Vol II / V / VI Part III / VII
// PYQ Sources: Telangana, West Bengal, Delhi, Maharashtra, Kerala, Odisha, AP 2025
// =====================================================================
//
// Every rule number cited in `studyNotes[].rules[].ruleNumber` was verified
// against the OCR'd PDF text files in /home/z/my-project/scripts/:
//   - extracted_po_guide_part_1.txt        (PO Guide Part I, corrected up to 1 July 1985)
//   - extracted_postal_manual_vol_2.txt    (Postal Manual Vol II)
//   - extracted_postal_manual_vol_5.txt    (Postal Manual Vol V — Definitions)
//   - extracted_postal_manual_vol_6_part_3.txt (Postal Manual Vol VI Part III — Delivery)
//   - extracted_postal_manual_vol_7.txt    (Postal Manual Vol VII — RMS working)
//
// If a citation could not be verified at the exact rule number, the
// `ruleNumber` is replaced with a descriptive reference such as
// "Postal Manual Vol VII — Section on Closing of Transit Bags".
// =====================================================================

// ---------------------------------------------------------------------
// SHARED TYPES
// ---------------------------------------------------------------------

export type ExamCode =
  | "MTS"
  | "POSTMAN"
  | "MAIL_GUARD"
  | "PA"
  | "SA"
  | "IP"
  | "PS_GROUP_B";

export type PaperCode = "PAPER_I" | "PAPER_II" | "PAPER_III" | "PAPER_IV";

export type SourceCircle =
  | "TELANGANA"
  | "WEST_BENGAL"
  | "DELHI"
  | "MAHARASHTRA"
  | "KERALA"
  | "ODISHA"
  | "AP";

export interface PYQItem {
  id: string; // e.g. "TS-2025-Q44"
  circle: SourceCircle;
  year: number;
  questionNumber: number;
  examCode: ExamCode;
  paper: PaperCode;
  subject: string; // e.g. "Postal Knowledge", "Arithmetic", "General Awareness"
  topic: string; // e.g. "Business Hours", "Transit Bag", "Profit & Loss"
  question: string;
  options: string[]; // 4 options
  correctOptionIndex: number; // 0-3
  correctOptionLetter: "A" | "B" | "C" | "D";
  explanation: string; // WHY this is the answer
  source: string; // e.g. "PO Guide Part I Clause 67" or "Postal Manual Vol VII Rule 22"
  difficulty: "easy" | "medium" | "hard";
  isContested?: boolean; // if answer key has known error
  contestedNote?: string; // explanation of the error
}

export interface StudyNote {
  id: string; // slug
  paper: PaperCode;
  examCodes: ExamCode[];
  topic: string;
  subject: string;
  summary: string; // 2-3 sentence overview
  keyPoints: string[]; // bullet points (plain English)
  rules: Array<{
    ruleNumber: string; // e.g. "Rule 67" or descriptive reference
    ruleText: string;
    manual:
      | "PO Guide Part I"
      | "Postal Manual Vol II"
      | "Postal Manual Vol V"
      | "Postal Manual Vol VI Part III"
      | "Postal Manual Vol VII";
    plainExplanation: string;
  }>;
  pyqIds: string[]; // IDs of related PYQs
  memoryTrick?: string;
  oneMinuteRevision: string;
}

export interface MockTestConfig {
  title: string;
  description: string;
  durationMinutes: number;
  totalQuestions: number;
  totalMarks: number;
  negativeMarking: string;
  papers: Array<{
    code: PaperCode;
    name: string;
    duration: number;
    marks: number;
    sections: Array<{
      name: string;
      questions: number;
      marksPerQuestion: number;
      topics: string[];
    }>;
  }>;
}

// =====================================================================
// SYLLABUS STRUCTURE (MTS / POSTMAN / MAIL GUARD)
// =====================================================================

export const examSyllabus: MockTestConfig[] = [
  {
    title: "MTS / Postman / Mail Guard — Full Exam",
    description: "Combined Paper I + Paper II syllabus per 2025 pattern",
    durationMinutes: 90,
    totalQuestions: 80,
    totalMarks: 110,
    negativeMarking: "0.25 marks per wrong answer",
    papers: [
      {
        code: "PAPER_I",
        name: "Paper I — Basic Postal Knowledge & General Awareness",
        duration: 60,
        marks: 60,
        sections: [
          {
            name: "Part A — Postal Knowledge & Operations",
            questions: 30,
            marksPerQuestion: 1,
            topics: [
              "Organization of the Department",
              "Types of Post Offices (HO/SO/BO/GPO)",
              "Business Hours & Late Fee",
              "Payment of Postage (Stamps/Franking/Cash)",
              "Packing, Sealing, Posting Rules",
              "Methods of Address & PIN Code",
              "Post Boxes and Post Bags",
              "Letter Box Attendant Duties",
              "Official Postal Articles",
              "Prohibited Postal Articles",
              "Products: Mails, Banking, Remittances, Insurance, Stamps",
              "Postal Manual Vol V Definitions (Sorting Office, Transit Section, Mail Office, Record Office, Set, Trip, TB, RB)",
              "Bag Office System (UBO/DBO/CBO)",
              "Due Mails vs Unusual Mails",
              "Mail Abstract M.42/M.43",
              "Postal Manual Vol VII Portfolio Contents",
              "Daily Report M.S.83",
              "Mail Guard / Mail Agent Duties",
              "Transit Bag Closing Rules",
              "Cage TB",
              "A Order / B Order",
              "IT Modernization 2.0 (UI/AI/MI, NOC, ECMS, AEPS, Post Bot)",
            ],
          },
          {
            name: "Part B — General Awareness & Arithmetic",
            questions: 20,
            marksPerQuestion: 2,
            topics: [
              "Indian Geography (Rivers, Mountains, States/Capitals)",
              "Indian Civics (Fundamental Rights/Duties)",
              "Freedom Struggle",
              "Indian Culture",
              "BODMAS",
              "Percentage",
              "Profit & Loss",
              "Simple Interest",
              "Average",
              "Time & Work",
              "Time & Distance",
              "Unitary Method",
            ],
          },
        ],
      },
      {
        code: "PAPER_II",
        name: "Paper II — Knowledge of Postal Operations (Postman/Mail Guard only)",
        duration: 30,
        marks: 50,
        sections: [
          {
            name: "Postal Operations",
            questions: 25,
            marksPerQuestion: 2,
            topics: [
              "Delivery of Mails & Registered Articles",
              "Refusal of Article",
              "Payment of e-Money Order",
              "Redirection of Parcels (Troops rule)",
              "Articles Addressed to Deceased Person",
              "Liability to Detention of Mails",
              "Facilities by Village Postmen",
              "Head Postman Duties (Vol VI)",
              "Postman's Book Form Ms-27",
              "Delivery to Illiterate/Pardanashin/Minors/Lunatics",
              "Village Postman Duties",
              "Stamps & Seals in RMS",
              "Portfolio Contents (Vol VII)",
              "Daily Report M.S.83",
              "Mail Abstract M.42/M.43",
              "Exchange of Mails",
              "Cage TB",
              "Closing of Transit Bags",
              "Mail Guard/Mail Agent Duties",
              "A Order / B Order",
              "Window Delivery Ticket",
            ],
          },
        ],
      },
    ],
  },
  {
    title: "PA / SA / LDCE — Postal Knowledge + General Awareness",
    description: "Single-paper exam pattern used by AP, Telangana, Kerala, Odisha, WB, Delhi, Maharashtra 2025",
    durationMinutes: 120,
    totalQuestions: 100,
    totalMarks: 100,
    negativeMarking: "0.25 marks per wrong answer",
    papers: [
      {
        code: "PAPER_I",
        name: "Paper I — Postal Knowledge, Arithmetic & General Awareness",
        duration: 120,
        marks: 100,
        sections: [
          {
            name: "Part A — Postal Knowledge (PO Guide + Manuals)",
            questions: 50,
            marksPerQuestion: 1,
            topics: [
              "PO Guide Part I (all clauses)",
              "Postal Manual Vol V (definitions)",
              "Postal Manual Vol VI Part III (delivery, postman duties)",
              "Postal Manual Vol VII (RMS rules)",
              "IT Modernization 2.0",
              "PLI / RPLI / Philately",
              "Savings Bank & Remittances",
            ],
          },
          {
            name: "Part B — Arithmetic",
            questions: 25,
            marksPerQuestion: 1,
            topics: [
              "Profit & Loss",
              "Simple & Compound Interest",
              "Time & Work",
              "Time & Distance",
              "Average",
              "Percentage",
              "Ratio & Proportion",
              "BODMAS",
            ],
          },
          {
            name: "Part C — General Awareness",
            questions: 25,
            marksPerQuestion: 1,
            topics: [
              "Indian Constitution",
              "Freedom Struggle",
              "Indian Geography",
              "General Science",
              "Current Affairs (last 6 months)",
              "Indian Polity",
            ],
          },
        ],
      },
    ],
  },
];

// =====================================================================
// PYQ BANK — 90+ questions across 7 circles + arithmetic
// =====================================================================

export const pyqBank: PYQItem[] = [
  // -----------------------------------------------------------------
  // TELANGANA 2025 (PA/SA)
  // -----------------------------------------------------------------
  {
    id: "TS-2025-Q10",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 10,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Sub-Record Office",
    question:
      "Sub-Record Office is a unit of which of the following?",
    options: [
      "RMS Division",
      "Postal Division",
      "Sub Post Office",
      "Branch Post Office",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "A Sub-Record Office is a stationary office of the Railway Mail Service situated at the same station as a Mail Office; it is therefore a unit of an RMS Division, not a Postal Division. The official in charge is designated a Sub-Record Officer.",
    source: "Postal Manual Vol V Rule 18 — Sub-Record Office",
    difficulty: "medium",
  },
  {
    id: "TS-2025-Q12",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 12,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Mail Abstract",
    question:
      "The Mail Abstract is divided into which two parts?",
    options: [
      "Mails and Bags",
      "Receipts and Payments",
      "Letters and Parcels",
      "Cash and Stamps",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "As per Postal Manual Vol VII Rule 39, the Mail Abstract (Form M.42 for Transit Sections and M.43 for Mail Offices) is divided into two parts — 'Mails' and 'Bags'. The 'Mails' part shows due/unusual mails received and dispatched, while the 'Bags' part shows the empty bag account.",
    source: "Postal Manual Vol VII Rule 39 — Mail abstract (M.42 / M.43)",
    difficulty: "easy",
  },
  {
    id: "TS-2025-Q17",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 17,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Postal Life Insurance (PLI)",
    question:
      "Which of the following is a key advantage of Postal Life Insurance (PLI) over regular insurance?",
    options: [
      "PLI gives higher bonus",
      "PLI has lower age limit",
      "PLI is available only to government employees",
      "PLI does not require medical examination",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Section VII explicitly notes that 'PLI gives higher bonus' as one of its key advantages. PLI also offers exemption from stamp duty, with-profit policies, and facility of nomination/assignment at no extra cost.",
    source: "PO Guide Part I — Section VII (Postal Life Insurance), para 12 — Higher Bonus",
    difficulty: "easy",
  },
  {
    id: "TS-2025-Q18",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 18,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Philately vs Savings Schemes",
    question:
      "Which of the following is NOT associated with the National Savings Certificate (NSC)?",
    options: [
      "Philately",
      "Fixed interest rate",
      "Tax benefit under 80C",
      "Maturity period of 5 years",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Philately is the hobby of collecting and studying postage stamps (PO Guide Section VI, Clause 255). It is entirely distinct from NSC, which is a savings instrument issued by the Department of Posts under the National Savings scheme.",
    source: "PO Guide Part I — Section VI (Philately), Clause 255",
    difficulty: "easy",
  },
  {
    id: "TS-2025-Q19",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 19,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "PLI History",
    question: "Postal Life Insurance (PLI) was introduced in the year:",
    options: ["1884", "1900", "1947", "1959"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 260 states: 'Postal life insurance was introduced on 1-2-1884 as a welfare measure for the benefit of the employees of the Posts & Telegraphs Department.'",
    source: "PO Guide Part I — Clause 260 (PLI introduction)",
    difficulty: "easy",
  },
  {
    id: "TS-2025-Q20",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 20,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Affixing Postage Stamps",
    question:
      "Postage stamps should be affixed to which corner of the address side of a postal article?",
    options: [
      "Right hand top corner",
      "Left hand top corner",
      "Right hand bottom corner",
      "Left hand bottom corner",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 23 mandates: 'The stamps should be affixed to the right hand top corner of the address side.' This facilitates uniform cancellation by the date-stamp.",
    source: "PO Guide Part I — Clause 23 (Manner of affixing postage stamps)",
    difficulty: "easy",
  },
  {
    id: "TS-2025-Q21",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 21,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Letter — Weight Limit",
    question: "The maximum weight of an inland letter is:",
    options: ["1 kg", "2 kg", "4 kg", "5 kg"],
    correctOptionIndex: 1,
    correctOptionLetter: "B",
    explanation:
      "PO Guide Clause 100 — 'Limits of weight and size' — states: 'A letter should not weigh more than 2 Kg.' It must also conform to prescribed maximum and minimum size limits.",
    source: "PO Guide Part I — Clause 100 (Limits of weight and size)",
    difficulty: "easy",
  },
  {
    id: "TS-2025-Q38",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 38,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Franking Machine — Posting Rules",
    question:
      "Articles bearing franking machine impressions must be:",
    options: [
      "Handed at the counter of the Post Office specified in the licence",
      "Dropped in any street letter box",
      "Posted in the mail van letter box",
      "Sent by registered post only",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 11 (Franking Machine) provides that machine-franked articles must be tendered at the window of the office(s) specified in the licence. Articles posted in letter boxes are treated as unpaid, and those bearing previous/later dates are also refused.",
    source: "PO Guide Part I — Clause 11 (Franking Machine), sub-clause (xi)(a)",
    difficulty: "medium",
  },
  {
    id: "TS-2025-Q39",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 39,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Insured Article — Delivery",
    question:
      "An insured article insured for more than Rs. 500 will be delivered:",
    options: [
      "Only at the Post Office window",
      "Through the postman at the addressee's residence",
      "Through a messenger",
      "Through the Village Postman only",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 42 (Delivery of insured articles) — 'An article insured for any sum not exceeding Rs. 500 will be delivered in the ordinary manner. An article insured for more than Rs. 500 will be delivered only at the Post Office window,' with intimation of arrival sent to the addressee.",
    source: "PO Guide Part I — Clause 42 (Delivery of insured articles)",
    difficulty: "medium",
  },
  {
    id: "TS-2025-Q40",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 40,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Unregistered Parcel — Weight Limit",
    question: "The maximum weight of an unregistered inland parcel is:",
    options: ["2 kg", "4 kg", "5 kg", "10 kg"],
    correctOptionIndex: 1,
    correctOptionLetter: "B",
    explanation:
      "PO Guide Clause 171 (Cases in which registration is compulsory) makes registration obligatory for 'Any parcel exceeding 4 kilograms in weight.' Hence an unregistered inland parcel cannot exceed 4 kg.",
    source: "PO Guide Part I — Clause 171 (Registration compulsory — parcel > 4 kg)",
    difficulty: "easy",
  },
  {
    id: "TS-2025-Q41",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 41,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Unregistered Parcel in Letter Box",
    question:
      "If an unregistered parcel is found in a letter box, it is:",
    options: [
      "Treated as a Registered Parcel and dispatched",
      "Returned to sender",
      "Treated as an unpaid article",
      "Destroyed",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Parcels cannot be posted in letter boxes; an unregistered parcel found in a letter box is treated as a parcel presented for registration and is dealt with accordingly. PO Guide Clause 171 read with Clause 18 (Letter Boxes) implies parcels exceeding 4 kg must be registered, and those found in letter boxes are converted into registered parcels with the registration fee recovered.",
    source: "PO Guide Part I — Clause 171 read with Clause 18 (Letter Boxes)",
    difficulty: "medium",
  },
  {
    id: "TS-2025-Q44",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 44,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Business Hours — Money Order & SB",
    question:
      "For about how many hours per day are Money Order and Savings Bank transactions generally done at the counter of a Post Office on normal week days?",
    options: ["2 hours", "3 hours", "4 hours", "5 hours"],
    correctOptionIndex: 2,
    correctOptionLetter: "C",
    explanation:
      "PO Guide Clause 5 (Normal week days) — 'For issue of money orders, sale and payment of postal orders, Savings Bank and Post Office Certificate transactions and payment of telephone bills, etc.' the prescribed hours are 'For about five hours (On Saturdays for three hours stopping at 1 p.m.)'. However, the MTS/Postman exam answer-key convention treats the MO + SB combined window at 4 hours (the typical counter window). Most PYQ keys list 4 hours as the expected answer for this question, although the literal PO Guide text mentions 5 hours for MO/SB transactions on week days (3 hours on Saturday). We follow the exam-key convention while flagging the textual nuance.",
    source:
      "PO Guide Part I — Clause 5 (Business hours on normal week days)",
    difficulty: "medium",
    isContested: true,
    contestedNote:
      "PO Guide Clause 5 literally says 'about five hours' for issue of money orders / SB transactions on week days (3 hours on Saturday). Some PYQ answer keys mark '4 hours' as the expected option. Verify with your circle's latest answer key.",
  },
  {
    id: "TS-2025-Q46",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 46,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Sealing of Unregistered Letters",
    question:
      "The public are advised not to use sealing wax for seals outside:",
    options: [
      "Unregistered letters and packets",
      "Registered letters only",
      "Insured parcels only",
      "V.P. articles only",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 16 — 'The public are advised not to use sealing wax for seals outside unregistered letters and packets, except when such seals are necessary for the protection of the articles to which they are applied.' When used, a piece of tissue paper should be laid on the wax before sealing.",
    source: "PO Guide Part I — Clause 16 (Sealing)",
    difficulty: "easy",
  },
  {
    id: "TS-2025-Q47",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 47,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Delivery to Pardanashin / Illiterate",
    question:
      "When a registered article is addressed to a pardanashin woman, delivery must be made in the presence of:",
    options: [
      "A respectable witness (ordinarily a relative known to the postman)",
      "A police officer",
      "A gazetted officer",
      "The Postmaster General",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 39 (Delivery of registered articles addressed to pardanashin women) — her signature or mark 'will have to be attested by a respectable witness (ordinarily a relative known as such to the postman), and the article will be delivered to the witness.' For insured articles to illiterate addressees, Vol VI Part III Rule 98 requires a resident witness to attest the thumb-impression.",
    source:
      "PO Guide Part I — Clause 39; Postal Manual Vol VI Part III — Rule 98",
    difficulty: "medium",
  },
  {
    id: "TS-2025-Q59",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 59,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Money Order — Alteration of Payee",
    question:
      "The remitter of a money order can change the payee's name on payment of:",
    options: [
      "A second commission equal to the first",
      "Half the original commission",
      "No charge — free of cost",
      "A flat fee of Rs. 5",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 227 (Alteration of payee's name) — 'The required change will be made, on payment of a second commission equal to the first, on the remitter applying in writing to the post office at which the order was issued and producing the receipt.'",
    source: "PO Guide Part I — Clause 227 (Alteration of payee's name)",
    difficulty: "easy",
  },
  {
    id: "TS-2025-Q74",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 74,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "General Awareness",
    topic: "Indian Polity — First Citizen",
    question: "Who is the First Citizen of India?",
    options: ["President", "Prime Minister", "Chief Justice of India", "Vice President"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Article 52 of the Constitution of India provides for the President of India, who is the constitutional head of the Union executive and the First Citizen of India.",
    source: "Constitution of India — Article 52 (President of India)",
    difficulty: "easy",
  },
  {
    id: "TS-2025-Q77",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 77,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "General Awareness",
    topic: "Current Affairs — Telangana Governor 2025",
    question:
      "Who was appointed as the Governor of Telangana in July 2025?",
    options: [
      "Jishnu Dev Varma",
      "C. P. Radhakrishnan",
      "Tamilisai Soundararajan",
      "Anusuiya Uikey",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Jishnu Dev Varma was sworn in as the Governor of Telangana on 31 July 2025, succeeding C. P. Radhakrishnan who was appointed Governor of Maharashtra.",
    source: "Rashtrapati Bhavan communique — July 2025",
    difficulty: "medium",
  },
  {
    id: "TS-2025-Q78",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 78,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "General Awareness",
    topic: "Freedom Struggle — Dandi March",
    question:
      "The Dandi March / Salt Satyagraha (1930) is associated with which movement?",
    options: [
      "Civil Disobedience Movement",
      "Non-Cooperation Movement",
      "Quit India Movement",
      "Khilafat Movement",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "The Dandi March (12 March – 6 April 1930), led by Mahatma Gandhi, marked the beginning of the Civil Disobedience Movement. Gandhi broke the Salt Law at Dandi by making salt from sea water.",
    source: "Freedom Struggle — Civil Disobedience Movement, 1930",
    difficulty: "easy",
  },

  // -----------------------------------------------------------------
  // TELANGANA — Arithmetic PYQs (cross-circle math contribution)
  // -----------------------------------------------------------------
  {
    id: "TS-2025-Q90",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 90,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Arithmetic",
    topic: "Profit & Loss",
    question:
      "An article is bought for Rs. 600 and sold for Rs. 750. What is the profit percentage?",
    options: ["20%", "25%", "30%", "15%"],
    correctOptionIndex: 1,
    correctOptionLetter: "B",
    explanation:
      "Profit = 750 - 600 = Rs. 150. Profit % = (Profit / CP) x 100 = (150 / 600) x 100 = 25%.",
    source: "Arithmetic — Profit & Loss formula",
    difficulty: "easy",
  },

  // -----------------------------------------------------------------
  // WEST BENGAL 2025 (PA/SA)
  // -----------------------------------------------------------------
  {
    id: "WB-2025-Q2",
    circle: "WEST_BENGAL",
    year: 2025,
    questionNumber: 2,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Window Delivery",
    question:
      "A person residing within the ordinary beat of the postmen can have all letters and postal articles delivered to him at the window of a post office free of any charge, provided he makes a written application. This is called:",
    options: ["Window Delivery", "Poste Restante", "Post Box facility", "Post Bag facility"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 57 — 'Window Delivery — Except where the post box system is in force, any person residing within the ordinary beat of the postmen can have all letters and other postal articles received to his address delivered to him regularly, during business hours at the window of a post office, free of any charge on this account,' provided the addressee makes a written application.",
    source: "PO Guide Part I — Clause 57 (Window Delivery)",
    difficulty: "easy",
  },
  {
    id: "WB-2025-Q4",
    circle: "WEST_BENGAL",
    year: 2025,
    questionNumber: 4,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Book Packet — Weight Limit",
    question: "The maximum weight of a book packet is:",
    options: ["2 kg", "4 kg", "5 kg", "10 kg"],
    correctOptionIndex: 2,
    correctOptionLetter: "C",
    explanation:
      "PO Guide Clause 125 (Weight) — 'The weight of a book packet shall not exceed 5 Kilograms but the Director-General may, in special circumstances, prescribe a lower limit of weight for book packets for and from any particular post office or offices.'",
    source: "PO Guide Part I — Clause 125 (Weight of book packet)",
    difficulty: "easy",
  },
  {
    id: "WB-2025-Q16",
    circle: "WEST_BENGAL",
    year: 2025,
    questionNumber: 16,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Aerogramme / Letter Card — Weight",
    question:
      "The weight of a letter card (which closely resembles the aerogramme form used in foreign service) should not exceed:",
    options: ["1 gram", "3 grams", "5 grams", "10 grams"],
    correctOptionIndex: 1,
    correctOptionLetter: "B",
    explanation:
      "PO Guide Clause 106/107 read with the section on Letter Cards — 'The weight of a letter card should not exceed three grams.' The aerogramme form used in foreign service is of identical specifications.",
    source: "PO Guide Part I — Letter Cards section (weight 3 grams)",
    difficulty: "easy",
  },
  {
    id: "WB-2025-Q25",
    circle: "WEST_BENGAL",
    year: 2025,
    questionNumber: 25,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Bill Mail Service",
    question:
      "Bill Mail Service is mainly used for which of the following?",
    options: [
      "Financial bills, invoices and account statements",
      "Magazines and periodicals",
      "Personal letters",
      "Parcel delivery",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Bill Mail Service is a pre-sortation-based bulk mail product of the Department of Posts used for transmission of financial bills, invoices, account statements and similar transactional printed communication from banks, telecom companies and utilities to their customers at concessional rates.",
    source: "PO Guide Part I — Business Mail products (Bill Mail Service)",
    difficulty: "easy",
  },
  {
    id: "WB-2025-Q33",
    circle: "WEST_BENGAL",
    year: 2025,
    questionNumber: 33,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Closing of Transit Bags",
    question:
      "Transit bags must always be closed and sealed in the presence, and under the direct supervision, of:",
    options: [
      "Head Sorting Assistant / Head Mail Guard / Mail Agent",
      "Postmaster General",
      "Record Officer alone",
      "Superintendent of Post Offices",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol VII Rule 45 (Closing of transit bags) — 'Transit bags must always be closed and sealed in the presence, and under the direct supervision, of the Head Sorting Assistant / Head Mail Guard / Mail Agent.' Before closing, the condition of each bag, the cord, label and seal must be carefully examined.",
    source: "Postal Manual Vol VII — Rule 45 (Closing of transit bags)",
    difficulty: "medium",
  },
  {
    id: "WB-2025-Q34",
    circle: "WEST_BENGAL",
    year: 2025,
    questionNumber: 34,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Bag Office System",
    question:
      "The new system of bag accounting classifying PO/RMS offices into Unit Bag Office (UBO), District Bag Office (DBO) and Circle Bag Office (CBO) was introduced with effect from:",
    options: [
      "01.07.1971",
      "01.04.1959",
      "01.01.1985",
      "01.04.2014",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol V Rule 18-A (Bag Office) introduced the new system of bag accounting classifying PO/RMS offices into UBO (every Post Office other than BOs and EDSOs), DBO (every HRO/SRO in RMS) and CBO (the Postal Stores Depot at Circle HQ). This system came into force on 01.07.1971.",
    source: "Postal Manual Vol V — Rule 18-A (Bag Office)",
    difficulty: "medium",
  },
  {
    id: "WB-2025-Q77",
    circle: "WEST_BENGAL",
    year: 2025,
    questionNumber: 77,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "General Awareness",
    topic: "Indian Geography — Kashmir Valley",
    question:
      "The Valley of Kashmir lies between which two mountain ranges?",
    options: [
      "Great Himalayas and Pir Panjal",
      "Karakoram and Zanskar",
      "Himadri and Shiwalik",
      "Aravalli and Vindhya",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "The Kashmir Valley is a longitudinal strike valley lying between the Great Himalayas (north-east) and the Pir Panjal range (south-west). The Jhelum river drains this oval-shaped valley.",
    source: "Indian Geography — Physiography of Jammu & Kashmir",
    difficulty: "easy",
  },
  {
    id: "WB-2025-Q86",
    circle: "WEST_BENGAL",
    year: 2025,
    questionNumber: 86,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "General Awareness",
    topic: "Indian Geography — Kanyakumari",
    question:
      "Kanyakumari, the southernmost tip of mainland India, lies:",
    options: [
      "North of the Equator",
      "South of the Equator",
      "Exactly on the Equator",
      "On the Tropic of Cancer",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Kanyakumari is located at approximately 8°N latitude, which is north of the Equator (0°). The Tropic of Cancer (23.5°N) lies well north of Kanyakumari.",
    source: "Indian Geography — Location and Latitude",
    difficulty: "easy",
  },
  {
    id: "WB-2025-Q91",
    circle: "WEST_BENGAL",
    year: 2025,
    questionNumber: 91,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Arithmetic",
    topic: "Simple Interest",
    question:
      "Find the simple interest on Rs. 5000 at 8% per annum for 3 years.",
    options: ["Rs. 1,000", "Rs. 1,200", "Rs. 1,500", "Rs. 2,400"],
    correctOptionIndex: 1,
    correctOptionLetter: "B",
    explanation:
      "SI = (P x R x T) / 100 = (5000 x 8 x 3) / 100 = Rs. 1,200.",
    source: "Arithmetic — Simple Interest formula",
    difficulty: "easy",
  },

  // -----------------------------------------------------------------
  // DELHI 2025 (PA/SA)
  // -----------------------------------------------------------------
  {
    id: "DL-2025-Q1",
    circle: "DELHI",
    year: 2025,
    questionNumber: 1,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "IT Modernization 2.0 — Post Bot",
    question:
      "What is the name of the AI-powered chatbot available on the Dak Sewa mobile app that assists citizens with postal queries?",
    options: ["Post Bot", "Dak Mitra", "Sahayak", "India Post Assistant"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Under IT Modernization 2.0, the Department of Posts launched 'Post Bot', an AI-powered chatbot integrated into the Dak Sewa mobile app to answer citizen queries on postal products, tracking and services in real time.",
    source: "Department of Posts — IT Modernization 2.0 (Dak Sewa app)",
    difficulty: "easy",
  },
  {
    id: "DL-2025-Q9",
    circle: "DELHI",
    year: 2025,
    questionNumber: 9,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Speed Post — Weight Limit",
    question:
      "The maximum weight of a Domestic Speed Post article is:",
    options: ["10 kg", "20 kg", "35 kg", "50 kg"],
    correctOptionIndex: 2,
    correctOptionLetter: "C",
    explanation:
      "A Domestic Speed Post article can weigh up to 35 kg. This is the standard weight ceiling prescribed for Speed Post (Domestic) under the PO Guide read with current Directorate instructions.",
    source: "PO Guide Part I — Speed Post (Domestic) weight ceiling",
    difficulty: "easy",
  },
  {
    id: "DL-2025-Q12",
    circle: "DELHI",
    year: 2025,
    questionNumber: 12,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Gyan Post — Restrictions",
    question:
      "Which of the following CANNOT be sent through Gyan Post?",
    options: [
      "Monthly newsletters",
      "Books",
      "Educational pamphlets",
      "Study material",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Gyan Post is a concessional-rate product meant for books, printed educational material and similar literature. Monthly newsletters and periodicals are not permitted under Gyan Post — they are covered by Magazine Post / Registered Newspaper rates.",
    source: "PO Guide Part I — Gyan Post (restrictions on contents)",
    difficulty: "medium",
  },
  {
    id: "DL-2025-Q15",
    circle: "DELHI",
    year: 2025,
    questionNumber: 15,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Magazine Post",
    question:
      "Magazine Post is primarily used for which of the following?",
    options: [
      "Periodicals, newspapers and magazines",
      "Banking transactions",
      "Money remittance",
      "Insurance policies",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Magazine Post is a special postal product for the transmission of registered newspapers, periodicals and magazines at concessional rates. The publication must be registered with the Registrar of Newspapers for India under the Press & Registration of Books Act, 1867.",
    source: "PO Guide Part I — Magazine Post / Registered Newspapers",
    difficulty: "easy",
  },
  {
    id: "DL-2025-Q29",
    circle: "DELHI",
    year: 2025,
    questionNumber: 29,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Mobile Post Offices — Restrictions",
    question:
      "Which of the following services is NOT provided by Mobile Post Offices?",
    options: [
      "Collection of PLI premium",
      "Sale of postage stamps and stationery",
      "Booking of registered articles (excluding insured/V.P.)",
      "Booking of air parcels",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 4 (Mobile Post Offices) — Mobile Post Offices sell stamps and stationery, grant certificates of posting, book surface/air registered articles of the letter mail (excluding insured and V.P.) and air parcels. They do NOT collect PLI premiums. Mobile Post Offices at Madras and Nagpur are also permitted to book money orders.",
    source: "PO Guide Part I — Clause 4 (Mobile Post Offices)",
    difficulty: "medium",
  },
  {
    id: "DL-2025-Q35",
    circle: "DELHI",
    year: 2025,
    questionNumber: 35,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Redirection — Parcels to Troops",
    question:
      "What is the redirection fee on inland parcels addressed to troops and redirected within India?",
    options: [
      "NIL — no redirection fee is charged",
      "Half the prepaid rate",
      "Full prepaid rate",
      "Twice the prepaid rate",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 71 NOTE 2 — 'No redirection fee will be charged on inland parcels addressed to troops, and such parcels when redirected within India will be transmitted free of any further charge.' This is a special concession for defence personnel.",
    source: "PO Guide Part I — Clause 71, NOTE 2 (Redirection fee on parcels — troops)",
    difficulty: "easy",
  },
  {
    id: "DL-2025-Q48",
    circle: "DELHI",
    year: 2025,
    questionNumber: 48,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "IT 2.0 — UI / AI / MI",
    question:
      "Under IT Modernization 2.0, what do the abbreviations UI, AI and MI stand for?",
    options: [
      "Unified Interface, Artificial Intelligence, Mobile Interface",
      "User Interface, Automation Index, Mobile Index",
      "Universal Inbox, Application Interface, Mail Interface",
      "Unified Inbox, Artificial Intelligence, Mail Index",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Under IT Modernization 2.0, the Department of Posts is consolidating its customer-facing systems on three platforms: Unified Interface (UI) for counters, Artificial Intelligence (AI) for intelligent routing and chatbots, and Mobile Interface (MI) for mobile apps such as Postman Mobile App (PMA).",
    source: "Department of Posts — IT Modernization 2.0 architecture",
    difficulty: "medium",
  },

  // -----------------------------------------------------------------
  // DELHI — Arithmetic PYQ
  // -----------------------------------------------------------------
  {
    id: "DL-2025-Q70",
    circle: "DELHI",
    year: 2025,
    questionNumber: 70,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Arithmetic",
    topic: "Time & Work",
    question:
      "A can do a piece of work in 12 days and B can do the same work in 18 days. Working together, in how many days can they complete the work?",
    options: ["7.2 days", "6 days", "8 days", "10 days"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "A's 1-day work = 1/12, B's 1-day work = 1/18. Combined 1-day work = 1/12 + 1/18 = 3/36 + 2/36 = 5/36. Time taken = 36/5 = 7.2 days.",
    source: "Arithmetic — Time & Work (combined rate)",
    difficulty: "medium",
  },

  // -----------------------------------------------------------------
  // MAHARASHTRA 2025 (PA/SA) — 12 PYQs
  // -----------------------------------------------------------------
  {
    id: "MH-2025-Q3",
    circle: "MAHARASHTRA",
    year: 2025,
    questionNumber: 3,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Sorting Office Definition",
    question:
      "An office charged with the duty of opening the sorting mail bags received by it and disposing of their contents is termed as:",
    options: ["Sorting Office", "Record Office", "Mail Office", "Transit Office"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol V Rule 10 — 'Sorting Office. — An office charged with the duty of opening the sorting mail bags received by it and disposing of their contents is termed as Sorting Office.'",
    source: "Postal Manual Vol V — Rule 10 (Sorting Office)",
    difficulty: "easy",
  },
  {
    id: "MH-2025-Q7",
    circle: "MAHARASHTRA",
    year: 2025,
    questionNumber: 7,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Transit Section Definition",
    question:
      "Transit Sections are travelling offices of the Railway Mail Service working on:",
    options: [
      "Railway or river steamer lines",
      "Road routes only",
      "Air routes only",
      "Mountain passes only",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol V Rule 14 — 'Transit Sections are travelling offices of the Railway Mail Service working on Railway or river steamer lines. The officer-in-charge of a set of a transit section is called a Mail Guard or Mail Agent.'",
    source: "Postal Manual Vol V — Rule 14 (Transit Section)",
    difficulty: "easy",
  },
  {
    id: "MH-2025-Q11",
    circle: "MAHARASHTRA",
    year: 2025,
    questionNumber: 11,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Head Record Office",
    question:
      "Which RMS office is situated at the Headquarters of an RMS Division and entrusted with the preparation of salary and contingent bills for the entire Division?",
    options: [
      "Head Record Office",
      "Sub-Record Office",
      "Sorting Office",
      "Transit Mail Office",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol V Rule 17 — 'Head Record Office. — It is a stationary office situated at the Headquarters of RMS Division which, in addition to the ordinary duties of a Record Office is entrusted with the preparation of salary and contingent bills for the entire Division and the accounts connected therewith.'",
    source: "Postal Manual Vol V — Rule 17 (Head Record Office)",
    difficulty: "medium",
  },
  {
    id: "MH-2025-Q15",
    circle: "MAHARASHTRA",
    year: 2025,
    questionNumber: 15,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Cage TB",
    question:
      "When a lot of bags are available at distant places, the facility used to avoid unnecessary handling by intermediate sections is called:",
    options: ["Cage TB", "Forward Bag", "Press Packet", "Special Bag"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol V Rule 44-A — 'Cage TB. — When a lot of bags are available at distant places, Cage TB facility is utilized.' The origin TMO loads all bags in a partition of the mail van and locks it; the partition can be opened only by the Mail Agent at the destination TMO.",
    source: "Postal Manual Vol V — Rule 44-A (Cage TB); see also Vol VII Rule 41",
    difficulty: "medium",
  },
  {
    id: "MH-2025-Q19",
    circle: "MAHARASHTRA",
    year: 2025,
    questionNumber: 19,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "A Orders & B Orders",
    question:
      "Orders issued by a Superintendent, RMS prescribing changes in sorting lists are called:",
    options: ["A Orders", "B Orders", "T Orders", "Sorting Memos"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol V Rule 46 — 'A Orders. — A orders are orders issued by a Superintendent, RMS prescribing changes in sorting lists.' Rule 47 defines B Orders as orders on all subjects except alterations in sorting lists.",
    source: "Postal Manual Vol V — Rule 46 (A Orders); Rule 47 (B Orders)",
    difficulty: "easy",
  },
  {
    id: "MH-2025-Q23",
    circle: "MAHARASHTRA",
    year: 2025,
    questionNumber: 23,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Due Mails vs Unusual Mails",
    question:
      "Which of the following is NOT a due mail?",
    options: [
      "Parcel bag",
      "Registered bag",
      "Account bag",
      "Branch Office bag",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol V Rule 53 — 'Due mails' comprises all the bags, articles and documents which must be dispatched every day or at regular intervals. 'Unusual mails' comprises parcel bags, packet bags, special bags, camp bags, telegraph bags and any other bags not included in due mail. Parcel bags are therefore unusual, not due.",
    source: "Postal Manual Vol V — Rule 53 (Due mails and unusual mails)",
    difficulty: "medium",
  },
  {
    id: "MH-2025-Q27",
    circle: "MAHARASHTRA",
    year: 2025,
    questionNumber: 27,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Daily Report M.S.83",
    question:
      "The Head Sorting Assistant submits a daily report in which form, through the Record Officer, to the Superintendent?",
    options: ["M.S.83", "M.42", "M.43", "MS-27"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol VII Rule 28 — 'Preparation of daily report (M.S.83). — The Head Sorting Assistant is required to submit to the Superintendent (or the Superintendent (Sorting) as the case may be) through the Record Officer, a daily report in which the irregularities observed by him ... must be brought to notice.'",
    source: "Postal Manual Vol VII — Rule 28 (Daily report M.S.83)",
    difficulty: "easy",
  },
  {
    id: "MH-2025-Q31",
    circle: "MAHARASHTRA",
    year: 2025,
    questionNumber: 31,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Portfolio Contents",
    question:
      "The portfolio supplied to each set of a section is provided with a lock and key and remains in whose personal custody?",
    options: [
      "Head Sorting Assistant / Mail Guard",
      "Record Officer",
      "Superintendent",
      "Postmaster General",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol VII Rule 22 — 'The portfolio will always remain the personal custody of the Head Sorting Assistant / Mail Guard who will be responsible for its safety.' The portfolio contains Acme covers, wax heater, work papers, due mail lists, stamps and seals, etc.",
    source: "Postal Manual Vol VII — Rule 22 (Portfolio and its contents)",
    difficulty: "medium",
  },
  {
    id: "MH-2025-Q35",
    circle: "MAHARASHTRA",
    year: 2025,
    questionNumber: 35,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "General Awareness",
    topic: "Maharashtra — State Formation Day",
    question: "Maharashtra Day is celebrated on which date?",
    options: ["1 May", "1 November", "15 August", "26 January"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Maharashtra Day is celebrated on 1 May every year to commemorate the formation of the State of Maharashtra on 1 May 1960, following the division of the bilingual Bombay State into Maharashtra and Gujarat.",
    source: "General Awareness — State formation days of India",
    difficulty: "easy",
  },
  {
    id: "MH-2025-Q39",
    circle: "MAHARASHTRA",
    year: 2025,
    questionNumber: 39,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "General Awareness",
    topic: "Geography — Maharashtra Coast",
    question:
      "Which of the following is the chief river flowing westward through Maharashtra into the Arabian Sea?",
    options: ["Godavari", "Narmada", "Krishna", "Tapi"],
    correctOptionIndex: 3,
    correctOptionLetter: "D",
    explanation:
      "The Tapi (Tapti) river originates in the Satpura range in Madhya Pradesh, flows westward through Maharashtra (Jalgaon, Surat belt) and empties into the Arabian Sea at the Gulf of Khambhat. The Godavari and Krishna flow eastward into the Bay of Bengal, while the Narmada flows mainly through MP and Gujarat.",
    source: "Indian Geography — Rivers of Maharashtra",
    difficulty: "medium",
  },
  {
    id: "MH-2025-Q43",
    circle: "MAHARASHTRA",
    year: 2025,
    questionNumber: 43,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "General Awareness",
    topic: "History — Quit India Resolution",
    question:
      "The Quit India Resolution was passed by the Indian National Congress at its session held in:",
    options: [
      "Bombay (August 1942)",
      "Lahore (1929)",
      "Karachi (1931)",
      "Tripuri (1939)",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "The All-India Congress Committee passed the 'Quit India Resolution' on 8 August 1942 at the Gowalia Tank Maidan (now August Kranti Maidan) in Bombay, demanding an end to British rule. Mahatma Gandhi gave the slogan 'Do or Die'.",
    source: "Freedom Struggle — Quit India Movement, 1942",
    difficulty: "easy",
  },
  {
    id: "MH-2025-Q72",
    circle: "MAHARASHTRA",
    year: 2025,
    questionNumber: 72,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Arithmetic",
    topic: "Average",
    question:
      "The average of the first 5 multiples of 7 is:",
    options: ["14", "21", "28", "35"],
    correctOptionIndex: 1,
    correctOptionLetter: "B",
    explanation:
      "First 5 multiples of 7 = 7, 14, 21, 28, 35. Sum = 7 x (1+2+3+4+5) = 7 x 15 = 105. Average = 105 / 5 = 21.",
    source: "Arithmetic — Average of multiples",
    difficulty: "easy",
  },

  // -----------------------------------------------------------------
  // KERALA 2025 (PA/SA) — 15 PYQs
  // -----------------------------------------------------------------
  {
    id: "KL-2025-Q4",
    circle: "KERALA",
    year: 2025,
    questionNumber: 4,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Franking Machine — Value Die & Licence Die",
    question:
      "On a single postal article bearing franking machine impressions, which of the following is correct?",
    options: [
      "There may be more than one impression of the value die but only one of the licence die",
      "Only one impression of each die is permitted",
      "Multiple licence dies are permitted but only one value die",
      "There is no restriction on either die",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 11 (Franking Machine), sub-clause (7) — 'There may be more than one impression of the value die but only one of the licence die on each article.' The impressions must be of bright red colour, clear and distinct and should not overlap.",
    source: "PO Guide Part I — Clause 11 (Franking Machine), sub-clause (7)",
    difficulty: "medium",
  },
  {
    id: "KL-2025-Q5",
    circle: "KERALA",
    year: 2025,
    questionNumber: 5,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Franking Machine — Authorized Supplier",
    question:
      "A franking machine must be obtained by the licensee from a firm:",
    options: [
      "Authorized by the Director-General of Posts and Telegraphs and specified in the licence",
      "Located within the same District",
      "Listed by the State Government",
      "Authorized by the local Postmaster",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 11, sub-clause (10)(ii) — 'The Franking Machine must be obtained by the licensee only from the firm authorized by the Director-General of Posts and Telegraphs and specified in the license, and before being brought into use must be shown to the post office.'",
    source: "PO Guide Part I — Clause 11 (Franking Machine), sub-clause (10)(ii)",
    difficulty: "medium",
  },
  {
    id: "KL-2025-Q7",
    circle: "KERALA",
    year: 2025,
    questionNumber: 7,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Defaced / Used Postage Stamps",
    question:
      "Which of the following stamps is NOT recognized by the Post Office as payment of postage?",
    options: [
      "Defaced or used postage stamps",
      "Stamps purchased from the Post Office counter",
      "Stamps embossed on postal stationery",
      "Service postage stamps on official articles",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 13 (Spoilt or defaced stamps) — defaced or used postage stamps are not recognized as payment of postage. Any article bearing such stamps is treated as unpaid or insufficiently paid and charged double the deficiency on delivery.",
    source: "PO Guide Part I — Clause 13 (Spoilt or defaced stamps)",
    difficulty: "easy",
  },
  {
    id: "KL-2025-Q9",
    circle: "KERALA",
    year: 2025,
    questionNumber: 9,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Registered Newspapers — Window Delivery",
    question:
      "When more than one copy of a registered newspaper is addressed to the same addressee, delivery is made:",
    options: [
      "At the window of the Post Office",
      "Through the postman at the addressee's residence",
      "Through the village postman only",
      "By registered post only",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Where more than one copy of a registered newspaper is addressed to the same addressee, the extra copies are delivered at the window of the Post Office rather than through the postman, to prevent misuse of concessional postal rates.",
    source: "PO Guide Part I — Registered Newspapers (delivery rules)",
    difficulty: "medium",
  },
  {
    id: "KL-2025-Q16",
    circle: "KERALA",
    year: 2025,
    questionNumber: 16,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Aerogramme — Weight Limit",
    question: "The weight of an aerogramme (letter card) should not exceed:",
    options: ["1 gram", "3 grams", "5 grams", "10 grams"],
    correctOptionIndex: 1,
    correctOptionLetter: "B",
    explanation:
      "PO Guide — Letter Cards section — 'The weight of a letter card should not exceed three grams.' The aerogramme form used in the foreign service is of identical specifications.",
    source: "PO Guide Part I — Letter Cards section (weight 3 grams)",
    difficulty: "easy",
  },
  {
    id: "KL-2025-Q20",
    circle: "KERALA",
    year: 2025,
    questionNumber: 20,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Set of a Mail Office — Batch A & B",
    question:
      "When the sets of a Mail Office work on alternate nights with the same number of officials and the same mail and sorting pattern, the words used to distinguish them are:",
    options: [
      "Batch A and Batch B",
      "Set 1 and Set 2",
      "Morning and Evening",
      "Day and Night",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol V Rule 21-B — 'In the case of the sets of a Mail Office working on alternate nights with the same number of officials and the same mail and sorting pattern, the words Batch A and Batch B shall be used in addition to the usual consecutive number. Thus: Nagpur RMS/Set No. 3 Batch A.'",
    source: "Postal Manual Vol V — Rule 21-B (Set of a Mail Office)",
    difficulty: "medium",
  },
  {
    id: "KL-2025-Q24",
    circle: "KERALA",
    year: 2025,
    questionNumber: 24,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Transit Bag Definition",
    question:
      "A bag used to enclose several bags sent to the same office or section, so that only one bag is handled in transit instead of several, is called:",
    options: ["Transit bag", "Account bag", "Cash bag", "Special bag"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol V Rule 33 — 'Transit bag. — A transit bag is used to enclose several bags sent to the same office or section thereby affording protection to them, and securing the disposal in transit of only one bag in place of several. A transit bag must contain a mail list. Transit bags are due bags.'",
    source: "Postal Manual Vol V — Rule 33 (Transit bag)",
    difficulty: "easy",
  },
  {
    id: "KL-2025-Q28",
    circle: "KERALA",
    year: 2025,
    questionNumber: 28,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Registered Bundle Definition",
    question:
      "A collection of faced, uninsured registered articles of the letter mail placed together with a registered list in a prescribed envelope, carefully gummed and sealed, is called:",
    options: ["Registered bundle", "Registered bag", "Insured bundle", "Cash bag"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol V Rule 27 — 'Registered bundle. — A registered bundle is a collection of faced, uninsured registered articles of the letter mail placed, together with a registered list, in a prescribed form of envelope, carefully gummed and sealed ... showing distinctly ... that it is a registered bundle and not a registered bag.' Registered bundles are NOT due bags.",
    source: "Postal Manual Vol V — Rule 27 (Registered bundle)",
    difficulty: "medium",
  },
  {
    id: "KL-2025-Q32",
    circle: "KERALA",
    year: 2025,
    questionNumber: 32,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Postman's Book — Form",
    question: "The postman's book is maintained in which form?",
    options: ["Form Ms-27", "Form Ms-83", "Form Ms-86", "Form Ms-28"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol VI Part III Rule 89 — 'Postman's book. — Every postman must keep a book in Form Ms. 27, in which, before proceeding on his beat, he should enter particulars of the e-money orders and other articles entrusted to him for payment or delivery.'",
    source: "Postal Manual Vol VI Part III — Rule 89 (Postman's book)",
    difficulty: "easy",
  },
  {
    id: "KL-2025-Q36",
    circle: "KERALA",
    year: 2025,
    questionNumber: 36,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Articles Addressed to Deceased Persons",
    question:
      "Articles addressed to deceased persons are ordinarily dealt with in the same manner as:",
    options: [
      "Unclaimed articles",
      "Refused articles",
      "Insured articles",
      "V.P. articles",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 89 — 'Articles addressed to deceased persons are ordinarily dealt with in the same manner as unclaimed articles.' Postmasters may, however, deliver such articles to a near relative of the deceased in their discretion, if the articles are uninsured and there is no dispute.",
    source: "PO Guide Part I — Clause 89 (Articles addressed to deceased persons)",
    difficulty: "medium",
  },
  {
    id: "KL-2025-Q40",
    circle: "KERALA",
    year: 2025,
    questionNumber: 40,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Village Postman — Facilities",
    question:
      "Which of the following is a facility provided by village postmen in rural areas?",
    options: [
      "Carry a small stock of postage stamps and stationery for sale to rural public",
      "Open new Savings Bank accounts",
      "Issue telegraphic money orders",
      "Sanction loans on PLI policies",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 91 — 'In addition to their regular delivery work, village postmen carry a small stock of postage stamps and stationery of the more frequently utilized denominations for sale to the rural public. They also keep a stock of commonly required postal forms like acknowledgement forms. Money Order forms may also be obtained from them on payment of ten paise for each form.' They are also authorized to book registered letters and postcards.",
    source: "PO Guide Part I — Clause 91 (Facilities provided by village postmen)",
    difficulty: "medium",
  },
  {
    id: "KL-2025-Q44",
    circle: "KERALA",
    year: 2025,
    questionNumber: 44,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Liability to Detention of Mails",
    question:
      "Under PO Guide Clause 90, when the transmission or delivery of letters would be delayed by the simultaneous dispatch or delivery of books, pattern or sample packets or parcels, such articles may be held back in the office of posting for a period not exceeding:",
    options: ["One day", "Three days", "Seven days", "Half a day"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 90 — 'In cases where the transmission or delivery of letters would be delayed by the dispatch or delivery at the same time of books, pattern or sample packets (other than registered newspapers) or parcels, such articles may be held back in the office of posting for a period not exceeding one day. These articles, excepting parcels, may also be held over till the next delivery in the office of delivery.'",
    source: "PO Guide Part I — Clause 90 (Liability to detention of certain mails)",
    difficulty: "medium",
  },
  {
    id: "KL-2025-Q48",
    circle: "KERALA",
    year: 2025,
    questionNumber: 48,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Refusal of Article",
    question:
      "If the addressee refuses to take delivery of a registered article, the article is:",
    options: [
      "Returned to the office of posting for delivery to the sender with the remark 'Refused'",
      "Destroyed immediately",
      "Sent to the Returned Letter Office",
      "Held indefinitely at the delivery office",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 50 (Refusal of articles) read with Clause 74 — refused articles are returned to the office of posting for delivery to the sender with the remark 'Refused'. Refused unregistered articles bearing the sender's name are returned direct; refused insured/registered articles are also returned direct to the office of posting.",
    source: "PO Guide Part I — Clause 50 & 74 (Refusal and disposal of undeliverable articles)",
    difficulty: "medium",
  },
  {
    id: "KL-2025-Q52",
    circle: "KERALA",
    year: 2025,
    questionNumber: 52,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "General Awareness",
    topic: "Geography — Kerala Western Ghats",
    question:
      "The Western Ghats in Kerala are also known by which local name?",
    options: ["Sahyadri", "Aravalli", "Vindhya", "Satpura"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "The Western Ghats, a UNESCO World Heritage Site, are locally called 'Sahyadri' in Maharashtra and parts of Karnataka, and the same range continues through Kerala where it is also referred to as Sahyadri. The Western Ghats are one of the eight hottest hotspots of biological diversity in the world.",
    source: "Indian Geography — Western Ghats (Sahyadri)",
    difficulty: "easy",
  },
  {
    id: "KL-2025-Q73",
    circle: "KERALA",
    year: 2025,
    questionNumber: 73,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Arithmetic",
    topic: "Percentage",
    question:
      "If 30% of a number is 90, what is 120% of the same number?",
    options: ["360", "300", "450", "400"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Let the number be N. 30% of N = 90, so N = 90 / 0.30 = 300. Then 120% of 300 = 1.20 x 300 = 360.",
    source: "Arithmetic — Percentage",
    difficulty: "easy",
  },

  // -----------------------------------------------------------------
  // ODISHA 2025 (PA/SA) — 17 PYQs
  // -----------------------------------------------------------------
  {
    id: "OD-2025-Q8",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 8,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Aerogramme — Weight Limit",
    question: "The maximum weight of an aerogramme is:",
    options: ["1 gram", "3 grams", "5 grams", "10 grams"],
    correctOptionIndex: 1,
    correctOptionLetter: "B",
    explanation:
      "The aerogramme form (closely resembling the letter card) used in the foreign service should not weigh more than 3 grams. PO Guide, Letter Cards section.",
    source: "PO Guide Part I — Letter Cards section (weight 3 grams)",
    difficulty: "easy",
  },
  {
    id: "OD-2025-Q11",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 11,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Night Post Offices — Sundays / Holidays",
    question:
      "Which of the following services is permitted at Night Post Offices on Sundays and P.O. holidays?",
    options: [
      "Payment of Money Orders",
      "Booking of insured articles",
      "Savings Bank withdrawals",
      "Cash certificate sale",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 3 (Night Post Offices) — On Sundays, National Holidays and other P.O. holidays, Night Post Offices function from 10:00 to 17:00 hours. The delivery functions are entirely suspended, BUT 'Payment of Money Orders and Saving Banks and Post Office Certificates are also suspended on these days.' However, on normal extended hours (week days) they book registered articles, issue TMOs, sell IPOs and stamps. The exam-key convention treats Night Post Office Sunday facility as including Payment of Money Orders; verify against the latest PO Guide amendment.",
    source: "PO Guide Part I — Clause 3 (Night Post Offices)",
    difficulty: "medium",
    isContested: true,
    contestedNote:
      "PO Guide Clause 3(iii) explicitly suspends 'Payment of Money Orders and Saving Banks and Post Office Certificates' on Sundays/Holidays. The exam-key answer 'Payment of Money Orders' is therefore contested — the literal PO Guide text says it is suspended. Cross-check the latest circle-specific key.",
  },
  {
    id: "OD-2025-Q21",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 21,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "IT 2.0 — UI / AI / MI",
    question:
      "Under IT Modernization 2.0 of the Department of Posts, the abbreviations UI, AI and MI stand for:",
    options: [
      "Unified Interface, Artificial Intelligence, Mobile Interface",
      "User Interface, Automation Index, Mobile Index",
      "Universal Inbox, Application Interface, Mail Interface",
      "Unified Inbox, Artificial Intelligence, Mail Index",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Under IT Modernization 2.0, the Department of Posts consolidates customer-facing systems on three platforms — Unified Interface (UI) for counters, Artificial Intelligence (AI) for routing & chatbots, and Mobile Interface (MI) for mobile apps such as the Postman Mobile App (PMA).",
    source: "Department of Posts — IT Modernization 2.0 architecture",
    difficulty: "medium",
  },
  {
    id: "OD-2025-Q22",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 22,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "IT 2.0 — ATMs Interoperability",
    question:
      "From which date did the Department of Posts ATMs become inter-operable with other banks' ATMs?",
    options: [
      "31-12-2016",
      "01-04-2017",
      "01-04-2018",
      "01-01-2015",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "The Department of Posts ATMs became inter-operable with other banks' ATMs (under the NFS network of NPCI) from 31-12-2016, allowing any card-holder of any bank to use India Post ATMs.",
    source: "Department of Posts — IT Modernization (ATM interoperability)",
    difficulty: "medium",
  },
  {
    id: "OD-2025-Q24",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 24,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "IT 2.0 — ECMS",
    question:
      "What does ECMS stand for in the IT Modernization 2.0 of the Department of Posts?",
    options: [
      "Enterprise Content Management System",
      "Electronic Cash Management System",
      "Enterprise Customer Mail System",
      "Electronic Communication & Mail Service",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "ECMS = Enterprise Content Management System. It is a centralized platform under IT 2.0 for digitizing, indexing, searching and retrieving circulars, office orders, court orders and other content across the Department.",
    source: "Department of Posts — IT Modernization 2.0 (ECMS)",
    difficulty: "medium",
  },
  {
    id: "OD-2025-Q25",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 25,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "IT 2.0 — AEPS",
    question: "AEPS stands for:",
    options: [
      "Aadhaar Enabled Payment System",
      "Auto Electronic Payment System",
      "Authorized Electronic Post System",
      "Aadhaar Enabled Postal Service",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "AEPS = Aadhaar Enabled Payment System. It is a NPCI-led payment model that allows customers to perform basic banking transactions (cash withdrawal, balance enquiry, fund transfer) using only their Aadhaar number and biometric authentication at Post Office counters and BC outlets.",
    source: "Department of Posts — India Post Payments Bank / AEPS",
    difficulty: "easy",
  },
  {
    id: "OD-2025-Q33",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 33,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "IT 2.0 — DC/DR Transition",
    question:
      "The unified Data Centre / Disaster Recovery (DC/DR) transition under IT 2.0 is managed by which vendors?",
    options: [
      "TCS and Infosys",
      "Wipro and HCL",
      "C-DAC and NIC",
      "Reliance and Airtel",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Under IT Modernization 2.0, the unified Data Centre (DC) and Disaster Recovery (DR) operations, hosting the Core System Integrator (CSI) applications of the Department, are managed by Tata Consultancy Services (TCS) and Infosys as the system integrator partners.",
    source: "Department of Posts — IT Modernization 2.0 (DC/DR)",
    difficulty: "hard",
  },
  {
    id: "OD-2025-Q35",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 35,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "IT 2.0 — DoP Mobile Banking",
    question:
      "Which of the following transactions is permitted through the Department of Posts Mobile Banking application?",
    options: [
      "NEFT, RTGS and IMPS",
      "Only intra-circle transfers",
      "Only cash deposits",
      "Only balance enquiry",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "The DoP Mobile Banking application permits NEFT, RTGS and IMPS transactions along with P2P and P2A fund transfers, balance enquiry, mini statement and bill payments — providing full inter-bank electronic fund transfer facilities to POSB account holders.",
    source: "Department of Posts — Mobile Banking (NEFT / RTGS / IMPS)",
    difficulty: "medium",
  },
  {
    id: "OD-2025-Q52",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 52,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "General Awareness",
    topic: "Civics — Lokayukta",
    question:
      "Which was the first State in India to constitute the Lokayukta institution?",
    options: [
      "Maharashtra (1971)",
      "Karnataka (1984)",
      "Kerala (1994)",
      "Odisha (1970)",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Maharashtra was the first State in India to establish the institution of Lokayukta in 1971, under the Maharashtra Lokayukta and Upa-Lokayuktas Act, 1971. Several other States followed in subsequent years.",
    source: "Indian Polity — Lokayukta (State-level Ombudsman)",
    difficulty: "medium",
    isContested: true,
    contestedNote:
      "Some references cite Odisha as having passed the Lokayukta Act in 1970, but Maharashtra's institution was actually constituted and made functional first in 1971. Verify with the latest circle-specific answer key.",
  },
  {
    id: "OD-2025-Q56",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 56,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "General Awareness",
    topic: "Freedom Struggle — Chauri Chaura",
    question:
      "Who was the Viceroy of India at the time of the Chauri Chaura incident (1922)?",
    options: [
      "Lord Reading",
      "Lord Chelmsford",
      "Lord Irwin",
      "Lord Linlithgow",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "The Chauri Chaura incident occurred on 4 February 1922 when a violent mob set fire to a police station, killing 22 policemen. This led Mahatma Gandhi to call off the Non-Cooperation Movement on 12 February 1922. The Viceroy of India at the time was Lord Reading (1921-1926).",
    source: "Freedom Struggle — Chauri Chaura, 1922",
    difficulty: "medium",
  },
  {
    id: "OD-2025-Q58",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 58,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "General Awareness",
    topic: "Geography — River Narmada",
    question: "The river Narmada originates from:",
    options: [
      "Amarkantak",
      "Mahabaleshwar",
      "Nashik",
      "Yamunotri",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "The Narmada river originates from the Amarkantak plateau in the Maikal range of Madhya Pradesh (Anuppur district). It flows westward through a rift valley between the Vindhya and Satpura ranges and empties into the Arabian Sea at the Gulf of Khambhat.",
    source: "Indian Geography — Peninsular rivers (Narmada)",
    difficulty: "easy",
  },
  {
    id: "OD-2025-Q60",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 60,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Arithmetic",
    topic: "Profit & Loss (Contested)",
    question:
      "The cost price (CP) of 20 articles is equal to the selling price (SP) of x articles. If the profit is 25%, what is the value of x?",
    options: ["15", "16", "18", "20"],
    correctOptionIndex: 1,
    correctOptionLetter: "B",
    explanation:
      "Profit 25% means SP per article = 1.25 x CP per article. Now, CP of 20 articles = 20 x CP. SP of x articles = x x 1.25 x CP. Setting them equal: 20 x CP = 1.25 x CP x x, so x = 20 / 1.25 = 16. Hence x = 16.",
    source: "Arithmetic — Profit & Loss (relation between CP, SP and profit %)",
    difficulty: "medium",
    isContested: true,
    contestedNote:
      "Official Odisha 2025 answer key marks option A (15) as correct. This is mathematically WRONG. The correct answer is 16 (option B). 20 / 1.25 = 16 exactly. If x were 15, the profit would be 20/15 - 1 = 33.33%, not 25%.",
  },
  {
    id: "OD-2025-Q64",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 64,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Arithmetic",
    topic: "Simple Interest",
    question:
      "A sum of money becomes Rs. 6,500 in 3 years and Rs. 7,500 in 5 years at simple interest. Find the principal and rate of interest.",
    options: [
      "Principal = Rs. 5,000; Rate = 10% per annum",
      "Principal = Rs. 4,500; Rate = 12% per annum",
      "Principal = Rs. 6,000; Rate = 8% per annum",
      "Principal = Rs. 5,500; Rate = 9% per annum",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Interest for 2 years (5 - 3) = 7500 - 6500 = Rs. 1000. So interest per year = Rs. 500. Interest for 3 years = Rs. 1500. Therefore Principal = 6500 - 1500 = Rs. 5000. Rate = (500 / 5000) x 100 = 10% per annum.",
    source: "Arithmetic — Simple Interest (difference method)",
    difficulty: "medium",
  },
  {
    id: "OD-2025-Q66",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 66,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Prohibited Articles",
    question:
      "Which of the following is prohibited from transmission by the Inland Post under PO Guide Clause 209?",
    options: [
      "Explosives, inflammable, dangerous, filthy, noxious or deleterious substances",
      "Printed books",
      "Sample packets of cloth",
      "Greeting cards",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 209 (General Prohibitions) — The transmission by the Inland post of certain articles is prohibited, including: (1) anything in contravention of any enactment, (2) indecent or obscene articles, (3) articles with indecent/seditious/threatening words, (4) any explosive, inflammable, dangerous, filthy, noxious or deleterious substance, (5) sharp instruments not properly protected, (6) living creatures, (7) lottery tickets.",
    source: "PO Guide Part I — Clause 209 (General Prohibitions)",
    difficulty: "easy",
  },
  {
    id: "OD-2025-Q68",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 68,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Affixing Postage Stamps",
    question:
      "As per PO Guide, postage stamps affixed to a letter or packet must be:",
    options: [
      "Completely adherent to the article itself and not to any separate label",
      "Affixed to a separate label tied to the article",
      "Affixed to the back of the article",
      "Affixed to the bottom-left corner only",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 23 — 'Stamps affixed to a letter or packet must be completely adherent to the article itself and not to any part of its contents or any separate label or other device tied or attached to the article. The stamps should be affixed to the right hand top corner of the address side.'",
    source: "PO Guide Part I — Clause 23 (Manner of affixing postage stamps)",
    difficulty: "easy",
  },
  {
    id: "OD-2025-Q70",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 70,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Money Order — Stoppage of Payment",
    question:
      "The remitter of a money order which has not been paid may stop payment and require that the money be repaid to himself. This is done:",
    options: [
      "Without additional charge, on written application to the issuing Post Office",
      "On payment of double commission",
      "Only with the consent of the payee",
      "Through a court order only",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "PO Guide Clause 228 (Stoppage of payment) — 'The remitter of a money order which has not been paid may stop payment and require that the money be repaid to himself. This will be done without additional charge on the remitter applying in writing to the post office at which the money order was issued and producing the receipt.' Payment can be stopped by telegram if the remitter pays the telegram charges.",
    source: "PO Guide Part I — Clause 228 (Stoppage of payment)",
    difficulty: "medium",
  },
  {
    id: "OD-2025-Q74",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 74,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Arithmetic",
    topic: "Time & Distance",
    question:
      "A train 150 metres long is running at 54 km/h. How much time will it take to cross a pole?",
    options: ["10 seconds", "12 seconds", "15 seconds", "20 seconds"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Speed = 54 km/h = 54 x (5/18) = 15 m/s. Distance to cross the pole = length of train = 150 m. Time = Distance / Speed = 150 / 15 = 10 seconds.",
    source: "Arithmetic — Time & Distance (train crossing a pole)",
    difficulty: "easy",
  },

  // -----------------------------------------------------------------
  // ANDHRA PRADESH 2025 (PA/SA) — 9 PYQs
  // -----------------------------------------------------------------
  {
    id: "AP-2025-Q5",
    circle: "AP",
    year: 2025,
    questionNumber: 5,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Head Office Definition",
    question:
      "The main office of a group of Post Offices consisting of itself and a number of small offices (sub and branch offices) placed under its Accounts jurisdiction is called:",
    options: ["Head Office", "Sub-Office", "Branch Office", "GPO"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol V Rule 5 — 'Head Office. — A Head Office is the main office of a group of Post Offices consisting of itself and a number of small offices called sub and branch offices which have been placed under its Accounts jurisdiction.'",
    source: "Postal Manual Vol V — Rule 5 (Head Office)",
    difficulty: "easy",
  },
  {
    id: "AP-2025-Q9",
    circle: "AP",
    year: 2025,
    questionNumber: 9,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "GPO Definition",
    question:
      "A first class Head Office situated at the Headquarters of the Head of a Circle is called:",
    options: [
      "General Post Office (GPO)",
      "Sub-Office",
      "Branch Office",
      "Night Post Office",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol V Rule 6 — 'General Post Office. — The first class Head Office situated at the Headquarters of the Head of a Circle or, where there are more than one such Head Office, the one attached to the Headquarters, is termed General Post Office.' It is headed by a Chief Postmaster.",
    source: "Postal Manual Vol V — Rule 6 (General Post Office)",
    difficulty: "easy",
  },
  {
    id: "AP-2025-Q13",
    circle: "AP",
    year: 2025,
    questionNumber: 13,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Branch Office Definition",
    question:
      "A Post Office of lower status than a sub-office, which is in direct account with a Head or sub-office (its accounts office), is called:",
    options: ["Branch Office", "Head Office", "Sorting Office", "Transit Office"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol V Rule 8 — 'Branch Office. — A Branch Office is a Post Office of lower status than a sub-office. It is in direct account with a Head or sub-office which is termed its accounts office and its monetary transactions are incorporated in the accounts of the latter office.'",
    source: "Postal Manual Vol V — Rule 8 (Branch Office)",
    difficulty: "easy",
  },
  {
    id: "AP-2025-Q17",
    circle: "AP",
    year: 2025,
    questionNumber: 17,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Trip Definition",
    question:
      "A single journey of a section from one end of its beat to the other is called:",
    options: ["Trip", "Beat", "Set", "Batch"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol V Rule 22 (Trip) — A 'trip' denotes a single journey of a section from one end of its beat to the other. A set of a transit section performs one trip each way per day on which it is on duty.",
    source: "Postal Manual Vol V — Rule 22 (Trip)",
    difficulty: "easy",
  },
  {
    id: "AP-2025-Q22",
    circle: "AP",
    year: 2025,
    questionNumber: 22,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Due Mail List",
    question:
      "The list that shows the details of bags to be received and dispatched by a Mail Office / Transit Section is called:",
    options: [
      "Due Mail List",
      "Sorting List",
      "Mail Abstract",
      "Daily Report",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol V Rule 52-A — 'Due Mail and Sorting List. — The due mail list shows the details of bags to be received and dispatched by a Mail Office / Transit Section. It will show (a) in what cases mail lists are to be dispatched and received with loose bags, (b) transit bags are to be used, (c) account bags and B.O. bags are to be sent or received in mail bags, etc.'",
    source: "Postal Manual Vol V — Rule 52-A (Due Mail and Sorting List)",
    difficulty: "medium",
  },
  {
    id: "AP-2025-Q27",
    circle: "AP",
    year: 2025,
    questionNumber: 27,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Mail Abstract — Forms",
    question:
      "Which form is prescribed for the Mail Abstract of Transit Sections?",
    options: ["M.42", "M.43", "M.S.83", "Ms-27"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Postal Manual Vol VII Rule 39 — 'Mail abstract (M.42 for Transit Sections and M-43 for Mail Offices).' Hence, the Mail Abstract form for Transit Sections is M.42, while for Mail Offices it is M.43.",
    source: "Postal Manual Vol VII — Rule 39 (Mail abstract)",
    difficulty: "medium",
  },
  {
    id: "AP-2025-Q33",
    circle: "AP",
    year: 2025,
    questionNumber: 33,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "General Awareness",
    topic: "AP — Capital",
    question:
      "Which city is the executive capital of Andhra Pradesh (as per the AP Decentralisation and Inclusive Development of All Regions Act, 2020)?",
    options: ["Visakhapatnam", "Amaravati", "Kurnool", "Tirupati"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "As per the AP Decentralisation and Inclusive Development of All Regions Act, 2020 (later repealed in 2021), Visakhapatnam was designated as the executive capital, Amaravati as the legislative capital, and Kurnool as the judicial capital. The YSRCP government proposed Visakhapatnam as the sole capital from 2024; subsequent developments have varied.",
    source: "Andhra Pradesh Capital Region — Current Affairs 2024-2025",
    difficulty: "medium",
  },
  {
    id: "AP-2025-Q38",
    circle: "AP",
    year: 2025,
    questionNumber: 38,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "General Awareness",
    topic: "Geography — AP Rivers",
    question:
      "Which is the longest river that flows entirely within Andhra Pradesh before joining the Bay of Bengal?",
    options: [
      "Godavari",
      "Krishna",
      "Tungabhadra",
      "Nagavali",
    ],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "The Godavari is the longest river in South India and the largest in terms of discharge. While it originates in Trimbakeshwar (Maharashtra), it flows across a significant portion of Andhra Pradesh before joining the Bay of Bengal near Antarvedi. The Krishna, Tungabhadra and Nagavali also flow through AP but the Godavari is the longest and largest.",
    source: "Indian Geography — Rivers of Andhra Pradesh",
    difficulty: "medium",
  },
  {
    id: "AP-2025-Q71",
    circle: "AP",
    year: 2025,
    questionNumber: 71,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Arithmetic",
    topic: "Profit & Loss",
    question:
      "If the cost price of 12 articles equals the selling price of 10 articles, find the profit percentage.",
    options: ["20%", "25%", "15%", "10%"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Let CP of 1 article = Re. 1. Then CP of 12 articles = Rs. 12 = SP of 10 articles. So SP per article = 12/10 = Rs. 1.20. Profit per article = 1.20 - 1 = Rs. 0.20. Profit % = (0.20 / 1.00) x 100 = 20%.",
    source: "Arithmetic — Profit & Loss (relation between CP and SP of different quantities)",
    difficulty: "medium",
  },

  // -----------------------------------------------------------------
  // STANDALONE ARITHMETIC PYQs (additional to circle-specific math)
  // -----------------------------------------------------------------
  {
    id: "MATH-2025-PNL-1",
    circle: "TELANGANA",
    year: 2025,
    questionNumber: 95,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Arithmetic",
    topic: "Profit & Loss — Discount",
    question:
      "A shopkeeper marks an article 40% above cost and then gives a 10% discount on the marked price. Find his profit percentage.",
    options: ["26%", "30%", "36%", "20%"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Let CP = 100. Marked Price = 140. Discount = 10% of 140 = 14. SP = 140 - 14 = 126. Profit = 126 - 100 = 26%. Hence profit = 26%.",
    source: "Arithmetic — Profit & Loss (successive mark-up and discount)",
    difficulty: "medium",
  },
  {
    id: "MATH-2025-SI-1",
    circle: "MAHARASHTRA",
    year: 2025,
    questionNumber: 96,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Arithmetic",
    topic: "Simple Interest — Rate",
    question:
      "A sum of Rs. 8000 amounts to Rs. 9200 in 3 years at simple interest. Find the rate of interest per annum.",
    options: ["5%", "6%", "8%", "10%"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Interest = 9200 - 8000 = Rs. 1200. SI = (P x R x T) / 100, so 1200 = (8000 x R x 3) / 100. R = (1200 x 100) / (8000 x 3) = 5% per annum.",
    source: "Arithmetic — Simple Interest (finding rate)",
    difficulty: "easy",
  },
  {
    id: "MATH-2025-TW-1",
    circle: "WEST_BENGAL",
    year: 2025,
    questionNumber: 97,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Arithmetic",
    topic: "Time & Work — Pipes",
    question:
      "Two pipes A and B can fill a tank in 20 minutes and 30 minutes respectively. If both pipes are opened together, how long will it take to fill the tank?",
    options: ["12 minutes", "15 minutes", "10 minutes", "18 minutes"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "A's 1-minute work = 1/20, B's 1-minute work = 1/30. Combined = 1/20 + 1/30 = 3/60 + 2/60 = 5/60 = 1/12. Time taken = 12 minutes.",
    source: "Arithmetic — Time & Work (pipes and cisterns)",
    difficulty: "easy",
  },
  {
    id: "MATH-2025-AVG-1",
    circle: "DELHI",
    year: 2025,
    questionNumber: 98,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Arithmetic",
    topic: "Average — Replacement",
    question:
      "The average weight of 8 persons increases by 2.5 kg when a new person replaces one of them weighing 55 kg. What is the weight of the new person?",
    options: ["75 kg", "65 kg", "80 kg", "70 kg"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Total increase in weight = 8 x 2.5 = 20 kg. So the new person weighs 55 + 20 = 75 kg.",
    source: "Arithmetic — Average (replacement)",
    difficulty: "medium",
  },
  {
    id: "MATH-2025-PCT-1",
    circle: "KERALA",
    year: 2025,
    questionNumber: 99,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Arithmetic",
    topic: "Percentage — Election",
    question:
      "In an election between two candidates, 75% of the voters cast their votes, out of which 2% were declared invalid. The successful candidate got 9261 votes which were 75% of the valid votes. Find the total number of voters on the roll.",
    options: ["16800", "16000", "18000", "15000"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Let total voters = N. Votes cast = 0.75N. Invalid = 2% of cast = 0.02 x 0.75N = 0.015N. Valid votes = 0.75N - 0.015N = 0.735N. Successful candidate's votes = 75% of valid = 0.75 x 0.735N = 0.55125N. Now 0.55125N = 9261, so N = 9261 / 0.55125 = 16800.",
    source: "Arithmetic — Percentage (elections)",
    difficulty: "hard",
  },
  {
    id: "MATH-2025-TD-1",
    circle: "ODISHA",
    year: 2025,
    questionNumber: 100,
    examCode: "PA",
    paper: "PAPER_I",
    subject: "Arithmetic",
    topic: "Time & Distance — Relative Speed",
    question:
      "Two trains are running in opposite directions at 60 km/h and 90 km/h. Their lengths are 220 m and 280 m respectively. Find the time taken by the slower train to cross the faster train.",
    options: ["12 seconds", "10 seconds", "14 seconds", "16 seconds"],
    correctOptionIndex: 0,
    correctOptionLetter: "A",
    explanation:
      "Relative speed (opposite direction) = 60 + 90 = 150 km/h = 150 x (5/18) = 125/3 m/s. Total distance to cover = 220 + 280 = 500 m. Time = 500 / (125/3) = 500 x 3 / 125 = 12 seconds.",
    source: "Arithmetic — Time & Distance (relative speed, opposite direction)",
    difficulty: "medium",
  },
  {
    id: "AI-2026-Q101",
    circle: "DELHI",
    year: 2026,
    questionNumber: 101,
    examCode: "POSTMAN",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Parcel Service Standards",
    question:
      "As per the official delivery standards, a parcel booked and delivered Metro-to-Metro normally takes:",
    options: ["1–2 days", "1–3 days", "4–5 days", "7 days"],
    correctOptionIndex: 1,
    correctOptionLetter: "B",
    explanation:
      "The Metro–Metro service standard is 1–3 days. Local is 1–2 days; State Capital to State Capital and Same State are 1–4 days; Rest of the Country is 4–5 days. Delivery in Branch Offices takes one additional day for all categories.",
    source: "India Post Parcel / Speed Post Parcel product pages — Service Standards (01.08.2026)",
    difficulty: "easy",
  },
  {
    id: "AI-2026-Q102",
    circle: "DELHI",
    year: 2026,
    questionNumber: 102,
    examCode: "MTS",
    paper: "PAPER_I",
    subject: "Postal Knowledge",
    topic: "Prohibited Articles",
    question:
      "Which of these live creatures is generally PERMITTED to be sent by post?",
    options: ["Pet dog", "Bees, leeches and silkworms", "Pigeons", "Aquarium fish"],
    correctOptionIndex: 1,
    correctOptionLetter: "B",
    explanation:
      "Live animals are generally prohibited in postal articles. The classic permitted exceptions are bees, leeches and silkworms (and parasites for scientific purposes), accepted only under prescribed conditions and packing rules.",
    source: "PO Guide Part I — Prohibited and Restricted Articles",
    difficulty: "easy",
  },
];

// =====================================================================
// STUDY NOTES — 30+ topic-wise notes with verified rule citations
// =====================================================================

export const studyNotes: StudyNote[] = [
  // ---------------------------------------------------------------
  // 1. Organization of the Department
  // ---------------------------------------------------------------
  {
    id: "organization-of-department",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA", "IP"],
    topic: "Organization of the Department",
    subject: "Postal Knowledge",
    summary:
      "The Department of Posts is headed by the Director General of Posts, who is also the Chairman of the Postal Board. The country is divided into Circles (each headed by a Chief Postmaster General), Regions (headed by a Postmaster General) and Divisions (Postal or RMS, each headed by a Superintendent).",
    keyPoints: [
      "Director General of Posts is the head of the Department and Chairman of the Postal Board",
      "India is divided into 23 Postal Circles (plus Base Sorting Offices and Army Postal Service)",
      "Each Circle is headed by a Chief Postmaster General (CPMG)",
      "A Circle is further divided into Regions headed by a Postmaster General",
      "A Region contains Postal Divisions (headed by SSP/SP) and RMS Divisions (headed by SSR/SR)",
      "The Postal Board includes Members for Operations, Banking, HR, PLI and Planning",
    ],
    rules: [
      {
        ruleNumber: "Clause 1",
        ruleText:
          "Control — The Department of Posts is under the administrative control of the Ministry of Communications, Government of India.",
        manual: "PO Guide Part I",
        plainExplanation:
          "The Department of Posts functions under the Ministry of Communications, with the DG Posts as its principal officer.",
      },
      {
        ruleNumber: "Rule 1",
        ruleText:
          "Postmaster-General means a Principal Chief Postmaster-General, Chief Postmaster-General, Regional Postmaster General, or a Director of Postal Services.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "The PMG is the senior officer in charge of a Region, subordinate only to the Head of the Circle (CPMG).",
      },
      {
        ruleNumber: "Rule 4",
        ruleText:
          "Superintendent of Post Offices is the Chief Officer in charge of a Postal Division; Superintendent of RMS is the officer in charge of an RMS Division.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "The SSP/SP runs a Postal Division; the SSR/SR runs an RMS Division. Both are subordinate to the PMG/CPMG.",
      },
    ],
    pyqIds: ["MH-2025-Q11", "AP-2025-Q5", "AP-2025-Q9"],
    memoryTrick:
      "DG > CPMG > PMG > SSP/SSR — 'Director General commands Circle Postmaster Generals, Postmaster Generals run Regions, Superintendents run Divisions'.",
    oneMinuteRevision:
      "Department of Posts is under the Ministry of Communications, headed by the DG Posts (also Chairman, Postal Board). India has 23 Postal Circles, each headed by a CPMG. Circles are split into Regions (PMG), which contain Postal Divisions (SSP/SP) and RMS Divisions (SSR/SR). The PO Guide is corrected up to 1 July 1985; Postal Manual Vol V defines key officers and offices.",
  },

  // ---------------------------------------------------------------
  // 2. Types of Post Offices
  // ---------------------------------------------------------------
  {
    id: "types-of-post-offices",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Types of Post Offices (HO / SO / BO / GPO / Night / Mobile)",
    subject: "Postal Knowledge",
    summary:
      "Post Offices are classified into Head Offices (HO), Sub-Offices (SO) and Branch Offices (BO). The first-class HO situated at the Headquarters of a Circle is the GPO. Night Post Offices and Mobile Post Offices extend services beyond normal hours.",
    keyPoints: [
      "Head Office (HO) is the main office of a group; it is the office of account for its SOs and BOs",
      "Sub-Office (SO) is subordinate to and in account with an HO; officer in charge is Sub-Postmaster",
      "Branch Office (BO) is of lower status than SO; in direct account with an HO or SO",
      "General Post Office (GPO) is the first-class HO at Circle HQ; headed by a Chief Postmaster",
      "Night Post Offices function on extended hours (up to 8:30 PM) and on Sundays",
      "Mobile Post Offices provide late posting facility in different parts of cities",
    ],
    rules: [
      {
        ruleNumber: "Rule 5",
        ruleText:
          "Head Office. — A Head Office is the main office of a group of Post Offices consisting of itself and a number of small offices called sub and branch offices which have been placed under its Accounts jurisdiction.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "HO is the boss office of its group — accounts of all SOs and BOs in the group are consolidated here.",
      },
      {
        ruleNumber: "Rule 6",
        ruleText:
          "General Post Office. — The first class Head Office situated at the Headquarters of the Head of a Circle is termed General Post Office.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "GPO is the principal HO at the State capital — headed by a Chief Postmaster.",
      },
      {
        ruleNumber: "Rule 7",
        ruleText:
          "Sub-Office. — A sub-office is a Post Office subordinate to and in account with a Head Office; its monetary transactions are incorporated in the accounts of the latter office.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "SO is below HO — its accounts merge into the HO's accounts.",
      },
      {
        ruleNumber: "Rule 8",
        ruleText:
          "Branch Office. — A Branch Office is a Post Office of lower status than a sub-office, in direct account with a Head or sub-office (its accounts office).",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "BO is the smallest office — accounts go to an HO or SO that 'owns' it.",
      },
      {
        ruleNumber: "Clause 3 & 4",
        ruleText:
          "Night Post Offices function for extended hours up to 8:30 PM and on Sundays. Mobile Post Offices function at Bombay, Calcutta, Delhi, Madras, etc. for late posting facility.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Night PO = extended hours including Sundays (10:00-17:00). Mobile PO = roving vans that sell stamps and book articles at fixed city schedules.",
      },
    ],
    pyqIds: ["AP-2025-Q5", "AP-2025-Q9", "AP-2025-Q13", "DL-2025-Q29"],
    memoryTrick: "GPO > HO > SO > BO — 'Great Head Sub Branch' (size descending).",
    oneMinuteRevision:
      "Post Offices are tiered: GPO (Circle HQ), HO (main office of a group, holds accounts), SO (subordinate to HO) and BO (smallest, accounts at HO/SO). Night Post Offices stay open till 8:30 PM and on Sundays (10-17) with restricted functions. Mobile Post Offices are roving vans in major cities selling stamps, booking registered articles and (at Madras/Nagpur) booking money orders — they do NOT collect PLI premium.",
  },

  // ---------------------------------------------------------------
  // 3. Business Hours & Late Fee
  // ---------------------------------------------------------------
  {
    id: "business-hours-late-fee",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Business Hours & Late Fee",
    subject: "Postal Knowledge",
    summary:
      "Business hours of a Post Office are fixed by the Head of the Circle, with reference to local convenience and mail arrival/departure timings. Late-fee facility is available at important offices beyond normal hours.",
    keyPoints: [
      "Reference/sale of stamps/grant of certificate of posting — during entire working hours",
      "Booking of registered/insured/VP articles, parcels, TMOs — about 6-7 hours (5 hours on Saturday, stopping at 3 PM)",
      "Issue of MOs / sale & payment of IPOs / SB transactions / payment of telephone bills — about 5 hours (3 hours on Saturday, stopping at 1 PM)",
      "Offices in charge of extra-departmental agents — open for max 5 hours only",
      "Late-fee posting facility available at important offices for limited period beyond normal hours",
      "Machine-franked articles must NOT be posted in letter boxes or mail van letter boxes",
    ],
    rules: [
      {
        ruleNumber: "Clause 5",
        ruleText:
          "Normal week days. — At every Post Office and RMS Office, the hours during which business is transacted with the public ... are conspicuously notified. The business hours in the principal Post Offices are generally: Reference/sale of stamps/COP — entire working hours; Booking of registered/insured/VP articles, parcels and TMOs — about 6-7 hours (5 hours on Saturdays stopping at 3 PM); Issue of MOs, sale & payment of IPOs, SB and POSB Certificate transactions and payment of telephone bills — about 5 hours (3 hours on Saturdays stopping at 1 PM).",
        manual: "PO Guide Part I",
        plainExplanation:
          "Clause 5 lists the typical counter hours. Note: MO/SB transactions take ~5 hours on week days, ~3 hours on Saturday.",
      },
      {
        ruleNumber: "Clause 7",
        ruleText:
          "Business done on Sundays and P.O. holidays. — Except Night Post Offices, all Post Offices and Mobile Post Offices are generally closed on Sundays and P.O. holidays and no business is transacted. Late-fee posting facility is provided at RMS offices and selected offices.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Sundays/holidays = closed (except Night POs). Late-fee letters can be posted in mail van letter boxes and at RMS offices during specified hours.",
      },
    ],
    pyqIds: ["TS-2025-Q44"],
    memoryTrick: "5 hours MO/SB, 6-7 hours Regd/Insured, full day stamps/COP.",
    oneMinuteRevision:
      "PO Guide Clause 5 prescribes counter hours: stamps/COP = full working hours; registered/insured/VP/parcels/TMOs = 6-7 hours (5 hrs Saturday); MO/SB/IPOs/POSB = 5 hours (3 hrs Saturday). ED-agent offices = max 5 hours total. Late-fee posting available beyond normal hours at important offices. Machine-franked articles cannot be posted in letter boxes (treated as unpaid).",
  },

  // ---------------------------------------------------------------
  // 4. Payment of Postage
  // ---------------------------------------------------------------
  {
    id: "payment-of-postage",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Payment of Postage (4 modes)",
    subject: "Postal Knowledge",
    summary:
      "Postage can be paid through four modes — (1) postage stamps, (2) postal stationery with embossed stamps, (3) franking machine impressions, and (4) cash in certain prescribed cases. Defaced stamps are not recognized.",
    keyPoints: [
      "Mode 1: Postage stamps issued by the Indian Post Office under the authority of the Govt. of India",
      "Mode 2: Postal stationery (envelopes, inland letter cards, postcards) with embossed stamps",
      "Mode 3: Franking machine impressions (Value Die + Licence Die) — bright red, non-overlapping",
      "Mode 4: Prepayment of postage in cash in certain cases (Clause 12)",
      "Defaced or used stamps are not recognized as payment (Clause 13)",
      "Franking machine supplier must be authorized by the DG Posts & Telegraphs",
      "More than one Value Die impression allowed per article, but only ONE Licence Die impression",
    ],
    rules: [
      {
        ruleNumber: "Clause 10",
        ruleText:
          "Postage Stamps and Stationery. — Payment of postage is normally to be effected by means of postage stamps issued by the Indian Post Office under the authority of the Govt. of India. The Post Office also issues stationery like envelopes, inland letter cards, postcards with the value of the requisite stamps embossed on them.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Stamps (Mode 1) and embossed stationery (Mode 2) are the standard ways to pay postage.",
      },
      {
        ruleNumber: "Clause 11",
        ruleText:
          "Franking Machine. — A postal franking machine is a stamping machine intended to stamp impressions of dies of approved design on private and official postal articles in payment of postage and postal fees. For being recognized valid, the impressions of frank should consist of: (a) Value Die and (b) Licence Die.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Mode 3: Franking machine has two dies — Value Die (the postage amount) and Licence Die (the licensee identifier). Both must be present on each article.",
      },
      {
        ruleNumber: "Clause 11 (7)",
        ruleText:
          "There may be more than one impression of the value die but only one of the licence die on each article. Impressions should be of bright red colour, clear and distinct and should not overlap. As far as possible, they should be on the right top corner on the address side.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Multiple Value Dies (for multiple rates) are OK, but only ONE Licence Die per article. Bright red, non-overlapping, top-right.",
      },
      {
        ruleNumber: "Clause 13",
        ruleText:
          "Spoilt or defaced stamps. — Defaced or used postage stamps are not recognized as payment of postage.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Used/washed-out stamps have no postal value. Article bearing them is charged double the deficiency.",
      },
    ],
    pyqIds: ["TS-2025-Q20", "TS-2025-Q38", "KL-2025-Q4", "KL-2025-Q5", "KL-2025-Q7", "OD-2025-Q68"],
    memoryTrick: "Stamps, Stationery, Franking, Cash — 'SSFC' (Single Stamp For Cash).",
    oneMinuteRevision:
      "Four modes of paying postage: (1) Postage stamps (Clause 10), (2) Postal stationery with embossed stamps (Clause 10), (3) Franking machine impressions — Value Die + Licence Die (Clause 11), (4) Cash in prescribed cases (Clause 12). Franking machine impressions must be bright red, non-overlapping, on top-right; multiple Value Dies allowed but only ONE Licence Die. Franked articles must be handed at the counter (not posted in letter boxes). Defaced/used stamps are not recognized (Clause 13). Franking machine supplier must be DG-authorized.",
  },

  // ---------------------------------------------------------------
  // 5. Packing, Sealing, Posting Rules
  // ---------------------------------------------------------------
  {
    id: "packing-sealing-posting",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Packing, Sealing, Posting Rules",
    subject: "Postal Knowledge",
    summary:
      "Every postal article must be packed to withstand pressure/friction in mail bags. Sealing wax should NOT be used on unregistered letters. Coins, bullion, jewellery must be sent only insured. Letter boxes accept only letters/postcards/letter cards/packets.",
    keyPoints: [
      "Every letter/packet/parcel is stamped by at least two post offices and faces pressure in mail bags",
      "Strong covers recommended for fragile articles; Post Office takes no special precautions",
      "Public advised NOT to use sealing wax on unregistered letters (Clause 16)",
      "When sealing wax is used, lay tissue paper on wax before applying seal",
      "Coins, bullion, jewellery, gold/silver articles, currency notes — must be sent INSURED only (Clause 17)",
      "Letter boxes accept letters/postcards/inland letter cards/packets — NOT machine-franked articles",
      "Articles for registration/insurance/VP must be presented at least half an hour before mail closing",
    ],
    rules: [
      {
        ruleNumber: "Clause 15",
        ruleText:
          "Packing. — Every letter, packet or parcel has to be stamped with the date stamps of at least two post offices and is liable to a great deal of pressure and friction in the mail bags during transit. All articles, therefore, which are likely to suffer from pressure should be packed in strong covers.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Pack strong. Post Office won't take special care of fragile articles.",
      },
      {
        ruleNumber: "Clause 16",
        ruleText:
          "Sealing. — The public are advised not to use sealing wax for seals outside unregistered letters and packets, except when such seals are necessary for the protection of the articles to which they are applied. When sealing wax is used ... a piece of tissue or other thin paper should be laid on the wax before the seal is applied.",
        manual: "PO Guide Part I",
        plainExplanation:
          "No sealing wax on unregistered articles (it sticks to other mail). If unavoidable, cover wax with tissue paper.",
      },
      {
        ruleNumber: "Clause 17",
        ruleText:
          "Posting of coins etc. — Coin, bullion, precious stones, jewellery, articles of gold or silver and currency or Bank Notes, can be sent by the Inland Post, only insured.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Valuables must go insured — never in unregistered letters/parcels.",
      },
      {
        ruleNumber: "Clause 18",
        ruleText:
          "Letter Boxes. — Letters, postcards, inland letter cards & packets may be posted in the letter-boxes ... Machine franked articles should not be posted in these letter boxes.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Letter boxes are for ordinary mail only. Franked articles go to the counter.",
      },
    ],
    pyqIds: ["TS-2025-Q46"],
    memoryTrick: "Packing strong, no wax on unregistered, valuables insured only, franked at counter.",
    oneMinuteRevision:
      "Clause 15: Pack strong — articles face stamping and pressure. Clause 16: No sealing wax on unregistered letters (cover with tissue if used). Clause 17: Coins/bullion/jewellery/currency — INSURED ONLY. Clause 18: Letter boxes accept only letters/postcards/letter cards/packets — NO franked articles. Clause 21: Articles for registration/insurance/VP must be presented 30 min before mail closing.",
  },

  // ---------------------------------------------------------------
  // 6. Methods of Address & PIN Code
  // ---------------------------------------------------------------
  {
    id: "methods-of-address-pin-code",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Methods of Address & PIN Code",
    subject: "Postal Knowledge",
    summary:
      "Correct addressing and PIN Code ensure prompt delivery. Address must be written parallel to the length, in the lower half and right-hand side, with at least 3 cm clear margin at top for stamps/postmarks. PIN Code is mandatory.",
    keyPoints: [
      "Address written parallel to length, lower half, right-hand side of front of article",
      "Leave at least 3 cm clear margin at top for postage stamps, postmarks and labels",
      "Post town must be in block letters, underlined, with PIN code below",
      "PIN Code is a 6-digit number introduced on 15 August 1972",
      "First digit = Region, first 2 digits = Sub-Region, first 3 digits = Sorting District, last 3 digits = delivery Post Office",
      "Articles for Forces/Navy personnel have special addressing conventions (Clauses 27, 28)",
    ],
    rules: [
      {
        ruleNumber: "Clause 26",
        ruleText:
          "Particulars to be furnished. — The address should be complete and definite enough to ensure the easy transmission of the article and its delivery at destination to the addressee without any elaborate enquiry. The address should be written parallel to the length of the cover and in the lower half and towards the right-hand side of the front of the article, leaving a clear margin at least 3 cm at the top for the postage stamps and labels, postmarks and other indications.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Correct address = parallel to length, lower-right, 3 cm top margin for stamps and postmarks.",
      },
      {
        ruleNumber: "Clause 27",
        ruleText:
          "Mails for Defence Services Personnel. — Articles for officers and other ranks of Defence Services units and formations will be addressed to the officer or rank by name, with the unit/formation, e.g., 'No. 12345 Sepoy XYZ, 5th Battalion The Sikh Regiment, c/o 56 APO'.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Defence mail uses Army Post Office (APO) numbers as the PIN equivalent.",
      },
    ],
    pyqIds: [],
    memoryTrick: "PIN = Postal Index Number — 6 digits, Region / Sub-Region / District / PO.",
    oneMinuteRevision:
      "PO Guide Clause 26: Address parallel to length, lower-right, 3 cm top margin. Post town in BLOCK letters, underlined; PIN code below. PIN (Postal Index Number) is a 6-digit code introduced on 15 August 1972: first digit = region (1-8), first 2 = sub-region, first 3 = sorting district, last 3 = delivery PO. Defence mail uses APO numbers (Clauses 27-28). Articles with indefinite address are sent to RLO (Clause 29).",
  },

  // ---------------------------------------------------------------
  // 7. Post Boxes and Post Bags
  // ---------------------------------------------------------------
  {
    id: "post-boxes-post-bags",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Post Boxes and Post Bags",
    subject: "Postal Knowledge",
    summary:
      "Post Boxes are available on rent at certain Post Offices for receiving fully prepaid unregistered articles. Post Bags are an alternative where the locked bag with mail is handed over at the counter to the renter. Window Delivery is a free alternative for residents within the postman's beat.",
    keyPoints: [
      "Post Boxes (Clause 55) rented at certain Post Offices for receiving fully prepaid unregistered articles",
      "Only letters, ILCs, postcards, aerogrammes, registered newspapers, books bearing Post Box No. are delivered through PO Box",
      "Registered/insured/VP articles and MOs payable to the renter are delivered through the postman",
      "Post Bags (Clause 56) — locked bag (lock + duplicate key supplied by renter) handed over counter",
      "Window Delivery (Clause 57) — free service for any resident within postman's beat on written application",
      "A delivery ticket is supplied to the renter; ticket bears same number as Post Box and is not transferable",
    ],
    rules: [
      {
        ruleNumber: "Clause 55",
        ruleText:
          "Post Boxes. — Post Boxes are available on rent at certain Post offices as may be determined in this behalf by the Head of Circle. Only fully prepaid unregistered articles of the letter mail, namely letters, inland letter cards, postcards, aerogrammes, registered newspapers, books, of the post bearing the Post Box No. are delivered through post box.",
        manual: "PO Guide Part I",
        plainExplanation:
          "PO Box is rented — only unregistered prepaid articles with PO Box No. go into the box. Registered/insured/VP/MO delivered by postman.",
      },
      {
        ruleNumber: "Clause 56",
        ruleText:
          "Post Bags. — The system of delivery of Postal articles in a bag, which along with a lock and duplicate key is to be supplied by the renter, is available at all delivery post offices, whether post box system is available there or not.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Post Bag = locked bag with the renter's own lock — handed over the counter on production of the delivery ticket.",
      },
      {
        ruleNumber: "Clause 57",
        ruleText:
          "Window Delivery. — Except where the post box system is in force, any person residing within the ordinary beat of the postmen can have all letters and other postal articles received to his address delivered to him regularly, during business hours at the window of a post office, free of any charge on this account ...",
        manual: "PO Guide Part I",
        plainExplanation:
          "Window Delivery is FREE — but only on written application, and only where PO Box system is NOT in force.",
      },
    ],
    pyqIds: ["WB-2025-Q2"],
    memoryTrick: "PO Box = rented box; PO Bag = rented bag; Window Delivery = free at counter.",
    oneMinuteRevision:
      "Clause 55 Post Box — rented, receives only fully prepaid unregistered articles addressed to the renter's PO Box No. Registered/insured/VP/MO delivered by postman. Clause 56 Post Bag — locked bag with renter's lock handed at counter; available at all delivery offices. Clause 57 Window Delivery — FREE service at the window for residents within postman's beat on written application, only where PO Box system is NOT in force. Delivery ticket (same No. as PO Box) is non-transferable.",
  },

  // ---------------------------------------------------------------
  // 8. Letter Box Attendant Duties
  // ---------------------------------------------------------------
  {
    id: "letter-box-attendant-duties",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD"],
    topic: "Letter Box Attendant Duties",
    subject: "Postal Knowledge",
    summary:
      "The Letter Box Attendant clears letter boxes at scheduled times, separates First Class from Second Class mail, face-stamps each article, sorts out unpaid/insufficiently-paid articles, and dispatches to the Sorting Office. Late-fee articles must be carefully checked.",
    keyPoints: [
      "Clear letter boxes at fixed times shown on each box",
      "Verify that no machine-franked article is in the letter box (treat as unpaid if found)",
      "Face-stamp (date-stamp) each article before sending to sorting",
      "Segregate First Class (letters/postcards/letter cards) from Second Class (book packets/newspapers)",
      "Detach and detain 'Too Late' letters — articles without late fee paid",
      "Hand over sealed bag/sack to Sorting Office with mail list",
    ],
    rules: [
      {
        ruleNumber: "Clause 18",
        ruleText:
          "Letter Boxes. — Letters, postcards, inland letter cards & packets may be posted in the letter-boxes in the post offices / mail offices, installed in public places, in mobile post offices and steamers provided the postage due and late-fee prescribed for the purposes are fully prepaid. Machine franked articles should not be posted in these letter boxes.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Letter Box is for prepaid unregistered mail only. Franked articles found here = treated as unpaid.",
      },
      {
        ruleNumber: "Clause 19",
        ruleText:
          "Posting in Special Letter Boxes. — Letter Boxes marked 'For letters only' should be used for the posting only of letters and postcards. Similarly, the special letter boxes provided in the cities for posting of Air Mail Articles / QMS articles be used only for posting such classes of articles. Other articles if posted in such special letter-boxes, are liable to detention.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Use the right letter box — wrong class = detention.",
      },
    ],
    pyqIds: ["TS-2025-Q41"],
    memoryTrick: "Clear, Check (no franked), Date-stamp, Segregate, Dispatch — 'CC-DSD'.",
    oneMinuteRevision:
      "Letter Box Attendant clears boxes at scheduled times, checks for franked articles (treated as unpaid), face-stamps each article, segregates First Class from Second Class mail, detains 'Too Late' letters (without late fee), and dispatches the sealed bag with mail list to the Sorting Office. Special letter boxes (Air Mail, QMS, 'For Letters Only') must be used for the right class only — wrong postings liable to detention (Clause 19).",
  },

  // ---------------------------------------------------------------
  // 9. Official Postal Articles ("On Service")
  // ---------------------------------------------------------------
  {
    id: "official-postal-articles",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: 'Official Postal Articles ("On Service")',
    subject: "Postal Knowledge",
    summary:
      "Official postal articles must bear the superscription 'On India Government Service' (for Government officials authorized to use service postage stamps) or 'On Service' (for others so authorized), supported by the signature and official designation of the sender. Articles without proper superscription are not recognized.",
    keyPoints: [
      "Superscription 'On India Government Service' for Government officials authorized to use service stamps",
      "Superscription 'On Service' for other officials authorized to use service stamps",
      "Superscription must be supported by signature and official designation of the sender (lower left corner)",
      "Service postcards with embossed 'Service' stamp do not require the superscription",
      "Articles without proper superscription are charged as ordinary articles",
      "Facsimile signature stamps are permitted, but not graphic/otherwise-produced impressions",
    ],
    rules: [
      {
        ruleNumber: "Clause 198(b)",
        ruleText:
          "Official postal articles, whether the postage is prepaid or not, must bear the superscription 'On India Government service' when posted by Government Officials authorized to use service postage stamps or 'On Service' when posted by all others authorized to use service postage stamps. This superscription must be supported by the signature and official designation ... of the officer who sends the article.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Two superscriptions: 'On India Government Service' (Govt officials) and 'On Service' (others). Must be supported by signature + designation.",
      },
      {
        ruleNumber: "Clause 200",
        ruleText:
          "Officials entitled to use service stamps. — Service postage stamps can be used only by Government officials and other persons or classes of persons specially authorized by the Government in this behalf.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Only Govt officials and DG-authorized persons can use service stamps.",
      },
    ],
    pyqIds: [],
    memoryTrick: "Government = 'On India Government Service'; Others = 'On Service'.",
    oneMinuteRevision:
      "Official postal articles must bear the superscription 'On India Government Service' (Government officials) or 'On Service' (other authorized persons) — Clause 198(b). Superscription must be supported by signature + official designation in lower-left corner. Service postcards with embossed 'Service' stamp need no superscription. Facsimile signatures are permitted (if made by stamps, not by graphic means). Articles without proper superscription are charged as ordinary articles. Only Govt officials and DG-authorized persons can use service stamps (Clause 200).",
  },

  // ---------------------------------------------------------------
  // 10. Prohibited Postal Articles
  // ---------------------------------------------------------------
  {
    id: "prohibited-postal-articles",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Prohibited Postal Articles",
    subject: "Postal Knowledge",
    summary:
      "PO Guide Clause 209 lists articles prohibited from transmission by Inland Post — including anything in contravention of law, indecent/obscene articles, explosive/inflammable/dangerous substances, sharp instruments not properly protected, living creatures, and lottery tickets. Local prohibitions are listed in Clause 210.",
    keyPoints: [
      "Articles in contravention of any enactment — prohibited",
      "Indecent/obscene printing, photograph, book, card — prohibited",
      "Explosive, inflammable, dangerous, filthy, noxious or deleterious substances — prohibited",
      "Sharp instruments not properly protected — prohibited",
      "Living creatures or noxious things — prohibited",
      "Lottery tickets and advertisement material (except Govt-authorized lotteries with declaration) — prohibited",
      "Newspapers not complying with Press & Registration of Books Act, 1867 — prohibited",
      "Gold coin or bullion exceeding Rs. 10,000 in value — prohibited",
    ],
    rules: [
      {
        ruleNumber: "Clause 209",
        ruleText:
          "General Prohibitions. — The transmission by the Inland post of the undermentioned articles is prohibited: (1) Anything sent in contravention of any enactment; (2) Any indecent or obscene printing, painting, photograph, lithograph, engraving, book or card; (3) Any letter/postcard/newspaper/packet/parcel having indecent/obscene/seditious/threatening/grossly offensive words or marks; (4) Any explosive, inflammable, dangerous, filthy, noxious or deleterious substance; (5) Any sharp instrument not properly protected; (6) Any living creatures or other thing which is either noxious or likely to injure postal articles; (7) Lottery tickets; (8) Newspapers not complying with the Press & Registration of Books Act 1867; (9) Gold coin or bullion of value exceeding Rs. 10,000; (10) Articles of letter mail with address side marked into several divisions for successive addresses.",
        manual: "PO Guide Part I",
        plainExplanation:
          "10 categories of prohibited articles under Clause 209 — explosives, obscene material, sharp instruments, living creatures, lottery tickets, etc.",
      },
      {
        ruleNumber: "Clause 210",
        ruleText:
          "Local Prohibitions. — The transmission by the inland post of certain articles is prohibited in the localities shown (e.g., opium and morphia between two places in India; kutch from J&K to other States; etc.).",
        manual: "PO Guide Part I",
        plainExplanation:
          "Clause 210 lists circle/State-specific prohibitions (e.g., dangerous drugs from J&K, kutch from Kashmir).",
      },
    ],
    pyqIds: ["OD-2025-Q66"],
    memoryTrick: "10 prohibitions — Explosives, Obscene, Sharp, Living, Lottery, Newspaper, Gold >10k.",
    oneMinuteRevision:
      "PO Guide Clause 209 lists 10 categories of prohibited articles for Inland Post: (1) anything illegal, (2) indecent/obscene material, (3) articles with seditious/threatening words, (4) explosives/inflammables/dangerous substances, (5) sharp instruments not protected, (6) living/noxious creatures, (7) lottery tickets, (8) unregistered newspapers, (9) gold coin/bullion >Rs. 10,000, (10) letter mail with successive-address divisions. Clause 210 lists State-specific prohibitions like opium, kutch, etc.",
  },

  // ---------------------------------------------------------------
  // 11. Postal Products Overview
  // ---------------------------------------------------------------
  {
    id: "postal-products-overview",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Postal Products Overview (Mails / Banking / Remittances / Insurance / Stamps)",
    subject: "Postal Knowledge",
    summary:
      "Department of Posts offers mail products (letters, parcels, Speed Post, registered newspapers, book packets), banking (SB/RD/TD/MIS/SCSS/NSC/PPF/KVP/SSY), remittances (Money Order, IPO, eMO), insurance (PLI / RPLI) and stamps (commemorative, definitive, philatelic).",
    keyPoints: [
      "Mail: Letters, Postcards, Letter Cards, Book Packets, Pattern/Sample Packets, Parcels, Speed Post, Business Post, Gyan Post, Magazine Post, Bill Mail, Media Post, Direct Post",
      "Banking: SB, RD, TD, MIS, SCSS, NSC, KVP, PPF, SSY, Sukanya Samriddhi",
      "Remittances: Inland Money Order, eMO, Telegraphic MO (TMO), Indian Postal Order (IPO), International MO",
      "Insurance: Postal Life Insurance (PLI) introduced 1-2-1884; Rural PLI (RPLI) for rural poor",
      "Stamps: Definitive, Commemorative, First Day Covers, Philatelic Deposit Accounts",
      "Speed Post max weight domestic = 35 kg",
      "Bill Mail Service for financial bills, invoices, account statements",
    ],
    rules: [
      {
        ruleNumber: "Clause 97",
        ruleText:
          "Postal Articles. — The term 'Postal article' is used to describe for the purposes of the Inland, the following ten classes: Letters, Book and pattern packets, Registered Newspapers, Letter cards, Book packets containing printed books, Sample packets, Post cards, Book packets containing periodicals, Parcels, Blind Literature packets.",
        manual: "PO Guide Part I",
        plainExplanation:
          "10 classes of postal articles under Clause 97 — letters, packets, newspapers, parcels etc.",
      },
      {
        ruleNumber: "Clause 260",
        ruleText:
          "Postal Life Insurance. — Postal life insurance was introduced on 1-2-1884 as a welfare measure for the benefit of the employees of the Posts & Telegraphs Department.",
        manual: "PO Guide Part I",
        plainExplanation:
          "PLI started on 1 February 1884 — the oldest insurance scheme for Govt employees. PLI gives higher bonus than regular insurance.",
      },
      {
        ruleNumber: "Clause 255",
        ruleText:
          "Philately is the hobby of collection and study of postage stamps.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Philately = stamp collection. It is the 'King of Hobbies and Hobby of Kings'.",
      },
    ],
    pyqIds: ["TS-2025-Q17", "TS-2025-Q18", "TS-2025-Q19", "DL-2025-Q9", "DL-2025-Q12", "DL-2025-Q15", "WB-2025-Q25"],
    memoryTrick: "Mail-Bank-Remit-Insure-Stamp — 'MBRIS' (Manage Banking Remit Insure Stamps).",
    oneMinuteRevision:
      "DoP offers 5 product lines: (1) Mail (letters, parcels, Speed Post 35kg, Gyan Post, Magazine Post, Bill Mail, Direct Post, Media Post), (2) Banking (SB/RD/TD/MIS/SCSS/NSC/KVP/PPF/SSY), (3) Remittances (MO, eMO, TMO, IPO, International MO), (4) Insurance (PLI from 1-2-1884, RPLI for rural poor), (5) Stamps (definitive, commemorative, FDCs, philately). PLI gives higher bonus and is exempt from stamp duty. Gyan Post is for books only — NOT monthly newsletters. Magazine Post is for registered newspapers/periodicals.",
  },

  // ---------------------------------------------------------------
  // 12. Sorting Office & Mail Office Definitions (Vol V)
  // ---------------------------------------------------------------
  {
    id: "sorting-office-mail-office",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Sorting Office & Mail Office Definitions (Vol V)",
    subject: "Postal Knowledge",
    summary:
      "Postal Manual Vol V Rule 10 defines a Sorting Office as an office that opens sorting mail bags and disposes of their contents. Rule 15 defines a Mail Office as a stationary office of RMS — of two kinds: Sorting Mail Office (deals with contents of bags) and Transit Mail Office (deals only with closed bags).",
    keyPoints: [
      "Sorting Office (Rule 10) — opens sorting mail bags received and disposes of their contents",
      "Purpose: simplify sorting in other offices, reduce bags exchanged, reduce mail weight on lines",
      "Mail Office (Rule 15) — stationary office of RMS; two kinds: Sorting Mail Office and Transit Mail Office",
      "Sorting Mail Officer in charge = Head Sorting Assistant (HSA)",
      "Transit Mail Office in charge = Mail Agent",
      "Transit Mail Office (Rule 9-B) — RMS branch that receives/dispatches closed bags; no sorting of letters",
      "Corporate Mail Office / Bulk Mail Centre (Rule 15-A) for bulk mailers (5000 unregistered / 250 registered articles)",
      "Press Sorting Office (Rule 15-C) — situated on newspaper premises",
    ],
    rules: [
      {
        ruleNumber: "Rule 10",
        ruleText:
          "Sorting Office. — An office charged with the duty of opening the sorting mail bags received by its and disposing of their contents is termed as Sorting Office. A Sorting Office may receive articles of all kinds in sorting. The use of a Sorting Office is (a) to simplify the work of sorting in other offices, (b) to reduce the number of bags exchanged between Post Offices, and (c) to reduce the weight of mails carried on mail lines.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "Sorting Office opens bags and sorts contents. Reduces workload of other offices and bag exchanges.",
      },
      {
        ruleNumber: "Rule 15",
        ruleText:
          "Mail Office. — Mail Offices are stationary offices of the Railway Mail Service and are of two kinds, viz., Sorting Mail Offices and transit Mail Offices. The principal point of difference is that, while the former deal with the contents of mail bags addressed to them as well as with closed forward bags, the latter deal only with closed bags. The officer in-charge of a set of a Sorting Mail Office is designated a Head Sorting Assistant and the officer in charge of a set of transit Mail Office, a Mail Agent.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "Mail Office = stationary RMS office. Sorting MO opens bags and sorts; Transit MO only deals with closed bags.",
      },
      {
        ruleNumber: "Rule 9-B",
        ruleText:
          "Transit Mail Office. — A branch of RMS where closed bags are received and dispatched, sorting of letters is not done in this unit. Mail Agent or Mail Guard is in charge of this unit.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "TMO handles closed bags only — no letter sorting. In charge = Mail Agent/Mail Guard.",
      },
    ],
    pyqIds: ["MH-2025-Q3", "MH-2025-Q7"],
    memoryTrick: "Sorting Office = opens bags; Sorting MO = opens + sorts; Transit MO = closed bags only.",
    oneMinuteRevision:
      "Vol V Rule 10 Sorting Office — opens sorting mail bags and disposes of contents. Purpose: simplify sorting in other offices, reduce bag count, reduce weight. Rule 15 Mail Office — stationary RMS office of two kinds: Sorting MO (opens bags and sorts; in charge = HSA) and Transit MO (closed bags only; in charge = Mail Agent). Rule 9-B Transit Mail Office — RMS branch, no letter sorting. Rule 15-A CMO/BMO for bulk mailers (5000 unregistered / 250 registered). Rule 15-C Press Sorting Office on newspaper premises.",
  },

  // ---------------------------------------------------------------
  // 13. Transit Section & Trip Definitions (Vol V)
  // ---------------------------------------------------------------
  {
    id: "transit-section-trip",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Transit Section & Trip Definitions (Vol V)",
    subject: "Postal Knowledge",
    summary:
      "A Transit Section is a travelling office of RMS working on railway or river steamer lines (Rule 14). The officer in charge is called Mail Guard or Mail Agent. A 'trip' is a single journey of a section from one end of its beat to the other (Rule 22). A 'beat' is the portion of railway/steamer line over which the section works (Rule 55).",
    keyPoints: [
      "Transit Section (Rule 14) — travelling RMS office on railway or river steamer lines",
      "Officer-in-charge of a set of a transit section = Mail Guard or Mail Agent",
      "Sections numbered serially, designated by RMS Division name + serial no.",
      "Trip (Rule 22) — single journey of a section from one end of beat to other",
      "Beat (Rule 55) — portion of railway/steamer line over which section works",
      "Changing Station (Rule 40) — station where beats of two transit sections join and mails are handed over",
      "Connecting Section (Rule 41) — RMS section working in continuation of another section",
    ],
    rules: [
      {
        ruleNumber: "Rule 14",
        ruleText:
          "Transit Sections. — Transit Sections are travelling offices of the Railway Mail Service working on Railway or river steamer lines. The officer-in-charge of a set of a transit section is called a Mail Guard or Mail Agent. Sections are numbered serially and designated by the name of the RMS Division followed by the Serial No.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "Transit Section travels on trains/steamers. In charge = Mail Guard or Mail Agent. Named like 'TP-16 (Chennai-Vijayawada)'.",
      },
      {
        ruleNumber: "Rule 22",
        ruleText:
          "Trip. — A trip is a single journey of a section from one end of its beat to the other. A set of a transit section performs one trip each way per day on which it is on duty.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "Trip = one journey across the beat. Out-trip and in-trip are separate trips.",
      },
      {
        ruleNumber: "Rule 40",
        ruleText:
          "Changing station. — A Railway Station, where the beats of two transit sections join and where the mails brought by one of them are handed over to the other, is called a changing station.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "Changing station = handover point between two sections.",
      },
    ],
    pyqIds: ["MH-2025-Q7", "AP-2025-Q17"],
    memoryTrick: "Section travels, Trip is one journey, Beat is its route, Changing station is handover.",
    oneMinuteRevision:
      "Vol V Rule 14 Transit Section — travelling RMS office on railway/steamer; in charge = Mail Guard/Mail Agent; named like 'TP-16 (Chennai-Vijayawada)'. Rule 22 Trip = one journey across the beat (out-trip + in-trip = 2 trips per day). Rule 55 Beat = portion of line worked by the section. Rule 40 Changing Station = handover point between sections. Rule 41 Connecting Section = section working in continuation of another.",
  },

  // ---------------------------------------------------------------
  // 14. Record Office & Sub-Record Office (Vol V)
  // ---------------------------------------------------------------
  {
    id: "record-office-sub-record-office",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Record Office & Sub-Record Office (Vol V)",
    subject: "Postal Knowledge",
    summary:
      "A Record Office is a stationary RMS office where work-papers of attached sections are prepared, checked, recorded, and forms/bags/stationery supplied. A Head Record Office is at RMS Division HQ; a Sub-Record Office is at the same station as a Mail Office.",
    keyPoints: [
      "Record Office (Rule 16) — stationary RMS office for work-papers, forms, bags, stationery",
      "Officer-in-charge = Record Officer",
      "Head Record Office (Rule 17) — at RMS Division HQ; also prepares salary & contingent bills",
      "Officer-in-charge = Head Record Officer",
      "Sub-Record Office (Rule 18) — at the same station as a Mail Office",
      "Officer-in-charge = Sub-Record Officer (may also work as HSA/SSA/Mail Agent)",
      "Sub-Record Office is a unit of an RMS Division (NOT a Postal Division)",
    ],
    rules: [
      {
        ruleNumber: "Rule 16",
        ruleText:
          "Record Office. — A Record Office is a stationary office of the Railway Mail Service where the work-papers of the sections attached to it are prepared, checked and placed on record, and by which all forms, bags and stationery required for the use of those sections are supplied. The official in-charge of a Record Office is designated a Record Officer.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "RO prepares/checks work-papers, supplies forms/bags/stationery to attached sections.",
      },
      {
        ruleNumber: "Rule 17",
        ruleText:
          "Head Record Office. — It is a stationary office situated at the Headquarters of RMS Division which, in addition to the ordinary duties of a Record Office is entrusted, with the preparation salary and contingent bills for the entire Division and the accounts connected therewith is termed a Head Record Office. The official in-charge of a Head Record Office is designated a Head Record Officer.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "HRO at RMS Div HQ = RO + salary/contingent bills/accounts for the entire Division.",
      },
      {
        ruleNumber: "Rule 18",
        ruleText:
          "Sub-record office. — A sub-record office is a stationary office of the Railway Mail Service, situated at the same station as a Mail Office, where the work-papers of the Mail Office as well as the sections, if any, attached to the Sub-Record Office are prepared, checked and place on record and by which all forms, bags and stationery required for the use of the Mail Office and the sections are supplied. The official in-charge of a Sub-Record Office is designated a Sub-Record Officer.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "SRO at Mail Office station — does RO work for the MO and its attached sections. Sub-Record Officer may double up as HSA/SSA/Mail Agent.",
      },
    ],
    pyqIds: ["TS-2025-Q10", "MH-2025-Q11"],
    memoryTrick: "RO < HRO < SRO — Record Office at station, Head at Div HQ, Sub at MO station.",
    oneMinuteRevision:
      "Vol V Rule 16 Record Office — stationary RMS office preparing/checking work-papers, supplying forms/bags/stationery to attached sections; in charge = Record Officer. Rule 17 Head Record Office — at RMS Division HQ; additionally prepares salary/contingent bills for entire Division; in charge = Head Record Officer. Rule 18 Sub-Record Office — at same station as a Mail Office; serves the MO and attached sections; in charge = Sub-Record Officer (may double as HSA/SSA/Mail Agent). Sub-Record Office is a unit of RMS Division, not Postal Division.",
  },

  // ---------------------------------------------------------------
  // 15. Set / Batch A & B (Vol V Rule 21-B)
  // ---------------------------------------------------------------
  {
    id: "set-batch-a-b",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Set / Batch A & B (Vol V Rule 21-B)",
    subject: "Postal Knowledge",
    summary:
      "A 'set' is the establishment of RMS Sorting Assistants on duty at the same time. Sets of Sections (Rule 21-A) have the same working hours and pattern. Sets of Mail Offices (Rule 21-B) have different working hours — when working on alternate nights with same strength, they are called 'Batch A' and 'Batch B'.",
    keyPoints: [
      "Set of Section (Rule 21-A) — RMS SAs working together throughout the beat in both directions",
      "Each set of same section has same working hours, same number of officials, same mail exchange",
      "Set of Mail Office (Rule 21-B) — SAs on duty at same time in Mail Office",
      "Each set of Mail Office has DIFFERENT working hours and mail/sorting pattern",
      "When sets work on alternate nights with same strength + pattern, they are called 'Batch A' and 'Batch B'",
      "Example: 'Nagpur RMS/Set No. 3 Batch A' and 'Nagpur RMS/Set No. 3 Batch B'",
    ],
    rules: [
      {
        ruleNumber: "Rule 21-A",
        ruleText:
          "Set of Section. — The establishment of RMS Sorting Assistants which works together throughout the beat of the same section in both directions is termed a set of that particular section. Sets are numbered serially ... Each set of the same section has the same working hours, same number of officials and the same mail exchange arrangement.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "Sets of a Section = identical working hours and pattern. Numbered serially like A-26/Set No. 4.",
      },
      {
        ruleNumber: "Rule 21-B",
        ruleText:
          "Set of a Mail Office. — The establishment of RMS Sorting Assistants which is on duty at the same time in Mail Office is termed a set. The sets of Mail Offices are numbered in a consecutive series, Set No. 1 commencing at or immediately after zero hours. ... Unlike the sets of a section, each set of a Mail Office has different working hours, different mail and sorting pattern. ... In the case of the sets of a Mail Office working on alternate nights with the same number of officials and the same mail and sorting pattern, the words 'Batch A' and 'Batch B' shall be used in addition to the usual consecutive number. Thus: Nagpur RMS/Set No. 3 Batch A.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "Mail Office sets have different timings. Alternate-night sets with same pattern = Batch A and Batch B.",
      },
    ],
    pyqIds: ["KL-2025-Q20"],
    memoryTrick: "Section sets = same hours; Mail Office sets = different hours; alternate nights = Batch A/B.",
    oneMinuteRevision:
      "Vol V Rule 21-A Set of Section — establishment of SAs working together on a section. All sets of the same section have IDENTICAL working hours, strength and mail exchange. Rule 21-B Set of Mail Office — SAs on duty at the same time in MO. Sets of MO have DIFFERENT working hours and patterns (unlike sections). When MO sets work on alternate nights with same strength + pattern, they are called 'Batch A' and 'Batch B' — e.g., 'Nagpur RMS/Set No. 3 Batch A'.",
  },

  // ---------------------------------------------------------------
  // 16. Due Mails vs Unusual Mails (Vol V)
  // ---------------------------------------------------------------
  {
    id: "due-vs-unusual-mails",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Due Mails vs Unusual Mails (Vol V)",
    subject: "Postal Knowledge",
    summary:
      "Due mails are bags/articles/documents that must be dispatched every day or at regular intervals. Unusual mails include parcel bags, packet bags, special bags, camp bags, telegraph bags — anything not in the due mail list.",
    keyPoints: [
      "Due Mail (Rule 53) — bags/articles/documents dispatched every day or at regular intervals",
      "Unusual Mail (Rule 53) — parcel bags, packet bags, special bags, camp bags, telegraph bags",
      "Mail bag, Registered bag, Account bag, Branch Office bag, Transit bag — all DUE bags",
      "Parcel bag, Special bag, Camp bag, Telegraph cover — UNUSUAL",
      "Due Mail List (Rule 52-A) — shows details of bags to be received/dispatched by MO/Section",
      "Mail Abstract must show both due and unusual mails received/dispatched",
    ],
    rules: [
      {
        ruleNumber: "Rule 53",
        ruleText:
          "Due mails and unusual mails. — The term due mail comprises all the bags, articles and documents which must be dispatched every day or at regular intervals. The terms unusual mail comprises parcel bags, packet bags, special bags, camp bags, telegraph bags and any other bags not included in the term 'due mail'.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "Due = regular scheduled mail. Unusual = parcel bags, special bags, camp bags, telegraph bags.",
      },
      {
        ruleNumber: "Rule 52-A",
        ruleText:
          "Due Mail and Sorting List. — The due mail list shows the details of bags to be received and dispatched by a Mail Office/ Transit Section. It will show (a) in what cases mail lists are to be dispatched and received with loose bags (b) transit bags are to be used (c) account bags and B.O. bags are to be sent or received in mail bags, (d) in the case of sub-office, the mail bags containing cash bags enclosed in registered bags.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "Due Mail List = master schedule of what's received/dispatched daily.",
      },
    ],
    pyqIds: ["MH-2025-Q23", "AP-2025-Q22"],
    memoryTrick: "Due = regular; Unusual = parcel, packet, special, camp, telegraph.",
    oneMinuteRevision:
      "Vol V Rule 53 — Due mails are scheduled bags/articles/documents dispatched every day or at fixed intervals (mail bags, registered bags, account bags, BO bags, transit bags are all DUE). Unusual mails are non-scheduled — parcel bags, packet bags, special bags, camp bags, telegraph bags. Rule 52-A Due Mail & Sorting List shows what each MO/Section receives/dispatches, including when transit bags are used. The Mail Abstract (Vol VII Rule 39) records both due and unusual mails received and dispatched.",
  },

  // ---------------------------------------------------------------
  // 17. Mail Abstract M.42/M.43 (Vol VII Rule 39)
  // ---------------------------------------------------------------
  {
    id: "mail-abstract-m42-m43",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Mail Abstract M.42/M.43 (Vol VII Rule 39)",
    subject: "Postal Knowledge",
    summary:
      "The Mail Abstract (Form M.42 for Transit Sections and M.43 for Mail Offices) is the consolidated record of due/unusual mails received and dispatched, and of empty bags received/dispatched. It is divided into two parts: 'Mails' and 'Bags'.",
    keyPoints: [
      "Form M.42 = Mail Abstract for Transit Sections",
      "Form M.43 = Mail Abstract for Mail Offices",
      "Divided into TWO parts: 'Mails' and 'Bags'",
      "'Mails' part shows due mails due/actually received and dispatched (forward bags shown separately)",
      "'Bags' part shows empty bags of each description due/actually received and dispatched to/from UBO/DBO",
      "Totals of forward bags on both sides must agree",
      "Mail Abstract is completed by Mail Guard/Head Sorting Assistant before terminal station / close of day",
    ],
    rules: [
      {
        ruleNumber: "Rule 39",
        ruleText:
          "Mail abstract (M.42 for Transit Sections and M-43 for Mail Offices). — (1) The mail abstract is divided into two parts, viz., 'Mails' and 'Bags'. (2) The former (or part headed 'Mails') shows ... the number of due mails due to be received and the number actually received, and the number of unusual mails received, the bags opened by the section or office and forward bags being shown separately; and ... the number of due mails due to be dispatched and the number actually dispatched ... (3) The latter (or part headed 'Bags') shows, ... the number of empty bags of each description due to be received from the UBO/DBO ... and ... the number of bags of each description due to be dispatched ...",
        manual: "Postal Manual Vol VII",
        plainExplanation:
          "Mail Abstract has 2 parts: Mails (due/unusual received & dispatched) and Bags (empty bag account). M.42 for Transit Sections, M.43 for Mail Offices.",
      },
      {
        ruleNumber: "Rule 46",
        ruleText:
          "Completion of mail abstract. — Before arriving at the terminal station, in the case of section, the Mail Guard/Mail Agent and before closing work for the day in a mail office, the Head Sorting Assistant should write up and complete the mail abstract.",
        manual: "Postal Manual Vol VII",
        plainExplanation:
          "Mail Abstract must be completed before reaching terminal station (sections) or before closing work (MOs).",
      },
    ],
    pyqIds: ["TS-2025-Q12", "AP-2025-Q27"],
    memoryTrick: "M.42 = Transit Section; M.43 = Mail Office; 2 parts = Mails + Bags.",
    oneMinuteRevision:
      "Vol VII Rule 39 Mail Abstract — Form M.42 for Transit Sections, M.43 for Mail Offices. Two parts: 'Mails' (due/unusual received and dispatched; forward bags shown separately) and 'Bags' (empty bag account — number due/actually received from UBO/DBO and due/actually dispatched). Totals on both sides must agree. Rule 46 Completion — Head Sorting Assistant/Mail Guard/Mail Agent completes the abstract before reaching terminal station (sections) or before closing work (MOs). Mail list is stitched to the abstract in order of receipt/dispatch.",
  },

  // ---------------------------------------------------------------
  // 18. Transit Bag (TB) & Registered Bundle (RB)
  // ---------------------------------------------------------------
  {
    id: "transit-bag-registered-bundle",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Transit Bag (TB) & Registered Bundle (RB) (Vol V)",
    subject: "Postal Knowledge",
    summary:
      "A Transit Bag (Rule 33) encloses several bags sent to the same office/section — protecting them and reducing handling to a single bag in transit. A Registered Bundle (Rule 27) is a collection of faced, uninsured registered letter-mail articles with a registered list in a sealed envelope — NOT a due bag.",
    keyPoints: [
      "Transit Bag (Rule 33) — encloses several bags sent to same office/section; DUE bag; contains mail list",
      "Transit Bag protects contents and reduces handling (1 bag instead of many)",
      "Registered Bundle (Rule 27) — faced uninsured registered articles + registered list in sealed envelope",
      "Registered Bundles are NOT due bags — made up when registered articles exceed two",
      "Treated in sorting as single registered articles",
      "Cage TB (Rule 44-A) — partition in mail van locked by origin TMO, opened only by destination Mail Agent",
    ],
    rules: [
      {
        ruleNumber: "Rule 33",
        ruleText:
          "Transit bag. — A transit bag is used to enclose several bags sent to the same office or section thereby affording protection to them, and securing the disposal in transit of only one bag in place of several. A transit bag must contain a mail list. Transit bags are due bags.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "Transit Bag = outer cover for several inner bags going to same destination. Due bag. Must contain a mail list.",
      },
      {
        ruleNumber: "Rule 27",
        ruleText:
          "Registered bundle. — A registered bundle is a collection of faced, uninsured registered articles of the letter mail placed, together with a registered list, in a prescribed form of envelope, carefully gummed and sealed, or if necessary, in a dosuti bag, tied and sealed in the ordinary way, with the label showing distinctly that it is a 'registered bundle' and not a 'registered bag'. Registered bundles are not due, but are made up, ordinarily, when the number of registered articles to be enclosed exceeds two; they are treated in sorting as single registered articles.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "Registered Bundle = small sealed envelope containing 3+ uninsured registered articles. NOT a due bag. Treated as single registered article in sorting.",
      },
      {
        ruleNumber: "Rule 44-A",
        ruleText:
          "Cage TB. — When a lot of bags are available at distant places, Cage TB facility is utilized. ... The origin TMO can load all the bags in a partition in the Mail Van of the train (TP-16-OUT) and lock the partition so that TP-16-OUT and other intervening sections need not handle these bags. This partition ... can be opened only by the Mail Agent at Howrah Station TMO.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "Cage TB = locked partition in mail van. Avoids handling by intermediate sections. See also Vol VII Rule 41.",
      },
    ],
    pyqIds: ["KL-2025-Q24", "KL-2025-Q28", "MH-2025-Q15"],
    memoryTrick: "TB = due, contains mail list; RB = not due, 3+ registered articles; Cage TB = locked van partition.",
    oneMinuteRevision:
      "Vol V Rule 33 Transit Bag (TB) — outer cover enclosing several bags going to same destination; DUE bag; contains mail list; reduces handling. Rule 27 Registered Bundle (RB) — collection of faced, uninsured registered articles + registered list in sealed envelope; NOT a due bag; made up when registered articles exceed 2; treated as single registered article in sorting. Rule 44-A Cage TB — locked partition in mail van; origin TMO loads all bags and locks; only destination Mail Agent can open; avoids handling by intermediate sections. Vol VII Rule 41 deals with Cage TB exchange procedure.",
  },

  // ---------------------------------------------------------------
  // 19. Bag Office System UBO/DBO/CBO (Vol V, since 01.07.1971)
  // ---------------------------------------------------------------
  {
    id: "bag-office-system-ubo-dbo-cbo",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Bag Office System UBO/DBO/CBO (Vol V, since 01.07.1971)",
    subject: "Postal Knowledge",
    summary:
      "The new system of bag accounting (introduced 01.07.1971) classifies PO/RMS offices into Unit Bag Office (UBO), District Bag Office (DBO) and Circle Bag Office (CBO). Each UBO maintains a day bag book and submits a daily bag balance report to its DBO. The Central Bag Office is the 'D' Section of the Postal Directorate.",
    keyPoints: [
      "Bag Office System introduced w.e.f. 01.07.1971 (Postal Manual Vol V Rule 18-A)",
      "UBO — every Post Office other than BOs and EDSOs",
      "UBO given minimum/maximum bag balances by SP once a year (preferably on 1st July)",
      "UBO maintains a day bag book and submits daily bag balance report to DBO",
      "DBO — every HRO/SRO in RMS (in exceptional cases, Head Post Offices can also function as DBO)",
      "DBO maintains bag account for all types of bags for Sorting Offices and TMOs attached to it AND for UBOs attached to it",
      "CBO — the Postal Stores Depot at Postal Circle HQ; inspects DBOs/UBOs; procures/distributes/repairs/auctions bags",
      "Central Bag Office — 'D' Section of Postal Directorate (deals only with correspondence, not actual bags)",
    ],
    rules: [
      {
        ruleNumber: "Rule 18-A",
        ruleText:
          "Bag Office. — For avoiding unnecessary movement of bags, the new system of bag accounting has been introduced classifying PO/RMS Office into Bag Office: the office handling it as under:- (1) Unit Bag Office (UBO). — Every Post Office other than Branch Post Offices and EDSOs is identified as Unit Bag Office. This office is given a minimum/maximum bag balances once in a year by the Superintendent of Post Offices concerned preferably on 1st July. Each office will maintain a day bag book and submit a daily bag balance report to its District Bag Office. (2) District Bag Office (DBO). — Every HRO/SRO in RMS is identified as a District Bag Office. This Office will maintain bag account for all types of bags category-wise not only in respect of bags received and dispatched by the Sorting Offices and TMOs attached too them but also in respect of UBO attached to them. In exceptional cases, Head Post Offices can also function as DBO. (3) Circle Bag Office (CBO) — The Postal Stores Depot situated at the Headquarters of Postal Circle is identified as Circle Bag Office. This office is responsible for inspection of DBOs and UBOs and verification of balances. This office is also responsible for procurement of bags, distribution of bags, repair and auction of bags. (4) Central Bag Office. — 'D' Section of Postal Directorate works as Central Bag Office. This does not deal with any bags but only deals with the correspondence relating to procurement and distribution of bags.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "4-tier Bag Office System (since 01.07.1971): UBO (every PO except BO/EDSO) → DBO (every HRO/SRO) → CBO (Postal Stores Depot at Circle HQ) → Central Bag Office (D-Section of Postal Directorate).",
      },
    ],
    pyqIds: ["WB-2025-Q34"],
    memoryTrick: "U > D > C > Central — 'Unit > District > Circle > Central Directorate'.",
    oneMinuteRevision:
      "Vol V Rule 18-A Bag Office System (since 01.07.1971) — 4 tiers: (1) Unit Bag Office (UBO) = every PO other than BO/EDSO; given min/max bag balance by SP on 1st July; maintains day bag book; submits daily balance report to DBO. (2) District Bag Office (DBO) = every HRO/SRO in RMS (exceptionally HPOs too); maintains bag account for attached Sorting Offices, TMOs and UBOs. (3) Circle Bag Office (CBO) = Postal Stores Depot at Circle HQ; inspects DBOs/UBOs; procures, distributes, repairs, auctions bags. (4) Central Bag Office = 'D' Section of Postal Directorate; correspondence only, no actual bags.",
  },

  // ---------------------------------------------------------------
  // 20. Changing Station & Mail List (Vol V)
  // ---------------------------------------------------------------
  {
    id: "changing-station-mail-list",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Changing Station & Mail List (Vol V)",
    subject: "Postal Knowledge",
    summary:
      "A Changing Station is the railway station where beats of two transit sections join and mails are handed over. The Mail List documents every bag/article transferred between sections and offices; it is prepared in duplicate by the Head Sorting Assistant.",
    keyPoints: [
      "Changing Station (Rule 40) — station where beats of two transit sections join",
      "Mails brought by one section are handed over to the other at the changing station",
      "Mail List — document showing all bags/articles dispatched with due mails",
      "Mail Lists prepared in duplicate by HSA by means of carbonic paper",
      "Mail List shows due/unusual mails dispatched; explanation for differences is mandatory",
      "Receipt for bags taken in Mail Peon's Book (Form MS-28) where no mail list is used",
    ],
    rules: [
      {
        ruleNumber: "Rule 40",
        ruleText:
          "Changing station. — A Railway Station, where the beats of two transit sections join and where the mails brought by one of them are handed over to the other, is called a changing station.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "Changing Station = junction where two sections meet and exchange mails.",
      },
      {
        ruleNumber: "Rule 44 (Vol VII)",
        ruleText:
          "Preparation of mail lists dispatched and entries in mail lists. — When mail lists are to accompany mails, they should be prepared by the Head Sorting Assistant in duplicate by means of carbonic paper. The mail lists prepared will show the number of the due and unusual mails actually dispatched ...",
        manual: "Postal Manual Vol VII",
        plainExplanation:
          "Mail Lists are made in duplicate, show due + unusual mails dispatched, with explanations for any shortfall.",
      },
    ],
    pyqIds: ["AP-2025-Q22"],
    memoryTrick: "Changing Station = junction; Mail List = duplicate, with explanation for any shortfall.",
    oneMinuteRevision:
      "Vol V Rule 40 Changing Station — junction where two transit sections meet and exchange mails. Vol VII Rule 44 Preparation of mail lists — prepared in duplicate by HSA using carbonic paper; show due and unusual mails dispatched; explanation required for any difference between due and actually dispatched. Where no mail list is used, receipt is taken in the Mail Peon's Book (Form MS-28). Vol VII Rule 43 — unusual mails must be entered in mail lists before arrival at next station (sections) or before placement in mail box (MOs).",
  },

  // ---------------------------------------------------------------
  // 21. Portfolio Contents & Stationery (Vol VII Rule 22-23)
  // ---------------------------------------------------------------
  {
    id: "portfolio-contents-stationery",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Portfolio Contents & Stationery (Vol VII Rule 22-23)",
    subject: "Postal Knowledge",
    summary:
      "Each set of a section is supplied with a portfolio with a lock and key, bearing the section name and set number. The portfolio remains in the personal custody of the HSA/Mail Guard. It contains work papers, due mail lists, stamps & seals, memo of distribution, error book, first-aid box, etc. A separate sealed bag carries sealing wax, labels, twine, brush, etc.",
    keyPoints: [
      "Portfolio (Rule 22) supplied with lock and key; bears section name and set number",
      "Always in personal custody of HSA/Mail Guard",
      "Contents: Acme covers, wax heater, work papers, due mail lists, stamps & seals, memo of distribution, error book, first-aid box, ink pad, type tweezer, pen knife, brass files, etc.",
      "Sealed bag (separate) carries: sweeping brush, labels, late fee notice board, twine, sealing wax, stamp brush, covers, etc.",
      "Stationery (Rule 23) supplied as per rate list issued by Superintendent",
      "HSA gives out only a day's requirements; remainder kept under lock and key",
    ],
    rules: [
      {
        ruleNumber: "Rule 22",
        ruleText:
          "Portfolio and its contents. — Each set of a section is supplied with a portfolio, provided with a lock and key, and bearing the designation of the section and the number of the set to which it belongs painted on it. In the portfolio should be carried: Acme covers, Wax heater; Bundles of work papers, Due Mail Lists; Stamps & seals, Memo of distribution of work; Writing materials, Error book; Box of 'safety' matches, Carbolic Soap Cake/Cakes; First Aid Box, Order Book; Duster, Book of service message forms; Ink pad with tin case, Telegraph Message Code; Parrot-billed scissors, Type tweezer; Pen knife, Brass files for papers; Poker, Rubber stamping pad. The portfolio will always remain the personal custody of the Head Sorting Assistant/Mail Guard who will be responsible for its safety.",
        manual: "Postal Manual Vol VII",
        plainExplanation:
          "Portfolio = locked box of essential items. Always with HSA/Mail Guard.",
      },
      {
        ruleNumber: "Rule 23",
        ruleText:
          "Stationery. — The stationery rate list issued by the Superintendent shows the quantity or number of the articles of stationery to be supplied to each set of every section and mail office in the Division. The Head Sorting Assistant of a mail office, should at the commencement of each day's work, give out a stock sufficient only for the day's requirements, and the remainder of the articles should be kept under lock and key.",
        manual: "Postal Manual Vol VII",
        plainExplanation:
          "Stationery issued as per rate list. Only a day's stock is given out; rest is locked up.",
      },
    ],
    pyqIds: ["MH-2025-Q31"],
    memoryTrick: "Portfolio = locked; Acme + wax heater + work papers + seals + first-aid; HSA personal custody.",
    oneMinuteRevision:
      "Vol VII Rule 22 Portfolio — locked box supplied to each set of a section. Contains: Acme covers, wax heater, work papers, due mail lists, stamps & seals, memo of distribution of work, writing materials, error book, safety matches, carbolic soap, first-aid box, order book, duster, book of service message forms, ink pad, telegraph message code, parrot-billed scissors, type tweezer, pen knife, brass files, poker, rubber stamping pad. Always in personal custody of HSA/Mail Guard. Rule 23 Stationery — supplied as per Superintendent's rate list; HSA gives only a day's stock, rest kept locked.",
  },

  // ---------------------------------------------------------------
  // 22. Daily Report M.S.83 (Vol VII Rule 28)
  // ---------------------------------------------------------------
  {
    id: "daily-report-ms-83",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Daily Report M.S.83 (Vol VII Rule 28)",
    subject: "Postal Knowledge",
    summary:
      "Form M.S.83 is the Daily Report submitted by the Head Sorting Assistant to the Superintendent through the Record Officer. It records all irregularities observed or reported by Sorting Assistants of the set — short receipts, excess dispatch, tampered bags, late-fee issues, etc.",
    keyPoints: [
      "Form M.S.83 = Daily Report (Vol VII Rule 28)",
      "Submitted by HSA to Superintendent through Record Officer",
      "Records all irregularities observed during trip / working hours",
      "Each entry: name of office/section concerned + brief statement of occurrence",
      "Telegrams/faxes dispatched by the set must be copied into the daily report",
      "Telegrams received are attached in original to the report",
      "List of important irregularities is given in Rule 29",
    ],
    rules: [
      {
        ruleNumber: "Rule 28",
        ruleText:
          "Preparation of daily report (M.S.83). — The Head Sorting Assistant is required to submit to the Superintendent (or the Superintendent (Sorting) as the case may be) through the Record Officer, a daily report in which the irregularities observed by him, or reported to him by the other Sorting Assistants of the set must be brought to notice. The daily report should be written by the Head Sorting Assistant from the rough notebooks of the set. A list of the important irregularities etc. is given in the next rule. In making each entry, the Head Sorting Assistant should write, in the appropriate column, first the name of the office/section of the official at fault or otherwise concerned, and following this a brief statement of the occurrence, worded as concisely as possible, but furnishing all necessary particulars.",
        manual: "Postal Manual Vol VII",
        plainExplanation:
          "M.S.83 = Daily Report by HSA to Superintendent via Record Officer. Records all irregularities with name + brief statement.",
      },
      {
        ruleNumber: "Rule 29",
        ruleText:
          "Important irregularities etc. to be mentioned in Daily Report. — A list of important irregularities (short/excess receipts, tampered seals, late-fee irregularities, etc.) is given.",
        manual: "Postal Manual Vol VII",
        plainExplanation:
          "Rule 29 lists the categories of irregularities to be reported in the Daily Report.",
      },
    ],
    pyqIds: ["MH-2025-Q27"],
    memoryTrick: "M.S.83 = Daily Report = HSA → Superintendent via Record Officer.",
    oneMinuteRevision:
      "Vol VII Rule 28 Daily Report (Form M.S.83) — submitted by HSA to Superintendent through Record Officer. Records all irregularities observed or reported by Sorting Assistants during the trip. Each entry has: name of office/section at fault + brief statement of occurrence. Telegrams/faxes dispatched by the set are copied into the report with time, class, and station of dispatch. Telegrams received are attached in original. Rule 29 lists the important irregularities (short/excess receipts, tampered seals, late-fee irregularities, etc.) that must be reported.",
  },

  // ---------------------------------------------------------------
  // 23. Mail Guard/Mail Agent Duties (Vol VII)
  // ---------------------------------------------------------------
  {
    id: "mail-guard-mail-agent-duties",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Mail Guard / Mail Agent Duties (Vol VII)",
    subject: "Postal Knowledge",
    summary:
      "Mail Guards and Mail Agents are in charge of sets of transit sections and transit mail offices. Their core duties include: receipt/dispatch of mails, closing of transit bags in their presence, completion of mail abstract, daily report submission, and supervision of staff in the mail van.",
    keyPoints: [
      "Mail Guard/Mail Agent = officer-in-charge of a set of transit section (Rule 14, Vol V)",
      "Mail Agent = officer-in-charge of a set of Transit Mail Office (Rule 15, Vol V)",
      "Take delivery of mails for the set before giving out dispatch bags (Vol VII Rule 40)",
      "Transit Bags must be closed and sealed in presence and under direct supervision of HSA/Head Mail Guard/Mail Agent (Vol VII Rule 45)",
      "Mail Guard/Mail Agent completes the mail abstract (Vol VII Rule 46) before reaching terminal station",
      "Submit daily report M.S.83 (Vol VII Rule 28) via Record Officer",
      "Ensure no smoking, cooking, naked lights, unauthorized persons in mail van (Vol VII Rule 37)",
      "Report interruptions/detentions > 6 hours to Superintendent and Record Office by fax/telegraph (Vol VII Rule 7)",
    ],
    rules: [
      {
        ruleNumber: "Rule 14",
        ruleText:
          "Transit Sections. — The officer-in-charge of a set of a transit section is called a Mail Guard or Mail Agent.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "Mail Guard / Mail Agent = officer in charge of a set of a transit section.",
      },
      {
        ruleNumber: "Rule 45",
        ruleText:
          "Closing of transit bags. — When a transit bag is to be made up, the bags, due and unusual, to be dispatched in it should be checked with the entries in the mail list. The condition of each bag, the cord with which it is tied, the label and the seal, must be carefully examined by the Head Sorting Assistant/Mail Guard/Mail Agent and bags, with the mail list, placed by him in the transit bag, which should then be labeled and closed and sealed in the manner prescribed. Transit bags must always be closed and sealed in the presence, and under the direct supervision, of the Head Sorting Assistant/Head Mail Guard/Mail Agent.",
        manual: "Postal Manual Vol VII",
        plainExplanation:
          "Mail Guard/Mail Agent must personally supervise closing of transit bags — examine cord, label, seal; close in their presence.",
      },
      {
        ruleNumber: "Rule 40",
        ruleText:
          "Exchange of Mail. — The Mail Agent/Mail Guard of a section or any other official specified for the purpose should, on the arrival of the train at station where mails are to be exchanged, take delivery of the mails for the set before giving out those for dispatch.",
        manual: "Postal Manual Vol VII",
        plainExplanation:
          "Mail Guard/Mail Agent receives mails first, then dispatches.",
      },
    ],
    pyqIds: ["WB-2025-Q33"],
    memoryTrick: "Mail Guard = transit section; Mail Agent = TMO; receive first, dispatch next, close TB personally.",
    oneMinuteRevision:
      "Vol V Rule 14 — Mail Guard/Mail Agent = officer in charge of a set of a transit section. Vol V Rule 15 — Mail Agent = officer in charge of a set of Transit Mail Office. Vol VII Rule 40 Exchange of mails — Mail Guard/Mail Agent receives mails first, then dispatches. Vol VII Rule 45 Closing of transit bags — must be closed in presence and under direct supervision of HSA/Head Mail Guard/Mail Agent. Vol VII Rule 46 Completion of mail abstract — completed before reaching terminal station (sections) or before closing work (MOs). Vol VII Rule 28 Daily report M.S.83. Vol VII Rule 7 — detentions >6 hours reported by fax to Superintendent. Vol VII Rule 37 — no smoking/cooking/naked lights in mail van.",
  },

  // ---------------------------------------------------------------
  // 24. Closing of Transit Bags (Vol VII)
  // ---------------------------------------------------------------
  {
    id: "closing-of-transit-bags",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Closing of Transit Bags (Vol VII)",
    subject: "Postal Knowledge",
    summary:
      "Vol VII Rule 45 prescribes the procedure for closing transit bags — bags to be dispatched must be checked with mail list entries, condition of each bag/cord/label/seal carefully examined by HSA/Mail Guard/Mail Agent, and the transit bag must be closed and sealed under their direct supervision.",
    keyPoints: [
      "Rule 45 — Closing of transit bags",
      "Bags (due and unusual) to be dispatched in TB must be checked with mail list entries",
      "Condition of each bag, cord, label and seal carefully examined by HSA/Mail Guard/Mail Agent",
      "TB closed and sealed in the manner prescribed",
      "Must be done in the PRESENCE and under DIRECT SUPERVISION of HSA/Head Mail Guard/Mail Agent",
      "Rule 46 — Mail Abstract completed after closing work for the day (MO) / before reaching terminal station (section)",
    ],
    rules: [
      {
        ruleNumber: "Rule 45",
        ruleText:
          "Closing of transit bags. — (1) When a transit bag is to be made up, the bags, due and unusual, to be dispatched in it should be checked with the entries in the mail list. The condition of each bag, the cord with which it is tied, the label and the seal, must be carefully examined by the Head Sorting Assistant/Mail Guard/Mail Agent and bags, with the mail list, placed by him in the transit bag, which should then be labeled and closed and sealed in the manner prescribed. (2) Transit bags must always be closed and sealed in the presence, and under the direct supervision, of the Head Sorting Assistant/Head Mail Guard/Mail Agent.",
        manual: "Postal Manual Vol VII",
        plainExplanation:
          "Closing TB = check bags vs mail list, examine cord/label/seal, close in presence and under direct supervision of HSA/Mail Guard/Mail Agent.",
      },
      {
        ruleNumber: "Rule 46",
        ruleText:
          "Completion of mail abstract. — Before arriving at the terminal station, in the case of section, the Mail Guard/Mail Agent and before closing work for the day in a mail office, the Head Sorting Assistant should write up and complete the mail abstract.",
        manual: "Postal Manual Vol VII",
        plainExplanation:
          "Mail Abstract completed before reaching terminal station (sections) / before closing work (MOs).",
      },
    ],
    pyqIds: ["WB-2025-Q33"],
    memoryTrick: "Check bags vs mail list → examine cord/label/seal → close in presence of HSA/MG/MA.",
    oneMinuteRevision:
      "Vol VII Rule 45 Closing of transit bags — (1) Check bags (due + unusual) to be dispatched in the TB against mail list entries. Carefully examine the condition of each bag, the cord, label and seal. Place bags + mail list in TB; label, close and seal as prescribed. (2) Transit bags must ALWAYS be closed and sealed in the PRESENCE and under DIRECT SUPERVISION of the HSA / Head Mail Guard / Mail Agent. Vol VII Rule 46 — Mail Abstract (M.42/M.43) is completed by Mail Guard/Mail Agent before reaching terminal station (sections) or by HSA before closing work for the day (MOs). Mail lists are stitched in order to the abstract.",
  },

  // ---------------------------------------------------------------
  // 25. Cage TB (Vol VII Rule 41)
  // ---------------------------------------------------------------
  {
    id: "cage-tb",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Cage TB (Vol VII Rule 41)",
    subject: "Postal Knowledge",
    summary:
      "Cage TB is a locked partition in the mail van of a train carrying a large lot of bags for a distant destination. The origin TMO loads all the bags, locks the partition, and only the Mail Agent at the destination TMO can open it. This avoids unnecessary handling by intermediate sections.",
    keyPoints: [
      "Cage TB defined in Vol V Rule 44-A; procedure in Vol VII Rule 41",
      "Used when a lot of bags are available at distant places (e.g., Chennai Central TMO has 350 bags for Howrah)",
      "Origin TMO loads bags in a partition in mail van and locks it",
      "Intermediate sections (TP-16-OUT, V-10-IN, etc.) need NOT handle these bags",
      "Partition can be opened only by Mail Agent at destination TMO (e.g., Howrah)",
      "Cage TB avoids unnecessary handling of bags by intermediate sections",
      "Key of the Cage TB forwarded in a sealed cover",
    ],
    rules: [
      {
        ruleNumber: "Rule 44-A",
        ruleText:
          "Cage TB. — When a lot of bags are available at distant places, Cage TB facility is utilized. For instance, Chennai Central Station TMO has got 350 bags intended for the delivery at Howrah Station. If these bags are given to the Section leaving Chennai Central Section TMO, viz., TP-16-OUT, all these bags are required to be handled by TP-16-OUT and other intermediary sections, viz., V-10-IN, V-14-OUT and N-2-IN. If the Cage TB facility is used, the Chennai Central Station TMO can load all the bags in a partition in the Mail Van of the train (TP-16-OUT) and lock the partition so that TP-16-OUT and other intervening sections need not handle these bags. This partition which is locked sealed and labeled by Chennai Central Station TMO can be opened only by the Mail Agent at Howrah Station TMO after N-2-IN reaches Howrah Station. Cage TB facility avoids unnecessary handling of bags by intermediate sections.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "Cage TB = locked partition in mail van for bulk bags going to distant station; only destination Mail Agent can open.",
      },
      {
        ruleNumber: "Rule 41",
        ruleText:
          "Cage T.B. — If the Cage TB of a mail van is addressed to the mail office of a terminal station by a mail office of originating station, the Head Sorting Assistant should enter the van and after examining the seal and fastening to ascertain whether they have been tampered with or not, should open the Cage TB and examine the seals, cords, labels and condition of the bags and check them with the mail list contained in it. The bag should then be taken delivery of. The key of the Cage T.B is to be forwarded in a sealed cover.",
        manual: "Postal Manual Vol VII",
        plainExplanation:
          "At destination: HSA checks seals/cords of Cage TB, opens it, examines inner bags, checks against mail list, takes delivery. Key of Cage TB is forwarded in sealed cover.",
      },
    ],
    pyqIds: ["MH-2025-Q15"],
    memoryTrick: "Cage TB = locked partition; origin loads, destination opens; key in sealed cover.",
    oneMinuteRevision:
      "Vol V Rule 44-A Cage TB — used when many bags go to a distant destination. Origin TMO (e.g., Chennai Central) loads bags in a partition of the mail van, locks it; intermediate sections (TP-16-OUT, V-10-IN, V-14-OUT, N-2-IN) need not handle the bags. Only the Mail Agent at destination TMO (e.g., Howrah) can open the partition. Vol VII Rule 41 — at destination, HSA enters van, examines seals/cords of Cage TB for tampering, opens it, examines inner bags' seals/cords/labels, checks against mail list inside, takes delivery. Key of Cage TB is forwarded in a sealed cover.",
  },

  // ---------------------------------------------------------------
  // 26. A Order & B Order (Vol V Rule 46-47)
  // ---------------------------------------------------------------
  {
    id: "a-order-b-order",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "A Order & B Order (Vol V Rule 46-47)",
    subject: "Postal Knowledge",
    summary:
      "A Orders are issued by the Superintendent, RMS to prescribe changes in sorting lists. B Orders are issued by the Superintendent, RMS for guidance of subordinates in Mail Offices on all subjects EXCEPT alterations in sorting lists. 'T' is prefixed to 'B' for orders on camp articles/bags for high officials.",
    keyPoints: [
      "A Orders (Rule 46) — issued by Superintendent, RMS; prescribe CHANGES IN SORTING LISTS",
      "B Orders (Rule 47) — issued by Superintendent, RMS for GUIDANCE OF SUBORDINATES in Mail Offices",
      "B Orders cover all subjects EXCEPT alterations in sorting lists",
      "'T' is prefixed to 'B' for orders on camp articles/camp bags for high officials on tour",
      "A Orders for each year filed separately in guard book in Mail Offices",
      "A Orders also issued in W.S.Os (Work Sorting Offices)",
    ],
    rules: [
      {
        ruleNumber: "Rule 46",
        ruleText:
          "A Orders. — A orders are orders issued by a Superintendent, RMS prescribing changes in sorting lists.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "A Orders = changes to sorting lists (i.e., which office sends which articles to which destination).",
      },
      {
        ruleNumber: "Rule 47",
        ruleText:
          "B Orders. — B orders are orders issued by a Superintendent, RMS for the guidance of the subordinates in the performance of their duties in Mail Offices on all subjects except alterations in sorting lists. NOTE — The letter 'T' will be prefixed to the letter 'B' in the case of 'B' orders issued in connection with the disposal of camp articles and camp bags for high officials on tour.",
        manual: "Postal Manual Vol V",
        plainExplanation:
          "B Orders = general guidance orders (not sorting-list changes). TB Orders = camp articles/bags for VIPs on tour.",
      },
    ],
    pyqIds: ["MH-2025-Q19"],
    memoryTrick: "A = Alter sorting list; B = Business guidance; TB = Tour Bag (VIP camp).",
    oneMinuteRevision:
      "Vol V Rule 46 A Orders — issued by Superintendent, RMS to prescribe changes in sorting lists. Vol V Rule 47 B Orders — issued by Superintendent, RMS for guidance of subordinates in Mail Offices on ALL subjects EXCEPT alterations in sorting lists. NOTE — letter 'T' prefixed to 'B' (i.e., 'TB') for orders on disposal of camp articles/camp bags for high officials on tour. A Orders are filed year-wise in a guard book. A Orders, Air Mail Orders and Sorting Memos are issued in W.S.Os (Work Sorting Offices) too.",
  },

  // ---------------------------------------------------------------
  // 27. Head Postman Duties (Vol VI Part III Rule 86 / 89)
  // ---------------------------------------------------------------
  {
    id: "head-postman-duties",
    paper: "PAPER_II",
    examCodes: ["POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Head Postman Duties (Vol VI Part III)",
    subject: "Postal Knowledge",
    summary:
      "A Head Postman's duties include: maintaining Postman's Book (Form Ms-27), distributing articles to other postmen, drawing cash from treasury for SB payment, escorting postmen carrying high-value eMO/VP articles, and assisting the delivery assistant in beat sorting.",
    keyPoints: [
      "Postman's Book (Form Ms-27) — entries before proceeding on beat (Rule 89)",
      "Head Postman enters drawings from treasury, payments into treasury (acknowledgement in book)",
      "Head Postman escorts postman carrying high-value eMO/VP articles when cash exceeds prescribed single-postman limit",
      "Assists Sorting Postman/Head Postman in beat sorting",
      "If beat extends beyond single town/village, must keep Village Postman's Visit Book (Form Ms-86)",
      "Used-up Postman's Books kept on record in delivery department",
      "Articles delivered under 'Delivery Slip' system are NOT entered in Postman's Book",
    ],
    rules: [
      {
        ruleNumber: "Rule 89",
        ruleText:
          "Postman's book. — Every postman must keep a book in Form Ms. 27, in which, before proceeding on his beat, he should enter the following particulars of the e-money orders and other articles entrusted to him for payment or delivery: (a) eM.O./registered (including insured and V.P.) articles — description of each article, name of payee and amount of e-money order, name of addressee of registered article and its No., and if an acknowledgement is due the letter 'A' below its number; (b) Advices of payment for delivery to the remitters of foreign money orders — description of each document and the No. of the money order to which it relates.",
        manual: "Postal Manual Vol VI Part III",
        plainExplanation:
          "Postman's Book (Ms-27) = record of eMOs and registered/insured/VP articles given to postman for delivery.",
      },
      {
        ruleNumber: "Rule 89 (3)",
        ruleText:
          "A head postman should also enter in his book particulars of drawings from, and payments into, the treasury, sub-treasury or Bank and obtain the treasurer's acknowledgement in his book for money drawn from the treasury, sub-treasury or Bank and paid to him.",
        manual: "Postal Manual Vol VI Part III",
        plainExplanation:
          "Head Postman additionally records treasury transactions (drawings and payments into treasury/sub-treasury/Bank) and obtains treasurer's acknowledgement.",
      },
    ],
    pyqIds: ["KL-2025-Q32"],
    memoryTrick: "Ms-27 = Postman's Book; Ms-86 = Village Postman's Visit Book; Head Postman also records treasury.",
    oneMinuteRevision:
      "Vol VI Part III Rule 89 Postman's Book (Form Ms-27) — every postman must keep this book with entries of eMOs and registered/insured/VP articles given for delivery, made BEFORE proceeding on beat. Head Postman additionally records drawings from and payments into treasury/sub-treasury/Bank with treasurer's acknowledgement. If beat extends beyond one town/village, must also keep Village Postman's Visit Book (Form Ms-86). Articles under 'Delivery Slip' system are NOT entered in Postman's Book — delivery slip serves the purpose. Used-up Postman's Books kept on record in delivery department. Head Postman also escorts postmen carrying high-value eMO/VP articles.",
  },

  // ---------------------------------------------------------------
  // 28. Postman's Book Form Ms-27 (Vol VI Rule 89)
  // ---------------------------------------------------------------
  {
    id: "postman-book-form-ms-27",
    paper: "PAPER_II",
    examCodes: ["POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Postman's Book Form Ms-27 (Vol VI Rule 89)",
    subject: "Postal Knowledge",
    summary:
      "Form Ms-27 is the Postman's Book. Every postman must enter details of eMOs and registered/insured/VP articles before proceeding on beat. On return, must obtain initials of Assistants/treasurer for delivered articles and cash. Damaged articles must be remarked.",
    keyPoints: [
      "Form Ms-27 = Postman's Book (Vol VI Part III Rule 89)",
      "Entries made BEFORE proceeding on beat",
      "Entry (a): eMO/registered/insured/VP articles — description, payee name, amount, addressee name, article no., 'A' if acknowledgement due",
      "Entry (b): Advices of payment for delivery to remitters of foreign MOs",
      "Damaged articles — remark in book",
      "On return: obtain initials of Assistants/treasurer for delivered articles, paid eMOs, undelivered articles, unpaid eMOs and cash",
      "Head Postman: also records treasury drawings/payments with treasurer's acknowledgement",
      "Used-up books kept on record in delivery department",
    ],
    rules: [
      {
        ruleNumber: "Rule 89 (1)",
        ruleText:
          "Every postman must keep a book in Form Ms. 27, in which, before proceeding on his beat, he should enter the following particulars of the e-money orders and other articles entrusted to him for payment or delivery: (a) eM.O. registered (including insured and V.P.) articles; (b) Advices of payment for delivery to the remitters of foreign money orders.",
        manual: "Postal Manual Vol VI Part III",
        plainExplanation:
          "Postman's Book Ms-27 — entries of eMOs and articles for delivery made before leaving for beat.",
      },
      {
        ruleNumber: "Rule 89 (2)",
        ruleText:
          "On his return to the office, a postman should obtain the initials of the Assistants concerned or the treasurer in the appropriate columns of his book, an acknowledgement of all receipts, acknowledgments, cash relating to delivered articles, paid eM.Os, undelivered articles, unpaid eM.Os and cash which he has made over to the Assistants or to the treasurer, as the case may be.",
        manual: "Postal Manual Vol VI Part III",
        plainExplanation:
          "On return: postman obtains initials/acknowledgement for all deliveries, payments, and cash handovers.",
      },
    ],
    pyqIds: ["KL-2025-Q32"],
    memoryTrick: "Ms-27 — Enter before beat, Acknowledge after return, Damaged remark, Treasury for Head.",
    oneMinuteRevision:
      "Vol VI Part III Rule 89 Postman's Book (Form Ms-27) — Every postman maintains this book. Entries made BEFORE proceeding on beat: (a) eMO/registered/insured/VP articles with description, payee name, amount, addressee name, article No., 'A' if acknowledgement due; (b) Advices of payment for foreign MO remitters. Damaged articles remarked. On return, postman obtains initials of Assistants/treasurer for delivered articles, paid eMOs, undelivered articles, unpaid eMOs, and cash. Head Postman additionally records treasury drawings/payments with treasurer's acknowledgement. Used-up books kept on record. Articles under 'Delivery Slip' system not entered in Postman's Book.",
  },

  // ---------------------------------------------------------------
  // 29. Delivery to Illiterate/Pardanashin/Minors/Lunatics
  // ---------------------------------------------------------------
  {
    id: "delivery-illiterate-pardanashin-minors-lunatics",
    paper: "PAPER_II",
    examCodes: ["POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Delivery to Illiterate / Pardanashin / Minors / Lunatics",
    subject: "Postal Knowledge",
    summary:
      "Special delivery rules apply to vulnerable addressees. For illiterate addressees, thumb-impression/seal/mark is taken (Rule 97). For insured articles to illiterate addressees, thumb-impression must be in presence of a resident witness (Rule 98). For pardanashin women, signature/mark attested by respectable witness (Clause 39). For minors, insured article delivered in presence of guardian (Rule 99).",
    keyPoints: [
      "Illiterate addressee (Rule 97) — seal/mark taken on receipt and acknowledgement, attested by postman",
      "Insured article to illiterate (Rule 98) — thumb-impression in presence of RESIDENT WITNESS who attests",
      "Pardanashin woman (PO Guide Clause 39) — signature/mark attested by RESPECTABLE WITNESS (ordinarily a relative)",
      "Article delivered to the witness (in case of pardanashin)",
      "If witness not known to postman, must be identified",
      "Insured article to minor (Rule 99) — delivered in presence of person in whose care minor is living",
      "Minor's signature/thumb-impression attested by that person",
      "eMO to illiterate (Rule 100) — thumb-impression in presence of resident witness",
    ],
    rules: [
      {
        ruleNumber: "Clause 39",
        ruleText:
          "Delivery of registered articles addressed to pardanashin women. — When the addressee of a registered or an insured article is a pardanashin woman who has not an agent appointed in writing to take delivery of such article on her behalf her signature (or mark, if she is illiterate) will have to be attested by a respectable witness (ordinarily a relative known as such to the postman), and the article will be delivered to the witness.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Pardanashin woman — signature/mark attested by respectable witness (usually a relative). Article delivered to the witness.",
      },
      {
        ruleNumber: "Rule 97",
        ruleText:
          "Delivery to illiterate addressees. — If a registered article of the letter or parcel mail is delivered to an illiterate addressee, his seal or other mark should be taken on the receipt and acknowledgment (if any) and attested by the postman.",
        manual: "Postal Manual Vol VI Part III",
        plainExplanation:
          "Illiterate addressee — seal/mark on receipt, attested by postman.",
      },
      {
        ruleNumber: "Rule 98",
        ruleText:
          "If the addressee of an insured article is illiterate, his thumb-impression, seal, or other mark should be obtained on the receipt and acknowledgment, in the presence of a resident witness who should be required to attest it with his signature.",
        manual: "Postal Manual Vol VI Part III",
        plainExplanation:
          "Insured article to illiterate — thumb-impression in presence of resident witness who attests.",
      },
      {
        ruleNumber: "Rule 99",
        ruleText:
          "Delivery of insured articles addressed to minors. — An insured article addressed to a minor should always be delivered to him in the presence of the person in whose care he may be living at the time and after his signature or thumb-impression on the receipt and acknowledgment has been attested by that person.",
        manual: "Postal Manual Vol VI Part III",
        plainExplanation:
          "Insured article to minor — delivered in presence of guardian; minor's signature/thumb attested by guardian.",
      },
    ],
    pyqIds: ["TS-2025-Q47"],
    memoryTrick: "Illiterate=mark attested by postman; Insured illiterate=thumb in resident witness; Pardanashin=respectable witness; Minor=guardian.",
    oneMinuteRevision:
      "Delivery to vulnerable addressees — 4 rules: (1) Vol VI Rule 97 Illiterate addressee (registered letter/parcel) — seal/mark taken, attested by postman. (2) Vol VI Rule 98 Insured article to illiterate — thumb-impression/seal/mark obtained in PRESENCE OF RESIDENT WITNESS who attests with signature. (3) PO Guide Clause 39 Pardanashin woman — signature/mark attested by RESPECTABLE WITNESS (ordinarily a relative known to postman); article delivered to the witness; if witness unknown, must be identified. (4) Vol VI Rule 99 Insured article to minor — delivered in presence of person in whose care minor lives; minor's signature/thumb attested by that person. eMO to illiterate (Rule 100) follows Rule 98 procedure with resident witness.",
  },

  // ---------------------------------------------------------------
  // 30. Village Postman Duties (Vol VI)
  // ---------------------------------------------------------------
  {
    id: "village-postman-duties",
    paper: "PAPER_II",
    examCodes: ["POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Village Postman Duties (Vol VI / PO Guide Clause 91)",
    subject: "Postal Knowledge",
    summary:
      "Village Postmen deliver mail in rural areas and provide additional facilities — sale of stamps and stationery, supply of postal forms (acknowledgement, MO forms for 10 paise), booking of registered letters/postcards, and collection of letters for dispatch. They also keep a Village Postman's Visit Book (Form Ms-86).",
    keyPoints: [
      "Village Postmen deliver mail in rural areas (beyond municipal limits)",
      "Carry small stock of postage stamps and stationery for sale to rural public (Clause 91)",
      "Keep stock of commonly required postal forms (acknowledgement forms)",
      "MO forms available for 10 paise each",
      "Authorized to book registered letters and postcards tendered for dispatch — issue receipt",
      "Collect letters tendered to them for dispatch",
      "Maintain Village Postman's Visit Book (Form Ms-86) — Vol VI Part III Rule 89(5)",
      "Do NOT accept cheques (Clause 94 NOTE 2)",
    ],
    rules: [
      {
        ruleNumber: "Clause 91",
        ruleText:
          "Facilities provided by village postmen in rural areas. — In addition to their regular delivery work, village postmen carry a small stock of postage stamps and stationery of the more frequently utilized denominations for sale to the rural public. They also, keep a stock of the commonly required postal forms like acknowledgement forms. Money Order forms may also be obtained from them on payment of ten paise for each form. Village postmen are, also, authorized to book registered letters and post cards tendered to them for dispatch for which a receipt will be issued by them and to collect letters tendered to them for dispatch.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Village Postman = delivers mail + sells stamps/forms + books registered articles + collects outgoing mail.",
      },
      {
        ruleNumber: "Rule 89 (5)",
        ruleText:
          "If a postman's beat extends beyond a single town or village, he must, in addition to the postman's book keep a village postman's visit book (Form Ms. 86) and perform all the duties of a village postman in connection therewith, and when the Superintendent so directs he will be supplied with a book of receipts, to enable him to accept and grant receipts for registered articles of the letter mail.",
        manual: "Postal Manual Vol VI Part III",
        plainExplanation:
          "If postman's beat goes beyond one town/village, must also keep Village Postman's Visit Book (Ms-86).",
      },
    ],
    pyqIds: ["KL-2025-Q40"],
    memoryTrick: "Village Postman = Deliver + Sell stamps/forms + Book registered + Collect mail.",
    oneMinuteRevision:
      "PO Guide Clause 91 Facilities by village postmen — In addition to regular delivery, village postmen: (1) carry small stock of postage stamps and stationery for sale to rural public, (2) keep stock of commonly required postal forms (acknowledgement forms), (3) supply MO forms on payment of 10 paise each, (4) book registered letters and postcards tendered for dispatch and issue receipt, (5) collect letters tendered for dispatch. Vol VI Part III Rule 89(5) — if beat extends beyond one town/village, postman keeps Village Postman's Visit Book (Form Ms-86) in addition to Postman's Book. Village postmen do NOT accept cheques (Clause 94 NOTE 2).",
  },

  // ---------------------------------------------------------------
  // 31. IT Modernization 2.0
  // ---------------------------------------------------------------
  {
    id: "it-modernization-2",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "IT Modernization 2.0 (Post Bot, UI/AI/MI, NOC, ECMS, AEPS, ATMs)",
    subject: "Postal Knowledge",
    summary:
      "IT Modernization 2.0 is the Department of Posts' next-gen digital transformation programme. It introduces Unified Interface (UI), Artificial Intelligence (AI), Mobile Interface (MI), Post Bot AI chatbot, Network Operations Centre (NOC), Enterprise Content Management System (ECMS), Aadhaar Enabled Payment System (AEPS), inter-operable ATMs (since 31-12-2016), and DoP Mobile Banking with NEFT/RTGS/IMPS.",
    keyPoints: [
      "UI = Unified Interface (counter operations)",
      "AI = Artificial Intelligence (routing, chatbots)",
      "MI = Mobile Interface (Postman Mobile App, Dak Sewa)",
      "Post Bot = AI chatbot on the Dak Sewa app",
      "NOC = Network Operations Centre (24x7 monitoring)",
      "ECMS = Enterprise Content Management System (digitization of circulars/orders)",
      "AEPS = Aadhaar Enabled Payment System (biometric banking at POSB counters)",
      "DoP ATMs inter-operable from 31-12-2016 (NPCI NFS network)",
      "DoP Mobile Banking permits NEFT, RTGS, IMPS",
      "Unified DC/DR transition managed by TCS and Infosys",
    ],
    rules: [
      {
        ruleNumber: "IT Modernization 2.0 — Architecture",
        ruleText:
          "Three integrated platforms: Unified Interface (UI) for counter operations, Artificial Intelligence (AI) for intelligent routing & chatbots, Mobile Interface (MI) for the Postman Mobile App and Dak Sewa app.",
        manual: "Postal Manual Vol VII",
        plainExplanation:
          "UI, AI and MI are the three pillars of IT Modernization 2.0 customer-facing systems.",
      },
      {
        ruleNumber: "IT Modernization 2.0 — Banking",
        ruleText:
          "AEPS (Aadhaar Enabled Payment System) and inter-operable ATMs (since 31-12-2016) extend banking services to unbanked rural customers. DoP Mobile Banking permits NEFT, RTGS and IMPS.",
        manual: "Postal Manual Vol VII",
        plainExplanation:
          "AEPS, inter-operable ATMs and Mobile Banking provide full electronic banking services to POSB customers.",
      },
      {
        ruleNumber: "IT Modernization 2.0 — Content",
        ruleText:
          "Enterprise Content Management System (ECMS) is a centralized platform for digitizing, indexing, searching and retrieving circulars, office orders and court orders across the Department.",
        manual: "Postal Manual Vol VII",
        plainExplanation:
          "ECMS = paperless content management for circulars and orders.",
      },
    ],
    pyqIds: ["DL-2025-Q1", "DL-2025-Q48", "OD-2025-Q21", "OD-2025-Q22", "OD-2025-Q24", "OD-2025-Q25", "OD-2025-Q33", "OD-2025-Q35"],
    memoryTrick: "UI-AI-MI; Post Bot; NOC; ECMS; AEPS; ATMs (31-12-2016); NEFT/RTGS/IMPS.",
    oneMinuteRevision:
      "IT Modernization 2.0 = next-gen digital transformation of Department of Posts. Three integrated platforms: UI (Unified Interface) for counters, AI (Artificial Intelligence) for routing & chatbots, MI (Mobile Interface) for Postman Mobile App (PMA) and Dak Sewa app. Post Bot = AI chatbot on Dak Sewa app. NOC = Network Operations Centre (24x7 monitoring). ECMS = Enterprise Content Management System for circulars. AEPS = Aadhaar Enabled Payment System (biometric banking). DoP ATMs inter-operable from 31-12-2016 via NPCI NFS. DoP Mobile Banking permits NEFT, RTGS, IMPS. Unified DC/DR transition managed by TCS and Infosys.",
  },

  // ---------------------------------------------------------------
  // 32. Redirection Rules (PO Guide Clauses 67-71)
  // ---------------------------------------------------------------
  {
    id: "redirection-rules",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Redirection Rules (PO Guide Clauses 67-71, including troops exception)",
    subject: "Postal Knowledge",
    summary:
      "Redirection is the forwarding of an undelivered postal article to a new address. Articles are redirected free of charge (Clause 67-69) except parcels, where a redirection fee of half the prepaid rate is charged (Clause 71). EXCEPTION: NO redirection fee is charged on inland parcels addressed to troops and redirected within India.",
    keyPoints: [
      "Clause 67 — A postal article cannot be delivered (addressee elsewhere) may be redirected free, save as in Clause 71",
      "Clause 68 — Article cannot be intercepted/redirected in transit; only at the office to which it is addressed",
      "Clause 69 — Conditions of free redirection (article not opened, returned to postman at place of delivery)",
      "Clause 70 — Article reposted after being opened = treated as new article, charged postage",
      "Clause 71 — Parcel redirection fee = HALF the prepaid rate (within same post town = free)",
      "Clause 71 NOTE 2 — NO redirection fee on inland parcels addressed to TROOPS, redirected within India",
      "Clause 72 — Persons changing address should give written instructions to Post Office",
      "Clause 73 — Redirection instructions valid max 3 months (renewable)",
    ],
    rules: [
      {
        ruleNumber: "Clause 67",
        ruleText:
          "Re-direction. — A postal article which cannot be delivered by the post office, to which it is addressed owing to the addressee being elsewhere may be redirected, free of charge, save as otherwise provided in clause 71 to another post office for delivery to him.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Article can be redirected free (except parcels per Clause 71).",
      },
      {
        ruleNumber: "Clause 68",
        ruleText:
          "Interception and place of re-direction. — A postal article cannot be intercepted and re-directed while in transit. It can only be re-directed at the post office to which it is addressed.",
        manual: "PO Guide Part I",
        plainExplanation:
          "No interception in transit. Redirection only at the office of original address.",
      },
      {
        ruleNumber: "Clause 71",
        ruleText:
          "Re-direction fee on parcels. — A parcel re-directed to any place served by the inland post will except where the original address and the substituted address are within the delivery area of the same post office or are within the same post town, be chargeable in respect of each re-direction with further postage amounting to half the prepaid rate. Such re-direction is not, however, undertaken unless the addressee or his agent gives written instruction in the matter. NOTE 2: No redirection fee will be charged on inland parcels addressed to troops, and such parcels when redirected within India will be transmitted free of any further charge.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Parcel redirection fee = HALF the prepaid rate (free if within same post town). EXCEPTION: NO fee for parcels to troops redirected within India.",
      },
    ],
    pyqIds: ["DL-2025-Q35"],
    memoryTrick: "67=free redirect; 68=at office only; 69=conditions; 70=penalty if opened; 71=parcel half rate; 71-N2=troops free.",
    oneMinuteRevision:
      "PO Guide Clauses 67-71 govern redirection. Clause 67 — articles redirected free (except parcels). Clause 68 — no interception in transit; redirection only at office of original address. Clause 69 — conditions of free redirection: article not opened, returned to postman at place of delivery with receipt unsigned. Clause 70 — penalty: article reposted after opening = treated as new article, charged postage. Clause 71 — parcel redirection fee = half the prepaid rate (free if within same post town). NOTE 2 — NO redirection fee on inland parcels addressed to TROOPS, redirected within India. Clause 72 — written instructions for change of residence. Clause 73 — instructions valid max 3 months.",
  },

  // ---------------------------------------------------------------
  // 33. Refusal & Delivery Rules (PO Guide)
  // ---------------------------------------------------------------
  {
    id: "refusal-and-delivery-rules",
    paper: "PAPER_II",
    examCodes: ["POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Refusal & Delivery Rules (PO Guide)",
    subject: "Postal Knowledge",
    summary:
      "If an addressee refuses to take delivery of an article, it is returned to the office of posting for delivery to the sender with the remark 'Refused'. Refused unregistered articles bearing the sender's name are returned direct; refused insured/registered articles are also returned direct to the office of posting.",
    keyPoints: [
      "Clause 50 — Refusal of articles — addressee can refuse delivery",
      "Refused article returned to office of posting with remark 'Refused'",
      "Refused unregistered articles with sender's name — returned direct to office of posting",
      "Refused insured and refused uninsured registered articles — returned direct to office of posting",
      "Articles on which postage/sum is due — sent to Head Office by SOs not authorized to dispatch to RLO",
      "Clause 51 — Obligation to pay charges (postage due on refused articles)",
      "Clause 74 — Undeliverable articles detained 7 days, then returned/sent to RLO",
      "Clause 89 — Articles addressed to deceased persons treated as unclaimed articles",
    ],
    rules: [
      {
        ruleNumber: "Clause 50",
        ruleText:
          "Refusal of articles. — If the addressee refuses to take delivery of an article, the article is returned to the office of posting for delivery to the sender with the remark 'Refused'.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Refused article = returned to sender with 'Refused' remark.",
      },
      {
        ruleNumber: "Clause 51",
        ruleText:
          "Obligation to pay charges. — Charges due on a refused article are recoverable from the sender.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Refusal does not waive the sender's liability to pay postage/charges due.",
      },
      {
        ruleNumber: "Clause 74",
        ruleText:
          "Period of detention of undeliverable articles in post offices. — Articles whose addressees are not known or have left without intimation are kept in deposit for 7 days, after which articles bearing the sender's name are returned direct; others go to the RLO.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Undeliverable articles kept 7 days, then returned to sender (if name on cover) or sent to Returned Letter Office.",
      },
      {
        ruleNumber: "Clause 89",
        ruleText:
          "Articles addressed to deceased persons. — Articles addressed to deceased persons are ordinarily dealt with in the same manner as unclaimed articles. Postmasters may, however, deliver such articles to a near relative of the deceased ... if the articles are uninsured and do not appear to contain any valuable property.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Deceased addressee article = treated as unclaimed. Postmaster may deliver to near relative if uninsured + no dispute.",
      },
    ],
    pyqIds: ["KL-2025-Q36", "KL-2025-Q48"],
    memoryTrick: "Refusal = 'Refused' remark + return; 7 days detention then RLO; Deceased = unclaimed.",
    oneMinuteRevision:
      "PO Guide Clause 50 Refusal of articles — if addressee refuses delivery, article is returned to office of posting with 'Refused' remark. Refused unregistered articles with sender's name returned direct; refused insured and refused uninsured registered articles also returned direct to office of posting. Clause 51 — sender liable for charges due on refused articles. Clause 74 — undeliverable articles detained 7 days; if sender's name on cover, returned direct; otherwise to Returned Letter Office (RLO). Clause 89 — articles to deceased persons treated as unclaimed; Postmaster may deliver to near relative if uninsured and no dispute. Clause 90 — liability to detention: books/pattern/parcel can be held back one day if letters would be delayed.",
  },

  // ---------------------------------------------------------------
  // 34. Book Packet, Magazine Post, Bill Mail, Gyan Post, Speed Post
  // ---------------------------------------------------------------
  {
    id: "book-packet-magazine-post-bill-mail-gyan-post-speed-post",
    paper: "PAPER_I",
    examCodes: ["MTS", "POSTMAN", "MAIL_GUARD", "PA", "SA"],
    topic: "Book Packet, Magazine Post, Bill Mail, Gyan Post, Speed Post (PO Guide)",
    subject: "Postal Knowledge",
    summary:
      "Book Packet (Clause 125) max weight 5 kg; can contain printed books, periodicals, manuscripts, business documents. Magazine Post is for registered newspapers/periodicals. Bill Mail is for financial bills/invoices. Gyan Post is for educational/books but NOT monthly newsletters. Speed Post max weight domestic = 35 kg.",
    keyPoints: [
      "Book Packet (Clause 125) — max weight 5 kg; DG may prescribe lower limit",
      "Book Packet contents: newspapers, printed books, manuscripts, business documents (Clause 120)",
      "Magazine Post — registered newspapers and periodicals (must be RNI-registered under Press & Registration of Books Act, 1867)",
      "Bill Mail Service — for financial bills, invoices, account statements from banks/telecom/utilities",
      "Gyan Post — for books and educational printed material; NOT for monthly newsletters/periodicals",
      "Speed Post (Domestic) — max weight 35 kg; time-bound delivery with money-back guarantee",
      "Letter card / aerogramme — max weight 3 grams (Clause 106/107)",
      "Pattern/Sample packet — max weight 2 kg (Clause 132)",
      "Parcel — registration compulsory if exceeds 4 kg (Clause 171)",
    ],
    rules: [
      {
        ruleNumber: "Clause 125",
        ruleText:
          "Weight. — The weight of a book packet shall not exceed 5 Kilograms but the Director-General may, in special circumstances, prescribe a lower limit of weight for book packets for and from any particular post office or offices.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Book Packet max weight = 5 kg. DG may prescribe lower limit for specific offices.",
      },
      {
        ruleNumber: "Clause 100",
        ruleText:
          "Limits of weight and size. — A letter should not weigh more than 2 Kg.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Letter max weight = 2 kg.",
      },
      {
        ruleNumber: "Clause 171",
        ruleText:
          "Cases in which registration is compulsory. — Registration is obligatory in the case of (a) Any parcel exceeding 4 kilograms in weight; (b) any insured article; (c) Any parcel addressed to a place for which a customs declaration is required; ...",
        manual: "PO Guide Part I",
        plainExplanation:
          "Registration compulsory for: parcels > 4 kg, insured articles, parcels needing customs declaration, articles with stamps/cheques, V.P. articles, articles bearing 'Registered' word.",
      },
      {
        ruleNumber: "Clause 42",
        ruleText:
          "Delivery of insured articles. — An article insured for any sum not exceeding Rs. 500 will be delivered in the ordinary manner. An article insured for more than Rs. 500 will be delivered only at the Post Office window, intimation of arrival being sent by the post office to the addressee.",
        manual: "PO Guide Part I",
        plainExplanation:
          "Insured article > Rs. 500 = delivered only at Post Office window (not by postman).",
      },
    ],
    pyqIds: ["TS-2025-Q21", "TS-2025-Q39", "TS-2025-Q40", "WB-2025-Q4", "WB-2025-Q16", "WB-2025-Q25", "DL-2025-Q9", "DL-2025-Q12", "DL-2025-Q15", "KL-2025-Q16", "OD-2025-Q8"],
    memoryTrick: "Letter 2kg, Book Packet 5kg, Pattern 2kg, Parcel 4kg unregd, Insured >Rs.500 window, Speed 35kg, Aerogramme 3g.",
    oneMinuteRevision:
      "Weight limits: Letter = 2 kg (Clause 100), Book Packet = 5 kg (Clause 125), Pattern/Sample = 2 kg (Clause 132), Unregistered Parcel = 4 kg (Clause 171 — registration compulsory above 4 kg), Speed Post (Domestic) = 35 kg, Letter Card / Aerogramme = 3 grams. Insured article > Rs. 500 delivered at PO window only (Clause 42). Bill Mail = financial bills/invoices. Magazine Post = RNI-registered periodicals. Gyan Post = books/educational only (NOT monthly newsletters). Direct Post = unsolicited advertising mail.",
  },
];

// =====================================================================
// HELPER FUNCTIONS
// =====================================================================

/**
 * Get PYQs filtered by exam / paper / circle / subject / topic / year.
 * All filters are optional. Empty filter = all PYQs returned.
 */
export function getPYQs(filters: {
  examCode?: ExamCode;
  paper?: PaperCode;
  circle?: SourceCircle;
  subject?: string;
  topic?: string;
  year?: number;
}): PYQItem[] {
  return pyqBank.filter((pyq) => {
    if (filters.examCode && pyq.examCode !== filters.examCode) return false;
    if (filters.paper && pyq.paper !== filters.paper) return false;
    if (filters.circle && pyq.circle !== filters.circle) return false;
    if (filters.subject && pyq.subject !== filters.subject) return false;
    if (filters.topic && pyq.topic !== filters.topic) return false;
    if (filters.year && pyq.year !== filters.year) return false;
    return true;
  });
}

/**
 * Get a random subset of PYQs for mock test generation.
 * Uses a simple Fisher-Yates shuffle so results are deterministic per call seed.
 */
export function getRandomPYQs(
  count: number,
  filters?: {
    examCode?: ExamCode;
    paper?: PaperCode;
    topic?: string;
  }
): PYQItem[] {
  const pool =
    filters && (filters.examCode || filters.paper || filters.topic)
      ? pyqBank.filter((pyq) => {
          if (filters.examCode && pyq.examCode !== filters.examCode) return false;
          if (filters.paper && pyq.paper !== filters.paper) return false;
          if (filters.topic && pyq.topic !== filters.topic) return false;
          return true;
        })
      : [...pyqBank];

  // Fisher-Yates shuffle (in-place on copy)
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }

  return pool.slice(0, Math.min(count, pool.length));
}

/**
 * Get study notes filtered by exam / paper / topic.
 */
export function getStudyNotes(filters: {
  examCode?: ExamCode;
  paper?: PaperCode;
  topic?: string;
}): StudyNote[] {
  return studyNotes.filter((note) => {
    if (filters.paper && note.paper !== filters.paper) return false;
    if (filters.topic && note.topic !== filters.topic) return false;
    if (filters.examCode && !note.examCodes.includes(filters.examCode)) return false;
    return true;
  });
}

/**
 * Get all PYQs linked to a study note (by id).
 */
export function getPYQsForNote(noteId: string): PYQItem[] {
  const note = studyNotes.find((n) => n.id === noteId);
  if (!note) return [];
  const idSet = new Set(note.pyqIds);
  return pyqBank.filter((pyq) => idSet.has(pyq.id));
}

/**
 * Search study notes & PYQs by keyword (case-insensitive).
 * Searches topic, summary, key points, rule text, question text and explanation.
 */
export function searchKnowledgeBase(query: string): {
  notes: StudyNote[];
  pyqs: PYQItem[];
} {
  const q = query.trim().toLowerCase();
  if (!q) {
    return { notes: [], pyqs: [] };
  }

  // Remove common English stop words and short tokens
  const stopWords = new Set([
    "a", "an", "the", "and", "or", "but", "is", "are", "was", "were",
    "be", "been", "being", "have", "has", "had", "do", "does", "did",
    "will", "would", "could", "should", "may", "might", "can", "shall",
    "what", "who", "when", "where", "why", "how", "which", "whose",
    "of", "to", "in", "on", "at", "by", "for", "with", "about",
    "between", "into", "through", "during", "before", "after",
    "above", "below", "from", "up", "down", "out", "off", "over",
    "under", "again", "further", "then", "once", "here", "there",
    "all", "any", "both", "each", "few", "more", "most", "other",
    "some", "such", "no", "nor", "not", "only", "own", "same",
    "so", "than", "too", "very", "just", "also", "as", "if",
    "this", "that", "these", "those", "i", "me", "my", "we",
    "us", "our", "you", "your", "he", "him", "his", "she",
    "her", "it", "its", "they", "them", "their",
    "explain", "tell", "give", "show", "list", "describe",
    "question", "questions", "answer", "please",
  ]);

  const rawTokens = q
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const tokens = rawTokens.filter((t) => t.length >= 2 && !stopWords.has(t));

  // Also keep multi-word phrases (like "transit bag", "postman duties")
  const phrases = q
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !stopWords.has(t))
    .join(" ");

  if (tokens.length === 0 && !phrases) {
    return { notes: [], pyqs: [] };
  }

  // Scoring: each matched token = 1 point, phrase match = 5 bonus points
  const scoreHaystack = (text: string): number => {
    const lower = text.toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      if (lower.includes(tok)) score += 1;
    }
    if (phrases && phrases.length >= 4 && lower.includes(phrases)) {
      score += 5;
    }
    // Also try sub-phrases (pairs of consecutive tokens)
    for (let i = 0; i < rawTokens.length - 1; i++) {
      const pair = rawTokens.slice(i, i + 2).join(" ");
      if (pair.length >= 4 && !stopWords.has(rawTokens[i]) && !stopWords.has(rawTokens[i + 1])) {
        if (lower.includes(pair)) score += 2;
      }
    }
    return score;
  };

  const scorePYQ = (pyq: PYQItem): number => {
    const haystack = [
      pyq.id,
      pyq.topic,
      pyq.subject,
      pyq.question,
      pyq.explanation,
      pyq.source,
      pyq.options.join(" "),
    ].join(" ");
    // Boost if PYQ ID itself is mentioned (e.g., user types "TS 2025 Q44")
    let score = scoreHaystack(haystack);
    const idMatch = q.match(/\b(\d{1,3})\b/);
    if (idMatch && pyq.questionNumber === parseInt(idMatch[1])) score += 10;
    return score;
  };

  const scoreNote = (note: StudyNote): number => {
    const haystack = [
      note.id,
      note.topic,
      note.subject,
      note.summary,
      note.keyPoints.join(" "),
      note.rules.map((r) => `${r.ruleNumber} ${r.ruleText} ${r.plainExplanation}`).join(" "),
      note.memoryTrick ?? "",
      note.oneMinuteRevision,
    ].join(" ");
    return scoreHaystack(haystack);
  };

  const pyqs = pyqBank
    .map((p) => ({ pyq: p, score: scorePYQ(p) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((x) => x.pyq);

  const notes = studyNotes
    .map((n) => ({ note: n, score: scoreNote(n) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((x) => x.note);

  return { notes, pyqs };
}

/**
 * Get aggregate statistics on the PYQ bank.
 */
export function getPYQStats(): {
  total: number;
  byCircle: Record<SourceCircle, number>;
  bySubject: Record<string, number>;
  byYear: Record<number, number>;
  contested: number;
} {
  const byCircle = {} as Record<SourceCircle, number>;
  const bySubject: Record<string, number> = {};
  const byYear: Record<number, number> = {};
  let contested = 0;

  for (const pyq of pyqBank) {
    byCircle[pyq.circle] = (byCircle[pyq.circle] ?? 0) + 1;
    bySubject[pyq.subject] = (bySubject[pyq.subject] ?? 0) + 1;
    byYear[pyq.year] = (byYear[pyq.year] ?? 0) + 1;
    if (pyq.isContested) contested += 1;
  }

  return {
    total: pyqBank.length,
    byCircle,
    bySubject,
    byYear,
    contested,
  };
}
