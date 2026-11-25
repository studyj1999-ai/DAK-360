/**
 * DAK 360 — Chapter 35 — Letter (Mail Products, Official Website)
 * ─────────────────────────────────────────────────────────────────────────────
 * A WEBSITE CHAPTER. Built from the legacy chapter entry alone — there is
 * no study pack, no enrichment and no visual pack behind this chapter, so
 * the official India Post Letter page is the single source. This file
 * carries that page in the page's own order: the definition, the weight
 * ceiling and the dimension tables first; then the envelope, window and
 * barcode conditions; then the infringement rule and the rates reference.
 *
 * Authoring rules obeyed (see ./PLAYBOOK.md):
 *   1. The website page's own order — definition first, then dimensions
 *      and conditions, then infringement and rates. No invented headings.
 *   2. Sub-headings are concept cards; dimension and condition sets are
 *      tables; quick figures are factgrids; the regulation text is quoted
 *      verbatim and decoded in plain English.
 *   3. No fact appears twice; the at-the-counter scene lives in the brief.
 *
 * Facts policy: every figure below is printed on the official Letter page
 * of indiapost.gov.in (retrieved 12 Nov 2026) as carried in the legacy
 * chapter entry. No invented numbers. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "The exam syllabus names the India Post website as the reference for Products and Services, and the Letter page is where that reference begins. This chapter carries the page as the website states it — the definition of a letter, the 500-gram ceiling, the maximum and minimum dimensions, and every envelope, window and barcode condition printed on it.",
  why: "The Letter page is the most quoted product page in the examination: its dimensions, tolerances and infringement rule are asked straight from the website's own tables, year after year.",
  example:
    "At the counter, a customer presents a machine-window envelope for a bulk billing run. The window label sits 12 mm from the left edge — the website requires a minimum of 15 mm — so the counter returns it: a letter infringing regulation 87 and sub-regulations (1) to (13) of regulation 88 of the Post Office Regulations, 2024 is chargeable with double the postage, and any postage already paid is counted when assessing the charge. Corrected to 15 mm, the same envelope books at the Table I rate of Schedule I of the Post Office Regulations, 2024.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — definition, weight and dimensions (the page's own opening)
  // ==========================================================================
  {
    heading: "Letter — Mail Products",
    source: "India Post website — Mail Products › Domestic Services › Letter",
    blocks: [
      {
        kind: "para",
        text: "The official Letter page opens the way every product page opens: it defines the product, then sets the physical limits the article must obey. This section walks that opening — what a letter is, the two standing conditions on every letter, and the maximum and minimum dimensions in roll form and in other forms.",
      },
      {
        kind: "definition",
        term: "Letter",
        text: "A communication in the nature of current and personal correspondence addressed to a person, transmitted by post with pre-payment of postage.",
        source: "India Post website — Mail Products › Domestic Services › Letter",
      },
      {
        kind: "concept",
        title: "Posted closed, never above 500 grams",
        lead: "The two standing conditions on every letter",
        body: [
          "Two conditions ride on every letter, whatever its shape. First, every letter shall be posted in a securely closed condition — the contents travel sealed, not open. Second, the weight of the letter shall not exceed 500 grams; anything heavier has left the letter family.",
          "The 500-gram ceiling is the single most quoted figure on the page. Pair it with the definition's own demand — pre-payment of postage — and a letter is prepaid, sealed and under half a kilogram, or it is not a letter at all.",
        ],
        points: [
          "Securely closed — every letter is posted sealed",
          "Weight ceiling — 500 grams",
          "Pre-payment of postage — part of the definition itself",
        ],
        source: "India Post website — Mail Products › Domestic Services › Letter",
        origin: "website",
      },
      {
        kind: "table",
        title: "Maximum and minimum dimensions — roll form and other forms",
        columns: ["Limit", "Roll form", "Other than roll form"],
        rows: [
          ["Maximum — single dimension", "800 mm", "600 mm"],
          [
            "Maximum — combined measure",
            "Sum of length and twice diameter: 1000 mm",
            "Sum of length, breadth and thickness: 900 mm",
          ],
          [
            "Minimum",
            "Single dimension 100 mm; sum of length and twice diameter 170 mm",
            "140 mm × 90 mm, with a tolerance of ±2 mm",
          ],
        ],
        source: "India Post website — Mail Products › Domestic Services › Letter",
        note: "Read the table across, not down: each form has its own maximum pair and its own minimum, and the ±2 mm tolerance belongs to the other-form minimum alone.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the envelope, window and barcode conditions
  // ==========================================================================
  {
    heading: "Envelope, window and barcode conditions",
    source: "India Post website — Mail Products › Domestic Services › Letter",
    blocks: [
      {
        kind: "para",
        text: "The page then turns from the letter to its clothing. Three condition sets follow one another — the envelope itself, the window an envelope may carry, and the barcode the mail stream reads. Each set is a small table of millimetres, and each is exam material exactly as printed.",
      },
      {
        kind: "table",
        title: "The envelope — conditions as the website states them",
        columns: ["Envelope condition", "Requirement"],
        rows: [
          [
            "Size",
            "Minimum 140 × 90 mm; maximum 458 × 324 mm, with a tolerance of ±2 mm",
          ],
          [
            "Flap",
            "Either at the top on the back of the longer side, or at the right or left",
          ],
          ["Paper thickness", "0.15 mm to 0.5 mm"],
          ["Substance", "Minimum 70 Grams per Square Meter"],
          ["Surface", "Levelled, with a uniform surface structure"],
          [
            "Closing",
            "Continuously closed on all sides, taking care to avoid a residue of gum; metal clips or staples shall not be used",
          ],
          ["Flexibility", "Flexible enough to bend into a \"U shape\""],
        ],
        source: "India Post website — Mail Products › Domestic Services › Letter",
        note: "An envelope is a floppy, papery thing, sealed shut by gum alone. The moment it needs a staple, it fails the page.",
      },
      {
        kind: "table",
        title: "The window — size, position and material",
        columns: ["Window condition", "Website requirement"],
        rows: [
          ["Window size", "Breadth 35-50 mm; length 80-125 mm"],
          [
            "Left edge of the window, from the left edge of the envelope",
            "Minimum 15 mm",
          ],
          ["Top edge of the window", "Minimum 40 mm"],
          [
            "Bottom edge of the window, from the bottom edge of the envelope",
            "Minimum 15 mm",
          ],
          [
            "Through the window",
            "Only the address block — which includes the bar code — shall be visible",
          ],
          ["Glassine paper", "35 Grams per Square Meter"],
          ["Cellophane paper", "40 Grams per Square Meter"],
          [
            "Polyvinyl Chloride or Biaxially Oriented Polypropylene",
            "15-micron thickness",
          ],
        ],
        source: "India Post website — Mail Products › Domestic Services › Letter",
        note: "The three positioning gaps read 15-40-15 — left, top, bottom — and only the three named materials may serve as the window.",
      },
      {
        kind: "concept",
        title: "Where the sender's marks sit",
        lead: "Logo left, stamps right, ten millimetres clear of the address",
        body: [
          "The window conditions end with a layout rule for the sender's own marks. The logo and the name of the sender's company may be written on the top left corner of the envelope, and the stamps or the frank impression go on the top right corner.",
          "Both must keep a gap of at least 10 mm from the recipient's address block — the machines that read the address need clear space around it, and the page protects that space.",
        ],
        points: [
          "Sender's logo and company name — top left corner",
          "Stamps or frank impression — top right corner",
          "Gap from the recipient's address block — minimum 10 mm",
        ],
        source: "India Post website — Mail Products › Domestic Services › Letter",
        origin: "website",
      },
      {
        kind: "factgrid",
        title: "Barcode requirements at a glance",
        facts: [
          { label: "Bottom strip left for bar code printing", value: "15 mm" },
          { label: "Quiet space around the 2D barcode or Quick Response Code", value: "5 mm" },
          { label: "Minimum size of the 2D barcode or Quick Response Code", value: "18 × 18 mm" },
          { label: "Maximum size of the sender's logo", value: "25 × 50 mm" },
          {
            label: "Printed bar code or digital code with quiet zone, in a window",
            value: "Minimum 60 mm in length and 10 mm in breadth, clearly visible",
          },
        ],
        source: "India Post website — Mail Products › Domestic Services › Letter",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — infringement and rates (the page's own closing)
  // ==========================================================================
  {
    heading: "Infringement and rates",
    source: "India Post website — Mail Products › Domestic Services › Letter",
    blocks: [
      {
        kind: "para",
        text: "The page closes with the consequence and the price. Break a condition and the infringement rule fixes the charge; obey them all and the rates fall to be read from the Schedule of the Post Office Regulations, 2024.",
      },
      {
        kind: "quote",
        label:
          "Infringement — regulation 87 and regulation 88(1)-(13), Post Office Regulations, 2024 (as the website prints it)",
        text: "In case of infringement of the conditions mentioned in regulation 87 and subregulation (1) to (13) of regulation 88 of Post Office Regulations, 2024, the letter shall be charged with double the postage and any postage paid on it shall be taken into account in assessing the charges.",
        decode:
          "Break any letter condition — the definition, the closure, the weight, the dimensions, the envelope, the window or the barcode — and the article is charged with double the postage. The postage already paid is not lost: it is counted in when the double charge is assessed.",
        source: "India Post website — Mail Products › Domestic Services › Letter",
      },
      {
        kind: "concept",
        title: "Where the rates and the discounts live",
        lead: "Table I of Schedule I — and the Director General's norms",
        body: [
          "The rates of postage chargeable on letters are as mentioned in Table I of Schedule I of the Post Office Regulations, 2024. The website page does not print the rate figures; it points to the Schedule, and the exam expects the pointer.",
          "Discounts and value additions to customers for letters may be specified by administrative instructions, in accordance with the norms determined by the Director General from time to time — the flexibility clause that lets the Department price bulk mail without rewriting the regulation.",
        ],
        points: [
          "Letter rates — Table I of Schedule I, Post Office Regulations, 2024",
          "Discounts and value additions — by administrative instructions, per the Director General's norms",
        ],
        source: "India Post website — Mail Products › Domestic Services › Letter",
        origin: "website",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "How the examiner reads the Letter page",
        text: "Four clusters carry the paper: the 500-gram ceiling with the securely-closed condition; the dimension pairs for roll and other form; the envelope ladder from 140 × 90 to 458 × 324 mm; and the window gaps 15-40-15 beside the barcode strip 15-5-18. The infringement answer is always the same pair — regulation 87 and regulation 88(1) to (13) — and the charge is always double the postage, with what was already paid counted in. Rates are never asked from the page itself: the answer is the pointer, Table I of Schedule I.",
      },
    ],
  },
];
