import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Two foundational facts govern the Department of Posts: who exercises administrative command, and how the network of post offices is categorized to serve the public. This chapter maps the chain of command from the Directorate in New Delhi down to the village Branch Post Office, details the three statutory classes of post offices, and highlights frequent exam traps.",
  why: "Candidates must know administrative jurisdictions to route mail, fix operational responsibility, and answer recurring exam questions on administrative hierarchy, office classes, and accounting lines.",
  example: "A customer wants to register a claim regarding an insured article. The postal assistant identifies the office's parent Head Office and Division to ascertain the competent supervisory authority (Superintendent of Post Offices). If the item is addressed to an Army Post Office (APO), booking as Value-Payable is prohibited under Clause 2.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1: Administrative Hierarchy & Organization
  // ==========================================================================
  {
    heading: "Administrative Hierarchy of the Department",
    source: "PO Guide Part I, Clause 1 · India Post Official Organization",
    blocks: [
      {
        kind: "para",
        text: "The Post Office in India operates under the statutory authority of the Indian Post Office Act, 1898, within the Ministry of Communications, Government of India. Administrative control of the entire Department is vested in the Director General of Postal Services (DG Posts), New Delhi.",
      },
      {
        kind: "concept",
        title: "Director General & The Postal Services Board",
        lead: "The apex command structure at Dak Bhawan, New Delhi",
        body: [
          "The Director General of Postal Services simultaneously functions in a triple capacity: Administrative Head of the Department, Chairman of the Postal Services Board, and Secretary to the Government of India in the Department of Posts.",
          "The Postal Services Board (PSB) is the apex management body of the Department. It comprises the Director General as Chairperson and seven functional Members holding designated portfolios: Personnel, Operations, Technology, Postal Life Insurance (PLI), Human Resource Development (HRD), Planning & Estates, and Financial Services. The Additional Secretary & Financial Advisor (AS&FA) serves as a permanent invitee, and a senior officer of the Directorate acts as Secretary to the Board.",
        ],
        points: [
          "Governing Statute: Indian Post Office Act, 1898",
          "DG Posts: Administrative Head + PSB Chairman + Secretary (Posts)",
          "Postal Services Board: Chairman + 7 Members + Permanent Invitee (AS&FA)",
        ],
        source: "PO Guide Part I, Clause 1 · India Post Governance",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Field Structure: Circles, Regions & Divisions",
        lead: "From Circle Headquarters down to field operational units",
        body: [
          "For administrative convenience, the country is divided into 23 Postal Circles (mostly co-terminous with Indian States), each headed by a Chief Postmaster General (CPMG). In addition, there is a separate Base Circle (Army Postal Service) serving the armed forces.",
          "Large Circles are partitioned into Postal Regions (54 nationwide), each headed by a Postmaster General (PMG). Regions are further divided into field executive units called Divisions: Postal Divisions (headed by Senior Superintendents or Superintendents of Post Offices — SSPOs/SPOs) and Railway Mail Service (RMS) Divisions (headed by Senior Superintendents or Superintendents RMS — SSRM/SRM). Divisions directly supervise all constituent post offices and mail sorting offices.",
        ],
        points: [
          "Circle: Headed by Chief Postmaster General (CPMG)",
          "Region (54): Headed by Postmaster General (PMG)",
          "Postal Division: Headed by Senior Superintendent (SSPOs) or Superintendent (SPOs)",
          "RMS Division: Headed by Senior Superintendent RMS (SSRM) or Superintendent RMS (SRM)",
        ],
        source: "PO Guide Part I, Clause 1 · Postal Manual Vol V",
        origin: "manual",
      },
      {
        kind: "compare",
        title: "Postal Circles: 1985 Guide vs Present Setup",
        book: "The 1985 PO Guide Part I printed 16 Postal Circles under Postmasters General.",
        today: "Today there are 23 Postal Circles headed by Chief Postmasters General (CPMG), plus 1 Base Circle.",
        examAnswer: "Answer 23 Circles when asked about the present network; answer 16 Circles only if the question specifically cites the historic 1985 PO Guide text.",
        source: "PO Guide Part I, Clause 1 vs India Post Website",
      },
      {
        kind: "concept",
        title: "Circle Jurisdictions & Key Exceptions",
        lead: "Union Territories and inter-state postal jurisdictions",
        body: [
          "While most Circles correspond directly to a single State, several Circles administer Union Territories or multiple States. The North East Circle is unique, administering six states: Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland, and Tripura (Assam has its own separate Circle).",
        ],
        points: [
          "Andhra Pradesh Circle: Administers AP and Yanam (part of UT Puducherry)",
          "Tamil Nadu Circle: Administers Tamil Nadu and Puducherry UT (except Yanam & Mahe)",
          "Kerala Circle: Administers Kerala State and Lakshadweep UT",
          "Maharashtra Circle: Administers Maharashtra State and Goa State",
          "Gujarat Circle: Administers Gujarat, Daman & Diu, and Dadra & Nagar Haveli",
          "West Bengal Circle: Administers West Bengal, Sikkim State, and Andaman & Nicobar Islands",
          "Punjab Circle: Administers Punjab State and Chandigarh UT",
        ],
        source: "PO Guide Part I, Clause 1 (Table of Circles)",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Army Postal Service (APS) & Base Circle",
        lead: "Catering to the communications of defense personnel",
        body: [
          "The postal communication requirements of the Armed Forces are met by the Army Postal Service (APS), designated as the Base Circle. It is headed by an Additional Director General, Army Postal Service (ADG APS), holding the military rank of Major General.",
          "Personnel structure: The officer cadre is drawn on deputation from the Indian Postal Service and civil cadre. Seventy-five percent (75%) of other ranks are drawn on deputation from the Department of Posts, and the remaining 25% are directly recruited by the Army.",
        ],
        points: [
          "Headed by: Additional Director General APS (Major General)",
          "Two Central Base Post Offices (CBPOs): 56 APO (1 CBPO, New Delhi) and 99 APO (2 CBPO, Kolkata)",
          "Staffing: 75% from Department of Posts on deputation; 25% Army personnel",
        ],
        source: "PO Guide Part I, Clause 1 Note · Postal Manual Vol V",
        origin: "manual",
      },
      {
        kind: "diagram",
        diagramId: "ch01-command-tree",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2: Three Classes of Post Offices & Accounting Flow
  // ==========================================================================
  {
    heading: "Classes of Post Offices & Operational Structure",
    source: "PO Guide Part I, Clause 2 · Postal Manual Vol V, Rules 5–8",
    blocks: [
      {
        kind: "para",
        text: "Under Clause 2 of PO Guide Part I, post offices are categorized into three distinct statutory classes: Head Post Offices (HO), Sub-Post Offices (SO), and Branch Post Offices (BO). The classification determines the administrative authority, accounting responsibility, and range of postal business transacted.",
      },
      {
        kind: "table",
        title: "Comparison Matrix: Head, Sub, and Branch Post Offices",
        columns: [
          "Category",
          "Officer In Charge",
          "Accounts Office",
          "Business Scope",
          "Key Statutory Characteristic",
        ],
        rows: [
          [
            "General Post Office (GPO)",
            "Chief Postmaster",
            "Self-accounting (Apex)",
            "Complete postal & financial",
            "First-Class HO situated at Circle HQ; gazetted status",
          ],
          [
            "Head Post Office (HO)",
            "Head Postmaster (Gazetted / Non-Gazetted)",
            "Self-accounting (Consolidates group)",
            "Complete postal & financial",
            "Main accounts office for all subordinate SOs and BOs",
          ],
          [
            "Sub-Post Office (SO)",
            "Sub-Postmaster (SPM)",
            "Parent Head Post Office",
            "Full counter business; limited SB powers",
            "Closes daily accounts via SO Daily Account (Form ACG-22) to HO",
          ],
          [
            "Town Sub-Office (TSO)",
            "Sub-Postmaster (SPM)",
            "Parent Head Post Office",
            "Full counter business",
            "Sub-office located in the same municipal town as its Head Office",
          ],
          [
            "Branch Post Office (BO)",
            "Branch Postmaster (BPM / GDS)",
            "HO or SO (either may be parent AO)",
            "Restricted postal & financial services",
            "Smallest unit; operates 4 to 5 hours daily; submits daily account bag",
          ],
        ],
        source: "PO Guide Part I, Clause 2 · Postal Manual Vol V, Rules 5–8",
        note: "Branch Post Offices are the only offices that may account directly to EITHER a Head Post Office or a Sub-Post Office.",
      },
      {
        kind: "concept",
        title: "First Class Head Postmasters & GPO Status",
        lead: "Delegated administrative authority under Clause 2",
        body: [
          "Head Post Offices in major cities are placed under the charge of Gazetted Officers and are designated as First Class Head Offices. A First Class Head Postmaster exercises all the administrative and disciplinary powers of a Superintendent of Post Offices with respect to their own office and staff.",
          "A General Post Office (GPO) is a First Class Head Office located at the headquarters of a Postal Circle. Where a Circle has two major administrative centres, the principal office at the Circle HQ holds the GPO designation. Every GPO is a Head Post Office, but not every Head Post Office is a GPO.",
        ],
        points: [
          "First Class Postmaster: Holds powers of a Superintendent of Post Offices over own office",
          "GPO: First Class HO situated at Circle HQ under a Chief Postmaster",
          "Rule of thumb: Every GPO is an HO; every HO is not a GPO",
        ],
        source: "PO Guide Part I, Clause 2 Note · Postal Manual Vol V, Rule 6",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Daily Accounting Chain: Flow of Cash and Accounts",
        lead: "How transactions flow upward through the network daily",
        body: [
          "Financial accounting in the postal network follows a strict upward hierarchy. A Branch Office draws cash and submits its daily accounts to its designated Accounts Office (which may be an SO or an HO).",
          "Every Sub-Post Office compiles its own transactions plus those of its subordinate BOs, closes its daily account, and sends the SO Daily Account along with cash and vouchers in a sealed Account Bag to its parent Head Office.",
          "The Head Post Office incorporates the accounts of all subordinate SOs and BOs into the Head Office Cash Book and submits monthly accounts to the Postal Accounts Office (PAO) and Director of Accounts (Postal).",
        ],
        points: [
          "BO accounts flow to -> Sub-Office or Head Office",
          "SO accounts flow to -> Parent Head Office daily via Account Bag",
          "HO consolidates entire group accounts -> Postal Accounts Office (PAO)",
          "Fundamental Rule: Accounts never flow horizontally or sideways to supervisory officers",
        ],
        source: "Postal Manual Vol V, Rules 7 & 8 · PO Guide Part I, Clause 2",
        origin: "manual",
      },
      {
        kind: "diagram",
        diagramId: "ch01-three-office-types",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3: High-Yield Exam Traps, PYQs & Revision
  // ==========================================================================
  {
    heading: "High-Yield Exam Traps & Previous Year Questions",
    source: "Postal Exam Question Banks · LDCE MTS / Postman / PA / SA",
    blocks: [
      {
        kind: "callout",
        tone: "exam",
        title: "Five Traps Frequently Tested by Examiners",
        text: "1. APO Restrictions: Value-Payable (VP) articles and Money Orders (MO) CANNOT be booked to Army Post Office (APO/FPO) addresses (Clause 2 Note).\n2. Dual Account Link: A Branch Office is the ONLY postal unit that can account directly to either an HO or an SO.\n3. First Class Postmaster Powers: Exercises powers of a Superintendent over their OWN office only, not over other offices in the Division.\n4. RMS Command: An RMS Division is strictly commanded by an SSRM or SRM, NEVER by an SSPOs.\n5. Yanam Enclave: Even though Yanam is geographically part of Puducherry UT, its postal administration falls under Andhra Pradesh Circle, while the rest of Puducherry falls under Tamil Nadu Circle.",
      },
      {
        kind: "table",
        title: "Solved Previous Year Questions (PYQ) Matrix",
        columns: ["Exam & Year", "Question Asked", "Correct Answer", "Clause / Rule Reference"],
        rows: [
          [
            "PA/SA 2022",
            "Which of the following articles cannot be booked to the address of an Army Post Office?",
            "Value Payable (VP) articles and Money Orders",
            "PO Guide Part I, Clause 2 (Note)",
          ],
          [
            "Postman 2021",
            "A First Class Head Postmaster exercises the powers of which administrative authority?",
            "Superintendent of Post Offices (in respect of own office)",
            "PO Guide Part I, Clause 2",
          ],
          [
            "MTS 2023",
            "Branch Post Offices may have their accounts office as:",
            "Either a Head Office or a Sub-Office",
            "Postal Manual Vol V, Rule 7",
          ],
          [
            "PA/SA 2020",
            "Yanam, a region of UT Puducherry, falls under the administrative control of which Postal Circle?",
            "Andhra Pradesh Circle",
            "PO Guide Part I, Clause 1 (Table)",
          ],
          [
            "Postman 2022",
            "The officer in charge of a General Post Office (GPO) is designated as:",
            "Chief Postmaster",
            "Postal Manual Vol V, Rule 6",
          ],
        ],
        source: "Departmental Competitive Examination Question Papers (2020–2023)",
      },
      {
        kind: "stats",
      },
    ],
  },
];
