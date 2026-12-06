/**
 * DAK 360 — Chapter 9 — Parcel Post (Inland)
 * ─────────────────────────────────────────────────────────────────────────────
 * Sources
 *  • PO Guide Part I, Clauses 145–154 (contents, weight, size, packing,
 *    special articles), with 41, 71 and 172 cross-referred.
 *  • Post Office Regulations, 2024: regulations 96 and 100.
 * Current India Post Parcel tariff is taught once in Ch 38; it is not
 * repeated here.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "A parcel carries goods. The Guide sets limits on what may go inside, how heavy and how big it may be, and how it must be packed. Special articles such as liquids, viscera and perfumes have their own packing rules.",
  why: "Asked often: the one letter allowed inside a parcel, the 4/10/20 kg weight limits and 1 m / 1.8 m size limits in the Guide, today's 35 kg and 1.5 m / 3 m limits, and the double receptacle for liquids.",
  example: "A mother sends sweets and a short note to her son. The note is fine: one letter addressed to the parcel's addressee is allowed. A second letter for his roommate would be charged double letter postage on delivery.",
};

export const sections: ChapterSection[] = [
  /* ───────────────────────────── 9.1 ───────────────────────────── */
  {
    heading: "1. What a parcel may contain",
    source: "PO Guide Part I, Clause 145 · Regulations, 2024, regulation 96(2)",
    blocks: [
      {
        kind: "concept",
        title: "Anything that isn't prohibited, plus one letter",
        lead: "Clause 145",
        body: [
          "Anything may be sent in a parcel except prohibited articles (Section IV of the Guide, Chapter 32 here).",
          "A parcel may contain one written communication of the nature of a letter, addressed to the addressee of the parcel. No other written communication is allowed.",
          "If more is suspected, the parcel goes 'For open delivery'. It is opened before the addressee, and each extra communication is charged double the letter postage; postage already paid is not counted. If the addressee doesn't attend or refuses to pay, the parcel goes back to the sender, who is not charged.",
        ],
        source: "PO Guide Part I, Clause 145",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Today: letter or parcel?",
        text: "An item is an India Post Parcel if it weighs more than 500 g, or is at least 140 × 90 mm (100 mm in roll form, with length plus twice the diameter 170 mm). A non-letter item must be declared as 'merchandise' (regulation 96(2)).",
      },
    ],
  },

  /* ───────────────────────────── 9.2 ───────────────────────────── */
  {
    heading: "2. Weight and size",
    source: "PO Guide Part I, Clause 146 · Regulations, 2024, regulation 96(2)",
    blocks: [
      { kind: "diagram", diagramId: "ch09-limits" },
      {
        kind: "compare",
        title: "Limits",
        book: "Unregistered parcel: up to 4 kg. Registered parcel: up to 10 kg if posted at or addressed to a branch office, 20 kg otherwise. Length up to 1 m; length + girth up to 1.80 m. Nothing that can't be carried without serious inconvenience or risk (Clause 146).",
        today: "Every India Post Parcel is accountable. Gross weight up to 35 kg (or volumetric weight). Length up to 1.5 m; length + girth up to 3 m (regulation 96(1)–(2)).",
        examAnswer: "Guide: 4 / 10 / 20 kg and 1 m / 1.8 m. Today: 35 kg and 1.5 m / 3 m.",
        source: "Clause 146 · Regulation 96",
      },
    ],
  },

  /* ───────────────────────────── 9.3 ───────────────────────────── */
  {
    heading: "3. Packing",
    source: "PO Guide Part I, Clause 147 · Regulations, 2024, regulation 96(7)",
    blocks: [
      {
        kind: "figure",
        src: "/academy/images/parcel-packing-post-office.webp",
        alt: "A cloth-stitched parcel hanging outside a shop with 'Parcel Packing Here' written on it",
        caption: "Cloth-stitched parcel at a packing stall near a post office. Clause 147 asks for an outer covering of stout cardboard or cloth for parcels of cloth or woollens.",
        credit: "Photo: John Hill · CC BY-SA 4.0 · via Wikimedia Commons",
        creditUrl: "https://commons.wikimedia.org/wiki/File:Parcel_packing_-_Dharamsala_2010.jpg",
      },
      {
        kind: "table",
        title: "Packing by contents (Clause 147)",
        columns: ["Contents", "Packing"],
        rows: [
          ["Any parcel", "Reasonably strong case, wrapper or cover; protects the contents, prevents tampering and doesn't damage other mail"],
          ["Cloth or woollens", "Strong wrapper with an outer cover of stout cardboard or cloth"],
          ["Gold, bullion, jewellery", "Metal container, or wooden or stout cardboard case"],
          ["Liquids or substances that liquefy", "Double receptacle: bottle inside a metal or strong wooden box, with sawdust or bran to absorb everything if it breaks"],
          ["Live bees", "Suitable cases that can't injure other mail or postal staff"],
        ],
        source: "PO Guide Part I, Clause 147",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Today",
        text: "Parcels are packed by the sender or by the post office as per administrative instructions. A parcel not packed to specification is not accepted for booking (regulation 96(7)).",
      },
    ],
  },

  /* ───────────────────────────── 9.4 ───────────────────────────── */
  {
    heading: "4. Special articles",
    source: "PO Guide Part I, Clauses 148–154",
    blocks: [
      {
        kind: "table",
        title: "Who may send them and how",
        columns: ["Article", "Key condition", "Clause"],
        rows: [
          ["Human and other viscera", "To Chemical Examiners; tightly stoppered glass jar in a wooden or tin box with cotton. Brains of rabid animals to authorised labs, by medical or veterinary senders", "148"],
          ["Plague cultures, anthrax spore vaccine", "Only by qualified medical officers or permitted persons, to a Government laboratory or permitted person; hermetically closed tin in a strong box", "149"],
          ["Tuberculosis sputum", "To a permitted lab; spill-proof containers in a sealed box with ¾–1 inch of cotton, inside a sealed, labelled cloth bag", "150"],
          ["Strong-smelling articles (asafoetida)", "Hermetically sealed tin or metal case", "151"],
          ["Celluloid and films", "Double receptacle; outer wooden box of planks at least 10 mm thick", "152"],
          ["Osmic acid", "Max 2 g in one glass capsule, in sand (≥ 4.3 cm) in a tin, in a wooden box; red label 'OSMIC ACID'", "153"],
          ["Perfumes", "Plugged, capsuled bottle in a cushioned box inside a wooden box; red label 'Perfumes – keep away from fire'", "154"],
        ],
        source: "PO Guide Part I, Clauses 148–154",
      },
    ],
  },

  /* ───────────────────────────── 9.5 ───────────────────────────── */
  {
    heading: "5. Booking, transmission and delivery today",
    source: "Regulations, 2024, regulations 96, 100 · PO Guide Part I, Clauses 41, 71, 172",
    blocks: [
      {
        kind: "steps",
        title: "An India Post Parcel at the counter",
        items: [
          { title: "Inscription", text: "Marked 'India Post Parcel', with any value-added services paid for (regulation 96(3))." },
          { title: "Prepaid", text: "Fully prepaid by any mode under Rule 9; approved franking impressions count (regulation 96(4))." },
          { title: "Declaration", text: "A declaration in the prescribed form goes with every inland parcel (regulation 96(9))." },
          { title: "Surface", text: "Carried by surface. Speed Post parcels go by air and get priority over India Post Parcels when on surface (regulations 96(5), 100)." },
          { title: "Add-ons", text: "Addressee-specific delivery, COD, insurance and proof of delivery (regulation 96(6))." },
        ],
      },
      {
        kind: "list",
        title: "Cross-references from other chapters",
        items: [
          "Delivery and detention of parcels: Chapter 6 (Clause 41).",
          "Redirection fee on parcels, half the prepaid rate: Chapter 7 (Clause 71).",
          "Insurance and COD: Chapter 8.",
          "Current India Post Parcel and Speed Post tariffs: Chapters 38–39.",
        ],
      },
    ],
  },

  /* ───────────────────────── Vault ───────────────────────── */
  {
    heading: "6. Memorize — quick-recall vault",
    source: "PO Guide Part I · Regulations, 2024",
    blocks: [
      {
        kind: "table",
        title: "Figures that are asked",
        columns: ["Point", "Answer", "Source"],
        rows: [
          ["Letters allowed inside", "One, to the parcel's addressee", "Clause 145"],
          ["Extra communication found", "Double letter postage each", "Clause 145(3)"],
          ["Unregistered parcel (Guide)", "4 kg", "Clause 146"],
          ["Registered parcel (Guide)", "10 kg via BO · 20 kg otherwise", "Clause 146"],
          ["Size (Guide)", "1 m · L + girth 1.80 m", "Clause 146"],
          ["India Post Parcel today", "35 kg · 1.5 m · L + girth 3 m", "Reg 96"],
          ["Parcel threshold today", "> 500 g", "Reg 96(2)"],
          ["Osmic acid", "≤ 2 g, one capsule", "Clause 153"],
        ],
      },
    ],
  },

  /* ───────────────────────── Traps ───────────────────────── */
  {
    heading: "7. Exam traps & common mistakes",
    source: "PO Guide Part I, Clauses 145–154",
    blocks: [
      {
        kind: "list",
        ordered: true,
        items: [
          "One letter is allowed in a parcel only if it is addressed to the parcel's own addressee.",
          "Postage already paid on the parcel is not set off against the double charge.",
          "The 10 kg limit applies to registered parcels posted at or addressed to a branch office; 20 kg is the general limit.",
          "Length + girth is 1.80 m in the Guide, not 1.5 m. Today's 1.5 m is length alone.",
          "Liquids need a double receptacle with absorbent material, not just a strong box.",
        ],
      },
    ],
  },

  /* ───────────────────────── Practice ───────────────────────── */
  {
    heading: "8. Practice set with solutions",
    source: "PO Guide Part I · Regulations, 2024",
    blocks: [
      { kind: "qa", question: "How many written communications may a parcel contain? (a) None (b) One, to the addressee of the parcel (c) Two (d) Any number if prepaid", answer: "(b) One, addressed to the addressee of the parcel.", source: "Clause 145(1)" },
      { kind: "qa", question: "Under the Guide, a registered parcel addressed to a branch post office may weigh up to: (a) 4 kg (b) 10 kg (c) 20 kg (d) 35 kg", answer: "(b) 10 kg.", source: "Clause 146(1)" },
      { kind: "qa", question: "The maximum gross weight of an India Post Parcel today is: (a) 20 kg (b) 30 kg (c) 35 kg (d) 50 kg", answer: "(c) 35 kg.", source: "Regulation 96(2)(d)" },
      { kind: "qa", question: "Liquids sent by parcel must be packed in: (a) a plastic bag (b) a double receptacle with absorbent material (c) a sealed envelope (d) a cloth bag", answer: "(b) A double receptacle with sawdust, bran or other absorbent material.", source: "Clause 147(2)" },
      { kind: "qa", question: "Asafoetida must be sent in: (a) a cardboard box (b) a cloth bag (c) a hermetically sealed metal case (d) a glass jar", answer: "(c) A hermetically sealed case of tin or other metal.", source: "Clause 151" },
      { kind: "qa", question: "An India Post Parcel is ordinarily carried by: (a) air (b) surface (c) rail only (d) sea", answer: "(b) Surface.", source: "Regulation 96(5)" },
    ],
  },
];
