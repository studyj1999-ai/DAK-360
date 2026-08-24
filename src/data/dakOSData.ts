/**
 * DAK 360 — Postal Knowledge Universe
 * Comprehensive data store covering all India Post knowledge domains
 * Independent project by Shankar Jadhav
 */

// ============================================================================
// USER ROLES
// ============================================================================

export type UserRole = "ASPIRANT" | "EMPLOYEE" | "TRAINER" | "ADMINISTRATOR" | "KNOWLEDGE_MANAGER" | "SUPER_ADMIN";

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
    id: "TRAINER",
    label: "Trainer",
    icon: "",
    tagline: "Content & Assessment",
    description: "Training academy staff managing exam content, assessments, and learner analytics",
    capabilities: ["Create mock tests", "View learning analytics", "Manage training content", "Track learner progress"],
    primarySystems: ["exam-intelligence", "learning", "analytics"],
    accentColor: "#d97706",
  },
  {
    id: "ADMINISTRATOR",
    label: "Administrator",
    icon: "",
    tagline: "System Governance",
    description: "Platform administrator overseeing users, content governance, audit logs, and analytics",
    capabilities: ["User management", "Content governance", "Audit logs", "Analytics oversight", "AI configuration"],
    primarySystems: ["admin", "analytics", "circulars", "knowledge"],
    accentColor: "#b91c1c",
  },
  {
    id: "KNOWLEDGE_MANAGER",
    label: "Knowledge Manager",
    icon: "",
    tagline: "Content Curation",
    description: "Curator responsible for manuals, circulars, and institutional knowledge graph maintenance",
    capabilities: ["Upload circulars", "Manage manuals", "Build knowledge graph", "Link related content"],
    primarySystems: ["circulars", "knowledge", "graph"],
    accentColor: "#7c2d12",
  },
];

// ============================================================================
// POSTAL CIRCLES (All India)
// ============================================================================

export interface PostalCircle {
  code: string;
  name: string;
  headquarters: string;
  states: string[];
  established: string;
}

export const postalCircles: PostalCircle[] = [
  { code: "TN", name: "Tamil Nadu", headquarters: "Chennai", states: ["Tamil Nadu", "Puducherry"], established: "1854" },
  { code: "KL", name: "Kerala", headquarters: "Thiruvananthapuram", states: ["Kerala", "Lakshadweep"], established: "1961" },
  { code: "KA", name: "Karnataka", headquarters: "Bengaluru", states: ["Karnataka"], established: "1961" },
  { code: "AP", name: "Andhra Pradesh", headquarters: "Vijayawada", states: ["Andhra Pradesh"], established: "2014" },
  { code: "TS", name: "Telangana", headquarters: "Hyderabad", states: ["Telangana"], established: "2014" },
  { code: "MH", name: "Maharashtra", headquarters: "Mumbai", states: ["Maharashtra", "Goa"], established: "1961" },
  { code: "PJ", name: "Punjab", headquarters: "Chandigarh", states: ["Punjab", "Chandigarh", "Haryana", "Himachal Pradesh"], established: "1961" },
  { code: "RJ", name: "Rajasthan", headquarters: "Jaipur", states: ["Rajasthan"], established: "1961" },
  { code: "UP", name: "Uttar Pradesh", headquarters: "Lucknow", states: ["Uttar Pradesh", "Uttarakhand"], established: "1961" },
  { code: "BR", name: "Bihar", headquarters: "Patna", states: ["Bihar", "Jharkhand"], established: "1961" },
  { code: "WB", name: "West Bengal", headquarters: "Kolkata", states: ["West Bengal", "Sikkim", "Andaman & Nicobar"], established: "1961" },
  { code: "NE", name: "North East", headquarters: "Shillong", states: ["Assam", "Meghalaya", "Manipur", "Mizoram", "Tripura", "Nagaland", "Arunachal Pradesh"], established: "1961" },
  { code: "DL", name: "Delhi", headquarters: "New Delhi", states: ["Delhi"], established: "1961" },
  { code: "GJ", name: "Gujarat", headquarters: "Ahmedabad", states: ["Gujarat", "Daman & Diu", "Dadra & Nagar Haveli"], established: "1961" },
  { code: "MP", name: "Madhya Pradesh", headquarters: "Bhopal", states: ["Madhya Pradesh", "Chhattisgarh"], established: "1961" },
  { code: "OD", name: "Odisha", headquarters: "Bhubaneswar", states: ["Odisha"], established: "1961" },
  { code: "JNK", name: "Jammu & Kashmir", headquarters: "Srinagar", states: ["J&K", "Ladakh"], established: "1961" },
  { code: "AS", name: "Assam", headquarters: "Guwahati", states: ["Assam"], established: "1961" },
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
      { name: "Recurring Deposit (RD)", description: "5-year RD, monthly deposit, 6.8% interest (Q1 FY27)" },
      { name: "Time Deposit (TD)", description: "1/2/3/5-year TD, 6.9-7.5% interest" },
      { name: "Monthly Income Scheme (MIS)", description: "5-year MIS, 7.4% interest, max ₹9 lakh" },
      { name: "Senior Citizen SCSS", description: "5-year SCSS, 8.2% interest, max ₹30 lakh, age 60+" },
      { name: "NSC", description: "5-year National Savings Certificate, 7.7% compounded semi-annually" },
      { name: "KVP", description: "Kisan Vikas Patra, 7.5% (doubles in 115 months)" },
      { name: "PPF", description: "15-year Public Provident Fund, 7.1%, tax-free" },
      { name: "Sukanya Samriddhi", description: "Girl child scheme, 8.3% (Q1 FY27), min ₹250 max ₹1.5L/yr" },
    ],
    relevance: ["MTS", "PA", "SA", "IP", "ASP"],
    lastUpdated: "Q1 FY27 rates",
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
    content: "Any letter, parcel, or other article intended for transmission by post may be registered at any post office providing registration service. The registration fee (currently ₹45 for first 500g) is payable in addition to postage. A receipt bearing the registration number is issued to the sender. Registered articles are entered in the Registered Article Register (RPR) and dispatched in sealed registered bags.",
    summary: "Registration fee ₹45; receipt issued; entered in RPR; dispatched in sealed bags.",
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
    content: "The maximum weight of an inland parcel that can be booked at any post office is 20 kg. Articles exceeding 20 kg but not exceeding 35 kg may be accepted with prior approval of the Head of the Circle, subject to availability of suitable transmission mode.",
    summary: "Inland parcel max weight: 20 kg (35 kg with special approval).",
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
    content: "RD has 5-year tenure with monthly deposits. Interest rate 6.8% p.a. (Q1 FY27), compounded quarterly. Min deposit ₹100/month, multiples of ₹10. Default fee ₹1 per ₹100 per month. After 3 defaults, account becomes discontinued; can be revived within 2 months. Loan up to 50% available after 1 year.",
    summary: "RD: 5-year, 6.8% Q1 FY27, ₹100/mo min, ₹1 default fee, 50% loan after 1 year.",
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
      affectedRules: ["SB Rule 7", "MIS Rule 4", "RD Rule 7"],
      affectedManuals: ["SB_MANUAL"],
      keyChanges: [
        "SSY interest increased from 8.2% to 8.3%",
        "Other scheme rates maintained at Q1 FY27 levels",
        "CBS system update required by 30 June 2025",
      ],
      actionRequired: [
        "Update CSI/CBS with new rates by 30 June EOD",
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
    content: "Tamil Nadu Circle declares PLI bonus rates for 2024-25: WLA ₹80 per ₹1000 SA, EA ₹75 per ₹1000 SA, AEA ₹70 per ₹1000 SA (each installment). RPLI: WLA ₹80, EA ₹75, AEA ₹70. Rates effective for policies in-force as on 31 March 2025. All CPMs to update their PLI calculation sheets accordingly.",
    summary: "TN PLI bonus 2024-25: WLA ₹85, EA ₹80, AEA ₹75 per ₹1000 SA. RPLI slightly lower.",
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

// ============================================================================
// EXAMS (Exam Intelligence Engine)
// ============================================================================

export interface Exam {
  id: string;
  code: string; // MTS, POSTMAN_MG (Postman + Mail Guard combined), PA, SA, IP, PS_GROUP_B, AAO, ASP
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
    negativeMarking: string;
  };
  syllabus: {
    paper: string;
    weightage: string;
    topics: { name: string; subtopics: string[]; weightagePercent: number }[];
  }[];
  salary: string;
  careerNext: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Highly Competitive";
  vacancies2026: string;
  topicWeightage: { topic: string; weightage: number; trend: "up" | "stable" | "down" }[];
}

export const exams: Exam[] = [
  {
    id: "exam-mts",
    code: "MTS",
    name: "MTS / GDS to MTS",
    fullName: "Multi-Tasking Staff (Direct & GDS to MTS)",
    shortName: "MTS",
    icon: "📦",
    color: "#dc2626",
    description:
      "First rung of regular departmental cadre. GDS to MTS is departmental (Annexure A); MTS direct recruitment also conducted. " +
      "Paper I follows the same structure as Postman/Mail Guard Paper I (Postal Manual Volume V + General Awareness + Basic Arithmetic) " +
      "but with fewer questions — 30 from PO Guide Part I, 10 from Postal Manual Volume V, 20 from General Awareness, and 10 from Basic Arithmetic. " +
      "Reference: LDCE PASA 2026 notification (No. R&E/1-12/2026 dated 11-05-2026) Annexure A.",
    eligibility:
      "GDS with 3+ years service (departmental, Annexure A); 10th pass for direct recruitment (age 18-25, relaxations per GoI policy).",
    examPattern: {
      papers: "Paper I (Competitive) + Paper II (Qualifying, Local Language)",
      questions: "Paper I: 70 MCQs · Paper II: subjective",
      duration: "Paper I: 60 min · Paper II: 60 min",
      maxMarks: "Paper I: 100 marks · Paper II: 50 marks",
      qualifying:
        "33% SC/ST, 35% OBC, 40% Others in each paper. Merit drawn on Paper I marks only.",
      negativeMarking: "None",
    },
    syllabus: [
      {
        paper: "Paper I — Competitive (60 min, 100 marks) — same structure as Postman/Mail Guard Paper I",
        weightage: "100 marks (merit-deciding)",
        topics: [
          {
            name: "Part A: PO Guide Part I (30 questions, 60 marks)",
            subtopics: [
              "Organization of the Department",
              "Types of Post Offices",
              "Business Hours",
              "Payment of postage, stamps and stationery",
              "General rules as to packing, sealing and posting, manner of affixing postage stamps",
              "Methods of address",
              "Post boxes and Post bags",
              "Duties of Letter Box peon",
              "Official postal articles",
              "Prohibited postal articles",
              "Products and Services: Mails, Banking & Remittances, Insurance, Stamps and Business",
            ],
            weightagePercent: 60,
          },
          {
            name: "Part A (cont.): Postal Manual Volume V (10 questions, 20 marks)",
            subtopics: [
              "Definitions",
              "Head, Sub and Branch Office procedures",
              "Mail Bag, Face and Facing, Beat, Camp",
              "Correspondence, Late letters and too late letters",
            ],
            weightagePercent: 20,
          },
          {
            name: "Part B: General Awareness / Knowledge (20 questions, 20 marks)",
            subtopics: [
              "Indian Geography",
              "Civics",
              "General knowledge",
              "Indian culture & freedom struggle",
              "Ethics and morale study",
            ],
            weightagePercent: 13,
          },
          {
            name: "Part C: Basic Arithmetic (10 questions, 20 marks)",
            subtopics: [
              "BODMAS (brackets, orders, division, multiplication, addition, subtraction)",
              "Percentage",
              "Profit and loss",
              "Simple interest",
              "Average",
              "Time and work",
              "Time and distance",
              "Unitary method",
            ],
            weightagePercent: 7,
          },
        ],
      },
      {
        paper: "Paper II — Qualifying (60 min, 50 marks) — Local Language",
        weightage: "50 marks (qualifying only)",
        topics: [
          {
            name: "Local Language Proficiency",
            subtopics: [
              "Translation of words from English to local language (15 MCQs, 1 mark each)",
              "Translation of words from local language to English (15 MCQs, 1 mark each)",
              "Letter writing in local language (40-50 words, 10 marks, 1 of 3 options)",
              "Paragraph / short essay in local language (40-50 words, 10 marks, 1 of 3 options)",
            ],
            weightagePercent: 100,
          },
        ],
      },
    ],
    salary: "₹19,900 - ₹63,200 (Level 1)",
    careerNext: "Postman / Mail Guard (combined exam) → PA-SA",
    difficulty: "Beginner",
    vacancies2026: "≈ 5,200+",
    topicWeightage: [
      { topic: "PO Guide I (Part A)", weightage: 60, trend: "stable" },
      { topic: "Postal Manual Vol V (Part A cont.)", weightage: 20, trend: "stable" },
      { topic: "General Awareness (Part B)", weightage: 13, trend: "stable" },
      { topic: "Basic Arithmetic (Part C)", weightage: 7, trend: "stable" },
    ],
  },
  {
    id: "exam-postman-mg",
    code: "POSTMAN_MG",
    name: "Postman / Mail Guard",
    fullName: "Postman & Mail Guard (Combined Examination)",
    shortName: "POSTMAN / MG",
    icon: "✉️",
    color: "#ea580c",
    description:
      "Combined recruitment examination for the posts of Postman and Mail Guard — both cadres share the same examination (Annexure B, DoP letter 17-08/2018-SPB-I dated 10-05-2019). " +
      "Candidates appear for one common exam; cadre allotment (Postman vs Mail Guard) is on marks-cum-preference basis as per vacancy. " +
      "Reference: LDCE PASA 2026 notification (No. R&E/1-12/2026 dated 11-05-2026, Karnataka Circle).",
    eligibility:
      "10th pass (Matriculation). Age 18-27 years (relaxations: SC/ST +5, OBC +3, PwBD +10). " +
      "Local language of the concerned circle mandatory. Physical fitness required for Mail Guard duties.",
    examPattern: {
      papers: "Paper I (Competitive) + Paper II (Qualifying) + Paper III (DEST, Qualifying)",
      questions: "Paper I: 75 MCQs · Paper II: subjective · Paper III: 1000 key depressions",
      duration: "Paper I: 90 min · Paper II: 60 min · Paper III: 15 min",
      maxMarks: "Paper I: 150 marks · Paper II: 50 marks · Paper III: 25 marks",
      qualifying:
        "33% SC/ST, 35% OBC, 40% Others in each paper. Merit drawn on Paper I marks only.",
      negativeMarking: "As per circle notification",
    },
    syllabus: [
      {
        paper: "Paper I — Competitive (90 min, 150 marks)",
        weightage: "150 marks (merit-deciding)",
        topics: [
          {
            name: "Part A: Postal Manual Volume V",
            subtopics: [
              "Organization of the Department",
              "Types of Post Offices",
              "Business Hours",
              "Payment of postage, stamps and stationery",
              "General rules as to packing, sealing and posting, manner of affixing postage stamps",
              "Methods of address",
              "Post boxes and Post bags",
              "Delivery of mails",
              "Refusal of articles",
              "Payment of e-Money Order",
              "Redirection",
              "Instructions regarding address change",
              "Articles addressed to deceased persons",
              "Liability to detention of certain mails",
              "Facilities provided by Postmen in rural areas",
              "Products and Services: Mails, Banking & Remittances, Insurance, Stamps and Business",
              "Official Postal Articles",
              "Definitions: Head, Sub and Branch Office, Mail Bag, Face and Facing, Beat, Camp",
              "Correspondence, Late letters and too late letters",
            ],
            weightagePercent: 67,
          },
          {
            name: "Part A (cont.): Head Postman & Mail Guard duties",
            subtopics: [
              "Head Postman duties",
              "Knowledge of Postal Business",
              "Supply of forms to be carried out",
              "Sale of stamps",
              "Postman's Book",
              "Address to be noted on Postal Articles",
              "Damaged articles to be noticed",
              "Book of receipts for intimations and notices",
              "Instructions for delivery",
              "Realization of postage before delivery",
              "Receipts of addresses for registered articles",
              "Delivery to illiterate addressees, pardanashin women, minors, lunatics",
              "Payment of e-Money Orders (incl. to minors and lunatics)",
              "Duties of Village Postman",
              "Postal Manual Vol VII: Stamps and Seals, Portfolio and contents, Stationery, Daily report, Mail Abstract, Exchange of Mails, Bags, Disposal of Mails addressed to a section or mail office, Closing of transit bags, Duties and responsibilities of Mail Guard/Agent, Final duties before quitting Van or office, 'A' and 'B' order",
            ],
            weightagePercent: 20,
          },
          {
            name: "Part B: General Awareness / Knowledge",
            subtopics: [
              "Indian Geography",
              "Civics",
              "General knowledge",
              "Indian culture & freedom struggle",
              "Ethics and morale study",
            ],
            weightagePercent: 7,
          },
          {
            name: "Part C: Basic Arithmetic",
            subtopics: [
              "BODMAS (brackets, orders, division, multiplication, addition, subtraction)",
              "Percentage",
              "Profit and loss",
              "Simple interest",
              "Average",
              "Time and work",
              "Time and distance",
              "Unitary method",
            ],
            weightagePercent: 4,
          },
          {
            name: "Reasoning & Analytical Ability (Non-Verbal)",
            subtopics: ["Series completion", "Analogy", "Classification", "Pattern recognition"],
            weightagePercent: 2,
          },
        ],
      },
      {
        paper: "Paper II — Qualifying (60 min, 50 marks)",
        weightage: "50 marks (qualifying only)",
        topics: [
          {
            name: "Local Language Proficiency",
            subtopics: [
              "Translation of words from English to local language (15 MCQs, 1 mark each)",
              "Translation of words from local language to English (15 MCQs, 1 mark each)",
              "Letter writing in local language (40-50 words, 10 marks, 1 of 3 options)",
              "Paragraph / short essay in local language (40-50 words, 10 marks, 1 of 3 options)",
            ],
            weightagePercent: 100,
          },
        ],
      },
      {
        paper: "Paper III — Data Entry Skill Test / DEST (15 min, 25 marks)",
        weightage: "25 marks (qualifying only)",
        topics: [
          {
            name: "DEST on Computer",
            subtopics: [
              "Skill test of data entry for 15 minutes on computer",
              "1000 key depressions (+5% tolerance)",
              "Conducted on same day as Paper I & II",
            ],
            weightagePercent: 100,
          },
        ],
      },
    ],
    salary: "₹21,700 - ₹69,100 (Level 3) — same for both Postman and Mail Guard",
    careerNext: "Postal Assistant / Sorting Assistant (via LDCE PASA — see Notification RE/1-12/2026)",
    difficulty: "Intermediate",
    vacancies2026: "≈ 12,500+ combined (Postman 11,000 + Mail Guard 1,500)",
    topicWeightage: [
      { topic: "Postal Manual Vol V (Part A)", weightage: 67, trend: "stable" },
      { topic: "Postal Manual Vol VII (Mail Guard)", weightage: 20, trend: "stable" },
      { topic: "General Awareness", weightage: 7, trend: "stable" },
      { topic: "Basic Arithmetic", weightage: 4, trend: "stable" },
      { topic: "Reasoning (Non-Verbal)", weightage: 2, trend: "stable" },
    ],
  },
  {
    id: "exam-pa",
    code: "PA",
    name: "Postal Assistant",
    fullName: "Postal Assistant Recruitment",
    shortName: "PA",
    icon: "📋",
    color: "#b91c1c",
    description: "PAs work at counters, accounts, and administration in post offices.",
    eligibility: "12th pass. Age 18-27. Local language + English mandatory.",
    examPattern: {
      papers: "Single CBT",
      questions: "100 MCQs",
      duration: "90 minutes",
      maxMarks: "100 marks",
      qualifying: "Merit list",
      negativeMarking: "0.25 per wrong answer",
    },
    syllabus: [
      {
        paper: "Single Paper",
        weightage: "100 marks",
        topics: [
          { name: "General Knowledge", subtopics: ["Polity", "Geography", "History", "Current Affairs"], weightagePercent: 25 },
          { name: "Mathematics", subtopics: ["Quantitative Aptitude", "Commercial Maths"], weightagePercent: 25 },
          { name: "English", subtopics: ["Grammar", "Vocabulary", "Comprehension"], weightagePercent: 25 },
          { name: "Reasoning", subtopics: ["Verbal", "Non-Verbal", "Logical"], weightagePercent: 25 },
        ],
      },
    ],
    salary: "₹25,500 - ₹81,100 (Level 4)",
    careerNext: "Inspector of Posts (IP)",
    difficulty: "Highly Competitive",
    vacancies2026: "≈ 1,500+",
    topicWeightage: [
      { topic: "General Knowledge", weightage: 25, trend: "stable" },
      { topic: "Mathematics", weightage: 25, trend: "stable" },
      { topic: "English", weightage: 25, trend: "up" },
      { topic: "Reasoning", weightage: 25, trend: "up" },
    ],
  },
  {
    id: "exam-sa",
    code: "SA",
    name: "Sorting Assistant",
    fullName: "Sorting Assistant Recruitment",
    shortName: "SA",
    icon: "📂",
    color: "#a01818",
    description: "SAs handle mail sorting in RMS/Mail Offices. Same paper as PA.",
    eligibility: "12th pass. Age 18-27.",
    examPattern: {
      papers: "Single CBT (same as PA)",
      questions: "100 MCQs",
      duration: "90 minutes",
      maxMarks: "100 marks",
      qualifying: "Merit list",
      negativeMarking: "0.25 per wrong answer",
    },
    syllabus: [
      {
        paper: "Single Paper",
        weightage: "100 marks",
        topics: [
          { name: "General Knowledge", subtopics: ["Polity", "Geography", "History"], weightagePercent: 25 },
          { name: "Mathematics", subtopics: ["Quant", "Commercial Maths"], weightagePercent: 25 },
          { name: "English", subtopics: ["Grammar", "Vocab", "Comprehension"], weightagePercent: 25 },
          { name: "Reasoning", subtopics: ["Verbal", "Non-Verbal", "Logical"], weightagePercent: 25 },
        ],
      },
    ],
    salary: "₹25,500 - ₹81,100 (Level 4)",
    careerNext: "Inspector of Posts (IP)",
    difficulty: "Highly Competitive",
    vacancies2026: "≈ 950+",
    topicWeightage: [
      { topic: "Reasoning", weightage: 25, trend: "up" },
      { topic: "Mathematics", weightage: 25, trend: "stable" },
      { topic: "English", weightage: 25, trend: "stable" },
      { topic: "GK", weightage: 25, trend: "stable" },
    ],
  },
  {
    id: "exam-ip",
    code: "IP",
    name: "Inspector of Posts",
    fullName: "Inspector of Posts (IP) Departmental Examination",
    shortName: "IP",
    icon: "🎖️",
    color: "#991b1b",
    description: "Group-B Gazetted officer supervising post offices in a subdivision.",
    eligibility: "PA/SA with 5+ years regular service. LSG/HSG eligible. Age <50.",
    examPattern: {
      papers: "Paper I + Paper II",
      questions: "Descriptive + Objective",
      duration: "3 hours each paper",
      maxMarks: "300 marks total",
      qualifying: "Circle-wise cut-off; merit-cum-seniority",
      negativeMarking: "Not applicable (descriptive)",
    },
    syllabus: [
      {
        paper: "Paper I: Postal Operations",
        weightage: "150 marks",
        topics: [
          { name: "PO Guide I & II", subtopics: ["Inland", "Foreign", "Registration", "Insurance", "VP", "Air Surcharge"], weightagePercent: 40 },
          { name: "Manual Vol V & VI", subtopics: ["General Regs", "HO/SO/BO Working", "MO", "POSB", "Cash & Stamps"], weightagePercent: 30 },
          { name: "Manual Vol VII", subtopics: ["RMS", "Sorting", "Transit", "Mail Offices"], weightagePercent: 15 },
          { name: "IT Modernization 2.0", subtopics: ["CSI", "DARPAN", "IPPB", "POS"], weightagePercent: 15 },
        ],
      },
      {
        paper: "Paper II: Administration & Finance",
        weightage: "150 marks",
        topics: [
          { name: "Manual Vol VIII", subtopics: ["Establishment", "Leave", "Conduct", "Pension", "Proceedings"], weightagePercent: 30 },
          { name: "Financial Procedure", subtopics: ["Budget", "Audit", "Cash Book", "Stock"], weightagePercent: 25 },
          { name: "PLI & RPLI", subtopics: ["Policies", "Premium", "Claims"], weightagePercent: 20 },
          { name: "Administration", subtopics: ["FR-SR", "Disciplinary", "RTI", "Vigilance"], weightagePercent: 25 },
        ],
      },
    ],
    salary: "₹44,900 - ₹1,42,400 (Level 7)",
    careerNext: "Assistant Superintendent of Posts (ASP)",
    difficulty: "Advanced",
    vacancies2026: "≈ 250+",
    topicWeightage: [
      { topic: "PO Guide I & II", weightage: 30, trend: "stable" },
      { topic: "Manual Vol V & VI", weightage: 22, trend: "up" },
      { topic: "Manual Vol VII", weightage: 11, trend: "stable" },
      { topic: "IT Modernization", weightage: 11, trend: "up" },
      { topic: "Manual Vol VIII", weightage: 13, trend: "stable" },
      { topic: "PLI & RPLI", weightage: 8, trend: "up" },
      { topic: "Administration & FR-SR", weightage: 5, trend: "stable" },
    ],
  },
  {
    id: "exam-ps-group-b",
    code: "PS_GROUP_B",
    name: "PS Group B",
    fullName: "Postal Service Group B (Section Officer Grade)",
    shortName: "PS Gr B",
    icon: "🏛️",
    color: "#7c2d12",
    description: "Group B Gazetted promotion grade — Section Officer level in Directorate/Circle offices.",
    eligibility: "IPs with 5+ years service OR General Line officials with required seniority.",
    examPattern: {
      papers: "Paper I + Paper II + Interview",
      questions: "Descriptive",
      duration: "3 hours each",
      maxMarks: "500 (400+100 interview)",
      qualifying: "Merit-cum-seniority",
      negativeMarking: "N/A",
    },
    syllabus: [
      {
        paper: "Paper I",
        weightage: "200 marks",
        topics: [
          { name: "Postal Operations Comprehensive", subtopics: ["All manuals", "MNOP", "Speed Post", "Logistics"], weightagePercent: 50 },
          { name: "IPPB & Financial Services", subtopics: ["IPPB", "POSB", "Small Savings"], weightagePercent: 30 },
          { name: "Digital India & e-Gov", subtopics: ["e-Post", "Track & Trace", "CSI 2.0"], weightagePercent: 20 },
        ],
      },
      {
        paper: "Paper II",
        weightage: "200 marks",
        topics: [
          { name: "Indian Postal Service Rules", subtopics: ["Recruitment", "Seniority", "Probation"], weightagePercent: 25 },
          { name: "Public Administration", subtopics: ["Reforms", "Citizen Charter", "CPGRAMS", "RTI"], weightagePercent: 25 },
          { name: "Financial Management", subtopics: ["Accounting", "Budget", "Audit"], weightagePercent: 25 },
          { name: "HR & Leadership", subtopics: ["APAR", "Training", "Disciplinary", "Vigilance"], weightagePercent: 25 },
        ],
      },
    ],
    salary: "₹47,600 - ₹1,51,100 (Level 8)",
    careerNext: "Senior PS Group B / ASP",
    difficulty: "Highly Competitive",
    vacancies2026: "≈ 120+",
    topicWeightage: [
      { topic: "Postal Operations", weightage: 40, trend: "stable" },
      { topic: "IPPB & Finance", weightage: 24, trend: "up" },
      { topic: "Administration", weightage: 20, trend: "stable" },
      { topic: "Financial Mgmt", weightage: 16, trend: "stable" },
    ],
  },
  {
    id: "exam-aao",
    code: "AAO",
    name: "AAO (Postal)",
    fullName: "Assistant Audit Officer (Postal Accounts)",
    shortName: "AAO",
    icon: "🧮",
    color: "#831818",
    description: "Assistant Audit Officer in Postal Accounts Offices — accounting & audit specialization.",
    eligibility: "Graduate. PA/SA with 5+ years service for departmental. Age <30 (direct).",
    examPattern: {
      papers: "Paper I + Paper II",
      questions: "Objective + Descriptive",
      duration: "2 hours each",
      maxMarks: "400 marks",
      qualifying: "Departmental + Direct merit",
      negativeMarking: "0.25 per wrong answer (objective)",
    },
    syllabus: [
      {
        paper: "Paper I: Accounts",
        weightage: "200 marks",
        topics: [
          { name: "Government Accounting", subtopics: ["CGA Rules", "Receipts & Payments", "Classification"], weightagePercent: 40 },
          { name: "Postal Accounts", subtopics: ["POSB Accounts", "Cash Book", "Monthly Accounts"], weightagePercent: 35 },
          { name: "Audit Procedures", subtopics: ["Internal Audit", "Statutory Audit", "Inspection"], weightagePercent: 25 },
        ],
      },
      {
        paper: "Paper II: Finance & IT",
        weightage: "200 marks",
        topics: [
          { name: "Financial Rules", subtopics: ["GFR 2017", "DFPR", "Delegation"], weightagePercent: 40 },
          { name: "Budget & Appropriation", subtopics: ["Budget Formulation", "Appropriation Accounts"], weightagePercent: 30 },
          { name: "CBS & IT Systems", subtopics: ["CBS Procedures", "Reconciliation"], weightagePercent: 30 },
        ],
      },
    ],
    salary: "₹47,600 - ₹1,51,100 (Level 8)",
    careerNext: "AO / Sr. AAO",
    difficulty: "Advanced",
    vacancies2026: "≈ 80+",
    topicWeightage: [
      { topic: "Government Accounting", weightage: 25, trend: "stable" },
      { topic: "Postal Accounts", weightage: 22, trend: "up" },
      { topic: "Audit Procedures", weightage: 15, trend: "stable" },
      { topic: "GFR & DFPR", weightage: 20, trend: "up" },
      { topic: "Budget & Appropriation", weightage: 10, trend: "stable" },
      { topic: "CBS & IT", weightage: 8, trend: "up" },
    ],
  },
  {
    id: "exam-asp",
    code: "ASP",
    name: "ASP",
    fullName: "Assistant Superintendent of Posts Limited Departmental",
    shortName: "ASP",
    icon: "🏅",
    color: "#6b1111",
    description: "Group-A (JTS) Gazetted — heads subdivisions, supervises IPs, reports to SP.",
    eligibility: "IP with 3-5 years service OR PS Group B. Clean CRs 5 years. Age <56.",
    examPattern: {
      papers: "Paper I + Paper II + Interview",
      questions: "Descriptive (Essay, Precis, Drafting)",
      duration: "3 hours per paper",
      maxMarks: "500 (400+100 interview)",
      qualifying: "Merit-cum-seniority",
      negativeMarking: "N/A",
    },
    syllabus: [
      {
        paper: "Paper I: Postal System & Modernization",
        weightage: "200 marks",
        topics: [
          { name: "All Manuals Comprehensive", subtopics: ["PO Guide", "V-VIII", "MNOP", "Speed Post", "Logistics"], weightagePercent: 40 },
          { name: "DNK & e-Commerce", subtopics: ["Dak Niryat", "Customs", "3PL"], weightagePercent: 15 },
          { name: "IPPB & Finance", subtopics: ["IPPB", "AePS", "DBT", "POSB", "SSY"], weightagePercent: 25 },
          { name: "Digital India", subtopics: ["e-Post", "e-Post Office", "Track & Trace", "CSI 2.0"], weightagePercent: 20 },
        ],
      },
      {
        paper: "Paper II: Admin, Finance & HR",
        weightage: "200 marks",
        topics: [
          { name: "Indian Postal Service Rules", subtopics: ["Recruitment", "Seniority", "Probation", "Transfer"], weightagePercent: 25 },
          { name: "Public Administration", subtopics: ["Reforms", "Charter", "CPGRAMS", "RTI"], weightagePercent: 25 },
          { name: "Financial Management", subtopics: ["Accounting", "Budget", "Audit"], weightagePercent: 25 },
          { name: "HR & Leadership", subtopics: ["APAR", "Training", "Discipline", "Vigilance"], weightagePercent: 25 },
        ],
      },
    ],
    salary: "₹56,100 - ₹1,77,500 (Level 10)",
    careerNext: "Superintendent of Posts (SP)",
    difficulty: "Highly Competitive",
    vacancies2026: "≈ 90-140",
    topicWeightage: [
      { topic: "Postal Operations", weightage: 32, trend: "stable" },
      { topic: "IPPB & Finance", weightage: 20, trend: "up" },
      { topic: "Digital Initiatives", weightage: 16, trend: "up" },
      { topic: "Public Administration", weightage: 20, trend: "stable" },
      { topic: "HR & Leadership", weightage: 12, trend: "stable" },
    ],
  },
];

// ============================================================================
// QUESTION BANK (Enterprise-grade schema)
// ============================================================================

export interface Question {
  id: string; // DAK-Q-2025-0001
  question: string;
  questionType: "mcq" | "true_false" | "fill_blank" | "descriptive";
  options: string[];
  correctAnswer: number; // index, -1 for descriptive
  correctText?: string;
  explanation: string;
  referenceSource: string;
  sourceRuleId?: string;
  sourceManualCode?: string;
  sourceCircularId?: string; // NEW: link to circular that introduced/updated this question's topic
  sourceCircularNo?: string; // NEW: human-readable circular number (e.g., "RE/1-12/2026")
  subject: string;
  topic: string;
  examCodes: string[];
  circle: string | null;
  year: number | null;
  difficulty: "easy" | "medium" | "hard";
  tags: string[];
  language: "en" | "hi" | "ta" | "te" | "kn" | "ml" | "mr" | "bn" | "gu";
  // ─── Question Intelligence (AI-computed, 0-100) ───
  frequencyScore: number; // how often asked in past exams
  importanceScore: number; // strategic importance for exam success
  examProbability: number; // AI-predicted probability of appearing in next exam
  difficultyScore: number; // NEW: numeric difficulty 0-100 (vs categorical `difficulty`)
  lastScoredAt?: string; // NEW: ISO date when AI last computed scores
  scoringModel?: string; // NEW: which AI model produced current scores
  scoringVersion?: number; // NEW: schema version of scoring
  // ─── End Question Intelligence ───
  similarQuestionIds: string[];
}

export const questions: Question[] = [
  {
    id: "DAK-Q-2025-0001",
    question: "Under PO Guide Part I, the maximum weight of an inland parcel that can be booked at a post office is:",
    questionType: "mcq",
    options: ["10 kg", "20 kg", "30 kg", "35 kg"],
    correctAnswer: 1,
    explanation: "As per PO Guide Part I §168, the maximum weight of an inland parcel is 20 kg. Up to 35 kg may be accepted with prior approval for special items.",
    referenceSource: "PO Guide I §168",
    sourceRuleId: "rule-5",
    sourceManualCode: "PO_GUIDE_1",
    subject: "Postal Knowledge",
    topic: "Parcels",
    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA", "IP"],
    circle: null,
    year: 2024,
    difficulty: "medium",
    tags: ["parcel", "weight", "PO Guide"],
    language: "en",
    frequencyScore: 85,
    importanceScore: 90,
    examProbability: 78,
    difficultyScore: 60,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: ["DAK-Q-2025-0002"],
  },
  {
    id: "DAK-Q-2025-0002",
    question: "With prior approval of which authority can inland parcels exceeding 20 kg be accepted?",
    questionType: "mcq",
    options: ["Sub Postmaster", "Head of the Circle", "Superintendent of Posts", "Director General"],
    correctAnswer: 1,
    explanation: "Per PO Guide I §168, parcels exceeding 20 kg but not exceeding 35 kg may be accepted with prior approval of the Head of the Circle, subject to transmission availability.",
    referenceSource: "PO Guide I §168",
    sourceRuleId: "rule-5",
    sourceManualCode: "PO_GUIDE_1",
    subject: "Postal Knowledge",
    topic: "Parcels",
    examCodes: ["IP", "ASP"],
    circle: null,
    year: 2023,
    difficulty: "hard",
    tags: ["parcel", "approval", "circle"],
    language: "en",
    frequencyScore: 60,
    importanceScore: 70,
    examProbability: 45,
    difficultyScore: 85,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: ["DAK-Q-2025-0001"],
  },
  {
    id: "DAK-Q-2025-0003",
    question: "The compensation payable for loss of an ordinary registered article (without insurance) is limited to:",
    questionType: "mcq",
    options: ["₹50", "₹100", "₹500", "₹1000"],
    correctAnswer: 1,
    explanation: "Per PO Guide I §195, compensation for loss of ordinary registered article is limited to ₹100 plus refund of registration fee. For insured articles, compensation up to insured value.",
    referenceSource: "PO Guide I §195",
    sourceRuleId: "rule-4",
    sourceManualCode: "PO_GUIDE_1",
    subject: "Postal Knowledge",
    topic: "Registration & Compensation",
    examCodes: ["PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2024,
    difficulty: "medium",
    tags: ["registration", "compensation", "claim"],
    language: "en",
    frequencyScore: 80,
    importanceScore: 95,
    examProbability: 72,
    difficultyScore: 60,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: ["DAK-Q-2025-0004"],
  },
  {
    id: "DAK-Q-2025-0004",
    question: "Within what time period must a claim for loss of registered article be filed?",
    questionType: "mcq",
    options: ["3 months", "6 months", "1 year", "2 years"],
    correctAnswer: 2,
    explanation: "Per PO Guide I §195, claim for loss of registered article must be filed within 1 year of posting, with original receipt and proof of value. Indemnity bond required for claims exceeding ₹500.",
    referenceSource: "PO Guide I §195",
    sourceRuleId: "rule-4",
    sourceManualCode: "PO_GUIDE_1",
    subject: "Postal Knowledge",
    topic: "Registration & Compensation",
    examCodes: ["PA", "SA", "IP"],
    circle: null,
    year: 2023,
    difficulty: "easy",
    tags: ["claim", "time limit", "registration"],
    language: "en",
    frequencyScore: 75,
    importanceScore: 85,
    examProbability: 68,
    difficultyScore: 35,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: ["DAK-Q-2025-0003"],
  },
  {
    id: "DAK-Q-2025-0005",
    question: "The minimum qualifying service for full pension under CCS (Pension) Rules is:",
    questionType: "mcq",
    options: ["10 years", "20 years", "25 years", "33 years"],
    correctAnswer: 1,
    explanation: "Post-6th CPC revision, minimum qualifying service for full pension is 20 years. Officials with 10-20 years qualify for proportionate pension. Full pension = 50% of last 10 months' average pay.",
    referenceSource: "CCS Pension Rule 49",
    sourceRuleId: "rule-6",
    sourceManualCode: "PM_VOL_VIII",
    subject: "Administration",
    topic: "Pension",
    examCodes: ["IP", "ASP", "PS_GROUP_B"],
    circle: null,
    year: 2024,
    difficulty: "medium",
    tags: ["pension", "service", "retirement"],
    language: "en",
    frequencyScore: 88,
    importanceScore: 92,
    examProbability: 80,
    difficultyScore: 60,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0006",
    question: "What is the current interest rate on Post Office Savings Bank account (Q1 FY27)?",
    questionType: "mcq",
    options: ["3.5%", "4.0%", "4.5%", "5.0%"],
    correctAnswer: 1,
    explanation: "As per SB Order 17/2025, the POSB interest rate is 4.0% per annum, calculated on minimum balance between 10th and last day of each month, credited annually.",
    referenceSource: "SB Order 17/2025; SB Rule 7",
    sourceRuleId: "rule-8",
    sourceManualCode: "SB_MANUAL",
    sourceCircularId: "cir-1",
    sourceCircularNo: "SB Order 17/2025",
    subject: "Financial Services",
    topic: "Savings Bank",
    examCodes: ["MTS", "PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2025,
    difficulty: "easy",
    tags: ["SB", "interest rate", "scheme"],
    language: "en",
    frequencyScore: 92,
    importanceScore: 95,
    examProbability: 88,
    difficultyScore: 35,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: ["DAK-Q-2025-0007"],
  },
  {
    id: "DAK-Q-2025-0007",
    question: "What is the maximum investment limit in Monthly Income Scheme (MIS) for a single account?",
    questionType: "mcq",
    options: ["₹4.5 lakh", "₹9 lakh", "₹15 lakh", "₹30 lakh"],
    correctAnswer: 1,
    explanation: "Per MIS Rule 4, maximum investment is ₹9 lakh for single account and ₹15 lakh for joint account. Interest 7.4% p.a. paid monthly into linked SB account. 5-year tenure.",
    referenceSource: "MIS Rule 4; SB Manual",
    sourceRuleId: "rule-9",
    sourceManualCode: "SB_MANUAL",
    sourceCircularId: "cir-1",
    sourceCircularNo: "SB Order 17/2025",
    subject: "Financial Services",
    topic: "MIS",
    examCodes: ["PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2025,
    difficulty: "easy",
    tags: ["MIS", "scheme", "limit"],
    language: "en",
    frequencyScore: 85,
    importanceScore: 90,
    examProbability: 75,
    difficultyScore: 35,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: ["DAK-Q-2025-0006"],
  },
  {
    id: "DAK-Q-2025-0008",
    question: "DARPAN project in the context of India Post stands for:",
    questionType: "mcq",
    options: [
      "Digital Application for Rural Post offices And Network",
      "Digital Advancement of Rural Post Office for a New India",
      "Digital Application of Rural Postal Account Network",
      "Direct Advancement of Rural Postal Accounting Network",
    ],
    correctAnswer: 1,
    explanation: "DARPAN = Digital Advancement of Rural Post Office for a New India. Rural ICT project bringing 1.3 lakh+ Branch Post Offices into digital ecosystem via handheld devices.",
    referenceSource: "IT Modernization 2.0; Cir. IT 23/2025",
    sourceManualCode: "IT_MOD_2",
    sourceCircularId: "cir-3",
    sourceCircularNo: "IT 23/2025",
    subject: "IT Modernization",
    topic: "DARPAN",
    examCodes: ["MTS", "PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2024,
    difficulty: "medium",
    tags: ["DARPAN", "rural ICT", "modernization"],
    language: "en",
    frequencyScore: 90,
    importanceScore: 95,
    examProbability: 85,
    difficultyScore: 60,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0009",
    question: "Under Rule 38, the minimum service required for transfer on own request is:",
    questionType: "mcq",
    options: ["3 years", "5 years", "7 years", "10 years"],
    correctAnswer: 1,
    explanation: "Per Rule 38 (Postal Manual Vol VIII), officials must have completed 5 years of regular service to be eligible for transfer on own request. No disciplinary proceedings pending; seniority reset to bottom in new unit.",
    referenceSource: "Rule 38; PM Vol VIII",
    sourceRuleId: "rule-1",
    sourceManualCode: "PM_VOL_VIII",
    sourceCircularId: "cir-6",
    sourceCircularNo: "RE/1-12/2026",
    subject: "Administration",
    topic: "Transfer Rules",
    examCodes: ["IP", "ASP", "PS_GROUP_B"],
    circle: null,
    year: 2024,
    difficulty: "medium",
    tags: ["transfer", "Rule 38", "establishment"],
    language: "en",
    frequencyScore: 82,
    importanceScore: 88,
    examProbability: 70,
    difficultyScore: 60,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0010",
    question: "As per CCS (Conduct) Rules, government servants are prohibited from:",
    questionType: "mcq",
    options: [
      "Voting in elections",
      "Taking part in politics or joining political parties",
      "Holding SB account in private banks",
      "Working overtime",
    ],
    correctAnswer: 1,
    explanation: "Per CCS Conduct Rule 5, no government servant shall be member of or associated with any political party, nor take part in any political movement. Voting in some elections also restricted.",
    referenceSource: "CCS Conduct Rule 5; PM Vol VIII",
    sourceRuleId: "rule-7",
    sourceManualCode: "PM_VOL_VIII",
    subject: "Administration",
    topic: "Conduct Rules",
    examCodes: ["IP", "ASP", "PS_GROUP_B", "AAO"],
    circle: null,
    year: 2024,
    difficulty: "easy",
    tags: ["conduct", "politics", "restriction"],
    language: "en",
    frequencyScore: 78,
    importanceScore: 80,
    examProbability: 65,
    difficultyScore: 35,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0011",
    question: "The headquarters of Universal Postal Union (UPU) is at:",
    questionType: "mcq",
    options: ["Geneva", "Vienna", "Bern", "Brussels"],
    correctAnswer: 2,
    explanation: "UPU, a specialized agency of UN, is headquartered at Bern, Switzerland. India is a member since 1876. India was elected to UPU Council of Administration for 2025-2029.",
    referenceSource: "PO Guide II; International Affairs",
    sourceManualCode: "PO_GUIDE_2",
    subject: "International Post",
    topic: "UPU",
    examCodes: ["PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2024,
    difficulty: "medium",
    tags: ["UPU", "international", "Bern"],
    language: "en",
    frequencyScore: 72,
    importanceScore: 78,
    examProbability: 60,
    difficultyScore: 60,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0012",
    question: "Postal Life Insurance (PLI) was introduced in India in the year:",
    questionType: "mcq",
    options: ["1884", "1895", "1904", "1911"],
    correctAnswer: 0,
    explanation: "PLI was introduced on 1st February 1884 during British era, originally for postal employees. It is the oldest life insurance scheme in India, predating LIC.",
    referenceSource: "PLI Rules; PLI Manual",
    sourceManualCode: "PLI_RULES",
    subject: "Financial Services",
    topic: "PLI History",
    examCodes: ["PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2023,
    difficulty: "medium",
    tags: ["PLI", "history", "1884"],
    language: "en",
    frequencyScore: 75,
    importanceScore: 85,
    examProbability: 70,
    difficultyScore: 60,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0013",
    question: "MNOP, a transformational project of India Post, expands to:",
    questionType: "mcq",
    options: [
      "Mail Network Optimization Project",
      "Modern Network Operations Project",
      "Mail Network Operations Programme",
      "Mobile Network Optimization Project",
    ],
    correctAnswer: 0,
    explanation: "MNOP = Mail Network Optimization Project. Launched to optimize mail transmission routes, reduce transit time, and improve reliability. Phase 3 added 15 Speed Post overnight corridors (Cir. Mail 09/2025).",
    referenceSource: "Cir. Mail 09/2025; MNOP framework",
    sourceManualCode: "MAIL_OPS",
    sourceCircularId: "cir-4",
    sourceCircularNo: "Mail 09/2025",
    subject: "Mail Operations",
    topic: "MNOP",
    examCodes: ["PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2025,
    difficulty: "easy",
    tags: ["MNOP", "mail", "optimization"],
    language: "en",
    frequencyScore: 88,
    importanceScore: 90,
    examProbability: 82,
    difficultyScore: 35,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0014",
    question: "IPPB was launched in the year:",
    questionType: "mcq",
    options: ["2016", "2017", "2018", "2019"],
    correctAnswer: 2,
    explanation: "India Post Payments Bank (IPPB) was launched on 1st September 2018 by Hon'ble Prime Minister. It is 100% Government of India-owned payments bank under Department of Posts.",
    referenceSource: "IT Modernization 2.0; IPPB framework",
    sourceManualCode: "IT_MOD_2",
    sourceCircularId: "cir-3",
    sourceCircularNo: "IT 23/2025",
    subject: "Financial Services",
    topic: "IPPB",
    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2024,
    difficulty: "easy",
    tags: ["IPPB", "payments bank", "launch"],
    language: "en",
    frequencyScore: 95,
    importanceScore: 95,
    examProbability: 90,
    difficultyScore: 35,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0015",
    question: "Sukanya Samriddhi Yojana interest rate for Q1 FY27 is:",
    questionType: "mcq",
    options: ["7.5%", "8.0%", "8.3%", "8.5%"],
    correctAnswer: 2,
    explanation: "SSY interest rate revised to 8.3% for Q1 FY27. Account can be opened at any post office for girl child below 10 years; min ₹250 and max ₹1.5 lakh annual deposit; 21-year tenure.",
    referenceSource: "SB Manual; Govt notification Q1 FY27",
    sourceManualCode: "SB_MANUAL",
    subject: "Financial Services",
    topic: "SSY",
    examCodes: ["PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2025,
    difficulty: "easy",
    tags: ["SSY", "interest", "girl child"],
    language: "en",
    frequencyScore: 90,
    importanceScore: 95,
    examProbability: 88,
    difficultyScore: 35,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0016",
    question: "A postman walks at 5 km/h and covers a beat in 2 hours. If he increases speed to 6 km/h, time taken for same beat is:",
    questionType: "mcq",
    options: ["1h 30m", "1h 40m", "1h 50m", "1h 45m"],
    correctAnswer: 1,
    explanation: "Distance = 5 × 2 = 10 km. New time = 10/6 hours = 5/3 hours = 1 hour 40 minutes. (Speed and time are inversely proportional.)",
    referenceSource: "Mathematics; Time-Speed-Distance",
    subject: "Mathematics",
    topic: "Time & Distance",
    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA"],
    circle: null,
    year: 2024,
    difficulty: "medium",
    tags: ["maths", "speed", "distance"],
    language: "en",
    frequencyScore: 80,
    importanceScore: 75,
    examProbability: 70,
    difficultyScore: 60,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0017",
    question: "If POSTAL is coded as QPTUBM, the code for LETTER is:",
    questionType: "mcq",
    options: ["MFUUFS", "MFUVFS", "MEUUFS", "MFUUFT"],
    correctAnswer: 0,
    explanation: "Each letter shifted by +1: P→Q, O→P, S→T, T→U, A→B, L→M. So LETTER → L+1=M, E+1=F, T+1=U, T+1=U, E+1=F, R+1=S = MFUUFS.",
    referenceSource: "Reasoning; Coding-Decoding",
    subject: "Reasoning",
    topic: "Coding-Decoding",
    examCodes: ["PA", "SA"],
    circle: null,
    year: 2024,
    difficulty: "medium",
    tags: ["reasoning", "coding"],
    language: "en",
    frequencyScore: 78,
    importanceScore: 80,
    examProbability: 72,
    difficultyScore: 60,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0018",
    question: "The shortcut key to copy selected text in MS Windows is:",
    questionType: "mcq",
    options: ["Ctrl + V", "Ctrl + X", "Ctrl + C", "Ctrl + Z"],
    correctAnswer: 2,
    explanation: "Ctrl+C copies, Ctrl+V pastes, Ctrl+X cuts, Ctrl+Z undoes. These are universal Windows shortcuts used across MS Office and most applications.",
    referenceSource: "Computer Knowledge; MS Office",
    subject: "Computer Knowledge",
    topic: "Shortcuts",
    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA"],
    circle: null,
    year: 2023,
    difficulty: "easy",
    tags: ["computer", "shortcut", "MS Office"],
    language: "en",
    frequencyScore: 88,
    importanceScore: 75,
    examProbability: 80,
    difficultyScore: 35,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0019",
    question: "Choose the correct synonym of 'DILIGENT':",
    questionType: "mcq",
    options: ["Lazy", "Hardworking", "Careless", "Slow"],
    correctAnswer: 1,
    explanation: "'Diligent' means showing care and conscientious effort in work or duties — hence 'Hardworking'. Synonyms: industrious, assiduous, meticulous.",
    referenceSource: "English Vocabulary",
    subject: "English",
    topic: "Vocabulary",
    examCodes: ["POSTMAN_MG", "PA", "SA"],
    circle: null,
    year: 2024,
    difficulty: "easy",
    tags: ["english", "vocabulary", "synonym"],
    language: "en",
    frequencyScore: 75,
    importanceScore: 70,
    examProbability: 65,
    difficultyScore: 35,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0020",
    question: "Article 32 of the Indian Constitution deals with:",
    questionType: "mcq",
    options: ["Right to Equality", "Right to Freedom", "Right against Exploitation", "Right to Constitutional Remedies"],
    correctAnswer: 3,
    explanation: "Article 32 — called 'heart and soul of Constitution' by Dr. B.R. Ambedkar — provides Right to Constitutional Remedies, i.e., right to approach Supreme Court for enforcement of Fundamental Rights.",
    referenceSource: "Polity; Constitution of India",
    subject: "General Knowledge",
    topic: "Polity",
    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA"],
    circle: null,
    year: 2024,
    difficulty: "medium",
    tags: ["polity", "constitution", "Article 32"],
    language: "en",
    frequencyScore: 85,
    importanceScore: 90,
    examProbability: 78,
    difficultyScore: 60,  // AI-computed (0-100)
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2026-0001",
    question: "As per SB Order 09/2026, the revised interest rate for Recurring Deposit (RD) for Q1 FY27 is:",
    questionType: "mcq",
    options: ["6.5%", "6.7%", "6.8%", "7.0%"],
    correctAnswer: 2,
    explanation: "Per SB Order 09/2026, RD interest rate revised to 6.8% p.a. for Q1 FY27 (April-June 2026), up from 6.7% in Q2 FY26. Compounded quarterly. 5-year tenure with monthly deposits.",
    referenceSource: "SB Order 09/2026",
    sourceCircularId: "cir-1",
    sourceCircularNo: "SB Order 09/2026",
    subject: "Financial Services",
    topic: "Recurring Deposit",
    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2026,
    difficulty: "easy",
    tags: ["RD", "interest rate", "Q1 FY27", "SB Order 09/2026"],
    language: "en",
    frequencyScore: 95,
    importanceScore: 92,
    examProbability: 90,
    difficultyScore: 35,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: ["DAK-Q-2026-0002"],
  },
  {
    id: "DAK-Q-2026-0002",
    question: "The PLI bonus rate for Endowment Assurance (EA) policy for 2025-26 is:",
    questionType: "mcq",
    options: ["₹70 per ₹1000 SA", "₹75 per ₹1000 SA", "₹80 per ₹1000 SA", "₹85 per ₹1000 SA"],
    correctAnswer: 2,
    explanation: "PLI Bonus 2025-26 declared: WLA ₹85/1000 SA (up from ₹80), EA ₹80/1000 SA (up from ₹75), AEA ₹75/1000 SA (up from ₹70). Increase reflects improved fund performance.",
    referenceSource: "PLI Bonus Declaration 2025-26",
    sourceManualCode: "PLI_RULES",
    subject: "Financial Services",
    topic: "PLI Bonus",
    examCodes: ["PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2026,
    difficulty: "medium",
    tags: ["PLI", "bonus", "2025-26", "Endowment Assurance"],
    language: "en",
    frequencyScore: 88,
    importanceScore: 90,
    examProbability: 82,
    difficultyScore: 55,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: ["DAK-Q-2026-0001"],
  },
  {
    id: "DAK-Q-2026-0003",
    question: "Under the LDCE PASA 2026 notification (RE/1-12/2026), the examination is scheduled on:",
    questionType: "mcq",
    options: ["15 May 2026", "21 June 2026", "1 July 2026", "15 August 2026"],
    correctAnswer: 1,
    explanation: "Per Notification RE/1-12/2026 dated 11-05-2026 by CPMG Karnataka Circle, LDCE PASA 2026 exam is scheduled on 21-06-2026 (Sunday). Last date for applications: 29-05-2026.",
    referenceSource: "RE/1-12/2026, Karnataka Circle",
    sourceCircularId: "cir-6",
    sourceCircularNo: "RE/1-12/2026",
    subject: "Administration",
    topic: "LDCE PASA 2026",
    examCodes: ["PA", "SA", "IP", "ASP"],
    circle: "KA",
    year: 2026,
    difficulty: "easy",
    tags: ["LDCE", "PASA", "2026", "exam date", "Karnataka"],
    language: "en",
    frequencyScore: 92,
    importanceScore: 95,
    examProbability: 88,
    difficultyScore: 30,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2026-0004",
    question: "DARPAN 2.0 Phase 5 introduces which new feature in Branch Post Offices?",
    questionType: "mcq",
    options: ["Biometric authentication only", "AI-powered mail tracking + voice-assisted transactions + offline UPI", "Satellite connectivity", "Drone delivery integration"],
    correctAnswer: 1,
    explanation: "DARPAN 2.0 Phase 5 (announced 2026) expands to remaining 30,000 BOs with AI-powered mail tracking, voice-assisted transactions in local languages, and offline UPI payments — a major upgrade over Phase 4's biometric + 4G.",
    referenceSource: "DARPAN 2.0 Phase 5 notification, 2026",
    subject: "IT Modernization",
    topic: "DARPAN Phase 5",
    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2026,
    difficulty: "medium",
    tags: ["DARPAN", "Phase 5", "AI", "UPI", "2026"],
    language: "en",
    frequencyScore: 85,
    importanceScore: 92,
    examProbability: 80,
    difficultyScore: 50,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2026-0005",
    question: "The MIS interest rate revised to 7.5% p.a. was notified vide which SB Order?",
    questionType: "mcq",
    options: ["SB Order 17/2025", "SB Order 09/2026", "SB Order 05/2026", "SB Order 12/2026"],
    correctAnswer: 1,
    explanation: "SB Order 09/2026 revised MIS interest rate from 7.4% (Q2 FY26) to 7.5% (Q1 FY27). This is a marginal increase reflecting the government's commitment to small savings schemes.",
    referenceSource: "SB Order 09/2026",
    sourceCircularId: "cir-1",
    sourceCircularNo: "SB Order 09/2026",
    subject: "Financial Services",
    topic: "MIS",
    examCodes: ["PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2026,
    difficulty: "easy",
    tags: ["MIS", "interest rate", "SB Order 09/2026", "Q1 FY27"],
    language: "en",
    frequencyScore: 90,
    importanceScore: 88,
    examProbability: 85,
    difficultyScore: 35,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: ["DAK-Q-2026-0001"],
  },
  // ─── NEW 2026 BATCH: 15 additional PYQs across all exams ───
  {
    id: "DAK-Q-2026-0006",
    question: "The maximum weight of an inland parcel bookable at a post office is 20 kg. This is specified in which section of PO Guide Part I?",
    questionType: "mcq",
    options: ["§127", "§168", "§195", "§200"],
    correctAnswer: 1,
    explanation: "PO Guide Part I §168 specifies the maximum weight of inland parcels as 20 kg. Up to 35 kg may be accepted with prior approval of the Head of the Circle for special items containing machinery etc.",
    referenceSource: "PO Guide I §168",
    sourceRuleId: "rule-5",
    sourceManualCode: "PO_GUIDE_1",
    subject: "Postal Knowledge",
    topic: "Parcels",
    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA", "IP"],
    circle: null,
    year: 2026,
    difficulty: "medium",
    tags: ["parcel", "weight", "PO Guide I", "section reference"],
    language: "en",
    frequencyScore: 82,
    importanceScore: 88,
    examProbability: 75,
    difficultyScore: 55,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: ["DAK-Q-2025-0001"],
  },
  {
    id: "DAK-Q-2026-0007",
    question: "Under CCS (Conduct) Rules 1964, a government servant shall NOT:",
    questionType: "mcq",
    options: ["Vote in elections", "Be a member of any political party", "Hold a savings bank account in a private bank", "Work overtime without compensation"],
    correctAnswer: 1,
    explanation: "Per CCS (Conduct) Rules 1964, Rule 5: No government servant shall be a member of, or be otherwise associated with, any political party or organisation which takes part in politics. They may vote but cannot canvass or campaign.",
    referenceSource: "CCS Conduct Rule 5; PM Vol VIII",
    sourceRuleId: "rule-7",
    sourceManualCode: "PM_VOL_VIII",
    subject: "Administration",
    topic: "Conduct Rules",
    examCodes: ["IP", "ASP", "PS_GROUP_B", "AAO"],
    circle: null,
    year: 2026,
    difficulty: "easy",
    tags: ["conduct rules", "politics", "CCS", "government servant"],
    language: "en",
    frequencyScore: 80,
    importanceScore: 85,
    examProbability: 70,
    difficultyScore: 30,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2026-0008",
    question: "The registration fee for a registered article (first 500g) as per current tariff is:",
    questionType: "mcq",
    options: ["₹25", "₹35", "₹45", "₹50"],
    correctAnswer: 2,
    explanation: "As per PO Guide Part I §127, the registration fee for the first 500g is ₹45 (as of 2026 tariff). This is in addition to postage. A receipt bearing the registration number is issued to the sender.",
    referenceSource: "PO Guide I §127",
    sourceRuleId: "rule-3",
    sourceManualCode: "PO_GUIDE_1",
    subject: "Postal Knowledge",
    topic: "Registration",
    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA", "IP"],
    circle: null,
    year: 2026,
    difficulty: "easy",
    tags: ["registration", "fee", "tariff", "PO Guide I"],
    language: "en",
    frequencyScore: 88,
    importanceScore: 90,
    examProbability: 82,
    difficultyScore: 30,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2026-0009",
    question: "Which postal manual deals specifically with the working of Head, Sub and Branch Post Offices?",
    questionType: "mcq",
    options: ["Volume V", "Volume VI", "Volume VII", "Volume VIII"],
    correctAnswer: 1,
    explanation: "Postal Manual Volume VI (Parts I, II, III) contains detailed rules relating to the working of Head Post Offices, Sub Post Offices, and Branch Post Offices — including Money Orders, POSB, Cash Certificates, and mail handling.",
    referenceSource: "Postal Manual Vol VI",
    sourceManualCode: "PM_VOL_VI",
    subject: "Postal Knowledge",
    topic: "Manual Structure",
    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2026,
    difficulty: "easy",
    tags: ["manual", "Volume VI", "HO", "SO", "BO"],
    language: "en",
    frequencyScore: 90,
    importanceScore: 92,
    examProbability: 85,
    difficultyScore: 25,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2026-0010",
    question: "A GDS deposits ₹500/month in RD at 6.8% p.a. (Q1 FY27). What is the approximate maturity after 5 years?",
    questionType: "mcq",
    options: ["₹30,000", "₹32,500", "₹35,200", "₹38,000"],
    correctAnswer: 2,
    explanation: "Monthly deposit ₹500 × 60 months = ₹30,000 principal. At 6.8% p.a. compounded quarterly, interest ≈ ₹5,200. Total maturity ≈ ₹35,200. Formula: FV = P × [((1+i)^n - 1)/i] × (1+i), where i = 6.8%/4 = 1.7% per quarter, n = 20 quarters.",
    referenceSource: "SB Order 09/2026; RD Rules",
    sourceCircularId: "cir-1",
    sourceCircularNo: "SB Order 09/2026",
    subject: "Mathematics",
    topic: "Recurring Deposit Calculation",
    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA"],
    circle: null,
    year: 2026,
    difficulty: "hard",
    tags: ["RD", "calculation", "maturity", "compound interest"],
    language: "en",
    frequencyScore: 75,
    importanceScore: 80,
    examProbability: 65,
    difficultyScore: 85,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2026-0011",
    question: "Under Rule 38 of Postal Manual Volume VIII, transfer on own request requires minimum service of:",
    questionType: "mcq",
    options: ["3 years", "5 years", "7 years", "10 years"],
    correctAnswer: 1,
    explanation: "Per Rule 38 (PM Vol VIII), officials must have completed minimum 5 years of regular service for transfer on own request. No disciplinary proceedings pending; seniority fixed at bottom in new unit; transfer at own cost.",
    referenceSource: "Rule 38; PM Vol VIII",
    sourceRuleId: "rule-1",
    sourceManualCode: "PM_VOL_VIII",
    subject: "Administration",
    topic: "Transfer Rules",
    examCodes: ["IP", "ASP", "PS_GROUP_B", "AAO"],
    circle: null,
    year: 2026,
    difficulty: "medium",
    tags: ["Rule 38", "transfer", "service", "5 years"],
    language: "en",
    frequencyScore: 85,
    importanceScore: 88,
    examProbability: 72,
    difficultyScore: 50,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: ["DAK-Q-2025-0009"],
  },
  {
    id: "DAK-Q-2026-0012",
    question: "The full form of CPGRAMS is:",
    questionType: "mcq",
    options: [
      "Central Public Grievance Redress And Monitoring System",
      "Centralized Public Grievance Redress and Monitoring System",
      "Comprehensive Postal Grievance Redressal And Management System",
      "Central Postal Grievance Resolution And Monitoring System",
    ],
    correctAnswer: 1,
    explanation: "CPGRAMS = Centralized Public Grievance Redress and Monitoring System. It is the GoI's online grievance portal integrated with India Post for citizen complaints. Penalties on CPIO for delay: ₹250/day, max ₹25,000.",
    referenceSource: "CPGRAMS Framework; Public Administration",
    subject: "Administration",
    topic: "Grievance Redressal",
    examCodes: ["IP", "ASP", "PS_GROUP_B"],
    circle: null,
    year: 2026,
    difficulty: "medium",
    tags: ["CPGRAMS", "grievance", "acronym"],
    language: "en",
    frequencyScore: 78,
    importanceScore: 82,
    examProbability: 65,
    difficultyScore: 45,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2026-0013",
    question: "IPPB was launched on which date?",
    questionType: "mcq",
    options: ["1 April 2018", "1 September 2018", "1 January 2019", "1 April 2019"],
    correctAnswer: 1,
    explanation: "India Post Payments Bank (IPPB) was launched on 1 September 2018 by Hon'ble Prime Minister. It is 100% GoI-owned payments bank under DoP. Crossed 10 crore customers by 2025, 70% from rural areas.",
    referenceSource: "IT Modernization 2.0; IPPB framework",
    sourceManualCode: "IT_MOD_2",
    subject: "Financial Services",
    topic: "IPPB",
    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2026,
    difficulty: "easy",
    tags: ["IPPB", "launch date", "payments bank", "2018"],
    language: "en",
    frequencyScore: 95,
    importanceScore: 95,
    examProbability: 90,
    difficultyScore: 25,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2026-0014",
    question: "If POSTMAN is coded as QPTUBMO, the code for SORTING is:",
    questionType: "mcq",
    options: ["TPSUJOH", "TPUJJOH", "TQSUJOH", "TPSJOHU"],
    correctAnswer: 0,
    explanation: "Each letter shifted by +1: P→Q, O→P, S→T, T→U, M→N, A→B, N→O. Similarly: S→T, O→P, R→S, T→U, I→J, N→O, G→H = TPSUJOH. This is a basic coding-decoding reasoning question.",
    referenceSource: "Reasoning; Coding-Decoding",
    subject: "Reasoning",
    topic: "Coding-Decoding",
    examCodes: ["PA", "SA"],
    circle: null,
    year: 2026,
    difficulty: "medium",
    tags: ["reasoning", "coding-decoding", "letter shift"],
    language: "en",
    frequencyScore: 80,
    importanceScore: 78,
    examProbability: 72,
    difficultyScore: 50,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2026-0015",
    question: "The maximum investment limit in SCSS for a single account as of 2026 is:",
    questionType: "mcq",
    options: ["₹9 lakh", "₹15 lakh", "₹30 lakh", "₹50 lakh"],
    correctAnswer: 2,
    explanation: "Per Budget 2023 revision, SCSS maximum investment is ₹30 lakh (raised from ₹15 lakh). For senior citizens (60+). 8.2% p.a. quarterly payout. 5-year tenure extendable by 3 years. 80C eligible.",
    referenceSource: "SCSS Rules; Budget 2023",
    sourceManualCode: "SB_MANUAL",
    subject: "Financial Services",
    topic: "SCSS",
    examCodes: ["PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2026,
    difficulty: "easy",
    tags: ["SCSS", "max investment", "30 lakh", "senior citizen"],
    language: "en",
    frequencyScore: 85,
    importanceScore: 88,
    examProbability: 78,
    difficultyScore: 30,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2026-0016",
    question: "A postman walks at 4 km/h and covers a beat in 3 hours. If he increases speed to 5 km/h, the time for the same beat is:",
    questionType: "mcq",
    options: ["2 hours 12 min", "2 hours 24 min", "2 hours 30 min", "2 hours 40 min"],
    correctAnswer: 1,
    explanation: "Distance = Speed × Time = 4 × 3 = 12 km. New time = 12/5 hours = 2.4 hours = 2 hours 24 minutes. Speed and time are inversely proportional for the same distance.",
    referenceSource: "Mathematics; Time-Speed-Distance",
    subject: "Mathematics",
    topic: "Time & Distance",
    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA"],
    circle: null,
    year: 2026,
    difficulty: "medium",
    tags: ["maths", "speed", "distance", "postman"],
    language: "en",
    frequencyScore: 82,
    importanceScore: 75,
    examProbability: 70,
    difficultyScore: 55,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2026-0017",
    question: "The Data Entry Skill Test (DEST) in PA/SA and Postman/Mail Guard exams requires how many key depressions in 15 minutes?",
    questionType: "mcq",
    options: ["500 key depressions", "1000 key depressions", "1500 key depressions", "2000 key depressions"],
    correctAnswer: 1,
    explanation: "Per Annexure B & C of DoP letter 17-08/2018-SPB-I, DEST requires 1000 key depressions (+5% tolerance) in 15 minutes on computer. It is a qualifying test — marks not counted for merit, only pass/fail.",
    referenceSource: "DoP letter 17-08/2018-SPB-I; Annexure B & C",
    sourceCircularId: "cir-6",
    sourceCircularNo: "RE/1-12/2026",
    subject: "Postal Knowledge",
    topic: "DEST",
    examCodes: ["PA", "SA", "POSTMAN_MG"],
    circle: null,
    year: 2026,
    difficulty: "easy",
    tags: ["DEST", "key depressions", "skill test", "qualifying"],
    language: "en",
    frequencyScore: 85,
    importanceScore: 88,
    examProbability: 75,
    difficultyScore: 25,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2026-0018",
    question: "Which Article of the Indian Constitution is known as the 'Heart and Soul' of the Constitution?",
    questionType: "mcq",
    options: ["Article 14", "Article 19", "Article 21", "Article 32"],
    correctAnswer: 3,
    explanation: "Article 32 — Right to Constitutional Remedies — was called the 'Heart and Soul of the Constitution' by Dr. B.R. Ambedkar. It allows citizens to approach the Supreme Court directly for enforcement of Fundamental Rights.",
    referenceSource: "Polity; Constitution of India",
    subject: "General Knowledge",
    topic: "Polity",
    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA"],
    circle: null,
    year: 2026,
    difficulty: "medium",
    tags: ["polity", "constitution", "Article 32", "Ambedkar"],
    language: "en",
    frequencyScore: 88,
    importanceScore: 92,
    examProbability: 80,
    difficultyScore: 50,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: ["DAK-Q-2025-0020"],
  },
  {
    id: "DAK-Q-2026-0019",
    question: "The headquarters of Universal Postal Union (UPU) is located at:",
    questionType: "mcq",
    options: ["Geneva, Switzerland", "Bern, Switzerland", "Vienna, Austria", "Brussels, Belgium"],
    correctAnswer: 1,
    explanation: "UPU — a specialized agency of the United Nations — is headquartered at Bern, Switzerland. India is a member since 1876. India elected to UPU Council of Administration for 2025-2029.",
    referenceSource: "PO Guide II; International Affairs",
    sourceManualCode: "PO_GUIDE_2",
    subject: "International Post",
    topic: "UPU",
    examCodes: ["PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2026,
    difficulty: "medium",
    tags: ["UPU", "international", "Bern", "Switzerland"],
    language: "en",
    frequencyScore: 75,
    importanceScore: 80,
    examProbability: 62,
    difficultyScore: 45,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2026-0020",
    question: "The Sukanya Samriddhi Yojana account matures after how many years from the date of opening?",
    questionType: "mcq",
    options: ["15 years", "18 years", "21 years", "25 years"],
    correctAnswer: 2,
    explanation: "SSA account matures after 21 years from the date of opening. Deposits are made for 15 years, but the account continues to earn interest until 21 years. Premature closure allowed for marriage after girl turns 18, or for higher education (50% withdrawal) after 18.",
    referenceSource: "Sukanya Samriddhi Account Rules, 2016",
    sourceManualCode: "SB_MANUAL",
    subject: "Financial Services",
    topic: "SSA",
    examCodes: ["PA", "SA", "IP", "ASP"],
    circle: null,
    year: 2026,
    difficulty: "easy",
    tags: ["SSA", "SSY", "maturity", "21 years", "girl child"],
    language: "en",
    frequencyScore: 90,
    importanceScore: 92,
    examProbability: 85,
    difficultyScore: 25,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  // ─── REAL PYQs FROM 2025 CIRCLE EXAMS (Delhi, Kerala) ───
  {
    id: "DAK-Q-2025-0021",
    question: "Which chatbot assists users during booking in the Dak Sewa app?",
    questionType: "mcq",
    options: ["Megha", "Personal Assistant", "Post Bot", "Mail Mitra"],
    correctAnswer: 0,
    explanation: "Megha is the AI chatbot that assists users during booking in the Dak Sewa app under IT Modernization Project 2.0. Source: Delhi PA/SA 2025.",
    referenceSource: "Delhi PA/SA Paper 2025 — IT Modernization",
    subject: "IT Modernization",
    topic: "Dak Sewa App",
    examCodes: ["PA", "SA"],
    circle: "DL",
    year: 2025,
    difficulty: "medium",
    tags: ["IT 2.0", "chatbot", "Megha", "Dak Sewa", "Delhi 2025"],
    language: "en",
    frequencyScore: 78,
    importanceScore: 85,
    examProbability: 68,
    difficultyScore: 45,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0022",
    question: "In the term 'NSP' (as in NSP 1, NSP 2) under the NI (Network Integrator) category, what does 'S' stand for?",
    questionType: "mcq",
    options: ["System", "Software", "Service", "Solution"],
    correctAnswer: 2,
    explanation: "NSP = Network Service Provider. NSP 1 and NSP 2 are categories under Network Integrator (NI) in IT Modernization Project 2.0. Source: Delhi PA/SA 2025.",
    referenceSource: "Delhi PA/SA Paper 2025 — IT Modernization",
    subject: "IT Modernization",
    topic: "Network Integrator",
    examCodes: ["PA", "SA"],
    circle: "DL",
    year: 2025,
    difficulty: "medium",
    tags: ["NSP", "NI", "IT 2.0", "Delhi 2025"],
    language: "en",
    frequencyScore: 72,
    importanceScore: 80,
    examProbability: 62,
    difficultyScore: 50,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0023",
    question: "The term 'Blue Field Project' in IT 2.0 implies a combination of which two types of project approaches?",
    questionType: "mcq",
    options: ["Old and New", "Existing and Future", "GreenField and BrownField", "Simple and Complex"],
    correctAnswer: 2,
    explanation: "Blue Field Project in IT 2.0 combines GreenField (new development from scratch) and BrownField (upgrading existing systems) approaches. Source: Delhi PA/SA 2025.",
    referenceSource: "Delhi PA/SA Paper 2025 — IT Modernization",
    subject: "IT Modernization",
    topic: "Blue Field Project",
    examCodes: ["PA", "SA"],
    circle: "DL",
    year: 2025,
    difficulty: "hard",
    tags: ["Blue Field", "GreenField", "BrownField", "IT 2.0", "Delhi 2025"],
    language: "en",
    frequencyScore: 65,
    importanceScore: 78,
    examProbability: 55,
    difficultyScore: 75,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0024",
    question: "The phase where software is tested in the real world by the intended audience or business representatives is known as:",
    questionType: "mcq",
    options: ["System integration testing", "Unit testing", "User Acceptance testing", "Performance testing"],
    correctAnswer: 2,
    explanation: "User Acceptance Testing (UAT) is the phase where software is tested by intended users/business representatives before go-live. Source: Delhi PA/SA 2025.",
    referenceSource: "Delhi PA/SA Paper 2025 — IT Modernization",
    subject: "IT Modernization",
    topic: "Software Testing",
    examCodes: ["PA", "SA"],
    circle: "DL",
    year: 2025,
    difficulty: "easy",
    tags: ["UAT", "testing", "IT 2.0", "Delhi 2025"],
    language: "en",
    frequencyScore: 70,
    importanceScore: 75,
    examProbability: 58,
    difficultyScore: 35,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0025",
    question: "What are the 2 pillars on which IT 2.0 project rides?",
    questionType: "mcq",
    options: ["Blockchain Technology and Development", "Data Analytics and Automation", "User Experience and Transformation", "Cyber Security and Data Privacy"],
    correctAnswer: 2,
    explanation: "IT 2.0 project rides on 2 pillars: User Experience and Transformation. These form the foundation of all IT modernization initiatives. Source: Delhi PA/SA 2025.",
    referenceSource: "Delhi PA/SA Paper 2025 — IT Modernization",
    subject: "IT Modernization",
    topic: "IT 2.0 Pillars",
    examCodes: ["PA", "SA"],
    circle: "DL",
    year: 2025,
    difficulty: "medium",
    tags: ["IT 2.0", "pillars", "User Experience", "Transformation", "Delhi 2025"],
    language: "en",
    frequencyScore: 75,
    importanceScore: 82,
    examProbability: 65,
    difficultyScore: 50,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0026",
    question: "The Franking Machine must be obtained by the licensee only from the firm authorized by the:",
    questionType: "mcq",
    options: ["Postmaster General", "Director General", "Chief Postmaster General", "Divisional Head"],
    correctAnswer: 1,
    explanation: "The Franking Machine must be obtained by the licensee only from the firm authorized by the Director General of Posts. Source: Kerala PA/SA August 2025.",
    referenceSource: "Kerala PA/SA Paper August 2025",
    subject: "Postal Knowledge",
    topic: "Franking Machine",
    examCodes: ["PA", "SA"],
    circle: "KL",
    year: 2025,
    difficulty: "medium",
    tags: ["franking machine", "licensee", "Director General", "Kerala 2025"],
    language: "en",
    frequencyScore: 80,
    importanceScore: 85,
    examProbability: 70,
    difficultyScore: 50,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0027",
    question: "The prohibition for sale of postage stamps will not apply to:",
    questionType: "mcq",
    options: ["Philatelic Agency", "Nehru Philatelic Club", "Hospital, Sanatorium or similar institutions", "Institute for recreation of Defence Services Personnel"],
    correctAnswer: 2,
    explanation: "The prohibition for sale of postage stamps does not apply to Hospitals, Sanatoriums, or similar institutions — they can sell stamps for the convenience of patients. Source: Kerala PA/SA August 2025.",
    referenceSource: "Kerala PA/SA Paper August 2025",
    subject: "Postal Knowledge",
    topic: "Sale of Stamps",
    examCodes: ["PA", "SA"],
    circle: "KL",
    year: 2025,
    difficulty: "hard",
    tags: ["postage stamps", "prohibition", "hospital", "Kerala 2025"],
    language: "en",
    frequencyScore: 68,
    importanceScore: 78,
    examProbability: 55,
    difficultyScore: 70,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
  {
    id: "DAK-Q-2025-0028",
    question: "A can do a piece of work in 10 days and B can do it in 15 days. How many days will they take to finish the work together?",
    questionType: "mcq",
    options: ["5 days", "6 days", "7.5 days", "8 days"],
    correctAnswer: 1,
    explanation: "A's 1 day work = 1/10, B's 1 day work = 1/15. Together = 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6. So they take 6 days together. Source: Delhi PA/SA 2025.",
    referenceSource: "Delhi PA/SA Paper 2025 — Mathematics",
    subject: "Mathematics",
    topic: "Time & Work",
    examCodes: ["PA", "SA"],
    circle: "DL",
    year: 2025,
    difficulty: "easy",
    tags: ["time and work", "maths", "Delhi 2025"],
    language: "en",
    frequencyScore: 85,
    importanceScore: 80,
    examProbability: 75,
    difficultyScore: 40,
    lastScoredAt: "2026-06-22T00:00:00Z",
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    similarQuestionIds: [],
  },
];
// ============================================================================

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

export const notifications: Notification[] = [
  // LATEST (last 30 days)
  {
    id: "n-latest-1",
    title: "LDCE PASA 2026 — Karnataka Circle notification released",
    body: "Notification No. RE/1-12/2026 dated 11-05-2026 issued by CPMG Karnataka Circle. Exam on 21-06-2026 (Sunday). Last date for applications: 29-05-2026. Eligibility: Postman/Mail Guard/MTS/GDS with requisite service.",
    category: "latest",
    priority: "critical",
    publishedAt: "2026-05-11",
    audience: "employees",
    source: "CPMG Karnataka Circle",
    circle: "Karnataka",
  },
  {
    id: "n-latest-2",
    title: "SB Order 17/2025 — Interest rate revision Q1 FY27",
    body: "New small savings interest rates effective 1 July 2025. SSY revised to 8.3%, SCSS 8.2%, NSC 7.7%. All CBS to be updated by 30 June EOD.",
    category: "latest",
    priority: "critical",
    publishedAt: "2026-03-31",
    audience: "employees",
    source: "Directorate SB Section",
  },
  {
    id: "n-latest-3",
    title: "Q1 FY27 Quarterly Interest Rate Revision",
    body: "All post offices to update CBS/Finacle with new rates effective 1 July. SB: 2.5%, RD: 6.7%, TD 2yr: 7.0%, MIS: 7.4%, SCSS: 8.2%, PPF: 7.1%, NSC: 7.7%, KVP: 7.5%, SSA: 8.3%.",
    category: "latest",
    priority: "high",
    publishedAt: "2026-06-15",
    audience: "employees",
    source: "Directorate",
  },
  // RECRUITMENT
  {
    id: "n-recruit-1",
    title: "IP Exam 2026 notification released",
    body: "Departmental exam for Inspector of Posts 2026 — applications open from 1 July 2026. Last date: 31 July 2026. Exam: September 2026.",
    category: "recruitment",
    priority: "high",
    publishedAt: "2026-05-15",
    audience: "employees",
    source: "DE Section, Directorate",
  },
  {
    id: "n-recruit-2",
    title: "PA/SA Recruitment 2026 results declared",
    body: "Results for PA/SA 2025 recruitment declared. 1,247 candidates selected across 17 circles. Check India Post website.",
    category: "recruitment",
    priority: "high",
    publishedAt: "2026-04-20",
    audience: "aspirants",
    source: "Recruitment Cell",
  },
  {
    id: "n-recruit-3",
    title: "MTS Recruitment 2026 — applications open",
    body: "Direct recruitment for MTS in 17 circles. Total vacancies: 4,885. Last date: 15 August 2026. Application fee: ₹100. Age limit: 18-25 years (relaxation as per rules).",
    category: "recruitment",
    priority: "high",
    publishedAt: "2026-06-01",
    audience: "aspirants",
    source: "DE Section, Directorate",
  },
  {
    id: "n-recruit-4",
    title: "GDS Recruitment 2026 — Cycle 4 notification",
    body: "Gramin Dak Sevak recruitment notification for 21,213 vacancies across all circles. Online application portal opens 1 June 2026.",
    category: "recruitment",
    priority: "high",
    publishedAt: "2026-05-25",
    audience: "aspirants",
    source: "GDS Online Engagement Portal",
  },
  // DEPARTMENT ORDERS
  {
    id: "n-order-1",
    title: "DARPAN 2.0 Phase 5 — AI-powered mail tracking",
    body: "Phase 5 expands to remaining 30,000 BOs with AI-powered mail tracking, voice-assisted transactions, and offline UPI payments.",
    category: "department_order",
    priority: "normal",
    publishedAt: "2026-02-15",
    audience: "employees",
    source: "IT Modernization Division",
  },
  {
    id: "n-order-2",
    title: "Transfer & Posting Policy Amendment 2026",
    body: "Order No. 9-23/2026-SPB-II — Amendments to existing transfer policy. Hard station tenure reduced from 5 to 3 years. Effective immediately.",
    category: "department_order",
    priority: "high",
    publishedAt: "2026-06-08",
    audience: "employees",
    source: "SPB-II Section, Directorate",
  },
  {
    id: "n-order-3",
    title: "Annual Property Return — Last date 31 July 2026",
    body: "All Group A, B, C officials to file Annual Property Return for FY 2025-26 by 31 July 2026. Online submission via HRMS portal mandatory.",
    category: "department_order",
    priority: "high",
    publishedAt: "2026-06-10",
    audience: "employees",
    source: "Vigilance Section",
  },
  {
    id: "n-order-4",
    title: "PLI/RPLI New Policy Launch — Whole Life Assurance Plus",
    body: "New policy variant WLA-Plus launched effective 1 June 2026. Enhanced sum assured up to ₹15 lakh. Agent commission revised.",
    category: "department_order",
    priority: "normal",
    publishedAt: "2026-05-28",
    audience: "employees",
    source: "PLI Directorate",
  },
  // CIRCLE NOTIFICATIONS
  {
    id: "n-circle-1",
    title: "Maharashtra Circle — Local Body Holiday List 2026",
    body: "CPMG Maharashtra has notified additional local holidays for specific districts. Srinagar (Pune): 28 Aug (Ganesh Chaturthi). Nagpur: 14 Oct (Dussehra). Verify circle office circular.",
    category: "circle",
    priority: "normal",
    publishedAt: "2026-06-12",
    audience: "employees",
    source: "CPMG Maharashtra",
    circle: "Maharashtra",
  },
  {
    id: "n-circle-2",
    title: "Kerala Circle — Cyclone Warning Protocol Activated",
    body: "All post offices in coastal Kerala (Trivandrum, Kollam, Alappuzha, Ernakulam) to follow monsoon emergency protocol. Mail dispatch suspended during Red Alert.",
    category: "circle",
    priority: "critical",
    publishedAt: "2026-06-18",
    audience: "employees",
    source: "CPMG Kerala",
    circle: "Kerala",
  },
  {
    id: "n-circle-3",
    title: "Delhi Circle — New POSB Cash Limit Revised",
    body: "Single transaction cash limit at HO counters raised to ₹2,00,000. SPM/ASPM authorized to approve transactions up to ₹50,000.",
    category: "circle",
    priority: "normal",
    publishedAt: "2026-06-05",
    audience: "employees",
    source: "CPMG Delhi",
    circle: "Delhi",
  },
  // ARCHIVES (older)
  {
    id: "n-arch-1",
    title: "SB Order 09/2026 — Interest rate revision Q4 FY26",
    body: "Earlier revision effective 1 April 2026. SSY was 8.2% (now 8.3%). SCSS was 8.1% (now 8.2%). For historical records.",
    category: "archive",
    priority: "low",
    publishedAt: "2026-03-15",
    audience: "employees",
    source: "Directorate SB Section",
  },
  {
    id: "n-arch-2",
    title: "PO Guide Part I — Updated Edition Released 2025",
    body: "Latest edition (2025) of Post Office Guide Part I released. All officials to update their copies. Available on India Post website.",
    category: "archive",
    priority: "low",
    publishedAt: "2025-12-01",
    audience: "employees",
    source: "Publications Division",
  },
  {
    id: "n-arch-3",
    title: "Foundation Day — 1 October 2025 (170 years of India Post)",
    body: "India Post celebrated 170 years of service on 1 October 2025. Special cancellations issued. CPMG addresses to staff across circles.",
    category: "archive",
    priority: "low",
    publishedAt: "2025-10-01",
    audience: "all",
    source: "Directorate",
  },
];

// Helper: notifications sorted newest first
export const sortedNotifications = [...notifications].sort(
  (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
);

// Helper: filter by category
export function getNotificationsByCategory(cat: Notification["category"]): Notification[] {
  return sortedNotifications.filter((n) => n.category === cat);
}

// Helper: category metadata
export const notificationCategories: Array<{ id: Notification["category"]; label: string; description: string }> = [
  { id: "latest", label: "Latest Notifications", description: "Last 30 days · critical updates" },
  { id: "recruitment", label: "Recruitment Notifications", description: "Exam notifications & results" },
  { id: "department_order", label: "Department Orders", description: "Policy & procedural orders" },
  { id: "circle", label: "Circle Notifications", description: "Circle-specific updates" },
  { id: "archive", label: "Archives", description: "Historical records" },
];

// ============================================================================
// KNOWLEDGE GRAPH (sample graph data for visualization)
// ============================================================================

export interface GraphNode {
  id: string;
  type: "Manual" | "Rule" | "Circular" | "Topic" | "Question" | "Exam" | "Notification" | "Product" | "Claim";
  label: string;
  refId?: string;
  x?: number;
  y?: number;
}

export interface GraphEdge {
  source: string;
  target: string;
  relation: "CONTAINS" | "REFERENCED_IN" | "APPEARS_IN" | "BELONGS_TO" | "UPDATES" | "RELATED_TO" | "SIMILAR_TO" | "GOVERNED_BY" | "HAS_CLAIM" | "AFFECTED_BY" | "REQUIRES" | "BASED_ON";
}

export const graphNodes: GraphNode[] = [
  { id: "n-manual-po1", type: "Manual", label: "PO Guide I" },
  { id: "n-manual-po2", type: "Manual", label: "PO Guide II" },
  { id: "n-manual-vol5", type: "Manual", label: "Manual Vol V" },
  { id: "n-manual-vol6", type: "Manual", label: "Manual Vol VI" },
  { id: "n-manual-vol7", type: "Manual", label: "Manual Vol VII" },
  { id: "n-manual-vol8", type: "Manual", label: "Manual Vol VIII" },
  { id: "n-manual-it", type: "Manual", label: "IT Modernization 2.0" },
  { id: "n-manual-sb", type: "Manual", label: "SB Manual" },
  { id: "n-manual-pli", type: "Manual", label: "PLI Rules" },
  { id: "n-rule-38", type: "Rule", label: "Rule 38" },
  { id: "n-rule-fr22b", type: "Rule", label: "FR 22-B" },
  { id: "n-rule-reg", type: "Rule", label: "PO Guide I §127" },
  { id: "n-rule-comp", type: "Rule", label: "PO Guide I §195" },
  { id: "n-rule-pen", type: "Rule", label: "CCS Pen. R.49" },
  { id: "n-rule-sb", type: "Rule", label: "SB Rule 7" },
  { id: "n-cir-1", type: "Circular", label: "SB Order 17/2025" },
  { id: "n-cir-2", type: "Circular", label: "Estt. 12/2025" },
  { id: "n-cir-3", type: "Circular", label: "IT 23/2025" },
  { id: "n-cir-4", type: "Circular", label: "Mail 09/2025" },
  { id: "n-topic-parcel", type: "Topic", label: "Parcels" },
  { id: "n-topic-reg", type: "Topic", label: "Registration" },
  { id: "n-topic-pension", type: "Topic", label: "Pension" },
  { id: "n-topic-sb", type: "Topic", label: "Savings Bank" },
  { id: "n-topic-mnop", type: "Topic", label: "MNOP" },
  { id: "n-q-1", type: "Question", label: "Q: Parcel weight" },
  { id: "n-q-3", type: "Question", label: "Q: Compensation" },
  { id: "n-q-5", type: "Question", label: "Q: Pension service" },
  { id: "n-q-6", type: "Question", label: "Q: SB interest rate" },
  { id: "n-q-13", type: "Question", label: "Q: MNOP full form" },
  { id: "n-exam-ip", type: "Exam", label: "IP Exam" },
  { id: "n-exam-asp", type: "Exam", label: "ASP Exam" },
  { id: "n-exam-pa", type: "Exam", label: "PA Exam" },
  // NEW: Product nodes
  { id: "n-prod-sb", type: "Product", label: "Savings A/c" },
  { id: "n-prod-rd", type: "Product", label: "RD" },
  { id: "n-prod-td", type: "Product", label: "TD" },
  { id: "n-prod-mis", type: "Product", label: "MIS" },
  { id: "n-prod-scss", type: "Product", label: "SCSS" },
  { id: "n-prod-nsc", type: "Product", label: "NSC" },
  { id: "n-prod-kvp", type: "Product", label: "KVP" },
  { id: "n-prod-ssa", type: "Product", label: "SSA" },
  { id: "n-prod-pli", type: "Product", label: "PLI" },
  { id: "n-prod-rpli", type: "Product", label: "RPLI" },
  // NEW: Claim nodes
  { id: "n-claim-sb-death", type: "Claim", label: "SB Death Claim" },
  { id: "n-claim-rd-mat", type: "Claim", label: "RD Maturity" },
  { id: "n-claim-td-mat", type: "Claim", label: "TD Maturity" },
  { id: "n-claim-mis-mat", type: "Claim", label: "MIS Maturity" },
  { id: "n-claim-nsc-mat", type: "Claim", label: "NSC Maturity" },
  { id: "n-claim-nsc-death", type: "Claim", label: "NSC Death Claim" },
  { id: "n-claim-kvp-mat", type: "Claim", label: "KVP Maturity" },
  { id: "n-claim-pli-death", type: "Claim", label: "PLI Death Claim" },
  { id: "n-claim-pli-mat", type: "Claim", label: "PLI Maturity" },
  { id: "n-claim-pli-surr", type: "Claim", label: "PLI Surrender" },
  { id: "n-claim-rpli-death", type: "Claim", label: "RPLI Death Claim" },
];

export const graphEdges: GraphEdge[] = [
  // Manual contains Rule
  { source: "n-manual-vol8", target: "n-rule-38", relation: "CONTAINS" },
  { source: "n-manual-vol8", target: "n-rule-pen", relation: "CONTAINS" },
  { source: "n-manual-po1", target: "n-rule-reg", relation: "CONTAINS" },
  { source: "n-manual-po1", target: "n-rule-comp", relation: "CONTAINS" },
  { source: "n-manual-sb", target: "n-rule-sb", relation: "CONTAINS" },
  // Rule referenced in Circular
  { source: "n-cir-1", target: "n-rule-sb", relation: "UPDATES" },
  { source: "n-cir-2", target: "n-rule-pen", relation: "UPDATES" },
  // Rule appears in Question
  { source: "n-rule-reg", target: "n-q-3", relation: "APPEARS_IN" },
  { source: "n-rule-pen", target: "n-q-5", relation: "APPEARS_IN" },
  { source: "n-rule-sb", target: "n-q-6", relation: "APPEARS_IN" },
  // Topic relates to Manual
  { source: "n-manual-po1", target: "n-topic-parcel", relation: "CONTAINS" },
  { source: "n-manual-po1", target: "n-topic-reg", relation: "CONTAINS" },
  { source: "n-manual-vol8", target: "n-topic-pension", relation: "CONTAINS" },
  { source: "n-manual-sb", target: "n-topic-sb", relation: "CONTAINS" },
  { source: "n-manual-it", target: "n-topic-mnop", relation: "RELATED_TO" },
  // Question belongs to Topic
  { source: "n-q-1", target: "n-topic-parcel", relation: "BELONGS_TO" },
  { source: "n-q-3", target: "n-topic-reg", relation: "BELONGS_TO" },
  { source: "n-q-5", target: "n-topic-pension", relation: "BELONGS_TO" },
  { source: "n-q-6", target: "n-topic-sb", relation: "BELONGS_TO" },
  { source: "n-q-13", target: "n-topic-mnop", relation: "BELONGS_TO" },
  // Question belongs to Exam
  { source: "n-q-3", target: "n-exam-ip", relation: "BELONGS_TO" },
  { source: "n-q-5", target: "n-exam-ip", relation: "BELONGS_TO" },
  { source: "n-q-6", target: "n-exam-pa", relation: "BELONGS_TO" },
  { source: "n-q-13", target: "n-exam-asp", relation: "BELONGS_TO" },
  // Rule-rule relations
  { source: "n-rule-38", target: "n-rule-fr22b", relation: "RELATED_TO" },
  // Circular to Exam
  { source: "n-cir-4", target: "n-exam-asp", relation: "RELATED_TO" },
  // NEW: Product governed by Manual
  { source: "n-prod-sb", target: "n-manual-sb", relation: "GOVERNED_BY" },
  { source: "n-prod-rd", target: "n-manual-sb", relation: "GOVERNED_BY" },
  { source: "n-prod-td", target: "n-manual-sb", relation: "GOVERNED_BY" },
  { source: "n-prod-mis", target: "n-manual-sb", relation: "GOVERNED_BY" },
  { source: "n-prod-scss", target: "n-manual-sb", relation: "GOVERNED_BY" },
  { source: "n-prod-nsc", target: "n-manual-sb", relation: "GOVERNED_BY" },
  { source: "n-prod-kvp", target: "n-manual-sb", relation: "GOVERNED_BY" },
  { source: "n-prod-ssa", target: "n-manual-sb", relation: "GOVERNED_BY" },
  { source: "n-prod-pli", target: "n-manual-pli", relation: "GOVERNED_BY" },
  { source: "n-prod-rpli", target: "n-manual-pli", relation: "GOVERNED_BY" },
  // NEW: Product affected by Circular
  { source: "n-prod-sb", target: "n-cir-1", relation: "AFFECTED_BY" },
  { source: "n-prod-rd", target: "n-cir-1", relation: "AFFECTED_BY" },
  { source: "n-prod-ssa", target: "n-cir-1", relation: "AFFECTED_BY" },
  // NEW: Product has Claim
  { source: "n-prod-sb", target: "n-claim-sb-death", relation: "HAS_CLAIM" },
  { source: "n-prod-rd", target: "n-claim-rd-mat", relation: "HAS_CLAIM" },
  { source: "n-prod-td", target: "n-claim-td-mat", relation: "HAS_CLAIM" },
  { source: "n-prod-mis", target: "n-claim-mis-mat", relation: "HAS_CLAIM" },
  { source: "n-prod-nsc", target: "n-claim-nsc-mat", relation: "HAS_CLAIM" },
  { source: "n-prod-nsc", target: "n-claim-nsc-death", relation: "HAS_CLAIM" },
  { source: "n-prod-kvp", target: "n-claim-kvp-mat", relation: "HAS_CLAIM" },
  { source: "n-prod-pli", target: "n-claim-pli-death", relation: "HAS_CLAIM" },
  { source: "n-prod-pli", target: "n-claim-pli-mat", relation: "HAS_CLAIM" },
  { source: "n-prod-pli", target: "n-claim-pli-surr", relation: "HAS_CLAIM" },
  { source: "n-prod-rpli", target: "n-claim-rpli-death", relation: "HAS_CLAIM" },
  // NEW: Claim requires Rule
  { source: "n-claim-sb-death", target: "n-rule-sb", relation: "REQUIRES" },
  { source: "n-claim-pli-death", target: "n-manual-pli", relation: "BASED_ON" },
  { source: "n-claim-rpli-death", target: "n-manual-pli", relation: "BASED_ON" },
  // NEW: Product related to Topic
  { source: "n-prod-sb", target: "n-topic-sb", relation: "RELATED_TO" },
  { source: "n-prod-ssa", target: "n-topic-sb", relation: "RELATED_TO" },
];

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
];

// PLI/RPLI approximate premium rates (per ₹1000 SA per year) by age band
export interface PLIRate {
  ageBand: string;
  WLA: number; // Whole Life Assurance
  EA: number; // Endowment Assurance
  AEA: number; // Anticipated Endowment Assurance
}

export const pliRateTable: PLIRate[] = [
  { ageBand: "20-25", WLA: 18, EA: 50, AEA: 56 },
  { ageBand: "26-30", WLA: 20, EA: 53, AEA: 59 },
  { ageBand: "31-35", WLA: 23, EA: 57, AEA: 63 },
  { ageBand: "36-40", WLA: 27, EA: 62, AEA: 68 },
  { ageBand: "41-45", WLA: 32, EA: 68, AEA: 74 },
  { ageBand: "46-50", WLA: 38, EA: 76, AEA: 82 },
];

// ============================================================================
// ADMIN STATS
// ============================================================================

export const adminStats = {
  totalUsers: 12450,
  activeUsers: 8932,
  totalQuestions: 4827,
  approvedQuestions: 3921,
  pendingQuestions: 906,
  totalManuals: manuals.length,
  totalCirculars: circulars.length,
  totalMockAttempts: 28456,
  aiQueriesToday: 3421,
  aiQueriesThisMonth: 89234,
  topCircles: [
    { code: "TN", users: 1842 },
    { code: "MH", users: 1620 },
    { code: "UP", users: 1480 },
    { code: "KA", users: 1290 },
    { code: "AP", users: 1150 },
  ] as { code: string; users: number }[],
  systemHealth: {
    apiLatency: "142ms",
    uptime: "99.97%",
    errorRate: "0.03%",
    activeSessions: 842,
  },
  recentAuditLogs: [
    { id: "a1", user: "Admin CP", action: "circular.publish", resource: "SB Order 17/2025", ts: "2025-06-30 14:23" },
    { id: "a2", user: "KM Ramesh", action: "question.create", resource: "DAK-Q-2025-0020", ts: "2025-06-30 13:48" },
    { id: "a3", user: "Admin CP", action: "user.role_change", resource: "emp_32891 → TRAINER", ts: "2025-06-30 11:15" },
    { id: "a4", user: "Trainer Anu", action: "mocktest.publish", resource: "IP Mock Test #42", ts: "2025-06-30 10:02" },
    { id: "a5", user: "System", action: "ai.config_update", resource: "RAG temperature 0.6→0.5", ts: "2025-06-30 09:30" },
  ],
};

// ============================================================================
// FLASHCARDS
// ============================================================================

export interface Flashcard {
  id: string;
  category: string;
  front: string;
  back: string;
  difficulty: "Easy" | "Medium" | "Hard";
  source: string;
}

export const flashcards: Flashcard[] = [
  { id: "fc-1", category: "Postal Operations", front: "Max weight of an inland parcel (PO Guide I)?", back: "20 kg (up to 35 kg with Circle Head approval)", difficulty: "Easy", source: "PO Guide I §168" },
  { id: "fc-2", category: "Postal Operations", front: "Expand MNOP.", back: "Mail Network Optimization Project — optimizes mail routes, reduces transit time.", difficulty: "Medium", source: "Cir. Mail 09/2025" },
  { id: "fc-3", category: "IT Modernization", front: "What does DARPAN stand for?", back: "Digital Advancement of Rural Post Office for a New India — rural ICT project.", difficulty: "Medium", source: "IT Modernization 2.0" },
  { id: "fc-4", category: "IT Modernization", front: "When was IPPB launched?", back: "1 September 2018. 100% GoI-owned payments bank under DoP.", difficulty: "Easy", source: "IT Modernization 2.0" },
  { id: "fc-5", category: "Financial Services", front: "What is AePS?", back: "Aadhaar Enabled Payment System — basic banking via Aadhaar + biometric, at IPPB.", difficulty: "Medium", source: "IPPB framework" },
  { id: "fc-6", category: "Financial Services", front: "When was PLI introduced?", back: "1 February 1884 — oldest life insurance scheme in India.", difficulty: "Hard", source: "PLI Rules" },
  { id: "fc-7", category: "Financial Services", front: "List small savings schemes at POs.", back: "SB, RD, TD, MIS, SCSS, NSC, KVP, PPF, SSY — 9 schemes operated by DoP.", difficulty: "Hard", source: "SB Manual" },
  { id: "fc-8", category: "Administration", front: "Minimum service for full pension?", back: "20 years (post-6th CPC). 10-20 yrs: proportionate. 50% of last 10 mo avg pay.", difficulty: "Hard", source: "CCS Pen. R.49" },
  { id: "fc-9", category: "Administration", front: "Expand CPGRAMS.", back: "Centralized Public Grievance Redress and Monitoring System.", difficulty: "Medium", source: "Public Administration" },
  { id: "fc-10", category: "Administration", front: "Which Act enables seeking info from India Post?", back: "Right to Information (RTI) Act, 2005. APIO at every PO.", difficulty: "Easy", source: "RTI Act 2005" },
  { id: "fc-11", category: "International Post", front: "Where is UPU HQ?", back: "Bern, Switzerland. India member since 1876.", difficulty: "Medium", source: "PO Guide II" },
  { id: "fc-12", category: "International Post", front: "Role of CSI in IT Modernization?", back: "Core System Integrator — single integrated counter/back-office/finance platform.", difficulty: "Hard", source: "IT Modernization 2.0" },
  { id: "fc-13", category: "Savings Bank", front: "SSY interest rate Q1 FY27?", back: "8.3% p.a. (revised). Min ₹250, max ₹1.5L/yr. 21-yr tenure.", difficulty: "Easy", source: "SB Manual" },
  { id: "fc-14", category: "Savings Bank", front: "MIS max investment (single)?", back: "₹9 lakh single / ₹15 lakh joint. 7.5% monthly payout. 5-yr tenure.", difficulty: "Medium", source: "MIS Rule 4" },
  { id: "fc-15", category: "Mail Operations", front: "Rule 38 — minimum service for own-request transfer?", back: "5 years regular service. No discipline cases. Seniority reset to bottom.", difficulty: "Medium", source: "Rule 38, PM Vol VIII" },
  { id: "fc-16", category: "2026 Updates", front: "RD interest rate Q1 FY27 (SB Order 09/2026)?", back: "6.8% p.a. (up from 6.7% in Q2 FY26). Compounded quarterly.", difficulty: "Easy", source: "SB Order 09/2026" },
  { id: "fc-17", category: "2026 Updates", front: "MIS interest rate Q1 FY27?", back: "7.5% p.a. (up from 7.4% in Q2 FY26). Monthly payout.", difficulty: "Easy", source: "SB Order 09/2026" },
  { id: "fc-18", category: "2026 Updates", front: "PLI Bonus 2025-26 rates?", back: "WLA ₹85, EA ₹80, AEA ₹75 per ₹1000 SA (all increased from 2024-25).", difficulty: "Medium", source: "PLI Bonus Declaration 2025-26" },
  { id: "fc-19", category: "2026 Updates", front: "DARPAN 2.0 Phase 5 new features?", back: "AI-powered mail tracking, voice-assisted transactions in local languages, offline UPI payments. Covers 30,000 BOs.", difficulty: "Medium", source: "DARPAN 2.0 Phase 5, 2026" },
  { id: "fc-20", category: "2026 Updates", front: "LDCE PASA 2026 exam date?", back: "21 June 2026 (Sunday). Notification RE/1-12/2026 by Karnataka Circle. Apps close 29 May 2026.", difficulty: "Easy", source: "RE/1-12/2026" },
  { id: "fc-21", category: "Exam Materials", front: "Registration fee for first 500g (2026 tariff)?", back: "₹45 (in addition to postage). Receipt with registration number issued. PO Guide I §127.", difficulty: "Easy", source: "PO Guide I §127" },
  { id: "fc-22", category: "Exam Materials", front: "DEST requirement for PA/SA exam?", back: "1000 key depressions (+5% tolerance) in 15 minutes on computer. Qualifying only — marks not counted for merit.", difficulty: "Medium", source: "DoP letter 17-08/2018-SPB-I" },
  { id: "fc-23", category: "Exam Materials", front: "SCSS max investment (Budget 2023)?", back: "₹30 lakh (raised from ₹15 lakh). 8.2% p.a. quarterly payout. Age 60+. 5-yr extendable by 3 yrs. 80C eligible.", difficulty: "Easy", source: "SCSS Rules; Budget 2023" },
  { id: "fc-24", category: "Exam Materials", front: "SSA account tenure?", back: "21 years from opening. Deposits for 15 years. Interest continues till 21 yrs. Premature: marriage after 18, education withdrawal 50% after 18.", difficulty: "Medium", source: "SSA Rules 2016" },
  { id: "fc-25", category: "Exam Materials", front: "Compensation for loss of ordinary registered article?", back: "₹100 + refund of registration fee. For insured articles: up to insured value. Claim within 1 year. PO Guide I §195.", difficulty: "Medium", source: "PO Guide I §195" },
  { id: "fc-26", category: "Exam Materials", front: "Premature closure of RD — what rate of interest?", back: "SB rate (4% p.a.) for the ENTIRE period — not RD rate. RD must be 3+ years old. Exception: death before 3 years.", difficulty: "Hard", source: "RD Rules; PO Guide I" },
  { id: "fc-27", category: "Exam Materials", front: "MIS premature closure penalty?", back: "1-3 years: 2% of deposit deducted. 3-5 years: 1% deducted. Before 1 year: NOT allowed (except death).", difficulty: "Medium", source: "MIS Rules" },
  { id: "fc-28", category: "Exam Materials", front: "PLI surrender — minimum policy age?", back: "3 years. Surrender value = percentage of premiums paid. Loan available after 1 year (better alternative).", difficulty: "Hard", source: "PLI Rules 2011" },
  { id: "fc-29", category: "Exam Materials", front: "TD premature closure — before 6 months?", back: "NO interest paid. After 6 months: SB rate (4%) for entire period. 5-year TD qualifies for 80C.", difficulty: "Medium", source: "TD Rules" },
  { id: "fc-30", category: "Exam Materials", front: "KVP — when does money double?", back: "115 months (9 years 7 months) at 7.5% p.a. Premature encashment after 2 years 6 months. No 80C.", difficulty: "Easy", source: "KVP Rules" },
];

// ============================================================================
// STUDY TIPS
// ============================================================================

export interface StudyTip {
  id: string;
  exam: string;
  category: "Preparation Strategy" | "Time Management" | "Subject Mastery" | "Exam Day Tips";
  tip: string;
}

export const studyTips: StudyTip[] = [
  { id: "t1", exam: "All", category: "Preparation Strategy", tip: "Start with PO Guide Part I — highest weightage across all postal exams. Foundation for all postal knowledge." },
  { id: "t2", exam: "All", category: "Preparation Strategy", tip: "Maintain a 'Postal Diary' — note every rule, manual reference, circular. Hand-written notes improve retention by 40%." },
  { id: "t3", exam: "MTS", category: "Time Management", tip: "Allocate 60% time to Postal Knowledge, 25% to GK, 15% to Maths. Postal syllabus is your scoring edge." },
  { id: "t4", exam: "PA", category: "Subject Mastery", tip: "Practice 50 reasoning questions daily. Coding-decoding, syllogism, series are highest-scoring." },
  { id: "t5", exam: "IP", category: "Preparation Strategy", tip: "Master Manual Vol V, VI, VII, VIII. Read each 3 times — understanding, noting, revision." },
  { id: "t6", exam: "IP", category: "Subject Mastery", tip: "For descriptive papers: Introduction → Main Content → Conclusion. Use diagrams/flowcharts." },
  { id: "t7", exam: "ASP", category: "Preparation Strategy", tip: "ASP tests administrative aptitude. Read Indian Polity (Laxmikanth) + 2nd ARC reports." },
  { id: "t8", exam: "All", category: "Exam Day Tips", tip: "Reach centre 60 min early. Carry 2 photos, Aadhaar, admit card, blue/black pen. Avoid last-minute discussion." },
  { id: "t9", exam: "All", category: "Exam Day Tips", tip: "Attempt easy questions first. Mark doubtful ones for review. Don't spend >90s on a question in first pass." },
  { id: "t10", exam: "All", category: "Time Management", tip: "Pomodoro: 25 min focus + 5 min break. After 4 cycles, take 30-min break. Maximizes retention." },
  { id: "t11", exam: "All", category: "Preparation Strategy", tip: "For 2026 exams, focus on SB Order 09/2026 (Q1 FY27 rate changes). RD 6.8%, MIS 7.5%, TD 7.0-7.6% — these are high-probability questions." },
  { id: "t12", exam: "PA", category: "Subject Mastery", tip: "PA/SA 2026: Reasoning is the highest-scoring section. Practice coding-decoding (letter shift +1), syllogism, and series daily. 50 questions/day = 80%+ accuracy." },
  { id: "t13", exam: "IP", category: "Preparation Strategy", tip: "IP 2026: LDCE PASA notification (RE/1-12/2026) is critical. Know the exam date (21 June 2026), eligibility (Rule 38 — 5 years service), and syllabus structure (Annexure C)." },
  { id: "t14", exam: "MTS", category: "Exam Day Tips", tip: "MTS 2026: Paper I is same structure as Postman/Mail Guard (Annexure A). Focus on PO Guide Part I (60 marks) — it's 60% of the total. Master registration, parcels, and postal articles." },
  { id: "t15", exam: "POSTMAN_MG", category: "Subject Mastery", tip: "Postman/Mail Guard 2026: Paper I has 75 MCQs in 90 min (150 marks). Postal Manual Vol V is 67% weightage. Study delivery rules, refusal, redirection, e-MO payment thoroughly." },
  { id: "t16", exam: "All", category: "Preparation Strategy", tip: "2026 Update: DARPAN 2.0 Phase 5 introduces AI-powered mail tracking, voice-assisted transactions, and offline UPI. This is a high-probability question for IT Modernization section." },
  { id: "t17", exam: "ASP", category: "Subject Mastery", tip: "ASP 2026: Read 2nd ARC reports on administrative reforms. Understand CPGRAMS integration, RTI Act 2005, and IPPB's role in financial inclusion. These are essay topics." },
  { id: "t18", exam: "All", category: "Time Management", tip: "Mock test strategy: Take 1 full mock test every 3 days in the last month. Analyze every wrong answer — understand WHY you got it wrong. Track weak topics for targeted revision." },
  { id: "t19", exam: "All", category: "Exam Day Tips", tip: "PLI Bonus 2025-26: WLA ₹85, EA ₹80, AEA ₹75 per ₹1000 SA (increased from 2024-25). RPLI: WLA ₹80, EA ₹75, AEA ₹70. Memorize these — high-frequency numerical question." },
  { id: "t20", exam: "All", category: "Preparation Strategy", tip: "DEST preparation: Practice typing 15 minutes daily on a computer. Target: 1000+ key depressions in 15 min. Use typing test apps. DEST is qualifying but failing it = disqualification despite good Paper I score." },
];

// ============================================================================
// AGGREGATE STATS
// ============================================================================

export const platformStats = {
  exams: exams.length,
  manuals: manuals.length,
  rules: rules.length,
  circulars: circulars.length,
  questions: questions.length,
  flashcards: flashcards.length,
  circles: postalCircles.length,
  studyTips: studyTips.length,
  graphNodes: graphNodes.length,
  graphEdges: graphEdges.length,
  schemes: schemes.length,
  // NEW: Question Intelligence stats
  questionsWithIntelligence: questions.filter((q) => q.difficultyScore !== undefined).length,
  questionsWithSourceCircular: questions.filter((q) => q.sourceCircularId).length,
  avgDifficultyScore: Math.round(questions.reduce((s, q) => s + (q.difficultyScore || 50), 0) / questions.length),
  avgFrequencyScore: Math.round(questions.reduce((s, q) => s + q.frequencyScore, 0) / questions.length),
  avgImportanceScore: Math.round(questions.reduce((s, q) => s + q.importanceScore, 0) / questions.length),
  avgExamProbability: Math.round(questions.reduce((s, q) => s + q.examProbability, 0) / questions.length),
  highImportanceQuestions: questions.filter((q) => q.importanceScore >= 85).length,
  highFrequencyQuestions: questions.filter((q) => q.frequencyScore >= 80).length,
};

// ============================================================================
// QUESTION INTELLIGENCE — derived analytics (computed from questions array)
// ============================================================================

export interface IntelligenceMatrixCell {
  examCode: string;
  examName: string;
  avgDifficulty: number;
  avgFrequency: number;
  avgImportance: number;
  avgProbability: number;
  questionCount: number;
  topQuestionId?: string;
  topQuestionText?: string;
  topImportance?: number;
}

export interface CircleIntelligenceRow {
  circleCode: string;
  circleName: string;
  questionCount: number;
  avgImportance: number;
  avgFrequency: number;
  highPriorityCount: number; // importance >= 85
}

export interface TopicIntelligenceRow {
  topic: string;
  subject: string;
  questionCount: number;
  avgDifficulty: number;
  avgFrequency: number;
  avgImportance: number;
  avgProbability: number;
  trend: "up" | "stable" | "down";
}

export interface QuestionIntelligenceLog {
  id: string;
  questionId: string;
  difficultyScore: number;
  frequencyScore: number;
  importanceScore: number;
  examProbability: number;
  scoringModel: string;
  scoringVersion: number;
  scoredAt: string;
  reason: "manual" | "scheduled" | "new_circular" | "exam_pattern_change" | "bulk_import";
  note?: string;
  triggerCircularNo?: string;
}

// Compute intelligence matrix per exam
export const intelligenceMatrix: IntelligenceMatrixCell[] = exams.map((exam) => {
  const eq = questions.filter((q) => q.examCodes.includes(exam.code));
  const count = eq.length;
  if (count === 0) {
    return {
      examCode: exam.code,
      examName: exam.shortName,
      avgDifficulty: 0,
      avgFrequency: 0,
      avgImportance: 0,
      avgProbability: 0,
      questionCount: 0,
    };
  }
  const top = eq.reduce((top, q) => (q.importanceScore > (top?.importanceScore || 0) ? q : top), eq[0]);
  return {
    examCode: exam.code,
    examName: exam.shortName,
    avgDifficulty: Math.round(eq.reduce((s, q) => s + (q.difficultyScore || 50), 0) / count),
    avgFrequency: Math.round(eq.reduce((s, q) => s + q.frequencyScore, 0) / count),
    avgImportance: Math.round(eq.reduce((s, q) => s + q.importanceScore, 0) / count),
    avgProbability: Math.round(eq.reduce((s, q) => s + q.examProbability, 0) / count),
    questionCount: count,
    topQuestionId: top.id,
    topQuestionText: top.question.slice(0, 80) + (top.question.length > 80 ? "..." : ""),
    topImportance: top.importanceScore,
  };
});

// Compute circle-wise intelligence
export const circleIntelligence: CircleIntelligenceRow[] = postalCircles
  .map((c) => {
    const cq = questions.filter((q) => q.circle === c.code || q.circle === null);
    const count = cq.length;
    return {
      circleCode: c.code,
      circleName: c.name,
      questionCount: count,
      avgImportance: count > 0 ? Math.round(cq.reduce((s, q) => s + q.importanceScore, 0) / count) : 0,
      avgFrequency: count > 0 ? Math.round(cq.reduce((s, q) => s + q.frequencyScore, 0) / count) : 0,
      highPriorityCount: cq.filter((q) => q.importanceScore >= 85).length,
    };
  })
  .filter((r) => r.questionCount > 0)
  .sort((a, b) => b.questionCount - a.questionCount)
  .slice(0, 10);

// Compute topic-wise intelligence
export const topicIntelligence: TopicIntelligenceRow[] = (() => {
  const map = new Map<string, { subject: string; questions: Question[] }>();
  questions.forEach((q) => {
    const key = q.topic;
    if (!map.has(key)) map.set(key, { subject: q.subject, questions: [] });
    map.get(key)!.questions.push(q);
  });
  return Array.from(map.entries())
    .map(([topic, { subject, questions: qs }]) => {
      const count = qs.length;
      return {
        topic,
        subject,
        questionCount: count,
        avgDifficulty: Math.round(qs.reduce((s, q) => s + (q.difficultyScore || 50), 0) / count),
        avgFrequency: Math.round(qs.reduce((s, q) => s + q.frequencyScore, 0) / count),
        avgImportance: Math.round(qs.reduce((s, q) => s + q.importanceScore, 0) / count),
        avgProbability: Math.round(qs.reduce((s, q) => s + q.examProbability, 0) / count),
        trend: (qs.reduce((s, q) => s + q.frequencyScore, 0) / count > 75 ? "up" : "stable") as "up" | "stable" | "down",
      };
    })
    .sort((a, b) => b.avgImportance - a.avgImportance);
})();

// Sample intelligence logs (audit trail of AI rescoring events)
export const intelligenceLogs: QuestionIntelligenceLog[] = [
  {
    id: "il-1",
    questionId: "DAK-Q-2025-0006",
    difficultyScore: 35,
    frequencyScore: 92,
    importanceScore: 95,
    examProbability: 88,
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    scoredAt: "2026-06-22T10:30:00Z",
    reason: "new_circular",
    note: "Rescored after SB Order 09/2026 revised SSY rate to 8.3%. High probability of appearing in PA/SA 2026.",
    triggerCircularNo: "SB Order 09/2026",
  },
  {
    id: "il-2",
    questionId: "DAK-Q-2025-0008",
    difficultyScore: 55,
    frequencyScore: 90,
    importanceScore: 95,
    examProbability: 85,
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    scoredAt: "2026-06-22T10:31:00Z",
    reason: "new_circular",
    note: "Rescored after IT 23/2025 announced DARPAN 2.0 Phase 4. DARPAN is now a top-3 IT topic.",
    triggerCircularNo: "IT 23/2025",
  },
  {
    id: "il-3",
    questionId: "DAK-Q-2025-0013",
    difficultyScore: 40,
    frequencyScore: 88,
    importanceScore: 90,
    examProbability: 82,
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    scoredAt: "2026-06-22T10:32:00Z",
    reason: "new_circular",
    note: "Rescored after Mail 09/2025 launched MNOP Phase 3. MNOP full-form now a high-frequency question.",
    triggerCircularNo: "Mail 09/2025",
  },
  {
    id: "il-4",
    questionId: "DAK-Q-2025-0009",
    difficultyScore: 65,
    frequencyScore: 82,
    importanceScore: 88,
    examProbability: 70,
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    scoredAt: "2026-06-22T10:33:00Z",
    reason: "new_circular",
    note: "Rescored after RE/1-12/2026 LDCE PASA notification. Rule 38 eligibility confirmed for Postman/Mail Guard/MTS/GDS.",
    triggerCircularNo: "RE/1-12/2026",
  },
  {
    id: "il-5",
    questionId: "DAK-Q-2025-0001",
    difficultyScore: 60,
    frequencyScore: 85,
    importanceScore: 90,
    examProbability: 78,
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    scoredAt: "2026-06-21T02:00:00Z",
    reason: "scheduled",
    note: "Weekly scheduled rescoring. No circular trigger.",
  },
  {
    id: "il-6",
    questionId: "DAK-Q-2025-0005",
    difficultyScore: 85,
    frequencyScore: 88,
    importanceScore: 92,
    examProbability: 80,
    scoringModel: "glm-4-2026-06",
    scoringVersion: 1,
    scoredAt: "2026-06-21T02:01:00Z",
    reason: "scheduled",
    note: "Weekly scheduled rescoring. Pension Rule 49 remains a top-frequency IP/ASP question.",
  },
];

// Helper: get top-N questions by combined intelligence score
export function getTopQuestionsByIntelligence(n: number = 10): Question[] {
  return [...questions]
    .sort((a, b) => {
      const scoreA = (a.importanceScore + a.frequencyScore + a.examProbability) / 3;
      const scoreB = (b.importanceScore + b.frequencyScore + b.examProbability) / 3;
      return scoreB - scoreA;
    })
    .slice(0, n);
}

// Helper: filter questions by intelligence score ranges
export function filterByIntelligence(filters: {
  minDifficulty?: number;
  maxDifficulty?: number;
  minFrequency?: number;
  minImportance?: number;
  minProbability?: number;
  hasSourceCircular?: boolean;
}): Question[] {
  return questions.filter((q) => {
    if (filters.minDifficulty !== undefined && (q.difficultyScore || 50) < filters.minDifficulty) return false;
    if (filters.maxDifficulty !== undefined && (q.difficultyScore || 50) > filters.maxDifficulty) return false;
    if (filters.minFrequency !== undefined && q.frequencyScore < filters.minFrequency) return false;
    if (filters.minImportance !== undefined && q.importanceScore < filters.minImportance) return false;
    if (filters.minProbability !== undefined && q.examProbability < filters.minProbability) return false;
    if (filters.hasSourceCircular && !q.sourceCircularId) return false;
    return true;
  });
}
