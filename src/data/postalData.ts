/**
 * India Post DAK Platform — Official Postal Manuals catalogue
 * Used by the Academy Manuals & Guides shelf.
 */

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
    relevance: ["GDS-MTS", "Postman / Mail Guard", "PA-SA", "IP", "ASP"],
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
    relevance: ["GDS-MTS", "Postman / Mail Guard", "PA-SA", "IP", "ASP"],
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

