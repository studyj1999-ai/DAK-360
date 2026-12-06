/**
 * DAK 360 — Chapter 5 — Conditions for Transmission by Post
 * ─────────────────────────────────────────────────────────────────────────────
 * Study-book pattern: opener → numbered teaching sections → vault →
 * worked cases → traps → recap → solved practice.
 *
 * Sources
 *  • PO Guide Part I, Clauses 15–25 (checked against
 *    src/data/manuals/po-guide-part-1.json).
 *  • Post Office Regulations, 2024 (S.O. 5440(E), 16.12.2024):
 *    regulations 16, 22, 23, 24, 25(1)(h) and (n), 28.
 * The full prohibited list is taught in Ch 32; addressing in Ch 29.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Before an item can travel, it has to be fit to travel. It must be packed to survive the mail bag, sealed so it doesn't damage other mail, posted through the right channel, and stamped so the address and the stamps can both be read.",
  why: "These clauses produce easy marks: which items can go in a letter box, what must be insured, how early special articles must reach the counter, and where stamps and labels may go.",
  example: "A customer drops a franked letter and a gold chain in a plain envelope into the letter box. Both are wrong. Franked items may not be posted in letter boxes and are treated as unpaid (Regulation 22, Note 1). Gold can travel only as an insured item (Clause 17; Regulation 28).",
};

export const sections: ChapterSection[] = [
  /* ───────────────────────────── 5.1 ───────────────────────────── */
  {
    heading: "1. Packing",
    source: "PO Guide Part I, Clause 15",
    blocks: [
      {
        kind: "quote",
        label: "Clause 15(1) — Why packing matters",
        text: "Every letter, packet or parcel has to be stamped with the date stamps of at least two post offices and is liable to a great deal of pressure and friction in the mail bags during transit.",
        decode: "Every item is date-stamped at least twice (posting and delivery) and squeezed in bags along the way. Anything that can be crushed needs a strong cover. The Post Office takes no special precautions for fragile articles.",
        source: "PO Guide Part I, Clause 15(1)",
      },
      {
        kind: "list",
        title: "Packing rules (Clause 15)",
        items: [
          "Articles likely to suffer from stamping or pressure go in strong covers.",
          "Wax-cloth is used as an inside cover, or strong paper is fastened over it to take the date-stamps and postage stamps.",
          "Special packing rules for each class (letters, packets, parcels) are absolute; breaking them carries the penalty given for that class.",
          "No item may be closed so that it has sharp edges that could injure staff, damage other mail or hinder handling.",
        ],
      },
      {
        kind: "callout",
        tone: "exam",
        title: "'At least two post offices'",
        text: "The Guide's reason for strong packing: every article is stamped with the date stamps of at least two post offices. A favourite fill-in-the-blank.",
      },
    ],
  },

  /* ───────────────────────────── 5.2 ───────────────────────────── */
  {
    heading: "2. Sealing",
    source: "PO Guide Part I, Clause 16",
    blocks: [
      {
        kind: "para",
        text: "The public are advised not to use sealing wax outside unregistered letters and packets unless the seal is needed to protect the article. If wax is used, tissue or thin paper is laid on it before the seal is pressed, so that the wax does not stick to other mail. The Guide says this matters most for articles to foreign countries, which pass for days through very hot climates (Clause 16).",
      },
    ],
  },

  /* ───────────────────────────── 5.3 ───────────────────────────── */
  {
    heading: "3. Coins, jewellery and other valuables",
    source: "PO Guide Part I, Clause 17 · Regulations, 2024, regulations 25(1)(n), 28",
    blocks: [
      { kind: "diagram", diagramId: "ch05-valuables" },
      {
        kind: "quote",
        label: "Clause 17 — Posting of coins etc.",
        text: "Coin, bullion, precious stones, jewellery, articles of gold or silver and currency or Bank Notes, can be sent by the Inland Post, only insured.",
        decode: "Valuables go insured or not at all. Sending them in unregistered letters or parcels risks the sender's property and tempts everyone who handles the article.",
        source: "PO Guide Part I, Clause 17",
      },
      {
        kind: "table",
        title: "What the Explanation to Clause 17 includes and excludes",
        columns: ["Expression", "Includes", "Does not include"],
        rows: [
          ["Articles of gold or silver", "Articles made wholly or partly of gold or silver", "Coins; electro-plated or other plated goods"],
          ["Coin", "Coins in circulation", "Cut counterfeit coins sent for the Currency Departments and Mints"],
          ["Currency notes", "Notes in circulation", "Defaced notes (signature cut off after cancellation) sent for the Currency Department"],
          ["Jewellery", "Watches whose cases are wholly or mainly gold, silver or platinum", "—"],
        ],
        source: "PO Guide Part I, Clause 17, Explanation",
      },
      {
        kind: "concept",
        title: "The rule today",
        lead: "Regulations 25(1)(n) and 28",
        body: [
          "Coins, banknotes and other valuables may not be posted except through a special process, in line with RBI guidelines and FEMA rules; currency notes, coins and bank notes must always be sent as insured items (regulation 25(1)(n)).",
          "Precious metals, precious stones, jewellery, coins, bank notes, currency notes, bearer securities and travellers' cheques may in no case go in an uninsured letter-post item (regulation 28(1)).",
        ],
        source: "Post Office Regulations, 2024",
        origin: "current",
      },
    ],
  },

  /* ───────────────────────────── 5.4 ───────────────────────────── */
  {
    heading: "4. Where items are posted",
    source: "PO Guide Part I, Clauses 18–20 · Regulations, 2024, regulations 22–23",
    blocks: [
      { kind: "diagram", diagramId: "ch05-posting-modes" },
      {
        kind: "figure",
        src: "/academy/images/india-post-letter-box.webp",
        alt: "Red India Post pillar letter box with clearance timings, beside a smaller green local letter box",
        caption: "A red India Post letter box with its clearance timings painted on the front, and a green box for local letters beside it. Only fully prepaid, non-accountable letter mail goes in.",
        credit: "Photo: Niraj Hitesh Chauhan · CC BY-SA 4.0 · via Wikimedia Commons",
        creditUrl: "https://commons.wikimedia.org/wiki/File:India_Post_Letter_Box.jpg",
      },
      {
        kind: "concept",
        title: "Letter boxes",
        lead: "Fully prepaid, non-accountable letter mail only",
        body: [
          "Letters, letter cards, aerogrammes, postcards, airmail postcards, Book Post, small packets, printed papers and literature for the blind may be posted in letter boxes if the postage is fully prepaid (regulation 22(a)).",
          "Registered newspapers, Periodical Post and franked items may not be posted in letter boxes; if they are, they are treated as unpaid (Note 1). Accountable items may not be posted in letter boxes at all (Note 2).",
          "Large items that do not fit a letter box may be handed in at the window, but they do not become accountable items (Note 3).",
        ],
        source: "Regulations, 2024, regulation 22(a)",
        origin: "current",
      },
      {
        kind: "compare",
        title: "Letter boxes in the Guide and today",
        book: "Letter boxes at post offices, mail offices, public places, mobile post offices and steamers take letters, postcards, inland letter cards and packets, fully prepaid with any late fee. Machine-franked articles should not be posted in them (Clause 18). Boxes marked 'For letters only' take letters and postcards only; special Air Mail and QMS boxes take only those articles, and other articles posted in them are liable to detention (Clause 19).",
        today: "Five posting modes: letter boxes, the post office counter, franchisee outlets, self-booking kiosks at post offices designated by the Regional Head, and authorised web or mobile applications (regulation 22). A receipt is given for every accountable item (regulation 23).",
        examAnswer: "Machine-franked articles never go in a letter box, under both the Guide and the Regulations.",
        source: "Clauses 18–19 · Regulation 22",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Bulk and oversized letters (Clause 20)",
        text: "Large official or other letters that cannot fit a letter box may be received by hand at the window of the van or post office, and so may letters or packets posted in bulk, if postage and any late fee are fully prepaid.",
      },
      {
        kind: "definition",
        term: "Ownership of an item",
        text: "A domestic item remains the property of the sender until it is delivered to the rightful addressee, except when it is seized under law.",
        source: "Regulations, 2024, regulation 24(1)",
      },
    ],
  },

  /* ───────────────────────────── 5.5 ───────────────────────────── */
  {
    heading: "5. Articles requiring special treatment",
    source: "PO Guide Part I, Clauses 21–22",
    blocks: [
      {
        kind: "steps",
        title: "Registered, insured, value-payable and certificate-of-posting articles (Clause 21)",
        items: [
          { title: "Half an hour", text: "Present them at the post office at least half an hour before the closing time of the mail they are meant to catch." },
          { title: "Mark the cover", text: "Write 'Registered', 'Insured for Rs ___' or 'Value-payable for Rs ___' at the top of the address side." },
          { title: "High-value air mail stamps", text: "Air mail articles with high-value adhesive stamps may be presented at the counter so the stamps are defaced in the sender's presence before onward transmission." },
        ],
        source: "PO Guide Part I, Clause 21",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Post early (Clause 22)",
        text: "Posting just before dispatch causes congestion in post offices and RMS offices and risks delay. The public are advised to post as soon as mail is ready and as early in the day as possible.",
      },
    ],
  },

  /* ───────────────────────────── 5.6 ───────────────────────────── */
  {
    heading: "6. Stamps, labels and markings on the address side",
    source: "PO Guide Part I, Clauses 23–25 · Regulations, 2024, regulations 16, 25(1)(h)",
    blocks: [
      { kind: "diagram", diagramId: "ch05-address-side" },
      {
        kind: "list",
        items: [
          "Stamps must stick to the article itself, not to its contents or a separate tied label, in the right-hand top corner of the address side (Clause 23; regulation 16).",
          "Labels, charity stamps, seals or marks that could be mistaken for postage stamps or franking impressions must not be put on the address side, nor anything that makes the address hard to read (Clause 24).",
          "Today such an item is prohibited outright: anything on the address side likely to be mistaken for postage stamps, too close to them, or blocking quick reading of the address (regulation 25(1)(h)).",
          "Use the fewest stamps possible, in higher denominations. Many low-value stamps crowd out the address, add work and waste stamp paper (Clause 25).",
        ],
      },
    ],
  },

  /* ───────────────────────── Vault ───────────────────────── */
  {
    heading: "7. Memorize — quick-recall vault",
    source: "PO Guide Part I, Clauses 15–25 · Regulations, 2024",
    blocks: [
      {
        kind: "table",
        title: "Key points",
        columns: ["Point", "Answer", "Source"],
        rows: [
          ["Date stamps on every article", "At least two post offices", "Clause 15(1)"],
          ["Fragile articles", "No special precautions by the Post Office", "Clause 15(1)"],
          ["Wax-cloth", "Inside cover, or strong paper outside it", "Clause 15(1)"],
          ["Sealing wax on unregistered mail", "Avoid; if used, tissue paper over the wax", "Clause 16"],
          ["Valuables", "Only insured", "Clause 17 · Reg 28"],
          ["Franked items in a letter box", "Treated as unpaid", "Clause 18 · Reg 22 Note 1"],
          ["Accountable items", "Counter only, against a receipt", "Reg 22(b), 23"],
          ["Special articles before mail closes", "At least half an hour", "Clause 21(1)"],
          ["Stamp position", "Right-hand top corner, address side", "Clause 23 · Reg 16"],
          ["Self-booking kiosks designated by", "Regional Head", "Reg 22(d)"],
        ],
      },
    ],
  },

  /* ───────────────────────── Cases ───────────────────────── */
  {
    heading: "8. Worked counter cases",
    source: "Applied from Clauses 15–25 and Regulations, 2024",
    blocks: [
      {
        kind: "steps",
        title: "Case 1 · A periodical is dropped in a letter box with stamps",
        items: [
          { title: "Rule", text: "Periodical Post items may not be posted in letter boxes (regulation 22(a), Note 1)." },
          { title: "Result", text: "Treated as unpaid and dealt with under regulation 71." },
        ],
      },
      {
        kind: "steps",
        title: "Case 2 · A gold-plated pen sent in an ordinary parcel",
        items: [
          { title: "Explanation", text: "Plated goods are not 'articles of gold or silver' under Clause 17." },
          { title: "Result", text: "It need not be insured under Clause 17." },
        ],
      },
      {
        kind: "steps",
        title: "Case 3 · A charity sticker pasted beside the stamp on the address side",
        items: [
          { title: "Rule", text: "Labels likely to be mistaken for stamps must not be on the address side (Clause 24; regulation 25(1)(h))." },
          { title: "Advice", text: "Move it to the back of the cover." },
        ],
      },
    ],
  },

  /* ───────────────────────── Traps ───────────────────────── */
  {
    heading: "9. Exam traps & common mistakes",
    source: "PO Guide Part I, Clauses 15–25",
    blocks: [
      {
        kind: "list",
        ordered: true,
        items: [
          "Watches count as jewellery only when the case is wholly or mainly gold, silver or platinum.",
          "Plated goods and coins are excluded from 'articles of gold or silver'; coins are covered separately as 'coin'.",
          "Half an hour before mail closing is for registered, insured, V.P. and certificate-of-posting articles, not ordinary mail.",
          "A large item handed in at the window is still not an accountable item.",
          "Special Air Mail and QMS boxes: other articles posted in them are liable to detention, not refused or destroyed.",
        ],
      },
    ],
  },

  /* ───────────────────────── Recap ───────────────────────── */
  {
    heading: "10. Chapter recap",
    source: "PO Guide Part I · Regulations, 2024",
    blocks: [
      {
        kind: "list",
        items: [
          "Strong covers, no sharp edges; class-specific packing rules are absolute.",
          "Avoid sealing wax on unregistered mail; cover it with tissue if used.",
          "Valuables travel only insured.",
          "Letter boxes take prepaid, non-accountable letter mail; never franked items, periodicals or registered newspapers.",
          "Five posting modes: letter box, counter, franchisee outlet, kiosk, web or mobile app.",
          "Special articles reach the counter half an hour before mail closes.",
          "Stamps go in the right top corner; nothing that looks like a stamp goes on the address side.",
        ],
      },
    ],
  },

  /* ───────────────────────── Practice ───────────────────────── */
  {
    heading: "11. Practice set with solutions",
    source: "PO Guide Part I, Clauses 15–25 · Regulations, 2024",
    blocks: [
      { kind: "qa", question: "Every postal article is stamped with the date stamps of at least: (a) one (b) two (c) three (d) four post offices", answer: "(b) Two post offices.", source: "Clause 15(1)" },
      { kind: "qa", question: "Currency notes can be sent by inland post only as: (a) Registered (b) Speed Post (c) Insured (d) V.P.", answer: "(c) Insured.", source: "Clause 17 · Regulation 25(1)(n)" },
      { kind: "qa", question: "Which of these is NOT an 'article of gold or silver' under Clause 17? (a) Silver tumbler (b) Gold ring (c) Electro-plated spoon (d) Partly gold bangle", answer: "(c) Plated goods are excluded.", source: "Clause 17, Explanation" },
      { kind: "qa", question: "Which item may be posted in a letter box? (a) Speed Post (b) Periodical Post (c) Book Post, fully prepaid (d) Franked letter", answer: "(c) Book Post with full prepayment.", source: "Regulation 22(a)" },
      { kind: "qa", question: "Registered and insured articles must reach the counter before mail closing by at least: (a) 15 minutes (b) half an hour (c) one hour (d) two hours", answer: "(b) Half an hour.", source: "Clause 21(1)" },
      { kind: "qa", question: "Who designates post offices for self-booking kiosks? (a) Circle Head (b) Regional Head (c) Divisional Head (d) Postmaster", answer: "(b) The Regional Head.", source: "Regulation 22(d), Note" },
      { kind: "qa", question: "Until delivery, a domestic item is the property of: (a) The Post Office (b) The addressee (c) The sender (d) The Government", answer: "(c) The sender, unless seized under law.", source: "Regulation 24(1)" },
      { kind: "qa", question: "Why should the minimum number of stamps be used? (a) Stamps are costly (b) Many stamps leave less room for the address and add work (c) It is a legal offence (d) To avoid weight", answer: "(b) They crowd the address, add work and waste stamp paper.", source: "Clause 25" },
    ],
  },
];
