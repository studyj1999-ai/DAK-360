/**
 * DAK 360 — Postal Knowledge Universe
 * Comprehensive data store covering all India Post knowledge domains
 * Independent project by Shankar Jadhav
 */

// ============================================================================
// USER ROLES
// ============================================================================

// Four roles that match what the app actually does: Aspirant (the Academy,
// exams, PYQs), Employee (counter rules, business tools), Customer (the
// citizen using postal services — tracking, rates, schemes, complaints) and
// Admin (office administration — orders, audit, system health). DAK AI
// tailors its answers to the selected role, and the home greeting shows it.
// Every workspace stays open to everyone — the role is a lens, not a lock.
export type UserRole = "ASPIRANT" | "EMPLOYEE" | "CUSTOMER" | "ADMIN";

export interface RoleProfile {
  id: UserRole;
  label: string;
  icon: string;
  tagline: string;
  description: string;
  capabilities: string[];
  primarySystems: string[];
  accentColor: string;
}

export const roleProfiles: RoleProfile[] = [
  {
    id: "ASPIRANT",
    label: "Aspirant",
    icon: "",
    tagline: "Exam Preparation",
    description: "Candidate preparing for postal departmental examinations including MTS, Postman/Mail Guard, PA/SA, IP, and ASP",
    capabilities: ["Take mock tests", "Browse PYQs", "Build study plans", "Use flashcards", "Track analytics"],
    primarySystems: ["exam-intelligence", "learning", "assistant", "analytics"],
    accentColor: "#dc2626",
  },
  {
    id: "EMPLOYEE",
    label: "Employee",
    icon: "",
    tagline: "Daily Operations",
    description: "Working postal staff requiring rule lookup, circular reference, SOP guidance, and product advisory",
    capabilities: ["Search rules", "View circulars", "Use calculators", "SOP guidance", "Knowledge search"],
    primarySystems: ["knowledge", "circulars", "products", "assistant"],
    accentColor: "#ea580c",
  },
  {
    id: "CUSTOMER",
    label: "Customer",
    icon: "",
    tagline: "Postal Services",
    description: "Member of the public using India Post services — tracking articles, checking postage, comparing savings schemes and getting complaints resolved",
    capabilities: ["Track articles", "Check postage rates", "Compare savings schemes", "Find post offices", "Escalate complaints"],
    primarySystems: ["tracking", "products", "calculators", "assistant"],
    accentColor: "#0891b2",
  },
  {
    id: "ADMIN",
    label: "Admin",
    icon: "",
    tagline: "Office Administration",
    description: "Postal office administrator running supervision, audit and establishment work — orders, circulars and system health at a glance",
    capabilities: ["Review official orders", "Search rules & acts", "Run diagnostics", "Monitor system health"],
    primarySystems: ["knowledge", "orders", "console", "assistant"],
    accentColor: "#7c3aed",
  },
];

// ============================================================================
// POSTAL MANUALS (Knowledge Universe)
// ============================================================================

export interface ManualSection {
  name: string;
  description: string;
}

export interface Manual {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  category: "PO Guide" | "Postal Manual" | "IT & Modernization" | "Rules & Acts" | "Savings Bank" | "PLI" | "Operations";
  volume?: string;
  sections: ManualSection[];
  relevance: string[];
  lastUpdated: string;
  sourceUrl?: string;
}

export const manuals: Manual[] = [
  {
    id: "po-guide-part-1",
    code: "PO_GUIDE_1",
    title: "PO Guide Part I",
    shortTitle: "PO Guide I",
    description: "Authoritative compendium of rules relating to the inland post — acceptance, routing, delivery, retention.",
    category: "PO Guide",
    sections: [
      { name: "Control & Supervision", description: "Authority, responsibilities, inspection of post offices" },
      { name: "General Regulations", description: "Definitions, hours of business, holidays, exceptions" },
      { name: "Letters & Postcards", description: "Classification, dimensions, postage rates" },
      { name: "Parcels", description: "Inland parcel rules, weight limits (max 20 kg), prohibited articles" },
      { name: "Registration", description: "Registered article procedures, compensation for loss (max ₹100 ordinary)" },
      { name: "Insurance", description: "Insured postal articles, max sum, claim procedures" },
      { name: "Value Payable Post (VP)", description: "VP articles, COD concept, remittance to sender" },
      { name: "Air Mail Surcharges", description: "Inland air surcharge rules" },
    ],
    relevance: ["MTS", "POSTMAN_MG", "PA", "SA", "IP", "ASP"],
    lastUpdated: "2023 edition",
  },
  {
    id: "po-guide-part-2",
    code: "PO_GUIDE_2",
    title: "PO Guide Part II",
    shortTitle: "PO Guide II",
    description: "Rules relating to the foreign post. International mail, customs, parcels, UPU regulations.",
    category: "PO Guide",
    sections: [
      { name: "Foreign Post Definitions", description: "Terminology specific to international mail" },
      { name: "Letter Post", description: "International letter post, aerogrammes, blind literature" },
      { name: "Parcel Post", description: "Foreign parcels, weight, dimensions, customs declaration" },
      { name: "Customs Control", description: "Customs examination, prohibited goods, duty assessment" },
      { name: "Insured Foreign Articles", description: "International insurance, indemnity, claims" },
      { name: "UPU & International Bodies", description: "Universal Postal Union membership, conventions" },
    ],
    relevance: ["PA", "SA", "IP", "ASP"],
    lastUpdated: "2023 edition",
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
      { name: "Definitions", description: "Standard terms used in postal operations" },
      { name: "Miscellaneous Rules", description: "General rules applicable across cadres" },
      { name: "Mails", description: "Mail handling, dispatch, transmission, delivery" },
      { name: "Investigation", description: "Inquiries, irregular mail, lost mail procedures" },
      { name: "Hours of Work", description: "Office hours, delivery hours, window hours" },
      { name: "Returns & Records", description: "Daily, monthly, annual returns" },
    ],
    relevance: ["MTS", "POSTMAN_MG", "PA", "SA", "IP", "ASP"],
    lastUpdated: "2018 reprint",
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
      { name: "Money Orders", description: "MO booking, transmission, payment, repayment" },
      { name: "Savings Bank (POSB)", description: "SB account opening, transactions, closures" },
      { name: "Cash Certificates", description: "National Savings Certificates handled at POs" },
      { name: "Mails Handling at BO/SO", description: "Bag opening/closing, dispatch, delivery" },
      { name: "Branch Office Rules", description: "GDS BPM duties, BO accounts" },
      { name: "Sub Office Working", description: "SPO/SO accounts, cash, stamps" },
      { name: "Head Office Working", description: "HO procedures, monitoring of SOs/BOs" },
    ],
    relevance: ["MTS", "POSTMAN_MG", "PA", "SA", "IP", "ASP"],
    lastUpdated: "2020 reprint",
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
      { name: "RMS Working", description: "Mail offices, sorting offices, transit sections" },
      { name: "Sorting", description: "Sorting schemes, sectional sorting, alphabets" },
      { name: "Transit Sections", description: "Transit mail offices on trains, working" },
      { name: "Mail Offices", description: "C/RMS, T/RMS, types of mail offices" },
      { name: "Mail Exchange", description: "Exchange with railways, airports, foreign" },
    ],
    relevance: ["PA", "SA", "IP", "ASP"],
    lastUpdated: "2017 reprint",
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
      { name: "Establishment Rules", description: "Recruitment, seniority, promotion, transfer" },
      { name: "Leave Rules", description: "EL, HPL, CL, maternity, paternity leave" },
      { name: "Conduct Rules", description: "CCS (Conduct) Rules 1964" },
      { name: "CCS (Pension) Rules", description: "Pension, gratuity, family pension (min 20 yrs for full)" },
      { name: "Departmental Proceedings", description: "Major and minor penalty proceedings" },
    ],
    relevance: ["IP", "ASP"],
    lastUpdated: "2022 reprint",
  },
  {
    id: "it-modernization-2",
    code: "IT_MOD_2",
    title: "IT Modernization Project 2.0",
    shortTitle: "IT Modernization 2.0",
    description: "Framework, operating procedures, and digital transformation initiatives — CSI, DARPAN, IPPB.",
    category: "IT & Modernization",
    sections: [
      { name: "Core System Integrator (CSI)", description: "Single integrated platform for counter operations" },
      { name: "DARPAN (Rural ICT)", description: "Digital Advancement of Rural Post Office for India" },
      { name: "India Post Payments Bank (IPPB)", description: "Payments bank operations, AePS, doorstep banking" },
      { name: "Track & Trace", description: "End-to-end mail tracking system" },
      { name: "e-Post Office", description: "Online postal services portal" },
      { name: "POS Devices", description: "Point of Sale device operations at counters" },
    ],
    relevance: ["MTS", "POSTMAN_MG", "PA", "SA", "IP", "ASP"],
    lastUpdated: "2024 ongoing",
  },
  {
    id: "fr-sr-rules",
    code: "FR_SR",
    title: "FR-SR (Fundamental & Supplementary Rules)",
    shortTitle: "FR-SR",
    description: "Foundational financial and administrative rules governing central government employees.",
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
  {
    id: "sb-manual",
    code: "SB_MANUAL",
    title: "Savings Bank Manual (POSB)",
    shortTitle: "SB Manual",
    description: "Comprehensive rules for Post Office Savings Bank operations and all small savings schemes.",
    category: "Savings Bank",
    sections: [
      { name: "SB Account", description: "Savings Bank account opening, interest (4% p.a.), transactions" },
      { name: "Recurring Deposit (RD)", description: "5-year RD, monthly deposit, 6.7% interest (Q3 FY27)" },
      { name: "Time Deposit (TD)", description: "1/2/3/5-year TD, 6.9-7.5% interest" },
      { name: "Monthly Income Scheme (MIS)", description: "5-year MIS, 7.4% interest, max ₹9 lakh" },
      { name: "Senior Citizen SCSS", description: "5-year SCSS, 8.2% interest, max ₹30 lakh, age 60+" },
      { name: "NSC", description: "5-year National Savings Certificate, 7.7% compounded semi-annually" },
      { name: "KVP", description: "Kisan Vikas Patra, 7.5% (doubles in 115 months)" },
      { name: "PPF", description: "15-year Public Provident Fund, 7.1%, tax-free" },
      { name: "Sukanya Samriddhi", description: "Girl child scheme, 8.2% (Q3 FY27), min ₹250 max ₹1.5L/yr" },
    ],
    relevance: ["MTS", "PA", "SA", "IP", "ASP"],
    lastUpdated: "Q3 FY27 rates",
  },
  {
    id: "pli-rules",
    code: "PLI_RULES",
    title: "PLI & RPLI Rules",
    shortTitle: "PLI Rules",
    description: "Postal Life Insurance (est. 1884) and Rural PLI — policies, premiums, claims, surrenders.",
    category: "PLI",
    sections: [
      { name: "PLI Policies", description: "Whole Life Assurance (WLA), Endowment Assurance (EA), Anticipated EA, Convertible TA, Children Policy" },
      { name: "RPLI Policies", description: "Rural PLI: WLA, EA, AEA for rural population" },
      { name: "Premium Calculation", description: "Age-based premium tables, bonus rates" },
      { name: "Claim Settlement", description: "Death claim, maturity claim, surrender procedures" },
      { name: "Bonus Rates", description: "Latest bonus declarations for PLI/RPLI policies" },
    ],
    relevance: ["PA", "SA", "IP", "ASP"],
    lastUpdated: "2024 bonus rates",
  },
  {
    id: "mail-ops-manual",
    code: "MAIL_OPS",
    title: "Mail Operations Manual",
    shortTitle: "Mail Ops",
    description: "Procedures for mail handling, sorting, dispatch, delivery, and exception management.",
    category: "Operations",
    sections: [
      { name: "Mail Classification", description: "1st class, 2nd class, registration, insurance categories" },
      { name: "Sorting Procedures", description: "Sectional sorting, alphabets, scheme updates" },
      { name: "Dispatch & Transmission", description: "Bag making, dispatch lists, transit" },
      { name: "Delivery Operations", description: "Beat system, delivery exceptions, accountables" },
      { name: "Exception Handling", description: "Lost mail, damaged mail, mis-sent articles" },
      { name: "MNOP Alignment", description: "Mail Network Optimization Project alignment" },
    ],
    relevance: ["POSTMAN_MG", "PA", "SA", "IP", "ASP"],
    lastUpdated: "2023 edition",
  },
  {
    id: "parcel-ops-manual",
    code: "PARCEL_OPS",
    title: "Parcel Operations & Logistics Post",
    shortTitle: "Parcel Ops",
    description: "Parcel booking, transmission, delivery; Logistics Post and Business Parcel operations.",
    category: "Operations",
    sections: [
      { name: "Parcel Booking", description: "Weight, dimensions, packaging, prohibited articles" },
      { name: "Speed Post Operations", description: "Express mail, tracking, delivery confirmation" },
      { name: "Business Parcel", description: "B2B parcel logistics, contracts, pricing" },
      { name: "Logistics Post", description: "3PL services, distribution, warehousing" },
      { name: "e-Commerce Integration", description: "Pickup, packaging, last-mile for e-commerce" },
      { name: "Dak Niryat Kendras", description: "Export facilitation, customs, DNK operations" },
    ],
    relevance: ["PA", "SA", "IP", "ASP"],
    lastUpdated: "2024 edition",
  },
];

// ============================================================================
// POSTAL RULES (Linked to manuals)
// ============================================================================

export interface Rule {
  id: string;
  ruleNumber: string;
  title: string;
  manualCode: string;
  content: string;
  summary: string;
  tags: string[];
  relatedRuleIds: string[];
}

export const rules: Rule[] = [
  {
    id: "rule-1",
    ruleNumber: "Rule 38",
    title: "Transfer of officials on own request",
    manualCode: "PM_VOL_VIII",
    content: "Transfer of officials from one circle/region to another on own request shall be considered subject to certain conditions: (1) The official must have completed minimum 5 years of regular service; (2) No disciplinary proceedings pending; (3) The transfer shall be at the official's own cost; (4) Seniority shall be fixed at the bottom in the new unit; (5) Pay protection as per FR 22-B applicable.",
    summary: "Own-request transfers require 5 years service, clean record, and reset seniority.",
    tags: ["transfer", "establishment", "seniority"],
    relatedRuleIds: ["rule-2"],
  },
  {
    id: "rule-2",
    ruleNumber: "FR 22-B",
    title: "Pay protection on transfer",
    manualCode: "FR_SR",
    content: "When a government servant is transferred to a lower post on own request, pay shall be fixed at the minimum of the lower post. If transferred to same post in different cadre, pay protection is given for 2 years. After 2 years, pay is refixed at the lower stage if needed.",
    summary: "Pay protection on transfer: 2 years for same-level, none for lower post on own request.",
    tags: ["pay", "transfer", "fixation"],
    relatedRuleIds: ["rule-1"],
  },
  {
    id: "rule-3",
    ruleNumber: "PO Guide I §127",
    title: "Registration of articles — procedure",
    manualCode: "PO_GUIDE_1",
    content: "Any letter, parcel, or other article intended for transmission by post may be registered at any post office providing registration service. The fee chargeable for the registration of a Speed Post Document or Speed Post Parcel item is ₹5 in addition to the postage (GST extra, per the current Domestic Tariff table). A receipt bearing the registration number is issued to the sender. Registered articles are entered in the Registered Article Register (RPR) and dispatched in sealed registered bags.",
    summary: "Speed Post registration ₹5 (GST extra); receipt issued; entered in RPR; dispatched in sealed bags.",
    tags: ["registration", "mail", "procedure"],
    relatedRuleIds: ["rule-4"],
  },
  {
    id: "rule-4",
    ruleNumber: "PO Guide I §195",
    title: "Compensation for loss of registered article",
    manualCode: "PO_GUIDE_1",
    content: "Compensation for loss of ordinary registered article is limited to ₹100 plus refund of registration fee. For insured articles, compensation up to the insured value. Claim must be filed within 1 year of posting with original receipt and proof of value. Indemnity bond on stamp paper required for claims exceeding ₹500.",
    summary: "Loss compensation: ₹100 (ordinary registered); insured value (insured); claim within 1 year.",
    tags: ["compensation", "registration", "claim"],
    relatedRuleIds: ["rule-3"],
  },
  {
    id: "rule-5",
    ruleNumber: "PO Guide I §168",
    title: "Maximum weight of inland parcel",
    manualCode: "PO_GUIDE_1",
    content: "The maximum weight of an inland parcel is 35 kg. Post Office Regulations, 2024 fix the ceiling at 35 kilograms — gross weight or volumetric weight as defined, whichever is more — for both India Post Parcel (Retail) and (Contractual). The length shall not exceed 1.5 metres and the length and girth combined shall not exceed 3 metres.",
    summary: "Inland parcel max weight: 35 kg (gross or volumetric, whichever is more).",
    tags: ["parcel", "weight", "limit"],
    relatedRuleIds: [],
  },
  {
    id: "rule-6",
    ruleNumber: "CCS Pension Rule 49",
    title: "Minimum qualifying service for full pension",
    manualCode: "PM_VOL_VIII",
    content: "As per the revised CCS (Pension) Rules, 1972 (amended post-6th CPC), the minimum qualifying service for full pension is 20 years. Officials with less than 20 years but more than 10 years qualify for proportionate pension. Pension amount is 50% of last pay (or average of last 10 months' pay, whichever is higher) for 20+ years service.",
    summary: "Full pension requires 20 years service; proportionate for 10-20 years; 50% of last pay.",
    tags: ["pension", "retirement", "service"],
    relatedRuleIds: [],
  },
  {
    id: "rule-7",
    ruleNumber: "CCS Conduct Rule 5",
    title: "Taking part in politics and elections",
    manualCode: "PM_VOL_VIII",
    content: "No government servant shall be member of or be otherwise associated with any political party or any organisation which takes part in politics, nor shall take part in, subscribe in aid of, or assist in any manner, any political movement or activity. Restrictions also apply to voting in certain elections and to public demonstrations.",
    summary: "Government servants cannot join political parties or participate in political activities.",
    tags: ["conduct", "politics", "restriction"],
    relatedRuleIds: [],
  },
  {
    id: "rule-8",
    ruleNumber: "SB Rule 7",
    title: "Interest on Savings Bank account",
    manualCode: "SB_MANUAL",
    content: "Interest on Post Office Savings Bank account is calculated at 4% per annum, credited annually. Interest is computed on the minimum balance between 10th and last day of each month. Accounts can be opened with ₹500 minimum; cheque book facility available; no TDS deduction on SB interest.",
    summary: "POSB interest: 4% p.a., annual credit, calculated on min balance 10th-31st.",
    tags: ["savings bank", "interest", "scheme"],
    relatedRuleIds: [],
  },
  {
    id: "rule-9",
    ruleNumber: "MIS Rule 4",
    title: "Monthly Income Scheme — maturity & payout",
    manualCode: "SB_MANUAL",
    content: "MIS has 5-year tenure. Interest (currently 7.4% p.a.) is paid monthly into the linked SB account. Maximum investment: ₹9 lakh (single) / ₹15 lakh (joint). On maturity, principal is returned. Premature closure allowed after 1 year with 2% deduction (1-3 years) or 1% deduction (3-5 years).",
    summary: "MIS: 5-year, 7.4% monthly interest, max ₹9L single, premature closure penalty 1-2%.",
    tags: ["MIS", "scheme", "interest"],
    relatedRuleIds: [],
  },
  {
    id: "rule-10",
    ruleNumber: "RD Rule 7",
    title: "Recurring Deposit — maturity & penalty",
    manualCode: "SB_MANUAL",
    content: "RD has 5-year tenure with monthly deposits. Interest rate 6.7% p.a. (Q3 FY27), compounded quarterly. Min deposit ₹100/month, multiples of ₹10. Default fee ₹1 per ₹100 per month. After 3 defaults, account becomes discontinued; can be revived within 2 months. Loan up to 50% available after 1 year.",
    summary: "RD: 5-year, 6.7% Q3 FY27, ₹100/mo min, ₹1 default fee, 50% loan after 1 year.",
    tags: ["RD", "scheme", "deposit"],
    relatedRuleIds: [],
  },
];

// ============================================================================
// CIRCULARS & NOTIFICATIONS (Circular Intelligence)
// ============================================================================

export interface Circular {
  id: string;
  circularNo: string;
  title: string;
  issueDate: string;
  subject: string;
  category: "SB Order" | "PLI" | "Establishment" | "IT" | "Mail Operations" | "Parcel" | "Recruitment" | "Training";
  circle: string | null;
  content: string;
  summary: string;
  impactAnalysis: {
    affectedRules: string[];
    affectedManuals: string[];
    keyChanges: string[];
    actionRequired: string[];
  };
  relatedRuleIds: string[];
  uploadedBy: string;
}

export const circulars: Circular[] = [
  {
    id: "cir-7",
    circularNo: "OM 25-09/2026-LI",
    title: "Pan-India rollout of IMS — Insurance Management Solution, effective 25 November 2026",
    issueDate: "2026-11-23",
    subject: "PAN-INDIA ROLLOUT OF IMS — end-to-end platform for PLI/RPLI business and policy servicing",
    category: "PLI",
    circle: null,
    content:
      "The Directorate of Postal Life Insurance has announced the Pan-India rollout of IMS (Insurance Management Solution), effective 25 November 2026. IMS is an end-to-end system-based platform for administration and processing of Postal Life Insurance (PLI) and Rural Postal Life Insurance (RPLI) business and policy servicing. Following a successful proof of concept at 6 CPCs, rollout is extended Pan-India — all Central Processing Centres (CPCs), Post Offices and other authorised channels shall undertake PLI/RPLI processes through IMS. The IMS Agent Portal covers Aadhaar-based eKYC/non-eKYC onboarding, quote generation, proposal processing, premium collection and submission to CPC, straight-through processing (STP) of eligible non-medical policies, lead management, tour planning, agent diary, policy details, commission and incentive tracking, and performance analytics with MIS reports. The IMS Customer Portal offers secure registration and login, Aadhaar/DigiLocker-based eKYC, quote generation, online policy purchase, premium payment, proposal and policy tracking, loan repayment, financial and non-financial service requests, downloads of policy bonds and tax certificates, and customer support with grievance redressal. Important operational instructions: (1) the existing POLI Rules, 2011, amendments, SOPs and competent-authority instructions continue to govern PLI/RPLI operations; (2) follow the IMS User Guides for CPC, Counter, Administration, Agent Portal and Customer Portal; (3) access IMS only through authorised User ID and assigned role; (4) never share User ID, password or OTP — maintain strict confidentiality; (5) approvals must remain within assigned financial and functional limits; (6) review role mapping whenever posting, designation, delegation or functional responsibility changes; (7) verify, account for and reconcile all financial/accounting transactions, promptly report failed, unmatched, duplicate or exceptional transactions through the APIT Incident Management System, and report discrepancies between migrated IMS data and legacy records to CEPT for correction; (8) where inconsistency arises, statutory provisions, rules and specific competent-authority orders prevail. Heads of Circles are requested to disseminate these instructions and ensure strict compliance for successful IMS implementation.",
    summary:
      "IMS goes Pan-India from 25 Nov 2026 — all PLI/RPLI processing moves to the Insurance Management Solution. Agent Portal gains eKYC onboarding, STP proposals and commission tracking; Customer Portal gains online purchase, premium payment and grievance redressal. POLI Rules 2011 continue to govern; incidents go through APIT, data discrepancies to CEPT.",
    impactAnalysis: {
      affectedRules: ["POLI Rules 2011"],
      affectedManuals: ["PLI_RULES"],
      keyChanges: [
        "IMS becomes the single end-to-end platform for PLI/RPLI business and policy servicing Pan-India",
        "Agent Portal: eKYC onboarding, quote generation, STP of eligible non-medical policies, lead management, commission and incentive tracking",
        "Customer Portal: online policy purchase, premium payment, loan repayment, policy-bond and tax-certificate downloads, grievance redressal",
        "All CPCs, Post Offices and authorised channels must process PLI/RPLI through IMS",
        "Exceptional transactions reported via the APIT Incident Management System; migrated-data discrepancies to CEPT",
      ],
      actionRequired: [
        "Switch all PLI/RPLI processing to IMS from 25 November 2026",
        "Work only from the IMS User Guides (CPC, Counter, Administration, Agent Portal, Customer Portal)",
        "Use only the authorised User ID and assigned role — never share credentials or OTPs",
        "Keep approvals within assigned financial and functional limits; review role mapping on every posting, designation or delegation change",
        "Verify, account for and reconcile every financial transaction; report failed, unmatched or duplicate transactions through APIT promptly",
        "Heads of Circles to disseminate the instructions and ensure strict compliance",
      ],
    },
    relatedRuleIds: [],
    uploadedBy: "DIRECTORATE OF POSTAL LIFE INSURANCE",
  },
  {
    id: "cir-8",
    circularNo: "PostGPT",
    title: "PostGPT — the Department's AI-powered knowledge assistant for employees",
    issueDate: "November 2026",
    subject: "Reliable answers on postal rules, SOPs, manuals and service matters — with document references",
    category: "IT",
    circle: null,
    content:
      "India Post has introduced PostGPT, an AI-powered knowledge assistant for India Post employees only, available at https://app.indiapost.gov.in/postgpt/home. PostGPT gives reliable answers on postal rules, SOPs, manuals and service matters — with document references, so every answer can be traced to its source (Postal Manual, SOP documents, Office Orders, Rule Books). Key features: Ask a Question (type like you ask a colleague); Ask by Voice (speak and review before sending); Sample Questions (try examples to see answers); New Chat (a fresh chat for each topic); Past Chats (auto-saved, grouped by day, searchable with Ctrl+K); References (preview or download the source documents); Rate Answer (give feedback and say what was wrong); Copy/Print (copy or save as PDF with references); Add Note (keep a note for your file); Get Fresh Answer (try again for the latest result); Edit Question (modify to get a new answer); and Stop Generation (stop anytime or press Esc). Benefits: accurate and reliable, saves time, cites sources, builds confidence. For employees, by employees — secure and trusted.",
    summary:
      "PostGPT is live for India Post employees: AI answers on rules, SOPs, manuals and service matters with cited document references. Voice input, past-chats search (Ctrl+K), Save-as-PDF with references. Open it at app.indiapost.gov.in/postgpt/home.",
    impactAnalysis: {
      affectedRules: [],
      affectedManuals: [],
      keyChanges: [
        "AI assistant covering postal rules, SOPs, manuals and service matters — employees only",
        "Every answer carries document references that can be previewed or downloaded",
        "Voice questions, past chats grouped by day with Ctrl+K search, Save-as-PDF with references",
        "Answer rating and feedback built into every reply",
      ],
      actionRequired: [
        "Open PostGPT via the official link (app.indiapost.gov.in/postgpt/home) and try the sample questions",
        "Rate answers and flag what was wrong — feedback improves the assistant",
        "Verify the cited source document before acting on an answer",
        "Remember: PostGPT is for India Post employees only",
      ],
    },
    relatedRuleIds: [],
    uploadedBy: "INDIA POST",
  },
  {
    id: "cir-1",
    circularNo: "SB Order 09/2026",
    title: "Revision of interest rates for Small Savings Schemes for Q1 FY27",
    issueDate: "2026-03-31",
    subject: "Interest rates for Small Savings Schemes — Q1 FY27 (1 April to 30 June 2026)",
    category: "SB Order",
    circle: null,
    content: "Government of India has retained the interest rates for small savings schemes for the first quarter of FY 2026-27. The rates effective from 1st April 2026 to 30th June 2026 are: SB 4.0%, RD 6.7% (5yr), TD 6.9-7.5%, MIS 7.4%, SCSS 8.2%, NSC 7.7%, KVP 7.5%, PPF 7.1%, SSY 8.2%. All post offices to update CBS and CSI systems by 31st March 2026 EOD.",
    summary: "Q1 FY27 small savings interest rates announced. All schemes retain the Q4 FY26 levels — RD 6.7%, MIS 7.4%, SSY 8.2%.",
    impactAnalysis: {
      affectedRules: ["SB Rule 7", "MIS Rule 4", "RD Rule 7"],
      affectedManuals: ["SB_MANUAL"],
      keyChanges: [
        "SSY interest maintained at 8.2%",
        "Other scheme rates maintained at Q1 FY27 levels",
        "CBS system update required by 31 March 2026",
      ],
      actionRequired: [
        "Update CSI/CBS with new rates by 31 March EOD",
        "Display revised rates at all post office counters",
        "Inform all SB counter officials",
        "Verify MIS monthly interest payout calculations",
      ],
    },
    relatedRuleIds: ["rule-8", "rule-9", "rule-10"],
    uploadedBy: "DIRECTORATE",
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
      affectedRules: ["CCS Pension Rule 49"],
      affectedManuals: ["PM_VOL_VIII", "FR_SR"],
      keyChanges: [
        "NPS Lite enrollment mandatory for new GDS",
        "Department contribution ₹1000/month",
        "Voluntary migration window: 6 months for existing GDS",
      ],
      actionRequired: [
        "Update GDS engagement letters template",
        "Inform all BPMs and Divisional Offices",
        "Coordinate with PFRDA for enrollment kits",
        "Training for SPOs on NPS Lite procedures",
      ],
    },
    relatedRuleIds: ["rule-6"],
    uploadedBy: "DIRECTORATE",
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
      affectedManuals: ["IT_MOD_2"],
      keyChanges: [
        "Biometric authentication on DARPAN devices",
        "4G connectivity replacing 2G/3G",
        "Offline-first transaction support",
        "Integrated IPPB banking application",
      ],
      actionRequired: [
        "Identify 50,000 BOs for Phase 4 (by 25 April)",
        "Train 50,000 BPMs on new device (CEPT modules)",
        "Schedule device distribution via SPOs",
        "Set up grievance redressal for device issues",
      ],
    },
    relatedRuleIds: [],
    uploadedBy: "IT DIRECTORATE",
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
      affectedRules: ["PO Guide I §127"],
      affectedManuals: ["MAIL_OPS", "PM_VOL_VII"],
      keyChanges: [
        "15 new Speed Post overnight corridors",
        "24-hour delivery target (down from 36-48h)",
        "Sorting scheme updates required",
      ],
      actionRequired: [
        "RMS to update sorting schemes by 25 March",
        "Train mail sorters on new routing",
        "Monitor delivery TAT for first 30 days",
        "Publish revised Speed Post delivery schedule",
      ],
    },
    relatedRuleIds: ["rule-3"],
    uploadedBy: "OPERATIONS DIRECTORATE",
  },
  {
    id: "cir-5",
    circularNo: "TN/PLI/05/2025",
    title: "PLI bonus rate revision — 2024-25 declaration",
    issueDate: "2025-02-28",
    subject: "Bonus rates for PLI policies maturing in 2025-26",
    category: "PLI",
    circle: "TN",
    content: "Tamil Nadu Circle declares PLI bonus rates for 2024-25: WLA ₹80 per ₹1000 SA, EA ₹75 per ₹1000 SA, AEA ₹70 per ₹1000 SA (each installment). RPLI: WLA ₹75, EA ₹70, AEA ₹65. Rates effective for policies in-force as on 31 March 2025. All CPMs to update their PLI calculation sheets accordingly.",
    summary: "TN PLI bonus 2024-25: WLA ₹80, EA ₹75, AEA ₹70 per ₹1000 SA. RPLI: ₹75, ₹70, ₹65.",
    impactAnalysis: {
      affectedRules: [],
      affectedManuals: ["PLI_RULES"],
      keyChanges: [
        "PLI bonus rates declared for 2024-25",
        "WLA: ₹80, EA: ₹75, AEA: ₹70 per ₹1000 SA",
        "RPLI: ₹75, ₹70, ₹65 respectively",
      ],
      actionRequired: [
        "Update PLI calculation tools",
        "Inform all PLI holders via SMS/email",
        "Train counter officials on new bonus rates",
        "Update maturity claim payout procedures",
      ],
    },
    relatedRuleIds: [],
    uploadedBy: "CPMG TN",
  },
  {
    id: "cir-6",
    circularNo: "RE/1-12/2026",
    title: "LDCE for promotion to PA (CO/RO), PA (PO) & SA (RMS) — vacancy year 2026",
    issueDate: "2026-05-11",
    subject: "Limited Departmental Competitive Examination (LDCE) PASA 2026 notification",
    category: "Recruitment",
    circle: "KA",
    content:
      "Office of the Chief Postmaster General, Karnataka Circle, Bengaluru issued Notification No. R&E/1-12/2026 dated 11-05-2026 for the Limited Departmental Competitive Examination (LDCE) for promotion to the cadre of Postal Assistant (Circle Office and Regional Offices), Postal Assistant (Post Office) and Sorting Assistant (Railway Mail Service) from eligible officials for the vacancy year 2026 (01-01-2026 to 31-12-2026). Examination to be held on 21-06-2026 (SUNDAY). Last date for receipt of applications at Divisional Office: 29-05-2026. Exam centres: Bengaluru (HQ), NK Region, and Mangaluru (SK Region). Eligibility: Postman / Mail Guard / MTS / GDS with requisite service as per Category (A) or (B). The examination pattern & syllabus are per Directorate letter No. 17-08/2018-SPB-I dated 10-05-2019 (Annexure C) read with subsequent clarifications. Note (i): Local language test (Paper II) has been removed vide Directorate letter No. 17-08/2018-SPN-I dated 29-05-2024. Note (ii): Data Entry Skill Test (DEST) to be conducted subsequently per Directorate letter No. 17-08/2018-SPN-I dated 19-12-2022. The same notification framework (Annexures A & B) governs the MTS and Postman/Mail Guard examinations — both share the same Paper I structure (Postal Manual Volume V + General Awareness + Basic Arithmetic), confirming that Postman and Mail Guard are recruited through a single combined examination with cadre allotment on marks-cum-preference basis.",
    summary:
      "Karnataka Circle LDCE PASA 2026 — exam on 21 June 2026. Applications close 29 May 2026. Eligibility: Postman/Mail Guard/MTS/GDS. Confirms combined Postman+Mail Guard exam (Annexure B) and shared Paper I structure with MTS (Annexure A).",
    impactAnalysis: {
      affectedRules: ["Rule 38"],
      affectedManuals: ["PM_VOL_V", "PM_VOL_VII", "PO_GUIDE_1"],
      keyChanges: [
        "LDCE PASA 2026 schedule announced (exam 21-06-2026)",
        "Confirms Postman & Mail Guard as combined examination (Annexure B)",
        "Confirms MTS Paper I shares same structure as Postman/Mail Guard Paper I (Annexure A)",
        "Local language Paper II removed vide 29-05-2024 Directorate letter",
        "DEST (Paper III) to be conducted separately",
        "Eligibility: Category (A) departmental + Category (B) GDS-feeder, both with junior/senior Rule-38 provisions",
      ],
      actionRequired: [
        "Submit applications by 29-05-2026 at Divisional Office",
        "Verify eligibility under Category (A) or (B) per Para-3",
        "Indicate order of preference for Cadre (PA-CO/RO vs PA-PO vs SA-RMS) and Division/Unit at DEST stage",
        "Appear from allotted Regional Exam Centre only",
        "APS candidates to route applications through Divisions (not CO directly)",
      ],
    },
    relatedRuleIds: ["rule-1"],
    uploadedBy: "CPMG Karnataka",
  },
];

export interface Notification {
  id: string;
  title: string;
  body: string;
  category: "latest" | "recruitment" | "department_order" | "circle" | "archive";
  priority: "low" | "normal" | "high" | "critical";
  publishedAt: string;
  audience: "all" | "employees" | "aspirants";
  source?: string;
  circle?: string;
  url?: string;
}

/**
 * The bell's notification feed is the official Orders & Notices feed
 * from indiapost.gov.in (src/lib/officialOrders.ts) and nothing else —
 * no app-generated alerts. Only the Notification type remains here
 * (it is the app-wide shape).
 */


// ============================================================================
// SAVINGS SCHEMES & CALCULATOR CONFIG
// ============================================================================

export interface SchemeConfig {
  code: string;
  name: string;
  interestRate: number;
  compounding: "yearly" | "half-yearly" | "quarterly" | "monthly";
  minAmount: number;
  maxAmount: number;
  minTenureMonths: number;
  maxTenureMonths: number;
  taxBenefit: boolean;
  notes: string;
}

export const schemes: SchemeConfig[] = [
  { code: "SB", name: "Savings Bank", interestRate: 4.0, compounding: "yearly", minAmount: 500, maxAmount: 0, minTenureMonths: 0, maxTenureMonths: 0, taxBenefit: false, notes: "No max limit. Interest calculated on min balance 10th-31st." },
  { code: "RD", name: "Recurring Deposit", interestRate: 6.7, compounding: "quarterly", minAmount: 100, maxAmount: 0, minTenureMonths: 60, maxTenureMonths: 60, taxBenefit: false, notes: "5-year fixed. Monthly deposits. Default fee ₹1 per ₹100/month." },
  { code: "TD", name: "Time Deposit", interestRate: 7.5, compounding: "quarterly", minAmount: 1000, maxAmount: 0, minTenureMonths: 12, maxTenureMonths: 60, taxBenefit: true, notes: "1/2/3/5 yr options. 5-yr TD qualifies for 80C." },
  { code: "MIS", name: "Monthly Income Scheme", interestRate: 7.4, compounding: "monthly", minAmount: 1000, maxAmount: 900000, minTenureMonths: 60, maxTenureMonths: 60, taxBenefit: false, notes: "5-yr. Max ₹9L single / ₹15L joint. Monthly interest payout." },
  { code: "SCSS", name: "Senior Citizen Savings Scheme", interestRate: 8.2, compounding: "quarterly", minAmount: 1000, maxAmount: 3000000, minTenureMonths: 60, maxTenureMonths: 60, taxBenefit: true, notes: "Age 60+. Max ₹30 lakh. Quarterly interest payout. 80C eligible." },
  { code: "NSC", name: "National Savings Certificate", interestRate: 7.7, compounding: "half-yearly", minAmount: 1000, maxAmount: 0, minTenureMonths: 60, maxTenureMonths: 60, taxBenefit: true, notes: "5-yr. 80C eligible. Compounded semi-annually, payable on maturity." },
  { code: "KVP", name: "Kisan Vikas Patra", interestRate: 7.5, compounding: "yearly", minAmount: 1000, maxAmount: 0, minTenureMonths: 115, maxTenureMonths: 115, taxBenefit: false, notes: "Doubles in 115 months (9 years 7 months). No 80C." },
  { code: "PPF", name: "Public Provident Fund", interestRate: 7.1, compounding: "yearly", minAmount: 500, maxAmount: 150000, minTenureMonths: 180, maxTenureMonths: 180, taxBenefit: true, notes: "15-yr extendable in 5-yr blocks. 80C. Tax-free interest." },
  { code: "SSY", name: "Sukanya Samriddhi Yojana", interestRate: 8.2, compounding: "yearly", minAmount: 250, maxAmount: 150000, minTenureMonths: 252, maxTenureMonths: 252, taxBenefit: true, notes: "Girl child <10 yr. 21-yr tenure. Deposit for 15 yrs. 80C. Tax-free." },
  { code: "MSSC", name: "Mahila Samman Savings Certificate", interestRate: 7.5, compounding: "quarterly", minAmount: 1000, maxAmount: 200000, minTenureMonths: 24, maxTenureMonths: 24, taxBenefit: false, notes: "2-yr certificate (since 1 Apr 2023). Women depositors — a guardian can open for a minor girl. ₹2 lakh cap per financial year. Quarterly compounding." },
];

