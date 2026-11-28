/**
 * DAK 360 — Chapter 1: Organization of Department of Posts & Types of Post Offices
 * ─────────────────────────────────────────────────────────────────────────────
 * Authoritative, high-yield study module aligned with:
 *   - Official Directorate Organization Chart (As on 11.06.2019)
 *   - PO Guide Part I: Clauses 1, 2, 3, 4
 *   - Postal Manual Volume V: Rules 1, 2, 3, 4, 5, 6, 7, 8
 *   - Directorate Notification F.No. 17-08/2018-SPN-I
 *
 * Built strictly according to the 4-Pillar Visual & Infographic Study Standard:
 *   Pillar 1: Apex Governance, Functional Directorates & 23 Circles
 *   Pillar 2: Classes of Post Offices, Night POs & Specialized Units Matrix
 *   Pillar 3: Statutory Rules Vault & 10 High-Yield Exam Traps
 *   Pillar 4: Multi-Circle Solved PYQs (PA/SA, Postman, Mail Guard, MTS, IP)
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Two foundational pillars govern the Department of Posts: apex administrative command from Dak Bhawan, and the operational classification of post offices across India. This chapter maps the chain of command from the Directorate down to the village Branch Post Office, details all 23 Postal Circles plus Base Circle, outlines specialized directorates and institutions (RAKNPA, CEPT, PTCs, CSD, RLO, PSD, MMS), explains the statutory rules for Night and Mobile Post Offices, and provides high-yield exam traps with authentic multi-circle solved questions.",
  why: "Every departmental examination (MTS, Postman/Mail Guard, Postal Assistant/Sorting Assistant, and Inspector of Posts) begins with PO Guide Part I Clauses 1 to 4 and Postal Manual Volume V Rules 1 to 8. Mastering administrative jurisdictions, Circle headquarters, office classes, specialized units, and operational limits is essential for maximum scoring in Paper I.",
  example: "An examination candidate must know: (1) Value Payable (VP) articles and Money Orders can NEVER be booked to the address of an Army Post Office (APO); (2) Night Post Offices can operate up to 8:30 PM on weekdays under CPMG authorization, but never transact Money Orders or Savings Bank business during extended hours; (3) a Branch Post Office is the only office authorized to account directly to either an HO or an SO; and (4) RAKNPA is situated at Ghaziabad while CEPT is situated at Mysuru.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1: Administrative Command, Functional Directorates & 23 Circles
  // ==========================================================================
  {
    heading: "Administrative Command, Functional Directorates & 23 Postal Circles",
    source: "Official Organization Chart (11.06.2019) · PO Guide Part I, Clause 1 · Postal Manual Vol V, Rules 1–4",
    blocks: [
      {
        kind: "para",
        text: "The Department of Posts functions under the Ministry of Communications, Government of India, governed statutorily by the Indian Post Office Act, 1898. Apex administrative control of the entire postal establishment throughout India is vested in the Director General of Postal Services (DG Posts), working in tandem with the Secretary (Posts) and the Postal Services Board at Dak Bhawan, New Delhi.",
      },
      {
        kind: "concept",
        title: "The Director General & The Postal Services Board (PSB)",
        lead: "Apex leadership, functional portfolios, and institutional coordination",
        body: [
          "Apex Leadership Structure: The Secretary to the Government of India in the Department of Posts serves as the Chairman of the Postal Services Board (PSB). Supreme operational control is exercised by the Director General, Postal Services.",
          "The Postal Services Board (PSB) is the apex decision-making body for postal administration, postal policy, technology, and operations. The Board consists of the Chairman, seven functional Members, and the Additional DG (Coordination):",
          "1. Member (Personnel) — Human resource management, service conditions, staff postings, and transfers.",
          "2. Member (Operations) — Mail delivery, transmission, processing, logistics, and counter operations.",
          "3. Member (Technology) — IT Modernization, digital platforms, network infrastructure, and cybersecurity.",
          "4. Member (Postal Life Insurance) — Management of PLI, RPLI, investment portfolios, and claims.",
          "5. Member (Human Resource Development) — Recruitment policies, staff training, and postal training centres (PTCs).",
          "6. Member (Planning & Estates) — Postal infrastructure, civil wing, estate acquisition, and network expansion.",
          "7. Member (Financial Services) — Post Office Savings Bank (POSB), small savings schemes, IPPB coordination, and retail financial products.",
          "The Additional Secretary & Financial Advisor (AS&FA) serves as a permanent invitee to the Board. A senior officer of the Directorate acts as Secretary to the Postal Services Board.",
        ],
        points: [
          "Statutory Foundation: Indian Post Office Act, 1898",
          "Apex Directorate: Dak Bhawan, Sansad Marg, New Delhi 110001",
          "Board Composition: Chairman + 7 Functional Members + Addl. DG Coordination + AS&FA Invitee",
          "Triple Capacity of DG: Head of Department, PSB leadership, and Secretary to GoI (Posts)",
        ],
        source: "Official Directorate Organization Chart · PO Guide Part I, Clause 1",
        origin: "manual",
      },
      {
        kind: "diagram",
        diagramId: "ch01-command-tree",
      },
      {
        kind: "concept",
        title: "Specialized Functional Directorates & National Training Establishments",
        lead: "Autonomous directorates, apex academy, technology hub, and training centres",
        body: [
          "Specialized Business Directorates: To run commercial and logistics operations on corporate principles, the Department operates three dedicated Directorates: (1) Postal Life Insurance (PLI) Directorate, (2) Business Development Directorate (BDMD), and (3) Parcel Directorate.",
          "RAKNPA Ghaziabad: Rafi Ahmed Kidwai National Postal Academy (located at Ghaziabad, Uttar Pradesh) is the apex national training institute of the Department of Posts, primarily responsible for induction and in-service training of Indian Postal Service (IPoS Group 'A') officers.",
          "CEPT Mysuru: The Centre for Excellence in Postal Technology (situated at Mysuru, Karnataka) is the nodal technological development and research hub, spearheading software architecture, Core Banking Solution (CBS), McCamish Insurance platform, and Darpan rural digital devices.",
          "The 6 Postal Training Centres (PTCs): Impart induction and in-service professional training to postal personnel across India. The 6 centres are located at: (1) Saharanpur (Uttar Pradesh), (2) Vadodara (Gujarat), (3) Mysuru (Karnataka), (4) Madurai (Tamil Nadu), (5) Darbhanga (Bihar), and (6) Guwahati (Assam).",
        ],
        points: [
          "Apex Officer Academy: RAKNPA Ghaziabad (Uttar Pradesh)",
          "Technology Research Hub: CEPT Mysuru (Karnataka)",
          "6 PTCs: Saharanpur (UP), Vadodara (GJ), Mysuru (KA), Madurai (TN), Darbhanga (BR), Guwahati (AS)",
          "Dedicated Directorates: PLI Directorate, Parcel Directorate, Business Development Directorate",
        ],
        source: "Directorate Functional Organization Chart · RAKNPA & CEPT Mandates",
        origin: "manual",
      },
      {
        kind: "compare",
        title: "Postal Circles: 1985 Guide (Historic) vs Present Network",
        book: "The 1985 printed edition of PO Guide Part I listed 16 Postal Circles headed by Postmasters General.",
        today: "Today there are 23 Postal Circles headed by Chief Postmasters General (CPMG), plus 1 Base Circle (Army Postal Service).",
      },
      {
        kind: "factgrid",
        title: "Apex Postal Hierarchy & Network Figures at a Glance",
        facts: [
          { label: "Apex Directorate", value: "Dak Bhawan, New Delhi" },
          { label: "Postal Circles", value: "23 Civil + 1 Base" },
          { label: "Regional Headquarters", value: "54 Regions (PMG)" },
          { label: "Total Post Offices", value: "1,64,999 Offices" },
          { label: "Rural Footprint", value: "1,49,385 (89.9%)" },
          { label: "Training Infrastructure", value: "RAKNPA + 6 PTCs + CEPT" },
        ],
        source: "PO Guide Part I, Clause 1 · Official India Post Statistics",
      },
      {
        kind: "table",
        title: "Complete Statutory Matrix: All 23 Postal Circles & Jurisdictions",
        columns: [
          "Sl. No.",
          "Postal Circle",
          "Headquarters",
          "Jurisdiction / States & Union Territories Covered",
        ],
        rows: [
          ["1", "Andhra Pradesh", "Vijayawada", "Andhra Pradesh state and Yanam district (of UT Puducherry)"],
          ["2", "Assam", "Guwahati", "Assam state"],
          ["3", "Bihar", "Patna", "Bihar state"],
          ["4", "Chhattisgarh", "Raipur", "Chhattisgarh state"],
          ["5", "Delhi", "New Delhi", "National Capital Territory of Delhi"],
          ["6", "Gujarat", "Ahmedabad", "Gujarat state, Dadra & Nagar Haveli, and Daman & Diu"],
          ["7", "Haryana", "Ambala", "Haryana state (except Gurugram and Faridabad for certain RMS alignments)"],
          ["8", "Himachal Pradesh", "Shimla", "Himachal Pradesh state"],
          ["9", "Jammu & Kashmir", "Srinagar", "UT of Jammu & Kashmir and UT of Ladakh"],
          ["10", "Jharkhand", "Ranchi", "Jharkhand state"],
          ["11", "Karnataka", "Bengaluru", "Karnataka state"],
          ["12", "Kerala", "Thiruvananthapuram", "Kerala state, Lakshadweep UT, and Mahe district (of UT Puducherry)"],
          ["13", "Madhya Pradesh", "Bhopal", "Madhya Pradesh state"],
          ["14", "Maharashtra", "Mumbai", "Maharashtra state and Goa state"],
          ["15", "North East", "Shillong", "Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland, and Tripura"],
          ["16", "Odisha", "Bhubaneswar", "Odisha state"],
          ["17", "Punjab", "Chandigarh", "Punjab state and Chandigarh Union Territory"],
          ["18", "Rajasthan", "Jaipur", "Rajasthan state"],
          ["19", "Tamil Nadu", "Chennai", "Tamil Nadu state, Puducherry UT (main), and Karaikal district"],
          ["20", "Telangana", "Hyderabad", "Telangana state"],
          ["21", "Uttar Pradesh", "Lucknow", "Uttar Pradesh state"],
          ["22", "Uttarakhand", "Dehradun", "Uttarakhand state"],
          ["23", "West Bengal", "Kolkata", "West Bengal state, Sikkim state, and Andaman & Nicobar Islands UT"],
        ],
        source: "PO Guide Part I, Clause 1 (Table) · Department of Posts Directory",
        note: "Crucial Exam Geography Traps: (1) Yanam enclave falls under Andhra Pradesh Circle; (2) Mahe enclave and Lakshadweep fall under Kerala Circle; (3) Sikkim and Andaman & Nicobar Islands fall under West Bengal Circle; (4) Goa falls under Maharashtra Circle; (5) The 6 NE states (excluding Assam and Sikkim) fall under North East Circle.",
      },
      {
        kind: "concept",
        title: "Field Sub-Divisions & Hierarchical Command Chain",
        lead: "The administrative ladder from the Circle down to the Sub-Division",
        body: [
          "Postal Circles are divided into Postal Regions, each commanded by a Postmaster General (PMG). In smaller Circles, the Chief Postmaster General (CPMG) directly commands the Divisions.",
          "Regions are divided into Postal Divisions (headed by a Senior Superintendent of Post Offices — SSPOs, or Superintendent of Post Offices — SPOs) and Railway Mail Service (RMS) Divisions (headed by an SSRM or SRM).",
          "Each Postal Division is further partitioned into Sub-Divisions, each placed under the direct administrative charge of an Inspector of Posts (IP) or Assistant Superintendent of Posts (ASPO).",
          "Sub-Divisional Inspectors are the primary field supervisory officers responsible for regular inspections of all Sub-Offices and Branch Offices within their beat, monitoring mail transit, and investigating postal complaints.",
        ],
        points: [
          "Circle Level: Chief Postmaster General (CPMG) — Apex Head of Circle",
          "Regional Level: Postmaster General (PMG) — Regional Head",
          "Divisional Level: SSPOs / SPOs (Postal) and SSRM / SRM (RMS)",
          "Sub-Divisional Level: Inspector Posts (IP) / Assistant Superintendent of Posts (ASPO)",
        ],
        source: "Postal Manual Vol V, Rules 1–4 · PO Guide Part I, Clause 1",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Army Postal Service (APS) & Base Circle Operations",
        lead: "Specialized military mail establishment catering to Armed Forces personnel",
        body: [
          "The military mail requirements of the Indian Armed Forces are met by the Army Postal Service (APS), designated as the Base Circle. The Base Circle is commanded by an officer of the rank of Major General designated as Additional Director General, Army Postal Service (Addl DG APS), West Block, R.K. Puram, New Delhi.",
          "Staffing Ratio: 75% of the other ranks in the Army Postal Service are drawn on deputation from the civil Department of Posts, while the remaining 25% are recruited directly from the Army.",
          "Operational Establishment: APS operates through two primary Central Base Post Offices: (1) 1 CBPO (56 Army Post Office, New Delhi), and (2) 2 CBPO (99 Army Post Office, Kolkata). Defense mail is routed further to Field Post Offices (FPOs) and Section Base Post Offices (SBPOs).",
          "STRICT PROHIBITION (Clause 2 Note): No Value Payable (VP) article and No Money Order can be booked to the address of an Army Post Office (APO/FPO).",
        ],
        points: [
          "Apex APS Head: Additional Director General APS (Major General rank)",
          "Deputation Quota: 75% drawn from civil postal staff, 25% from military cadre",
          "Primary CBPOs: 1 CBPO (56 APO, New Delhi) and 2 CBPO (99 APO, Kolkata)",
          "Field Units: Field Post Offices (FPOs) and Section Base Post Offices (SBPOs)",
          "Statutory Booking Ban: No VP articles and No Money Orders to APO addresses",
        ],
        source: "Official Directorate Functional Chart · PO Guide Part I, Clause 1 (Note) & Clause 2 (Note)",
        origin: "manual",
      },
      {
        kind: "diagram",
        diagramId: "ch01-network-figures",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2: Classes of Post Offices, Night Post Offices & Specialized Units
  // ==========================================================================
  {
    heading: "Classes of Post Offices, Night Post Offices & Specialized Units",
    source: "Official Directorate Chart · PO Guide Part I, Clauses 2, 3 & 4 · Postal Manual Vol V, Rules 5–8",
    blocks: [
      {
        kind: "para",
        text: "Under Clause 2 of PO Guide Part I and Postal Manual Volume V, post offices in India are categorized into three statutory classes: Head Post Offices (HO), Sub-Post Offices (SO), and Branch Post Offices (BO). In addition, specialized postal facilities operate under Clauses 3 and 4 to meet extended evening and suburban public needs, supported by specialized circle-level establishments.",
      },
      {
        kind: "diagram",
        diagramId: "ch01-three-office-types",
      },
      {
        kind: "table",
        title: "Statutory Classification: Head, Sub & Branch Post Offices",
        columns: [
          "Office Class",
          "Designation of In-Charge",
          "Accounting Status & Link",
          "Permitted Scope of Business",
          "Key Statutory Powers & Working Hours",
        ],
        rows: [
          [
            "General Post Office (GPO)",
            "Chief Postmaster (Gazetted, STS/JAG rank)",
            "Apex Self-Accounting Head Office situated at Circle HQ",
            "Full postal, banking (POSB), insurance (PLI/RPLI), foreign mail & parcels",
            "8 hours daily. Statutory Rule: Every GPO is a Head Office, but every Head Office is NOT a GPO.",
          ],
          [
            "Head Post Office (HO)",
            "Head Postmaster (Gazetted or Non-Gazetted)",
            "Self-Accounting unit; directly in account with Postal Accounts Office (PAO)",
            "Main accounts office consolidating all financial transactions of subordinate SOs & BOs",
            "First Class Head Postmasters exercise all administrative and disciplinary powers of an SPO over own office and staff (Vol V, Rule 6).",
          ],
          [
            "Sub-Post Office (SO)",
            "Sub-Postmaster (SPM)",
            "Subordinate office; Accounts Office is strictly its parent Head Office (HO)",
            "Full counter business: mail, POSB, certificates, and delivery within its beat",
            "Submits daily accounts (ACG-22) and cash remittance in Account Bag to parent HO.",
          ],
          [
            "Town Sub-Office (TSO)",
            "Sub-Postmaster (SPM)",
            "Subordinate office in account with parent HO",
            "Standard counter and delivery facilities for municipal and urban zones",
            "A Sub-Office situated within the same municipal town as its parent Head Office.",
          ],
          [
            "Branch Post Office (BO)",
            "Branch Postmaster (GDS BPM)",
            "Unique Accounting Link: May account directly to EITHER an HO OR an SO (Rule 7)",
            "Basic postal, micro-savings, money orders, and rural mail delivery via Darpan terminal",
            "Strictly 4 to 5 hours maximum daily. Branch Post Offices are the ONLY units that can account directly to either an HO or an SO.",
          ],
        ],
        source: "PO Guide Part I, Clause 2 · Postal Manual Vol V, Rules 5–8",
        note: "Statutory Distinction: An HO accounts to PAO; an SO accounts only to its HO; a BO is uniquely authorized to account to either an HO or an SO. A First Class Postmaster's powers apply strictly to their own office, not the entire division.",
      },
      {
        kind: "table",
        title: "Specialized Field Establishments & Support Units Matrix",
        columns: [
          "Specialized Unit",
          "Reporting Authority",
          "Core Functional Purpose",
          "Crucial Operational Standard",
        ],
        rows: [
          [
            "Circle Stamp Depot (CSD)",
            "Chief Postmaster General (CPMG)",
            "Central storage, custody, and bulk distribution of postage stamps, philatelic issues, and revenue stationery",
            "Supplies all Head Post Offices and philatelic bureaux within the Circle.",
          ],
          [
            "Returned Letter Office (RLO)",
            "Chief Postmaster General (CPMG)",
            "Treatment, opening, decoding, and ultimate disposal of unclaimed, refused, and unaddressed postal articles",
            "Governed by PO Guide Part I Section V; articles that cannot be delivered to addressee or returned to sender are destroyed under prescribed rules.",
          ],
          [
            "Postal Stores Depot (PSD)",
            "Regional Postmaster General / CPMG",
            "Procurement, warehousing, and supply of department stationery, forms, weighing scales, date stamps, and uniforms",
            "Equips all post offices and sorting hubs with standard postal apparatus.",
          ],
          [
            "Mail Motor Service (MMS)",
            "Regional PMG / Senior Manager MMS",
            "Conveyance of closed mail bags and transit consignments via department-owned motor vehicles",
            "Connects post offices, railway stations, airports, and sorting hubs on fixed time-tables.",
          ],
          [
            "Foreign Post Office (FPO)",
            "Regional PMG / CPMG",
            "Exchange of international mail, customs clearance, assessment of import customs duty, and parcel delivery",
            "Works in coordination with Central Board of Indirect Taxes and Customs (CBIC).",
          ],
          [
            "Head Record Office (HRO)",
            "SSRM / SRM (RMS Division)",
            "Stationary record office situated at the headquarters of an RMS Division",
            "Maintains all records, duty rosters, stationery, and accounts of RMS transit mail sections.",
          ],
          [
            "Sub Record Office (SRO)",
            "SSRM / SRM (RMS Division)",
            "Record office situated at important railway junction stations other than divisional HQ",
            "Maintains records and daily work of mail offices and moving sections attached to that station.",
          ],
        ],
        source: "Official Directorate Functional Chart · Postal Manual Vol V & VII",
        note: "High-yield Exam Focus: Questions repeatedly test the difference between CSD (stamps) and PSD (forms/equipment), and the role of RLO (undeliverable mail).",
      },
      {
        kind: "compare",
        title: "Extended Facility Comparison: Night Post Office vs Mobile Post Office",
        book: "Night Post Office (Clause 3): Fixed premises operating up to 8:30 PM (weekdays) and 5:00 PM (Sundays/holidays). Sanctioned by CPMG/DG. Transacts registered/speed post and stamp sales, but strictly NO Money Orders or Savings Bank business during extended hours.",
        today: "Mobile Post Office (Clause 4): Motor vans operating on fixed urban schedules in cities like Chennai, Mumbai, Delhi. Provides counter service for late outward airmail and registered mail. Strictly NO Insured mail, VP articles, Money Orders, or Savings Bank transactions.",
      },
      {
        kind: "callout",
        tone: "caution",
        title: "Clause 3: Night Post Offices — Working Hours & Statutory Prohibitions",
        text: "1. Sanctioning Authority: Working hours are fixed by the Head of the Circle (CPMG). The DG Posts may extend hours up to 8:30 PM on weekdays and up to 5:00 PM on Sundays/Postal Holidays.\n2. Permitted Business in Extended Hours: Booking of registered articles (including Speed Post and VP articles), sale of postage stamps/stationery, and booking of parcels.\n3. STRICT PROHIBITIONS during extended hours: (a) NO Money Orders are issued or paid; (b) NO Savings Bank or Cash Certificate transactions; (c) NO delivery work on Sundays/Holidays; and (d) Letter boxes cleared only ONCE on Sundays/Holidays.",
      },
      {
        kind: "steps",
        title: "Branch Post Office (BO) Accounting & Remittance Lifecycle",
        items: [
          {
            title: "1. Beat Delivery & Counter Transactions",
            text: "GDS BPM conducts postal transactions (booking registered letters, speed post, deposits, withdrawals) via Darpan biometric terminal during sanctioned hours (4 to 5 hours).",
          },
          {
            title: "2. Daily Accounting & Journal Generation",
            text: "BPM enters daily receipts and payments in the BO Daily Account (Form ACG-22). Cash balance is compared against the sanctioned maximum cash balance.",
          },
          {
            title: "3. Cash Remittance & Bag Closure",
            text: "Surplus cash exceeding the cash limit is placed in a Cash Bag, entered in the BO Slip, and sealed inside the Account Bag addressed to parent HO or SO.",
          },
          {
            title: "4. Verification & Audit by Account Office",
            text: "The parent Account Office (SO or HO) opens the Account Bag, reconciles transactions in the Sub-Office Account, and issues fresh cash or stamps as requisitioned.",
          },
        ],
        source: "Postal Manual Vol V, Rule 7 · BO Rules",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3: Statutory Rules Vault, 10 Exam Traps & Solved PYQ Bank
  // ==========================================================================
  {
    heading: "Statutory Rules Vault, 10 Exam Traps & Multi-Circle Solved Questions",
    source: "Postal Manual Vol V · PO Guide Part I, Clauses 1–4 · Multi-Circle Exam Papers",
    blocks: [
      {
        kind: "callout",
        tone: "exam",
        title: "The 10 Golden Exam Traps & Gotchas (Memorize for Full Marks)",
        text: "1. APO Restrictions: Value-Payable (VP) articles and Money Orders (MO) can NEVER be addressed to an Army Post Office (APO/FPO) (Clause 2 Note).\n2. Dual Account Link: A Branch Office is the ONLY office in the postal network that may account directly to EITHER a Head Office or a Sub-Office (Vol V, Rule 7).\n3. First Class Postmaster Scope: A First Class Head Postmaster exercises powers of a Superintendent of Post Offices ONLY over their own office and staff, NEVER over other offices in the Division (Vol V, Rule 6).\n4. RMS Command Separation: An RMS Division is strictly commanded by an SSRM or SRM, NEVER by an SSPOs or SPOs.\n5. Specialized Units: CSD supplies stamps, PSD supplies equipment and stationery, RLO handles undeliverable mail, and MMS manages transport.\n6. Territorial Enclave Traps: Yanam belongs to Andhra Pradesh Circle; Mahe belongs to Kerala Circle; Lakshadweep belongs to Kerala Circle; Sikkim and Andaman & Nicobar belong to West Bengal Circle; Goa belongs to Maharashtra Circle.\n7. Night PO Sunday Work: On Sundays and holidays, Night Post Offices observe restricted hours up to 5:00 PM, clear letter boxes only ONCE, and do ZERO delivery work (Clause 3).\n8. Night PO Extended Hours Ban: Money Orders and Savings Bank transactions are STRICTLY FORBIDDEN after normal office hours in Night Post Offices (Clause 3).\n9. Training Institutions: RAKNPA is at Ghaziabad, CEPT is at Mysuru, and there are exactly 6 Postal Training Centres (PTCs).\n10. DG Triple Capacity: DG Posts acts as Head of Department + Chairman of Postal Services Board + Secretary to Government of India (Clause 1).",
      },
      {
        kind: "table",
        title: "Statutory Rules & Clauses Vault (Quick Memory Reference)",
        columns: [
          "Statute / Authority",
          "Clause / Rule",
          "Subject Matter",
          "Statutory Power / Crucial Standard",
        ],
        rows: [
          ["PO Guide Part I", "Clause 1", "Organization of Department", "DG Posts exercises supreme administrative control; heads Postal Services Board"],
          ["PO Guide Part I", "Clause 1 (Table)", "Postal Circles", "23 Postal Circles headed by CPMG + 1 Base Circle headed by Addl DG APS"],
          ["PO Guide Part I", "Clause 1 (Note)", "Army Postal Service", "Staffing: 75% civil postal deputation, 25% Army; 56 APO (New Delhi) & 99 APO (Kolkata)"],
          ["PO Guide Part I", "Clause 2", "Classes of Post Offices", "3 classes: Head Office, Sub-Office, Branch Office; GPO is 1st Class HO at Circle HQ"],
          ["PO Guide Part I", "Clause 2 (Note)", "Prohibited Booking to APO", "VP articles and Money Orders cannot be booked to APO/FPO addresses"],
          ["PO Guide Part I", "Clause 3", "Night Post Offices", "CPMG fixes hours; DG may extend up to 8:30 PM (5:00 PM Sundays); NO MO/SB after hours"],
          ["PO Guide Part I", "Clause 4", "Mobile Post Offices", "Motor van service; booking registered mail & selling stamps; NO Insurance, VP, MO, or SB"],
          ["Postal Manual Vol V", "Rule 1", "Superintendent of Post Offices", "Heads a Postal Division; exercises administrative & operational control over all post offices in the division"],
          ["Postal Manual Vol V", "Rule 2", "Head of Circle (CPMG)", "Apex operational and administrative head of a Postal Circle; sanctions Night PO hours and office establishments"],
          ["Postal Manual Vol V", "Rule 3", "Postmaster General / Regions", "Exercises regional administrative control in regionalized Circles; distinct from RMS command"],
          ["Postal Manual Vol V", "Rule 4", "Inspector of Posts (IP/ASPO)", "In charge of a Postal Sub-Division; conducts mandatory annual inspections and investigates complaints"],
          ["Postal Manual Vol V", "Rule 6", "First Class Postmaster", "Head of a First Class Head Post Office; exercises powers of an SPO over own office and staff only"],
          ["Postal Manual Vol V", "Rule 7", "Branch Post Office", "Lowest statutory unit; in direct account with either a Head Office or a Sub-Office"],
          ["Postal Manual Vol V", "Rule 8", "Town Sub-Office", "Sub-Office located in the same town as its parent Head Office"],
          ["Postal Manual Vol VII", "Rule 3", "Head Record Office (HRO)", "Main record office situated at the headquarters of an RMS Division"],
        ],
        source: "PO Guide Part I & Postal Manual Volumes V & VII",
        note: "Memorize the exact clause numbers and statutory authorities: questions frequently ask 'Under which clause are Night Post Offices governed?' (Clause 3).",
      },
      {
        kind: "qa",
        question: "Where is the Rafi Ahmed Kidwai National Postal Academy (RAKNPA) situated, and what is its primary role?",
        answer: "RAKNPA is located at Ghaziabad, Uttar Pradesh. It is the apex training academy of the Department of Posts responsible for conducting foundation and in-service training for Indian Postal Service (IPoS Group 'A') officers and senior managers.",
        source: "Official Functional Organization Chart · LDCE Inspector Posts Exam",
      },
      {
        kind: "qa",
        question: "Where is CEPT situated, and what role does it perform in postal modernization?",
        answer: "CEPT (Centre for Excellence in Postal Technology) is situated at Mysuru, Karnataka. It is the core technology development and IT implementation arm of the Department of Posts, managing the McCamish insurance engine, Core Banking Solution (CBS), and Darpan rural digital network.",
        source: "PA/SA Examination (Karnataka Circle) · Official Directorate Chart",
      },
      {
        kind: "qa",
        question: "How many Postal Training Centres (PTCs) exist in India and where are they located?",
        answer: "There are exactly 6 Postal Training Centres (PTCs) located at: (1) Saharanpur (Uttar Pradesh), (2) Vadodara (Gujarat), (3) Mysuru (Karnataka), (4) Madurai (Tamil Nadu), (5) Darbhanga (Bihar), and (6) Guwahati (Assam).",
        source: "Postman / Mail Guard Exam (Tamil Nadu Circle) · Directorate Functional Units",
      },
      {
        kind: "qa",
        question: "What is the primary function of a Circle Stamp Depot (CSD) and how does it differ from a Postal Stores Depot (PSD)?",
        answer: "A Circle Stamp Depot (CSD) handles the custody, stocking, and distribution of postage stamps, philatelic issues, and revenue stationery to Head Post Offices. In contrast, a Postal Stores Depot (PSD) stocks and supplies non-stamp postal apparatus such as weighing scales, date stamps, uniforms, forms, and books.",
        source: "PA/SA Examination (Maharashtra Circle) · Postal Manual Vol V",
      },
      {
        kind: "qa",
        question: "Which articles are strictly prohibited from being booked to the address of an Army Post Office (APO)?",
        answer: "Value-Payable (VP) articles and Money Orders (MO). Under the statutory Note to Clause 2 of PO Guide Part I, no VP article or Money Order can be addressed to 56 APO or 99 APO. Registered letters, speed post, and ordinary mail are permitted.",
        source: "PA/SA Examination (Kerala Circle, 2022) · PO Guide Part I, Clause 2 Note",
      },
      {
        kind: "qa",
        question: "A Branch Post Office can be placed in direct account with which of the following offices?",
        answer: "Either a Head Post Office (HO) OR a Sub-Post Office (SO). Under Postal Manual Volume V Rule 7, Branch Post Offices are the only class in the postal network with this dual accounting link. Sub-Offices can only account to a Head Office.",
        source: "Postman / Mail Guard Exam (Tamil Nadu Circle, 2021) · Postal Manual Vol V, Rule 7",
      },
      {
        kind: "qa",
        question: "What administrative and disciplinary powers are exercised by a First Class Head Postmaster under Postal Manual Volume V?",
        answer: "Under Postal Manual Volume V Rule 6, a First Class Head Postmaster exercises all the administrative, operational, and disciplinary powers of a Superintendent of Post Offices (SPO) strictly over their own office and staff. They hold NO authority over other post offices in the division.",
        source: "LDCE Inspector Posts (Maharashtra Circle, 2022) · Postal Manual Vol V, Rule 6",
      },
      {
        kind: "qa",
        question: "Who exercises administrative control over an RMS Division, and does a Superintendent of Post Offices (SPO) hold authority over Railway Mail Service units?",
        answer: "An RMS Division is strictly commanded by a Senior Superintendent RMS (SSRM) or Superintendent RMS (SRM). Under Postal Manual Volume V, Postal Divisions and RMS Divisions operate under separate chains of command; an SPO has NO administrative or disciplinary authority over RMS sorting hubs or transit mail offices.",
        source: "PA/SA Examination (Madhya Pradesh Circle, 2021) · Postal Manual Vol V, Rule 3",
      },
      {
        kind: "qa",
        question: "Under which Postal Circle does the Union Territory enclave of Yanam fall?",
        answer: "Andhra Pradesh Circle. Although an enclave of UT Puducherry, Yanam is administered by Andhra Pradesh Circle. Mahe is administered by Kerala Circle, while Puducherry and Karaikal are administered by Tamil Nadu Circle.",
        source: "PA/SA Examination (Andhra Pradesh Circle, 2020) · PO Guide Part I, Clause 1 Table",
      },
      {
        kind: "qa",
        question: "What are the maximum working hours of Night Post Offices and who is the competent authority to sanction them?",
        answer: "Working hours are fixed by the Head of the Circle (CPMG). The Director General of Posts may extend working hours of any post office up to 8:30 PM on weekdays and up to 5:00 PM on Sundays and Holidays.",
        source: "PA/SA Examination (West Bengal Circle, 2023) · PO Guide Part I, Clause 3",
      },
      {
        kind: "qa",
        question: "Which transactions are strictly forbidden during extended hours in a Night Post Office?",
        answer: "Issue and payment of Money Orders, and all Savings Bank deposits/withdrawals. During extended hours beyond normal closing time, only registered/speed mail booking, parcel booking, and stamp sales are permitted.",
        source: "PA/SA Examination (Gujarat Circle, 2022) · PO Guide Part I, Clause 3",
      },
      {
        kind: "qa",
        question: "What percentage of other ranks in the Army Postal Service (Base Circle) are drawn from the civil Department of Posts?",
        answer: "75%. Under Note to Clause 1 of PO Guide Part I, exactly 75% of other ranks are drawn on deputation from the Department of Posts, while the remaining 25% are directly recruited by the Army.",
        source: "Postman / Mail Guard Exam (Rajasthan Circle, 2021) · PO Guide Part I, Clause 1 Note",
      },
      {
        kind: "stats",
      },
    ],
  },
];
