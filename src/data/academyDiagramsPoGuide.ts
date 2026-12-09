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
// (PO Guide Part I, Section I, Clauses 1-4; Postal Manual Vol V Ch. I)
// Includes the night post office (Clause 3) and mobile post office
// (Clause 4) diagrams, moved here from Chapter 28 when those lessons
// merged into this chapter.
// ============================================================================

const ch01: ChapterVisualPack = {
  chapterId: "ch-01-organization-types-of-offices",
  diagrams: [
    {
      kind: "hierarchy",
      id: "ch01-command-tree",
      title: "Ministry of Communications to the Branch Office — the full command tree",
      caption:
        "The official structure of the Ministry of Communications and the Department of Posts, verified from the India Post website (Our Organisation and Our Team, December 2026). Every body expands into its card — its head, its role and its key facts. Office-holders change with appointments; the designations are the stable exam facts.",
      tone: "teal",
      root: {
        label: "Ministry of Communications — Government of India",
        sub: "Two departments — Posts (Dak Bhawan) and Telecommunications (Sanchar Bhawan); this tree follows the Department of Posts",
      },
      branches: [
        {
          label: "Ministry leadership",
          sub: "The political heads of the Ministry",
          children: [
            {
              label: "Minister of Communications",
              detail: {
                head: "Shri Jyotiraditya M. Scindia",
                role: "The Cabinet Minister who heads the Ministry of Communications.",
                facts: [
                  { label: "Rank", value: "Cabinet Minister" },
                  { label: "Also holds", value: "Minister of Development of North Eastern Region" },
                ],
                source: "India Post website — Our Team, verified December 2026",
              },
            },
            {
              label: "Minister of State for Communications",
              detail: {
                head: "Dr. Chandra Sekhar Pemmasani",
                role: "The Deputy-rank minister of the Ministry.",
                facts: [{ label: "Rank", value: "Minister of State" }],
                source: "India Post website — Our Team, verified December 2026",
              },
            },
          ],
        },
        {
          label: "Department of Posts — the Postal Services Board",
          sub: "The apex management body of the Department, at Dak Bhawan",
          children: [
            {
              label: "Secretary (Posts) & Chairperson, PSB",
              detail: {
                head: "Shri Subrat Das",
                role: "Policy head of the Department of Posts and Chairperson of the Postal Services Board.",
                facts: [
                  { label: "Headquarters", value: "Dak Bhawan, Sansad Marg, New Delhi" },
                  { label: "Chairs", value: "The Postal Services Board" },
                ],
                points: [
                  "The Board is the apex management body of the Department — Chairperson plus seven Members.",
                ],
                source: "India Post website — Our Organisation, verified December 2026",
              },
            },
            {
              label: "Director General Postal Services",
              detail: {
                head: "Ms. Manisha Sinha",
                role: "Operations head of the Department.",
                points: [
                  "A separate post at the Directorate — distinct from the Secretary (Posts).",
                ],
                source: "India Post website — Our Organisation, verified December 2026",
              },
            },
            {
              label: "The Seven Members of the Board",
              detail: {
                head: "One Member per portfolio",
                role: "Seven functional Members of the Postal Services Board, each supervising the directorates and units under a portfolio.",
                facts: [
                  { label: "Operations", value: "Shri Harpreet Singh" },
                  { label: "HRD & Network", value: "Col. S. F. H. Rizvi" },
                  { label: "Customer Satisfaction", value: "Ms. Smriti Sharan" },
                  { label: "Estates & Personnel", value: "Ms. Pratibha Nath" },
                  { label: "Philately, Media & Communication", value: "Ms. Mariamma Thomas" },
                  { label: "Financial Services", value: "Dr. Alok Pande" },
                  { label: "Technology", value: "Shri Tanweer Qamar Mohammad" },
                ],
                points: [
                  "Portfolio names are re-designated from time to time — the count of seven is the stable fact.",
                ],
                source: "India Post website — Our Organisation, verified December 2026",
              },
            },
            {
              label: "Financial Advisor — permanent invitee",
              detail: {
                head: "Shri Shreeshail Malge, JS&FA",
                role: "The Joint Secretary & Financial Advisor to the Department attends the Board as its permanent invitee.",
                source: "India Post website — Our Organisation, verified December 2026",
              },
            },
            {
              label: "Secretary to the Board",
              detail: {
                head: "Shri Supriyo Ghosh",
                role: "A senior staff officer of the Directorate serves as Secretary to the Postal Services Board.",
                points: [
                  "Deputy Directors General, Directors and Assistant Directors General give the Board its functional support at headquarters.",
                ],
                source: "India Post website — Our Organisation, verified December 2026",
              },
            },
            {
              label: "Sr. DDG (PAF) — accounts & finance wing",
              detail: {
                head: "Senior Deputy Director General, Postal Accounts & Finance",
                role: "The accounts and finance wing of the Directorate.",
                source: "India Post website — Organogram, as on 08.10.2026",
              },
            },
            {
              label: "Sr. DDG (Vigilance) & CVO",
              detail: {
                head: "Senior Deputy Director General (Vigilance) & Chief Vigilance Officer",
                role: "The vigilance wing of the Department.",
                source: "India Post website — Organogram, as on 08.10.2026",
              },
            },
          ],
        },
        {
          label: "Directorates & national institutions",
          sub: "The specialised wings at and beyond the Directorate",
          children: [
            {
              label: "Postal Life Insurance Directorate",
              detail: {
                head: "Chief General Manager (Postal Life Insurance)",
                role: "Runs Postal Life Insurance and Rural Postal Life Insurance.",
                points: [
                  "General Managers for Operations and for Business & Investment support the CGM.",
                ],
                source: "India Post website — Organogram, as on 08.10.2026",
              },
            },
            {
              label: "Parcel & Citizen Centric Services Directorate",
              detail: {
                head: "Chief General Manager (Parcel & CCS)",
                role: "Parcel operations and citizen-centric services.",
                points: [
                  "General Managers for Operations and for CCS & Rural Business work under the CGM.",
                ],
                source: "India Post website — Organogram, as on 08.10.2026",
              },
            },
            {
              label: "CEPT, Mysuru",
              detail: {
                head: "Centre of Excellence in Postal Technology",
                role: "The technology backbone of India Post — postal software, digital systems and technology-supported service delivery.",
                points: [
                  "The India Post website itself is developed by CEPT.",
                ],
                source: "India Post website — Our Organisation and site footer, verified December 2026",
              },
            },
            {
              label: "RAKNPA, Ghaziabad",
              detail: {
                head: "Director of the Academy",
                role: "Rafi Ahmed Kidwai National Postal Academy — the officers' training academy of the Department.",
                points: [
                  "Works under the Human Resource Development portfolio of the Board.",
                ],
                source: "India Post website — Organogram, as on 08.10.2026",
              },
            },
            {
              label: "Postal Training Centres (PTCs)",
              detail: {
                head: "Six PTCs across the country",
                role: "The training institutions for postal staff.",
                points: [
                  "Saharanpur, Vadodara, Mysuru, Madurai, Darbhanga and Guwahati.",
                ],
                source: "India Post website — Our Organisation, verified December 2026",
              },
            },
            {
              label: "Chief Engineers (Civil & Electrical)",
              detail: {
                head: "Chief Engineer, Civil and Chief Engineer, Electrical",
                role: "Departmental buildings and estate works.",
                points: [
                  "Work under the estates portfolio of the Board.",
                ],
                source: "India Post website — Organogram, as on 08.10.2026",
              },
            },
          ],
        },
        {
          label: "Field command — Circles, Regions & the GPO",
          sub: "How the country is divided for postal administration",
          children: [
            {
              label: "23 Postal Circles",
              detail: {
                head: "Chief Postmaster General (CPMG) in each Circle",
                role: "A Circle is co-terminus with a State, with printed exceptions.",
                points: [
                  "Gujarat also covers Daman & Diu and Dadra & Nagar Haveli; Kerala also covers Lakshadweep; Maharashtra also covers Goa.",
                  "Punjab also covers Chandigarh; Tamil Nadu also covers Puducherry; West Bengal also covers Sikkim and the Andaman & Nicobar Islands.",
                  "The North East Circle comprises six north-eastern states — Assam is a Circle of its own.",
                ],
                source: "India Post website — Our Organisation, verified December 2026",
              },
            },
            {
              label: "Base Circle — Army Postal Service",
              detail: {
                head: "Additional Director General, APS — rank of Major General",
                role: "Postal communication for the Armed Forces — a Circle that stands outside the 23 regular Circles.",
                points: [
                  "About 75% of its other ranks come from the Department of Posts; the rest are recruited by the Army.",
                  "Forces' mail moves through the two Central Base Post Offices — 56 APO (New Delhi) and 99 APO (Kolkata) — to Field Post Offices and Section Base Post Offices.",
                ],
                source: "India Post website — Our Organisation, verified December 2026",
              },
            },
            {
              label: "Postal Regions",
              detail: {
                head: "Postmaster General (PMG) in each Region",
                role: "Each Circle is divided into Regions comprising the field units — the Divisions.",
                points: [
                  "Regions contain Postal Divisions and RMS Divisions.",
                ],
                source: "India Post website — Our Organisation, verified December 2026",
              },
            },
            {
              label: "General Post Office (GPO)",
              detail: {
                head: "Chief Postmaster",
                role: "The apex first-class Head Office at a Circle headquarters.",
                points: [
                  "Every GPO is an HO, but not every HO is a GPO.",
                ],
                source: "India Post website — functional units chart",
              },
            },
            {
              label: "Foreign Post Offices (FPO)",
              detail: {
                head: "Offices of exchange",
                role: "Handle international mail and customs examination.",
                source: "India Post website — functional units chart",
              },
            },
          ],
        },
        {
          label: "Divisions & specialised units",
          sub: "The field units that run the mail",
          children: [
            {
              label: "Postal Division",
              sub: "SSPOs / SPOs -> Sub-Division (IP / ASP) -> Head Office -> Sub-Office -> Branch Office",
              detail: {
                head: "Senior Superintendent / Superintendent of Post Offices",
                role: "The postal field unit of a Region — every post office answers through it.",
                points: [
                  "Sub-Divisions are headed by an Inspector of Posts or Assistant Superintendent of Posts.",
                ],
                source: "PO Guide Part I, Clause 1 · India Post website — functional units chart",
              },
            },
            {
              label: "RMS Division",
              sub: "SSRM / SRM -> Sub-Division -> Head Record Office -> Sub Record Office -> Mail Office / Section",
              detail: {
                head: "Senior Superintendent / Superintendent of RMS",
                role: "The mail-processing field unit — the Railway Mail Service.",
                points: [
                  "Head Record Offices sit at divisional headquarters, Sub Record Offices at railway junctions, and Mail Offices / sections run the mail.",
                ],
                source: "PO Guide Part I, Clause 1 · India Post website — functional units chart",
              },
            },
            {
              label: "Circle Stamp Depot (CSD)",
              detail: {
                head: "Run under the Circle",
                role: "Stocks and supplies postage stamps and postal stationery to offices.",
                source: "India Post website — Our Organisation, verified December 2026",
              },
            },
            {
              label: "Postal Stores Depot (PSD) & Mail Motor Service (MMS)",
              detail: {
                head: "Run under the Circle / Region",
                role: "The PSD supplies forms, books, scales and date stamps; the MMS carries mail bags by departmental vehicles on fixed schedules.",
                source: "India Post website — Our Organisation, verified December 2026",
              },
            },
            {
              label: "Returned Letter Office (RLO)",
              detail: {
                head: "Run under the Circle",
                role: "Treats articles that can be neither delivered nor returned by ordinary means.",
                source: "India Post website — Our Organisation, verified December 2026",
              },
            },
            {
              label: "Mail hubs — National Speed Hub & Parcel Hubs",
              detail: {
                head: "The consolidation centres of the mail network",
                role: "The National Speed Hub and the Parcel Hubs — where Speed Post and parcel mail is sorted and consolidated on the official functional-units chart.",
                source: "India Post website — functional units chart",
              },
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
      kind: "flow",
      id: "ch01-accounting-flow",
      title: "The account chain — where each office's money goes",
      caption:
        "A Branch Office's daily account travels to its account office (a Sub-Office or Head Office); the Head Office answers to the Postal Accounts Office.",
      tone: "emerald",
      steps: [
        {
          label: "Branch Office",
          sub: "Daily account to its account office — an SO or an HO",
        },
        {
          label: "Sub-Office",
          sub: "Accounts to its Head Office only",
        },
        {
          label: "Head Office",
          sub: "Principal office for its group of offices",
        },
        {
          label: "Postal Accounts Office",
          sub: "Receives and audits the Head Office accounts",
        },
      ],
    },
    {
      kind: "timeline",
      id: "ch01-night-office-evening",
      title: "One evening at a night post office",
      caption:
        "The DG-approved extended hours, and the inner clocks that close earlier than the counter itself.",
      tone: "amber",
      events: [
        {
          when: "6:00 PM",
          label: "Last TMO payment",
          sub: "Telegraphic money orders are paid up to 6 PM",
        },
        {
          when: "7:00 PM",
          label: "Last Savings Bank deposit",
          sub: "SB deposits and cash certificate sales, weekdays only",
        },
        {
          when: "8:30 PM",
          label: "Counter closes",
          sub: "The ceiling up to which the Director-General may extend hours",
        },
        {
          when: "Sundays",
          label: "One shift, 10:00 to 17:00",
          sub: "No delivery, no money-order payment, no Savings Bank work",
        },
        {
          when: "All days",
          label: "Mobile PO evening rounds",
          sub: "Late posting per the published route schedule",
        },
      ],
    },
    {
      kind: "compare",
      id: "ch01-three-late-channels",
      title: "Three ways to post after hours",
      caption:
        "The ordinary office, the night post office and the mobile post office compared on closing time, Sundays and business.",
      tone: "violet",
      columns: [
        {
          label: "Ordinary post office",
          sub: "Hours fixed by the Head of the Circle",
          rows: [
            "Closes at the notified counter hours",
            "Closed on Sundays and post office holidays",
            "Registered, insured, VP and TMO booked 6 to 7 hours",
            "Late-fee posting window at important offices",
          ],
        },
        {
          label: "Night Post Office",
          sub: "Extended by the Director-General",
          rows: [
            "Open up to 8:30 PM",
            "Sundays: one shift, 10:00 to 17:00",
            "Registered, VP, TMO, IPO and stamps in extended hours",
            "SB deposits to 7 PM, TMO payment to 6 PM",
          ],
        },
        {
          label: "Mobile Post Office",
          sub: "A van on a published route",
          rows: [
            "Evening rounds at different timings",
            "Closed on Sundays and postal holidays",
            "Registered letter mail and air parcels; never insured or VP",
            "Madras and Nagpur vans also booked money orders",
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
      source: "India Post — official network figures (indiapost.gov.in, as on 31 March 2025)",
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
    {
      label: "Night post office ceiling",
      value: "8:30 PM",
      sub: "Extension sanctioned by the Director-General",
      source: "PO Guide Part I, Section I, Clause 3",
    },
    {
      label: "Sunday shift at night post offices",
      value: "10:00 to 17:00",
      sub: "One shift; delivery, MO and SB suspended",
      source: "PO Guide Part I, Section I, Clause 3(iii)",
    },
    {
      label: "Cities served by Mobile Post Offices",
      value: "12",
      numeric: 12,
      sub: "From Bombay to Bhilai Industrial Township",
      source: "PO Guide Part I, Section I, Clause 4",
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
      kind: "hierarchy",
      id: "ch04-pay-modes",
      title: "Five legal ways to pay postage",
      caption: "Post Office Rules, 2024, rule 9. Each mode leaves its own proof of payment.",
      tone: "violet",
      root: { label: "Payment of postage", sub: "Rule 9 · prepayment mandatory (Reg 5(2))" },
      branches: [
        { label: "At the counter", sub: "Point-of-sale receipt", children: [{ label: "(a) Cash" }, { label: "(b) Digital payment" }] },
        { label: "On the item", sub: "Right top corner, address side", children: [{ label: "(c) Postage stamp", sub: "Adhesive or embossed" }, { label: "(d) Franking impression", sub: "Remotely managed machine" }] },
        { label: "Other", sub: "As the Regulations specify", children: [{ label: "(e) Any other mode", sub: "e.g. Book Now Pay Later (Reg 7)" }] },
      ],
    },
    {
      kind: "matrix",
      id: "ch04-stamp-types",
      title: "Types of postage stamps",
      caption: "Post Office Regulations, 2024, regulation 13. All of them can pay postage.",
      tone: "teal",
      columns: ["Type", "What it is", "Printing"],
      rows: [
        { label: "Definitive", cells: ["Day-to-day postage needs", "Printed and reprinted as needed"] },
        { label: "Commemorative", cells: ["Marks an event, institution, theme or person", "Printed once, limited numbers and period"] },
        { label: "Special", cells: ["Thematic: flora, fauna, architecture, art", "No specific event"] },
        { label: "Joint issue", cells: ["Issued by India with another country", "On agreed terms"] },
        { label: "My Stamp", cells: ["Personalised with the customer's image or design", "As per administrative instructions"] },
      ],
    },
    {
      kind: "matrix",
      id: "ch04-stamp-validity",
      title: "Is this stamp valid?",
      caption: "PO Guide Clause 13 and regulation 7 of the Post Office Regulations, 2024.",
      tone: "rose",
      columns: ["Stamp or mark", "Valid?", "Rule"],
      rows: [
        { label: "Obliterated, defaced, torn or cut", cells: ["No", "Clause 13(1) · Reg 7(b)"] },
        { label: "Word or design added, not by the DG", cells: ["No", "Clause 13(1) · Reg 7(c)"] },
        { label: "Cut from an embossed envelope, postcard or wrapper", cells: ["No", "Clause 13(1) · Reg 7(d)"] },
        { label: "Revenue stamp", cells: ["No", "Clause 10, Note"] },
        { label: "Already used, reused with intent", cells: ["No — offence; item not delivered", "Reg 9"] },
        { label: "Perforated with initials in minute holes", cells: ["Yes", "Clause 13, Note · Reg 7 proviso"] },
        { label: "Commemorative stamp", cells: ["Yes", "Reg 13(b)(ii)"] },
      ],
    },
    {
      kind: "compare",
      id: "ch04-franking-compare",
      title: "Franking: PO Guide and today",
      caption: "Clause 11 for the book answer; regulation 176 for the current position.",
      tone: "amber",
      columns: [
        { label: "PO Guide (Clause 11)", sub: "Mechanical machine, meter reset at the post office", rows: ["Licence: Head of the Postal Division", "One licence per machine", "Not more than two offices of posting", "Window Delivery Ticket and Daily Docket", "Same date as the frank"] },
        { label: "Today (Regulation 176)", sub: "Remotely managed franking machine", rows: ["Licence: Divisional Head or independent Gazetted Postmaster", "DG-authorised vendors and models only", "One designated post office", "Statement of mailing", "Same day, or next working day"] },
      ],
    },
  ],
  officialData: [
    { label: "Modes of payment", value: "5", numeric: 5, sub: "Rule 9, Post Office Rules, 2024", source: "G.S.R. 767(E), 16.12.2024" },
    { label: "Licence dies per article", value: "1", numeric: 1, sub: "Value dies may repeat", source: "PO Guide Part I, Clause 11(7)" },
    { label: "Fictitious stamps", value: "BNS s. 186", sub: "Formerly IPC s. 263-A", source: "Bharatiya Nyaya Sanhita, 2023" },
    { label: "Letter postage", value: "₹5 / 20 g", sub: "Schedule I", source: "Post Office Regulations, 2024" },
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
      id: "ch05-valuables",
      title: "Valuables: insured or not at all",
      caption: "Clause 17 and regulations 25(1)(n) and 28 of the Post Office Regulations, 2024.",
      tone: "amber",
      columns: [
        { label: "Must be insured", sub: "Never in an uninsured item", rows: ["Coin and bullion", "Currency and bank notes", "Precious stones and jewellery", "Articles wholly or partly of gold or silver", "Bearer securities, travellers' cheques (today)"] },
        { label: "Not covered by Clause 17", sub: "Explanation to Clause 17", rows: ["Electro-plated or other plated goods", "Cut counterfeit coins for Currency Departments and Mints", "Defaced notes for the Currency Department"] },
      ],
    },
    {
      kind: "hierarchy",
      id: "ch05-posting-modes",
      title: "Five ways to post an item today",
      caption: "Post Office Regulations, 2024, regulation 22. Accountable items always get a receipt (regulation 23).",
      tone: "teal",
      root: { label: "Posting of items", sub: "Regulation 22" },
      branches: [
        { label: "(a) Letter box", sub: "Fully prepaid letter mail", children: [{ label: "Not franked items" }, { label: "Not periodicals or registered newspapers" }, { label: "Not accountable items" }] },
        { label: "(b) Counter", sub: "All accountable items", children: [{ label: "Receipt given" }] },
        { label: "(c)–(e) Other channels", sub: "As per administrative instructions", children: [{ label: "Franchisee outlet" }, { label: "Self-booking kiosk", sub: "Designated by Regional Head" }, { label: "Web or mobile app" }] },
      ],
    },
    {
      kind: "flow",
      id: "ch05-address-side",
      title: "Getting the address side right",
      caption: "Clauses 23–25 and regulations 16 and 25(1)(h).",
      tone: "violet",
      steps: [
        { label: "Stamp at right top corner", sub: "Stuck to the item, not a tied label" },
        { label: "Fewest stamps possible", sub: "Higher denominations" },
        { label: "No look-alike labels", sub: "Charity stamps, seals, mock franks" },
        { label: "Address clearly readable", sub: "Nothing blocking it" },
        { label: "Special marking at top", sub: "'Registered', 'Insured for Rs ___'" },
      ],
    },
  ],
  officialData: [
    { label: "Date stamps per article", value: "At least 2", sub: "Posting and delivery offices", source: "PO Guide Part I, Clause 15" },
    { label: "Posting modes today", value: "5", numeric: 5, sub: "Box, counter, outlet, kiosk, app", source: "Post Office Regulations, 2024, reg. 22" },
    { label: "Special articles at counter", value: "30 min", sub: "Before mail closes", source: "PO Guide Part I, Clause 21" },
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
      kind: "hierarchy",
      id: "ch06-who-receives",
      title: "Who may receive the article",
      caption: "PO Guide Part I, Clauses 35–39 and Post Office Regulations, 2024, regulation 41.",
      tone: "teal",
      root: { label: "Legal delivery", sub: "Clause 35" },
      branches: [
        { label: "Addressee", sub: "At house or office", children: [{ label: "Signs receipt for registered" }] },
        { label: "Servant or agent", sub: "Usually authorised", children: [{ label: "Written authority for registered" }] },
        { label: "Special cases", sub: "Clauses 38–39", children: [{ label: "Firms: special list" }, { label: "Pardanashin woman: via witness" }] },
      ],
    },
    {
      kind: "compare",
      id: "ch06-window-or-door",
      title: "Door delivery or window delivery?",
      caption: "Clauses 41, 42 and 44 (Guide) with regulations 42 and 61.",
      tone: "amber",
      columns: [
        { label: "At the door", sub: "Ordinary manner", rows: ["Insured up to ₹500", "Parcel up to 10 kg (one attempt, Guide)", "Accountable items: two attempts (today)"] },
        { label: "At the window", sub: "After an intimation", rows: ["Insured above ₹500", "Parcel above 10 kg (Guide)", "Customs duty above the set limit", "After two failed attempts (today)"] },
      ],
    },
  ],
  officialData: [
    { label: "Detention after refusal", value: "7 days", sub: "Registered article", source: "PO Guide Part I, Clause 37" },
    { label: "Delivery attempts today", value: "2", numeric: 2, sub: "Accountable items", source: "Post Office Regulations, 2024, reg. 42" },
    { label: "Insured at window above", value: "₹500", sub: "Clause 42", source: "PO Guide Part I, Clause 42" },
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
      id: "ch07-redirection-rules",
      title: "Can this article be redirected?",
      caption: "PO Guide Part I, Clauses 67–71.",
      tone: "teal",
      steps: [
        { label: "Addressee is elsewhere", sub: "Clause 67(1)" },
        { label: "Not yet tendered", sub: "Article or notice not offered" },
        { label: "At office of address", sub: "No interception in transit" },
        { label: "Unopened if by agent", sub: "Receipt unsigned if registered" },
        { label: "Letters free · parcels half rate", sub: "Clause 71" },
      ],
    },
    {
      kind: "flow",
      id: "ch07-undelivered-path",
      title: "Path of an undeliverable item",
      caption: "Clauses 74–75 and regulations 62, 64, 67 and 68.",
      tone: "amber",
      steps: [
        { label: "Enquiries fail", sub: "Office of address" },
        { label: "Held 7 days", sub: "Clause 74(b) · Reg 64" },
        { label: "Back to sender", sub: "If sender's address shown" },
        { label: "Else to RLO", sub: "15 days / 30 days today" },
        { label: "Disposal", sub: "Waste, public use, auction, destroy" },
      ],
    },
  ],
  officialData: [
    { label: "Poste Restante", value: "1 month", sub: "V.P.: 7 days", source: "PO Guide Part I, Clause 65" },
    { label: "Address change valid", value: "3 months", sub: "Unless renewed", source: "Clause 73 · Regulations, 2024, reg. 69" },
    { label: "RLO detention", value: "15 / 30 days", sub: "Unaccountable / accountable", source: "Post Office Regulations, 2024, reg. 67" },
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
      id: "ch08-sealing",
      title: "Preparing an insured letter",
      caption: "PO Guide Part I, Clauses 175–180.",
      tone: "teal",
      steps: [
        { label: "Strong cover", sub: "No window or bordered envelope" },
        { label: "Identical wax seals", sub: "Every flap, seam and knot" },
        { label: "Stamps spaced apart", sub: "Can't hide damage" },
        { label: "Value at top", sub: "Words + figures, no erasure" },
        { label: "Window + receipt", sub: "Fully prepaid" },
      ],
    },
  ],
  officialData: [
    { label: "Insurance limit", value: "₹1 lakh", sub: "Currency notes ₹20,000", source: "Post Office Regulations, 2024, reg. 133" },
    { label: "COD fee", value: "1.6%", sub: "Up to ₹6,500 recovered", source: "Regulations, 2024, Schedule IV, Table III" },
    { label: "Claim limit", value: "60 days", sub: "From booking", source: "Regulations, 2024, reg. 75" },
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
      kind: "flow",
      id: "ch09-limits",
      title: "Parcel limits: Guide → today",
      caption: "PO Guide Part I, Clause 146 · Post Office Regulations, 2024, regulation 96.",
      tone: "teal",
      steps: [
        { label: "Unregistered: 4 kg", sub: "Guide" },
        { label: "Registered via BO: 10 kg", sub: "Guide" },
        { label: "Registered other: 20 kg", sub: "Guide · 1 m / 1.8 m" },
        { label: "India Post Parcel: 35 kg", sub: "Today · 1.5 m / 3 m" },
      ],
    },
  ],
  officialData: [
    { label: "Max weight today", value: "35 kg", sub: "Or volumetric weight", source: "Post Office Regulations, 2024, reg. 96" },
    { label: "Max length today", value: "1.5 m", sub: "Length + girth 3 m", source: "Regulations, 2024, reg. 96" },
    { label: "Letters inside", value: "1", sub: "To the parcel's addressee", source: "PO Guide Part I, Clause 145" },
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
