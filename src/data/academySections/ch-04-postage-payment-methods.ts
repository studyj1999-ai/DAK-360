/**
 * DAK 360 — Chapter 4 — Postage & Payment Methods
 * ─────────────────────────────────────────────────────────────────────────────
 * Study-book pattern: opener → numbered teaching sections → quick-recall
 * vault → worked counter cases → exam traps → recap → solved practice.
 *
 * Sources
 *  • PO Guide Part I, Clauses 9–14 (checked against
 *    src/data/manuals/po-guide-part-1.json).
 *  • Post Office Rules, 2024 (G.S.R. 767(E), 16.12.2024), rule 9.
 *  • Post Office Regulations, 2024 (S.O. 5440(E), 16.12.2024),
 *    regulations 5–10, 13–17 and 176.
 *  • Bharatiya Nyaya Sanhita, 2023, section 186 (replaces IPC s. 263-A
 *    from 1 July 2024).
 *  • Current postage: Schedule I, Post Office Regulations, 2024.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Postage is the price of a mail service, and the Post Office wants it paid before the item moves. The ways to pay are written into law: cash, digital payment, postage stamps, franking-machine impressions, and any other mode the Regulations allow.",
  why: "Questions on this topic test the details: where a stamp goes, which stamps are not valid, who licenses a franking machine, what happens to franked mail dropped in a letter box, and which law punishes fictitious stamps.",
  example: "A company franks 300 letters on Monday evening and drops them in the letter box outside the post office. Under the Guide, franked articles posted in a letter box are treated as unpaid (Clause 11(8)). Today franked mail must be presented at the designated post office, on the same day or the next working day (Regulation 176).",
};

export const sections: ChapterSection[] = [
  /* ───────────────────────────── 4.1 ───────────────────────────── */
  {
    heading: "1. Why postage is prepaid",
    source: "PO Guide Part I, Clause 9 · Regulations, 2024, regulations 5–6",
    blocks: [
      {
        kind: "quote",
        label: "Clause 9 — Desirability of prepayment",
        text: "Unpaid articles or articles on which the postage is not fully prepaid are not afforded any greater security in transmission over other unregistered mail. On the other hand, such articles are liable to detention for the purpose of taxing the postage due on them.",
        decode: "Not paying gives no advantage. An unpaid article is held back so the postage due can be worked out, and it misses the special deliveries meant for unregistered mail; it waits for the general delivery.",
        source: "PO Guide Part I, Clause 9",
      },
      {
        kind: "para",
        text: "The Regulations make the same point as a rule. Prepayment of postage and other sums is mandatory unless the Regulations say otherwise (regulation 5(2)), and unpaid or insufficiently paid items may be kept on hold to charge the postage due (regulation 6(2)).",
      },
    ],
  },

  /* ───────────────────────────── 4.2 ───────────────────────────── */
  {
    heading: "2. Modes of payment",
    source: "Post Office Rules, 2024, rule 9 · PO Guide Part I, Clause 10(iii)",
    blocks: [
      { kind: "diagram", diagramId: "ch04-pay-modes" },
      {
        kind: "para",
        text: "Rule 9 lists five modes: (a) cash, (b) digital payment, (c) postage stamp, (d) franking-machine impressions, and (e) any other mode the Regulations specify. The Guide names stamps and stationery as the normal mode, with franking (Clause 11) and cash in certain cases (Clause 12) as the alternatives (Clause 10(iii)).",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Point-of-sale receipt",
        text: "A counter booking paid in cash or digitally is evidenced by a point-of-sale receipt. Regulation 7 treats it the same way as a stamp or frank: it must not carry any word, figure or design added by anyone other than the Director General.",
      },
    ],
  },

  /* ───────────────────────────── 4.3 ───────────────────────────── */
  {
    heading: "3. Postage stamps and postal stationery",
    source: "PO Guide Part I, Clause 10 · Regulations, 2024, regulations 6, 13–17",
    blocks: [
      {
        kind: "concept",
        title: "Stamps and embossed stationery",
        lead: "The stamp is the receipt for postage, so where and how it is fixed matters",
        body: [
          "Postage stamps are issued under the authority of the Government of India. Envelopes, letter cards and postcards are also issued with the stamp embossed on them. If the postage needed is more than the embossed value, the difference is made up with additional stamps (Clause 10(i); regulation 6(1)).",
          "Stamps must stick to the item itself, not to its contents or to a separate label tied to it, and go in the right-hand top corner of the address side. The same rule applies to franking (regulation 16).",
          "Postage stamps, postcards, letter cards and aerogrammes are sold at the value they bear (regulation 17(1)). Nobody may sell or distribute postage stamps, including on an online platform, without the Director General's permission (regulation 8(2)).",
        ],
        points: ["Right-hand top corner, address side", "Stuck to the item, not to a tied label", "Sold at face value"],
        source: "Regulations, 2024, regulations 6, 8, 16, 17",
        origin: "current",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Revenue stamps are not postage",
        text: "Post offices also sell revenue stamps issued by the Central Government. They cannot be used to pay postage (Clause 10, Note).",
      },
      { kind: "diagram", diagramId: "ch04-stamp-types" },
      {
        kind: "figure",
        src: "/academy/images/stamp-2010-stamps-on-stamps.webp",
        alt: "India Post 2010 commemorative stamps showing earlier Indian stamps",
        caption: "Commemorative stamps: a 2010 India Post issue that reproduces earlier Indian stamps.",
        credit: "Image: India Post, Government of India · GODL-India · via Wikimedia Commons",
        creditUrl: "https://commons.wikimedia.org/wiki/File:Stamp_of_India_-_2010_-_Colnect_218765_-_Stamps_On_Stamps.jpeg",
      },
      {
        kind: "list",
        title: "Rules on issuing stamps (regulations 14–15)",
        items: [
          "Any citizen of India may propose a commemorative stamp.",
          "No postage stamp is issued on a living personality.",
          "Design and denomination are approved by the Central Government.",
          "The Philatelic Advisory Committee advises on commemorative and special stamps; the Union Minister of Communications is its ex officio Chairperson.",
        ],
      },
    ],
  },

  /* ───────────────────────────── 4.4 ───────────────────────────── */
  {
    heading: "4. Spoilt, defaced and fictitious stamps",
    source: "PO Guide Part I, Clauses 13–14 · Regulations, 2024, regulations 7, 9, 10",
    blocks: [
      { kind: "diagram", diagramId: "ch04-stamp-validity" },
      {
        kind: "callout",
        tone: "exam",
        title: "Perforated initials are allowed",
        text: "Firms may perforate stamps with initials or identifying marks in minute holes. The Guide adds: as long as the country of origin and value stay legible (Clause 13, Note). The proviso to regulation 7 keeps the same permission.",
      },
      {
        kind: "concept",
        title: "Fraud with stamps",
        lead: "Reuse and fakes are offences",
        body: [
          "Using a stamp that has already been used, fraudulently or with intent to cause loss to the Government, is punishable. If such a stamp is found on an item already posted, the item is not delivered and is dealt with under administrative instructions (regulation 9).",
          "Making or using forged, counterfeit or fictitious stamps is punishable (regulation 10). The offence for fictitious stamps is section 186 of the Bharatiya Nyaya Sanhita, 2023, which replaced section 263-A of the Indian Penal Code (the section the Guide cites in Clause 14).",
          "Stamps may be reproduced only to illustrate a philatelic publication or an article wholly about stamps. The Guide requires such reproductions in black; today the form is fixed by administrative instructions (regulation 10(2)).",
        ],
        source: "Regulations, 2024, regulations 9–10 · BNS, 2023, s. 186 · Clause 14",
        origin: "current",
      },
      {
        kind: "callout",
        tone: "caution",
        title: "Registration envelopes",
        text: "The special registration envelopes sold by the Post Office cannot be used for unregistered articles (Clause 13(1)).",
      },
    ],
  },

  /* ───────────────────────────── 4.5 ───────────────────────────── */
  {
    heading: "5. Franking machines",
    source: "PO Guide Part I, Clause 11 · Regulations, 2024, regulation 176",
    blocks: [
      {
        kind: "definition",
        term: "Franking machine (today)",
        text: "A machine authorised by the Director General that pays postage on an item through a unique frank impression and is managed from a remote location through a server, where credits or postage value are uploaded. Also called a remotely managed franking machine (RMFM).",
        source: "Regulations, 2024, regulation 176(1), Explanation",
      },
      { kind: "diagram", diagramId: "ch04-franking-compare" },
      {
        kind: "figure",
        src: "/academy/images/franking-meter-india.webp",
        alt: "Indian franking machine impression showing Bharat India Postage Rs 25.00, PIN 400004, date and a 2D barcode",
        caption: "A real franking impression: machine details, PIN code, date, the postage value beside the Ashoka emblem, and a 2D barcode, printed in place of stamps.",
        credit: "Photo: Rsrikanth05 · CC BY-SA 3.0 · via Wikimedia Commons",
        creditUrl: "https://commons.wikimedia.org/wiki/File:Indian-Postage-Meter-2011.JPG",
      },
      {
        kind: "steps",
        title: "Franking under the Guide (Clause 11)",
        items: [
          { title: "Licence", text: "Issued by the Head of the Postal Division; one licence for each machine. Using a machine without a valid licence is prohibited (11(4))." },
          { title: "Impression", text: "Value Die and Licence Die. Bright red, clear, not overlapping, at the right top corner. Several value-die impressions are allowed, but only one licence die on each article. Franking is allowed up to any amount (11(2), 11(7))." },
          { title: "Posting", text: "At not more than two offices named in the licence, handed in at the counter, in bundles by frank value, with the Window Delivery Ticket (11(5))." },
          { title: "Same day", text: "Tendered on the date of the frank. Articles with a previous or later date, or posted in letter boxes, are treated as unpaid; those tendered at any other office are not accepted (11(10)(xi))." },
          { title: "Daily Docket", text: "Delivered with the last dispatch of the day, one for each machine (11(6))." },
        ],
        source: "PO Guide Part I, Clause 11",
      },
      {
        kind: "concept",
        title: "Remotely managed franking machines today",
        lead: "Regulation 176",
        body: [
          "Only vendors and models authorised by the Director General may be used. Any person, organisation or authority may take a licence.",
          "The licensing authority is the Divisional Head or an independent Gazetted Postmaster, who may issue, renew, suspend or cancel the licence. Refusal or cancellation needs a hearing and written reasons.",
          "Franked mail is presented only at the designated post office named in the licence: on the same date, or on the next working day in special circumstances, with a statement of mailing.",
        ],
        points: ["Licence: Divisional Head or independent Gazetted Postmaster", "One designated post office", "Same day, or next working day"],
        source: "Regulations, 2024, regulation 176",
        origin: "current",
      },
    ],
  },

  /* ───────────────────────────── 4.6 ───────────────────────────── */
  {
    heading: "6. Prepayment of postage in cash",
    source: "PO Guide Part I, Clause 12 · Post Office Rules, 2024, rule 9",
    blocks: [
      {
        kind: "table",
        title: "Cash prepayment under the Guide (Clause 12)",
        columns: ["Facility", "Minimum at a time", "Authorised by"],
        rows: [
          ["Unregistered packets", "500 in big cities · 250 in small towns", "Head of the Circle"],
          ["Ordinary registered letter mail (Bombay, Calcutta, Madras, Nagpur, Delhi), using special registered journals", "50 articles of the same type and weight", "Head of the Circle"],
          ["Letters, inland letter cards, post cards and unregistered parcels at selected Gazetted and HSG offices", "500 articles", "—"],
          ["Registered newspapers", "See Clause 143", "—"],
        ],
        source: "PO Guide Part I, Clause 12",
      },
      {
        kind: "para",
        text: "The Guide allows cash prepayment for no other class (Clause 12(3)). Today cash and digital payment are general modes under rule 9. Bulk customers can also use Book Now Pay Later (BNPL), which regulation 7 expressly allows without stamps or franks.",
      },
    ],
  },

  /* ───────────────────────────── 4.7 ───────────────────────────── */
  {
    heading: "7. Current inland postage",
    source: "Post Office Regulations, 2024, Schedule I",
    blocks: [
      {
        kind: "table",
        title: "Postage on letter-mail items",
        columns: ["Item", "Postage"],
        rows: [
          ["Letter", "₹5 for the first 20 g; ₹5 for every further 20 g or part"],
          ["Letter card", "₹2.50"],
          ["Postcard", "50 paise"],
          ["Book Post", "₹4 for the first 50 g; ₹3 for every further 50 g or part"],
          ["Literature for the Blind", "Free"],
        ],
        source: "Post Office Regulations, 2024, Schedule I, Table I",
      },
    ],
  },

  /* ───────────────────────── Vault ───────────────────────── */
  {
    heading: "8. Memorize — quick-recall vault",
    source: "PO Guide Part I, Clauses 9–14 · Rules and Regulations, 2024",
    blocks: [
      {
        kind: "table",
        title: "Key points",
        columns: ["Point", "Answer", "Source"],
        rows: [
          ["Modes of payment", "Cash, digital, stamp, franking, any other specified mode", "Rule 9"],
          ["Prepayment", "Mandatory unless the Regulations say otherwise", "Reg 5(2)"],
          ["Stamp position", "Right-hand top corner, address side", "Reg 16"],
          ["Revenue stamps", "Not valid for postage", "Clause 10, Note"],
          ["Perforated initials", "Allowed", "Clause 13, Note · Reg 7"],
          ["Fictitious stamps", "BNS 2023, s. 186 (was IPC s. 263-A)", "Clause 14 · Reg 10"],
          ["Stamp on a living person", "Not issued", "Reg 14(5)"],
          ["Franking licence (Guide)", "Head of the Postal Division", "Clause 11(4)"],
          ["Franking licence (today)", "Divisional Head or independent Gazetted Postmaster", "Reg 176(4)"],
          ["Frank colour (Guide)", "Bright red", "Clause 11(7)"],
          ["Licence dies per article", "Only one", "Clause 11(7)"],
          ["Offices of posting (Guide)", "Not more than two", "Clause 11(5)"],
          ["Franked mail in a letter box", "Treated as unpaid", "Clause 11(8)"],
          ["Cash prepayment (Guide)", "500 packets big cities · 250 small towns", "Clause 12(1)"],
        ],
      },
    ],
  },

  /* ───────────────────────── Cases ───────────────────────── */
  {
    heading: "9. Worked counter cases",
    source: "Applied from Clauses 9–14 and Regulations, 2024",
    blocks: [
      {
        kind: "steps",
        title: "Case 1 · A ₹5 stamp cut from a stamped envelope is pasted on a letter",
        items: [
          { title: "Rule", text: "Stamps cut or separated from embossed envelopes, postcards or wrappers are not recognised (Clause 13(1); regulation 7(d))." },
          { title: "Result", text: "The letter is treated as unpaid and held to charge the postage due." },
        ],
      },
      {
        kind: "steps",
        title: "Case 2 · A customer wants to pay postage with revenue stamps",
        items: [
          { title: "Rule", text: "Revenue stamps cannot pay postage (Clause 10, Note)." },
          { title: "Advice", text: "Pay with postage stamps, in cash or digitally at the counter." },
        ],
      },
      {
        kind: "steps",
        title: "Case 3 · Franked mail of Friday is brought on Saturday",
        items: [
          { title: "Today", text: "Allowed only in special circumstances, as the next working day, with the statement of mailing (regulation 176(8))." },
          { title: "Guide", text: "A frank of the preceding date is accepted only if it also bears the licence-die impression of the date of presentation (Clause 11(10)(xi))." },
        ],
      },
    ],
  },

  /* ───────────────────────── Traps ───────────────────────── */
  {
    heading: "10. Exam traps & common mistakes",
    source: "PO Guide Part I, Clauses 9–14",
    blocks: [
      {
        kind: "list",
        ordered: true,
        items: [
          "Unpaid articles get no extra security; they are detained to charge postage.",
          "Perforating stamps with initials is NOT prohibited.",
          "Revenue stamps are sold at post offices but do not pay postage.",
          "Several value-die impressions are allowed on one article; only one licence die.",
          "Franked mail in a letter box is unpaid; franked mail at an office not named in the licence is not accepted. Different results.",
          "Fictitious stamps: the section is now BNS s. 186, not IPC s. 263-A.",
          "Commemorative stamps can pay postage as well as be collected.",
        ],
      },
    ],
  },

  /* ───────────────────────── Recap ───────────────────────── */
  {
    heading: "11. Chapter recap",
    source: "PO Guide Part I · Rules and Regulations, 2024",
    blocks: [
      {
        kind: "list",
        items: [
          "Prepayment is mandatory; unpaid items are held to charge postage.",
          "Five modes: cash, digital, stamp, franking, and others specified.",
          "Stamps go in the right-hand top corner of the address side, on the item itself.",
          "Cut-out, defaced or unauthorised-overprinted stamps are invalid; perforated initials are fine.",
          "Five stamp types: definitive, commemorative, special, joint issue, My Stamp.",
          "Franking today means remotely managed machines, licensed by the Divisional Head or an independent Gazetted Postmaster.",
        ],
      },
    ],
  },

  /* ───────────────────────── Practice ───────────────────────── */
  {
    heading: "12. Practice set with solutions",
    source: "PO Guide Part I, Clauses 9–14 · Rules and Regulations, 2024",
    blocks: [
      { kind: "qa", question: "Which is NOT a mode of payment of postage under rule 9 of the Post Office Rules, 2024? (a) Cash (b) Digital payment (c) Revenue stamp (d) Franking impression", answer: "(c) Revenue stamps cannot pay postage.", source: "Rule 9 · Clause 10, Note" },
      { kind: "qa", question: "Where must postage stamps be affixed? (a) Back of the cover (b) Left top corner (c) Right-hand top corner of the address side (d) Anywhere on the front", answer: "(c) Right-hand top corner of the address side, on the item itself.", source: "Regulation 16" },
      { kind: "qa", question: "A franked article posted in a letter box is: (a) Returned to sender (b) Treated as unpaid (c) Delivered normally (d) Destroyed", answer: "(b) Treated as unpaid.", source: "Clause 11(8)" },
      { kind: "qa", question: "Under the Guide, a valid frank consists of: (a) Value die only (b) Licence die only (c) Value die and licence die (d) Date stamp only", answer: "(c) Value die and licence die.", source: "Clause 11(2)" },
      { kind: "qa", question: "Who is the licensing authority for a remotely managed franking machine today? (a) Circle Head (b) Divisional Head or independent Gazetted Postmaster (c) Director General (d) Sub Postmaster", answer: "(b) Divisional Head or independent Gazetted Postmaster.", source: "Regulation 176(4)" },
      { kind: "qa", question: "Perforation of postage stamps with initials is: (a) Prohibited (b) Allowed if country and value stay legible (c) Allowed only for Government offices (d) Allowed with a fee", answer: "(b) Allowed, provided the country of origin and value remain legible.", source: "Clause 13, Note" },
      { kind: "qa", question: "Manufacture of fictitious postage stamps is an offence under: (a) BNS s. 186 (b) BNS s. 318 (c) Post Office Act s. 10 (d) IT Act s. 66", answer: "(a) Section 186 of the Bharatiya Nyaya Sanhita, 2023 (formerly IPC s. 263-A).", source: "Clause 14 · BNS, 2023" },
      { kind: "qa", question: "A postage stamp cannot be issued on: (a) A festival (b) An institution (c) A living personality (d) Flora and fauna", answer: "(c) A living personality.", source: "Regulation 14(5)" },
      { kind: "qa", question: "Stamps issued for day-to-day postage needs and reprinted as required are: (a) Commemorative (b) Definitive (c) Special (d) My Stamp", answer: "(b) Definitive stamps.", source: "Regulation 13(a)" },
      { kind: "qa", question: "Under the Guide, cash prepayment for unregistered packets in big cities needs a minimum of: (a) 100 (b) 250 (c) 500 (d) 1,000", answer: "(c) 500 packets at a time (250 in small towns).", source: "Clause 12(1)" },
    ],
  },
];
