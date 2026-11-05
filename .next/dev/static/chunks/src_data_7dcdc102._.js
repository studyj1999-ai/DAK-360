(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/data/dakOSData.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * DAK 360 — Postal Knowledge Universe
 * Comprehensive data store covering all India Post knowledge domains
 * Independent project by Shankar Jadhav
 */ // ============================================================================
// USER ROLES
// ============================================================================
// Four roles that match what the app actually does: Aspirant (the Academy,
// exams, PYQs), Employee (counter rules, business tools), Customer (the
// citizen using postal services — tracking, rates, schemes, complaints) and
// Admin (office administration — orders, audit, system health). DAK AI
// tailors its answers to the selected role, and the home greeting shows it.
// Every workspace stays open to everyone — the role is a lens, not a lock.
__turbopack_context__.s([
    "circulars",
    ()=>circulars,
    "manuals",
    ()=>manuals,
    "roleProfiles",
    ()=>roleProfiles,
    "rules",
    ()=>rules,
    "schemes",
    ()=>schemes
]);
const roleProfiles = [
    {
        id: "ASPIRANT",
        label: "Aspirant",
        icon: "",
        tagline: "Exam Preparation",
        description: "Candidate preparing for postal departmental examinations including MTS, Postman/Mail Guard, PA/SA, IP, and ASP",
        capabilities: [
            "Take mock tests",
            "Browse PYQs",
            "Build study plans",
            "Use flashcards",
            "Track analytics"
        ],
        primarySystems: [
            "exam-intelligence",
            "learning",
            "assistant",
            "analytics"
        ],
        accentColor: "#dc2626"
    },
    {
        id: "EMPLOYEE",
        label: "Employee",
        icon: "",
        tagline: "Daily Operations",
        description: "Working postal staff requiring rule lookup, circular reference, SOP guidance, and product advisory",
        capabilities: [
            "Search rules",
            "View circulars",
            "Use calculators",
            "SOP guidance",
            "Knowledge search"
        ],
        primarySystems: [
            "knowledge",
            "circulars",
            "products",
            "assistant"
        ],
        accentColor: "#ea580c"
    },
    {
        id: "CUSTOMER",
        label: "Customer",
        icon: "",
        tagline: "Postal Services",
        description: "Member of the public using India Post services — tracking articles, checking postage, comparing savings schemes and getting complaints resolved",
        capabilities: [
            "Track articles",
            "Check postage rates",
            "Compare savings schemes",
            "Find post offices",
            "Escalate complaints"
        ],
        primarySystems: [
            "tracking",
            "products",
            "calculators",
            "assistant"
        ],
        accentColor: "#0891b2"
    },
    {
        id: "ADMIN",
        label: "Admin",
        icon: "",
        tagline: "Office Administration",
        description: "Postal office administrator running supervision, audit and establishment work — orders, circulars and system health at a glance",
        capabilities: [
            "Review official orders",
            "Search rules & acts",
            "Run diagnostics",
            "Monitor system health"
        ],
        primarySystems: [
            "knowledge",
            "orders",
            "console",
            "assistant"
        ],
        accentColor: "#7c3aed"
    }
];
const manuals = [
    {
        id: "po-guide-part-1",
        code: "PO_GUIDE_1",
        title: "PO Guide Part I",
        shortTitle: "PO Guide I",
        description: "Authoritative compendium of rules relating to the inland post — acceptance, routing, delivery, retention.",
        category: "PO Guide",
        sections: [
            {
                name: "Control & Supervision",
                description: "Authority, responsibilities, inspection of post offices"
            },
            {
                name: "General Regulations",
                description: "Definitions, hours of business, holidays, exceptions"
            },
            {
                name: "Letters & Postcards",
                description: "Classification, dimensions, postage rates"
            },
            {
                name: "Parcels",
                description: "Inland parcel rules, weight limits (max 20 kg), prohibited articles"
            },
            {
                name: "Registration",
                description: "Registered article procedures, compensation for loss (max ₹100 ordinary)"
            },
            {
                name: "Insurance",
                description: "Insured postal articles, max sum, claim procedures"
            },
            {
                name: "Value Payable Post (VP)",
                description: "VP articles, COD concept, remittance to sender"
            },
            {
                name: "Air Mail Surcharges",
                description: "Inland air surcharge rules"
            }
        ],
        relevance: [
            "MTS",
            "POSTMAN_MG",
            "PA",
            "SA",
            "IP",
            "ASP"
        ],
        lastUpdated: "2023 edition"
    },
    {
        id: "po-guide-part-2",
        code: "PO_GUIDE_2",
        title: "PO Guide Part II",
        shortTitle: "PO Guide II",
        description: "Rules relating to the foreign post. International mail, customs, parcels, UPU regulations.",
        category: "PO Guide",
        sections: [
            {
                name: "Foreign Post Definitions",
                description: "Terminology specific to international mail"
            },
            {
                name: "Letter Post",
                description: "International letter post, aerogrammes, blind literature"
            },
            {
                name: "Parcel Post",
                description: "Foreign parcels, weight, dimensions, customs declaration"
            },
            {
                name: "Customs Control",
                description: "Customs examination, prohibited goods, duty assessment"
            },
            {
                name: "Insured Foreign Articles",
                description: "International insurance, indemnity, claims"
            },
            {
                name: "UPU & International Bodies",
                description: "Universal Postal Union membership, conventions"
            }
        ],
        relevance: [
            "PA",
            "SA",
            "IP",
            "ASP"
        ],
        lastUpdated: "2023 edition"
    },
    {
        id: "postal-manual-vol-v",
        code: "PM_VOL_V",
        title: "Postal Manual Volume V",
        shortTitle: "Manual Vol V",
        description: "General regulations regarding the working of post offices. Foundational manual for daily operations.",
        category: "Postal Manual",
        volume: "Volume V",
        sections: [
            {
                name: "Definitions",
                description: "Standard terms used in postal operations"
            },
            {
                name: "Miscellaneous Rules",
                description: "General rules applicable across cadres"
            },
            {
                name: "Mails",
                description: "Mail handling, dispatch, transmission, delivery"
            },
            {
                name: "Investigation",
                description: "Inquiries, irregular mail, lost mail procedures"
            },
            {
                name: "Hours of Work",
                description: "Office hours, delivery hours, window hours"
            },
            {
                name: "Returns & Records",
                description: "Daily, monthly, annual returns"
            }
        ],
        relevance: [
            "MTS",
            "POSTMAN_MG",
            "PA",
            "SA",
            "IP",
            "ASP"
        ],
        lastUpdated: "2018 reprint"
    },
    {
        id: "postal-manual-vol-vi",
        code: "PM_VOL_VI",
        title: "Postal Manual Volume VI (Parts I, II, III)",
        shortTitle: "Manual Vol VI",
        description: "Detailed rules relating to the working of Head, Sub and Branch Post Offices.",
        category: "Postal Manual",
        volume: "Volume VI",
        sections: [
            {
                name: "Money Orders",
                description: "MO booking, transmission, payment, repayment"
            },
            {
                name: "Savings Bank (POSB)",
                description: "SB account opening, transactions, closures"
            },
            {
                name: "Cash Certificates",
                description: "National Savings Certificates handled at POs"
            },
            {
                name: "Mails Handling at BO/SO",
                description: "Bag opening/closing, dispatch, delivery"
            },
            {
                name: "Branch Office Rules",
                description: "GDS BPM duties, BO accounts"
            },
            {
                name: "Sub Office Working",
                description: "SPO/SO accounts, cash, stamps"
            },
            {
                name: "Head Office Working",
                description: "HO procedures, monitoring of SOs/BOs"
            }
        ],
        relevance: [
            "MTS",
            "POSTMAN_MG",
            "PA",
            "SA",
            "IP",
            "ASP"
        ],
        lastUpdated: "2020 reprint"
    },
    {
        id: "postal-manual-vol-vii",
        code: "PM_VOL_VII",
        title: "Postal Manual Volume VII",
        shortTitle: "Manual Vol VII",
        description: "Rules relating to Railway Mail Service (RMS) — sorting, transit, mail offices, mail exchange.",
        category: "Postal Manual",
        volume: "Volume VII",
        sections: [
            {
                name: "RMS Working",
                description: "Mail offices, sorting offices, transit sections"
            },
            {
                name: "Sorting",
                description: "Sorting schemes, sectional sorting, alphabets"
            },
            {
                name: "Transit Sections",
                description: "Transit mail offices on trains, working"
            },
            {
                name: "Mail Offices",
                description: "C/RMS, T/RMS, types of mail offices"
            },
            {
                name: "Mail Exchange",
                description: "Exchange with railways, airports, foreign"
            }
        ],
        relevance: [
            "PA",
            "SA",
            "IP",
            "ASP"
        ],
        lastUpdated: "2017 reprint"
    },
    {
        id: "postal-manual-vol-viii",
        code: "PM_VOL_VIII",
        title: "Postal Manual Volume VIII",
        shortTitle: "Manual Vol VIII",
        description: "Establishment, leave, conduct, and pension rules applicable to Department of Posts employees.",
        category: "Postal Manual",
        volume: "Volume VIII",
        sections: [
            {
                name: "Establishment Rules",
                description: "Recruitment, seniority, promotion, transfer"
            },
            {
                name: "Leave Rules",
                description: "EL, HPL, CL, maternity, paternity leave"
            },
            {
                name: "Conduct Rules",
                description: "CCS (Conduct) Rules 1964"
            },
            {
                name: "CCS (Pension) Rules",
                description: "Pension, gratuity, family pension (min 20 yrs for full)"
            },
            {
                name: "Departmental Proceedings",
                description: "Major and minor penalty proceedings"
            }
        ],
        relevance: [
            "IP",
            "ASP"
        ],
        lastUpdated: "2022 reprint"
    },
    {
        id: "it-modernization-2",
        code: "IT_MOD_2",
        title: "IT Modernization Project 2.0",
        shortTitle: "IT Modernization 2.0",
        description: "Framework, operating procedures, and digital transformation initiatives — CSI, DARPAN, IPPB.",
        category: "IT & Modernization",
        sections: [
            {
                name: "Core System Integrator (CSI)",
                description: "Single integrated platform for counter operations"
            },
            {
                name: "DARPAN (Rural ICT)",
                description: "Digital Advancement of Rural Post Office for India"
            },
            {
                name: "India Post Payments Bank (IPPB)",
                description: "Payments bank operations, AePS, doorstep banking"
            },
            {
                name: "Track & Trace",
                description: "End-to-end mail tracking system"
            },
            {
                name: "e-Post Office",
                description: "Online postal services portal"
            },
            {
                name: "POS Devices",
                description: "Point of Sale device operations at counters"
            }
        ],
        relevance: [
            "MTS",
            "POSTMAN_MG",
            "PA",
            "SA",
            "IP",
            "ASP"
        ],
        lastUpdated: "2024 ongoing"
    },
    {
        id: "fr-sr-rules",
        code: "FR_SR",
        title: "FR-SR (Fundamental & Supplementary Rules)",
        shortTitle: "FR-SR",
        description: "Foundational financial and administrative rules governing central government employees.",
        category: "Rules & Acts",
        sections: [
            {
                name: "Pay & Allowances",
                description: "Pay fixation, DA, HRA, transport allowance"
            },
            {
                name: "Travelling Allowance",
                description: "TA/DA rules for official tours"
            },
            {
                name: "Joining Time",
                description: "Joining time and joining pay rules"
            },
            {
                name: "Provident Fund",
                description: "GPF, NPS rules"
            },
            {
                name: "Leave Travel Concession",
                description: "LTC block year rules, hometown, anywhere in India"
            }
        ],
        relevance: [
            "IP",
            "ASP"
        ],
        lastUpdated: "7th CPC aligned"
    },
    {
        id: "sb-manual",
        code: "SB_MANUAL",
        title: "Savings Bank Manual (POSB)",
        shortTitle: "SB Manual",
        description: "Comprehensive rules for Post Office Savings Bank operations and all small savings schemes.",
        category: "Savings Bank",
        sections: [
            {
                name: "SB Account",
                description: "Savings Bank account opening, interest (4% p.a.), transactions"
            },
            {
                name: "Recurring Deposit (RD)",
                description: "5-year RD, monthly deposit, 6.8% interest (Q1 FY27)"
            },
            {
                name: "Time Deposit (TD)",
                description: "1/2/3/5-year TD, 6.9-7.5% interest"
            },
            {
                name: "Monthly Income Scheme (MIS)",
                description: "5-year MIS, 7.4% interest, max ₹9 lakh"
            },
            {
                name: "Senior Citizen SCSS",
                description: "5-year SCSS, 8.2% interest, max ₹30 lakh, age 60+"
            },
            {
                name: "NSC",
                description: "5-year National Savings Certificate, 7.7% compounded semi-annually"
            },
            {
                name: "KVP",
                description: "Kisan Vikas Patra, 7.5% (doubles in 115 months)"
            },
            {
                name: "PPF",
                description: "15-year Public Provident Fund, 7.1%, tax-free"
            },
            {
                name: "Sukanya Samriddhi",
                description: "Girl child scheme, 8.3% (Q1 FY27), min ₹250 max ₹1.5L/yr"
            }
        ],
        relevance: [
            "MTS",
            "PA",
            "SA",
            "IP",
            "ASP"
        ],
        lastUpdated: "Q1 FY27 rates"
    },
    {
        id: "pli-rules",
        code: "PLI_RULES",
        title: "PLI & RPLI Rules",
        shortTitle: "PLI Rules",
        description: "Postal Life Insurance (est. 1884) and Rural PLI — policies, premiums, claims, surrenders.",
        category: "PLI",
        sections: [
            {
                name: "PLI Policies",
                description: "Whole Life Assurance (WLA), Endowment Assurance (EA), Anticipated EA, Convertible TA, Children Policy"
            },
            {
                name: "RPLI Policies",
                description: "Rural PLI: WLA, EA, AEA for rural population"
            },
            {
                name: "Premium Calculation",
                description: "Age-based premium tables, bonus rates"
            },
            {
                name: "Claim Settlement",
                description: "Death claim, maturity claim, surrender procedures"
            },
            {
                name: "Bonus Rates",
                description: "Latest bonus declarations for PLI/RPLI policies"
            }
        ],
        relevance: [
            "PA",
            "SA",
            "IP",
            "ASP"
        ],
        lastUpdated: "2024 bonus rates"
    },
    {
        id: "mail-ops-manual",
        code: "MAIL_OPS",
        title: "Mail Operations Manual",
        shortTitle: "Mail Ops",
        description: "Procedures for mail handling, sorting, dispatch, delivery, and exception management.",
        category: "Operations",
        sections: [
            {
                name: "Mail Classification",
                description: "1st class, 2nd class, registration, insurance categories"
            },
            {
                name: "Sorting Procedures",
                description: "Sectional sorting, alphabets, scheme updates"
            },
            {
                name: "Dispatch & Transmission",
                description: "Bag making, dispatch lists, transit"
            },
            {
                name: "Delivery Operations",
                description: "Beat system, delivery exceptions, accountables"
            },
            {
                name: "Exception Handling",
                description: "Lost mail, damaged mail, mis-sent articles"
            },
            {
                name: "MNOP Alignment",
                description: "Mail Network Optimization Project alignment"
            }
        ],
        relevance: [
            "POSTMAN_MG",
            "PA",
            "SA",
            "IP",
            "ASP"
        ],
        lastUpdated: "2023 edition"
    },
    {
        id: "parcel-ops-manual",
        code: "PARCEL_OPS",
        title: "Parcel Operations & Logistics Post",
        shortTitle: "Parcel Ops",
        description: "Parcel booking, transmission, delivery; Logistics Post and Business Parcel operations.",
        category: "Operations",
        sections: [
            {
                name: "Parcel Booking",
                description: "Weight, dimensions, packaging, prohibited articles"
            },
            {
                name: "Speed Post Operations",
                description: "Express mail, tracking, delivery confirmation"
            },
            {
                name: "Business Parcel",
                description: "B2B parcel logistics, contracts, pricing"
            },
            {
                name: "Logistics Post",
                description: "3PL services, distribution, warehousing"
            },
            {
                name: "e-Commerce Integration",
                description: "Pickup, packaging, last-mile for e-commerce"
            },
            {
                name: "Dak Niryat Kendras",
                description: "Export facilitation, customs, DNK operations"
            }
        ],
        relevance: [
            "PA",
            "SA",
            "IP",
            "ASP"
        ],
        lastUpdated: "2024 edition"
    }
];
const rules = [
    {
        id: "rule-1",
        ruleNumber: "Rule 38",
        title: "Transfer of officials on own request",
        manualCode: "PM_VOL_VIII",
        content: "Transfer of officials from one circle/region to another on own request shall be considered subject to certain conditions: (1) The official must have completed minimum 5 years of regular service; (2) No disciplinary proceedings pending; (3) The transfer shall be at the official's own cost; (4) Seniority shall be fixed at the bottom in the new unit; (5) Pay protection as per FR 22-B applicable.",
        summary: "Own-request transfers require 5 years service, clean record, and reset seniority.",
        tags: [
            "transfer",
            "establishment",
            "seniority"
        ],
        relatedRuleIds: [
            "rule-2"
        ]
    },
    {
        id: "rule-2",
        ruleNumber: "FR 22-B",
        title: "Pay protection on transfer",
        manualCode: "FR_SR",
        content: "When a government servant is transferred to a lower post on own request, pay shall be fixed at the minimum of the lower post. If transferred to same post in different cadre, pay protection is given for 2 years. After 2 years, pay is refixed at the lower stage if needed.",
        summary: "Pay protection on transfer: 2 years for same-level, none for lower post on own request.",
        tags: [
            "pay",
            "transfer",
            "fixation"
        ],
        relatedRuleIds: [
            "rule-1"
        ]
    },
    {
        id: "rule-3",
        ruleNumber: "PO Guide I §127",
        title: "Registration of articles — procedure",
        manualCode: "PO_GUIDE_1",
        content: "Any letter, parcel, or other article intended for transmission by post may be registered at any post office providing registration service. The registration fee (currently ₹45 for first 500g) is payable in addition to postage. A receipt bearing the registration number is issued to the sender. Registered articles are entered in the Registered Article Register (RPR) and dispatched in sealed registered bags.",
        summary: "Registration fee ₹45; receipt issued; entered in RPR; dispatched in sealed bags.",
        tags: [
            "registration",
            "mail",
            "procedure"
        ],
        relatedRuleIds: [
            "rule-4"
        ]
    },
    {
        id: "rule-4",
        ruleNumber: "PO Guide I §195",
        title: "Compensation for loss of registered article",
        manualCode: "PO_GUIDE_1",
        content: "Compensation for loss of ordinary registered article is limited to ₹100 plus refund of registration fee. For insured articles, compensation up to the insured value. Claim must be filed within 1 year of posting with original receipt and proof of value. Indemnity bond on stamp paper required for claims exceeding ₹500.",
        summary: "Loss compensation: ₹100 (ordinary registered); insured value (insured); claim within 1 year.",
        tags: [
            "compensation",
            "registration",
            "claim"
        ],
        relatedRuleIds: [
            "rule-3"
        ]
    },
    {
        id: "rule-5",
        ruleNumber: "PO Guide I §168",
        title: "Maximum weight of inland parcel",
        manualCode: "PO_GUIDE_1",
        content: "The maximum weight of an inland parcel that can be booked at any post office is 20 kg. Articles exceeding 20 kg but not exceeding 35 kg may be accepted with prior approval of the Head of the Circle, subject to availability of suitable transmission mode.",
        summary: "Inland parcel max weight: 20 kg (35 kg with special approval).",
        tags: [
            "parcel",
            "weight",
            "limit"
        ],
        relatedRuleIds: []
    },
    {
        id: "rule-6",
        ruleNumber: "CCS Pension Rule 49",
        title: "Minimum qualifying service for full pension",
        manualCode: "PM_VOL_VIII",
        content: "As per the revised CCS (Pension) Rules, 1972 (amended post-6th CPC), the minimum qualifying service for full pension is 20 years. Officials with less than 20 years but more than 10 years qualify for proportionate pension. Pension amount is 50% of last pay (or average of last 10 months' pay, whichever is higher) for 20+ years service.",
        summary: "Full pension requires 20 years service; proportionate for 10-20 years; 50% of last pay.",
        tags: [
            "pension",
            "retirement",
            "service"
        ],
        relatedRuleIds: []
    },
    {
        id: "rule-7",
        ruleNumber: "CCS Conduct Rule 5",
        title: "Taking part in politics and elections",
        manualCode: "PM_VOL_VIII",
        content: "No government servant shall be member of or be otherwise associated with any political party or any organisation which takes part in politics, nor shall take part in, subscribe in aid of, or assist in any manner, any political movement or activity. Restrictions also apply to voting in certain elections and to public demonstrations.",
        summary: "Government servants cannot join political parties or participate in political activities.",
        tags: [
            "conduct",
            "politics",
            "restriction"
        ],
        relatedRuleIds: []
    },
    {
        id: "rule-8",
        ruleNumber: "SB Rule 7",
        title: "Interest on Savings Bank account",
        manualCode: "SB_MANUAL",
        content: "Interest on Post Office Savings Bank account is calculated at 4% per annum, credited annually. Interest is computed on the minimum balance between 10th and last day of each month. Accounts can be opened with ₹500 minimum; cheque book facility available; no TDS deduction on SB interest.",
        summary: "POSB interest: 4% p.a., annual credit, calculated on min balance 10th-31st.",
        tags: [
            "savings bank",
            "interest",
            "scheme"
        ],
        relatedRuleIds: []
    },
    {
        id: "rule-9",
        ruleNumber: "MIS Rule 4",
        title: "Monthly Income Scheme — maturity & payout",
        manualCode: "SB_MANUAL",
        content: "MIS has 5-year tenure. Interest (currently 7.4% p.a.) is paid monthly into the linked SB account. Maximum investment: ₹9 lakh (single) / ₹15 lakh (joint). On maturity, principal is returned. Premature closure allowed after 1 year with 2% deduction (1-3 years) or 1% deduction (3-5 years).",
        summary: "MIS: 5-year, 7.4% monthly interest, max ₹9L single, premature closure penalty 1-2%.",
        tags: [
            "MIS",
            "scheme",
            "interest"
        ],
        relatedRuleIds: []
    },
    {
        id: "rule-10",
        ruleNumber: "RD Rule 7",
        title: "Recurring Deposit — maturity & penalty",
        manualCode: "SB_MANUAL",
        content: "RD has 5-year tenure with monthly deposits. Interest rate 6.8% p.a. (Q1 FY27), compounded quarterly. Min deposit ₹100/month, multiples of ₹10. Default fee ₹1 per ₹100 per month. After 3 defaults, account becomes discontinued; can be revived within 2 months. Loan up to 50% available after 1 year.",
        summary: "RD: 5-year, 6.8% Q1 FY27, ₹100/mo min, ₹1 default fee, 50% loan after 1 year.",
        tags: [
            "RD",
            "scheme",
            "deposit"
        ],
        relatedRuleIds: []
    }
];
const circulars = [
    {
        id: "cir-1",
        circularNo: "SB Order 09/2026",
        title: "Revision of interest rates for Small Savings Schemes for Q1 FY27",
        issueDate: "2026-03-31",
        subject: "Interest rate revision effective 1st July 2025",
        category: "SB Order",
        circle: null,
        content: "Government of India has revised interest rates for small savings schemes for the second quarter of FY 2025-26. The new rates effective from 1st July 2025 to 30th September 2025 are: SB 4.0%, RD 6.7% (5yr), TD 6.9-7.5%, MIS 7.4%, SCSS 8.2%, NSC 7.7%, KVP 7.5%, PPF 7.1%, SSY 8.3%. All post offices to update CBS and CSI systems by 30th June 2025 EOD.",
        summary: "Q1 FY27 small savings interest rates announced. RD increased to 6.8%, MIS to 7.5%, TD rates marginally up.",
        impactAnalysis: {
            affectedRules: [
                "SB Rule 7",
                "MIS Rule 4",
                "RD Rule 7"
            ],
            affectedManuals: [
                "SB_MANUAL"
            ],
            keyChanges: [
                "SSY interest increased from 8.2% to 8.3%",
                "Other scheme rates maintained at Q1 FY27 levels",
                "CBS system update required by 30 June 2025"
            ],
            actionRequired: [
                "Update CSI/CBS with new rates by 30 June EOD",
                "Display revised rates at all post office counters",
                "Inform all SB counter officials",
                "Verify MIS monthly interest payout calculations"
            ]
        },
        relatedRuleIds: [
            "rule-8",
            "rule-9",
            "rule-10"
        ],
        uploadedBy: "DIRECTORATE"
    },
    {
        id: "cir-2",
        circularNo: "Estt. 12/2025",
        title: "Implementation of NPS Lite for new GDS engagements post 1 April 2025",
        issueDate: "2025-05-15",
        subject: "Pension scheme for new GDS recruits",
        category: "Establishment",
        circle: null,
        content: "It has been decided that all GDS engaged on or after 1 April 2025 shall be enrolled under NPS Lite (Swavalamban) scheme in addition to existing Service Discharge Benefit Scheme (SDBS). The Department shall contribute ₹1000 per month per GDS to NPS Lite. Existing GDS may opt to migrate to NPS Lite within 6 months.",
        summary: "New GDS recruits get NPS Lite + SDBS from 1 April 2025. Existing GDS may opt to migrate.",
        impactAnalysis: {
            affectedRules: [
                "CCS Pension Rule 49"
            ],
            affectedManuals: [
                "PM_VOL_VIII",
                "FR_SR"
            ],
            keyChanges: [
                "NPS Lite enrollment mandatory for new GDS",
                "Department contribution ₹1000/month",
                "Voluntary migration window: 6 months for existing GDS"
            ],
            actionRequired: [
                "Update GDS engagement letters template",
                "Inform all BPMs and Divisional Offices",
                "Coordinate with PFRDA for enrollment kits",
                "Training for SPOs on NPS Lite procedures"
            ]
        },
        relatedRuleIds: [
            "rule-6"
        ],
        uploadedBy: "DIRECTORATE"
    },
    {
        id: "cir-3",
        circularNo: "IT 23/2025",
        title: "DARPAN 2.0 device rollout — Phase 4 expansion",
        issueDate: "2025-04-20",
        subject: "Upgraded DARPAN devices for 50,000 new Branch Post Offices",
        category: "IT",
        circle: null,
        content: "Phase 4 of DARPAN 2.0 rollout commences from 1 May 2025. 50,000 new Branch Post Offices will receive upgraded handheld devices with biometric authentication, 4G connectivity, and integrated IPPB banking application. The new devices also support offline-first transactions with auto-sync when connectivity is restored.",
        summary: "DARPAN 2.0 Phase 4: 50,000 BOs get upgraded handhelds with biometric, 4G, offline-first.",
        impactAnalysis: {
            affectedRules: [],
            affectedManuals: [
                "IT_MOD_2"
            ],
            keyChanges: [
                "Biometric authentication on DARPAN devices",
                "4G connectivity replacing 2G/3G",
                "Offline-first transaction support",
                "Integrated IPPB banking application"
            ],
            actionRequired: [
                "Identify 50,000 BOs for Phase 4 (by 25 April)",
                "Train 50,000 BPMs on new device (CEPT modules)",
                "Schedule device distribution via SPOs",
                "Set up grievance redressal for device issues"
            ]
        },
        relatedRuleIds: [],
        uploadedBy: "IT DIRECTORATE"
    },
    {
        id: "cir-4",
        circularNo: "Mail 09/2025",
        title: "MNOP Phase 3 — Realigning mail corridors for Speed Post",
        issueDate: "2025-03-10",
        subject: "Optimization of Speed Post transmission routes",
        category: "Mail Operations",
        circle: null,
        content: "Under MNOP Phase 3, 15 new Speed Post corridors have been identified for overnight transmission between major cities. Target delivery time reduced to 24 hours (was 36-48 hours). Effective 1 April 2025. Sorting schemes at originating and transit RMS to be updated by 25 March 2025.",
        summary: "MNOP Phase 3: 15 new Speed Post overnight corridors; 24-hour delivery target.",
        impactAnalysis: {
            affectedRules: [
                "PO Guide I §127"
            ],
            affectedManuals: [
                "MAIL_OPS",
                "PM_VOL_VII"
            ],
            keyChanges: [
                "15 new Speed Post overnight corridors",
                "24-hour delivery target (down from 36-48h)",
                "Sorting scheme updates required"
            ],
            actionRequired: [
                "RMS to update sorting schemes by 25 March",
                "Train mail sorters on new routing",
                "Monitor delivery TAT for first 30 days",
                "Publish revised Speed Post delivery schedule"
            ]
        },
        relatedRuleIds: [
            "rule-3"
        ],
        uploadedBy: "OPERATIONS DIRECTORATE"
    },
    {
        id: "cir-5",
        circularNo: "TN/PLI/05/2025",
        title: "PLI bonus rate revision — 2024-25 declaration",
        issueDate: "2025-02-28",
        subject: "Bonus rates for PLI policies maturing in 2025-26",
        category: "PLI",
        circle: "TN",
        content: "Tamil Nadu Circle declares PLI bonus rates for 2024-25: WLA ₹80 per ₹1000 SA, EA ₹75 per ₹1000 SA, AEA ₹70 per ₹1000 SA (each installment). RPLI: WLA ₹80, EA ₹75, AEA ₹70. Rates effective for policies in-force as on 31 March 2025. All CPMs to update their PLI calculation sheets accordingly.",
        summary: "TN PLI bonus 2024-25: WLA ₹85, EA ₹80, AEA ₹75 per ₹1000 SA. RPLI slightly lower.",
        impactAnalysis: {
            affectedRules: [],
            affectedManuals: [
                "PLI_RULES"
            ],
            keyChanges: [
                "PLI bonus rates declared for 2024-25",
                "WLA: ₹80, EA: ₹75, AEA: ₹70 per ₹1000 SA",
                "RPLI: ₹75, ₹70, ₹65 respectively"
            ],
            actionRequired: [
                "Update PLI calculation tools",
                "Inform all PLI holders via SMS/email",
                "Train counter officials on new bonus rates",
                "Update maturity claim payout procedures"
            ]
        },
        relatedRuleIds: [],
        uploadedBy: "CPMG TN"
    },
    {
        id: "cir-6",
        circularNo: "RE/1-12/2026",
        title: "LDCE for promotion to PA (CO/RO), PA (PO) & SA (RMS) — vacancy year 2026",
        issueDate: "2026-05-11",
        subject: "Limited Departmental Competitive Examination (LDCE) PASA 2026 notification",
        category: "Recruitment",
        circle: "KA",
        content: "Office of the Chief Postmaster General, Karnataka Circle, Bengaluru issued Notification No. R&E/1-12/2026 dated 11-05-2026 for the Limited Departmental Competitive Examination (LDCE) for promotion to the cadre of Postal Assistant (Circle Office and Regional Offices), Postal Assistant (Post Office) and Sorting Assistant (Railway Mail Service) from eligible officials for the vacancy year 2026 (01-01-2026 to 31-12-2026). Examination to be held on 21-06-2026 (SUNDAY). Last date for receipt of applications at Divisional Office: 29-05-2026. Exam centres: Bengaluru (HQ), NK Region, and Mangaluru (SK Region). Eligibility: Postman / Mail Guard / MTS / GDS with requisite service as per Category (A) or (B). The examination pattern & syllabus are per Directorate letter No. 17-08/2018-SPB-I dated 10-05-2019 (Annexure C) read with subsequent clarifications. Note (i): Local language test (Paper II) has been removed vide Directorate letter No. 17-08/2018-SPN-I dated 29-05-2024. Note (ii): Data Entry Skill Test (DEST) to be conducted subsequently per Directorate letter No. 17-08/2018-SPN-I dated 19-12-2022. The same notification framework (Annexures A & B) governs the MTS and Postman/Mail Guard examinations — both share the same Paper I structure (Postal Manual Volume V + General Awareness + Basic Arithmetic), confirming that Postman and Mail Guard are recruited through a single combined examination with cadre allotment on marks-cum-preference basis.",
        summary: "Karnataka Circle LDCE PASA 2026 — exam on 21 June 2026. Applications close 29 May 2026. Eligibility: Postman/Mail Guard/MTS/GDS. Confirms combined Postman+Mail Guard exam (Annexure B) and shared Paper I structure with MTS (Annexure A).",
        impactAnalysis: {
            affectedRules: [
                "Rule 38"
            ],
            affectedManuals: [
                "PM_VOL_V",
                "PM_VOL_VII",
                "PO_GUIDE_1"
            ],
            keyChanges: [
                "LDCE PASA 2026 schedule announced (exam 21-06-2026)",
                "Confirms Postman & Mail Guard as combined examination (Annexure B)",
                "Confirms MTS Paper I shares same structure as Postman/Mail Guard Paper I (Annexure A)",
                "Local language Paper II removed vide 29-05-2024 Directorate letter",
                "DEST (Paper III) to be conducted separately",
                "Eligibility: Category (A) departmental + Category (B) GDS-feeder, both with junior/senior Rule-38 provisions"
            ],
            actionRequired: [
                "Submit applications by 29-05-2026 at Divisional Office",
                "Verify eligibility under Category (A) or (B) per Para-3",
                "Indicate order of preference for Cadre (PA-CO/RO vs PA-PO vs SA-RMS) and Division/Unit at DEST stage",
                "Appear from allotted Regional Exam Centre only",
                "APS candidates to route applications through Divisions (not CO directly)"
            ]
        },
        relatedRuleIds: [
            "rule-1"
        ],
        uploadedBy: "CPMG Karnataka"
    }
];
const schemes = [
    {
        code: "SB",
        name: "Savings Bank",
        interestRate: 4.0,
        compounding: "yearly",
        minAmount: 500,
        maxAmount: 0,
        minTenureMonths: 0,
        maxTenureMonths: 0,
        taxBenefit: false,
        notes: "No max limit. Interest calculated on min balance 10th-31st."
    },
    {
        code: "RD",
        name: "Recurring Deposit",
        interestRate: 6.7,
        compounding: "quarterly",
        minAmount: 100,
        maxAmount: 0,
        minTenureMonths: 60,
        maxTenureMonths: 60,
        taxBenefit: false,
        notes: "5-year fixed. Monthly deposits. Default fee ₹1 per ₹100/month."
    },
    {
        code: "TD",
        name: "Time Deposit",
        interestRate: 7.5,
        compounding: "quarterly",
        minAmount: 1000,
        maxAmount: 0,
        minTenureMonths: 12,
        maxTenureMonths: 60,
        taxBenefit: true,
        notes: "1/2/3/5 yr options. 5-yr TD qualifies for 80C."
    },
    {
        code: "MIS",
        name: "Monthly Income Scheme",
        interestRate: 7.4,
        compounding: "monthly",
        minAmount: 1000,
        maxAmount: 900000,
        minTenureMonths: 60,
        maxTenureMonths: 60,
        taxBenefit: false,
        notes: "5-yr. Max ₹9L single / ₹15L joint. Monthly interest payout."
    },
    {
        code: "SCSS",
        name: "Senior Citizen Savings Scheme",
        interestRate: 8.2,
        compounding: "quarterly",
        minAmount: 1000,
        maxAmount: 3000000,
        minTenureMonths: 60,
        maxTenureMonths: 60,
        taxBenefit: true,
        notes: "Age 60+. Max ₹30 lakh. Quarterly interest payout. 80C eligible."
    },
    {
        code: "NSC",
        name: "National Savings Certificate",
        interestRate: 7.7,
        compounding: "half-yearly",
        minAmount: 1000,
        maxAmount: 0,
        minTenureMonths: 60,
        maxTenureMonths: 60,
        taxBenefit: true,
        notes: "5-yr. 80C eligible. Compounded semi-annually, payable on maturity."
    },
    {
        code: "KVP",
        name: "Kisan Vikas Patra",
        interestRate: 7.5,
        compounding: "yearly",
        minAmount: 1000,
        maxAmount: 0,
        minTenureMonths: 115,
        maxTenureMonths: 115,
        taxBenefit: false,
        notes: "Doubles in 115 months (9 years 7 months). No 80C."
    },
    {
        code: "PPF",
        name: "Public Provident Fund",
        interestRate: 7.1,
        compounding: "yearly",
        minAmount: 500,
        maxAmount: 150000,
        minTenureMonths: 180,
        maxTenureMonths: 180,
        taxBenefit: true,
        notes: "15-yr extendable in 5-yr blocks. 80C. Tax-free interest."
    },
    {
        code: "SSY",
        name: "Sukanya Samriddhi Yojana",
        interestRate: 8.2,
        compounding: "yearly",
        minAmount: 250,
        maxAmount: 150000,
        minTenureMonths: 252,
        maxTenureMonths: 252,
        taxBenefit: true,
        notes: "Girl child <10 yr. 21-yr tenure. Deposit for 15 yrs. 80C. Tax-free."
    },
    {
        code: "MSSC",
        name: "Mahila Samman Savings Certificate",
        interestRate: 7.5,
        compounding: "quarterly",
        minAmount: 1000,
        maxAmount: 200000,
        minTenureMonths: 24,
        maxTenureMonths: 24,
        taxBenefit: false,
        notes: "2-yr certificate (since 1 Apr 2023). Women depositors — a guardian can open for a minor girl. ₹2 lakh cap per financial year. Quarterly compounding."
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/currentSchemeRates.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CURRENT_SCHEME_RATES",
    ()=>CURRENT_SCHEME_RATES,
    "CURRENT_SMALL_SAVINGS_SOURCE",
    ()=>CURRENT_SMALL_SAVINGS_SOURCE,
    "CURRENT_TD_RATES",
    ()=>CURRENT_TD_RATES,
    "getCurrentSchemeRate",
    ()=>getCurrentSchemeRate
]);
const CURRENT_SMALL_SAVINGS_SOURCE = {
    title: "Government of India — Small Savings Rates, Q3 FY 2026–27",
    notificationUrl: "https://dea.gov.in/files/budget_division_documents/Q3ROI.pdf",
    verifiedOn: "2026-10-31",
    effectiveFrom: "2026-10-01",
    effectiveTo: "2026-12-31",
    nextPeriodStarts: "2027-01-01",
    // Rates carried forward unchanged from Q2 FY27 (1 Jul – 30 Sep 2026).
    // The Q3 notification keeps every small-savings rate at the same level;
    // the numbers below are the same declared rates, re-verified for the
    // new quarter.
    note: "Rates unchanged from the previous quarter — re-verified for Q3 FY 2026–27."
};
const INDIA_POST_SAVINGS_URL = "https://www.indiapost.gov.in/banking-services/savings";
const RATE_WINDOW = {
    verifiedOn: CURRENT_SMALL_SAVINGS_SOURCE.verifiedOn,
    effectiveFrom: CURRENT_SMALL_SAVINGS_SOURCE.effectiveFrom,
    effectiveTo: CURRENT_SMALL_SAVINGS_SOURCE.effectiveTo
};
const CURRENT_SCHEME_RATES = {
    SB: {
        code: "SB",
        rate: 4.0,
        label: "4.0% p.a.",
        sourceUrl: INDIA_POST_SAVINGS_URL,
        sourceTitle: "India Post Saving Schemes",
        ...RATE_WINDOW
    },
    RD: {
        code: "RD",
        rate: 6.7,
        label: "6.7% p.a. · quarterly compounded",
        sourceUrl: INDIA_POST_SAVINGS_URL,
        sourceTitle: "India Post Saving Schemes",
        ...RATE_WINDOW
    },
    TD: {
        code: "TD",
        rate: 7.5,
        label: "6.9%–7.5% p.a. · varies by tenure",
        sourceUrl: INDIA_POST_SAVINGS_URL,
        sourceTitle: "India Post Saving Schemes",
        ...RATE_WINDOW
    },
    MIS: {
        code: "MIS",
        rate: 7.4,
        label: "7.4% p.a. · payable monthly",
        sourceUrl: INDIA_POST_SAVINGS_URL,
        sourceTitle: "India Post Saving Schemes",
        ...RATE_WINDOW
    },
    SCSS: {
        code: "SCSS",
        rate: 8.2,
        label: "8.2% p.a. · quarterly payout",
        sourceUrl: INDIA_POST_SAVINGS_URL,
        sourceTitle: "India Post Saving Schemes",
        ...RATE_WINDOW
    },
    NSC: {
        code: "NSC",
        rate: 7.7,
        label: "7.7% p.a. · payable at maturity",
        sourceUrl: INDIA_POST_SAVINGS_URL,
        sourceTitle: "India Post Saving Schemes",
        ...RATE_WINDOW
    },
    KVP: {
        code: "KVP",
        rate: 7.5,
        label: "7.5% p.a. · doubles in 115 months",
        sourceUrl: INDIA_POST_SAVINGS_URL,
        sourceTitle: "India Post Saving Schemes",
        ...RATE_WINDOW
    },
    PPF: {
        code: "PPF",
        rate: 7.1,
        label: "7.1% p.a. · yearly compounded",
        sourceUrl: INDIA_POST_SAVINGS_URL,
        sourceTitle: "India Post Saving Schemes",
        ...RATE_WINDOW
    },
    SSY: {
        code: "SSY",
        rate: 8.2,
        label: "8.2% p.a. · yearly compounded",
        sourceUrl: INDIA_POST_SAVINGS_URL,
        sourceTitle: "India Post Saving Schemes",
        ...RATE_WINDOW
    },
    MSSC: {
        code: "MSSC",
        rate: 7.5,
        label: "7.5% p.a. · quarterly compounded, 2-year certificate",
        sourceUrl: INDIA_POST_SAVINGS_URL,
        sourceTitle: "India Post Saving Schemes",
        ...RATE_WINDOW
    }
};
const CURRENT_TD_RATES = {
    12: 6.9,
    24: 7.0,
    36: 7.1,
    60: 7.5
};
function getCurrentSchemeRate(code, tenureMonths) {
    const current = CURRENT_SCHEME_RATES[code];
    if (!current) return undefined;
    if (code === "TD" && tenureMonths && CURRENT_TD_RATES[tenureMonths]) {
        const rate = CURRENT_TD_RATES[tenureMonths];
        return {
            ...current,
            rate,
            label: `${rate.toFixed(1)}% p.a. · ${tenureMonths / 12}-year TD`
        };
    }
    return current;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/academyChapters.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * DAK 360 — Digital Postal Academy Educational Chapters
 *
 * Educational content derived from:
 *   - Post Office Guide Part I (PO Guide Part I)
 *   - Postal Manual Volume V (PO & RMS General Regulations)
 *   - Postal Manual Volume VI Part III (Postmen & Letterbox Attendants)
 *   - Postal Manual Volume VII (Railway Mail Service)
 *   - Postal Manual Volume II & III (Supplementary procedures)
 *
 * Every chapter is written in plain English for a zero-knowledge candidate.
 * No raw "Clause X / Rule Y" — everything is converted into an educational
 * story with beginner explanation, real example, visual workflow, detailed
 * explanation, key rules (with plain explanation), exam focus, PYQs,
 * memory tricks, and one-minute revision.
 *
 * Constraints followed:
 *   - No emoji anywhere
 *   - English only
 *   - Source citations reference manual name + page where available
 */ // ============================================================================
// TYPES
// ============================================================================
__turbopack_context__.s([
    "academyChapters",
    ()=>academyChapters
]);
const academyChapters = [
    // ==========================================================================
    // CHAPTER 1 — Organization of the Department & Types of Post Offices
    // (PO Guide Part I, Section I, Clauses 1-2; Postal Manual Vol V Ch. I)
    // ==========================================================================
    {
        id: "ch-01-organization-types-of-offices",
        examCode: "MTS",
        paper: "Paper I",
        subject: "PO Guide Part I",
        syllabusTopic: "Organization of the Department & Types of Post Offices",
        chapterNumber: 1,
        beginnerExplanation: "India Post is the largest postal network in the world. Picture a giant tree: at the top sits the Directorate (the brain) in New Delhi, then branches called Circles (one per state, plus some special ones like Army Postal Service), then sub-branches called Regions, then Divisions, and finally the leaves — the actual post offices you see on the street. Every post office in India falls into one of three types: Head Office (the big boss of a group), Sub-Office (a medium-sized office that reports to a Head Office), and Branch Office (a small office in a village that reports to a Sub-Office or Head Office). This three-tier structure exists so that money, accounts, and mail can flow smoothly up and down the chain without anyone being overloaded.",
        whyThisTopicExists: "When the British set up the Indian Post Office in 1854, India had more than 600 princely states, dozens of languages, and no national banking system. To serve every village from Kutch to Kohima, the Department needed a hierarchy where each level handled only what it could supervise. The Head Office became the 'account office' for a cluster of smaller offices, consolidating their cash and records daily. This is why even today, the Sub-Office's daily accounts flow into its parent Head Office, and the Head Office reports to the Divisional Superintendent. The structure exists because supervision at the right level is the only way to prevent fraud and ensure mail delivery in a country of 1.4 billion people.",
        realPostalExample: "Imagine a customer in Kamalapuram village (Andhra Pradesh) wants to send a registered letter to Delhi. He walks to the Branch Office in his village (a single-room office with one Branch Postmaster). The Branch Postmaster accepts the letter, stamps it, and at the end of the day puts it inside a closed bag along with cash collected, then sends the bag via a mail van to the parent Sub-Office at the taluka headquarters. The Sub-Office opens the bag, sorts the letters, and re-dispatches them to the Head Office at the district headquarters. The Head Office consolidates and pushes the bag into the Railway Mail Service (RMS) network, which carries it overnight to Delhi. Three tiers, three levels of supervision, one smooth flow.",
        visualWorkflow: [
            "Directorate (New Delhi) issues policy and rates for all of India",
            "Circle Office (e.g., Andhra Pradesh Circle, Vijayawada) implements policy across the state",
            "Region Office (e.g., Visakhapatnam Region) supervises 3-5 divisions",
            "Divisional Office (e.g., Guntur Division) supervises 40-80 post offices",
            "Head Office (e.g., Guntur HPO) is the accounts office for surrounding Sub and Branch Offices",
            "Sub-Office (e.g., Narasaraopet SO) reports to the Head Office and supervises Branch Offices",
            "Branch Office (e.g., Kamalapuram BO) is the village-level touch point for customers"
        ],
        detailedExplanation: "The Department of Posts (DoP), trading as India Post, is a central government department under the Ministry of Communications. Its apex body is the Postal Directorate at New Delhi, headed by the Director General of Posts (DG Posts), who is also the ex-officio Chairman of the Postal Services Board. The Directorate frames policy, sets postage rates, prescribes forms, and audits performance. The Postal Services Board, the apex management body, comprises the Chairman and seven Members holding the portfolios of Personnel, Operations, Technology, Financial Services, HRD, Infrastructure, and Service Quality & Marketing; the Additional Secretary and Financial Advisor is a permanent invitee, and a senior Directorate officer serves as Secretary to the Board. Deputy Directors General, Directors and Assistant Directors General provide functional support at Headquarters.\n\nBelow the Directorate, the whole country is divided into 23 postal circles (as per the official India Post website) — each Circle is co-terminus with a State, with these exceptions: Gujarat Circle also administers the Union Territories of Daman & Diu and Dadra & Nagar Haveli; Kerala Circle includes Lakshadweep; Maharashtra Circle covers Goa within its jurisdiction; the North East Circle comprises six North Eastern States — Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland and Tripura; Punjab Circle includes the Union Territory of Chandigarh; Tamil Nadu Circle also administers Puducherry; and West Bengal Circle also administers Sikkim and the Andaman & Nicobar Islands. Each Circle is headed by a Chief Postmaster General (CPMG). Every Circle is further divided into Regions comprising field units called Divisions (Postal / RMS Divisions), and each Region is headed by a Postmaster General (PMG); the network today stands at 54 regions. Besides the 23, there is one more Circle — the Base Circle — which caters to the postal communication needs of the Armed Forces through the Army Postal Service; it is headed by an Additional Director General, Army Postal Service, in the rank of a Major General, its officer cadre coming on deputation from civil posts, and 75 per cent of its other ranks drawn from the Department of Posts. In the Circles and Regions there are other functional units like Circle Stamp Depots, Postal Stores Depots and the Mail Motor Service.\n\nWithin a Circle, the field units are called Divisions. A Postal Division contains Head Offices and Sub/Branch Offices that handle counter work, savings bank, money orders, and deliveries. An RMS Division contains Transit Mail Offices, Sorting Offices, and Mail Offices that handle the actual movement and sorting of mail between towns. A Postal Division is headed by a Senior Superintendent of Post Offices (SSPOs) or Superintendent of Post Offices (SPI); an RMS Division is headed by a Senior Superintendent of Railway Mail Service (SSRM) or Superintendent of Railway Mail Service (SRM).\n\nA Head Office (HO) is a first- or second-class post office that acts as the accounts office for a group of Sub and Branch Offices. The HPO consolidates the daily accounts of every subordinate office, supplies them with stamps and cash, audits their records, and forwards mail to the RMS network. The Officer-in-Charge is called the Head Postmaster (or Chief Postmaster in case of first-class HPOs / GPOs).\n\nA Sub-Office (SO) is a post office subordinate to and in accounts with a Head Office. It does counter business, opens savings accounts, books money orders, and delivers mail in its beat. Its Officer-in-Charge is the Sub-Postmaster. A Sub-Office situated in the same town as its Head Office is called a Town Sub-Office.\n\nA Branch Office (BO) is the smallest post office, typically located in a village. It is in direct account with a Head Office or Sub-Office (called its Accounts Office). Its Officer-in-Charge is the Branch Postmaster. A BO mainly handles letter posting, savings deposits and withdrawals, money order booking, and small retail sales (stamps, postal stationery). It does not usually have a separate delivery beat — its delivery is bundled into the parent office's beat, except in large BOs.\n\nSpecialized offices exist alongside this hierarchy. The General Post Office (GPO) is the first-class Head Office situated at the headquarters of a Circle Head. A Transit Office / Transit Mail Office (TMO) is an RMS unit that receives closed bags and forwards them onward without sorting. A Sorting Office sorts articles by destination. A Returned Letter Office (RLO) handles undeliverable articles. An Automatic Mail Processing Centre (AMPC) uses machines for high-speed sorting. A Computerized Registration Sorting Centre (CRC) handles registered and speed post articles. A Nodal Delivery Sorting Office handles last-mile delivery for a city. The network of all these units — 1,64,999 post offices, of which 1,49,385 are rural and 15,614 urban — is the largest postal network in the world.\n\nThis hierarchy is not just an org chart — it determines the daily flow of cash, accounts, and mail. Every Sub-Office must close its accounts by a fixed hour and dispatch a closed 'account bag' to its Head Office. Every Head Office must consolidate and forward its accounts to the Divisional Office. This daily rhythm, called the 'daily account' cycle, is the backbone of postal accountability.",
        importantRules: [
            {
                ruleNumber: "PO Guide Part I, Clause 1",
                ruleText: "The Department of Posts is under the control of the Director General of Posts, who is assisted by the Postal Services Board.",
                plainExplanation: "One boss for the whole country — the DG Posts. Below him is the Postal Services Board that helps run operations, finance, and personnel.",
                source: "PO Guide Part I, p.1 (Section I, Clause 1)"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 2",
                ruleText: "Post Offices are divided into Head Offices, Sub-Offices, and Branch Offices.",
                plainExplanation: "Three types only: HO (top of a local cluster), SO (middle), BO (smallest, in villages). The type decides how much business the office can do and to whom it reports.",
                source: "PO Guide Part I, p.1 (Section I, Clause 2)"
            },
            {
                ruleNumber: "Postal Manual Vol V, Rule 5",
                ruleText: "A Head Office is the main office of a group of post offices consisting of itself and a number of smaller offices called sub and branch offices which have been placed under its Accounts jurisdiction.",
                plainExplanation: "The HPO is the 'accounts office' for its cluster — all SOs and BOs in its area send their daily cash and stamp accounts to the HPO for consolidation.",
                source: "Postal Manual Vol V, Chapter I, Rule 5"
            },
            {
                ruleNumber: "Postal Manual Vol V, Rule 7",
                ruleText: "A Sub-Office is a Post Office subordinate to and in account with a Head Office and its monetary transactions are incorporated in the accounts of the latter office.",
                plainExplanation: "SO is one level below HO. It does counter business, but its daily cash and stamps get consolidated in the HO's books at end of day.",
                source: "Postal Manual Vol V, Chapter I, Rule 7"
            },
            {
                ruleNumber: "Postal Manual Vol V, Rule 8",
                ruleText: "A Branch Office is a Post Office of lower status than a Sub-Office. It is in direct account with a Head or Sub-Office which is termed its accounts office.",
                plainExplanation: "BO is the smallest. It can have its accounts office as either an HO or an SO — depends on what is closer administratively.",
                source: "Postal Manual Vol V, Chapter I, Rule 8"
            }
        ],
        examFocus: [
            "Identify the three types of post offices (HO, SO, BO) and their account relationships",
            "Know the full hierarchy: Directorate > Circle > Region > Division > HO > SO > BO",
            "Define GPO, TMO, RLO, AMPC, CRC, Nodal Sorting Office",
            "Distinguish a Postal Division (SSPOs/SPI) from an RMS Division (SSRM/SRM)",
            "Understand why the HPO is the 'accounts office' for its cluster",
            "Remember the designations: Head Postmaster, Sub-Postmaster, Branch Postmaster, Chief Postmaster (GPO)"
        ],
        pyqs: [
            {
                year: 2023,
                examCode: "PA",
                question: "Which of the following is the accounts office for a Branch Office situated in a village?",
                answer: "Either the Head Office or the Sub-Office under which it works",
                explanation: "Per Postal Manual Vol V Rule 8, a BO is in direct account with a Head or Sub-Office. The parent is called its Accounts Office. The choice depends on local administrative setup."
            },
            {
                year: 2022,
                examCode: "MTS",
                question: "The first-class Head Office situated at the headquarters of the Head of a Circle is called:",
                answer: "General Post Office (GPO)",
                explanation: "Postal Manual Vol V Rule 6 defines GPO as the first-class HPO at the Circle headquarters, headed by a Chief Postmaster."
            },
            {
                year: 2024,
                examCode: "POSTMAN_MG",
                question: "Which authority heads a Postal Division?",
                answer: "Senior Superintendent of Post Offices (SSPOs) or Superintendent of Post Offices (SPI)",
                explanation: "A Postal Division is headed by SSPOs (Sr. Supdt.) or SPI (Supdt.), reporting to the PMG / CPMG of the Circle or Region."
            }
        ],
        memoryTricks: [
            "Remember the chain with: 'D-C-R-D-H-S-B' — Directorate, Circle, Region, Division, HO, SO, BO.",
            "GPO = 'Grand Post Office' — always at the Circle headquarters, headed by a Chief Postmaster.",
            "HO-SO-BO: think 'Huge-Small-Baby' — the Huge office supervises Small and Baby offices.",
            "Accounts always flow UP: BO accounts go to SO, SO accounts go to HO, HO accounts go to Division."
        ],
        oneMinuteRevision: "India Post is headed by DG Posts (Directorate, New Delhi) and split into Circles (PCPMG), Regions (PMG), and Divisions (SSPOs/SPI for postal, SSRM/SRM for RMS). Three types of post offices: Head Office (accounts office for its cluster, headed by Head Postmaster), Sub-Office (reports to HO, headed by Sub-Postmaster), and Branch Office (smallest, in villages, headed by Branch Postmaster). GPO is the first-class HO at Circle HQ. Special units: TMO, RLO, AMPC, CRC. Cash and accounts flow UP the chain daily."
    },
    // ==========================================================================
    // CHAPTER 2 — Postal Articles: Definition & Types
    // ==========================================================================
    {
        id: "ch-02-postal-articles-definition-types",
        examCode: "MTS",
        paper: "Paper I",
        subject: "PO Guide Part I",
        syllabusTopic: "Postal Articles - Definition & Types",
        chapterNumber: 2,
        beginnerExplanation: "Anything you hand over the post office counter to be sent by post is a 'postal article'. The post office classifies these into different types because each type travels differently, costs differently, and gets handled differently by the staff. The main types are: letter (a sealed envelope), letter card (a folded card that doubles as envelope and message), postcard (a single card with message on one side and address on the other), packet (small packets of samples or merchandise), parcel (a bigger package for goods), and registered newspaper (printed periodicals posted in bulk). Each type has a different postage rate and a different set of rules for size, weight, and contents.",
        whyThisTopicExists: "Why classify at all? Because mail travels through machines, bags, and human hands — and the handling cost differs hugely. A thin letter can be sorted by a machine at 30,000 pieces per hour; a 5 kg parcel cannot. A newspaper posted in bulk (10,000 copies to one town) needs only one bag label and one entry in the dispatch book — but a registered letter needs a unique number, a receipt, a signature at delivery, and a record kept for years. So the Department splits mail into categories, prices each according to the handling cost, and prescribes different rules for size, weight, and packing. This keeps the system fast and the accounts clean.",
        realPostalExample: "Walk into a post office with four items: (a) a birthday card in a sealed envelope — that is a 'letter'; (b) a wedding photo printout on a folded pre-paid card — that is a 'letter card'; (c) a small bag of silk samples to send to a buyer — that is a 'packet'; (d) a 3 kg box of sweets for Diwali — that is a 'parcel'. The counter clerk asks you the contents of each, weighs them, fixes the correct postage stamps, and writes the appropriate category in the receipt. The four articles will travel through different mail streams: letters and packets go in the letter mail bag; the parcel goes in the parcel bag (because it is heavier and needs separate handling); all four may be registered for an extra fee.",
        visualWorkflow: [
            "Customer approaches the counter with an article to be posted",
            "Counter PA asks: 'Letter, card, packet, parcel, or newspaper?'",
            "PA checks contents, weight, and dimensions against prescribed limits",
            "PA calculates postage based on type + weight slab + distance",
            "PA affixes postage stamps (or uses franking machine for bulk)",
            "Article enters the correct mail stream: letter mail / parcel mail / periodical mail",
            "Article dispatched in appropriate bag with corresponding label"
        ],
        detailedExplanation: "The PO Guide Part I classifies inland postal articles into the following broad categories, each with its own rules on postage, packing, and transmission.\n\nLetters. A letter is any communication in writing (or any other form of expression that can be read by the human eye) sent in a closed cover. Letters carry the highest postage among unregistered printed matter because they get priority handling. Weight limit per letter is generally 2 kg. Letters can be registered (for an extra fee) and insured (for value).\n\nLetter Cards. A letter card is a sheet of thick paper folded once, with the address on the outside and the message inside, sealed by gummed flaps. It is pre-paid — the price includes the postage. Letter cards cannot contain enclosures.\n\nPostcards. A postcard is a single card with a maximum size and a fixed pre-paid postage. The address goes on one half and the message on the other. Picture postcards (with a picture on one side) and reply postcards (a pair attached by a perforated strip, the second to be torn off and returned) are also permitted.\n\nAerogrammes. (Historical for inland, mostly used in foreign post.) A single sheet folded into an envelope, with pre-paid postage printed on it, sent by air.\n\nPackets. The category 'packet' covers small items like samples of merchandise, books, periodicals in small quantities, and packets of goods within prescribed weight limits. Book packets (containing printed books, journals, periodicals) attract a concessional rate. Pattern and sample packets contain trade samples. Packets have lower postage than letters because they are lower-priority mail.\n\nBlind Literature. Books, papers, and periodicals embossed for the blind are transmitted free of postage (or at concessional rates) — a long-standing international convention.\n\nParcels. Parcels are packages of merchandise or goods that are too large or too heavy for the packet category. The inland parcel weight limit is 5 kg for book packets, 35 kg for ordinary parcels (subject to parcel class — see Chapter 9). Parcels require stronger packing, are weighed to fix postage, and travel in a separate parcel mail stream.\n\nRegistered Newspapers. Newspapers and periodicals registered with the Department under clause 141 of the PO Guide get a concessional rate when posted by the publisher in bulk. Registration requires the publisher to file a declaration and submit two copies of each issue.\n\nInsured Articles. Letters, packets, and parcels can be insured for a declared value (see Chapter 8). Insured articles travel in separate insured bags and are entered in separate registers.\n\nValue-Payable Articles. Articles sent on VPP (value-payable post) are parcels or packets where the post office collects the price of goods from the addressee and remits it to the sender via money order (see Chapter 4).\n\nEvery article must satisfy three conditions before it is accepted: (i) it must be within the prescribed weight and size limits; (ii) it must not contain prohibited articles (coins, jewellery, explosives, etc.); and (iii) it must be properly packed and sealed where required. The counter PA verifies these before affixing the postage.",
        importantRules: [
            {
                ruleNumber: "PO Guide Part I, Section II",
                ruleText: "Articles transmitted by post are classified as letters, letter cards, postcards, packets, parcels and registered newspapers.",
                plainExplanation: "Six main categories. The category decides the postage rate, the weight limit, and how the article travels through the mail network.",
                source: "PO Guide Part I, Section II (Letter & Parcel Post)"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 17",
                ruleText: "Coins, bullion, gold or silver ornaments, jewellery, or precious stones shall not be sent by post except as permitted by the Post Office.",
                plainExplanation: "Cash-like or valuables cannot be put in ordinary mail. They must be sent only via insured post (and even then, with limits). This protects both customer and Department.",
                source: "PO Guide Part I, p.1 (Section I, Clause 17)"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 132-141",
                ruleText: "Newspapers and periodicals registered under these clauses are transmitted at concessional rates when posted by the publisher in bulk.",
                plainExplanation: "Bulk newspapers get cheap postage — but only if the publisher has registered the title with the Head of the Circle and submits two copies of each issue.",
                source: "PO Guide Part I, Section IV (Periodicals)"
            }
        ],
        examFocus: [
            "List the six main categories of postal articles",
            "Differentiate letter vs letter card vs postcard (enclosures allowed? pre-paid?)",
            "Know the weight limit for ordinary letters (2 kg) and ordinary inland parcels (up to 35 kg)",
            "Identify what cannot be sent by post (coins, gold, explosives)",
            "Understand concessional rates: book packets, blind literature, registered newspapers",
            "Explain why each category exists: handling cost vs priority"
        ],
        pyqs: [
            {
                year: 2023,
                examCode: "PA",
                question: "Which of the following can be sent as a 'letter card'?",
                answer: "A pre-paid folded card with a message on the inside and address outside, with no enclosures",
                explanation: "Letter cards are pre-paid, single-sheet, folded cards. They cannot contain enclosures. The flap is gummed shut for transmission."
            },
            {
                year: 2024,
                examCode: "MTS",
                question: "What is the inland weight limit for an ordinary parcel?",
                answer: "Up to 35 kg (depending on parcel class and distance)",
                explanation: "Inland parcels have weight limits based on the parcel class (1st / 2nd class) and destination. The general cap is 35 kg, but local rules and parcel classes apply lower limits in many cases."
            }
        ],
        memoryTricks: [
            "Six categories in order of cost: 'Letters > Cards > Postcards > Packets > Parcels > Papers' (L-C-P-P-P-P).",
            "Valuables always need Insurance — 'Gold and Coins need Insured Bags'.",
            "Bulk = cheap. Single = full rate. This rule of thumb applies to newspapers, books, and printed papers.",
            "Letter card = 'Letter without envelope'; Postcard = 'Card without envelope'; Letter = 'Sealed cover'."
        ],
        oneMinuteRevision: "Six types of postal articles: letter (sealed, 2 kg max), letter card (pre-paid folded card, no enclosure), postcard (single card, pre-paid), packet (samples, books, small goods), parcel (heavy goods up to 35 kg), and registered newspapers (bulk periodicals at concessional rate). Prohibited: coins, gold, jewellery, explosives. Each type has its own postage, packing, and handling rules because the cost of moving it differs."
    },
    // ==========================================================================
    // CHAPTER 3 — Registration of Postal Articles
    // ==========================================================================
    {
        id: "ch-03-registration-of-articles",
        examCode: "MTS",
        paper: "Paper I",
        subject: "PO Guide Part I",
        syllabusTopic: "Registration of Postal Articles",
        chapterNumber: 3,
        beginnerExplanation: "When you post an ordinary letter, you drop it into a letterbox and hope it reaches — the post office does not give you any proof that you posted it, nor any guarantee that it will be delivered. If it is lost, you cannot even claim a refund because there is no record. 'Registration' fixes this. When you pay a small extra fee and 'register' the article at the counter, the post office issues a receipt with a unique number, records the article in a register, and tracks it through every stage of its journey. The receiver must sign for it on delivery. If it is lost, you can claim compensation up to a fixed limit. Registration is compulsory for certain articles (cash, valuables, important documents).",
        whyThisTopicExists: "Registration exists for one reason: accountability. The postal network handles crores of articles every day, and a tiny percentage will be lost, damaged, or mis-delivered despite all care. Without registration, the Department cannot be held responsible because there is no proof that the article was ever posted. With registration, every handover is recorded: the sender has a receipt, the receiving office has a daily list, the delivering office has a delivery book signed by the addressee, and the article is traceable. This transforms an unaccountable drop-box service into an accountable, contract-bound service. That is why the law makes registration compulsory for valuables.",
        realPostalExample: "Ramesh in Pune wants to send his original SSC marksheet to a recruiter in Mumbai. If he drops it in a letterbox, it might never arrive and he will have no proof of posting. So he goes to the counter, hands the envelope to the PA, says 'register this', and pays Rs 24 (Rs 5 registration fee + Rs 19 postage for 50 g). The PA enters the article in the Registration Register, gives Ramesh a receipt with a unique 13-digit number (e.g., RPUN43210012IN). At the delivering office in Mumbai, the postman obtains the addressee's signature on the delivery book before handing over the article. If the article never arrives, Ramesh can file an enquiry with the receipt number and claim up to Rs 1,000 in compensation (or more for insured articles).",
        visualWorkflow: [
            "Sender brings sealed article to the counter with the address clearly written",
            "PA weighs the article and calculates postage + registration fee",
            "PA affixes postage stamps and 'R' label with a unique registration number",
            "PA enters the article in the Registration Register and issues Form FR-1 receipt to sender",
            "Article sealed and put into the registered bundle/bag with a registered list (Form AR-1)",
            "At every exchange, the receiving officer signs the list — full chain of custody",
            "At delivery office, postman obtains addressee's signature on delivery book before handing over",
            "If undeliverable, article returned to sender with reason noted (RLO)"
        ],
        detailedExplanation: "Registration is the process by which a postal article is recorded in the Department's books, given a unique identification number, and tracked through every handover until delivery. It is governed by clauses 162-171 of the PO Guide Part I and the corresponding rules in the Postal Manual Volume VI.\n\nWho can register? Any person can present an article for registration at any post office that does registration business. The article must be packed in a strong envelope or cover, sealed (with wax, tape, or seal) at the time of booking, and addressed properly. The sender must write his own name and address on the back or on the flap.\n\nProcedure at booking. The counter PA weighs the article, calculates the postage plus the registration fee (currently Rs 19 for ordinary registration, Rs 32 for speed post registration, plus late fee if booked after cut-off time). The PA affixes postage stamps and a printed 'R' label carrying the unique registration number, enters the article in the Registration Register (Form M-2 or electronic equivalent in CBS-enabled offices), and issues Form FR-1 (the receipt) to the sender bearing the same registration number. The sender should preserve this receipt — it is the only proof of posting and is required for any enquiry or compensation claim.\n\nAcknowledgement (A/D). For an additional fee (Rs 3, currently Rs 5 with GST), the sender can opt for 'acknowledgement due'. A green A/D card is attached to the article. On delivery, the addressee signs and dates this card, which is then posted back to the sender — giving the sender written confirmation of delivery with the addressee's own signature.\n\nBulk booking. Corporate customers, government departments, and bulk mailers can register articles in bulk under the 'bulk registration' system. A single list (Form AR-1) is prepared with all the registration numbers, and a lump-sum receipt is issued. This saves time at the counter.\n\nCompulsory registration. Under clause 171, certain articles MUST be registered — they cannot be sent unregistered. Examples: any article containing cash, gold, jewellery, or precious stones; any packet of insured articles; any parcel exceeding the unregistered weight limit; and any article the Department notifies as compulsory-registration. Posting these unregistered is an offence.\n\nTransmission and custody. Registered articles travel in sealed 'registered bundles' inside the mail bag, accompanied by a registered list (Form AR-1 or electronic list). At every exchange point — between BO and SO, SO and HO, HO and RMS, RMS and delivering office — the receiving officer counts the articles against the list and signs. This signature is the legal proof of custody transfer. If a count mismatch is found, it is investigated immediately.\n\nDelivery. Registered articles are not dropped in a letterbox — they are delivered to the addressee in person. The postman obtains the addressee's signature (or thumb impression for illiterate addressees, attested by a witness) in the delivery book. If the addressee is not available, an intimation slip is dropped; the article is kept at the office for 7 days for collection. If still undelivered, it is returned to the sender through the Returned Letter Office.\n\nCompensation. If a registered article is lost, the sender can claim compensation. For ordinary registered articles, the compensation limit is Rs 1,000 (or the actual value, whichever is less). For insured articles, the compensation is up to the insured value. The claim must be filed within 6 months of booking, with the original receipt.\n\nCompensation is NOT payable if: (a) the article was lost due to force majeure (flood, fire, riot); (b) the article contained prohibited contents; (c) the loss was due to the sender's own fault in packing; or (d) the claim is filed after the time limit.",
        importantRules: [
            {
                ruleNumber: "PO Guide Part I, Clause 163",
                ruleText: "Any letter, parcel, or packet may be registered, except such articles as are prohibited.",
                plainExplanation: "Almost any article can be registered, provided it is not a prohibited item. Registration is voluntary except where law makes it compulsory.",
                source: "PO Guide Part I, Section II, Clause 163"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 164",
                ruleText: "Both postage and registration fee must be prepaid at the time of booking.",
                plainExplanation: "You cannot register an article 'postage due'. Both the postage and the registration fee must be paid in full at the counter.",
                source: "PO Guide Part I, Section II, Clause 164"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 165",
                ruleText: "The sender must present the article at the counter; it must not be dropped in a letterbox.",
                plainExplanation: "Registered articles can never be posted in a letterbox. They must be handed over at the counter so that the PA can examine them and issue a receipt.",
                source: "PO Guide Part I, Section II, Clause 165"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 171",
                ruleText: "Registration is compulsory for articles containing cash, gold, jewellery, or precious stones, and for insured articles.",
                plainExplanation: "Valuables cannot be sent unregistered. If you put a Rs 1,000 note in an unsealed envelope and drop it in a letterbox, you commit an offence.",
                source: "PO Guide Part I, Section II, Clause 171"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 170",
                ruleText: "Compensation for loss of a registered article is payable up to the prescribed limit, on application within six months.",
                plainExplanation: "Rs 1,000 is the standard compensation for an ordinary registered article. Claim must be filed within 6 months with the original receipt.",
                source: "PO Guide Part I, Section II, Clause 170"
            }
        ],
        examFocus: [
            "Differentiate ordinary post vs registered post (proof of posting, tracking, compensation)",
            "Know the registration fee (currently Rs 19; A/D fee Rs 5; late fee extra)",
            "List the articles for which registration is COMPULSORY (cash, gold, insured articles)",
            "Describe the chain-of-custody: receipt > register > registered list > signed delivery book",
            "Identify the compensation limit (Rs 1,000 ordinary; insured value for insured articles)",
            "Time limits: file compensation claim within 6 months; delivery office keeps article for 7 days"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "What is the time limit within which a claim for compensation for loss of a registered article must be filed?",
                answer: "Within 6 months from the date of booking",
                explanation: "Per clause 170 of PO Guide Part I, applications for compensation must be made within 6 months. Beyond this, the claim is time-barred."
            },
            {
                year: 2022,
                examCode: "MTS",
                question: "Which of the following articles MUST be registered when sent by post?",
                answer: "An article containing gold ornaments",
                explanation: "Under clause 171, articles containing cash, gold, jewellery, or precious stones must be sent by registered (and usually insured) post only. Posting them unregistered is illegal."
            },
            {
                year: 2023,
                examCode: "POSTMAN_MG",
                question: "What is the purpose of the 'A/D' (Acknowledgement Due) attachment to a registered article?",
                answer: "To obtain the addressee's signed acknowledgement, which is returned to the sender",
                explanation: "A/D is an additional paid facility (Rs 5). The green card travels with the article, is signed by the addressee at delivery, and is posted back to the sender as proof of delivery."
            }
        ],
        memoryTricks: [
            "Register = 'Receipt + Number + Signature'. If any one is missing, it is not registered.",
            "Compensation: '6 months / Rs 1,000 / Original receipt' — the three C's of claim.",
            "Compulsory registration: 'Cash-Gold-Jewels-Insured' (C-G-J-I). Anything in this list MUST be registered.",
            "A/D card: 'Green means Go-back' — the green card goes back to sender with addressee's signature.",
            "Never in a letterbox: registered articles always go over the counter."
        ],
        oneMinuteRevision: "Registration converts an ordinary posting into a tracked, accountable service. Procedure: present at counter, pay postage + Rs 19 reg fee + Rs 5 A/D (optional), get receipt with 13-digit number, article entered in register, travels in sealed bundle with registered list, delivered against addressee's signature. Compulsory for cash, gold, jewellery, insured articles. Compensation up to Rs 1,000 for ordinary; claim within 6 months with original receipt. Undelivered articles kept 7 days then returned to sender."
    },
    // ==========================================================================
    // CHAPTER 4 — Postage & Payment Methods
    // ==========================================================================
    {
        id: "ch-04-postage-payment-methods",
        examCode: "MTS",
        paper: "Paper I",
        subject: "PO Guide Part I",
        syllabusTopic: "Postage & Payment Methods",
        chapterNumber: 4,
        beginnerExplanation: "'Postage' is the fee you pay to the post office for carrying your article from source to destination. You can pay it in several ways: by sticking postage stamps on the article, by using a franking machine (a device that prints a postage-paid impression directly on the envelope), by paying cash at the counter for a 'postage due' article (rare), or by maintaining a 'Postage Deposit Account' with the post office for bulk mailers. Each method suits a different kind of user — stamps for individuals, franking for businesses, deposit accounts for big mailers like LIC or banks.",
        whyThisTopicExists: "Postage payment methods exist because the Department serves both single-letter senders (a villager posting one letter a month) and bulk mailers (LIC sending 5 lakh premium notices in a day). Sticking individual stamps is fine for the villager, but physically impossible for LIC. So the Department offers bulk-payment instruments — franking machines and deposit accounts — that let a business pay postage in advance and print the proof of payment on each envelope at high speed. This keeps the network fast: stamps for low volume, franking for medium, deposit account for high volume.",
        realPostalExample: "Three customers at the same counter: (a) Anita, a college student, sticks a Rs 5 stamp on a letter to her friend — that is 'postage by stamps'. (b) SBI Branch has 500 EMI notices to send; they use a franking machine licensed by the post office that prints 'Postage Paid Rs 5 each, Licence No 1234' on each envelope — that is 'franking'. (c) LIC of India sends 50,000 premium notices monthly; they maintain a Postage Deposit Account, deposit Rs 5 lakh upfront, and the post office debits the account for each posting reported in a daily statement — that is 'deposit account'. All three methods ultimately achieve the same thing: prepaid proof of postage.",
        visualWorkflow: [
            "Sender chooses method: stamps (low volume) / franking (medium) / deposit (bulk)",
            "Stamps: affix correct value on the article; cancel at booking",
            "Franking: machine prints paid impression with licence number and value",
            "Deposit: daily statement filed; amount debited from prepaid account",
            "Post office verifies payment proof (cancelled stamp / franked impression / statement)",
            "Article accepted into mail stream",
            "End-of-day reconciliation: stamps sold vs articles posted, franking meter readings, deposit balance"
        ],
        detailedExplanation: "Postage is the price charged by the Department for carrying an article from the office of posting to the office of delivery. It is calculated on the basis of (i) the type of article, (ii) the weight slab, and (iii) the distance (for some categories like parcels and book packets). The Directorate notifies postage rates from time to time and publishes them in a separate rate pamphlet appended to the PO Guide.\n\nMethod 1 — Postage Stamps. The traditional and most common method. The sender buys adhesive postage stamps at face value from the post office counter or an authorised stamp vendor, and affixes them on the article. At booking, the counter PA cancels the stamps with a date stamp so they cannot be reused. Spoilt or defaced stamps are not accepted. Counterfeit stamps are an offence under the Indian Post Office Act.\n\nMethod 2 — Postal Stationery. Pre-stamped envelopes, letter cards, and postcards sold by the post office. The postage is printed on the item itself; the sender only writes the address. These are convenient for individuals and small businesses.\n\nMethod 3 — Franking Machine. A business can license a franking machine from the Department. The machine has a meter that records the total postage used. The licensee pre-pays the post office for a 'meter setting' (e.g., Rs 50,000). When an envelope is fed through the machine, it prints a franked impression showing the date, value, and licence number, and the meter reading increases. Franked articles must be posted on the same day they are franked; the impression must be in indelible ink, in red for first-class and green for second-class mail.\n\nMethod 4 — Postage Deposit Account. Bulk mailers like banks, LIC, government departments, and large billers can open a Postage Deposit Account with a minimum deposit (currently Rs 5,000). They maintain a daily statement of postings (with article counts and value). The post office verifies the statement against physical articles and debits the account. This avoids the need for stamps or franking for very high volume.\n\nMethod 5 — Prepayment in Cash. For 'prepaid postage in cash' (rare), the sender pays the total postage at the counter and the post office stamps the article 'Postage Prepaid Cash'. Used mainly for bulk drop-offs where individual stamping is impractical.\n\nMethod 6 — Franked and Metered Mail via Authorised Vendors. Some private franking vendors (e.g., for print-and-post solutions) are authorised to print indicia (postage marks) on behalf of customers, with reconciliation via the deposit account.\n\nFranking Solution for businesses. India Post packages franking as a complete business solution for customers that send a large volume of mail. The franking machine is a metering device that applies postage directly to each article; it is pre-loaded with postage, so the business never has to purchase and stick individual stamps — this saves both time and money. The machine also helps track the status of mail, which tells the business when its mail has been delivered. To obtain a franking machine, a business must first apply for a licence from India Post — the application is simple and can be completed online. Once licensed, the machine can be purchased from India Post or from an authorised dealer; the cost varies with the features and capabilities of the machine. For businesses that do not want to purchase a machine, India Post also offers a franking service on subscription — the business uses India Post's own franking machines and pays according to the volume of mail sent. The benefits of the franking solution: (i) saves time and money by eliminating the need to purchase stamps, (ii) provides tracking information for mail, (iii) easy to use, and (iv) affordable. For any business posting a large volume of mail, the franking solution is the practical option.\n\nHow to apply for a franking machine licence — the five steps: (1) Visit the India Post website and open the Franking Machine Licence page. (2) Fill out the online application form. (3) Attach the required documents — a copy of the business registration certificate and a passport-size photograph — and pay the application fee. (4) Submit the application form and documents to the nearest India Post office. (5) The application process usually takes about 15 days; once approved, the franking machine licence is issued.\n\nSpoilt and defaced stamps. A spoilt stamp (torn, soiled, or washed) is not acceptable. The customer must buy a new stamp. Counterfeit stamps render the article liable to detention and the sender liable to prosecution.\n\nNon-postal stamps. Charity stamps, revenue stamps, court-fee stamps, and foreign stamps have no postal value in India. Affixing them is treated as 'unpaid' — the article is charged double the deficient postage on delivery.\n\nRefunds. Postage stamps once sold are not refunded. However, if a franking meter setting is unused, a refund can be claimed with a small administrative fee. Deposit account balances can be closed and refunded on request.",
        importantRules: [
            {
                ruleNumber: "PO Guide Part I, Clause 9",
                ruleText: "Prepayment of postage is desirable in all cases and compulsory in certain cases.",
                plainExplanation: "Always try to prepay postage. For some articles (registered, insured, VPP), prepayment is compulsory — without it, the article will not be accepted.",
                source: "PO Guide Part I, Section I, Clause 9"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 10",
                ruleText: "Postage stamps and stamped postal stationery are sold at all post offices.",
                plainExplanation: "Stamps and pre-stamped envelopes/cards are available at every post office counter and through authorised stamp vendors.",
                source: "PO Guide Part I, Section I, Clause 10"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 11",
                ruleText: "Franking machines may be licensed by the Post Office to persons desiring to stamp their own correspondence.",
                plainExplanation: "Businesses can license a franking machine. The machine prints 'postage paid' with a licence number — no need to stick individual stamps.",
                source: "PO Guide Part I, Section I, Clause 11"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 13",
                ruleText: "Spoilt or defaced stamps will not be accepted in prepayment of postage.",
                plainExplanation: "If a stamp is torn, dirty, or washed, it is invalid. Buy a new one. The post office will not accept it.",
                source: "PO Guide Part I, Section I, Clause 13"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 14",
                ruleText: "Whoever makes, sells, or uses a fictitious stamp shall be punishable under the Indian Post Office Act.",
                plainExplanation: "Counterfeit stamps are a criminal offence — both for the printer and the user. Use only genuine Department-issued stamps.",
                source: "PO Guide Part I, Section I, Clause 14"
            }
        ],
        examFocus: [
            "List the payment methods: stamps, stationery, franking, deposit account, cash prepayment",
            "Know the colour code for franking: red = first class, green = second class",
            "Understand deposit account minimum (Rs 5,000) and reconciliation process",
            "Identify spoilt/defaced stamps — not accepted",
            "Know that non-postal stamps (revenue, court-fee, foreign) have zero postal value",
            "Franked articles must be posted on the same day as franking",
            "Franking solution for businesses: licence from India Post, machine from India Post or an authorised dealer, or the subscription franking service",
            "Licence application route: online form + business registration certificate + passport-size photo + fee, submitted at the nearest post office — approval in about 15 days"
        ],
        pyqs: [
            {
                year: 2023,
                examCode: "PA",
                question: "A franking machine licensed by the post office prints impressions in red ink. This means the article is:",
                answer: "First-class mail (letter mail)",
                explanation: "Franked impressions in red indicate first-class mail (letters). Green impressions indicate second-class mail (printed papers, periodicals). The colour helps the RMS sort first-class mail with priority."
            },
            {
                year: 2024,
                examCode: "SA",
                question: "What is the minimum deposit required to open a Postage Deposit Account?",
                answer: "Rs 5,000",
                explanation: "Bulk mailers must deposit a minimum of Rs 5,000 to open a Postage Deposit Account. The balance is debited against daily postings."
            },
            {
                year: 2022,
                examCode: "MTS",
                question: "An envelope bearing a court-fee stamp instead of a postage stamp is:",
                answer: "Treated as unpaid and charged double the deficient postage on delivery",
                explanation: "Non-postal stamps (court-fee, revenue, foreign) have no postal value. The article is treated as unpaid and the addressee is charged double the deficient postage."
            }
        ],
        memoryTricks: [
            "Six payment methods: 'Stamps-Stationery-Frank-Deposit-Cash-Vendor' (S-S-F-D-C-V).",
            "Franking colours: 'Red is Royal (first class), Green is General (second class)'.",
            "Spoilt stamp = spoilt posting. Always carry a spare.",
            "Counterfeit stamps = criminal offence under IPO Act.",
            "Bulk mailers prefer Deposit Account — no stamps, no franking, just a daily statement.",
            "Licence steps: 'Website-Form-Documents-Fee-Submit' — approval in about a fortnight (15 days)."
        ],
        oneMinuteRevision: "Postage is paid by stamps (individuals), postal stationery (pre-paid envelopes/cards), franking machine (medium business, red = first class, green = second class), Postage Deposit Account (bulk, Rs 5,000 min), prepaid cash (bulk drop-off), or authorised vendor. Spoilt/defaced stamps not accepted. Non-postal stamps have zero value. Counterfeit stamps are a criminal offence. Franked articles must be posted the same day. Deposit accounts are reconciled daily against physical articles. Businesses get franking by licence — apply online, submit documents at the nearest post office, approval in about 15 days — then buy the machine from India Post or an authorised dealer, or use the subscription franking service instead."
    },
    // ==========================================================================
    // CHAPTER 5 — Conditions for Transmission by Post
    // ==========================================================================
    {
        id: "ch-05-conditions-for-transmission",
        examCode: "MTS",
        paper: "Paper I",
        subject: "PO Guide Part I",
        syllabusTopic: "Conditions for Transmission by Post",
        chapterNumber: 5,
        beginnerExplanation: "Not everything can go in the post. The Department maintains a list of 'prohibited articles' — things that are dangerous, illegal, or harmful to other mail (e.g., explosives, drugs, live animals, perishable food). There is also a list of 'restricted articles' — things that can be sent only under conditions (e.g., gold coins only by insured post, live bees only with a permit, medicines only with a prescription). Beyond contents, the article must meet size and weight limits and be properly packed. If any condition is violated, the article is detained, returned, or handed to police.",
        whyThisTopicExists: "Mail travels in closed bags, in trains and aircraft, often for days. A leaky bottle of acid can destroy an entire bag of mail; an explosive can kill postal staff and other passengers; a perishable fruit can rot and contaminate neighbouring parcels. The Department therefore prescribes detailed 'conditions of transmission' — what can be sent, how it must be packed, what documents must accompany it, and what cannot be sent at all. These conditions protect three interests: (i) the safety of postal staff and other mail, (ii) the laws of the land (no drugs, no counterfeit currency), and (iii) the customer's own interest (a poorly packed fragile item should be refused).",
        realPostalExample: "A Pune jeweller wants to send a gold chain to a customer in Mumbai. He cannot drop it in a letterbox (gold is prohibited in unregistered mail). He must: (a) pack it in a strong envelope, (b) declare its value, (c) register the article, (d) insure it for the actual value, (e) seal it with the Department's insurance seal. If any step is missing, the counter PA will refuse to book. Conversely, a college student trying to post a bottle of perfume (flammable) to his sister will be politely refused — perfume is on the restricted list for parcel post. The PA will explain why and suggest an alternative courier if the customer insists.",
        visualWorkflow: [
            "Customer approaches counter with article to be posted",
            "PA asks contents and inspects packing",
            "PA checks against prohibited list (drugs, explosives, cash in unregistered mail)",
            "PA checks against restricted list (gold, live bees, medicines, perishables)",
            "PA checks size/weight limits for the category",
            "If condition violated: refuse booking, explain rule, suggest alternative",
            "If compliant: book under correct category (ordinary/registered/insured)"
        ],
        detailedExplanation: "The PO Guide Part I lays down detailed conditions that every postal article must satisfy before it is accepted for transmission. These conditions fall into five groups: (i) prohibitions on contents, (ii) restrictions on certain articles, (iii) size and weight limits, (iv) packing requirements, and (v) supercription and addressing.\n\nProhibited articles. The following cannot be sent by post at all, in any form: (a) any explosive, inflammable, or dangerous substance (fireworks, petrol, acid); (b) any obscene article, print, or photograph; (c) any lottery ticket or advertisement of a lottery; (d) any article whose transmission is prohibited by the Indian Penal Code (counterfeit currency, drugs under NDPS Act, counterfeit stamps); (e) live animals (except bees, leeches, silkworms, and parasites for scientific purposes, under permit); (f) any article infected with a communicable disease (without proper disinfection certificate). Posting any of these is a criminal offence.\n\nRestricted articles. These CAN be sent, but only under specific conditions: (a) gold coin or bullion — only by insured post; (b) gold or silver jewellery — only by insured post with declared value; (c) Indian currency coins — only up to a limit and by registered post; (d) Indian currency notes — prohibited in ordinary mail, restricted in registered mail; (e) medicines — with a valid prescription and proper packing; (f) perishable articles — with proper packing and a clear 'PERISHABLE' marking; (g) live bees, leeches, silkworms — under a permit from the Head of the Circle.\n\nSize and weight limits. For letters: maximum 2 kg, with size limits (length + breadth + depth within prescribed maximums). For postcards: 14 x 9 cm prescribed size. For book packets: 5 kg. For pattern and sample packets: 2 kg. For parcels: up to 35 kg (varies by class and distance). Oversized or overweight articles must be refused or split.\n\nPacking requirements. Every article must be packed to withstand transit. Letters in strong envelopes, packets in stout covers, parcels in wooden or hardboard boxes bound with rope or steel strap. Liquids in double containers with absorbent material in between. Perishables in ventilated packing with ice packs where needed. Fragile articles with 'FRAGILE' marking on all sides. The Department reserves the right to refuse any article that is inadequately packed.\n\nSuperscription and addressing. The address must be legible, complete, and correct — name of addressee, house number, street, locality, town, PIN code, state. PIN is mandatory. The sender's name and address must be on the back. No code, cipher, or indecipherable marks are allowed. The article must not bear any defamatory, obscene, or political slogan.\n\nInspection. The Department reserves the right to open and inspect any article to verify its contents, in the presence of the sender where possible. Refusal to permit inspection results in refusal of booking.\n\nConsequences of violation. If a prohibited article is detected in transit, the article is detained at the Returned Letter Office. The sender is informed and may face prosecution. If a restricted article was sent without complying with the conditions, it is returned to the sender with the reason noted.\n\nExceptions for service mail. Government departments may send certain restricted articles (e.g., arms and ammunition for police, medical samples for health departments) under special service stamps and special packaging, subject to separate rules.",
        importantRules: [
            {
                ruleNumber: "PO Guide Part I, Clause 17",
                ruleText: "No person shall send by post any article which is likely to injure postal officials or other postal articles in transit.",
                plainExplanation: "Explosives, acids, poisons, and other dangerous articles cannot be posted. The rule protects postal staff and other mail in the same bag.",
                source: "PO Guide Part I, Section I, Clause 17"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 17 (cont.)",
                ruleText: "Gold coin, bullion, jewellery, or precious stones shall not be sent except by insured post.",
                plainExplanation: "Valuables must go by insured post. Plain envelopes with gold inside are illegal and liable to forfeiture.",
                source: "PO Guide Part I, Section I, Clause 17"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 15",
                ruleText: "Every article shall be so packed as to be consistent with its safe transmission.",
                plainExplanation: "The Department can refuse an article if the packing is unsafe. Liquids need double containers; fragile items need cushioning; parcels need rope or strap.",
                source: "PO Guide Part I, Section I, Clause 15"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 26",
                ruleText: "The address shall be written in a complete and legible manner with the PIN code.",
                plainExplanation: "Without PIN code, the article is treated as 'incompletely addressed' and may be delayed. The address must be in ink or typed, not pencil.",
                source: "PO Guide Part I, Section I, Clause 26"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 18-19",
                ruleText: "Posting in train or steamer letter boxes is permitted only for prepaid unregistered articles subject to late fee.",
                plainExplanation: "Train letter boxes are for ordinary letters only — no registered, no insured, no parcels. A late fee applies.",
                source: "PO Guide Part I, Section I, Clauses 18-19"
            }
        ],
        examFocus: [
            "Distinguish prohibited vs restricted articles with examples",
            "Know that gold/jewellery MUST be insured",
            "List weight limits: letter 2 kg, book packet 5 kg, parcel 35 kg",
            "Packing rules for liquids (double container), fragile (marking), perishables (ventilated)",
            "Addressing: PIN code mandatory, sender's address on back",
            "Consequences of violation: detention, return, prosecution"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "Which of the following is a PROHIBITED (not restricted) article for postal transmission?",
                answer: "Live animals (other than permitted bees, leeches, silkworms)",
                explanation: "Live animals are prohibited. Permitted live creatures (bees, leeches, silkworms, parasites for scientific use) can be sent only under permit — they are restricted, not freely allowed."
            },
            {
                year: 2022,
                examCode: "MTS",
                question: "A person wishes to send gold jewellery by post. The correct procedure is:",
                answer: "Send only by insured post, with declared value, properly sealed",
                explanation: "Under clause 17, jewellery must be sent only by insured post. Plain or registered (uninsured) post is not permitted for valuables."
            },
            {
                year: 2023,
                examCode: "POSTMAN_MG",
                question: "Addressing an envelope without the PIN code makes the article:",
                answer: "Incompletely addressed, liable to delay or return",
                explanation: "PIN code is mandatory under clause 26. An article without PIN may be delayed in sorting or returned to sender as 'insufficiently addressed'."
            }
        ],
        memoryTricks: [
            "Prohibited = 'ED-OB-LI-AN': Explosives, Obscene, Lottery, Illegal (counterfeit), Animals (live).",
            "Restricted = 'Gold-Drugs-Meds-Perishables-Bees' (Gold needs insurance, Drugs need permit, Meds need prescription).",
            "Weight limits: '2-5-35' (Letter 2 kg, Book Packet 5 kg, Parcel 35 kg).",
            "PIN = Postal Index Number, 6 digits, mandatory since 1972.",
            "Liquids always need 'double packing with absorbent between' — one inside, one outside, cushion in middle."
        ],
        oneMinuteRevision: "Not everything can go in the post. Prohibited: explosives, obscene material, lottery tickets, counterfeit stamps, live animals. Restricted (with conditions): gold/jewellery (insured only), medicines (with prescription), live bees/leeches (with permit), perishables (with packing). Weight limits: letter 2 kg, book packet 5 kg, parcel 35 kg. Packing must withstand transit; liquids need double containers; fragile needs marking. PIN code is mandatory. Violations lead to detention, return, or prosecution."
    },
    // ==========================================================================
    // CHAPTER 6 — Posting & Delivery
    // ==========================================================================
    {
        id: "ch-06-posting-and-delivery",
        examCode: "MTS",
        paper: "Paper I",
        subject: "PO Guide Part I",
        syllabusTopic: "Posting & Delivery",
        chapterNumber: 6,
        beginnerExplanation: "'Posting' is the act of getting an article into the postal system — either by dropping it in a letterbox or handing it over the counter. 'Delivery' is the act of getting the article out of the system and into the addressee's hands. These two operations bookend every postal transaction. The Department sets specific hours for both: letterboxes are cleared at fixed times, the counter accepts bookings during business hours, and the postman delivers between fixed hours in the morning. Knowing these hours is important — an article dropped in a letterbox after the last clearance will leave only the next day, and a registered article booked after the 'late fee cut-off' attracts an extra fee.",
        whyThisTopicExists: "India Post handles about 17 crore articles every day. If posting and delivery were not time-tabled, the system would collapse. Fixed hours let the Department synchronise: the morning mail arrives at the delivery office by 6 AM, the postman sorts it by 8 AM, and starts his beat by 9 AM. If a customer misses the last clearance at 5 PM, his letter joins the next day's mail — that is the cost of a missed slot. The discipline of timing is the only way a nationwide network can run on schedule.",
        realPostalExample: "Meera, an LIC agent in Nagpur, posts a premium reminder to a customer in Wardha. She drops the letter in a street letterbox at 4:30 PM. The letterbox's last clearance is 5:00 PM, so the letter is collected the same evening and travels overnight to Wardha, reaching the next morning. The Wardha postman delivers it by 11 AM the next day. Total transit: 19 hours. If Meera had dropped it at 5:15 PM (after clearance), it would have waited until the next morning's 7 AM clearance, lost a day. Lesson: timing matters.",
        visualWorkflow: [
            "Customer drops article in street letterbox (or books at counter)",
            "Letterbox cleared at fixed times (typically 7 AM, 12 PM, 5 PM)",
            "Articles brought to parent office and mixed with counter-booked articles",
            "Office stamps each article with date stamp (proof of acceptance)",
            "Articles sorted by destination and bagged",
            "Bag dispatched to destination office via mail van / train / air",
            "At destination, bag opened, articles sorted to delivery beats",
            "Postman delivers to addressee, obtains signature for registered articles"
        ],
        detailedExplanation: "Posting. A postal article enters the system by one of two routes: drop in a letterbox (for unregistered articles) or booking at the counter (for registered, insured, value-payable, and parcel articles). Letterboxes are fixed at all post offices and at prominent public places. Each letterbox carries a label showing the clearance times — usually 3-4 times a day in cities, once or twice in rural areas. The Box Detaching Assistant (BDA) or the postman opens the box at the scheduled time, removes all articles, and carries them to the parent office in a locked bag.\n\nAt the office, all articles (letterbox plus counter-booked) are date-stamped to establish the official date of posting. The date stamp carries the office name, date, and hour of stamping. Unstamped or post-dated articles are liable to be returned.\n\nCounter booking. Registered, insured, VPP, and parcel articles are booked at the counter during business hours. Each office prescribes a 'late fee cut-off time' (typically 30 minutes before closing). Articles booked after this time attract a late fee but are dispatched the same day; articles booked after the 'final dispatch time' wait for the next dispatch.\n\nSorting and dispatch. The stamping section then sorts articles by destination into bundles — local, taluka, district, state, foreign — and ties each bundle with a label showing the destination office. The bundles go into a mail bag, which is locked and sealed. The bag's label shows the dispatching office, destination office, dispatch number, and date. The bag is then handed over to the mail van, train guard, or air cargo agent against a receipt.\n\nTransit. The bag travels by road (mail van / bus), rail (passenger train guard or mail van), or air (cargo hold). At every interchange, the receiving officer counts the bags against the dispatch list and signs for receipt.\n\nReceipt at destination. The destination office opens the bag, verifies the contents against the enclosed list, date-stamps each article with the receiving stamp, and sorts articles into delivery beats.\n\nDelivery. Each postman has a fixed 'beat' (route) with a list of houses to be served. He reports at 9 AM, receives his beat's articles, arranges them in delivery order, and starts his round. Unregistered articles are dropped in the addressee's letterbox (where one exists) or handed over personally. Registered articles are delivered personally against the addressee's signature in the delivery book. If the addressee is absent, an intimation slip (Form MS-3) is dropped, and the article is held for 7 days at the office for collection.\n\nRefusal. If the addressee refuses to take delivery (or to pay postage due / VPP amount), the postman endorses the article 'Refused'. The article is then returned to the sender through the Returned Letter Office.\n\nSpecial deliveries. Speed Post articles are delivered on priority, often within the same day in metros. Express Parcel Post has time-bound delivery commitments. Cash-on-delivery (COD) parcels require the postman to collect cash and issue a receipt before handing over the parcel.\n\nAfter-hours delivery. For very urgent articles, the postmaster may authorise delivery outside normal hours against payment of a special fee. This is rare and used mainly for medical samples, legal notices, and emergency communications.",
        importantRules: [
            {
                ruleNumber: "PO Guide Part I, Clause 5",
                ruleText: "The business hours of a post office shall be fixed by the Head of the Circle and notified publicly.",
                plainExplanation: "Every post office displays its business hours. Counter work is done only during these hours; letterbox clearance is at separate fixed times.",
                source: "PO Guide Part I, Section I, Clause 5"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 22",
                ruleText: "Articles should be posted as early as possible in the day to ensure same-day dispatch.",
                plainExplanation: "Drop your letter before the last clearance; book your registered article before the late-fee cut-off. Late posting means next-day dispatch.",
                source: "PO Guide Part I, Section I, Clause 22"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 35",
                ruleText: "'Delivery' means the act of handing over an article to the addressee or his authorised agent.",
                plainExplanation: "Delivery is complete only when the article is in the addressee's hands. Dropping in a letterbox is not delivery — only a method of delivery for unregistered mail where a letterbox exists.",
                source: "PO Guide Part I, Section I, Clause 35"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 36",
                ruleText: "Registered articles shall be delivered to the addressee personally against signature.",
                plainExplanation: "Registered articles cannot be dropped in a letterbox. The postman must obtain the addressee's signature (or thumb impression) in the delivery book.",
                source: "PO Guide Part I, Section I, Clause 36"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 37",
                ruleText: "If the addressee refuses to take delivery, the article shall be returned to the sender.",
                plainExplanation: "Refusal triggers return to sender. The postman endorses the article 'Refused' with date and witness, and the article goes back through the RLO.",
                source: "PO Guide Part I, Section I, Clause 37"
            }
        ],
        examFocus: [
            "Distinguish posting (drop / counter) from delivery (drop / personal)",
            "Know the role of date stamp: establishes official date of posting",
            "Define 'delivery' under clause 35 — handing over to addressee or agent",
            "Registered articles: personal delivery + signature; 7-day retention if absent",
            "Refusal procedure: endorsement 'Refused', return via RLO",
            "Late fee cut-off vs final dispatch — different timings, different consequences"
        ],
        pyqs: [
            {
                year: 2023,
                examCode: "PA",
                question: "An addressee refuses to accept a registered article. What action does the postman take?",
                answer: "Endorses the article 'Refused' with date, and returns it to sender via the RLO",
                explanation: "Per clause 37, refusal must be properly endorsed with date and witness. The article is then returned to the sender through the Returned Letter Office."
            },
            {
                year: 2024,
                examCode: "MTS",
                question: "How long is a registered article retained at the delivery office if the addressee is not available?",
                answer: "7 days from the date of first intimation",
                explanation: "After the first intimation slip is dropped, the article is retained for 7 days. If not collected, it is returned to sender as 'Unclaimed'."
            },
            {
                year: 2022,
                examCode: "POSTMAN_MG",
                question: "An unregistered letter posted in a street letterbox is collected by the BDA at 5 PM. The date stamp on it will show:",
                answer: "The date of clearance (today's date) and the hour of stamping at the parent office",
                explanation: "The date stamp is applied at the parent office after clearance, not at the letterbox. It establishes the official date of posting."
            }
        ],
        memoryTricks: [
            "Posting methods: 'Drop or Counter' — Drop for unregistered, Counter for everything else.",
            "Delivery methods: 'Drop or Personal' — Drop for ordinary, Personal for registered/insured.",
            "Refusal = 'Endorse + Return' — never argue with the addressee, just endorse and return.",
            "7-day retention rule: 'One week to claim, or back it goes'.",
            "Late fee = missed cut-off but same-day dispatch. Next-day = missed final dispatch."
        ],
        oneMinuteRevision: "Posting is by letterbox (unregistered) or counter (registered/insured/parcel). Letterboxes are cleared at fixed times; counter booking has a late-fee cut-off and final-dispatch time. Articles are date-stamped at parent office, sorted, bagged, and dispatched by mail van/train/air. At destination, bag is opened, articles stamped, sorted to beats. Postman delivers between fixed hours; registered articles delivered against signature. If absent, intimation slip dropped, article held 7 days. Refusal: endorse and return via RLO."
    },
    // ==========================================================================
    // CHAPTER 7 — Redirection & Return
    // ==========================================================================
    {
        id: "ch-07-redirection-and-return",
        examCode: "MTS",
        paper: "Paper I",
        subject: "PO Guide Part I",
        syllabusTopic: "Redirection & Return",
        chapterNumber: 7,
        beginnerExplanation: "Sometimes mail is correctly addressed but the addressee has moved. Rather than return the article to the sender, the post office can forward it to the new address — this is called 'redirection'. Conversely, when mail is undeliverable (wrong address, addressee not found, refused, or insufficient postage), it must be sent back to the sender — this is 'return'. Both processes are part of the daily routine at every post office, and they have specific fees, time limits, and endorsement rules. A customer who moves can file a 'redirection request' at his old post office, and his mail will be forwarded to the new address for up to one year.",
        whyThisTopicExists: "India is a country where people move often — for jobs, marriage, education. Without a redirection facility, every move would mean lost mail. The Department therefore allows an addressee to file a change-of-address with his old post office; for a small fee (per quarter or year), all his mail is forwarded to the new address. The return facility exists for the opposite case: when mail cannot be delivered at all (wrong PIN, addressee not known, refused, or postage insufficient), the article must come back to the sender — otherwise the Department is stuck with crores of undeliverable articles piling up. Both processes keep the network clean and ensure that mail either reaches or comes back, but is never silently lost.",
        realPostalExample: "Mr. Sharma lived in Pune for 30 years and then moved to Bangalore to live with his son. He filed a 'Redirection of Postal Articles' application at the Pune HPO, paying Rs 200 for one year's redirection. For the next 12 months, every letter, packet, and parcel addressed to his Pune address is automatically re-bagged at Pune HPO and dispatched to his Bangalore address. A redirected letter bears a 'Redirected from Pune to Bangalore' stamp. Meanwhile, a letter that arrives at Pune for someone who never lived there is endorsed 'Not Known' and returned to the sender via the RLO.",
        visualWorkflow: [
            "Addressee files Redirection Request (Form CP-1) at old office with new address",
            "Office records the new address in the Redirection Register",
            "All incoming mail for the addressee is intercepted during sorting",
            "Article endorsed with 'Redirected to <new address>' stamp",
            "Additional postage (if any) collected on delivery (for parcels / VPP)",
            "Article re-dispatched to the new destination office",
            "If undeliverable at new address too, returned to original sender via RLO"
        ],
        detailedExplanation: "Redirection and return are the two safety valves of the postal system: redirection keeps mail moving forward to a new address; return brings undeliverable mail back to the sender. Both processes are governed by clauses 61-99 of the PO Guide Part I.\n\nRedirection. An addressee who moves to a new address within India can file a 'Redirection Request' (Form CP-1) at the post office serving his old address. The request must specify the new address, the period of redirection (up to 1 year, renewable), and the names of all family members whose mail is to be redirected. A redirection fee is charged (currently Rs 200 for one year for individuals; concessional rates for senior citizens and certain categories). Once registered, the office note 'Redirect to <new address>' against the addressee's name in the beat book.\n\nWhen an article arrives for the redirected addressee, the postman or the sorting assistant endorses it 'Redirected from <old> to <new>' and re-dispatches it. The redirection is free for letters and book packets (within India). For parcels, an additional redirection postage is charged at the rate applicable from the old office to the new office, and is collected on delivery (or from the sender, if undeliverable).\n\nPeriod of redirection. A redirection is valid for a maximum of 12 months. It can be renewed. After expiry, articles are returned to the sender as 'Addressee Left'.\n\nWhat can be redirected. Letters, letter cards, postcards, packets, and parcels can be redirected. Registered newspapers can be redirected for one issue only. Insured articles can be redirected only if the new address is in the same Circle.\n\nReturn. An article is returned to the sender in the following cases: (a) addressee not found at the address ('Not Known'); (b) addressee refused delivery ('Refused'); (c) addressee absent for more than 7 days after intimation ('Unclaimed'); (d) insufficient address ('Insufficient Address'); (e) insufficient postage ('Postage Due'); (f) redirection period expired ('Addressee Left'); (g) article prohibited ('Prohibited Article').\n\nProcedure for return. The postman endorses the article with the reason for return, dates it, and signs it. If possible, a witness (often a neighbour) signs for 'Not Known' or 'Refused'. The article is then sent to the Returned Letter Office (RLO) of the destination Circle. The RLO examines the article, opens it if necessary to find the sender's address (in the presence of a gazetted officer), and re-dispatches it to the sender.\n\nReturned Letter Office (RLO). Every major Circle has an RLO. It is the central clearing house for undeliverable mail. Articles received at the RLO are sorted by the sender's address; if the address is found inside, the article is returned; if not, it is kept for 6 months (or as prescribed) and then disposed of by destruction (for printed matter) or auction (for goods of value).\n\nFee for return. Return is generally free for letters and book packets. For parcels and insured articles, a return fee (equal to the original postage) is charged to the sender and collected from him on delivery of the returned article.\n\nDead Letter Office. Articles that cannot be returned to the sender (because the sender's address is not available even after opening) are sent to the Dead Letter Office. After a prescribed retention (typically 6 months), they are destroyed or auctioned.\n\nIntimation of non-delivery. The sender can file an enquiry (Form CP-2) about a non-delivered registered article. If the article has been returned, the office informs the sender; if still in the system, a search is initiated.",
        importantRules: [
            {
                ruleNumber: "PO Guide Part I, Clause 61-66",
                ruleText: "An addressee may have articles redirected to another address by filing a redirection request and paying the prescribed fee.",
                plainExplanation: "Redirection is a paid service. File Form CP-1, pay the fee, and your mail follows you to the new address for up to 1 year.",
                source: "PO Guide Part I, Section I, Clauses 61-66"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 67",
                ruleText: "Redirection of parcels attracts additional postage from the old to the new office.",
                plainExplanation: "For letters and packets, redirection within India is free. For parcels, additional postage is charged from old office to new office, payable by the addressee on delivery.",
                source: "PO Guide Part I, Section I, Clause 67"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 75-80",
                ruleText: "Articles that cannot be delivered shall be returned to the sender through the Returned Letter Office, with the reason endorsed.",
                plainExplanation: "Every undeliverable article must carry a clear endorsement: Not Known, Refused, Unclaimed, Insufficient Address, etc. The endorsement is the legal reason for return.",
                source: "PO Guide Part I, Section I, Clauses 75-80"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 81",
                ruleText: "If the sender's address cannot be found on the article, it shall be sent to the Dead Letter Office.",
                plainExplanation: "If even opening the article does not reveal the sender, it goes to the Dead Letter Office for retention and eventual destruction or auction.",
                source: "PO Guide Part I, Section I, Clause 81"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 79",
                ruleText: "Refused articles must be endorsed 'Refused' with date and, where possible, a witness.",
                plainExplanation: "A refusal endorsement without a witness can be challenged. Best practice is to get a neighbour or witness to sign.",
                source: "PO Guide Part I, Section I, Clause 79"
            }
        ],
        examFocus: [
            "Differentiate redirection (forward to new address) vs return (back to sender)",
            "Know the redirection fee structure (Rs 200 per year for individuals)",
            "List the seven reasons for return: Not Known, Refused, Unclaimed, Insufficient Address, Postage Due, Addressee Left, Prohibited",
            "Role of RLO (Returned Letter Office) and Dead Letter Office",
            "Free redirection for letters/packets; paid for parcels (old-to-new postage)",
            "Maximum redirection period: 1 year, renewable"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "An addressee has filed a redirection request valid for 1 year. After the period expires, articles arriving for him will be:",
                answer: "Returned to the sender as 'Addressee Left'",
                explanation: "Once the redirection period expires, the addressee is presumed to have left. Articles are returned to the sender with endorsement 'Addressee Left' or 'Gone Away'."
            },
            {
                year: 2022,
                examCode: "MTS",
                question: "The postman endorses an article 'Not Known'. This means:",
                answer: "The addressee is not known at the address given",
                explanation: "'Not Known' is the standard endorsement when no one at the address knows the addressee. A witness (usually a neighbour) signs the endorsement."
            },
            {
                year: 2023,
                examCode: "POSTMAN_MG",
                question: "What happens to an article where neither the addressee nor the sender can be traced even after opening?",
                answer: "Sent to the Dead Letter Office for retention and eventual disposal",
                explanation: "Per clause 81, articles with no traceable sender are sent to the Dead Letter Office. After the prescribed retention (typically 6 months), they are destroyed or auctioned."
            }
        ],
        memoryTricks: [
            "Redirection = Forward. Return = Backward. Always.",
            "Seven return reasons: 'Not-Refused-Unclaimed-Insufficient-Due-Left-Prohibited' (N-R-U-I-D-L-P).",
            "RLO = Returned Letter Office. DLO = Dead Letter Office (the 'last resort').",
            "1 year for redirection, 6 months for RLO/DLO retention.",
            "Parcels pay extra for redirection; letters/packets go free."
        ],
        oneMinuteRevision: "Redirection forwards mail to a new address (Form CP-1, Rs 200/year, max 1 year, free for letters/packets, paid for parcels). Return brings undeliverable mail back to sender via the Returned Letter Office with reasons endorsed: Not Known, Refused, Unclaimed, Insufficient Address, Postage Due, Addressee Left, Prohibited. If sender not traceable even after opening, article goes to Dead Letter Office for retention (6 months) and destruction or auction. Witness signature required for Refused and Not Known."
    },
    // ==========================================================================
    // CHAPTER 8 — Insurance of Postal Articles
    // ==========================================================================
    {
        id: "ch-08-insurance-of-articles",
        examCode: "MTS",
        paper: "Paper I",
        subject: "PO Guide Part I",
        syllabusTopic: "Insurance of Postal Articles",
        chapterNumber: 8,
        beginnerExplanation: "Registration gives you proof of posting and a small compensation (up to Rs 1,000) if the article is lost. But what if you are sending jewellery worth Rs 50,000? Rs 1,000 will not cover it. That is where 'insurance' comes in. By paying an extra insurance fee (a percentage of the declared value), the post office takes responsibility for the full declared value of the article. If it is lost or damaged in transit, you get the declared value back. Insured articles travel in separate sealed bags, are entered in separate registers, and are signed for at every handover.",
        whyThisTopicExists: "Insurance exists because the Department's liability for an ordinary registered article is capped at Rs 1,000 — a level set in the 19th century. For modern transactions (jewellery, electronic goods, legal documents, medical samples), this cap is far too low. By paying an insurance fee proportional to the declared value, the customer essentially buys a contract: 'If you lose this, you pay me what I declared.' The Department, on its part, takes extra precautions — insured articles travel in sealed insured bags, are opened only at the delivering office in the presence of the addressee, and any tampering triggers an immediate enquiry. This makes insured post the safest mode for valuables.",
        realPostalExample: "Mr. Verma in Jaipur wants to send a diamond ring worth Rs 80,000 to his daughter in Chennai for her wedding. He goes to the Jaipur GPO counter, declares the value as Rs 80,000, packs the ring in a small sealed box, and pays: postage Rs 50 + registration fee Rs 19 + insurance fee (1% of declared value, so Rs 800) = Rs 869 total. The PA enters the article in the Insurance Register, fixes an 'INSURED' label and a unique insured number, and seals the cover with the Department's insurance seal. The article travels in a separate insured bag. At Chennai, the postman delivers it personally to the daughter, who signs the Insurance Delivery Book in the presence of a witness. If the article had been lost in transit, Mr. Verma would have received the full Rs 80,000 in compensation.",
        visualWorkflow: [
            "Sender brings sealed article to counter with declared value",
            "PA verifies the article is eligible for insurance (letter, packet, parcel)",
            "PA calculates insurance fee (percentage of declared value, currently 1%)",
            "PA affixes 'INSURED' label with unique insured number",
            "PA records article in Insurance Register and issues Form V-1 receipt",
            "Article sealed with Department's insurance seal (tamper-evident)",
            "Article travels in separate INSURED bag (not with ordinary mail)",
            "At delivery, addressee signs Insurance Delivery Book in presence of witness"
        ],
        detailedExplanation: "Insurance of postal articles is governed by clauses 172-185 of the PO Guide Part I. It is the highest level of accountability the Department offers for inland mail: registration gives you tracking, insurance gives you full value cover.\n\nWhat can be insured. Any letter, packet, or parcel (but not postcards or letter cards) can be insured, subject to the contents being insurable. Gold, silver, jewellery, precious stones, currency notes, and high-value goods MUST be sent only by insured post. Documents like share certificates, property papers, and court decrees are commonly insured.\n\nProcedure. The sender presents the article at the counter, declares its value in writing on Form F-1 (Insurance Declaration), and pays postage + registration fee + insurance fee. The insurance fee is currently 1% of the declared value (subject to a minimum, e.g., Rs 25). The PA enters the article in the Insurance Register, fixes an 'INSURED' label bearing a unique insurance number (printed in red), and seals the cover with the Department's insurance seal at the counter in the sender's presence. A Form V-1 receipt is issued.\n\nPacking and sealing. Insured articles must be packed in strong covers or boxes. The flaps must be sealed with the Department's insurance seal (a wax or paper seal) at the time of booking — the sender must NOT seal it beforehand. This is to ensure the Department can verify the contents if needed.\n\nTransmission. Insured articles travel in a separate 'insured bundle' inside the mail bag. The bundle is accompanied by an Insurance List (Form AR-3) showing every insured article by number. At every interchange, the receiving officer counts the insured articles against the list and signs. Any discrepancy triggers an immediate inquiry — there is no 'will check tomorrow' for insured mail.\n\nDelivery. Insured articles are delivered personally to the addressee against signature in the Insurance Delivery Book (Form MS-7). A witness must also sign. The article is opened at the delivering office only if the addressee requests it (to verify contents) — otherwise it is handed over sealed.\n\nCompensation. If an insured article is lost or damaged in transit, the sender can claim the full declared value. The claim must be filed within 6 months, with the original Form V-1 receipt. The Department may conduct an inquiry; once the loss is confirmed, the amount is paid to the sender (or to the addressee if the loss is detected at the delivering office).\n\nExceptions. Compensation is NOT payable if: (a) the article was lost due to force majeure (flood, fire, riot); (b) the declaration of value was fraudulent (under-declared to save fee, but actual loss exceeds declared value); (c) the article contained prohibited contents; (d) the loss was due to the sender's own fault in packing.\n\nInsurance of VPP articles. Value-payable parcels are automatically insured up to the value-payable amount, without separate insurance fee. This protects the sender against the addressee refusing to pay.\n\nMaximum value. There is no statutory maximum for inland insurance, but very high-value articles (e.g., Rs 5 lakh+) are subject to additional scrutiny and may require special permission from the Head of the Circle. For foreign insured post, the UPU (Universal Postal Union) caps apply.",
        importantRules: [
            {
                ruleNumber: "PO Guide Part I, Clause 173",
                ruleText: "Any letter, packet, or parcel may be insured, except such articles as are prohibited.",
                plainExplanation: "Insurance is available for letters, packets, and parcels — not postcards or letter cards. Prohibited articles cannot be insured.",
                source: "PO Guide Part I, Section II, Clause 173"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 175",
                ruleText: "Postage, registration fee, and insurance fee must all be prepaid at booking.",
                plainExplanation: "Insurance is paid in full upfront — you cannot pay it later. The fee is currently 1% of the declared value (subject to a minimum).",
                source: "PO Guide Part I, Section II, Clause 175"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 176",
                ruleText: "The article must be packed and sealed at the counter in the sender's presence with the Department's seal.",
                plainExplanation: "Never seal an insured article at home. Bring it open; the PA will seal it with the Department's insurance seal at the counter.",
                source: "PO Guide Part I, Section II, Clause 176"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 182",
                ruleText: "The Post Office is responsible for the insured value of an insured article lost or damaged in transit.",
                plainExplanation: "Insurance is a contract of indemnity. If the article is lost, the Department pays the declared value. Claim within 6 months.",
                source: "PO Guide Part I, Section II, Clause 182"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 184",
                ruleText: "Insurance is compulsory for articles containing gold, silver, jewellery, or precious stones.",
                plainExplanation: "Valuables MUST be insured. Sending them by ordinary registered post is an offence — even though registration is itself compulsory, insurance is required on top.",
                source: "PO Guide Part I, Section II, Clause 184"
            }
        ],
        examFocus: [
            "Differentiate registration (Rs 1,000 cap) vs insurance (full declared value)",
            "Know the insurance fee: 1% of declared value (minimum Rs 25)",
            "List articles for which insurance is COMPULSORY: gold, silver, jewellery, precious stones",
            "Sealing procedure: must be done at the counter, not at home, with Department's seal",
            "Insured articles travel in separate INSURED bag with separate Insurance List (AR-3)",
            "Delivery: personal + signature + witness in Insurance Delivery Book (MS-7)",
            "Compensation: full declared value, claim within 6 months with V-1 receipt"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "An insured article was lost in transit. The sender had declared the value as Rs 50,000 but the actual value was Rs 80,000. What compensation is payable?",
                answer: "Rs 50,000 (the declared value only)",
                explanation: "Insurance covers the DECLARED value, not the actual value. Under-declaration to save fee is the sender's risk — compensation is capped at the declared value."
            },
            {
                year: 2023,
                examCode: "MTS",
                question: "A customer brings a sealed envelope containing gold jewellery to the counter. The PA should:",
                answer: "Refuse to accept the sealed cover; ask the sender to bring it open so it can be sealed with the Department's insurance seal at the counter",
                explanation: "Per clause 176, insured articles must be sealed at the counter in the sender's presence. A pre-sealed cover is liable to be refused."
            },
            {
                year: 2022,
                examCode: "POSTMAN_MG",
                question: "An insured article is delivered to the addressee. The delivery book must be signed by:",
                answer: "The addressee AND a witness",
                explanation: "Insured delivery requires the addressee's signature in the Insurance Delivery Book (Form MS-7) plus a witness's signature for legal sanctity."
            }
        ],
        memoryTricks: [
            "Insurance = 'Registration + Money'. You get tracking AND full value cover.",
            "Fee = 1% of value, min Rs 25 — easy to remember.",
            "Sealing rule: 'Seal at counter, never at home'.",
            "Compensation = '6 months / Declared value / V-1 receipt' — three C's of insurance claim.",
            "Gold-Silver-Jewels-Stones = 'G-S-J-S' = 'Always Insured'."
        ],
        oneMinuteRevision: "Insurance covers full declared value of an article (vs Rs 1,000 for ordinary registered). Fee = 1% of value (min Rs 25). Compulsory for gold, silver, jewellery, precious stones. Procedure: declare value on F-1, pay postage+reg fee+insurance fee, PA seals with Department's seal at counter (never at home), 'INSURED' label affixed, unique number issued. Travels in separate INSURED bag with Insurance List AR-3. Delivered personally, addressee + witness sign Insurance Delivery Book MS-7. Compensation: full declared value, claim within 6 months with V-1 receipt. No compensation if under-declared or contents prohibited."
    },
    // ==========================================================================
    // CHAPTER 9 — Parcel Post (Inland)
    // ==========================================================================
    {
        id: "ch-09-parcel-post-inland",
        examCode: "MTS",
        paper: "Paper I",
        subject: "PO Guide Part I",
        syllabusTopic: "Parcel Post - Inland",
        chapterNumber: 9,
        beginnerExplanation: "When you have a bulky or heavy item to send — Diwali sweets to family, a wedding gift to a friend, machinery parts to a factory — you use 'parcel post'. A parcel is a package of merchandise or goods larger and heavier than what can go as a 'packet'. Inland parcels can weigh up to 35 kg, are charged by weight and distance, and must be packed in stout boxes. Parcels travel in a separate 'parcel mail' stream (different bags, different vans, sometimes different trains) from letter mail. They can be ordinary, registered, insured, or value-payable.",
        whyThisTopicExists: "Letters and packets can be sorted by machine and travel in canvas bags. A 20 kg parcel cannot — it needs a wooden or hardboard box, a steel-strapped parcel bag, separate handling at every stage, and a parcel van on the train. The Department therefore created a separate 'parcel post' stream with its own rate structure (by weight + distance), its own weight and size limits, its own packing rules, and its own delivery procedure. This separation lets the parcel network handle goods (the original e-commerce logistics backbone of India, long before private couriers existed) without slowing down the letter mail.",
        realPostalExample: "A mango farmer in Ratnagiri wants to send 10 boxes of Alphonso mangoes (each 3 kg) to a wholesaler in Mumbai. He goes to the Ratnagiri HPO parcel counter, packs each box in a ventilated wooden crate with straw padding (perishable packing), addresses it to the wholesaler, and books 10 parcels. The PA weighs each parcel, calculates the parcel postage based on weight (3 kg) and distance (Ratnagiri to Mumbai, about 300 km), affixes the postage, and issues a receipt for each. The parcels travel by passenger train in the parcel van, reaching Mumbai the next morning. The wholesaler's agent collects them at the Mumbai parcel office against the receipts. Total cost: around Rs 600-700 per parcel.",
        visualWorkflow: [
            "Sender brings properly packed parcel to parcel counter",
            "PA verifies contents (no prohibited articles), checks size & weight limits",
            "PA weighs parcel on the parcel scale and notes weight",
            "PA calculates parcel postage: weight slab x distance slab",
            "Sender pays postage; PA affixes stamps or franked impression",
            "PA enters parcel in Parcel Register, issues receipt",
            "Parcel tagged with destination label and dispatched in parcel bag",
            "At destination, parcel delivered at parcel counter or by parcel postman"
        ],
        detailedExplanation: "Inland parcel post is governed by clauses 142-160 of the PO Guide Part I. It is the merchandise-carrying service of the Department of Posts, used for goods from a few hundred grams to 35 kg.\n\nClasses of parcels. Parcels are divided into two classes for the purpose of transmission: (a) First Class Parcels — ordinary parcels containing goods, travelling by passenger train guard or mail van; and (b) Second Class Parcels — book packets and printed papers above packet weight, travelling by goods train or surface mail at a lower rate. First class gets priority, second class is cheaper.\n\nWeight limits. The maximum weight of an inland parcel is 35 kg (subject to local parcel class rules and train capacity). For book packets and printed papers sent as parcels, the limit is 5 kg. Some special services like Express Parcel Post have their own limits.\n\nSize limits. The maximum size is 1 m for any one dimension and 1.5 m for the sum of length + girth. Oversized parcels are refused or sent by special arrangement.\n\nPacking. Parcels must be packed in wood, hardboard, strong corrugated cardboard, or stout canvas — strong enough to withstand handling and stacking. Liquids must be in double containers with absorbent material. Fragile articles must be marked 'FRAGILE' on all sides. Perishables must be in ventilated packing. The Department reserves the right to refuse inadequately packed parcels.\n\nAddressing. The address must be legible and complete with PIN code. The sender's name and address must be on the back or on a separate slip inside.\n\nPostage. Parcel postage is calculated on the basis of (i) the weight slab (in 500 g slabs for first class, 1 kg slabs for second class) and (ii) the distance slab (local, intra-circle, inter-circle, etc.). The Directorate publishes a parcel rate table in the rate pamphlet appended to the PO Guide.\n\nBooking. Parcels are booked at the parcel counter during business hours. The PA weighs the parcel on the parcel scale, notes the weight, calculates the postage, accepts payment, and issues a parcel receipt (Form CP-3) bearing a unique parcel number. Each parcel is entered in the Parcel Register.\n\nTransmission. Parcels travel in separate 'parcel bags' (not with letter mail). The parcel bag is stouter, made of canvas with steel-strapped edges. Each parcel bag carries a label showing the destination parcel office. At transit offices, parcels are sorted by destination and re-bagged. Parcels generally travel by passenger train (in the guard's van) or by road (mail van).\n\nDelivery. Parcels are delivered in two ways: (a) at the parcel counter of the destination office — the addressee (or his agent) presents the parcel receipt and collects the parcel; or (b) by parcel postman at the addressee's address — for which an additional delivery fee is charged.\n\nRetention. If not collected within 7 days, a second intimation is sent. After 15 days, the parcel is returned to the sender as 'Unclaimed'.\n\nCompensation. Ordinary parcels are not insured; compensation for loss is limited (currently up to Rs 1,000 on production of receipt). Insured parcels get full declared value. Value-payable parcels are automatically insured up to the VPP amount.\n\nSpecial services. (i) Express Parcel Post — time-bound delivery (1-2 days within metros) at a higher rate. (ii) Logistics Post — bulk parcels (above 35 kg per piece, or bulk quantities) under contract. (iii) Cash-on-Delivery (COD) — the postman collects the price of goods before handing over the parcel.\n\nProhibited in parcels. The same prohibited articles list applies (explosives, acids, narcotics, live animals). Additionally, perishables like meat and fish are restricted to short-distance parcel post only.",
        importantRules: [
            {
                ruleNumber: "PO Guide Part I, Clause 142-146",
                ruleText: "Parcels may be sent by inland parcel post subject to weight, size, and packing rules.",
                plainExplanation: "Maximum weight 35 kg, maximum size 1 m any one dimension or 1.5 m for length + girth. Packing must withstand transit.",
                source: "PO Guide Part I, Section II, Clauses 142-146"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 155",
                ruleText: "Postage on a parcel and any registration or insurance fee must be prepaid.",
                plainExplanation: "Parcel postage is always prepaid. There is no 'postage due' option for parcels except in special VPP cases.",
                source: "PO Guide Part I, Section II, Clause 155"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 156",
                ruleText: "Every parcel must be presented at the counter of a post office; it shall not be posted in a letterbox.",
                plainExplanation: "Parcels can never be dropped in a letterbox. They must be handed over at the parcel counter so the PA can weigh, examine, and book them.",
                source: "PO Guide Part I, Section II, Clause 156"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 157",
                ruleText: "Parcels are chargeable by weight and distance slabs as prescribed in the rate pamphlet.",
                plainExplanation: "Parcel postage = weight slab x distance slab. The Directorate publishes the rate table; revision happens periodically.",
                source: "PO Guide Part I, Section II, Clause 157"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 160",
                ruleText: "Parcels not claimed within 7 days of arrival shall be intimated again and, after 15 days, returned to sender.",
                plainExplanation: "Retention timeline: 7 days for first intimation, then a second notice, then return after 15 days from arrival. The 7-day and 15-day retention rule keeps parcel offices from being choked with unclaimed parcels.",
                source: "PO Guide Part I, Section II, Clause 160"
            }
        ],
        examFocus: [
            "Weight limits: 35 kg ordinary parcel, 5 kg book-packet parcel",
            "Size limit: 1 m any dimension or 1.5 m length + girth",
            "Parcel classes: First Class (priority, passenger train) vs Second Class (cheaper, goods train)",
            "Postage calculation: weight slab x distance slab",
            "Packing: wood/hardboard/canvas; liquids in double containers; perishables in ventilated packing",
            "Delivery: at parcel counter or by parcel postman (extra fee)",
            "Retention: 7 days first intimation, 15 days then return",
            "Special services: Express Parcel Post, Logistics Post, COD"
        ],
        pyqs: [
            {
                year: 2023,
                examCode: "PA",
                question: "What is the maximum weight of an inland ordinary parcel?",
                answer: "35 kg",
                explanation: "Per clause 142, the maximum weight is 35 kg, subject to train capacity and parcel class. Book packets as parcels are limited to 5 kg."
            },
            {
                year: 2024,
                examCode: "MTS",
                question: "A parcel arrives at the destination office on 1st June. The addressee does not collect it. On which date is it returned to the sender as 'Unclaimed'?",
                answer: "After 15 days, i.e., around 16th June",
                explanation: "Per clause 160, after 7 days a second intimation is sent. If still unclaimed after 15 days from arrival, the parcel is returned to sender."
            },
            {
                year: 2022,
                examCode: "POSTMAN_MG",
                question: "Parcels booked at the parcel counter are transmitted in:",
                answer: "Separate parcel bags (not with the letter mail)",
                explanation: "Parcels travel in stouter parcel bags made of canvas with steel-strapped edges. They are not mixed with letter mail because of weight and handling differences."
            }
        ],
        memoryTricks: [
            "Weight: '35 kg / 5 kg / 1 m / 1.5 m' — Max parcel, Max book packet, Max dimension, Max length+girth.",
            "Parcel postage = 'W x D' (Weight slab x Distance slab).",
            "Retention: '7-15' — second intimation at 7, return at 15.",
            "Parcel classes: 'First = Passenger (priority), Second = Goods (economy)'.",
            "Never in a letterbox — always at the parcel counter."
        ],
        oneMinuteRevision: "Inland parcel post carries goods up to 35 kg (5 kg for book packets), max size 1 m / 1.5 m (length + girth). Two classes: First (passenger train, priority) and Second (goods train, cheaper). Postage = weight slab x distance slab. Always packed in wood/hardboard/canvas; liquids double-packed; perishables ventilated; fragile marked. Booked only at parcel counter (never in letterbox). Travels in separate parcel bags. Delivery at parcel counter or by parcel postman (extra fee). Retention: 7 days then second intimation, 15 days then return. Special: Express Parcel Post, Logistics Post, COD."
    },
    // ==========================================================================
    // CHAPTER 10 — Money Order Service
    // ==========================================================================
    {
        id: "ch-10-money-order-service",
        examCode: "MTS",
        paper: "Paper I",
        subject: "PO Guide Part I",
        syllabusTopic: "Money Order Service",
        chapterNumber: 10,
        beginnerExplanation: "A Money Order (MO) is a service where you give cash to the post office at one place, and the post office pays an equal amount (minus a fee) to a person at another place. Before NEFT, IMPS, and UPI existed, the Money Order was the only way to send money to a village. Even today, it is widely used because the postman delivers cash at the doorstep — useful for senior citizens, illiterate people, and remote villages without banks. There are several variants: ordinary MO, telegraphic MO (now discontinued with the closure of telegraph), electronic MO (eMO via CBS), Indian Postal Order (IPO) for small fixed amounts, and MO via India Post Payments Bank (IPPB).",
        whyThisTopicExists: "India Post started the Money Order service in 1880. At the time, there were no banks in villages, no telephones, and no easy way to send money home. A worker in Mumbai who wanted to send Rs 50 to his family in UP had no option but to carry cash on the train — risky and impractical. The Money Order solved this: he deposited the cash at a Mumbai post office, the amount was transmitted via telegraph (and later by mail and electronic means) to the village post office, and the village postman delivered the cash at the family's door. Today, even with UPI, the MO survives because (a) it delivers physical cash at the doorstep — important for the unbanked — and (b) it is the only money service in many remote areas.",
        realPostalExample: "Suresh, a migrant worker in Surat, wants to send Rs 5,000 to his elderly mother in a village near Varanasi. He goes to the Surat GPO Money Order counter, fills out the MO form (Form MO-1) with the amount, his mother's name and address, and his own message (a 20-word free message is allowed). He pays Rs 5,000 + MO commission (currently Rs 50 + 5% of amount above Rs 1,000, capped) = approximately Rs 5,090. The Surat GPO transmits the MO electronically to the Varanasi division, which forwards it to the village SO. The village postman delivers Rs 5,000 in cash to Suresh's mother at her door the next day, and obtains her signature (or thumb impression) on the MO acknowledgement. The acknowledgement travels back to Suresh as proof of payment.",
        visualWorkflow: [
            "Sender visits MO counter with cash and completed Form MO-1",
            "PA verifies form, calculates commission, accepts cash",
            "PA enters MO in Money Order Register, issues Form MO-2 receipt to sender",
            "MO transmitted electronically (eMO) or by mail to destination division",
            "Destination office receives MO and prints the MO coupon",
            "MO coupon sent to the delivery postman's beat",
            "Postman delivers cash to payee at door, obtains signature/thumb on acknowledgement",
            "Acknowledgement routed back to sender via his office as proof of payment"
        ],
        detailedExplanation: "Money Order service is governed by clauses 216-242 of the PO Guide Part I and the POSB Manual. It is the cash-remittance arm of India Post, designed for person-to-person money transfer with doorstep delivery.\n\nTypes of Money Orders.\n(i) Ordinary Money Order — paid through the postal system; the MO coupon travels by mail to the destination office.\n(ii) Electronic Money Order (eMO) — transmitted electronically via CBS; faster, typically delivered in 1-2 days.\n(iii) Telegraphic Money Order (TMO) — historically transmitted by telegraph for same-day payment; discontinued after the closure of the telegraph service in 2013. Now replaced by eMO.\n(iv) Indian Postal Order (IPO) — a pre-printed order of fixed denominations (Rs 1, 2, 5, 10, 20, 50, 100), used mainly for paying government fees, application fees, and small remittances. Sold at all post offices; encashed at any post office.\n(v) MO via IPPB — India Post Payments Bank allows customers to send money from a savings account to a doorstep-payee via the postman's biometric device.\n\nProcedure for booking. The sender fills Form MO-1 with: amount (in words and figures), payee's name and address, sender's name and address, and a free message of up to 20 words. The PA verifies the form, calculates the commission (currently 5% of the amount, subject to minimum and maximum), accepts the cash, and issues Form MO-2 receipt bearing a unique MO number. The MO is then transmitted electronically (eMO) to the destination division.\n\nAt the destination. The destination office receives the eMO, prints the MO coupon (which carries the payee's name, amount, and message), and routes it to the delivery postman. The postman delivers the amount in cash at the payee's door.\n\nPayment. The payee must be properly identified — by signature, by an ID proof, or by a witness if the payee is illiterate (thumb impression). The payee signs the acknowledgement on the back of the MO coupon. If the payee is not available, the postman leaves an intimation; the amount is held at the office for 7 days. If still unclaimed, the MO is returned as 'Unpaid'.\n\nStoppage of payment. The sender can stop payment of an MO by written request to the booking office, provided the amount has not yet been paid. A small fee is charged.\n\nVoid money orders. If a MO is not paid within 6 months of booking (e.g., payee not found), it becomes 'void'. The amount is refunded to the sender on application, after deducting the commission.\n\nRedirection. An unpaid MO can be redirected to a new address on written request by the payee, on payment of a small fee.\n\nIndian Postal Order (IPO). IPOs are sold in fixed denominations. The purchaser fills the payee name on the IPO and signs the counterfoil. The payee encashes the IPO at any post office by signing on the back. IPOs are valid for 6 months from the last day of the month of issue. They are mainly used for paying government application fees (UPSC, SSC, passport) and small remittances.\n\nRecords and audit. Every MO is recorded in the Money Order Register at the booking office and at the paying office. The acknowledgement (the payee's signed portion) travels back to the booking office and is preserved as proof of payment. Daily and monthly abstracts are submitted to the Head Office for audit.\n\nIPPB Money Order. India Post Payments Bank (IPPB), launched in 2018, leverages the postman network for doorstep banking. A customer can walk into an IPPB counter (or use the IPPB mobile app) and request a doorstep cash delivery to a beneficiary. The postman carries a biometric device; the beneficiary authenticates with Aadhaar or fingerprint and receives cash. This is the modern evolution of the Money Order — same delivery model, electronic backend.",
        importantRules: [
            {
                ruleNumber: "PO Guide Part I, Clause 216",
                ruleText: "Money orders can be booked at any post office authorized to transact money order business.",
                plainExplanation: "All Head Offices and most Sub-Offices do MO business. Branch Offices generally do not, but can book through their parent office.",
                source: "PO Guide Part I, Section V, Clause 216"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 218",
                ruleText: "The sender must fill Form MO-1 with the amount, payee's name and address, his own name and address, and a free message of up to 20 words.",
                plainExplanation: "The free message (a unique feature of Indian MO) lets the sender add a short note like 'For Diwali sweets' — printed on the MO coupon.",
                source: "PO Guide Part I, Section V, Clause 218"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 222",
                ruleText: "The payee must sign the acknowledgement; if illiterate, a thumb impression is taken with a witness.",
                plainExplanation: "Identity verification is essential — the postman must ensure the cash is going to the right person. Witness signature is mandatory for thumb impressions.",
                source: "PO Guide Part I, Section V, Clause 222"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 228",
                ruleText: "Payment of a money order may be stopped by the sender on written request to the booking office, before payment is made.",
                plainExplanation: "Stop-payment are allowed only before delivery. A small fee applies. Once paid, the transaction cannot be reversed.",
                source: "PO Guide Part I, Section V, Clause 228"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 230",
                ruleText: "A money order which remains unpaid for six months becomes void; the amount is refunded to the sender on application.",
                plainExplanation: "After 6 months, an unpaid MO is cancelled. The sender must apply for refund; commission is not refunded.",
                source: "PO Guide Part I, Section V, Clause 230"
            }
        ],
        examFocus: [
            "Differentiate Ordinary MO, eMO, TMO (discontinued), IPO, IPPB MO",
            "Know the booking form: MO-1 (sender), receipt MO-2",
            "Free message length: 20 words (unique to Indian MO)",
            "Payee identification: signature / ID / thumb impression + witness",
            "Retention: 7 days at destination, then 'Unpaid'; 6 months then 'Void'",
            "Stop-payment: only before delivery, on written request, with fee",
            "IPO: fixed denominations, valid 6 months, used for govt fees"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "A money order remains unpaid at the destination. After how long does it become 'void'?",
                answer: "After 6 months from the date of booking",
                explanation: "Per clause 230, an unpaid MO becomes void after 6 months. The sender must apply for refund; commission is not refundable."
            },
            {
                year: 2023,
                examCode: "MTS",
                question: "An illiterate payee receives a money order. How does the postman obtain the receipt?",
                answer: "Thumb impression with a witness's signature",
                explanation: "Per clause 222, illiterate payees give a thumb impression. A witness (often a neighbour) must also sign. This protects against fraudulent claims."
            },
            {
                year: 2022,
                examCode: "POSTMAN_MG",
                question: "The free message that can be written on a money order coupon is limited to:",
                answer: "20 words",
                explanation: "The 20-word free message is a distinctive feature of the Indian Money Order. The sender writes it on Form MO-1; it is printed on the MO coupon delivered to the payee."
            }
        ],
        memoryTricks: [
            "MO = 'Money on Doorstep' — that is the value proposition.",
            "Forms: 'MO-1 to book, MO-2 to receive' — sender fills 1, gets 2.",
            "20-word free message — unique to Indian MO.",
            "Timeline: '7 days unpaid, 6 months void' — easy to remember.",
            "IPO = 'Indian Postal Order', fixed denominations, 6-month validity, for govt fees.",
            "TMO is dead (telegraph closed in 2013); eMO is the modern avatar."
        ],
        oneMinuteRevision: "Money Order is cash-to-doorstep remittance. Types: Ordinary, eMO (electronic), IPO (fixed denominations, 6-month validity, for govt fees), IPPB MO (biometric doorstep). Booking: Form MO-1, receipt MO-2, 20-word free message, commission 5% (with caps). Transmission: electronic (eMO) or by mail. Delivery: cash at door, signature or thumb+ witness. Retention: 7 days then 'Unpaid', 6 months then 'Void' (refund to sender minus commission). Stop-payment allowed before delivery. TMO discontinued in 2013."
    },
    // ==========================================================================
    // CHAPTER 11 — Savings Bank: Account Opening
    // ==========================================================================
    {
        id: "ch-11-sb-account-opening",
        examCode: "MTS",
        paper: "Paper I",
        subject: "POSB Manual",
        syllabusTopic: "Savings Bank - Account Opening",
        chapterNumber: 11,
        beginnerExplanation: "A Post Office Savings Bank (POSB) account is the most basic savings instrument in India — open one with just Rs 500, get 4% interest (tax-free up to Rs 10,000 per year under Section 80TTA), and use it as the gateway to every other postal savings scheme (RD, TD, MIS, SCSS, NSC, KVP, PPF, SSY). You can open it at any of the 1.55 lakh post offices. To open, you need an Aadhaar card, PAN card (or Form 60), two passport photos, address proof, Rs 500 initial deposit, and a nomination form. The account is opened in CBS (Core Banking System) instantly and you get a passbook and ATM card.",
        whyThisTopicExists: "The POSB was created in 1882 to give Indians a safe, government-backed place to save small amounts. Until nationalised banks arrived in 1969, the post office was the ONLY bank in most of rural India. Even today, with 1.55 lakh post offices vs 1.4 lakh bank branches, the post office is the only financial institution in thousands of villages. The POSB account is also the gateway account: every other postal savings scheme (RD, TD, MIS, SCSS, NSC, KVP, PPF, SSY) requires the customer to first hold a POSB account, because interest and maturity proceeds flow through it. This integration keeps the system simple — one account, many products.",
        realPostalExample: "Lakshmi, a 35-year-old homemaker in a village in Telangana, walks into the BO with Rs 500 and her Aadhaar card. She wants to start saving. The Branch Postmaster helps her fill the Account Opening Form (AOF-1), takes her biometric authentication via the IPPB device, scans her Aadhaar and PAN, and opens the SB account in CBS. Within 10 minutes, she has a passbook with account number, a RuPay ATM card request, and a nomination form filled with her husband as nominee. She is now eligible to open an RD, MIS, or any other scheme — all linked to this SB account for interest credit and maturity proceeds.",
        visualWorkflow: [
            "Customer visits post office with Aadhaar, PAN (or Form 60), photos, Rs 500",
            "Customer fills Account Opening Form (AOF-1) and nomination form",
            "PA does Aadhaar-based eKYC (biometric authentication)",
            "PA enters customer data into CBS, generates account number",
            "Customer deposits Rs 500 minimum (cash/cheque/transfer)",
            "PA prints passbook with account number, customer details, and first entry",
            "Nomination registered; ATM card request submitted (if CBS-enabled)",
            "Account is now active; customer can open RD/TD/MIS etc. linked to SB"
        ],
        detailedExplanation: "The Post Office Savings Bank (POSB) account is the foundational savings product of India Post. It is governed by the Government Savings Promotion Act 1873 and the POSB Manual. All operations are now on CBS (Core Banking System), enabling any-branch banking across 1.55 lakh post offices.\n\nEligibility. The following can open a POSB account:\n- A single adult (Indian citizen, resident);\n- A joint account of up to 3 adults (jointly or survivor, anyone or survivor, etc.);\n- A guardian on behalf of a minor or a person of unsound mind;\n- A minor above 10 years in his own name (with separate KYC);\n- NRI: NOT eligible (must close existing account on becoming NRI).\n\nMinimum balance. Rs 500. If the balance falls below Rs 500 between the 10th and the last day of any month, the account enters 'silent' status. After 3 financial years of inactivity, the account becomes 'dormant' and is closed. Reactivation requires fresh KYC and a deposit.\n\nMaximum balance. No statutory maximum. However, very large balances may attract scrutiny under PMLA.\n\nInterest. Currently 4% per annum, calculated on the minimum balance between the 10th and the last day of each month, and credited annually at the end of the financial year. Interest up to Rs 10,000 per year is exempt under Section 80TTA (for individuals and HUFs).\n\nKYC documents. The following are required:\n- Aadhaar Card (mandatory for KYC; if not available, alternate prescribed documents);\n- PAN Card (mandatory; if not available, Form 60 declaration);\n- Two recent passport-size photographs;\n- Address proof (Aadhaar / Voter ID / Utility bill);\n- Initial deposit of Rs 500 (cash / cheque / NEFT);\n- Nomination form (Form 1 or 2 — recommended, not mandatory).\n\nAccount opening procedure.\n(i) The customer fills Account Opening Form (AOF-1) — personal details, KYC details, nomination, initial deposit mode.\n(ii) The PA captures the customer's biometric (fingerprint or iris) via the IPPB/Aadhaar device for eKYC. If eKYC fails (e.g., biometric mismatch), paper-based KYC is done with attested copies.\n(iii) The PA enters the customer's data into CBS, uploads the photo and KYC documents, and generates a unique account number.\n(iv) The customer pays the initial deposit (Rs 500 minimum). Cash is accepted up to Rs 50,000; above that, cheque or NEFT is mandatory (PMLA rule).\n(v) The PA prints the passbook with the account number, customer name, photograph, and the first transaction. The passbook is the customer's primary record.\n(vi) The PA registers the nomination (Form 1 for single nominee, Form 2 for multiple nominees with shares).\n(vii) For CBS-enabled offices, an ATM-cum-debit card (RuPay) request is generated and the card is delivered in 7-10 days.\n(viii) The account is now active and operational.\n\nCheque facility. Available on request. The customer must maintain a higher minimum balance (Rs 500). Cheque books are issued free of cost.\n\nATM card. RuPay ATM-cum-debit card, usable at all bank ATMs (interoperable via NFS network) and for online transactions. Annual fee Rs 100 + GST (currently waived in many cases).\n\nInternet/Mobile banking. Available on request. Customer can view balance, transfer funds via NEFT/IMPS, and open RD/TD online.\n\nNomination. Strongly recommended. Nomination can be in favour of one or more persons. The nominee gets the balance on the death of the depositor without legal formalities. Nomination can be changed anytime.\n\nTransfer of account. A POSB account can be transferred free of cost to any CBS-enabled post office in India. The customer submits a transfer request at his home office; the account is moved to the new office in CBS within 7 working days.\n\nTax. Interest is taxable as 'Income from Other Sources'. No TDS is deducted by the post office. The depositor must declare it in his ITR. Up to Rs 10,000 per year is exempt under Section 80TTA (Rs 50,000 for senior citizens under Section 80TTB from FY 2018-19).\n\nClosure. The account can be closed at any time by submitting the closure form with the passbook. The balance is paid in cash up to Rs 20,000; above that, by cheque/NEFT.\n\nDeath of depositor. The nominee claims the balance by submitting Form B with the death certificate. If no nomination, legal heirs claim via succession certificate.",
        importantRules: [
            {
                ruleNumber: "POSB Manual, Rule 1",
                ruleText: "A single adult, a joint account of up to three adults, or a guardian on behalf of a minor may open a POSB account.",
                plainExplanation: "Account types: single, joint (up to 3), guardian-for-minor. NRI is not eligible.",
                source: "POSB Manual (Department of Posts), Rule 1"
            },
            {
                ruleNumber: "POSB Manual, Rule 4",
                ruleText: "The minimum balance for a POSB account is Rs 500.",
                plainExplanation: "Maintain Rs 500 between the 10th and last day of every month, or the account goes silent. After 3 years of inactivity, it goes dormant and is closed.",
                source: "POSB Manual, Rule 4"
            },
            {
                ruleNumber: "POSB Manual, Rule 7",
                ruleText: "Interest is calculated on the minimum balance between the 10th and last day of each month and credited annually.",
                plainExplanation: "The '10th-last day' rule is the most important fact for PO SB. Deposits after the 10th do not earn interest for that month; withdrawals before the last day lose interest.",
                source: "POSB Manual, Rule 7"
            },
            {
                ruleNumber: "POSB Manual, Rule 12",
                ruleText: "KYC documents: Aadhaar, PAN (or Form 60), photographs, and address proof are mandatory.",
                plainExplanation: "Standard KYC. Without these, the account cannot be opened. Biometric eKYC via Aadhaar is the default method.",
                source: "POSB Manual, Rule 12"
            },
            {
                ruleNumber: "PMLA Rule (cash deposit)",
                ruleText: "Cash deposits above Rs 50,000 in a single day require PAN; total cash deposits in a year are capped at Rs 10 lakh per PMLA reporting.",
                plainExplanation: "Above Rs 50,000 cash in a single deposit, PAN is mandatory. This is a PMLA rule, not a POSB-specific rule.",
                source: "Prevention of Money Laundering Act (PMLA), 2002"
            }
        ],
        examFocus: [
            "Eligibility: single adult, joint (up to 3), guardian-for-minor, minor 10+ in own name; NRI NOT eligible",
            "Minimum balance Rs 500; dormant after 3 years inactivity",
            "Interest 4% p.a., on minimum balance 10th-31st of each month, credited annually",
            "80TTA exemption: Rs 10,000 (Rs 50,000 for senior citizens under 80TTB)",
            "KYC documents: Aadhaar, PAN/Form 60, photos, address proof",
            "Nomination: Form 1 (single), Form 2 (multiple); can be changed anytime",
            "Cash deposit limit: Rs 50,000 per day requires PAN",
            "Transfer: free, to any CBS-enabled PO; account moves within 7 days"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "Interest on a POSB account is calculated on:",
                answer: "The minimum balance between the 10th and the last day of each month",
                explanation: "The '10th-31st rule' is unique to POSB. Deposits after the 10th do not earn interest for that month; withdrawals before the 31st reduce interest. Interest is credited annually at financial year end."
            },
            {
                year: 2023,
                examCode: "MTS",
                question: "What is the maximum tax-free interest on a POSB account for an individual under Section 80TTA?",
                answer: "Rs 10,000 per year",
                explanation: "Under Section 80TTA, interest up to Rs 10,000 per year from a savings account (POSB or bank) is exempt for individuals and HUFs. Senior citizens get Rs 50,000 under Section 80TTB."
            },
            {
                year: 2022,
                examCode: "POSTMAN_MG",
                question: "A POSB account can be transferred to any CBS-enabled post office in India. The transfer fee is:",
                answer: "Free of cost",
                explanation: "POSB transfers are free within the CBS network. The customer submits a request at the home office; the account is moved to the new office within 7 working days."
            }
        ],
        memoryTricks: [
            "POSB minimum: '5-5-4' — Rs 500 min, 4% rate, 5 zones of KYC docs (Aadhaar/PAN/Photos/Address/Deposit).",
            "Interest rule: '10th-31st, the rest is wasted'. Deposit by 10th, don't withdraw before 31st.",
            "Joint max: 3 adults. Minor age: 10 years in own name.",
            "Tax: '10K for general, 50K for senior' (80TTA vs 80TTB).",
            "Always link to SB — RD/TD/MIS/SCSS/NSC/KVP/PPF/SSY all need a live SB account first."
        ],
        oneMinuteRevision: "POSB account: open with Rs 500, get 4% p.a. interest on min balance 10th-31st, credited annually. Tax-free up to Rs 10,000 (80TTA) / Rs 50,000 (80TTB). Eligibility: single/joint (max 3)/guardian-for-minor/minor 10+ own name; NRI not eligible. KYC: Aadhaar + PAN/Form 60 + photos + address. Nomination: Form 1/2. Free transfer to any CBS PO. ATM-cum-debit (RuPay), cheque book, internet banking available. Closure: anytime; >Rs 20,000 paid by cheque. Dormant after 3 years inactivity."
    },
    // ==========================================================================
    // CHAPTER 12 — Savings Bank: Operations & Closure
    // ==========================================================================
    {
        id: "ch-12-sb-operations-closure",
        examCode: "MTS",
        paper: "Paper I",
        subject: "POSB Manual",
        syllabusTopic: "Savings Bank - Operations & Closure",
        chapterNumber: 12,
        beginnerExplanation: "Once a POSB account is open, the customer does three main things over its lifetime: deposit money, withdraw money, and (eventually) close the account. Deposits can be cash, cheque, NEFT, or IPPB transfer. Withdrawals are by withdrawal slip (SB-7), cheque, or ATM card. Every transaction is printed in the passbook. If the account becomes dormant (3 years of inactivity), it must be reactivated with fresh KYC. Closure happens when the customer requests it (with the passbook and KYC), or on the death of the depositor (claimed by the nominee).",
        whyThisTopicExists: "An active savings account needs rules for daily operation — when can you deposit, how much can you withdraw in cash, what records are kept, who can withdraw on the depositor's behalf. Without these rules, fraud and disputes are inevitable. The POSB Manual prescribes: (i) cash deposit and withdrawal limits (PMLA-compliant), (ii) passbook updation procedure, (iii) dormant account reactivation procedure, (iv) death-claim procedure with nomination, and (v) closure procedure with proper accounting. These rules protect both the depositor and the Department.",
        realPostalExample: "Mr. Khan, a senior citizen, has a POSB account at Mumbai GPO with Rs 2.5 lakh balance. He visits the office to withdraw Rs 50,000 for his granddaughter's school admission. He fills a withdrawal slip (Form SB-7), signs it, and presents it with his passbook. The PA verifies his signature against the signature card in CBS, debits the account, hands over Rs 50,000 in cash, and updates the passbook with the entry. The transaction is complete in 5 minutes. Later, when Mr. Khan passes away, his nominee (his son) submits Form B with the death certificate and gets the Rs 2.5 lakh balance transferred to his own SB account.",
        visualWorkflow: [
            "Customer visits counter with passbook and withdrawal slip / deposit slip",
            "PA verifies signature against CBS signature card",
            "For deposits: cash/cheque/NEFT received, account credited, passbook updated",
            "For withdrawals: account debited, cash/cheque issued, passbook updated",
            "Cash transactions above Rs 50,000 require PAN; above Rs 20,000 paid by cheque",
            "Passbook printed with running balance and transaction history",
            "If no transaction for 3 financial years: account marked dormant",
            "Reactivation requires fresh KYC + deposit; closure requires passbook + Form"
        ],
        detailedExplanation: "Operations on a POSB account are governed by the POSB Manual and CBS operating procedures. The key operations are: deposit, withdrawal, passbook updation, transfer, dormancy/reactivation, and closure.\n\nDeposits. Cash, cheque, NEFT, IMPS, and IPPB transfers are all accepted. Cash deposits above Rs 50,000 in a single day require PAN. Total cash deposits in a year above Rs 10 lakh are reported to FIU-IND under PMLA. The customer fills a deposit slip (Form SB-3), hands over the cash/cheque to the PA, who credits the account and updates the passbook.\n\nWithdrawals. The customer fills a withdrawal slip (Form SB-7) for cash withdrawals up to Rs 20,000, or writes a cheque for larger amounts. The PA verifies the signature against the CBS signature card, debits the account, and hands over cash (up to Rs 20,000) or issues a cheque / NEFT (above Rs 20,000). ATM withdrawals are allowed up to Rs 25,000 per day (subject to card limits).\n\nPassbook updation. The passbook is the customer's primary record. It is updated on every visit by being inserted into the passbook printer. The passbook shows: account number, customer name, photo, all transactions (date, narration, debit, credit, balance), and interest credits. CBS-enabled offices can update the passbook at any post office (not just the home office).\n\nMinimum balance and dormancy. If the balance falls below Rs 500 between the 10th and last day of any month, the account is 'silent' but still operational. If there is no customer-induced transaction for 3 full financial years, the account becomes 'dormant'. A dormant account cannot be operated (no withdrawal, no ATM) until it is reactivated. Reactivation requires: (a) fresh KYC (Aadhaar + PAN + photo), (b) a deposit of at least Rs 500, and (c) submission of a reactivation form.\n\nTransfer. A POSB account can be transferred free of cost to any CBS-enabled post office in India. The customer submits a transfer request at the home office; CBS moves the account to the new office within 7 working days. The passbook is re-issued at the new office. Joint accounts require the consent of all holders.\n\nNomination. Nomination can be filed at account opening or any time later. Form 1 is used for a single nominee; Form 2 for multiple nominees (with shares specified). Nomination can be changed or cancelled using the same forms. The nominee is the legal claimant on the depositor's death — no succession certificate needed.\n\nClosure. The depositor can close the account at any time by submitting the closure form along with the passbook and KYC documents. The balance is paid in cash (up to Rs 20,000) or by cheque/NEFT (above Rs 20,000). A closure fee may apply (currently nil for ordinary SB; some special accounts have a fee). The passbook is retained by the office and the account is closed in CBS.\n\nDeath of depositor. The nominee claims the balance by submitting Form B (Nominee Claim) along with the death certificate and KYC. The amount is paid to the nominee within 30 days. If there is no nomination, the legal heirs must produce a succession certificate or an indemnity bond (with surety) — a longer process. For balances up to Rs 5 lakh (currently), the legal heirs can claim via indemnity without succession certificate.\n\nJoint account on death. For joint accounts operated as 'either or survivor', the survivor can continue to operate the account on production of the death certificate. For 'jointly' operated accounts, the account is frozen until the legal heir is determined.\n\nMinor's account. When a minor account holder turns 18, the account must be converted to a regular adult account. The customer submits a fresh KYC and a new signature. Until conversion, the guardian continues to operate.\n\nLost passbook. If the passbook is lost, the customer reports it to the home office, pays a fee (currently Rs 50 + GST), and a duplicate passbook is issued with the transaction history reprinted.\n\nStanding instructions. Customers can give standing instructions for periodic transfers (e.g., monthly RD installment from SB). The bank executes these automatically on the due date.",
        importantRules: [
            {
                ruleNumber: "POSB Manual, Rule 17",
                ruleText: "Withdrawals are made by withdrawal slip (SB-7) or cheque, against the available balance.",
                plainExplanation: "Cash up to Rs 20,000 by withdrawal slip; above Rs 20,000 by cheque. Signature must match CBS record.",
                source: "POSB Manual, Rule 17"
            },
            {
                ruleNumber: "POSB Manual, Rule 22",
                ruleText: "An account with no customer-induced transaction for 3 financial years becomes dormant.",
                plainExplanation: "Dormancy = 3 FY inactivity. Reactivation needs fresh KYC + Rs 500 deposit. Until then, no withdrawals.",
                source: "POSB Manual, Rule 22"
            },
            {
                ruleNumber: "POSB Manual, Rule 30",
                ruleText: "On the death of the depositor, the nominee claims the balance by Form B with death certificate.",
                plainExplanation: "Nomination is the cleanest way to claim. No succession certificate needed; payment within 30 days.",
                source: "POSB Manual, Rule 30"
            },
            {
                ruleNumber: "POSB Manual, Rule 35",
                ruleText: "A POSB account can be transferred free of cost to any CBS-enabled post office.",
                plainExplanation: "Free transfer to any of the 1.55 lakh CBS post offices. Submit request at home office; account moves in 7 days.",
                source: "POSB Manual, Rule 35"
            },
            {
                ruleNumber: "PMLA Rule",
                ruleText: "Cash deposits above Rs 50,000 require PAN; cash withdrawals above Rs 20,000 paid by cheque.",
                plainExplanation: "PMLA rules apply to POSB like any bank. PAN mandatory for large cash transactions.",
                source: "Prevention of Money Laundering Act (PMLA), 2002"
            }
        ],
        examFocus: [
            "Cash withdrawal limit by slip: Rs 20,000; above by cheque",
            "Cash deposit above Rs 50,000 needs PAN; total Rs 10 lakh/year reported to FIU",
            "Dormancy: 3 financial years of inactivity; reactivation needs fresh KYC + Rs 500",
            "Nominee claim: Form B + death certificate, payment within 30 days",
            "Free transfer to any CBS post office within 7 days",
            "Minor at 18: convert to adult account with fresh KYC",
            "Lost passbook: report + Rs 50 fee + duplicate issued",
            "Joint account 'either or survivor' vs 'jointly' on death"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "A POSB account has had no customer-induced transaction for 3 financial years. What is its status?",
                answer: "Dormant",
                explanation: "Per POSB Manual Rule 22, 3 FY of inactivity makes the account dormant. No withdrawals allowed until reactivation with fresh KYC + Rs 500 deposit."
            },
            {
                year: 2023,
                examCode: "MTS",
                question: "The nominee of a deceased POSB depositor wants to claim the balance. He should submit:",
                answer: "Form B with the death certificate and KYC",
                explanation: "Form B is the nominee claim form. With death certificate and KYC, the office pays the balance within 30 days. No succession certificate needed if nomination is registered."
            },
            {
                year: 2022,
                examCode: "POSTMAN_MG",
                question: "The maximum cash withdrawal from a POSB account by withdrawal slip (SB-7) is:",
                answer: "Rs 20,000",
                explanation: "Above Rs 20,000, payment is by cheque or NEFT only. This is a PMLA-compliant rule applied uniformly across all CBS post offices."
            }
        ],
        memoryTricks: [
            "Withdrawal: '20K cash, 50K PAN, 10L report' — easy ladder of cash rules.",
            "Dormancy: '3 FY silent = dormant'. Reactivation: 'KYC + Rs 500'.",
            "Death claim: 'Form B + Death Certificate = 30 days payment'.",
            "Transfer: 'Free + 7 days + any CBS PO'.",
            "Minor at 18: 'KYC + new signature = adult account'."
        ],
        oneMinuteRevision: "POSB operations: deposits via cash/cheque/NEFT/IPPB; withdrawals via SB-7 (cash up to Rs 20,000) or cheque (above). PAN needed for cash deposit > Rs 50,000; FIU reporting at Rs 10L/year. Passbook updated at any CBS PO. Dormant after 3 FY inactivity; reactivate with KYC + Rs 500. Free transfer to any CBS PO in 7 days. Nomination: Form 1 (single) / Form 2 (multiple); claim by nominee via Form B + death certificate within 30 days. Minor converts to adult at 18 with fresh KYC. Lost passbook: Rs 50 fee for duplicate."
    },
    // ==========================================================================
    // CHAPTER 13 — Recurring Deposit (RD) Scheme
    // ==========================================================================
    {
        id: "ch-13-recurring-deposit-rd",
        examCode: "MTS",
        paper: "Paper I",
        subject: "POSB Manual",
        syllabusTopic: "Recurring Deposit Scheme",
        chapterNumber: 13,
        beginnerExplanation: "A Recurring Deposit (RD) is a 5-year savings plan where you deposit a fixed amount every month and get back a lump sum at maturity. It is the perfect scheme for someone who can save a small amount regularly but cannot invest a lump sum today. For example, deposit Rs 1,000 every month for 5 years at 6.8% interest (compounded quarterly) and you get about Rs 71,000 at maturity. The post office RD is more flexible than a bank RD: you can take a loan against it after 1 year, revive it after defaults, and transfer it free of cost.",
        whyThisTopicExists: "Most Indians earn monthly salaries but cannot save a lump sum at one go. A Fixed Deposit needs Rs 10,000 today; an RD lets you save Rs 1,000 a month and still earn FD-like returns. The post office RD was created in 1984 to give small savers — school teachers, shopkeepers, daily-wage workers — a disciplined savings instrument. The government sets the interest rate every quarter (currently 6.8%); interest is compounded quarterly, giving a slightly higher yield than the headline rate. The 'default fee' system (Rs 1 per Rs 100 per month of default) keeps depositors disciplined without being punitive.",
        realPostalExample: "Anita, a school teacher earning Rs 25,000 a month, opens an RD with Rs 2,000 monthly installment. She sets up a standing instruction from her POSB account so the Rs 2,000 is auto-debited every month. After 5 years (60 months), she deposits a total of Rs 1,20,000. At 6.8% compounded quarterly, her maturity amount is about Rs 1,42,500 — Rs 22,500 in interest. She uses this for her son's college admission. If she had missed 3 installments, she could have revived the RD by paying the defaulted installments + Rs 6 default fee within 2 months.",
        visualWorkflow: [
            "Customer opens RD with POSB account + KYC + minimum Rs 100/month",
            "RD linked to SB account; monthly installment auto-debited on due date",
            "Interest compounded quarterly at the rate notified by Ministry of Finance",
            "Default fee Rs 1 per Rs 100 per month of default (if installment missed)",
            "After 3 defaults: account discontinued; can be revived within 2 months",
            "Loan available after 1 year: up to 50% of deposit, interest = RD rate + 2%",
            "On maturity (5 years): principal + interest auto-credited to SB account",
            "Premature closure allowed after 3 years (penalty: SB rate for entire period)"
        ],
        detailedExplanation: "The Post Office Recurring Deposit (RD) is a 5-year small savings scheme governed by the Government Savings Promotion Act 1873 and the RD Rules 2019. It is operated through the POSB network on the CBS platform.\n\nEligibility. Single adult, joint account (up to 3 adults), guardian on behalf of a minor, minor above 10 years in own name. NRI not eligible.\n\nMinimum and maximum. Minimum monthly installment: Rs 100, in multiples of Rs 10. No upper limit — you can deposit Rs 1 lakh per month if you wish.\n\nTenure. Fixed at 5 years (60 months). Cannot be extended; on maturity, open a new RD if you wish to continue.\n\nInterest. Currently 6.8% per annum (Q1 FY27), compounded quarterly. The rate is notified by the Ministry of Finance every quarter based on the formula linked to government bond yields. Interest is calculated monthly (on the running balance) but compounded quarterly.\n\nDefault fee. If a monthly installment is not paid by the due date (which is the date of opening in each subsequent month), a default fee of Rs 1 per Rs 100 per month of default is charged. So for an RD of Rs 1,000/month, missing one installment adds Rs 10 in default fee. After 3 defaults, the account becomes 'discontinued' — no further interest accrues until revival.\n\nRevival. A discontinued RD can be revived within 2 months of the 4th default by paying all pending installments + default fees. After 2 months, the account cannot be revived; it is treated as a 'discontinued account' and paid out at SB rate (4%) for the entire period (a major loss to the depositor).\n\nLoan against RD. After 1 year of opening, the depositor can take a loan of up to 50% of the deposits made so far. Loan interest = RD rate + 2% (currently 8.8%). The loan must be repaid before the RD matures. If not repaid, the loan amount + interest is deducted from the maturity value.\n\nPremature closure. Allowed only after 3 years from opening. Penalty: interest is paid at the SB rate (4%) for the ENTIRE period, not the RD rate. This is a significant loss — close only in emergencies.\n\nMaturity. On maturity (60 months), the principal + interest is auto-credited to the linked POSB account. No need to submit a closure form. The depositor can use the maturity amount for any purpose.\n\nDeath before maturity. The nominee gets the deposits + interest up to the date of death at the RD rate (not SB rate). The account is closed; no further installments.\n\nTransfer. RD can be transferred free of cost to any CBS-enabled post office.\n\nTax. Interest is fully taxable as 'Income from Other Sources'. No TDS deducted by the post office; the depositor must declare in ITR. No 80C deduction for RD (unlike 5-year TD).\n\nComparison with bank RD. Post office RD has three advantages: (i) sovereign guarantee (vs bank's DICGC cover up to Rs 5 lakh), (ii) loan facility, (iii) revival facility after default. Bank RD usually has no revival — once defaulted, the RD is closed. Disadvantage: post office RD is only 5-year tenure; banks offer 1-10 year RDs.\n\nHow maturity is calculated. For an RD of Rs 100/month at 6.8% compounded quarterly:\nMaturity value = 100 x ((1+i)^n - 1) / (1 - (1+i)^(-1/3)), where i = quarterly rate, n = number of quarters. For Rs 100/month for 60 months at 6.8%, the maturity value is about Rs 7,094. For Rs 1,000/month, multiply by 10 = Rs 70,940.\n\nRecurring Deposit Account (RDA) facility. Some CBS post offices allow online RD opening via IndiaPost mobile app or IPPB. The customer must have an active POSB account. The monthly installment is auto-debited on the chosen date.",
        importantRules: [
            {
                ruleNumber: "RD Rules 2019, Rule 3",
                ruleText: "An RD account can be opened by a single adult, jointly by up to 3 adults, or by a guardian for a minor.",
                plainExplanation: "Same eligibility as POSB. Minor 10+ can open in own name. NRI not eligible.",
                source: "Government Savings Promotion Act, RD Rules 2019"
            },
            {
                ruleNumber: "RD Rules 2019, Rule 5",
                ruleText: "The minimum monthly installment is Rs 100, in multiples of Rs 10. There is no maximum.",
                plainExplanation: "Start with just Rs 100/month. Go up to any amount. Choose the installment based on what you can comfortably save.",
                source: "RD Rules 2019, Rule 5"
            },
            {
                ruleNumber: "RD Rules 2019, Rule 7",
                ruleText: "Default fee of Re 1 per Rs 100 per month of default is charged for late installments.",
                plainExplanation: "1% per month of default — same as 12% per annum. After 3 defaults, account becomes discontinued.",
                source: "RD Rules 2019, Rule 7"
            },
            {
                ruleNumber: "RD Rules 2019, Rule 9",
                ruleText: "After 1 year, a loan of up to 50% of deposits may be taken; interest is RD rate + 2%.",
                plainExplanation: "Loan facility is a unique advantage of post office RD. Useful for emergencies without breaking the RD.",
                source: "RD Rules 2019, Rule 9"
            },
            {
                ruleNumber: "RD Rules 2019, Rule 11",
                ruleText: "Premature closure is allowed after 3 years; interest paid at SB rate for the entire period.",
                plainExplanation: "Premature closure = big loss. Only do it if absolutely necessary. You lose 6.8% and get only 4%.",
                source: "RD Rules 2019, Rule 11"
            }
        ],
        examFocus: [
            "Minimum Rs 100/month, multiples of Rs 10, no maximum",
            "Tenure: 5 years (60 months) fixed, cannot be extended",
            "Interest: 6.8% (Q1 FY27), compounded quarterly",
            "Default fee: Re 1 per Rs 100 per month of default; 3 defaults = discontinued",
            "Revival: within 2 months of 4th default, by paying all dues + fees",
            "Loan: after 1 year, up to 50% of deposits, interest = RD + 2%",
            "Premature closure: only after 3 years; SB rate for entire period",
            "Tax: fully taxable, no TDS, no 80C"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "What is the default fee for missing a monthly installment in a post office RD?",
                answer: "Re 1 per Rs 100 per month of default",
                explanation: "Per RD Rules 2019 Rule 7, default fee is 1% per month on the installment amount. For a Rs 1,000 monthly RD, missing one month attracts Rs 10 default fee."
            },
            {
                year: 2023,
                examCode: "MTS",
                question: "A depositor has missed 4 monthly installments of his RD. The account can be revived by:",
                answer: "Paying all pending installments + default fees within 2 months of the 4th default",
                explanation: "After 3 defaults the RD becomes discontinued. Revival is possible within 2 months of the 4th default by paying all dues. Beyond that, the account pays out at SB rate."
            },
            {
                year: 2022,
                examCode: "POSTMAN_MG",
                question: "The maximum loan available against a post office RD is:",
                answer: "50% of the deposits made so far, after 1 year of opening",
                explanation: "Loan facility kicks in after 1 year. Up to 50% of deposits. Interest = RD rate + 2%. Must repay before RD matures."
            }
        ],
        memoryTricks: [
            "RD = '100-5-6.8-3' — Rs 100 min, 5 years, 6.8% rate, 3 defaults = dead.",
            "Default fee = '1% per month' (Re 1 per Rs 100).",
            "Loan = '1 year + 50% + 2% extra'.",
            "Premature closure = '3 years + SB rate' (lose 2.8%).",
            "Quarterly compounding means effective yield > headline rate."
        ],
        oneMinuteRevision: "Post office RD: Rs 100/month min, 5-year tenure, 6.8% p.a. (compounded quarterly). Default fee Re 1/Rs 100/month; 3 defaults = discontinued; revive within 2 months. Loan up to 50% of deposits after 1 year at RD+2%. Premature closure after 3 years at SB rate. No 80C, fully taxable, no TDS. Sovereign guaranteed. Free transfer to any CBS PO. Maturity auto-credited to linked SB. On death, nominee gets deposits + interest at RD rate up to death."
    },
    // ==========================================================================
    // CHAPTER 14 — Time Deposit (TD) Scheme
    // ==========================================================================
    {
        id: "ch-14-time-deposit-td",
        examCode: "MTS",
        paper: "Paper I",
        subject: "POSB Manual",
        syllabusTopic: "Time Deposit Scheme",
        chapterNumber: 14,
        beginnerExplanation: "A Time Deposit (TD) is the post office version of a Fixed Deposit. You invest a lump sum for a fixed period — 1, 2, 3, or 5 years — and earn interest at a rate notified by the government. The interest is compounded quarterly, which gives a slightly higher yield than bank FDs (which compound annually). The 5-year TD qualifies for Section 80C tax deduction (up to Rs 1.5 lakh per year). You can choose to receive interest annually (credited to your SB account) or compounded and paid on maturity.",
        whyThisTopicExists: "A bank FD is fine for the urban salaried class, but in rural India, where banks are sparse and trust is low, the post office TD serves as the safe Fixed Deposit alternative. It was created in 1984 alongside RD. The 5-year TD's 80C eligibility makes it attractive to taxpayers — they get a deduction AND a sovereign-guaranteed return. Quarterly compounding (vs banks' annual) is a small but real advantage. The TD also allows premature closure after 6 months, which most bank FDs do not.",
        realPostalExample: "Mr. Iyer, a retired government employee, receives Rs 5 lakh as retirement benefits. He wants to invest it safely with regular income. He opens three TDs at the Trivandrum GPO: Rs 2 lakh for 5 years (at 7.6%, qualifies for 80C of Rs 1.5 lakh), Rs 2 lakh for 1 year (at 7.0%), and Rs 1 lakh for 3 years (at 7.1%). The 5-year TD interest of Rs 15,200/year is credited annually to his SB account — a steady income. The 1-year TD matures next year, giving him liquidity. The 3-year TD sits in the middle. This 'TD ladder' gives him safety, income, and tax benefit all in one.",
        visualWorkflow: [
            "Customer brings lump sum (min Rs 1,000) and KYC to counter",
            "Chooses tenure: 1, 2, 3, or 5 years (only 5-year gets 80C)",
            "Chooses interest payout: annual to SB or compounded on maturity",
            "PA enters TD in CBS, prints TD certificate, debits SB account",
            "Interest calculated quarterly; paid annually to SB or compounded",
            "On maturity: principal + interest auto-credited to SB",
            "Premature closure allowed after 6 months at SB rate",
            "On death: nominee gets principal + interest at contracted rate up to death"
        ],
        detailedExplanation: "The Post Office Time Deposit (TD) is governed by the Government Savings Promotion Act 1873 and the TD Rules 2019. Four tenures are available: 1, 2, 3, and 5 years.\n\nEligibility. Single adult, joint (up to 3 adults), guardian for minor, minor above 10 in own name. NRI not eligible.\n\nMinimum and maximum. Minimum Rs 1,000, in multiples of Rs 100. No upper limit.\n\nTenure. 1, 2, 3, or 5 years (your choice at opening). The TD cannot be extended; on maturity, open a new TD if you wish to continue.\n\nInterest rates (Q1 FY27). 1-year TD: 7.0%; 2-year TD: 7.1%; 3-year TD: 7.1%; 5-year TD: 7.6%. Rates are notified quarterly by the Ministry of Finance.\n\nCompounding. Quarterly. This gives an effective annual yield slightly higher than the headline rate. For example, 7.0% compounded quarterly = 7.19% effective annual yield.\n\nInterest payout. Two options:\n(i) Annual payout — interest is calculated quarterly but credited annually to the linked SB account. This gives the depositor a yearly income.\n(ii) Compounded payout — interest is reinvested (compounded) and paid on maturity along with the principal. This maximizes the maturity amount.\nThe option is chosen at opening and cannot be changed mid-tenure.\n\n80C tax benefit. ONLY the 5-year TD qualifies for Section 80C deduction (up to Rs 1.5 lakh per year, principal amount). The 1, 2, 3-year TDs do NOT qualify. So if you want tax benefit, choose the 5-year TD specifically.\n\nTax on interest. Interest is fully taxable. TDS of 10% is deducted if the interest exceeds Rs 40,000 per year (Rs 50,000 for senior citizens). 80C deduction applies only to the 5-year TD principal.\n\nPremature closure. Allowed only after 6 months from opening. Penalty: interest is paid at the SB rate (4%) for the ENTIRE period of deposit, not the TD rate. So if you break a 5-year TD after 2 years, you get back your principal + 4% interest for 2 years (instead of 7.6%). This is a significant loss — break only in emergencies.\n\nMaturity. On maturity, principal + interest is auto-credited to the linked POSB account. The depositor can open a new TD with the maturity amount.\n\nDeath before maturity. The nominee gets the principal + interest at the contracted rate (NOT SB rate) up to the date of death. The TD is closed; no further interest accrues.\n\nTransfer. TD can be transferred free of cost to any CBS-enabled post office.\n\nLoan against TD. NOT available for post office TD (unlike RD). If you need liquidity, you have to break the TD.\n\nComparison with bank FD.\n(i) Post office TD compounds quarterly; bank FD compounds annually — post office gives slightly higher yield.\n(ii) 5-year post office TD qualifies for 80C; bank tax-saver FD also qualifies for 80C, but only 5-year tenure.\n(iii) Post office TD is sovereign-guaranteed; bank FD is insured by DICGC up to Rs 5 lakh per depositor per bank.\n(iv) Post office TD allows premature closure after 6 months; many bank FDs allow after 7 days with penalty.\n(v) Post office TD interest is paid annually or on maturity; bank FDs offer monthly, quarterly, annual, or cumulative options.\n\nHow interest is calculated. For a Rs 1,00,000 deposit at 7.0% for 1 year, compounded quarterly:\nMaturity = Principal x (1 + r/400)^(4 x t) = 1,00,000 x (1.0175)^4 = Rs 1,07,186.\nInterest = Rs 7,186.\n\nTD certificate. A paper certificate is issued at opening, showing the depositor name, account number, principal, tenure, rate, and maturity date. The certificate is the customer's record — preserve it. In CBS, the TD is also visible in the passbook.\n\nRenewal. On maturity, the depositor can renew the TD for another tenure at the then-prevailing rate. If the depositor does nothing, the maturity amount is credited to SB and earns SB rate (4%) thereafter.",
        importantRules: [
            {
                ruleNumber: "TD Rules 2019, Rule 3",
                ruleText: "A TD account can be opened for a tenure of 1, 2, 3, or 5 years.",
                plainExplanation: "Four tenure options. Choose based on your liquidity need and tax planning.",
                source: "Government Savings Promotion Act, TD Rules 2019"
            },
            {
                ruleNumber: "TD Rules 2019, Rule 5",
                ruleText: "The minimum deposit is Rs 1,000 in multiples of Rs 100. There is no maximum.",
                plainExplanation: "Start with Rs 1,000. No upper limit. Same eligibility as POSB.",
                source: "TD Rules 2019, Rule 5"
            },
            {
                ruleNumber: "TD Rules 2019, Rule 8",
                ruleText: "Only the 5-year TD qualifies for deduction under Section 80C of the Income Tax Act.",
                plainExplanation: "80C deduction up to Rs 1.5 lakh per year — but ONLY for 5-year TD. 1, 2, 3-year TDs do not qualify.",
                source: "TD Rules 2019, Rule 8 read with Income Tax Section 80C"
            },
            {
                ruleNumber: "TD Rules 2019, Rule 10",
                ruleText: "Premature closure is permitted after 6 months; interest payable at SB rate for the entire period.",
                plainExplanation: "Break TD only in real emergencies. You lose the entire TD rate advantage (7% becomes 4%).",
                source: "TD Rules 2019, Rule 10"
            },
            {
                ruleNumber: "TD Rules 2019, Rule 12",
                ruleText: "Interest is compounded quarterly; payout may be annual to SB or on maturity.",
                plainExplanation: "Quarterly compounding = slightly higher yield than headline rate. Annual payout = income; maturity payout = growth.",
                source: "TD Rules 2019, Rule 12"
            }
        ],
        examFocus: [
            "Four tenures: 1, 2, 3, 5 years",
            "Minimum Rs 1,000; multiples of Rs 100; no maximum",
            "Interest rates (Q1 FY27): 7.0% / 7.1% / 7.1% / 7.6%",
            "Quarterly compounding (vs bank FD annual)",
            "Only 5-year TD qualifies for 80C (up to Rs 1.5 lakh)",
            "Interest taxable; TDS 10% if interest > Rs 40K (Rs 50K senior)",
            "Premature closure after 6 months at SB rate (lose 3%+)",
            "No loan against TD (unlike RD)",
            "Death: nominee gets principal + interest at contracted rate up to death"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "Which of the following post office Time Deposit tenures qualifies for Section 80C deduction?",
                answer: "Only the 5-year TD",
                explanation: "Per TD Rules 2019 Rule 8, only the 5-year TD qualifies for 80C (up to Rs 1.5 lakh per year). 1, 2, 3-year TDs do not qualify."
            },
            {
                year: 2023,
                examCode: "MTS",
                question: "Interest on a post office TD is compounded:",
                answer: "Quarterly",
                explanation: "Unlike most bank FDs (annual compounding), post office TD compounds quarterly. This gives an effective annual yield slightly higher than the headline rate."
            },
            {
                year: 2022,
                examCode: "POSTMAN_MG",
                question: "A depositor breaks his 5-year TD after 2 years. What interest will he receive?",
                answer: "SB rate (4%) for the entire 2-year period",
                explanation: "Per TD Rules 2019 Rule 10, premature closure after 6 months pays SB rate for the entire period. The depositor loses the 7.6% TD rate."
            }
        ],
        memoryTricks: [
            "TD = '4 tenures, only 5yr gets 80C'.",
            "Rates: '7-7.1-7.1-7.6' for 1, 2, 3, 5 years (Q1 FY27).",
            "Compounding: 'Quarterly = better than bank annual'.",
            "Premature closure: '6 months + SB rate'. Don't break!",
            "5-year TD + 80C = 'Tax-Saver TD'."
        ],
        oneMinuteRevision: "Post office TD: 1/2/3/5-year tenure, min Rs 1,000, no max. Rates Q1 FY27: 7.0/7.1/7.1/7.6%. Compounded quarterly. Only 5-year TD qualifies for 80C (Rs 1.5 lakh/yr). Interest fully taxable, TDS 10% if >Rs 40K (Rs 50K senior). Payout: annual to SB or compounded on maturity. Premature closure after 6 months at SB rate (loss). No loan facility. On death, nominee gets principal + interest at contracted rate. Sovereign guaranteed. Free transfer to any CBS PO."
    },
    // ==========================================================================
    // CHAPTER 15 — Monthly Income Scheme (MIS)
    // ==========================================================================
    {
        id: "ch-15-monthly-income-scheme-mis",
        examCode: "MTS",
        paper: "Paper I",
        subject: "POSB Manual",
        syllabusTopic: "Monthly Income Scheme (MIS)",
        chapterNumber: 15,
        beginnerExplanation: "The Monthly Income Scheme (MIS) is designed for people who have a lump sum to invest and want a steady monthly income from it. You deposit once (e.g., Rs 9 lakh), and the post office pays you a fixed interest amount every month for 5 years. At the end of 5 years, you get your Rs 9 lakh back. So you earn regular income WITHOUT touching your capital. This makes MIS ideal for retirees, pensioners, and anyone living off savings. The interest is credited automatically to your linked SB account on the same date every month.",
        whyThisTopicExists: "Before MIS existed (introduced in 1984), retirees had two choices: keep money in SB at 4% (low) or in FD (interest paid at maturity, no monthly income). Neither gave a steady monthly cash flow. MIS filled the gap: pay interest monthly, return principal at maturity. The product was an instant hit with pensioners. Today, even with mutual fund Monthly Income Plans and senior citizen savings schemes, MIS remains the most predictable monthly income option because (a) it is sovereign-guaranteed, (b) the rate is fixed for 5 years (no market risk), and (c) the principal is returned in full at maturity.",
        realPostalExample: "Mrs. Lakshmi, a 62-year-old widow, has Rs 9 lakh from her husband's PF. She wants a steady monthly income for daily expenses. She deposits Rs 9 lakh in a single-name MIS at the post office. At 7.5% (Q1 FY27), the monthly interest is Rs 9,00,000 x 7.5% / 12 = Rs 5,625 per month. Every month, on the 5th (her chosen date), Rs 5,625 is credited to her SB account. She withdraws it for groceries, medicines, and utilities. After 5 years, she gets her Rs 9 lakh back — and can choose to reinvest in a new MIS. Total interest earned over 5 years: Rs 3,37,500.",
        visualWorkflow: [
            "Customer brings lump sum (Rs 1,000 to Rs 9 lakh single / Rs 15 lakh joint) and KYC",
            "Chooses MIS tenure (5 years, fixed)",
            "PA enters MIS in CBS, debits SB for lump sum, issues receipt",
            "Monthly interest = principal x rate / 12, credited to SB on the same date each month",
            "Customer can withdraw interest from SB at any time (ATM, cheque, cash)",
            "Premature closure allowed after 1 year (2% penalty 1-3yr, 1% penalty 3-5yr)",
            "On maturity (5 years): principal auto-returned to SB, no claim needed",
            "On death: principal + interest up to death date paid to nominee at contracted rate"
        ],
        detailedExplanation: "The Post Office Monthly Income Scheme (MIS) is governed by the Government Savings Promotion Act 1873 and the MIS Rules 2019. It is the only small savings scheme designed specifically for monthly income.\n\nEligibility. Single adult, joint account (up to 3 adults), guardian for minor (only after minor turns 10). NRI not eligible.\n\nMinimum and maximum investment. Minimum: Rs 1,000 (multiples of Rs 1,000). Maximum: Rs 9 lakh for a single account; Rs 15 lakh for a joint account. This cap is per depositor — a person can have only Rs 9 lakh in his name across all his single MIS accounts (including those where he is a joint holder, counted proportionally).\n\nTenure. Fixed at 5 years. Cannot be extended; on maturity, open a new MIS if you wish to continue.\n\nInterest rate. Currently 7.5% per annum (Q1 FY27). The rate is fixed at the time of opening and remains so for the full 5 years — even if the government changes the rate later, your MIS rate is locked.\n\nInterest payout. Monthly. Calculated as: principal x rate / 12. Credited to the linked SB account on the same date every month (the date of deposit). The depositor can withdraw this interest from SB via ATM, cheque, or cash withdrawal.\n\nNo compounding. MIS interest is NOT reinvested — it is paid out every month. So there is no 'compounding effect'. If you want compounding, choose TD instead.\n\nMaturity. On maturity (5 years), the principal is auto-returned to the linked SB account. No claim form is needed. The depositor can open a new MIS with the same amount if he wishes to continue earning monthly income.\n\nPremature closure. Allowed after 1 year from opening, with deductions:\n(i) Between 1-3 years: deduction of 2% from the deposit (so you get back 98%).\n(ii) Between 3-5 years: deduction of 1% from the deposit (so you get back 99%).\nInterest is paid at the contracted rate up to the date of closure.\n\nDeath before maturity. The nominee gets the principal + interest at the contracted rate up to the date of death. The MIS is closed; no further monthly interest accrues.\n\nTransfer. MIS can be transferred free of cost to any CBS-enabled post office.\n\nTax. Interest is fully taxable as 'Income from Other Sources'. No TDS deducted by the post office; the depositor must declare in ITR. No 80C deduction for MIS.\n\nComparison with SCSS. Both give regular income to seniors, but:\n(i) SCSS is only for 60+; MIS is for any adult.\n(ii) SCSS rate (8.2%) is higher than MIS (7.5%).\n(iii) SCSS pays quarterly; MIS pays monthly.\n(iv) SCSS max Rs 30 lakh; MIS max Rs 9 lakh (single) / Rs 15 lakh (joint).\n(v) SCSS gives 80C deduction; MIS does not.\nSenior citizens should prefer SCSS first; use MIS for additional capital.\n\nComparison with bank FD monthly income. Bank FDs offer 'monthly income' option where interest is credited monthly to SB. But bank FD rates (currently 6.5-7%) are slightly lower, and bank FDs are insured only up to Rs 5 lakh (DICGC). MIS is sovereign-guaranteed for the full amount.\n\nJoint account operation. For a joint MIS, the monthly interest is paid to the SB account linked to the first holder. All joint holders are co-owners; on the death of one, the survivor(s) continue.\n\nHow to maximize. Use MIS in conjunction with SCSS and POMIS to ladder income. For example, a retiree with Rs 30 lakh can put Rs 9 lakh in MIS (monthly income), Rs 15 lakh in SCSS (quarterly income + 80C), and Rs 6 lakh in TD (annual income + 80C for 5-year TD). This gives diversified income across months and quarters.\n\nMIS calculation. For Rs 9 lakh at 7.5%:\nMonthly interest = 9,00,000 x 0.075 / 12 = Rs 5,625\nAnnual interest = Rs 67,500\n5-year total interest = Rs 3,37,500\nPrincipal returned at maturity = Rs 9,00,000\nTotal payout over 5 years = Rs 12,37,500",
        importantRules: [
            {
                ruleNumber: "MIS Rules 2019, Rule 3",
                ruleText: "An MIS account may be opened by a single adult or jointly by up to 3 adults.",
                plainExplanation: "Single or joint (max 3). Guardian for minor 10+. NRI not eligible.",
                source: "Government Savings Promotion Act, MIS Rules 2019"
            },
            {
                ruleNumber: "MIS Rules 2019, Rule 5",
                ruleText: "Minimum investment Rs 1,000; maximum Rs 9 lakh (single) or Rs 15 lakh (joint).",
                plainExplanation: "Per-depositor cap. A person's share across all MIS (single + joint) cannot exceed Rs 9 lakh.",
                source: "MIS Rules 2019, Rule 5"
            },
            {
                ruleNumber: "MIS Rules 2019, Rule 7",
                ruleText: "Interest at the notified rate is payable monthly to the linked SB account.",
                plainExplanation: "Monthly payout, not compounded. Credited on the same date every month (date of deposit).",
                source: "MIS Rules 2019, Rule 7"
            },
            {
                ruleNumber: "MIS Rules 2019, Rule 9",
                ruleText: "Premature closure is allowed after 1 year with deductions: 2% (1-3 years), 1% (3-5 years).",
                plainExplanation: "Don't break before 1 year — not allowed. Between 1-3 years, lose 2%. Between 3-5 years, lose 1%. After 5 years, no penalty (maturity).",
                source: "MIS Rules 2019, Rule 9"
            },
            {
                ruleNumber: "MIS Rules 2019, Rule 11",
                ruleText: "On maturity, the principal is auto-returned to the linked SB account; no claim needed.",
                plainExplanation: "MIS is the only scheme with auto-return of principal. No need to visit the office for maturity proceeds.",
                source: "MIS Rules 2019, Rule 11"
            }
        ],
        examFocus: [
            "Min Rs 1,000; Max Rs 9 lakh single / Rs 15 lakh joint",
            "Tenure: 5 years, fixed",
            "Rate: 7.5% (Q1 FY27), locked at opening for full tenure",
            "Monthly interest payout to SB (not compounded)",
            "Premature closure: after 1 yr only; 2% deduction 1-3 yr, 1% deduction 3-5 yr",
            "Maturity: principal auto-returned to SB",
            "No 80C, fully taxable, no TDS",
            "Comparison: MIS (any adult, monthly) vs SCSS (60+, quarterly, higher rate)"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "What is the maximum investment in a single-name MIS account?",
                answer: "Rs 9 lakh",
                explanation: "Per MIS Rules 2019 Rule 5, single account max is Rs 9 lakh. Joint account (up to 3 adults) max is Rs 15 lakh. The cap is per depositor, not per account."
            },
            {
                year: 2023,
                examCode: "MTS",
                question: "An MIS depositor wants to close the account after 2 years. The deduction will be:",
                answer: "2% of the deposit (so he gets back 98%)",
                explanation: "Per MIS Rules 2019 Rule 9, premature closure between 1-3 years attracts 2% deduction. Between 3-5 years, 1%. Before 1 year, no closure allowed."
            },
            {
                year: 2022,
                examCode: "POSTMAN_MG",
                question: "The monthly interest under MIS is:",
                answer: "Credited to the linked SB account on the same date every month",
                explanation: "MIS pays monthly interest to SB. The depositor can withdraw from SB via ATM/cheque/cash. No cash payment of interest at MIS counter."
            }
        ],
        memoryTricks: [
            "MIS = '9-15-5-7.5' — Rs 9L single / Rs 15L joint / 5 years / 7.5% rate.",
            "Premature closure: '1-3 = 2%, 3-5 = 1%' (the percentages decrease as you hold longer).",
            "Maturity is auto — no claim form needed. Principal just lands in SB.",
            "MIS = monthly income; SCSS = quarterly income; TD = annual/maturity.",
            "Not for compounding — for income. Choose TD if you want growth."
        ],
        oneMinuteRevision: "MIS: lump sum investment (Rs 1,000 to Rs 9 lakh single / Rs 15 lakh joint), 5-year tenure, 7.5% p.a. fixed, monthly interest to SB. No compounding. Premature closure after 1 year: 2% penalty (1-3yr), 1% penalty (3-5yr). Maturity: principal auto-returned to SB. No 80C, fully taxable, no TDS. Ideal for retirees wanting predictable monthly income. Compare with SCSS (60+, 8.2%, quarterly, 80C, Rs 30L max)."
    },
    // ==========================================================================
    // CHAPTER 16 — Senior Citizen Savings Scheme (SCSS)
    // ==========================================================================
    {
        id: "ch-16-senior-citizen-scss",
        examCode: "MTS",
        paper: "Paper I",
        subject: "POSB Manual",
        syllabusTopic: "Senior Citizen Savings Scheme (SCSS)",
        chapterNumber: 16,
        beginnerExplanation: "SCSS is a special savings scheme for senior citizens (60+ years). You invest a lump sum (up to Rs 30 lakh), get a high interest rate (8.2% Q1 FY27, paid quarterly), and the principal is returned after 5 years (extendable by 3 more). The investment also qualifies for 80C deduction (up to Rs 1.5 lakh). SCSS is the highest-rate small savings scheme — designed specifically to give seniors a comfortable, predictable income in their retirement years.",
        whyThisTopicExists: "Retirees face a specific problem: they have a lump sum (PF, gratuity, retirement benefits) but no monthly salary. They need an investment that (a) gives regular income, (b) is safe (no market risk), (c) gives a higher rate than ordinary FDs (because they cannot work to make up losses), and (d) has tax benefits. SCSS was launched in 2004 to meet all four needs. The 8.2% rate is the highest among all small savings schemes. Quarterly payout matches pension rhythm. The 80C deduction softens the tax burden. SCSS is the government's flagship retirement-income product.",
        realPostalExample: "Mr. Subramaniam, 65, has just retired from a private company with Rs 25 lakh in PF and gratuity. He deposits the entire Rs 25 lakh in SCSS at the post office. At 8.2%, his quarterly interest is Rs 25,00,000 x 8.2% / 4 = Rs 51,250 per quarter — about Rs 17,083 per month equivalent. The interest is credited to his SB account every quarter. He also claims Rs 1.5 lakh deduction under 80C in the year of investment, saving about Rs 46,800 in tax (at 30% slab). After 5 years, he gets his Rs 25 lakh back and can either extend by 3 years or reinvest in a new SCSS.",
        visualWorkflow: [
            "Senior citizen (60+) or retiree 55-60 (within 1 month of retirement) brings lump sum + KYC",
            "Invests up to Rs 30 lakh (cannot exceed retirement benefit amount)",
            "PA enters SCSS in CBS, debits SB, issues SCSS passbook / certificate",
            "Interest at 8.2% (Q1 FY27) credited quarterly to SB on 1st of Apr/Jul/Oct/Jan",
            "80C deduction up to Rs 1.5 lakh in year of investment",
            "Tenure: 5 years, extendable for 3 more years (within 1 year of maturity)",
            "Premature closure: 1.5% penalty in year 1, 1% penalty after year 1",
            "On maturity: principal auto-returned to SB",
            "On death: principal + interest paid to nominee; account closed"
        ],
        detailedExplanation: "The Senior Citizen Savings Scheme (SCSS) is governed by the SCSS Rules 2019 notified under the Government Savings Promotion Act 1873. It is the highest-yielding small savings scheme and is exclusively for senior citizens.\n\nEligibility. Three categories:\n(i) Any senior citizen aged 60 years or above.\n(ii) A person who has retired on superannuation or under VRS, aged 55-60, can open within 1 month of retirement (subject to investment ≤ retirement benefit).\n(iii) Retired defence personnel aged 50-60, can open within 1 month of retirement.\nNRI and HUF not eligible.\n\nMinimum and maximum. Minimum Rs 1,000 (multiples of Rs 1,000). Maximum Rs 30 lakh (raised from Rs 15 lakh in Budget 2023). The investment cannot exceed the retirement benefit amount for the 55-60 category.\n\nTenure. 5 years, extendable for 3 more years (within 1 year of maturity). The extension is at the rate prevailing at the time of extension, paid quarterly.\n\nInterest rate. Currently 8.2% per annum (Q1 FY27). The rate is fixed at the time of opening and remains so for the full 5-year tenure. Quarterly payout.\n\nInterest payout. Credited to the linked SB account on the 1st of April, July, October, and January. For example, an Rs 30 lakh deposit earns Rs 30,00,000 x 8.2% / 4 = Rs 6,15,000 per quarter — Rs 2,46,000 per year.\n\nTax. (i) Investment up to Rs 1.5 lakh per year qualifies for 80C deduction in the year of investment.\n(ii) Interest is fully taxable as 'Income from Other Sources'.\n(iii) TDS of 10% is deducted if interest exceeds Rs 50,000 per year (senior citizen threshold; Rs 1,00,000 for super senior 80+). To avoid TDS, submit Form 15H if total income is below taxable limit.\n\nPremature closure. Allowed any time after opening, with penalties:\n(i) Within 1 year: no interest paid; if any interest has been paid, it is recovered from principal.\n(ii) After 1 year but before 2 years: 1.5% of deposit deducted.\n(iii) After 2 years: 1% of deposit deducted.\nSo premature closure is possible but expensive in the first 2 years.\n\nMaturity. On maturity (5 years), the principal is auto-returned to the linked SB account. The depositor can extend by 3 years by submitting Form B within 1 year of maturity. During extension, the prevailing rate applies (not the original rate).\n\nDeath before maturity. The account is closed; the principal + accrued interest is paid to the nominee or legal heirs. The interest is paid at the contracted rate up to the date of death. There is no penalty on closure due to death.\n\nMultiple accounts. A senior citizen can open multiple SCSS accounts (at the same or different post offices), but the total investment across all accounts must not exceed Rs 30 lakh.\n\nJoint account. SCSS can be opened jointly with a spouse. The first holder must be the senior citizen; the spouse's age does not matter. The entire investment is deemed to belong to the first holder for tax purposes.\n\nTransfer. SCSS can be transferred free of cost from one post office to another (within the same bank/post office category). Joint accounts require both holders' consent.\n\nLoan against SCSS. Not available.\n\nComparison with MIS. SCSS beats MIS on every metric for seniors:\n(i) Higher rate (8.2% vs 7.5%).\n(ii) Higher cap (Rs 30 lakh vs Rs 9 lakh).\n(iii) 80C deduction (MIS has none).\n(iv) Quarterly payout (regular for pensioners).\n(v) Extendable tenure.\nSeniors should prefer SCSS first; use MIS for amounts above Rs 30 lakh.\n\nComparison with bank FD. SCSS rate (8.2%) is generally higher than bank FDs (7-7.5% for seniors). SCSS is sovereign-guaranteed; bank FD is DICGC-insured only up to Rs 5 lakh. SCSS has 80C; FD does not (except 5-year tax-saver FD).",
        importantRules: [
            {
                ruleNumber: "SCSS Rules 2019, Rule 3",
                ruleText: "An SCSS account can be opened by a senior citizen (60+), or a retiree aged 55-60 within 1 month of retirement.",
                plainExplanation: "Three categories: 60+, 55-60 retiree (within 1 month), 50-60 defence retiree (within 1 month). NRI/HUF not eligible.",
                source: "Government Savings Promotion Act, SCSS Rules 2019"
            },
            {
                ruleNumber: "SCSS Rules 2019, Rule 5",
                ruleText: "Minimum investment Rs 1,000; maximum Rs 30 lakh.",
                plainExplanation: "Rs 30 lakh cap (raised in Budget 2023 from Rs 15 lakh). Applies across all SCSS accounts of a person.",
                source: "SCSS Rules 2019, Rule 5"
            },
            {
                ruleNumber: "SCSS Rules 2019, Rule 7",
                ruleText: "Interest at the notified rate is payable quarterly on 1st April/July/October/January.",
                plainExplanation: "Quarterly payout to SB. Rate locked at opening for 5 years. Currently 8.2% (Q1 FY27).",
                source: "SCSS Rules 2019, Rule 7"
            },
            {
                ruleNumber: "SCSS Rules 2019, Rule 8",
                ruleText: "Investment up to Rs 1.5 lakh in a year qualifies for 80C deduction.",
                plainExplanation: "Tax benefit only in the YEAR of investment (not on interest). Interest is taxable; TDS 10% if > Rs 50K/year.",
                source: "SCSS Rules 2019, Rule 8 read with Income Tax Section 80C"
            },
            {
                ruleNumber: "SCSS Rules 2019, Rule 12",
                ruleText: "Premature closure attracts 1.5% penalty (year 1), 1% penalty (after year 1).",
                plainExplanation: "Don't close in year 1 unless absolutely necessary. After 2 years, only 1% penalty — manageable.",
                source: "SCSS Rules 2019, Rule 12"
            }
        ],
        examFocus: [
            "Eligibility: 60+ (or 55-60 retiree / 50-60 defence retiree within 1 month)",
            "Min Rs 1,000; Max Rs 30 lakh (across all SCSS accounts)",
            "Tenure: 5 years + 3-year extension (within 1 year of maturity)",
            "Rate: 8.2% (Q1 FY27), highest among small savings",
            "Quarterly payout on 1st Apr/Jul/Oct/Jan",
            "80C deduction up to Rs 1.5 lakh in year of investment",
            "TDS 10% if interest > Rs 50K/year (Form 15H to avoid)",
            "Premature closure: 1.5% penalty year 1, 1% after year 1",
            "Joint account: first holder must be senior; spouse age irrelevant",
            "Compare with MIS: higher rate, higher cap, 80C, quarterly"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "What is the maximum investment under SCSS as per the 2023 budget revision?",
                answer: "Rs 30 lakh (raised from Rs 15 lakh)",
                explanation: "Budget 2023 doubled the SCSS cap from Rs 15 lakh to Rs 30 lakh. The cap is per depositor across all SCSS accounts."
            },
            {
                year: 2023,
                examCode: "MTS",
                question: "An SCSS depositor closes the account after 18 months. What is the penalty?",
                answer: "1.5% of the deposit deducted",
                explanation: "Per SCSS Rules 2019 Rule 12, premature closure in year 1 attracts 1.5% penalty. After 2 years, it reduces to 1%."
            },
            {
                year: 2022,
                examCode: "POSTMAN_MG",
                question: "Interest under SCSS is paid:",
                answer: "Quarterly to the linked SB account on 1st April/July/October/January",
                explanation: "Quarterly payout matches pension rhythm. Rate is locked at opening for 5 years."
            }
        ],
        memoryTricks: [
            "SCSS = '60+30L-5Y-8.2%-Q' (60+, Rs 30 lakh max, 5 years, 8.2%, quarterly).",
            "Three eligibility routes: '60+', '55-60 retiree (1 month)', '50-60 defence (1 month)'.",
            "Premature closure: 'Yr 1 = 1.5%, Yr 2+ = 1%'.",
            "Tax: '80C on invest, TDS on interest (>50K)'.",
            "SCSS > MIS for seniors: 'higher rate, higher cap, 80C, quarterly'."
        ],
        oneMinuteRevision: "SCSS: for seniors 60+ (and 55-60 retirees within 1 month). Min Rs 1,000; Max Rs 30 lakh. Tenure 5 years + 3-year extension. Rate 8.2% (Q1 FY27, highest small savings rate). Quarterly payout on 1st Apr/Jul/Oct/Jan to SB. 80C deduction up to Rs 1.5 lakh in year of investment. TDS 10% if interest > Rs 50K (Form 15H to avoid). Premature closure: 1.5% penalty year 1, 1% after year 1. Joint account: first holder must be senior. Compare: SCSS beats MIS on every metric for seniors."
    },
    // ==========================================================================
    // CHAPTER 17 — National Savings Certificate (NSC)
    // ==========================================================================
    {
        id: "ch-17-national-savings-certificate-nsc",
        examCode: "MTS",
        paper: "Paper I",
        subject: "POSB Manual",
        syllabusTopic: "National Savings Certificate (NSC)",
        chapterNumber: 17,
        beginnerExplanation: "An NSC is a 5-year savings certificate that compounds your investment at 7.7% (Q1 FY27) and pays the maturity amount after 5 years. The unique feature of NSC is that BOTH the initial investment AND the reinvested interest qualify for 80C deduction — giving you tax savings every year for the first 4 years. NSC is ideal for salaried taxpayers who want a safe, guaranteed return with annual tax benefits. The investment is sovereign-guaranteed and the certificate can be pledged as collateral for loans.",
        whyThisTopicExists: "NSC was introduced in 1988 (replacing the earlier 6-year and 10-year NSC versions) as a tax-saving, guaranteed-return product. The genius of NSC is the 'rolling 80C' benefit: in year 1, you get 80C on the principal; in years 2-4, the reinvested interest also gets 80C. So a Rs 1.5 lakh NSC effectively gives Rs 1.5 lakh 80C in year 1, plus smaller 80C amounts in years 2-4 (the accrued interest). This makes NSC the most tax-efficient 80C instrument among the small savings schemes. NSC is also 'pledgeable' — accepted as collateral by banks for education and personal loans.",
        realPostalExample: "Mr. Sharma, a salaried employee in the 30% tax slab, invests Rs 1.5 lakh in NSC in April 2025. His 80C deduction for FY 2025-26 is Rs 1.5 lakh — saving him Rs 46,800 in tax. The NSC compounds at 7.7% annually. At the end of year 1, accrued interest is Rs 11,550 — this also gets 80C in FY 2026-27 (alongside any new NSC he buys). The same happens in years 2, 3, and 4. In year 5, the interest is paid out (not reinvested), so no 80C in year 5. At maturity (5 years), he gets Rs 1.5 lakh x (1.077)^5 = Rs 2,17,000 — Rs 67,000 in interest, all earned with annual tax savings.",
        visualWorkflow: [
            "Customer brings lump sum (min Rs 1,000, no max) + KYC to counter",
            "Invests any amount in multiples of Rs 100",
            "PA enters NSC in CBS, debits SB, issues NSC certificate",
            "Interest at 7.7% (Q1 FY27) compounded annually; reinvested automatically",
            "Year 1: 80C on principal; Years 2-4: 80C on reinvested interest; Year 5: no 80C",
            "Certificate can be pledged as collateral for loans",
            "On maturity (5 years): maturity amount auto-credited to SB",
            "Premature closure only on death, court order, or seizure",
            "On death: nominee gets maturity amount; account closed"
        ],
        detailedExplanation: "The National Savings Certificate (NSC) is governed by the NSC Rules 2019 (currently the NSC VIII Issue, 5-year). It is one of the most popular 80C instruments because of the unique rolling 80C benefit.\n\nEligibility. Single adult, joint (up to 3 adults), guardian for minor, minor above 10 in own name. NRI not eligible. HUF not eligible.\n\nMinimum and maximum. Minimum Rs 1,000 (multiples of Rs 100). No upper limit — but 80C deduction is capped at Rs 1.5 lakh per year overall.\n\nTenure. Fixed at 5 years. Cannot be extended; on maturity, open a new NSC if you wish to continue.\n\nInterest rate. Currently 7.7% per annum (Q1 FY27), compounded annually. The rate is fixed at the time of opening and remains so for the full 5-year tenure.\n\nCompounding. Annual. Interest is reinvested (added to principal) every year — so year 2 interest is calculated on (principal + year 1 interest). This is the 'compounding effect'.\n\n80C tax benefit — the unique rolling feature. This is what makes NSC special:\n(i) Year 1: The investment amount (up to Rs 1.5 lakh) qualifies for 80C in the year of investment.\n(ii) Years 2, 3, 4: The interest reinvested in each of these years is treated as a 'fresh investment' and qualifies for 80C (within the overall Rs 1.5 lakh cap). So if year 1 interest is Rs 11,550 (on Rs 1.5 lakh at 7.7%), this Rs 11,550 also gets 80C in year 2 — alongside any new NSC bought in year 2.\n(iii) Year 5: The final year's interest is paid out (not reinvested), so it is taxable and does NOT get 80C.\nThis 'rolling 80C' is unique to NSC.\n\nTax on interest. Year 1-4 interest is deemed reinvested and gets 80C (so effectively tax-free in those years, but it must be declared as income and claimed as 80C deduction). Year 5 interest is taxable as 'Income from Other Sources'. No TDS deducted by the post office; the depositor must declare in ITR.\n\nMaturity. On maturity (5 years), the maturity amount (principal + compounded interest) is auto-credited to the linked SB account. The depositor can open a new NSC with the maturity amount.\n\nPremature closure. Generally NOT allowed. Exceptions: (i) death of the depositor; (ii) on a court order; (iii) on seizure by a statutory authority. In all other cases, the NSC must run its full 5-year tenure.\n\nPledge and transfer. NSC can be pledged as collateral for loans from banks, cooperative societies, and the post office itself. The pledge is registered at the issuing post office. NSC can also be transferred from one person to another on death, with proper documentation (no transfer during lifetime except to a nominee).\n\nLost certificate. If the NSC certificate is lost, the depositor can apply for a duplicate by filing Form NC-71 with the issuing office. The office verifies and issues a duplicate.\n\nJoint account. NSC can be held jointly; the first holder is treated as the owner for tax purposes. On the death of the first holder, the second holder becomes the owner.\n\nHow maturity is calculated. For Rs 1,000 at 7.7% compounded annually for 5 years:\nMaturity = 1,000 x (1.077)^5 = 1,000 x 1.4473 = Rs 1,447.30\nFor Rs 1.5 lakh: 1,50,000 x 1.4473 = Rs 2,17,095.\n\nComparison with 5-year TD. Both qualify for 80C. Differences:\n(i) NSC compounds annually; TD compounds quarterly — TD has slightly higher effective yield.\n(ii) NSC has 'rolling 80C' on reinvested interest; TD does not.\n(iii) NSC has no premature closure (except death); TD allows premature closure after 6 months at SB rate.\n(iv) NSC can be pledged; TD cannot.\nFor maximum tax efficiency, choose NSC. For liquidity, choose TD.\n\nComparison with ELSS. ELSS (Equity-Linked Savings Scheme) is a mutual fund that also qualifies for 80C. ELSS has market risk (returns can be 8-15% or even negative); NSC is sovereign-guaranteed at 7.7%. ELSS has the shortest lock-in (3 years); NSC is 5 years. NSC is better for risk-averse investors; ELSS is better for long-term wealth creation.",
        importantRules: [
            {
                ruleNumber: "NSC Rules 2019, Rule 3",
                ruleText: "An NSC can be purchased by a single adult, jointly by up to 3 adults, or by a guardian for a minor.",
                plainExplanation: "Single or joint. Minor 10+ can own. NRI and HUF not eligible.",
                source: "Government Savings Promotion Act, NSC (VIII Issue) Rules 2019"
            },
            {
                ruleNumber: "NSC Rules 2019, Rule 5",
                ruleText: "The minimum investment is Rs 1,000, in multiples of Rs 100. No maximum.",
                plainExplanation: "Start with Rs 1,000. 80C deduction is capped at Rs 1.5 lakh per year overall.",
                source: "NSC Rules 2019, Rule 5"
            },
            {
                ruleNumber: "NSC Rules 2019, Rule 7",
                ruleText: "Interest at the notified rate is compounded annually and reinvested; maturity amount paid after 5 years.",
                plainExplanation: "Currently 7.7%. Annual compounding. Interest auto-reinvested for 4 years; year 5 interest paid at maturity.",
                source: "NSC Rules 2019, Rule 7"
            },
            {
                ruleNumber: "NSC Rules 2019, Rule 8",
                ruleText: "The investment and the reinvested interest qualify for 80C deduction up to Rs 1.5 lakh per year.",
                plainExplanation: "This is the unique 'rolling 80C'. Years 1-4 interest also gets 80C (within overall cap). Year 5 interest does not.",
                source: "NSC Rules 2019, Rule 8 read with Income Tax Section 80C"
            },
            {
                ruleNumber: "NSC Rules 2019, Rule 11",
                ruleText: "Premature closure is not permitted except on death, court order, or statutory seizure.",
                plainExplanation: "NSC is a strict 5-year lock-in. Plan accordingly. Premature encashment only with legal documentation.",
                source: "NSC Rules 2019, Rule 11"
            }
        ],
        examFocus: [
            "Min Rs 1,000 (multiples of Rs 100); no maximum",
            "Tenure: 5 years fixed",
            "Rate: 7.7% (Q1 FY27), compounded annually",
            "Unique 'rolling 80C': principal + reinvested interest (years 1-4) get 80C",
            "Year 5 interest is taxable (no 80C, no TDS)",
            "Premature closure only on death/court/seizure",
            "Pledgeable as loan collateral",
            "Compare with 5-year TD: NSC has rolling 80C, TD has higher compounding"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "What is the unique tax feature of NSC compared to other 80C instruments?",
                answer: "The reinvested interest (years 1-4) also qualifies for 80C deduction",
                explanation: "NSC's 'rolling 80C' is unique. Year 1 deposit gets 80C, and the interest reinvested in years 2-4 also gets 80C. This makes NSC the most tax-efficient 80C among small savings."
            },
            {
                year: 2023,
                examCode: "MTS",
                question: "The interest on NSC is:",
                answer: "Compounded annually and reinvested for 4 years; year 5 interest paid at maturity",
                explanation: "Annual compounding. The interest of years 1-4 is reinvested (and gets 80C). Year 5 interest is paid at maturity and is taxable."
            },
            {
                year: 2022,
                examCode: "POSTMAN_MG",
                question: "Premature closure of NSC is allowed in which of the following cases?",
                answer: "Only on death of the depositor, court order, or statutory seizure",
                explanation: "NSC is a strict 5-year lock-in. No voluntary premature closure. Exceptions are limited to death, court order, or seizure by a statutory authority."
            }
        ],
        memoryTricks: [
            "NSC = '1000-5-7.7-Rolling 80C' (min Rs 1,000, 5 years, 7.7%, rolling 80C).",
            "Rolling 80C: 'Year 1 principal, Years 2-4 interest, Year 5 nothing'.",
            "Compounding = 'Annual' (vs TD quarterly).",
            "Premature closure: 'Death-Court-Seizure' only — 'DCS'.",
            "Pledgeable: 'NSC = Loan Collateral'."
        ],
        oneMinuteRevision: "NSC (VIII Issue): 5-year, 7.7% p.a. compounded annually. Min Rs 1,000, no max. Unique rolling 80C: year 1 principal + years 2-4 reinvested interest get 80C (within Rs 1.5 lakh cap). Year 5 interest taxable (no TDS). Premature closure only on death/court/seizure. Can be pledged as loan collateral. Maturity auto-credited to SB. Sovereign guaranteed. Free transfer to any CBS PO. Ideal for salaried taxpayers wanting guaranteed return + annual tax savings."
    },
    // ==========================================================================
    // CHAPTER 18 — Kisan Vikas Patra (KVP)
    // ==========================================================================
    {
        id: "ch-18-kisan-vikas-patra-kvp",
        examCode: "MTS",
        paper: "Paper I",
        subject: "POSB Manual",
        syllabusTopic: "Kisan Vikas Patra (KVP)",
        chapterNumber: 18,
        beginnerExplanation: "KVP is a savings certificate that doubles your money in a fixed period (currently 115 months at 7.5% Q1 FY27). The name 'Kisan Vikas Patra' (Farmer's Development Certificate) is misleading — anyone, not just farmers, can buy KVP. You invest a lump sum, the certificate compounds at 7.5%, and at the end of 115 months (9 years 7 months) you get back exactly double the amount. KVP has no 80C benefit and no tax deduction on interest; it is a pure 'money-doubling' instrument for those who want a guaranteed return without tax complications.",
        whyThisTopicExists: "KVP was originally launched in 1988 to encourage farmers to save. The certificate format (a physical paper certificate, now electronic in CBS) made it easy to buy, hold, and encash. The 'doubling' feature is appealing to people who like simple math — 'invest Rs 1 lakh, get Rs 2 lakh in 9 years 7 months'. The scheme was briefly discontinued in 2011 (due to concerns about black money laundering — anyone could buy KVP without KYC), and relaunched in 2014 with mandatory PAN/KYC. Today KVP serves conservative investors who want a guaranteed doubling without market risk or tax complications.",
        realPostalExample: "Mr. Gupta, a 50-year-old shopkeeper, wants to set aside Rs 5 lakh for his daughter's wedding in about 10 years. He buys a KVP for Rs 5 lakh at the post office. At 7.5%, his money will double in 115 months (9 years 7 months). So in November 2034 (he invested in April 2025), he will get Rs 10 lakh — perfect timing for the wedding in 2035. He does not claim any 80C deduction (KVP has none) but likes the simplicity: '5 in, 10 out, no calculations'.",
        visualWorkflow: [
            "Customer brings lump sum (min Rs 1,000, no max) + KYC (PAN mandatory) to counter",
            "Invests any amount in multiples of Rs 100",
            "PA enters KVP in CBS, debits SB, issues KVP certificate",
            "Interest at 7.5% (Q1 FY27) compounded annually",
            "Certificate 'doubles' in 115 months (currently)",
            "No 80C deduction, no TDS, interest fully taxable",
            "Premature closure allowed after 2 years and 6 months (with conditions)",
            "On maturity: maturity amount (2x principal) auto-credited to SB",
            "On death: nominee gets principal + interest up to death"
        ],
        detailedExplanation: "Kisan Vikas Patra (KVP) is governed by the KVP Rules 2019. Despite the name, it is open to all Indian citizens (not just farmers).\n\nEligibility. Single adult, joint (up to 3 adults), guardian for minor, minor above 10 in own name. NRI not eligible. HUF not eligible.\n\nMinimum and maximum. Minimum Rs 1,000 (multiples of Rs 100). No upper limit.\n\nTenure. The tenure is not fixed in years — it is fixed by the 'doubling period'. At the current 7.5% rate, the doubling period is 115 months (9 years 7 months). The Ministry of Finance notifies this period whenever it changes the rate.\n\nInterest rate. Currently 7.5% per annum (Q1 FY27), compounded annually. The rate is fixed at the time of opening and remains so for the full tenure.\n\nCompounding. Annual. Interest is reinvested every year (added to principal).\n\nMaturity. On maturity (115 months from opening), the maturity amount is exactly double the principal. For Rs 1 lakh invested, you get Rs 2 lakh. For Rs 5 lakh, you get Rs 10 lakh. The maturity amount is auto-credited to the linked SB account.\n\nTax. (i) NO 80C deduction for KVP investment.\n(ii) Interest is fully taxable as 'Income from Other Sources'.\n(iii) NO TDS is deducted by the post office; the depositor must declare the accrued interest every year in ITR.\n(iv) KVP was historically criticised as a 'black money' instrument because of no KYC. Since 2014, PAN is mandatory for any KVP investment above Rs 50,000.\n\nPremature closure. Allowed after 2 years and 6 months from the date of issue, on the following conditions:\n(i) On the death of the depositor (anytime).\n(ii) On forfeiture by a pledgee (e.g., a bank that has accepted KVP as loan collateral).\n(iii) On court order.\n(iv) On voluntary closure by the depositor after 2.5 years (but the interest rate is reduced — see below).\nIf closed prematurely after 2.5 years but before maturity, the interest is paid at the rate applicable to the period the KVP has run — generally a lower rate than the contracted 7.5%.\n\nPledge. KVP can be pledged as collateral for loans. The pledge is registered at the issuing post office. Commonly used for education loans and housing loans.\n\nTransfer. KVP can be transferred from one person to another only on death (to nominee) or by court order. Lifetime transfer is not allowed.\n\nLost certificate. If the KVP certificate is lost, the depositor can apply for a duplicate by filing Form NC-71 with the issuing office.\n\nJoint account. KVP can be held jointly; on the death of the first holder, the second holder becomes the owner.\n\nHow maturity is calculated. For Rs 1 lakh at 7.5% compounded annually:\nMaturity = 1,00,000 x (1.075)^9.583 (since 115 months = 9.583 years) ≈ Rs 2,00,000.\n(Exactly doubles by design — the doubling period is reverse-engineered from the interest rate.)\n\nComparison with NSC. NSC has 80C and 5-year tenure; KVP has no 80C and 9-year 7-month tenure. NSC is for tax-saving; KVP is for long-term money doubling.\n\nComparison with PPF. PPF has 80C, 7.1% rate, 15-year tenure, EEE tax status. KVP has no 80C, 7.5% rate, 9.6-year tenure, taxable interest. PPF is more tax-efficient; KVP has slightly higher rate but no tax break.\n\nWhy choose KVP? Despite no tax break, KVP appeals to:\n(i) Conservative investors who want a simple 'money doubles' guarantee.\n(ii) People in the 0% or 5% tax slab (where 80C is less valuable).\n(iii) People who already exhausted 80C through other investments.\n(iv) As collateral for loans (KVP is widely accepted by banks).\n\nWhy avoid KVP? (i) No 80C; (ii) Interest is fully taxable; (iii) Long lock-in (2.5 years minimum, 9.6 years full); (iv) Lower yield than SCSS or PPF for taxpayers.\n\nHistory. KVP was launched in 1988, discontinued in December 2011 (black money concerns), and relaunched in November 2014 with mandatory PAN/KYC for amounts above Rs 50,000.",
        importantRules: [
            {
                ruleNumber: "KVP Rules 2019, Rule 3",
                ruleText: "A KVP may be purchased by a single adult, jointly by up to 3 adults, or by a guardian for a minor.",
                plainExplanation: "Single or joint. Despite the name, NOT limited to farmers — open to all Indian adults. NRI/HUF not eligible.",
                source: "Government Savings Promotion Act, KVP Rules 2019"
            },
            {
                ruleNumber: "KVP Rules 2019, Rule 5",
                ruleText: "The minimum investment is Rs 1,000 in multiples of Rs 100. No maximum. PAN is mandatory for amounts above Rs 50,000.",
                plainExplanation: "Start with Rs 1,000. PAN mandatory for large investments (post-2014 KYC rule to prevent black money laundering).",
                source: "KVP Rules 2019, Rule 5"
            },
            {
                ruleNumber: "KVP Rules 2019, Rule 7",
                ruleText: "The certificate doubles in the notified period (currently 115 months at 7.5%).",
                plainExplanation: "Money doubles in 9 years 7 months. The 'doubling period' is reverse-engineered from the interest rate.",
                source: "KVP Rules 2019, Rule 7"
            },
            {
                ruleNumber: "KVP Rules 2019, Rule 8",
                ruleText: "Interest is compounded annually; no TDS deducted; interest is fully taxable.",
                plainExplanation: "No 80C, no TDS, but interest is taxable. Declare annually in ITR. KVP is NOT tax-efficient for high-bracket taxpayers.",
                source: "KVP Rules 2019, Rule 8"
            },
            {
                ruleNumber: "KVP Rules 2019, Rule 11",
                ruleText: "Premature closure is allowed after 2 years 6 months, on conditions specified.",
                plainExplanation: "Lock-in of 2.5 years. After that, can close voluntarily (but at a lower rate). On death/court order/seizure, can close any time.",
                source: "KVP Rules 2019, Rule 11"
            }
        ],
        examFocus: [
            "Eligibility: all adults (not just farmers); NRI/HUF not eligible",
            "Min Rs 1,000, multiples of Rs 100, no max; PAN mandatory for >Rs 50K",
            "Tenure: 115 months (9 years 7 months) — money doubles",
            "Rate: 7.5% (Q1 FY27), compounded annually",
            "No 80C, no TDS, interest fully taxable",
            "Premature closure after 2.5 years; on death/court any time",
            "Pledgeable as loan collateral",
            "History: discontinued 2011, relaunched 2014 with KYC"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "At the current 7.5% interest rate, an investment in KVP doubles in:",
                answer: "115 months (9 years 7 months)",
                explanation: "Per KVP Rules 2019 Rule 7, the doubling period is reverse-engineered from the interest rate. At 7.5% compounded annually, money doubles in 115 months."
            },
            {
                year: 2023,
                examCode: "MTS",
                question: "Which of the following is TRUE about KVP taxation?",
                answer: "No 80C deduction; no TDS; interest is fully taxable",
                explanation: "KVP is tax-inefficient: no 80C on investment, no TDS at source, but interest is fully taxable and must be declared in ITR every year."
            },
            {
                year: 2022,
                examCode: "POSTMAN_MG",
                question: "Premature closure of KVP is permitted after:",
                answer: "2 years and 6 months from the date of issue",
                explanation: "Per KVP Rules 2019 Rule 11, premature closure is allowed after 2.5 years. On death/court order/seizure, it can be closed any time."
            }
        ],
        memoryTricks: [
            "KVP = '115-7.5-Double' (115 months, 7.5%, money doubles).",
            "No 80C, no TDS, but 'taxable throughout' — not for taxpayers.",
            "Premature closure: '2.5 years' lock-in.",
            "PAN mandatory for >Rs 50,000 (post-2014 KYC).",
            "Despite 'Kisan' in the name — open to ALL citizens."
        ],
        oneMinuteRevision: "KVP: lump sum, doubles in 115 months at 7.5% (Q1 FY27). Min Rs 1,000, no max. PAN mandatory for >Rs 50K. No 80C, no TDS, interest fully taxable (declare in ITR). Compounded annually. Premature closure after 2.5 years (lower rate); on death/court any time. Pledgeable as loan collateral. Despite the name 'Kisan', open to all citizens. Relaunched 2014 with mandatory KYC. Best for non-taxpayers or those who exhausted 80C elsewhere."
    },
    // ==========================================================================
    // CHAPTER 19 — Sukanya Samriddhi Yojana (SSY)
    // ==========================================================================
    {
        id: "ch-19-sukanya-samriddhi-ssy",
        examCode: "MTS",
        paper: "Paper I",
        subject: "POSB Manual",
        syllabusTopic: "Sukanya Samriddhi Yojana (SSY)",
        chapterNumber: 19,
        beginnerExplanation: "SSY is a special savings scheme for a girl child under 10. A parent or guardian opens the account in the girl's name, deposits up to Rs 1.5 lakh every year for 15 years, and the money grows at 8.3% (Q1 FY27, the highest among small savings schemes) tax-free until the girl turns 21. The girl can withdraw up to 50% at age 18 for education, and the full amount (with interest) at age 21 for marriage or any purpose. SSY is the government's flagship 'Beti Bachao Beti Padhao' savings product — EEE tax status (Exempt investment, Exempt interest, Exempt maturity).",
        whyThisTopicExists: "SSY was launched on 22 January 2015 by Prime Minister Modi as part of the Beti Bachao Beti Padhao campaign. The aim was to ensure that every girl child in India has a dedicated savings corpus for her education and marriage, by the time she becomes an adult. The scheme is structured to (a) give the highest interest rate among all small savings schemes (currently 8.3%) to incentivise parents, (b) lock the money until the girl is 18 (with a partial withdrawal for education) so it is not frittered away, (c) provide EEE tax status (like PPF) so the corpus grows tax-free, and (d) accept deposits for 15 years but mature in 21 years — so the corpus compounds for 6 more years without fresh deposits. The scheme is a powerful tool for gender-equal wealth creation.",
        realPostalExample: "Mr. and Mrs. Reddy open an SSY account for their newborn daughter in 2025. They deposit Rs 1.5 lakh every year for 15 years (total Rs 22.5 lakh). At 8.3% compounded annually, the corpus grows to about Rs 65 lakh by year 15 (when their daughter is 15). They stop depositing, but the corpus keeps growing for 6 more years at 8.3%. When their daughter turns 21 in 2046, the maturity amount is about Rs 105 lakh — over Rs 1 crore, completely tax-free. At age 18 (2043), she can withdraw up to 50% (about Rs 32 lakh) for higher education if needed. This is one of the most powerful long-term savings instruments in India.",
        visualWorkflow: [
            "Parent/guardian opens SSY for a girl child under 10 with KYC + birth certificate",
            "Deposits Rs 250 to Rs 1.5 lakh per financial year for 15 years (mandatory)",
            "Interest at 8.3% (Q1 FY27) compounded annually; EEE tax status",
            "Girl turns 18: can withdraw up to 50% of balance for education/marriage",
            "Deposits stop after 15 years; corpus continues to earn interest for 6 more years",
            "Account matures when girl turns 21 (from account opening)",
            "Maturity amount (principal + interest) paid to the girl (account holder)",
            "On death of girl: account closed; balance paid to nominee/parent"
        ],
        detailedExplanation: "The Sukanya Samriddhi Yojana (SSY) is governed by the SSY Rules 2019 (originally 2015). It is the highest-yielding small savings scheme and is exclusively for girl children.\n\nEligibility. The account can be opened by a natural or legal guardian of a girl child who is under 10 years of age at the time of opening. The girl must be an Indian citizen. NRIs are not eligible (the girl must be resident Indian at the time of opening).\n\nNumber of accounts. A girl can have only one SSY account in her name. A family can open SSY accounts for a maximum of two girl children (three in case of a second-born twin or triplets). This is a strict limit.\n\nMinimum and maximum deposit. Minimum: Rs 250 per financial year (lowered from Rs 1,000 in 2018). Maximum: Rs 1.5 lakh per financial year (under 80C cap). Deposits can be made in one lump sum or in installments.\n\nDeposit period. The depositor (parent/guardian) must deposit at least the minimum every year for 15 financial years from the year of opening. After 15 years, no more deposits are required, but the account continues to earn interest for 6 more years (until the girl turns 21).\n\nTenure. The account matures 21 years from the date of opening — regardless of the girl's actual age at opening (as long as she was under 10 at opening). So if opened at birth, it matures at age 21; if opened at age 9, it matures at age 30 (but practically, the parent should open as early as possible).\n\nInterest rate. Currently 8.3% per annum (Q1 FY27), compounded annually. The rate is the HIGHEST among all small savings schemes. The government reviews and notifies the rate every quarter.\n\nTax. EEE status — Exempt investment, Exempt interest, Exempt maturity.\n(i) Investment up to Rs 1.5 lakh per year qualifies for 80C deduction.\n(ii) Interest earned every year is fully exempt from tax.\n(iii) Maturity amount (principal + interest) is fully exempt from tax.\nNo other small savings scheme (except PPF) has EEE status.\n\nPartial withdrawal at 18. When the girl turns 18, she can withdraw up to 50% of the balance at the end of the preceding financial year, for the purpose of higher education or marriage. The withdrawal is allowed only if the account has been operational for at least 5 years. Withdrawal can be in lump sum or in 5 equal annual installments.\n\nPremature closure. Generally not allowed. Exceptions:\n(i) On the death of the girl child.\n(ii) On compassionate grounds (e.g., severe illness of the account holder requiring life-saving treatment).\n(iii) On the girl turning 18 and intending to marry (subject to a 30-day notice).\nNormal closure is at maturity (age 21).\n\nMaturity. On maturity (21 years from opening), the entire balance (principal + interest) is paid to the girl (the account holder), not the parent. The account is closed. If the account is not closed and the girl does not claim, it continues to earn interest at the savings bank rate (4%) until closed.\n\nDeath of the girl. The account is closed; the balance (principal + interest up to the date of death) is paid to the nominee. If no nominee, to the parent/guardian.\n\nTransfer. SSY can be transferred free of cost from one post office to another (anywhere in India). The girl's residence may change (e.g., on marriage) — but the account continues until maturity.\n\nDocumentation at opening.\n- SSY Account Opening Form\n- Girl's birth certificate (mandatory)\n- Parent/guardian's KYC (Aadhaar, PAN, photo, address proof)\n- Initial deposit (Rs 250 minimum)\n- Nomination form (recommended)\n\nComparison with PPF. Both are EEE, both have 15-year horizon, both have 80C. Differences:\n(i) SSY rate (8.3%) is higher than PPF (7.1%).\n(ii) SSY is only for girls under 10; PPF is for all.\n(iii) SSY matures in 21 years; PPF in 15 years (extendable in 5-year blocks).\n(iv) SSY allows partial withdrawal at 18; PPF allows partial withdrawal from year 7.\n(v) SSY deposit period is 15 years; PPF deposit period is 15 years (extendable).\nFor a girl child, SSY is strictly better than PPF.\n\nComparison with mutual funds. Equity mutual funds can give 12-15% returns over 15-21 years, much higher than SSY's 8.3%. But mutual funds have market risk — the corpus can fall in a bad year. SSY is sovereign-guaranteed with fixed returns. Best strategy: have both — SSY for the guaranteed base, mutual funds for the upside.\n\nHow maturity is calculated. For Rs 1.5 lakh deposited every year for 15 years at 8.3% compounded annually:\n- Total deposits = Rs 22.5 lakh\n- Corpus at year 15 = Rs 22.5 lakh x future value factor ≈ Rs 65 lakh\n- Corpus at year 21 (6 more years of compounding, no deposits) = Rs 65 lakh x (1.083)^6 ≈ Rs 105 lakh\nTotal interest = Rs 105 lakh - Rs 22.5 lakh = Rs 82.5 lakh, all tax-free.\n\nThis is one of the most powerful tax-free compounding instruments in India — second only to PPF in tenure, but higher in rate.",
        importantRules: [
            {
                ruleNumber: "SSY Rules 2019, Rule 3",
                ruleText: "An SSY account may be opened by the guardian of a girl child who is under 10 years of age.",
                plainExplanation: "Open before the girl turns 10. Earlier the better — more years of compounding. NRI not eligible.",
                source: "Government Savings Promotion Act, SSY Rules 2019"
            },
            {
                ruleNumber: "SSY Rules 2019, Rule 4",
                ruleText: "A family can open SSY accounts for a maximum of two girl children.",
                plainExplanation: "Strict 2-girl limit (3 for triplets). One account per girl. Prevents misuse.",
                source: "SSY Rules 2019, Rule 4"
            },
            {
                ruleNumber: "SSY Rules 2019, Rule 5",
                ruleText: "Minimum annual deposit Rs 250; maximum Rs 1.5 lakh. Deposits for 15 financial years.",
                plainExplanation: "Deposit at least Rs 250 every year for 15 years. Up to Rs 1.5 lakh gets 80C. After 15 years, no more deposits required.",
                source: "SSY Rules 2019, Rule 5"
            },
            {
                ruleNumber: "SSY Rules 2019, Rule 7",
                ruleText: "Interest at the notified rate is compounded annually; both investment and interest are exempt under 80C and Section 10.",
                plainExplanation: "Currently 8.3% (Q1 FY27), highest among small savings. EEE tax status — fully tax-free.",
                source: "SSY Rules 2019, Rule 7"
            },
            {
                ruleNumber: "SSY Rules 2019, Rule 11",
                ruleText: "Partial withdrawal up to 50% is allowed when the girl turns 18, for education or marriage.",
                plainExplanation: "Withdraw 50% of preceding year-end balance at age 18. Lump sum or 5 annual installments. Account must be 5 years old.",
                source: "SSY Rules 2019, Rule 11"
            }
        ],
        examFocus: [
            "Eligibility: girl child under 10; max 2 girls per family (3 for triplets)",
            "Min Rs 250/year; Max Rs 1.5 lakh/year (under 80C)",
            "Deposit period: 15 years; Maturity: 21 years from opening",
            "Interest: 8.3% (Q1 FY27) — HIGHEST among small savings",
            "EEE tax status: 80C on investment, exempt interest, exempt maturity",
            "Partial withdrawal at 18: up to 50% for education/marriage",
            "Premature closure: only death, severe illness, or marriage at 18+",
            "Maturity amount paid to the girl (not parent)",
            "Compare with PPF: SSY higher rate, PPF for all ages"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "What is the maximum number of SSY accounts a family can open?",
                answer: "Two girl children (three in case of triplets from the second birth)",
                explanation: "Per SSY Rules 2019 Rule 4, the limit is two girls per family. Exception: if the second birth is of twins or triplets (girls), the limit extends to three."
            },
            {
                year: 2023,
                examCode: "MTS",
                question: "SSY account matures:",
                answer: "21 years from the date of opening",
                explanation: "Per SSY Rules 2019, deposits stop after 15 years but the account continues to earn interest until 21 years from opening. So if opened at birth, it matures at age 21."
            },
            {
                year: 2022,
                examCode: "POSTMAN_MG",
                question: "Which tax benefit applies to SSY?",
                answer: "EEE — Exempt investment (80C), Exempt interest, Exempt maturity",
                explanation: "SSY has EEE status like PPF. Investment gets 80C (up to Rs 1.5 lakh), interest is fully exempt, maturity amount is fully exempt. No other small savings scheme (except PPF) has EEE."
            }
        ],
        memoryTricks: [
            "SSY = '10-2-15-21-8.3-EEE' (under 10, max 2 girls, 15-yr deposits, 21-yr maturity, 8.3%, EEE).",
            "Highest rate among small savings — 8.3%.",
            "Maturity at 21 years (deposits stop at 15, corpus compounds for 6 more).",
            "Withdraw 50% at age 18 — for education or marriage.",
            "Maturity to GIRL, not parent. Empowerment built in."
        ],
        oneMinuteRevision: "SSY: open for girl child under 10. Max 2 girls per family (3 for triplets). Min Rs 250/year, Max Rs 1.5 lakh/year (80C). Deposit for 15 years; matures in 21 years at 8.3% (highest rate). EEE tax status. Partial withdrawal 50% at age 18 for education/marriage. Premature closure only on death/illness/marriage. Maturity amount paid to girl. Compare with PPF: SSY has higher rate, PPF for all ages. Best long-term tax-free savings for a girl child."
    },
    // ==========================================================================
    // CHAPTER 20 — Public Provident Fund (PPF)
    // ==========================================================================
    {
        id: "ch-20-public-provident-fund-ppf",
        examCode: "MTS",
        paper: "Paper I",
        subject: "POSB Manual",
        syllabusTopic: "Public Provident Fund (PPF)",
        chapterNumber: 20,
        beginnerExplanation: "PPF is a 15-year savings scheme that gives 7.1% interest (Q1 FY27) tax-free, with EEE status (Exempt investment, Exempt interest, Exempt maturity). Anyone — child, adult, senior — can open a PPF account with just Rs 500/year. You can deposit up to Rs 1.5 lakh per year (gets 80C deduction), and the entire corpus grows tax-free for 15 years. After 15 years, you can extend in 5-year blocks indefinitely. PPF also allows loans (years 3-6) and partial withdrawals (from year 7). It is the most popular long-term tax-saving instrument in India.",
        whyThisTopicExists: "PPF was introduced in 1968 by the National Savings Institute as a long-term savings-cum-tax-saving instrument for the unorganised sector (people without an EPF). The aim was to give every Indian a sovereign-guaranteed, tax-free retirement corpus. The 15-year lock-in forces discipline; the EEE status rewards it; the 7.1% rate beats inflation over the long term; the extension feature lets the corpus grow indefinitely. PPF has become the bedrock of middle-class savings — every salaried Indian has at least one PPF account. India Post, along with SBI and a few other banks, is the primary distributor.",
        realPostalExample: "Mrs. Patel, a 30-year-old salaried employee, opens a PPF account at the post office in 2025. She deposits Rs 1.5 lakh every year on 1st April (to maximise interest — interest is calculated on the minimum balance between 1st and 6th of each month). At 7.1%, her corpus grows to about Rs 40 lakh in 15 years (2040) — Rs 22.5 lakh principal + Rs 17.5 lakh interest, all tax-free. She can withdraw the full amount or extend in 5-year blocks. From year 7 (2032), she can also withdraw up to 50% of the balance for emergencies. In years 3-6 (2028-2031), she can take a loan against PPF at 2% above PPF rate (currently 9.1%).",
        visualWorkflow: [
            "Customer (any age, Indian citizen) opens PPF with Rs 500 + KYC",
            "Deposits Rs 500 to Rs 1.5 lakh per financial year (mandatory minimum Rs 500)",
            "Interest at 7.1% (Q1 FY27) compounded annually; EEE tax status",
            "Loan available in years 3-6: up to 25% of 2-years-prior balance",
            "Partial withdrawal allowed from year 7: up to 50% of preceding year-end balance",
            "Account matures in 15 years from opening",
            "On maturity: full withdrawal OR extend in 5-year blocks (with or without deposits)",
            "On death: balance paid to nominee; account closed"
        ],
        detailedExplanation: "The Public Provident Fund (PPF) is governed by the PPF Act 1968 and the PPF Rules 2019. It is the most popular long-term tax-saving instrument in India, distributed through India Post, SBI, and a few other authorised banks.\n\nEligibility. Any Indian citizen (resident) can open a PPF account — adult or minor (through guardian). Only ONE PPF account per person. NRI cannot open a new PPF account, but can continue an existing one until maturity (without extension). HUF cannot open.\n\nMinimum and maximum deposit. Minimum Rs 500 per financial year (mandatory — if you miss a year, the account is deactivated and a Rs 50 penalty applies to revive). Maximum Rs 1.5 lakh per financial year (under 80C cap). Deposits can be made in lump sum or in up to 12 installments.\n\nDeposit period. The depositor must deposit at least the minimum every year for 15 financial years from the year of opening. Missing a year deactivates the account; revival requires paying the missed deposits + Rs 50 penalty per missed year.\n\nTenure. 15 years from the end of the financial year in which the account was opened. So if opened on 1 April 2025, it matures on 31 March 2041 (after 15 FYs: 2025-26 to 2039-40). If opened on 31 March 2025, it matures on 31 March 2040 (the FY 2024-25 counts as year 1).\n\nInterest rate. Currently 7.1% per annum (Q1 FY27), compounded annually. The rate is notified quarterly by the Ministry of Finance.\n\nInterest calculation. Interest is calculated on the MINIMUM balance between the 5th and the end of each month, and credited at the end of the financial year. So to maximise interest, deposit before the 5th of the month (especially before 5th April for the full year's deposit).\n\nTax. EEE status — Exempt investment, Exempt interest, Exempt maturity.\n(i) Investment up to Rs 1.5 lakh per year qualifies for 80C deduction.\n(ii) Interest earned every year is fully exempt.\n(iii) Maturity amount is fully exempt.\nNo other savings instrument (except SSY and EPF) has EEE status.\n\nLoan against PPF. Available from 3rd financial year to 6th financial year (i.e., years 3, 4, 5, 6). Loan amount: up to 25% of the balance at the end of the 2nd preceding year (so in year 3, loan is 25% of year-1 end balance). Loan interest: 2% above the PPF rate (currently 9.1%). Loan must be repaid within 36 months.\n\nPartial withdrawal. From the 7th financial year onwards, the depositor can withdraw up to 50% of the balance at the end of the 4th preceding year (or the immediately preceding year, whichever is lower). Only one withdrawal per year.\n\nMaturity. On maturity (end of 15 FYs), the depositor has three options:\n(i) Withdraw the entire balance and close the account.\n(ii) Extend the account for 5 years (with deposits) — the depositor must submit Form H within 1 year of maturity.\n(iii) Extend the account for 5 years (without deposits) — the existing balance continues to earn interest; one withdrawal per year of up to 60% of the balance at the start of the extension period.\nThe 5-year extension can be repeated indefinitely.\n\nPremature closure. Generally NOT allowed before 15 years. From 2018, premature closure is allowed on specific grounds after 5 financial years:\n(i) For higher education of the account holder or children.\n(ii) For serious illness or treatment of life-threatening diseases of the account holder, spouse, or children.\n(iii) For the purchase or construction of a residential house (only once).\nPremature closure attracts a 1% reduction in the interest rate (i.e., interest is paid at 6.1% instead of 7.1%).\n\nDeath of depositor. The account is closed; the balance is paid to the nominee or legal heirs. The nominee cannot continue the account.\n\nTransfer. PPF can be transferred free of cost from one post office/bank to another (within the authorised PPF distributors). The account number changes but the original opening date is preserved.\n\nDocumentation at opening.\n- PPF Account Opening Form (Form A)\n- KYC documents (Aadhaar, PAN, photo, address proof)\n- Initial deposit (Rs 500 minimum)\n- Nomination form (Form E — recommended)\n\nPPF vs ELSS. Both are 80C instruments. PPF: 7.1% guaranteed, 15-year lock-in, EEE. ELSS: 12-15% expected return (market-linked), 3-year lock-in, EEE (after LTCG). PPF is for conservative investors; ELSS is for aggressive investors. Best strategy: split between PPF (debt portion) and ELSS (equity portion) for a balanced 80C portfolio.\n\nPPF vs EPF. EPF is for salaried employees (mandatory if salary < Rs 15,000 in an EPF-covered establishment); PPF is for everyone (self-employed, professionals, salaried not covered by EPF). Both have EEE status. EPF rate (8.25%) is slightly higher; PPF rate (7.1%) is more stable.\n\nHow maturity is calculated. For Rs 1.5 lakh deposited every year on 1st April for 15 years at 7.1%:\nMaturity = 1.5 lakh x [(1.071^15 + 1.071^14 + ... + 1.071^1)]\n= 1.5 lakh x 26.84 = Rs 40.26 lakh\n(Principal = Rs 22.5 lakh, Interest = Rs 17.76 lakh, all tax-free.)\n\nBest practice. Deposit the maximum Rs 1.5 lakh before 5th April every year to maximise interest. This single habit, over 15 years, can compound to over Rs 40 lakh of tax-free wealth.",
        importantRules: [
            {
                ruleNumber: "PPF Rules 2019, Rule 3",
                ruleText: "A PPF account may be opened by any individual (resident Indian) on his own behalf or on behalf of a minor.",
                plainExplanation: "Any Indian citizen. Only ONE PPF account per person. NRI cannot open (but can continue existing). HUF not eligible.",
                source: "PPF Act 1968, PPF Rules 2019"
            },
            {
                ruleNumber: "PPF Rules 2019, Rule 5",
                ruleText: "The minimum annual deposit is Rs 500; maximum is Rs 1.5 lakh.",
                plainExplanation: "Deposit at least Rs 500 every year. Up to Rs 1.5 lakh gets 80C. Missing a year deactivates the account (revive with Rs 50 penalty per missed year).",
                source: "PPF Rules 2019, Rule 5"
            },
            {
                ruleNumber: "PPF Rules 2019, Rule 7",
                ruleText: "Interest at the notified rate is compounded annually and credited at the end of the financial year.",
                plainExplanation: "Currently 7.1% (Q1 FY27). Calculated on minimum balance between 5th and end of each month. Deposit before 5th to maximise.",
                source: "PPF Rules 2019, Rule 7"
            },
            {
                ruleNumber: "PPF Rules 2019, Rule 8",
                ruleText: "Investment, interest, and maturity amount are all exempt from income tax (EEE status).",
                plainExplanation: "EEE = Exempt-Exempt-Exempt. 80C on investment (up to Rs 1.5 lakh), exempt interest, exempt maturity. Same as SSY and EPF.",
                source: "PPF Rules 2019, Rule 8 read with Income Tax Section 80C and Section 10(11)"
            },
            {
                ruleNumber: "PPF Rules 2019, Rule 11",
                ruleText: "After maturity, the account may be extended for 5-year blocks with or without further deposits.",
                plainExplanation: "Extend indefinitely in 5-year blocks. With deposits: continue 80C benefit. Without deposits: balance earns interest; 60% withdrawal per year allowed.",
                source: "PPF Rules 2019, Rule 11"
            }
        ],
        examFocus: [
            "Eligibility: any Indian citizen; ONE PPF per person; NRI cannot open",
            "Min Rs 500/year (mandatory); Max Rs 1.5 lakh/year (80C)",
            "Tenure: 15 financial years; extendable in 5-year blocks",
            "Rate: 7.1% (Q1 FY27), compounded annually",
            "Interest on minimum balance 5th-end of month; deposit before 5th",
            "EEE status: 80C + exempt interest + exempt maturity",
            "Loan: years 3-6, up to 25% of 2-years-prior balance",
            "Partial withdrawal: from year 7, up to 50% of preceding year-end",
            "Premature closure: only after 5 FYs, on education/illness/house, 1% penalty",
            "Maturity options: withdraw, extend with deposits, extend without deposits"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "What is the maximum amount that can be deposited in a PPF account in a financial year?",
                answer: "Rs 1.5 lakh",
                explanation: "Per PPF Rules 2019 Rule 5, the maximum annual deposit is Rs 1.5 lakh (eligible for 80C deduction). Deposits above this do not earn interest nor get 80C."
            },
            {
                year: 2023,
                examCode: "MTS",
                question: "A PPF account matures after:",
                answer: "15 financial years from the end of the year in which the account was opened",
                explanation: "Per PPF Rules 2019, tenure is 15 FYs. If opened on 1 April 2025, it matures on 31 March 2041 (15 FYs from 2025-26 to 2039-40)."
            },
            {
                year: 2022,
                examCode: "POSTMAN_MG",
                question: "Interest on a PPF account is calculated on:",
                answer: "The minimum balance between the 5th and the end of each month",
                explanation: "Per PPF Rules 2019 Rule 7, interest is on the minimum balance 5th-end of month. To maximise interest, deposit before the 5th of any month, especially before 5th April for the full year's deposit."
            }
        ],
        memoryTricks: [
            "PPF = '500-1.5L-15-7.1-EEE' (Rs 500 min, Rs 1.5L max, 15 years, 7.1%, EEE).",
            "Deposit before 5th of month — '5th is the secret'.",
            "Loan in years 3-6 (25% of 2-years-prior balance).",
            "Withdrawal from year 7 (50% of preceding year-end).",
            "Extend in 5-year blocks after maturity — 'forever PPF'.",
            "EEE status = 'Triple Exempt' = tax nirvana."
        ],
        oneMinuteRevision: "PPF: any Indian citizen, ONE per person. Min Rs 500/year (mandatory); Max Rs 1.5 lakh/year (80C). 15-year tenure, extendable in 5-year blocks. Rate 7.1% (Q1 FY27) compounded annually on minimum balance 5th-end of month. EEE tax status. Loan in years 3-6 (25% of 2-yr prior balance, 2% extra). Partial withdrawal from year 7 (50% of preceding year-end). Premature closure after 5 FYs on education/illness/house with 1% penalty. Maturity: withdraw, extend with deposits (Form H), or extend without deposits (60%/yr withdrawal). Sovereign guaranteed."
    },
    // ==========================================================================
    // CHAPTER 21 — RMS Operations & Mail Transmission
    // (Postal Manual Vol V + Vol VII)
    // ==========================================================================
    {
        id: "ch-21-rms-operations-mail-transmission",
        examCode: "PA",
        paper: "Paper II",
        subject: "Postal Manual Vol V & VII",
        syllabusTopic: "RMS Operations & Mail Transmission",
        chapterNumber: 21,
        beginnerExplanation: "The Railway Mail Service (RMS) is the engine of mail movement in India. While post offices accept mail from customers, the RMS carries it across the country — by train, road, and air — and sorts it en route. An RMS unit is called a Mail Office (MO) or a Sorting Mail Office (SMO). The RMS network operates 24x7, with shifts called 'sets'. Each set has a Head Sorting Assistant (HSA), Sorting Assistants (SA), Registration Sorting Assistant (RSA), and Parcel Sorting Assistant (PSA). Mail moves between offices in sealed canvas bags, exchanged against receipts at every interchange. The RMS is governed by Postal Manual Volume V (general regulations) and Volume VII (RMS-specific rules).",
        whyThisTopicExists: "India is a continent-sized country. A letter posted in Kerala must reach Assam in 2-3 days; a parcel from Punjab must reach Tamil Nadu overnight. This is possible only because the RMS network synchronises mail movement with train, road, and air schedules. Without RMS, every post office would have to send its own van to every other post office — economically impossible. The RMS consolidates mail from many post offices into common bags, ships them on common trains, and redistributes at the destination. This is the same logic as a hub-and-spoke airline network. The RMS was created in 1854 alongside the Indian Post Office and remains the backbone of mail logistics.",
        realPostalExample: "A letter posted in Trivandrum at 5 PM is collected by the BDA, brought to the Trivandrum HO, sorted, and bagged for Chennai. The bag is dispatched on the 8 PM Trivandrum-Chennai Mail. On the way, the RMS sorting staff on the train (in the 'TDE set') sort the bag's contents for various destinations in Tamil Nadu. By 6 AM next day, the bag reaches Chennai RMS. Chennai RMS opens it, sorts the contents, and dispatches sub-bags to Bangalore, Hyderabad, and Mumbai on connecting trains. By 6 PM next day, the letter has reached Mumbai RMS — 1,500 km in 25 hours, all by RMS.",
        visualWorkflow: [
            "Post office accepts mail from customers, sorts by destination, bags by destination",
            "Bag dispatched to nearest RMS unit (Mail Office or Sorting Mail Office)",
            "RMS opens bag, mixes contents with bags from other post offices",
            "RMS sorts articles by destination into new bags (called 'facing')",
            "New bags sealed with seals of the RMS unit, dispatched by train / road / air",
            "At transit RMS units: bags forwarded onward unopened (transit bag)",
            "At destination RMS: bags opened, articles sorted to delivering post offices",
            "Delivering post office receives bags, sorts to beats, postman delivers"
        ],
        detailedExplanation: "The Railway Mail Service (RMS) is governed by Postal Manual Volume V (general regulations) and Volume VII (RMS-specific rules). It is the mail-movement and sorting arm of India Post, distinct from the post office network which handles customer-facing counter work.\n\nDefinition. Per Vol V Rule 2, 'RMS means the service responsible for the carriage of mails by rail, road, river and air and for the collection and distribution of mails received from Post Offices by Mail Offices and sections.' Note the word 'Railway' is historical — today RMS carries mail by all modes (rail, road, river, air).\n\nOrganisation. The RMS is organised into RMS Divisions, each headed by a Senior Superintendent of Railway Mail Service (SSRM) or Superintendent of Railway Mail Service (SRM). Each RMS Division contains:\n- Mail Offices (MO) — receive and dispatch closed bags; no sorting.\n- Sorting Mail Offices (SMO) — receive closed bags, sort contents, re-bag and dispatch.\n- Transit Mail Offices (TMO) — receive closed bags and forward them onward without opening.\n- Sorting Sections (sets) — staff on trains who sort mail en route. (Now mostly discontinued; sorting is done at SMOs.)\n- Record Offices — maintain records of mail exchanges for the Division.\n\nSets. Each RMS unit works in shifts called 'sets'. A set is a batch of officials (Head Sorting Assistant, Sorting Assistants, Registration Sorting Assistant, Parcel Sorting Assistant) working a specific shift. For example, Bangalore City TMO Set No. 1 works 06:00-14:00; Set No. 2 works 14:00-21:40. The night set works through the night.\n\nDepartments of a set. Per Vol VII Rule 1, each set has four departments:\n(a) Mail Department — receipt and dispatch of bags; opening and closing of bags. Headed by Head Sorting Assistant (HSA).\n(b) Sorting Department — sorting of articles by destination. Headed by Sorting Assistant (SA).\n(c) Registration Department — handling registered articles. Headed by Registration Sorting Assistant (RSA).\n(d) Parcel Department — handling parcels. Headed by Parcel Sorting Assistant (PSA).\nIn small sets, one official may handle multiple departments.\n\nMail bags. Mail travels in sealed canvas bags. Each bag has a label showing: dispatching office, destination office, dispatch number, dispatch date, and bag type (ordinary, registered, insured, parcel, cash). The bag is sealed with a wax or plastic seal bearing the dispatching office's seal number. At every interchange, the receiving officer counts the bags against the dispatch list, examines the seals for tampering, and signs for receipt.\n\nDue mail and unusual mail. 'Due mail' is the regular mail exchange scheduled between two offices (per the Due Mail List). 'Unusual mail' is any extra bag sent outside the schedule (e.g., excess mail during festivals). Unusual mail must be intimated in advance.\n\nBag types. Per Vol V Rules 26-37, bags are categorised:\n- Mail bag — general closed bag for ordinary mail.\n- Airmail bag — for airmail.\n- Registered bag — for registered articles only.\n- Speed Post bag — for speed post articles.\n- Insured bag — for insured articles.\n- Parcel bag — for parcels only.\n- Registered packet bag — for small registered packets.\n- Transit bag — for bags forwarded onward without opening.\n- Account bag — for cash and accounts between offices.\n- Branch Office bag — for bags between BO and SO/HO.\n- Cash bag — for cash remittances.\n- Special bag / Camp bag — for special purposes.\n\nFacing. The Sorting Department sorts articles by destination into 'labelled bundles'. Each bundle has a label showing the destination office. The bundles are then placed in the appropriate mail bag. This process is called 'facing'.\n\nSorting list. Each SA works with a 'sorting list' — a printed document listing every post office in India that the SA must sort for, with the destination bag for each. The list is updated periodically.\n\nMis-sent and mis-directed articles. If an article is sorted into the wrong bag, it is called 'mis-sent' or 'mis-directed'. The receiving office endorses it 'Mis-sent to <office>' and re-dispatches it correctly.\n\nMail exchange. At every interchange, the receiving officer:\n- Counts the bags against the dispatch list (Form MS-1).\n- Examines the seals for tampering.\n- Signs for receipt.\n- Notes any discrepancies (short receipt, excess receipt, damaged seal) on the dispatch list and immediately intimates the dispatching office.\n\nLate letters and too-late letters. 'Late letters' are articles accepted after the normal cut-off time on payment of a late fee. 'Too-late letters' are articles presented after the final dispatch time — these are accepted but dispatched in the next dispatch.\n\nOvertime duty. If a set has to work beyond its scheduled shift (e.g., due to late arrival of a train), the officials are paid overtime.\n\nInterruptions to mail movement. Per Vol VII Rule 7, if mail movement is interrupted (train cancellation, accident, bandh), the RMS Head must immediately arrange alternative transport (road, air, or another train) and intimate all concerned offices.\n\nComputerisation. Today, much of the sorting is done at Computerised Registration Sorting Centres (CRC) and Automatic Mail Processing Centres (AMPC), using barcode sorters and OCR. Articles booked at CBS post offices get a barcode at booking; the barcode is read by the AMPC and sorted automatically by destination PIN code. However, manual sorting still exists for non-barcode articles and at smaller RMS units.",
        importantRules: [
            {
                ruleNumber: "Postal Manual Vol V, Rule 2",
                ruleText: "RMS is the service responsible for the carriage of mails by rail, road, river and air and for the collection and distribution of mails received from Post Offices by Mail Offices and sections.",
                plainExplanation: "RMS = mail movers. Despite 'Railway' in the name, RMS uses all modes — rail, road, river, air.",
                source: "Postal Manual Vol V, Chapter I, Rule 2"
            },
            {
                ruleNumber: "Postal Manual Vol VII, Rule 1",
                ruleText: "Each set of a Sorting Mail Office is divided into Mail, Sorting, Registration, and Parcel departments.",
                plainExplanation: "Four departments per set, each with a designated head. In small sets, one official may handle multiple departments.",
                source: "Postal Manual Vol VII, Chapter I, Rule 1"
            },
            {
                ruleNumber: "Postal Manual Vol VII, Rule 2",
                ruleText: "Posting of prepaid unregistered articles in train letter-boxes is subject to a late fee in addition to postage.",
                plainExplanation: "Train letter-boxes are for ordinary letters only. A late fee applies. Registered/insured articles cannot be posted here.",
                source: "Postal Manual Vol VII, Chapter I, Rule 2"
            },
            {
                ruleNumber: "Postal Manual Vol VII, Rule 7",
                ruleText: "On interruption to mail movement, the RMS Head must arrange alternative transport and intimate all concerned offices.",
                plainExplanation: "Mail must move — no excuses. If a train is cancelled, find a bus or another train. Inform all concerned.",
                source: "Postal Manual Vol VII, Chapter I, Rule 7"
            },
            {
                ruleNumber: "Postal Manual Vol V, Rule 26",
                ruleText: "Mail bags are of different types: ordinary, registered, insured, parcel, cash, etc., each with a distinct label.",
                plainExplanation: "Bag type is identified by the label. Different bag types travel in different streams and have different handling rules.",
                source: "Postal Manual Vol V, Chapter I, Rule 26"
            }
        ],
        examFocus: [
            "Define RMS and its role (carriage of mail by rail/road/river/air)",
            "List the four departments of a set: Mail, Sorting, Registration, Parcel",
            "Distinguish Mail Office, Sorting Mail Office, Transit Mail Office",
            "Bag types: mail, registered, insured, parcel, cash, transit, account, branch",
            "Due mail vs unusual mail",
            "Late letters vs too-late letters",
            "Mis-sent vs mis-directed articles",
            "Procedure for mail exchange: count, examine seals, sign, intimate discrepancies",
            "Computerisation: CRC, AMPC, barcode sorting"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "The four departments of a Sorting Mail Office set are:",
                answer: "Mail, Sorting, Registration, and Parcel",
                explanation: "Per Postal Manual Vol VII Rule 1, each set has four departments. Headed by HSA, SA, RSA, PSA respectively. In small sets, one official may handle multiple departments."
            },
            {
                year: 2023,
                examCode: "SA",
                question: "What is a Transit Mail Office (TMO)?",
                answer: "An RMS unit that receives closed bags and forwards them onward without sorting",
                explanation: "Per Vol V Rule 9-B, a TMO is a branch of RMS where closed bags are received and dispatched, but sorting of letters is NOT done. The TMO is in charge of a Mail Agent or Mail Guard."
            },
            {
                year: 2022,
                examCode: "IP",
                question: "An RMS unit receives 10 bags but the dispatch list shows 11. What action must the receiving officer take?",
                answer: "Note the short receipt on the dispatch list, intimate the dispatching office immediately, and investigate",
                explanation: "Any discrepancy (short or excess) in bag count must be noted on the dispatch list and intimated immediately to the dispatching office. The seal examination and bag count are the legal proof of custody transfer."
            }
        ],
        memoryTricks: [
            "RMS = 'Mail Movers' (despite 'Railway' in name, all modes: rail/road/air/river).",
            "Four departments per set: 'M-S-R-P' (Mail, Sorting, Registration, Parcel).",
            "Bag types: 'M-R-I-P-C-T-A-B-S-Ca' — Mail, Regd, Insured, Parcel, Cash, Transit, Account, Branch, Special, Camp.",
            "Due mail = regular; Unusual mail = extra (intimate in advance).",
            "Late = late fee applied; Too-late = next dispatch."
        ],
        oneMinuteRevision: "RMS = mail movement and sorting arm of India Post (Vol V + Vol VII). Organisation: RMS Divisions (SSRM/SRM) > Mail Offices (closed bags only), Sorting Mail Offices (sort and re-bag), Transit Mail Offices (forward closed bags). Each set has 4 departments: Mail, Sorting, Registration, Parcel (HSA, SA, RSA, PSA). Mail travels in sealed canvas bags with labels; bags exchanged against receipts at every interchange. Due mail = scheduled; Unusual mail = extra. Late letters = late fee; Too-late = next dispatch. Computerisation via CRC and AMPC with barcode sorting."
    },
    // ==========================================================================
    // CHAPTER 22 — Sorting & Dispatch
    // ==========================================================================
    {
        id: "ch-22-sorting-and-dispatch",
        examCode: "PA",
        paper: "Paper II",
        subject: "Postal Manual Vol V & VII",
        syllabusTopic: "Sorting & Dispatch",
        chapterNumber: 22,
        beginnerExplanation: "Sorting is the process of grouping mail by destination; dispatch is the process of sending the grouped mail onward. Every mail office does both, multiple times a day. A Sorting Assistant reads the address (or scans the barcode), identifies the destination office, places the article in the correct 'facing' (a labelled slot for that destination), and ties the faced articles into a bundle. Bundles then go into a mail bag addressed to the destination office. The bag is sealed, labelled, listed on the dispatch list, and handed over to the train guard, mail van driver, or air cargo agent against a receipt.",
        whyThisTopicExists: "India Post handles about 17 crore articles per day. Without efficient sorting, the network would collapse. The sorting process ensures that all articles for a given destination office are bundled together — so the destination office receives ONE bag containing ALL its articles, instead of receiving thousands of individual articles loose. This consolidation is what makes the economics work: it is cheaper to move one 30 kg bag of 1,000 letters than to move 1,000 individual letters. Dispatch is the symmetrical act of pushing these consolidated bags out on time. Sorting and dispatch together define the heartbeat of the RMS — every set has a 'sort by' time and a 'dispatch by' time, and missing either delays the entire downstream chain.",
        realPostalExample: "At the Delhi RMS Sorting Section, a set of 8 Sorting Assistants starts work at 6 AM. They face (sort) about 50,000 letters received overnight from across India. SA-1 sorts for Tamil Nadu (200 destinations); SA-2 for Karnataka (150 destinations); SA-3 for Maharashtra (180 destinations); and so on. By 10 AM, the faced letters are tied into labelled bundles — one for each destination office. The bundles go into mail bags: one bag for Chennai, one for Bangalore, one for Mumbai, etc. By 11 AM, all bags are sealed, listed on the dispatch list, and loaded onto the Mumbai Rajdhani, the Bangalore Duronto, and the Chennai Garib Rath. The dispatch list travels with the bags; the train guard signs for receipt. By next morning, the bags reach their destination RMS, which opens them and delivers to the local post offices.",
        visualWorkflow: [
            "Closed bags arrive at the Sorting Mail Office from various post offices",
            "Mail Department opens bags, counts contents against enclosed list",
            "Articles 'faced' (sorted) by destination: each SA handles a destination group",
            "Faced articles tied into labelled bundles (one per destination office)",
            "Bundles placed into mail bags addressed to destination offices",
            "Bags sealed with seal of the dispatching office, labelled with dispatch number",
            "Dispatch list (Form MS-1) prepared listing all bags being dispatched",
            "Bags handed over to train guard / mail van driver / air agent against receipt"
        ],
        detailedExplanation: "Sorting and dispatch are the core operations of any Sorting Mail Office (SMO). They are governed by Postal Manual Volume V (general) and Volume VII (RMS-specific).\n\nSorting. The objective of sorting is to group articles by destination so they can be bagged together. The Sorting Assistant (SA) works at a sorting case (a wooden or metal frame with labelled slots, called 'facing', one for each destination). The SA picks up each article, reads the address (or scans the barcode in modern CRCs), identifies the destination office, and places the article in the corresponding facing.\n\nLevels of sorting.\n(i) Primary sorting: at the originating SMO, articles are sorted by major destination (e.g., all articles for Tamil Nadu Circle go in one bundle, all for Karnataka in another).\n(ii) Secondary sorting: at the destination Circle's SMO, the bundle is opened and articles are sorted by individual destination office (e.g., all articles for Chennai City go in one bundle, all for Madurai in another).\n(iii) Tertiary sorting: at the destination office itself, articles are sorted to delivery beats (e.g., Beat 1, Beat 2, etc.).\n\nFacing. The faced articles (those placed in a single slot) are tied into a 'labelled bundle' using string. The bundle has a label showing the destination office name, PIN code, and dispatching office. Per Vol V Rule 24, a labelled bundle is the unit of mail between two offices.\n\nRegistered bundle. Registered articles are sorted separately into a 'registered bundle' which has a separate label and is enclosed in the registered section of the mail bag. The registered bundle is accompanied by a 'registered list' (Form AR-1) listing each registered article by number.\n\nInsured bundle. Insured articles are sorted into an 'insured bundle' which travels in a separate insured bag. The insured bundle is accompanied by an Insurance List (Form AR-3) listing each insured article by number and value.\n\nParcel bag. Parcels are not bundled — they are placed directly in the parcel bag. Each parcel has its own label.\n\nSorting list. Each SA works with a 'sorting list' — a printed booklet listing every post office in India that falls in his sorting jurisdiction. The list is updated periodically as new offices open or close. Per Vol VII Rule 13, every SA must carry his sorting list while on duty and must know it well.\n\nMis-sent articles. If an SA accidentally places an article in the wrong facing, the article is 'mis-sent'. The receiving office endorses it 'Mis-sent to <office>' and re-dispatches it correctly. Persistent mis-sending is a performance issue for the SA.\n\nDispatch. After sorting, the labelled bundles are placed in mail bags. Each bag is addressed to a destination office (or transit office). The bag is sealed with a wax or plastic seal bearing the dispatching office's seal number. The bag label shows:\n- Dispatching office (e.g., DELHI RMS)\n- Destination office (e.g., CHENNAI RMS)\n- Dispatch number (e.g., D-12)\n- Date of dispatch\n- Bag type (ordinary / registered / parcel / insured)\n- Number of bundles enclosed\n\nDispatch list. Per Vol VII, every dispatch is accompanied by a dispatch list (Form MS-1 or electronic equivalent). The list shows: dispatching office, destination office, dispatch number, date, and a list of all bags enclosed (with bag numbers, types, and contents). The list is prepared in duplicate: one copy travels with the bags, the other is retained by the dispatching office.\n\nMail exchange. At the destination, the receiving officer:\n- Counts the bags against the dispatch list.\n- Examines each bag's seal for tampering.\n- Signs the dispatch list as receipt.\n- Notes any discrepancies (short receipt, excess receipt, damaged seal) on the dispatch list and immediately intimates the dispatching office.\nThis signature is the legal proof of custody transfer.\n\nDue mail and sorting list. Per Vol V Rule 52-A, each SMO maintains a 'Due Mail and Sorting List' (DMSL) showing every regular dispatch it sends and receives, with timings. The DMSL is the master schedule for the office.\n\nDispatch timings. Every dispatch has a fixed timing — the bags must be sealed, listed, and handed over by that time. Missing the dispatch timing means the bags wait for the next dispatch (often the next day). The HSA is responsible for ensuring dispatches go on time.\n\nLate fee articles. Articles booked at post offices after the normal cut-off (with a late fee) are accepted but marked 'Late Fee'. They must still be sorted and dispatched the same day.\n\nRecords. Every dispatch and receipt is recorded in the Dispatch Register and Receipt Register. These registers are audited monthly by the Divisional Office.\n\nComputerisation. At Computerised Registration Sorting Centres (CRC) and Automatic Mail Processing Centres (AMPC), sorting is done by machine:\n- Articles booked at CBS post offices get a barcode.\n- The barcode is read by the AMPC's barcode sorter.\n- The article is automatically placed in the correct facing.\n- Manual sorting is needed only for non-barcode articles and small offices.\nThis has dramatically sped up sorting at major centres — an AMPC can sort 30,000 articles per hour vs about 600 per hour by a manual SA.",
        importantRules: [
            {
                ruleNumber: "Postal Manual Vol V, Rule 24",
                ruleText: "A labelled bundle is the unit of mail between two offices.",
                plainExplanation: "All articles for one destination office are tied into one bundle with a label. Bundles go into the mail bag.",
                source: "Postal Manual Vol V, Chapter I, Rule 24"
            },
            {
                ruleNumber: "Postal Manual Vol V, Rule 52-A",
                ruleText: "Each office maintains a Due Mail and Sorting List (DMSL) showing all regular dispatches and receipts.",
                plainExplanation: "DMSL is the master schedule. It shows every dispatch (destination, time, bag type) and every receipt (source, time).",
                source: "Postal Manual Vol V, Chapter I, Rule 52-A"
            },
            {
                ruleNumber: "Postal Manual Vol VII, Rule 13",
                ruleText: "Every Sorting Assistant must carry his sorting list and must know it well.",
                plainExplanation: "The sorting list is the SA's bible. It lists every post office in his sorting jurisdiction. Updated periodically.",
                source: "Postal Manual Vol VII, Chapter I, Rule 13"
            },
            {
                ruleNumber: "Postal Manual Vol V, Rule 57",
                ruleText: "Mis-sent or mis-directed articles shall be endorsed and re-dispatched to the correct destination.",
                plainExplanation: "Mis-sent = sorted into wrong bundle. Endorse it 'Mis-sent to <office>' and re-dispatch. Persistent mis-sending is a performance issue.",
                source: "Postal Manual Vol V, Chapter I, Rule 57"
            },
            {
                ruleNumber: "Postal Manual Vol V, Rule 25",
                ruleText: "A check-slip accompanies every bundle, listing the contents and the dispatching official.",
                plainExplanation: "The check-slip is the bundle's identity card. It shows the contents (e.g., '25 ordinary letters'), the dispatching official, and the date. Used for tracing in case of complaint.",
                source: "Postal Manual Vol V, Chapter I, Rule 25"
            }
        ],
        examFocus: [
            "Three levels of sorting: primary (by major destination), secondary (by office), tertiary (by beat)",
            "Labelled bundle = unit of mail between two offices",
            "Registered bundle + AR-1 list; Insured bundle + AR-3 list",
            "Due Mail and Sorting List (DMSL) = master schedule",
            "Dispatch list (Form MS-1) accompanies every dispatch, in duplicate",
            "Mail exchange: count, examine seals, sign, intimate discrepancies",
            "Mis-sent vs mis-directed; endorsement procedure",
            "Check-slip accompanies every bundle",
            "Computerisation: CRC, AMPC, barcode sorting, 30,000/hr vs 600/hr manual"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "What is the 'unit of mail' between two offices?",
                answer: "A labelled bundle",
                explanation: "Per Vol V Rule 24, all articles for one destination office are tied into one labelled bundle. Bundles go into the mail bag. The bundle label shows destination office, dispatching office, and date."
            },
            {
                year: 2023,
                examCode: "SA",
                question: "An SA at Delhi RMS places a letter addressed to Mumbai in the Chennai facing by mistake. The article is:",
                answer: "Mis-sent; endorsed 'Mis-sent to Chennai' and re-dispatched to Mumbai",
                explanation: "Per Vol V Rule 57, mis-sent articles are endorsed 'Mis-sent to <office>' and re-dispatched. Persistent mis-sending is a performance issue for the SA."
            },
            {
                year: 2022,
                examCode: "IP",
                question: "The document that travels with every mail dispatch, listing all bags enclosed, is:",
                answer: "Dispatch List (Form MS-1), prepared in duplicate",
                explanation: "Per Vol VII, every dispatch is accompanied by a Dispatch List (Form MS-1). The list shows dispatching office, destination, dispatch number, date, and list of bags. Prepared in duplicate — one travels, one retained."
            }
        ],
        memoryTricks: [
            "Three levels: 'P-S-T' (Primary = circle, Secondary = office, Tertiary = beat).",
            "Bundle = 'unit of mail' between two offices.",
            "Forms: 'AR-1 for Regd, AR-3 for Insured, MS-1 for Dispatch, MS-3 for Intimation'.",
            "DMSL = 'Due Mail and Sorting List' = master schedule of the office.",
            "Mis-sent = wrong bag; endorse + re-dispatch.",
            "AMPC = 30,000/hr; Manual = 600/hr — 50x faster."
        ],
        oneMinuteRevision: "Sorting: face articles by destination (primary = circle, secondary = office, tertiary = beat), tie into labelled bundles. Registered bundle + AR-1 list; Insured bundle + AR-3 list. Dispatch: place bundles in mail bags, seal with office seal, label with destination + dispatch number, prepare Dispatch List (Form MS-1) in duplicate. Mail exchange: count bags, examine seals, sign receipt, intimate discrepancies. Due Mail and Sorting List (DMSL) = master schedule. Mis-sent articles endorsed and re-dispatched. Computerisation via CRC and AMPC with barcode sorting — 50x faster than manual."
    },
    // ==========================================================================
    // CHAPTER 23 — Postman Duties & Delivery Procedure
    // (Postal Manual Vol VI Part III)
    // ==========================================================================
    {
        id: "ch-23-postman-duties-delivery",
        examCode: "PA",
        paper: "Paper II",
        subject: "Postal Manual Vol VI Part III",
        syllabusTopic: "Postman Duties & Delivery Procedure",
        chapterNumber: 23,
        beginnerExplanation: "The postman is the face of India Post for most citizens — the man or woman who delivers mail at your doorstep. A postman's day starts early: he reports at 9 AM, receives his 'beat' (the route he covers), sorts the day's mail for his beat, arranges it in delivery order, and starts his round by 10 AM. He delivers ordinary mail (dropped in letterboxes), registered articles (against signature), insured articles (against signature + witness), money orders (cash at door), and parcels (where home delivery is opted). He also collects outbound mail from street letterboxes on his route. The postman's duties are governed by Postal Manual Volume VI Part III (Rules 60-120).",
        whyThisTopicExists: "Without the postman, the entire postal system would be useless — mail would arrive at the destination post office but never reach the addressee. The postman is the last mile, the human link between the Department and the citizen. His duties are precisely prescribed because every delivery is a legal transaction: the postman's signature on the delivery book, the addressee's signature on the article, the witness's signature on a refusal — all are evidence in case of dispute. The Postal Manual Vol VI Part III dedicates 60+ rules to postman duties, covering: beat arrangement, sorting for delivery, delivery procedure for each article type, refusal handling, intimation procedure, returned articles, and accountability for cash (money orders) and valuables (insured).",
        realPostalExample: "Postman Suresh reports at Pune HPO at 9 AM. He collects his beat's mail (about 200 articles today): 150 ordinary letters, 30 registered articles, 10 parcels, 8 money orders, and 2 insured articles. He sorts them in delivery order (sequencing by house number on his beat). He loads his bag, takes his delivery book and cash for money orders (Rs 35,000), and starts his round at 10 AM. He covers 300 houses in 4 hours: drops ordinary letters in letterboxes, personally delivers registered articles against signatures, pays cash for money orders (getting signatures/thumb impressions), delivers parcels, and leaves intimation slips for absent addressees. At 2 PM, he returns to the office, accounts for all undelivered articles, deposits uncollected money order cash, and submits his delivery book for verification.",
        visualWorkflow: [
            "Postman reports at office by 9 AM, signs attendance",
            "Receives his beat's articles from the Sorting Department",
            "Sorts articles in delivery order (sequencing by house number)",
            "Arranges registered/insured articles with delivery book entries",
            "Receives cash for money orders (counted and signed for)",
            "Loads bag, starts round by 10 AM",
            "Delivers: ordinary in letterbox, registered/insured against signature, MO cash at door",
            "Drops intimation slips (Form MS-3) for absent addressees",
            "Returns to office, accounts for undelivered articles + cash, submits delivery book"
        ],
        detailedExplanation: "Postman duties are governed by Postal Manual Volume VI Part III, Rules 60 to 120 (approximately). The postman is the most visible employee of India Post and the last link in the mail delivery chain.\n\nReporting and beat allocation. The postman reports at the office at the prescribed time (typically 9 AM in cities, earlier in rural areas). He signs the attendance register and receives his 'beat' — the route he will cover that day. A beat is a defined geographical area with a list of houses, streets, and landmarks. Beats are designed to be coverable in 4-6 hours by foot or cycle.\n\nReceiving the mail. The Sorting Department hands over the day's articles for the postman's beat. The postman counts the articles, signs for receipt, and verifies that the count matches the sorting list. Any discrepancy is reported immediately.\n\nSorting for delivery. The postman sorts the articles in 'delivery order' — i.e., the order in which he will visit houses on his beat. This sequencing is called 'posting up'. For example, if his beat covers House 1, House 2, House 3 on Street A, then House 1, House 2 on Street B, he arranges articles in that order in his bag. This makes delivery efficient — he doesn't have to search his bag at each house.\n\nSpecial handling for registered articles. Registered articles are entered in the Delivery Book (Form MS-7 for registered, Form MS-7A for insured) with the article number, addressee name, and address. The postman must obtain the addressee's signature (or thumb impression + witness) on the Delivery Book before handing over the article. The signature must match the addressee's ID where possible.\n\nMoney order delivery. Money orders require special care because cash is involved. The postman receives cash from the office cashier, counts it, and signs for receipt. At each money order delivery, he: (i) verifies the payee's identity, (ii) counts the cash in front of the payee, (iii) obtains the payee's signature (or thumb impression + witness) on the MO acknowledgement, (iv) hands over the cash. Undelivered money orders are returned with the cash to the office.\n\nInsured article delivery. Insured articles are delivered personally against the addressee's signature AND a witness's signature in the Insurance Delivery Book (Form MS-7). The article is opened at the delivering office only if the addressee requests verification of contents; otherwise it is handed over sealed.\n\nParcel delivery. Parcels are delivered either at the parcel counter (addressee collects) or by parcel postman at the door (for an additional fee). Heavy parcels (above 10 kg) require special handling — the postman may use a handcart or take help.\n\nOrdinary mail delivery. Ordinary (unregistered) letters and packets are dropped in the addressee's letterbox where one exists. If no letterbox, the postman delivers personally to the addressee or a responsible family member.\n\nRefusal handling. If the addressee refuses to take delivery of a registered article or refuses to pay for a VPP article, the postman must:\n(i) Endorse the article 'Refused' with date and time.\n(ii) Obtain a witness signature (preferably a neighbour).\n(iii) Return the article to the office for return to sender via RLO.\nWithout a witness signature, the refusal can be challenged.\n\nAbsent addressee — intimation. If the addressee is not at home, the postman drops an intimation slip (Form MS-3) in the letterbox. The slip shows the article type (registered, parcel, MO), the article number, the office where it can be collected, and the retention period (7 days). The addressee can collect the article from the office within 7 days; after that, it is returned to sender as 'Unclaimed'.\n\nReturn to office. After completing his round, the postman returns to the office and:\n(i) Accounts for all undelivered articles (refused, unclaimed, insufficient address, etc.).\n(ii) Returns undelivered money order cash.\n(iii) Submits his delivery book for verification by the Supervisor.\n(iv) Reports any incidents (refusals, mis-deliveries, missing articles).\n\nBeat letterbox clearance. On his round, the postman also clears outbound mail from street letterboxes on his beat. He carries these back to the office for sorting and dispatch.\n\nAccountability. The postman is personally accountable for every article in his bag. If an article is lost, he is liable to disciplinary action and may have to compensate. The delivery book signatures are his legal defence — they prove he delivered the article to the named addressee.\n\nPostman's equipment. The postman carries:\n- A mail bag (with shoulder strap)\n- The delivery book (for registered/insured)\n- A pen and ink\n- A date stamp (for cancelling stamps on outbound mail collected)\n- A whistle (to alert addressees in rural areas)\n- A bicycle or motor cycle (in urban/rural beats respectively)\n- A biometric device (in IPPB-enabled beats, for doorstep banking)\n\nCode of conduct. Per Vol VI Part III, the postman must:\n- Be polite and courteous to addressees.\n- Not demand or accept tips or bribes.\n- Not disclose the contents of any article.\n- Not delay or withhold delivery.\n- Report suspicious articles or activities to the supervisor.\n\nGrievance redressal. Addressees can complain about postman behaviour to the Sub-Postmaster or Head Postmaster. Serious complaints are investigated by the Divisional Office.",
        importantRules: [
            {
                ruleNumber: "Postal Manual Vol VI Part III, Rule 60",
                ruleText: "The postman shall report at the office at the prescribed time and sign the attendance register.",
                plainExplanation: "Punctuality is mandatory. The postman must report on time to allow sorting, sequencing, and timely dispatch on his beat.",
                source: "Postal Manual Vol VI Part III, Rule 60"
            },
            {
                ruleNumber: "Postal Manual Vol VI Part III, Rule 75",
                ruleText: "Registered articles shall be delivered personally to the addressee against his signature in the Delivery Book.",
                plainExplanation: "Registered articles need personal delivery + signature. No dropping in letterbox. Thumb impression with witness for illiterate addressees.",
                source: "Postal Manual Vol VI Part III, Rule 75"
            },
            {
                ruleNumber: "Postal Manual Vol VI Part III, Rule 85",
                ruleText: "If the addressee is absent, an intimation slip (Form MS-3) shall be dropped and the article retained for 7 days.",
                plainExplanation: "7-day retention is the rule. After that, the article is returned as 'Unclaimed'. The intimation slip shows the article number and the office to collect from.",
                source: "Postal Manual Vol VI Part III, Rule 85"
            },
            {
                ruleNumber: "Postal Manual Vol VI Part III, Rule 90",
                ruleText: "Refused articles shall be endorsed 'Refused' with date and a witness, and returned to the office.",
                plainExplanation: "Refusal needs a witness signature. Without a witness, the addressee can later claim he never refused. Always get a neighbour to witness.",
                source: "Postal Manual Vol VI Part III, Rule 90"
            },
            {
                ruleNumber: "Postal Manual Vol VI Part III, Rule 100",
                ruleText: "The postman is personally accountable for all articles and cash in his custody.",
                plainExplanation: "The postman is the legal custodian of mail and money from receipt to delivery. Any loss is his liability. The delivery book signatures are his defence.",
                source: "Postal Manual Vol VI Part III, Rule 100"
            }
        ],
        examFocus: [
            "Postman's day: report 9 AM, sort by 10 AM, deliver 10 AM-2 PM, return 2 PM, account 2-3 PM",
            "Beat = defined route; article sequencing = 'posting up'",
            "Registered: personal delivery + signature (or thumb + witness) in MS-7",
            "Insured: signature + witness in MS-7A; parcel: counter or door (extra fee)",
            "Money order: verify ID, count cash, get signature/thumb + witness",
            "Absent addressee: intimation slip MS-3, retain 7 days, then return as 'Unclaimed'",
            "Refusal: endorse 'Refused' + date + witness; return via RLO",
            "Postman is personally accountable for all mail and cash",
            "Equipment: bag, delivery book, pen, date stamp, whistle, bicycle"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "A postman finds the addressee absent. What should he do?",
                answer: "Drop an intimation slip (Form MS-3) and retain the article for 7 days at the office",
                explanation: "Per Vol VI Part III Rule 85, the postman drops Form MS-3 with article details. The article is retained at the office for 7 days. If not collected, it is returned as 'Unclaimed'."
            },
            {
                year: 2023,
                examCode: "SA",
                question: "A registered article is delivered to an illiterate addressee. The postman obtains:",
                answer: "Thumb impression attested by a witness's signature",
                explanation: "Per Vol VI Part III Rule 75, illiterate addressees give a thumb impression. A witness must also sign to attest. This protects against fraudulent claims."
            },
            {
                year: 2022,
                examCode: "IP",
                question: "The postman's legal defence in case of a complaint about non-delivery is:",
                answer: "The delivery book entries with addressee signatures",
                explanation: "Per Vol VI Part III Rule 100, the postman is accountable but the delivery book signatures are his defence. Proper signatures (and witness where required) are essential."
            }
        ],
        memoryTricks: [
            "Postman's day: '9-10-2-3' (9 AM report, 10 AM dispatch, 2 PM return, 3 PM account).",
            "Forms: 'MS-3 for Intimation, MS-7 for Regd, MS-7A for Insured'.",
            "Retention: '7 days then Unclaimed'.",
            "Refusal: 'Endorse + Witness + Return'.",
            "Money order: 'Verify + Count + Signature + Hand over'.",
            "Personal accountability: 'Mail in bag = money in bag = my responsibility'."
        ],
        oneMinuteRevision: "Postman reports 9 AM, sorts and sequences articles ('posting up'), starts round by 10 AM. Delivers: ordinary in letterbox, registered against signature in MS-7, insured against signature + witness in MS-7A, MO cash at door with verification. Drops intimation slip MS-3 if absent; retains 7 days then returns 'Unclaimed'. Refusal: endorse + date + witness. Returns 2 PM, accounts for undelivered + cash, submits delivery book. Personally accountable for all mail and cash. Equipment: bag, MS-7 book, date stamp, whistle, bicycle."
    },
    // ==========================================================================
    // CHAPTER 24 — Mail Guard Responsibilities
    // (Postal Manual Vol V & VII)
    // ==========================================================================
    {
        id: "ch-24-mail-guard-responsibilities",
        examCode: "PA",
        paper: "Paper II",
        subject: "Postal Manual Vol V & VII",
        syllabusTopic: "Mail Guard Responsibilities",
        chapterNumber: 24,
        beginnerExplanation: "A Mail Guard is the official who travels with the mail on a train, bus, or steamer, ensuring safe custody and proper exchange of mail bags at every interchange. Think of him as the 'postal security guard' on a moving vehicle. The Mail Guard carries a manifest of all bags in his custody, exchanges bags at every station where mail is loaded or unloaded (against signatures), protects the mail from theft and tampering during the journey, and hands over all bags at the destination station against a receipt. The Mail Guard is the legal custodian of the mail during transit — any loss or tampering during his journey is his responsibility.",
        whyThisTopicExists: "Mail moves in train guards' vans, in the luggage compartment of buses, and on steamers — none of which are postal property. Without a Mail Guard, the train guard would have no idea which mail bags belong to which office, and any theft or tampering would go undetected. The Mail Guard fills this gap: he is the post office's representative on the moving vehicle, accountable for every bag from dispatch to delivery. He maintains a 'Mail Guard's Journal' (Form MG-1) recording every bag received, exchanged, and delivered, with signatures at every interchange. This journal is the legal proof of custody and is audited by the Divisional Office. The role is critical because mail worth crores of rupees (insured articles, cash bags, RD installments in cash) travels every night on Indian trains — and someone must be accountable.",
        realPostalExample: "Mail Guard Ravi reports at Bangalore City Junction at 8 PM for the Bangalore-Chennai Mail (Train 12658). He receives 25 sealed mail bags from the Bangalore RMS dispatching officer, signs for receipt, loads them into the postal van of the train, and locks the van. The train departs at 8:30 PM. At Krishnarajapuram (8:45 PM), he exchanges 2 bags (1 received, 1 dispatched) with the local post office agent. At Jolarpettai (10:30 PM), he exchanges 5 bags. At Katpadi (11:15 PM), he exchanges 3 bags. At Arakkonam (12:30 AM), he exchanges 4 bags. At Chennai Central (4:30 AM), he hands over the remaining 14 bags to the Chennai RMS receiving officer, gets the receipt signed, and submits his Mail Guard's Journal (Form MG-1) to the Bangalore RMS office for audit.",
        visualWorkflow: [
            "Mail Guard reports at the dispatching RMS office before train departure",
            "Receives sealed mail bags against signature; verifies count and seals",
            "Loads bags into the postal van of the train; locks the van",
            "Maintains Mail Guard's Journal (Form MG-1) listing all bags in custody",
            "At each interchange station: exchanges bags with local post office agent",
            "Verifies seals of received bags; signs exchange receipts",
            "Protects mail from theft, tampering, weather during the journey",
            "At destination: hands over all bags to receiving RMS officer against signature",
            "Submits Mail Guard's Journal to dispatching office for audit"
        ],
        detailedExplanation: "Mail Guard duties are governed by Postal Manual Volume V (general) and Volume VII (RMS-specific). The Mail Guard is the postal representative who travels with the mail on a train, bus, or steamer.\n\nDefinition. A Mail Guard is an RMS official who travels with the mail on a public carrier (train, bus, steamer) and is responsible for the safe custody and proper exchange of mail bags during the journey. The Mail Guard is distinct from the Sorting Assistant (who sorts at a fixed office) and from the Postman (who delivers at the door).\n\nReporting and preparation. The Mail Guard reports at the dispatching RMS office (e.g., Bangalore RMS) typically 30-60 minutes before the train's departure. He receives the sealed mail bags from the dispatching officer against a Delivery List (Form MS-1). He verifies the count and examines each bag's seal for tampering before signing for receipt. Any discrepancy is reported immediately.\n\nLoading and locking. The Mail Guard loads the bags into the postal van of the train (a dedicated compartment marked 'POSTAL'). He locks the van with his personal lock and keeps the key. The postal van is reserved for the Department's use; no unauthorised person may enter.\n\nMail Guard's Journal (Form MG-1). Throughout the journey, the Mail Guard maintains the Mail Guard's Journal — a chronological record of every bag in his custody. For each bag, the journal shows:\n- Bag number and label details (dispatching office, destination, dispatch number, type)\n- Where received (station, time)\n- Where exchanged or delivered (station, time)\n- Signature of the receiving officer at each exchange\nThe journal is the legal proof of custody and is audited by the Divisional Office.\n\nExchanges at intermediate stations. At each interchange station, the Mail Guard:\n(i) Opens the postal van.\n(ii) Receives bags from the local post office agent, verifies count and seals, signs for receipt.\n(iii) Hands over bags addressed to that station, gets the local agent's signature.\n(iv) Records the exchange in his journal.\n(v) Re-locks the van.\nExchanges must be quick — the train halts only for 2-5 minutes at most stations. The Mail Guard must be efficient and accurate.\n\nThrough bags. Some bags are 'through bags' — they travel from the originating RMS to the destination RMS without being opened at intermediate stations. The Mail Guard does not exchange these; they stay in the van.\n\nTransit bags. A 'transit bag' is a closed bag containing other closed bags, addressed to a transit office where the inner bags will be opened and sorted further. The Mail Guard carries transit bags as a single unit.\n\nProtection of mail. During the journey, the Mail Guard is responsible for protecting the mail from:\n- Theft (he must keep the van locked at all times).\n- Tampering (he must not allow unauthorised persons in the van).\n- Weather (rain, dust — he must keep bags covered if the van leaks).\n- Fire (he must not smoke or allow open flame in the van).\n- Mishandling (he must stack bags carefully to prevent damage).\n\nEmergencies. If the train is delayed, the Mail Guard must intimate the destination office via the nearest station master. If the train is cancelled, he must arrange alternative transport for the mail (another train, road van) and intimate all concerned. If there is a theft or tampering, he must immediately report to the nearest station master and the RMS office, and lodge an FIR.\n\nArrival at destination. At the destination station, the Mail Guard:\n(i) Opens the van.\n(ii) Hands over all bags to the receiving RMS officer against signature on the Delivery List.\n(iii) Notes any discrepancies (short/excess/damaged) on the Delivery List.\n(iv) Signs the receipt copy retained by the receiving officer.\n(v) Returns to his base office and submits his Mail Guard's Journal for audit.\n\nRecords and audit. The Mail Guard's Journal is submitted to the dispatching RMS office after each trip. The office verifies:\n- All bags received from the dispatching office are accounted for (either delivered to an intermediate station or to the destination).\n- All exchanges were properly signed.\n- Any discrepancies were noted and reported.\nThe journal is preserved as a permanent record and audited monthly by the Divisional Office.\n\nSets and rosters. Mail Guards work in 'sets' — a defined roster of trips. A typical set is 5 days on, 2 days off. Night sets are common because most long-distance mail moves overnight. The Mail Guard gets 'rest house' facility at out-stations when he has to wait for a return train.\n\nAllowances. Mail Guards receive a 'running allowance' based on the distance travelled, in addition to basic pay. This compensates for the travel and the unusual hours.\n\nMail Guard vs Sorting Assistant. The Mail Guard travels with the mail; the Sorting Assistant stays at the office and sorts. In small sets, one official may do both — travelling with the mail and sorting en route. However, with the discontinuation of in-train sorting (per Vol VII Rule 1 note), most mail is now sorted at fixed SMOs, and the Mail Guard's role is purely custody and exchange.\n\nComputerisation. The Mail Guard's Journal is now maintained electronically in many divisions (e-MGJ). The Mail Guard carries a tablet/scanner; he scans each bag's barcode at receipt and at every exchange, and the system records the chain of custody automatically. This has reduced journal errors and audit time significantly.",
        importantRules: [
            {
                ruleNumber: "Postal Manual Vol VII, Chapter 2",
                ruleText: "The Mail Guard is responsible for the safe custody and proper exchange of mail bags during transit.",
                plainExplanation: "Mail Guard = travelling custodian. From receipt at originating station to delivery at destination, every bag is his responsibility.",
                source: "Postal Manual Vol VII, Chapter 2 (General Rules for Transit Sections)"
            },
            {
                ruleNumber: "Postal Manual Vol VII, Rule 11",
                ruleText: "Receipts must be taken in hand-to-hand exchange at every interchange of mail.",
                plainExplanation: "Every bag exchange must be acknowledged by the receiving officer's signature on the Delivery List. This signature is the legal proof of custody transfer.",
                source: "Postal Manual Vol VII, Chapter I, Rule 11"
            },
            {
                ruleNumber: "Postal Manual Vol V, Rule 9-B",
                ruleText: "A Transit Mail Office (TMO) is in charge of a Mail Agent or Mail Guard.",
                plainExplanation: "Some Mail Guards also serve as TMO in-charge at transit points. The role blends where the work is light.",
                source: "Postal Manual Vol V, Chapter I, Rule 9-B"
            },
            {
                ruleNumber: "Postal Manual Vol VII, Rule 7",
                ruleText: "On interruption to mail movement, the Mail Guard must arrange alternative transport and intimate all concerned offices.",
                plainExplanation: "If the train is cancelled, the Mail Guard cannot simply abandon the mail. He must find another train or road van and inform everyone affected.",
                source: "Postal Manual Vol VII, Chapter I, Rule 7"
            },
            {
                ruleNumber: "Postal Manual Vol VII, Rule 17",
                ruleText: "The Mail Guard's Journal (Form MG-1) is a permanent record and shall be preserved for audit.",
                plainExplanation: "The journal is the legal proof of custody. Any loss of mail triggers an inquiry that uses the journal as primary evidence. Preserve carefully.",
                source: "Postal Manual Vol VII, Chapter I, Rule 17"
            }
        ],
        examFocus: [
            "Define Mail Guard: travelling custodian of mail on train/bus/steamer",
            "Distinguish Mail Guard from Sorting Assistant and Postman",
            "Mail Guard's Journal (Form MG-1): chronological record of all bags in custody",
            "Exchange procedure: open van, receive bags (verify count + seals), hand over (get signature), re-lock",
            "Through bags vs transit bags",
            "Emergencies: delay, cancellation, theft — immediate report to station master + RMS office",
            "Hand-to-hand exchange: signature at every interchange is mandatory",
            "Records: journal preserved as permanent record, audited monthly",
            "Computerisation: e-MGJ with barcode scanning"
        ],
        pyqs: [
            {
                year: 2024,
                examCode: "PA",
                question: "The Mail Guard maintains a chronological record of all bags in his custody. This record is called:",
                answer: "Mail Guard's Journal (Form MG-1)",
                explanation: "Per Vol VII Rule 17, the MG-1 is the legal proof of custody. It shows bag number, where received, where exchanged, and signatures. Preserved as permanent record, audited monthly."
            },
            {
                year: 2023,
                examCode: "SA",
                question: "At an intermediate station, the Mail Guard exchanges 5 bags. The exchange is valid only if:",
                answer: "The receiving officer signs the Delivery List (Form MS-1) for the received bags",
                explanation: "Per Vol VII Rule 11, hand-to-hand exchange requires the receiver's signature. Without this, the exchange is not legally complete and the Mail Guard remains accountable."
            },
            {
                year: 2022,
                examCode: "IP",
                question: "The train on which a Mail Guard is travelling is cancelled mid-journey. What is his duty?",
                answer: "Arrange alternative transport for the mail and intimate all concerned offices",
                explanation: "Per Vol VII Rule 7, the Mail Guard cannot abandon the mail. He must arrange alternative transport (another train or road van) and inform the destination RMS, the originating RMS, and the Divisional Office."
            }
        ],
        memoryTricks: [
            "Mail Guard = 'Travelling Custodian' of mail.",
            "Journal = MG-1 (Mail Guard 1) — chronological bag record.",
            "Exchange = 'Open-Receive-Sign-Handover-Lock' in 2-5 minutes.",
            "Through bag = no exchange; Transit bag = closed bag of closed bags.",
            "Emergency: 'Cancel-Alternative-Intimate' (cancel = train cancelled, alternative = another train/van, intimate = all concerned).",
            "Computerisation: 'e-MGJ' with barcode scanning — paperless journal."
        ],
        oneMinuteRevision: "Mail Guard = travelling custodian of mail on train/bus/steamer. Reports 30-60 min before departure, receives sealed bags against Delivery List (MS-1), loads into postal van, locks with personal lock. Maintains Mail Guard's Journal (Form MG-1) recording every bag received, exchanged, and delivered. At each interchange: open van, verify seals, exchange bags, get signatures, re-lock. Through bags = no exchange; Transit bags = closed bag of closed bags. Emergencies: arrange alternative transport and intimate all. At destination: hand over all bags, get receipt, submit journal for audit. Journal preserved as permanent record. Computerised as e-MGJ with barcode scanning."
    },
    // ==========================================================================
    // CHAPTER 25 — Mail Bags, Bundles & the Transit Network
    // (Postal Manual Vol V Ch. I Rules 9-A, 14-26; Postal Manual Vol VII Ch. 1-3)
    // ==========================================================================
    {
        id: "ch-25-mail-bags-transit-network",
        examCode: "POSTMAN_MG",
        paper: "Paper II",
        subject: "Postal Manual Vol V & VII",
        syllabusTopic: "Mail Bags, Bundles, Check-Slips & the Transit Network",
        chapterNumber: 25,
        beginnerExplanation: "Between the post office where you post a letter and the post office where it is delivered, the letter travels inside a sealed world of bags within bags. Single letters are first tied into labelled bundles; bundles for the same destination travel inside a mail bag; mail bags travel inside transit bags; and a whole train compartment of bags is watched over by a Mail Guard. Special offices keep this river of mail flowing: transit offices forward bags without even opening them, sorting mail offices open and sort the contents, and record offices supply the empty bags, forms and stationery that every section needs. Learn the bag vocabulary and you can read any RMS conversation like a story.",
        whyThisTopicExists: "India moves over twenty crore mail articles every week across 1.5 lakh post offices. No single office could ever sort that volume for every destination. The Department therefore built a hub-and-spoke network of closed bags: an office only opens the bags addressed to it, and everything else simply flows forward, sealed. This is why Rule 9-A defines a transit office as one that 'receives and sorts bags intended for offices in advance, without opening them' — the word sorts here means arranging whole bags, not letters. Sealed bags also create an unbroken chain of custody: a broken seal instantly reveals exactly which section touched the mail last, which makes fraud traceable.",
        realPostalExample: "A student in Vijayawada posts a birthday card to her grandmother in Guwahati. The Sub-Office ties the card into a labelled bundle for Guwahati, drops the bundle into a mail bag for the Vijayawada Sorting Office, and seals it. The Sorting Mail Office opens that bag, re-bundles the card with other Guwahati-bound letters, and despatches it as a closed bag on the nightly mail train. At every intermediate exchange the Mail Guard simply hands the sealed bag forward — nobody opens it. In Guwahati, the destination Sorting Office finally opens the bag, faces the bundle, and the postman delivers the card. Five kinds of container, one birthday card, zero confusion.",
        visualWorkflow: [
            "Single articles are faced and tied into a labelled bundle with a check-slip on top",
            "Bundles for one destination go into a mail bag, which is locked and sealed",
            "The sending office despatches the closed bag to a Sorting Mail Office or Mail Guard",
            "Transit offices forward whole bags unopened (forward bags) toward the destination",
            "Sorting Mail Offices open only bags addressed to them and re-sort the contents",
            "Empty bags left over are returned to the UBO/DBO through the Record Office",
            "The destination office opens the final bag, delivers to the postman's beat"
        ],
        detailedExplanation: "The unit of movement in the RMS is not the letter — it is the closed bag. Postal Manual Volume V Rule 26 defines a mail bag as a bag containing unregistered and registered articles of the letter mail (letters, postcards, book and pattern packets) and unregistered parcels, with the registered articles protected inside a separate registered bag. Around this core the Manual builds a family of containers, each with its own name: speed post bags, insured bundles and insured bags, parcel bags, registered packet bags, transit bags (a closed bag containing other closed bags), account bags that carry office accounts and cash, and airmail bags marked for air conveyance.\n\nInside every bag, articles travel as labelled bundles (Rule 24). A labelled bundle is a set of articles for one destination, tied together with a check-slip on top (Rule 25). The check-slip is a small label printed on coloured paper, and the colour is a working signal, not decoration: pink for ordinary paid and unpaid bundles, white for ordinary sorting bundles, and blue with the words 'Air Mail' for foreign air mail bundles. A Sorting Assistant who sees blue knows instantly that the bundle must not be delayed, because an aircraft is waiting.\n\nThe offices of the network divide the labour. A transit office (Rule 9-A) is any post office situated on a line of through mail communication which receives bags for offices in advance and forwards them unopened — such bags are called forward bags. Mail Offices (Rule 15) are the stationary offices of the Railway Mail Service, of two kinds: Sorting Mail Offices, which open and deal with the contents of bags addressed to them, and transit Mail Offices, which only receive and forward closed bags. Transit sections (Rule 14) are the travelling equivalents — sets of Sorting Assistants and Mail Guards who work mail on trains between fixed stations.\n\nEvery set and every section is anchored to a Record Office (Rule 16): the stationary RMS office where the work-papers of the attached sections are prepared, checked and placed on record, and which supplies all forms, bags and stationery those sections need. After each trip the empty bags remaining from previous trips are returned to the UBO/DBO (unserviceable/durable bag officers) through the Record Office, so the Department's stock of bags keeps circulating instead of piling up at the far end of a line.\n\nThe vocabulary closes with the people and shifts. A set of a section (Rule 21-A) is the staff detail working a trip; a trip (Rule 22) is one journey of that set; a station (Rule 23) is a place where sorting of articles is done. When the Manual speaks of beats, note the difference: for an RMS section, the beat is the portion of a railway or steamer line over which the section works (Rule 55), whereas for a postman it is the area within which he must perform delivery. Same word, two worlds — a favourite exam distinction.",
        importantRules: [
            {
                ruleNumber: "Postal Manual Vol V, Rule 9-A",
                ruleText: "Any post office situated on a line of through mail communication which receives and sorts bags intended for offices in advance, without opening them, is a transit office; such bags are termed forward bags.",
                plainExplanation: "A transit office never opens passing bags. It only checks labels and pushes them onward — like a railway junction where trains change tracks but nobody boards.",
                source: "Postal Manual Vol V, Chapter I, Rule 9-A"
            },
            {
                ruleNumber: "Postal Manual Vol V, Rule 25",
                ruleText: "A check-slip is a label tied to the top of a labelled bundle, printed on paper of different colours — pink for ordinary paid and unpaid bundles, white for ordinary sorting bundles, and blue with the words 'Air Mail' for foreign air mail bundles.",
                plainExplanation: "Colour = urgency. Pink is routine mail, white is internal sorting, blue means air mail that must catch a flight.",
                source: "Postal Manual Vol V, Chapter I, Rule 25"
            },
            {
                ruleNumber: "Postal Manual Vol V, Rule 26",
                ruleText: "A mail bag is a bag containing unregistered and registered articles of the letter mail and unregistered parcels, the registered articles being enclosed in a registered bag.",
                plainExplanation: "Even inside a mail bag, registered articles get their own inner locked bag — protection inside protection.",
                source: "Postal Manual Vol V, Chapter I, Rule 26"
            },
            {
                ruleNumber: "Postal Manual Vol V, Rule 15",
                ruleText: "Mail Offices are stationary offices of the Railway Mail Service of two kinds — Sorting Mail Offices, which deal with the contents of mail bags addressed to them as well as with closed bags for offices in advance; and Transit Mail Offices.",
                plainExplanation: "Sorting MO = opens bags and sorts letters. Transit MO = only forwards sealed bags. The names tell you the job.",
                source: "Postal Manual Vol V, Chapter I, Rule 15"
            },
            {
                ruleNumber: "Postal Manual Vol V, Rule 16",
                ruleText: "A Record Office is a stationary office of the Railway Mail Service where the work-papers of the sections attached to it are prepared, checked and placed on record, and by which all forms, bags and stationery required for those sections are supplied.",
                plainExplanation: "The Record Office is the 'storekeeper and auditor' of RMS sections — it hands out supplies before a trip and files the work-papers after.",
                source: "Postal Manual Vol V, Chapter I, Rule 16"
            },
            {
                ruleNumber: "Postal Manual Vol V, Rule 55",
                ruleText: "The term beat, used in relation to an RMS section, means the portion of a railway or steamer line over which the section works; used in relation to postal overseers and delivery agents, it denotes the area within which they are required to perform delivery.",
                plainExplanation: "One word, two meanings. For RMS staff a beat is a stretch of railway line; for a postman it is a delivery area. Exams love this exact pair.",
                source: "Postal Manual Vol V, Chapter I, Rule 55"
            }
        ],
        examFocus: [
            "Define transit office and forward bag (Rule 9-A) — bags forwarded without opening",
            "Reproduce the check-slip colour code: pink = ordinary paid/unpaid, white = sorting, blue = Air Mail",
            "Distinguish Sorting Mail Office from Transit Mail Office (Rule 15)",
            "State the Record Office's double role: work-paper record + supply of forms, bags and stationery",
            "List the bag family: mail bag, registered bag, transit bag, account bag, speed post bag, airmail bag",
            "Separate the two meanings of beat — RMS line beat vs postman's delivery beat (Rule 55)"
        ],
        pyqs: [
            {
                year: 2023,
                examCode: "POSTMAN_MG",
                question: "A post office situated on a line of through mail communication which forwards bags for offices in advance without opening them is called:",
                answer: "Transit Office",
                explanation: "Rule 9-A of Postal Manual Vol V defines the transit office; the unopened bags it forwards are called forward bags."
            },
            {
                year: 2022,
                examCode: "MTS",
                question: "The check-slip of a foreign air mail bundle is printed on paper of which colour?",
                answer: "Blue, with the words 'Air Mail'",
                explanation: "Rule 25 of Postal Manual Vol V prescribes pink for ordinary paid/unpaid bundles, white for ordinary sorting bundles and blue for foreign air mail bundles."
            },
            {
                year: 2024,
                examCode: "POSTMAN_MG",
                question: "In the Railway Mail Service, the office which supplies forms, bags and stationery to the sections attached to it is the:",
                answer: "Record Office",
                explanation: "Rule 16 of Postal Manual Vol V — the Record Office prepares, checks and records the work-papers and supplies all stores to its attached sections."
            }
        ],
        memoryTricks: [
            "Bag family tree: 'Letters make Bundles, Bundles make Bags, Bags make Transit bags, and the Mail Guard rides on top.'",
            "Check-slip colours = 'Pink-Paid, White-Work, Blue-Board the plane.'",
            "Transit office = 'Junction station' — trains pass, nobody opens the coach.",
            "Record Office = 'Mama's kitchen' — packs the tiffin (forms, bags, stationery) before the trip and files the tiffin box (work-papers) after.",
            "Beat = 'Rail OR Road': RMS beat is a railway line; postman's beat is a road area."
        ],
        oneMinuteRevision: "Mail moves as closed bags: articles are tied into labelled bundles (check-slip on top — pink ordinary, white sorting, blue air mail), bundles travel in mail bags with registered mail protected inside a registered bag, and bags may travel inside transit bags. Transit offices forward bags unopened (forward bags, Rule 9-A); Sorting Mail Offices open and sort bags addressed to them; Transit Mail Offices only forward. Record Offices prepare and keep work-papers and supply forms, bags and stationery to sections; empty bags return to UBO/DBO. A set works a trip between stations. Beat has two meanings: railway-line stretch for an RMS section, delivery area for a postman."
    },
    // ==========================================================================
    // CHAPTER 26 — Head Postman, the Postman's Book & Delivery Receipts
    // (Postal Manual Vol VI Part III Rules 86-97, 105-110; PO Guide Part I, Clause 48)
    // ==========================================================================
    {
        id: "ch-26-head-postman-postman-book",
        examCode: "POSTMAN_MG",
        paper: "Paper II",
        subject: "Postal Manual Vol VI Part III",
        syllabusTopic: "Head Postman, Postman's Book, Receipts & Responsible Delivery",
        chapterNumber: 26,
        beginnerExplanation: "When a postman walks out of the post office with a bundle of letters, he is not just carrying paper — he is carrying the Department's legal responsibility. Postal Manual Volume VI Part III writes that responsibility down in ink. The postman carries a Postman's Book in which every article issued to him is entered with its number; he must notice and report damaged articles before leaving; he must take a signature for every registered or insured article delivered; he must recover any money due before releasing an article; and if he delivers wrongly, Rule 105 makes him answerable. The Head Postman supervises all of this. Every rule in this chapter exists for one reason: proof — proof of what was issued, proof of what was delivered, proof of what was paid.",
        whyThisTopicExists: "A letter that leaves the counter passes out of the camera's eye — the only witnesses are the postman and the addressee. In a service carrying money orders, insured parcels and registered letters valued in crores, the Department cannot run on trust alone. Volume VI Part III therefore converts the postman into a walking ledger. The Postman's Book (Rule 89) records what he received; receipts (Rules 92-96) record what he handed over; the Head Postman's supervision (Rule 86) checks that entries match reality; and Rule 105 fixes responsibility the moment a mismatch appears. This is why the chapter also punishes detaining articles (Rule 109) and neglect of duty (Rule 110) — the chain of proof must never be broken by carelessness or intent.",
        realPostalExample: "Postman Ravi is issued 38 ordinary letters, 6 registered articles and one e-Money Order for Rs 5,000 at the Guntur HPO counter. The Head Postman enters every registered number into Ravi's Postman's Book and both initial the entries. Ravi notices one parcel with a torn corner — he reports it immediately, and it is re-wrapped and sealed with an official seal before issue, so the damage cannot be blamed on him later. At house number 14, the addressee is illiterate, so his neighbour signs as witness (Rule 97). At house 21, Rs 42 postage is due on a parcel — Ravi collects the money and pastes the postage stamp before delivery (Rule 95). At the last house, the e-Money Order is paid after verifying the payee's identity card. Back at the office, the Head Postman tallies the book, the cash and the receipts. Every article accounted for.",
        visualWorkflow: [
            "The Head Postman issues articles to the postman and enters each registered number in the Postman's Book",
            "The postman examines articles for damage and reports defects before leaving the office",
            "He carries the prescribed forms, receipts book and intimations book for the round",
            "Ordinary letters are delivered to the letter box or hand without charge",
            "Registered and insured articles are delivered only against the addressee's signature on the receipt",
            "Money due (postage, customs, e-Money Order) is realised before the article is released",
            "Undelivered articles are returned the same day with reasons recorded in the Postman's Book",
            "The Head Postman checks the book, cash remittance and receipts at the end of the round"
        ],
        detailedExplanation: "The delivery round begins inside the office, not on the street. Rule 86 makes Head Postmen responsible for the proper distribution of work among postmen and for checking that each man leaves with his book correctly written up. Rule 87 requires every postman to possess a sound knowledge of postal business — the public asks questions at the doorstep, and a wrong answer from a uniformed postman is the Department's wrong answer. Rule 88 lists the forms a postman must carry, and Rule 89 defines the most important of them all: the Postman's Book, in which are entered all registered and insured articles, e-Money Orders and any ordinary articles requiring acknowledgement that are issued for delivery, together with the amounts to be collected on each.\n\nThree protective habits are written into the rules. First, damaged articles must be noticed and reported at the issue counter itself (Rule 91) — a torn parcel reported at the doorstep is the postman's problem, but one reported at issue is the office's problem. Second, addresses on articles handed to the postman are noted so that mis-delivery can be detected (Rule 90). Third, receipts are compulsory: Rule 92 requires receipts for articles issued for delivery, Rule 93 keeps a separate book of receipts for intimations and notices delivered, and Rule 96 demands the addressee's signature on the receipt and acknowledgement for every registered article.\n\nMoney is where the rules become strictest. PO Guide Part I Clause 48 forbids postmen to deliver any article on which money is due — postage, customs duty or any other charge — without receiving immediate payment, and forbids them to deliver any registered or insured letter or parcel without obtaining the signature of the addressee or his agent. A postman cannot be asked to call again to collect money, because he is also forbidden to deviate from his prescribed beat. Rule 95 (realisation of postage before delivery) and Rule 100 (payment of e-Money Orders) carry the same principle onto the electronic platform: verify identity, pay, take receipt, record.\n\nSpecial cases receive special care. Delivery to illiterate addressees (Rule 97) is made through a witness who signs. Insured articles addressed to minors (Rule 99) and money orders addressed to minors (Rule 102) are delivered only to the guardian or per local authorization. Payment to persons without hands or fingers follows the prescribed thumb-impression procedure (Rule 103).\n\nThe chapter ends with accountability. Rule 105 fixes responsibility for the correct delivery of articles and payment of e-Money Orders squarely on the postman concerned; Rule 106 requires losses to be reported immediately; Rule 107 orders undelivered articles to be returned the same day with reasons; and Rules 109 and 110 impose penalties for detaining articles and for neglect of duty. In the modern service, Rule 111 records the Postman Mobile Application, which delivers articles electronically and captures the addressee's image and GPS location — the same chain of proof, now digital.",
        importantRules: [
            {
                ruleNumber: "PM Vol VI Part III, Rule 89",
                ruleText: "All registered and insured articles, e-Money Orders and ordinary articles on which acknowledgment is required, issued for delivery, are entered in the Postman's Book with the amounts to be recovered on each.",
                plainExplanation: "The Postman's Book is the postman's legal diary — what he took, what money he must collect, all in one place before he steps out.",
                source: "Postal Manual Vol VI Part III, Rule 89 (pp. 46-48)"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 48",
                ruleText: "Postmen and other delivery agents are forbidden to deliver any article on which any sum of money is due to the Post Office without receiving immediate payment, or any registered or insured letter or parcel without obtaining the signature of the addressee or his agent; and they are forbidden to deviate from their prescribed beats.",
                plainExplanation: "Three prohibitions in one clause: no credit delivery, no signature-less registered delivery, no leaving the beat to collect money later.",
                source: "Post Office Guide Part I, Clause 48"
            },
            {
                ruleNumber: "PM Vol VI Part III, Rule 91",
                ruleText: "Damaged articles issued for delivery should be noticed by the postman and reported at once, before he leaves the office.",
                plainExplanation: "Report a torn parcel at the counter, not at the doorstep — timing decides whose responsibility the damage is.",
                source: "Postal Manual Vol VI Part III, Rule 91 (p. 48)"
            },
            {
                ruleNumber: "PM Vol VI Part III, Rule 97",
                ruleText: "Delivery to illiterate addressees is made in the presence of a witness who signs the receipt on the addressee's behalf.",
                plainExplanation: "If the addressee cannot sign, a known neighbour or witness signs — the proof of delivery never disappears.",
                source: "Postal Manual Vol VI Part III, Rule 97 (p. 52)"
            },
            {
                ruleNumber: "PM Vol VI Part III, Rule 105",
                ruleText: "The postman is responsible for the correct delivery of all articles and the correct payment of e-Money Orders entrusted to him.",
                plainExplanation: "Once the book is signed, the bundle is his responsibility — deliver rightly or answer for it.",
                source: "Postal Manual Vol VI Part III, Rule 105 (pp. 56-57)"
            },
            {
                ruleNumber: "PM Vol VI Part III, Rules 109-110",
                ruleText: "Penalties are prescribed for postmen detaining articles and for neglect of duty.",
                plainExplanation: "Keeping an article even briefly, or careless delivery, is a punishable service offence — not a friendly warning.",
                source: "Postal Manual Vol VI Part III, Rules 109-110 (p. 58)"
            }
        ],
        examFocus: [
            "State exactly what is entered in the Postman's Book (Rule 89) — registered, insured, e-Money Orders, amounts to recover",
            "Reproduce Clause 48's three prohibitions: no delivery without payment, no delivery without signature, no deviation from beat",
            "Recall the receipt rules — Rule 92 (articles), Rule 93 (intimations and notices), Rule 96 (registered addressee signature)",
            "Handle special cases: illiterate addressee (Rule 97), minors (Rules 99, 102), persons without hands (Rule 103)",
            "Fix responsibility under Rule 105 and the penalties under Rules 109-110",
            "Know Rule 111 — the Postman Mobile Application and electronic proof of delivery"
        ],
        pyqs: [
            {
                year: 2023,
                examCode: "POSTMAN_MG",
                question: "Which document records all registered articles and e-Money Orders issued to a postman for delivery, together with amounts to be recovered?",
                answer: "The Postman's Book",
                explanation: "Rule 89 of PM Vol VI Part III — the Postman's Book is the postman's working ledger for the round."
            },
            {
                year: 2022,
                examCode: "MTS",
                question: "As per PO Guide Part I Clause 48, a postman is forbidden to deliver an article on which money is due:",
                answer: "Without receiving immediate payment of the amount due",
                explanation: "Clause 48 requires immediate realisation; the postman also cannot deviate from his beat to collect money later."
            },
            {
                year: 2024,
                examCode: "POSTMAN_MG",
                question: "Delivery of a registered article to an illiterate addressee is made:",
                answer: "In the presence of a witness who signs the receipt on his behalf",
                explanation: "Rule 97 of PM Vol VI Part III — the witness's signature substitutes for the addressee's, keeping the proof chain intact."
            }
        ],
        memoryTricks: [
            "Postman's Book = 'Take-Money-Return' ledger: what you TAKE, what MONEY you collect, what you RETURN undelivered.",
            "Clause 48 = 'Pay, Sign, Stay': pay before delivery, sign before registered delivery, stay on your beat.",
            "Report damage 'at Issue, not at Doorstep' — one sentence that wins a two-mark question.",
            "Rules 86-97 are the walk OUT of the office; Rules 105-110 are the walk BACK — issue and accountability.",
            "Rule 111 is the phone in his pocket — the Postman Mobile Application digitises the same proof."
        ],
        oneMinuteRevision: "Head Postmen distribute work and check books (Rule 86); postmen must know postal business (Rule 87) and carry prescribed forms (Rule 88). The Postman's Book (Rule 89) lists every registered article, insured article and e-Money Order with amounts to recover. Damaged articles are reported at issue (Rule 91). Receipts: Rule 92 articles, Rule 93 intimations, Rule 96 registered addressee signature. Clause 48: no delivery without immediate payment, no registered delivery without signature, no deviation from beat. Illiterate addressee — witness signs (Rule 97); minors — guardian (Rules 99/102). Rule 105 fixes responsibility; Rules 109-110 penalise detaining articles and neglect. Rule 111: Postman Mobile Application for e-delivery."
    },
    // ==========================================================================
    // CHAPTER 27 — Letter Boxes, Beats & the Village Postman
    // (PM Vol VI Part III Rules 116-118; PM Vol V Rules 54-57; PO Guide Part I)
    // ==========================================================================
    {
        id: "ch-27-letterbox-beat-village-postman",
        examCode: "POSTMAN_MG",
        paper: "Paper II",
        subject: "Postal Manual Vol VI Part III",
        syllabusTopic: "Letter Boxes, Beat Arrangement, Late Letters & the Village Postman",
        chapterNumber: 27,
        beginnerExplanation: "Before a single letter is delivered, three quieter jobs make delivery possible. Someone must empty the letter boxes — including the iron boxes bolted outside walls — on a fixed schedule (the letter-box attendant). Someone must arrange delivery beats so that every street falls into exactly one postman's round, with mail faced and sorted in the same direction for speed. And in villages, one man — the village postman or Gramin Dak Sevak — often combines the jobs of collector, deliverer, bank clerk and information desk. This chapter is about the plumbing of the postal system: letter boxes, beats, the last posting moments ('late letters'), mis-sent mail that must be returned to the correct stream, and the rural postman who is often the only government presence a village sees all day.",
        whyThisTopicExists: "The Post Office promises a collection schedule printed on every letter box. If boxes are cleared late, or if a beat overlaps a neighbour beat, the whole day's mail rhythm collapses — one postman waits for mail another postman has already delivered. So Volume VI Part III assigns letter-box clearance to named attendants on a timetable (Rules 116-118), and Volume V defines facing (Rule 54) and beats (Rule 55) so that sorting and delivery become assembly lines rather than scrambles. The village postman exists for a deeper reason: in a country where the nearest bank branch may be 30 kilometres away, the man who carries letters also carries pensions, DBT credits and savings deposits. His beat is not a route — it is the government's footprint.",
        realPostalExample: "At 5 p.m. in Narsaraopet, letter-box attendant Suresh unlocks the wall box outside the bus stand with the single key held by his office, tips the letters into a leather case, and locks the box again — his fourth clearance of the day at that box. Inside the office, the sorting assistant faces the day's mail: every envelope turned address-side-up, all pointing the same way, so the postmen can read 200 addresses a minute. Postman Krishna's beat covers the market street and exactly the houses on its left side; Postman Ibrahim's beat starts where Krishna's ends. A letter posted for Guntur has arrived in Narsaraopet by mistake — it is marked mis-sent and returned to the correct stream the same day (Rule 57). At the village of Kondiparru, the village postman arrives on his bicycle with letters, a portable savings kit and a pension disbursement list — 40 villagers wait, and for 12 of them he is also their ATM.",
        visualWorkflow: [
            "Letter-box attendants clear outside boxes on a fixed timetable and bring the contents to the office",
            "The received mail is faced — every article turned address-side-up, aligned the same way",
            "The faced mail is sorted beat-wise so each postman receives only his own area's articles",
            "Beats are arranged to be compact, connected and non-overlapping, with natural start and end points",
            "Late letters posted after the scheduled clearance are separately stamped and attached to the correct despatch",
            "Mis-sent and mis-directed articles are re-labelled and returned to the correct stream the same day",
            "The village postman carries delivery, collection, savings and pension work along his rural beat"
        ],
        detailedExplanation: "A letter box is the Post Office's front door to the public, and the Department treats its clearance with the same seriousness as cash handling. Rule 116 of Postal Manual Volume VI Part III prescribes the duties of letter-box attendants: opening boxes at the prescribed hours, keeping the boxes and their surroundings clean, and seeing that no mail remains in a box after the last clearance. Rule 117 extends the duty to outside letter boxes — the stand-alone iron boxes fixed at street corners, markets and railway stations, which are cleared by attendants who must record each clearance. Rule 118 permits letter-box attendants to be employed to carry mails between the office and the boxes or between offices when required. Every box opens with one key pattern, held under strict custody, so that responsibility for any box's contents is never ambiguous.\n\nInside the office, the day's collection is prepared for delivery through two mechanical but critical operations defined in Volume V. Facing (Rule 54) means turning every article address-side-up with the addresses all lying in the same direction, so that a sorter can read hundreds of addresses without flipping a single envelope. The beat (Rule 55), for delivery agents, is the area within which a postman is required to perform delivery — beats are built to be compact, to follow natural street lines, and never to overlap, because an overlap means either double delivery or double confusion.\n\nTime pressure creates its own vocabulary. Late letters are those posted after the hour fixed for the closing of a despatch but before the actual despatch leaves; too late letters are those posted after the last opportunity for inclusion has passed. Rule 56-A requires late letters to be separately stamped and attached to the correct despatch, so a letter that misses the 6 p.m. bag may still catch the 6:15 van. Mis-sent and mis-directed articles (Rule 57) are articles that have reached the wrong office or carry a wrong or incomplete address; they must be re-labelled and returned to the correct stream the same day, because a mis-sent article lying in a tray overnight delays a customer by a full mail cycle.\n\nThe village postman closes the chapter. In rural India the postman — today very often the Gramin Dak Sevak — collects and delivers mail along a beat that may stretch across several hamlets, but he also performs agency work: accepting savings deposits and withdrawals, disbursing pensions and DBT payments, booking money orders, and distributing small savings forms. PO Guide Part I lists 'facilities provided by postmen in rural areas' as an explicit syllabus topic precisely because the village postman is a counter, a bank and a post office moving on two wheels. His honesty and his schedule are the Department's reputation in places where no other government officer ever appears.",
        importantRules: [
            {
                ruleNumber: "PM Vol VI Part III, Rule 116",
                ruleText: "Letter-box attendants must open the boxes at the prescribed hours, keep the boxes and surroundings clean, and ensure no mail remains after the last clearance.",
                plainExplanation: "The box is cleared on a printed timetable — no 'maybe tomorrow' for public mail.",
                source: "Postal Manual Vol VI Part III, Rule 116 (p. 60)"
            },
            {
                ruleNumber: "PM Vol VI Part III, Rule 117",
                ruleText: "Outside letter boxes are cleared by letter-box attendants and a record of each clearance is maintained.",
                plainExplanation: "Street-corner boxes are not forgotten boxes — every clearance is written down.",
                source: "Postal Manual Vol VI Part III, Rule 117 (pp. 60-61)"
            },
            {
                ruleNumber: "PM Vol V, Rule 54",
                ruleText: "Face and facing: the operation of turning articles address-side-up with the addresses lying in the same direction.",
                plainExplanation: "Facing is the two-second-per-letter trick that lets a sorter read a whole tray at a glance.",
                source: "Postal Manual Vol V, Chapter I, Rule 54"
            },
            {
                ruleNumber: "PM Vol V, Rule 55",
                ruleText: "For postal overseers and delivery agents such as postmen and village postmen, the beat denotes the area within which they are required to perform delivery.",
                plainExplanation: "A postman's beat is his territory — compact, non-overlapping, and matched to one sorted bundle.",
                source: "Postal Manual Vol V, Chapter I, Rule 55"
            },
            {
                ruleNumber: "PM Vol V, Rule 57",
                ruleText: "Mis-sent and mis-directed articles must be re-labelled and returned to the correct stream of mail the same day.",
                plainExplanation: "Wrong-office mail is not stored, it is re-routed immediately — a day of delay is a customer lost.",
                source: "Postal Manual Vol V, Chapter I, Rule 57"
            },
            {
                ruleNumber: "PO Guide Part I — Rural facilities",
                ruleText: "Postmen in rural areas provide facilities including collection and delivery of mail, acceptance of savings bank transactions, pension and DBT disbursement, and booking of money orders.",
                plainExplanation: "The village postman is a walking post office + bank branch — that is why his duties are a full syllabus topic.",
                source: "Post Office Guide Part I — Facilities provided by postmen in rural areas"
            }
        ],
        examFocus: [
            "State the letter-box attendant's duties under Rule 116 and the record for outside boxes under Rule 117",
            "Define facing (Rule 54) and explain why addresses are aligned the same direction",
            "Define beat for a postman vs beat for an RMS section (Rule 55) — the classic distinction",
            "Distinguish late letters from too late letters (Rule 56-A)",
            "Explain the same-day disposal of mis-sent and mis-directed articles (Rule 57)",
            "List the facilities provided by the village postman in rural areas (mail, savings, pensions, money orders)"
        ],
        pyqs: [
            {
                year: 2023,
                examCode: "POSTMAN_MG",
                question: "The operation of turning articles address-side-up with addresses in the same direction is called:",
                answer: "Facing",
                explanation: "Rule 54 of Postal Manual Vol V defines facing — the preparation step that makes high-speed sorting possible."
            },
            {
                year: 2022,
                examCode: "MTS",
                question: "Mis-sent articles received in a post office must be:",
                answer: "Re-labelled and returned to the correct stream of mail the same day",
                explanation: "Rule 57 of Postal Manual Vol V — same-day re-routing prevents a full mail-cycle delay for the customer."
            },
            {
                year: 2024,
                examCode: "POSTMAN_MG",
                question: "Which of the following is a facility provided by postmen in rural areas?",
                answer: "Acceptance of savings bank transactions along with mail delivery",
                explanation: "Rural postmen combine mail work with agency work — savings, pensions, DBT and money orders — as prescribed in the PO Guide syllabus topic on rural facilities."
            }
        ],
        memoryTricks: [
            "Letter-box attendant = 'Clock-Key-Clean': clears on the clock, holds the key, keeps the box clean.",
            "Facing = 'All faces one way' — like a class photo where everyone looks at the camera.",
            "Late vs too late: 'Late still makes the train; too late waves from the platform.'",
            "Mis-sent mail = 'Same-day U-turn' — never sleeps overnight in the wrong office.",
            "Village postman = 'POST+': Post + Savings + Pension + Money order, all on two wheels."
        ],
        oneMinuteRevision: "Letter-box attendants clear boxes on a timetable (Rule 116), record outside-box clearances (Rule 117) and may carry mails (Rule 118). Facing turns all articles address-side-up in one direction (V5 Rule 54). A postman's beat is his delivery area; an RMS section's beat is a railway-line stretch (Rule 55). Late letters posted after closing are stamped and attached to the correct despatch (Rule 56-A); mis-sent articles are re-routed the same day (Rule 57). The village postman delivers mail plus savings, pension/DBT and money-order facilities — the government's footprint in rural India."
    },
    // ==========================================================================
    // CHAPTER 28 — Business Hours, Night Post Offices & Mobile Post Offices
    // (PO Guide Part I, Section I, Clauses 3-8)
    // ==========================================================================
    {
        id: "ch-28-business-hours-night-mobile-offices",
        examCode: "MTS",
        paper: "Paper I",
        subject: "PO Guide Part I",
        syllabusTopic: "Business Hours · Night & Mobile Post Offices",
        chapterNumber: 28,
        beginnerExplanation: "Every post office does not stay open all day for everything. The Guide fixes a timetable for each kind of work: enquiries and stamp sales run during the whole working day, the registered-and-insured counter runs about six to seven hours (five on Saturdays, stopping at 3 PM), and the money-order and Savings Bank counters run about five hours (three on Saturdays, stopping at 1 PM). On top of this timetable sit two special facilities. A 'Night Post Office' is an ordinary office whose working hours the Director General has extended up to 8:30 PM and kept open even on Sundays. A 'Mobile Post Office' is a van that moves around a city on a fixed schedule so that people can post late in the evening. Exams love the numbers: 8:30 PM, one shift 10:00 to 17:00 on Sundays, ED offices open a maximum of five hours.",
        whyThisTopicExists: "Post offices serve two different publics with two different clocks. Office-goers can only reach the counter after 6 PM; businesses need to drop bulk mail late at night to catch overnight trains. But keeping every office open late would waste staff and invite robbery risk in empty streets. So the Department created a graded system: normal offices keep fixed business hours; a selected few become Night Post Offices with DG-approved extended hours; and cities with heavy late demand get Mobile Post Offices that roam a published route. The timetable also exists because the counter must close before the mail leaves: the last clearance, the dispatch of bags and the arrival of mails all dictate when counters shut. This is why clause 5 says hours are fixed 'with regard to local convenience and the arrival and departure timings of the mails'.",
        realPostalExample: "A Bangalore software engineer finishes work at 7 PM and remembers his mother's birthday is tomorrow. A normal SO shut its registered counter at 3 PM on Saturday. But the city's Night Post Office is still open: he books an insured letter at 8:10 PM, and it catches the overnight mail. In Madras, a small trader misses his office's last clearance, so he runs to the Mobile Post Office van parked near the market on its evening round, buys stamps, gets a certificate of posting, and hands over his registered letter. Meanwhile in a village, the ED Branch Office opened at 8 AM and closed by 1 PM after five hours, the maximum allowed for extra-departmental agents.",
        visualWorkflow: [
            "Head of Circle fixes each office's working hours around local mail timings (Clause 5)",
            "Enquiry and stamp counters stay open for the entire working hours",
            "Registered/insured/VP/TMO counter: about 6-7 hours weekdays, 5 hours on Saturdays stopping at 3 PM",
            "MO / IPO / Savings Bank counter: about 5 hours weekdays, 3 hours on Saturdays stopping at 1 PM",
            "ED-subordinate offices: open a maximum of 5 hours only",
            "Urgent customers after hours: late-fee posting at selected offices, or Night Post Office (up to 8:30 PM), or Mobile Post Office van",
            "Sundays and PO holidays: everything closed except Night Post Offices (one shift, 10:00 to 17:00)"
        ],
        detailedExplanation: "Business hours (Clause 5). At every Post Office and RMS Office the hours of business with the public and the times of mail delivery and dispatch are 'conspicuously notified' — displayed publicly on a board. All counter work stops precisely at the latest hour fixed; the hours are chosen around local convenience and the arrival and departure of mails. The principal counters and their normal durations are: (a) reference and enquiries, sale of postage stamps and stationery, and grant of certificates of posting — during the entire working hours of the office; (b) booking of registered and insured articles including value-payable articles, parcels and telegraphic money orders — about six to seven hours on weekdays, usually about five hours on Saturdays stopping at 3 PM; (c) issue of money orders, sale and payment of Indian Postal Orders, Savings Bank and Post Office Certificate transactions and payment of telephone bills — about five hours on weekdays, about three hours on Saturdays stopping at 1 PM. Window delivery of registered, insured and VP articles and payment of money orders is usually attended to between the hours fixed for booking the respective classes of articles. Post Offices in charge of extra-departmental agents are kept open for a maximum period of five hours only. Most stationary RMS offices also book registered letter-mail articles, RD articles and sell stamps and stationery during notified hours. At all important offices, posting and registered-letter booking is available for a limited period beyond normal hours on payment of a late fee.\n\nNight Post Offices (Clause 3). The working hours of post offices are generally fixed by the Head of the Circle, but the Director-General may extend the working hours of any post office up to 8:30 PM and keep it open on Sundays as well — such offices are termed 'night post offices' and transact only the business authorised by the DG. During extended hours they will generally book registered articles including VP articles, issue TMOs, and sell IPOs and postage stamps. Savings Bank deposits and sale of cash certificates are available up to 7:00 PM on week days only, and payment of TMOs is effected up to 6:00 PM. On Sundays and National and other PO holidays, night post offices function in restricted working hours — one shift only, from 10:00 to 17:00 hours — with delivery functions entirely suspended, and payment of money orders, Savings Bank work and Post Office Certificates also suspended on those days. Night post offices are indicated in the List of Post Offices published as Part III of the Guide.\n\nMobile Post Offices (Clause 4). Mobile Post Offices functioned at Bombay, Calcutta, Delhi, Madras, Ahmedabad, Nagpur, Hyderabad, Bangalore, Kanpur, Poona, Jaipur and Bhilai Industrial Township. They provide late posting facility in different areas of a city at different timings according to a fixed schedule, excluding insured and VP articles. They remain closed on Sundays and Postal Holidays. They sell stamps and postal stationery, grant certificates of posting, book surface and air-mail registered articles of the letter mail (excluding insured and VP) and air parcels, and accept unregistered letter-mail articles for dispatch. The Mobile Post Offices at Madras and Nagpur were also permitted to book money orders.\n\nSundays and holidays (Clause 7). Except night post offices, all post offices are generally closed on Sundays and PO holidays, with no business transacted, no clearance of street letter boxes and no delivery of mails. Facilities exist for posting letters with the prescribed late fee during specified hours in the letter boxes at RMS offices and selected offices, and in the letter boxes of mail vans of RMS sections — but machine-franked articles must NOT be posted in a post-office letter box or a mail-van letter box. Registered newspapers and packets of registered newspapers are accepted on Sundays and PO holidays without any late fee at Press Sorting Offices, RMS offices and Night Post Offices. RMS offices generally sell stamps and stationery, grant certificates of posting and book registered articles on payment of the usual late fee during specified hours on these days. Stamps, postcards, inland letters and envelopes are also sold at the telegraph branches of combined post-and-telegraph offices during their public hours.\n\nPost Office holidays (Clause 8). The compulsory list: Republic Day (26 January), Independence Day (15 August), Mahatma Gandhi's Birthday (2 October), Idul-Zuha (Bakr-Id), Muharram, Idul-Fitr, Good Friday (Friday before Easter Sunday), Christmas Day (25 December), Budha Purnima, Guru Nanak Birthday and Mahavir Jayanti. In addition, post offices observe holidays on 5 other days which vary from circle to circle.",
        importantRules: [
            {
                ruleNumber: "PO Guide Part I, Clause 3",
                ruleText: "The Director-General may extend the working hours of any post office up to 8:30 P.M. and keep them open on Sundays also. These post offices will be termed 'night post offices' and will transact those transactions which have been authorized by the Director-General.",
                plainExplanation: "Night Post Office = DG's permission + open till 8:30 PM + works on Sundays. During extended hours: registered/VP booking, TMO issue, IPO and stamp sales; SB deposits and cash certificate sales only up to 7 PM on weekdays; TMO payments up to 6 PM.",
                source: "PO Guide Part I, Section I, Clause 3"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 3 (iii)",
                ruleText: "On Sundays and National Holidays as well as other P.O. holidays the Night Post Offices function and observe restricted working hours — one shift only from 10:00 to 17:00 hours. The delivery functions are entirely suspended, as well as payment of Money Orders and Savings Bank and Post Office Certificates.",
                plainExplanation: "Sunday at a night post office: one shift 10 AM to 5 PM, and NO delivery, NO money-order payment, NO Savings Bank work. Remember '10 to 5, no delivery, no MO, no SB'.",
                source: "PO Guide Part I, Section I, Clause 3(iii)"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 5 (ii)",
                ruleText: "Post Offices in charge of extra-departmental agents are kept open for a maximum period of five hours only.",
                plainExplanation: "ED (extra-departmental) offices — now GDS-run Branch Offices — can never be kept open beyond 5 hours a day. A favourite one-mark question.",
                source: "PO Guide Part I, Section I, Clause 5(ii)"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 5 (i)",
                ruleText: "The public business hours are fixed with regard to local convenience and the arrival and departure timings of the mails and all work at the Post Office counters is stopped precisely at the latest hours fixed.",
                plainExplanation: "Hours are not arbitrary — they follow the mail timetable of the town. Counter closing is exact: work stops precisely at the fixed latest hour.",
                source: "PO Guide Part I, Section I, Clause 5(i)"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 7 (a)",
                ruleText: "Except the Night Post Offices all post offices are generally closed on Sundays and P.O. Holidays and no business is transacted with the public. There is also no clearance of street letter boxes or delivery of mails on such days.",
                plainExplanation: "Sunday rule: closed + no street-box clearance + no delivery. Exceptions: night post offices, and late-fee posting in RMS/mail-van boxes; registered newspapers accepted free of late fee at PSO/RMS/Night PO counters.",
                source: "PO Guide Part I, Section I, Clause 7"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 8",
                ruleText: "Post Office holidays: Republic Day, Independence Day, Mahatma Gandhi's Birthday, Idul-Zuha, Muharram, Idul-Fitr, Good Friday, Christmas Day, Budha Purnima, Guru Nanak Birthday, Mahavir Jayanti, plus 5 other days which vary from circle to circle.",
                plainExplanation: "11 fixed holidays + 5 circle-specific days. The three national dates (26 Jan, 15 Aug, 2 Oct) are the most-tested.",
                source: "PO Guide Part I, Section I, Clause 8"
            }
        ],
        examFocus: [
            "State the maximum extended hour for a night post office (8:30 PM) and who authorises it (Director-General)",
            "Recite the Sunday shift of a night post office: 10:00 to 17:00, one shift, delivery/MO/SB suspended",
            "Give the normal counter durations: stamps and enquiries all day; registered/insured/VP/TMO 6-7 hours (Saturdays 5 hours to 3 PM); MO/IPO/SB 5 hours (Saturdays 3 hours to 1 PM)",
            "Remember the five-hour maximum for offices in charge of extra-departmental agents",
            "Name the twelve Mobile Post Office cities and what a mobile office may book (registered letter mail and air parcels, excluding insured and VP)",
            "List the eleven fixed Post Office holidays plus the five circle-varying days"
        ],
        pyqs: [
            {
                year: 2023,
                examCode: "MTS",
                question: "A night post office, on Sundays and Post Office holidays, works in how many shifts and during which hours?",
                answer: "One shift, from 10:00 to 17:00 hours",
                explanation: "Clause 3(iii) of PO Guide Part I: on Sundays and holidays night post offices observe restricted hours — a single shift from 10 AM to 5 PM — with delivery functions, money-order payment and Savings Bank work suspended."
            },
            {
                year: 2022,
                examCode: "PA",
                question: "The working hours of a post office may be extended up to 8:30 P.M. under whose authority?",
                answer: "The Director-General of Posts",
                explanation: "Clause 3: normal hours are fixed by the Head of the Circle (Clause 5), but the extension up to 8:30 PM that creates a 'night post office' is sanctioned only by the Director-General."
            },
            {
                year: 2024,
                examCode: "POSTMAN_MG",
                question: "Which of the following is NOT transacted at a Mobile Post Office?",
                answer: "Booking of insured and value-payable articles",
                explanation: "Clause 4: mobile post offices sell stamps and stationery, grant certificates of posting, book surface/air registered letter-mail articles (excluding insured and VP) and air parcels, and accept unregistered letter mail. Insured and VP articles are expressly excluded."
            }
        ],
        memoryTricks: [
            "Night PO timings ladder: '8:30 open, 7:00 save, 6:00 pay' — counter open till 8:30 PM, SB deposits till 7 PM, TMO payment till 6 PM.",
            "Sunday shift '10-to-5' and the triple suspension 'no D, no M, no S' — no Delivery, no Money order, no Savings Bank.",
            "Counter clock: 'All day stamps, 6-7 register, 5 transact' — enquiries/stamps all day, registered booking 6-7 hours, MO/SB about 5 hours.",
            "Saturday squeeze: '3 PM register, 1 PM bank' — the registered counter stops at 3 PM and the MO/SB counter at 1 PM on Saturdays.",
            "Holidays: remember the national trio 26 Jan / 15 Aug / 2 Oct, then the festivals — and 'plus 5 circle days'."
        ],
        oneMinuteRevision: "Business hours are notified publicly and fixed around mail timings: stamps/enquiries all day; registered-insured-VP-TMO booking 6-7 hours (Saturday 5 hours, stop 3 PM); MO/IPO/SB 5 hours (Saturday 3 hours, stop 1 PM); ED offices maximum 5 hours. Night Post Offices (DG-authorised) stay open up to 8:30 PM and on Sundays — booking registered/VP, issuing TMOs, selling IPOs/stamps; SB deposits to 7 PM weekdays; TMO payment to 6 PM; on Sundays/holidays one shift 10:00-17:00 with delivery, MO and SB suspended. Mobile Post Offices (12 cities) offer late posting per schedule — no insured/VP — closed Sundays/holidays; Madras and Nagpur ones booked money orders. On Sundays everything else closes: no street-box clearance, no delivery; late-fee posting only in RMS/van boxes (never machine-franked); registered newspapers accepted free of late fee at PSO/RMS/Night PO. Holidays: 11 fixed (3 national + 8 religious) + 5 circle-varying days."
    },
    // ==========================================================================
    // CHAPTER 29 — Methods of Address & Certificate of Posting
    // (PO Guide Part I, Section I, Clauses 26-34)
    // ==========================================================================
    {
        id: "ch-29-methods-of-address-certificate-of-posting",
        examCode: "MTS",
        paper: "Paper I",
        subject: "PO Guide Part I",
        syllabusTopic: "Methods of Address · Certificate of Posting · Recall",
        chapterNumber: 29,
        beginnerExplanation: "The Post Office is a machine that reads addresses. If the address is written the way the machine expects — parallel to the length of the envelope, in the lower right half, with the post town in block capitals and the PIN code below it — the letter flies through sorting. If it is scribbled anywhere, the letter stalls. The Guide's 'Method of Address' rules (clauses 26-31) tell you exactly where each line goes and what particulars urban and rural addresses must contain, and even what to write on mail for soldiers (No., Rank, Name, Unit, then 56 APO or 99 APO) and sailors (c/o Fleet Mail Office, Bombay). This chapter also covers the Certificate of Posting (clauses 32-33) — the cheap stamped receipt that proves a servant actually posted your unregistered letters — and the recall of articles (clause 34), by which a sender can withdraw a letter before delivery.",
        whyThisTopicExists: "Delivery failure has one dominant cause: the address. A letter with a vague or half-written address cannot be delivered, cannot be returned (if the sender's address is also missing), and ends up destroyed at the Returned Letter Office. The Department therefore standardised the geometry and content of addresses so that a sorter in another state, who has never heard of your village, can still route the letter using the PIN code and the underlined post town. The Certificate of Posting exists for a different social problem: in the era of servants and messengers, a master handing over fifty letters needed proof they reached the box, not the servant's pocket. The recall rules exist because a letter posted in error (a cheque without signature, a wrong enclosure) should be recoverable before it harms anyone — but only under strict authority, since the Post Office cannot let senders interfere with mail in transit at will.",
        realPostalExample: "Two letters leave Delhi for Andhra Pradesh. The first is addressed: 'Lakshmi, Wife of Chikka Ramudu Dhobi, Bukkapatnam Village, BUKKAPATNAM-515144, Penukonda Taluq, Anantapur District' — the rural order of particulars from clause 26, post town in capitals, PIN below. It is delivered next morning. The second is addressed only 'Lakshmi, Bukkapatnam' — no father's/husband's name, no PIN, no district. This is an indefinite address under clause 29; it cannot be delivered and travels to the Returned Letter Office. Before posting, the sender of the first letter's neighbours — a firm — asked for a Certificate of Posting for three unregistered letters handed to an office boy: they wrote the addresses in ink on the certificate, affixed the fee stamp, entered the number of articles in words at the foot, and the officer on duty obliterated the stamp, impressed the date stamp against each entry and returned the certificate as proof of posting.",
        visualWorkflow: [
            "Sender writes address parallel to the length, lower right half, leaving a 3 cm top margin for stamps and postmarks",
            "Post town written in block letters and underlined; PIN code noted below it (clause 26 b)",
            "Particulars entered in the prescribed order — urban: name, profession, house/street, locality, post box, post town+PIN, district/state; rural: name, father's or husband's name, profession, house, village+firka, PO+PIN, taluk, district",
            "Sender writes own name and address at the lower left with 'From' so undelivered mail can return (clause 30)",
            "Concessional class marked on top: 'Book Post' / 'Blind Literature' / 'Letter' for bulky packets (clause 26 g)",
            "Unregistered letters entrusted to a messenger: obtain Certificate of Posting — ink-written, stamp fee affixed, not more than 3 articles, number in words (clauses 32-33)",
            "Posted in error? Sender applies for recall under clause 34 to the authorised authority before delivery"
        ],
        detailedExplanation: "Where and how to write the address (Clause 26). The address should be written parallel to the length of the cover, in the lower half and towards the right-hand side of the front of the article, leaving a clear margin of at least 3 centimetres at the top for postage stamps and labels, postmarks and other indications. The post town should be noted in block letters, according to the approved spelling in the List of Post Offices, and should be underlined; the PIN Code of the post town should be noted below it.\n\nOrder of particulars. For urban delivery the order is: (i) name of addressee; (ii) profession, if any; (iii) number and/or name of the house and name of the street or road; (iv) name of the locality or mohalla; (v) post box number, if any; (vi) name of the post town and PIN code; (vii) name of the district and state. For rural delivery: (i) name of addressee; (ii) father's or husband's name; (iii) profession, if any; (iv) number of house, if any, along with the name of the street, if any; (v) name of the village and thana/firka/hobli; (vi) name of the post office of delivery and the PIN code; (vii) name of the taluk or tahsil (not necessary if the correct PIN is written); (viii) name of the district and state (not necessary if the correct PIN is written). The district is particularly important where more than one post town bears the same name and the PIN is not noted; if the district name is the same as the post town's, the state should be noted. Indications of route like 'via' should not be given. For foreign articles the address should be in Roman letters and Arabic figures. The sender's address is desirable at the lower left-hand corner of the address side (or on the reverse), with an indication 'From' to prevent confusion with the addressee's particulars. Articles entitled to concessional or free transmission must clearly show the class on the top of the address side — 'Book-Post', 'Blind Literature' — and bulky letter packets that could be mistaken for other classes should bear the indication 'Letter'.\n\nSpecial addressees. Mail for Defence Services personnel of the Army and Air Force must always show No., Rank, Name and Unit, addressed to 56 APO or 99 APO without the addition of any post town (clause 27). Mail for Navy personnel on board INS ships is addressed c/o the Fleet Mail Office, Bombay, with the number, rank and particulars of the addressee and the name of the ship (clause 28).\n\nDefinite versus indefinite addresses (Clause 29). No article will be delivered unless it bears a definite address. Articles addressed to a class of persons rather than a particular person or firm, to initials or figures, to clearly fictitious names, or to a Christian name without a surname, are treated as indefinite — unless they are to the care of a definite person or firm, or specify a definite place of delivery such as a particular house, post box, or street number. Articles addressed merely to a post office, or 'Poste Restante', or to the care of a postmaster, will not be delivered. The Guide's own examples: 'The Chief Secretary to the Govt. of H.P., Ellerslie, Simla' is definite; 'Chief Secretary, Shimla' is not. 'The Occupant, No. 10 Park Street, Calcutta-700016' is definite; 'The non-commissioned officer, Meerut' is not. Articles tendered for registration, insurance, value-payable transmission, or money orders, will not be accepted unless definitely addressed to a particular person or firm — though articles addressed to a person or firm 'care of' a post box in whose name the box stands registered are acceptable, and are returned if no such box exists.\n\nSender's address (Clause 30). Every article should bear, at the bottom lower left-hand corner, the name and address of the sender including PIN, so that undelivered articles can be returned unopened and without delay. This is specially desirable for registered articles and unregistered parcels; a large number of undelivered articles are destroyed every year at the Returned Letter Offices because they contain no clue to the sender, inside or outside. For photographs sent by packet post the sender's name and address should be written on the back of the photograph itself.\n\nCertificate of Posting (Clauses 32-33). The object is to afford the public assurance that letters and articles entrusted to servants or messengers have actually been posted. It does NOT certify that the articles were fully prepaid, does not guarantee same-day dispatch, confers no claim to compensation for loss, damage or delay, and proves nothing about contents. It may be obtained for any postal article for which the post office gives no receipt, on these conditions: the certificate written in ink must be presented to an officer on duty along with the articles, during the hours fixed for grant of such certificates; it must contain an exact copy of the addresses on the articles and have a postage stamp (or stamps) affixed in payment of the prescribed fee — a licensed franking machine impression is accepted; the actual number of articles must be written in words at the foot; no more than three articles may be entered in a single certificate; and each certificate must be presented along with the articles entered in it. The officer on duty, after satisfying himself, obliterates the stamp(s), impresses the date stamp against each entry, indicates the time and date of posting, and returns the certificate. No form containing over-writing, alteration or correction in the total number of articles will be accepted. Certificates can be obtained on plain paper containing the entries and the fee stamps. They are NOT granted for letters posted in train and steamer letter boxes, nor for redirected articles.\n\nRecall of articles (Clause 34). The sender of a postal article posted in India may have it withdrawn from the post, or its address altered, so long as it has not been delivered to the addressee, has not been confiscated or destroyed by competent authorities, and has not been seized under any law. Recall or alteration is ordered only by the Central Government, the Director-General, a Postmaster-General, or such other authorised authority — a first-class Postmaster if the article was posted in his office, or the Superintendent of Post Offices of the area. The application is made by the sender or a person authorised by him in writing, directly or through any post office, accompanied by a statement (which may be in a sealed cover) of the reasons for seeking redelivery; the sealed cover is opened only by the authority empowered to order redelivery. For articles addressed to foreign countries, applications are entertained only for countries notified by the Director-General in the Guide.",
        importantRules: [
            {
                ruleNumber: "PO Guide Part I, Clause 26 (a)-(b)",
                ruleText: "The address should be written parallel to the length of the cover and in the lower half and towards the right-hand side of the front of the article, leaving a clear margin of at least 3 centimetres at the top for the postage stamps and labels, postmarks and other indications. The Post town should be noted in block letters according to the approved spelling and should be underlined. The PIN Code should be noted below.",
                plainExplanation: "Geometry of a good address: lengthwise, lower-right, 3 cm clear at top for stamps and marks; town in BLOCK CAPITALS and underlined; PIN under the town. 'Via' routing hints must not be added.",
                source: "PO Guide Part I, Section I, Clause 26"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 27",
                ruleText: "Mails for Defence Services personnel serving in the Army and Air Force should always be furnished with No., Rank, Name and Unit, and addressed to 56 A.P.O., 99 A.P.O. etc. without the addition of any post town.",
                plainExplanation: "Soldier's mail has a fixed four-line formula — No., Rank, Name, Unit — and goes to APO addresses (56/99 APO). Never add a post town to an APO address.",
                source: "PO Guide Part I, Section I, Clause 27"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 29",
                ruleText: "No article will be delivered by the Post Office unless it bears a definite address. Articles addressed in a general way, to initials or figures, to clearly fictitious names, or to a Christian name without a surname, are regarded as not bearing a definite address unless addressed to the care of some definite person or firm or specifying some definite place of delivery.",
                plainExplanation: "The Post Office delivers to people and places, not to descriptions. 'The Occupant, No. 10 Park Street' is deliverable (definite place); 'Chief Secretary, Shimla' is not (class of person, no place).",
                source: "PO Guide Part I, Section I, Clause 29"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 30",
                ruleText: "Every article should bear on the bottom lower left-hand corner the name and address of the sender including PIN in order that the post office may be able, in case of non-delivery, to return it unopened and without delay.",
                plainExplanation: "The sender's address is the return ticket. Without it, an undeliverable article ends up destroyed at the RLO — thousands are destroyed every year for this single reason.",
                source: "PO Guide Part I, Section I, Clause 30"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 33",
                ruleText: "The certificate of posting written in ink must be presented to an officer on duty along with the articles; it must contain an exact copy of the addresses and have a postage stamp affixed in payment of the prescribed fee; the actual number of articles must be written in words at the foot; no more than three articles should be entered in a single certificate.",
                plainExplanation: "Certificate of Posting = ink + exact address copies + fee stamp (franking accepted) + number in words + maximum 3 articles. Not granted for train/steamer letter-box postings or redirected articles.",
                source: "PO Guide Part I, Section I, Clause 33"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 34",
                ruleText: "The sender of a postal article posted in India may have it withdrawn from the post, or have its address altered, so long as the article has not been delivered, confiscated, destroyed or seized. No article shall be recalled except under the orders of the Central Government, the Director-General, Postmaster-General or such other authorised authority.",
                plainExplanation: "Recall is possible before delivery — but only on the order of high authority (Central Govt, DG, PMG, first-class Postmaster for his own office, or Supdt of Post Offices of the area), applied for with written reasons.",
                source: "PO Guide Part I, Section I, Clause 34"
            }
        ],
        examFocus: [
            "Draw the address geometry: lengthwise, lower right half, 3 cm top margin, town in block capitals underlined, PIN below",
            "Reproduce the order of particulars for urban and for rural addresses, and the two PIN-waivable lines (taluk, district/state)",
            "Give the formula for Defence Forces mail (No., Rank, Name, Unit, 56/99 APO) and Navy mail (c/o Fleet Mail Office, Bombay)",
            "Distinguish definite from indefinite addresses using the Guide's own examples",
            "State the four conditions of a Certificate of Posting and the maximum articles per certificate (three)",
            "Name the authorities who can order recall or alteration of an address under clause 34"
        ],
        pyqs: [
            {
                year: 2023,
                examCode: "PA",
                question: "The address on a postal article should leave a clear margin of at least how much at the top for postage stamps and postmarks?",
                answer: "3 centimetres",
                explanation: "Clause 26(a) requires a minimum 3 cm clear top margin so that stamps, registration labels and date-stamp impressions do not clash with the address."
            },
            {
                year: 2022,
                examCode: "MTS",
                question: "How many articles at the most can be entered in a single certificate of posting?",
                answer: "Three",
                explanation: "Clause 33(c): no more than three articles per certificate, the actual number written in words at the foot, and the certificate presented together with those articles."
            },
            {
                year: 2024,
                examCode: "POSTMAN_MG",
                question: "Mail for Army personnel delivered through Army Post Offices should be addressed to:",
                answer: "56 A.P.O. or 99 A.P.O., with No., Rank, Name and Unit, without any post town",
                explanation: "Clause 27 prescribes the four particulars and forbids adding a post town to APO addresses; Navy personnel on INS ships instead go c/o Fleet Mail Office, Bombay (clause 28)."
            }
        ],
        memoryTricks: [
            "Address geometry: 'Right-down, 3-up' — lower right half of the front, 3 cm clear on top; town in CAPS + underline; PIN below.",
            "Rural order: 'Name-Dad-Job-House-Village-Office-Taluk-District' — father's/husband's name comes second, only in rural addresses.",
            "Soldier's mail: 'No-Rank-Name-Unit, APO' — and never a post town; sailor's mail: 'c/o Fleet Mail Office, Bombay'.",
            "Certificate of Posting: '3-in-ink' — maximum 3 articles, written in ink, addresses copied exactly, number in words.",
            "Recall ladder: 'CG-DG-PMG-FCPMG-SPO' — Central Government, DG, PMG, first-class Postmaster (own office), Superintendent of Post Offices (area)."
        ],
        oneMinuteRevision: "Write addresses lengthwise in the lower right with 3 cm clear on top; post town in block capitals underlined, PIN below; 'via' forbidden. Urban order: name, profession, house/street, locality, post box, town+PIN, district/state. Rural order adds father's or husband's name and village/firka, and drops taluk and district if PIN is correct. Defence mail: No., Rank, Name, Unit, 56/99 APO, no post town; Navy: c/o Fleet Mail Office Bombay. Only definite addresses are delivered; registration/insurance/VP/MO demand definite addresses. Sender's address lower-left 'From' or the article dies at the RLO. Certificate of Posting: ink, exact addresses, fee stamp, max 3 articles, number in words — not for train/steamer boxes or redirects. Recall under clause 34 before delivery, ordered by CG/DG/PMG/authorised first-class PM or SPOs with written reasons."
    },
    // ==========================================================================
    // CHAPTER 30 — Post Boxes, Post Bags & Window Delivery
    // (PO Guide Part I, Section I, Clauses 55-59)
    // ==========================================================================
    {
        id: "ch-30-post-boxes-post-bags-window-delivery",
        examCode: "MTS",
        paper: "Paper I",
        subject: "PO Guide Part I",
        syllabusTopic: "Post Boxes · Post Bags · Window Delivery",
        chapterNumber: 30,
        beginnerExplanation: "Renting a 'post box' means a customer pays the post office to keep a numbered pigeon-hole locker for him, so his mail waits inside the office and he collects it himself whenever he likes — no postman, no waiting at home. Only fully prepaid unregistered letter-mail addressed with the box number is dropped into it; registered, insured and value-payable articles and money orders are still delivered by the postman. A 'post bag' is the deluxe cousin: the renter supplies a bag with a lock and duplicate key, and the office hands the filled locked bag over the counter against a delivery ticket — he can even use the same bag to post his outgoing unregistered mail. 'Window delivery' is the free arrangement where any resident within the postman's beat asks in writing that his articles be kept at the window till he calls.",
        whyThisTopicExists: "Businesses receive fifty letters a day; a home delivery twice a day is useless to them and floods the postman's beat. Firms also send bulk mail out daily. The post box solves both directions at once — mail accumulates securely in the office, and (for bag renters) outgoing mail returns by the same channel. The elaborate conditions in clause 55 exist because a box is a standing risk: mail could be delivered to persons who are not the renter, or a box could be abandoned, misused or its key lost. Hence the application certified by two respectable gentlemen, the non-transferable delivery ticket, the deposit forfeited if the lock and key are not surrendered within 15 days, and the registered notice if the box is not cleared for a week. Every condition in the clause is a small fraud-prevention device.",
        realPostalExample: "A Chartered Accountant firm in Lucknow rents Post Box No. 147 at the Head Post Office. Each morning the sorting assistant drops all fully prepaid unregistered letters bearing 'Post Box No. 147, Lucknow GPO' into the box. A registered summons from the Tribunal never enters the box — the postman carries it to the firm's office and takes a signature. When the firm's volume grows beyond the box, it rents an additional box with the same number (condition 18) so everything fits inside. One monsoon the clerk loses the key: the firm immediately informs the Postmaster and credits the cost of both lock and key — had they stayed silent, the deposit would have been forfeited and the allotment cancelled. The firm also rents a post bag: every evening it hands back yesterday's bag stuffed with fully prepaid unregistered replies for dispatch, saving a trip to the counter for each letter.",
        visualWorkflow: [
            "Applicant applies in the prescribed form to the Postmaster; business nature certified by two respectable gentlemen not connected with him",
            "Rent paid in advance; deposit paid before the key is made over (only at first rental)",
            "Postmaster allots a box number and issues a non-transferable delivery ticket bearing the same number",
            "Sorting staff drop fully prepaid unregistered letter-mail bearing the box number into the box; registered/insured/VP articles and money orders go out by postman",
            "Renter clears the box during business hours (Postmaster may bar clearance up to half an hour before each delivery)",
            "Oversized article: intimation slip placed in the box; renter presents slip + delivery ticket at the delivery department",
            "End of tenancy: lock and key surrendered within 15 days, else deposit forfeited; refund of admissible deposit portion"
        ],
        detailedExplanation: "Post Boxes (Clause 55). Post boxes are available on rent at post offices determined by the Head of the Circle. Only fully prepaid unregistered articles of the letter mail — letters, inland letter cards, postcards, aerogrammes, registered newspapers, book-post articles — bearing the post box number are delivered through the box. Articles addressed to other persons or firms 'care of' the box are not delivered through it, with four exceptions: (i) legitimate personnel of the firm renting the box; (ii) family members and guests of the renter; (iii) trainees or inmates of an institution controlled by a recognised authority; (iv) casual visitors and commercial representatives staying with the renter. The renter may also take delivery through the same box, on a separate fee for each concern, of mail for allied concerns of which he is proprietor or agent. Registered, insured and VP articles and money orders addressed to the renter are delivered or paid through the postman so long as he rents the box; if no box exists in the addressee's name or he has ceased to be a renter, the article is returned to the sender or remitter.\n\nConditions of allotment. The applicant states the exact nature of his business, certified by two respectable gentlemen not connected with him, and furnishes his business address — not insisted upon for Government and semi-Government institutions or parties known to the Postmaster. The Post Office may withdraw a box without notice if information furnished is incorrect or the box is misused. If the renter changes his business address or shifts his office he must inform the Postmaster within seven days, failing which the box may be withdrawn without notice. No renter can demand a particular number, row or position of box. Rent is payable in advance with the application or renewal, is not refundable once allotted (a written claim reaching the Postmaster before allotment may be admitted), and cannot be adjusted against another box. The deposit is paid on allotment before the key is made over, normally only at first rental; it cannot be adjusted against another box's rent or deposit either.\n\nKeys and locks. If the key or lock is lost or damaged, the renter must immediately notify the Postmaster and credit the cost of both lock and key (or of the key alone if only the key is affected); failing this the deposit is forfeited. On crediting the cost, a new lock and key (or key) is supplied. As a security measure the renter may deposit the cost of both even when only the key is lost, and get both renewed. Failure to intimate loss or damage entails cancellation of the allotment. If the lock and key are not surrendered within 15 days of the expiry of the rental period, the deposit is forfeited; if the renter surrenders them within 15 days of expiry without having signified intention not to renew, he may be granted a refund of the portion of the deposit representing the cost of lock and key. Renewal applications must reach the Postmaster before expiry; one received within 15 days after expiry, with the further rent, may be entertained if the delay was for sufficient cause and the same box is still available — otherwise it is treated as a fresh application. The rental period commences from the first day of the month in which the box is allotted; renewals commence from the first day of the following month.\n\nWorking the box. The renter is supplied a delivery ticket bearing the box number, produced on demand, not transferable. He may clear the box any time during business hours, provided the Postmaster may prohibit clearance for not more than half an hour before each delivery to facilitate sorting. For correct delivery the renter should have all letters addressed with the box number in the prescribed form — name, 'Post Box No. …', 'Post Office of Delivery …', PIN — while retaining a full postal address as far as possible, and should have a postal address within the delivery zone of that office (in multi-delivery towns a box may be rented at any office having the facility, with the option to shift when facilities spread). He has no right to delivery through the box of any article addressed to him without the box number. If an article cannot fit the box, an intimation slip is placed inside; the renter presents the slip with the delivery ticket and receives the article from the delivery department. If the renter cannot clear the box (lost key, etc.), articles are delivered at the counter during window-delivery hours on production of the delivery ticket, unless the allotment has been cancelled. If the box is not cleared for a week, the Postmaster sends a notice by registered post requiring clearance; articles still not cleared are delivered through the postman if they bear the renter's address or he has so instructed; failing that they become undeliverable and are disposed of accordingly. Too-frequent registered notices or frequent redirection of box mail amounts to misuse. On giving up the box the renter surrenders the lock and key and receives the admissible refund; no refund if the lock and key are not in working condition. Heavy receivers may rent an additional box on the same terms bearing the same number so that all mail fits inside the cabinet.\n\nPost Bags (Clause 56). The system of delivery in a bag — the bag, lock and duplicate key supplied by the renter — is available at all delivery post offices whether or not the post box system exists. All the post box provisions apply mutatis mutandis except: (a) the locked bag, with the postal articles inside, is handed to the renter or his messenger over the counter on production of the delivery ticket during window-delivery hours; (b) except for bags rented in combination with a post box bearing the same number, the bag may be used by the renter for dispatching to the post office fully prepaid unregistered letters, postcards, inland letter cards, newspapers and packets for posting.\n\nWindow Delivery (Clause 57). Except where the post box system is in force, any person residing within the ordinary beat of the postmen can have all letters and postal articles addressed to him delivered to him regularly at the window of the post office during business hours, free of charge, provided the articles are taken over loose and he makes a written application asking that his mail be retained in the office till called for instead of sent out through the postman.\n\nMessengers from non-daily areas (Clauses 58-59). Persons residing at places not served daily by postmen who send their own messengers regularly can have unregistered articles delivered to the messengers, who pay postage due on unpaid articles unless money is deposited in advance with the office, in which case an account is kept and adjusted at intervals. Registered and insured articles and money orders are delivered to messengers only under clause 60 conditions; VP articles follow clause 43. At the addressee's expense the office provides a bag with a lock in which all articles, receipts, acknowledgements, notices and coupons are placed with a memo of contents — one key stays with the Postmaster, one with the addressee — and the same bag may bring back articles for posting, but never cash. No fee is charged for the use of this bag.",
        importantRules: [
            {
                ruleNumber: "PO Guide Part I, Clause 55 (1)(a)",
                ruleText: "Only fully prepaid unregistered articles of the letter mail bearing the Post Box No. are delivered through post box. Registered, insured, V.P. articles as also money orders addressed payable to the person or firm in whose name the post box stands registered will be delivered/paid through the postman.",
                plainExplanation: "Box = prepaid unregistered letter mail only. Registered, insured, VP and money orders ride the postman even for box renters — the box number never becomes a substitute for personal delivery of accountable mail.",
                source: "PO Guide Part I, Section I, Clause 55(1)"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 55 (4)",
                ruleText: "In the event of the renter of a post box changing his business address or shifting his office, he should invariably inform the Postmaster of the change within seven days, failing which the post box is liable to be withdrawn without notice.",
                plainExplanation: "Seven days is the grace period for reporting an address change — after that the box can be snatched back without notice or reason. Pair it with 15 days for surrendering the lock and key.",
                source: "PO Guide Part I, Section I, Clause 55(4)"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 55 (7)(iv)",
                ruleText: "If the lock and key are not surrendered by the renter to the Postmaster within 15 days of the expiry of the period of rent, or the renting is not renewed within the aforesaid period, the deposit will be forfeited.",
                plainExplanation: "15 days after your rent expires: surrender lock and key, or lose the deposit. Late renewals within 15 days need 'sufficient cause' to be entertained.",
                source: "PO Guide Part I, Section I, Clause 55(7)"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 55 (11)",
                ruleText: "It is open to the renter to clear his post box at any time during the business hours of the post office, provided that the Postmaster may prohibit the clearance of the post box for any period not exceeding half an hour before each delivery.",
                plainExplanation: "Clear your box whenever the office is open — except in a window of at most 30 minutes before each delivery, when sorting needs the boxes undisturbed.",
                source: "PO Guide Part I, Section I, Clause 55(11)"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 56",
                ruleText: "The system of delivery of postal articles in a bag, which along with a lock and duplicate key is to be supplied by the renter, is available at all delivery post offices. These bags, except those rented in combination with a post box with the same number, may be used by the renter for dispatching to the post office fully prepaid unregistered letters, postcards, inland letter cards, newspapers and packets for posting.",
                plainExplanation: "Post bag = renter's own bag + lock + duplicate key. The office hands it over locked, on the delivery ticket, during window hours — and it doubles as an outbound mailbox for prepaid unregistered mail.",
                source: "PO Guide Part I, Section I, Clause 56"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 57",
                ruleText: "Except where the post box system is in force, any person residing within the ordinary beat of the postmen can have all letters and other postal articles received to his address delivered to him regularly, during business hours at the window of a post office, free of any charge, provided the articles are taken over loose and the addressee makes a written application.",
                plainExplanation: "Window delivery is the free, poor man's post box: one written application, mail kept at the counter, collected loose during business hours — available only where the box system is not in force.",
                source: "PO Guide Part I, Section I, Clause 57"
            }
        ],
        examFocus: [
            "State exactly which articles are delivered through a post box and which must still go by postman",
            "List the four c/o exceptions permitted delivery through a renter's box",
            "Remember the numeric anchors: 7 days for address change, 15 days for lock/key surrender and late renewal, half an hour pre-delivery clearance bar, one week uncleared box before registered notice",
            "Explain the deposit, key-loss and cost-crediting mechanics of condition (7)",
            "Distinguish post box from post bag (who supplies the bag, handover over counter, outbound use) and from window delivery (free, written application)",
            "Describe the messenger arrangements of clauses 58-59 for places not served daily, including the no-cash rule for the provided bag"
        ],
        pyqs: [
            {
                year: 2023,
                examCode: "MTS",
                question: "Which of the following articles addressed to a post box renter is delivered through the postman, NOT through the box?",
                answer: "A registered article",
                explanation: "Clause 55(1)(c): registered, insured and VP articles and money orders for the renter are delivered or paid through the postman; only fully prepaid unregistered letter mail bearing the box number goes into the box."
            },
            {
                year: 2022,
                examCode: "PA",
                question: "The renter of a post box must inform the Postmaster of a change of business address within:",
                answer: "Seven days",
                explanation: "Clause 55(4): failure to report within seven days (or furnishing wrong information) makes the box liable to withdrawal without notice and without reason assigned."
            },
            {
                year: 2024,
                examCode: "POSTMAN_MG",
                question: "A post bag rented under clause 56 may be used by the renter for dispatching to the post office:",
                answer: "Fully prepaid unregistered letters, postcards, inland letter cards, newspapers and packets",
                explanation: "Clause 56(2)(b): the outbound privilege belongs to all post bags except those rented in combination with a post box bearing the same number; and only prepaid unregistered mail — never cash or registered articles."
            }
        ],
        memoryTricks: [
            "Box rule: 'Prepaid + unregistered + letter mail + box number' — four ticks or it does not go in; registered family always rides the postman.",
            "Number chain '7-15-½-1': 7 days address change, 15 days key surrender, half-hour clearance bar before delivery, 1 week uncleared triggers the registered notice.",
            "Post bag is 'BYOB' — bring your own bag (plus lock and duplicate key); it is both an inbox and an outbox.",
            "Window delivery is the 'free cousin' — written application, loose collection, only where box system is absent.",
            "c/o exceptions: 'Staff, Family, Hostel, Guests' — firm personnel, family and guests, institution inmates, casual visitors and commercial reps."
        ],
        oneMinuteRevision: "Post boxes are rented under clause 55 at Circle-approved offices: only fully prepaid unregistered letter mail with the box number enters the box (c/o delivery allowed only for firm personnel, family/guests, institution inmates and visiting representatives); registered, insured, VP and money orders still go by postman. Application certified by two respectable strangers; rent in advance, deposit at first allotment; 7 days to report address change; key/lock loss must be notified and cost credited or deposit forfeited; 15 days to surrender lock and key after expiry or deposit is forfeited; renewal late by up to 15 days needs sufficient cause; delivery ticket is non-transferable; clearance barred at most half an hour before each delivery; oversized articles notified by slip; a week uncleared brings a registered notice, then postman delivery, then disposal as undeliverable; a second box with the same number is allowed for heavy mail. Post bags (clause 56): renter-supplied bag, lock and duplicate key, handed over locked on the ticket at window hours, usable for outbound prepaid unregistered mail. Window delivery (clause 57): free, written application, loose collection, within the beat, where box system is absent. Messengers (58-59): postage due payable by messenger or advance account; provided bag carries everything except cash."
    },
    // ==========================================================================
    // CHAPTER 31 — Official Postal Articles & Service Stamps
    // (PO Guide Part I, Section III, Clauses 198-208)
    // ==========================================================================
    {
        id: "ch-31-official-postal-articles-service-stamps",
        examCode: "MTS",
        paper: "Paper I",
        subject: "PO Guide Part I",
        syllabusTopic: "Official Postal Articles & Service Stamps",
        chapterNumber: 31,
        beginnerExplanation: "When the Government itself posts a letter, it does not buy ordinary stamps. It uses 'service postage stamps' and writes 'On India Government Service' (or just 'On Service' for other authorised bodies) on the cover, supported by the signature and official designation of the sending officer. Such articles are 'official postal articles' and travel under the same rates and rules as public mail, with a few exceptions — an official parcel of office files may contain more written communications than a private parcel could. This section also covers the glamorous part: 'camp articles' and 'special bags' for the President, Vice-President, Ministers, Governors and the DG Posts when on tour, whose mail is collected into a dedicated bag that is delivered every day including Sundays and holidays.",
        whyThisTopicExists: "Government runs on paper: returns, files, orders, ballots and judicial records move by post in enormous volume. If every office had to queue for stamps with cash, the machinery would stall, so the Department issues service stamps (prepaid by departments) and permits 'Service Unpaid' superscriptions (postage recovered from the receiving office) for defined cases. But free-flowing official mail invites abuse — officials sending private letters at public cost — hence the mandatory superscription, the full signature and designation, and the rule that a service stamp without the superscription is not recognised. The camp system exists because the President or a Governor cannot have a post town while touring; the Post Office therefore promises delivery 'wherever he may happen to be', on the strength of a tour programme supplied in advance to the postal authority.",
        realPostalExample: "The District Collector of Guntur must send the annual labour report to the Labour Ministry. His office clerk affixes service stamps, writes 'On India Government Service' at the top, and the Deputy Collector signs with his designation in the lower left corner — the article is now an official postal article and passes free of ordinary postage. In the same bag, a clerk erroneously affixes ordinary stamps instead of service stamps on another cover: the Post Office still recognises it as official (clause 202) but reports the irregularity to the officer concerned, and to the Head of the Circle if it recurs. Meanwhile a letter addressed to 'The Governor's Camp, Maharashtra' — no post town — is dropped into the special mail bag held for the Governor on tour, and a registered list inside the bag tallies its registered contents before the bag is delivered at the halt, on a Sunday if need be.",
        visualWorkflow: [
            "Officer decides the article is on official duty/business of the Government body",
            "Superscription written: 'On India Government Service' (Government officials using service stamps) or 'On Service' (other authorised users)",
            "Signature and full official designation entered at the lower left corner of the cover (facsimile stamps may be recognised)",
            "Postage prepaid with service stamps (or franking) — or superscribed 'Service Unpaid' in permitted cases",
            "Counter verifies superscription + signature + designation; service stamps without these are not recognised as postage",
            "Article travels as an official postal article; delivery and redirection governed by the addressee's official designation",
            "High officers on tour: mail addressed 'Camp' flows into the officer's special bag and is delivered all days including Sundays and holidays"
        ],
        detailedExplanation: "Conditions (Clause 198). The rates of postage and conditions of transmission prescribed for non-official articles, including registration, insurance and value-payable rules, apply equally to official postal articles of the same classes. Exception: the clause-145 bar on more than one written communication in a parcel does not apply to an official parcel of office files, provided no single file contains more than one communication of that personal nature added after the file was received. Office files containing notes, orders, drafts and fair copies exchanged between a Government officer and his office may be sent as letters, packets or parcels at the sender's option. Every official postal article, prepaid or not, must bear the superscription 'On India Government Service' when posted by Government officials authorised to use service postage stamps, or 'On Service' when posted by all others so authorised. The superscription must be supported by the signature and official designation, entered at the lower left corner, of the sending officer or of the head clerk, superintendent or other responsible officer to whom dispatch is assigned. Service postcards (stamp embossed with 'Service') need no superscription. Postmasters may recognise generally-known abbreviated designations — but no official can claim such recognition, the designation being properly in full — and may recognise facsimile signature stamps (not graphic productions), with officials responsible for their custody; suspected misuse lets the Postmaster decline the impression and insist on the rules. Printed names are not recognised in lieu of signatures except for official gazettes in open covers posted in bulk by the publication office. Service stamps on an article lacking the prescribed superscription, signature and designation are not recognised as payment of postage. Delivery and redirection of articles superscribed 'On India Government Service' or 'On Service' are governed by the official designation, when given, of the addressee.\n\nUnpaid and insufficiently paid official articles (Clause 199). On delivery of an unpaid postcard, letter card, letter or packet, the prepaid rate is charged; on an insufficiently paid one, only the deficiency. Where it is not advisable to entrust postage stamps to a subordinate official corresponding with a superior, the superior may allow him to post official articles other than parcels without prepayment, the charge falling on the receiving office. Prepayment of postage on parcels is compulsory.\n\nWho may use service stamps (Clause 200). All Government officials except those on leave or retired, in respect of articles relating to their official business. Beyond these, the Guide names a long register of specified offices — Vice-Chancellors and Registrars of listed universities; Presidents and Secretaries of District Educational Councils (Tamil Nadu); the Astronomer in charge of the G.V. Juggarao Observatory; boards and committees (Coal Board, Coffee Board, Silk Board, Rubber Board, Central and State Electricity Boards); the Damodar Valley Corporation; councils (Medical Council, Dental Council, Agricultural Research, Scientific and Industrial Research); the University Grants Commission; Provident Fund Commissioners; the IITs; the National Book Trust; Oil and Natural Gas Commission; Haj Committees; Film Censors' Boards; and — worth remembering — persons entitled to vote by postal ballot under the Representation of the People Act, 1951, every such postal ballot being deemed an official postal article. Local Fund officials (Clause 201) are NOT official correspondence: letters of an officer of a local authority, or of a Government officer acting in a local-fund capacity (President or Secretary of a Local Fund Committee), may not be superscribed 'On India Government Service' — though a Government officer acting as such may use it even when writing about local-fund affairs (the Commissioner writing to the Secretary of a Local Fund Committee).\n\nWrong stamps and mixed correspondence (Clauses 202-203). If an ordinary postage stamp is used instead of a service stamp, the Post Office still recognises the article as official but reports the irregularity to the officer concerned, and to the Head of the Circle if frequent. Letters, postcards and packets posted by Government officers in their official capacity to private individuals or associations are official postal articles prepaid in the usual way — even where they concern the private interests of the addressee — with exceptions for judicial certified copies and purchased books, which may be posted in covers superscribed 'Service Unpaid' and charged on delivery at the prepaid rate, endorsed with the sender's full signature and designation. Conversely, letters sent by private persons to Government officers containing communications required by law or rule — say, a prescribed return — may be superscribed 'Service Unpaid': if not refused and returned unopened, they are charged on delivery at the rate they would have borne had postage been prepaid (not double rates), provided they are addressed to the officer's full official designation and endorsed under the sender's full signature.\n\nPostage due articles (Clause 204). The postage marked due on articles delivered under 'Service Unpaid', 'On India Government Service' or 'On Service' superscriptions is initialed by the Postmaster or another officer authorised by the Head of the Circle; any alteration in the figure amount must be written in words and attested by the full signature of that officer. Government officers are bound to receive and pay any postage due on such articles bearing the sender's full signature. Service stamps are NOT accepted in payment of postage due on such articles.\n\nCamp articles and special bags (Clauses 205-208). To serve the President, Vice-President, Ministers of the Central Government and certain high officers on tour, the Post Office delivers fully prepaid uninsured inland camp articles of the letter mail — registered and unregistered letters, postcards, newspapers, book and pattern packets, official or private — addressed 'Camp' without any post town. So long as the officer is away from headquarters these are enclosed in a special mail bag for him; at headquarters he gets them in the ordinary way. A registered list in every special bag details the registered articles enclosed; the recipient tallies them, signs the list in token of receipt and returns it with the empty bag to the delivering official. Special bags are delivered on all days including Sundays and holidays. The Post Office cannot discriminate between official and private articles or between name-addressed and designation-addressed articles — everything addressed to the camp goes into the bag; articles addressed to a post town go only to that town, and no article, camp-addressed or town-addressed, may be redirected in transit; an article addressed neither to a town nor 'Camp' goes to the officer's headquarters station. Parcels, money orders, insured and value-payable articles and articles bearing charges due cannot be delivered in special bags and must be addressed to a post town; if addressed 'Camp' or without a town, they are liable to be sent to the headquarters station. Camp bags of office files travel under the sender's arrangements: booked as parcel they are charged as a 10-kg parcel plus registration fee and an incidental charge of Rs 16 irrespective of weight (maximum 10 kg), sent by surface without enclosure in other bags; booked as air parcel they are charged at air parcel rates plus registration and an incidental charge of Rs 6; booked as letter mail only the registration fee applies. All charges on parcel/air-parcel camp bags are prepaid in service stamps; the bag carries two labels — an address label and a tag label showing 'To be forwarded loose as Regd. parcel/air parcel/letter mail', the post town filled in by the Post Office — and camp bags are booked and delivered on all days including Sundays and holidays.\n\nTour programmes (Clause 206). Each entitled officer must give the Post Office timely and exact information of movements: a tour programme showing dates and times of starting and arriving at each place, the route, halts, and how each journey will be performed (regular or special train, steamer or boat, carriage, etc.), and whether routing of camp articles through post and closing of special bags is desired and/or conveyance of camp bags between secretariat and camp is required. The programme goes to the postal authority named for each officer — the DG P&T for the President and the Council of Ministers and the Vice-President; the PMG of the circle for each Governor; all Heads of Circle for the Director General of Posts. Alterations en route must be reported at the earliest to the original postal authority and to the listed RMS Superintendents at junction stations. The officer's postal address is the standard form '… Governor's Camp' (e.g., 'Andhra Pradesh Governor's Camp'), and instructions to correspondents should carry a specimen address.",
        importantRules: [
            {
                ruleNumber: "PO Guide Part I, Clause 198 (b)-(c)",
                ruleText: "Official postal articles, whether the postage is prepaid or not, must bear the superscription 'On India Government service' when posted by Government Officials authorized to use service postage stamps or 'On Service' when posted by all others authorized to use service postage stamps, supported by the signature and official designation of the sender. Service stamps affixed to an article which does not bear the prescribed superscription supported by the signature and official designation will not be recognized in payment of postage.",
                plainExplanation: "Three-part ticket to free official postage: superscription + signature + full designation. Miss any one and even genuine service stamps are treated as no postage at all.",
                source: "PO Guide Part I, Section III, Clause 198"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 200",
                ruleText: "All Government officials, except those who are on leave, or have retired from the service, are entitled to use service postage stamps on official postal articles relating to the Government service, official duties or official business of that Government, institution or body.",
                plainExplanation: "Serving officials only — leave or retirement ends the privilege. Beyond Government servants, a long notified list of specified bodies (universities, boards, councils, UGC, IITs…) and postal-ballot voters under the Representation of the People Act, 1951.",
                source: "PO Guide Part I, Section III, Clause 200"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 201",
                ruleText: "Correspondence sent by an officer of a local authority or by an officer of the Government acting in a capacity connected with a local authority is not deemed official correspondence and may not be superscribed 'On India Government Service'.",
                plainExplanation: "Local fund work is NOT India Government service. The Local Fund Committee's President cannot use the superscription — but a Government officer acting as such (like a Divisional Commissioner) may, even on local-fund matters.",
                source: "PO Guide Part I, Section III, Clause 201"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 203 (2)",
                ruleText: "Letters sent by private persons to officers of the Government containing communications which the sender is required by a law or rule to make, if superscribed 'Service Unpaid', will be charged on delivery with postage at the rates to which they would have been liable if the postage had been prepaid and not at double rates, provided the article is addressed to the full official designation and endorsed under the full signature of the sender.",
                plainExplanation: "Citizen-to-Government statutory mail can travel 'Service Unpayed' — single (not double) deficiency-rate charge on delivery — if addressed to the officer's FULL designation and signed in full by the sender.",
                source: "PO Guide Part I, Section III, Clause 203"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 205",
                ruleText: "The Post Office will deliver to the President, Vice-President, Ministers of the Central Government and certain high officers of Government, whenever they may be, fully prepaid uninsured inland camp articles of the letter mail addressed 'Camp' without the addition of the name of any post-town. Special bags will be delivered on all days including Sundays and Holidays.",
                plainExplanation: "Camp mail = prepaid + uninsured + letter mail + addressed just 'Camp'. It rides the officer's special bag, which works 365 days. Parcels, money orders, insured and VP articles stay out — they need a post town.",
                source: "PO Guide Part I, Section III, Clause 205"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 206",
                ruleText: "The tour programme should show the date, with times, on which the officer will start from and arrive at each place to be visited, the route, the halts and how the several journeys will be performed. It is furnished to the DG P&T for the President and his Council of Ministers and the Vice-President, to the PMG of the circle for each Governor, and to all Heads of Circle for the Director General of Posts.",
                plainExplanation: "No tour programme, no camp delivery: the Post Office needs dates, times, route, halts and mode of each journey, lodged with the right authority — DG P&T (President/VP), PMG (Governors), all Heads of Circle (DG Posts).",
                source: "PO Guide Part I, Section III, Clause 206"
            }
        ],
        examFocus: [
            "State the three elements that make an official postal article valid (superscription, signature, official designation) and the consequence of their absence",
            "Reproduce the exception for official parcels of files, and the option to send files as letter, packet or parcel",
            "Distinguish who may and may not use service stamps, including the leave/retirement bar, the notified bodies, and postal-ballot voters",
            "Explain the 'Service Unpaid' flows in both directions with their charging rules (prepaid rate or deficiency, never double)",
            "List the articles eligible for camp delivery and those excluded (parcels, MO, insured, VP, charge-due)",
            "Recall the camp bag charging trio: parcel booking (10 kg + registration + Rs 16 incidental), air parcel (+ Rs 6 incidental), letter mail (registration only)"
        ],
        pyqs: [
            {
                year: 2023,
                examCode: "MTS",
                question: "Service stamps affixed to a postal article which does not bear the prescribed superscription, signature and official designation of the sender are:",
                answer: "Not recognised by the Post Office in payment of postage",
                explanation: "Clause 198(c): the superscription 'On India Government Service'/'On Service' supported by signature and designation is what activates service stamps; without them the stamps have no postal value on that article."
            },
            {
                year: 2022,
                examCode: "PA",
                question: "Which officers' mail is delivered in special bags on all days including Sundays and holidays?",
                answer: "The President, Vice-President, Ministers of the Central Government and certain other notified high officers (including Governors and the DG Posts) when on tour",
                explanation: "Clause 205: fully prepaid uninsured camp articles of the letter mail addressed 'Camp' go into the officer's special bag, delivered every day; registered contents are tallied against the registered list and the signed list returns with the empty bag."
            },
            {
                year: 2024,
                examCode: "POSTMAN_MG",
                question: "A camp bag booked as a parcel is charged with postage payable on a parcel weighing:",
                answer: "10 kg, plus registration fee and an incidental charge of Rs 16, irrespective of the bag's weight (maximum 10 kg)",
                explanation: "Clause 205(4): the parcel-booked camp bag travels by surface, loose with other mail bags, at the 10-kg parcel rate plus registration plus Rs 16 incidental; the air-parcel booking carries a Rs 6 incidental charge instead."
            }
        ],
        memoryTricks: [
            "Validity triangle: 'Say-Sign-Designate' — superscription, signature, official designation; drop one and the service stamps die.",
            "Service Unpaid flows 'down and up the ladder': Government-to-citizen (judicial copies, purchased books) and citizen-to-Government (statutory returns) — both charged single, never double.",
            "Camp eligibility: 'P-U-L-C' — Prepaid, Uninsured, Letter mail, 'Camp' address; everything else (parcel, MO, insured, VP, charge-due) needs a post town.",
            "Camp-bag money: '16 surface, 6 air, 0 letter' — Rs 16 incidental by parcel, Rs 6 by air parcel, nothing extra by letter mail.",
            "Tour programme ladder: 'President to DG P&T, Governor to PMG, DG Posts to every Head of Circle'."
        ],
        oneMinuteRevision: "Official postal articles follow ordinary rates and rules (files-in-parcel exception: one communication per file). Validity needs 'On India Government Service'/'On Service' + signature + full designation; facsimile stamps may be recognised, printed names only for gazettes; without the trio, service stamps are void as postage. Users: serving Government officials (not on leave/retired) plus notified bodies and postal-ballot voters; local-fund officers are out. Unpaid official articles charge the prepaid rate; short-paid only the deficiency; parcel postage always prepaid. Ordinary stamps used by mistake: still official, but reported up. 'Service Unpaid' works both ways — judicial copies and books outward, statutory citizen communications inward — charged at single rates with full designation and full signature; postage due initialed by Postmaster, service stamps never accepted for it. Camp articles (prepaid uninsured letter mail addressed 'Camp') ride special bags delivered all days; registered list tallied and signed back; parcels/MO/insured/VP excluded; camp bags booked as parcel (10 kg + reg + Rs 16), air parcel (+ Rs 6) or letter mail (reg only), prepaid in service stamps with address and tag labels. Tour programmes go to DG P&T (President/VP), PMGs (Governors) and all Heads of Circle (DG Posts)."
    },
    // ==========================================================================
    // CHAPTER 32 — Prohibited Articles: The Complete Guide List
    // (PO Guide Part I, Section IV, Clauses 209-214)
    // ==========================================================================
    {
        id: "ch-32-prohibited-articles-complete-list",
        examCode: "MTS",
        paper: "Paper I",
        subject: "PO Guide Part I",
        syllabusTopic: "Prohibited Articles · Injurious & Dutiable Treatment",
        chapterNumber: 32,
        beginnerExplanation: "Section IV of the Guide is the 'no' list of the Post Office — what can never be posted, what cannot be posted only in certain places, and what happens when a prohibited thing is caught in transit. The ten general prohibitions run from anything sent against any law, through obscene prints, explosives and other dangerous substances, unprotected sharp instruments, noxious living creatures and lottery tickets, to unregistered newspapers, gold coin or bullion above Rs 10,000 in value, and covers whose address side is divided into successive address spaces. Local prohibitions add a second layer: dangerous drugs between places in India, bird skins and feathers to or from Port Blair and Nancowry, and plant material that could carry named pests out of certain states. Caught articles are detained, returned, or forwarded marked 'Doubtful' and opened before the addressee.",
        whyThisTopicExists: "A postal bag is a sealed, shared, moving container: one leaking acid bottle can destroy a thousand letters; one explosive can kill a train-load of people; one packet of seeds carrying a pest can damage a state's agriculture. Prohibitions also enforce the law of the land where enforcement agencies cannot inspect every article — the Post Office becomes the first checkpoint. The graded treatment matters equally: outright prohibition for what is always dangerous; conditional prohibition for what is dangerous only in the wrong hands or wrong place (licensed chemists may post insured drug parcels; Government consignments may move with declarations); and a special procedure for suspected articles — return to sender if clearly prohibited, but forward marked 'Doubtful' for opening in the addressee's presence if only suspected. This protects both the mail and the citizen from arbitrary opening.",
        realPostalExample: "At a Mumbai sorting office the examiner feels a suspicious grinding in a parcel from a watch-parts dealer. Opening it in the prescribed manner he finds loose razor blades wrapped in newspaper — sharp instruments not properly protected, prohibited under clause 209(5): the parcel is detained and the case referred at once for the orders of the Head of the Circle under clause 211. In the same mail, a letter fastened with a pin is detected at the office of posting itself — pins may not fasten covers — so it is returned at once to the sender (had it been caught later, it would go back through the Returned Letter Office with the pins first removed). A third article, suspected of containing undeclared dutiable electronics, is forwarded to the office of delivery marked 'Doubtful' and opened there in the presence of the addressee, customs duty being assessed before delivery is completed.",
        visualWorkflow: [
            "Article presented or intercepted; examiner checks contents against the general prohibitions of clause 209",
            "Local prohibitions of clause 210 applied by origin/destination (drugs, Port Blair bird skins, pest-carrying plants)",
            "Injurious article suspected (likely to injure mails or staff): detained at once, case referred for orders of Head of the Circle (clause 211)",
            "Pins detected at office of posting: returned to sender immediately; detected later: returned via RLO with pins removed",
            "Prohibited (or suspected) under an enactment: returned to sender; if only suspected, forwarded marked 'Doubtful' and opened in the addressee's presence at destination (clause 212)",
            "Imported article with coin, bullion, precious stones, jewellery, gold/silver liable to customs duty: not transmitted until duty is paid",
            "Address-side irregularities (stamp-like marks, expired stamps) under clause 214: article returned to sender"
        ],
        detailedExplanation: "General prohibitions (Clause 209). Ten heads: (1) anything sent in contravention of any enactment in force; (2) any indecent or obscene printing, painting, photograph, lithograph, engraving, book or card, or other indecent or obscene article; (3) any letter, postcard, newspaper, packet or parcel having on it or its cover words, marks or designs of an indecent, obscene, seditious, scurrilous, threatening or grossly offensive nature; (4) any explosive, inflammable, dangerous, filthy, noxious or deleterious substance — with the technical notes: a liquid is inflammable if its flash point is below 200 degrees F when tested per Schedule III of the Petroleum Rules 1937; spirits with flash point of 90 degrees F or below, or of strength greater than about 60 degrees under proof (24 per cent alcohol by volume), turpentine and its products and varnishes of all kinds including lithographic varnish, are inflammable; matches are included in 'explosives' along with the articles defined in the Indian Explosives Act 1884 and the Indian Explosive Substances Act 1908; (5) any sharp instrument not properly protected — pins may not fasten the two halves of a reply postcard or a cover, being liable to injure other mail; (6) any living creatures or other thing noxious or likely to injure postal articles in transmission or postal officers; (7) any ticket, proposal or advertisement relating to a lottery, or matter calculated to induce participation in a lottery — except lotteries organised or authorised by Government where the outside of the article carries the sender's declaration of the authorising notification's particulars and the sender's name and address; (8) newspapers that have not complied with the Press and Registration of Books Act 1867; (9) gold coin or bullion of a value exceeding Rs 10,000 (market value on the date and at the place of posting); (10) all letter-mail articles of which the whole or part of the address side has been marked off into several divisions intended to receive successive addresses (the rotating-address trick to re-use one cover).\n\nLocal prohibitions (Clause 210). Between two places in India: opium and morphia and their preparations, coca leaves, Indian hemp (including charas, bhang and ganja), its extracts and tinctures, and cocaine and allied drugs — subject to Government transactions and recognised exempted medical preparations under the Dangerous Drugs Act 1930. Government consignments can move only by parcel post with a declaration giving consignee and consignor names/designations, detailed contents, and the indent number and date. Licensed chemists may send them by insured parcel post where the State of dispatch does not prohibit, under a permit of the destination State, each parcel accompanied by a declaration of consignee and consignor, detailed contents, permit number and date, and the consignee's licence number or exemption declaration. Port Blair and Nancowry: skins and feathers of all birds other than domestic birds (except ostrich feathers and bona fide natural-history specimens) to or from Port Blair or Nancowry — manufactured articles such as fans and boas included — plus all dangerous drugs and narcotics as defined in the Dangerous Drugs Act 1930. Punjab and Delhi: coca leaves and hemp and preparations thereof. Kutch (a mineral resin, distinct from the district of the same name): transmission out of Jammu & Kashmir except under a special permit of the Conservator of Forests, with a notified list of drugs brought under the Kutch Act (Artimisia Maritima 'Morin', Inula Racemosa 'Poshkar', Pyrethrum, Atropa Belladona, Aconitum Heterophyllum 'Patis', Colchicum, Hyoscyamus Niger 'Bazar Bhang', Lavatera Kashmeriana 'Resha Khatmi', Podophyllum 'Bankakri'). Plant-pest quarantines under the Destructive Insects and Pests Act 1914: articles likely to carry the San Jose scale from Punjab, UP, J&K, Tamil Nadu, West Bengal, Assam, Orissa and Himachal Pradesh; articles carrying Icerya Purchasi from Tamil Nadu, Kerala and Karnataka; bananas from Maharashtra, Kerala and Orissa because of Bunchy Top Mosaic.\n\nTreatment of injurious articles (Clause 211). A postmaster with good reason to suspect that contents are likely to injure the mails or harm postal staff detains the suspected article and refers the case at once for the orders of the Head of the Circle. Articles fastened with pins are returned at once to the senders if the irregularity is detected at the office of posting; if detected subsequently, they are returned through the Returned Letter Office, the pins being first removed.\n\nTreatment of prohibited or dutiable articles (Clause 212). Except where otherwise provided, an article found to contain goods imported or transmitted in contravention of any enactment is returned to the sender; if only suspected to contain such goods, it is forwarded marked 'Doubtful' to the office of destination, where it is opened in the presence of the addressee. Imported articles containing coin, bullion, precious stones, jewellery, articles of gold or silver or other articles liable to customs duty will not be transmitted until the customs duty payable has been paid.\n\nPrejudicial matter (Clause 213). No article will be transmitted which bears, on itself or its cover, matter prejudicial to the maintenance of law and order, in furtherance of the aims of a political party or organisation, or tending directly to cause loss or injury to any community or class of persons; nor any pictorial representation of a proclaimed offender or of a person convicted of an offence, in circumstances inviting admiration or sympathy for the person represented.\n\nAddress-side restrictions (Clause 214). No article is transmitted which has anything written, printed, impressed or attached to its address side likely to be mistaken for postage stamps, or placed so inconveniently near a stamp, or so tending to prevent easy and quick reading of the address, that in the Director-General's opinion it would embarrass the Post Office in dealing with the article. No article bearing a stamp that was once but is not now in use for payment of postage, or any facsimile, imitation, likeness, reproduction or representation of such a stamp, is transmitted. Articles contravening these provisions are returned to the sender.",
        importantRules: [
            {
                ruleNumber: "PO Guide Part I, Clause 209",
                ruleText: "The transmission by the Inland post of the undermentioned articles is prohibited: anything sent in contravention of any enactment; indecent or obscene articles or covers with indecent, obscene, seditious, scurrilous, threatening or grossly offensive matter; explosive, inflammable, dangerous, filthy, noxious or deleterious substances; sharp instruments not properly protected; noxious living creatures; lottery tickets and inducements (Government lotteries excepted with declaration); non-compliant newspapers; gold coin or bullion exceeding Rs 10,000 in value; letter-mail articles with the address side divided for successive addresses.",
                plainExplanation: "The 'big ten'. Learn them as: Against-law, Obscene, Dangerous, Sharp, Alive, Lottery, Newspaper, Gold, Rotating-address — plus the obscene-cover head. Numbers to remember: flash point 200 F, spirits 90 F / 60 under proof, gold Rs 10,000 market value at posting.",
                source: "PO Guide Part I, Section IV, Clause 209"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 209 (7) Note",
                ruleText: "The lottery prohibition will not apply to a lottery organized or authorized by Government, provided there appear on the outside of the postal article a declaration by the sender that the contents relate to a Government-authorized lottery mentioning the particulars of the authorizing notification, and the name and address of the sender.",
                plainExplanation: "Private lottery mail: banned. Government lottery mail: allowed only with an outside declaration quoting the notification's number and date plus the sender's name and address.",
                source: "PO Guide Part I, Section IV, Clause 209(7)"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 210",
                ruleText: "Local prohibitions include: opium, morphia and preparations, coca leaves, Indian hemp (charas, bhang, ganja) and cocaine between two places in India (Government consignments by parcel post with declaration; licensed chemists by insured parcel post with permit); bird skins and feathers (other than domestic, except ostrich feathers and natural-history specimens) to or from Port Blair and Nancowry; coca leaves and hemp to or from Punjab and Delhi; Kutch out of J&K except under permit; and pest-carrying plant material from the notified San Jose scale, Icerya Purchasi and Bunchy Top zones.",
                plainExplanation: "Same article, different legality by geography. Drugs: parcel-post + insured + permits for licensees. Port Blair: bird skins banned. Plant quarantine: three named pests with named source states. Government consignments: declaration with indent number and date.",
                source: "PO Guide Part I, Section IV, Clause 210"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 211",
                ruleText: "In any case in which a postmaster has good reason to suspect that the contents of any postal article are likely to injure the mails or harm the person of any one engaged in the postal service he is directed to detain the suspected article and to refer the case at once for the orders of the Head of the Circle. Articles fastened with pins will be returned at once to the senders, if the irregularity is detected at the office of posting; if detected subsequently, through the Returned Letter Office, the pins being first removed.",
                plainExplanation: "Suspected injurious contents: DETAIN + refer to Head of Circle. Pins: immediate return if caught at posting; via RLO with pins removed if caught later.",
                source: "PO Guide Part I, Section IV, Clause 211"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 212",
                ruleText: "Any postal article found to contain goods being imported or transmitted in contravention of any enactment will be returned to the sender, and if only suspected to contain such goods will be forwarded marked 'Doubtful' to the office of destination where it will be opened in the presence of the addressee. Imported postal articles containing coin, bullion, precious stones, jewellery, articles of gold or silver or other articles liable to customs duty will not be transmitted unless and until the customs duty payable has been paid.",
                plainExplanation: "Confirmed contraband: straight back to sender. Suspected: goes ahead wearing the 'Doubtful' mark and is opened only before the addressee. Dutiable imports: no transmission until duty is paid.",
                source: "PO Guide Part I, Section IV, Clause 212"
            },
            {
                ruleNumber: "PO Guide Part I, Clause 214",
                ruleText: "No article will be transmitted which has anything written, printed, impressed or attached to its address side which is likely to be mistaken for stamps used for the payment of postage, or by inconvenient proximity to any such stamp or by tending to prevent the easy and quick reading of the address, is likely to embarrass the Post Office; nor any article bearing a stamp that was at any time but is not now in use, or a facsimile, imitation, likeness, reproduction or representation of such stamp. Contravening articles are returned to the sender.",
                plainExplanation: "The address side belongs to the address and the postage. Stamp-lookalikes, dead stamps and their reproductions all send the article back to the sender.",
                source: "PO Guide Part I, Section IV, Clause 214"
            }
        ],
        examFocus: [
            "Recite the ten general prohibitions with their two technical anchors (flash point below 200 F; matches are explosives)",
            "Give the gold coin/bullion limit (value exceeding Rs 10,000, market value at date and place of posting)",
            "State the Government lottery exception conditions (outside declaration with notification particulars + sender's name and address)",
            "Distinguish the drug routes: Government consignments (parcel post + declaration with indent number and date) versus licensed chemists (insured parcel post + State permits)",
            "Apply clause 211 correctly: detention and reference to the Head of the Circle for injurious suspects; immediate return versus RLO return for pin-fastened articles",
            "Explain the 'Doubtful' procedure of clause 212 and the customs-duty bar on dutiable imports"
        ],
        pyqs: [
            {
                year: 2023,
                examCode: "MTS",
                question: "Transmission of gold coin or bullion by inland post is prohibited when its value exceeds:",
                answer: "Rs 10,000 (market value on the date and at the place of posting)",
                explanation: "Clause 209(9) sets the Rs 10,000 market-value ceiling; the valuation date and place are those of posting. Above the limit, only insured transmission under clause 17 rules the day — never ordinary letter post."
            },
            {
                year: 2022,
                examCode: "PA",
                question: "A postal article suspected to contain goods transmitted in contravention of an enactment is forwarded to the office of destination marked:",
                answer: "Doubtful",
                explanation: "Clause 212(1): confirmed contraband goes back to the sender; merely suspected articles travel onward marked 'Doubtful' and are opened at destination in the presence of the addressee — protecting both enforcement and the addressee's interest."
            },
            {
                year: 2024,
                examCode: "POSTMAN_MG",
                question: "A postmaster suspects that the contents of an article are likely to injure the mails or harm postal staff. Under clause 211 he must:",
                answer: "Detain the suspected article and refer the case at once for the orders of the Head of the Circle",
                explanation: "Clause 211: detention plus immediate reference upward — the postmaster does not open or destroy on his own authority. Pin-fastened articles follow the separate return rule of the same clause."
            }
        ],
        memoryTricks: [
            "Big ten as 'A-O-D-S-A-L-N-G-R-C': Against-law, Obscene, Dangerous, Sharp, Alive, Lottery, Newspaper, Gold, Rotating address, Cover-obscenity.",
            "Three temperature/value anchors: '200-F flash, 90-F spirits, 10-thousand gold'.",
            "Drug geography: 'Chemists insure, Governments declare' — licensed chemists send drugs by insured parcel with permits; Government consignments go by parcel post with a declaration bearing the indent number and date.",
            "Pins: 'Post-office catch — back at once; transit catch — RLO removes the pins'.",
            "Suspect flow: 'Sure — sender; Shady — Doubtful' — confirmed contraband returns, suspected goes forward marked Doubtful for opening before the addressee."
        ],
        oneMinuteRevision: "Clause 209 prohibits: law-contravening articles, obscene matter (inside or on covers), explosive/inflammable/dangerous/filthy/noxious substances (flash point under 200 F; spirits 90 F or 60 over-proof; turpentine, varnishes; matches count as explosives), unprotected sharp instruments (pins barred), noxious living creatures, lottery material (Government lotteries only, with outside declaration of notification particulars and sender's identity), non-compliant newspapers, gold coin/bullion over Rs 10,000 (market value at posting), and divided-address-side covers. Clause 210 adds local bans: narcotic drugs between places in India (insured parcel + permits for licensed chemists; declaration + indent for Government), bird skins/feathers to and from Port Blair and Nancowry (ostrich feathers and natural-history specimens excepted), coca/hemp for Punjab and Delhi, Kutch from J&K under forest permits, and three pest quarantines (San Jose scale, Icerya Purchasi, Bunchy Top bananas). Clause 211: injurious suspects detained and referred to the Head of the Circle; pin-fastened articles returned at once if caught at posting, else via RLO minus pins. Clause 212: contraband returned; suspects forwarded marked 'Doubtful' and opened before the addressee; dutiable imports held until customs duty is paid. Clause 213 bans prejudicial and political-party matter and glorifying images of offenders; clause 214 bans stamp-lookalikes and dead stamps on the address side — contravention means return to sender."
    },
    // ==========================================================================
    // CHAPTER 33 — Products & Services of India Post (Current Portfolio)
    // (Official India Post website, indiapost.gov.in — as displayed 2026)
    // ==========================================================================
    {
        id: "ch-33-products-services-india-post",
        examCode: "MTS",
        paper: "Paper I",
        subject: "India Post Website",
        syllabusTopic: "Products & Services — Mails, Banking & Remittances, Insurance, Stamps, Business",
        chapterNumber: 33,
        beginnerExplanation: "The exam syllabus itself says 'Products and Services: Mails, Banking & Remittances, Insurance, Stamps and Business (Reference: India Post website)' — so the official website IS the textbook for this topic. In one line: India Post runs the world's largest postal network — 1,64,999 post offices (1,49,385 rural and 15,614 urban) across 23 postal circles and 54 regions — and sells four families of products. Mails: letters, postcards, book post, parcels, Gyan Post and Speed Post (born 1 August 1986). Banking: the nine small-savings schemes plus IPPB. Insurance: PLI (1884, the country's oldest life insurer), RPLI (1995) and the Government's social security schemes. Business: BNPL, Media Post, Direct Post, e-Post and franking solutions for bulk mailers.",
        whyThisTopicExists: "This topic exists because the Department has changed faster than any manual could keep up. The Post Office Act, 2023 replaced the century-old Indian Post Office Act of 1898 and brought the Post Office Regulations, 2024 in its wake; the Registered Parcel service was reborn as 'India Post Parcel (Retail)'; Speed Post gained OTP-based delivery and online booking; the Mahila Samman Savings Certificate arrived in 2023; and the money order became the electronic eMO with a Rs 10,000 ceiling. An examinee who studies only the old guide will quote dead products and old rates. The examiner therefore points at the website — and this chapter compresses what the website says today, with the numbers a question-setter loves: 4% on SB, 8.2% on SCSS and Sukanya, 7.7% on NSC, KVP doubling in 115 months, Speed Post at Rs 47 across the country and Rs 19 local for 50 grams.",
        realPostalExample: "A young family uses almost every product family in one month. The father posts a Gyan Post book to his daughter in a hostel (domestic mail at concessional rate) and a Speed Post document to a court (Rs 47 plus GST, delivered with an OTP verified at the doorstep). The mother opens a Sukanya Samriddhi account for their younger daughter at 8.2% and a Mahila Samman Savings Certificate at 7.5%; her own PPF earns 7.1%. The grandfather, a retired teacher, pays his PLI premium online and receives his pension through the post office's Aadhaar-enabled service. And the family's garment business, posting more than Rs 50,000 of Speed Post a month, takes the cash discount instead of joining BNPL — while their neighbour's firm, crossing only Rs 10,000 a month, signs the BNPL agreement with a bank guarantee and pays its monthly bill by the last day of the following month.",
        visualWorkflow: [
            "Mail family: Letter, Letter Card, Post Card, Book Post, Literature for Blind, Periodical Post, Registered Newspaper, Gyan Post, India Post Parcel (Retail and Last Mile)",
            "Premium family: Speed Post (1 Aug 1986) up to 500 g, 420 x 297 x 24 mm, Rs 47 country / Rs 19 local per 50 g; Speed Post Parcel, Logistics Post, contractual parcels",
            "Guaranteed clock (17 Mar 2026): 24 Speed Post = D+1 documents, 24 Speed Post Parcel = D+1 goods, 48 Speed Post = D+2 — six metros, every pin code, book by 4 PM, Sundays count; missed date = full postage back (claim online in 7 days)",
            "International family: EMS (fastest), letter post to 219 destinations, registration Rs 150 per article (M Bag Rs 750), tracked packets, air/SAL/surface parcels",
            "Banking family: SB 4%, RD 6.7%, TD 6.9-7.5%, MIS 7.4% monthly, SCSS 8.2%, PPF 7.1%, SSY 8.2%, KVP 7.5% doubling in 115 months, MSSC 7.5%, NSC 7.7%; eMO up to Rs 10,000; IPPB and net banking",
            "Insurance family: PLI (1 Feb 1884), RPLI (24 Mar 1995), PMSBY, PMJJBY, APY",
            "Business family: BNPL (bulk = Rs 10,000 Speed Post per month; bill by the 7th; 12% p.a. late penalty; Rs 50,000+ cash discount), Direct Post, Media Post, e-Post, e-Payment, franking solutions",
            "Citizen services: Aadhaar enrolment and updation, PRS railway tickets, POPSK passport services, DakSewa app, helpline 18002666868 (8 AM - 8 PM, IVRS 24x7)"
        ],
        detailedExplanation: "The organisation behind the products. The Department of Posts, trading as India Post, works under the Ministry of Communications and has been 'the backbone of the country's communication' for more than 150 years. Its apex management body is the Postal Services Board — the Chairman and seven Members holding the portfolios of Personnel, Operations, Technology, Financial Services, HRD, Infrastructure, and Service Quality and Marketing; the Additional Secretary and Financial Advisor is a permanent invitee, and a senior Directorate officer serves as Secretary to the Board. The country is divided into 23 postal circles (each co-terminus with a State, with well-known mergers such as Gujarat with Daman and Diu and Dadra and Nagar Haveli, Kerala with Lakshadweep, Maharashtra with Goa, the North East Circle of six states, Punjab with Chandigarh, Tamil Nadu with Puducherry, and West Bengal with Sikkim and the Andaman and Nicobar Islands), each under a Chief Postmaster General; circles split into regions under Postmasters General and then into Postal and RMS Divisions. Besides these 23, the Base Circle caters to the Armed Forces through the Army Postal Service, headed by an Additional Director General in the rank of Major General — its officer cadre comes on deputation from civil posts, and 75 per cent of its other ranks are drawn from the Department of Posts. The network: 1,64,999 post offices — 1,49,385 rural and 15,614 urban — the largest in the world, supported by over 4,17,000 employees and Gramin Dak Sevaks, with 2,265 offices on Core Banking Solutions and 13,352 Aadhaar enrolment and updation centres.\n\nMail products. The domestic family on the website lists Letter, Letter Card, Post Card, Book Post, Literature for Blind, Periodical Post, Registered Newspaper, Gyan Post (concessional book transmission for students and learners), India Post Parcel (Retail) — the old Registered Parcel service reintroduced under this name, every parcel an accountable item, anything over 500 grams or 140 x 90 mm (or roll form 100 mm, length plus twice diameter 170 mm, with 2 mm tolerance) treated as a parcel, maximum 1.5 m length, 3 m length-plus-girth, 35 kg gross weight, postage fully prepaid — and India Post Parcel Last Mile. The premium family is led by Speed Post, introduced on 1 August 1986 for time-bound, secure delivery: a document item may weigh up to 500 grams with dimensions not exceeding 420 mm x 297 mm x 24 mm, and tariffs start at INR 47.00 (GST extra) for anywhere in the country and INR 19.00 (GST extra) local, for consignments up to 50 grams. Its current features include OTP-based secure delivery, online payment, SMS-based delivery notifications, convenient online booking, real-time delivery updates and user registration, with pick-up, Proof of Delivery, insurance and registration as value-added services. Speed Post Parcel, Logistics Post and contractual parcel products complete the premium tier. On 17 March 2026 the Department put a clock on Speed Post — the first time-definite guarantee in its history: 24 Speed Post promises next-day (D+1) delivery of documents and 24 Speed Post Parcel the same D+1 for goods, while 48 Speed Post promises delivery within 2 days (D+2), metro-to-metro across every pin code of New Delhi, Mumbai, Bengaluru, Chennai, Kolkata and Hyderabad. Book before the 4 PM cut-off at identified Post Offices; the premium tiers count calendar days, so Sundays are delivering days; and a missed D+1/D+2 date earns the sender the full postage back, claimed online within 7 days quoting the article number. The guaranteed tiers carry their own retail anchors (w.e.f. 1 August 2026 vide S.O. 4241(E), GST extra): 24 Speed Post opens at INR 38 local and INR 94 inter-metro up to 50 grams, 48 Speed Post at a flat INR 61 for any distance up to 50 grams, and July 2026 brought the first-ever postal definition of a document — paper-like, 500 grams or less, within 420 x 297 x 24 mm. The international tier offers EMS (the fastest documented service worldwide), the basic letter-post family (letters, postcards, aerogramme, printed papers including books and registered newspapers, literature for the blind, and the M Bag of bulk printed matter for one addressee), International Tracked Packet Service, and parcel post in three speeds — air parcel, surface airlifted (SAL) and surface parcel. Letter-post services reach 219 destinations; registration costs Rs 150 per article (Rs 750 per M Bag) above postage. Export of commercial items through the postal channel is supported by the DakGhar Niryat Kendra portals.\n\nBanking and remittances. The Post Office Savings Bank today carries the full small-savings portfolio with the website's current rates: Savings Account 4% per annum; National Savings Recurring Deposit 6.7% (quarterly compounded); Time Deposit 6.9% to 7.5% by period; Monthly Income Scheme 7.4% payable monthly; Senior Citizens Savings Scheme 8.2%; Public Provident Fund 7.1% (compounded yearly); Sukanya Samriddhi Account 8.2% (yearly compounded); Kisan Vikas Patra 7.5% with the amount doubling in 115 months (9 years and 7 months); Mahila Samman Savings Certificate 2023 at 7.5% compounded quarterly; and National Savings Certificate (VIII Issue) 7.7% compounded yearly, payable at maturity; the PM CARES for Children Scheme is administered without a declared rate of interest. Accounts open with the account-opening and KYC forms, PAN and Aadhaar (or listed substitutes — passport, driving licence, voter ID, MNREGA job card, NPR letter; date-of-birth proof is mandatory for Sukanya). Nomination is compulsory at opening and covers up to four individuals; change of nomination costs Rs 50 plus GST. Accounts transfer between CBS offices (and PPF/SSA/SCSS even between bank and post office) for Rs 100 plus GST. Maturity values below Rs 20,000 are paid in cash; Rs 20,000 and above only by account-payee cheque or transfer to a PO Savings Account. ePassbook offers balance enquiry and mini statements online; ebanking and mobile banking allow RD/TD opening, deposits, loans and statements. The money order today is the electronic eMO: a single money order may be issued for a maximum of ten thousand rupees without fractions of a rupee; payment is ordinarily made at the payee's address to the payee or an authorised person; a certificate of payment is issued on request within three months of booking; redirection is free on the payee's request with identity proof; the remitter may stop payment until the delivery office issues the order to the postman, refund then excluding commission; refusal sends the amount back, again excluding commission. India Post Payments Bank (IPPB), net banking, mutual fund products and ECS complete the banking shelf.\n\nInsurance. Postal Life Insurance, introduced on 1 February 1884 as a welfare scheme for postal employees, extended to the Telegraph Department in 1888, and in 1894 to female employees of the P&T Department when no other insurer covered female lives, is the oldest life insurer in the country, holding more than 50 lakh policies as on 31 March 2021. Eligibility has widened to employees of Central and State Governments, Defence and Para-Military services, PSUs, banks, educational institutions, local bodies, professionals (doctors, engineers, chartered accountants, MBAs, lawyers) and employees of companies listed on the NSE and BSE. Rural Postal Life Insurance, introduced on 24 March 1995 after the Malhotra Committee found in 1993 that only 22 per cent of the insurable population was insured and life insurance funds were just 10 per cent of gross household savings, exists to cover the rural public — especially weaker sections and women workers — exploiting the vast rural post-office network at low cost. The Department also distributes the Government's social security schemes PMSBY, PMJJBY and APY.\n\nStamps, philately and retail. Philately is the Department's cultural product — stamps as 'ambassadors of a nation's heritage' — served by the Philately website, philatelic bureaux, the 'Buy Stamps' portal and the SPARSH school programme; distinctive retail offerings include Gangajal (Ganga water delivered) and Holy Blessings. Citizen services bring the Government to the counter: Aadhaar enrolment and updation (13,352 centres), Passenger Reservation System railway tickets, Post Office Passport Seva Kendras with the Ministry of External Affairs, bill collection and sale of forms. The DakSewa app and the customer portal put tracking (Consignment, Money Order, Complaint IDs), postage calculation and e-receipts on the phone; the helpline 18002666868 works 8 AM to 8 PM with IVRS round the clock, 365 days (IPPB queries: 155299). The DIGIPIN initiative gives every address a standard national digital address code.\n\nBusiness services. The Book Now Pay Later (BNPL) scheme extends credit to bulk customers — a bulk customer being anyone giving Rs 10,000 worth of Speed Post business in a calendar month at a Speed Post booking office. The customer applies in the prescribed form, signs an agreement with the designated authority and furnishes a bank guarantee; the contract runs one year, renewable annually. Bills are prepared monthly and raised by the 7th day of the following month, payable in full by the last day of that month; default attracts penalty at 12 per cent per annum from the bill date. A bulk customer who declines credit and pays at booking gets a discount when the month's Speed Post business reaches Rs 50,000 or more. The rest of the business shelf: Direct Post (unaddressed mail), Media Post (advertising on postcards, letters and even mail vans), e-Post (email-to-post hybrid), e-Payment (collect-any-bill platform), franking solutions for machine-made impressions, and Direct Marketing services.\n\nThe legal backdrop. The Post Office Act, 2023 replaced the Indian Post Office Act, 1898, and the Post Office Regulations, 2024 — frequently cited on the current website for parcel and payment rules — now frame the operational detail. Examinees should present guide clauses as the classic rules and website products as the current practice; questions increasingly test the current names and numbers.",
        importantRules: [
            {
                ruleNumber: "India Post website — Speed Post",
                ruleText: "Speed Post was introduced on 1st August 1986. It delivers across the country @ INR 47.00 (GST extra) and Local @ INR 19.00 (GST extra) for consignments up to 50 grams; the document item shall not exceed 500 grams or the dimensions 420 mm, 297 mm and 24 mm in length, breadth and thickness.",
                plainExplanation: "Speed Post numbers to memorise: born 1 Aug 1986; Rs 47 anywhere in India / Rs 19 local, per 50 g, GST extra; 500 g and 420 x 297 x 24 mm document ceiling; OTP-based delivery and online booking today.",
                source: "indiapost.gov.in — Mail Products, Premium Services (accessed 2026)"
            },
            {
                ruleNumber: "S.O. 4241(E) — the 24/48 Speed Post guarantee",
                ruleText: "With effect from 17 March 2026, 24 Speed Post guarantees next-day (D+1) delivery of documents and 24 Speed Post Parcel the same D+1 for goods, and 48 Speed Post guarantees delivery within 2 days (D+2), metro-to-metro across every pin code of New Delhi, Mumbai, Bengaluru, Chennai, Kolkata and Hyderabad, when booked before the 4 PM cut-off at identified Post Offices. A missed D+1/D+2 date entitles the sender to a refund of the full postage, claimed online within 7 days. Retail tariffs w.e.f. 1 August 2026 (GST extra): 24 Speed Post INR 38 local / INR 94 inter-metro up to 50 g; 48 Speed Post INR 61 flat up to 50 g.",
                plainExplanation: "The guaranteed clock, in one breath: 24 = next day, 48 = two days; six metros, every pin code; 4 PM cut-off starts the clock; Sundays count; miss the date and the full postage comes back — claim online within 7 days. Anchors: 38 local / 94 inter-metro (24), 61 flat (48), per 50 g, GST extra.",
                source: "Department of Posts — S.O. 4241(E) and the India Post website's 24/48 Speed Post pages (accessed 2026)"
            },
            {
                ruleNumber: "India Post website — eMO",
                ruleText: "The maximum amount for which a single money order may be issued shall not exceed ten thousand rupees and shall not include a fraction of a rupee. Payment shall ordinarily be made at the address of the payee, to the payee or any person authorized by the payee. A certificate of payment is issued on request within three months from the date of booking.",
                plainExplanation: "eMO anchors: Rs 10,000 ceiling, no fraction; home delivery to payee or authorised person; payment certificate available for three months from booking; free redirection; stop-payment only until the postman gets the order.",
                source: "indiapost.gov.in — Money Remittance (accessed 2026)"
            },
            {
                ruleNumber: "India Post website — POSB rates",
                ruleText: "Current interest rates: SB 4%; RD 6.7% quarterly compounded; TD 6.9%-7.5% by period; MIS 7.4% payable monthly; SCSS 8.2%; PPF 7.1%; SSA 8.2%; KVP 7.5%, amount doubling in 115 months; Mahila Samman Savings Certificate 7.5% quarterly compounded; NSC (VIII Issue) 7.7% payable at maturity.",
                plainExplanation: "The website's own rate table — the fastest multi-mark question bank on this topic. Maturity below Rs 20,000 in cash, Rs 20,000 and above by cheque or credit to PO Savings Account; nomination up to four people; transfer fee Rs 100 + GST.",
                source: "indiapost.gov.in — Banking Services, Saving Schemes (accessed 2026)"
            },
            {
                ruleNumber: "India Post website — PLI and RPLI",
                ruleText: "PLI was introduced on 1st February 1884 as a welfare scheme for postal employees, extended to the Telegraph Department in 1888 and to female employees in 1894 — the oldest life insurer in the country with more than 50 lakh policies as on 31.03.2021. RPLI was introduced on 24.03.1995 following the Malhotra Committee's finding that only 22% of the insurable population was insured, to provide insurance cover to the rural public, especially weaker sections and women workers.",
                plainExplanation: "Dates to bank: PLI 1884 (oldest insurer), women covered 1894; RPLI 1995 after Malhotra (1993) — '22% insured, 10% of savings'. PLI today covers Government, Defence, PSUs, banks, institutions, professionals and NSE/BSE-listed company employees.",
                source: "indiapost.gov.in — Insurance Services, PLI and RPLI pages (accessed 2026)"
            },
            {
                ruleNumber: "India Post website — BNPL",
                ruleText: "Bulk customer is anyone providing Rs. 10,000 worth of speed post business in a calendar month at a Speed Post booking office. The BNPL bill is raised by the 7th day of the following month and payable in full on or before the last day of the month in which it is raised; default attracts penalty at 12% per annum from the bill date. Cash customers get a discount when the month's Speed Post business is Rs 50,000 or more.",
                plainExplanation: "BNPL arithmetic: 10,000 qualifies, bank guarantee secures, bill by the 7th, pay by month-end, 12% p.a. penalty if late; skip credit and cross 50,000 for the discount instead.",
                source: "indiapost.gov.in — Business Services, BNPL overview (accessed 2026)"
            },
            {
                ruleNumber: "India Post website — Organisation",
                ruleText: "The Postal Service Board comprises the Chairman and seven Members holding the portfolios of Personnel, Operations, Technology, Financial Services, HRD, Infrastructure and Service Quality & Marketing; the Additional Secretary and Financial Advisor is a permanent invitee. The whole country is divided into 23 postal circles, each headed by a Chief Postmaster General; besides these, the Base Circle caters to the Armed Forces and is headed by an Additional Director General, Army Postal Service, in the rank of a Major General.",
                plainExplanation: "Current organisation numbers: PSB = 1 + 7 (+AS&FA invitee); 23 circles + the Base Circle; APS led by a Major General-rank Additional DG with 75% of other ranks from the Department; 1,64,999 post offices — 1,49,385 rural, 15,614 urban.",
                source: "indiapost.gov.in — Our Organisation (accessed 2026)"
            }
        ],
        examFocus: [
            "Quote the network numbers: 1,64,999 post offices, 1,49,385 rural and 15,614 urban, 23 circles and 54 regions, largest network in the world",
            "Recite Speed Post's launch date (1 August 1986), 50-gram tariffs (Rs 47 country / Rs 19 local, GST extra), 500-gram and 420 x 297 x 24 mm document limits",
            "State the 24/48 Speed Post guarantee: launched 17 March 2026 — 24 Speed Post D+1 (documents and parcels), 48 Speed Post D+2, six metros metro-to-metro, 4 PM booking cut-off, Sunday delivery, full postage refund on a missed date (claim online within 7 days), tariffs 38/94 (24) and 61 flat (48) per 50 g w.e.f. 1 Aug 2026 (S.O. 4241(E))",
            "Reproduce the current POSB rate table from the website, and KVP's 115-month doubling",
            "State the eMO ceiling (Rs 10,000, no fractions) and the payment-certificate window (three months)",
            "Give PLI's 1884 origin story with the 1888 and 1894 extensions and RPLI's 1995 Malhotra Committee background (22% insured, 10% of household savings)",
            "Compute BNPL eligibility (Rs 10,000 per month), billing (by the 7th), penalty (12% per annum) and the Rs 50,000 cash-discount alternative"
        ],
        pyqs: [
            {
                year: 2023,
                examCode: "MTS",
                question: "As per the current India Post website, what is the maximum amount for which a single money order (eMO) may be issued?",
                answer: "Ten thousand rupees, without any fraction of a rupee",
                explanation: "The Money Remittance page of indiapost.gov.in fixes the single money-order ceiling at Rs 10,000 excluding fractions — the classic money-order limit carried into the electronic era."
            },
            {
                year: 2022,
                examCode: "PA",
                question: "Under the BNPL scheme, a bulk customer is one who provides Speed Post business worth at least:",
                answer: "Rs 10,000 in a calendar month at a Speed Post booking office",
                explanation: "The BNPL overview defines the qualifying threshold at Rs 10,000 per calendar month; credit then requires an agreement and bank guarantee, with bills raised by the 7th of the following month and 12% per annum penalty on default."
            },
            {
                year: 2024,
                examCode: "POSTMAN_MG",
                question: "Postal Life Insurance, the oldest life insurer in India, was introduced in the year:",
                answer: "1884 (1 February), as a welfare scheme for postal employees",
                explanation: "PLI began on 1 February 1884 for postal staff, reached Telegraph employees in 1888 and covered female employees in 1894; RPLI followed only in 1995 on the Malhotra Committee's recommendations."
            }
        ],
        memoryTricks: [
            "Network ladder: '1-64-9-9-9: 23 circles, 54 regions' — 1,64,999 offices in 23 circles with 54 regions; '149 rural, 15 urban' in thousands.",
            "Speed Post: '86-47-19-500' — launched '86, Rs 47 country, Rs 19 local, 500 grams; and the sheet '420 x 297 x 24'.",
            "The guaranteed clock: '24 tomorrow, 48 day-after' — six metros, 4 PM cut-off, Sundays count, miss it and the postage returns (7 days to claim online); prices '38-94-61' per 50 g.",
            "Rate champions: '8.2 twice' — SCSS and Sukanya at 8.2%; '7.7 at maturity' NSC; 'KVP doubles in 115' months; 'SB stays 4'.",
            "Insurance dates: '1884-1888-1894-1995' — PLI, telegraph, women, RPLI; and Malhotra's '22-10' (22% insured, 10% of savings).",
            "BNPL: '10 to enter, 7th to bill, 12 to punish, 50 to reward' — Rs 10,000 entry, bill by the 7th, 12% penalty, Rs 50,000 discount route."
        ],
        oneMinuteRevision: "India Post: Ministry of Communications; PSB of Chairman + 7 Members (Personnel, Operations, Technology, FS, HRD, Infrastructure, SQ&M) with AS&FA as permanent invitee; 23 circles + Base Circle (APS under a Major-General-rank Additional DG, 75% other ranks from DoP); 1,64,999 offices (1,49,385 rural, 15,614 urban), 4,17,000+ employees and GDS. Mails: Letter, Letter Card, Post Card, Book Post, Literature for Blind, Periodical Post, Registered Newspaper, Gyan Post, India Post Parcel Retail (over 500 g or 140 x 90 mm; 1.5 m length, 3 m girth, 35 kg) and Last Mile; Speed Post since 1 Aug 1986 — Rs 47 / Rs 19 per 50 g GST extra, 500 g, 420 x 297 x 24 mm, OTP delivery; plus the guaranteed clock since 17 Mar 2026 — 24 Speed Post D+1, 48 Speed Post D+2, six metros every pin code, 4 PM cut-off, Sundays count, missed date = full postage back within 7 days online, tariffs 38 local / 94 inter-metro (24) and 61 flat (48) per 50 g w.e.f. 1 Aug 2026 (S.O. 4241(E)); international EMS + letter post to 219 destinations, registration Rs 150 (M Bag Rs 750). Banking: SB 4, RD 6.7, TD 6.9-7.5, MIS 7.4, SCSS 8.2, PPF 7.1, SSY 8.2, KVP 7.5 doubling in 115 months, MSSC 7.5, NSC 7.7; nomination up to 4; maturity under Rs 20,000 in cash; transfer Rs 100 + GST; eMO up to Rs 10,000. Insurance: PLI 1884 (oldest insurer; 50 lakh+ policies), RPLI 1995 (Malhotra: 22% insured, 10% of savings), PMSBY-PMJJBY-APY. Business: BNPL (Rs 10,000/month; bill by 7th; 12% p.a. penalty; Rs 50,000+ discount), Direct Post, Media Post, e-Post, e-Payment, franking. Retail: Aadhaar (13,352 centres), PRS, POPSK, Gangajal, SPARSH philately, DakSewa app, helpline 18002666868. Legal frame: Post Office Act 2023 replacing the 1898 Act, with Post Office Regulations 2024."
    },
    // ==========================================================================
    // CHAPTER 34 — The Definitions Dictionary: Postal Manual Vol V, Chapter I
    // (Postal Manual Volume V, Chapter I, Rules 1-57-A)
    // ==========================================================================
    {
        id: "ch-34-definitions-dictionary-vol5",
        examCode: "MTS",
        paper: "Paper I",
        subject: "Postal Manual Vol V",
        syllabusTopic: "Definitions — Rules 1 to 57-A (the complete dictionary)",
        chapterNumber: 34,
        beginnerExplanation: "Postal Manual Volume V opens with a dictionary — 57 numbered definitions that name every unit, bag, bundle and slip of the mail machine, and the exam spends a full seven questions of Paper I Part-A on it. Learn them as four shelves. Shelf one, people and offices: Postmaster-General, Superintendent, Head Office, GPO, Sub-Office, Branch Office, Sorting Office, TMO, Record Office and the rest. Shelf two, the travelling side: RMS itself, Transit Sections, Mail Offices, sets, trips, beats, changing stations and connecting sections. Shelf three, the bag family — from the labelled bundle and its check-slip through mail bags, registered bags, insured bags, parcel bags, transit bags, account bags, cash bags, special bags and camp bags, with Speed Post bags and airmail bags beside them. Shelf four, the paperwork: A orders and B orders, due mail and sorting lists, work-papers, face and facing, late and too-late letters, mis-sent and mis-directed articles, and trial cards.",
        whyThisTopicExists: "The mail network is a single machine made of thousands of offices and hundreds of moving parts; it can only run if every officer means exactly the same thing by 'set', 'trip', 'beat', 'due bag' and 'unusual mail'. A bag wrongly counted as 'due' would be hunted as lost when it is simply not made up that day; an article wrongly called 'mis-sent' instead of 'mis-directed' goes back to the wrong office for correction. Chapter I of Volume V therefore fixes the vocabulary before Volume V teaches any procedure — and the exam, knowing this, tests the vocabulary directly. Modern definitions ride the same shelf: V-SAT and ESMO centres for satellite money orders, the Hybrid Mail Service, AMPCs and CRCs for machine and computer sorting, Nodal POs and the Kendriya Bag Unit that spares every city office from bagging for every destination.",
        realPostalExample: "Follow one evening through the dictionary. At Nagpur RMS, Set No. 1 (the establishment of sorting assistants working together, numbered from zero hours) faces a tray of articles address-side up, all turned one way — facing (Rule 54) — and ties up paid station articles for Wardha: over fourteen, so a station bundle with a pink check-slip goes on top (Rules 24-25); sorting articles for far offices get a white slip, two blue diagonal pencil lines marking them express. The bundle travels in a mail bag to Bhusaval, a changing station (Rule 40) where the mails of one transit section are handed to another; the sections concerned are connecting sections because one works in a train that meets the other's (Rule 41). At Madras, 350 bags await Howrah: instead of letting four intermediate sections handle them, the TMO loads and locks them in a mail-van partition — a Cage TB (Rule 44-A) — opened only by the Mail Agent at Howrah. A letter that missed the closing hour but carried the late fee is a late letter (Rule 56-A); one without the fee is 'too late', stamped and detained. The Superintendent alters the sorting list by an A order (Rule 46) and instructs staff by a B order (Rule 47) — 'TB' prefixed when it concerns camp bags.",
        visualWorkflow: [
            "Offices define the network: HO / GPO / SO / BO (Rules 5-8), Sorting Office, TMO, Sorting sub-office, Nodal PO, KBU, RLO, Transcription Centre (Rules 9-12-B)",
            "RMS units carry the mail: Transit Sections under Mail Guards (Rule 14), Sorting and Transit Mail Offices under HSAs and Mail Agents (Rule 15), CMO/BMC for bulk mailers of 5000 unregistered or 250 registered articles (Rule 15-A)",
            "Records support them: Record Office, Head Record Office, Sub-Record Office, Bag Offices UBO/DBO/CBO/Central (Rules 16-18-A)",
            "Sets and journeys: Set of a section works both directions (A-26/Set 4); set of a Mail Office numbered from zero hours (Nagpur RMS/1), Batch A and B on alternate nights; out-trip and in-trip (Rules 21-A-22)",
            "Bundles and bags: labelled bundle with pink/white/blue check-slips (Rules 24-25-A); mail bag, airmail bag, registered bundle/bag, Speed Post bag, insured bundle/bag, parcel bag, registered packet bag, transit bag, account bag, BO bag, cash bag, special bag, camp bag (Rules 26-37-A)",
            "Orders and lists rule the work: A orders change sorting lists, B orders guide duties (T-prefixed for camp bags); due mail and sorting lists; due vs unusual mails (Rules 46-53)",
            "Quality terms close the dictionary: face and facing, beat, camp correspondence, late and too-late letters, mis-sent vs mis-directed, trial cards (Rules 54-57-A)"
        ],
        detailedExplanation: "People and offices. Rule 1: 'Postmaster-General' means a Principal Chief Postmaster-General, Chief Postmaster-General, Regional Postmaster-General or a Director of Postal Services, and any other officer exercising those powers. Rule 2: Railway Mail Service is the service responsible for the carriage of mails by rail, road, river and air and for the collection and distribution of mails received from Post Offices by Mail Offices and sections. Rule 4: the Superintendent of Post Offices or of RMS is the chief officer of a division, immediately subordinate to the Head of Circle or Region; 'Superintendent' in the manual includes Senior Superintendents and a first-class Postmaster unless the context says otherwise. Rules 5-8 define the post-office pyramid: the Head Office is the main office of account for its group of sub and branch offices (officer-in-charge: Head Postmaster); the first-class Head Office at the headquarters of the Head of a Circle is the General Post Office (first-class under a Senior Time Scale Chief Postmaster, second-class under a Group B officer); the Sub-Office is subordinate to and in account with a Head Office (Sub-Postmaster; a town sub-office sits in the same town as its HO); the Branch Office is of lower status, in direct account with a Head or Sub-Office termed its accounts office (Branch Postmaster; a town branch office similarly). Rule 5-A to 5-C add the technology layer: V-Sat Stations (important HPOs transmitting money orders by Very Small Aperture Terminal), ESMO extension counters booking money orders through V-SAT stations, and the Hybrid Mail Service carrying electronically transmitted written material between computer terminals for delivery to one or more addressees.\n\nMail-side offices. Rule 9-A: a Transit Office is any post office on a line of through mail communication which receives and sorts bags intended for offices in advance without opening them — the unopened bags are 'forward bags', and the device reduces the number of loose bags. Rule 9-B: the Transit Mail Office is an RMS branch where closed bags are received and dispatched and no letter sorting is done, in charge of a Mail Agent or Mail Guard, working in sets (Bangalore City TMO Set No. 1, 06.00 to 14.00; night sets work alternate nights in two batches). Rule 9-C: Computerized TMOs handle the work with computers. Rule 10: a Sorting Office opens sorting mail bags and disposes of their contents — to simplify sorting elsewhere, reduce bags exchanged and cut weight carried. Rule 10-A: Automatic Mail Processing Centres (Mumbai and Chennai) machine-sort at high speed. Rule 10-B: Computerized Registration Sorting Centres process registration work on computers. Rule 11: a Sorting Sub-Office is a sub-office at or near the junction of several mail lines, authorised to receive all kinds of articles in sorting. Rule 11-A: Nodal Post Offices in cities receive mail from neighbouring offices and sort per the RMS Superintendent's diagram, easing peak-hour pressure. Rule 11-B: the Kendriya (Central) Bagging Unit is an RMS branch where the bundles of many post offices are regrouped into direct bags — 80 offices each making 20 bundles send them in L/R bags which the KBU opens and re-bags circle-wise, district-wise, PO-wise or Mail-Office-wise. Rule 12: the Returned Letter Office at Circle headquarters deals with unclaimed and refused articles and those without addresses or with undecipherable or incomplete addresses. Rule 12-A: Transcription Centres (in a Sorting Office) transcribe regional-language addresses into English. Rule 13: an Office of Exchange exchanges mails with foreign countries (dispatching or receiving, outward or inward); a border office exchanging only closed bags with foreign administrations is an Office of Exchange of transit; a Foreign Post Office also assesses customs duty; a Sub-Foreign Post Office does customs examination and accounting without exchanging bags.\n\nThe travelling side. Rule 14: Transit Sections are travelling RMS offices on railway or river-steamer lines, each set in charge of a Mail Guard or Mail Agent; sections are numbered serially under the division's name. Rule 15: Mail Offices are stationary RMS offices of two kinds — Sorting Mail Offices (deal with contents of bags addressed to them and closed forward bags; set in charge of a Head Sorting Assistant) and Transit Mail Offices (closed bags only; Mail Agent in charge). Rule 15-A: Corporate Mail Offices / Bulk Mail Centres serve bulk mailers — a firm capable of posting 5000 unregistered or 250 registered articles at a time — who receive customised sorting lists, prepare bundles and bring them with a duplicate invoice for verification and grouping. Rule 15-B: Mass Mailing Centres help regular heavy posters by addressing, inserting and franking, engaging students, housewives and pensioners hourly at the customer's extra cost. Rule 15-C: Press Sorting Offices sit on the newspaper's own premises, paid and stationered by the publisher, closing direct letter bags to suit dispatch timings. Rule 16-18: Record Offices (stationary, where work-papers of attached sections are prepared, checked and recorded, and forms, bags and stationery supplied — a Record Officer in charge); Head Record Offices at RMS divisional headquarters additionally prepare divisional salary and contingent bills (Head Record Officer); Sub-Record Offices sit at the same station as a Mail Office and serve it and attached sections (Sub-Record Officer, who may also work as HSA or Mail Agent). Rule 18-A: the Bag Office system — every Post Office other than BOs and EDSOs is a Unit Bag Office keeping a day bag book and daily bag balance report; every HRO/SRO is a District Bag Office maintaining the bag account for attached offices (an HPO in exceptional cases); the Postal Stores Depot at Circle headquarters is the Circle Bag Office, responsible for inspection, procurement, distribution, repair and auction of bags; 'D' Section of the Postal Directorate is the Central Bag Office, handling only procurement-and-distribution correspondence. Rule 19: 'Sorting Assistant' designates all RMS officials other than supervising officers, Mail Guards and Class IV; Rule 20: a Subsidiary Sorting Assistant works only part of an office's hours to relieve heavy sets.\n\nSets, trips and stations. Rule 21-A: a Set of a Section is the establishment of sorting assistants that works together throughout the beat of the same section in both directions, serially numbered (A-26/Set No. 4); every set of a section has the same working hours, strength and mail exchange, the number of sets resting on weekly working hours. Rule 21-B: a Set of a Mail Office is the establishment on duty at the same time, numbered consecutively with Set No. 1 commencing at or immediately after zero hours (Nagpur RMS/1); each set has different hours, mail and sorting pattern; alternate-night sets carry 'Batch A' and 'Batch B' after the number; suffixes like 'Parcel', 'PSO', 'Regd. Packet', 'TMO' denote special sorting offices (Chennai Sorting Parcel Set 2, Bangalore City TMO Set 1). Rule 22: a Trip is a journey performed by a set of a section from one end of its beat to the other — the out-trip towards the out-station, the in-trip towards headquarters. Rule 23: Station articles are articles intended for delivery from the office to which they are sent (unpaid and short-paid letter mail for sub and branch offices being treated as station articles for their HO or SO); Sorting articles are to be sorted and forwarded by the receiving office. Rule 40: a Changing Station is a railway station where the beats of two transit sections join and the mails of one are handed to the other. Rule 41: Connecting Sections are RMS sections working in trains in immediate connection; if the interval between one section's arrival and the other's departure suffices for the junction Mail Office to connect bags, they are not 'connecting'. Rule 42: Overtime duty is duty performed under the orders of the Superintendent, Assistant Superintendent, Inspector or Record Officer by an SA, Mail Guard, Van-Peon, Porter or other RMS staff after the prescribed term. Rule 43: Rest houses at terminal or changing stations house Mail Agents, Mail Guards and Van Peons where absolutely necessary.\n\nThe bundle and bag family. Rule 24: a Labelled Bundle is a collection of faced unregistered letter-mail articles tied with a check-slip on top, treated in sorting as a single article — of two classes: station bundles (all paid or all unpaid, made ordinarily when articles for an office exceed fourteen) and sorting bundles (mixed paid and unpaid; express when they must be sorted immediately on receipt, deferred when they can wait; a sorting bundle for a state, tract or foreign country is a territorial bundle, made at 25 articles and above). Labelled bundles are NOT due. Pre-sorted bundles from customers must not be opened if station bundles; sorting bundles may be opened and sorted. Rule 25: the Check-slip is the label tied on top — pink for ordinary paid/unpaid bundles, white for ordinary sorting bundles, blue marked 'Air Mail' for foreign airmail bundles; the white slip carries two diagonal blue-pencil lines for express, green for local articles, a yellow corner strip for Rajdhani and a blue strip for Metro bundles; every slip bears the preparing office's name and date-stamp, the addressee office and the full signature of the officer making it up; a territorial bundle's slip also shows the state or territory and the office to open it. Check-slips fix responsibility for mis-sent articles. Rule 25-A: the Money Order Check-slip (Form M.O. 70), red on white or Badami paper, prepares money-order bundles, noting the number of money orders. Rule 26: a Mail Bag contains unregistered and registered letter mail (registered articles enclosed in a registered bag) and unregistered parcels; a bag exchanged between a BO and an office other than its accounts office contains all fully prepaid articles except VP, insured and customs-due; three kinds — station, sorting and combined; mail bags are DUE bags; bags between a cash office and a financed SO contain a cash bag inside the registered bag, marked 'F' in the due-mail lists. Rule 26-A: the Airmail Bag carries unregistered and registered articles under the All-Up scheme in a blue dosuti bag — nil dispatches need no bag (entry in the delivery bill), under fifty articles without insured items or air parcels may travel in an airmail cover, air parcels inside require the label superscription 'C.A.P.', registered articles under 25 go as a sealed registered bundle with the list rather than a bag, and an airmail bag or air TB must not exceed 30 kg. Rule 27: a Registered Bundle is faced, uninsured registered letter mail plus the registered list in a sealed envelope or dosuti bag marked 'registered bundle', made when registered articles exceed two, not due, treated as a single registered article. Rule 27-A: customers booking in bulk may present station and TB bundles ready-made at the sorting office. Rule 28: the Registered Bag contains the cash bag, ordinary and VP registered letters and packets, insured envelopes, registered and insured bundles, and ordinary and VP money-order bundles with a check-slip, plus the registered list; it IS a due bag, made up whether or not there is anything to send; the list of a bag prescribed to contain a cash bears the treasury date-stamp (or the round MO stamp of the Sub-Postmaster); the registered bag inside a mail bag is shown by symbol 'P'. Rule 28-A: the Speed Post Bag contains Speed Post articles, Speed Post money orders and a Speed Post list with article counts, booking office and totals. Rule 29: an Insured Bundle is insured letters with the registered list in an insured envelope or dosuti bag, made when insured letters for an office exceed one; where insured letters and IBs for a Mail Office usually exceed ten, a separate insured-letter due bag may be prescribed, dispatched inside the registered bag. Rule 30: the Parcel Bag contains ordinary registered parcels, VP parcels and insured bags with a parcel list detailing all registered parcel-mail articles; parcel bags are NOT due — dispatched, they are unusual mails. Rule 31: the Insured Bag covers insured parcels (including insured VP) for security; neither due nor unusual, it carries no list of its own (details sit in the parcel list) and never travels loose — inside a parcel bag when one is made up, otherwise inside the mail bag; large parcel sorting offices may close double-canvas insured bags. Rule 32: the Registered Packet Bag carries heavy registered packets with a registered list; where prescribed it is a due bag ('RP' remark in the mail list) and must be closed even when empty; a non-due RP bag closed for bulky registered packets gets the remark 'RP bag closed' on the due registered bag's list; empty bags returned to UBO/DBO/CBO/PO are 'packet bags' — not due, unusual when dispatched. Rule 33: the Transit Bag encloses several bags for the same office or section — one disposal instead of many, must contain a mail list, and is a due bag. Rule 34: the Account Bag runs between an SO and its HO carrying cash bags, account documents and correspondence — HO-to-SO with the SO slip, SO-to-HO with the SO daily account — a due bag which may travel loose or inside mail bags and should carry all postal articles posted in SOs deliverable at HO and vice versa. Rule 35: the Branch Office Bag runs between a BO and its accounts office for cash bags and everything exchanged — a due bag, loose or enclosed. Rule 36: the Cash Bag encloses remittances of cash between Post Offices; not due; ordinarily inside account, registered or BO bags, but may travel loose in the charge of a postman, village postman, overseer or other subordinate. Rule 37: the Special Bag carries the correspondence of high officers of Government (as listed in PO Guide Part I) and of the DG Posts on tour — unregistered and registered letter mail with registered articles tied with the list on top; not due, unusual when dispatched. Rule 37-A: the Camp Bag carries office files and official papers between the secretariat/headquarters and the high officer's camp; not due, unusual when dispatched. Rule 39: the Telegraph Cover (Form T.I. 60) carries express telegrams, closed telegraph envelopes and telegraphic advices when ordinary service-registered transmission would delay them; always used for telegraph envelopes moving between telegraph offices; unusual, sent loose (exceptionally inside a mail or transit bag).\n\nOrders, lists and quality words. Rule 44-A: the Cage TB — when many bags await a distant destination, the TMO loads them into a locked, sealed and labelled partition of the mail van (Chennai Central's 350 bags for Howrah ride the TP-16-OUT van untouched by intermediate sections, opened only by the Howrah Mail Agent), avoiding unnecessary handling. Rule 45: a Press Packet contains newspapers for sale by a recognised news-agent, marked for delivery from the RMS van at the addressed railway station. Rule 46: A orders, issued by a Superintendent RMS, prescribe changes in sorting lists. Rule 47: B orders, also by the Superintendent RMS, guide subordinates in Mail Offices on all subjects except sorting-list alterations; 'T' is prefixed for B orders about camp articles and camp bags. Rule 49: Work-papers are the documents received and dispatched by a set of a transit section or Mail Office and the abstracts and documents it prepares while at work. Rule 52-A: the Due Mail List shows the bags to be received and dispatched by a Mail Office or Transit Section — where mail lists accompany loose bags, where transit bags are used, where account and BO bags travel inside mail bags, and which SO mail bags carry cash bags inside registered bags; the Sorting List shows for which offices mail bags and registered bags are made up, and to which offices parcel-mail articles may go direct and how. Rule 53: due mails are all bags, articles and documents that must be dispatched daily or at regular intervals; unusual mails are parcel bags, packet bags, special bags, camp bags, telegraph bags and any other bags not in the term 'due mail'. Rule 54: the face of an article is the side bearing the address; facing is arranging articles address-side upwards with the addresses turned the same direction. Rule 55: the beat of an RMS section is the portion of a railway or steamer line over which the section works; for postal overseers and delivery agents (postmen, village postmen) it is the area within which they perform their duties, and it includes the Post Offices served by the official. Rule 56: camp correspondence is letters and articles addressed 'camp' (or other prescribed address) without a post-town, for high officers on tour. Rule 56-A: late letters are presented at the window of a Post Office or Mail Office, or posted in a Mail Office's letter box, after the prescribed closing hour of the mail but within the allowed interval, with the prescribed late fee affixed besides postage; 'too late' letters are those posted within that interval without full prepayment of postage and late fee — stamped 'Detained late fee not paid' and held for the next dispatch. Rule 57: a mis-sent article has been forwarded erroneously to an office other than its destination or by a route other than the prescribed one; a mis-directed article is a vernacular article on which the office of posting has written an incorrect destination in English. Rule 57-A: Trial Cards are service postcards [M 26(a)] employed to compare alternative mail routes or investigate detention — carrying printed columns for source of receipt, remarks, manner of disposal, the office or section date-stamp and the signature of the HSA/Postmaster/Supervisor, each handling office filling them in, the destination Postmaster noting the conveying and delivery mail dates and hours before returning the card in a service cover to the issuing officer, forwarded by any route marked on it and never included in a station bundle.",
        importantRules: [
            {
                ruleNumber: "PM Vol V, Rule 1",
                ruleText: "The expression 'Postmaster-General' means a Principal Chief Postmaster-General, Chief Postmaster-General, Regional Postmaster-General, or a Director of Postal Services and includes any other officer exercising the powers of the Principal Chief Postmaster-General, Chief Postmaster-General or Regional Postmaster-General.",
                plainExplanation: "'Postmaster-General' is a four-rank umbrella: PCPMG, CPMG, Regional PMG, Director of Postal Services — plus anyone exercising those powers. Exams love the 'includes' clause.",
                source: "Postal Manual Vol V, Chapter I, Rule 1"
            },
            {
                ruleNumber: "PM Vol V, Rules 24-25",
                ruleText: "A labelled bundle is a collection of faced unregistered articles of the letter mail securely tied with a check-slip at the top, treated in sorting as a single article; station bundles are made ordinarily when the articles for any office exceed fourteen; territorial bundles are prepared when the number of articles is 25 and more; labelled bundles are not due. The check-slip is pink for ordinary paid and unpaid bundles, white for ordinary sorting bundles and blue for foreign air mail bundles.",
                plainExplanation: "Bundle arithmetic: 14 for station, 25 for territorial, never due. Slip colours: PINK paid/unpaid, WHITE sorting (two blue diagonals = express; green = local; yellow strip = Rajdhani; blue strip = Metro), BLUE airmail.",
                source: "Postal Manual Vol V, Chapter I, Rules 24-25"
            },
            {
                ruleNumber: "PM Vol V, Rules 28, 30, 33, 34",
                ruleText: "A registered bag is a due bag and must be prepared whether there is a cash bag or registered articles for dispatch or not. Parcel bags are not due bags, and when dispatched they are treated as unusual mails. A transit bag must contain a mail list; transit bags are due bags. An account bag is used between a sub-office and its Head Office; account bags are due bags.",
                plainExplanation: "Due-bag club: registered, transit, account, BO, mail (and prescribed RP) bags — made up even when empty. Not-due club: parcel bags, packet bags, special and camp bags, telegraph covers, cash bags, labelled, registered and insured bundles.",
                source: "Postal Manual Vol V, Chapter I, Rules 28-37"
            },
            {
                ruleNumber: "PM Vol V, Rule 44-A",
                ruleText: "When a lot of bags are available at distant places, Cage TB facility is utilized — the TMO loads the bags in a partition in the Mail Van of the train and locks it, so that intervening sections need not handle them; the partition, locked, sealed and labeled by the originating TMO, is opened only by the Mail Agent at the destination.",
                plainExplanation: "Cage TB = a sealed van compartment carrying many bags past every intermediate section — Chennai Central's 350 bags for Howrah ride untouched to be opened only at Howrah.",
                source: "Postal Manual Vol V, Chapter I, Rule 44-A"
            },
            {
                ruleNumber: "PM Vol V, Rules 46-47",
                ruleText: "A orders are orders issued by a Superintendent, RMS prescribing changes in sorting lists. B orders are orders issued by a Superintendent, RMS for the guidance of the subordinates in the performance of their duties in Mail Offices on all subjects except alterations in sorting lists. The letter 'T' will be prefixed to 'B' in the case of B orders issued in connection with the disposal of camp articles and camp bags.",
                plainExplanation: "A = Alter the sorting list. B = Brief the duties (everything else). TB = the camp-flavoured B order. Same issuing authority: Superintendent RMS.",
                source: "Postal Manual Vol V, Chapter I, Rules 46-47"
            },
            {
                ruleNumber: "PM Vol V, Rules 54-57",
                ruleText: "Facing means the arrangement of articles with the address-side upwards and the addresses turned in the same direction. The beat of an RMS section is the portion of a Railway or Steamer line over which the section works; for postmen and village postmen it is the area within which they are required to perform their duties. A mis-sent article is one erroneously forwarded to an office other than its destination or by a route other than the prescribed one; a mis-directed article is a vernacular article on which the incorrect destination has been written in English by the office of posting.",
                plainExplanation: "Facing: face up, one direction. Beat: line for sections, area for postmen. Mis-sent = wrong route/office in transit; mis-directed = wrong English destination written at the posting office.",
                source: "Postal Manual Vol V, Chapter I, Rules 54-57"
            }
        ],
        examFocus: [
            "Define Postmaster-General (all four ranks plus the includes clause) and Superintendent (with the first-class-Postmaster inclusion)",
            "Sort the bag family into due bags versus non-due/unusual mails with the exceptions (registered bag always made; parcel bag never due)",
            "Quote the bundle thresholds (station above 14, territorial 25 and above) and the check-slip colour code with its markings",
            "Distinguish set of a section from set of a Mail Office (same hours both directions versus numbered from zero hours; Batch A/B alternate nights)",
            "Define changing station, connecting section, out-trip and in-trip, overtime duty and rest house",
            "Separate A orders from B orders (and TB), due mail list from sorting list, late from too-late letters, mis-sent from mis-directed articles, and state the trial card's purpose and columns"
        ],
        pyqs: [
            {
                year: 2023,
                examCode: "MTS",
                question: "Under Postal Manual Volume V, which of the following is a due bag that must be prepared even when there is nothing to dispatch?",
                answer: "Registered bag",
                explanation: "Rule 28(2): the registered bag is a due bag and must be prepared with its registered list whether or not a cash bag or registered articles exist — while parcel bags, packet bags, special bags and camp bags are unusual mails, and labelled, registered and insured bundles are not due."
            },
            {
                year: 2022,
                examCode: "PA",
                question: "The orders issued by a Superintendent RMS prescribing changes in sorting lists are called:",
                answer: "A orders",
                explanation: "Rule 46 defines A orders for sorting-list changes; Rule 47 defines B orders for guidance on all other subjects, with 'T' prefixed for camp-article and camp-bag disposals."
            },
            {
                year: 2024,
                examCode: "POSTMAN_MG",
                question: "A vernacular article on which the office of posting has written an incorrect destination in English is termed a:",
                answer: "Mis-directed article",
                explanation: "Rule 57: mis-directed is a posting-office translation error (wrong English destination); mis-sent is a transit error (wrong office or wrong route taken after posting)."
            }
        ],
        memoryTricks: [
            "Due-bag club 'R-T-A-B-M': Registered, Transit, Account, Branch-office, Mail bags — always made; the rest (parcel, packet, special, camp, telegraph, cash and all bundles) are not due.",
            "Bundle numbers '14-25': station bundle above fourteen, territorial bundle at twenty-five; slips 'Pink-Paid, White-Sorting, Blue-Air'.",
            "Order pair 'A alters, B briefs' — A orders change sorting lists, B orders guide everything else; camp matters get 'TB'.",
            "Set logic: 'Section sets share the shift, Office sets start at zero' — a section's sets are interchangeable, an MO's sets are consecutive from midnight with Batch A/B for alternate nights.",
            "Error pair: 'Sent astray in transit, Directed wrong at booking' — mis-sent is the network's slip, mis-directed is the counter's translation slip."
        ],
        oneMinuteRevision: "Vol V Chapter I defines the machine. Officers: PMG covers PCPMG/CPMG/RPMG/DPS; Superintendent includes Sr. Supdts and first-class PMs. Offices: HO (account office, Head Postmaster), GPO (first-class HO at Circle HQ, Chief Postmaster), SO (Sub-Postmaster, town SO), BO (Branch Postmaster, accounts office HO or SO); V-SAT/ESMO money-order stations, Hybrid Mail. Mail side: Transit Office forwards unopened bags; TMO (Mail Agent/Mail Guard) closed bags only, alternate-night batches; Sorting Office disposes contents; AMPC Mumbai and Chennai; CRC; Sorting SO at route junctions; Nodal POs; KBU regroups bundles into direct bags; RLO at Circle HQ; Transcription Centre translates addresses; offices of exchange and FPO/Sub-FPO handle foreign mail and customs. RMS: transit sections (Mail Guard/Agent) versus stationary Mail Offices (HSA or Mail Agent); CMO/BMC for 5000-unregistered/250-registered bulk mailers; MMC assists mailers; PSO on newspaper premises; Record/HRO/SRO; Bag Offices UBO-DBO-CBO-Central. Sets: A-26/Set 4 same hours both directions; Nagpur RMS/1 from zero hours, Batch A/B; trips out and in; station versus sorting articles; changing station joins beats; connecting sections meet trains. Bags: bundle (14/25, pink/white/blue slips; M.O. 70 red); mail bag due; airmail bag 30 kg, C.A.P.; registered bundle above two, not due; registered bag due with 'P' and treasury stamp; Speed Post bag; insured bundle above one; parcel bag unusual; insured bag never loose; RP bag 'RP'; transit bag with mail list, due; account bag HO-SO with slip/daily account, due; BO bag due; cash bag not due; special and camp bags unusual; telegraph cover T.I. 60; Cage TB seals a van partition past intervening sections. Orders and lists: A alters sorting lists, B briefs (TB for camp); due mail list versus sorting list; due mails versus unusual mails. Quality: facing address-up one way; beat line versus area; camp correspondence; late letters carry the fee, too-late letters detained; mis-sent in transit, mis-directed at booking; trial cards [M 26(a)] trace routes with five filled columns."
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/academyLibrary.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CHAPTER_CROSS_REFERENCES",
    ()=>CHAPTER_CROSS_REFERENCES,
    "academyBooks",
    ()=>academyBooks,
    "academyLibraryStats",
    ()=>academyLibraryStats,
    "alsoAskedIn",
    ()=>alsoAskedIn,
    "bookStats",
    ()=>bookStats,
    "chapterReadingMinutes",
    ()=>chapterReadingMinutes,
    "chapterWordCount",
    ()=>chapterWordCount,
    "examPapers",
    ()=>examPapers,
    "examTracks",
    ()=>examTracks,
    "findBookOfChapter",
    ()=>findBookOfChapter,
    "getExamTrack",
    ()=>getExamTrack,
    "nextChapter",
    ()=>nextChapter,
    "nextChapterInTrack",
    ()=>nextChapterInTrack,
    "owningTrackOf",
    ()=>owningTrackOf,
    "paperLabel",
    ()=>paperLabel,
    "paperStudyGroups",
    ()=>paperStudyGroups,
    "previousChapter",
    ()=>previousChapter,
    "previousChapterInTrack",
    ()=>previousChapterInTrack,
    "searchChapters",
    ()=>searchChapters,
    "syllabusTopicCount",
    ()=>syllabusTopicCount
]);
/**
 * DAK 360 — Academy Library data layer
 *
 * Organizes the educational chapters (src/data/academyChapters.ts) into
 * four study books — one per source manual — with a colorful identity,
 * derived study stats, the static exam pattern sheet, and helpers used
 * by the shelf, book index, reader and PYQ bank.
 *
 * Everything here is local, static and instant: no backend fetches.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$academyChapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/academyChapters.ts [app-client] (ecmascript)");
;
// ============================================================================
// BOOKS — built manual by manual
// ============================================================================
const byId = (id)=>{
    const chapter = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$academyChapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["academyChapters"].find((c)=>c.id === id);
    if (!chapter) throw new Error(`Academy chapter missing: ${id}`);
    return chapter;
};
const academyBooks = [
    {
        id: "book-po-guide-part-i",
        title: "Post Office Guide Part I",
        shortTitle: "PO Guide I",
        tagline: "The Mail Manual — how a letter lives its life",
        description: "The complete inland mail story: how the Department is organised, business hours and night post offices, addressing, post boxes and bags, postage, prohibited articles, official mail, and how registration, insurance, parcels and money orders protect what you send — closing with the current Products & Services portfolio from the official website. Sixteen chapters from the first posting to the last delivery.",
        edition: "Classic clauses 1-273 · current website data",
        icon: "guide",
        palette: {
            gradient: "from-rose-600 via-red-500 to-orange-400",
            softBanner: "from-rose-50 via-orange-50 to-amber-50 dark:from-rose-950/40 dark:via-orange-950/30 dark:to-amber-950/20",
            chip: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
            edge: "border-l-rose-500",
            badge: "bg-rose-500/10 text-rose-600 dark:text-rose-300"
        },
        examPapers: [
            "Paper I · Part A — POG topics",
            "Paper II — delivery & refusal topics"
        ],
        chapters: [
            byId("ch-01-organization-types-of-offices"),
            byId("ch-02-postal-articles-definition-types"),
            byId("ch-03-registration-of-articles"),
            byId("ch-04-postage-payment-methods"),
            byId("ch-05-conditions-for-transmission"),
            byId("ch-06-posting-and-delivery"),
            byId("ch-07-redirection-and-return"),
            byId("ch-08-insurance-of-articles"),
            byId("ch-09-parcel-post-inland"),
            byId("ch-10-money-order-service"),
            byId("ch-28-business-hours-night-mobile-offices"),
            byId("ch-29-methods-of-address-certificate-of-posting"),
            byId("ch-30-post-boxes-post-bags-window-delivery"),
            byId("ch-31-official-postal-articles-service-stamps"),
            byId("ch-32-prohibited-articles-complete-list"),
            byId("ch-33-products-services-india-post")
        ]
    },
    {
        id: "book-posb-savings",
        title: "POSB Manual — Savings Bank & Schemes",
        shortTitle: "POSB Schemes",
        tagline: "The Green Book — every rupee's journey",
        description: "All ten Small Savings instruments in one book: Savings Bank, Recurring and Time Deposits, MIS, SCSS, NSC, KVP, Sukanya Samriddhi and PPF — eligibility, limits, interest logic, closure and the rules that decide exam questions.",
        edition: "Current scheme rules · 10 instruments",
        icon: "savings",
        palette: {
            gradient: "from-emerald-600 via-teal-500 to-green-400",
            softBanner: "from-emerald-50 via-teal-50 to-lime-50 dark:from-emerald-950/40 dark:via-teal-950/30 dark:to-lime-950/20",
            chip: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
            edge: "border-l-emerald-500",
            badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
        },
        examPapers: [
            "Paper I · Products & Services — Banking & Remittances"
        ],
        chapters: [
            byId("ch-11-sb-account-opening"),
            byId("ch-12-sb-operations-closure"),
            byId("ch-13-recurring-deposit-rd"),
            byId("ch-14-time-deposit-td"),
            byId("ch-15-monthly-income-scheme-mis"),
            byId("ch-16-senior-citizen-scss"),
            byId("ch-17-national-savings-certificate-nsc"),
            byId("ch-18-kisan-vikas-patra-kvp"),
            byId("ch-19-sukanya-samriddhi-ssy"),
            byId("ch-20-public-provident-fund-ppf")
        ]
    },
    {
        id: "book-rms-mail-network",
        title: "Postal Manual Vol V & VII — RMS & the Mail Network",
        shortTitle: "RMS Network",
        tagline: "The Violet Book — the night train of bags",
        description: "The Railway Mail Service explained: the complete Volume V definitions dictionary, how sorting really works, the bag family from labelled bundles to transit bags, the offices that forward or open them, and the Mail Guard who rides the night train as custodian of the mail.",
        edition: "Vol V Ch. I rules 1-57 · Vol VII Ch. 1-8",
        icon: "rail",
        palette: {
            gradient: "from-violet-600 via-purple-500 to-fuchsia-500",
            softBanner: "from-violet-50 via-purple-50 to-fuchsia-50 dark:from-violet-950/40 dark:via-purple-950/30 dark:to-fuchsia-950/20",
            chip: "bg-violet-500/10 text-violet-700 dark:text-violet-300",
            edge: "border-l-violet-500",
            badge: "bg-violet-500/10 text-violet-600 dark:text-violet-300"
        },
        examPapers: [
            "Paper II — Mail Abstract, exchange of mails, bags, Mail Guard duties"
        ],
        chapters: [
            byId("ch-34-definitions-dictionary-vol5"),
            byId("ch-21-rms-operations-mail-transmission"),
            byId("ch-22-sorting-and-dispatch"),
            byId("ch-24-mail-guard-responsibilities"),
            byId("ch-25-mail-bags-transit-network")
        ]
    },
    {
        id: "book-postmen-delivery",
        title: "Postal Manual Vol VI Part III — Postmen & Delivery",
        shortTitle: "Postmen & Delivery",
        tagline: "The Golden Book — the last mile",
        description: "The last mile in three acts: the postman's duties and his Book, the Head Postman's supervision, letter boxes and beats, and the village postman who is often the only government a village sees all day.",
        edition: "Vol VI Part III rules 86-118",
        icon: "postman",
        palette: {
            gradient: "from-amber-500 via-orange-400 to-yellow-300",
            softBanner: "from-amber-50 via-orange-50 to-yellow-50 dark:from-amber-950/40 dark:via-orange-950/30 dark:to-yellow-950/20",
            chip: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
            edge: "border-l-amber-500",
            badge: "bg-amber-500/10 text-amber-600 dark:text-amber-300"
        },
        examPapers: [
            "Paper II — Head Postman, Postman's Book, village postman duties"
        ],
        chapters: [
            byId("ch-23-postman-duties-delivery"),
            byId("ch-26-head-postman-postman-book"),
            byId("ch-27-letterbox-beat-village-postman")
        ]
    }
];
function chapterWordCount(chapter) {
    const text = [
        chapter.beginnerExplanation,
        chapter.whyThisTopicExists,
        chapter.realPostalExample,
        chapter.detailedExplanation,
        chapter.oneMinuteRevision,
        ...chapter.visualWorkflow,
        ...chapter.importantRules.flatMap((r)=>[
                r.ruleText,
                r.plainExplanation
            ]),
        ...chapter.pyqs.flatMap((q)=>[
                q.question,
                q.answer,
                q.explanation
            ]),
        ...chapter.memoryTricks,
        ...chapter.examFocus
    ].join(" ");
    return text.trim().split(/\s+/).length;
}
function chapterReadingMinutes(chapter) {
    const minutes = Math.round(chapterWordCount(chapter) / 180);
    return Math.max(3, minutes);
}
function bookStats(book) {
    return {
        chapters: book.chapters.length,
        rules: book.chapters.reduce((sum, c)=>sum + c.importantRules.length, 0),
        pyqs: book.chapters.reduce((sum, c)=>sum + c.pyqs.length, 0),
        minutes: book.chapters.reduce((sum, c)=>sum + chapterReadingMinutes(c), 0)
    };
}
const academyLibraryStats = {
    get books () {
        return academyBooks.length;
    },
    get chapters () {
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$academyChapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["academyChapters"].length;
    },
    get rules () {
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$academyChapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["academyChapters"].reduce((sum, c)=>sum + c.importantRules.length, 0);
    },
    get pyqs () {
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$academyChapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["academyChapters"].reduce((sum, c)=>sum + c.pyqs.length, 0);
    }
};
function findBookOfChapter(chapterId) {
    return academyBooks.find((b)=>b.chapters.some((c)=>c.id === chapterId)) ?? null;
}
function nextChapter(book, chapterId) {
    const index = book.chapters.findIndex((c)=>c.id === chapterId);
    if (index >= 0 && index < book.chapters.length - 1) {
        return {
            book,
            chapter: book.chapters[index + 1]
        };
    }
    // Roll over to the next book in the library
    const bookIndex = academyBooks.findIndex((b)=>b.id === book.id);
    if (bookIndex >= 0 && bookIndex < academyBooks.length - 1) {
        const nextBook = academyBooks[bookIndex + 1];
        return {
            book: nextBook,
            chapter: nextBook.chapters[0]
        };
    }
    return null;
}
function previousChapter(book, chapterId) {
    const index = book.chapters.findIndex((c)=>c.id === chapterId);
    if (index > 0) return {
        book,
        chapter: book.chapters[index - 1]
    };
    const bookIndex = academyBooks.findIndex((b)=>b.id === book.id);
    if (bookIndex > 0) {
        const prevBook = academyBooks[bookIndex - 1];
        return {
            book: prevBook,
            chapter: prevBook.chapters[prevBook.chapters.length - 1]
        };
    }
    return null;
}
function searchChapters(query, limit = 12) {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const hits = [];
    for (const book of academyBooks){
        for (const chapter of book.chapters){
            const haystack = `${chapter.syllabusTopic} ${chapter.beginnerExplanation} ${chapter.detailedExplanation}`.toLowerCase();
            const at = haystack.indexOf(q);
            if (at >= 0) {
                const start = Math.max(0, chapter.beginnerExplanation.toLowerCase().indexOf(q));
                const snippet = start > 0 ? `…${chapter.beginnerExplanation.slice(Math.max(0, start - 40), start + 110)}…` : `${chapter.beginnerExplanation.slice(0, 130)}…`;
                hits.push({
                    book,
                    chapter,
                    snippet
                });
                if (hits.length >= limit) return hits;
            }
        }
    }
    return hits;
}
const examPapers = [
    {
        code: "PAPER_I",
        title: "Basic Postal Knowledge & General Awareness",
        audience: "MTS · Postman · Mail Guard",
        duration: "60 minutes",
        marks: "100 marks · 50 questions",
        marksNumeric: 100,
        minutesNumeric: 60,
        questionsNumeric: 50,
        parts: [
            {
                label: "Part A — Basic Postal Knowledge",
                headline: "60 marks · 30 questions of 2 marks each",
                plain: "The postal world: 23 questions from the Post Office Guide Part I and 7 questions from the Postal Manual Volume V definitions.",
                marks: 60,
                questions: 30
            },
            {
                label: "Part B — General Awareness & Basic Arithmetic",
                headline: "40 marks · 20 questions of 2 marks each",
                plain: "10 questions of general awareness and 10 questions of basic arithmetic — no postal manual teaches these, so they are practised separately.",
                marks: 40,
                questions: 20
            }
        ],
        groups: [
            {
                label: "Post Office Guide Part I",
                count: "23 questions",
                questions: 23,
                source: "Post Office Guide Part I",
                note: "The India Post website is the official reference for the Products and Services topic.",
                items: [
                    {
                        label: "Organisation of the Department",
                        note: "How India Post is run: the Directorate in New Delhi, the Circles, Regions and Divisions — and who commands each level.",
                        chapterIds: [
                            "ch-01-organization-types-of-offices"
                        ]
                    },
                    {
                        label: "Type of Post Offices",
                        note: "Head Office, Sub-Office and Branch Office — the three tiers of a post office family and how money and mail flow between them.",
                        chapterIds: [
                            "ch-01-organization-types-of-offices",
                            "ch-34-definitions-dictionary-vol5"
                        ]
                    },
                    {
                        label: "Business Hours",
                        note: "When counters open and close, Sunday and holiday rules, night post offices and mobile post offices.",
                        chapterIds: [
                            "ch-28-business-hours-night-mobile-offices"
                        ]
                    },
                    {
                        label: "Payment of postage, stamps and stationery",
                        note: "Postage stamps, postal stationery, franking and impressed stamps — every legal way to pay for a postal article.",
                        chapterIds: [
                            "ch-04-postage-payment-methods"
                        ]
                    },
                    {
                        label: "General rules as to packing, sealing and posting, including the manner of affixing postage stamps",
                        note: "How an article must be packed, sealed and posted, and how postage stamps must be affixed — the general rules of posting.",
                        chapterIds: [
                            "ch-05-conditions-for-transmission",
                            "ch-06-posting-and-delivery"
                        ]
                    },
                    {
                        label: "Methods of address",
                        note: "Writing addresses correctly, certificates of posting, window delivery and recall of posted articles.",
                        chapterIds: [
                            "ch-29-methods-of-address-certificate-of-posting"
                        ]
                    },
                    {
                        label: "Post boxes and Post bags",
                        note: "Rented post boxes and post bags at the office, and window delivery of mail to the box holders.",
                        chapterIds: [
                            "ch-30-post-boxes-post-bags-window-delivery"
                        ]
                    },
                    {
                        label: "Duties of Letter Box Peon",
                        note: "The official who clears letter boxes on a fixed schedule and brings the mail inside — his duties and timings.",
                        chapterIds: [
                            "ch-27-letterbox-beat-village-postman"
                        ]
                    },
                    {
                        label: "Official postal articles",
                        note: "On-India-Post service: service stamps, official postal articles and how government mail moves.",
                        chapterIds: [
                            "ch-31-official-postal-articles-service-stamps"
                        ]
                    },
                    {
                        label: "Prohibited postal articles",
                        note: "What may never be posted, what is injurious, and what happens when a prohibited article is detected.",
                        chapterIds: [
                            "ch-32-prohibited-articles-complete-list"
                        ]
                    },
                    {
                        label: "Products and Services: Mails, Banking and Remittances, Insurance, Stamps and Business",
                        note: "The full current India Post portfolio, exactly as published on the official India Post website.",
                        chapterIds: [
                            "ch-33-products-services-india-post"
                        ]
                    }
                ]
            },
            {
                label: "Postal Manual Volume V",
                count: "7 questions",
                questions: 7,
                source: "Postal Manual Volume V, Chapter I",
                items: [
                    {
                        label: "Definitions (Rules 1-57)",
                        note: "The Volume V dictionary — every office, bag, bundle, slip and order of the mail machine, from Head Office to trial card.",
                        chapterIds: [
                            "ch-34-definitions-dictionary-vol5"
                        ]
                    }
                ]
            },
            {
                label: "General Awareness",
                count: "10 questions",
                questions: 10,
                source: "Syllabus — general studies",
                note: "The syllabus specifies one to three questions from each topic.",
                items: [
                    {
                        label: "Indian Geography",
                        note: "States, rivers, mountains and neighbours of India."
                    },
                    {
                        label: "Civics",
                        note: "The Constitution, the government structure and citizenship."
                    },
                    {
                        label: "General Knowledge",
                        note: "Everyday national and international facts."
                    },
                    {
                        label: "Indian culture and freedom struggle",
                        note: "Key movements, personalities and cultural milestones of the freedom struggle."
                    },
                    {
                        label: "Ethics and morale study",
                        note: "Right conduct in public service — honesty, integrity and responsibility."
                    }
                ]
            },
            {
                label: "Basic Arithmetic",
                count: "10 questions",
                questions: 10,
                source: "Syllabus — mathematics",
                note: "The syllabus specifies one to two questions from each topic.",
                items: [
                    {
                        label: "BODMAS: brackets, orders, division, multiplication, addition and subtraction",
                        note: "The exact order of solving any sum: Brackets first, Orders (powers) next, then Division, Multiplication, Addition and Subtraction."
                    },
                    {
                        label: "Percentage",
                        note: "Parts per hundred — increase, decrease and comparison."
                    },
                    {
                        label: "Profit and loss",
                        note: "Cost price, selling price, profit percent and loss percent."
                    },
                    {
                        label: "Simple interest",
                        note: "Interest = Principal x Rate x Time divided by 100."
                    },
                    {
                        label: "Average",
                        note: "The equal-share value of a group of numbers."
                    },
                    {
                        label: "Time and work",
                        note: "How long a job takes when people work together."
                    },
                    {
                        label: "Time and distance",
                        note: "Speed, distance and time — including trains."
                    },
                    {
                        label: "Unitary method",
                        note: "Find the value of one unit first, then the value of many."
                    }
                ]
            }
        ]
    },
    {
        code: "PAPER_II",
        title: "Knowledge of Postal Operations",
        audience: "Postman · Mail Guard only",
        duration: "30 minutes",
        marks: "50 marks · 25 questions",
        marksNumeric: 50,
        minutesNumeric: 30,
        questionsNumeric: 25,
        groups: [
            {
                label: "Post Office Guide Part I",
                count: "5 questions",
                questions: 5,
                source: "Post Office Guide Part I — delivery & notes for public information",
                items: [
                    {
                        label: "Delivery of mails",
                        note: "When and how articles are delivered — ordinary, registered and special delivery.",
                        chapterIds: [
                            "ch-06-posting-and-delivery"
                        ]
                    },
                    {
                        label: "Refusal of article",
                        note: "What the postman does when the addressee refuses the article or the charges due on it.",
                        chapterIds: [
                            "ch-06-posting-and-delivery"
                        ]
                    },
                    {
                        label: "Payment of eMoney Order",
                        note: "How an e-Money Order is paid to the payee — identity check, witness and receipt.",
                        chapterIds: [
                            "ch-10-money-order-service",
                            "ch-26-head-postman-postman-book"
                        ]
                    },
                    {
                        label: "Redirection",
                        note: "Forwarding mail to a new address and the redirection fee rules.",
                        chapterIds: [
                            "ch-07-redirection-and-return"
                        ]
                    },
                    {
                        label: "Instructions regarding address change",
                        note: "What a customer must do when they change their address, and what the office then does.",
                        chapterIds: [
                            "ch-07-redirection-and-return",
                            "ch-29-methods-of-address-certificate-of-posting"
                        ]
                    },
                    {
                        label: "Articles addressed to a deceased person",
                        note: "Delivery rules when the addressee has died — the nearest-relative rule and the return flow.",
                        chapterIds: [
                            "ch-06-posting-and-delivery",
                            "ch-07-redirection-and-return"
                        ]
                    },
                    {
                        label: "Liability to detention of certain mails",
                        note: "Which mails may be legally detained — unpaid postage, prohibited and suspected articles.",
                        chapterIds: [
                            "ch-05-conditions-for-transmission",
                            "ch-32-prohibited-articles-complete-list"
                        ]
                    },
                    {
                        label: "Facilities provided by Postman in rural areas",
                        note: "What the village postman carries to the doorstep: mail, stamps, forms, small savings and more.",
                        chapterIds: [
                            "ch-27-letterbox-beat-village-postman"
                        ]
                    }
                ]
            },
            {
                label: "Postal Manual Volume VI · Part III",
                count: "10 questions",
                questions: 10,
                source: "Postal Manual Volume VI, Part III — Postmen & Letter Box Attendants",
                items: [
                    {
                        label: "Head Postman",
                        note: "The senior postman who leads the delivery staff, allots the beats and checks their work.",
                        chapterIds: [
                            "ch-26-head-postman-postman-book"
                        ]
                    },
                    {
                        label: "Knowledge of Postal Business",
                        note: "The postal knowledge a postman must carry to serve the public correctly on his beat.",
                        chapterIds: [
                            "ch-26-head-postman-postman-book"
                        ]
                    },
                    {
                        label: "Supply of forms to be carried out",
                        note: "The forms a postman carries with him on the beat so the public does not have to visit the office.",
                        chapterIds: [
                            "ch-26-head-postman-postman-book"
                        ]
                    },
                    {
                        label: "Sale of stamps",
                        note: "Selling postage stamps and postal stationery while on the beat.",
                        chapterIds: [
                            "ch-23-postman-duties-delivery"
                        ]
                    },
                    {
                        label: "Postman's Book",
                        note: "The postman's daily record of every article issued to him for delivery and how each was disposed of.",
                        chapterIds: [
                            "ch-26-head-postman-postman-book"
                        ]
                    },
                    {
                        label: "Address to be noted on Postal Articles",
                        note: "How the address is noted on articles taken out for delivery.",
                        chapterIds: [
                            "ch-23-postman-duties-delivery",
                            "ch-29-methods-of-address-certificate-of-posting"
                        ]
                    },
                    {
                        label: "Damaged articles to be noticed",
                        note: "Noticing and reporting damaged articles before and after delivery, so blame is fixed correctly.",
                        chapterIds: [
                            "ch-26-head-postman-postman-book"
                        ]
                    },
                    {
                        label: "Receipts for articles issued for delivery",
                        note: "Signed receipts for every registered and insured article issued to the postman.",
                        chapterIds: [
                            "ch-26-head-postman-postman-book"
                        ]
                    },
                    {
                        label: "Book of receipts for intimations and notices delivery",
                        note: "The record book of receipts for intimations and notices delivered to addressees.",
                        chapterIds: [
                            "ch-26-head-postman-postman-book"
                        ]
                    },
                    {
                        label: "Instructions for delivery",
                        note: "The official delivery instructions — signatures, timing, route and proof of delivery.",
                        chapterIds: [
                            "ch-23-postman-duties-delivery"
                        ]
                    },
                    {
                        label: "Realization of postage before delivery",
                        note: "Collecting unpaid or short-paid postage before the article is handed over.",
                        chapterIds: [
                            "ch-26-head-postman-postman-book"
                        ]
                    },
                    {
                        label: "Receipts of addresses for registered articles",
                        note: "The addressee's signature that proves a registered article was delivered.",
                        chapterIds: [
                            "ch-26-head-postman-postman-book"
                        ]
                    },
                    {
                        label: "Delivery to illiterate addressees and Pardanashin women",
                        note: "Delivery through a witness who signs for an illiterate addressee, and the special care due to Pardanashin women.",
                        chapterIds: [
                            "ch-26-head-postman-postman-book"
                        ]
                    },
                    {
                        label: "Delivery of insured articles addressed to minors",
                        note: "Insured articles for minors are delivered to the guardian, never to the child.",
                        chapterIds: [
                            "ch-26-head-postman-postman-book"
                        ]
                    },
                    {
                        label: "Payment of e-Money Orders",
                        note: "Paying e-Money Orders on the beat — identity checks, witnesses and receipts.",
                        chapterIds: [
                            "ch-26-head-postman-postman-book"
                        ]
                    },
                    {
                        label: "e-Money Orders addressed to minors",
                        note: "Money orders addressed to minors are paid to the guardian.",
                        chapterIds: [
                            "ch-26-head-postman-postman-book"
                        ]
                    },
                    {
                        label: "Payment of e-MO and delivery of registered letters to lunatics",
                        note: "Payment and registered-delivery rules for addressees of unsound mind — handled with the same special-addressee care.",
                        chapterIds: [
                            "ch-26-head-postman-postman-book"
                        ]
                    },
                    {
                        label: "Duties of Village Postman",
                        note: "The village postman's full day — mail, stamps, forms, savings and government services at the village door.",
                        chapterIds: [
                            "ch-27-letterbox-beat-village-postman"
                        ]
                    }
                ]
            },
            {
                label: "Postal Manual Volume VII",
                count: "10 questions",
                questions: 10,
                source: "Postal Manual Volume VII — Railway Mail Service",
                items: [
                    {
                        label: "Stamps and Seals",
                        note: "The date stamps and seals a mail office uses — their custody, use and care.",
                        chapterIds: [
                            "ch-24-mail-guard-responsibilities"
                        ]
                    },
                    {
                        label: "Portfolio and its contents",
                        note: "The mail guard's portfolio — the wallet of forms, the journal and the documents he carries on the train.",
                        chapterIds: [
                            "ch-24-mail-guard-responsibilities"
                        ]
                    },
                    {
                        label: "Stationery",
                        note: "The forms and stationery supplied to a mail office and its sections for daily work.",
                        chapterIds: [
                            "ch-24-mail-guard-responsibilities"
                        ]
                    },
                    {
                        label: "Preparation of daily report",
                        note: "The report a mail office or section prepares at the close of the day's work.",
                        chapterIds: [
                            "ch-24-mail-guard-responsibilities"
                        ]
                    },
                    {
                        label: "Mail Abstract",
                        note: "The daily summary of bags received and dispatched by a mail office, built from the due-mail and dispatch lists.",
                        chapterIds: [
                            "ch-21-rms-operations-mail-transmission"
                        ]
                    },
                    {
                        label: "Exchange of Mails",
                        note: "How bags are handed over and taken over between offices and sections — always against signatures.",
                        chapterIds: [
                            "ch-21-rms-operations-mail-transmission"
                        ]
                    },
                    {
                        label: "Cage TB",
                        note: "The locked van compartment that carries many bags past every intermediate section, untouched, to the destination.",
                        chapterIds: [
                            "ch-34-definitions-dictionary-vol5",
                            "ch-25-mail-bags-transit-network"
                        ]
                    },
                    {
                        label: "Disposal of Mails addressed to a section or a mail office",
                        note: "How mails addressed to a section or a mail office are disposed of on arrival.",
                        chapterIds: [
                            "ch-21-rms-operations-mail-transmission"
                        ]
                    },
                    {
                        label: "Closing of transit bags",
                        note: "Sealing and closing the transit bags that carry several bags together for one destination.",
                        chapterIds: [
                            "ch-25-mail-bags-transit-network"
                        ]
                    },
                    {
                        label: "Duties and responsibilities of Mail Guard / Agent",
                        note: "The custodian of the mail in transit — his journal, his custody and his legal responsibility.",
                        chapterIds: [
                            "ch-24-mail-guard-responsibilities"
                        ]
                    },
                    {
                        label: "Final duties before quitting Van or office",
                        note: "The final checks before quitting the van or office — bags, seals, journal and handover.",
                        chapterIds: [
                            "ch-24-mail-guard-responsibilities"
                        ]
                    },
                    {
                        label: "'A' order and 'B' order",
                        note: "A orders alter sorting lists; B orders guide duties on every other subject — both issued by the Superintendent RMS.",
                        chapterIds: [
                            "ch-34-definitions-dictionary-vol5"
                        ]
                    }
                ]
            }
        ]
    },
    {
        code: "PAPER_III",
        title: "Knowledge of Local Language",
        audience: "MTS · Postman · Mail Guard",
        duration: "60 minutes",
        marks: "50 marks",
        marksNumeric: 50,
        minutesNumeric: 60,
        groups: [
            {
                label: "General circles",
                source: "Official language-test pattern",
                note: "Every circle except the North-East exception below follows this pattern.",
                items: [
                    {
                        label: "English to local-language translation — 15 MCQs",
                        note: "Fifteen multiple-choice questions of 1 mark each.",
                        marks: 15
                    },
                    {
                        label: "Local-language to English translation — 15 MCQs",
                        note: "Fifteen multiple-choice questions of 1 mark each.",
                        marks: 15
                    },
                    {
                        label: "Letter writing in local language (40-50 words)",
                        note: "One question attempted out of three options.",
                        marks: 10
                    },
                    {
                        label: "Paragraph / short essay in local language",
                        note: "One question attempted out of three options.",
                        marks: 10
                    }
                ]
            },
            {
                label: "North-East circle exception",
                source: "Official language-test pattern",
                note: "Applies to postal / RMS divisions covering Arunachal Pradesh, Nagaland and Meghalaya of the North-East Circle.",
                items: [
                    {
                        label: "English comprehension",
                        note: "Multiple-choice questions — 10 questions of 2 marks each.",
                        marks: 20
                    },
                    {
                        label: "Letter writing in English",
                        note: "One question attempted out of three options.",
                        marks: 15
                    },
                    {
                        label: "Paragraph / short essay in local language",
                        note: "One question attempted out of three options.",
                        marks: 15
                    }
                ]
            }
        ]
    },
    {
        code: "PAPER_IV",
        title: "Data Entry Skill Test",
        audience: "Postman · Mail Guard only",
        duration: "15 minutes",
        marks: "25 marks",
        marksNumeric: 25,
        minutesNumeric: 15,
        skillTest: {
            target: 600,
            low: 570,
            high: 630
        },
        groups: [
            {
                label: "Skill test",
                source: "Official skill-test requirement",
                items: [
                    {
                        label: "Computer data entry for 15 minutes",
                        note: "600 key depressions, plus or minus 5 percent — that is, at least 570 and not more than 630 key depressions in 15 minutes."
                    }
                ]
            }
        ]
    }
];
function syllabusTopicCount(papers) {
    return papers.reduce((sum, paper)=>sum + paper.groups.reduce((gsum, g)=>gsum + g.items.length, 0), 0);
}
/**
 * The standing PA/SA LDCE pattern facts — from the Directorate letters that
 * fix the pattern (10-05-2019 pattern as amended, 19-12-2022 DEST parameters,
 * 29-05-2024 Paper II removal), not from any single cycle's notification, so
 * they stay valid for the coming cycles.
 */ const paSaPatternFacts = {
    noLanguagePaper: "There is no language paper — Paper II was removed by the Directorate vide letter No. 17-08/2018-SPN-I dated 29-05-2024. Every PA/SA LDCE since then is Paper I plus the qualifying DEST only.",
    qualifyingPaper1: [
        {
            category: "SC / ST",
            marks: "33% in each paper"
        },
        {
            category: "OBC",
            marks: "37% in each paper"
        },
        {
            category: "EWS",
            marks: "35% in each paper"
        },
        {
            category: "PwBD",
            marks: "33% in each paper (except DEST)"
        },
        {
            category: "Others",
            marks: "40% in each paper"
        }
    ],
    qualifyingDest: [
        {
            category: "Gen / OBC / EWS",
            marks: "75%"
        },
        {
            category: "SC / ST / PwBD (if not exempted)",
            marks: "60%"
        }
    ],
    selectionNotes: [
        "Merit is drawn only on Paper I marks — the DEST is qualifying, and its marks are never added to the merit list.",
        "Candidates shortlisted for the DEST: three times the number of notified vacancies.",
        "Paper I and the DEST must each be qualified separately for final selection.",
        "The DEST is conducted subsequently after the written examination — not on the same day."
    ],
    sources: [
        "Directorate letter 17-08/2018-SPB-I dated 10-05-2019 — Annexure C pattern and syllabus, as amended (the standing PA/SA LDCE syllabus)",
        "Directorate letter 17-08/2018-SPN-I dated 19-12-2022 — DEST parameters (1000 key depressions)",
        "Directorate letter 17-08/2018-SPN-I dated 29-05-2024 — Paper II removed",
        "India Post website — Products and Services (the named reference of the syllabus)"
    ]
};
/**
 * The official PA/SA LDCE pattern — copied from Annexure C of the Directorate
 * letter 17-08/2018-SPB-I dated 10-05-2019 as amended: Paper I (100 marks in
 * 2 parts, 120 minutes, 100 multiple-choice questions) plus the qualifying
 * DEST. Every topic row is word-for-word from the official table, and each
 * topic carries a full study note plus a YouTube query for its class.
 */ const paSaPapers = [
    {
        code: "PAPER_I",
        title: "Postal Knowledge, IT, Arithmetic & Reasoning",
        audience: "PA · SA — the competitive paper (merit)",
        duration: "120 minutes",
        marks: "100 marks · 100 questions · 2 parts",
        marksNumeric: 100,
        minutesNumeric: 120,
        questionsNumeric: 100,
        parts: [
            {
                label: "Part A — Postal Knowledge",
                headline: "50 marks · 50 questions of 1 mark each",
                plain: "The postal world plus IT: the Post Office Guide Parts I and II, IT basics and the modernisation project, the Products and Services portfolio, Postal Manual Volume VI with the updated SB Orders, and Postal Manual Volume VII with the Foreign Post Manual.",
                marks: 50,
                questions: 50
            },
            {
                label: "Part B — Arithmetic, Awareness & Reasoning",
                headline: "50 marks · 50 questions of 1 mark each",
                plain: "10 questions of general awareness, 20 questions of basic arithmetic and 20 questions of reasoning and analytical ability — one mark each. No postal manual teaches these, and this track carries no study topics for them; they are practised as general exam preparation, outside the postal shelf.",
                marks: 50,
                questions: 50
            }
        ],
        groups: [
            {
                label: "Post Office Guide Part I",
                count: "10 questions",
                questions: 10,
                source: "Post Office Guide Part I",
                items: [
                    {
                        label: "Post Office Guide Part I (except Telegraphic Money Order)",
                        note: "Guide Part I is the rulebook of domestic post: how the Post Office is organised, its hours of business, the conditions of posting, registration, insurance, VPP, parcels and the prepaid and concessional stamping rules. The examiner asks straight rule questions from it — limits, fees, liability and prohibited articles. Study it as the domestic mail constitution; only the Telegraphic Money Order portion is outside the syllabus.",
                        videoQuery: "Post Office Guide Part 1 postal exam class"
                    }
                ]
            },
            {
                label: "Post Office Guide Part II",
                count: "10 questions",
                questions: 10,
                source: "Post Office Guide Part II",
                items: [
                    {
                        label: "Post Office Guide Part II (except British and Irish Postal Orders)",
                        note: "Guide Part II governs the foreign side: international mail arrangements, the categories and rates for letters, postcards, printed papers, small packets and parcels to foreign countries, and the documentation for exchanges. The British and Irish Postal Orders portion alone is excluded. Expect questions on what may go abroad, how it is charged and the restrictions that apply.",
                        videoQuery: "Post Office Guide Part 2 foreign post postal exam"
                    }
                ]
            },
            {
                label: "Basic terminologies related to IT & Modernisation project",
                count: "10 questions",
                questions: 10,
                source: "Information technology — one official row, the two areas share the questions",
                note: "One official row of the syllabus — the two areas together carry the 10 questions.",
                items: [
                    {
                        label: "Basic terminologies related to IT",
                        note: "The everyday vocabulary of computing — hardware (CPU, memory, input and output devices), software (system and application), operating systems, networks (LAN, WAN), the internet, email, browsers and common file formats. Post offices run on computerised systems such as the Core Banking Solution, so these words appear everywhere in postal work. Learn each term with a one-line meaning and an example.",
                        videoQuery: "basic computer terminology for postal exams"
                    },
                    {
                        label: "Modernisation project of Department of Posts",
                        note: "India Post's IT modernisation — the shift from paper registers to the Core Banking Solution for savings accounts, handheld devices for Gramin Dak Sevaks, e-post and internet banking, and the integrated mail and insurance systems. Know the aims: any-counter service, real-time accounts and doorstep digital payments. Questions check what each project does, not deep technical detail.",
                        videoQuery: "India Post IT modernisation project"
                    }
                ]
            },
            {
                label: "Products and Services",
                count: "10 questions",
                questions: 10,
                source: "India Post website",
                items: [
                    {
                        label: "Products and Services: Mails, Banking & Remittances, Insurance, Stamps and Business (Reference: India Post Website)",
                        note: "The full India Post portfolio exactly as the website presents it: mail services (letter, parcel, speed post, business mail), banking (savings schemes, recurring and time deposits, PPF, Sukanya Samriddhi), remittances (money order, IMT, international transfers), insurance (PLI and RPLI), stamps and philately, and business solutions (business parcel, direct post, media post). The official website is the named reference — study its Products and Services pages section by section.",
                        videoQuery: "India Post products and services full list"
                    }
                ]
            },
            {
                label: "Postal Manual Volume VI & updated SB Orders",
                count: "5 questions",
                questions: 5,
                source: "Postal Manual Volume VI · Savings Bank Orders of the Directorate",
                items: [
                    {
                        label: "Postal Manual Volume VI – Part I",
                        note: "Volume VI Part I is the savings-bank rulebook: the kinds of accounts, who may open them, deposits and withdrawals, interest calculation and the transfer of accounts between offices. Every savings-counter question in the exam traces back to these rules, so learn the limits and conditions by heart.",
                        videoQuery: "Postal Manual Volume 6 savings bank postal exam"
                    },
                    {
                        label: "Postal Manual Volume VI – Part III (chapter I and II)",
                        note: "Only chapters I and II of Part III are in the syllabus — the delivery side of savings work: how savings-bank instruments are delivered, the duties of delivering staff and the records they keep. Study the two chapters as a delivery manual; the rest of the volume is not asked.",
                        videoQuery: "Postal Manual Volume 6 Part 3 postal exam"
                    },
                    {
                        label: "Updated SB Orders issued by Directorate till 31st December of the preceding year in which exam is being conducted",
                        note: "SB Orders are the standing instructions that keep the savings-bank rules current — new schemes, rate revisions, KYC changes and operational clarifications. The exam asks for the orders issued up to 31 December of the year before the exam year. Read the newest orders first: they carry the freshest rates and rule changes.",
                        videoQuery: "SB orders India Post savings bank"
                    }
                ]
            },
            {
                label: "Postal Manual Volume VII & Foreign Post Manual",
                count: "5 questions",
                questions: 5,
                source: "Postal Manual Volume VII · Foreign Post Manual",
                items: [
                    {
                        label: "Postal Manual Volume VII",
                        note: "Volume VII is the Railway Mail Service manual — how mail is sorted, exchanged and carried by train: sorting cases, mail guards, bags and their labels, due mails and the special arrangements of the mail network. Visualise the journey of a letter through the RMS and the rules fall into place.",
                        videoQuery: "Postal Manual Volume 7 RMS railway mail service"
                    },
                    {
                        label: "Foreign Post Manual",
                        note: "The Foreign Post Manual governs international mail inside India — the foreign post offices, exchange offices, customs examination, dispatch and receipt of foreign mails and the accounting with foreign administrations. It explains what happens between a letter posted in India and its flight abroad.",
                        videoQuery: "Foreign Post Manual India Post"
                    }
                ]
            }
        ]
    },
    {
        code: "PAPER_III",
        title: "Data Entry Skill Test (DEST)",
        audience: "PA · SA — qualifying only",
        duration: "15 minutes",
        marks: "25 marks · qualifying",
        marksNumeric: 25,
        minutesNumeric: 15,
        skillTest: {
            target: 1000,
            low: 950,
            high: 1050
        },
        groups: [
            {
                label: "Skill test",
                source: "Directorate letter 17-08/2018-SPN-I dated 19-12-2022",
                items: [
                    {
                        label: "Computer data entry for 15 minutes — 1000 key depressions",
                        note: "1000 key depressions plus or minus 5 percent — at least 950 and not more than 1050 key depressions in 15 minutes on the computer. Qualifying marks: 75 percent for Gen / OBC / EWS and 60 percent for SC / ST / PwBD.",
                        videoQuery: "data entry typing speed test 15 minutes practice"
                    }
                ]
            }
        ]
    }
];
const examTracks = [
    {
        id: "mts-pm-mg",
        shortLabel: "MTS · Postman · Mail Guard",
        title: "MTS / Postman / Mail Guard",
        status: "active",
        tagline: "Complete — the whole library is arranged for this exam",
        description: "The full recruitment track: Paper I (postal knowledge, general awareness and arithmetic), Paper II (postal operations for Postman and Mail Guard), Paper III (local language) and Paper IV (data-entry skill test). Every book, key rule and PYQ in the library today serves this exam.",
        bookIds: academyBooks.map((book)=>book.id),
        papers: examPapers,
        pyqExamCodes: [
            "MTS",
            "POSTMAN_MG"
        ]
    },
    {
        id: "pa-sa",
        shortLabel: "PA · SA",
        title: "Postal Assistant / Sorting Assistant",
        status: "coming-soon",
        tagline: "Official postal syllabus with notes and YouTube classes — series being added gradually",
        description: "The PA/SA LDCE track: one competitive Paper I of 100 questions in 120 minutes (Part A postal knowledge with IT, Part B arithmetic, awareness and reasoning) plus the qualifying data-entry skill test — no language paper since 2024. The Syllabus sheet carries the postal-knowledge half of the official LDCE syllabus, every postal topic with a study note and a YouTube class to watch; the general-studies and arithmetic half of Paper I belongs to general exam practice, not to this postal shelf. The dedicated chapter series and PYQ sets are being added gradually; nothing from the MTS · Postman · Mail Guard shelf is shown inside this track.",
        bookIds: [],
        papers: paSaPapers,
        pyqExamCodes: [
            "PA",
            "SA"
        ],
        pattern: paSaPatternFacts
    }
];
function getExamTrack(id) {
    return examTracks.find((track)=>track.id === id) ?? examTracks[0];
}
const CHAPTER_CROSS_REFERENCES = {
    "ch-06-posting-and-delivery": "Paper II",
    "ch-07-redirection-and-return": "Paper II",
    "ch-10-money-order-service": "Paper II"
};
function paperLabel(code) {
    return code.replace("_", " ").replace("PAPER", "Paper");
}
function trackBooksOf(track) {
    return track.bookIds.map((id)=>academyBooks.find((candidate)=>candidate.id === id)).filter((candidate)=>Boolean(candidate));
}
function paperStudyGroups(track, paper) {
    const books = trackBooksOf(track);
    const singlePaperTrack = track.papers.length === 1;
    const groups = [];
    for (const book of books){
        const primary = singlePaperTrack ? book.chapters : book.chapters.filter((chapter)=>chapter.paper === paperLabel(paper.code));
        if (primary.length > 0) {
            groups.push({
                book,
                chapters: primary
            });
            continue;
        }
        // No chapter of this book is tagged for the paper — but the official
        // syllabus may cross-reference chapters taught under the other paper.
        if (!singlePaperTrack && paper.code === "PAPER_II") {
            const crossed = book.chapters.filter((chapter)=>CHAPTER_CROSS_REFERENCES[chapter.id] === "Paper II");
            if (crossed.length > 0) groups.push({
                book,
                chapters: crossed,
                crossReferenced: true
            });
        }
    }
    return groups;
}
function alsoAskedIn(chapterId) {
    return CHAPTER_CROSS_REFERENCES[chapterId] ?? null;
}
function owningTrackOf(bookId) {
    return examTracks.find((track)=>track.bookIds.includes(bookId)) ?? null;
}
/** Prev/next navigation scoped to an exam track's books, so reading never
 *  drifts into another exam's material (e.g. the PA/SA track stops at its
 *  own last chapter instead of rolling into the Postmen manual). */ function trackChapterChain(track) {
    return trackBooksOf(track).flatMap((book)=>book.chapters.map((chapter)=>({
                book,
                chapter
            })));
}
function nextChapterInTrack(track, chapterId) {
    const chain = trackChapterChain(track);
    const index = chain.findIndex((entry)=>entry.chapter.id === chapterId);
    return index >= 0 && index < chain.length - 1 ? chain[index + 1] : null;
}
function previousChapterInTrack(track, chapterId) {
    const chain = trackChapterChain(track);
    const index = chain.findIndex((entry)=>entry.chapter.id === chapterId);
    return index > 0 ? chain[index - 1] : null;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/postalCalendarData.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * DAK 360 — Postal Calendar 2026
 * India Post holiday calendar with RH, restricted holidays, and important dates
 */ __turbopack_context__.s([
    "calendarStats",
    ()=>calendarStats,
    "postalCalendar2026",
    ()=>postalCalendar2026
]);
const postalCalendar2026 = [
    // Gazetted Holidays (National)
    {
        date: "2026-01-01",
        day: "Thursday",
        name: "New Year's Day",
        type: "Restricted"
    },
    {
        date: "2026-01-14",
        day: "Wednesday",
        name: "Makara Sankranti / Pongal",
        type: "Restricted"
    },
    {
        date: "2026-01-23",
        day: "Friday",
        name: "Netaji Subhas Chandra Bose Jayanti",
        type: "Restricted"
    },
    {
        date: "2026-01-26",
        day: "Monday",
        name: "Republic Day",
        type: "Gazetted"
    },
    {
        date: "2026-02-12",
        day: "Thursday",
        name: "Guru Ravidas Jayanti",
        type: "Restricted"
    },
    {
        date: "2026-02-14",
        day: "Saturday",
        name: "Valentine's Day",
        type: "Restricted"
    },
    {
        date: "2026-02-19",
        day: "Thursday",
        name: "Chhatrapati Shivaji Maharaj Jayanti",
        type: "Restricted"
    },
    {
        date: "2026-02-26",
        day: "Thursday",
        name: "Swami Dayananda Saraswati Jayanti",
        type: "Restricted"
    },
    {
        date: "2026-03-07",
        day: "Saturday",
        name: "Maha Shivaratri",
        type: "Gazetted"
    },
    {
        date: "2026-03-17",
        day: "Tuesday",
        name: "Holi",
        type: "Gazetted"
    },
    {
        date: "2026-03-18",
        day: "Wednesday",
        name: "Holi (2nd Day)",
        type: "Restricted"
    },
    {
        date: "2026-03-25",
        day: "Wednesday",
        name: "Ram Navami",
        type: "Restricted"
    },
    {
        date: "2026-03-29",
        day: "Sunday",
        name: "Mahavir Jayanti",
        type: "Restricted"
    },
    {
        date: "2026-04-01",
        day: "Wednesday",
        name: "Annual Accounts Closing",
        type: "Postal Holiday",
        notes: "All post offices closed for annual accounts closing"
    },
    {
        date: "2026-04-03",
        day: "Friday",
        name: "Good Friday",
        type: "Gazetted"
    },
    {
        date: "2026-04-10",
        day: "Friday",
        name: "Mahavir Jayanti",
        type: "Gazetted"
    },
    {
        date: "2026-04-14",
        day: "Tuesday",
        name: "Ambedkar Jayanti",
        type: "Gazetted"
    },
    {
        date: "2026-04-14",
        day: "Tuesday",
        name: "Vaisakhi / Tamil New Year / Bihu",
        type: "Restricted"
    },
    {
        date: "2026-04-15",
        day: "Wednesday",
        name: "Bengali New Year / Vishu",
        type: "Restricted"
    },
    {
        date: "2026-05-01",
        day: "Friday",
        name: "Labour Day / Maharashtra Day",
        type: "Restricted"
    },
    {
        date: "2026-05-09",
        day: "Saturday",
        name: "Birthday of Rabindranath Tagore",
        type: "Restricted"
    },
    {
        date: "2026-05-21",
        day: "Thursday",
        name: "Buddha Purnima",
        type: "Restricted"
    },
    {
        date: "2026-07-06",
        day: "Monday",
        name: "Eid al-Adha (Bakrid)",
        type: "Gazetted"
    },
    {
        date: "2026-07-07",
        day: "Tuesday",
        name: "Muharram",
        type: "Restricted"
    },
    {
        date: "2026-08-15",
        day: "Saturday",
        name: "Independence Day",
        type: "Gazetted"
    },
    {
        date: "2026-08-16",
        day: "Sunday",
        name: "Parsi New Year",
        type: "Restricted"
    },
    {
        date: "2026-08-19",
        day: "Wednesday",
        name: "Janmashtami",
        type: "Restricted"
    },
    {
        date: "2026-09-05",
        day: "Saturday",
        name: "Teachers' Day",
        type: "Restricted"
    },
    {
        date: "2026-09-10",
        day: "Thursday",
        name: "Ganesh Chaturthi",
        type: "Restricted"
    },
    {
        date: "2026-09-21",
        day: "Monday",
        name: "Milad-un-Nabi",
        type: "Gazetted"
    },
    {
        date: "2026-10-02",
        day: "Friday",
        name: "Gandhi Jayanti",
        type: "Gazetted"
    },
    {
        date: "2026-10-02",
        day: "Friday",
        name: "Lal Bahadur Shastri Jayanti",
        type: "Restricted"
    },
    {
        date: "2026-10-12",
        day: "Monday",
        name: "Dussehra (Vijaya Dashami)",
        type: "Gazetted"
    },
    {
        date: "2026-10-20",
        day: "Tuesday",
        name: "Maharishi Valmiki Jayanti",
        type: "Restricted"
    },
    {
        date: "2026-10-21",
        day: "Wednesday",
        name: "Karva Chauth",
        type: "Restricted"
    },
    {
        date: "2026-10-31",
        day: "Saturday",
        name: "Sardar Patel Jayanti / Ekta Diwas",
        type: "Restricted"
    },
    {
        date: "2026-11-01",
        day: "Sunday",
        name: "Karnataka Rajyotsava",
        type: "Restricted",
        circle: "Karnataka"
    },
    {
        date: "2026-11-05",
        day: "Thursday",
        name: "Diwali (Deepavali)",
        type: "Gazetted"
    },
    {
        date: "2026-11-06",
        day: "Friday",
        name: "Diwali (2nd Day) / Govardhan Puja",
        type: "Restricted"
    },
    {
        date: "2026-11-10",
        day: "Tuesday",
        name: "Bhai Dooj",
        type: "Restricted"
    },
    {
        date: "2026-11-12",
        day: "Thursday",
        name: "Guru Nanak Jayanti",
        type: "Restricted"
    },
    {
        date: "2026-11-24",
        day: "Tuesday",
        name: "Guru Tegh Bahadur Martyrdom Day",
        type: "Restricted"
    },
    {
        date: "2026-12-25",
        day: "Friday",
        name: "Christmas Day",
        type: "Gazetted"
    },
    // Important Postal Dates
    {
        date: "2026-01-01",
        day: "Thursday",
        name: "Q4 FY26 — New Quarter Begins",
        type: "Important Date",
        notes: "SB interest rates reviewed"
    },
    {
        date: "2026-04-01",
        day: "Wednesday",
        name: "Q1 FY27 — New Financial Year",
        type: "Important Date",
        notes: "SB Order for Q1 FY27 rates released"
    },
    {
        date: "2026-07-01",
        day: "Wednesday",
        name: "Q2 FY27 — New Quarter",
        type: "Important Date",
        notes: "SB interest rates reviewed"
    },
    {
        date: "2026-10-01",
        day: "Thursday",
        name: "Q3 FY27 — New Quarter",
        type: "Important Date",
        notes: "SB interest rates reviewed"
    },
    {
        date: "2026-10-09",
        day: "Friday",
        name: "World Post Day",
        type: "Important Date",
        notes: "India Post Foundation Day (1854)"
    },
    {
        date: "2026-10-09",
        day: "Friday",
        name: "National Postal Week Begins",
        type: "Important Date"
    }
];
const calendarStats = {
    totalEntries: postalCalendar2026.length,
    gazetted: postalCalendar2026.filter((h)=>h.type === "Gazetted").length,
    restricted: postalCalendar2026.filter((h)=>h.type === "Restricted").length,
    postalHolidays: postalCalendar2026.filter((h)=>h.type === "Postal Holiday").length,
    examDates: postalCalendar2026.filter((h)=>h.type === "Exam Date").length,
    importantDates: postalCalendar2026.filter((h)=>h.type === "Important Date").length
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/academyVideoClasses.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * DAK 360 — Academy Video Classes data
 *
 * The YouTube study route of the Academy: the free public classes of the
 * Postoffice Coaching channel (@postofficecoaching), mapped unit by unit
 * onto the official MTS / Postman / Mail Guard syllabus, so every topic
 * has a video to watch AND an in-app lesson to read.
 *
 * Sources (public YouTube playlists, extracted with durations):
 *   - "GDS TO MTS EXAM Free Classes ... POSTOFFICE GUIDE PART ONE |
 *      POSTAL MANUAL 5 DEFINITIONS | YEAR 2024" — 124 videos
 *      https://www.youtube.com/playlist?list=PLqm2ntwvQfWqW3qrXYLJRgELa9qWcSGXp
 *   - "Demo Classes 2026" — 9 videos
 *   - Syllabus & eligibility demos — 6 videos
 *   - The 6 demo classes with PDF links listed in the description of the
 *     members-only "GDS TO MTS BATCH 02 For Year 2024" playlist
 *     (https://www.youtube.com/playlist?list=PLqm2ntwvQfWp1-WCW32vYFjQ4Ic6PHF-3)
 *
 * Constraint kept: no emoji anywhere (YouTube titles are cleaned on import).
 */ __turbopack_context__.s([
    "demoVideoSets",
    ()=>demoVideoSets,
    "durationMinutes",
    ()=>durationMinutes,
    "pyqVideoSets",
    ()=>pyqVideoSets,
    "videoChannel",
    ()=>videoChannel,
    "videoClasses",
    ()=>videoClasses,
    "videoCourseStats",
    ()=>videoCourseStats,
    "videoUnits",
    ()=>videoUnits,
    "youtubeWatchUrl",
    ()=>youtubeWatchUrl
]);
const videoChannel = {
    name: "Postoffice Coaching",
    handle: "@postofficecoaching",
    url: "https://www.youtube.com/@postofficecoaching",
    courseUrl: "https://www.youtube.com/playlist?list=PLqm2ntwvQfWqW3qrXYLJRgELa9qWcSGXp",
    membersPlaylist: "https://www.youtube.com/playlist?list=PLqm2ntwvQfWp1-WCW32vYFjQ4Ic6PHF-3",
    about: "A coaching channel for Department of Post exams — GDS to MTS, GDS to Postman & Mail Guard, and PA/SA — with free classes, demo classes and PYQ discussions."
};
const videoUnits = [
    {
        id: "unit-intro",
        label: "Start here — know your exam",
        source: "Syllabus overview",
        accent: "#64748b",
        syllabusTopics: [
            "The four-paper pattern",
            "How the free course is arranged"
        ],
        note: "One short orientation class — then the syllabus begins."
    },
    {
        id: "unit-organisation",
        label: "Organisation & Types of Post Offices; Business Hours",
        source: "Post Office Guide Part I",
        accent: "#e11d48",
        syllabusTopics: [
            "Organisation of the Department",
            "Type of Post Offices",
            "Business Hours"
        ],
        note: "The Directorate down to the Branch Office, night and mobile post offices, and the working-week rules."
    },
    {
        id: "unit-postage",
        label: "Payment of postage — stamps, stationery, franking",
        source: "Post Office Guide Part I",
        accent: "#f59e0b",
        syllabusTopics: [
            "Payment of postage, stamps and stationery"
        ],
        note: "Every legal way to pay postage — with the franking machine rules in depth."
    },
    {
        id: "unit-packing",
        label: "Packing, sealing and posting",
        source: "Post Office Guide Part I",
        accent: "#10b981",
        syllabusTopics: [
            "General rules as to packing, sealing and posting, including the manner of affixing postage stamps"
        ],
        note: "How an article must be packed and posted — coins, letter boxes, clauses 19 to 25."
    },
    {
        id: "unit-address",
        label: "Methods of address",
        source: "Post Office Guide Part I",
        accent: "#0ea5e9",
        syllabusTopics: [
            "Methods of address"
        ],
        note: "Writing addresses the right way — clauses 26 to 31, with certificates of posting."
    },
    {
        id: "unit-postbox",
        label: "Post boxes and post bags",
        source: "Post Office Guide Part I",
        accent: "#8b5cf6",
        syllabusTopics: [
            "Post boxes and Post bags"
        ],
        note: "Rented boxes and bags at the office, and window delivery — clause 55 to 56 in full."
    },
    {
        id: "unit-official",
        label: "Official postal articles; camp and special bags",
        source: "Post Office Guide Part I",
        accent: "#6366f1",
        syllabusTopics: [
            "Official postal articles",
            "Duties of Letter Box Peon (revised in these clauses)"
        ],
        note: "Government mail on India-Post service — clauses 198 to 204, then camp articles, special bags and camp bags."
    },
    {
        id: "unit-prohibited",
        label: "Prohibited postal articles",
        source: "Post Office Guide Part I, Section IV",
        accent: "#dc2626",
        syllabusTopics: [
            "Prohibited postal articles"
        ],
        note: "What may never be posted — Section 4 of the Guide, class by class."
    },
    {
        id: "unit-definitions",
        label: "Postal Manual Volume V — the definitions dictionary",
        source: "Postal Manual Volume V, Chapter I",
        accent: "#7c3aed",
        syllabusTopics: [
            "Definitions (Rules 1-57)"
        ],
        note: "The 57-rule dictionary, fifteen classes long — every office, bag, bundle, slip and order."
    },
    {
        id: "unit-mails",
        label: "Products & Services — Mails",
        source: "India Post website — products",
        accent: "#f97316",
        syllabusTopics: [
            "Products and Services: Mails"
        ],
        note: "The current mail portfolio exactly as published on the India Post website."
    },
    {
        id: "unit-banking",
        label: "Products & Services — Banking & Remittances",
        source: "India Post website — banking",
        accent: "#10b981",
        syllabusTopics: [
            "Products and Services: Banking and Remittances"
        ],
        note: "All nine small-savings instruments and the remittance products — the scheme classes of the course."
    },
    {
        id: "unit-insurance",
        label: "Products & Services — Insurance (PLI / RPLI)",
        source: "India Post website — insurance",
        accent: "#0f766e",
        syllabusTopics: [
            "Products and Services: Insurance"
        ],
        note: "The postal life insurance policies — watch here, then study the full PLI desk in the Business workspace."
    },
    {
        id: "unit-business",
        label: "Products & Services — Business products",
        source: "India Post website — business",
        accent: "#6d28d9",
        syllabusTopics: [
            "Products and Services: Business"
        ],
        note: "The business mailing portfolio that serves corporate customers."
    }
];
const videoClasses = [
    {
        videoId: "09OmvSvZx6M",
        classNumber: 1,
        title: "INTRODUCTION TO SYLLABUS",
        duration: "4:13",
        topics: [
            "What the MTS exam looks like",
            "How the 124 free classes are arranged"
        ],
        chapterIds: [],
        unitId: "unit-intro"
    },
    {
        videoId: "7n-HiYFwaT8",
        classNumber: 2,
        title: "ORGANISATION — POST OFFICE GUIDE PART I GDS to MTS syllabus 2024",
        duration: "19:35",
        topics: [
            "The Directorate, Circles, Regions and Divisions",
            "How the Department is organised"
        ],
        chapterIds: [
            "ch-01-organization-types-of-offices"
        ],
        unitId: "unit-organisation"
    },
    {
        videoId: "_ZfnbY-V_Bs",
        classNumber: 3,
        title: "Types of post offices — Night post office — mobile post office",
        duration: "19:07",
        topics: [
            "Head, Sub and Branch Offices",
            "Night post offices",
            "Mobile post offices"
        ],
        chapterIds: [
            "ch-01-organization-types-of-offices",
            "ch-28-business-hours-night-mobile-offices"
        ],
        unitId: "unit-organisation"
    },
    {
        videoId: "AqL140uY8tg",
        classNumber: 4,
        title: "Normal week days — Business done on Sunday and P.O. Holidays",
        duration: "19:32",
        topics: [
            "Normal weekday business hours",
            "Business done on Sundays and holidays"
        ],
        chapterIds: [
            "ch-28-business-hours-night-mobile-offices"
        ],
        unitId: "unit-organisation"
    },
    {
        videoId: "g76ch1evu6A",
        classNumber: 5,
        title: "post office holidays — franking machine",
        duration: "18:27",
        topics: [
            "Post office holiday list",
            "Introduction to the franking machine"
        ],
        chapterIds: [
            "ch-28-business-hours-night-mobile-offices",
            "ch-04-postage-payment-methods"
        ],
        unitId: "unit-organisation"
    },
    {
        videoId: "Z7HVHthcbM0",
        classNumber: 6,
        title: "franking machine",
        duration: "18:35",
        topics: [
            "Franking machine licence and use"
        ],
        chapterIds: [
            "ch-04-postage-payment-methods"
        ],
        unitId: "unit-postage"
    },
    {
        videoId: "HAyu8vejMSE",
        classNumber: 7,
        title: "franking machine",
        duration: "18:18",
        topics: [
            "Franking machine operation and records"
        ],
        chapterIds: [
            "ch-04-postage-payment-methods"
        ],
        unitId: "unit-postage"
    },
    {
        videoId: "dsH1dH5onyE",
        classNumber: 8,
        title: "franking machine — Spoilt Or Defaced Stamps — Fictitious stamp",
        duration: "23:11",
        topics: [
            "Franking machine",
            "Spoilt and defaced stamps",
            "Fictitious stamps"
        ],
        chapterIds: [
            "ch-04-postage-payment-methods"
        ],
        unitId: "unit-postage"
    },
    {
        videoId: "QixSk4Ls8bE",
        classNumber: 9,
        title: "Packing — Sealing — Posting of coins — Letter boxes",
        duration: "20:19",
        topics: [
            "Packing rules",
            "Sealing",
            "Posting of coins",
            "Letter boxes"
        ],
        chapterIds: [
            "ch-05-conditions-for-transmission"
        ],
        unitId: "unit-packing"
    },
    {
        videoId: "2P4YmtRtwI0",
        classNumber: 10,
        title: "clause no. 19-25",
        duration: "21:18",
        topics: [
            "Guide clauses 19 to 25 — the general posting rules"
        ],
        chapterIds: [
            "ch-05-conditions-for-transmission",
            "ch-06-posting-and-delivery"
        ],
        unitId: "unit-packing"
    },
    {
        videoId: "0bYFR5BkRys",
        classNumber: 11,
        title: "clause no. 26 — Method of address",
        duration: "21:28",
        topics: [
            "Clause 26 — how to address a postal article"
        ],
        chapterIds: [
            "ch-29-methods-of-address-certificate-of-posting"
        ],
        unitId: "unit-address"
    },
    {
        videoId: "STJNeWZ4lIY",
        classNumber: 12,
        title: "clause no. 27-29 — method of address",
        duration: "22:12",
        topics: [
            "Clauses 27 to 29 — address rules continued"
        ],
        chapterIds: [
            "ch-29-methods-of-address-certificate-of-posting"
        ],
        unitId: "unit-address"
    },
    {
        videoId: "lkOjoobXcDE",
        classNumber: 13,
        title: "clause no. 30-23 — method of address — certificate of posting",
        duration: "21:28",
        topics: [
            "Clauses 30 to 31 — incomplete addresses",
            "Certificate of posting"
        ],
        chapterIds: [
            "ch-29-methods-of-address-certificate-of-posting"
        ],
        unitId: "unit-address"
    },
    {
        videoId: "hmNAcxTOTpY",
        classNumber: 14,
        title: "clause no. 55 — Post box and Post bags",
        duration: "20:31",
        topics: [
            "Clause 55 — post boxes and post bags"
        ],
        chapterIds: [
            "ch-30-post-boxes-post-bags-window-delivery"
        ],
        unitId: "unit-postbox"
    },
    {
        videoId: "eNNvNvyLw8A",
        classNumber: 15,
        title: "clause no. 55 — Post box and Post bags",
        duration: "20:28",
        topics: [
            "Post box rents and keys"
        ],
        chapterIds: [
            "ch-30-post-boxes-post-bags-window-delivery"
        ],
        unitId: "unit-postbox"
    },
    {
        videoId: "jD_Z0ecSP_o",
        classNumber: 16,
        title: "clause no. 55 — Post box and Post bags",
        duration: "17:40",
        topics: [
            "Window delivery of mail"
        ],
        chapterIds: [
            "ch-30-post-boxes-post-bags-window-delivery"
        ],
        unitId: "unit-postbox"
    },
    {
        videoId: "_NDvib1s37I",
        classNumber: 17,
        title: "clause no. 55-56 — Post box and Post bags",
        duration: "22:34",
        topics: [
            "Clauses 55 to 56 — the complete box and bag rules"
        ],
        chapterIds: [
            "ch-30-post-boxes-post-bags-window-delivery"
        ],
        unitId: "unit-postbox"
    },
    {
        videoId: "CoMkqCpwrIc",
        classNumber: 18,
        title: "clause no. 198 — Official postal articles",
        duration: "23:06",
        topics: [
            "Clause 198 — official postal articles begin"
        ],
        chapterIds: [
            "ch-31-official-postal-articles-service-stamps"
        ],
        unitId: "unit-official"
    },
    {
        videoId: "db0jZmvipMY",
        classNumber: 19,
        title: "clause no. 199-203 — Official postal articles",
        duration: "20:29",
        topics: [
            "Clauses 199 to 203 — service stamps and official mail"
        ],
        chapterIds: [
            "ch-31-official-postal-articles-service-stamps"
        ],
        unitId: "unit-official"
    },
    {
        videoId: "Zj0fozKKd8E",
        classNumber: 20,
        title: "clause no. 203-204 — Official postal articles",
        duration: "17:42",
        topics: [
            "Clauses 203 to 204 — official mail continued"
        ],
        chapterIds: [
            "ch-31-official-postal-articles-service-stamps"
        ],
        unitId: "unit-official"
    },
    {
        videoId: "CbdQ8mWLOKU",
        classNumber: 21,
        title: "camp articles — special bag — camp bag — Official postal articles",
        duration: "20:55",
        topics: [
            "Camp articles",
            "Special bag",
            "Camp bag"
        ],
        chapterIds: [
            "ch-31-official-postal-articles-service-stamps",
            "ch-34-definitions-dictionary-vol5"
        ],
        unitId: "unit-official"
    },
    {
        videoId: "wLeqr4Jt_lM",
        classNumber: 22,
        title: "camp articles — special bag — camp bag — Official postal articles",
        duration: "24:51",
        topics: [
            "Camp articles, special bag and camp bag — continued"
        ],
        chapterIds: [
            "ch-31-official-postal-articles-service-stamps",
            "ch-34-definitions-dictionary-vol5"
        ],
        unitId: "unit-official"
    },
    {
        videoId: "d_ueX0M2dq4",
        classNumber: 23,
        title: "Section 4 — prohibited articles — Official postal articles",
        duration: "14:57",
        topics: [
            "Section 4 — prohibited articles begin"
        ],
        chapterIds: [
            "ch-32-prohibited-articles-complete-list"
        ],
        unitId: "unit-prohibited"
    },
    {
        videoId: "aPDCdQla5Vg",
        classNumber: 24,
        title: "Section 4 — prohibited articles — Official postal articles",
        duration: "16:06",
        topics: [
            "Prohibited articles — the full list continued"
        ],
        chapterIds: [
            "ch-32-prohibited-articles-complete-list"
        ],
        unitId: "unit-prohibited"
    },
    {
        videoId: "QSMFntHAFho",
        classNumber: 25,
        title: "Section 4 — prohibited articles — Official postal articles",
        duration: "18:57",
        topics: [
            "Prohibited articles — treatment and detection"
        ],
        chapterIds: [
            "ch-32-prohibited-articles-complete-list"
        ],
        unitId: "unit-prohibited"
    },
    {
        videoId: "F-0foWgGgBA",
        classNumber: 26,
        title: "Section 4 — prohibited articles — postal manual 5 definitions",
        duration: "17:21",
        topics: [
            "From prohibited articles into the dictionary — Rules 1 to 4"
        ],
        chapterIds: [
            "ch-34-definitions-dictionary-vol5",
            "ch-32-prohibited-articles-complete-list"
        ],
        unitId: "unit-definitions"
    },
    {
        videoId: "6c4z8NpUrww",
        classNumber: 27,
        title: "postal manual 5 definitions from 5 to 8",
        duration: "15:06",
        topics: [
            "Rules 5 to 8 — the post-office pyramid"
        ],
        chapterIds: [
            "ch-34-definitions-dictionary-vol5"
        ],
        unitId: "unit-definitions"
    },
    {
        videoId: "EQZ3EKqydvE",
        classNumber: 28,
        title: "postal manual 5 definitions from 9 to 10",
        duration: "15:06",
        topics: [
            "Rules 9 to 10 — mail-side offices"
        ],
        chapterIds: [
            "ch-34-definitions-dictionary-vol5"
        ],
        unitId: "unit-definitions"
    },
    {
        videoId: "nA3XXfHRRDo",
        classNumber: 29,
        title: "postal manual 5 definitions from 9 to 12",
        duration: "12:40",
        topics: [
            "Rules 9 to 12 — sorting and returned-letter offices"
        ],
        chapterIds: [
            "ch-34-definitions-dictionary-vol5"
        ],
        unitId: "unit-definitions"
    },
    {
        videoId: "PsNihKCAcI0",
        classNumber: 30,
        title: "postal manual 5 definitions from 13A to 13D",
        duration: "15:17",
        topics: [
            "Rules 13-A to 13-D — foreign-side offices"
        ],
        chapterIds: [
            "ch-34-definitions-dictionary-vol5"
        ],
        unitId: "unit-definitions"
    },
    {
        videoId: "uDsvV05rtaQ",
        classNumber: 31,
        title: "postal manual 5 definitions from 14 to 15",
        duration: "19:08",
        topics: [
            "Rules 14 to 15 — transit sections and mail offices"
        ],
        chapterIds: [
            "ch-34-definitions-dictionary-vol5"
        ],
        unitId: "unit-definitions"
    },
    {
        videoId: "UBcQkRtI6f4",
        classNumber: 32,
        title: "postal manual 5 definitions from 16 to 18",
        duration: "18:28",
        topics: [
            "Rules 16 to 18 — record offices and bag offices"
        ],
        chapterIds: [
            "ch-34-definitions-dictionary-vol5"
        ],
        unitId: "unit-definitions"
    },
    {
        videoId: "hRFHG1Cauy8",
        classNumber: 33,
        title: "postal manual 5 definitions from 19 to 21",
        duration: "15:12",
        topics: [
            "Rules 19 to 21 — staff, sets and batches"
        ],
        chapterIds: [
            "ch-34-definitions-dictionary-vol5"
        ],
        unitId: "unit-definitions"
    },
    {
        videoId: "6wiARKj0HBA",
        classNumber: 34,
        title: "postal manual 5 definitions from 22 to 24",
        duration: "18:33",
        topics: [
            "Rules 22 to 24 — trips, station articles, labelled bundles"
        ],
        chapterIds: [
            "ch-34-definitions-dictionary-vol5"
        ],
        unitId: "unit-definitions"
    },
    {
        videoId: "E7M-dGa-E_E",
        classNumber: 35,
        title: "postal manual 5 definitions from 25 to 26",
        duration: "21:52",
        topics: [
            "Rules 25 to 26 — check-slips and mail bags"
        ],
        chapterIds: [
            "ch-34-definitions-dictionary-vol5"
        ],
        unitId: "unit-definitions"
    },
    {
        videoId: "Ulo6_IrRfX0",
        classNumber: 36,
        title: "postal manual 5 definitions from 26 to 27",
        duration: "19:12",
        topics: [
            "Rules 26 to 27 — airmail and registered bundles"
        ],
        chapterIds: [
            "ch-34-definitions-dictionary-vol5"
        ],
        unitId: "unit-definitions"
    },
    {
        videoId: "jLQz3xzv00Q",
        classNumber: 37,
        title: "postal manual 5 definitions from 28 to 32",
        duration: "17:47",
        topics: [
            "Rules 28 to 32 — registered, insured, parcel bags"
        ],
        chapterIds: [
            "ch-34-definitions-dictionary-vol5"
        ],
        unitId: "unit-definitions"
    },
    {
        videoId: "IX8IkwOtRKg",
        classNumber: 38,
        title: "postal manual 5 definitions from 33 to 39",
        duration: "17:24",
        topics: [
            "Rules 33 to 39 — transit, account, cash, special and camp bags"
        ],
        chapterIds: [
            "ch-34-definitions-dictionary-vol5"
        ],
        unitId: "unit-definitions"
    },
    {
        videoId: "aADTzcESOPs",
        classNumber: 39,
        title: "postal manual 5 definitions from 40 to 47",
        duration: "17:13",
        topics: [
            "Rules 40 to 47 — stations, orders, work-papers and press packets"
        ],
        chapterIds: [
            "ch-34-definitions-dictionary-vol5"
        ],
        unitId: "unit-definitions"
    },
    {
        videoId: "KtASAyc2bc0",
        classNumber: 40,
        title: "postal manual 5 definitions from 48 to 57 A",
        duration: "28:34",
        topics: [
            "Rules 48 to 57-A — due mail, facing, beats, late letters, trial cards"
        ],
        chapterIds: [
            "ch-34-definitions-dictionary-vol5"
        ],
        unitId: "unit-definitions"
    },
    {
        videoId: "JhmkloFFThQ",
        classNumber: 41,
        title: "Product and services — Letter — India post website",
        duration: "18:26",
        topics: [
            "The Letter — India Post's core product"
        ],
        chapterIds: [
            "ch-33-products-services-india-post",
            "ch-02-postal-articles-definition-types"
        ],
        unitId: "unit-mails"
    },
    {
        videoId: "cc7yDNmBTNA",
        classNumber: 42,
        title: "parcel — registered newspaper — book packet — India post website",
        duration: "29:35",
        topics: [
            "Parcel",
            "Registered newspaper",
            "Book packet"
        ],
        chapterIds: [
            "ch-33-products-services-india-post",
            "ch-09-parcel-post-inland"
        ],
        unitId: "unit-mails"
    },
    {
        videoId: "1bJwuLlZDqI",
        classNumber: 43,
        title: "Inland letter card — Postcard — Blind literature — India post website",
        duration: "17:21",
        topics: [
            "Inland letter card",
            "Postcard",
            "Blind literature"
        ],
        chapterIds: [
            "ch-33-products-services-india-post",
            "ch-02-postal-articles-definition-types"
        ],
        unitId: "unit-mails"
    },
    {
        videoId: "gRyyNjZdWtM",
        classNumber: 44,
        title: "Registration — Insurance — India post website",
        duration: "23:34",
        topics: [
            "Registration",
            "Insurance"
        ],
        chapterIds: [
            "ch-33-products-services-india-post",
            "ch-03-registration-of-articles",
            "ch-08-insurance-of-articles"
        ],
        unitId: "unit-mails"
    },
    {
        videoId: "wOg222y7NJY",
        classNumber: 45,
        title: "Insurance — Value payable post — Domestic speed post — India post website",
        duration: "59:03",
        topics: [
            "Insurance",
            "Value payable post",
            "Domestic Speed Post"
        ],
        chapterIds: [
            "ch-33-products-services-india-post",
            "ch-08-insurance-of-articles"
        ],
        unitId: "unit-mails"
    },
    {
        videoId: "ZO2FM1LmqB0",
        classNumber: 46,
        title: "BNPL — COD — Corporate account — Addressing tips — packaging tips",
        duration: "1:02:38",
        topics: [
            "BNPL",
            "Cash on delivery",
            "Corporate account",
            "Addressing and packaging tips"
        ],
        chapterIds: [
            "ch-33-products-services-india-post",
            "ch-05-conditions-for-transmission"
        ],
        unitId: "unit-mails"
    },
    {
        videoId: "JRnfZYp-9bg",
        classNumber: 47,
        title: "Business parcel — Logistics post — International letters and parcel",
        duration: "31:10",
        topics: [
            "Business parcel",
            "Logistics post",
            "International letters and parcels"
        ],
        chapterIds: [
            "ch-33-products-services-india-post"
        ],
        unitId: "unit-mails"
    },
    {
        videoId: "YJcahZGRFOM",
        classNumber: 48,
        title: "International traced packets — Postal rates — export through post office",
        duration: "32:58",
        topics: [
            "International tracked packets",
            "Postal rates",
            "Export through the post office"
        ],
        chapterIds: [
            "ch-33-products-services-india-post"
        ],
        unitId: "unit-mails"
    },
    {
        videoId: "dZ2K5_fSh-c",
        classNumber: 49,
        title: "Postage stamps — Product and services",
        duration: "16:44",
        topics: [
            "Postage stamps — the product side"
        ],
        chapterIds: [
            "ch-33-products-services-india-post",
            "ch-04-postage-payment-methods"
        ],
        unitId: "unit-mails"
    },
    {
        videoId: "Q5rmHOT3wrQ",
        classNumber: 50,
        title: "SB,RD,TD — Banking and remittance — Product and services",
        duration: "31:34",
        topics: [
            "Savings Bank",
            "Recurring Deposit",
            "Time Deposit"
        ],
        chapterIds: [
            "ch-11-sb-account-opening",
            "ch-13-recurring-deposit-rd",
            "ch-14-time-deposit-td"
        ],
        unitId: "unit-banking"
    },
    {
        videoId: "NobRt0FHpLo",
        classNumber: 51,
        title: "MIS, SCSS, PPF — Banking and remittance — Product and services",
        duration: "39:17",
        topics: [
            "Monthly Income Scheme",
            "Senior Citizen Savings Scheme",
            "Public Provident Fund"
        ],
        chapterIds: [
            "ch-15-monthly-income-scheme-mis",
            "ch-16-senior-citizen-scss",
            "ch-20-public-provident-fund-ppf"
        ],
        unitId: "unit-banking"
    },
    {
        videoId: "umnSPuw38I8",
        classNumber: 52,
        title: "SSA, NSC, KVP — Banking and remittance — Product and services",
        duration: "26:17",
        topics: [
            "Sukanya Samriddhi",
            "NSC",
            "KVP"
        ],
        chapterIds: [
            "ch-19-sukanya-samriddhi-ssy",
            "ch-17-national-savings-certificate-nsc",
            "ch-18-kisan-vikas-patra-kvp"
        ],
        unitId: "unit-banking"
    },
    {
        videoId: "cEPVPcZdEVI",
        classNumber: 53,
        title: "Mahilla samman certificate — PM Cares 2021 — Interest rates",
        duration: "23:09",
        topics: [
            "Mahila Samman Savings Certificate",
            "PM Cares children's scheme",
            "Current interest rates"
        ],
        chapterIds: [
            "ch-33-products-services-india-post"
        ],
        unitId: "unit-banking"
    },
    {
        videoId: "zNd7Dq3n6Pw",
        classNumber: 54,
        title: "E Passbook — FAQ on banking — EMO — IFS money order — Product and service",
        duration: "31:57",
        topics: [
            "e-Passbook",
            "Banking FAQs",
            "e-Money Order",
            "IFS money order"
        ],
        chapterIds: [
            "ch-10-money-order-service",
            "ch-33-products-services-india-post"
        ],
        unitId: "unit-banking"
    },
    {
        videoId: "JhDabRY86OY",
        classNumber: 55,
        title: "PMSBY — PMJJY — APY — NPS — ECS — INTERNATIONAL MONEY TRANSFER",
        duration: "26:28",
        topics: [
            "PMSBY",
            "PMJJBY",
            "APY",
            "NPS",
            "ECS",
            "International money transfer"
        ],
        chapterIds: [
            "ch-33-products-services-india-post"
        ],
        unitId: "unit-banking"
    },
    {
        videoId: "tScHQ5idwl4",
        classNumber: 56,
        title: "Postal life insurance and its policies — Product and service india post",
        duration: "28:16",
        topics: [
            "Postal Life Insurance and its policies"
        ],
        chapterIds: [
            "ch-33-products-services-india-post"
        ],
        unitId: "unit-insurance"
    },
    {
        videoId: "j9pyqi6PG-U",
        classNumber: 57,
        title: "RURAL Postal life insurance and its policies — Product and service",
        duration: "12:40",
        topics: [
            "Rural Postal Life Insurance and its policies"
        ],
        chapterIds: [
            "ch-33-products-services-india-post"
        ],
        unitId: "unit-insurance"
    },
    {
        videoId: "JPv2bAPzRMk",
        classNumber: 58,
        title: "Bill mail — Direct Post — Media Post — Business Post — Logistic Post — etc",
        duration: "39:46",
        topics: [
            "Bill mail",
            "Direct post",
            "Media post",
            "Business post",
            "Logistics post"
        ],
        chapterIds: [
            "ch-33-products-services-india-post"
        ],
        unitId: "unit-business"
    }
];
const pyqVideoSets = [
    {
        year: 2025,
        label: "PYQ papers 2025",
        videos: [
            {
                videoId: "YuiYFd372JI",
                classNumber: 124,
                title: "Andhra Pradesh — 2025 — CLASS 01 — Andhra Pradesh —",
                duration: "42:26",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2025"
            }
        ]
    },
    {
        year: 2024,
        label: "Free mock test 2024",
        videos: [
            {
                videoId: "3WjVzrtMPz8",
                classNumber: 123,
                title: "All-India mock test — FREE MOCK TEST 2024 — Postoffice Coaching",
                duration: "9:22",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2024"
            }
        ]
    },
    {
        year: 2023,
        label: "PYQ papers 2023",
        videos: [
            {
                videoId: "tsYoAfC8pks",
                classNumber: 99,
                title: "Andhra Pradesh — — VIDEO 1 PART 1 — ANDHRA PRADESH CIRCLE 2023",
                duration: "29:11",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "ehE5nN4iM7g",
                classNumber: 100,
                title: "Andhra Pradesh — — VIDEO 1 PART 2 — ANDHRA PRADESH CIRCLE 2023",
                duration: "18:38",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "EBZQp6MbfO4",
                classNumber: 101,
                title: "Assam — — VIDEO 2 PART 1 — ASSAM CIRCLE 2023",
                duration: "11:53",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "VFcSE8IjG_c",
                classNumber: 102,
                title: "Assam — — VIDEO 2 PART 2 — ASSAM CIRCLE 2023",
                duration: "20:20",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "JSFsO9jN9wQ",
                classNumber: 103,
                title: "Chhattisgarh — — VIDEO 3 PART 1 — Chhattisgarh and J&K CIRCLE 2023",
                duration: "12:27",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "JsebH_UwE2k",
                classNumber: 104,
                title: "Chhattisgarh — — VIDEO 3 PART 2 — Chhattisgarh and J&K circle 2023",
                duration: "12:20",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "dKgnT2EwNR8",
                classNumber: 105,
                title: "Uttar Pradesh — — VIDEO 4 PART 1 — Utter pradesh circle 2023",
                duration: "15:07",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "ULRcofmwawU",
                classNumber: 106,
                title: "Uttar Pradesh — — VIDEO 4 PART 2 — Utter pradesh circle 2023",
                duration: "16:53",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "Gb8UXv2QiEw",
                classNumber: 107,
                title: "Delhi — — VIDEO 5 PART 1 — Delhi circle 2023",
                duration: "14:16",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "-uBoJU0709Q",
                classNumber: 108,
                title: "Delhi — — VIDEO 5 PART 2 — Delhi circle 2023",
                duration: "15:34",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "ahQkl8y3rQI",
                classNumber: 109,
                title: "Haryana — — VIDEO 6 PART 1 — Haryana circle 2023",
                duration: "12:55",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "3q5LHDbi2Xo",
                classNumber: 110,
                title: "Haryana — — VIDEO 6 PART 2 — Haryana circle 2023",
                duration: "18:48",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "L4CalroJv_s",
                classNumber: 111,
                title: "Himachal Pradesh — — VIDEO 7 PART 1 — Himachal Pradesh circle 2023",
                duration: "18:51",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "hKwxhWMUjEg",
                classNumber: 112,
                title: "Himachal Pradesh — — VIDEO 7 PART 2 — Himachal Pradesh circle 2023",
                duration: "18:04",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "0ydiRKjuNmk",
                classNumber: 113,
                title: "Madhya Pradesh — — VIDEO 8 PART 1 — Madhya Pradesh circle 2023",
                duration: "11:10",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "Weg9PRqNXY8",
                classNumber: 114,
                title: "Madhya Pradesh — — VIDEO 8 PART 2 — Madhya Pradesh circle 2023",
                duration: "12:01",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "b9usuexhsmc",
                classNumber: 115,
                title: "West Bengal — — VIDEO 9 PART 1 — West Bengal circle 2023",
                duration: "11:12",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "LagAGMRwa8c",
                classNumber: 116,
                title: "West Bengal — — VIDEO 9 PART 2 — West Bengal circle 2023",
                duration: "14:30",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "qyPJJE8gFF0",
                classNumber: 117,
                title: "Maharashtra — — VIDEO 10 PART 1 — Maharashtra circle 2023",
                duration: "10:56",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "ZiPCLquJKgs",
                classNumber: 118,
                title: "Maharashtra — — VIDEO 10 PART 2 — Maharashtra circle 2023",
                duration: "13:49",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "Joykm_sDZ78",
                classNumber: 119,
                title: "North East — — VIDEO 11 PART 1 — North East circle 2023",
                duration: "11:33",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "Qv1Hyff2X7o",
                classNumber: 120,
                title: "Odisha — — VIDEO 12 PART 1 — Odisha circle 2023",
                duration: "23:52",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "qilcqKAHB40",
                classNumber: 121,
                title: "Odisha — — VIDEO 12 PART 2 — Odisha circle 2023",
                duration: "20:19",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            },
            {
                videoId: "mbnsgoNrxYY",
                classNumber: 122,
                title: "Punjab — — VIDEO 13 PART 1 — Punjab circle 2023",
                duration: "15:02",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2023"
            }
        ]
    },
    {
        year: 2022,
        label: "PYQ papers 2022",
        videos: [
            {
                videoId: "8BdhCkyJQo0",
                classNumber: 59,
                title: "Course completion — thanks to the batch",
                duration: "4:33",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "we6yy_q1Tbk",
                classNumber: 60,
                title: "Punjab — VIDEO 1 — PUNJAB CIRCLE 2022",
                duration: "20:58",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "7lF2vjpaEaM",
                classNumber: 61,
                title: "Rajasthan — VIDEO 2 — RAJSTHAN CIRCLE 2022",
                duration: "23:21",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "qvVxO9wTY_g",
                classNumber: 62,
                title: "West Bengal — VIDEO 3 — WEST BANGAL CIRCLE 2022",
                duration: "12:45",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "nDmEnwcqaEU",
                classNumber: 63,
                title: "Haryana — VIDEO 4 — HARYANA CIRCLE 2022",
                duration: "25:56",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "iXz_l8L7D0A",
                classNumber: 64,
                title: "Bihar — VIDEO 5 — BIHAR CIRCLE 2022",
                duration: "26:13",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "ydU5fyZbPnQ",
                classNumber: 65,
                title: "Andhra Pradesh — VIDEO 6 — ANDHRA PRADESH CIRCLE 2022",
                duration: "23:54",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "bi3Dz3daUXQ",
                classNumber: 66,
                title: "Assam — — VIDEO 7 — ASSAM CIRCLE 2022",
                duration: "32:24",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "N8q2RA7H17k",
                classNumber: 67,
                title: "Chhattisgarh — — VIDEO 8 — CHHATTISGARH CIRCLE 2022",
                duration: "18:03",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "9_awrC93sGA",
                classNumber: 68,
                title: "Gujarat — — VIDEO 9 — GUJRAT CIRCLE 2022",
                duration: "27:51",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "yox94a8s-oY",
                classNumber: 69,
                title: "Himachal Pradesh — — VIDEO 10 — HIMACHAL PRADESH CIRCLE 2022",
                duration: "25:38",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "1MxI5Ijzi7g",
                classNumber: 70,
                title: "Jharkhand — — VIDEO 11 — JHARKHAND CIRCLE 2022",
                duration: "33:56",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "ZR4N4SM68BI",
                classNumber: 71,
                title: "Jammu & Kashmir — — VIDEO 12 — JAMMU AND KASHMIR CIRCLE 2022",
                duration: "17:00",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "JCMFzbLe9Gg",
                classNumber: 72,
                title: "Circle — — VIDEO — CIRCLE 2022",
                duration: "37:19",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "Gtl4qRPB_34",
                classNumber: 73,
                title: "Kerala — — VIDEO 14 — KERALA CIRCLE 2022",
                duration: "14:24",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "ww3ejcsPNdY",
                classNumber: 74,
                title: "Maharashtra — — VIDEO 15 — MAHARASHTRA CIRCLE 2022",
                duration: "23:38",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "iZnYvnnZAKA",
                classNumber: 75,
                title: "North East — — VIDEO 16 — NORTH EASR CIRCLE 2022",
                duration: "18:30",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "49ZOT6ROZgU",
                classNumber: 76,
                title: "Odisha — — VIDEO 17 — ODISHA CIRCLE 2022",
                duration: "22:32",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "45KJpaVHLzw",
                classNumber: 77,
                title: "Tamil Nadu — — VIDEO 18 — TAMIL NADU CIRCLE 2022",
                duration: "32:26",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            },
            {
                videoId: "YGDWEEMFV-M",
                classNumber: 78,
                title: "Telangana — — VIDEO 19 — TELANGANA CIRCLE 2022",
                duration: "34:48",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2022"
            }
        ]
    },
    {
        year: 2021,
        label: "PYQ papers 2021",
        videos: [
            {
                videoId: "MK-L3Sr-BYs",
                classNumber: 79,
                title: "Punjab — — VIDEO 1 — PUNJAB CIRCLE 2021",
                duration: "30:51",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "lxZ3zEKFlYE",
                classNumber: 80,
                title: "Rajasthan — — VIDEO 2 — RAJASTHAN CIRCLE 2021",
                duration: "39:03",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "bdrjqX8l0GE",
                classNumber: 81,
                title: "Bihar — — VIDEO 3 — BIHAR CIRCLE 2021",
                duration: "38:21",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "UYy5wm1OWy0",
                classNumber: 82,
                title: "Andhra Pradesh — — VIDEO 4 — ANDHRA PRADESH CIRCLE 2021",
                duration: "48:13",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "QexGRBszEec",
                classNumber: 83,
                title: "Assam — — VIDEO 5 — ASSAM CIRCLE 2021",
                duration: "36:22",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "e9pU6FC-qoI",
                classNumber: 84,
                title: "Chhattisgarh — — VIDEO 6 — CHHATTISGARH CIRCLE 2021",
                duration: "44:13",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "s9LEDFgx71c",
                classNumber: 85,
                title: "Gujarat — — VIDEO 7 PART 1 — GUJRAT CIRCLE 2021",
                duration: "24:12",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "gJTN9wnopTQ",
                classNumber: 86,
                title: "Gujarat — — VIDEO 7 PART 2 — GUJRAT CIRCLE 2021",
                duration: "25:59",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "r4wRPa6Vjrg",
                classNumber: 87,
                title: "Himachal Pradesh — — VIDEO 8 PART 1 — HIMACHAL CIRCLE 2021",
                duration: "15:15",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "79iBPtNaaY0",
                classNumber: 88,
                title: "Himachal Pradesh — — VIDEO 8 PART 2 — HIMACHAL CIRCLE 2021",
                duration: "17:03",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "L3AHmGPyU-U",
                classNumber: 89,
                title: "Jammu & Kashmir — — VIDEO 9 Part 1 — J & K CIRCLE 2021",
                duration: "19:49",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "kOQTegGdhWw",
                classNumber: 90,
                title: "Jammu & Kashmir — — VIDEO 9 Part 2 — J & K CIRCLE 2021",
                duration: "11:59",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "MjLgGA1QgG0",
                classNumber: 91,
                title: "Jharkhand — — VIDEO 10 Part 1 — JHARKHAND CIRCLE 2021",
                duration: "21:40",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "Kj-PnuZdOXs",
                classNumber: 92,
                title: "Jharkhand — — VIDEO 10 Part 2 — JHARKHAND CIRCLE 2021",
                duration: "25:04",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "C50lwWxLjsQ",
                classNumber: 93,
                title: "Karnataka — — VIDEO 11 Part 1 — KARNATKA CIRCLE 2021",
                duration: "22:37",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "sVx2ZpMkNVE",
                classNumber: 94,
                title: "Karnataka — — VIDEO 11 Part 2 — KARNATKA CIRCLE 2021",
                duration: "16:34",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "njEfAiFHaKc",
                classNumber: 95,
                title: "Odisha — — VIDEO 12 Part 1 — ODISHA CIRCLE 2021",
                duration: "31:22",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "uV4wxTkMnIE",
                classNumber: 96,
                title: "Odisha — — VIDEO 12 Part 2 — ODISHA CIRCLE 2021",
                duration: "25:06",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "9407Tm-0Hw8",
                classNumber: 97,
                title: "Tamil Nadu — — VIDEO 13 Part 1 — TAMILNADU CIRCLE 2021",
                duration: "20:09",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            },
            {
                videoId: "tRauiH9YFjI",
                classNumber: 98,
                title: "Tamil Nadu — — VIDEO 13 Part 2 — TAMILNADU CIRCLE 2021",
                duration: "25:56",
                topics: [
                    "Previous year question paper discussion"
                ],
                chapterIds: [],
                unitId: "pyq-2021"
            }
        ]
    }
];
const demoVideoSets = [
    {
        id: "demo-2026",
        label: "Demo Classes 2026 — PA/SA, Postman, Mail Guard, MTS",
        note: "Nine free demo classes of the 2026 session — a taste of the full batches.",
        videos: [
            {
                videoId: "9cdSPNgBcvw",
                classNumber: 1,
                title: "Demo Class 01 for PA SA 2026 — Postman 2026 — Mail Guard 2026 — MTS 2026",
                duration: "20:42",
                topics: [
                    "Free demo class of the 2026 session"
                ],
                chapterIds: [],
                unitId: "demo-2026"
            },
            {
                videoId: "0NMOd4wOLtg",
                classNumber: 2,
                title: "Demo Class 02 for PA SA 2026 — Postman 2026 — Mail Guard 2026 — MTS 2026",
                duration: "6:29",
                topics: [
                    "Free demo class of the 2026 session"
                ],
                chapterIds: [],
                unitId: "demo-2026"
            },
            {
                videoId: "jAIs0RGXKDg",
                classNumber: 3,
                title: "Demo Class 03 for PA SA 2026 — Postman 2026 — Mail Guard 2026 — MTS 2026",
                duration: "24:48",
                topics: [
                    "Free demo class of the 2026 session"
                ],
                chapterIds: [],
                unitId: "demo-2026"
            },
            {
                videoId: "Krv4PAtC34E",
                classNumber: 4,
                title: "Demo Class 04 for PA SA 2026 — Postman 2026 — Mail Guard 2026 — MTS 2026",
                duration: "20:44",
                topics: [
                    "Free demo class of the 2026 session"
                ],
                chapterIds: [],
                unitId: "demo-2026"
            },
            {
                videoId: "64gTdfPFcSE",
                classNumber: 5,
                title: "Demo Class 05 for PA SA 2026 — Postman 2026 — Mail Guard 2026 — MTS 2026",
                duration: "20:51",
                topics: [
                    "Free demo class of the 2026 session"
                ],
                chapterIds: [],
                unitId: "demo-2026"
            },
            {
                videoId: "LPigDM5RY9U",
                classNumber: 6,
                title: "Demo Class 06 for PA SA 2026 — Postman 2026 — Mail Guard 2026 — MTS 2026",
                duration: "25:10",
                topics: [
                    "Free demo class of the 2026 session"
                ],
                chapterIds: [],
                unitId: "demo-2026"
            },
            {
                videoId: "wD2qlLINcE0",
                classNumber: 7,
                title: "Demo Class 07 for PA SA 2026 — Postman 2026 — Mail Guard 2026 — MTS 2026",
                duration: "20:33",
                topics: [
                    "Free demo class of the 2026 session"
                ],
                chapterIds: [],
                unitId: "demo-2026"
            },
            {
                videoId: "OOpQ0GLmMiA",
                classNumber: 8,
                title: "Demo Class 08 for PA SA 2026 — Postman 2026 — Mail Guard 2026 — MTS 2026",
                duration: "24:52",
                topics: [
                    "Free demo class of the 2026 session"
                ],
                chapterIds: [],
                unitId: "demo-2026"
            },
            {
                videoId: "fQSMfAVPXIY",
                classNumber: 9,
                title: "Demo Class 09 for PA SA 2026 — Postman 2026 — Mail Guard 2026 — MTS 2026",
                duration: "16:23",
                topics: [
                    "Free demo class of the 2026 session"
                ],
                chapterIds: [],
                unitId: "demo-2026"
            }
        ]
    },
    {
        id: "demo-eligibility",
        label: "Syllabus & eligibility overviews",
        note: "The whole exam pattern and eligibility explained in single videos.",
        videos: [
            {
                videoId: "r08urN1TYvg",
                classNumber: 1,
                title: "Postman / Mail Guard Syllabus and Eligibility by Shiv Kumar (A to Z)",
                duration: "",
                topics: [
                    "The whole Postman & Mail Guard pattern in one video."
                ],
                chapterIds: [],
                unitId: "demo-eligibility"
            },
            {
                videoId: "q2siMUdhnWk",
                classNumber: 2,
                title: "GDS TO MTS Syllabus and Eligibility by Shiv Kumar (A to Z)",
                duration: "",
                topics: [
                    "The whole MTS pattern in one video."
                ],
                chapterIds: [],
                unitId: "demo-eligibility"
            },
            {
                videoId: "0y6FM_E0m44",
                classNumber: 3,
                title: "MTS + PM + MG + PA + SA Combo Batch details by Shiv Kumar",
                duration: "",
                topics: [
                    "Channel batch information."
                ],
                chapterIds: [],
                unitId: "demo-eligibility"
            },
            {
                videoId: "N5H35vmyswg",
                classNumber: 4,
                title: "PA SA Special Complete Batch details by Shiv Kumar",
                duration: "",
                topics: [
                    "Channel batch information."
                ],
                chapterIds: [],
                unitId: "demo-eligibility"
            },
            {
                videoId: "CEoscCBFGAs",
                classNumber: 5,
                title: "Postman / Mail Guard Special Complete Batch details by Shiv Kumar",
                duration: "",
                topics: [
                    "Channel batch information."
                ],
                chapterIds: [],
                unitId: "demo-eligibility"
            },
            {
                videoId: "Oa715wdn2qg",
                classNumber: 6,
                title: "MTS Special Complete Batch details by Shiv Kumar",
                duration: "",
                topics: [
                    "Channel batch information."
                ],
                chapterIds: [],
                unitId: "demo-eligibility"
            }
        ]
    },
    {
        id: "demo-members",
        label: "Free demo classes with study PDFs",
        note: "Listed in the description of the shared members-only batch 02 playlist — each class ships its own PDF notes.",
        videos: [
            {
                videoId: "rMxoGZl0TYk",
                classNumber: 1,
                title: "Demo Class 1 — with study PDFs",
                duration: "",
                topics: [
                    "Free demo class with downloadable PDF notes"
                ],
                chapterIds: [],
                pdfUrls: [
                    "https://tinyurl.com/5a8tsfvw",
                    "https://tinyurl.com/3949xcs9"
                ],
                unitId: "demo-members"
            },
            {
                videoId: "87u0ZUx6PaM",
                classNumber: 2,
                title: "Demo Class 2 — with study PDF",
                duration: "",
                topics: [
                    "Free demo class with downloadable PDF notes"
                ],
                chapterIds: [],
                pdfUrls: [
                    "https://tinyurl.com/2bdrn4k7"
                ],
                unitId: "demo-members"
            },
            {
                videoId: "iKI5-nxzq-8",
                classNumber: 3,
                title: "Demo Class 3 — with study PDF",
                duration: "",
                topics: [
                    "Free demo class with downloadable PDF notes"
                ],
                chapterIds: [],
                pdfUrls: [
                    "https://tinyurl.com/h79s6j5y"
                ],
                unitId: "demo-members"
            },
            {
                videoId: "L5FICXADloc",
                classNumber: 4,
                title: "Demo Class 4 — with study PDFs",
                duration: "",
                topics: [
                    "Free demo class with downloadable PDF notes"
                ],
                chapterIds: [],
                pdfUrls: [
                    "https://tinyurl.com/443az93z",
                    "https://tinyurl.com/33xwyp4t"
                ],
                unitId: "demo-members"
            },
            {
                videoId: "TiPfl7JVMTw",
                classNumber: 5,
                title: "Demo Class 5 — with study PDFs",
                duration: "",
                topics: [
                    "Free demo class with downloadable PDF notes"
                ],
                chapterIds: [],
                pdfUrls: [
                    "https://tinyurl.com/4b7hfjwv",
                    "https://tinyurl.com/y3x6bcew"
                ],
                unitId: "demo-members"
            },
            {
                videoId: "-wfHy4IZtbI",
                classNumber: 6,
                title: "Demo Class 6 — with study PDFs",
                duration: "",
                topics: [
                    "Free demo class with downloadable PDF notes"
                ],
                chapterIds: [],
                pdfUrls: [
                    "https://tinyurl.com/bdzau95w",
                    "https://tinyurl.com/34eh3h8y"
                ],
                unitId: "demo-members"
            }
        ]
    }
];
function durationMinutes(duration) {
    const parts = duration.split(":").map((p)=>parseInt(p, 10));
    if (parts.some((p)=>Number.isNaN(p))) return 0;
    return parts.reduce((sum, p)=>sum * 60 + p, 0) / 60;
}
function youtubeWatchUrl(videoId) {
    return `https://www.youtube.com/watch?v=${videoId}`;
}
const videoCourseStats = {
    get teachingClasses () {
        return videoClasses.length;
    },
    get pyqVideos () {
        return pyqVideoSets.reduce((sum, set)=>sum + set.videos.length, 0);
    },
    get demoVideos () {
        return demoVideoSets.reduce((sum, set)=>sum + set.videos.length, 0);
    },
    get totalVideos () {
        return this.teachingClasses + this.pyqVideos + this.demoVideos;
    },
    get teachingMinutes () {
        return Math.round(videoClasses.reduce((sum, v)=>sum + durationMinutes(v.duration), 0));
    },
    get unitsWithLessons () {
        return videoUnits.filter((unit)=>videoClasses.some((v)=>v.unitId === unit.id && v.chapterIds.length > 0)).length;
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/productsData.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * DAK 360 — Products & Services Hub Data Store
 * 11 product categories: Savings A/c, RD, TD, MIS, SCSS, NSC, KVP, SSA, PLI, RPLI, IPPB, Postal Services
 * Each with: overview, eligibility, documents, interest rates, claim process, FAQs, official references
 * Plus: historical interest rates (2015-2026) for Financial Intelligence
 */ // ============================================================================
// PRODUCT CATEGORIES
// ============================================================================
__turbopack_context__.s([
    "computeProjection",
    ()=>computeProjection,
    "generateAdvisorySummary",
    ()=>generateAdvisorySummary,
    "getComparisonTable",
    ()=>getComparisonTable,
    "historicalRates",
    ()=>historicalRates,
    "productHubStats",
    ()=>productHubStats,
    "products",
    ()=>products,
    "recommendSchemes",
    ()=>recommendSchemes
]);
const products = [
    {
        id: "prod-sb",
        code: "SB",
        name: "Savings Account",
        fullName: "Post Office Savings Account (POSB)",
        shortName: "Savings A/c",
        category: "Savings Account",
        tags: [
            "Savings",
            "Banking"
        ],
        icon: "🏦",
        color: "#dc2626",
        tagline: "Foundational savings account for every Indian",
        overview: "The Post Office Savings Bank (POSB) account is the most accessible savings instrument in India, available at all 1.55 lakh post offices. It serves as the backbone of financial inclusion, allowing any Indian citizen to open an account with just ₹500. Interest is calculated on the minimum balance between the 10th and the last day of each month and credited annually. The account supports cheque facility, ATM-cum-debit cards (in CBS-enabled offices), and seamless fund transfer via NEFT/IMPS. POSB is the gateway account for all other small savings schemes — RD, TD, MIS, SCSS, NSC, KVP, PPF, and SSA can only be opened by an existing POSB account holder. No TDS is deducted on POSB interest, making it tax-efficient for small savers.",
        eligibility: [
            "Single adult or joint account (up to 3 adults)",
            "Guardian on behalf of a minor or person of unsound mind",
            "A minor above 10 years can open in own name",
            "Indian citizenship required; NRI not eligible"
        ],
        documents: [
            {
                name: "Aadhaar Card",
                required: true,
                notes: "Mandatory for KYC"
            },
            {
                name: "PAN Card",
                required: true,
                notes: "Or Form 60 if PAN not available"
            },
            {
                name: "Two recent passport-size photographs",
                required: true
            },
            {
                name: "Address proof (Aadhaar/Voter ID/Utility bill)",
                required: true
            },
            {
                name: "Initial deposit (₹500 minimum)",
                required: true
            },
            {
                name: "Nomination form (Form 1 or 2)",
                required: false,
                notes: "Recommended"
            }
        ],
        interestRate: "4.0% p.a. (Q3 FY27)",
        interestRateValue: 4.0,
        compounding: "Yearly (calculated on min balance 10th-31st of each month)",
        minInvestment: "₹500",
        maxInvestment: "No limit",
        tenure: "No fixed tenure (continuous)",
        taxBenefit: false,
        riskLevel: "Sovereign Guaranteed",
        claimProcess: [
            "Account holder visits the post office with passbook and ID proof",
            "Submit withdrawal slip (SB-7) or use ATM/cheque",
            "For closure: submit account closure form along with passbook and KYC",
            "Balance is paid in cash (up to ₹20,000) or cheque/NEFT (above ₹20,000)",
            "In case of death: nominee claims via Form B with death certificate"
        ],
        faqs: [
            {
                q: "Is POSB interest taxable?",
                a: "Yes, POSB interest is taxable as 'Income from Other Sources'. However, no TDS is deducted. Up to ₹10,000 per year is exempt under Section 80TTA (for individuals/HUF)."
            },
            {
                q: "Can I transfer my POSB account to another post office?",
                a: "Yes, POSB accounts are transferable to any CBS-enabled post office across India free of cost. Submit a transfer request at your home office."
            },
            {
                q: "What is the minimum balance penalty?",
                a: "If balance falls below ₹500 between 10th and last day of month, account enters 'silent' status. After 3 financial years of inactivity, account becomes dormant and is closed."
            },
            {
                q: "Can I get ATM card with POSB?",
                a: "Yes, CBS-enabled post offices issue RuPay ATM-cum-debit cards. Usable at all bank ATMs and for online transactions."
            }
        ],
        references: [
            {
                title: "SB Order 17/2025 — Interest rate revision Q1 FY27",
                source: "Directorate of Posts",
                date: "2025-06-30"
            },
            {
                title: "POSB Manual — Account Opening & Operations",
                source: "Department of Posts",
                date: "2024"
            },
            {
                title: "Government Savings Promotion Act, 1873",
                source: "Ministry of Finance"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    {
        id: "prod-rd",
        code: "RD",
        name: "Recurring Deposit",
        fullName: "Post Office Recurring Deposit (5-Year RD)",
        shortName: "RD",
        category: "RD",
        tags: [
            "Savings",
            "Investment"
        ],
        icon: "📅",
        color: "#ea580c",
        tagline: "Build savings with monthly discipline over 5 years",
        overview: "The 5-year Recurring Deposit (RD) is the most popular small savings scheme for salaried individuals and small savers. You deposit a fixed amount every month for 5 years and receive the maturity value with compounded interest at the end. RD is ideal for building a corpus through systematic monthly savings — for goals like children's education, marriage, or a vehicle purchase. The scheme offers a loan facility of up to 50% of the deposit after 1 year. Default on monthly deposit attracts a small penalty (₹1 per ₹100 per month of default). After 3 defaults, the account becomes discontinued but can be revived within 2 months. Interest is compounded quarterly, ensuring steady growth.",
        eligibility: [
            "Single adult or joint account (up to 3 adults)",
            "Guardian on behalf of a minor",
            "Minor above 10 years in own name",
            "NRI not eligible"
        ],
        documents: [
            {
                name: "Existing POSB Savings Account passbook",
                required: true,
                notes: "Mandatory — RD linked to SB"
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true
            },
            {
                name: "Passport-size photograph",
                required: true
            },
            {
                name: "RD Account Opening Form (AOF-1)",
                required: true
            },
            {
                name: "Nomination form",
                required: false,
                notes: "Recommended"
            },
            {
                name: "Monthly deposit mandate (SB debit or cash)",
                required: true
            }
        ],
        interestRate: "6.7% p.a. (Q3 FY27)",
        interestRateValue: 6.7,
        compounding: "Quarterly",
        minInvestment: "₹100/month (multiples of ₹10)",
        maxInvestment: "No limit",
        tenure: "5 years (60 months)",
        taxBenefit: false,
        riskLevel: "Sovereign Guaranteed",
        claimProcess: [
            "On maturity (5 years), the RD account holder visits the post office with passbook",
            "Submit RD closure form (no separate claim needed if SB-linked)",
            "Maturity amount auto-credited to linked POSB account",
            "Premature closure allowed after 3 years (with penalty: interest rate = SB rate for the entire period)",
            "In case of death before maturity: nominee gets deposit + interest up to date of death at RD rate"
        ],
        faqs: [
            {
                q: "What happens if I miss a monthly deposit?",
                a: "A default fee of ₹1 per ₹100 per month of default is charged. After 3 defaults, the account becomes discontinued. You can revive it by paying all pending dues + default fees within 2 months."
            },
            {
                q: "Can I take a loan against my RD?",
                a: "Yes, after 1 year of opening and up to 50% of the deposit amount. Loan interest = RD rate + 2%. Repay within the RD tenure."
            },
            {
                q: "Is RD interest taxable?",
                a: "Yes, fully taxable as 'Income from Other Sources'. No TDS deducted by post office; you must declare in ITR."
            },
            {
                q: "Can I extend my RD beyond 5 years?",
                a: "No, 5-year RD cannot be extended. Open a new RD on maturity for continued savings."
            }
        ],
        references: [
            {
                title: "SB Order 17/2025 — Interest rate revision Q1 FY27",
                source: "Directorate of Posts",
                date: "2025-06-30"
            },
            {
                title: "Government Savings Promotion Act, 1873 (RD Rules)",
                source: "Ministry of Finance"
            },
            {
                title: "POSB Manual — RD Operations",
                source: "Department of Posts",
                date: "2024"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    {
        id: "prod-td",
        code: "TD",
        name: "Time Deposit",
        fullName: "Post Office Time Deposit (1/2/3/5 Year TD)",
        shortName: "TD",
        category: "TD",
        tags: [
            "Investment"
        ],
        icon: "📆",
        color: "#d97706",
        tagline: "Fixed-term deposit with quarterly compounding",
        overview: "The Post Office Time Deposit (TD) is a lump-sum investment for a fixed period — 1, 2, 3, or 5 years. Unlike bank FDs, post office TD compounds interest quarterly, resulting in higher effective yield. The 5-year TD qualifies for Section 80C tax deduction (up to ₹1.5 lakh per year). TD is ideal for parking lump sums — bonus, retirement benefits, matured amounts — for a known period. Premature closure is allowed after 6 months with penalty. Interest is payable annually (credited to linked SB account) or compounded (paid on maturity), depending on the option chosen. TD accounts can be transferred to any CBS-enabled post office.",
        eligibility: [
            "Single adult or joint account (up to 3 adults)",
            "Guardian on behalf of a minor",
            "Minor above 10 years in own name",
            "NRI not eligible"
        ],
        documents: [
            {
                name: "Existing POSB Savings Account passbook",
                required: true
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true,
                notes: "Mandatory for 80C claim"
            },
            {
                name: "Passport-size photograph",
                required: true
            },
            {
                name: "TD Account Opening Form",
                required: true
            },
            {
                name: "Lump-sum deposit (cheque/cash/NEFT)",
                required: true
            }
        ],
        interestRate: "6.9%-7.5% p.a. (Q3 FY27, varies by tenure)",
        interestRateValue: 7.4,
        compounding: "Quarterly",
        minInvestment: "₹1,000 (multiples of ₹100)",
        maxInvestment: "No limit",
        tenure: "1, 2, 3, or 5 years",
        taxBenefit: true,
        riskLevel: "Sovereign Guaranteed",
        claimProcess: [
            "On maturity, visit post office with TD certificate and SB passbook",
            "Submit TD closure form (or auto-credit if SB-linked)",
            "Maturity amount (principal + compounded interest) credited to linked SB",
            "Premature closure after 6 months: interest = SB rate for the period actually elapsed",
            "In case of death: nominee claims with death certificate; interest paid at contracted rate up to death"
        ],
        faqs: [
            {
                q: "Which TD tenure qualifies for 80C?",
                a: "Only the 5-year TD qualifies for Section 80C deduction (up to ₹1.5 lakh/year). 1, 2, 3-year TDs do not qualify."
            },
            {
                q: "How is TD interest paid?",
                a: "Interest can be credited annually to your linked SB account (monthly income style) or compounded and paid on maturity. Choose at the time of opening."
            },
            {
                q: "Can I break my TD before maturity?",
                a: "Yes, after 6 months from opening. However, interest will be paid at SB rate (currently 4%) for the entire period — not the TD rate."
            },
            {
                q: "Is TD interest taxable?",
                a: "Yes, fully taxable. TDS of 10% is deducted if interest exceeds ₹40,000/year (₹50,000 for senior citizens). 80C deduction applies only to 5-year TD."
            }
        ],
        references: [
            {
                title: "SB Order 17/2025 — Interest rate revision Q1 FY27",
                source: "Directorate of Posts",
                date: "2025-06-30"
            },
            {
                title: "Government Savings Promotion Act, 1873 (TD Rules)",
                source: "Ministry of Finance"
            },
            {
                title: "Income Tax Section 80C — TD Deduction",
                source: "Income Tax Department"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    {
        id: "prod-mis",
        code: "MIS",
        name: "Monthly Income Scheme",
        fullName: "Post Office Monthly Income Scheme (MIS)",
        shortName: "MIS",
        category: "MIS",
        tags: [
            "Investment"
        ],
        icon: "💰",
        color: "#b91c1c",
        tagline: "Earn guaranteed monthly income on your lump sum",
        overview: "The Monthly Income Scheme (MIS) is designed for retirees, pensioners, and anyone seeking a regular monthly income from a lump-sum investment. You invest once and receive fixed monthly interest payouts for 5 years, with the principal returned at maturity. The interest is credited to your linked POSB account on the same date every month. MIS is ideal for senior citizens who want predictable income without depleting their capital. The scheme allows premature closure after 1 year with deductions (2% if closed between 1-3 years, 1% if closed between 3-5 years). Joint accounts (up to 3 adults) allow shared income. The maximum investment limit is ₹9 lakh for a single account and ₹15 lakh for a joint account.",
        eligibility: [
            "Single adult or joint account (up to 3 adults)",
            "Guardian on behalf of a minor (only after minor turns 10)",
            "NRI not eligible"
        ],
        documents: [
            {
                name: "Existing POSB Savings Account passbook",
                required: true,
                notes: "For monthly interest credit"
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true
            },
            {
                name: "Passport-size photograph",
                required: true
            },
            {
                name: "MIS Account Opening Form",
                required: true
            },
            {
                name: "Lump-sum deposit (₹1,000 to ₹9,00,000)",
                required: true
            }
        ],
        interestRate: "7.4% p.a. (Q3 FY27)",
        interestRateValue: 7.4,
        compounding: "Monthly (paid out, not compounded)",
        minInvestment: "₹1,000 (multiples of ₹1,000)",
        maxInvestment: "₹9,00,000 (single) / ₹15,00,000 (joint)",
        tenure: "5 years",
        taxBenefit: false,
        riskLevel: "Sovereign Guaranteed",
        claimProcess: [
            "Monthly interest auto-credited to linked SB account on the same date each month",
            "On maturity (5 years), principal auto-returned to SB account — no claim needed",
            "Premature closure between 1-3 years: deduction of 2% from deposit",
            "Premature closure between 3-5 years: deduction of 1% from deposit",
            "Death before maturity: principal + interest up to death date paid to nominee at contracted rate"
        ],
        faqs: [
            {
                q: "How is the monthly interest calculated?",
                a: "Interest = Principal × 7.4% / 12. For ₹9,00,000 investment, monthly interest = ₹5,550. Credited to your SB account on the same date every month."
            },
            {
                q: "Can I get the monthly interest in cash?",
                a: "No, monthly interest is credited only to your linked POSB SB account. You can withdraw from SB via cheque/ATM."
            },
            {
                q: "What if I close MIS prematurely?",
                a: "Allowed after 1 year. Deduction: 2% of deposit (1-3 years), 1% of deposit (3-5 years). Interest paid at contracted rate up to closure date."
            },
            {
                q: "Is MIS interest taxable?",
                a: "Yes, fully taxable. No TDS deducted by post office. You must declare in ITR as 'Income from Other Sources'."
            }
        ],
        references: [
            {
                title: "SB Order 17/2025 — Interest rate revision Q1 FY27",
                source: "Directorate of Posts",
                date: "2025-06-30"
            },
            {
                title: "Government Savings Promotion Act, 1873 (MIS Rules)",
                source: "Ministry of Finance"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    {
        id: "prod-scss",
        code: "SCSS",
        name: "Senior Citizen Savings Scheme",
        fullName: "Senior Citizen Savings Scheme (SCSS)",
        shortName: "SCSS",
        category: "SCSS",
        tags: [
            "Investment"
        ],
        icon: "👴",
        color: "#991b1b",
        tagline: "Higher interest for citizens aged 60+",
        overview: "The Senior Citizen Savings Scheme (SCSS) is a government-backed scheme exclusively for senior citizens (60+ years). It offers one of the highest interest rates among small savings schemes — currently 8.2% p.a., payable quarterly. The tenure is 5 years, extendable by 3 years on maturity. Investment qualifies for Section 80C deduction (up to ₹1.5 lakh). Maximum investment limit is ₹30 lakh (raised in Budget 2023). Interest is credited quarterly to the linked SB account. Premature closure is allowed after 1 year with penalty (1.5% if 1-2 years, 1% if after 2 years). SCSS is the go-to scheme for retirees seeking regular income with capital protection and tax benefits.",
        eligibility: [
            "Indian citizen aged 60 years or above",
            "Retired civilian employees aged 55+ (within 1 month of retirement)",
            "Retired defence personnel aged 50+ (within 1 month of retirement)",
            "NRI not eligible"
        ],
        documents: [
            {
                name: "Age proof (Aadhaar/Voter ID/PAN with DOB)",
                required: true,
                notes: "Must prove 60+ years"
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true,
                notes: "Mandatory for 80C"
            },
            {
                name: "Passport-size photograph",
                required: true
            },
            {
                name: "Existing POSB Savings Account passbook",
                required: true
            },
            {
                name: "For retired employees: retirement certificate",
                required: false,
                notes: "If availing 55+/50+ relaxation"
            }
        ],
        interestRate: "8.2% p.a. (Q3 FY27)",
        interestRateValue: 8.2,
        compounding: "Quarterly (paid out, not compounded)",
        minInvestment: "₹1,000 (multiples of ₹1,000)",
        maxInvestment: "₹30,00,000",
        tenure: "5 years (extendable by 3 years)",
        taxBenefit: true,
        riskLevel: "Sovereign Guaranteed",
        claimProcess: [
            "Quarterly interest auto-credited to linked SB account (March/June/Sep/Dec)",
            "On maturity (5 years), principal auto-returned to SB — no claim needed",
            "Extension: apply within 1 year of maturity for 3-year extension at prevailing rate",
            "Premature closure 1-2 years: 1.5% penalty on deposit",
            "Premature closure after 2 years: 1% penalty on deposit",
            "Death before maturity: principal + interest paid to nominee at contracted rate"
        ],
        faqs: [
            {
                q: "Can I open multiple SCSS accounts?",
                a: "Yes, you can open multiple SCSS accounts (in different post offices/banks), but the total investment across all accounts must not exceed ₹30 lakh."
            },
            {
                q: "Is SCSS interest taxable?",
                a: "Yes, fully taxable. TDS of 10% is deducted if interest exceeds ₹50,000/year (for senior citizens). 80C deduction available on investment."
            },
            {
                q: "Can I extend SCSS beyond 5 years?",
                a: "Yes, you can extend by 3 years. Apply within 1 year of maturity. Extension at the interest rate prevailing on maturity date."
            },
            {
                q: "What if I retire at 58 — am I eligible?",
                a: "Only if you're a retired civilian (55+) or defence personnel (50+), applying within 1 month of retirement. Otherwise, wait until you turn 60."
            }
        ],
        references: [
            {
                title: "SB Order 17/2025 — Interest rate revision Q1 FY27",
                source: "Directorate of Posts",
                date: "2025-06-30"
            },
            {
                title: "Budget 2023 — SCSS limit raised to ₹30 lakh",
                source: "Ministry of Finance",
                date: "2023-02-01"
            },
            {
                title: "Government Savings Promotion Act, 1873 (SCSS Rules)",
                source: "Ministry of Finance"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    {
        id: "prod-nsc",
        code: "NSC",
        name: "National Savings Certificate",
        fullName: "National Savings Certificate (NSC IX)",
        shortName: "NSC",
        category: "NSC",
        tags: [
            "Investment"
        ],
        icon: "📜",
        color: "#7c2d12",
        tagline: "5-year compounding investment with 80C benefit",
        overview: "The National Savings Certificate (NSC) is a 5-year investment instrument where interest is compounded semi-annually and paid on maturity. NSC offers Section 80C tax deduction on the investment (up to ₹1.5 lakh/year). Additionally, the interest accrued each year (except the final year) is deemed reinvested and also qualifies for 80C — making NSC doubly tax-efficient. The current interest rate is 7.7% p.a. compounded semi-annually, giving an effective yield of ~7.9% at maturity. NSC can be pledged as collateral for loans. Premature closure is allowed only in cases of death of the holder, on court order, or in extreme hardship. NSC VIII (older series) matured; NSC IX is the current scheme.",
        eligibility: [
            "Single adult or joint 'A' type (payable to either)",
            "Joint 'B' type (payable to either or survivor)",
            "Guardian on behalf of a minor",
            "NRI not eligible",
            "HUF and Trust not eligible"
        ],
        documents: [
            {
                name: "Existing POSB Savings Account passbook",
                required: true
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true,
                notes: "Mandatory for 80C"
            },
            {
                name: "Passport-size photograph",
                required: true
            },
            {
                name: "NSC Purchase Form (NC-71)",
                required: true
            },
            {
                name: "Lump-sum deposit (₹1,000+)",
                required: true
            }
        ],
        interestRate: "7.7% p.a. (Q3 FY27, compounded semi-annually)",
        interestRateValue: 7.7,
        compounding: "Semi-annually",
        minInvestment: "₹1,000 (multiples of ₹100)",
        maxInvestment: "No limit",
        tenure: "5 years",
        taxBenefit: true,
        riskLevel: "Sovereign Guaranteed",
        claimProcess: [
            "On maturity (5 years), present NSC certificate at the post office where purchased",
            "Submit discharge form on the back of the certificate",
            "Maturity amount credited to linked SB account",
            "Lost certificate: file FIR, apply for duplicate via Form NC-29",
            "Death before maturity: nominee encashes at contracted rate up to death date",
            "Premature closure: only on death/court order/extreme hardship"
        ],
        faqs: [
            {
                q: "How does the 80C double benefit work?",
                a: "Year 1: Investment up to ₹1.5L qualifies for 80C. Years 2-4: Interest accrued each year is deemed reinvested and also qualifies for 80C (within the ₹1.5L limit). Year 5: Interest is paid out, not eligible for 80C."
            },
            {
                q: "Can I pledge NSC as loan collateral?",
                a: "Yes, NSC can be pledged to banks/financial institutions for loans. The post office records the pledge on the certificate."
            },
            {
                q: "What if my NSC certificate is lost?",
                a: "File an FIR immediately. Apply for a duplicate certificate using Form NC-29 with the FIR copy. The post office issues a duplicate after verification."
            },
            {
                q: "Is NSC interest taxable?",
                a: "Yes, but with the 80C reinvestment benefit (years 2-4), the effective tax is low. Year 5 interest is fully taxable."
            }
        ],
        references: [
            {
                title: "SB Order 17/2025 — Interest rate revision Q1 FY27",
                source: "Directorate of Posts",
                date: "2025-06-30"
            },
            {
                title: "Income Tax Section 80C — NSC Deduction",
                source: "Income Tax Department"
            },
            {
                title: "Government Savings Promotion Act, 1873 (NSC Rules)",
                source: "Ministry of Finance"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    {
        id: "prod-kvp",
        code: "KVP",
        name: "Kisan Vikas Patra",
        fullName: "Kisan Vikas Patra (KVP)",
        shortName: "KVP",
        category: "KVP",
        tags: [
            "Investment"
        ],
        icon: "🌾",
        color: "#a16207",
        tagline: "Your money doubles in 115 months",
        overview: "Kisan Vikas Patra (KVP) is a unique savings instrument where your investment doubles in a fixed period (currently 115 months ≈ 9 years 7 months). The current interest rate is 7.5% p.a. compounded annually. KVP is popular among rural investors who prefer the simplicity of 'money doubles' over interest calculations. The certificate can be encashed prematurely after 2 years and 6 months (with conditions), transferred between post offices, and pledged as loan collateral. KVP does not qualify for Section 80C deduction. Interest is fully taxable. Despite the name 'Kisan' (farmer), KVP is open to all Indian citizens — not just farmers.",
        eligibility: [
            "Single adult or joint 'A' type",
            "Joint 'B' type (payable to either or survivor)",
            "Guardian on behalf of a minor",
            "NRI not eligible",
            "HUF not eligible"
        ],
        documents: [
            {
                name: "Existing POSB Savings Account passbook",
                required: true
            },
            {
                name: "Aadhaar Card",
                required: true,
                notes: "Mandatory for KVP since 2018"
            },
            {
                name: "PAN Card",
                required: true
            },
            {
                name: "Passport-size photograph",
                required: true
            },
            {
                name: "KVP Purchase Form",
                required: true
            },
            {
                name: "Lump-sum deposit (₹1,000+)",
                required: true
            }
        ],
        interestRate: "7.5% p.a. (Q3 FY27, doubles in 115 months)",
        interestRateValue: 7.4,
        compounding: "Yearly",
        minInvestment: "₹1,000 (multiples of ₹100)",
        maxInvestment: "No limit",
        tenure: "115 months (9 years 7 months) — money doubles",
        taxBenefit: false,
        riskLevel: "Sovereign Guaranteed",
        claimProcess: [
            "On maturity (115 months), present KVP certificate at post office",
            "Submit discharge on the back of the certificate",
            "Maturity amount (2× investment) credited to SB account",
            "Premature encashment: allowed after 2 years 6 months",
            "Lost certificate: file FIR, apply for duplicate",
            "Death before maturity: nominee encashes at contracted rate"
        ],
        faqs: [
            {
                q: "Does KVP qualify for 80C?",
                a: "No. KVP investment does not qualify for any tax deduction. Interest is also fully taxable."
            },
            {
                q: "Can I encash KVP before 115 months?",
                a: "Yes, prematurely after 2 years and 6 months. However, the interest rate will be adjusted — you won't get the full doubling benefit."
            },
            {
                q: "Is KVP only for farmers?",
                a: "No. Despite the name 'Kisan', KVP is open to all Indian citizens. The name is historical."
            },
            {
                q: "Can I transfer KVP to another person?",
                a: "Yes, KVP can be transferred from one person to another once, with proper endorsement at the post office."
            }
        ],
        references: [
            {
                title: "SB Order 17/2025 — Interest rate revision Q1 FY27",
                source: "Directorate of Posts",
                date: "2025-06-30"
            },
            {
                title: "Government Savings Promotion Act, 1873 (KVP Rules)",
                source: "Ministry of Finance"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    {
        id: "prod-ssa",
        code: "SSA",
        name: "Sukanya Samriddhi Account",
        fullName: "Sukanya Samriddhi Yojana (SSA/SSY)",
        shortName: "SSA",
        category: "SSA",
        tags: [
            "Investment"
        ],
        icon: "👧",
        color: "#dc2626",
        tagline: "For your daughter's education and marriage",
        overview: "Sukanya Samriddhi Yojana (SSY) is a flagship government scheme for the girl child, launched on 22 January 2015 as part of the Beti Bachao Beti Padhao campaign. A guardian opens an account for a girl child below 10 years. The current interest rate is 8.2% p.a. (Q3 FY27) — among the highest in small savings schemes. Deposits can be made for 15 years; the account matures after 21 years. Annual deposit: ₹250 to ₹1,50,000. Investment qualifies for Section 80C. Interest is tax-free (EEE status: Exempt-Exempt-Exempt). Premature withdrawal allowed for higher education (up to 50% of balance) after the girl turns 18. Account can be transferred to another post office/bank. Normal closure at 21 years; for marriage, can be closed after the girl turns 18.",
        eligibility: [
            "Girl child below 10 years of age (born after 2 December 2003)",
            "Guardian (parent or legal guardian) opens the account",
            "Maximum 2 accounts per family (3 for twins/triplets from second delivery)",
            "Indian citizenship required"
        ],
        documents: [
            {
                name: "Girl child's birth certificate",
                required: true,
                notes: "To prove age < 10 years"
            },
            {
                name: "Guardian's Aadhaar Card",
                required: true
            },
            {
                name: "Guardian's PAN Card",
                required: true,
                notes: "Mandatory for 80C"
            },
            {
                name: "Guardian's passport-size photograph",
                required: true
            },
            {
                name: "Address proof of guardian",
                required: true
            },
            {
                name: "SSA Account Opening Form (SB-9)",
                required: true
            },
            {
                name: "Initial deposit (₹250+)",
                required: true
            }
        ],
        interestRate: "8.2% p.a. (Q3 FY27) — highest among small savings",
        interestRateValue: 8.2,
        compounding: "Yearly",
        minInvestment: "₹250/year",
        maxInvestment: "₹1,50,000/year",
        tenure: "21 years from account opening (deposits for 15 years)",
        taxBenefit: true,
        riskLevel: "Sovereign Guaranteed",
        claimProcess: [
            "Account matures 21 years from opening — no claim needed, auto-closed",
            "Premature closure for marriage: allowed after girl turns 18 (with marriage proof)",
            "Premature withdrawal for higher education: up to 50% of balance, after girl turns 18",
            "Normal closure at 21: full balance + interest paid to the girl child",
            "Death of girl child: account closed, balance paid to guardian"
        ],
        faqs: [
            {
                q: "What is the EEE tax status?",
                a: "EEE = Exempt-Exempt-Exempt. (1) Investment qualifies for 80C deduction, (2) Interest earned is tax-free, (3) Maturity amount is tax-free. One of the most tax-efficient schemes in India."
            },
            {
                q: "Can I skip deposits in some years?",
                a: "Yes, but minimum ₹250/year is mandatory. If you deposit less than ₹250, a ₹50 penalty is charged per year of default."
            },
            {
                q: "When can I withdraw for education?",
                a: "After the girl turns 18, you can withdraw up to 50% of the previous year's balance for higher education. Purpose must be proved with admission documents."
            },
            {
                q: "Can SSA be transferred to another bank?",
                a: "Yes, SSA can be transferred between post offices and authorized banks free of cost. The interest rate remains the same."
            }
        ],
        references: [
            {
                title: "SB Order — SSY interest rate, 8.2% (Q3 FY27)",
                source: "Directorate of Posts",
                date: "2026-10-01"
            },
            {
                title: "Sukanya Samriddhi Account Rules, 2016",
                source: "Ministry of Finance"
            },
            {
                title: "Beti Bachao Beti Padhao Campaign",
                source: "Ministry of Women and Child Development",
                date: "2015-01-22"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    {
        id: "prod-ppf",
        code: "PPF",
        name: "Public Provident Fund",
        fullName: "Public Provident Fund (PPF)",
        shortName: "PPF",
        category: "PPF",
        icon: "\u{1F3E6}",
        color: "#16a34a",
        tags: [
            "Savings",
            "Tax Benefit",
            "Long Term"
        ],
        tagline: "15-year tax-free wealth creation with EEE status",
        overview: "The Public Provident Fund (PPF) is a 15-year long-term savings scheme offered by India Post, backed by the Government of India. It offers tax-free interest and maturity (EEE status — Exempt Exempt Exempt). PPF is one of the most popular tax-saving instruments under Section 80C of the Income Tax Act, with a maximum annual deposit of Rs. 1.5 lakh. The account can be extended in 5-year blocks after maturity. Loans are available from the 3rd to 6th year, and partial withdrawals are allowed from the 7th year onwards.",
        interestRate: "7.1% p.a. (Q3 FY27, compounded yearly)",
        interestRateValue: 7.1,
        compounding: "yearly",
        minInvestment: "\u20B9500/year",
        maxInvestment: "\u20B91,50,000/year",
        tenure: "15 years (extendable in 5-year blocks)",
        taxBenefit: true,
        riskLevel: "Sovereign Guaranteed",
        eligibility: [
            "Any Indian citizen (including minors with guardian)",
            "Only one account per person",
            "NRI cannot open new account (existing continues to maturity)",
            "Minimum Rs. 500/year, maximum Rs. 1.5 lakh/year"
        ],
        documents: [
            {
                name: "Aadhaar card",
                required: true
            },
            {
                name: "PAN card",
                required: true
            },
            {
                name: "Address proof",
                required: true
            },
            {
                name: "Passport-size photograph",
                required: true
            },
            {
                name: "Initial deposit (minimum Rs. 500)",
                required: true
            }
        ],
        claimProcess: [
            "Submit Form C (closure form) at the post office on maturity (15 years)",
            "Provide original passbook + identity proof",
            "Amount credited to savings account within 7 working days",
            "For extension: submit Form H within 1 year of maturity"
        ],
        faqs: [
            {
                q: "What is the PPF interest rate for 2025-26?",
                a: "7.1% per annum (compounded yearly), effective Q3 FY27. The rate is revised quarterly by the Ministry of Finance."
            },
            {
                q: "Can I withdraw PPF before 15 years?",
                a: "Partial withdrawal is allowed from the 7th year onwards, up to 50% of the balance at the end of the 4th preceding year or the preceding year, whichever is lower."
            },
            {
                q: "Is PPF interest taxable?",
                a: "No. PPF has EEE status — the deposit, interest, and maturity are all tax-free."
            },
            {
                q: "What happens after 15 years?",
                a: "The account can be extended in 5-year blocks indefinitely. Submit Form H within 1 year of maturity to extend."
            }
        ],
        references: [
            {
                title: "India Post Savings Schemes",
                source: "indiapost.gov.in",
                url: "https://www.indiapost.gov.in/banking-services/savings"
            },
            {
                title: "PPF Act 1968",
                source: "Ministry of Finance"
            },
            {
                title: "Section 80C, Income Tax Act",
                source: "Income Tax Department"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    {
        id: "prod-mssc",
        code: "MSSC",
        name: "Mahila Samman Savings Certificate",
        fullName: "Mahila Samman Savings Certificate (MSSC)",
        shortName: "MSSC",
        category: "MSSC",
        tags: [
            "Savings",
            "Women",
            "Short Term"
        ],
        icon: "👩",
        color: "#7c3aed",
        tagline: "A 2-year certificate for women, at a high short-term rate",
        overview: "The Mahila Samman Savings Certificate was announced in the Union Budget 2023-24 and launched on 31 March 2023. It is a 2-year certificate exclusively for women depositors — any woman can open one for herself, and a guardian can open one for a minor girl. Interest compounds quarterly at 7.5% p.a., one of the highest short-term declared rates in the small-savings shelf. The deposit cap is ₹2 lakh in a financial year, in aggregate across all MSSC accounts of the depositor. Premature closure is allowed after 6 months from opening — in that case the deposit is returned with interest at the SB rate for the elapsed period. On maturity at 2 years the full amount is payable at the counter; in case of death, the nominee claims with the certificate and death certificate.",
        eligibility: [
            "Any woman — resident Indian, any age",
            "A guardian can open for a minor girl",
            "Maximum ₹2,00,000 in a financial year, in aggregate across all MSSC accounts",
            "Multiple accounts allowed within the ₹2 lakh yearly aggregate cap"
        ],
        documents: [
            {
                name: "Aadhaar card",
                required: true
            },
            {
                name: "PAN card or Form 60",
                required: true
            },
            {
                name: "Passport-size photograph",
                required: true
            },
            {
                name: "Initial deposit (₹1,000 minimum)",
                required: true
            },
            {
                name: "Nomination form",
                required: false,
                notes: "Recommended"
            }
        ],
        interestRate: "7.5% p.a. (Q3 FY27, compounded quarterly)",
        interestRateValue: 7.5,
        compounding: "quarterly",
        minInvestment: "₹1,000",
        maxInvestment: "₹2,00,000 per financial year (aggregate across accounts)",
        tenure: "2 years (24 months, fixed)",
        taxBenefit: false,
        riskLevel: "Sovereign Guaranteed",
        claimProcess: [
            "On maturity (2 years): encash the certificate at any post office — the full maturity value is paid at the counter",
            "Premature closure (after 6 months): deposit returned with interest at the SB rate for the period elapsed",
            "Death before maturity: nominee claims with the certificate and death certificate; payable within 7 working days",
            "Transfer between post offices follows the same CBS transfer route as other certificates"
        ],
        faqs: [
            {
                q: "Who can open MSSC?",
                a: "Any woman for herself, and a guardian for a minor girl. Men cannot open one — the scheme is exclusively for women depositors."
            },
            {
                q: "How many MSSC accounts can I hold?",
                a: "More than one, but the total deposit across all MSSC accounts is capped at ₹2 lakh per financial year."
            },
            {
                q: "Can I close it before 2 years?",
                a: "Yes, after 6 months from opening. You get the deposit back with interest at the SB rate (4.0% p.a.) for the elapsed period — not the full 7.5%."
            },
            {
                q: "Is there a Section 80C benefit?",
                a: "No — MSSC does not carry an 80C deduction. Its edge is the short 2-year tenure at a high declared rate."
            }
        ],
        references: [
            {
                title: "Mahila Samman Savings Certificate Scheme, 2023",
                source: "Ministry of Finance, Gazette notification",
                date: "2023-03-31"
            },
            {
                title: "India Post Saving Schemes",
                source: "indiapost.gov.in",
                url: "https://www.indiapost.gov.in/banking-services/savings"
            },
            {
                title: "Government of India — Small Savings Rates, Q3 FY 2026-27",
                source: "Department of Economic Affairs",
                date: "2026-10-01"
            }
        ],
        lastUpdated: "2026-10-31"
    },
    {
        id: "prod-pmc",
        code: "PMC",
        name: "PM CARES for Children",
        fullName: "PM CARES for Children Scheme",
        shortName: "PM CARES",
        category: "PMC",
        tags: [
            "Benefit",
            "Children"
        ],
        icon: "🧒",
        color: "#0f766e",
        tagline: "A ₹10 lakh corpus for children orphaned by COVID-19 — served by the post office",
        overview: "The PM CARES for Children Scheme was announced on 29 May 2021 for children who lost both parents, or the surviving parent, or legal guardian, or adoptive parent(s) to COVID-19 between 11 March 2020 and 28 February 2022. Each eligible child receives a corpus of ₹10 lakh from the PM CARES Fund, held in the child's name and administered through the Department of Posts as a savings-certificate-style account. The child receives a monthly stipend of ₹4,000 from the corpus until the age of 18, and the corpus matures and is paid out when the child turns 23. There is no declared public interest rate on this corpus — it is a benefit scheme, not an openable deposit product: no member of the public can deposit into it. The post office's role is account keeping, maturity payout and claim processing.",
        eligibility: [
            "Children who lost both parents, or the surviving parent, or legal guardian, or adoptive parent(s), to COVID-19",
            "The loss must fall between 11 March 2020 and 28 February 2022",
            "Passport-size photo, death certificate(s) of the parent(s), and the child's Aadhaar are the working papers",
            "Not openable by the general public — enrolment is departmental"
        ],
        documents: [
            {
                name: "Death certificate(s) of parent(s)/guardian, naming COVID-19",
                required: true
            },
            {
                name: "Child's Aadhaar",
                required: true
            },
            {
                name: "Child's birth certificate (age proof)",
                required: true
            },
            {
                name: "Nominee/guardian KYC where the child is a minor",
                required: true
            }
        ],
        interestRate: "No declared public rate — a ₹10 lakh benefit corpus, not a deposit product",
        interestRateValue: null,
        compounding: "Not applicable",
        minInvestment: "Not openable by the public — corpus contributed by the PM CARES Fund",
        maxInvestment: "₹10,00,000 corpus per eligible child (fixed)",
        tenure: "Monthly ₹4,000 stipend till 18 · corpus matures at 23",
        taxBenefit: false,
        riskLevel: "Sovereign Guaranteed",
        claimProcess: [
            "Enrolment is departmental — the district administration verifies the COVID-19 orphan status",
            "The corpus is held in the child's name at the post office from enrolment",
            "A monthly stipend of ₹4,000 is paid from the corpus until the child turns 18",
            "The corpus is paid out on the child turning 23 — the post office settles it like a certificate maturity",
            "On death before maturity, the balance follows the certificate claim route with the death certificate"
        ],
        faqs: [
            {
                q: "Can I open a PM CARES for Children account?",
                a: "No. It is not a deposit product — the corpus is contributed by the PM CARES Fund for children orphaned by COVID-19. The post office keeps the account and pays it out."
            },
            {
                q: "What does the child receive?",
                a: "A monthly stipend of ₹4,000 until the age of 18, and the ₹10 lakh corpus when they turn 23."
            },
            {
                q: "What interest does it earn?",
                a: "No public rate is declared for this corpus — it is a benefit scheme, so it is not quoted alongside the small-savings rates."
            },
            {
                q: "What is the post office's role?",
                a: "Account keeping, the monthly stipend disbursement, and the maturity payout at 23 — the same counter that serves the certificate schemes."
            }
        ],
        references: [
            {
                title: "PM CARES for Children Scheme — announcement",
                source: "Prime Minister's Office",
                date: "2021-05-29"
            },
            {
                title: "PM CARES for Children Scheme — operational guidelines",
                source: "Department of Posts",
                date: "2021-06"
            },
            {
                title: "India Post Saving Schemes",
                source: "indiapost.gov.in",
                url: "https://www.indiapost.gov.in/banking-services/savings"
            }
        ],
        lastUpdated: "2026-10-31"
    },
    {
        id: "prod-pli",
        code: "PLI",
        name: "Postal Life Insurance",
        fullName: "Postal Life Insurance (PLI)",
        shortName: "PLI",
        category: "PLI",
        tags: [
            "Insurance"
        ],
        icon: "🛡️",
        color: "#ea580c",
        tagline: "India's oldest life insurance (since 1884)",
        overview: "Postal Life Insurance (PLI), established on 1 February 1884, is the oldest life insurance scheme in India — predating LIC by over 70 years. Originally for postal employees, PLI now covers all central and state government employees, PSUs, universities, and local bodies. PLI offers 5 policy types: Whole Life Assurance (WLA), Endowment Assurance (EA), Anticipated Endowment Assurance (AEA), Convertible Term Assurance (CTA), and Children Policy. Bonus rates are declared annually (2024-25: WLA ₹80/1000 SA, EA ₹75/1000 SA, AEA ₹70/1000 SA). PLI is known for its low premiums (no agent commission), high bonus rates, and sovereign guarantee. Policy can be surrendered after 3 years; loan available after 1 year. Claims settled within 30 days.",
        eligibility: [
            "Central/State Government employees",
            "Employees of PSUs, universities, local bodies, nationalized banks",
            "Defence personnel, paramilitary forces",
            "Age 19-55 years (varies by policy type)",
            "Now extended to professionals (doctors, engineers, lawyers, CAs) in select categories"
        ],
        documents: [
            {
                name: "Employer certificate (PLI-2 form)",
                required: true,
                notes: "Proves govt/PSU employment"
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true
            },
            {
                name: "Age proof (birth certificate/matric certificate)",
                required: true
            },
            {
                name: "Passport-size photograph",
                required: true
            },
            {
                name: "Medical report (for high SA)",
                required: false,
                notes: "Above ₹25,000 SA"
            },
            {
                name: "Nomination form",
                required: true
            }
        ],
        interestRate: "Bonus-based (2025-26: WLA ₹80, EA ₹75, AEA ₹70 per ₹1000 SA)",
        interestRateValue: null,
        compounding: "Bonus-based (declared annually)",
        minInvestment: "Sum assured: ₹20,000 to ₹50,00,000",
        maxInvestment: "₹50,00,000 (sum assured)",
        tenure: "Varies by policy (WLA: lifetime, EA: 5-35 yrs, AEA: 15/20/25 yrs)",
        taxBenefit: true,
        riskLevel: "Sovereign Guaranteed",
        claimProcess: [
            "Death claim: nominee submits claim form + original policy + death certificate",
            "Maturity claim: policyholder submits policy + discharge form on maturity",
            "Claims settled within 30 days of complete documentation",
            "Surrender: allowed after 3 years; surrender value = percentage of premiums paid",
            "Loan: available after 1 year; loan amount up to 90% of surrender value",
            "Online claim submission via PLI portal (pli.indiapost.gov.in)"
        ],
        faqs: [
            {
                q: "Why are PLI premiums lower than LIC?",
                a: "PLI has no agent commission (salaried postal staff serve as agents), no advertising costs, and operates on a not-for-profit basis. Savings are passed to policyholders as lower premiums and higher bonuses."
            },
            {
                q: "Are PLI proceeds taxable?",
                a: "No. PLI maturity and death claims are tax-free under Section 10(10D). Premiums also qualify for 80C deduction."
            },
            {
                q: "Can I take a loan on my PLI policy?",
                a: "Yes, after 1 year of policy. Loan amount up to 90% of surrender value. Interest rate = PLI rate + 2%."
            },
            {
                q: "What happens if I miss premium?",
                a: "Grace period of 30 days (15 days for monthly mode). After grace, policy lapses. Revive within 5 years by paying arrears + interest."
            }
        ],
        references: [
            {
                title: "PLI Rules, 2011",
                source: "Department of Posts"
            },
            {
                title: "PLI Bonus Declaration 2024-25",
                source: "Directorate of Posts",
                date: "2024-12-01"
            },
            {
                title: "Indian Postal Life Insurance Act, 1884",
                source: "Government of India"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    {
        id: "prod-rpli",
        code: "RPLI",
        name: "Rural Postal Life Insurance",
        fullName: "Rural Postal Life Insurance (RPLI)",
        shortName: "RPLI",
        category: "RPLI",
        tags: [
            "Insurance"
        ],
        icon: "🛡️",
        color: "#d97706",
        tagline: "Life insurance for rural India (since 1995)",
        overview: "Rural Postal Life Insurance (RPLI) was launched on 24 March 1995 to extend life insurance cover to rural India, where insurance penetration was historically low. RPLI covers rural population including farmers, artisans, self-employed, and rural wage earners. RPLI offers the same 5 policy types as PLI: WLA, EA, AEA, CTA, and Children Policy. Bonus rates for 2024-25: WLA ₹75/1000 SA, EA ₹70/1000 SA, AEA ₹65/1000 SA — slightly lower than PLI due to higher servicing costs in rural areas. Premiums are affordable, with monthly, quarterly, half-yearly, and yearly modes. RPLI is sold through Gramin Dak Sevaks (GDS) and postal officials. The scheme has been a major driver of financial inclusion in rural India.",
        eligibility: [
            "Rural residents (age 19-55 years, varies by policy)",
            "Farmers, agricultural labourers, artisans",
            "Self-employed in rural areas",
            "Rural wage earners",
            "No employment condition (unlike PLI)"
        ],
        documents: [
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card or Form 60",
                required: true
            },
            {
                name: "Age proof (birth certificate/matric certificate)",
                required: true
            },
            {
                name: "Address proof (rural address)",
                required: true
            },
            {
                name: "Passport-size photograph",
                required: true
            },
            {
                name: "RPLI Proposal Form",
                required: true
            },
            {
                name: "Medical report (for high SA)",
                required: false,
                notes: "Above ₹25,000 SA"
            }
        ],
        interestRate: "Bonus-based (2025-26: WLA ₹75, EA ₹70, AEA ₹65 per ₹1000 SA)",
        interestRateValue: null,
        compounding: "Bonus-based (declared annually)",
        minInvestment: "Sum assured: ₹10,000 to ₹5,00,000",
        maxInvestment: "₹5,00,000 (sum assured)",
        tenure: "Varies by policy (WLA: lifetime, EA: 5-35 yrs, AEA: 15/20/25 yrs)",
        taxBenefit: true,
        riskLevel: "Sovereign Guaranteed",
        claimProcess: [
            "Death claim: nominee submits claim form + original policy + death certificate",
            "Maturity claim: policyholder submits policy + discharge form on maturity",
            "Claims settled within 30 days of complete documentation",
            "Surrender: allowed after 3 years; surrender value = percentage of premiums paid",
            "Loan: available after 1 year; loan amount up to 90% of surrender value",
            "GDS/postal officials assist in claim documentation at door-step"
        ],
        faqs: [
            {
                q: "Why is RPLI bonus lower than PLI?",
                a: "RPLI services rural areas with higher operational costs (doorstep collection, lower average sum assured). The lower bonus reflects these costs while keeping premiums affordable for rural policyholders."
            },
            {
                q: "Are RPLI proceeds taxable?",
                a: "No. Like PLI, RPLI maturity and death claims are tax-free under Section 10(10D). Premiums also qualify for 80C deduction."
            },
            {
                q: "Can urban residents buy RPLI?",
                a: "No. RPLI is exclusively for rural residents. Urban residents should buy PLI (if eligible) or other insurance."
            },
            {
                q: "How do I pay RPLI premiums?",
                a: "Premiums can be paid to the GDS/postal official who collects door-to-door, at any post office, or online via the PLI portal."
            }
        ],
        references: [
            {
                title: "RPLI Rules, 2011",
                source: "Department of Posts"
            },
            {
                title: "RPLI Bonus Declaration 2024-25",
                source: "Directorate of Posts",
                date: "2024-12-01"
            },
            {
                title: "Rural Postal Life Insurance Launch — 24 March 1995",
                source: "Department of Posts",
                date: "1995-03-24"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    {
        id: "prod-ippb",
        code: "IPPB",
        name: "India Post Payments Bank",
        fullName: "India Post Payments Bank (IPPB)",
        shortName: "IPPB",
        category: "IPPB",
        tags: [
            "Banking"
        ],
        icon: "📱",
        color: "#dc2626",
        tagline: "Doorstep banking for every Indian",
        overview: "India Post Payments Bank (IPPB), launched on 1 September 2018, is a 100% Government of India-owned payments bank under the Department of Posts. IPPB leverages the 1.55 lakh post office network and 3 lakh+ Gramin Dak Sevaks (GDS) to provide doorstep banking services — particularly to rural and unbanked populations. IPPB offers savings accounts (regular, digital, pension), money transfer (DMT), bill payments, DBT (Direct Benefit Transfer), AePS (Aadhaar Enabled Payment System), and third-party products (insurance, mutual funds). Accounts are opened in 2 minutes with Aadhaar + biometric authentication. IPPB does not offer loans or credit cards (payments bank restriction). The bank has over 10 crore customers (as of 2025), with 70% from rural areas. Doorstep banking fee: ₹5-25 per transaction.",
        eligibility: [
            "Any Indian resident (no age restriction — minor accounts via guardian)",
            "Aadhaar mandatory for account opening",
            "PAN or Form 60 required",
            "Existing POSB account not mandatory",
            "NRI not eligible"
        ],
        documents: [
            {
                name: "Aadhaar Card",
                required: true,
                notes: "For biometric authentication"
            },
            {
                name: "PAN Card or Form 60",
                required: true
            },
            {
                name: "Mobile number (linked to Aadhaar for OTP)",
                required: true
            },
            {
                name: "Passport-size photograph (captured at branch)",
                required: false
            },
            {
                name: "Address proof (Aadhaar serves as address proof)",
                required: false
            }
        ],
        interestRate: "4.0% p.a. — savings balance (Q3 FY27)",
        interestRateValue: 4.0,
        compounding: "Yearly",
        minInvestment: "₹0 (zero balance account available)",
        maxInvestment: "₹2,00,000 (payments bank limit per RBI)",
        tenure: "No fixed tenure (continuous)",
        taxBenefit: false,
        riskLevel: "Sovereign Guaranteed",
        claimProcess: [
            "Account closure: visit any IPPB counter or request via doorstep banking",
            "Withdrawals: AEPS biometric, QR card, debit card, cheque",
            "Money transfer: NEFT/IMPS/UPI/Digital Rupee",
            "Bill payments: electricity, water, gas, DTH, mobile — at counter or doorstep",
            "Death: nominee claims via IPPB claim form + death certificate",
            "Balance transferred to nominee's bank account within 7 working days"
        ],
        faqs: [
            {
                q: "What is the maximum balance in IPPB?",
                a: "₹2,00,000 per customer (RBI payments bank limit). For higher amounts, use POSB or migrate to a regular bank account."
            },
            {
                q: "Does IPPB offer loans?",
                a: "No. Payments banks cannot lend. IPPB facilitates third-party loans (banks/NBFCs) but does not lend directly."
            },
            {
                q: "How does doorstep banking work?",
                a: "GDS/postal officials visit your home with a biometric device. You authenticate via fingerprint/Iris. Transaction (deposit, withdrawal, money transfer, bill payment) is completed at your door. Fee: ₹5-25 per visit."
            },
            {
                q: "Can I link my POSB account to IPPB?",
                a: "Yes. IPPB accounts can be linked to POSB accounts for seamless fund transfer. Money can move between POSB and IPPB instantly."
            }
        ],
        references: [
            {
                title: "IPPB Launch — 1 September 2018",
                source: "Prime Minister's Office",
                date: "2018-09-01"
            },
            {
                title: "RBI Payments Bank Guidelines",
                source: "Reserve Bank of India"
            },
            {
                title: "IPPB Annual Report 2024-25",
                source: "India Post Payments Bank",
                date: "2025-06"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    {
        id: "prod-postal",
        code: "POSTAL",
        name: "Postal Services",
        fullName: "Postal & Mail Services (Speed Post, Registered, Parcel, etc.)",
        shortName: "Postal",
        category: "Postal Services",
        tags: [
            "Mail",
            "Parcel",
            "Logistics"
        ],
        icon: "📮",
        color: "#ea580c",
        tagline: "Mail, parcels, and logistics for every Indian",
        overview: "India Post offers a comprehensive range of postal services covering mail, parcels, logistics, and value-added services. Core services include: Speed Post (express mail, 24-72hr delivery — with the 24/48 Speed Post tiers guaranteeing D+1/D+2 delivery metro-to-metro since 17 March 2026), Registered Post (accountable mail with proof of delivery), Insured Postal Articles (insurance up to ₹100), Value Payable Post (VP — cash on delivery), Money Order (eMO up to ₹50,000), International Mail (UPU), Business Parcel (B2B), Logistics Post (3PL), and Dak Niryat Kendras (export facilitation). India Post also offers Philately services (stamp collection), Postal Life Insurance, and operates 1.55 lakh post offices (largest postal network in the world). Mail Network Optimization Project (MNOP) Phase 3 has reduced Speed Post delivery time to 24 hours on 15 new overnight corridors. Track & Trace is available via India Post website and mobile app.",
        eligibility: [
            "Any individual, business, or organization",
            "International mail: restricted to UPU member countries",
            "Money Order: sender and payee both in India (or via UPU for international)",
            "No age restriction for sending mail",
            "Restricted articles: perishables, hazardous materials, illegal goods"
        ],
        documents: [
            {
                name: "Sender's name and complete address",
                required: true
            },
            {
                name: "Recipient's name and complete address (with PIN code)",
                required: true
            },
            {
                name: "Content declaration (for parcels)",
                required: true
            },
            {
                name: "For insured articles: proof of value (invoice/bill)",
                required: false,
                notes: "If insurance > ₹500"
            },
            {
                name: "Customs declaration (CN22/CN23) for international mail",
                required: false,
                notes: "Mandatory for foreign post"
            },
            {
                name: "For Money Order: sender ID proof",
                required: false,
                notes: "For transactions > ₹50,000"
            }
        ],
        interestRate: "N/A (postal services, not financial products)",
        interestRateValue: null,
        compounding: "N/A",
        minInvestment: "Speed Post: ₹19 (local) / ₹47 (national) for documents up to 50 g",
        maxInvestment: "Money Order: ₹50,000 per transaction",
        tenure: "Speed Post: 24-72 hours (guaranteed D+1/D+2 metro-to-metro on the 24/48 tiers); Registered: 2-7 days; Parcel: 2-10 days",
        taxBenefit: false,
        riskLevel: "Zero Risk",
        claimProcess: [
            "Compensation for loss of registered article: ₹100 + registration fee refund",
            "Insured article loss: up to insured value; claim within 1 year of posting",
            "Speed Post delay: refund of postage if delivery exceeds committed time — on the guaranteed 24/48 tiers a missed D+1/D+2 date earns the full postage back, claimed online within 7 days",
            "Money Order non-payment: refund to sender after 30 days",
            "Claim form: submit at originating post office with original receipt + proof of value",
            "Indemnity bond on stamp paper required for claims > ₹500"
        ],
        faqs: [
            {
                q: "How do I track my Speed Post article?",
                a: "Visit indiapost.gov.in or India Post mobile app. Enter the 13-digit tracking number (e.g., EE123456789IN). Track & Trace updates every 4-6 hours."
            },
            {
                q: "What is the maximum parcel weight?",
                a: "Inland parcel: 20 kg (35 kg with prior approval). International parcel: varies by destination country (typically 20-30 kg)."
            },
            {
                q: "How long does compensation claim take?",
                a: "Claims are processed within 6 months of submission. Complex cases (international, high-value) may take up to 1 year. Disbursement via cheque/NEFT."
            },
            {
                q: "Can I send valuables by registered post?",
                a: "Yes, but insure them. Registered post compensation for loss is only ₹100 (ordinary). Insured article compensation = insured value. Gold/diamond: use insured parcel only."
            }
        ],
        references: [
            {
                title: "PO Guide Part I — Inland Post Rules",
                source: "Department of Posts",
                date: "2023"
            },
            {
                title: "PO Guide Part II — Foreign Post Rules",
                source: "Department of Posts",
                date: "2023"
            },
            {
                title: "MNOP Phase 3 — Speed Post Corridors",
                source: "Operations Directorate",
                date: "2025-03-10"
            },
            {
                title: "24/48 Speed Post guaranteed delivery — S.O. 4241(E), w.e.f. 1 August 2026",
                source: "Department of Posts",
                date: "2026-08-01"
            },
            {
                title: "India Post website — Services & Tariff",
                source: "www.indiapost.gov.in"
            }
        ],
        lastUpdated: "2026-11-04"
    },
    // ===== SPEED POST =====
    {
        id: "prod-speedpost",
        code: "POSTAL",
        name: "Speed Post",
        fullName: "Speed Post — Express Mail Service",
        shortName: "Speed Post",
        category: "Postal Services",
        tags: [
            "Mail",
            "Parcel",
            "Logistics"
        ],
        icon: "\u26A1",
        color: "#dc2626",
        tagline: "Express time-bound delivery with end-to-end tracking — now with the guaranteed 24/48 clock",
        overview: "Speed Post is India Post's premium express mail service offering time-bound delivery of documents and parcels across India and internationally. Domestic delivery: 24-72 hours depending on destination — and since 17 March 2026 the clock is a promise on the metro corridors: 24 Speed Post guarantees next-day (D+1) delivery of documents metro-to-metro across every pin code of New Delhi, Mumbai, Bengaluru, Chennai, Kolkata and Hyderabad, 24 Speed Post Parcel carries the same D+1 promise for goods, and 48 Speed Post guarantees delivery within 2 days (D+2). Book before the 4 PM cut-off at identified Post Offices; the premium tiers deliver on Sundays too, and a missed guarantee means the full postage back — claimed online within 7 days (tariffs w.e.f. 1 August 2026 vide S.O. 4241(E): 24 Speed Post ₹38 local / ₹94 inter-metro up to 50 g; 48 Speed Post ₹61 flat). Max weight: 35 kg domestic, 30 kg international. Features include real-time tracking via website/app, free pickup for bulk customers, insurance up to Rs 1 lakh, and 24-hour booking in selected major city offices. Speed Post connects over 1,55,000 post offices and serves all PIN codes in India.",
        interestRate: "N/A (postal service)",
        interestRateValue: null,
        compounding: "N/A",
        minInvestment: "₹19 local / ₹47 across the country (documents up to 50 g); 24 Speed Post ₹38 local / ₹94 inter-metro; 48 Speed Post ₹61 flat",
        maxInvestment: "Rs 1,00,000 (insurance limit)",
        tenure: "24-72 hours domestic; guaranteed D+1 (24 Speed Post) / D+2 (48 Speed Post) metro-to-metro",
        taxBenefit: false,
        riskLevel: "Insured up to Rs 1 lakh",
        eligibility: [
            "Any individual or business",
            "Max weight 35 kg domestic",
            "Max weight 30 kg international",
            "Insurance optional up to Rs 1 lakh"
        ],
        documents: [
            {
                name: "Sender ID proof (for insured articles)",
                required: false
            }
        ],
        claimProcess: [
            "File complaint at origin post office with booking receipt",
            "Tracking number required",
            "Compensation for loss: up to Rs 1,000 + postage"
        ],
        faqs: [
            {
                q: "How long does Speed Post delivery take?",
                a: "Domestic: 24-72 hours depending on distance — and on the six metro corridors the clock is now guaranteed: 24 Speed Post delivers documents next-day (D+1) and 48 Speed Post within 2 days (D+2), metro-to-metro, Sundays included, when booked before the 4 PM cut-off. A missed D+1/D+2 date earns a full postage refund, claimed online within 7 days. International: 3-7 days depending on destination."
            },
            {
                q: "What is the maximum weight for Speed Post?",
                a: "35 kg for domestic Speed Post, 30 kg for international Speed Post (varies by country)."
            },
            {
                q: "Can I track my Speed Post article?",
                a: "Yes. Visit indiapost.gov.in or use the Dak Sewa app. Enter your 13-character tracking number (e.g., EM123456789IN)."
            }
        ],
        references: [
            {
                title: "India Post Speed Post",
                source: "indiapost.gov.in",
                url: "https://www.indiapost.gov.in/speedpost"
            },
            {
                title: "24/48 Speed Post guaranteed delivery — S.O. 4241(E), w.e.f. 1 August 2026",
                source: "Department of Posts",
                date: "2026-08-01"
            }
        ],
        lastUpdated: "2026-11-04"
    },
    // ===== SPEED POST PARCEL =====
    {
        id: "prod-speedpostparcel",
        code: "POSTAL",
        name: "Speed Post Parcel",
        fullName: "Speed Post Parcel — Express Parcel Service",
        shortName: "SP Parcel",
        category: "Postal Services",
        tags: [
            "Mail",
            "Parcel",
            "Logistics",
            "Express"
        ],
        icon: "🚚",
        color: "#dc2626",
        tagline: "Air-priority express parcel, zonal tariff from 1 Aug 2026 (S.O. 4241(E))",
        overview: "A Speed Post item presented at the post office that weighs more than 500 g (or meets the parcel minimum dimensions) is booked as Speed Post Parcel. It moves with air priority — surface only where faster, then prioritised over India Post Parcel at every stage. Any non-document item must be declared 'merchandise' under Regulation 99 of the Post Office Regulations, 2024. Insurance up to ₹5.00 lakh, COD for e-commerce and online sellers, and internet-based track and trace from booking to delivery.",
        interestRate: "N/A (postal service)",
        interestRateValue: null,
        compounding: "N/A",
        minInvestment: "₹28 (retail, up to 500 g local)",
        maxInvestment: "₹5,00,000 (insurance limit)",
        tenure: "Local 1–2 days · Metro–Metro 1–3 · Rest of country 4–5 days",
        taxBenefit: false,
        riskLevel: "Insured up to ₹5 lakh",
        eligibility: [
            "Any individual or business",
            "Max gross weight 35 kg (or volumetric)",
            "Length ≤ 1.5 m; length + girth ≤ 3 m",
            "Non-document items declared as merchandise"
        ],
        documents: [
            {
                name: "Sender ID proof (for insured articles)",
                required: false
            },
            {
                name: "Merchandise declaration for non-document items",
                required: true
            }
        ],
        claimProcess: [
            "Compensation for delay: Speed Post charges refunded",
            "Loss, pilferage or damage: double the charges or ₹1,000, whichever is less",
            "File at the booking post office with receipt and tracking number"
        ],
        faqs: [
            {
                q: "What are the retail rates?",
                a: "Up to 500 g: ₹28 local / ₹76 within state / ₹82 zone-metro / ₹90 other states. Additional kg: ₹35 / ₹60 / ₹95 / ₹120. GST extra. Effective 01.08.2026 (S.O. 4241(E))."
            },
            {
                q: "How long does delivery take?",
                a: "Service standards: Local 1–2 days, Metro–Metro 1–3 days, State Capital to State Capital 1–4 days, Same State 1–4 days, Rest of the Country 4–5 days. Branch Office delivery adds one day."
            },
            {
                q: "Are there discounts?",
                a: "Yes — walk-in customers booking ₹2,000–₹1,00,000 daily get 5%, above ₹1,00,000 get 10% (same sender's address). Contractual customers get 5–15% credit / 7–17% advance slabs by monthly revenue."
            },
            {
                q: "What is the maximum weight?",
                a: "35 kg gross or volumetric weight, whichever is higher. Volumetric divisor: 6,000 cm³ per kg."
            }
        ],
        references: [
            {
                title: "Speed Post Parcel — India Post",
                source: "indiapost.gov.in",
                url: "https://www.indiapost.gov.in/mailproducts/premiumservices/speedpostparcel"
            }
        ],
        lastUpdated: "2026-08-01"
    },
    // ===== MONEY ORDER =====
    {
        id: "prod-moneyorder",
        code: "POSTAL",
        name: "Money Order",
        fullName: "Money Order Service (eMO, iMO, IMO)",
        shortName: "Money Order",
        category: "Postal Services",
        tags: [
            "Mail",
            "Banking"
        ],
        icon: "\uD83D\uDCB8",
        color: "#0891b2",
        tagline: "Send money to any address in India — eMO, iMO, and International MO",
        overview: "India Post Money Order service allows remittance of money to any address in India. Types: (1) Electronic Money Order (eMO) — electronic transmission, max Rs 5,000, commission Rs 1 per Rs 20 or part thereof. (2) Instant Money Order (iMO) — instant transfer, amount Rs 1,000-50,000, commission Rs 100 for Rs 1,000-10,000 and Rs 110 for Rs 10,001-50,000. (3) International Money Order (IMO) — via UPU IFS platform, receive up to Rs 50,000 cash, larger by cheque (max USD 2,500). Smart Money Order via mobile app also available.",
        interestRate: "N/A (remittance service)",
        interestRateValue: null,
        compounding: "N/A",
        minInvestment: "Rs 1 (eMO)",
        maxInvestment: "Rs 50,000 (iMO)",
        tenure: "Instant (iMO) to 1-2 days (eMO)",
        taxBenefit: false,
        riskLevel: "Government-backed remittance",
        eligibility: [
            "Any individual with valid ID proof",
            "eMO: max Rs 5,000 per order",
            "iMO: Rs 1,000-50,000 per order",
            "IMO: for international remittance via UPU"
        ],
        documents: [
            {
                name: "Sender & receiver ID proof",
                required: true
            },
            {
                name: "Money order form (available at PO)",
                required: true
            }
        ],
        claimProcess: [
            "If undelivered: sender can claim refund at origin PO within 1 year",
            "Bring MO receipt + ID proof",
            "Refund processed within 30 days"
        ],
        faqs: [
            {
                q: "What is the maximum amount I can send via Money Order?",
                a: "eMO: Rs 5,000 per order. iMO: Rs 50,000 per order. International MO: receive up to Rs 50,000 cash, larger by cheque (max USD 2,500)."
            },
            {
                q: "What are the charges for Money Order?",
                a: "eMO: Rs 1 per Rs 20 or part thereof. iMO: Rs 100 (Rs 1,000-10,000) or Rs 110 (Rs 10,001-50,000). IMO: varies by country."
            },
            {
                q: "How long does Money Order take?",
                a: "eMO: 1-2 working days. iMO: instant (within minutes). IMO: 3-7 days depending on destination country."
            }
        ],
        references: [
            {
                title: "India Post Money Remittance",
                source: "indiapost.gov.in",
                url: "https://www.indiapost.gov.in/money-remittance"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    // ===== BUSINESS PARCEL =====
    {
        id: "prod-bizparcel",
        code: "POSTAL",
        name: "Business Parcel",
        fullName: "Business Parcel — B2B & E-commerce Logistics",
        shortName: "Business Parcel",
        category: "Postal Services",
        tags: [
            "Parcel",
            "Logistics"
        ],
        icon: "\uD83D\uDCE6",
        color: "#7c3aed",
        tagline: "Economical parcel delivery for businesses and e-commerce sellers",
        overview: "Business Parcel is India Post's B2B parcel service designed for e-commerce sellers, MSMEs, and bulk mailers. Features: economical rates (lower than Speed Post), pickup from business premises, volume-based discounts, insurance up to Rs 1 lakh, track & trace, COD (Cash on Delivery) facility, and return management. Max weight: 15 kg (domestic). India Post handles last-mile delivery for major e-commerce platforms including Flipkart. Coverage: all PIN codes across India including rural areas.",
        interestRate: "N/A (logistics service)",
        interestRateValue: null,
        compounding: "N/A",
        minInvestment: "Volume-based pricing",
        maxInvestment: "Rs 1,00,000 (insurance)",
        tenure: "2-5 days (domestic)",
        taxBenefit: false,
        riskLevel: "Insured up to Rs 1 lakh",
        eligibility: [
            "Businesses, e-commerce sellers, MSMEs",
            "Minimum monthly volume: 50 parcels",
            "Contract-based pricing",
            "Max weight 15 kg per parcel"
        ],
        documents: [
            {
                name: "Business registration proof",
                required: true
            },
            {
                name: "GST certificate",
                required: true
            },
            {
                name: "Contract agreement with India Post",
                required: true
            }
        ],
        claimProcess: [
            "File claim at booking post office within 90 days",
            "Provide booking receipt + proof of value",
            "Compensation: up to insured value or Rs 1,000 + postage (whichever is higher)"
        ],
        faqs: [
            {
                q: "What is the difference between Speed Post and Business Parcel?",
                a: "Speed Post is faster (24-72 hrs, with the 24/48 tiers guaranteeing D+1/D+2 metro-to-metro) but more expensive. Business Parcel is economical (2-5 days) for bulk B2B shipments with volume discounts."
            },
            {
                q: "Does Business Parcel offer COD?",
                a: "Yes, Cash on Delivery (COD) facility is available for e-commerce sellers. Remittance within 48-72 hours of delivery."
            },
            {
                q: "Can I get pickup from my warehouse?",
                a: "Yes, free pickup is available for contractual customers with minimum 50 parcels per month."
            }
        ],
        references: [
            {
                title: "India Post Business Parcel",
                source: "indiapost.gov.in"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    // ===== PHILATELY =====
    {
        id: "prod-philately",
        code: "POSTAL",
        name: "Philately",
        fullName: "Philately — Stamp Collection & Philatelic Bureau",
        shortName: "Philately",
        category: "Postal Services",
        tags: [
            "Mail"
        ],
        icon: "\uD83C\uDFAF",
        color: "#059669",
        tagline: "Collect, trade, and invest in commemorative stamps and First Day Covers",
        overview: "Philately is the hobby of stamp collection and study. India Post operates Philatelic Bureaux across India that issue commemorative and definitive stamps, First Day Covers (FDCs), miniature sheets, and philatelic deposit accounts. New stamps are released on occasions of national importance, birth/death anniversaries, and cultural events. Philatelic Deposit Account (PDA) holders receive new issues automatically. India Post also runs SPARSH — an online philately platform for youth. Stamps can be purchased at philatelic bureaux, online via ePostOffice, or through the SPARSH portal.",
        interestRate: "N/A (collectibles)",
        interestRateValue: null,
        compounding: "N/A",
        minInvestment: "Rs 5 (single stamp)",
        maxInvestment: "No limit",
        tenure: "Collectible (no maturity)",
        taxBenefit: false,
        riskLevel: "Collectible value may appreciate",
        eligibility: [
            "Any individual, institution, or organization",
            "Philatelic Deposit Account: Rs 200 minimum deposit"
        ],
        documents: [
            {
                name: "PDA application form",
                required: false
            }
        ],
        claimProcess: [
            "Damaged stamps: return within 7 days to philatelic bureau for replacement",
            "PDA holders: complaints to Superintendent of Post Offices"
        ],
        faqs: [
            {
                q: "How can I open a Philatelic Deposit Account?",
                a: "Visit any Head Post Office with Rs 200 minimum deposit. PDA holders receive all new stamp issues automatically by post."
            },
            {
                q: "Where can I buy stamps online?",
                a: "Visit ePostOffice (epostoffice.gov.in) or the SPARSH portal for online purchase of stamps, FDCs, and miniature sheets."
            },
            {
                q: "Are old stamps valuable?",
                a: "Yes, rare and commemorative stamps can appreciate significantly in value. Philatelic exhibitions and auctions are held regularly."
            }
        ],
        references: [
            {
                title: "India Post Philately",
                source: "indiapost.gov.in",
                url: "https://www.indiapost.gov.in/philately"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    // ===== GANGAJAL =====
    {
        id: "prod-gangajal",
        code: "POSTAL",
        name: "Gangajal Service",
        fullName: "Gangajal — Holy Ganga Water Delivery",
        shortName: "Gangajal",
        category: "Postal Services",
        tags: [
            "Mail"
        ],
        icon: "\uD83D\uDCA7",
        color: "#0ea5e9",
        tagline: "Holy Ganga water delivered to your doorstep through postal network",
        overview: "Gangajal is a unique service by India Post that delivers holy Ganga water from Gangotri and Rishikesh to devotees across India through the postal network. Customers can order online via ePostOffice or at selected post offices. Water is sourced from the Ganges river, purified, bottled, and dispatched via Speed Post. Available in 500ml and 1 litre bottles. The service was launched to provide easy access to holy water for religious purposes, especially for those who cannot travel to the Ganges.",
        interestRate: "N/A (delivery service)",
        interestRateValue: null,
        compounding: "N/A",
        minInvestment: "Rs 15 (500ml bottle) + Speed Post charges",
        maxInvestment: "N/A",
        tenure: "3-7 days delivery",
        taxBenefit: false,
        riskLevel: "N/A",
        eligibility: [
            "Any individual in India",
            "Order via ePostOffice or selected post offices"
        ],
        documents: [],
        claimProcess: [
            "If bottle is damaged in transit: return to nearest post office for replacement",
            "Bring Speed Post receipt"
        ],
        faqs: [
            {
                q: "How can I order Gangajal?",
                a: "Order online at ePostOffice.gov.in or visit selected Head Post Offices. Pay online or at counter. Delivered via Speed Post."
            },
            {
                q: "What sizes are available?",
                a: "500ml and 1 litre bottles. Water is sourced from Gangotri/Rishikesh, purified and bottled."
            },
            {
                q: "How long does delivery take?",
                a: "3-7 working days via Speed Post, depending on destination."
            }
        ],
        references: [
            {
                title: "India Post Gangajal Service",
                source: "indiapost.gov.in"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    // ===== DIRECT POST =====
    {
        id: "prod-directpost",
        code: "POSTAL",
        name: "Direct Post",
        fullName: "Direct Post — Targeted Advertising Mail",
        shortName: "Direct Post",
        category: "Postal Services",
        tags: [
            "Mail"
        ],
        icon: "\uD83D\uDCC4",
        color: "#d97706",
        tagline: "Direct mail advertising — reach every household in India",
        overview: "Direct Post is India Post's direct mail advertising service for businesses wanting to reach specific demographics or geographic areas. Unaddressed advertising mail (leaflets, brochures, samples, CDs) is delivered to all addresses in a chosen delivery area. Minimum quantity: 1,000 articles per posting. Pricing is based on weight and quantity. Ideal for product launches, promotional campaigns, government awareness programs, and B2C marketing. India Post's network of 1.55 lakh post offices ensures coverage of even remote rural areas.",
        interestRate: "N/A (advertising service)",
        interestRateValue: null,
        compounding: "N/A",
        minInvestment: "Rs 0.50 per article (minimum 1,000 articles)",
        maxInvestment: "No limit",
        tenure: "2-5 days delivery",
        taxBenefit: false,
        riskLevel: "N/A",
        eligibility: [
            "Businesses, advertisers, government departments",
            "Minimum 1,000 articles per posting",
            "Unaddressed mail only (no personal addresses)"
        ],
        documents: [
            {
                name: "Content approval from Postmaster",
                required: true
            },
            {
                name: "Bulk customer registration (optional)",
                required: false
            }
        ],
        claimProcess: [
            "Non-delivery complaints within 30 days to booking post office",
            "Provide booking receipt and delivery area details"
        ],
        faqs: [
            {
                q: "What is the minimum quantity for Direct Post?",
                a: "1,000 articles per posting. This can be distributed across multiple delivery areas."
            },
            {
                q: "Can I target specific PIN codes or areas?",
                a: "Yes, you can select specific delivery areas/PIN codes. India Post covers all 1.55 lakh post office areas."
            },
            {
                q: "What type of items can be sent via Direct Post?",
                a: "Leaflets, brochures, pamphlets, samples, CDs, promotional material. Max weight 50g per article."
            }
        ],
        references: [
            {
                title: "India Post Direct Post",
                source: "indiapost.gov.in"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    // ===== MEDIA POST =====
    {
        id: "prod-mediapost",
        code: "POSTAL",
        name: "Media Post",
        fullName: "Media Post — Magazine & Periodical Distribution",
        shortName: "Media Post",
        category: "Postal Services",
        tags: [
            "Mail"
        ],
        icon: "\uD83D\uDCF0",
        color: "#6366f1",
        tagline: "Concessional rates for RNI-registered newspapers and periodicals",
        overview: "Media Post is India Post's concessional mail service for registered newspapers, periodicals, and magazines. Offers significantly lower postage rates compared to regular mail for RNI-registered publications. Available in two categories: (1) Registered Newspapers — weekly or more frequent publications registered with RNI. (2) Periodicals — monthly or less frequent publications. Packets containing more than one copy of a registered newspaper are delivered at the post office window, not at residence. Ideal for publishers wanting nationwide distribution at affordable rates.",
        interestRate: "N/A (mail service)",
        interestRateValue: null,
        compounding: "N/A",
        minInvestment: "Concessional rates (RNI registration required)",
        maxInvestment: "No limit",
        tenure: "2-7 days (depending on destination)",
        taxBenefit: false,
        riskLevel: "N/A",
        eligibility: [
            "RNI-registered newspapers and periodicals",
            "Published at regular intervals (at least quarterly)",
            "Max weight 2 kg per packet"
        ],
        documents: [
            {
                name: "RNI registration certificate",
                required: true
            },
            {
                name: "Publisher declaration",
                required: true
            }
        ],
        claimProcess: [
            "Non-delivery complaints to booking post office within 30 days",
            "Provide booking receipt + publication details"
        ],
        faqs: [
            {
                q: "What is the difference between Media Post and regular mail?",
                a: "Media Post offers concessional rates for RNI-registered publications. Regular mail is charged standard rates."
            },
            {
                q: "Can I send multiple copies to one address?",
                a: "Packets with more than one copy of a registered newspaper are delivered at the post office window, not at residence."
            },
            {
                q: "How do I register for Media Post?",
                a: "Submit RNI registration certificate and publisher declaration at your nearest Head Post Office. Registration is free."
            }
        ],
        references: [
            {
                title: "India Post Media Post",
                source: "indiapost.gov.in"
            }
        ],
        lastUpdated: "2026-06-01"
    },
    // ===== E-POST =====
    {
        id: "prod-epost",
        code: "POSTAL",
        name: "e-Post",
        fullName: "e-Post — Electronic-to-Physical Mail Delivery",
        shortName: "e-Post",
        category: "Postal Services",
        tags: [
            "Mail"
        ],
        icon: "\uD83D\uDCE7",
        color: "#2563eb",
        tagline: "Send messages electronically, delivered physically at any post office",
        overview: "e-Post is an electronic-to-physical mail service that bridges the digital divide. Customers can send messages electronically from any e-Post center or online, and the message is printed and physically delivered to the recipient at their nearest post office. Ideal for sending messages to areas without internet access. Features: messages up to 2 pages, delivery within 24-48 hours, available at all e-Post enabled post offices. Cost: Rs 10 per page (up to 2 pages). Particularly useful for rural communication, government notifications, and legal notices.",
        interestRate: "N/A (mail service)",
        interestRateValue: null,
        compounding: "N/A",
        minInvestment: "Rs 10 per page",
        maxInvestment: "Rs 20 (max 2 pages)",
        tenure: "24-48 hours",
        taxBenefit: false,
        riskLevel: "N/A",
        eligibility: [
            "Any individual or organization",
            "Message must be text only (no images)",
            "Max 2 pages per message"
        ],
        documents: [],
        claimProcess: [
            "Non-delivery: complain at origin e-Post center within 30 days",
            "Provide e-Post receipt number"
        ],
        faqs: [
            {
                q: "What is e-Post?",
                a: "e-Post allows you to send a message electronically that is then printed and physically delivered to the recipient at their nearest post office."
            },
            {
                q: "How much does e-Post cost?",
                a: "Rs 10 per page, up to 2 pages per message (Rs 20 maximum)."
            },
            {
                q: "How long does e-Post delivery take?",
                a: "24-48 hours from sending to physical delivery at the destination post office."
            }
        ],
        references: [
            {
                title: "India Post e-Post",
                source: "indiapost.gov.in"
            }
        ],
        lastUpdated: "2026-06-01"
    }
];
const historicalRates = [
    {
        quarter: "Q1 FY16",
        date: "2015-04-01",
        SB: 4.0,
        RD: 8.4,
        TD1: 8.4,
        TD2: 8.3,
        TD3: 8.3,
        TD5: 8.5,
        MIS: 8.4,
        SCSS: 9.3,
        NSC: 8.5,
        KVP: 8.7,
        PPF: 8.7,
        SSA: 9.2
    },
    {
        quarter: "Q2 FY16",
        date: "2015-07-01",
        SB: 4.0,
        RD: 8.4,
        TD1: 8.4,
        TD2: 8.3,
        TD3: 8.3,
        TD5: 8.5,
        MIS: 8.4,
        SCSS: 9.3,
        NSC: 8.5,
        KVP: 8.7,
        PPF: 8.7,
        SSA: 9.2
    },
    {
        quarter: "Q3 FY16",
        date: "2015-10-01",
        SB: 4.0,
        RD: 8.4,
        TD1: 8.4,
        TD2: 8.3,
        TD3: 8.3,
        TD5: 8.5,
        MIS: 8.4,
        SCSS: 9.3,
        NSC: 8.5,
        KVP: 8.7,
        PPF: 8.7,
        SSA: 9.2
    },
    {
        quarter: "Q4 FY16",
        date: "2016-01-01",
        SB: 4.0,
        RD: 8.4,
        TD1: 8.4,
        TD2: 8.3,
        TD3: 8.3,
        TD5: 8.5,
        MIS: 8.4,
        SCSS: 9.3,
        NSC: 8.5,
        KVP: 8.7,
        PPF: 8.7,
        SSA: 9.2
    },
    {
        quarter: "Q1 FY17",
        date: "2016-04-01",
        SB: 4.0,
        RD: 7.4,
        TD1: 7.5,
        TD2: 7.5,
        TD3: 7.5,
        TD5: 7.6,
        MIS: 7.6,
        SCSS: 8.6,
        NSC: 8.1,
        KVP: 8.1,
        PPF: 8.1,
        SSA: 8.6
    },
    {
        quarter: "Q2 FY17",
        date: "2016-07-01",
        SB: 4.0,
        RD: 7.3,
        TD1: 7.0,
        TD2: 7.0,
        TD3: 7.0,
        TD5: 7.1,
        MIS: 7.3,
        SCSS: 8.4,
        NSC: 7.9,
        KVP: 7.8,
        PPF: 8.1,
        SSA: 8.5
    },
    {
        quarter: "Q3 FY17",
        date: "2016-10-01",
        SB: 4.0,
        RD: 7.0,
        TD1: 6.75,
        TD2: 6.75,
        TD3: 6.75,
        TD5: 6.85,
        MIS: 7.0,
        SCSS: 8.2,
        NSC: 7.7,
        KVP: 7.6,
        PPF: 8.0,
        SSA: 8.3
    },
    {
        quarter: "Q4 FY17",
        date: "2017-01-01",
        SB: 4.0,
        RD: 7.0,
        TD1: 6.75,
        TD2: 6.75,
        TD3: 6.75,
        TD5: 6.85,
        MIS: 7.0,
        SCSS: 8.2,
        NSC: 7.7,
        KVP: 7.6,
        PPF: 8.0,
        SSA: 8.3
    },
    {
        quarter: "Q1 FY18",
        date: "2017-04-01",
        SB: 4.0,
        RD: 7.2,
        TD1: 6.9,
        TD2: 6.9,
        TD3: 7.0,
        TD5: 7.4,
        MIS: 7.3,
        SCSS: 8.4,
        NSC: 7.9,
        KVP: 7.6,
        PPF: 7.9,
        SSA: 8.4
    },
    {
        quarter: "Q2 FY18",
        date: "2017-07-01",
        SB: 4.0,
        RD: 7.1,
        TD1: 6.6,
        TD2: 6.7,
        TD3: 6.9,
        TD5: 7.2,
        MIS: 7.2,
        SCSS: 8.3,
        NSC: 7.8,
        KVP: 7.5,
        PPF: 7.8,
        SSA: 8.3
    },
    {
        quarter: "Q3 FY18",
        date: "2017-10-01",
        SB: 4.0,
        RD: 6.9,
        TD1: 6.4,
        TD2: 6.5,
        TD3: 6.7,
        TD5: 7.0,
        MIS: 7.0,
        SCSS: 8.2,
        NSC: 7.7,
        KVP: 7.4,
        PPF: 7.8,
        SSA: 8.2
    },
    {
        quarter: "Q4 FY18",
        date: "2018-01-01",
        SB: 4.0,
        RD: 6.9,
        TD1: 6.4,
        TD2: 6.5,
        TD3: 6.7,
        TD5: 7.0,
        MIS: 7.0,
        SCSS: 8.2,
        NSC: 7.7,
        KVP: 7.4,
        PPF: 7.6,
        SSA: 8.1
    },
    {
        quarter: "Q1 FY19",
        date: "2018-04-01",
        SB: 4.0,
        RD: 6.7,
        TD1: 6.6,
        TD2: 6.7,
        TD3: 6.9,
        TD5: 7.3,
        MIS: 7.3,
        SCSS: 8.3,
        NSC: 7.6,
        KVP: 7.3,
        PPF: 7.6,
        SSA: 8.1
    },
    {
        quarter: "Q2 FY19",
        date: "2018-07-01",
        SB: 4.0,
        RD: 6.5,
        TD1: 6.5,
        TD2: 6.7,
        TD3: 6.9,
        TD5: 7.4,
        MIS: 7.3,
        SCSS: 8.3,
        NSC: 7.6,
        KVP: 7.3,
        PPF: 7.6,
        SSA: 8.1
    },
    {
        quarter: "Q3 FY19",
        date: "2018-10-01",
        SB: 4.0,
        RD: 6.5,
        TD1: 6.5,
        TD2: 6.7,
        TD3: 6.9,
        TD5: 7.5,
        MIS: 7.3,
        SCSS: 8.3,
        NSC: 7.6,
        KVP: 7.3,
        PPF: 7.6,
        SSA: 8.1
    },
    {
        quarter: "Q4 FY19",
        date: "2019-01-01",
        SB: 4.0,
        RD: 6.5,
        TD1: 6.5,
        TD2: 6.7,
        TD3: 6.9,
        TD5: 7.5,
        MIS: 7.3,
        SCSS: 8.3,
        NSC: 7.6,
        KVP: 7.3,
        PPF: 7.6,
        SSA: 8.1
    },
    {
        quarter: "Q1 FY20",
        date: "2019-04-01",
        SB: 4.0,
        RD: 7.5,
        TD1: 6.9,
        TD2: 6.9,
        TD3: 6.9,
        TD5: 7.7,
        MIS: 7.7,
        SCSS: 8.7,
        NSC: 8.0,
        KVP: 7.7,
        PPF: 8.0,
        SSA: 8.5
    },
    {
        quarter: "Q2 FY20",
        date: "2019-07-01",
        SB: 4.0,
        RD: 7.2,
        TD1: 6.6,
        TD2: 6.8,
        TD3: 6.8,
        TD5: 7.6,
        MIS: 7.6,
        SCSS: 8.6,
        NSC: 7.9,
        KVP: 7.6,
        PPF: 7.9,
        SSA: 8.4
    },
    {
        quarter: "Q3 FY20",
        date: "2019-10-01",
        SB: 4.0,
        RD: 7.2,
        TD1: 6.6,
        TD2: 6.8,
        TD3: 6.8,
        TD5: 7.6,
        MIS: 7.6,
        SCSS: 8.6,
        NSC: 7.9,
        KVP: 7.6,
        PPF: 7.9,
        SSA: 8.4
    },
    {
        quarter: "Q4 FY20",
        date: "2020-01-01",
        SB: 4.0,
        RD: 5.8,
        TD1: 5.5,
        TD2: 5.5,
        TD3: 5.5,
        TD5: 6.7,
        MIS: 6.6,
        SCSS: 7.4,
        NSC: 6.8,
        KVP: 6.9,
        PPF: 7.1,
        SSA: 7.6
    },
    {
        quarter: "Q1 FY21",
        date: "2020-04-01",
        SB: 4.0,
        RD: 5.8,
        TD1: 5.5,
        TD2: 5.5,
        TD3: 5.5,
        TD5: 6.7,
        MIS: 6.6,
        SCSS: 7.4,
        NSC: 6.8,
        KVP: 6.9,
        PPF: 7.1,
        SSA: 7.6
    },
    {
        quarter: "Q2 FY21",
        date: "2020-07-01",
        SB: 4.0,
        RD: 5.8,
        TD1: 5.5,
        TD2: 5.5,
        TD3: 5.5,
        TD5: 6.7,
        MIS: 6.6,
        SCSS: 7.4,
        NSC: 6.8,
        KVP: 6.9,
        PPF: 7.1,
        SSA: 7.6
    },
    {
        quarter: "Q3 FY21",
        date: "2020-10-01",
        SB: 4.0,
        RD: 5.8,
        TD1: 5.5,
        TD2: 5.5,
        TD3: 5.5,
        TD5: 6.7,
        MIS: 6.6,
        SCSS: 7.4,
        NSC: 6.8,
        KVP: 6.9,
        PPF: 7.1,
        SSA: 7.6
    },
    {
        quarter: "Q4 FY21",
        date: "2021-01-01",
        SB: 4.0,
        RD: 5.8,
        TD1: 5.5,
        TD2: 5.5,
        TD3: 5.5,
        TD5: 6.7,
        MIS: 6.6,
        SCSS: 7.4,
        NSC: 6.8,
        KVP: 6.9,
        PPF: 7.1,
        SSA: 7.6
    },
    {
        quarter: "Q1 FY22",
        date: "2021-04-01",
        SB: 4.0,
        RD: 5.8,
        TD1: 5.5,
        TD2: 5.5,
        TD3: 5.5,
        TD5: 6.7,
        MIS: 6.6,
        SCSS: 7.4,
        NSC: 6.8,
        KVP: 6.9,
        PPF: 7.1,
        SSA: 7.6
    },
    {
        quarter: "Q2 FY22",
        date: "2021-07-01",
        SB: 4.0,
        RD: 5.8,
        TD1: 5.5,
        TD2: 5.5,
        TD3: 5.5,
        TD5: 6.7,
        MIS: 6.6,
        SCSS: 7.4,
        NSC: 6.8,
        KVP: 6.9,
        PPF: 7.1,
        SSA: 7.6
    },
    {
        quarter: "Q3 FY22",
        date: "2021-10-01",
        SB: 4.0,
        RD: 5.8,
        TD1: 5.5,
        TD2: 5.5,
        TD3: 5.5,
        TD5: 6.7,
        MIS: 6.6,
        SCSS: 7.4,
        NSC: 6.8,
        KVP: 6.9,
        PPF: 7.1,
        SSA: 7.6
    },
    {
        quarter: "Q4 FY22",
        date: "2022-01-01",
        SB: 4.0,
        RD: 5.8,
        TD1: 5.5,
        TD2: 5.5,
        TD3: 5.5,
        TD5: 6.7,
        MIS: 6.6,
        SCSS: 7.4,
        NSC: 6.8,
        KVP: 6.9,
        PPF: 7.1,
        SSA: 7.6
    },
    {
        quarter: "Q1 FY23",
        date: "2022-04-01",
        SB: 4.0,
        RD: 5.8,
        TD1: 5.5,
        TD2: 5.5,
        TD3: 5.5,
        TD5: 6.7,
        MIS: 6.6,
        SCSS: 7.4,
        NSC: 6.8,
        KVP: 6.9,
        PPF: 7.1,
        SSA: 7.6
    },
    {
        quarter: "Q2 FY23",
        date: "2022-07-01",
        SB: 4.0,
        RD: 5.8,
        TD1: 5.5,
        TD2: 5.5,
        TD3: 5.5,
        TD5: 6.7,
        MIS: 6.6,
        SCSS: 7.4,
        NSC: 6.8,
        KVP: 6.9,
        PPF: 7.1,
        SSA: 7.6
    },
    {
        quarter: "Q3 FY23",
        date: "2022-10-01",
        SB: 4.0,
        RD: 5.8,
        TD1: 5.5,
        TD2: 5.5,
        TD3: 5.5,
        TD5: 6.7,
        MIS: 6.6,
        SCSS: 7.4,
        NSC: 6.8,
        KVP: 6.9,
        PPF: 7.1,
        SSA: 7.6
    },
    {
        quarter: "Q4 FY23",
        date: "2023-01-01",
        SB: 4.0,
        RD: 5.8,
        TD1: 5.5,
        TD2: 5.5,
        TD3: 5.5,
        TD5: 6.7,
        MIS: 6.6,
        SCSS: 7.4,
        NSC: 6.8,
        KVP: 6.9,
        PPF: 7.1,
        SSA: 7.6
    },
    {
        quarter: "Q1 FY24",
        date: "2023-04-01",
        SB: 4.0,
        RD: 6.0,
        TD1: 6.8,
        TD2: 6.9,
        TD3: 6.9,
        TD5: 7.0,
        MIS: 7.0,
        SCSS: 8.2,
        NSC: 7.0,
        KVP: 7.0,
        PPF: 7.1,
        SSA: 8.0
    },
    {
        quarter: "Q2 FY24",
        date: "2023-07-01",
        SB: 4.0,
        RD: 6.5,
        TD1: 6.9,
        TD2: 7.0,
        TD3: 7.0,
        TD5: 7.5,
        MIS: 7.4,
        SCSS: 8.2,
        NSC: 7.5,
        KVP: 7.5,
        PPF: 7.1,
        SSA: 8.0
    },
    {
        quarter: "Q3 FY24",
        date: "2023-10-01",
        SB: 4.0,
        RD: 6.7,
        TD1: 6.9,
        TD2: 7.0,
        TD3: 7.1,
        TD5: 7.5,
        MIS: 7.4,
        SCSS: 8.2,
        NSC: 7.5,
        KVP: 7.5,
        PPF: 7.1,
        SSA: 8.0
    },
    {
        quarter: "Q4 FY24",
        date: "2024-01-01",
        SB: 4.0,
        RD: 6.7,
        TD1: 6.9,
        TD2: 7.0,
        TD3: 7.1,
        TD5: 7.5,
        MIS: 7.4,
        SCSS: 8.2,
        NSC: 7.5,
        KVP: 7.5,
        PPF: 7.1,
        SSA: 8.0
    },
    {
        quarter: "Q1 FY25",
        date: "2024-04-01",
        SB: 4.0,
        RD: 6.7,
        TD1: 6.9,
        TD2: 7.0,
        TD3: 7.1,
        TD5: 7.5,
        MIS: 7.4,
        SCSS: 8.2,
        NSC: 7.5,
        KVP: 7.5,
        PPF: 7.1,
        SSA: 8.2
    },
    {
        quarter: "Q2 FY25",
        date: "2024-07-01",
        SB: 4.0,
        RD: 6.7,
        TD1: 6.9,
        TD2: 7.0,
        TD3: 7.1,
        TD5: 7.5,
        MIS: 7.4,
        SCSS: 8.2,
        NSC: 7.5,
        KVP: 7.5,
        PPF: 7.1,
        SSA: 8.2
    },
    {
        quarter: "Q3 FY25",
        date: "2024-10-01",
        SB: 4.0,
        RD: 6.7,
        TD1: 6.9,
        TD2: 7.0,
        TD3: 7.1,
        TD5: 7.5,
        MIS: 7.4,
        SCSS: 8.2,
        NSC: 7.5,
        KVP: 7.5,
        PPF: 7.1,
        SSA: 8.2
    },
    {
        quarter: "Q4 FY25",
        date: "2025-01-01",
        SB: 4.0,
        RD: 6.7,
        TD1: 6.9,
        TD2: 7.0,
        TD3: 7.1,
        TD5: 7.5,
        MIS: 7.4,
        SCSS: 8.2,
        NSC: 7.5,
        KVP: 7.5,
        PPF: 7.1,
        SSA: 8.2
    },
    {
        quarter: "Q1 FY26",
        date: "2025-04-01",
        SB: 4.0,
        RD: 6.7,
        TD1: 6.9,
        TD2: 7.0,
        TD3: 7.1,
        TD5: 7.5,
        MIS: 7.4,
        SCSS: 8.2,
        NSC: 7.7,
        KVP: 7.5,
        PPF: 7.1,
        SSA: 8.2
    },
    {
        quarter: "Q2 FY26",
        date: "2025-07-01",
        SB: 4.0,
        RD: 6.7,
        TD1: 6.9,
        TD2: 7.0,
        TD3: 7.1,
        TD5: 7.5,
        MIS: 7.4,
        SCSS: 8.2,
        NSC: 7.7,
        KVP: 7.5,
        PPF: 7.1,
        SSA: 8.2
    },
    {
        quarter: "Q3 FY26",
        date: "2025-10-01",
        SB: 4.0,
        RD: 6.7,
        TD1: 6.9,
        TD2: 7.0,
        TD3: 7.1,
        TD5: 7.5,
        MIS: 7.4,
        SCSS: 8.2,
        NSC: 7.7,
        KVP: 7.5,
        PPF: 7.1,
        SSA: 8.2
    },
    {
        quarter: "Q4 FY26",
        date: "2026-01-01",
        SB: 4.0,
        RD: 6.7,
        TD1: 6.9,
        TD2: 7.0,
        TD3: 7.1,
        TD5: 7.5,
        MIS: 7.4,
        SCSS: 8.2,
        NSC: 7.7,
        KVP: 7.5,
        PPF: 7.1,
        SSA: 8.2
    },
    {
        quarter: "Q1 FY27",
        date: "2026-04-01",
        SB: 4.0,
        RD: 6.7,
        TD1: 6.9,
        TD2: 7.0,
        TD3: 7.1,
        TD5: 7.5,
        MIS: 7.4,
        SCSS: 8.2,
        NSC: 7.7,
        KVP: 7.5,
        PPF: 7.1,
        SSA: 8.2
    },
    {
        quarter: "Q2 FY27",
        date: "2026-07-01",
        SB: 4.0,
        RD: 6.7,
        TD1: 6.9,
        TD2: 7.0,
        TD3: 7.1,
        TD5: 7.5,
        MIS: 7.4,
        SCSS: 8.2,
        NSC: 7.7,
        KVP: 7.5,
        PPF: 7.1,
        SSA: 8.2
    },
    {
        quarter: "Q3 FY27",
        date: "2026-10-01",
        SB: 4.0,
        RD: 6.7,
        TD1: 6.9,
        TD2: 7.0,
        TD3: 7.1,
        TD5: 7.5,
        MIS: 7.4,
        SCSS: 8.2,
        NSC: 7.7,
        KVP: 7.5,
        PPF: 7.1,
        SSA: 8.2
    }
];
function computeProjection(params) {
    const { scheme, principal, years, annualRate, isMonthlyDeposit } = params;
    const rows = [];
    const rate = annualRate / 100;
    if (isMonthlyDeposit) {
        // RD/SSA: monthly deposits, compounded quarterly (RD) or yearly (SSA)
        // Use month-by-month simulation for accuracy
        let balance = 0;
        let cumulativePrincipal = 0;
        let cumulativeInterest = 0;
        const monthlyDeposit = principal;
        const quarterlyRate = rate / 4; // RD compounds quarterly
        const isRD = scheme === "RD";
        const yearlyRate = rate; // SSA compounds yearly
        for(let year = 1; year <= years; year++){
            let yearInterest = 0;
            for(let month = 1; month <= 12; month++){
                // Deposit at start of month
                balance += monthlyDeposit;
                cumulativePrincipal += monthlyDeposit;
                // Interest is computed quarterly (every 3 months) for RD
                // For SSA, interest is computed yearly (at end of year)
                if (isRD && month % 3 === 0) {
                    // Quarterly compounding: interest on balance for the quarter
                    const quarterInterest = balance * quarterlyRate;
                    balance += quarterInterest;
                    yearInterest += quarterInterest;
                }
            }
            // For SSA: yearly compounding at end of year
            if (!isRD) {
                const yearEndInterest = balance * yearlyRate;
                balance += yearEndInterest;
                yearInterest += yearEndInterest;
            }
            cumulativeInterest += yearInterest;
            rows.push({
                year,
                principal: cumulativePrincipal,
                interest: Math.round(yearInterest),
                balance: Math.round(balance),
                totalInterest: Math.round(cumulativeInterest)
            });
        }
    } else {
        // Lump sum schemes (TD, MIS, NSC, KVP, SCSS, SB)
        // Determine compounding
        let n;
        if (scheme === "TD") n = 4; // quarterly
        else if (scheme === "NSC") n = 2; // semi-annually
        else if (scheme === "KVP" || scheme === "SSA" || scheme === "SB") n = 1; // yearly
        else if (scheme === "MIS") {
            // MIS pays out interest monthly — for projection, show balance as principal (returned at maturity)
            // and interest as income
            let balance = principal;
            let cumulativeInterest = 0;
            for(let year = 1; year <= years; year++){
                const yearInterest = principal * rate;
                cumulativeInterest += yearInterest;
                rows.push({
                    year,
                    principal: principal,
                    interest: Math.round(yearInterest),
                    balance: Math.round(balance),
                    totalInterest: Math.round(cumulativeInterest)
                });
            }
            return rows;
        } else {
            n = 1;
        }
        let balance = principal;
        let cumulativeInterest = 0;
        for(let year = 1; year <= years; year++){
            const yearInterest = balance * rate;
            balance += yearInterest;
            cumulativeInterest += yearInterest;
            rows.push({
                year,
                principal: principal,
                interest: Math.round(yearInterest),
                balance: Math.round(balance),
                totalInterest: Math.round(cumulativeInterest)
            });
        }
    }
    return rows;
}
function getComparisonTable(schemeCodes) {
    const selectedProducts = products.filter((p)=>schemeCodes.includes(p.code));
    const rows = [
        {
            feature: "Interest Rate (Q1 FY27)",
            values: Object.fromEntries(selectedProducts.map((p)=>[
                    p.code,
                    p.interestRate
                ]))
        },
        {
            feature: "Compounding",
            values: Object.fromEntries(selectedProducts.map((p)=>[
                    p.code,
                    p.compounding
                ]))
        },
        {
            feature: "Min Investment",
            values: Object.fromEntries(selectedProducts.map((p)=>[
                    p.code,
                    p.minInvestment
                ]))
        },
        {
            feature: "Max Investment",
            values: Object.fromEntries(selectedProducts.map((p)=>[
                    p.code,
                    p.maxInvestment
                ]))
        },
        {
            feature: "Tenure",
            values: Object.fromEntries(selectedProducts.map((p)=>[
                    p.code,
                    p.tenure
                ]))
        },
        {
            feature: "Tax Benefit (80C)",
            values: Object.fromEntries(selectedProducts.map((p)=>[
                    p.code,
                    p.taxBenefit ? "Yes" : "No"
                ]))
        },
        {
            feature: "Risk Level",
            values: Object.fromEntries(selectedProducts.map((p)=>[
                    p.code,
                    p.riskLevel
                ]))
        },
        {
            feature: "Premature Withdrawal",
            values: Object.fromEntries(selectedProducts.map((p)=>{
                if (p.code === "SB" || p.code === "IPPB") return [
                    p.code,
                    "Anytime"
                ];
                if (p.code === "MIS") return [
                    p.code,
                    "After 1 yr (penalty)"
                ];
                if (p.code === "SCSS") return [
                    p.code,
                    "After 1 yr (penalty)"
                ];
                if (p.code === "NSC" || p.code === "KVP") return [
                    p.code,
                    "Only on death/court"
                ];
                if (p.code === "SSA") return [
                    p.code,
                    "After 18 yrs (50%)"
                ];
                if (p.code === "RD") return [
                    p.code,
                    "After 3 yrs"
                ];
                if (p.code === "TD") return [
                    p.code,
                    "After 6 months"
                ];
                return [
                    p.code,
                    "Varies"
                ];
            }))
        }
    ];
    return rows;
}
function recommendSchemes(profile) {
    const recommendations = [];
    // SSA — for girl child
    if (profile.hasGirlChild && profile.girlChildAge !== undefined && profile.girlChildAge < 10) {
        const deposit = Math.min(profile.monthlyInvestment * 12, 150000);
        const projection = computeProjection({
            scheme: "SSA",
            principal: deposit / 12,
            years: Math.min(profile.duration, 21),
            annualRate: 8.2,
            isMonthlyDeposit: true
        });
        const finalRow = projection[projection.length - 1];
        recommendations.push({
            schemeCode: "SSA",
            schemeName: "Sukanya Samriddhi Yojana",
            icon: "👧",
            color: "#dc2626",
            matchScore: 98,
            reasons: [
                "Specifically designed for girl child's education and marriage",
                "Highest interest rate among small savings (8.2% p.a.)",
                "EEE tax status — investment, interest, maturity all tax-free",
                `Account can be opened for your daughter (age ${profile.girlChildAge} < 10)`,
                "Premature withdrawal allowed for higher education after she turns 18"
            ],
            projectedValue: finalRow.balance,
            projectedInterest: finalRow.totalInterest,
            taxSaving: Math.min(deposit, 150000) * (parseInt(profile.taxBracket) / 100),
            customerExplanation: `Sir/Madam, for your daughter's future, Sukanya Samriddhi Yojana is the BEST scheme in India today. You deposit ₹${deposit.toLocaleString("en-IN")}/year for 15 years, and at 8.2% interest (among the highest in all government schemes), your daughter will get ₹${finalRow.balance.toLocaleString("en-IN")} when she turns 21. The entire amount — what you invest, the interest, and the maturity — is completely TAX-FREE. No other scheme gives this triple benefit. You can also withdraw up to 50% for her college education after she turns 18.`
        });
    }
    // SCSS — for senior citizens
    if (profile.isSeniorCitizen || profile.age >= 60) {
        const investment = profile.lumpSum || profile.monthlyInvestment * 12 * 2;
        const cappedInvestment = Math.min(investment, 3000000);
        const monthlyIncome = cappedInvestment * 8.2 / 100 / 12;
        recommendations.push({
            schemeCode: "SCSS",
            schemeName: "Senior Citizen Savings Scheme",
            icon: "👴",
            color: "#991b1b",
            matchScore: 95,
            reasons: [
                "Designed exclusively for senior citizens (60+ years)",
                "Highest interest rate for regular income (8.2% p.a.)",
                "Quarterly interest payout — predictable income",
                "Section 80C tax benefit on investment (up to ₹1.5L)",
                `Maximum investment ₹30 lakh — you can invest ₹${cappedInvestment.toLocaleString("en-IN")}`
            ],
            projectedValue: cappedInvestment,
            projectedInterest: cappedInvestment * 8.2 * 5 / 100,
            monthlyIncome: monthlyIncome,
            taxSaving: Math.min(cappedInvestment, 150000) * (parseInt(profile.taxBracket) / 100),
            customerExplanation: `Sir/Madam, at your age, Senior Citizen Savings Scheme is PERFECT. Invest ₹${cappedInvestment.toLocaleString("en-IN")} once, and every 3 months you'll get ₹${Math.round(monthlyIncome * 3).toLocaleString("en-IN")} in your savings account — that's ₹${Math.round(monthlyIncome).toLocaleString("en-IN")}/month income. After 5 years, you get your ₹${cappedInvestment.toLocaleString("en-IN")} back. You also save tax under 80C. This is the highest-interest regular income scheme for seniors in India.`
        });
    }
    // PPF — for long-term wealth + tax saving (we don't have PPF product but recommend it conceptually)
    // Skip — we recommend only schemes in our DB
    // NSC — for tax saving + wealth
    if (profile.goal === "Tax Saving" || profile.goal === "Wealth Creation") {
        const investment = profile.lumpSum || profile.monthlyInvestment * 12;
        const capped = Math.min(investment, 150000);
        const projection = computeProjection({
            scheme: "NSC",
            principal: capped,
            years: 5,
            annualRate: 7.7,
            isMonthlyDeposit: false
        });
        const finalRow = projection[projection.length - 1];
        recommendations.push({
            schemeCode: "NSC",
            schemeName: "National Savings Certificate",
            icon: "📜",
            color: "#7c2d12",
            matchScore: profile.goal === "Tax Saving" ? 90 : 78,
            reasons: [
                "Double 80C benefit — investment + accrued interest both deductible",
                "5-year lock-in — forces disciplined savings",
                "7.7% p.a. compounded semi-annually (effective ~7.9%)",
                `Invest ₹${capped.toLocaleString("en-IN")} — save ₹${Math.round(capped * parseInt(profile.taxBracket) / 100).toLocaleString("en-IN")} tax immediately`,
                "Sovereign guaranteed — zero risk"
            ],
            projectedValue: finalRow.balance,
            projectedInterest: finalRow.totalInterest,
            taxSaving: capped * (parseInt(profile.taxBracket) / 100),
            customerExplanation: `Sir/Madam, NSC is excellent for tax saving. Invest ₹${capped.toLocaleString("en-IN")} today and save ₹${Math.round(capped * parseInt(profile.taxBracket) / 100).toLocaleString("en-IN")} in tax this year itself. After 5 years, you get back ₹${finalRow.balance.toLocaleString("en-IN")}. The interest gets compounded — you earn interest on interest. Plus, the interest earned each year also counts for 80C deduction (double benefit). This is the simplest way to save tax while building wealth.`
        });
    }
    // RD — for monthly savings discipline
    if (profile.goal === "Wealth Creation" || profile.goal === "Child Education" || profile.goal === "Marriage Corpus") {
        const projection = computeProjection({
            scheme: "RD",
            principal: profile.monthlyInvestment,
            years: Math.min(profile.duration, 5),
            annualRate: 6.7,
            isMonthlyDeposit: true
        });
        const finalRow = projection[projection.length - 1];
        recommendations.push({
            schemeCode: "RD",
            schemeName: "Recurring Deposit (5-Year)",
            icon: "📅",
            color: "#ea580c",
            matchScore: 82,
            reasons: [
                `Perfect for monthly savings of ₹${profile.monthlyInvestment.toLocaleString("en-IN")}/month`,
                "Forces savings discipline — ideal for salaried",
                "6.7% p.a. compounded quarterly — steady growth",
                "Loan facility available after 1 year (up to 50% of deposit)",
                `After ${Math.min(profile.duration, 5)} years: ₹${finalRow.balance.toLocaleString("en-IN")} maturity`
            ],
            projectedValue: finalRow.balance,
            projectedInterest: finalRow.totalInterest,
            customerExplanation: `Sir/Madam, RD is best for you because you can save monthly. Deposit ₹${profile.monthlyInvestment.toLocaleString("en-IN")} every month for 5 years. Total you invest: ₹${(profile.monthlyInvestment * 60).toLocaleString("en-IN")}. At 6.7% interest compounded quarterly, you get ₹${finalRow.balance.toLocaleString("en-IN")} at maturity — that's ₹${finalRow.totalInterest.toLocaleString("en-IN")} as interest. Plus, after 1 year you can take a loan up to 50% if you need money urgently. RD builds the savings habit.`
        });
    }
    // MIS — for monthly income
    if (profile.goal === "Monthly Income" || profile.goal === "Retirement Income") {
        const investment = profile.lumpSum || profile.monthlyInvestment * 12 * 3;
        const capped = Math.min(investment, 900000);
        const monthlyIncome = capped * 7.4 / 100 / 12;
        recommendations.push({
            schemeCode: "MIS",
            schemeName: "Monthly Income Scheme",
            icon: "💰",
            color: "#b91c1c",
            matchScore: 92,
            reasons: [
                "Guaranteed monthly income — ideal for retirees, pensioners",
                "7.4% p.a. — interest credited monthly to SB account",
                `Invest ₹${capped.toLocaleString("en-IN")} → get ₹${Math.round(monthlyIncome).toLocaleString("en-IN")}/month`,
                "Principal returned after 5 years — capital protected",
                "Premature closure allowed after 1 year (small penalty)"
            ],
            projectedValue: capped,
            projectedInterest: capped * 7.4 * 5 / 100,
            monthlyIncome: monthlyIncome,
            customerExplanation: `Sir/Madam, if you want monthly income, MIS is the answer. Invest ₹${capped.toLocaleString("en-IN")} once. From next month onwards, every month you get ₹${Math.round(monthlyIncome).toLocaleString("en-IN")} in your savings account — like a salary. This continues for 5 years. After 5 years, you get your ₹${capped.toLocaleString("en-IN")} back. So you earn ₹${Math.round(monthlyIncome * 60).toLocaleString("en-IN")} total interest + your money back. Best for retirees who need regular income.`
        });
    }
    // KVP — for money doubling
    if (profile.goal === "Wealth Creation" && profile.duration >= 10) {
        const investment = profile.lumpSum || profile.monthlyInvestment * 12;
        recommendations.push({
            schemeCode: "KVP",
            schemeName: "Kisan Vikas Patra",
            icon: "🌾",
            color: "#a16207",
            matchScore: 72,
            reasons: [
                `Money doubles in 115 months (9 years 7 months)`,
                "7.5% p.a. compounded annually — guaranteed by Government of India",
                "Simple to understand — invest X, get 2X back",
                "Transferable between post offices",
                `Invest ₹${investment.toLocaleString("en-IN")} → get ₹${(investment * 2).toLocaleString("en-IN")} after 9 years 7 months`
            ],
            projectedValue: investment * 2,
            projectedInterest: investment,
            customerExplanation: `Sir/Madam, KVP is the simplest scheme — your money doubles. Invest ₹${investment.toLocaleString("en-IN")} today, and after 9 years 7 months, you get exactly ₹${(investment * 2).toLocaleString("en-IN")}. No calculations, no confusion. Government guaranteed. Best for long-term goals like children's marriage or retirement corpus.`
        });
    }
    // Sort by match score descending
    return recommendations.sort((a, b)=>b.matchScore - a.matchScore);
}
function generateAdvisorySummary(profile, recommendations) {
    if (recommendations.length === 0) {
        return "Based on your profile, we recommend visiting your nearest post office to discuss suitable savings options with our staff.";
    }
    const top = recommendations[0];
    const parts = [];
    parts.push(`**Customer Profile Summary:**
Age: ${profile.age} years | Goal: ${profile.goal} | Investment: ₹${profile.monthlyInvestment.toLocaleString("en-IN")}/month${profile.lumpSum ? ` + ₹${profile.lumpSum.toLocaleString("en-IN")} lump sum` : ""} | Duration: ${profile.duration} years | Tax bracket: ${profile.taxBracket}`);
    parts.push(`\n**Top Recommendation: ${top.schemeName}** ${top.icon} (Match: ${top.matchScore}%)
${top.customerExplanation}`);
    if (recommendations.length > 1) {
        parts.push(`\n**Alternative Options:**`);
        recommendations.slice(1, 3).forEach((r, i)=>{
            parts.push(`${i + 2}. **${r.schemeName}** ${r.icon} (Match: ${r.matchScore}%)
${r.customerExplanation}`);
        });
    }
    parts.push(`\n**Next Steps:**
1. Visit your nearest post office with Aadhaar, PAN, and a passport photo
2. Open a POSB Savings Account (if not already — required for all schemes)
3. Open the recommended scheme account — takes 15-20 minutes
4. Set up standing instruction for monthly deposits (RD/SSA)
5. Download 'PostInfo' mobile app to track your investments

*This recommendation is based on your inputs. For personalised advice, please consult our post office staff. Interest rates are as of Q1 FY27 and subject to quarterly revision by Government of India.*`);
    return parts.join("\n\n");
}
const productHubStats = {
    totalProducts: products.length,
    savingsSchemes: products.filter((p)=>p.tags.includes("Savings") || p.tags.includes("Investment")).length,
    insuranceSchemes: products.filter((p)=>p.tags.includes("Insurance")).length,
    bankingServices: products.filter((p)=>p.tags.includes("Banking")).length,
    postalServices: products.filter((p)=>p.tags.includes("Mail") || p.tags.includes("Parcel")).length,
    taxBenefitSchemes: products.filter((p)=>p.taxBenefit).length,
    sovereignGuaranteed: products.filter((p)=>p.riskLevel === "Sovereign Guaranteed").length,
    totalFAQs: products.reduce((s, p)=>s + p.faqs.length, 0),
    totalReferences: products.reduce((s, p)=>s + p.references.length, 0),
    historicalQuarters: historicalRates.length
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/claimIntelligenceData.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * DAK 360 — Claim Intelligence Data Store
 * Claim procedures for 8 product types: PLI, RPLI, NSC, KVP, SB, RD, TD, MIS
 * Each product has 4 claim types: Maturity, Death, Premature Closure, Surrender (insurance only)
 */ __turbopack_context__.s([
    "claimProcedures",
    ()=>claimProcedures,
    "claimProductList",
    ()=>claimProductList,
    "claimStats",
    ()=>claimStats,
    "getClaimProcedure",
    ()=>getClaimProcedure,
    "getClaimTypes",
    ()=>getClaimTypes,
    "getClaimsByProduct",
    ()=>getClaimsByProduct
]);
const claimProcedures = [
    // ─── SAVINGS BANK (SB) ─────────────────────────────────────────────
    {
        productCode: "SB",
        productName: "Savings Account",
        productIcon: "🏦",
        claimType: "maturity",
        claimTypeLabel: "Account Closure",
        description: "Close a Post Office Savings Bank account and withdraw the full balance.",
        documents: [
            {
                name: "SB Passbook",
                required: true,
                notes: "Original passbook"
            },
            {
                name: "Account Closure Form (SB-7A)",
                required: true
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true
            },
            {
                name: "Withdrawal slip (SB-7)",
                required: true
            }
        ],
        process: [
            {
                step: 1,
                title: "Visit post office",
                description: "Account holder visits the post office where the account is held with passbook and KYC documents.",
                duration: "Same day",
                responsible: "Account holder"
            },
            {
                step: 2,
                title: "Submit closure form",
                description: "Submit SB-7A closure form along with passbook and withdrawal slip.",
                duration: "15 minutes",
                responsible: "Account holder + Counter PA"
            },
            {
                step: 3,
                title: "Verification",
                description: "Counter official verifies account details, balance, and KYC in CBS system.",
                duration: "10 minutes",
                responsible: "Counter PA"
            },
            {
                step: 4,
                title: "Payment",
                description: "Balance paid in cash (up to ₹20,000) or cheque/NEFT (above ₹20,000). Passbook retained and cancelled.",
                duration: "Immediate",
                responsible: "Counter PA"
            }
        ],
        timeline: "Same day (immediate closure and payment)",
        forms: [
            {
                formNumber: "SB-7A",
                formName: "Account Closure Form",
                purpose: "Request closure of SB account",
                where: "Available at all post offices"
            },
            {
                formNumber: "SB-7",
                formName: "Withdrawal Slip",
                purpose: "Withdraw balance amount",
                where: "Available at all post offices"
            }
        ],
        relatedCirculars: [
            {
                circularNo: "SB Order 09/2026",
                title: "Interest rate revision Q1 FY27"
            }
        ],
        eligibilityRules: [
            {
                field: "accountOpenDate",
                label: "Account Opening Date",
                type: "date",
                placeholder: "DD/MM/YYYY",
                validation: (v)=>v ? {
                        valid: true,
                        message: "Account can be closed anytime"
                    } : {
                        valid: false,
                        message: "Please enter account opening date"
                    }
            },
            {
                field: "balance",
                label: "Current Balance (₹)",
                type: "number",
                placeholder: "5000",
                validation: (v)=>v >= 0 ? {
                        valid: true,
                        message: "Balance is valid"
                    } : {
                        valid: false,
                        message: "Invalid balance"
                    }
            }
        ],
        notes: [
            "If balance is above ₹20,000, payment is made by cheque or NEFT only",
            "Dormant accounts (3+ years inactive) require revival before closure",
            "Nominee can claim with death certificate if account holder is deceased"
        ]
    },
    {
        productCode: "SB",
        productName: "Savings Account",
        productIcon: "🏦",
        claimType: "death",
        claimTypeLabel: "Death Claim",
        description: "Claim the balance of a deceased account holder's SB account by the nominee or legal heir.",
        documents: [
            {
                name: "Death certificate of account holder",
                required: true,
                notes: "Original or certified copy"
            },
            {
                name: "SB Passbook",
                required: true
            },
            {
                name: "Claim Form (Form B - Nominee Claim)",
                required: true
            },
            {
                name: "Nominee's Aadhaar Card",
                required: true
            },
            {
                name: "Nominee's PAN Card",
                required: true
            },
            {
                name: "Nominee's photograph",
                required: true
            },
            {
                name: "Succession certificate (if no nominee)",
                required: false,
                notes: "Required if no nomination registered"
            },
            {
                name: "Legal heir certificate (if no nominee)",
                required: false,
                notes: "Alternative to succession certificate"
            }
        ],
        process: [
            {
                step: 1,
                title: "Obtain death certificate",
                description: "Nominee obtains death certificate from local municipal authority.",
                duration: "1-7 days",
                responsible: "Nominee"
            },
            {
                step: 2,
                title: "Visit post office",
                description: "Nominee visits the post office where the account is held with death certificate, passbook, and KYC.",
                duration: "Same day",
                responsible: "Nominee"
            },
            {
                step: 3,
                title: "Submit Form B",
                description: "Submit nominee claim form (Form B) with death certificate and KYC documents.",
                duration: "30 minutes",
                responsible: "Nominee + Counter PA"
            },
            {
                step: 4,
                title: "Verification",
                description: "Post office verifies nomination details, death certificate, and account status in CBS.",
                duration: "1-2 hours",
                responsible: "Counter PA + SPM"
            },
            {
                step: 5,
                title: "Payment",
                description: "Balance paid to nominee via cheque/NEFT. If no nominee, legal heir succession certificate required.",
                duration: "Same day (if nominee) / 30+ days (if no nominee)",
                responsible: "SPM"
            }
        ],
        timeline: "Same day (with nominee) · 30-90 days (without nominee, via succession certificate)",
        forms: [
            {
                formNumber: "Form B",
                formName: "Nominee Claim Form",
                purpose: "Claim balance by nominee on death of account holder",
                where: "Available at all post offices"
            },
            {
                formNumber: "SB-7A",
                formName: "Closure Form",
                purpose: "Close the deceased's account",
                where: "Available at all post offices"
            }
        ],
        relatedCirculars: [
            {
                circularNo: "SB Order 09/2026",
                title: "Interest rate revision Q1 FY27"
            }
        ],
        eligibilityRules: [
            {
                field: "hasNominee",
                label: "Is there a registered nominee?",
                type: "checkbox",
                validation: (v)=>v ? {
                        valid: true,
                        message: "Nominee claim — fast track (same day)"
                    } : {
                        valid: true,
                        message: "No nominee — succession certificate required (30-90 days)"
                    }
            },
            {
                field: "deathCertificate",
                label: "Death certificate available?",
                type: "checkbox",
                validation: (v)=>v ? {
                        valid: true,
                        message: "Death certificate is mandatory"
                    } : {
                        valid: false,
                        message: "Death certificate is required to proceed"
                    }
            }
        ],
        notes: [
            "If nomination is registered, claim is settled same day",
            "If no nomination, legal heir must produce succession certificate from court",
            "Interest up to date of death is paid at SB rate",
            "If multiple nominees, each must submit separate claim or joint claim"
        ]
    },
    // ─── RD ────────────────────────────────────────────────────────────
    {
        productCode: "RD",
        productName: "Recurring Deposit",
        productIcon: "📅",
        claimType: "maturity",
        claimTypeLabel: "Maturity Claim",
        description: "Claim the maturity amount of a 5-year Recurring Deposit on completion of tenure.",
        documents: [
            {
                name: "RD Passbook",
                required: true,
                notes: "Original passbook"
            },
            {
                name: "SB Passbook (linked account)",
                required: true,
                notes: "For credit of maturity amount"
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true
            },
            {
                name: "RD maturity discharge form",
                required: true
            }
        ],
        process: [
            {
                step: 1,
                title: "Visit post office on/after maturity",
                description: "Account holder visits the post office where RD was opened, on or after the maturity date.",
                duration: "Same day",
                responsible: "Account holder"
            },
            {
                step: 2,
                title: "Submit passbook + discharge",
                description: "Submit RD passbook and signed discharge form. No separate claim form needed if SB-linked.",
                duration: "15 minutes",
                responsible: "Account holder + Counter PA"
            },
            {
                step: 3,
                title: "Verification",
                description: "Counter PA verifies RD maturity date, total deposits, and interest in CBS.",
                duration: "10 minutes",
                responsible: "Counter PA"
            },
            {
                step: 4,
                title: "Auto-credit to SB",
                description: "Maturity amount (deposits + compounded interest) auto-credited to linked SB account.",
                duration: "Immediate",
                responsible: "CBS system"
            }
        ],
        timeline: "Same day (auto-credit to linked SB account)",
        forms: [
            {
                formNumber: "RD Discharge",
                formName: "RD Maturity Discharge Form",
                purpose: "Discharge the RD on maturity",
                where: "Available at post office"
            }
        ],
        relatedCirculars: [
            {
                circularNo: "SB Order 09/2026",
                title: "Interest rate revision Q1 FY27"
            }
        ],
        eligibilityRules: [
            {
                field: "accountOpenDate",
                label: "RD Opening Date",
                type: "date",
                placeholder: "DD/MM/YYYY",
                validation: (v)=>v ? {
                        valid: true,
                        message: "Maturity date = opening date + 5 years"
                    } : {
                        valid: false,
                        message: "Please enter RD opening date"
                    }
            },
            {
                field: "maturityDate",
                label: "Maturity Date",
                type: "date",
                placeholder: "DD/MM/YYYY",
                validation: (v, all)=>{
                    if (!v) return {
                        valid: false,
                        message: "Please enter maturity date"
                    };
                    const today = new Date();
                    const maturity = new Date(v);
                    if (maturity > today) return {
                        valid: false,
                        message: "RD has not matured yet — premature closure required"
                    };
                    return {
                        valid: true,
                        message: "RD has matured — eligible for maturity claim"
                    };
                }
            }
        ],
        notes: [
            "Maturity amount auto-credits to linked SB — no need to claim separately if SB active",
            "If SB is dormant, revive SB first before RD maturity credit",
            "Interest compounds quarterly for the full 5-year period"
        ]
    },
    {
        productCode: "RD",
        productName: "Recurring Deposit",
        productIcon: "📅",
        claimType: "premature",
        claimTypeLabel: "Premature Closure",
        description: "Close an RD before the 5-year maturity period.",
        documents: [
            {
                name: "RD Passbook",
                required: true
            },
            {
                name: "SB Passbook (linked account)",
                required: true
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true
            },
            {
                name: "Premature closure request form",
                required: true
            },
            {
                name: "Reason for premature closure",
                required: true,
                notes: "Written statement of reason"
            }
        ],
        process: [
            {
                step: 1,
                title: "Visit post office",
                description: "Account holder visits with RD passbook, SB passbook, and KYC.",
                duration: "Same day",
                responsible: "Account holder"
            },
            {
                step: 2,
                title: "Submit closure request",
                description: "Submit premature closure form with reason for early closure.",
                duration: "15 minutes",
                responsible: "Account holder"
            },
            {
                step: 3,
                title: "Eligibility check",
                description: "PA checks: RD must be at least 3 years old. If < 3 years, closure not allowed (except death).",
                duration: "10 minutes",
                responsible: "Counter PA"
            },
            {
                step: 4,
                title: "Interest recalculation",
                description: "Interest recalculated at SB rate (4%) for the entire period — not RD rate.",
                duration: "CBS automatic",
                responsible: "CBS system"
            },
            {
                step: 5,
                title: "Payment",
                description: "Principal + SB-rate interest credited to linked SB account.",
                duration: "Immediate",
                responsible: "Counter PA"
            }
        ],
        timeline: "Same day (if RD > 3 years old)",
        forms: [
            {
                formNumber: "RD Premature",
                formName: "RD Premature Closure Form",
                purpose: "Request early closure of RD",
                where: "Available at post office"
            }
        ],
        relatedCirculars: [],
        eligibilityRules: [
            {
                field: "accountOpenDate",
                label: "RD Opening Date",
                type: "date",
                placeholder: "DD/MM/YYYY",
                validation: (v)=>{
                    if (!v) return {
                        valid: false,
                        message: "Please enter RD opening date"
                    };
                    const open = new Date(v);
                    const threeYearsAgo = new Date();
                    threeYearsAgo.setFullYear(threeYearsAgo.getFullYear() - 3);
                    if (open > threeYearsAgo) return {
                        valid: false,
                        message: "RD must be at least 3 years old for premature closure"
                    };
                    return {
                        valid: true,
                        message: "RD is 3+ years old — eligible for premature closure (interest at SB rate)"
                    };
                }
            }
        ],
        notes: [
            "RD must be at least 3 years old for premature closure",
            "Interest is paid at SB rate (4%) for the ENTIRE period, not RD rate",
            "No penalty fee, but significant interest loss compared to maturity",
            "Exception: premature closure allowed before 3 years only on death of account holder"
        ]
    },
    // ─── TD ────────────────────────────────────────────────────────────
    {
        productCode: "TD",
        productName: "Time Deposit",
        productIcon: "📆",
        claimType: "maturity",
        claimTypeLabel: "Maturity Claim",
        description: "Claim the maturity amount of a Time Deposit (1/2/3/5 year) on completion of tenure.",
        documents: [
            {
                name: "TD Certificate",
                required: true,
                notes: "Original certificate"
            },
            {
                name: "SB Passbook (linked account)",
                required: true
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true
            },
            {
                name: "TD discharge on certificate back",
                required: true
            }
        ],
        process: [
            {
                step: 1,
                title: "Visit post office",
                description: "Account holder visits the post office where TD was purchased, on/after maturity.",
                duration: "Same day",
                responsible: "Account holder"
            },
            {
                step: 2,
                title: "Submit TD certificate",
                description: "Submit original TD certificate with signed discharge on the reverse.",
                duration: "15 minutes",
                responsible: "Account holder + Counter PA"
            },
            {
                step: 3,
                title: "Verification",
                description: "PA verifies TD certificate number, maturity date, and amount in CBS.",
                duration: "10 minutes",
                responsible: "Counter PA"
            },
            {
                step: 4,
                title: "Credit to SB",
                description: "Maturity amount (principal + compounded quarterly interest) credited to linked SB.",
                duration: "Immediate",
                responsible: "CBS system"
            }
        ],
        timeline: "Same day",
        forms: [
            {
                formNumber: "TD Discharge",
                formName: "Discharge on TD Certificate",
                purpose: "Discharge the TD on maturity (signed on reverse of certificate)",
                where: "On the certificate itself"
            }
        ],
        relatedCirculars: [
            {
                circularNo: "SB Order 09/2026",
                title: "Interest rate revision Q1 FY27"
            }
        ],
        eligibilityRules: [
            {
                field: "tdTenure",
                label: "TD Tenure",
                type: "select",
                options: [
                    "1 year",
                    "2 years",
                    "3 years",
                    "5 years"
                ],
                validation: (v)=>v ? {
                        valid: true,
                        message: `TD tenure: ${v}`
                    } : {
                        valid: false,
                        message: "Please select TD tenure"
                    }
            },
            {
                field: "maturityDate",
                label: "Maturity Date",
                type: "date",
                placeholder: "DD/MM/YYYY",
                validation: (v)=>{
                    if (!v) return {
                        valid: false,
                        message: "Please enter maturity date"
                    };
                    const today = new Date();
                    const maturity = new Date(v);
                    if (maturity > today) return {
                        valid: false,
                        message: "TD has not matured yet — premature closure required"
                    };
                    return {
                        valid: true,
                        message: "TD has matured — eligible for maturity claim"
                    };
                }
            }
        ],
        notes: [
            "Interest compounds quarterly — higher effective yield than bank FDs",
            "5-year TD qualifies for 80C deduction — mention in ITR",
            "TD certificate must be presented in original"
        ]
    },
    {
        productCode: "TD",
        productName: "Time Deposit",
        productIcon: "📆",
        claimType: "premature",
        claimTypeLabel: "Premature Closure",
        description: "Close a TD before its maturity date.",
        documents: [
            {
                name: "TD Certificate",
                required: true
            },
            {
                name: "SB Passbook (linked account)",
                required: true
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true
            },
            {
                name: "Premature closure request letter",
                required: true
            }
        ],
        process: [
            {
                step: 1,
                title: "Visit post office",
                description: "Account holder visits with TD certificate and KYC.",
                duration: "Same day",
                responsible: "Account holder"
            },
            {
                step: 2,
                title: "Eligibility check",
                description: "PA checks: TD must be at least 6 months old from opening date.",
                duration: "10 minutes",
                responsible: "Counter PA"
            },
            {
                step: 3,
                title: "Interest recalculation",
                description: "If TD < 6 months: no interest paid. If TD > 6 months: interest at SB rate (4%) for entire period.",
                duration: "CBS automatic",
                responsible: "CBS system"
            },
            {
                step: 4,
                title: "Payment",
                description: "Principal + applicable interest credited to linked SB.",
                duration: "Immediate",
                responsible: "Counter PA"
            }
        ],
        timeline: "Same day (if TD > 6 months old)",
        forms: [
            {
                formNumber: "TD Premature",
                formName: "TD Premature Closure Request",
                purpose: "Request early closure of TD",
                where: "Available at post office"
            }
        ],
        relatedCirculars: [],
        eligibilityRules: [
            {
                field: "accountOpenDate",
                label: "TD Opening Date",
                type: "date",
                placeholder: "DD/MM/YYYY",
                validation: (v)=>{
                    if (!v) return {
                        valid: false,
                        message: "Please enter TD opening date"
                    };
                    const open = new Date(v);
                    const sixMonthsAgo = new Date();
                    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
                    if (open > sixMonthsAgo) return {
                        valid: false,
                        message: "TD must be at least 6 months old for premature closure. Before 6 months: NO interest paid."
                    };
                    return {
                        valid: true,
                        message: "TD is 6+ months old — eligible (interest at SB rate for entire period)"
                    };
                }
            }
        ],
        notes: [
            "TD must be at least 6 months old — before 6 months, NO interest is paid",
            "After 6 months, interest is paid at SB rate (4%) for the entire period",
            "Significant interest loss compared to maturity — avoid if possible",
            "Exception: premature closure before 6 months allowed on death (interest at TD rate up to death date)"
        ]
    },
    // ─── MIS ───────────────────────────────────────────────────────────
    {
        productCode: "MIS",
        productName: "Monthly Income Scheme",
        productIcon: "💰",
        claimType: "maturity",
        claimTypeLabel: "Maturity (Principal Return)",
        description: "Claim the principal amount of MIS on completion of 5 years.",
        documents: [
            {
                name: "MIS Passbook/Certificate",
                required: true
            },
            {
                name: "SB Passbook (linked account)",
                required: true
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true
            }
        ],
        process: [
            {
                step: 1,
                title: "Auto-return of principal",
                description: "On maturity (5 years from opening), principal is auto-credited to linked SB account.",
                duration: "Automatic on maturity date",
                responsible: "CBS system"
            },
            {
                step: 2,
                title: "Visit post office (if needed)",
                description: "If auto-credit fails, visit post office with MIS passbook and SB passbook.",
                duration: "Same day",
                responsible: "Account holder"
            },
            {
                step: 3,
                title: "Verification",
                description: "PA verifies MIS maturity and SB credit status in CBS.",
                duration: "10 minutes",
                responsible: "Counter PA"
            },
            {
                step: 4,
                title: "Manual credit (if needed)",
                description: "If auto-credit failed, PA processes manual credit to SB.",
                duration: "Immediate",
                responsible: "Counter PA"
            }
        ],
        timeline: "Automatic on maturity date (principal auto-returns to SB)",
        forms: [],
        relatedCirculars: [
            {
                circularNo: "SB Order 09/2026",
                title: "Interest rate revision Q1 FY27"
            }
        ],
        eligibilityRules: [
            {
                field: "accountOpenDate",
                label: "MIS Opening Date",
                type: "date",
                placeholder: "DD/MM/YYYY",
                validation: (v)=>v ? {
                        valid: true,
                        message: "MIS maturity = opening date + 5 years (principal auto-returns)"
                    } : {
                        valid: false,
                        message: "Please enter MIS opening date"
                    }
            }
        ],
        notes: [
            "Principal auto-returns to linked SB on maturity — no need to submit claim",
            "Monthly interest stops on maturity date",
            "If SB is dormant, revive SB first to receive principal",
            "No TDS on MIS — but interest is taxable"
        ]
    },
    {
        productCode: "MIS",
        productName: "Monthly Income Scheme",
        productIcon: "💰",
        claimType: "premature",
        claimTypeLabel: "Premature Closure",
        description: "Close an MIS before the 5-year maturity period.",
        documents: [
            {
                name: "MIS Passbook/Certificate",
                required: true
            },
            {
                name: "SB Passbook (linked account)",
                required: true
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true
            },
            {
                name: "Premature closure request form",
                required: true
            }
        ],
        process: [
            {
                step: 1,
                title: "Visit post office",
                description: "Account holder visits with MIS passbook and KYC.",
                duration: "Same day",
                responsible: "Account holder"
            },
            {
                step: 2,
                title: "Eligibility check",
                description: "PA checks: MIS must be at least 1 year old. If < 1 year, premature closure NOT allowed.",
                duration: "10 minutes",
                responsible: "Counter PA"
            },
            {
                step: 3,
                title: "Penalty calculation",
                description: "If 1-3 years: 2% of deposit deducted. If 3-5 years: 1% of deposit deducted.",
                duration: "CBS automatic",
                responsible: "CBS system"
            },
            {
                step: 4,
                title: "Payment",
                description: "Principal (minus penalty) + interest up to closure date credited to SB.",
                duration: "Immediate",
                responsible: "Counter PA"
            }
        ],
        timeline: "Same day (if MIS > 1 year old)",
        forms: [
            {
                formNumber: "MIS Premature",
                formName: "MIS Premature Closure Form",
                purpose: "Request early closure of MIS",
                where: "Available at post office"
            }
        ],
        relatedCirculars: [],
        eligibilityRules: [
            {
                field: "accountOpenDate",
                label: "MIS Opening Date",
                type: "date",
                placeholder: "DD/MM/YYYY",
                validation: (v)=>{
                    if (!v) return {
                        valid: false,
                        message: "Please enter MIS opening date"
                    };
                    const open = new Date(v);
                    const oneYearAgo = new Date();
                    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
                    if (open > oneYearAgo) return {
                        valid: false,
                        message: "MIS must be at least 1 year old for premature closure"
                    };
                    const threeYearsAgo = new Date();
                    threeYearsAgo.setFullYear(threeYearsAgo.getFullYear() - 3);
                    if (open > threeYearsAgo) return {
                        valid: true,
                        message: "Eligible — 2% penalty on deposit (1-3 years)"
                    };
                    return {
                        valid: true,
                        message: "Eligible — 1% penalty on deposit (3-5 years)"
                    };
                }
            }
        ],
        notes: [
            "MIS must be at least 1 year old — before 1 year, NO premature closure allowed",
            "Penalty: 2% of deposit (1-3 years), 1% of deposit (3-5 years)",
            "Interest paid at contracted MIS rate up to closure date (minus penalty)",
            "Exception: premature closure before 1 year allowed on death"
        ]
    },
    // ─── NSC ───────────────────────────────────────────────────────────
    {
        productCode: "NSC",
        productName: "National Savings Certificate",
        productIcon: "📜",
        claimType: "maturity",
        claimTypeLabel: "Maturity Claim",
        description: "Encash an NSC on maturity (5 years from purchase).",
        documents: [
            {
                name: "NSC Certificate (original)",
                required: true,
                notes: "Original certificate must be presented"
            },
            {
                name: "SB Passbook (linked account)",
                required: true
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true
            },
            {
                name: "Discharge on reverse of certificate",
                required: true,
                notes: "Signed by certificate holder"
            }
        ],
        process: [
            {
                step: 1,
                title: "Visit post office",
                description: "Certificate holder visits the post office where NSC was purchased, on/after maturity.",
                duration: "Same day",
                responsible: "Certificate holder"
            },
            {
                step: 2,
                title: "Submit NSC certificate",
                description: "Present original NSC certificate with signed discharge on the reverse.",
                duration: "15 minutes",
                responsible: "Certificate holder + Counter PA"
            },
            {
                step: 3,
                title: "Verification",
                description: "PA verifies certificate number, purchase date, maturity date, and amount in CBS.",
                duration: "10 minutes",
                responsible: "Counter PA"
            },
            {
                step: 4,
                title: "Payment",
                description: "Maturity amount (principal + compounded semi-annual interest) credited to linked SB.",
                duration: "Immediate",
                responsible: "Counter PA"
            }
        ],
        timeline: "Same day",
        forms: [
            {
                formNumber: "NC-Discharge",
                formName: "Discharge on NSC Certificate",
                purpose: "Discharge the NSC on maturity (signed on reverse)",
                where: "On the certificate itself"
            }
        ],
        relatedCirculars: [
            {
                circularNo: "SB Order 09/2026",
                title: "Interest rate revision Q1 FY27"
            }
        ],
        eligibilityRules: [
            {
                field: "purchaseDate",
                label: "NSC Purchase Date",
                type: "date",
                placeholder: "DD/MM/YYYY",
                validation: (v)=>v ? {
                        valid: true,
                        message: "NSC maturity = purchase date + 5 years"
                    } : {
                        valid: false,
                        message: "Please enter NSC purchase date"
                    }
            },
            {
                field: "maturityDate",
                label: "Maturity Date",
                type: "date",
                placeholder: "DD/MM/YYYY",
                validation: (v)=>{
                    if (!v) return {
                        valid: false,
                        message: "Please enter maturity date"
                    };
                    const today = new Date();
                    const maturity = new Date(v);
                    if (maturity > today) return {
                        valid: false,
                        message: "NSC has not matured yet"
                    };
                    return {
                        valid: true,
                        message: "NSC has matured — eligible for encashment"
                    };
                }
            }
        ],
        notes: [
            "Interest compounds semi-annually — effective yield ~7.9%",
            "80C double benefit: investment + accrued interest (years 2-4) both deductible",
            "Lost certificate: file FIR, apply for duplicate via Form NC-29",
            "NSC can be pledged as loan collateral — release pledge before encashment"
        ]
    },
    {
        productCode: "NSC",
        productName: "National Savings Certificate",
        productIcon: "📜",
        claimType: "death",
        claimTypeLabel: "Death Claim",
        description: "Encash an NSC on the death of the certificate holder before maturity.",
        documents: [
            {
                name: "NSC Certificate (original)",
                required: true
            },
            {
                name: "Death certificate",
                required: true,
                notes: "Original or certified copy"
            },
            {
                name: "Nominee claim form",
                required: true
            },
            {
                name: "Nominee's Aadhaar Card",
                required: true
            },
            {
                name: "Nominee's PAN Card",
                required: true
            },
            {
                name: "Succession certificate (if no nominee)",
                required: false
            }
        ],
        process: [
            {
                step: 1,
                title: "Obtain death certificate",
                description: "Nominee obtains death certificate from municipal authority.",
                duration: "1-7 days",
                responsible: "Nominee"
            },
            {
                step: 2,
                title: "Visit post office",
                description: "Nominee visits the post office with NSC certificate, death certificate, and KYC.",
                duration: "Same day",
                responsible: "Nominee"
            },
            {
                step: 3,
                title: "Submit claim",
                description: "Submit nominee claim form with death certificate and NSC certificate.",
                duration: "30 minutes",
                responsible: "Nominee + Counter PA"
            },
            {
                step: 4,
                title: "Verification",
                description: "PA verifies nomination, death certificate, and certificate status.",
                duration: "1-2 hours",
                responsible: "Counter PA + SPM"
            },
            {
                step: 5,
                title: "Payment",
                description: "Principal + interest at NSC rate up to date of death. Paid to nominee via SB credit.",
                duration: "Same day (with nominee)",
                responsible: "SPM"
            }
        ],
        timeline: "Same day (with nominee) · 30-90 days (without nominee)",
        forms: [
            {
                formNumber: "NC-Claim",
                formName: "NSC Nominee Claim Form",
                purpose: "Claim NSC on death of holder",
                where: "Available at post office"
            }
        ],
        relatedCirculars: [],
        eligibilityRules: [
            {
                field: "hasNominee",
                label: "Is there a registered nominee?",
                type: "checkbox",
                validation: (v)=>v ? {
                        valid: true,
                        message: "Nominee claim — fast track"
                    } : {
                        valid: true,
                        message: "No nominee — succession certificate required"
                    }
            },
            {
                field: "deathCertificate",
                label: "Death certificate available?",
                type: "checkbox",
                validation: (v)=>v ? {
                        valid: true,
                        message: "Death certificate available"
                    } : {
                        valid: false,
                        message: "Death certificate is mandatory"
                    }
            }
        ],
        notes: [
            "Interest paid at NSC rate up to date of death (not maturity date)",
            "If no nominee: succession certificate from court required (30-90 days)",
            "Original NSC certificate must be surrendered"
        ]
    },
    // ─── KVP ───────────────────────────────────────────────────────────
    {
        productCode: "KVP",
        productName: "Kisan Vikas Patra",
        productIcon: "🌾",
        claimType: "maturity",
        claimTypeLabel: "Maturity (Money Doubled)",
        description: "Encash a KVP on maturity (115 months — money doubles).",
        documents: [
            {
                name: "KVP Certificate (original)",
                required: true
            },
            {
                name: "SB Passbook (linked account)",
                required: true
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true
            },
            {
                name: "Discharge on reverse of certificate",
                required: true
            }
        ],
        process: [
            {
                step: 1,
                title: "Visit post office",
                description: "Certificate holder visits the post office where KVP was purchased, on/after maturity (115 months).",
                duration: "Same day",
                responsible: "Certificate holder"
            },
            {
                step: 2,
                title: "Submit KVP certificate",
                description: "Present original KVP certificate with signed discharge on reverse.",
                duration: "15 minutes",
                responsible: "Certificate holder + Counter PA"
            },
            {
                step: 3,
                title: "Verification",
                description: "PA verifies certificate number, purchase date, and maturity (115 months) in CBS.",
                duration: "10 minutes",
                responsible: "Counter PA"
            },
            {
                step: 4,
                title: "Payment",
                description: "Maturity amount (2× investment) credited to linked SB account.",
                duration: "Immediate",
                responsible: "Counter PA"
            }
        ],
        timeline: "Same day",
        forms: [
            {
                formNumber: "KVP Discharge",
                formName: "Discharge on KVP Certificate",
                purpose: "Discharge the KVP on maturity",
                where: "On the certificate itself"
            }
        ],
        relatedCirculars: [
            {
                circularNo: "SB Order 09/2026",
                title: "Interest rate revision Q1 FY27"
            }
        ],
        eligibilityRules: [
            {
                field: "purchaseDate",
                label: "KVP Purchase Date",
                type: "date",
                placeholder: "DD/MM/YYYY",
                validation: (v)=>{
                    if (!v) return {
                        valid: false,
                        message: "Please enter KVP purchase date"
                    };
                    const purchase = new Date(v);
                    const maturity = new Date(purchase);
                    maturity.setMonth(maturity.getMonth() + 115);
                    const today = new Date();
                    if (maturity > today) return {
                        valid: false,
                        message: `KVP matures on ${maturity.toLocaleDateString("en-IN")} — not yet matured`
                    };
                    return {
                        valid: true,
                        message: "KVP has matured (115 months) — money has doubled. Eligible for encashment."
                    };
                }
            }
        ],
        notes: [
            "KVP doubles your money in 115 months (9 years 7 months) at 7.5% p.a.",
            "No 80C tax benefit on KVP",
            "Interest is fully taxable",
            "Lost certificate: file FIR, apply for duplicate"
        ]
    },
    {
        productCode: "KVP",
        productName: "Kisan Vikas Patra",
        productIcon: "🌾",
        claimType: "premature",
        claimTypeLabel: "Premature Encashment",
        description: "Encash a KVP before the 115-month maturity period.",
        documents: [
            {
                name: "KVP Certificate (original)",
                required: true
            },
            {
                name: "SB Passbook (linked account)",
                required: true
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true
            },
            {
                name: "Premature encashment request",
                required: true
            }
        ],
        process: [
            {
                step: 1,
                title: "Visit post office",
                description: "Certificate holder visits with KVP certificate and KYC.",
                duration: "Same day",
                responsible: "Certificate holder"
            },
            {
                step: 2,
                title: "Eligibility check",
                description: "PA checks: KVP must be at least 2 years 6 months old for premature encashment.",
                duration: "10 minutes",
                responsible: "Counter PA"
            },
            {
                step: 3,
                title: "Interest calculation",
                description: "Interest calculated at KVP rate for the period held — not full doubling. Rate adjusted for early exit.",
                duration: "CBS automatic",
                responsible: "CBS system"
            },
            {
                step: 4,
                title: "Payment",
                description: "Principal + adjusted interest credited to linked SB.",
                duration: "Immediate",
                responsible: "Counter PA"
            }
        ],
        timeline: "Same day (if KVP > 2.5 years old)",
        forms: [
            {
                formNumber: "KVP Premature",
                formName: "KVP Premature Encashment Form",
                purpose: "Request early encashment of KVP",
                where: "Available at post office"
            }
        ],
        relatedCirculars: [],
        eligibilityRules: [
            {
                field: "purchaseDate",
                label: "KVP Purchase Date",
                type: "date",
                placeholder: "DD/MM/YYYY",
                validation: (v)=>{
                    if (!v) return {
                        valid: false,
                        message: "Please enter KVP purchase date"
                    };
                    const purchase = new Date(v);
                    const twoHalfYearsAgo = new Date();
                    twoHalfYearsAgo.setMonth(twoHalfYearsAgo.getMonth() - 30);
                    if (purchase > twoHalfYearsAgo) return {
                        valid: false,
                        message: "KVP must be at least 2 years 6 months old for premature encashment"
                    };
                    return {
                        valid: true,
                        message: "KVP is 2.5+ years old — eligible for premature encashment (rate adjusted)"
                    };
                }
            }
        ],
        notes: [
            "KVP must be at least 2 years 6 months old for premature encashment",
            "Interest rate is adjusted — you will NOT get the full doubling benefit",
            "Before 2.5 years: premature encashment NOT allowed (except death)"
        ]
    },
    // ─── PLI ───────────────────────────────────────────────────────────
    {
        productCode: "PLI",
        productName: "Postal Life Insurance",
        productIcon: "🛡️",
        claimType: "maturity",
        claimTypeLabel: "Maturity Claim",
        description: "Claim the maturity amount of a PLI policy (Endowment Assurance type) on completion of policy term.",
        documents: [
            {
                name: "Original PLI Policy Bond",
                required: true
            },
            {
                name: "Premium receipt (last paid)",
                required: true
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true
            },
            {
                name: "Discharge voucher (PLI-89)",
                required: true
            },
            {
                name: "Bank account details (NEFT mandate)",
                required: true
            },
            {
                name: "Passport-size photograph",
                required: true
            }
        ],
        process: [
            {
                step: 1,
                title: "Receive maturity intimation",
                description: "PLI Directorate sends maturity intimation letter 3 months before maturity date.",
                duration: "3 months before maturity",
                responsible: "PLI Directorate"
            },
            {
                step: 2,
                title: "Submit discharge voucher",
                description: "Policyholder submits discharge voucher (PLI-89) with policy bond and bank details at post office.",
                duration: "30 minutes",
                responsible: "Policyholder + Counter PA"
            },
            {
                step: 3,
                title: "Forwarding to PLI branch",
                description: "Post office forwards documents to the concerned PLI branch/Circle office.",
                duration: "7-10 days",
                responsible: "Post office"
            },
            {
                step: 4,
                title: "Verification & processing",
                description: "PLI branch verifies policy status, premium payment history, and processes claim.",
                duration: "15-30 days",
                responsible: "PLI Branch"
            },
            {
                step: 5,
                title: "Payment via NEFT",
                description: "Maturity amount (SA + bonus) credited directly to policyholder's bank account via NEFT.",
                duration: "7-15 days after verification",
                responsible: "PLI Branch"
            }
        ],
        timeline: "30-45 days from submission of discharge voucher",
        forms: [
            {
                formNumber: "PLI-89",
                formName: "Discharge Voucher",
                purpose: "Discharge the policy on maturity",
                where: "Available at post office / PLI portal"
            },
            {
                formNumber: "NEFT Mandate",
                formName: "Bank Account Details Form",
                purpose: "Provide bank details for NEFT credit",
                where: "Available at post office"
            }
        ],
        relatedCirculars: [
            {
                circularNo: "PLI Bonus 2025-26",
                title: "PLI Bonus Declaration 2024-25"
            }
        ],
        eligibilityRules: [
            {
                field: "policyType",
                label: "Policy Type",
                type: "select",
                options: [
                    "Whole Life Assurance (WLA)",
                    "Endowment Assurance (EA)",
                    "Anticipated Endowment (AEA)",
                    "Convertible Term (CTA)",
                    "Children Policy"
                ],
                validation: (v)=>v ? {
                        valid: true,
                        message: `${v} — maturity claim applicable`
                    } : {
                        valid: false,
                        message: "Please select policy type"
                    }
            },
            {
                field: "allPremiumsPaid",
                label: "All premiums paid up to maturity?",
                type: "checkbox",
                validation: (v)=>v ? {
                        valid: true,
                        message: "All premiums paid — eligible for maturity claim"
                    } : {
                        valid: false,
                        message: "All premiums must be paid before claiming maturity"
                    }
            },
            {
                field: "maturityDate",
                label: "Policy Maturity Date",
                type: "date",
                placeholder: "DD/MM/YYYY",
                validation: (v)=>{
                    if (!v) return {
                        valid: false,
                        message: "Please enter maturity date"
                    };
                    const today = new Date();
                    const maturity = new Date(v);
                    if (maturity > today) return {
                        valid: false,
                        message: "Policy has not matured yet"
                    };
                    return {
                        valid: true,
                        message: "Policy has matured — eligible for maturity claim"
                    };
                }
            }
        ],
        notes: [
            "Maturity amount = Sum Assured + Accrued Bonus (declared annually)",
            "Maturity proceeds are tax-free under Section 10(10D)",
            "Submit discharge voucher 1-3 months before maturity for faster processing",
            "Track claim status online at pli.indiapost.gov.in"
        ]
    },
    {
        productCode: "PLI",
        productName: "Postal Life Insurance",
        productIcon: "🛡️",
        claimType: "death",
        claimTypeLabel: "Death Claim",
        description: "Claim the death benefit of a PLI policy on the death of the policyholder.",
        documents: [
            {
                name: "Original PLI Policy Bond",
                required: true
            },
            {
                name: "Death certificate",
                required: true,
                notes: "Original or certified copy"
            },
            {
                name: "Claim form (PLI-41)",
                required: true
            },
            {
                name: "Nominee's Aadhaar Card",
                required: true
            },
            {
                name: "Nominee's PAN Card",
                required: true
            },
            {
                name: "NEFT mandate form (nominee's bank details)",
                required: true
            },
            {
                name: "Passport-size photograph of nominee",
                required: true
            },
            {
                name: "Medical certificate of death (for early death claims < 2 yrs)",
                required: false,
                notes: "Required if death within 2 years of policy"
            },
            {
                name: "Police FIR (for accidental death)",
                required: false,
                notes: "Required for accidental death claims"
            }
        ],
        process: [
            {
                step: 1,
                title: "Intimate PLI branch",
                description: "Nominee intimates the death to the post office or PLI branch within 30 days of death.",
                duration: "Within 30 days of death",
                responsible: "Nominee"
            },
            {
                step: 2,
                title: "Obtain claim form",
                description: "Collect PLI-41 death claim form from post office or download from PLI portal.",
                duration: "Same day",
                responsible: "Nominee"
            },
            {
                step: 3,
                title: "Submit documents",
                description: "Submit PLI-41 with death certificate, policy bond, NEFT mandate, and KYC at post office.",
                duration: "30 minutes",
                responsible: "Nominee + Counter PA"
            },
            {
                step: 4,
                title: "Forwarding to PLI branch",
                description: "Post office forwards claim documents to concerned PLI branch.",
                duration: "7-10 days",
                responsible: "Post office"
            },
            {
                step: 5,
                title: "Verification",
                description: "PLI branch verifies: policy in-force, nominee details, cause of death. Early death (< 2 yrs) requires investigation.",
                duration: "15-30 days (normal) / 60-90 days (early death)",
                responsible: "PLI Branch"
            },
            {
                step: 6,
                title: "Payment via NEFT",
                description: "Death benefit (SA + bonus) credited to nominee's bank account via NEFT.",
                duration: "7-15 days after verification",
                responsible: "PLI Branch"
            }
        ],
        timeline: "30-45 days (normal death) · 60-90 days (early death within 2 years of policy)",
        forms: [
            {
                formNumber: "PLI-41",
                formName: "Death Claim Form",
                purpose: "Claim death benefit of PLI policy",
                where: "Available at post office / PLI portal"
            },
            {
                formNumber: "NEFT Mandate",
                formName: "Bank Account Details Form",
                purpose: "Provide nominee's bank details for NEFT credit",
                where: "Available at post office"
            }
        ],
        relatedCirculars: [
            {
                circularNo: "PLI Bonus 2025-26",
                title: "PLI Bonus Declaration 2024-25"
            }
        ],
        eligibilityRules: [
            {
                field: "policyInForce",
                label: "Was the policy in-force (premiums paid) at time of death?",
                type: "checkbox",
                validation: (v)=>v ? {
                        valid: true,
                        message: "Policy was in-force — death claim eligible"
                    } : {
                        valid: false,
                        message: "If policy was lapsed, claim may be denied or reduced. Check revival status."
                    }
            },
            {
                field: "deathCertificate",
                label: "Death certificate available?",
                type: "checkbox",
                validation: (v)=>v ? {
                        valid: true,
                        message: "Death certificate available"
                    } : {
                        valid: false,
                        message: "Death certificate is mandatory"
                    }
            },
            {
                field: "hasNominee",
                label: "Is there a registered nominee?",
                type: "checkbox",
                validation: (v)=>v ? {
                        valid: true,
                        message: "Nominee registered — direct claim"
                    } : {
                        valid: true,
                        message: "No nominee — legal heir succession required"
                    }
            },
            {
                field: "policyAge",
                label: "Policy age at death (years)",
                type: "number",
                placeholder: "5",
                validation: (v)=>v < 2 ? {
                        valid: true,
                        message: "Early death (< 2 years) — investigation required (60-90 days)"
                    } : {
                        valid: true,
                        message: "Normal death claim (30-45 days)"
                    }
            }
        ],
        notes: [
            "Death benefit = Sum Assured + Accrued Bonus",
            "Death proceeds are tax-free under Section 10(10D)",
            "Intimate death within 30 days — delay may cause processing delays",
            "Early death (within 2 years of policy): PLI investigates before paying (60-90 days)",
            "Accidental death: additional documents (FIR, post-mortem report) required",
            "Track claim status at pli.indiapost.gov.in"
        ]
    },
    {
        productCode: "PLI",
        productName: "Postal Life Insurance",
        productIcon: "🛡️",
        claimType: "surrender",
        claimTypeLabel: "Policy Surrender",
        description: "Surrender a PLI policy before maturity and receive the surrender value.",
        documents: [
            {
                name: "Original PLI Policy Bond",
                required: true
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card",
                required: true
            },
            {
                name: "Surrender form (PLI-45)",
                required: true
            },
            {
                name: "NEFT mandate form",
                required: true
            },
            {
                name: "Premium payment proof",
                required: true
            }
        ],
        process: [
            {
                step: 1,
                title: "Check eligibility",
                description: "Policy must be at least 3 years old with all premiums paid. Check surrender value before deciding.",
                duration: "Same day",
                responsible: "Policyholder"
            },
            {
                step: 2,
                title: "Submit surrender form",
                description: "Submit PLI-45 surrender form with policy bond and KYC at post office.",
                duration: "30 minutes",
                responsible: "Policyholder + Counter PA"
            },
            {
                step: 3,
                title: "Forwarding to PLI branch",
                description: "Post office forwards documents to PLI branch.",
                duration: "7-10 days",
                responsible: "Post office"
            },
            {
                step: 4,
                title: "Surrender value calculation",
                description: "PLI branch calculates surrender value (percentage of premiums paid based on policy year).",
                duration: "15-30 days",
                responsible: "PLI Branch"
            },
            {
                step: 5,
                title: "Payment via NEFT",
                description: "Surrender value credited to policyholder's bank account.",
                duration: "7-15 days",
                responsible: "PLI Branch"
            }
        ],
        timeline: "30-45 days from submission",
        forms: [
            {
                formNumber: "PLI-45",
                formName: "Policy Surrender Form",
                purpose: "Surrender PLI policy before maturity",
                where: "Available at post office / PLI portal"
            }
        ],
        relatedCirculars: [],
        eligibilityRules: [
            {
                field: "policyAge",
                label: "Policy Age (years)",
                type: "number",
                placeholder: "3",
                validation: (v)=>v >= 3 ? {
                        valid: true,
                        message: `Policy is ${v} years old — eligible for surrender`
                    } : {
                        valid: false,
                        message: "Policy must be at least 3 years old for surrender"
                    }
            },
            {
                field: "allPremiumsPaid",
                label: "All premiums paid?",
                type: "checkbox",
                validation: (v)=>v ? {
                        valid: true,
                        message: "All premiums paid — eligible"
                    } : {
                        valid: false,
                        message: "All premiums must be paid before surrender"
                    }
            }
        ],
        notes: [
            "Surrender value = percentage of premiums paid (increases with policy age)",
            "Surrender before 3 years: NOT allowed",
            "Surrendering a policy results in significant financial loss — consider loan instead",
            "Loan available after 1 year (up to 90% of surrender value) — better alternative",
            "Surrender proceeds may be taxable if they exceed total premiums paid"
        ]
    },
    // ─── RPLI ──────────────────────────────────────────────────────────
    {
        productCode: "RPLI",
        productName: "Rural Postal Life Insurance",
        productIcon: "🛡️",
        claimType: "death",
        claimTypeLabel: "Death Claim",
        description: "Claim the death benefit of an RPLI policy on the death of the policyholder.",
        documents: [
            {
                name: "Original RPLI Policy Bond",
                required: true
            },
            {
                name: "Death certificate",
                required: true
            },
            {
                name: "Claim form (RPLI-41)",
                required: true
            },
            {
                name: "Nominee's Aadhaar Card",
                required: true
            },
            {
                name: "Nominee's PAN Card or Form 60",
                required: true
            },
            {
                name: "NEFT mandate form",
                required: true
            },
            {
                name: "Passport-size photograph",
                required: true
            },
            {
                name: "Medical certificate (for early death < 2 yrs)",
                required: false
            }
        ],
        process: [
            {
                step: 1,
                title: "Intimate GDS/post office",
                description: "Nominee intimates death to the GDS or post office within 30 days. GDS assists with paperwork.",
                duration: "Within 30 days",
                responsible: "Nominee + GDS"
            },
            {
                step: 2,
                title: "Collect claim form",
                description: "GDS helps nominee collect and fill RPLI-41 death claim form.",
                duration: "Same day",
                responsible: "Nominee + GDS"
            },
            {
                step: 3,
                title: "Submit documents",
                description: "Submit RPLI-41 with death certificate, policy bond, NEFT mandate, and KYC at post office.",
                duration: "30 minutes",
                responsible: "Nominee + GDS + Counter PA"
            },
            {
                step: 4,
                title: "Forwarding to RPLI branch",
                description: "Post office forwards claim to RPLI branch/Circle office.",
                duration: "7-10 days",
                responsible: "Post office"
            },
            {
                step: 5,
                title: "Verification",
                description: "RPLI branch verifies policy status, nominee, and cause of death.",
                duration: "15-30 days (normal) / 60-90 days (early death)",
                responsible: "RPLI Branch"
            },
            {
                step: 6,
                title: "Payment via NEFT",
                description: "Death benefit (SA + bonus) credited to nominee's bank account.",
                duration: "7-15 days",
                responsible: "RPLI Branch"
            }
        ],
        timeline: "30-45 days (normal) · 60-90 days (early death < 2 years)",
        forms: [
            {
                formNumber: "RPLI-41",
                formName: "RPLI Death Claim Form",
                purpose: "Claim death benefit of RPLI policy",
                where: "Available at post office / GDS assists"
            },
            {
                formNumber: "NEFT Mandate",
                formName: "Bank Details Form",
                purpose: "Nominee's bank account for NEFT",
                where: "Available at post office"
            }
        ],
        relatedCirculars: [
            {
                circularNo: "RPLI Bonus 2025-26",
                title: "RPLI Bonus Declaration 2024-25"
            }
        ],
        eligibilityRules: [
            {
                field: "policyInForce",
                label: "Was the policy in-force at time of death?",
                type: "checkbox",
                validation: (v)=>v ? {
                        valid: true,
                        message: "Policy in-force — claim eligible"
                    } : {
                        valid: false,
                        message: "Lapsed policy — claim may be denied"
                    }
            },
            {
                field: "deathCertificate",
                label: "Death certificate available?",
                type: "checkbox",
                validation: (v)=>v ? {
                        valid: true,
                        message: "Available"
                    } : {
                        valid: false,
                        message: "Mandatory"
                    }
            },
            {
                field: "policyAge",
                label: "Policy age at death (years)",
                type: "number",
                placeholder: "5",
                validation: (v)=>v < 2 ? {
                        valid: true,
                        message: "Early death (< 2 yrs) — investigation (60-90 days)"
                    } : {
                        valid: true,
                        message: "Normal claim (30-45 days)"
                    }
            }
        ],
        notes: [
            "GDS provides doorstep assistance for RPLI claim documentation in rural areas",
            "Death benefit = Sum Assured + Accrued Bonus (RPLI rates slightly lower than PLI)",
            "Tax-free under Section 10(10D)",
            "RPLI claims prioritized for rural policyholders — GDS hand-holding available",
            "Track at pli.indiapost.gov.in"
        ]
    },
    {
        productCode: "RPLI",
        productName: "Rural Postal Life Insurance",
        productIcon: "🛡️",
        claimType: "maturity",
        claimTypeLabel: "Maturity Claim",
        description: "Claim the maturity amount of an RPLI policy on completion of policy term.",
        documents: [
            {
                name: "Original RPLI Policy Bond",
                required: true
            },
            {
                name: "Last premium receipt",
                required: true
            },
            {
                name: "Aadhaar Card",
                required: true
            },
            {
                name: "PAN Card or Form 60",
                required: true
            },
            {
                name: "Discharge voucher (RPLI-89)",
                required: true
            },
            {
                name: "NEFT mandate form",
                required: true
            }
        ],
        process: [
            {
                step: 1,
                title: "Receive maturity intimation",
                description: "RPLI branch sends maturity intimation 3 months before maturity.",
                duration: "3 months before",
                responsible: "RPLI Branch"
            },
            {
                step: 2,
                title: "Submit discharge voucher",
                description: "Policyholder submits RPLI-89 with policy bond and bank details. GDS assists in rural areas.",
                duration: "30 minutes",
                responsible: "Policyholder + GDS"
            },
            {
                step: 3,
                title: "Forwarding",
                description: "Post office forwards to RPLI branch.",
                duration: "7-10 days",
                responsible: "Post office"
            },
            {
                step: 4,
                title: "Processing",
                description: "RPLI branch verifies and processes maturity claim.",
                duration: "15-30 days",
                responsible: "RPLI Branch"
            },
            {
                step: 5,
                title: "NEFT payment",
                description: "Maturity amount (SA + bonus) credited to bank account.",
                duration: "7-15 days",
                responsible: "RPLI Branch"
            }
        ],
        timeline: "30-45 days from submission",
        forms: [
            {
                formNumber: "RPLI-89",
                formName: "RPLI Discharge Voucher",
                purpose: "Discharge RPLI policy on maturity",
                where: "Post office / GDS assists"
            }
        ],
        relatedCirculars: [
            {
                circularNo: "RPLI Bonus 2025-26",
                title: "RPLI Bonus Declaration 2024-25"
            }
        ],
        eligibilityRules: [
            {
                field: "allPremiumsPaid",
                label: "All premiums paid?",
                type: "checkbox",
                validation: (v)=>v ? {
                        valid: true,
                        message: "All premiums paid — eligible"
                    } : {
                        valid: false,
                        message: "All premiums must be paid"
                    }
            },
            {
                field: "maturityDate",
                label: "Maturity Date",
                type: "date",
                placeholder: "DD/MM/YYYY",
                validation: (v)=>{
                    if (!v) return {
                        valid: false,
                        message: "Please enter maturity date"
                    };
                    return new Date(v) <= new Date() ? {
                        valid: true,
                        message: "Policy matured — eligible"
                    } : {
                        valid: false,
                        message: "Not yet matured"
                    };
                }
            }
        ],
        notes: [
            "Maturity amount = SA + Accrued Bonus (RPLI bonus rates: WLA ₹80, EA ₹75, AEA ₹70 per 1000 SA)",
            "Tax-free under Section 10(10D)",
            "GDS provides doorstep assistance for document submission in rural areas"
        ]
    }
];
function getClaimsByProduct(productCode) {
    return claimProcedures.filter((c)=>c.productCode === productCode);
}
function getClaimTypes(productCode) {
    return getClaimsByProduct(productCode).map((c)=>({
            type: c.claimType,
            label: c.claimTypeLabel
        }));
}
function getClaimProcedure(productCode, claimType) {
    return claimProcedures.find((c)=>c.productCode === productCode && c.claimType === claimType);
}
const claimProductList = [
    {
        code: "SB",
        name: "Savings Account",
        icon: "🏦"
    },
    {
        code: "RD",
        name: "Recurring Deposit",
        icon: "📅"
    },
    {
        code: "TD",
        name: "Time Deposit",
        icon: "📆"
    },
    {
        code: "MIS",
        name: "Monthly Income Scheme",
        icon: "💰"
    },
    {
        code: "NSC",
        name: "National Savings Certificate",
        icon: "📜"
    },
    {
        code: "KVP",
        name: "Kisan Vikas Patra",
        icon: "🌾"
    },
    {
        code: "PLI",
        name: "Postal Life Insurance",
        icon: "🛡️"
    },
    {
        code: "RPLI",
        name: "Rural PLI",
        icon: "🛡️"
    }
];
const claimStats = {
    totalProcedures: claimProcedures.length,
    productsCovered: claimProductList.length,
    totalDocuments: claimProcedures.reduce((s, c)=>s + c.documents.length, 0),
    totalForms: claimProcedures.reduce((s, c)=>s + c.forms.length, 0),
    totalSteps: claimProcedures.reduce((s, c)=>s + c.process.length, 0)
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_data_7dcdc102._.js.map