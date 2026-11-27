import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Two foundational pillars govern the Department of Posts: apex administrative command from Dak Bhawan, and the operational classification of post offices across India. This chapter maps the chain of command from the Directorate down to the village Branch Post Office, details the 23 Postal Circles plus Base Circle, outlines the statutory rules for Night and Mobile Post Offices, and provides high-yield exam traps with authentic multi-circle solved questions.",
  why: "Every departmental exam (MTS, Postman/Mail Guard, Postal Assistant/Sorting Assistant, and Inspector of Posts) begins with PO Guide Part I Clauses 1 to 4 and Postal Manual Volume V Rules 1 to 8. Mastering administrative jurisdictions, Circle headquarters, office classes, and operational limits is essential for maximum scoring in Paper I.",
  example: "An examination candidate must know: (1) Value Payable (VP) articles and Money Orders can NEVER be booked to the address of an Army Post Office (APO); (2) Night Post Offices can operate up to 8:30 PM on weekdays under CPMG authorization, but never transact Money Orders or Savings Bank business during extended hours; and (3) a Branch Post Office is the only office that can account directly to either an HO or an SO.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1: Administrative Command, Postal Services Board & 23 Circles
  // ==========================================================================
  {
    heading: "Administrative Command, Postal Services Board & 23 Postal Circles",
    source: "PO Guide Part I, Clause 1 · Postal Manual Vol V, Rules 1–4 · Ministry of Communications",
    blocks: [
      {
        kind: "para",
        text: "The Department of Posts functions under the Ministry of Communications, Government of India, governed statutorily by the Indian Post Office Act, 1898. Apex administrative control of the entire postal establishment throughout India is vested in the Director General of Postal Services (DG Posts), headquartered at Dak Bhawan, New Delhi.",
      },
      {
        kind: "concept",
        title: "The Director General & The Postal Services Board (PSB)",
        lead: "Apex leadership and functional management of the Department of Posts",
        body: [
          "The Director General of Postal Services exercises supreme administrative authority and functions in a distinct triple capacity: (1) Administrative Head of the Department of Posts, (2) Chairman of the Postal Services Board, and (3) Secretary to the Government of India in the Department of Posts.",
          "The Postal Services Board (PSB) is the apex decision-making body for postal administration, postal policy, operations, technology, and commercial services. It consists of the Director General as Chairman and seven functional Members holding designated portfolios:",
          "1. Member (Personnel) — Human resource management, service conditions, postings, and transfers.",
          "2. Member (Operations) — Mail delivery, transmission, processing, logistics, and counter operations.",
          "3. Member (Technology) — IT Modernization, digital platforms, network infrastructure, and cybersecurity.",
          "4. Member (Postal Life Insurance) — Management of PLI, RPLI, investment portfolios, and claims.",
          "5. Member (Human Resource Development) — Recruitment policies, staff training, and postal training centres (PTCs).",
          "6. Member (Planning & Estates) — Postal infrastructure, civil wing, estate acquisition, and network expansion.",
          "7. Member (Financial Services) — Post Office Savings Bank (POSB), small savings schemes, IPPB coordination, and retail financial products.",
          "The Additional Secretary & Financial Advisor (AS&FA) to the Department of Posts serves as a permanent invitee to the Board. A senior officer of the Directorate acts as Secretary to the Postal Services Board.",
        ],
        points: [
          "Statutory Foundation: Indian Post Office Act, 1898",
          "DG Posts: Head of Dept + Chairman (PSB) + Secretary to Government of India (Posts)",
          "Postal Services Board: Chairman + 7 Functional Members + Permanent Invitee (AS&FA)",
          "Apex Directorate: Dak Bhawan, Sansad Marg, New Delhi 110001",
        ],
        source: "PO Guide Part I, Clause 1 · India Post Governance Structure",
        origin: "manual",
      },
      {
        kind: "compare",
        title: "Postal Circles: 1985 Guide (Historic) vs Present Network",
        book: "The 1985 printed edition of PO Guide Part I listed 16 Postal Circles headed by Postmasters General.",
        today: "Today there are 23 Postal Circles headed by Chief Postmasters General (CPMG), plus 1 Base Circle (Army Postal Service).",
        examAnswer: "Answer 23 Circles when asked about the current organizational setup; answer 16 Circles only if the question specifically references the historic 1985 PO Guide text.",
        source: "PO Guide Part I, Clause 1 vs Official Postal Directorate Establishment Orders",
      },
      {
        kind: "table",
        title: "Complete Statutory Matrix: All 23 Postal Circles & Jurisdictions",
        columns: [
          "Circle Name",
          "Headquarters (HQ)",
          "States / UTs Administered",
          "Exam-Critical Territorial Notes",
        ],
        rows: [
          ["Andhra Pradesh", "Vijayawada (HQ)", "Andhra Pradesh State + Yanam (UT Puducherry)", "Yanam enclave falls under AP Circle, NOT Tamil Nadu Circle"],
          ["Assam", "Guwahati", "Assam State", "Single-state Circle in NE; distinct from North East Circle"],
          ["Bihar", "Patna", "Bihar State", "Co-terminous with Bihar State"],
          ["Chhattisgarh", "Raipur", "Chhattisgarh State", "Formed on state reorganization (carved from MP Circle)"],
          ["Delhi", "New Delhi", "National Capital Territory (NCT) of Delhi", "Compact urban Circle; includes central national logistics hub"],
          ["Gujarat", "Ahmedabad", "Gujarat State, Daman & Diu, Dadra & Nagar Haveli (UT)", "Administers Daman, Diu, and Dadra & Nagar Haveli UT"],
          ["Haryana", "Ambala", "Haryana State", "Headquarters located at Ambala, NOT Chandigarh"],
          ["Himachal Pradesh", "Shimla", "Himachal Pradesh State", "High-altitude postal network; includes world's highest PO (Hikkim)"],
          ["Jammu & Kashmir", "Srinagar", "UT of Jammu & Kashmir and UT of Ladakh", "Administers both J&K and Ladakh Union Territories"],
          ["Jharkhand", "Ranchi", "Jharkhand State", "Co-terminous with Jharkhand State"],
          ["Karnataka", "Bengaluru", "Karnataka State", "Co-terminous with Karnataka State"],
          ["Kerala", "Thiruvananthapuram", "Kerala State, Lakshadweep (UT) + Mahe (UT Puducherry)", "Administers Lakshadweep and the Mahe enclave of Puducherry"],
          ["Madhya Pradesh", "Bhopal", "Madhya Pradesh State", "Co-terminous with MP State"],
          ["Maharashtra", "Mumbai", "Maharashtra State and Goa State", "Administers Goa State in addition to Maharashtra"],
          ["North East", "Shillong", "6 States: Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland, Tripura", "Administers 6 northeastern states; Assam is NOT part of NE Circle"],
          ["Odisha", "Bhubaneswar", "Odisha State", "Co-terminous with Odisha State"],
          ["Punjab", "Chandigarh", "Punjab State and Chandigarh (UT)", "Chandigarh UT falls under Punjab Circle"],
          ["Rajasthan", "Jaipur", "Rajasthan State", "Co-terminous with Rajasthan State"],
          ["Tamil Nadu", "Chennai", "Tamil Nadu State + Puducherry (UT except Mahe & Yanam)", "Administers Puducherry & Karaikal; Mahe is in Kerala, Yanam in AP"],
          ["Telangana", "Hyderabad", "Telangana State", "Created following bifurcation of Andhra Pradesh in 2014"],
          ["Uttarakhand", "Dehradun", "Uttarakhand State", "Carved out from Uttar Pradesh Circle"],
          ["Uttar Pradesh", "Lucknow", "Uttar Pradesh State", "Largest Postal Circle by number of post offices"],
          ["West Bengal", "Kolkata", "West Bengal State, Sikkim State + Andaman & Nicobar (UT)", "Administers Sikkim State and Andaman & Nicobar Islands UT"],
          ["Base Circle (APS)", "1 CBPO (56 APO) / 2 CBPO (99 APO)", "Armed Forces Communications Nationwide", "Headed by Additional DG APS (Major General); 75% Dept of Posts staff"],
        ],
        source: "PO Guide Part I, Clause 1 · Official India Post Circle Directory",
        note: "Special territorial enclaves are high-yield exam favorites: Yanam (AP Circle), Mahe (Kerala Circle), Lakshadweep (Kerala Circle), Goa (Maharashtra Circle), Sikkim and A&N Islands (West Bengal Circle).",
      },
      {
        kind: "concept",
        title: "Field Sub-Divisions & Hierarchical Command Chain",
        lead: "From Circle Headquarters down to the last delivery beat",
        body: [
          "To maintain administrative efficiency, each Postal Circle is partitioned into functional tiers:",
          "1. Postal Region: Large Circles are divided into Regions (54 nationwide), each placed under the administrative charge of a Postmaster General (PMG). In smaller non-regionalized Circles, the CPMG exercises direct supervisory control over all Divisions.",
          "2. Postal & RMS Divisions: Regions are divided into field executive units called Divisions. Postal Divisions (under Senior Superintendent of Post Offices — SSPOs, or Superintendent of Post Offices — SPOs) supervise post offices and mail delivery beats. Railway Mail Service (RMS) Divisions (under Senior Superintendent RMS — SSRM, or Superintendent RMS — SRM) manage railway mail vans, transit mail offices (TMOs), and sorting hubs.",
          "3. Sub-Divisions: Each Postal Division is subdivided into Postal Sub-Divisions under the charge of an Assistant Superintendent of Post Offices (ASPOs) or Inspector of Posts (IP). They conduct mandatory annual office inspections, inquire into public complaints, and oversee Branch Post Offices.",
          "4. Post Offices: The primary contact units that provide counter and delivery services to the public.",
        ],
        points: [
          "Circle (23): Headed by Chief Postmaster General (CPMG / HAG+ or HAG rank)",
          "Region (54): Headed by Postmaster General (PMG / SAG rank)",
          "Postal Division: Headed by SSPOs (JAG/STS rank) or SPOs (JTS rank)",
          "RMS Division: Headed by SSRM (JAG/STS rank) or SRM (JTS rank)",
          "Sub-Division: Headed by Assistant Superintendent (ASPO) or Inspector of Posts (IP)",
        ],
        source: "Postal Manual Vol V, Rules 1–4 · PO Guide Part I, Clause 1",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Army Postal Service (APS) & Base Circle Operations",
        lead: "Specialized communications for the Armed Forces (Clause 1 Note)",
        body: [
          "The postal needs of defense personnel in field areas are catered to by the Army Postal Service (APS), designated as the Base Circle. The Base Circle is commanded by the Additional Director General, Army Postal Service (ADG APS), holding the military rank of Major General.",
          "Personnel Deputation Ratio: 75% of the other ranks in APS are drawn on deputation from the civil Department of Posts, while the remaining 25% are directly recruited by the Army. Officers are drawn from the Indian Postal Service (IPoS) and civil postal officer cadres.",
          "Central Base Post Offices (CBPOs): Mail for defense personnel is channeled through two nodal Central Base Post Offices: 1 CBPO at New Delhi (catered by 56 APO) and 2 CBPO at Kolkata (catered by 99 APO).",
          "Crucial Exam Restriction: Under Clause 2 Note of PO Guide Part I, Value Payable (VP) articles and Money Orders (MO) CANNOT be booked to the address of Army Post Offices (APO/FPO)!",
        ],
        points: [
          "Base Circle Head: Additional Director General APS (Major General)",
          "Deputation Ratio: 75% from Department of Posts; 25% directly recruited by the Army",
          "Two Main Hubs: 56 APO (1 CBPO, New Delhi) and 99 APO (2 CBPO, Kolkata)",
          "Strict Statutory Prohibition: Value-Payable (VP) articles and Money Orders are NEVER booked to APO addresses",
        ],
        source: "PO Guide Part I, Clause 1 (Note) and Clause 2 (Note) · Postal Manual Vol V",
        origin: "manual",
      },
      {
        kind: "diagram",
        diagramId: "ch01-command-tree",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2: Three Classes of Post Offices, Night PO & Mobile PO
  // ==========================================================================
  {
    heading: "Classes of Post Offices, Night Post Offices & Mobile Post Offices",
    source: "PO Guide Part I, Clauses 2, 3 & 4 · Postal Manual Vol V, Rules 5–8",
    blocks: [
      {
        kind: "para",
        text: "Post offices in India are classified into three distinct statutory classes under Clause 2 of PO Guide Part I: Head Post Offices (HO), Sub-Post Offices (SO), and Branch Post Offices (BO). In addition, Clauses 3 and 4 establish specialized facilities: Night Post Offices with extended evening hours, and Mobile Post Offices on motor vehicles.",
      },
      {
        kind: "table",
        title: "Statutory Comparison Matrix: Head, Sub & Branch Post Offices",
        columns: [
          "Category",
          "Designation of In-Charge",
          "Accounting Status & AO",
          "Permitted Scope of Business",
          "Working Hours & Key Rule",
        ],
        rows: [
          [
            "General Post Office (GPO)",
            "Chief Postmaster (Gazetted)",
            "Apex Self-Accounting Office",
            "Full postal, banking, insurance, parcel & foreign mail",
            "First-Class HO situated at Circle HQ; 8 hours daily",
          ],
          [
            "Head Post Office (HO)",
            "Head Postmaster (Gazetted / Non-Gazetted)",
            "Self-Accounting; accounts to Postal Accounts Office (PAO)",
            "Full postal, banking (POSB), insurance (PLI/RPLI), investments",
            "Main accounts office for a group of subordinate SOs and BOs",
          ],
          [
            "Sub-Post Office (SO)",
            "Sub-Postmaster (SPM)",
            "Subordinate; Accounts Office is its parent HO",
            "Full counter business, limited SB sanction powers",
            "Submits daily accounts (ACG-22) and cash in Account Bag to HO",
          ],
          [
            "Town Sub-Office (TSO)",
            "Sub-Postmaster (SPM)",
            "Subordinate; Accounts Office is its parent HO",
            "Full counter business in municipal areas",
            "An SO situated within the same municipal town as its parent HO",
          ],
          [
            "Branch Post Office (BO)",
            "Branch Postmaster (GDS BPM)",
            "Direct AO may be EITHER a Head Office OR a Sub-Office",
            "Restricted postal, micro-banking, and delivery operations",
            "Fixed 4 to 5 hours daily; operates under Darpan / digital device",
          ],
        ],
        source: "PO Guide Part I, Clause 2 · Postal Manual Vol V, Rules 5–8",
        note: "Branch Post Offices are the ONLY postal units authorized to account directly to either an HO or an SO. Sub-Offices can only account to an HO.",
      },
      {
        kind: "concept",
        title: "First Class Head Postmasters & General Post Offices (GPOs)",
        lead: "Statutory administrative and disciplinary powers under Clause 2",
        body: [
          "Head Post Offices situated in important cities and divisional headquarters are placed under the charge of Gazetted Officers and designated as First Class Head Offices. A First Class Head Postmaster exercises all the administrative and disciplinary powers of a Superintendent of Post Offices in respect of their own office and staff.",
          "A General Post Office (GPO) is a First Class Head Office located at the headquarters of a Postal Circle (or at the principal seat of government). The in-charge of a GPO is designated as the Chief Postmaster (holding Senior Time Scale or Junior Administrative Grade rank).",
          "Statutory Rule of Thumb: Every GPO is a Head Post Office, but every Head Post Office is NOT a GPO!",
        ],
        points: [
          "First Class Head Postmaster: Exercises powers of a Superintendent of Post Offices over own office",
          "GPO: First Class HO at Circle HQ headed by a Chief Postmaster",
          "Disciplinary jurisdiction: Applies only to staff working within the First Class Head Office",
        ],
        source: "PO Guide Part I, Clause 2 · Postal Manual Vol V, Rule 6",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Clause 3: Night Post Offices — Working Hours & Business Scope",
        lead: "Extended postal service for commercial centres and late evening senders",
        body: [
          "Authority to Fix Hours: The working hours of Night Post Offices are fixed by the Head of the Circle (Chief Postmaster General — CPMG). However, the Director General of Posts may extend the working hours of any post office up to 8:30 PM on working days and up to 5:00 PM on Sundays and National/Postal Holidays.",
          "Business Transacted During Extended Hours: Booking of registered articles (including Speed Post and VP articles), sale of postage stamps and stationery, issue of Certificate of Posting (where applicable), and booking of Airmail and surface parcels.",
          "STRICT STATUTORY PROHIBITIONS during extended hours: (1) NO Money Orders are issued or paid after normal counter closing hours; (2) NO Savings Bank or Cash Certificate transactions are conducted during extended hours; (3) NO postal delivery work is done on Sundays or Holidays; and (4) Clearance of letter boxes on Sundays is done only ONCE daily!",
        ],
        points: [
          "Working Hours Authority: Head of Circle (CPMG); DG Posts may extend hours up to 8:30 PM",
          "Sunday / Holiday Hours: Up to 5:00 PM; no delivery work; letter boxes cleared once only",
          "Permitted in Extended Hours: Registered mail, Speed Post, sale of stamps, parcel booking",
          "Strict Prohibitions: No Money Orders issued/paid; No Savings Bank transactions after normal hours",
        ],
        source: "PO Guide Part I, Clause 3 · Postal Manual Vol V",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Clause 4: Mobile Post Offices — Transit Counter Facilities",
        lead: "Motor vehicle mobile post offices serving late evening suburban areas",
        body: [
          "Mobile Post Offices operate from specialized motor vans in major metropolitan cities (such as Chennai, Mumbai, Kolkata, Delhi, Nagpur, Ahmedabad, etc.) on fixed routes and schedules.",
          "Primary Purpose: To provide postal facilities in suburban and outlying areas that have limited counter access, and to collect late evening outward airmail and surface mail.",
          "Permitted Transactions: Sale of postage stamps and postal stationery, booking of registered articles (surface mail and airmail) without late fee during prescribed hours, and clearance of mobile letter boxes.",
          "Prohibited Transactions: Mobile Post Offices do NOT book Insured articles, Value Payable (VP) articles, or Money Orders, and do NOT transact any Savings Bank business.",
        ],
        points: [
          "Conveyance: Operates in specially equipped motor vans on fixed routes and timing",
          "Permitted: Sale of stamps, booking of registered letters, late mail collection",
          "Prohibited: No Insured mail, No VP articles, No Money Orders, No Savings Bank business",
        ],
        source: "PO Guide Part I, Clause 4 · Postal Manual Vol V",
        origin: "manual",
      },
      {
        kind: "diagram",
        diagramId: "ch01-three-office-types",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3: Statutory Rules Vault, 8 Exam Traps & Solved PYQ Bank
  // ==========================================================================
  {
    heading: "Statutory Rules Vault, 8 Exam Traps & Multi-Circle Solved Questions",
    source: "Postal Manual Vol V · PO Guide Part I, Clauses 1–4 · LDCE Exam Papers",
    blocks: [
      {
        kind: "callout",
        tone: "exam",
        title: "The 8 Golden Exam Traps & Gotchas (Memorize for Full Marks)",
        text: "1. APO Restrictions: Value-Payable (VP) articles and Money Orders (MO) can NEVER be addressed to an Army Post Office (APO/FPO) (Clause 2 Note).\n2. Dual Account Link: A Branch Office is the ONLY office in the postal network that may account directly to EITHER a Head Office or a Sub-Office (Vol V, Rule 7).\n3. First Class Postmaster Scope: A First Class Head Postmaster exercises powers of a Superintendent of Post Offices ONLY over their own office and staff, NEVER over other offices in the Division (Vol V, Rule 6).\n4. RMS Command Separation: An RMS Division is strictly commanded by an SSRM or SRM, NEVER by an SSPOs or SPOs.\n5. Territorial Enclave Traps: Yanam belongs to Andhra Pradesh Circle; Mahe belongs to Kerala Circle; Lakshadweep belongs to Kerala Circle; Sikkim and Andaman & Nicobar belong to West Bengal Circle; Goa belongs to Maharashtra Circle.\n6. Night PO Sunday Work: On Sundays and holidays, Night Post Offices observe restricted hours up to 5:00 PM, clear letter boxes only ONCE, and do ZERO delivery work (Clause 3).\n7. Night PO Extended Hours Ban: Money Orders and Savings Bank transactions are STRICTLY FORBIDDEN after normal office hours in Night Post Offices (Clause 3).\n8. APS Deputation Ratio: In Army Postal Service other ranks, exactly 75% are drawn on deputation from the Department of Posts and 25% from the Army (Clause 1 Note).",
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
          ["Postal Manual Vol V", "Rule 5", "Head Post Office", "Main office of a group of post offices; accounts consolidated here for PAO"],
          ["Postal Manual Vol V", "Rule 6", "First Class Postmaster", "Exercises all powers of a Superintendent of Post Offices in respect of own office"],
          ["Postal Manual Vol V", "Rule 7", "Branch Post Office", "Accounts directly to either an HO or an SO; daily working hours 4 to 5 hours"],
        ],
        source: "PO Guide Part I & Postal Manual Volume V",
        note: "Memorize the exact clause numbers and statutory authorities: questions frequently ask 'Under which clause are Night Post Offices governed?' (Clause 3).",
      },
      {
        kind: "qa",
        question: "Which articles are strictly prohibited from being booked to the address of an Army Post Office (APO)?",
        answer: "Value-Payable (VP) articles and Money Orders (MO). Under the statutory Note to Clause 2 of PO Guide Part I, no VP article or Money Order can be addressed to 56 APO or 99 APO. Registered letters, speed post, and ordinary mail are permitted.",
        source: "PA/SA Examination (Kerala Circle) · PO Guide Part I, Clause 2 Note",
      },
      {
        kind: "qa",
        question: "What administrative and disciplinary powers does a First Class Head Postmaster exercise?",
        answer: "All the powers of a Superintendent of Post Offices in respect of their own office and staff only. Under PO Guide Part I Clause 2 and Postal Manual Vol V Rule 6, a First Class Postmaster cannot exercise supervisory powers over other post offices in the division.",
        source: "Postman / Mail Guard Exam (Maharashtra Circle) · Postal Manual Vol V, Rule 6",
      },
      {
        kind: "qa",
        question: "Which office in the postal network can have its Accounts Office as either a Head Office or a Sub-Office?",
        answer: "Branch Post Office (BO). Under Postal Manual Vol V Rule 7, a Branch Post Office is the only establishment that may account directly to either an HO or an SO. Sub-Offices can account only to their parent Head Office.",
        source: "MTS Examination (Tamil Nadu Circle) · Postal Manual Vol V, Rule 7",
      },
      {
        kind: "qa",
        question: "Under which Postal Circle does the Union Territory enclave of Yanam fall?",
        answer: "Andhra Pradesh Circle. Although an enclave of UT Puducherry, Yanam is administered by Andhra Pradesh Circle. Mahe is administered by Kerala Circle, while Puducherry and Karaikal are administered by Tamil Nadu Circle.",
        source: "PA/SA Examination (Andhra Pradesh Circle) · PO Guide Part I, Clause 1 Table",
      },
      {
        kind: "qa",
        question: "What are the maximum working hours of Night Post Offices and who is the competent authority to sanction them?",
        answer: "Working hours are fixed by the Head of the Circle (CPMG). The Director General of Posts may extend working hours of any post office up to 8:30 PM on weekdays and up to 5:00 PM on Sundays and Holidays.",
        source: "LDCE Inspector Posts · PO Guide Part I, Clause 3",
      },
      {
        kind: "qa",
        question: "Which transactions are strictly forbidden during extended hours in a Night Post Office?",
        answer: "Issue and payment of Money Orders, and all Savings Bank deposits/withdrawals. During extended hours beyond normal closing time, only registered/speed mail booking, parcel booking, and stamp sales are permitted.",
        source: "PA/SA Examination (Karnataka Circle) · PO Guide Part I, Clause 3",
      },
      {
        kind: "qa",
        question: "What percentage of other ranks in the Army Postal Service (Base Circle) are drawn from the civil Department of Posts?",
        answer: "75%. Under Note to Clause 1 of PO Guide Part I, exactly 75% of other ranks are drawn on deputation from the Department of Posts, while the remaining 25% are directly recruited by the Army.",
        source: "Postman / Mail Guard Exam (Rajasthan Circle) · PO Guide Part I, Clause 1 Note",
      },
      {
        kind: "qa",
        question: "What counter business is transacted by Mobile Post Offices under Clause 4?",
        answer: "Sale of postage stamps and postal stationery, and booking of surface and airmail registered articles. Mobile Post Offices are prohibited from handling Insured articles, VP articles, Money Orders, and Savings Bank transactions.",
        source: "MTS Examination (West Bengal Circle) · PO Guide Part I, Clause 4",
      },
      {
        kind: "qa",
        question: "What is the official designation of the officer in charge of a General Post Office (GPO)?",
        answer: "Chief Postmaster. Under Postal Manual Volume V Rule 6, a General Post Office is a First Class Head Office situated at the headquarters of a Postal Circle and is commanded by a Chief Postmaster.",
        source: "Postman / Mail Guard Exam (UP Circle) · Postal Manual Vol V, Rule 6",
      },
      {
        kind: "qa",
        question: "How many functional Members comprise the Postal Services Board (PSB) in addition to the Director General?",
        answer: "7 Members: Personnel, Operations, Technology, PLI, HRD, Planning & Estates, and Financial Services. The Additional Secretary & Financial Advisor (AS&FA) serves as a permanent invitee to the Board.",
        source: "LDCE Inspector Posts · Postal Directorate Establishment Manual",
      },
      {
        kind: "stats",
      },
    ],
  },
];
