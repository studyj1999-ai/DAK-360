/**
 * DAK 360 — Chapter 1: Organization of the Department of Posts & Types of Post Offices
 * ─────────────────────────────────────────────────────────────────────────────
 * Sources: PO Guide Part I, Clauses 1–4 · Postal Manual Vol V, Rules 1–8 ·
 * India Post "Our Organisation" page (indiapost.gov.in/ministry/ourorganisation).
 *
 * Study-book layout: each fact appears once, in the lesson where it belongs.
 * Useful extras sit beside the lesson as highlighted boxes (callouts), not in
 * a separate vault or recap. Practice questions cite the rule they test; no
 * exam/year labels are attached unless the paper itself is on record.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Who runs the Department of Posts, how the country is divided into Circles, Regions and Divisions, and the three classes of post office — Head, Sub and Branch — with the special offices that support them.",
  why: "PO Guide Part I Clauses 1–4 and Postal Manual Vol V Rules 1–8 open the Paper I syllabus; every later chapter assumes you know which office does what.",
  example: "A Branch Office in a village accounts to a Sub-Office or a Head Office; the Head Office accounts to the Postal Accounts Office; the Division above them answers to a Region and the Circle.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // 1. Organization of the Department
  // ==========================================================================
  {
    heading: "1. How the Department is organised",
    source: "PO Guide Part I, Clause 1 · Postal Manual Vol V, Rules 1–4 · India Post, Our Organisation",
    blocks: [
      {
        kind: "para",
        text: "The Department of Posts works under the Ministry of Communications, Government of India, and its services rest on the Indian Post Office Act. Its headquarters is the Postal Directorate at Dak Bhawan, Sansad Marg, New Delhi.",
      },
      {
        kind: "concept",
        title: "The Postal Services Board",
        lead: "The apex management body of the Department",
        body: [
          "The Postal Services Board is chaired by the Secretary (Posts) and has seven Members, each holding a portfolio. The Additional Secretary & Financial Advisor is a permanent invitee, and a senior officer of the Directorate works as Secretary to the Board.",
          "Deputy Directors General, Directors and Assistant Directors General give functional support to the Board at headquarters. The Director General Postal Services is a separate post at the Directorate.",
        ],
        points: [
          "Chairman: Secretary (Posts)",
          "Seven Members, each with a portfolio",
          "AS&FA: permanent invitee",
          "Board Secretary: a senior Directorate officer",
        ],
        source: "India Post — Our Organisation",
        origin: "current",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Portfolio names change — the count does not",
        text: "Member portfolios are re-designated by office memorandum from time to time (the latest revision is the OM of November 2024), so learn the structure — Chairman + seven Members + AS&FA as invitee — rather than a list of portfolio names.",
      },
      { kind: "diagram", diagramId: "ch01-command-tree" },
      {
        kind: "concept",
        title: "Circle → Region → Division → Sub-Division",
        lead: "The field chain of command",
        body: [
          "The country is divided into 23 Postal Circles, each headed by a Chief Postmaster General. A Circle is divided into Regions headed by Postmasters General, and Regions into Divisions — Postal Divisions under a Senior Superintendent or Superintendent of Post Offices, and RMS Divisions under a Senior Superintendent or Superintendent RMS.",
          "A Postal Division is split into Sub-Divisions, each under an Inspector of Posts or Assistant Superintendent of Posts, who inspects the Sub and Branch Offices in that area and investigates complaints.",
        ],
        points: [
          "Circle — Chief Postmaster General (CPMG)",
          "Region — Postmaster General (PMG)",
          "Postal Division — SSPOs / SPOs · RMS Division — SSRM / SRM",
          "Sub-Division — Inspector of Posts / ASP",
        ],
        source: "PO Guide Part I, Clause 1 · Postal Manual Vol V, Rules 1–4",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Two chains, not one",
        text: "Postal Divisions and RMS Divisions are separate commands. An SPO has no control over an RMS Division, and an SRM has none over post offices.",
      },
      {
        kind: "compare",
        title: "Number of Circles — printed Guide vs today",
        book: "The printed PO Guide Part I (1985 edition) lists 16 Postal Circles headed by Postmasters General.",
        today: "Today there are 23 Postal Circles, each headed by a Chief Postmaster General, plus the Base Circle (Army Postal Service).",
      },
      {
        kind: "table",
        title: "The 23 Postal Circles",
        columns: ["Circle", "Headquarters", "Also covers"],
        rows: [
          ["Andhra Pradesh", "Vijayawada", "Yanam (Puducherry UT)"],
          ["Assam", "Guwahati", "—"],
          ["Bihar", "Patna", "—"],
          ["Chhattisgarh", "Raipur", "—"],
          ["Delhi", "New Delhi", "—"],
          ["Gujarat", "Ahmedabad", "Dadra & Nagar Haveli and Daman & Diu"],
          ["Haryana", "Ambala", "—"],
          ["Himachal Pradesh", "Shimla", "—"],
          ["Jammu & Kashmir", "Srinagar", "Ladakh"],
          ["Jharkhand", "Ranchi", "—"],
          ["Karnataka", "Bengaluru", "—"],
          ["Kerala", "Thiruvananthapuram", "Lakshadweep; Mahe (Puducherry UT)"],
          ["Madhya Pradesh", "Bhopal", "—"],
          ["Maharashtra", "Mumbai", "Goa"],
          ["North East", "Shillong", "Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland, Tripura"],
          ["Odisha", "Bhubaneswar", "—"],
          ["Punjab", "Chandigarh", "Chandigarh UT"],
          ["Rajasthan", "Jaipur", "—"],
          ["Tamil Nadu", "Chennai", "Puducherry and Karaikal"],
          ["Telangana", "Hyderabad", "—"],
          ["Uttar Pradesh", "Lucknow", "—"],
          ["Uttarakhand", "Dehradun", "—"],
          ["West Bengal", "Kolkata", "Sikkim; Andaman & Nicobar Islands"],
        ],
        source: "India Post — Our Organisation · PO Guide Part I, Clause 1",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Circle geography examiners like",
        text: "Goa → Maharashtra Circle. Sikkim and Andaman & Nicobar → West Bengal Circle. Lakshadweep and Mahe → Kerala Circle. Yanam → Andhra Pradesh Circle. Puducherry and Karaikal → Tamil Nadu Circle. Chandigarh → Punjab Circle. Assam is its own Circle; the other six north-eastern states form North East Circle.",
      },
      {
        kind: "concept",
        title: "Base Circle — the Army Postal Service",
        lead: "Mail for the Armed Forces",
        body: [
          "The Army Postal Service is the Base Circle, headed by the Additional Director General, Army Postal Service, an officer of Major General rank. About 75% of its other ranks come on deputation from the Department of Posts and 25% from the Army.",
          "Mail for the forces moves through two Central Base Post Offices — 56 APO (New Delhi) and 99 APO (Kolkata) — and on to Field Post Offices.",
        ],
        points: [
          "Head: Addl. DG APS (Major General)",
          "Staff: 75% from DoP, 25% from Army",
          "CBPOs: 56 APO New Delhi, 99 APO Kolkata",
        ],
        source: "PO Guide Part I, Clause 1 (Note)",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "caution",
        title: "Not to an APO address",
        text: "Value Payable articles and Money Orders cannot be booked to the address of an Army Post Office (PO Guide Part I, Clause 2, Note). Ordinary, registered and Speed Post articles can.",
      },
      {
        kind: "concept",
        title: "Functional units and training institutions",
        lead: "Offices that support the network",
        body: [
          "Besides Circles and Regions, the Department runs functional units such as Circle Stamp Depots, Postal Stores Depots and the Mail Motor Service. For training it has the Rafi Ahmed Kidwai National Postal Academy (RAKNPA) at Ghaziabad for officers, and Postal Training Centres for staff; technology work is led by the Centre for Excellence in Postal Technology (CEPT), Mysuru.",
        ],
        points: [
          "RAKNPA — Ghaziabad (Uttar Pradesh)",
          "CEPT — Mysuru (Karnataka)",
          "PTCs — Saharanpur, Vadodara, Mysuru, Madurai, Darbhanga, Guwahati",
        ],
        source: "India Post — Our Organisation · Directorate functional units chart",
        origin: "current",
      },
    ],
  },

  // ==========================================================================
  // 2. Classes of post offices
  // ==========================================================================
  {
    heading: "2. Classes of post offices",
    source: "PO Guide Part I, Clause 2 · Postal Manual Vol V, Rules 5–8",
    blocks: [
      {
        kind: "para",
        text: "Post offices are of three classes — Head Offices, Sub-Offices and Branch Offices. What separates them is where each sends its accounts.",
      },
      {
        kind: "table",
        title: "Head, Sub and Branch Offices",
        columns: ["Office", "In charge", "Accounts to"],
        rows: [
          ["Head Office (HO)", "Postmaster / Head Postmaster", "Postal Accounts Office"],
          ["Sub-Office (SO)", "Sub-Postmaster", "Its Head Office only"],
          ["Branch Office (BO)", "Branch Postmaster (GDS)", "A Sub-Office or a Head Office"],
        ],
        source: "PO Guide Part I, Clause 2 · Postal Manual Vol V, Rules 5–7",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The one-line rule",
        text: "Only a Branch Office may be in account with either a Sub-Office or a Head Office (Vol V, Rule 7). A Sub-Office accounts only to its Head Office.",
      },
      {
        kind: "concept",
        title: "Special kinds of Head and Sub-Office",
        lead: "Names you will meet in questions",
        body: [
          "A General Post Office (GPO) is the Head Office at a Circle headquarters — every GPO is a Head Office, but not every Head Office is a GPO. A Town Sub-Office is a Sub-Office in the same town as its Head Office (Vol V, Rule 8).",
          "The Postmaster of a first-class Head Office exercises the powers of a Superintendent over his own office and its staff only — not over other offices in the Division (Vol V, Rule 6).",
        ],
        source: "Postal Manual Vol V, Rules 6 and 8",
        origin: "manual",
      },
      {
        kind: "steps",
        title: "A Branch Office's day, in accounts",
        items: [
          { title: "Business", text: "The Branch Postmaster books and pays at the counter and delivers in the village during the sanctioned hours." },
          { title: "Daily account", text: "The day's receipts and payments go into the BO daily account; cash above the authorised balance is set aside." },
          { title: "Account bag", text: "The account, any surplus cash and requisitions are sent in the account bag to the account office (SO or HO)." },
          { title: "Check", text: "The account office checks the BO account and sends back cash, stamps or articles as required." },
        ],
        source: "Postal Manual Vol V, Rule 7 · Branch Office rules",
      },
      {
        kind: "table",
        title: "Support units",
        columns: ["Unit", "What it does"],
        rows: [
          ["Circle Stamp Depot (CSD)", "Stocks and supplies postage stamps and stationery to Head Offices"],
          ["Postal Stores Depot (PSD)", "Supplies forms, books, scales, date stamps and other stores"],
          ["Returned Letter Office (RLO)", "Deals with articles that can be neither delivered nor returned by ordinary means"],
          ["Mail Motor Service (MMS)", "Carries mail bags by departmental vehicles on fixed schedules"],
          ["Foreign Post Office", "Exchanges international mail and handles customs examination"],
          ["Record Office (RMS)", "Keeps the records and accounts of RMS sections — Head Record Office at Division HQ, Sub Record Offices at junctions"],
        ],
        source: "India Post — Our Organisation · Postal Manual Vols V & VII",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "CSD or PSD?",
        text: "Stamps come from the Circle Stamp Depot; forms and equipment come from the Postal Stores Depot.",
      },
    ],
  },

  // ==========================================================================
  // 3. Night and mobile post offices
  // ==========================================================================
  {
    heading: "3. Night post offices and mobile post offices",
    source: "PO Guide Part I, Clauses 3 and 4",
    blocks: [
      {
        kind: "concept",
        title: "Night post offices (Clause 3)",
        lead: "Fixed offices kept open into the evening",
        body: [
          "Working hours are fixed by the Head of the Circle; the Director General may extend them up to 8:30 PM on weekdays and 5:00 PM on Sundays and holidays.",
          "In the extended hours the office books registered articles and parcels and sells stamps, but does no money-order or savings bank work.",
        ],
        points: [
          "Hours: fixed by the Head of the Circle",
          "Extension: up to 8:30 PM weekdays, 5:00 PM Sundays/holidays",
          "No MO or SB work in extended hours",
        ],
        source: "PO Guide Part I, Clause 3",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Mobile post offices (Clause 4)",
        lead: "Post offices in a van",
        body: [
          "A mobile post office is a motor van that stops at fixed points on a fixed timetable in large cities. It books registered articles and sells stamps.",
        ],
        points: [
          "No insured articles, VP articles, money orders or savings bank work",
        ],
        source: "PO Guide Part I, Clause 4",
        origin: "book",
      },
    ],
  },

  // ==========================================================================
  // 4. Practice
  // ==========================================================================
  {
    heading: "4. Practice questions",
    source: "PO Guide Part I, Clauses 1–4 · Postal Manual Vol V, Rules 1–8",
    blocks: [
      { kind: "qa", question: "Who is the Chairman of the Postal Services Board, and how many Members does it have?", answer: "The Secretary (Posts) is Chairman; the Board has seven Members. The AS&FA is a permanent invitee.", source: "India Post — Our Organisation" },
      { kind: "qa", question: "With which offices can a Branch Office be in account?", answer: "Either a Sub-Office or a Head Office. A Sub-Office can be in account only with its Head Office.", source: "Postal Manual Vol V, Rule 7" },
      { kind: "qa", question: "Which articles cannot be booked to an Army Post Office address?", answer: "Value Payable articles and Money Orders.", source: "PO Guide Part I, Clause 2, Note" },
      { kind: "qa", question: "Over whom does a first-class Head Postmaster exercise the powers of a Superintendent?", answer: "Over his own office and its staff only.", source: "Postal Manual Vol V, Rule 6" },
      { kind: "qa", question: "Which Circle covers Sikkim?", answer: "West Bengal Circle, which also covers the Andaman & Nicobar Islands.", source: "India Post — Our Organisation" },
      { kind: "qa", question: "Up to what time can the Director General extend a night post office's hours on weekdays?", answer: "Up to 8:30 PM (5:00 PM on Sundays and holidays). No money-order or savings bank work is done in the extended hours.", source: "PO Guide Part I, Clause 3" },
      { kind: "qa", question: "What does a Postal Stores Depot supply, as opposed to a Circle Stamp Depot?", answer: "Forms, books and equipment such as scales and date stamps; the Circle Stamp Depot supplies postage stamps and stationery.", source: "India Post — Our Organisation" },
      { kind: "qa", question: "What is a Town Sub-Office?", answer: "A Sub-Office located in the same town as its Head Office.", source: "Postal Manual Vol V, Rule 8" },
    ],
  },
];
