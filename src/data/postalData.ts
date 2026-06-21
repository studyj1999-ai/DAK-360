/**
 * India Post DAK Platform - Comprehensive Knowledge Store
 * Covers all departmental exams: GDS to MTS, Postman, Mail Guard, PA/SA, IP, ASP
 */

export interface PostalExam {
  id: string;
  code: string;
  name: string;
  fullName: string;
  shortName: string;
  icon: string;
  color: string;
  description: string;
  eligibility: string;
  examPattern: {
    papers: string;
    questions: string;
    duration: string;
    maxMarks: string;
    qualifying: string;
  };
  syllabus: {
    paper: string;
    weightage: string;
    topics: { name: string; subtopics: string[] }[];
  }[];
  salary: string;
  careerNext: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Highly Competitive";
  vacancies2024: string;
}

export const postalExams: PostalExam[] = [
  {
    id: "gds-to-mts",
    code: "GDS-MTS",
    name: "GDS to MTS",
    fullName: "Gramin Dak Sevak to Multi-Tasking Staff",
    shortName: "GDS→MTS",
    icon: "📦",
    color: "#dc2626",
    description:
      "Departmental examination for promotion of Gramin Dak Sevaks to the Multi-Tasking Staff (MTS) cadre. This is the first rung of regular departmental absorption for GDS officials.",
    eligibility:
      "Gramin Dak Sevaks (GDS) engaged on regular basis with minimum 3 years of continuous service as on 1st January of the examination year. Age limit: 50 years (relaxable for SC/ST). Must have passed Matriculation.",
    examPattern: {
      papers: "Single Paper",
      questions: "100 MCQs",
      duration: "120 minutes",
      maxMarks: "100 marks",
      qualifying: "40% for General, 35% for SC/ST/OBC",
    },
    syllabus: [
      {
        paper: "Paper-I: General Knowledge & Postal Knowledge",
        weightage: "60 marks",
        topics: [
          {
            name: "Postal Knowledge",
            subtopics: [
              "PO Guide Part I - Inland Post Rules",
              "Postal Manual Volume V - General Regulations",
              "Postal Manual Volume VI - Working of Post Offices",
              "Types of Mail: Letters, Postcards, Parcels",
              "Registration and Insurance Procedures",
              "Money Order Operations",
              "Savings Bank (POSB) Operations",
            ],
          },
          {
            name: "General Knowledge",
            subtopics: [
              "Indian Geography",
              "Indian Polity & Constitution",
              "Indian History (Ancient, Medieval, Modern)",
              "General Science (Physics, Chemistry, Biology)",
              "Current Affairs (last 6 months)",
              "Books & Authors",
              "Sports & Awards",
            ],
          },
          {
            name: "Mathematics",
            subtopics: [
              "Number System",
              "Percentages & Profit-Loss",
              "Simple & Compound Interest",
              "Time & Work",
              "Ratio & Proportion",
              "Average",
            ],
          },
        ],
      },
      {
        paper: "Paper-II: Local Language & Computer Knowledge",
        weightage: "40 marks",
        topics: [
          {
            name: "Local Language",
            subtopics: [
              "Grammar",
              "Vocabulary",
              "Comprehension",
              "Letter Writing",
              "Translation (English ↔ Regional Language)",
            ],
          },
          {
            name: "Computer Knowledge",
            subtopics: [
              "MS Office (Word, Excel, PowerPoint)",
              "Internet & Email",
              "Computer Hardware Basics",
              "Operating Systems",
              "Networking Fundamentals",
            ],
          },
        ],
      },
    ],
    salary: "₹19,900 - ₹63,200 (Level 1)",
    careerNext: "Postman / Mail Guard / PA-SA",
    difficulty: "Beginner",
    vacancies2024: "≈ 3,500+",
  },
  {
    id: "postman",
    code: "PM",
    name: "Postman",
    fullName: "Postman / Postwoman Direct Recruitment",
    shortName: "POSTMAN",
    icon: "✉️",
    color: "#ea580c",
    description:
      "Direct recruitment examination for the post of Postman in Department of Posts. Postmen are the front-line delivery staff responsible for last-mile mail delivery.",
    eligibility:
      "Matriculation (10th pass) from a recognized board. Age: 18-27 years (relaxation: SC/ST +5, OBC +3, PwD +10). Local language knowledge mandatory.",
    examPattern: {
      papers: "Single Paper (Computer Based)",
      questions: "100 MCQs",
      duration: "90 minutes",
      maxMarks: "100 marks",
      qualifying: "Category-wise cut-off, no negative marking in some circles",
    },
    syllabus: [
      {
        paper: "Section A: General Knowledge",
        weightage: "25 marks",
        topics: [
          {
            name: "Indian Geography",
            subtopics: [
              "Physical Geography",
              "Rivers & Mountains",
              "States & Capitals",
              "Union Territories",
            ],
          },
          {
            name: "Polity & History",
            subtopics: [
              "Constitution of India",
              "Fundamental Rights & Duties",
              "Freedom Struggle",
              "Important Battles & Treaties",
            ],
          },
          {
            name: "Current Affairs",
            subtopics: [
              "National Events (last 12 months)",
              "International News",
              "Sports",
              "Government Schemes",
            ],
          },
        ],
      },
      {
        paper: "Section B: Mathematics",
        weightage: "25 marks",
        topics: [
          {
            name: "Arithmetic",
            subtopics: [
              "Number System",
              "LCM & HCF",
              "Decimals & Fractions",
              "Percentages",
              "Profit, Loss & Discount",
              "Simple & Compound Interest",
            ],
          },
          {
            name: "Mensuration & Time",
            subtopics: [
              "Time & Work",
              "Speed, Time & Distance",
              "Ratio & Proportion",
              "Average",
              "Mensuration (2D, 3D)",
            ],
          },
        ],
      },
      {
        paper: "Section C: English",
        weightage: "25 marks",
        topics: [
          {
            name: "Grammar",
            subtopics: [
              "Articles & Prepositions",
              "Tenses",
              "Voice & Narration",
              "Synonyms & Antonyms",
              "Sentence Correction",
            ],
          },
          {
            name: "Comprehension",
            subtopics: ["Reading Passages", "Vocabulary", "Sentence Rearrangement"],
          },
        ],
      },
      {
        paper: "Section D: Regional Language",
        weightage: "25 marks",
        topics: [
          {
            name: "Local Language Proficiency",
            subtopics: [
              "Grammar",
              "Vocabulary",
              "Comprehension",
              "Letter Writing",
            ],
          },
        ],
      },
    ],
    salary: "₹21,700 - ₹69,100 (Level 3)",
    careerNext: "Postal Assistant / Sorting Assistant",
    difficulty: "Intermediate",
    vacancies2024: "≈ 9,800+",
  },
  {
    id: "mail-guard",
    code: "MG",
    name: "Mail Guard",
    fullName: "Mail Guard Recruitment Examination",
    shortName: "MAIL GUARD",
    icon: "🛡️",
    color: "#d97706",
    description:
      "Recruitment for Mail Guard post. Mail Guards are responsible for safe custody and transit of mail between mail offices and post offices.",
    eligibility:
      "Matriculation pass. Age: 18-27 years (relaxations applicable). Local language of the concerned circle mandatory. Good physical fitness required.",
    examPattern: {
      papers: "Single Paper",
      questions: "100 MCQs",
      duration: "90 minutes",
      maxMarks: "100 marks",
      qualifying: "Circle-wise cut-off",
    },
    syllabus: [
      {
        paper: "General Awareness",
        weightage: "25 marks",
        topics: [
          {
            name: "Static GK",
            subtopics: [
              "Indian Geography",
              "Constitution & Polity",
              "History",
              "General Science",
            ],
          },
          {
            name: "Current Affairs",
            subtopics: ["Last 1 year events", "Sports", "Awards", "Government Schemes"],
          },
        ],
      },
      {
        paper: "Mathematics",
        weightage: "25 marks",
        topics: [
          {
            name: "Quantitative Aptitude",
            subtopics: [
              "Number System",
              "Percentages & Averages",
              "Profit & Loss",
              "Time & Work",
              "Time, Speed, Distance",
            ],
          },
        ],
      },
      {
        paper: "English",
        weightage: "25 marks",
        topics: [
          {
            name: "English Language",
            subtopics: [
              "Grammar",
              "Vocabulary",
              "Comprehension",
              "Sentence Structure",
            ],
          },
        ],
      },
      {
        paper: "Regional Language + Postal Knowledge",
        weightage: "25 marks",
        topics: [
          {
            name: "Regional Language",
            subtopics: ["Grammar", "Vocabulary", "Comprehension"],
          },
          {
            name: "Basic Postal Operations",
            subtopics: [
              "Mail Handling",
              "Sorting Procedures",
              "Safety of Mail",
              "RMS Functions",
            ],
          },
        ],
      },
    ],
    salary: "₹21,700 - ₹69,100 (Level 3)",
    careerNext: "Postal Assistant (through departmental exam)",
    difficulty: "Intermediate",
    vacancies2024: "≈ 1,400+",
  },
  {
    id: "pa-sa",
    code: "PA-SA",
    name: "Postal Assistant / Sorting Assistant",
    fullName: "Postal Assistant & Sorting Assistant Examination",
    shortName: "PA / SA",
    icon: "📋",
    color: "#b91c1c",
    description:
      "Recruitment for Postal Assistant (PA) and Sorting Assistant (SA). PAs work at counter operations, accounts, and administration; SAs handle mail sorting in RMS/Mail Offices.",
    eligibility:
      "12th Class (10+2) pass from recognized board. Age: 18-27 years (relaxations: SC/ST +5, OBC +3). Local language and English knowledge mandatory.",
    examPattern: {
      papers: "Single Computer Based Test",
      questions: "100 MCQs (25 each section)",
      duration: "90 minutes",
      maxMarks: "100 marks",
      qualifying: "Negative marking: 0.25 per wrong answer",
    },
    syllabus: [
      {
        paper: "Part A: General Knowledge",
        weightage: "25 marks",
        topics: [
          {
            name: "Indian Polity & Geography",
            subtopics: [
              "Constitution of India",
              "States & UTs",
              "Rivers, Mountains, Climate",
              "Parliament & Judiciary",
            ],
          },
          {
            name: "History & Current Affairs",
            subtopics: [
              "Ancient, Medieval, Modern India",
              "Freedom Struggle",
              "Last 1 year Current Affairs",
              "Sports, Awards, Books",
            ],
          },
        ],
      },
      {
        paper: "Part B: Mathematics",
        weightage: "25 marks",
        topics: [
          {
            name: "Quantitative Aptitude",
            subtopics: [
              "Number System",
              "Fractions & Decimals",
              "Percentages",
              "Ratio & Proportion",
              "Square & Cube Roots",
            ],
          },
          {
            name: "Commercial Maths",
            subtopics: [
              "Profit, Loss & Discount",
              "Simple & Compound Interest",
              "Time & Work",
              "Mensuration",
              "Data Interpretation",
            ],
          },
        ],
      },
      {
        paper: "Part C: English",
        weightage: "25 marks",
        topics: [
          {
            name: "Grammar & Usage",
            subtopics: [
              "Tenses, Articles, Prepositions",
              "Active/Passive Voice",
              "Direct/Indirect Speech",
              "Synonyms & Antonyms",
              "Sentence Correction",
            ],
          },
          {
            name: "Vocabulary & Comprehension",
            subtopics: [
              "Reading Comprehension",
              "Cloze Test",
              "Sentence Rearrangement",
              "Idioms & Phrases",
            ],
          },
        ],
      },
      {
        paper: "Part D: Reasoning & Analytical Ability",
        weightage: "25 marks",
        topics: [
          {
            name: "Verbal Reasoning",
            subtopics: [
              "Series Completion",
              "Analogy",
              "Classification",
              "Coding-Decoding",
              "Blood Relations",
            ],
          },
          {
            name: "Non-Verbal & Logical",
            subtopics: [
              "Direction Sense",
              "Syllogism",
              "Puzzles",
              "Venn Diagrams",
              "Data Sufficiency",
            ],
          },
        ],
      },
    ],
    salary: "₹25,500 - ₹81,100 (Level 4)",
    careerNext: "Inspector of Posts (IP)",
    difficulty: "Highly Competitive",
    vacancies2024: "≈ 1,200+",
  },
  {
    id: "ip",
    code: "IP",
    name: "Inspector of Posts",
    fullName: "Inspector of Posts (IP) Departmental Examination",
    shortName: "IP",
    icon: "🎖️",
    color: "#991b1b",
    description:
      "Group-B Gazetted departmental exam for promotion to Inspector of Posts. IPs supervise post offices in a subdivision, audit accounts, and ensure service quality.",
    eligibility:
      "Postal Assistants / Sorting Assistants with minimum 5 years of regular service. LSG/HSG officials also eligible. Age: usually below 50 years. Excellent service record required.",
    examPattern: {
      papers: "Paper I + Paper II",
      questions: "Descriptive + Objective",
      duration: "3 hours each paper",
      maxMarks: "300 marks total",
      qualifying: "Cut-off varies by circle; merit-cum-seniority based",
    },
    syllabus: [
      {
        paper: "Paper I: Postal Operations & Manual Knowledge",
        weightage: "150 marks",
        topics: [
          {
            name: "PO Guide Part I & II",
            subtopics: [
              "Inland Post Rules",
              "Foreign Post Rules",
              "Registration & Insurance",
              "VP (Value Payable Post)",
              "Air Mail Surcharges",
            ],
          },
          {
            name: "Postal Manual Volume V & VI",
            subtopics: [
              "General Regulations",
              "Head Office / Sub Office / Branch Office working",
              "Money Order Operations",
              "Savings Bank & RPLI",
              "Cash & Stamp Handling",
            ],
          },
          {
            name: "Postal Manual Volume VII",
            subtopics: [
              "RMS Working",
              "Sorting & Dispatch",
              "Transit Sections",
              "Mail Office Procedures",
            ],
          },
          {
            name: "IT Modernization Project 2.0",
            subtopics: [
              "Core System Integrator (CSI)",
              "DARPAN (Rural ICT)",
              "India Post Payments Bank (IPPB)",
              "Point of Sale (POS) Operations",
            ],
          },
        ],
      },
      {
        paper: "Paper II: Administration, Finance & PLI",
        weightage: "150 marks",
        topics: [
          {
            name: "Postal Manual Volume VIII",
            subtopics: [
              "Establishment Rules",
              "Leave & Conduct Rules",
              "CCS (Pension) Rules",
              "Departmental Proceedings",
            ],
          },
          {
            name: "Financial Procedure",
            subtopics: [
              "Budget & Accounts",
              "Audit & Inspection",
              "Cash Book Maintenance",
              "Stock & Stationery",
            ],
          },
          {
            name: "PLI & RPLI",
            subtopics: [
              "Postal Life Insurance policies",
              "Rural PLI schemes",
              "Premium calculation",
              "Claim settlement procedure",
            ],
          },
          {
            name: "Administration",
            subtopics: [
              "FR-SR (Fundamental Rules - Supplementary Rules)",
              "Disciplinary & Appeal Rules",
              "RTI Act 2005",
              "Vigilance Manual",
            ],
          },
        ],
      },
    ],
    salary: "₹44,900 - ₹1,42,400 (Level 7)",
    careerNext: "Assistant Superintendent of Posts (ASP)",
    difficulty: "Advanced",
    vacancies2024: "≈ 200+",
  },
  {
    id: "asp",
    code: "ASP",
    name: "Assistant Superintendent of Posts",
    fullName: "Assistant Superintendent of Posts (ASP) Limited Departmental",
    shortName: "ASP",
    icon: "🏅",
    color: "#7c2d12",
    description:
      "Group-A Gazetted (Junior Time Scale) departmental exam for promotion to ASP. ASPs head subdivisions, supervise IPs, and report to Superintendent of Posts (SP).",
    eligibility:
      "Inspector of Posts with minimum 3-5 years of regular service in IP grade OR Postal Service Group B officers. Clean CRs for last 5 years. Age below 56 years (relaxable).",
    examPattern: {
      papers: "Paper I + Paper II + Interview",
      questions: "Descriptive (Essay, Precis, Drafting)",
      duration: "3 hours per paper",
      maxMarks: "500 marks (400 written + 100 interview)",
      qualifying: "Merit-cum-seniority; interview carries weightage",
    },
    syllabus: [
      {
        paper: "Paper I: Indian Postal System & Modernization",
        weightage: "200 marks",
        topics: [
          {
            name: "Comprehensive Postal Manual Knowledge",
            subtopics: [
              "PO Guide I, II + Postal Manuals V, VI, VII, VIII",
              "Mail Network Optimization Project (MNOP)",
              "Speed Post & Business Parcels",
              "Logistics Post",
              "International Mails & UPU",
            ],
          },
          {
            name: "Dak Ghar Niryat Kendras & e-Commerce",
            subtopics: [
              "Export facilitation",
              "Customs procedures",
              "e-Commerce parcel logistics",
              "Third-party logistics (3PL)",
            ],
          },
          {
            name: "IPPB & Financial Services",
            subtopics: [
              "IPPB banking operations",
              "AePS, DBT, DMT",
              "POSB & Small Savings Schemes",
              "Sukanya Samriddhi, PPF, NSC, KVP",
            ],
          },
          {
            name: "Digital India & e-Governance",
            subtopics: [
              "India Post e-Post",
              "e-Post Office",
              "Track & Trace systems",
              "CSI 2.0 modules",
            ],
          },
        ],
      },
      {
        paper: "Paper II: Administration, Finance & HR Management",
        weightage: "200 marks",
        topics: [
          {
            name: "Indian Postal Service Rules",
            subtopics: [
              "Recruitment Rules",
              "Seniority & Promotion",
              "IPS (Probation) Rules",
              "Posting & Transfer Guidelines",
            ],
          },
          {
            name: "Public Administration",
            subtopics: [
              "Administrative Reforms",
              "Citizen Charter",
              "Grievance Redressal (CPGRAMS)",
              "RTI Act 2005",
            ],
          },
          {
            name: "Financial Management",
            subtopics: [
              "Government Accounting",
              "Budget Formulation",
              "Internal Audit",
              "Cost Recovery & Revenue",
            ],
          },
          {
            name: "HR & Leadership",
            subtopics: [
              "Performance Management (APAR)",
              "Training & Capacity Building",
              "Disciplinary Procedures",
              "Vigilance Administration",
            ],
          },
        ],
      },
    ],
    salary: "₹56,100 - ₹1,77,500 (Level 10)",
    careerNext: "Superintendent of Posts (SP) / Senior ASP",
    difficulty: "Highly Competitive",
    vacancies2024: "≈ 80-120",
  },
];

export interface PostalManual {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  category: "PO Guide" | "Postal Manual" | "IT & Modernization" | "Rules & Acts";
  sections: { name: string; description: string }[];
  relevance: string[];
  lastUpdated: string;
}

export const postalManuals: PostalManual[] = [
  {
    id: "po-guide-part-1",
    title: "PO Guide Part I",
    shortTitle: "PO Guide I",
    description:
      "Authoritative compendium of rules relating to the inland post. Covers all aspects of domestic mail — from acceptance and routing to delivery and retention.",
    category: "PO Guide",
    sections: [
      { name: "Control & Supervision", description: "Authority, responsibilities, inspection of post offices" },
      { name: "General Regulations", description: "Definitions, hours of business, holidays, exceptions" },
      { name: "Letters & Postcards", description: "Classification, dimensions, postage rates" },
      { name: "Parcels", description: "Inland parcel rules, weight limits, prohibited articles" },
      { name: "Registration", description: "Registered article procedures, compensation for loss" },
      { name: "Insurance", description: "Insured postal articles, max sum, claim procedures" },
      { name: "Value Payable Post (VP)", description: "VP articles, COD concept, remittance to sender" },
      { name: "Air Mail Surcharges", description: "Inland air surcharge rules" },
    ],
    relevance: ["GDS-MTS", "Postman", "Mail Guard", "PA-SA", "IP", "ASP"],
    lastUpdated: "2023 edition",
  },
  {
    id: "po-guide-part-2",
    title: "PO Guide Part II",
    shortTitle: "PO Guide II",
    description:
      "Rules relating to the foreign post. International mail, customs, parcels, and UPU regulations governing cross-border postal services.",
    category: "PO Guide",
    sections: [
      { name: "Foreign Post Definitions", description: "Terminology specific to international mail" },
      { name: "Letter Post", description: "International letter post, aerogrammes, blind literature" },
      { name: "Parcel Post", description: "Foreign parcels, weight, dimensions, customs declaration" },
      { name: "Customs Control", description: "Customs examination, prohibited goods, duty assessment" },
      { name: "Insured Foreign Articles", description: "International insurance, indemnity, claims" },
      { name: "UPU & International Bodies", description: "Universal Postal Union membership, conventions" },
    ],
    relevance: ["PA-SA", "IP", "ASP"],
    lastUpdated: "2023 edition",
  },
  {
    id: "postal-manual-vol-v",
    title: "Postal Manual Volume V",
    shortTitle: "Manual Vol V",
    description:
      "General regulations regarding the working of post offices. Foundational manual for daily operations and procedures.",
    category: "Postal Manual",
    sections: [
      { name: "Definitions", description: "Standard terms used in postal operations" },
      { name: "Miscellaneous Rules", description: "General rules applicable across cadres" },
      { name: "Mails", description: "Mail handling, dispatch, transmission, delivery" },
      { name: "Investigation", description: "Inquiries, irregular mail, lost mail procedures" },
      { name: "Hours of Work", description: "Office hours, delivery hours, window hours" },
      { name: "Returns & Records", description: "Daily, monthly, annual returns" },
    ],
    relevance: ["GDS-MTS", "Postman", "Mail Guard", "PA-SA", "IP", "ASP"],
    lastUpdated: "2018 reprint",
  },
  {
    id: "postal-manual-vol-vi",
    title: "Postal Manual Volume VI (Parts I, II, III)",
    shortTitle: "Manual Vol VI",
    description:
      "Detailed rules relating to the working of Head, Sub and Branch Post Offices. The operational bible for postal branch operations.",
    category: "Postal Manual",
    sections: [
      { name: "Money Orders", description: "MO booking, transmission, payment, repayment" },
      { name: "Savings Bank (POSB)", description: "SB account opening, transactions, closures" },
      { name: "Cash Certificates", description: "National Savings Certificates handled at POs" },
      { name: "Mails Handling at BO/SO", description: "Bag opening/closing, dispatch, delivery" },
      { name: "Branch Office Rules", description: "GDS BPM duties, BO accounts" },
      { name: "Sub Office Working", description: "SPO/SO accounts, cash, stamps" },
      { name: "Head Office Working", description: "HO procedures, monitoring of SOs/BOs" },
    ],
    relevance: ["GDS-MTS", "Postman", "PA-SA", "IP", "ASP"],
    lastUpdated: "2020 reprint",
  },
  {
    id: "postal-manual-vol-vii",
    title: "Postal Manual Volume VII",
    shortTitle: "Manual Vol VII",
    description:
      "Rules relating to Railway Mail Service (RMS) — sorting, transit, mail offices and exchange of mails with railways.",
    category: "Postal Manual",
    sections: [
      { name: "RMS Working", description: "Mail offices, sorting offices, transit sections" },
      { name: "Sorting", description: "Sorting schemes, sectional sorting, alphabets" },
      { name: "Transit Sections", description: "Transit mail offices on trains, working" },
      { name: "Mail Offices", description: "C/RMS, T/RMS, types of mail offices" },
      { name: "Mail Exchange", description: "Exchange with railways, airports, foreign" },
    ],
    relevance: ["PA-SA", "IP", "ASP"],
    lastUpdated: "2017 reprint",
  },
  {
    id: "postal-manual-vol-viii",
    title: "Postal Manual Volume VIII",
    shortTitle: "Manual Vol VIII",
    description:
      "Establishment, leave, conduct, and pension rules applicable to Department of Posts employees.",
    category: "Postal Manual",
    sections: [
      { name: "Establishment Rules", description: "Recruitment, seniority, promotion, transfer" },
      { name: "Leave Rules", description: "EL, HPL, CL, maternity, paternity leave" },
      { name: "Conduct Rules", description: "CCS (Conduct) Rules 1964" },
      { name: "CCS (Pension) Rules", description: "Pension, gratuity, family pension" },
      { name: "Departmental Proceedings", description: "Major and minor penalty proceedings" },
    ],
    relevance: ["IP", "ASP"],
    lastUpdated: "2022 reprint",
  },
  {
    id: "it-modernization-2",
    title: "IT Modernization Project 2.0",
    shortTitle: "IT Modernization 2.0",
    description:
      "Framework, operating procedures, and digital transformation initiatives of India Post including CSI, DARPAN, and IPPB integration.",
    category: "IT & Modernization",
    sections: [
      { name: "Core System Integrator (CSI)", description: "Single integrated platform for counter operations" },
      { name: "DARPAN (Rural ICT)", description: "Digital Advancement of Rural Post Office for India" },
      { name: "India Post Payments Bank (IPPB)", description: "Payments bank operations, AePS, doorstep banking" },
      { name: "Track & Trace", description: "End-to-end mail tracking system" },
      { name: "e-Post Office", description: "Online postal services portal" },
      { name: "POS Devices", description: "Point of Sale device operations at counters" },
    ],
    relevance: ["GDS-MTS", "Postman", "PA-SA", "IP", "ASP"],
    lastUpdated: "2024 ongoing",
  },
  {
    id: "fr-sr-rules",
    title: "FR-SR (Fundamental & Supplementary Rules)",
    shortTitle: "FR-SR",
    description:
      "Foundational financial and administrative rules governing central government employees, including pay, allowances, and travel.",
    category: "Rules & Acts",
    sections: [
      { name: "Pay & Allowances", description: "Pay fixation, DA, HRA, transport allowance" },
      { name: "Travelling Allowance", description: "TA/DA rules for official tours" },
      { name: "Joining Time", description: "Joining time and joining pay rules" },
      { name: "Provident Fund", description: "GPF, NPS rules" },
      { name: "Leave Travel Concession", description: "LTC block year rules, hometown, anywhere in India" },
    ],
    relevance: ["IP", "ASP"],
    lastUpdated: "7th CPC aligned",
  },
];

export interface MCQ {
  id: string;
  exam: string;
  section: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

export const mockTestQuestions: MCQ[] = [
  {
    id: "mcq-1",
    exam: "GDS-MTS",
    section: "Postal Knowledge",
    question: "Under the PO Guide Part I, the maximum weight of an inland parcel that can be booked at a post office is:",
    options: ["10 kg", "20 kg", "30 kg", "35 kg"],
    correct: 1,
    explanation:
      "As per PO Guide Part I, the maximum weight of an inland parcel is 20 kg. However, certain exceptional parcels (like those containing machinery) may be accepted up to 35 kg with prior approval.",
    difficulty: "Medium",
  },
  {
    id: "mcq-2",
    exam: "GDS-MTS",
    section: "Postal Knowledge",
    question: "The full form of POSB in postal operations is:",
    options: [
      "Post Office Standard Book",
      "Post Office Savings Bank",
      "Postal Operation Service Branch",
      "Public Office Savings Bank",
    ],
    correct: 1,
    explanation:
      "POSB stands for Post Office Savings Bank, the largest small-savings scheme operator in India, managing SB, RD, TD, NSC, KVP, PPF, and Sukanya Samriddhi accounts.",
    difficulty: "Easy",
  },
  {
    id: "mcq-3",
    exam: "GDS-MTS",
    section: "General Knowledge",
    question: "Who is the head of the Department of Posts in India?",
    options: [
      "Postal Secretary",
      "Director General of Posts",
      "Minister of Communications",
      "Chairman, Postal Service Commission",
    ],
    correct: 1,
    explanation:
      "The Director General of Posts (DG Posts) is the head of the Department of Posts, working under the Ministry of Communications. The Minister of Communications is the political head.",
    difficulty: "Easy",
  },
  {
    id: "mcq-4",
    exam: "GDS-MTS",
    section: "Mathematics",
    question: "A GDS deposits ₹5,000 in POSB at 4% per annum simple interest. What will be the maturity amount after 3 years?",
    options: ["₹5,400", "₹5,600", "₹5,650", "₹5,750"],
    correct: 1,
    explanation:
      "Simple Interest = P×R×T/100 = 5000×4×3/100 = ₹600. Maturity amount = 5000 + 600 = ₹5,600.",
    difficulty: "Easy",
  },
  {
    id: "mcq-5",
    exam: "Postman",
    section: "General Knowledge",
    question: "Which Article of the Indian Constitution deals with the Right to Constitutional Remedies?",
    options: ["Article 14", "Article 19", "Article 21", "Article 32"],
    correct: 3,
    explanation:
      "Article 32, called the 'heart and soul of the Constitution' by Dr. B.R. Ambedkar, provides the Right to Constitutional Remedies — the right to approach the Supreme Court for enforcement of Fundamental Rights.",
    difficulty: "Medium",
  },
  {
    id: "mcq-6",
    exam: "Postman",
    section: "Mathematics",
    question: "A postman walks at 5 km/h and covers a delivery beat in 2 hours. If he increases his speed to 6 km/h, how long will the same beat take?",
    options: ["1 hour 30 minutes", "1 hour 40 minutes", "1 hour 50 minutes", "1 hour 45 minutes"],
    correct: 1,
    explanation:
      "Distance = Speed × Time = 5 × 2 = 10 km. New time = 10/6 hours = 5/3 hours = 1 hour 40 minutes.",
    difficulty: "Medium",
  },
  {
    id: "mcq-7",
    exam: "Postman",
    section: "English",
    question: "Choose the correct synonym of 'DILIGENT':",
    options: ["Lazy", "Hardworking", "Careless", "Slow"],
    correct: 1,
    explanation: "'Diligent' means showing care and conscientious effort in work or duties — hence 'Hardworking'.",
    difficulty: "Easy",
  },
  {
    id: "mcq-8",
    exam: "PA-SA",
    section: "Reasoning",
    question: "If POSTAL is coded as QPTUBM, how will LETTER be coded?",
    options: ["MFUUFS", "MFUVFS", "MEUUFS", "MFUUFT"],
    correct: 0,
    explanation:
      "Each letter is shifted by +1: P→Q, O→P, S→T, T→U, A→B, L→M. So LETTER → L+1=M, E+1=F, T+1=U, T+1=U, E+1=F, R+1=S → MFUUFS.",
    difficulty: "Medium",
  },
  {
    id: "mcq-9",
    exam: "PA-SA",
    section: "Mathematics",
    question: "The ratio of PAs to SAs in a mail office is 3:5. If there are 8 PAs more needed to make the ratio 1:1, how many SAs are there?",
    options: ["12", "20", "15", "18"],
    correct: 1,
    explanation:
      "Let PAs = 3x, SAs = 5x. To make ratio 1:1, PAs need to be 5x. So 3x + 8 = 5x → x = 4. Number of SAs = 5 × 4 = 20.",
    difficulty: "Medium",
  },
  {
    id: "mcq-10",
    exam: "PA-SA",
    section: "General Knowledge",
    question: "The headquarters of Universal Postal Union (UPU) is located at:",
    options: ["Geneva, Switzerland", "Vienna, Austria", "Bern, Switzerland", "Brussels, Belgium"],
    correct: 2,
    explanation:
      "The Universal Postal Union (UPU), a specialized agency of the United Nations, has its headquarters in Bern, Switzerland. India is a member of UPU since 1876.",
    difficulty: "Hard",
  },
  {
    id: "mcq-11",
    exam: "IP",
    section: "Postal Manual Knowledge",
    question: "Which postal manual specifically deals with the Railway Mail Service (RMS)?",
    options: [
      "Postal Manual Volume V",
      "Postal Manual Volume VI",
      "Postal Manual Volume VII",
      "Postal Manual Volume VIII",
    ],
    correct: 2,
    explanation:
      "Postal Manual Volume VII contains rules relating to Railway Mail Service (RMS) including sorting, transit sections, mail offices, and mail exchange with railways.",
    difficulty: "Medium",
  },
  {
    id: "mcq-12",
    exam: "IP",
    section: "IT Modernization",
    question: "DARPAN in the context of India Post IT Modernization stands for:",
    options: [
      "Digital Application for Rural Post offices And Network",
      "Digital Advancement of Rural Post Office for a New India",
      "Digital Application of Rural Postal Account Network",
      "Direct Advancement of Rural Postal Accounting Network",
    ],
    correct: 1,
    explanation:
      "DARPAN = 'Digital Advancement of Rural Post Office for a New India'. It is the rural ICT project bringing Branch Post Offices into the digital ecosystem via handheld devices.",
    difficulty: "Medium",
  },
  {
    id: "mcq-13",
    exam: "IP",
    section: "Administration",
    question: "Under CCS (Pension) Rules, the minimum qualifying service for full pension is:",
    options: ["20 years", "25 years", "30 years", "33 years"],
    correct: 0,
    explanation:
      "As per the revised CCS (Pension) Rules, the minimum qualifying service for full pension is 20 years (post 6th CPC revision; earlier it was 33 years).",
    difficulty: "Hard",
  },
  {
    id: "mcq-14",
    exam: "IP",
    section: "PLI",
    question: "Postal Life Insurance (PLI) was introduced in India in the year:",
    options: ["1884", "1895", "1904", "1911"],
    correct: 0,
    explanation:
      "PLI was introduced on 1st February 1884 during the British era, originally for postal employees. It is the oldest life insurance scheme in India, predating LIC.",
    difficulty: "Hard",
  },
  {
    id: "mcq-15",
    exam: "ASP",
    section: "Administration",
    question: "The Indian Postal Service (Group A) comes under which cadre controlling authority?",
    options: [
      "UPSC",
      "Department of Posts / Ministry of Communications",
      "Department of Personnel & Training",
      "Cabinet Secretariat",
    ],
    correct: 1,
    explanation:
      "The Indian Postal Service (IPoS) — Group A — is cadre-controlled by the Department of Posts, Ministry of Communications. UPSC conducts recruitment through Civil Services Examination.",
    difficulty: "Hard",
  },
  {
    id: "mcq-16",
    exam: "ASP",
    section: "Finance",
    question: "CPGRAMS, often referenced in postal administration, stands for:",
    options: [
      "Central Public Grievance Redress And Monitoring System",
      "Centralized Public Grievance Redress and Monitoring System",
      "Comprehensive Postal Grievance Redressal And Management System",
      "Central Postal Grievance Resolution And Monitoring System",
    ],
    correct: 1,
    explanation:
      "CPGRAMS = Centralized Public Grievance Redress and Monitoring System. It is the online grievance redressal portal of the Government of India, integrated with India Post for citizen complaints.",
    difficulty: "Medium",
  },
  {
    id: "mcq-17",
    exam: "ASP",
    section: "Postal Operations",
    question: "MNOP, a major transformational project of India Post, expands to:",
    options: [
      "Mail Network Optimization Project",
      "Modern Network Operations Project",
      "Mail Network Operations Programme",
      "Mobile Network Optimization Project",
    ],
    correct: 0,
    explanation:
      "MNOP = Mail Network Optimization Project. Launched to optimize mail transmission routes, reduce transit time, and improve reliability of mail delivery across India.",
    difficulty: "Medium",
  },
  {
    id: "mcq-18",
    exam: "Mail Guard",
    section: "General Awareness",
    question: "India Post Payments Bank (IPPB) was launched in the year:",
    options: ["2016", "2017", "2018", "2019"],
    correct: 2,
    explanation:
      "IPPB was launched on 1st September 2018 by the Prime Minister. It is a 100% Government of India-owned payments bank under the Department of Posts.",
    difficulty: "Easy",
  },
  {
    id: "mcq-19",
    exam: "Mail Guard",
    section: "Mathematics",
    question: "Find the average of first 10 odd natural numbers:",
    options: ["9", "10", "11", "12"],
    correct: 1,
    explanation:
      "First 10 odd numbers: 1,3,5,7,9,11,13,15,17,19. Sum = 100. Average = 100/10 = 10. (Or use formula: average of first n odd numbers = n)",
    difficulty: "Easy",
  },
  {
    id: "mcq-20",
    exam: "GDS-MTS",
    section: "Computer Knowledge",
    question: "The shortcut key to copy selected text in MS Windows is:",
    options: ["Ctrl + V", "Ctrl + X", "Ctrl + C", "Ctrl + Z"],
    correct: 2,
    explanation:
      "Ctrl + C copies the selected text/item. Ctrl + V pastes, Ctrl + X cuts, Ctrl + Z undoes the last action.",
    difficulty: "Easy",
  },
];

export interface Flashcard {
  id: string;
  category: string;
  front: string;
  back: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

export const flashcards: Flashcard[] = [
  {
    id: "fc-1",
    category: "Postal Operations",
    front: "What is the maximum weight of an inland parcel as per PO Guide Part I?",
    back: "20 kg (up to 35 kg with prior approval for special items)",
    difficulty: "Easy",
  },
  {
    id: "fc-2",
    category: "Postal Operations",
    front: "Expand the abbreviation MNOP.",
    back: "Mail Network Optimization Project — aims to optimize mail routes and reduce transit time.",
    difficulty: "Medium",
  },
  {
    id: "fc-3",
    category: "Postal Operations",
    front: "What does DARPAN stand for?",
    back: "Digital Advancement of Rural Post Office for a New India — rural ICT project for Branch Post Offices.",
    difficulty: "Medium",
  },
  {
    id: "fc-4",
    category: "Postal Operations",
    front: "Define RMS in postal context.",
    back: "RMS = Railway Mail Service — sortation & transit of mail via trains, governed by Postal Manual Vol VII.",
    difficulty: "Easy",
  },
  {
    id: "fc-5",
    category: "Financial Services",
    front: "What is AePS?",
    back: "Aadhaar Enabled Payment System — allows basic banking using Aadhaar & biometric authentication, available at IPPB.",
    difficulty: "Medium",
  },
  {
    id: "fc-6",
    category: "Financial Services",
    front: "When was Postal Life Insurance (PLI) introduced?",
    back: "1st February 1884 — the oldest life insurance scheme in India.",
    difficulty: "Hard",
  },
  {
    id: "fc-7",
    category: "Financial Services",
    front: "List the small savings schemes operated by India Post.",
    back: "POSB, RD, TD, NSC, KVP, PPF, Sukanya Samriddhi Yojana, Senior Citizen Savings Scheme (SCSS), Monthly Income Scheme (MIS).",
    difficulty: "Hard",
  },
  {
    id: "fc-8",
    category: "Administration",
    front: "What is the minimum service required for full pension under CCS (Pension) Rules?",
    back: "20 years of qualifying service (post-6th CPC).",
    difficulty: "Hard",
  },
  {
    id: "fc-9",
    category: "Administration",
    front: "Expand CPGRAMS.",
    back: "Centralized Public Grievance Redress and Monitoring System — online grievance portal integrated with India Post.",
    difficulty: "Medium",
  },
  {
    id: "fc-10",
    category: "Administration",
    front: "Which Act empowers citizens to seek information from public authorities like India Post?",
    back: "Right to Information (RTI) Act, 2005.",
    difficulty: "Easy",
  },
  {
    id: "fc-11",
    category: "International Post",
    front: "Where is the headquarters of Universal Postal Union (UPU)?",
    back: "Bern, Switzerland. India is a member since 1876.",
    difficulty: "Medium",
  },
  {
    id: "fc-12",
    category: "International Post",
    front: "What is the role of CSI in India Post IT Modernization?",
    back: "Core System Integrator — single integrated software platform running counter, back-office & finance operations.",
    difficulty: "Hard",
  },
];

export interface PreviousYearQuestion {
  id: string;
  exam: string;
  year: number;
  question: string;
  answer: string;
  marks: number;
  topic: string;
}

export const pyqBank: PreviousYearQuestion[] = [
  {
    id: "pyq-1",
    exam: "GDS-MTS",
    year: 2023,
    question: "Explain the procedure for booking and delivery of a registered letter at a Sub Post Office.",
    answer:
      "Booking: Sender presents letter at the counter → postage + registration fee collected → article weighed → registered label & receipt issued → entry in Registered Article Register (RPR) → dispatched in registered bag. Delivery: Addressee or authorized agent signs receipt → identity verified → article delivered against signature & acknowledgment.",
    marks: 10,
    topic: "Registration Procedure",
  },
  {
    id: "pyq-2",
    exam: "GDS-MTS",
    year: 2023,
    question: "Write a short note on DARPAN project and its impact on rural postal services.",
    answer:
      "DARPAN (Digital Advancement of Rural Post Office for a New India) is the rural ICT initiative under IT Modernization 2.0. It equips Branch Post Offices with handheld devices/smartphones enabling: booking & delivery of mail, POSB transactions, money order disbursal, IPPB services, DBT payments, biometric authentication. Impact: real-time transaction processing, transparency, reduced paperwork, better service delivery in 1.3 lakh+ Branch Post Offices.",
    marks: 8,
    topic: "IT Modernization",
  },
  {
    id: "pyq-3",
    exam: "GDS-MTS",
    year: 2022,
    question: "What is Money Order? Describe different types of Money Orders handled at Post Offices.",
    answer:
      "Money Order is a postal financial service for remittance of money from one person to another through post offices. Types: (1) Ordinary Money Order, (2) Telegraphic Money Order (now discontinued), (3) Value Payable Money Order, (4) Service Money Order (between government offices), (5) International Money Order (via UPU/MTS). Each requires prescribed form (MO Form), payment of commission based on amount, and is paid at the destination office after verification of payee identity.",
    marks: 10,
    topic: "Money Order Operations",
  },
  {
    id: "pyq-4",
    exam: "Postman",
    year: 2023,
    question: "A postman delivers mail to 4/5 of his beat in 2 hours 30 minutes. How long will he take to deliver the entire beat at the same speed?",
    answer:
      "Time for 4/5 beat = 2 hours 30 minutes = 150 minutes. Time for full beat = 150 ÷ (4/5) = 150 × 5/4 = 187.5 minutes = 3 hours 7 minutes 30 seconds.",
    marks: 5,
    topic: "Time & Work",
  },
  {
    id: "pyq-5",
    exam: "Postman",
    year: 2023,
    question: "Choose the correct antonym for 'TRANSPARENT': (a) Clear (b) Opaque (c) Visible (d) Open",
    answer: "(b) Opaque — 'transparent' means allowing light to pass through clearly; the opposite is 'opaque' which blocks light.",
    marks: 1,
    topic: "English Vocabulary",
  },
  {
    id: "pyq-6",
    exam: "PA-SA",
    year: 2022,
    question:
      "In a certain code, 'POSTAL' is written as 'QPTUBM'. How will 'SORTING' be written in the same code?",
    answer:
      "Each letter is shifted +1: P→Q, O→P, S→T, T→U, A→B, L→M. Similarly: S→T, O→P, R→S, T→U, I→J, N→O, G→H. So 'SORTING' becomes 'TPSUJOH'.",
    marks: 2,
    topic: "Coding-Decoding",
  },
  {
    id: "pyq-7",
    exam: "IP",
    year: 2023,
    question: "Discuss the role of an Inspector of Posts in maintaining quality of postal services in a Subdivision.",
    answer:
      "The Inspector of Posts (IP) is the supervisory officer of a postal subdivision comprising 20-30 post offices. Key roles: (1) Inspection & audit of post offices annually/periodically, (2) Verification of cash, stamps, securities & accounts, (3) Investigating complaints & irregularities, (4) Monitoring service quality — delivery, transit time, counter service, (5) Implementing new schemes & circulars, (6) Field tours for surprise checks, (7) Submitting inspection reports to SP, (8) Mentoring staff & training, (9) Vigilance duties, (10) Public grievance redressal. The IP is the backbone of field supervision in Department of Posts.",
    marks: 20,
    topic: "Inspector Duties",
  },
  {
    id: "pyq-8",
    exam: "IP",
    year: 2022,
    question: "Explain the procedure for claiming compensation for loss of a registered parcel.",
    answer:
      "Procedure under PO Guide Part I: (1) Sender files claim in prescribed form within 1 year of posting, (2) Submit original receipt & proof of value (invoice/bill), (3) Indemnity bond on stamp paper (for amount > ₹500), (4) Inquiry conducted by destination office through CPMS/Track & Trace, (5) If article confirmed lost, compensation paid as per tariff: max ₹100 for ordinary registered, up to invoice value for insured parcel (subject to declared insurance), (6) Refund of postage also admissible, (7) Disbursement through cheque/NEFT, (8) Appeal to CPMG if aggrieved. Time limit for settlement: 6 months from claim submission.",
    marks: 15,
    topic: "Compensation Procedure",
  },
  {
    id: "pyq-9",
    exam: "ASP",
    year: 2023,
    question: "Critically analyze the integration of IPPB with the traditional postal network. What are the challenges and opportunities?",
    answer:
      "Integration analysis: OPPORTUNITIES — (1) Leverages 1.55 lakh post offices & 3 lakh GDS as banking touchpoints, (2) Financial inclusion of unbanked rural population, (3) Doorstep banking via GDS, (4) DBT & subsidy disbursement efficiency, (5) Cross-selling POSB schemes, (6) Revenue diversification for DoP. CHALLENGES — (1) Technology integration with legacy CSI systems, (2) Training GDS in banking procedures, (3) Regulatory compliance (RBI), (4) Cash management at scale, (5) Cybersecurity & data privacy, (6) Margin pressure on payments bank model, (7) Competition from fintech & small finance banks, (8) Reconciliation between IPPB & POSB accounts. RECOMMENDATIONS: deeper interoperability, expanded product portfolio, upgraded GDS skill programs, robust grievance system, and leveraging India Post's trust capital for differentiated positioning.",
    marks: 30,
    topic: "IPPB Integration",
  },
  {
    id: "pyq-10",
    exam: "ASP",
    year: 2022,
    question: "Discuss the provisions of RTI Act, 2005 relevant to Department of Posts. Explain the role of APIOs/CPIOs.",
    answer:
      "RTI Act 2005 in DoP context: (1) Every Post Office has an APIO (Assistant Public Information Officer) — usually Sub Postmaster, (2) Head Postmaster / designated officer is CPIO (Central Public Information Officer), (3) First Appellate Authority is SSPOs/CPMG, (4) Application fee ₹10 (free for BPL), (5) Time limit: 30 days (48 hours if life/liberty involved), (6) Information can be sought on postal services, schemes, employee matters (non-classified), (7) Exemptions under Sec 8 (sovereign, security, trade secrets, fiduciary), (8) Penalties on CPIO for delay/refusal — ₹250/day, max ₹25,000, (9) Suo-motu disclosure under Sec 4 mandatory — DoP publishes on India Post website. CPIOs must facilitate, not obstruct, information access.",
    marks: 20,
    topic: "RTI & Administration",
  },
];

export interface VideoResource {
  id: string;
  title: string;
  channel: string;
  exam: string;
  topic: string;
  duration: string;
  url: string;
  views: string;
}

export const videoResources: VideoResource[] = [
  {
    id: "vid-1",
    title: "PO Guide Part 1 - Complete Crash Course for PA/SA & GDS Exams",
    channel: "Postal Study Classes",
    exam: "PA-SA",
    topic: "PO Guide Part I",
    duration: "2h 15m",
    url: "https://www.youtube.com/results?search_query=PO+Guide+Part+1+Postal+Exam",
    views: "1.2M",
  },
  {
    id: "vid-2",
    title: "IT Modernization Project 2.0 Complete Details for Departmental Exam",
    channel: "India Post Exam Prep",
    exam: "IP",
    topic: "IT Modernization",
    duration: "55m",
    url: "https://www.youtube.com/results?search_query=India+Post+IT+Modernization+Project",
    views: "780K",
  },
  {
    id: "vid-3",
    title: "Postal Manual Volume V Definitions - GDS to MTS / Postman Exam",
    channel: "Postal Network",
    exam: "GDS-MTS",
    topic: "Postal Manual Vol V",
    duration: "1h 30m",
    url: "https://www.youtube.com/results?search_query=Postal+Manual+Volume+V",
    views: "540K",
  },
  {
    id: "vid-4",
    title: "General Knowledge Top 100 MCQs for Postal Exams",
    channel: "Smart GDS Study",
    exam: "Postman",
    topic: "General Awareness",
    duration: "40m",
    url: "https://www.youtube.com/results?search_query=General+Knowledge+MCQs+Postal+Exams",
    views: "2.1M",
  },
  {
    id: "vid-5",
    title: "Inspector of Posts (IPO) Exam Preparation Strategy & Syllabus",
    channel: "Postal Exams Hub",
    exam: "IP",
    topic: "Exam Strategy",
    duration: "1h 5m",
    url: "https://www.youtube.com/results?search_query=Inspector+of+Posts+IPO+Exam+Preparation",
    views: "320K",
  },
  {
    id: "vid-6",
    title: "IPPB Banking Operations - Complete Guide for Postal Exams",
    channel: "Dak Gyan",
    exam: "ASP",
    topic: "IPPB & Finance",
    duration: "1h 20m",
    url: "https://www.youtube.com/results?search_query=IPPB+India+Post+Payments+Bank",
    views: "450K",
  },
  {
    id: "vid-7",
    title: "Reasoning Ability - Complete Course for PA/SA Exam",
    channel: "Competitive reasoning",
    exam: "PA-SA",
    topic: "Reasoning",
    duration: "3h",
    url: "https://www.youtube.com/results?search_query=Reasoning+PA+SA+Postal+Assistant",
    views: "890K",
  },
  {
    id: "vid-8",
    title: "POSB & Small Savings Schemes - Detailed Explanation",
    channel: "India Post Tutorials",
    exam: "IP",
    topic: "Financial Services",
    duration: "1h 10m",
    url: "https://www.youtube.com/results?search_query=POSB+Small+Savings+Schemes+India+Post",
    views: "670K",
  },
];

export interface CurrentAffair {
  id: string;
  date: string;
  category: "National" | "International" | "Sports" | "Economy" | "Schemes";
  title: string;
  summary: string;
}

export const currentAffairs: CurrentAffair[] = [
  {
    id: "ca-1",
    date: "Jun 2025",
    category: "Schemes",
    title: "India Post expands Dak Niryat Kendras to 1,000 locations",
    summary:
      "Department of Posts operationalised 1,000 Dak Ghar Niryat Kendras (DNKs) to facilitate MSME exporters with customs clearance, packaging, and last-mile international shipping under Foreign Trade Policy 2023.",
  },
  {
    id: "ca-2",
    date: "Jun 2025",
    category: "National",
    title: "IPPB crosses 10 crore customer milestone",
    summary:
      "India Post Payments Bank (IPPB) achieved 10 crore customer accounts, leveraging the postal network for financial inclusion, with 70% accounts from rural areas and 40% held by women.",
  },
  {
    id: "ca-3",
    date: "May 2025",
    category: "Schemes",
    title: "Sukanya Samriddhi Yojana interest rate revised to 8.3%",
    summary:
      "Government revised SSY interest rate to 8.3% for Q1 FY26. Account can be opened at any post office or authorised bank for girl child below 10 years with minimum ₹250 and maximum ₹1.5 lakh annual deposit.",
  },
  {
    id: "ca-4",
    date: "May 2025",
    category: "Economy",
    title: "DoP partners with Open Network for Digital Commerce (ONDC)",
    summary:
      "Department of Posts signed MoU with ONDC to enable parcel logistics for small retailers. India Post will act as a logistics service provider on the ONDC network for last-mile delivery.",
  },
  {
    id: "ca-5",
    date: "Apr 2025",
    category: "International",
    title: "India elected to UPU Council of Administration for 2025-2029",
    summary:
      "India was elected to the Universal Postal Union Council of Administration with the highest votes from the Asian-Pacific region, strengthening India's role in global postal policy formulation.",
  },
  {
    id: "ca-6",
    date: "Apr 2025",
    category: "Sports",
    title: "India Post wins SGFI National Hockey Championship",
    summary:
      "Department of Posts hockey team won the SGFI National Championship, with three postal employees selected for the national coaching camp ahead of Asian Games.",
  },
];

export interface CareerStage {
  id: string;
  level: number;
  title: string;
  cadre: "Group C" | "Group B (Non-Gazetted)" | "Group B (Gazetted)" | "Group A";
  payLevel: string;
  salary: string;
  minServiceForNext: string;
  nextStage?: string;
  description: string;
  responsibilities: string[];
}

export const careerPath: CareerStage[] = [
  {
    id: "stage-1",
    level: 1,
    title: "Gramin Dak Sevak (GDS)",
    cadre: "Group C",
    payLevel: "GDS TRCA",
    salary: "₹10,000 - ₹14,500",
    minServiceForNext: "3 years",
    nextStage: "stage-2",
    description: "Anchor of rural postal services. Branch Postmaster (BPM) or Assistant Branch Postmaster (ABPM) in Branch Post Offices.",
    responsibilities: ["BO operations", "POSB transactions", "Mail delivery", "IPPB services", "MGNREGA wage disbursement"],
  },
  {
    id: "stage-2",
    level: 2,
    title: "Multi-Tasking Staff (MTS)",
    cadre: "Group C",
    payLevel: "Level 1",
    salary: "₹19,900 - ₹63,200",
    minServiceForNext: "3 years",
    nextStage: "stage-3",
    description: "Regular departmental cadre. Performs multi-tasking duties — peon, watchman, record keeper, mail assistant etc.",
    responsibilities: ["Office maintenance", "File movement", "Mail handling assistance", "Counter assistance", "Record keeping"],
  },
  {
    id: "stage-3",
    level: 3,
    title: "Postman / Mail Guard",
    cadre: "Group C",
    payLevel: "Level 3",
    salary: "₹21,700 - ₹69,100",
    minServiceForNext: "5 years",
    nextStage: "stage-4",
    description: "Front-line delivery and mail safety staff. Postmen deliver mail; Mail Guards ensure safe transit between offices.",
    responsibilities: ["Mail delivery on beat", "Accountable mail handling", "Money order disbursement", "IPPB doorstep banking", "Beat maintenance"],
  },
  {
    id: "stage-4",
    level: 4,
    title: "Postal Assistant / Sorting Assistant",
    cadre: "Group C",
    payLevel: "Level 4",
    salary: "₹25,500 - ₹81,100",
    minServiceForNext: "5 years",
    nextStage: "stage-5",
    description: "Clerical cadre operating counters, accounts, sorting, and administration. PA at post offices; SA at RMS/Mail Offices.",
    responsibilities: ["Counter operations", "Account maintenance", "Mail sorting", "Cash & stamp handling", "Customer service"],
  },
  {
    id: "stage-5",
    level: 5,
    title: "Inspector of Posts (IP)",
    cadre: "Group B (Gazetted)",
    payLevel: "Level 7",
    salary: "₹44,900 - ₹1,42,400",
    minServiceForNext: "3-5 years",
    nextStage: "stage-6",
    description: "Supervisory officer heading a postal subdivision. Audits post offices, investigates complaints, mentors field staff.",
    responsibilities: ["Subdivision inspection", "Audit of post offices", "Complaint investigation", "Service quality monitoring", "Field supervision"],
  },
  {
    id: "stage-6",
    level: 6,
    title: "Assistant Superintendent of Posts (ASP)",
    cadre: "Group B (Gazetted)",
    payLevel: "Level 8-10",
    salary: "₹47,600 - ₹1,77,500",
    minServiceForNext: "Promotion to SP",
    nextStage: "stage-7",
    description: "Junior managerial cadre assisting SP. Heads subdivisions directly and reports to Superintendent of Posts.",
    responsibilities: ["Subdivision management", "Staff supervision", "Policy implementation", "Reporting to SP", "Public relations"],
  },
  {
    id: "stage-7",
    level: 7,
    title: "Superintendent of Posts (SP) / Sr. ASP",
    cadre: "Group A (Junior Time Scale)",
    payLevel: "Level 10-11",
    salary: "₹56,100 - ₹2,08,700",
    minServiceForNext: "5-8 years",
    description: "Head of a postal division. Manages 80-150 post offices and 800-1500 staff. Reports to PMG/CPMG.",
    responsibilities: ["Division management", "Budget & finance", "HR administration", "Performance review", "Strategic planning"],
  },
];

export interface StudyTip {
  id: string;
  exam: string;
  category: "Preparation Strategy" | "Time Management" | "Subject Mastery" | "Exam Day Tips";
  tip: string;
}

export const studyTips: StudyTip[] = [
  {
    id: "tip-1",
    exam: "All",
    category: "Preparation Strategy",
    tip: "Start with PO Guide Part I — it carries the highest weightage in almost every postal exam and forms the foundation for all postal knowledge.",
  },
  {
    id: "tip-2",
    exam: "All",
    category: "Preparation Strategy",
    tip: "Maintain a 'Postal Diary' — note every rule, manual reference, and circular you study. Hand-written notes improve retention by 40%.",
  },
  {
    id: "tip-3",
    exam: "GDS-MTS",
    category: "Time Management",
    tip: "Allocate 60% time to Postal Knowledge (PO Guide + Manuals), 25% to GK, and 15% to Maths. Postal syllabus is your scoring edge.",
  },
  {
    id: "tip-4",
    exam: "PA-SA",
    category: "Subject Mastery",
    tip: "Practice 50 reasoning questions daily from topics like coding-decoding, syllogism, and series. Reasoning is the highest-scoring section in PA-SA.",
  },
  {
    id: "tip-5",
    exam: "IP",
    category: "Preparation Strategy",
    tip: "For IP exam, master Postal Manual Vol V, VI, VII, VIII thoroughly. Read each manual at least 3 times — first for understanding, second for noting, third for revision.",
  },
  {
    id: "tip-6",
    exam: "IP",
    category: "Subject Mastery",
    tip: "For descriptive papers, practice answer writing in the prescribed format: Introduction → Main Content → Conclusion. Use diagrams/flowcharts where possible.",
  },
  {
    id: "tip-7",
    exam: "ASP",
    category: "Preparation Strategy",
    tip: "ASP exam tests not just knowledge but administrative aptitude. Read Indian Polity by Laxmikanth and 2nd ARC reports for administration questions.",
  },
  {
    id: "tip-8",
    exam: "All",
    category: "Exam Day Tips",
    tip: "Reach the exam centre 60 minutes early. Carry 2 photographs, Aadhaar card, admit card, and a blue/black ball-point pen. Avoid last-minute discussion with other candidates.",
  },
  {
    id: "tip-9",
    exam: "All",
    category: "Exam Day Tips",
    tip: "Attempt easy questions first in MCQ exams. Mark doubtful ones for review. Never spend more than 90 seconds on a single question in the first pass.",
  },
  {
    id: "tip-10",
    exam: "All",
    category: "Time Management",
    tip: "Follow the 25-5 Pomodoro technique: 25 minutes focused study, 5 minutes break. After 4 cycles, take a 30-minute break. Maximizes retention.",
  },
];

export const totalResources = {
  exams: postalExams.length,
  manuals: postalManuals.length,
  mcqs: mockTestQuestions.length,
  flashcards: flashcards.length,
  pyqs: pyqBank.length,
  videos: videoResources.length,
  currentAffairs: currentAffairs.length,
  careerStages: careerPath.length,
  studyTips: studyTips.length,
};
