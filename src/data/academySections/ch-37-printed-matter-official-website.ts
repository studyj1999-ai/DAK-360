/**
 * DAK 360 — Chapter 37 — Literature for Blind, Periodical Post, Registered
 *                Newspaper & Gyan Post (Official Website)
 * ─────────────────────────────────────────────────────────────────────────
 * A WEBSITE CHAPTER. Built from the legacy chapter entry alone — no study
 * pack, no enrichment, no visual pack. Four official product pages are the
 * single source, carried here in the family's own order: the postage-free
 * Literature for the Blind; Periodical Post and the Registered Newspaper,
 * both children of the Press and Registration of Periodicals Act, 2023,
 * taught together because their pages state the same conditions; and Gyan
 * Post, the concessional trackable channel for educational books.
 *
 * Authoring rules obeyed (see ./PLAYBOOK.md):
 *   1. The website pages' own order — what qualifies, then conditions,
 *      then transmission and infringement. No invented headings.
 *   2. Sub-headings are concept cards; condition sets are tables; quick
 *      figures are factgrids; regulation text is quoted verbatim and
 *      decoded in plain English.
 *   3. No fact appears twice; the at-the-counter scene lives in the brief.
 *
 * Facts policy: every figure and condition below is printed on the official
 * Literature for Blind, Periodical Post, Registered Newspaper and Gyan Post
 * pages of indiapost.gov.in (retrieved 12 Nov 2026) as carried in the legacy
 * chapter entry. No invented numbers. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "The printed-matter family of the India Post website in one chapter: Literature for the Blind, which travels postage-free; Periodical Post and the Registered Newspaper, both children of the Press and Registration of Periodicals Act, 2023; and Gyan Post — the concessional, trackable product for educational books, with its own weight band of 300 grams to 5 kilograms.",
  why: "The exam asks this family for its boundaries — what makes literature for the blind free, what makes a periodical a periodical, which registration the concessional newspaper rate needs, and which books may travel as Gyan Post.",
  example:
    "A university presses 40 copies of its course books for correspondence students and books them as Gyan Post. Each packet carries the inscription \"Gyan Post\", weighs between the 300-gram minimum and the 5-kg ceiling, holds no regular publication and no price list, and travels by surface as a trackable item. One packet is later found to contain a monthly magazine — not eligible — so it is treated as India Post Parcel (Retail) and charged on delivery with double the deficiency, exactly as the website's infringement rule provides.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — Literature for the Blind (what qualifies, dimensions, the fee)
  // ==========================================================================
  {
    heading: "Literature for the Blind",
    source: "India Post website — Mail Products › Domestic Services › Literature for Blind",
    blocks: [
      {
        kind: "para",
        text: "The family opens with its most concessional member. Literature for the Blind travels without postage, and the page's whole work is to fence off what qualifies — the articles, the institution, the dimensions, and the one fee that still applies.",
      },
      {
        kind: "concept",
        title: "What travels as Literature for the Blind",
        lead: "Sound-record plates, discs, films, tapes and wires — to or from a recognised institution",
        body: [
          "The page's Explanation fixes the class: plates bearing the characters of writing sound records for the use of the blind, and discs, films, tapes and wires on which spoken messages for the blind have been recorded, when sent by, or addressed to, an officially recognised institution for the blind.",
          "Both ends of the journey matter. The articles must be for the use of the blind, and at one end there must be the officially recognised institution — a packet of sound tapes passing between two private citizens does not qualify.",
        ],
        points: [
          "Plates bearing the characters of writing sound records for the use of the blind",
          "Discs, films, tapes and wires bearing recorded spoken messages for the blind",
          "Sent by, or addressed to, an officially recognised institution for the blind",
        ],
        source: "India Post website — Mail Products › Domestic Services › Literature for Blind",
        origin: "website",
      },
      {
        kind: "list",
        title: "The Guide's conditions of the concession (Clause 137)",
        items: [
          "Only specially impressed material — no ordinary writing or print except the title, table of contents and a key to the special type",
          "No enclosure except a label for returning the packet",
          "Marked 'Literature for the Blind' outside, with the sender's name and address",
          "No cover, or a cover open at both ends that is easy to remove",
          "Not over 7 kg, with the same size limits as book packets",
        ],
      },
      {
        kind: "table",
        title: "Literature for the Blind — dimensions",
        columns: ["Limit", "Roll form", "Other than roll form"],
        rows: [
          [
            "Maximum",
            "Length 800 mm; sum of length and twice diameter 1000 mm",
            "600 × 300 × 300 mm",
          ],
          [
            "Minimum",
            "Length 100 mm; sum of length and twice diameter 170 mm",
            "100 × 70 mm",
          ],
        ],
        source: "India Post website — Mail Products › Domestic Services › Literature for Blind",
        note: "Note the other-form minimum: it is deliberately smaller than a letter's, and the exam flags the contrast.",
      },
      {
        kind: "concept",
        title: "No postage — but the air mail fee still applies",
        lead: "Free on the ground, paying only when it flies",
        body: [
          "No postage shall be chargeable on literature for the blind. For surface transmission the concession is complete: the packet moves for nothing.",
          "One charge survives: the air mail fee is chargeable for transmission by air. The page gives the blind concession fully, but does not extend it to the airline.",
        ],
        source: "India Post website — Mail Products › Domestic Services › Literature for Blind",
        origin: "website",
      },
      {
        kind: "quote",
        label: "Literature for the Blind — infringement (as the website prints it)",
        text: "In case of infringement of any of the conditions mentioned as above, the \"Literature for the Blind\" item shall be charged with double the postage as payable on relevant postal item, as applicable.",
        decode:
          "Fail any condition — wrong contents, no recognised institution, wrong dimensions — and the concession collapses: the item pays double the postage of whatever postal item it actually is.",
        source: "India Post website — Mail Products › Domestic Services › Literature for Blind",
      },
      {
        kind: "compare",
        title: "The infringement charge — the Guide against today's website",
        book: "Clause 138: on breach of a condition, the packet is charged letter or parcel postage, whichever is less, unless it qualifies as an ordinary packet.",
        today: "The official Literature for Blind page: infringement is charged with double the postage payable on the relevant postal item, as applicable.",
        examAnswer: "Answer today's position — double the postage of the relevant item; quote the Guide's lighter 'whichever is less' only when the question itself cites the Guide.",
        source: "PO Guide Part I, Clause 138 · India Post website — Literature for Blind",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — Periodical Post and Registered Newspaper (one statute, two
  // pages — taught together because their conditions are the same four)
  // ==========================================================================
  {
    heading: "Periodical Post and Registered Newspaper",
    source: "India Post website — Mail Products › Domestic Services › Periodical Post · Registered Newspaper",
    blocks: [
      {
        kind: "para",
        text: "Two pages, one statute. Both the Periodical Post page and the Registered Newspaper page rest on the Press and Registration of Periodicals Act, 2023 (51 of 2023), and both state the same four conditions. They diverge on registration: a periodical needs none to travel, while a newspaper must take the postal registration that unlocks the concessional rate.",
      },
      {
        kind: "concept",
        title: "The four conditions both pages state",
        lead: "Definition, India, registration, compliance — under the 2023 Act",
        body: [
          "A publication may be transmitted by post as periodical post if it is covered under the definition of the term \"periodical\" under the Press and Registration of Periodicals Act, 2023 (51 of 2023); brought out, printed or published in India only; registered with the Press Registrar General of India under that Act and in possession of the certificate of registration allotted by the Press Registrar General; and compliant with the provisions of the Act.",
          "Learn the four once, as one ladder — definition, India, registration, compliance. The Registered Newspaper page states the same ladder with \"newspaper\" in place of \"periodical\".",
        ],
        points: [
          "Covered by the definition of \"periodical\" / \"newspaper\" under the 2023 Act",
          "Brought out, printed or published in India only",
          "Registered with the Press Registrar General of India, certificate of registration in hand",
          "Compliant with the provisions of the Act",
        ],
        source: "India Post website — Mail Products › Domestic Services › Periodical Post",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Registration — the exception, not the rule",
        lead: "No postal registration for a periodical; one for the concessional newspaper rate",
        body: [
          "No separate postal registration is required for the transmission of periodicals by post. The Press Registrar's certificate under the 2023 Act is enough — the periodical simply travels.",
          "The proviso carves out the concessional track: periodicals covered under the definition of newspaper that wish to avail the concessional rate of postage need a separate postal registration or licence, taken by the owner or publisher under the authority of the owner. The periodical must also bear in print, on any convenient place on the first or last page, the superscription \"Press Registrar of General of India under No…\" — the certificate showing on the page itself.",
        ],
        points: [
          "Periodical post — no separate postal registration",
          "Concessional newspaper rate — separate postal registration or licence, by the owner or publisher",
          "Superscription on the first or last page — \"Press Registrar of General of India under No…\"",
        ],
        source: "India Post website — Mail Products › Domestic Services › Periodical Post",
        origin: "website",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Not every printed thing is a periodical",
        text: "The page's own proviso bars a book, or a journal — including a book or journal of scientific, technical and academic nature — from transmission as periodical post. Scientific and academic journals look like periodicals and live like periodicals, but for postal purposes they are not periodicals: a repeated exam trap.",
      },
      {
        kind: "concept",
        title: "Registered Newspaper — the concessional track's own page",
        lead: "The same four conditions, pointed at the concessional rate",
        body: [
          "The Registered Newspaper page is the concessional track seen from the other side. It recites the same four conditions carried above as the eligibility test for postal registration for transmission by post as a registered newspaper — and that registration is what the periodical page's proviso requires for the concessional rate.",
          "Beyond eligibility, the page leaves the working to instructions: the administrative and operative guidelines related to registered newspaper shall be as specified by administrative instructions from time to time.",
        ],
        points: [
          "Same four conditions, same 2023 Act — \"newspaper\" for \"periodical\"",
          "Guidelines — as specified by administrative instructions from time to time",
        ],
        source: "India Post website — Mail Products › Domestic Services › Registered Newspaper",
        origin: "website",
      },
      {
        kind: "quote",
        label: "Periodical Post — infringement and rates (as the website prints it)",
        text: "In case of infringement of any of the conditions above, the item shall be treated and charged as a book post item and any postage paid on it shall be taken into account in assessing the charges. The rates of postage chargeable on periodical post shall be as mentioned in Table I of Schedule I of Post Office Regulations, 2024.",
        decode:
          "Break a periodical condition and the item is not doubled at all — it is simply treated and charged as a book post item, with postage already paid counted in. The gentlest infringement rule in the mail family, and the periodical's own signature.",
        source: "India Post website — Mail Products › Domestic Services › Periodical Post",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — Gyan Post (eligible books, conditions a-g, transmission)
  // ==========================================================================
  {
    heading: "Gyan Post",
    source: "India Post website — Mail Products › Domestic Services › Gyan Post",
    blocks: [
      {
        kind: "para",
        text: "Gyan Post is the family's purpose-built product: a concessional, trackable channel for educational books, with its own weight band, its own conditions (a) to (g), and an infringement rule that pushes offenders into the parcel stream. The page reads in three moves — which books qualify, what the packet may and may not contain, and how it travels.",
      },
      {
        kind: "concept",
        title: "Which books qualify",
        lead: "Syllabus books, social-cultural-religious literature, competitive-exam textbooks",
        body: [
          "A book or packet containing the books may travel as a \"Gyan Post\" item in three families: books prescribed in the syllabus for correspondence and regular courses for students by recognised boards of education, universities of the Government, and its autonomous and statutory bodies; literature of a social, cultural and religious nature, issued or published in accordance with the relevant law of the land; and text books used by aspirants of various competitive examinations.",
          "\"Government\" in the first family means the Central Government, a State Government or the Government of a Union Territory — the widest possible span of public education.",
        ],
        points: [
          "Syllabus books — recognised boards, Government universities, autonomous and statutory bodies",
          "Social, cultural and religious literature — published in accordance with the law of the land",
          "Competitive-examination text books",
        ],
        source: "India Post website — Mail Products › Domestic Services › Gyan Post",
        origin: "website",
      },
      {
        kind: "definition",
        term: "Book (for Gyan Post)",
        text: "Every volume, part or division of a volume, in any language, and every sheet of music, map, chart or plan separately printed, consisting wholly or substantially of reading matter, paintings, photographs, diagrams or any other similar matter, with or without blank spaces for notations by students.",
        source: "India Post website — Mail Products › Domestic Services › Gyan Post",
      },
      {
        kind: "table",
        title: "Conditions (a) to (g) — what a Gyan Post packet may not hold",
        columns: ["Condition", "What the page says"],
        rows: [
          [
            "Regular publications",
            "None — no magazine, journal or similar publication issued at a regular interval (weekly, fortnightly, monthly, bi-monthly, quarterly, half-yearly and so on)",
          ],
          ["Inscription", "\"Gyan Post\" on the outside of the packet"],
          [
            "Advertisements",
            "None other than incidental announcements or a list of books",
          ],
          [
            "Printer or publisher",
            "Each book in the packet carries the name of the printer or publisher",
          ],
          ["Commercial matter", "No book of a business or commercial nature"],
          [
            "Reproduction",
            "No character or inscription reproduced by any means other than printing or manuscription — though the name of the person to whom it is sent or presented, the date, the name and address of the sender or owner, or initials of a complimentary nature or signifying presentation may be written in",
          ],
          [
            "Price lists, bills and orders",
            "None — but the packet may contain an invoice or a bill, or both, pertaining to the publication being sent in that packet",
          ],
        ],
        source: "India Post website — Mail Products › Domestic Services › Gyan Post",
        note: "Two of the seven carry their own provisos: handwriting that names the recipient or sender survives the reproduction condition, and the invoice for the very books in the packet survives the price-list condition.",
      },
      {
        kind: "factgrid",
        title: "Gyan Post at a glance",
        facts: [
          { label: "Minimum booking weight", value: "300 grams" },
          { label: "Maximum booking weight", value: "5 kilograms" },
          {
            label: "Value-added services",
            value: "Registration, proof of delivery and insurance — on payment of applicable fees or charges",
          },
        ],
        source: "India Post website — Mail Products › Domestic Services › Gyan Post",
      },
      {
        kind: "concept",
        title: "How a Gyan Post packet travels",
        lead: "Trackable, address specific, by surface — and open to inspection",
        body: [
          "Every item booked under Gyan Post is transmitted as a trackable item; no item under the category may be transmitted as untracked or ordinary. The item is address specific, and the packets travel through surface mode.",
          "The packet must carry a delivery address and the sender's return address, and it is subject to inspection by post office officers and officials. The operational conditions for posting, booking, transmission and delivery are as specified by administrative instructions from time to time.",
        ],
        points: [
          "Trackable — never untracked or ordinary",
          "Address specific",
          "Surface mode",
          "Delivery address and sender's return address, subject to inspection",
        ],
        source: "India Post website — Mail Products › Domestic Services › Gyan Post",
        origin: "website",
      },
      {
        kind: "quote",
        label: "Gyan Post — infringement (as the website prints it)",
        text: "Upon such inspection, matter not eligible for the processing under the Gyan Post product or in case of infringement of the conditions mentioned in (a) to (g) above, the packet sent under this product, shall be treated as an item posted through India Post Parcel - Retail product and charged on delivery with double the deficiency between the postage already paid for such packet and the postage payable for an India Post Parcel - Retail product item.",
        decode:
          "Inspection catches the ineligible — a magazine inside a book packet — and the packet is rebranded in law: it travels on as an India Post Parcel (Retail) item, and the addressee pays on delivery double the gap between what was paid and what the parcel would have cost.",
        source: "India Post website — Mail Products › Domestic Services › Gyan Post",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The family's three infringement rules side by side",
        text: "Literature for the Blind — double the postage of the relevant postal item. Periodical post — charged simply as book post, no doubling. Gyan Post — India Post Parcel (Retail) treatment, double the deficiency on delivery. The examiner sets the three against each other, and the odd one out is the periodical: its rule is the only one that does not double.",
      },
    ],
  },
];
