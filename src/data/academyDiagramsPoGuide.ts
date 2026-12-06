/**
 * DAK 360 — Academy Diagram Packs · Post Office Guide Part I
 * ─────────────────────────────────────────────────────────────────────
 * Visual packs for Academy chapters ch-01 … ch-10 — the core of the
 * Post Office Guide Part I (organisation, article classes, registration,
 * postage payment, conditions of transmission, posting and delivery,
 * redirection and return, insurance, inland parcels, money orders).
 *
 * Facts policy: every figure below is verifiable from the Post Office
 * Guide Part I, the Postal Manual Volumes V / VI or the official India
 * Post website (indiapost.gov.in). No emoji, English only, source cited
 * on every stat.
 */

import type { ChapterVisualPack } from "./academyDiagrams";

// ============================================================================
// CHAPTER 1 — Organization of the Department & Types of Post Offices
// (PO Guide Part I, Section I, Clauses 1-2; Postal Manual Vol V Ch. I)
// ============================================================================

const ch01: ChapterVisualPack = {
  chapterId: "ch-01-organization-types-of-offices",
  diagrams: [
    {
      kind: "hierarchy",
      id: "ch01-command-tree",
      title: "Department of Posts — Apex Governance & Functional Units",
      caption:
        "Official Directorate structure: Apex PSB leadership, functional Directorates, training academies (RAKNPA, CEPT, PTCs), Circle field commands (Postal & RMS), and specialized support units (CSD, RLO, PSD, MMS, APS).",
      tone: "teal",
      root: {
        label: "Department of Posts — Ministry of Communications",
        sub: "Secretary (Posts) / Chairman PSB · Director General Postal Services · Addl. DG Coordination",
      },
      branches: [
        {
          label: "Directorate & Special Wings",
          sub: "Dak Bhawan & National Institutions",
          children: [
            {
              label: "Postal Services Board (PSB)",
              sub: "Chairman + 7 Functional Members + AS&FA Invitee",
            },
            {
              label: "Functional Directorates",
              sub: "PLI Directorate · Parcel Directorate · BDMD",
            },
            {
              label: "RAKNPA Ghaziabad",
              sub: "Rafi Ahmed Kidwai National Postal Academy (Officer Training)",
            },
            {
              label: "CEPT Mysuru",
              sub: "Centre for Excellence in Postal Technology (Software & IT)",
            },
            {
              label: "6 Postal Training Centres (PTCs)",
              sub: "Saharanpur, Vadodara, Mysuru, Madurai, Darbhanga, Guwahati",
            },
          ],
        },
        {
          label: "Field Command & Operations",
          sub: "23 Circles (CPMG) & 54 Regions (PMG)",
          children: [
            {
              label: "Postal Division (SSPOs / SPO)",
              sub: "Sub-Division (IP/ASPO) -> Head Office -> Sub-Office -> Branch Office",
            },
            {
              label: "RMS Division (SSRM / SRM)",
              sub: "Sub-Division -> Head Record Office (HRO) -> Sub Record Office (SRO) -> Mail Office",
            },
            {
              label: "General Post Office (GPO)",
              sub: "Apex First-Class Head Office at Circle HQ under Chief Postmaster",
            },
            {
              label: "Foreign Post Offices (FPO)",
              sub: "Offices of exchange for customs and international mail",
            },
          ],
        },
        {
          label: "Specialized Field Units & APS",
          sub: "Circle Infrastructure & Military Mail",
          children: [
            {
              label: "Circle Stamp Depot (CSD)",
              sub: "Distribution of postage stamps and postal stationery",
            },
            {
              label: "Returned Letter Office (RLO)",
              sub: "Treatment and return of unclaimed/undeliverable mail",
            },
            {
              label: "Postal Stores Depot (PSD) & MMS",
              sub: "Equipment, seals, forms & Mail Motor Service vehicular fleet",
            },
            {
              label: "Army Postal Service (Base Circle)",
              sub: "1 CBPO (56 APO, Delhi) & 2 CBPO (99 APO, Kolkata) -> FPO / Section Base PO",
            },
          ],
        },
      ],
    },
    {
      kind: "compare",
      id: "ch01-three-office-types",
      title: "Head Office, Sub-Office, Branch Office",
      caption:
        "The three classes of post offices side by side: who keeps whose accounts, who heads each office, and where each class is usually found.",
      tone: "teal",
      columns: [
        {
          label: "Head Office (HO)",
          sub: "First or second class",
          rows: [
            "Accounts office for its group of SOs and BOs",
            "Supplies stamps and cash; audits subordinate offices",
            "Headed by a Head Postmaster (Chief Postmaster at a GPO)",
            "Found at district headquarters and large towns",
          ],
        },
        {
          label: "Sub-Office (SO)",
          sub: "Subordinate to an HO",
          rows: [
            "In account with its Head Office",
            "Does counter business, savings bank and money orders",
            "Headed by a Sub-Postmaster",
            "Found at taluka headquarters and towns",
          ],
        },
        {
          label: "Branch Office (BO)",
          sub: "The smallest of the three",
          rows: [
            "In direct account with an HO or an SO",
            "Handles letters, small savings and money order booking",
            "Headed by a Branch Postmaster",
            "Found in villages",
          ],
        },
      ],
    },
    {
      kind: "statgrid",
      id: "ch01-network-figures",
      title: "The network in figures",
      caption:
        "The scale that makes India Post the largest postal network in the world, from total offices down to regions.",
      tone: "emerald",
      stats: [
        { label: "Post offices", value: "1,64,999" },
        { label: "Rural offices", value: "1,49,385" },
        { label: "Urban offices", value: "15,614" },
        { label: "Postal circles", value: "23 + Base Circle" },
        { label: "Regions", value: "54" },
      ],
    },
  ],
  officialData: [
    {
      label: "Post offices on the ground",
      value: "1,64,999",
      numeric: 164999,
      sub: "The largest postal network in the world",
      source: "India Post — official network figures (indiapost.gov.in)",
    },
    {
      label: "Rural post offices",
      value: "1,49,385",
      numeric: 149385,
      sub: "About nine in every ten offices",
      source: "India Post — official network figures (indiapost.gov.in)",
    },
    {
      label: "Urban post offices",
      value: "15,614",
      numeric: 15614,
      source: "India Post — official network figures (indiapost.gov.in)",
    },
    {
      label: "Postal circles",
      value: "23",
      numeric: 23,
      sub: "Plus the Base Circle for the Army Postal Service",
      source: "India Post — Organisation (official website)",
    },
    {
      label: "Regions",
      value: "54",
      numeric: 54,
      sub: "Each headed by a Postmaster General",
      source: "India Post — Organisation (official website)",
    },
  ],
};

// ============================================================================
// CHAPTER 2 — Postal Articles: Definition & Types
// (PO Guide Part I, Clauses 97–144 · Post Office Regulations, 2024)
// ============================================================================

const ch02: ChapterVisualPack = {
  chapterId: "ch-02-postal-articles-definition-types",
  diagrams: [
    {
      kind: "hierarchy",
      id: "ch02-class-tree",
      title: "The ten inland classes in three streams",
      caption: "Clause 97 names ten classes; Clause 98 sorts the letter mail into first and second class. Parcels form their own stream.",
      tone: "violet",
      root: { label: "Postal articles (inland)", sub: "PO Guide Part I, Clause 97" },
      branches: [
        {
          label: "First-class mail",
          sub: "Air-lifted under All-up, no surcharge",
          children: [
            { label: "Letters", sub: "Clauses 99–105" },
            { label: "Letter cards", sub: "Clauses 106–108" },
            { label: "Post cards", sub: "Clauses 109–112" },
          ],
        },
        {
          label: "Second-class mail",
          sub: "Air only if marked and surcharge paid",
          children: [
            { label: "Book and pattern packets", sub: "Clauses 119–127" },
            { label: "Book packets — printed books", sub: "Clause 128" },
            { label: "Book packets — periodicals", sub: "Clause 129" },
            { label: "Sample packets", sub: "Clauses 130–135" },
            { label: "Blind literature packets", sub: "Clauses 136–138 · free" },
            { label: "Registered newspapers", sub: "Clauses 139–144" },
          ],
        },
        {
          label: "Parcel post",
          sub: "Goods — taught in Chapter 9",
          children: [{ label: "Parcels", sub: "Clauses 145–156" }],
        },
      ],
    },
    {
      kind: "flow",
      id: "ch02-counter-classify",
      title: "How the counter fixes the class",
      caption: "The contents decide the class; the class then fixes every other rule.",
      tone: "teal",
      steps: [
        { label: "Ask the contents", sub: "Personal message, print, goods or Braille?" },
        { label: "Check the cover", sub: "Closed (letter) or open for examination (packet)" },
        { label: "Weigh and measure", sub: "Against that class's limits" },
        { label: "Apply the tariff", sub: "Schedule I rate for the class and weight" },
        { label: "Check prepayment", sub: "Unpaid → double; underpaid → double the deficiency" },
        { label: "Send to its stream", sub: "First class, second class or parcel" },
      ],
    },
    {
      kind: "compare",
      id: "ch02-three-letter-forms",
      title: "Letter vs letter card vs post card (today)",
      caption: "The three first-class forms under the Post Office Regulations, 2024 and Schedule I.",
      tone: "amber",
      columns: [
        {
          label: "Letter",
          sub: "Sealed correspondence",
          rows: ["Securely closed cover", "Enclosures allowed", "Up to 500 g", "₹5 per 20 g", "May be posted unpaid (double charge)"],
        },
        {
          label: "Letter card",
          sub: "Sheet that is its own envelope",
          rows: ["Folded and gummed", "Nothing enclosed or attached", "Up to 5 g", "₹2.50", "Breach → taxed as a letter"],
        },
        {
          label: "Post card",
          sub: "Open card",
          rows: ["No cover, never folded", "Only listed attachments", "140 × 90 mm, up to 5 g", "50 paise", "Breach → taxed as a letter"],
        },
      ],
    },
    {
      kind: "matrix",
      id: "ch02-class-limits",
      title: "Limits by class — PO Guide against today",
      caption: "Weights and key rules. Answer with the Guide's figure for PO Guide questions and today's for current questions.",
      tone: "orange",
      columns: ["Class", "PO Guide", "Today", "Cover"],
      rows: [
        { label: "Letter", sub: "Clause 100", cells: ["2 kg", "500 g", "Securely closed"] },
        { label: "Letter card", sub: "Clause 107", cells: ["3 g", "5 g", "Gummed, no enclosure"] },
        { label: "Post card", sub: "Clause 110", cells: ["15 × 10.5 cm max", "140 × 90 mm, 5 g", "None"] },
        { label: "Book packet / Book Post", sub: "Clause 125", cells: ["5 kg", "5 kg", "Open for examination"] },
        { label: "Pattern and sample packet", sub: "Clause 132", cells: ["2 kg", "No separate Schedule I tariff", "Open for examination"] },
        { label: "Blind literature", sub: "Clause 137", cells: ["7 kg", "Free of postage", "Open at both ends"] },
      ],
    },
    {
      kind: "matrix",
      id: "ch02-penalty-map",
      title: "Penalty map",
      caption: "What happens when each class breaks a rule.",
      tone: "rose",
      columns: ["Class", "Breach", "Result"],
      rows: [
        { label: "Letter, card, book or sample packet", sub: "Clauses 101, 108, 112, 119, 130", cells: ["Unpaid / underpaid", "Double postage / double the deficiency"] },
        { label: "Letter card or post card", sub: "Clauses 108, 112", cells: ["Any condition broken", "Taxed as a letter"] },
        { label: "Book, sample or blind packet", sub: "Clauses 127, 134, 138", cells: ["Forbidden contents or packing", "Letter or parcel postage, whichever is less"] },
        { label: "Book packet", sub: "Clause 127(2)", cells: ["Over size or weight", "Returned; postage not refunded"] },
        { label: "Fragile, liquid or powder samples", sub: "Clause 134(2)", cells: ["Wrongly packed", "Not forwarded"] },
        { label: "Business Reply card or envelope", sub: "Clause 118", cells: ["Permit conditions broken", "Unpaid letter"] },
        { label: "Newspaper", sub: "Clause 141, Note 2", cells: ["Registration conditions not met", "Book-packet or periodical rates"] },
      ],
    },
    {
      kind: "timeline",
      id: "ch02-law-timeline",
      title: "From the 1898 Act to the 2024 Regulations",
      caption: "Why some PO Guide figures differ from today's: the law behind them changed.",
      tone: "fuchsia",
      events: [
        { when: "1867", label: "Press and Registration of Books Act", sub: "Basis of newspaper and periodical registration in the Guide" },
        { when: "1898", label: "Indian Post Office Act", sub: "The Act behind PO Guide Part I" },
        { when: "1985", label: "PO Guide Part I corrected to 1 July", sub: "The edition the syllabus refers to" },
        { when: "18 Jun 2024", label: "Post Office Act, 2023 in force", sub: "Repeals the 1898 Act (S.O. 2352(E))" },
        { when: "16 Dec 2024", label: "Post Office Regulations, 2024", sub: "Today's article rules and Schedule I tariff" },
        { when: "1 Oct 2025", label: "Fourth Amendment Regulations", sub: "New Speed Post tariff; registration as a value-added service" },
      ],
    },
  ],
  officialData: [
    { label: "Letter limit today", value: "500 g", sub: "Guide: 2 kg", source: "Post Office Regulations, 2024 · Clause 100" },
    { label: "Book Post limit", value: "5 kg", sub: "Same in the Guide", source: "Post Office Regulations, 2024 · Clause 125" },
    { label: "Post card size", value: "140 × 90 mm", sub: "Up to 5 g", source: "Post Office Regulations, 2024" },
    { label: "Blind literature", value: "Free", sub: "Exempt from postage", source: "Post Office Regulations, 2024, Schedule I" },
  ],
};

// ============================================================================
// CHAPTER 3 — Registration of Postal Articles
// (PO Guide Part I, Clauses 162–171 · Post Office Regulations, 2024)
// ============================================================================

const ch03: ChapterVisualPack = {
  chapterId: "ch-03-registration-of-articles",
  diagrams: [
    {
      kind: "compare",
      id: "ch03-three-levels",
      title: "Ordinary, registered, insured",
      caption: "Three levels of protection. Insurance always includes registration (Clause 171(1)(b)).",
      tone: "emerald",
      columns: [
        { label: "Ordinary", sub: "Letter box", rows: ["No receipt", "No record in transit", "No signature at delivery", "No compensation"] },
        { label: "Registered", sub: "Clauses 162–171", rows: ["Receipt at the window", "Handled under special precautions", "Addressee signs", "Up to Rs 100, act of grace"] },
        { label: "Insured", sub: "Chapter 8", rows: ["Registered as well", "Declared value", "Extra insurance fee", "Covered up to the insured value"] },
      ],
    },
    {
      kind: "matrix",
      id: "ch03-registrable",
      title: "What may be registered (Clause 163)",
      caption: "Registrable at any post office for any other post office; postage and fee always prepaid (Clause 164).",
      tone: "violet",
      columns: ["Article", "Registrable?", "Note"],
      rows: [
        { label: "Letters, letter cards, post cards", cells: ["Yes", "Reply half: not by the original sender (Clause 111(4))"] },
        { label: "Book and pattern packets", cells: ["Yes", "Must stay open for examination"] },
        { label: "Blind literature packets", cells: ["Yes", "Registration fee exempt (Clause 136)"] },
        { label: "Parcels", cells: ["Yes", "Compulsory above 4 kg (Clause 171)"] },
        { label: "Newspapers", cells: ["Yes", "Only if prepaid at newspaper rates"] },
      ],
    },
    {
      kind: "flow",
      id: "ch03-booking-flow",
      title: "Journey of a registered article",
      caption: "From the window to the addressee's signature, with the optional AD form coming back.",
      tone: "teal",
      steps: [
        { label: "Present at window", sub: "Never via a letter box (Clause 165)" },
        { label: "Counter checks", sub: "Label space; no value words unless insured" },
        { label: "Prepay", sub: "Postage + registration fee (+ AD fee)" },
        { label: "Receipt issued", sub: "'A.D.' written across it if AD paid (Clause 166, 168)" },
        { label: "Transit", sub: "Under special precautions, hand to hand" },
        { label: "Delivery", sub: "Addressee signs; AD form returns to sender" },
      ],
    },
    {
      kind: "matrix",
      id: "ch03-compulsory",
      title: "Registration is compulsory for (Clause 171(1))",
      caption: "Posted without the fee → twice the fee charged on delivery (Clause 171(2)).",
      tone: "rose",
      columns: ["Clause", "Article", "Why"],
      rows: [
        { label: "(a)", cells: ["Any parcel over 4 kg", "Weight"] },
        { label: "(b)", cells: ["Any insured article", "Insurance needs registration"] },
        { label: "(c)", cells: ["Parcel needing a customs declaration", "Crosses a customs border"] },
        { label: "(d)", cells: ["Stamps, cheque, hundi, bank note, bill of exchange — known or visible", "Value"] },
        { label: "(e)", cells: ["Article marked 'registered' or similar", "Sender's own marking"] },
        { label: "(f)", cells: ["Registered article re-posted after delivery", "Already registered"] },
        { label: "(g)", cells: ["Any value-payable article", "Money to be collected"] },
      ],
    },
    {
      kind: "statgrid",
      id: "ch03-claim-clock",
      title: "The compensation clock (Clause 170)",
      caption: "Ceiling, deadlines and the authorities who decide.",
      tone: "amber",
      stats: [
        { label: "Ceiling", value: "Rs 100", sub: "Act of grace, not liability" },
        { label: "Loss of article", value: "3 months", sub: "From the date of posting" },
        { label: "Contents or damage", value: "1 month", sub: "From the date of delivery" },
        { label: "V.P. articles", value: "1 year", sub: "Note 3" },
        { label: "Armed Forces", value: "6 months", sub: "Note 3" },
        { label: "Final word", value: "DG", sub: "Head of the Circle grants" },
      ],
    },
    {
      kind: "timeline",
      id: "ch03-timeline",
      title: "Registration under the new law",
      caption: "How Registered Post became a value-added service.",
      tone: "fuchsia",
      events: [
        { when: "1985", label: "PO Guide Part I", sub: "Registration Clauses 162–171" },
        { when: "18 Jun 2024", label: "Post Office Act, 2023 in force", sub: "1898 Act repealed" },
        { when: "16 Dec 2024", label: "Post Office Regulations, 2024", sub: "Regulation 132: registration of domestic items" },
        { when: "1 Sep 2025", label: "Registered Post merged into Speed Post", sub: "Registration becomes an add-on" },
        { when: "1 Oct 2025", label: "Fourth Amendment Regulations", sub: "Registration VAS ₹5 + GST; new Speed Post tariff" },
      ],
    },
  ],
  officialData: [
    { label: "Compulsory above", value: "4 kg", sub: "Parcels", source: "PO Guide Part I, Clause 171" },
    { label: "Compensation ceiling", value: "Rs 100", sub: "Act of grace", source: "PO Guide Part I, Clause 170" },
    { label: "Registration VAS", value: "₹5 + GST", sub: "Speed Post, from 1 Oct 2025", source: "S.O. 4375(E), 25.09.2025" },
    { label: "Attested copy fee", value: "₹2", sub: "Within 6 months", source: "Regulations, 2024, Schedule IV" },
  ],
};

// ============================================================================
// CHAPTER 4 — Postage & Payment Methods
// (PO Guide Part I, Section I, Clauses 9-14)
// ============================================================================

const ch04: ChapterVisualPack = {
  chapterId: "ch-04-postage-payment-methods",
  diagrams: [
    {
      kind: "flow",
      id: "ch04-pay-instruments",
      title: "Choosing the payment instrument",
      caption:
        "How senders pick between stamps, stationery, franking and deposit accounts as their mail volume grows.",
      tone: "violet",
      steps: [
        { label: "Individuals: adhesive stamps", sub: "Affixed and cancelled at booking" },
        { label: "Everyday users: stamped stationery", sub: "The stamp impressed on the item itself" },
        { label: "Medium business: franking machine", sub: "Value die plus licence die" },
        { label: "Bulk mailers: deposit account", sub: "Minimum Rs 5,000, debited daily" },
        { label: "Franked mail: same day, licensed window", sub: "Never a letter box" },
        { label: "End-of-day reconciliation", sub: "Stamps, meters and statements" },
      ],
    },
    {
      kind: "matrix",
      id: "ch04-pay-toolbox",
      title: "The payment toolbox",
      caption:
        "Every official way to pay postage, who each method suits, and what proof of payment it leaves behind.",
      tone: "orange",
      columns: ["Method", "Best for", "Proof of payment"],
      rows: [
        {
          label: "Adhesive stamps",
          sub: "The classic method",
          cells: ["Individuals", "Cancelled stamps on the article"],
        },
        {
          label: "Stamped stationery",
          sub: "Pre-stamped envelopes and cards",
          cells: ["Everyday users", "Stamp impressed on the item itself"],
        },
        {
          label: "Franking machine",
          sub: "Licensed by the Department",
          cells: ["Medium businesses", "Value die and licence die impressions"],
        },
        {
          label: "Postage Deposit Account",
          sub: "Minimum Rs 5,000",
          cells: ["Banks, LIC, government departments", "Daily statement debited in the books"],
        },
        {
          label: "Prepaid cash",
          sub: "For bulk drop-offs",
          cells: ["Bulk mailers at the counter", "Marked Postage Prepaid Cash"],
        },
      ],
    },
    {
      kind: "timeline",
      id: "ch04-franking-licence",
      title: "The franking licence route",
      caption:
        "The five stages from an online application to a working franking machine, in about fifteen days.",
      tone: "emerald",
      events: [
        {
          when: "Day 1",
          label: "Online application",
          sub: "India Post website, Franking Machine Licence page",
        },
        {
          when: "With the form",
          label: "Documents and fee",
          sub: "Business registration certificate and passport-size photograph",
        },
        {
          when: "Same visit",
          label: "Submission at the nearest post office",
          sub: "Application and documents handed over the counter",
        },
        {
          when: "About 15 days",
          label: "Licence issued",
          sub: "Approval usually takes about a fortnight",
        },
        {
          when: "After approval",
          label: "Machine in place",
          sub: "Buy from India Post or an authorised dealer, or use the subscription service",
        },
      ],
    },
  ],
  officialData: [
    {
      label: "Postage Deposit Account minimum",
      value: "Rs 5,000",
      numeric: 5000,
      sub: "Opening deposit for bulk mailers",
      source: "PO Guide Part I / India Post — business rules for bulk mailers",
    },
    {
      label: "Deficient postage",
      value: "Double",
      sub: "Charged on delivery when prepayment falls short",
      source: "PO Guide Part I, Section I (unpaid and insufficiently paid articles)",
    },
    {
      label: "Franking licence approval",
      value: "About 15 days",
      numeric: 15,
      sub: "Online application, submitted at the nearest office",
      source: "India Post website — Franking Machine Licence",
    },
    {
      label: "Dies in a franking impression",
      value: "2",
      numeric: 2,
      sub: "Value die plus licence die; only one licence die per article",
      source: "PO Guide Part I, Section I, Clause 11(7)",
    },
  ],
};

// ============================================================================
// CHAPTER 5 — Conditions for Transmission by Post
// (PO Guide Part I, Section I, Clauses 15-26)
// ============================================================================

const ch05: ChapterVisualPack = {
  chapterId: "ch-05-conditions-for-transmission",
  diagrams: [
    {
      kind: "compare",
      id: "ch05-prohibited-restricted",
      title: "Prohibited vs restricted",
      caption:
        "The two lists every counter works from: what can never be posted, and what can be posted only under stated conditions.",
      tone: "rose",
      columns: [
        {
          label: "Prohibited",
          sub: "Cannot be posted at all",
          rows: [
            "Explosives, inflammables and dangerous substances",
            "Obscene articles, prints and photographs",
            "Lottery tickets and lottery advertisements",
            "Live animals",
            "Detained at the RLO; sender may face prosecution",
          ],
        },
        {
          label: "Restricted",
          sub: "Allowed only under conditions",
          rows: [
            "Gold, silver and jewellery — by insured post only",
            "Medicines — with a valid prescription",
            "Live bees, leeches and silkworms — under a Circle permit",
            "Perishables — ventilated packing, clearly marked",
            "Refused at the counter or returned with the reason endorsed",
          ],
        },
      ],
    },
    {
      kind: "flow",
      id: "ch05-counter-gates",
      title: "The gates at the counter",
      caption:
        "The sequence of checks a counter assistant runs before an article is accepted into the post.",
      tone: "teal",
      steps: [
        { label: "Ask the contents", sub: "And inspect the packing" },
        { label: "Prohibited list", sub: "Explosives, obscene matter, live animals" },
        { label: "Restricted list", sub: "Insurance, prescription, permit or packing" },
        { label: "Size and weight limits", sub: "For the class of article" },
        { label: "Address and PIN", sub: "Legible, complete, with PIN code" },
        { label: "Refuse and explain, or book", sub: "Under the correct category" },
      ],
    },
    {
      kind: "matrix",
      id: "ch05-weight-packing",
      title: "Weight, size and packing gates",
      caption:
        "The limit and the packing rule for each class of article, from a 2 kg letter to a 35 kg parcel.",
      tone: "amber",
      columns: ["Category", "Limit", "Packing rule"],
      rows: [
        {
          label: "Letter",
          sub: "Closed communication",
          cells: ["2 kg", "Strong cover, sealed"],
        },
        {
          label: "Book packet",
          sub: "Printed books and periodicals",
          cells: ["5 kg", "Stout cover for printed matter"],
        },
        {
          label: "Pattern and sample packet",
          sub: "Trade samples",
          cells: ["2 kg", "Samples packed flat and safe"],
        },
        {
          label: "Parcel",
          sub: "Goods and merchandise",
          cells: ["Up to 35 kg", "Wood, hardboard or canvas, strapped; no side over 1 m, length + girth not over 1.5 m"],
        },
        {
          label: "Blind literature",
          sub: "Free transmission",
          cells: ["7 kg", "Sent free of postage"],
        },
        {
          label: "Postcard",
          sub: "Single card",
          cells: ["14 x 9 cm", "No cover — address on the card"],
        },
      ],
    },
  ],
  officialData: [
    {
      label: "Pattern and sample packet limit",
      value: "2 kg",
      source: "PO Guide Part I, Section II (weight limits)",
    },
    {
      label: "PIN code introduced",
      value: "1972",
      numeric: 1972,
      sub: "Six digits; mandatory on every address",
      source: "India Post — PIN code history",
    },
    {
      label: "Zones in the PIN",
      value: "9",
      numeric: 9,
      sub: "First digit; 9 is the functional Army zone",
      source: "India Post — PIN code structure",
    },
    {
      label: "Live creatures permitted",
      value: "Bees, leeches, silkworms",
      sub: "Under a Circle permit; parasites for science too",
      source: "PO Guide Part I, Section I, Clause 17 context",
    },
  ],
};

// ============================================================================
// CHAPTER 6 — Posting & Delivery
// (PO Guide Part I, Section I, Clauses 5, 22, 35-37)
// ============================================================================

const ch06: ChapterVisualPack = {
  chapterId: "ch-06-posting-and-delivery",
  diagrams: [
    {
      kind: "flow",
      id: "ch06-letter-day",
      title: "One day in the life of a letter",
      caption:
        "The full journey of an ordinary letter from a street letter box to the addressee's door, in a single day.",
      tone: "emerald",
      steps: [
        { label: "Dropped in a letter box", sub: "Before the last clearance" },
        { label: "Cleared at fixed times", sub: "By the BDA or the postman" },
        { label: "Date-stamped at the parent office", sub: "The official date of posting" },
        { label: "Sorted and bagged", sub: "Bundles tied, bag sealed with its label" },
        { label: "Carried onward", sub: "Mail van, train or air" },
        { label: "Received and verified", sub: "Counted against the dispatch list" },
        { label: "Sorted to the beat", sub: "The postman's fixed round" },
        { label: "Delivered", sub: "Registered articles against signature" },
      ],
    },
    {
      kind: "timeline",
      id: "ch06-day-clock",
      title: "The clock behind the mail",
      caption:
        "The timetable that keeps a nationwide network synchronised, from the 6 AM arrival of the morning mail to the late-fee cut-off.",
      tone: "rose",
      events: [
        { when: "6:00 AM", label: "Morning mail arrives", sub: "At the delivery office" },
        { when: "8:00 AM", label: "Beat sorting done", sub: "The postman arranges his articles" },
        { when: "9:00 AM", label: "The beat begins", sub: "Delivery rounds start" },
        { when: "7 AM to 5 PM", label: "Letter box clearances", sub: "Three to four rounds a day in cities" },
        { when: "30 min before closing", label: "Late-fee cut-off", sub: "Later bookings attract the late fee" },
      ],
    },
    {
      kind: "compare",
      id: "ch06-registered-vs-unregistered",
      title: "Two ways in, two ways out",
      caption:
        "How unregistered and registered mail differ at both ends of the journey — at posting and at delivery.",
      tone: "violet",
      columns: [
        {
          label: "Unregistered mail",
          sub: "The ordinary stream",
          rows: [
            "Letter box or counter",
            "Date stamp is the only record",
            "Dropped in the addressee's letter box",
            "No claim if lost",
          ],
        },
        {
          label: "Registered mail",
          sub: "The accountable stream",
          rows: [
            "Counter only — never a letter box",
            "Receipt with a unique number",
            "Personal delivery against signature",
            "Absent: intimation slip and 7 days' retention",
          ],
        },
      ],
    },
  ],
  officialData: [
    {
      label: "Letter box clearances",
      value: "3 to 4 a day",
      sub: "Cities; once or twice in rural areas",
      source: "PO Guide Part I, Section I — letter boxes (as practised)",
    },
    {
      label: "Retention of a registered article",
      value: "7 days",
      numeric: 7,
      sub: "After the intimation slip is dropped",
      source: "PO Guide Part I, Section I (delivery procedure)",
    },
    {
      label: "Daily mail traffic",
      value: "About 17 crore",
      numeric: 170000000,
      sub: "Articles handled every day",
      source: "Department of Posts — daily traffic estimate",
    },
    {
      label: "Late-fee cut-off",
      value: "30 minutes",
      numeric: 30,
      sub: "Typically before the closing hour",
      source: "Departmental counter practice",
    },
  ],
};

// ============================================================================
// CHAPTER 7 — Redirection & Return
// (PO Guide Part I, Section I, Clauses 61-81)
// ============================================================================
// CHAPTER 7 — Redirection & Return
// (PO Guide Part I, Section I, Clauses 67-76)
// ============================================================================

const ch07: ChapterVisualPack = {
  chapterId: "ch-07-redirection-and-return",
  diagrams: [
    {
      kind: "flow",
      id: "ch07-detention-ladder",
      title: "The undeliverable ladder",
      caption:
        "The book's own rules for undeliverable articles — how long each kind waits, and where it goes next.",
      tone: "teal",
      steps: [
        { label: "Illegible or wrapper lost", sub: "At once to the RLO — unless fully prepaid with the sender outside" },
        { label: "Addressee not known or left", sub: "Seven days in deposit after all enquiries fail" },
        { label: "Sender named on the outside", sub: "Returned direct to the sender after seven days" },
        { label: "Sender not named", sub: "Forwarded to the Returned Letter Office" },
        { label: "Refused, gone from India, or deceased", sub: "At once to the RLO — not detained" },
        { label: "Telegrams in transmission by post", sub: "Kept three days, then back to the posting telegraph office" },
        { label: "Newspaper packets", sub: "Returned direct to the sender after 7 days" },
      ],
    },
    {
      kind: "compare",
      id: "ch07-redirection-return",
      title: "Redirection vs return (as the book prints them)",
      caption:
        "The forwarding rules send mail onward; the return rules send it back. Every figure below is the book's own.",
      tone: "amber",
      columns: [
        {
          label: "Redirection",
          sub: "Forward, free while elsewhere",
          rows: [
            "Free to another post office when the addressee is elsewhere",
            "Never after tender; never in transit — only at the addressed office",
            "Parcels: half the prepaid rate each redirection, on written instruction",
            "Instructions at BOTH offices, valid three months, renewable",
          ],
        },
        {
          label: "Return",
          sub: "Back to the sender",
          rows: [
            "Seven days' deposit for unknown addressees",
            "Sender-named articles return direct; the rest to the RLO",
            "The RLO opens sender-less covers to find the sender",
            "The sender pays every sum due on returned articles",
          ],
        },
      ],
    },
    {
      kind: "timeline",
      id: "ch07-instruction-clock",
      title: "Life of a redirection instruction",
      caption:
        "From the day the instructions are lodged at both offices to the day they lapse.",
      tone: "fuchsia",
      events: [
        { when: "Day 1", label: "Instructions lodged", sub: "At both offices — leaving and going" },
        { when: "Weeks 1-12", label: "Mail follows", sub: "Articles redirected free; parcels pay half the prepaid rate" },
        { when: "Month 3", label: "Lapse", sub: "Not attended to beyond three months unless renewed" },
        { when: "After lapse", label: "Undeliverable again", sub: "Seven days' deposit, then the RLO route" },
      ],
    },
  ],
  officialData: [
    {
      label: "Parcel redirection fee",
      value: "Half the prepaid rate",
      sub: "Each redirection, on written instruction — excepted: same office or post town, troop parcels",
      source: "PO Guide Part I, Section I — Clause 71",
    },
    {
      label: "Redirection instruction validity",
      value: "3 months",
      numeric: 3,
      sub: "Renewable within that time; longer only for persons leaving India",
      source: "PO Guide Part I, Section I — Clause 73",
    },
    {
      label: "Deposit for unknown addressees",
      value: "7 days",
      numeric: 7,
      sub: "After all enquiries have proved unsuccessful",
      source: "PO Guide Part I, Section I — Clause 74(b)",
    },
    {
      label: "Undelivered telegrams",
      value: "3 days",
      numeric: 3,
      sub: "Then returned to the telegraph office by which they were posted",
      source: "PO Guide Part I, Section I — Clause 74(c)",
    },
  ],
};

// ============================================================================
// CHAPTER 8 — Insurance of Postal Articles
// (PO Guide Part I, Section II, Clauses 172-185)
// ============================================================================

const ch08: ChapterVisualPack = {
  chapterId: "ch-08-insurance-of-articles",
  diagrams: [
    {
      kind: "flow",
      id: "ch08-insured-route",
      title: "The insured route — declared value to sealed delivery",
      caption:
        "How an insured article is booked, sealed with the Department's seal, carried in its own bundle and delivered against two signatures.",
      tone: "rose",
      steps: [
        { label: "Brought open to the counter", sub: "Never sealed at home" },
        { label: "Value declared in writing", sub: "On Form F-1" },
        { label: "Fees prepaid", sub: "Postage, Rs 19 registration, 1% insurance" },
        { label: "'INSURED' label affixed", sub: "With a unique insurance number" },
        { label: "Sealed at the counter", sub: "With the Department's insurance seal" },
        { label: "Separate insured bundle", sub: "Travels with the AR-3 list" },
        { label: "Counted at every exchange", sub: "Any gap triggers immediate inquiry" },
        { label: "Delivered personally", sub: "Addressee and a witness sign" },
      ],
    },
    {
      kind: "compare",
      id: "ch08-registered-vs-insured",
      title: "Registered vs insured",
      caption:
        "Registration buys proof and tracking; insurance buys the full declared value — the two compared on cover, fee and delivery.",
      tone: "emerald",
      columns: [
        {
          label: "Registered",
          sub: "Proof and tracking",
          rows: [
            "Compensation capped at Rs 100",
            "Fee Rs 19",
            "Signature of the addressee at delivery",
            "Optional for most articles",
          ],
        },
        {
          label: "Insured",
          sub: "Cover for the full value",
          rows: [
            "Compensation up to the declared value",
            "Fee 1% of value, minimum Rs 25",
            "Addressee plus a witness sign the book",
            "Compulsory for gold, silver, jewellery, precious stones",
          ],
        },
      ],
    },
    {
      kind: "matrix",
      id: "ch08-fee-safeguards",
      title: "Fees and safeguards",
      caption:
        "The fee card and the protective rules that make insured post the safest mode for valuables.",
      tone: "violet",
      columns: ["Item", "Present rule", "Why it matters"],
      rows: [
        {
          label: "Insurance fee",
          sub: "Charged on declared value",
          cells: ["1% of declared value", "Minimum Rs 25 at present"],
        },
        {
          label: "Registration fee",
          sub: "Paid with the insurance fee",
          cells: ["Rs 19", "Prepaid with the postage"],
        },
        {
          label: "Compensation",
          sub: "If lost in transit",
          cells: ["The declared value", "Under-declaration caps the claim"],
        },
        {
          label: "Claim window",
          sub: "For loss or damage",
          cells: ["6 months", "With the original V-1 receipt"],
        },
        {
          label: "Delivery signatures",
          sub: "Insurance Delivery Book",
          cells: ["Addressee and witness", "Both sign Form MS-7"],
        },
      ],
    },
  ],
  officialData: [
    {
      label: "Insurance fee",
      value: "1% of value",
      sub: "Of the declared value, at present",
      source: "PO Guide Part I, Section II — fees as notified",
    },
    {
      label: "Compensation basis",
      value: "Declared value",
      sub: "Under-declaration is the sender's risk",
      source: "PO Guide Part I, Section II, Clause 182",
    },
    {
      label: "VPP parcels",
      value: "Auto-insured",
      sub: "Up to the value-payable amount, no separate fee",
      source: "PO Guide Part I, Section II (value payable post)",
    },
    {
      label: "Claim window",
      value: "6 months",
      numeric: 6,
      sub: "With the original V-1 receipt",
      source: "PO Guide Part I, Section II, Clause 182 context",
    },
    {
      label: "Signatures at insured delivery",
      value: "Addressee + witness",
      sub: "In the Insurance Delivery Book (MS-7)",
      source: "PO Guide Part I, Section II (insured delivery)",
    },
  ],
};

// ============================================================================
// CHAPTER 9 — Parcel Post: Inland
// (PO Guide Part I, Section II, Clauses 142-160)
// ============================================================================

const ch09: ChapterVisualPack = {
  chapterId: "ch-09-parcel-post-inland",
  diagrams: [
    {
      kind: "matrix",
      id: "ch09-parcel-gates",
      title: "The parcel gates",
      caption:
        "Every limit an inland parcel must clear: weight, dimensions, girth and the weight slabs of the two classes.",
      tone: "orange",
      columns: ["Limit", "Figure", "Note"],
      rows: [
        {
          label: "Maximum weight",
          sub: "Ordinary inland parcel",
          cells: ["35 kg", "Subject to parcel class and train capacity"],
        },
        {
          label: "Book packets as parcels",
          sub: "Printed matter above packet weight",
          cells: ["5 kg", "Sent at the second class rate"],
        },
        {
          label: "Any one dimension",
          sub: "Length, breadth or depth",
          cells: ["1 m", "Oversized parcels are refused"],
        },
        {
          label: "Length and girth",
          sub: "Taken together",
          cells: ["1.5 m", "The sum of the two"],
        },
        {
          label: "First class weight slab",
          sub: "Postage steps by",
          cells: ["500 g", "Second class works on 1 kg slabs"],
        },
      ],
    },
    {
      kind: "compare",
      id: "ch09-two-classes",
      title: "First class vs second class parcels",
      caption:
        "The two classes of inland parcels compared on contents, carriage, priority and the slab on which postage is counted.",
      tone: "teal",
      columns: [
        {
          label: "First class",
          sub: "Priority stream",
          rows: [
            "Ordinary goods parcels",
            "Passenger train guard or mail van",
            "Priority handling at every stage",
            "500 g weight slabs",
          ],
        },
        {
          label: "Second class",
          sub: "Economy stream",
          rows: [
            "Book packets and printed papers above packet weight",
            "Goods train or surface mail",
            "Cheaper rate, slower carriage",
            "1 kg weight slabs",
          ],
        },
      ],
    },
    {
      kind: "flow",
      id: "ch09-parcel-journey",
      title: "Parcel counter to doorstep",
      caption:
        "The route of an inland parcel from the packing stage, through the parcel bag, to the addressee or back to the sender.",
      tone: "lime",
      steps: [
        { label: "Packed stout for transit", sub: "Wood, hardboard or strong canvas" },
        { label: "Weighed at the parcel counter", sub: "Contents, size and packing checked" },
        { label: "Postage fixed", sub: "Weight slab multiplied by distance slab" },
        { label: "Entered in the Parcel Register", sub: "CP-3 receipt issued" },
        { label: "Travels in a parcel bag", sub: "Separate from the letter mail" },
        { label: "Delivered", sub: "At the counter or by the parcel postman" },
        { label: "Unclaimed?", sub: "Intimation at 7 days, return at 15" },
      ],
    },
  ],
  officialData: [
    {
      label: "Maximum parcel weight",
      value: "35 kg",
      numeric: 35,
      sub: "Ordinary inland parcels",
      source: "PO Guide Part I, Section II, Clause 142",
    },
    {
      label: "Any one dimension",
      value: "1 m",
      sub: "Length, breadth or depth",
      source: "PO Guide Part I, Section II, Clauses 142-146",
    },
    {
      label: "Length and girth",
      value: "1.5 m",
      sub: "The two taken together",
      source: "PO Guide Part I, Section II, Clauses 142-146",
    },
    {
      label: "Retention then return",
      value: "7 / 15 days",
      sub: "Second intimation at 7, return at 15",
      source: "PO Guide Part I, Section II, Clause 160",
    },
  ],
};

// ============================================================================
// CHAPTER 10 — Money Order Service
// (PO Guide Part I, Section V, Clauses 216-242)
// ============================================================================

const ch10: ChapterVisualPack = {
  chapterId: "ch-10-money-order-service",
  diagrams: [
    {
      kind: "flow",
      id: "ch10-emo-journey",
      title: "eMO — cash to doorstep",
      caption:
        "How one electronic money order moves from Form MO-1 at the booking counter to cash in the payee's hands.",
      tone: "amber",
      steps: [
        { label: "Form MO-1 completed", sub: "With a 20-word free message" },
        { label: "Cash plus commission paid", sub: "At the booking counter" },
        { label: "MO-2 receipt issued", sub: "Bearing a unique MO number" },
        { label: "Transmitted electronically", sub: "Over CBS to the destination" },
        { label: "Coupon printed", sub: "Routed to the delivery beat" },
        { label: "Cash delivered at the door", sub: "Signature, or thumb with a witness" },
        { label: "Acknowledgement back to sender", sub: "Proof of payment" },
      ],
    },
    {
      kind: "timeline",
      id: "ch10-mo-milestones",
      title: "Money order milestones",
      caption:
        "The service that began in 1880 has moved from the telegraph to CBS electronics and biometric doorstep banking.",
      tone: "rose",
      events: [
        { when: "1880", label: "Service begins", sub: "Cash reaches the doorstep by post" },
        { when: "Until 2013", label: "The telegraphic era", sub: "TMO paid the same day over the telegraph" },
        { when: "2013", label: "Telegraph closes", sub: "TMO withdrawn; eMO over CBS takes over" },
        { when: "2018", label: "IPPB launched", sub: "Postmen deliver cash with biometric devices" },
        { when: "Today", label: "One family of services", sub: "eMO, IPO and IPPB doorstep remittance" },
      ],
    },
    {
      kind: "compare",
      id: "ch10-emo-vs-ipo",
      title: "eMO vs Indian Postal Order",
      caption:
        "The doorstep electronic money order and the fixed-denomination postal order compared on amount, form and payment.",
      tone: "violet",
      columns: [
        {
          label: "Electronic MO",
          sub: "Person to person, at the door",
          rows: [
            "Up to Rs 5,000 an order",
            "Booked on Form MO-1 with a 20-word message",
            "Cash delivered at the door; signature or thumb with witness",
            "Unpaid after 6 months: void, refund to the sender",
          ],
        },
        {
          label: "Indian Postal Order",
          sub: "Fixed denominations",
          rows: [
            "Rs 1 to Rs 100, pre-printed",
            "Payee's name written in by the purchaser",
            "Encashed at any post office against signature",
            "Valid six months from the last day of the issue month",
          ],
        },
      ],
    },
  ],
  officialData: [
    {
      label: "Single order maximum",
      value: "Rs 5,000",
      numeric: 5000,
      sub: "The most one money order can carry",
      source: "PO Guide Part I, Section V — money order limits",
    },
    {
      label: "Free message",
      value: "20 words",
      numeric: 20,
      sub: "Printed on the coupon for the payee",
      source: "PO Guide Part I, Section V, Clause 218",
    },
    {
      label: "Unpaid becomes void",
      value: "6 months",
      numeric: 6,
      sub: "Refund to the sender on application",
      source: "PO Guide Part I, Section V, Clause 230",
    },
    {
      label: "Service began",
      value: "1880",
      numeric: 1880,
      sub: "Cash remittance through the post",
      source: "Department of Posts — service history",
    },
    {
      label: "IPO validity",
      value: "6 months",
      numeric: 6,
      sub: "From the last day of the issue month",
      source: "PO Guide Part I, Section V (postal orders)",
    },
  ],
};

// ============================================================================
// REGISTRY EXPORT — chapters ch-01 to ch-10, in book order
// ============================================================================

export const visualPacksPoGuide: ChapterVisualPack[] = [
  ch01,
  ch02,
  ch03,
  ch04,
  ch05,
  ch06,
  ch07,
  ch08,
  ch09,
  ch10,
];
