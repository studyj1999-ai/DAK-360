/**
 * DAK 360 — Chapter 1: Organization of the Department of Posts & Types of Post Offices
 * ─────────────────────────────────────────────────────────────────────────────
 * Sources: PO Guide Part I, Clauses 1–4 · Postal Manual Vol V, Rules 1–8 ·
 * India Post "Our Organisation" page (indiapost.gov.in).
 *
 * Study-book layout: each fact appears once, in the lesson where it belongs.
 * The Guide's own order rules the chapter — Clause 1 the command chain,
 * Clause 2 the three classes of offices, Clause 3 the night post office,
 * Clause 4 the mobile post office. The night and mobile lessons moved here
 * from Chapter 28 (they belong to Clauses 3–4); Chapter 28 now carries the
 * business-hours and Sunday/holiday regime only. Practice questions cite the
 * rule they test; no exam/year labels are attached unless the paper itself
 * is on record.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Who runs the Department of Posts, how the country is divided into Circles, Regions and Divisions, and the three classes of post office — Head, Sub and Branch — followed by the two special facilities of Section I: the night post office whose hours the Director-General may stretch to 8:30 PM, and the mobile post office that tours a city on a fixed schedule.",
  why: "PO Guide Part I Clauses 1–4 and Postal Manual Vol V Rules 1–8 open the Paper I syllabus; every later chapter assumes you know which office does what — and the exams return to the clause-3 and clause-4 numbers year after year.",
  example: "A Branch Office in a village accounts to a Sub-Office or a Head Office; the Head Office accounts to the Postal Accounts Office; the Division above them answers to a Region and the Circle. And when the village counter has closed, the late customer has two printed escapes — a night post office open till 8:30 PM, or the mobile van on its evening round.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // 1. Organization of the Department (Clause 1)
  // ==========================================================================
  {
    heading: "1. How the Department is organised",
    source: "PO Guide Part I, Clause 1 · Postal Manual Vol V, Rules 1–4 · India Post, Our Organisation",
    blocks: [
      {
        kind: "para",
        text: "The Department of Posts (DoP) — known to the public as India Post — works under the Ministry of Communications, Government of India, and its services rest on the Indian Post Office Act. The Department is the government body; India Post is the public name of its postal network. Its headquarters is the Postal Directorate at Dak Bhawan, Sansad Marg, New Delhi.",
      },
      {
        kind: "figure",
        src: "/academy/images/dak-bhawan-headquarters.jpg",
        alt: "Dak Bhawan, headquarters of the Department of Posts in New Delhi",
        caption: "Real photograph of Dak Bhawan, Sansad Marg, New Delhi. Keep this central headquarters image separate from the local HO, SO and BO service points below.",
        credit: "Photograph via Justdial's Dak Bhawan photo listing",
        creditUrl: "https://www.justdial.com/Delhi/Dak-Bhawan-Sansad-Marg/011PXX11-XX11-220129170241-B9V2_BZDET/photos",
      },
      {
        kind: "figure",
        src: "/academy/images/indian-post-office-commons.jpg",
        alt: "An Indian post office building photographed from outside",
        caption: "A post office is the public-facing unit of the wider Department: the lesson moves from this local counter upward through Divisions, Regions and Circles to the Directorate.",
        credit: "Pratheep P S, Wikimedia Commons — CC BY-SA 3.0",
        creditUrl: "https://commons.wikimedia.org/wiki/File:An_indian_post_office.JPG",
      },
      {
        kind: "concept",
        title: "The Ministry of Communications — the political heads",
        lead: "The Department of Posts works under the Ministry",
        body: [
          "The Ministry of Communications is headed by a Cabinet Minister — the Minister of Communications — assisted by a Minister of State. On the official website (verified December 2026) the Minister of Communications is Shri Jyotiraditya M. Scindia and the Minister of State is Dr. Chandra Sekhar Pemmasani.",
          "Office-holders change with appointments; the designations — Minister of Communications and Minister of State for Communications — are the stable exam facts.",
        ],
        points: [
          "Minister of Communications — the Cabinet Minister (Shri Jyotiraditya M. Scindia)",
          "Minister of State for Communications — Dr. Chandra Sekhar Pemmasani",
          "Two departments under the Ministry — Posts and Telecommunications",
        ],
        source: "India Post — Our Team (verified December 2026)",
        origin: "current",
      },
      {
        kind: "concept",
        title: "The Postal Services Board",
        lead: "The apex management body of the Department",
        body: [
          "The Postal Services Board (PSB) is the apex management body of the Department of Posts. It is chaired by the Secretary (Posts) — Shri Subrat Das on the official website today — and has seven Members, each holding a portfolio: Operations (Shri Harpreet Singh), HRD & Network (Col. S. F. H. Rizvi), Customer Satisfaction (Ms. Smriti Sharan), Estates & Personnel (Ms. Pratibha Nath), Philately, Media & Communication (Ms. Mariamma Thomas), Financial Services (Dr. Alok Pande) and Technology (Shri Tanweer Qamar Mohammad).",
          "The financial advisor — the Joint Secretary & Financial Advisor (Shri Shreeshail Malge) — attends the Board as its permanent invitee, and a senior staff officer of the Directorate (Shri Supriyo Ghosh) works as Secretary to the Board. Deputy Directors General, Directors and Assistant Directors General give the Board its functional support at headquarters. The Director General Postal Services — Ms. Manisha Sinha today — is a separate post, the operations head of the Department.",
        ],
        points: [
          "Chairperson: Secretary (Posts) — Shri Subrat Das",
          "Seven Members, one per portfolio",
          "DG Postal Services — Ms. Manisha Sinha (a separate post)",
          "JS&FA — permanent invitee; Board Secretary — a senior Directorate officer",
        ],
        source: "India Post — Our Organisation (verified December 2026)",
        origin: "current",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Portfolio names change — the count does not",
        text: "Member portfolios are re-designated from time to time, so learn the structure — Chairperson plus seven Members, with the financial advisor as permanent invitee — rather than a list of portfolio names. The office-holders above are as listed on the official website in December 2026; designations, not names, are the stable exam facts.",
      },
      { kind: "diagram", diagramId: "ch01-command-tree" },
      {
        kind: "figure",
        src: "/academy/images/cept-postal-technology.jpg",
        alt: "Real photograph of the CEPT Mysuru campus in the PTC Campus",
        caption: "Real photograph of CEPT Mysuru in the PTC Campus. CEPT represents the technology backbone of India Post: postal software, digital systems and technology-supported service delivery.",
        credit: "Photograph via Justdial's CEPT Mysuru photo listing",
        creditUrl: "https://www.justdial.com/Mysore/Cept-Mysuru-PTC-Campus/0821PX821-X821-220415204714-C9K2_BZDET/photos",
      },
      {
        kind: "concept",
        title: "Circle → Region → Division → Sub-Division",
        lead: "The field chain of command",
        body: [
          "The country is divided into 23 Postal Circles, each headed by a Chief Postmaster General. A Circle is divided into Regions headed by Postmasters General, and Regions into Divisions — Postal Divisions under a Senior Superintendent or Superintendent of Post Offices, and RMS Divisions under a Senior Superintendent or Superintendent RMS.",
          "A Postal Division is split into Sub-Divisions, each under an Inspector of Posts or Assistant Superintendent of Posts, who inspects the Sub and Branch Offices in that area and investigates complaints. A post office in Bengaluru, for example, sits inside Karnataka Circle, under its Region's Postmaster General, inside a Postal Division of that Region — every office answers through this one chain.",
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
        kind: "figure",
        src: "/academy/images/assam-postal-circle-map.jpg",
        alt: "Map of the Assam Postal Circle showing its postal divisions, head post offices, RMS offices and the rail and road mail routes",
        caption: "Assam Postal Circle on the map — one Circle holding many Divisions, threaded by the rail and road routes that carry its mail. A Circle map is the field chart behind clause 1. (Map not to scale.)",
        credit: "Owner-supplied study chart — Assam Postal Circle divisions and mail routes",
        creditUrl: "#",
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
          "Mail for the forces moves through two Central Base Post Offices — 56 APO (New Delhi) and 99 APO (Kolkata) — and on to Field Post Offices serving military formations. The Base Circle stands outside the 23 regular Circles, an arrangement of its own.",
        ],
        points: [
          "Head: Addl. DG APS (Major General)",
          "Staff: 75% from DoP, 25% from Army",
          "CBPOs: 56 APO New Delhi, 99 APO Kolkata",
          "Not one of the 23 regular Circles",
        ],
        source: "PO Guide Part I, Clause 1 (Note) · India Post — Our Organisation",
        origin: "book",
      },
      {
        kind: "figure",
        src: "/academy/images/army-postal-service-counter.jpg",
        alt: "Soldiers receiving and reading letters at an army field post office mail counter",
        caption: "Mail at a field post office counter — the Army Postal Service runs the Base Circle's field network that serves the Armed Forces.",
        credit: "Photograph supplied by the DAK 360 owner",
        creditUrl: "#",
      },
      {
        kind: "callout",
        tone: "caution",
        title: "Not to an APO address",
        text: "Value Payable articles and Money Orders cannot be booked to the address of an Army Post Office (PO Guide Part I, Clause 2, Note). Ordinary, registered and Speed Post articles can.",
      },
      {
        kind: "concept",
        title: "Training and technology institutions",
        lead: "The Department's own academies",
        body: [
          "For training, the Department runs the Rafi Ahmed Kidwai National Postal Academy (RAKNPA) at Ghaziabad for officers, and Postal Training Centres for staff. Its technology work is led by the Centre of Excellence in Postal Technology (CEPT), Mysuru — the body that develops and maintains the Department's postal software and digital systems.",
        ],
        points: [
          "RAKNPA — Ghaziabad (Uttar Pradesh), the officers' training academy",
          "CEPT — Mysuru (Karnataka), the technology backbone of India Post",
          "PTCs — Saharanpur, Vadodara, Mysuru, Madurai, Darbhanga, Guwahati",
        ],
        source: "India Post — Our Organisation (verified December 2026)",
        origin: "current",
      },
      { kind: "stats" },
    ],
  },

  // ==========================================================================
  // 2. Classes of post offices (Clause 2)
  // ==========================================================================
  {
    heading: "2. Classes of post offices",
    source: "PO Guide Part I, Clause 2 · Postal Manual Vol V, Rules 5–8",
    blocks: [
      {
        kind: "para",
        text: "Post offices are of three classes — Head Offices, Sub-Offices and Branch Offices. What separates them is where each sends its accounts, and how deep a menu of business each may transact.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The one-line rule",
        text: "Only a Branch Office may be in account with either a Sub-Office or a Head Office (Vol V, Rule 7). A Sub-Office accounts only to its Head Office.",
      },
      { kind: "diagram", diagramId: "ch01-three-office-types" },
      {
        kind: "concept",
        title: "Head Office (HO)",
        lead: "The principal office of its group — all types of postal business",
        body: [
          "A Head Office normally transacts all types of postal business and provides a wide range of postal facilities. It is the principal accounting office for the group of offices attached to it: it maintains its own accounts, supplies cash and stamps to its subordinate offices, and audits their work.",
          "The Head Offices in the more important cities are in the charge of gazetted officers — the First Class Head Offices. A First Class Head Postmaster exercises the powers of a Superintendent of Post Offices in regard to his own office and its staff only, not over other offices of the Division (Vol V, Rule 6).",
        ],
        points: [
          "Transacts — all types of postal business",
          "Accounts — to the Postal Accounts Office",
          "Supplies — cash and stamps to attached offices",
          "First Class HOs — gazetted Head Postmasters, in the more important cities",
        ],
        source: "PO Guide Part I, Clause 2 · Postal Manual Vol V",
        origin: "book",
      },
      {
        kind: "figure",
        src: "/academy/images/kolkata-gpo-head-office-commons.jpg",
        alt: "The heritage General Post Office building in BBD Bag, Kolkata",
        caption: "Kolkata's General Post Office makes the distinction concrete: a GPO is the Head Office at a Circle headquarters; every GPO is an HO, but not every HO is a GPO.",
        credit: "Pinakpani, Wikimedia Commons — CC BY-SA 4.0",
        creditUrl: "https://commons.wikimedia.org/wiki/File:General_Post_Office_(GPO),_a_heritage_building_in_BBD_Bag,_Kolkata_07.jpg",
      },
      {
        kind: "concept",
        title: "Sub-Office (SO)",
        lead: "A departmental office in account with its Head Office",
        body: [
          "A Sub-Office conducts postal business for the public — booking and delivery of postal articles, and the authorized savings and other postal facilities — and maintains its prescribed records and accounts. So far as the public is concerned, there is generally no difference in the character of the service rendered by Sub-Offices and Head Offices, except in regard to a few Post Office Savings Bank transactions.",
          "It is in account with its Head Office, and it may itself act as the account office for the Branch Offices attached to it. Certain offices do not undertake all types of business — their restrictions are printed in the list of Post Offices published as Part III of the Guide.",
        ],
        points: [
          "Headed by a Sub-Postmaster",
          "Accounts — to its Head Office only",
          "Public service — same as an HO, except a few POSB transactions",
          "Restrictions, if any — printed in the Part III list",
        ],
        source: "PO Guide Part I, Clause 2 · Postal Manual Vol V",
        origin: "book",
      },
      {
        kind: "figure",
        src: "/academy/images/bhanga-bazaar-sub-office-commons.jpg",
        alt: "Bhanga Bazaar Sub Post Office building",
        caption: "Bhanga Bazaar Sub Post Office — a real-world Sub-Office example. Its defining study point is not the building's size but its accounting relationship with its Head Office.",
        credit: "KEmel49, Wikimedia Commons — CC BY-SA 4.0",
        creditUrl: "https://commons.wikimedia.org/wiki/File:Bhanga_Post_Office.jpg",
      },
      {
        kind: "concept",
        title: "Branch Office (BO)",
        lead: "The main items of postal work, in a restricted manner",
        body: [
          "A Branch Office extends postal service to local communities, especially rural and remote areas, generally under a Branch Postmaster. Facilities are provided for the main items of postal work — delivery and dispatch of mails, booking of registered articles and parcels, accepting Savings Bank deposits and effecting withdrawals, and the issue and payment of money orders — though in a restricted manner, subject to the applicable authorisation.",
          "A Branch Office sends its accounts to its designated account office, which may be a Sub-Office or a Head Office, and keeps its prescribed daily accounts. Today Branch Post Offices are predominantly rural and are generally manned by Gramin Dak Sevaks.",
        ],
        points: [
          "Headed by a Branch Postmaster (GDS today)",
          "Accounts — to an SO or an HO",
          "Main items of work — in a restricted manner",
          "Presence — predominantly rural",
        ],
        source: "PO Guide Part I, Clause 2 · Postal Manual Vol V",
        origin: "book",
      },
      {
        kind: "figure",
        src: "/academy/images/rural-branch-office-illustration.jpg",
        alt: "Illustration of an India Post branch post office in a village, with a postman on a bicycle and a red letter box",
        caption: "A village Branch Office with its letter box — the rural face of the three-class family, where the main items of postal work are done in a restricted manner. (Stylised illustration.)",
        credit: "Owner-supplied stylised illustration for DAK 360",
        creditUrl: "#",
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
      { kind: "diagram", diagramId: "ch01-accounting-flow" },
      {
        kind: "concept",
        title: "Special kinds of Head and Sub-Office",
        lead: "Names you will meet in questions",
        body: [
          "A Town Sub-Office is a Sub-Office in the same town as its Head Office (Vol V, Rule 8). The GPO distinction is shown with the Head Office figure above: every GPO is an HO, but not every HO is a GPO.",
        ],
        source: "Postal Manual Vol V, Rules 6 and 8",
        origin: "manual",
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
  // 3. Night Post Offices (Clause 3) — merged from Chapter 28
  // ==========================================================================
  {
    heading: "3. Night post offices",
    source: "Syllabus topic · PO Guide Part I, Section I, Clause 3",
    blocks: [
      {
        kind: "para",
        text: "A night post office is not a separate class of office — it is an ordinary post office whose clock has been stretched by the highest authority in the Department. The Head of the Circle fixes ordinary hours under clause 5; the Director-General alone may extend them up to 8:30 PM and keep the office open on Sundays as well. The extension is lean: a short menu of transactions, two inner cut-offs inside the evening, and a bare single shift on Sundays and holidays.",
      },
      {
        kind: "quote",
        label: "Clause 3 — creation of a night post office and its evening menu",
        text: "The Director-General may extend the working hours of any post office up to 8:30 P.M. and keep them open on Sundays as well. Such post offices will be termed 'night post offices' and will transact those transactions which have been authorized by the Director-General in this behalf. During the extended hours, these post offices will generally book registered articles including V.P. articles, issue T.M.O.s, and sell I.P.O.s and postage stamps. Deposits into Savings Bank Account and sale of cash certificates will be available up to 7.00 p.m. on week days only. Payment of T.M.O.s will also be effected up to 6 p.m.",
        decode: "Two things change when an office becomes a night post office: the day stretches to 8:30 PM, and the office works on Sundays. But the extension is not all-services — booking runs to 8:30 PM, Savings Bank deposits stop at 7 PM on weekdays, and TMO payment stops at 6 PM. Learn the ladder in the card below; examiners quote its three hours in a single question.",
        source: "PO Guide Part I, Section I, Clause 3(i)-(ii)",
      },
      {
        kind: "definition",
        term: "Night post office",
        text: "An ordinary post office whose working hours the Director-General has extended up to 8:30 PM, kept open on Sundays as well, transacting during the extended hours the business the Director-General has authorized. Night post offices are indicated in the List of Post Offices published as Part III of the Guide.",
        source: "PO Guide Part I, Section I, Clause 3",
      },
      {
        kind: "concept",
        title: "The evening ladder — 8:30 open, 7:00 save, 6:00 pay",
        lead: "The three hours of a night post office, inner cut-offs included",
        body: [
          "The extended evening offers a lean menu: booking of registered articles including V.P. articles, issue of telegraphic money orders, and sale of Indian Postal Orders and postage stamps. That menu runs to the 8:30 PM ceiling.",
          "Two transactions close earlier than the counter itself. Deposits into Savings Bank accounts and the sale of cash certificates are available only up to 7:00 PM, and on week days only — a Sunday-evening deposit is refused even inside working hours. Payment of T.M.O.s stops at 6:00 PM. The ladder reads: 8:30 open, 7:00 save, 6:00 pay.",
        ],
        points: [
          "Counter business — registered and V.P. booking, TMO issue, IPO and stamp sale, up to 8:30 PM",
          "Savings Bank deposits and cash certificates — up to 7:00 PM, week days only",
          "TMO payment — up to 6:00 PM",
        ],
        source: "PO Guide Part I, Section I, Clause 3(ii)",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch01-night-office-evening" },
      {
        kind: "quote",
        label: "Clause 3(iii) — Sundays and holidays at a night post office",
        text: "On Sundays and National Holidays as well as other P.O. holidays the night Post Offices function and observe restricted working hours. These offices work for one shift only from 10:00 to 17.00 hours. The delivery functions of the offices are entirely suspended as well as the payment of Money Orders and Saving Banks and post office Certificates are also suspended on these days.",
        decode: "The night post office is the one office that works at all on a Sunday — but it works a single shift, 10 AM to 5 PM, and inside that shift three functions stand suspended: delivery, money-order payment, and Savings Bank and certificate work. Learn it as '10-to-5, no D, no M, no S'.",
        source: "PO Guide Part I, Section I, Clause 3(iii)",
      },
      {
        kind: "concept",
        title: "The bare Sunday shift — 10 to 5, no D, no M, no S",
        lead: "Restricted working hours, with three functions switched off",
        body: [
          "On Sundays, National Holidays and other Post Office holidays the night post office does not close — every other office does — but it shrinks to one shift, from 10:00 to 17:00 hours. The word 'restricted' is the operative one: the office functions, yet delivery functions are entirely suspended, and so are the payment of money orders and all Savings Bank and Post Office Certificate work.",
          "The logic is practical. A single shift cannot run delivery rounds, and the cash-heavy counters are not opened for a shortened day. The examiner's phrasing turns on both halves: how many shifts (one), which hours (10:00 to 17:00), and what is suspended (delivery, money orders, Savings Bank and certificates).",
        ],
        points: [
          "Working — one shift only, 10:00 to 17:00 hours",
          "Delivery functions — entirely suspended",
          "Money-order payment — suspended",
          "Savings Bank and Post Office Certificates — suspended",
        ],
        source: "PO Guide Part I, Section I, Clause 3(iii)",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The two night-post-office traps",
        text: "First, the authority swap: hours up to 8:30 PM are extended by the Director-General — the Head of the Circle only fixes the normal hours under clause 5. Options that credit the Head of the Circle with the 8:30 PM extension are wrong. Second, the Sunday shift: night post offices do work on Sundays, but in one shift (10:00 to 17:00) with delivery, money-order payment and Savings Bank work suspended — never full hours, never those three functions.",
      },
      {
        kind: "callout",
        tone: "caution",
        title: "A historical timetable, learned as printed",
        text: "These timings are the printed provisions of the 1985 Guide, and they remain the exam's figures — but they are not a promise that a particular night post office still operates under them today. Learn the numbers for the paper; treat any present-day operational claim as needing the current official list.",
      },
    ],
  },

  // ==========================================================================
  // 4. Mobile Post Offices (Clause 4) — merged from Chapter 28
  // ==========================================================================
  {
    heading: "4. Mobile post offices",
    source: "Syllabus topic · PO Guide Part I, Section I, Clause 4",
    blocks: [
      {
        kind: "para",
        text: "The mobile post office is the third answer to the late customer: not an office with stretched hours, but a van that brings the counter to different areas of a city at different timings, according to a fixed schedule. Where the night post office keeps one place open late, the mobile post office spreads a thin, scheduled facility across a whole city — and, unlike the night office, it rests on Sundays and postal holidays.",
      },
      {
        kind: "quote",
        label: "Clause 4 — Mobile Post Offices, as printed",
        text: "Mobile Post Offices are functioning at Bombay, Calcutta, Delhi, Madras, Ahmedabad, Nagpur, Hyderabad, Bangalore, Kanpur, Poona, Jaipur and Bhilai Industrial Township. These Mobile Post Offices are intended to provide the facility of late posting in the different areas of the cities at different timings according to a fixed schedule (excluding insured and V.P.). These offices remain closed on Sundays and Postal Holidays. The Mobile Post Offices sell stamps and Postal stationery, grant certificate of posting, book surface and air mail registered articles of the letter mail (excluding insured and V.P.) and air parcels besides accepting unregistered articles of the letter mail for dispatch. The mobile Post Offices at Madras and Nagpur are also permitted to book money orders.",
        decode: "Twelve cities ran these vans, each on its own published schedule. The van's menu is deliberately light — stamps and stationery, certificates of posting, registered letter mail (surface and air) and air parcels, plus unregistered letter mail for dispatch — and insured and value-payable articles are expressly barred. Only the Madras and Nagpur vans booked money orders, and the vans observe no working on Sundays and postal holidays.",
        source: "PO Guide Part I, Section I, Clause 4",
      },
      {
        kind: "concept",
        title: "A van on a published schedule — the twelve cities",
        lead: "Clause 4's own list, learnt as one roll-call",
        body: [
          "The Guide names the mobile post offices city by city: Bombay, Calcutta, Delhi, Madras, Ahmedabad, Nagpur, Hyderabad, Bangalore, Kanpur, Poona, Jaipur and Bhilai Industrial Township — twelve in all. The count is asked as often as the names.",
          "The principle matters more than the geography: the vans exist to provide the facility of late posting in different areas of the cities at different timings, according to a fixed schedule. A trader who misses his office's last clearance can still meet the van on its evening round, and the schedule — not the clock — decides where the facility is available at any hour.",
        ],
        points: [
          "Twelve cities — from Bombay to Bhilai Industrial Township",
          "Different areas, different timings — one fixed published schedule",
          "Closed on Sundays and postal holidays",
        ],
        source: "PO Guide Part I, Section I, Clause 4",
        origin: "book",
      },
      {
        kind: "definition",
        term: "Mobile post office",
        text: "A van-mounted post office providing the facility of late posting in different areas of a city at different timings according to a fixed schedule, transacting a light menu of business — stamps and stationery, certificates of posting, surface and air registered letter mail and air parcels — and remaining closed on Sundays and postal holidays.",
        source: "PO Guide Part I, Section I, Clause 4",
      },
      {
        kind: "concept",
        title: "The mobile menu — what the van takes and what it refuses",
        lead: "Registered letter mail yes; insured and value-payable never",
        body: [
          "The van sells postage stamps and postal stationery, grants certificates of posting, books surface and air mail registered articles of the letter mail and air parcels, and accepts unregistered articles of the letter mail for dispatch. The menu is written narrowly on purpose: a moving counter cannot hold valuables or cash beyond a minimum.",
          "Two exclusions are printed twice in the clause — insured and value-payable articles are barred from the mobile office. Registered letter mail is accepted; 'registered' does not mean 'insured', and the examiner tests exactly that distinction. The single cash exception: the mobile post offices at Madras and Nagpur were also permitted to book money orders.",
        ],
        points: [
          "Sells — stamps and postal stationery",
          "Grants — certificates of posting",
          "Books — surface and air registered letter mail, and air parcels",
          "Accepts — unregistered letter mail for dispatch",
          "Refuses — insured and value-payable articles; money orders except at Madras and Nagpur",
        ],
        source: "PO Guide Part I, Section I, Clause 4",
        origin: "book",
      },
      {
        kind: "figure",
        src: "/academy/images/mobile-parcel-booking-van.jpg",
        alt: "India Post mobile parcel booking van at a launch event, with a booking counter visible inside",
        caption: "Today's mobile counter — a 'Parcel Booking on Wheels' van takes the post office counter to different localities, the same idea the Guide's mobile post offices carried on their published rounds.",
        credit: "Photograph supplied by the DAK 360 owner",
        creditUrl: "#",
      },
      { kind: "diagram", diagramId: "ch01-three-late-channels" },
      {
        kind: "table",
        title: "Night post office vs mobile post office",
        columns: ["Particulars", "Night Post Office", "Mobile Post Office"],
        rows: [
          ["Nature", "A fixed post office with extended hours", "A van on a fixed schedule"],
          ["Main purpose", "Working hours stretched up to 8:30 PM", "Late posting at different areas of a city"],
          ["Location", "Fixed premises", "Different locations at different timings"],
          ["Sundays and holidays", "One shift, 10:00 to 17:00", "Closed"],
          ["V.P. articles", "Booked during extended hours", "Excluded"],
          ["Insured articles", "As authorized by the Director-General", "Excluded"],
          ["Money orders", "TMO issue up to 8:30 PM; payment up to 6:00 PM", "Booked only at Madras and Nagpur"],
        ],
        source: "PO Guide Part I, Section I, Clauses 3 and 4",
      },
      {
        kind: "factgrid",
        title: "Chapter 1 rapid revision",
        facts: [
          { label: "Postal Circles", value: "23 (+ the Base Circle)" },
          { label: "Postal Services Board", value: "Chairperson + 7 Members" },
          { label: "Head of a Circle", value: "CPMG" },
          { label: "Head of a Region", value: "PMG" },
          { label: "Classes of post offices", value: "3 — HO, SO, BO" },
          { label: "Night PO ceiling", value: "8:30 PM" },
          { label: "Night PO Sunday shift", value: "10:00 to 17:00" },
          { label: "Mobile PO cities", value: "12" },
          { label: "Mobile PO money orders", value: "Madras and Nagpur only" },
        ],
        source: "PO Guide Part I, Clauses 1–4 · India Post — Our Organisation (verified December 2026)",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The mobile-office traps",
        text: "Registered is not insured: registered letter mail (surface and air) and air parcels are booked at a mobile office; insured and value-payable articles are never booked there. Money orders were booked only by the Madras and Nagpur vans. And on Sundays the two facilities are opposites — the night post office works its one shift, the mobile post office stays closed with every other office.",
      },
    ],
  },

  // ==========================================================================
  // 5. Practice
  // ==========================================================================
  {
    heading: "5. Practice questions",
    source: "PO Guide Part I, Clauses 1–4 · Postal Manual Vol V, Rules 1–8",
    blocks: [
      { kind: "qa", question: "How many regular Postal Circles are there, and what stands besides them?", answer: "23 regular Circles, plus the Base Circle of the Army Postal Service.", source: "India Post — Our Organisation" },
      { kind: "qa", question: "Who heads a Postal Circle, and who heads a Region?", answer: "A Circle is headed by a Chief Postmaster General (CPMG); a Region is headed by a Postmaster General (PMG).", source: "PO Guide Part I, Clause 1" },
      { kind: "qa", question: "Which body is the apex management body of the Department of Posts, and who chairs it?", answer: "The Postal Services Board — chaired by the Secretary (Posts). It has seven Members; the financial advisor (JS&FA) attends as permanent invitee.", source: "India Post — Our Organisation (verified December 2026)" },
      { kind: "qa", question: "Who is the Director General Postal Services, and how does the post differ from the Secretary (Posts)?", answer: "Ms. Manisha Sinha — the operations head of the Department, a separate post; the Secretary (Posts) is the policy head and Chairperson of the Postal Services Board.", source: "India Post — Our Organisation (verified December 2026)" },
      { kind: "qa", question: "Name the three classes of post offices.", answer: "Head Offices, Sub-Offices and Branch Offices — today's Branch Offices are generally manned by Gramin Dak Sevaks.", source: "PO Guide Part I, Clause 2 · India Post — Our Organisation" },
      { kind: "qa", question: "Where is the Centre of Excellence in Postal Technology, and what does it do?", answer: "Mysuru — it develops and maintains the Department's postal software and digital systems; the India Post website itself is developed by CEPT.", source: "India Post — Our Organisation (verified December 2026)" },
      { kind: "qa", question: "With which offices can a Branch Office be in account?", answer: "Either a Sub-Office or a Head Office. A Sub-Office can be in account only with its Head Office.", source: "Postal Manual Vol V, Rule 7" },
      { kind: "qa", question: "Which articles cannot be booked to an Army Post Office address?", answer: "Value Payable articles and Money Orders.", source: "PO Guide Part I, Clause 2, Note" },
      { kind: "qa", question: "Over whom does a first-class Head Postmaster exercise the powers of a Superintendent?", answer: "Over his own office and its staff only.", source: "PO Guide Part I, Clause 2, Note · Postal Manual Vol V, Rule 6" },
      { kind: "qa", question: "What is the difference in public service between a Sub-Office and a Head Office?", answer: "Generally none, except in regard to a few Post Office Savings Bank transactions.", source: "PO Guide Part I, Clause 2" },
      { kind: "qa", question: "Which Circle covers Sikkim?", answer: "West Bengal Circle, which also covers the Andaman & Nicobar Islands.", source: "India Post — Our Organisation" },
      { kind: "qa", question: "Which Circle covers Lakshadweep?", answer: "Kerala Circle, which also covers Mahe.", source: "India Post — Our Organisation" },
      { kind: "qa", question: "What does a Postal Stores Depot supply, as opposed to a Circle Stamp Depot?", answer: "Forms, books and equipment such as scales and date stamps; the Circle Stamp Depot supplies postage stamps and stationery.", source: "India Post — Our Organisation" },
      { kind: "qa", question: "What is a Town Sub-Office?", answer: "A Sub-Office located in the same town as its Head Office.", source: "Postal Manual Vol V, Rule 8" },
      { kind: "qa", question: "What does RMS stand for, and who heads an RMS Division?", answer: "Railway Mail Service — RMS Divisions are headed by a Senior Superintendent or Superintendent of RMS (SSRM/SRM).", source: "PO Guide Part I, Clause 1" },
      { kind: "qa", question: "Up to what time may the Director-General extend a post office's hours, and what is such an office called?", answer: "Up to 8:30 PM — a night post office, kept open on Sundays as well.", source: "PO Guide Part I, Clause 3" },
      { kind: "qa", question: "At a night post office, up to what times are Savings Bank deposits and TMO payments accepted?", answer: "Savings Bank deposits (and cash certificate sales) up to 7:00 PM on week days only; payment of TMOs up to 6:00 PM.", source: "PO Guide Part I, Clause 3(ii)" },
      { kind: "qa", question: "What are the Sunday and holiday working hours of a night post office, and what stands suspended?", answer: "One shift only, 10:00 to 17:00 — with delivery functions, money-order payment, and Savings Bank and certificate work entirely suspended.", source: "PO Guide Part I, Clause 3(iii)" },
      { kind: "qa", question: "How many cities ran Mobile Post Offices under the Guide, and name any four.", answer: "Twelve — Bombay, Calcutta, Delhi, Madras, Ahmedabad, Nagpur, Hyderabad, Bangalore, Kanpur, Poona, Jaipur and Bhilai Industrial Township.", source: "PO Guide Part I, Clause 4" },
      { kind: "qa", question: "Which two mobile post offices were permitted to book money orders?", answer: "Madras and Nagpur.", source: "PO Guide Part I, Clause 4" },
      { kind: "qa", question: "Which articles are expressly barred at a mobile post office?", answer: "Insured and value-payable articles.", source: "PO Guide Part I, Clause 4" },
      { kind: "qa", question: "What does the Base Circle serve, and who heads it?", answer: "The postal communication needs of the Armed Forces; headed by the Additional Director General, Army Postal Service, in the rank of Major General.", source: "India Post — Our Organisation" },
    ],
  },
];
