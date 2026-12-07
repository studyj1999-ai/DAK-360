/**
 * DAK 360 — Chapter 36 — Letter Card, Post Card & Book Post (Official Website)
 * ─────────────────────────────────────────────────────────────────────────────
 * A WEBSITE CHAPTER. Built from the legacy chapter entry alone — no study
 * pack, no enrichment, no visual pack. Three official product pages are
 * the single source, and this file gives each page its own section in the
 * page's own order: what the product is, its dimensions and conditions,
 * then its infringement rule and rates reference.
 *
 * Authoring rules obeyed (see ./PLAYBOOK.md):
 *   1. One section per website page — Letter Card, Post Card, Book Post —
 *      each following that page's own sequence. No invented headings.
 *   2. Sub-headings are concept cards; dimension and condition sets are
 *      tables; quick figures are factgrids; regulation text is quoted
 *      verbatim and decoded in plain English.
 *   3. No fact appears twice; the at-the-counter scene lives in the brief.
 *
 * Facts policy: every figure below is printed on the official Letter Card,
 * Post Card and Book Post pages of indiapost.gov.in (retrieved 12 Nov 2026)
 * as carried in the legacy chapter entry. No invented numbers. No emoji,
 * English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Three more domestic mail products, straight from their official website pages: the Letter Card — a sheet of letter paper folded and gummed; the Post Card — an open communication on a rectangular card with half its address side reserved for the Post Office; and Book Post — printed matter sent open for inspection. Each page brings its own dimension table, its own conditions and its own infringement rule.",
  why: "The exam sets these three against each other: a post card's five grams against a letter's 500, a letter card's folded sizes against its unfolded ones, and book post's open-for-examination rule against a letter's sealed closure.",
  example:
    "A student posts a printed prospectus as Book Post in an unfastened envelope inscribed \"Book Post\" on the address side. The counter checks that the packet can be examined without breaking any seal, that it carries no paper money, and that the envelope stays within 353 × 250 mm. A well-wisher tries the same with a stamped and addressed envelope inside for the reply — allowed, because the provision expressly permits one stamped and addressed envelope, post card or wrapper bearing the sender's name.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — Letter Card (the page's own order: what, sizes, use, price)
  // ==========================================================================
  {
    heading: "Letter Card",
    source: "India Post website — Mail Products › Domestic Services › Letter Card",
    blocks: [
      {
        kind: "para",
        text: "The Letter Card page begins with what the thing is — a sheet of letter paper, folded and gummed — then fixes its sizes both unfolded and folded, its flaps, the conditions of its use, and the price of breaking any of them. This section follows that order.",
      },
      {
        kind: "figure",
        src: "/academy/images/1980-indian-army-postcard.jpg",
        alt: "Historical Indian Army postcard showing an open postcard format",
        caption: "Historical postcard example: useful for recognising an open postcard format, but not evidence of current dimensions, rates or product conditions.",
        credit: "1980 Indian Army postcard — Wikimedia Commons — CC0 1.0",
        creditUrl: "https://commons.wikimedia.org/wiki/File:1980_indian_army_post_card.jpg",
      },
      {
        kind: "definition",
        term: "Letter card",
        text: "A sheet of paper of the kind ordinarily used for letter writing, suitably folded and gummed.",
        source: "India Post website — Mail Products › Domestic Services › Letter Card",
      },
      {
        kind: "table",
        title: "Letter Card dimensions — the sheet, the card and the flaps",
        columns: ["Letter Card measure", "Website figure"],
        rows: [
          ["Unfolded — maximum", "300 mm × 210 mm"],
          ["Unfolded — minimum", "282 mm × 182 mm"],
          ["Folded — maximum", "210 mm × 100 mm"],
          ["Folded — minimum", "152 mm × 90 mm"],
          [
            "Side flaps — one each on the left and right",
            "Not exceeding 15 mm × 100 mm",
          ],
          ["Top flap", "Not exceeding 15 mm × 210 mm"],
        ],
        source: "India Post website — Mail Products › Domestic Services › Letter Card",
        note: "Two ranges, two states: the unfolded sheet has its own min-max pair and the folded card another. The exam swaps them — learn which pair belongs to which state.",
      },
      {
        kind: "concept",
        title: "Three flaps — or any other effective closing",
        lead: "The page's own escape clause, and the private-manufacture rule",
        body: [
          "A letter card closes with three flaps — one each on the left and right side and one on the top, their sizes fixed in the table above. But the flaps are a means, not the end: they may not be required if the letter card can be closed by any other effective process.",
          "Explanation 2 on the page extends the same freedom to private manufacture. Letter cards of private manufacture shall be suitably folded and fully closed on three sides by continuous gumming, glue or any other adhesive — provided the dimensions and the other conditions of the regulation are complied with.",
        ],
        points: [
          "Flaps optional — any other effective process of closing will do",
          "Private manufacture — fully closed on three sides by continuous gumming, glue or other adhesive, conditions still applying",
        ],
        source: "India Post website — Mail Products › Domestic Services › Letter Card",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Nothing in, nothing on, and the words on the face",
        lead: "The three use conditions beside the sizes",
        body: [
          "Nothing shall be attached to or enclosed in a letter card — it is a message and nothing else. The paper shall be of minimum 70 Grams per Square Meter, the same substance the Letter page demands of its envelopes.",
          "And the outside must speak its own name: there shall be printed on the outside, at the top left-hand corner on the address side of every folded letter intended for domestic transmission, the words \"Letter Card\".",
        ],
        points: [
          "Nothing attached, nothing enclosed",
          "Paper — minimum 70 Grams per Square Meter",
          "Inscription — \"Letter Card\" at the top left-hand corner of the address side, for domestic transmission",
        ],
        source: "India Post website — Mail Products › Domestic Services › Letter Card",
        origin: "website",
      },
      {
        kind: "quote",
        label:
          "Letter Card infringement — regulation 89, Post Office Regulations, 2024 (as the website prints it)",
        text: "In case of infringement of the conditions specified in regulation 89 of Post Office Regulations, 2024, the letter card shall be treated as a letter and charged on delivery with double the deficiency between the postage already paid for such letter card and the postage payable for a letter. The rates of postage chargeable on letter cards shall be as mentioned in Table I of Schedule I, Post Office Regulations, 2024.",
        decode:
          "Break a letter card condition and the card no longer travels as a card: it is treated as a letter, and on delivery the addressee pays double the gap between what was paid and what a letter would cost. The card's own rates live in Table I of Schedule I.",
        source: "India Post website — Mail Products › Domestic Services › Letter Card",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — Post Card (conditions, layout, attachments, infringement)
  // ==========================================================================
  {
    heading: "Post Card",
    source: "India Post website — Mail Products › Domestic Services › Post Card",
    blocks: [
      {
        kind: "para",
        text: "The Post Card is the open member of the family — a message that travels without a cover, with half its address side reserved for the Post Office's own use. The page fixes its five conditions, its layout, its attachments and its infringement charge in one continuous read.",
      },
      {
        kind: "definition",
        term: "Post card",
        text: "An open communication on a rectangular card of prescribed size, having a stamp of the prescribed value impressed on it.",
        source: "India Post website — Mail Products › Domestic Services › Post Card",
      },
      {
        kind: "factgrid",
        title: "Post Card — the five conditions",
        facts: [
          { label: "Postage", value: "Prepaid in full" },
          { label: "Weight", value: "Not exceeding five grams" },
          { label: "Dimensions", value: "140 mm × 90 mm" },
          {
            label: "Legend",
            value: "\"Post Card\" written in Hindi or English, or printed, on the address side",
          },
          {
            label: "Substance",
            value: "Neither thinner nor more flexible than the post cards issued by the Post Office",
          },
        ],
        source: "India Post website — Mail Products › Domestic Services › Post Card",
      },
      {
        kind: "concept",
        title: "The reserved half — whose space is whose",
        lead: "Right half the Post Office's, left half and back the sender's",
        body: [
          "The right-hand half of the address side is in all cases reserved — for the address of the recipient, for the postage stamp or the impression of the stamping machine that prepays it, and for the postal directions. The stamp belongs, so far as possible, in the upper right-hand corner, where a small space marked off by lines or minute dots indicates the place for it.",
          "The left-hand half of the address side, as well as the back, may be used by the sender — for a communication, or for a single-colour or multi-colour printed advertisement. The address of the sender may be written on the top left-hand corner of the back, or otherwise disposed of, subject to the restriction mentioned in sub-regulation (g).",
        ],
        points: [
          "Right half of the address side — address, stamp, postal directions",
          "Stamp corner — upper right, space marked off by lines or minute dots",
          "Left half and back — the sender's message or advertisement",
        ],
        source: "India Post website — Mail Products › Domestic Services › Post Card",
        origin: "website",
      },
      {
        kind: "callout",
        tone: "caution",
        title: "Never folded, never covered",
        text: "No post card shall be folded, enclosed in any cover, cut or otherwise altered. The single exception the page allows: the impressed postage stamp, if any, may be perforated with initials. A folded post card, or one slipped into an envelope, has stopped being a post card — and is charged accordingly.",
      },
      {
        kind: "table",
        title: "What may be attached to a post card",
        columns: ["Permitted attachment", "The page's condition"],
        rows: [
          [
            "Stamps in payment of postage or other postal fees",
            "Affixed only to the address side",
          ],
          [
            "Gummed label bearing the addressee's name and address",
            "Completely adherent to the card — back or left-hand half of the address side only",
          ],
          [
            "Gummed label bearing the sender's name and address",
            "Not exceeding 50 mm in length and 20 mm in width — back or left-hand half of the address side only",
          ],
          [
            "Engravings, illustrations, drawings and photographs",
            "On very thin paper, completely adherent to the card",
          ],
        ],
        source: "India Post website — Mail Products › Domestic Services › Post Card",
        note: "The two address labels are the page's sub-clauses (ii) and (iii) — the ones the proviso confines to the back or the left-hand half.",
      },
      {
        kind: "quote",
        label: "Post Card infringement (as the website prints it)",
        text: "In case of infringement of any of the conditions specified as above, the postcard shall be treated as a letter and charged on delivery with double the deficiency between the postage already paid for such postcard and the postage payable for a letter subject to a minimum of one rupee, and where such amount is a part of a rupee containing paise, the amount shall be increased to one rupee. The rates of postage chargeable on postcard shall be as mentioned in Table I of Schedule I of Post Office Regulations, 2024.",
        decode:
          "The charge is double the deficiency, as with a letter card — but this rule carries a floor: never less than one rupee, and any part of a rupee containing paise is rounded up to the full rupee. That minimum is the post card rule's own signature; the letter card rule has none.",
        source: "India Post website — Mail Products › Domestic Services › Post Card",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — Book Post (dimensions, conditions, infringement)
  // ==========================================================================
  {
    heading: "Book Post",
    source: "India Post website — Mail Products › Domestic Services › Book Post",
    blocks: [
      {
        kind: "para",
        text: "Book Post is the printed-matter channel: packets that travel open, or in covers that slip off, so the post office can examine what is inside. The page fixes the dimensions, the envelope, the inscription, the prohibitions and the infringement charge — and one weight rule that decides whether a book post item is really a letter or a parcel.",
      },
      {
        kind: "table",
        title: "Book Post dimensions — roll form and other forms",
        columns: ["Limit", "Roll form", "Other than roll form"],
        rows: [
          [
            "Maximum",
            "Length 800 mm; sum of length and twice diameter 1000 mm",
            "600 × 300 × 300 mm",
          ],
          [
            "Minimum",
            "Single dimension 100 mm; sum of length and twice diameter 170 mm",
            "140 mm × 90 mm, with a tolerance of ±2 mm",
          ],
        ],
        source: "India Post website — Mail Products › Domestic Services › Book Post",
        note: "The roll-form measures are the familiar 800 mm and 1000 mm; the other-form maximum is a box — 600 × 300 × 300 mm.",
      },
      {
        kind: "factgrid",
        title: "Book Post at a glance",
        facts: [
          {
            label: "Unfastened envelope",
            value: "Not less than 140 × 90 mm, not more than 353 × 250 mm, tolerance ±2 mm",
          },
          {
            label: "Sent open in card form, folded or not",
            value: "Neither thinner nor more flexible than a post card",
          },
          {
            label: "Inscription",
            value: "\"Book Post\" on the address side of the item",
          },
          {
            label: "Weight rule",
            value: "Up to 500 g — letter post; more than 500 g — parcel post",
          },
          {
            label: "Rates",
            value: "First fifty grams ₹4; every additional fifty grams ₹3",
          },
        ],
        source: "India Post website — Mail Products › Domestic Services › Book Post",
      },
      {
        kind: "concept",
        title: "Open for examination",
        lead: "Without a cover, in an unfastened envelope, or in a cover that comes off clean",
        body: [
          "A book post item is posted without a cover, or in an unfastened envelope, or in a cover under \"Book Post\" which can be easily removed for examination — without breaking any seal, without tearing any paper, without separating any adhering surfaces. A packet posted without a cover may not be fastened or otherwise treated so as to prevent easy examination.",
          "The examination is the product's defining feature: the post office must be able to see what is travelling, and every condition on the page serves that end.",
        ],
        source: "India Post website — Mail Products › Domestic Services › Book Post",
        origin: "website",
      },
      {
        kind: "concept",
        title: "No paper money — and one stamped reply",
        lead: "The prohibition list, and the single exception beside it",
        body: [
          "A book post item shall not contain \"paper money\", which for the purposes of the Post Office Regulations, 2024 includes unobliterated postage or other stamps, hundies, cheques, bank post bills, bills of exchange, and all orders or authorities for the payment of money. Nor may any document contained in the item be addressed to, or stem from, anyone other than the item's own addressee and sender.",
          "The proviso allows exactly one enclosure of that kind: a book post may contain one stamped and addressed envelope, post card or wrapper bearing the name and address of the sender of the packet, or of some other person named thereon — the reply-paid device that makes mail-order book traffic work.",
        ],
        points: [
          "Paper money — prohibited, with its full definition from the Regulations",
          "Documents inside — only the item's own addressee and sender",
          "One stamped, addressed reply envelope, post card or wrapper — expressly permitted",
        ],
        source: "India Post website — Mail Products › Domestic Services › Book Post",
        origin: "website",
      },
      {
        kind: "quote",
        label:
          "Book Post infringement — sub-regulation (1), Post Office Regulations, 2024 (as the website prints it)",
        text: "In case of infringement of the conditions mentioned in sub-regulation (1) of Post Office Regulations, 2024, the book post shall be treated as a letter and on delivery, be charged with double the postage payable on letter or India Post parcel according to whichever entails lower charge (subject to the conditions prescribed for such class of items being satisfied) and any postage paid on it shall be taken into account in assessing the charges. The rates of postage chargeable on book post shall be as mentioned in Table I of Schedule I of Post Office Regulations, 2024.",
        decode:
          "Break a book post condition and the item is treated as a letter — but the double charge is computed on whichever costs less, a letter or an India Post parcel, provided the item satisfies that class's own conditions. Postage already paid is counted in. The book post rates themselves sit in Table I of Schedule I.",
        source: "India Post website — Mail Products › Domestic Services › Book Post",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Three products, three infringement rules — learn the differences",
        text: "Letter card: treated as a letter, double the deficiency. Post card: treated as a letter, double the deficiency subject to a minimum of one rupee, part-rupees rounded up. Book post: treated as a letter, double the postage payable on whichever is cheaper — letter or India Post parcel. The examiner's favourite contrast is the post card's one-rupee floor, which the letter card rule does not carry.",
      },
    ],
  },
];
