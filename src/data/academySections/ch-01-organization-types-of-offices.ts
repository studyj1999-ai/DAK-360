/**
 * DAK 360 — Chapter 1 — Organization of the Department & Types of Post Offices
 * ─────────────────────────────────────────────────────────────────────────────
 * THE FLAGSHIP CHAPTER — the gold standard every other chapter file follows.
 *
 * Authoring rules obeyed here (see ./PLAYBOOK.md):
 *   1. Ordered by the syllabus's own logic — command chain first (top-down),
 *      then the three classes of offices, then the network in figures.
 *   2. Today's official structure is the PRIMARY narrative; the 1985 book's
 *      snapshot is kept only where the exam still quotes it, inside a
 *      compare block and the printed 1985 table — never as the main story.
 *   3. Website content, Manual Vol V extracts and the examiner's lens are
 *      WOVEN into the exact places they belong — no separate "from the
 *      website" section, nothing shown twice.
 *   4. Sub-headings are concept cards, each with its own explained body.
 *
 * Facts policy: every figure below is printed in PO Guide Part I, Postal
 * Manual Vol V, or the official India Post website extract carried in the
 * study pack. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Two facts open the Post Office Guide and everything else in the book stands on them: who runs the Department, and what kinds of offices serve the public. This chapter walks the command chain from the Directorate in New Delhi down to the village Branch Office, then sets out the three classes of post offices side by side — the class decides how much business an office may transact and who keeps its accounts.",
  why: "An officer who does not know which Circle a town falls in cannot route a bag, fix responsibility or answer a complaint; and no rule about hours, business or accounts can be applied until the office's class is known. Both topics are asked straight from the book, year after year.",
  example: "A customer wants to escalate a lost registered letter. The clerk reads the office's class from the list in Part III of the Guide, and tells the customer the address of the local Senior Superintendent or Superintendent of Post Offices can be ascertained from the Post Office itself — exactly as the book prescribes. And had the article been addressed to a soldier, the counter would have refused to book it value-payable: the book's printed Note forbids value-payable articles and money orders to Army Post Office addresses.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the command chain, top-down (the Guide's own order)
  // ==========================================================================
  {
    heading: "Organization of the Department",
    source: "Syllabus topic · PO Guide Part I, Section I",
    blocks: [
      {
        kind: "para",
        text: "Everything in the postal machine hangs from one chain of command. At the top sits the Directorate in New Delhi; below it the country is carved into Circles, the Circles into Regions, the Regions into Divisions, and the Divisions command every office that faces the public. This section walks that chain from the top down — the same order the Guide itself uses.",
      },
      {
        kind: "concept",
        title: "The legal foundation — the Indian Post Office Act, 1898",
        lead: "The mother law everything below stands on",
        body: [
          "The Post Office in India is established and regulated by the Indian Post Office Act, 1898. Every power the Department exercises — the monopoly of carriage, the fees it charges, the penalties it can levy — flows from this Act.",
          "The Department of Posts itself functions under the Ministry of Communications, Government of India. Remember the pairing: a statute from 1898, a Department born into its modern shape in 1854, working today under a ministry it shares with telecommunications.",
        ],
        points: [
          "Governing law — Indian Post Office Act, 1898",
          "The Post Office in its modern form — established 1854",
          "Administrative home — Ministry of Communications",
        ],
        source: "Indian Post Office Act, 1898",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "Clause 1 — Control (as printed in the Guide)",
        text: "The Postal Department is under the administrative control of the Director General of Posts, New Delhi. The DG also functions as the Chairman of the Postal Board and Secretary of the Deptt. of Posts. For purposes of administration, the entire country has been divided into Postal Circles under a postmaster general. In each Circle there are a number of Postal Divisions under the charge of Senior Superintendents or Superintendents of Post Offices who directly control the working of all the Post Offices under their jurisdiction. The R.M.S. (Railway Mail Service) Offices and Sections are similarly controlled by the Senior Superintendents or Superintendents RMS in each Circle. The address of the local Senior Superintendent/Superintendent of the Post Offices or RMS can be ascertained from the Post Office or R.M.S. Office.",
        decode: "One boss in New Delhi wearing three hats — administrative control, Chairman of the Postal Board, Secretary of the Department. Below the DG the country is divided into Circles, each Circle into Divisions, and the Divisions command the offices. Learn this sentence as the skeleton of the whole chapter; every card below hangs on one of its phrases.",
        source: "PO Guide Part I, Section I — Clause 1",
      },
      {
        kind: "concept",
        title: "The Directorate — who heads the Department",
        lead: "Clause 1's opening fact, learnt as three hats",
        body: [
          "The Postal Department works under the administrative control of the Director General of Posts, New Delhi. The DG wears three hats at once: administrative head of the Department, Chairman of the Postal Board, and Secretary of the Department of Posts.",
          "Examiners quote this line most often as a one-mark question — the answer is always the full triple role, never just one of the three.",
        ],
        points: [
          "Hat one — administrative control of the Department",
          "Hat two — Chairman of the Postal Board",
          "Hat three — Secretary of the Deptt. of Posts",
        ],
        source: "PO Guide Part I, Section I — Clause 1",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The Postal Services Board",
        lead: "The apex management body, as the India Post website prints it today",
        body: [
          "The Postal Services Board is the apex management body of the Department. The Board comprises the Chairman and seven Members, each holding one portfolio. The Additional Secretary and Financial Advisor to the Department is a permanent invitee to the Board, and a senior staff officer of the Directorate serves as its Secretary.",
          "Deputy Directors General, Directors and Assistant Directors General provide the functional support at the Headquarters. Think of the Board as the board of directors of India Post: the DG chairs it, and the seven Members own their portfolios exactly as ministers own ministries.",
        ],
        points: [
          "Personnel",
          "Operations",
          "Technology",
          "Financial Services",
          "HRD",
          "Infrastructure",
          "Service Quality & Marketing",
        ],
        source: "India Post website — Our Organisation",
        origin: "website",
      },
      {
        kind: "table",
        title: "Ministry & administration — the latest chart",
        columns: ["Office", "Officer"],
        rows: [
          ["Hon'ble Union Minister of Communications", "Shri Jyotiraditya M Scindia"],
          ["Hon'ble Minister of State for Communications", "Dr. Chandra Sekhar Pemmasani"],
          ["Secretary (Posts) & Chairperson, Postal Services Board", "Shri Subrat Das"],
          ["Director General Postal Services", "Ms. Manisha Sinha"],
          ["Member (Operations)", "Shri Harpreet Singh"],
          ["Member (HRD)", "Col S F H Rizvi"],
          ["Member (Personnel)", "Shri K. Prakash"],
          ["Member (CS)", "Ms. Smriti Sharan"],
          ["Member (Estates)", "Ms. Pratibha Nath"],
          ["Member (Philately, Media & Communication)", "Ms. Mariamma Thomas"],
          ["Member (Financial Services)", "Dr. Alok Pande"],
          ["JS&FA, Postal Directorate", "Shri Shreeshail Malge"],
          ["Secretary (PSB)", "Shri Supriyo Ghosh"],
        ],
        source: "India Post website — as on 08.10.2026",
        note: "The syllabus names the India Post website as the reference for the current structure. Names change with appointments; the exam asks the offices and their holders as published there.",
      },
      {
        kind: "concept",
        title: "Postal Circles — how the country is divided",
        lead: "Today's map: twenty-three Circles, each under a Chief Postmaster General",
        body: [
          "For providing postal services, the whole country has been divided into 23 postal circles. Each Circle is co-terminus with a State, with notified exceptions, and each is headed by a Chief Postmaster General (CPMG).",
          "Each Circle is further divided into Regions comprising field units called Divisions — Postal Divisions and RMS Divisions — and each Region is headed by a Postmaster General (PMG). In the Circles and Regions there are other functional units like Circle Stamp Depots, Postal Stores Depots and the Mail Motor Service.",
        ],
        points: [
          "Circle — headed by a Chief Postmaster General",
          "Region — 54 in number, each headed by a Postmaster General",
          "Division — the field unit a Region supervises (Postal or RMS)",
        ],
        source: "India Post website — Our Organisation (Governance System)",
        origin: "current",
      },
      {
        kind: "list",
        title: "The Circle exceptions to remember",
        items: [
          "Gujarat Circle — also administers Daman & Diu and Dadra & Nagar Haveli",
          "Kerala Circle — includes Lakshadweep",
          "Maharashtra Circle — has Goa within its jurisdiction",
          "North East Circle — comprises six North Eastern States: Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland and Tripura",
          "Punjab Circle — includes the Union Territory of Chandigarh",
          "Tamil Nadu Circle — also administers the Union Territory of Pondicherry",
          "West Bengal Circle — also administers Sikkim and the Andaman & Nicobar Islands",
        ],
      },
      {
        kind: "compare",
        title: "How many Circles — the book's map or today's?",
        book: "The 1985 Guide (corrected up to 1 July 1985) printed the country as sixteen Postal Circles under postmasters general, with the Circle, its jurisdiction and its headquarters fixed in a printed table — that table is still exam material because the syllabus draws its questions from this book.",
        today: "The official India Post website prints twenty-three Circles, each co-terminus with a State and each headed by a Chief Postmaster General, plus the Base Circle serving the Armed Forces.",
        examAnswer:
          "Read the question's wording: questions quoting the 1985 Guide expect sixteen; questions about today's structure expect 23 (plus the Base Circle).",
        source: "PO Guide Part I, Section I · India Post website — Our Organisation",
      },
      { kind: "diagram", diagramId: "ch01-command-tree" },
      {
        kind: "concept",
        title: "Divisions — Postal and RMS",
        lead: "The level that directly commands the working offices",
        body: [
          "In each Circle there are a number of Postal Divisions under the charge of Senior Superintendents or Superintendents of Post Offices, who directly control the working of all the Post Offices under their jurisdiction. The R.M.S. Offices and Sections are similarly controlled by Senior Superintendents or Superintendents RMS in each Circle.",
          "The address of the local Senior Superintendent or Superintendent of Post Offices or RMS can be ascertained from the Post Office or R.M.S. Office itself — a printed sentence the exam has asked as a statement question.",
        ],
        points: [
          "Postal Division — SSPOs / SPI",
          "RMS Division — SSRM / SRM (never SSPOs)",
          "Local Superintendent's address — ascertained from the office itself",
        ],
        source: "PO Guide Part I, Section I — Clause 1(ii)",
        origin: "book",
      },
      {
        kind: "table",
        title: "The sixteen Postal Circles — as printed in the Guide (corrected up to 1 July 1985)",
        columns: ["Circle", "Jurisdiction", "Headquarters"],
        rows: [
          ["Andhra Pradesh", "Andhra Pradesh and Yanam", "Hyderabad-500001"],
          ["North Eastern", "Assam, Manipur, NEFA, Tripura & Nagaland, Arunachal Pradesh & Mizoram", "Shillong-793001"],
          ["Bihar", "Bihar State", "Patna-800001"],
          ["Delhi", "Delhi U.T.", "New Delhi-110001"],
          ["Gujarat", "Gujarat State, Daman & Diu", "Ahmedabad-380020"],
          ["J&K", "Jammu & Kashmir State", "Srinagar-190001"],
          ["Kerala", "Kerala State and Laccadive Islands", "Trivandrum-695001"],
          ["Madhya Pradesh", "Madhya Pradesh State", "Bhopal-460012"],
          ["Maharashtra", "Maharashtra State & Goa Union Territory", "Bombay-400001"],
          ["Karnataka", "Karnataka State", "Bangalore-560001"],
          ["Orissa", "Orissa State", "Bhubaneshwar-751001"],
          ["North Western", "Punjab, Himachal Pradesh, Haryana & Chandigarh Union Territory", "Ambala Cantt-133001"],
          ["Rajasthan", "Rajasthan State", "Jaipur-302007"],
          ["Tamil Nadu", "Tamil Nadu State and Pondicherry U.T. (except Yanam)", "Madras-600002"],
          ["Uttar Pradesh", "Uttar Pradesh State", "Lucknow-226001"],
          ["West Bengal", "West Bengal, Andaman and Nicobar Islands and Sikkim", "Calcutta-700001"],
        ],
        source: "PO Guide Part I, Section I — the book's own table",
        note: "The examiner's three traps: Yanam sits with Andhra Pradesh while the rest of Pondicherry sits with Tamil Nadu; the North Eastern Circle alone covers six jurisdictions; and the Army Postal Services stand outside every Circle, under their own Director.",
      },
      {
        kind: "concept",
        title: "The Army Postal Service and the Base Circle",
        lead: "The book's Note and today's chart, one story",
        body: [
          "The book's printed Note fixes the Head of the Army Postal Services: the Director, Army Postal Services, Army Headquarters, Q.M.G.'s Branch, New Delhi-11.",
          "The website adds the present shape: besides the twenty-three Circles there is the Base Circle, which caters to the postal communication needs of the Armed Forces. It is headed by an Additional Director General, Army Postal Service, in the rank of a Major General; its officer cadre comes on deputation from civil posts, and seventy-five percent of its other ranks are drawn from the Department of Posts, the remainder recruited by the Army.",
        ],
        points: [
          "Book's Note — Director, APS, Army HQ, Q.M.G.'s Branch, New Delhi-11",
          "Today — the Base Circle, under an Additional DG, APS (Major General)",
          "75 per cent of other ranks — drawn from the Department of Posts",
        ],
        source: "PO Guide Part I, Section I + India Post website",
        origin: "website",
      },
      {
        kind: "concept",
        title: "The Circle's back offices — depots, motors and training",
        lead: "The units that keep a Circle supplied and schooled",
        body: [
          "A Circle runs on three back-office units plus its training network. Circle Stamp Depots hold the stock of postage stamps and postal stationery and issue them to the Circle's offices. Postal Stores Depots stock the less glamorous necessities — forms, registers, mail bags, seals and locks, and the equipment an office needs to open its counters.",
          "The Mail Motor Service runs the Department's own fleet of mail vehicles, the road link between offices and stations in the bigger cities. Training runs on two tracks: the Rafi Ahmed Kidwai National Postal Academy at Ghaziabad, the apex academy for officer training, and the Postal Training Centres that coach in-service staff in postal and savings bank work.",
        ],
        source: "India Post website + Postal Manual Vol V",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Specialised mail units beyond the three classes",
        lead: "The parallel family of mail-handling units",
        body: [
          "The mail network includes units that are none of the three classes of post office. Transit Mail Offices receive closed bags and forward them without sorting. Sorting Offices sort the mail. Returned Letter Offices handle undeliverable articles. Automatic Mail Processing Centres are where machines read addresses at high speed, Computerised Registration Sorting Centres process registered articles, and Nodal Delivery Sorting Offices serve last-mile city delivery.",
          "Learn the abbreviations as one cluster — the exam quotes them as a group, and a TMO's defining trait (it never opens the bag) is a repeated question.",
        ],
        points: [
          "TMO — receives closed bags, forwards without sorting",
          "RLO — undeliverable articles",
          "AMPC — machine address reading",
          "CRC — computerised registration sorting",
          "Nodal — last-mile city delivery",
        ],
        source: "PO Guide Part I + Postal Manual Vol V",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The confusable pairs the examiner loves",
        text: "GPO vs HPO — every GPO is a first-class Head Office at the Circle headquarters, but every Head Office is NOT a GPO. Division vs Region — a Division is headed by SSPOs/SPI (Postal) or SSRM/SRM (RMS), a Region by a Postmaster General. CPMG vs PMG — the Chief Postmaster General heads a Circle, the Postmaster General heads a Region. RMS divisions are never headed by SSPOs.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the three classes of offices (the Guide's second clause)
  // ==========================================================================
  {
    heading: "Types of Post Offices",
    source: "Syllabus topic · PO Guide Part I, Section I",
    blocks: [
      {
        kind: "para",
        text: "The Guide divides every post office in India into three classes — (a) Head Post Offices, (b) Sub-Post Offices including E.D. Sub-Offices, and (c) E.D. Branch Post Offices. The class decides how much business the office may transact, who keeps its accounts and who heads it. Learn the three side by side.",
      },
      {
        kind: "quote",
        label: "Clause 2 — Types of Offices (as printed in the Guide)",
        text: "Post Offices are divided into three classes — (a) Head Post Offices, (b) Sub-Post Offices including E.D. Sub-Offices, and (c) E.D. Branch Post Offices. The first two classes of offices normally transact all types of postal business. Facilities are generally provided at Branch Post Offices for the main items of postal work like delivery and dispatch of mails, booking of registered articles and parcels, accepting SB deposits and effecting SB withdrawals, and issue and payment of money orders, though in a restricted manner. So far as the public is concerned, there is generally no difference in the character of the service rendered by Sub-Post Offices and Head Post Offices except in regard to a few P.O. Savings Bank transactions. Certain Post Offices do not undertake all types of postal business; the restrictions imposed will be found in the list of Post Offices published as Part III of this Guide. Note: The Head Offices in the more important cities are in the charge of gazetted officers and such Head Offices are referred to as First class Head Offices; the First Class Head Postmaster exercises all the powers of a Superintendent of Post Offices in regard to their own offices. Note: Value-payable articles and money orders will not be booked to the address of Army Post Offices.",
        decode: "Three classes exactly as printed, with two printed Notes the exam asks verbatim: gazetted officers head the first-class Head Offices, and no value-payable articles or money orders go to Army Post Office addresses. The cards below take the clause one line at a time.",
        source: "PO Guide Part I, Section I — Clause 2",
      },
      { kind: "diagram", diagramId: "ch01-three-office-types" },
      {
        kind: "concept",
        title: "Head Post Offices — the first class",
        lead: "The accounts office of a whole group, and the gazetted exception",
        body: [
          "The Head Offices in the more important cities are in the charge of gazetted officers, and such offices are referred to as First Class Head Offices. The First Class Head Postmaster exercises all the powers of a Superintendent of Post Offices in regard to their own offices.",
          "Volume V adds a special case: the General Post Office (GPO) is a first-class Head Office situated at the headquarters of the Head of a Circle, placed in charge of a Chief Postmaster — every GPO is a Head Office, but not every Head Office is a GPO.",
        ],
        points: [
          "First Class HO — gazetted officer in charge, Superintendent's powers over the own office",
          "GPO — first-class HO at the Circle headquarters, under a Chief Postmaster",
        ],
        source: "PO Guide Part I, Section I + Postal Manual Vol V, Rule 6",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Sub-Post Offices and the E.D. system",
        lead: "The class that carries the E.D. Sub-Office inside it",
        body: [
          "An E.D. (Extra Departmental) Sub-Office is counted inside this class — the book's own wording puts it in brackets: Sub-Post Offices including E.D. Sub-Offices. The Sub-Postmaster runs the office and its accounts consolidate into the Head Office above it.",
          "One special case from Volume V: a Sub-Office situated in the same town as its Head Office is called a Town Sub-Office. The account relationship is unchanged — it still consolidates into its Head Office; only the geography differs.",
        ],
        points: [
          "The class — Sub-Post Offices including E.D. Sub-Offices",
          "Town Sub-Office — an SO in the same town as its own HO",
        ],
        source: "PO Guide Part I, Section I + Postal Manual Vol V",
        origin: "book",
      },
      {
        kind: "concept",
        title: "E.D. Branch Post Offices — the village office",
        lead: "The smallest class, with the one flexible account link",
        body: [
          "A Branch Office is the village-level touch point of the network, and its work covers the main items of postal business — delivery and dispatch of mails, booking of registered articles and parcels, savings bank deposits and withdrawals, and money orders — though in a restricted manner.",
          "It is also the only office whose accounts office can be either a Head Office or a Sub-Office — a repeated exam point. The officer in charge is the Branch Postmaster.",
        ],
        points: [
          "BO's accounts office — an HO or an SO (either can be)",
          "Work — main items of business, in a restricted manner",
        ],
        source: "PO Guide Part I, Section I",
        origin: "book",
      },
      {
        kind: "concept",
        title: "How deep does each class go?",
        lead: "The depth of business each class may transact",
        body: [
          "The first two classes of offices normally transact all types of postal business. So far as the public is concerned, there is generally no difference in the character of the service rendered by Sub-Post Offices and Head Post Offices except in regard to a few P.O. Savings Bank transactions.",
          "Certain Post Offices do not undertake all types of postal business; the restrictions imposed are printed in the list of Post Offices published as Part III of the Guide — an office's own restrictions are read from that list, never assumed.",
        ],
        source: "PO Guide Part I, Section I — Clause 2",
        origin: "book",
      },
      {
        kind: "concept",
        title: "How the accounts flow up the chain",
        lead: "The daily heartbeat of the network",
        body: [
          "Every Sub-Office closes its accounts by a fixed hour and dispatches a closed account bag to its Head Office; every Branch Office similarly accounts to its accounts office. The Head Office consolidates the accounts of its own and all subordinate offices and forwards them to the Divisional Office.",
          "Cash and stamp accounts flow up this chain every single working day — nothing is carried forward unexplained, which is why fraud is caught fast.",
        ],
        points: [
          "BO — accounts to its accounts office (HO or SO)",
          "SO — closes by a fixed hour, bags to its HO",
          "HO — consolidates all, forwards to the Division",
        ],
        source: "Postal Manual Vol V, Chapter I — Accounts of Offices",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the account bag that went sideways",
        text: "A newly posted Branch Postmaster in Kamalapuram village, unsure of the address, sends his first daily account bag to the Divisional Superintendent at Guntur — thinking the big officer must keep the accounts. The Divisional Office returns the bag the same day with a correction slip: it should have gone to the parent Sub-Office at the taluka headquarters, which in turn forwards consolidated accounts to its Head Office. Lesson: accounts travel strictly UP the designated chain — never sideways to a supervising officer.",
      },
      {
        kind: "table",
        title: "Post office types compared",
        columns: ["Type", "Its accounts office", "In charge", "Typical location"],
        rows: [
          ["GPO", "Itself (first-class HO)", "Chief Postmaster", "Headquarters of the Circle"],
          ["Head Office (HO)", "Itself (consolidates others)", "Head Postmaster", "District or town headquarters"],
          ["Sub-Office (SO)", "Its Head Office", "Sub-Postmaster", "Town / taluka"],
          ["Town Sub-Office", "Its Head Office (same town)", "Sub-Postmaster", "Same town as its HO"],
          ["Branch Office (BO)", "HO or SO (either can be)", "Branch Postmaster", "Village"],
        ],
        source: "Postal Manual Vol V, Chapter I, Rules 5-8",
        note: "A BO is the only office whose accounts office can be EITHER an HO or an SO — a repeated exam point. Designations travel with the post, not the person — a GPO is always headed by a Chief Postmaster.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the network in figures (the website's own numbers)
  // ==========================================================================
  {
    heading: "The network in figures",
    source: "India Post website — official figures",
    blocks: [
      {
        kind: "para",
        text: "The syllabus names the India Post website as the reference for the current picture, and the website's own numbers describe the machine this chapter has mapped — the largest postal network in the world, with roughly nine of every ten offices in a village.",
      },
      { kind: "stats" },
      {
        kind: "callout",
        tone: "exam",
        title: "The numbers ladder — memorise it as one rung-climb",
        text: "1 Department, 23 Circles plus the Base Circle, 54 Regions, then the Divisions — and below them 1,64,999 post offices, of which about nine in every ten are rural. Examiner's phrasing: 'How many postal circles are there in India?' — 23. 'Each headed by?' — a Chief Postmaster General. 'How many regions?' — 54.",
      },
    ],
  },
];
