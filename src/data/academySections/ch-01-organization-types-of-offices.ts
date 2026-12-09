/**
 * DAK 360 — Paper-I topics (a) and (b)
 *
 * The syllabus composer takes section 0 for (a) Organization of the
 * Department and sections 1–4 for (b) Type of Post Offices. The source file
 * keeps those sections together only because the PO Guide places them in the
 * same opening unit. The visible reader presents them as separate chapters.
 *
 * Sources: PO Guide Part I, Clauses 1–4; Postal Manual Vol. V, Rules 1–8;
 * India Post, Our Organisation; India Post, Postal Network.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "This source supplies two adjacent Paper-I topics. Organisation explains the Department's command structure and support units. Type of Post Offices explains HO, SO, BO, night post offices and mobile post offices.",
  why: "The syllabus tests authority and office classification separately. Keeping each fact in its proper topic prevents the organisation chain from being confused with the services available at a particular office.",
  example: "First identify the office or authority involved. Then apply the rule for that office's accounts, business or working hours.",
};

export const sections: ChapterSection[] = [
  {
    heading: "1. Organization of the Department",
    source: "PO Guide Part I, Clause 1 · Postal Manual Vol. V, Rules 1–4 · India Post, Our Organisation",
    blocks: [
      {
        kind: "para",
        text: "The Department of Posts functions under the Ministry of Communications. India Post is the public postal network operated by the Department. The Postal Directorate at Dak Bhawan, New Delhi supports national policy, administration and coordination.",
      },
      {
        kind: "figure",
        src: "/academy/images/dak-bhawan-headquarters.jpg",
        alt: "Dak Bhawan, headquarters of the Department of Posts in New Delhi",
        caption: "Dak Bhawan is the headquarters of the Postal Directorate.",
        credit: "Photograph via Justdial's Dak Bhawan photo listing",
        creditUrl: "https://www.justdial.com/Delhi/Dak-Bhawan-Sansad-Marg/011PXX11-XX11-220129170241-B9V2_BZDET/photos",
      },
      {
        kind: "concept",
        title: "Postal Services Board",
        lead: "The apex management body",
        body: [
          "The Postal Services Board is the apex management body of the Department of Posts. It consists of a Chairperson and seven Members. The Additional Secretary and Financial Advisor is a permanent invitee, and a senior staff officer serves as Secretary to the Board.",
          "For examination, learn the designations and relationships. Names and portfolio labels may change when the official organisation page is revised.",
        ],
        points: [
          "Chairperson: Secretary (Posts)",
          "Members: seven",
          "Permanent invitee: Additional Secretary and Financial Advisor",
          "Secretary to the Board: senior staff officer of the Directorate",
          "Director General Postal Services: separate senior operational post",
        ],
        source: "India Post, Our Organisation — organisational structure as on 08.10.2026",
        origin: "current",
      },
      {
        kind: "concept",
        title: "Field administration",
        lead: "Circle → Region → Division → Sub-Division",
        body: [
          "India Post is organised into 23 regular Postal Circles. A Circle is headed by a Chief Postmaster General. A Region is headed by a Postmaster General. Regions contain Postal Divisions and RMS Divisions.",
          "A Postal Division is headed by a Senior Superintendent or Superintendent of Post Offices. An RMS Division is headed by a Senior Superintendent or Superintendent RMS. A Sub-Division is supervised by an Inspector of Posts or Assistant Superintendent of Posts.",
        ],
        points: [
          "Postal Circle — Chief Postmaster General (CPMG)",
          "Region — Postmaster General (PMG)",
          "Postal Division — SSPO/SPO",
          "RMS Division — SSRM/SRM",
          "Sub-Division — Inspector of Posts/ASP",
        ],
        source: "PO Guide Part I, Clause 1 · India Post, Our Organisation",
        origin: "manual",
      },
      { kind: "diagram", diagramId: "ch01-command-tree" },
      {
        kind: "callout",
        tone: "exam",
        title: "Do not merge the two divisions",
        text: "A Postal Division and an RMS Division are different administrative units. The SPO controls the Postal Division; the SRM controls the RMS Division.",
      },
      {
        kind: "concept",
        title: "Base Circle and Army Postal Service",
        lead: "Postal service for the Armed Forces",
        body: [
          "The Army Postal Service is organised as the Base Circle. It is headed by the Additional Director General, Army Postal Service, an officer of Major General rank. The Base Circle is separate from the 23 regular Postal Circles.",
          "The official organisation information states that 75% of APS other ranks are drawn from the Department of Posts. The service operates through Army Post Offices and field arrangements for military formations.",
        ],
        points: [
          "Base Circle: Army Postal Service",
          "Head: Additional DG, Army Postal Service",
          "Rank: Major General",
          "75% of other ranks: drawn from the Department of Posts",
        ],
        source: "PO Guide Part I, Clause 1 note · India Post, Our Organisation",
        origin: "current",
      },
      {
        kind: "concept",
        title: "Functional and support units",
        lead: "Units that support the postal network",
        body: [
          "The Department's organisation also includes specialist units. These units support the field network and should be learned under organisation, not under the classes of post offices.",
        ],
        points: [
          "Circle Stamp Depot (CSD): supplies postage stamps and postal stationery",
          "Postal Stores Depot (PSD): supplies forms, books, equipment and other stores",
          "Returned Letter Office (RLO): handles articles that cannot be delivered or returned normally",
          "Mail Motor Service (MMS): carries mail bags by departmental vehicles",
          "Foreign Post Office: handles international mail exchange and customs processes",
          "RMS Record Office: maintains records and accounts of RMS sections",
          "CEPT, RAKNPA, Postal Training Centres, PLI Directorate, Business Development Directorate and Parcel Directorate: specialist technology, training and service units",
        ],
        source: "India Post, Our Organisation — functional units and support offices",
        origin: "current",
      },
      {
        kind: "figure",
        src: "/academy/images/cept-postal-technology.jpg",
        alt: "CEPT Mysuru campus",
        caption: "CEPT Mysuru is associated with postal technology and digital systems.",
        credit: "Photograph via Justdial's CEPT Mysuru photo listing",
        creditUrl: "https://www.justdial.com/Mysore/Cept-Mysuru-PTC-Campus/0821PX821-X821-220415204714-C9K2_BZDET/photos",
      },
      {
        kind: "factgrid",
        title: "Current network facts",
        facts: [
          { label: "Regular Postal Circles", value: "23" },
          { label: "Post offices", value: "164,999" },
          { label: "Average people served", value: "7,339 per post office" },
          { label: "Average area served", value: "19.92 sq. km" },
        ],
        source: "India Post, Postal Network — current official figures",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Stable facts versus current facts",
        text: "The command chain, the number of PSB Members and the role of support units are structural study facts. Office-holder names, portfolio labels and network statistics should be checked against the latest India Post pages before an exam.",
      },
    ],
  },
  {
    heading: "2. Type of Post Offices",
    source: "PO Guide Part I, Clause 2 · Postal Manual Vol. V, Rules 5–8",
    blocks: [
      { kind: "para", text: "The three basic classes are Head Office, Sub-Office and Branch Office. The main test is the accounting relationship. A Branch Office may be in account with a Sub-Office or a Head Office. A Sub-Office is in account with its Head Office." },
      { kind: "diagram", diagramId: "ch01-three-office-types" },
      {
        kind: "concept", title: "Head Office (HO)", lead: "The principal office of its group",
        body: [
          "A Head Office normally conducts all types of postal business. It maintains its own accounts, supplies cash and stamps to subordinate offices and supervises the offices attached to it.",
          "A First Class Head Office is an important Head Office placed in charge of a gazetted Head Postmaster. The First Class Head Postmaster exercises the prescribed powers for that office and its staff.",
        ],
        points: ["Principal office of the group", "Normally conducts all postal business", "Supplies cash and stamps to subordinate offices", "Accounts with the Postal Accounts Office"],
        source: "PO Guide Part I, Clause 2 · Postal Manual Vol. V, Rule 6", origin: "manual",
      },
      {
        kind: "concept", title: "Sub-Office (SO)", lead: "A departmental office in account with an HO",
        body: [
          "A Sub-Office conducts the postal business authorised for it and maintains its prescribed records. It is in account with its Head Office. A Sub-Office may also serve as the account office for Branch Offices attached to it.",
          "The public may receive many of the same services at an SO as at an HO. The authorised business and any restrictions depend on the office's official listing.",
        ],
        points: ["Headed by a Sub-Postmaster", "Accounts with its Head Office", "May be the account office of attached BOs", "Business depends on authorisation"],
        source: "PO Guide Part I, Clause 2 · Postal Manual Vol. V, Rule 7", origin: "manual",
      },
      {
        kind: "concept", title: "Branch Office (BO)", lead: "Local postal service with restricted business",
        body: [
          "A Branch Office extends postal service to local communities. It conducts the main items of postal work in a restricted manner, according to the facilities authorised for that BO.",
          "A BO sends its accounts to its designated account office. That account office may be a Sub-Office or a Head Office. Branch Offices are commonly rural and are generally managed by Branch Postmasters, including Gramin Dak Sevaks.",
        ],
        points: ["Headed by a Branch Postmaster", "Accounts with an SO or HO", "Main postal work in a restricted manner", "Often serves rural or remote communities"],
        source: "PO Guide Part I, Clause 2 · Postal Manual Vol. V, Rule 7", origin: "manual",
      },
      { kind: "diagram", diagramId: "ch01-accounting-flow" },
      {
        kind: "table", title: "Office classes at a glance",
        columns: ["Office", "Accounting relationship", "Exam focus"],
        rows: [
          ["HO", "Accounts with Postal Accounts Office", "Principal office; normally all business"],
          ["SO", "Accounts with HO", "May be account office for BOs"],
          ["BO", "Accounts with SO or HO", "Restricted business; local service"],
        ],
        source: "Postal Manual Vol. V, Rules 5–8",
      },
    ],
  },
  {
    heading: "3. Night Post Offices",
    source: "PO Guide Part I, Clause 3",
    blocks: [
      {
        kind: "concept", title: "Night Post Office", lead: "An ordinary office with authorised extended hours",
        body: [
          "A night post office is not a fourth class of post office. It is an ordinary post office whose working hours have been extended by the Director-General up to 8:30 p.m. and which may remain open on Sundays for authorised transactions.",
          "During extended hours, the Guide lists registered-article booking, telegraphic money-order issue, Indian Postal Order and stamp sale. Savings Bank deposits and cash-certificate sale are available up to 7:00 p.m. on weekdays. Payment of telegraphic money orders is available up to 6:00 p.m.",
        ],
        points: ["Authority for extension: Director-General", "Extended closing time: 8:30 p.m.", "Savings Bank and cash certificates: up to 7:00 p.m. on weekdays", "Telegraphic money-order payment: up to 6:00 p.m.", "Sunday/holiday: one shift, 10:00 a.m. to 5:00 p.m., with restricted business"],
        source: "PO Guide Part I, Clause 3", origin: "book",
      },
      { kind: "callout", tone: "exam", title: "Night-office numbers", text: "Remember 8:30 for the extended office, 7:00 for Savings Bank and cash certificates on weekdays, 6:00 for telegraphic money-order payment, and 10:00–17:00 for the single Sunday or holiday shift." },
    ],
  },
  {
    heading: "4. Mobile Post Offices",
    source: "PO Guide Part I, Clause 4",
    blocks: [
      {
        kind: "concept", title: "Mobile Post Office", lead: "A scheduled moving counter",
        body: [
          "A mobile post office provides late-posting facilities in different areas of a city at different times according to a fixed schedule. It is a moving service point, not a separate administrative class.",
          "The PO Guide lists stamp and stationery sale, certificates of posting, registered letter mail, air parcels and acceptance of unregistered letter mail for dispatch. Insured and value-payable articles are excluded. The Guide separately names Madras and Nagpur for money-order booking. Mobile post offices remain closed on Sundays and postal holidays under the historical rule.",
        ],
        points: ["Nature: van or moving counter", "Location: different areas at scheduled times", "Accepted: authorised letter mail and air parcels", "Excluded: insured and value-payable articles", "Closed: Sundays and postal holidays under the Guide"],
        source: "PO Guide Part I, Clause 4", origin: "book",
      },
      {
        kind: "table", title: "Night office and mobile office are different",
        columns: ["Point", "Night post office", "Mobile post office"],
        rows: [
          ["Nature", "Fixed office with extended hours", "Moving counter on a fixed schedule"],
          ["Main idea", "Late service at one place", "Late service at different areas"],
          ["Sundays", "Restricted one-shift work", "Closed under the Guide"],
          ["Insured/V.P.", "As authorised under night-office rules", "Excluded"],
        ],
        source: "PO Guide Part I, Clauses 3–4",
      },
    ],
  },
  {
    heading: "5. Practice questions",
    source: "PO Guide Part I, Clauses 1–4 · Postal Manual Vol. V, Rules 1–8",
    blocks: [
      { kind: "qa", question: "Who heads a Postal Circle?", answer: "The Chief Postmaster General.", source: "PO Guide Part I, Clause 1" },
      { kind: "qa", question: "Who heads a Region?", answer: "The Postmaster General.", source: "PO Guide Part I, Clause 1" },
      { kind: "qa", question: "Which office may be in account with either an SO or an HO?", answer: "A Branch Office.", source: "Postal Manual Vol. V, Rule 7" },
      { kind: "qa", question: "With which office is an SO in account?", answer: "Its Head Office.", source: "Postal Manual Vol. V, Rule 7" },
      { kind: "qa", question: "Is a night post office a fourth class of post office?", answer: "No. It is an ordinary office with authorised extended hours.", source: "PO Guide Part I, Clause 3" },
      { kind: "qa", question: "What is the central difference between a night and mobile post office?", answer: "A night office is fixed and works late; a mobile office moves between scheduled locations.", source: "PO Guide Part I, Clauses 3–4" },
    ],
  },
];
