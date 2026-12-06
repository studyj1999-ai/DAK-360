/**
 * DAK 360 — Chapter 2 — Postal Articles: Definition & Types
 * ─────────────────────────────────────────────────────────────────────────────
 * Written in the study-book pattern used across the Academy:
 *   intuition opener → numbered teaching sections → quick-recall vault →
 *   worked counter cases → exam traps → recap → solved practice set.
 *
 * Sources
 *  • PO Guide Part I (corrected to 1 July 1985), Clauses 97–144 — checked
 *    line by line against src/data/manuals/po-guide-part-1.json.
 *  • Post Office Act, 2023 and Post Office Regulations, 2024 (in force
 *    16.12.2024) as published on indiapost.gov.in → Mail Products →
 *    Domestic Services (Letter, Letter Card, Postcard, Book Post, Periodical
 *    Post, Literature for the Blind, Registered Newspaper, Domestic Tariff).
 *  • DoP letter F. No. 27-19/2019-PO dated 27.03.2026 (registered newspapers).
 *  • Rates: src/data/rates.ts (Schedule I, verified 3 Nov 2026).
 * Parcels are taught in Ch 9 and registration in Ch 3; they are only placed
 * on the map here.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Every item handed to the Post Office is a postal article, and every postal article belongs to exactly one class. The class is decided by what is inside, not by the envelope. Once you know the class, you know its postage, its weight and size limits, how it must be closed, how it travels and what happens when a rule is broken.",
  why: "The class is the first question at every counter, in every sorting case and in every MTS paper. Almost every one-mark question on mail products is a class rule in disguise: a limit, a permitted enclosure, or a penalty.",
  example: "A customer brings an open envelope with a printed wedding invitation and writes 'With best wishes, Ravi' inside. Five complimentary words are allowed on a book packet (Clause 120), so it still goes at book rates. If Ravi adds a two-line personal message, it becomes a letter in disguise and is charged letter or parcel postage, whichever is less, on delivery (Clause 127).",
};

export const sections: ChapterSection[] = [
  /* ───────────────────────────── 2.1 ───────────────────────────── */
  {
    heading: "1. What a postal article is — the ten classes",
    source: "PO Guide Part I, Clause 97 · Post Office Regulations, 2024",
    blocks: [
      {
        kind: "para",
        text: "The Guide uses 'postal article' for anything carried by the inland post and divides it into ten classes, each with its own rate of postage (Clause 97). Think of the class as the article's passport. The counter assistant reads it once, and everything after that (stamps, bag, route, delivery) follows from it.",
      },
      { kind: "diagram", diagramId: "ch02-class-tree" },
      { kind: "diagram", diagramId: "ch02-counter-classify" },
      {
        kind: "compare",
        title: "The product list has changed",
        book: "Ten classes, including pattern and sample packets and three kinds of book packet (Clause 97).",
        today: "India Post's domestic mail products are Letter, Letter Card, Post Card, Book Post, Literature for the Blind, Periodical Post, Registered Newspaper, India Post Parcel (Retail and Last Mile) and Gyan Post, under the Post Office Act, 2023 and Post Office Regulations, 2024. Pattern and sample packets are no longer listed.",
        examAnswer: "If the question quotes the PO Guide, answer 'ten classes'. If it asks about today's products, name the current list.",
        source: "PO Guide Part I, Clause 97 · indiapost.gov.in, Domestic Mail Services",
      },
      { kind: "diagram", diagramId: "ch02-law-timeline" },
      {
        kind: "callout",
        tone: "insight",
        title: "Why classify at all?",
        text: "Each class costs a different amount to handle. A sealed letter needs speed and privacy. A book packet can wait and must stay open for checking. A newspaper moves in bulk to agents. Classes let the Department price each stream by its handling cost, which is why the contents, not the wrapper, decide the class.",
      },
    ],
  },

  /* ───────────────────────────── 2.2 ───────────────────────────── */
  {
    heading: "2. First-class and second-class mail",
    source: "PO Guide Part I, Clause 98",
    blocks: [
      {
        kind: "para",
        text: "Letters, letter cards and post cards are first-class mail. Everything else in the letter mail (book packets, registered newspapers, pattern and sample packets, blind literature) is second-class mail (Clause 98(1)).",
      },
      {
        kind: "para",
        text: "The difference shows in transport. Under the 'All-up' scheme every first-class article is flown within India wherever an air link exists and will speed delivery, with no air surcharge. Second-class mail goes by air only when it is marked for air and the air surcharge is paid (Clause 98(2)).",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The newspaper exception",
        text: "Registered newspapers are sorted along with first-class mail, but they still get no air-lift unless the surcharge is paid (Clause 98, Note). Examiners like to ask whether a registered newspaper is first class: it is second class, sorted as first class.",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Greetings and invitations travel faster",
        text: "Big offices handle second-class mail separately and may hold it back so letters are not delayed. Book packets containing only greeting cards or printed invitations are the exception: superscribed 'Greetings' or 'Invitations' below 'Book Packet', they go by surface with first-class mail (Clause 121).",
      },
    ],
  },

  /* ───────────────────────────── 2.3 ───────────────────────────── */
  {
    heading: "3. Letters",
    source: "PO Guide Part I, Clauses 99–105 · Post Office Regulations, 2024",
    blocks: [
      {
        kind: "definition",
        term: "Letter (today)",
        text: "A communication in the nature of current and personal correspondence addressed to a person and sent by post with prepayment of postage. Every letter must be posted securely closed.",
        source: "Post Office Regulations, 2024 · indiapost.gov.in, Letter",
      },
      {
        kind: "para",
        text: "A letter is the only class that may travel unpaid. The Guide allows it with or without prepayment, but makes the unpaid route costly: an unpaid letter is charged double postage on delivery, and an underpaid one double the deficiency (Clauses 99, 101). An unpaid letter must still be securely closed; if it is posted open, the Post Office closes it before sending it on.",
      },
      {
        kind: "compare",
        title: "Weight limit of a letter",
        book: "A letter should not weigh more than 2 kg (Clause 100).",
        today: "The weight of a letter shall not exceed 500 grams. Postage is ₹5 for the first 20 g and ₹5 for every further 20 g or part.",
        examAnswer: "2 kg is the PO Guide answer; 500 g is the current regulation.",
        source: "PO Guide Part I, Clause 100 · indiapost.gov.in, Letter and Domestic Tariff",
      },
      {
        kind: "table",
        title: "Size limits of a letter (today, in mm)",
        columns: ["Limit", "Roll form", "Other than roll form"],
        rows: [
          ["Maximum", "Length 800 · length + twice diameter 1000", "Any side 600 · length + breadth + thickness 900"],
          ["Minimum", "Length 100 · length + twice diameter 170", "140 × 90 (± 2)"],
          ["Envelope sizes", "—", "From 140 × 90 to 458 × 324 (± 2)"],
        ],
        source: "indiapost.gov.in, Letter (Post Office Regulations, 2024)",
        note: "The Guide's own figures are the same in cm: 80 / 100 cm in roll form, 60 / 90 cm otherwise. Its minimum for flat items was 11 × 7 cm.",
      },
      {
        kind: "concept",
        title: "Window and transparent envelopes",
        lead: "The address must read cleanly and leave room for the stamp and the date stamp",
        body: [
          "A wholly transparent envelope is not accepted. One with a transparent panel is accepted if the panel runs parallel to the longest side and only the address shows through it (Clause 104).",
          "An open (cut-out) panel may not exceed 10 cm × 3.5 cm, must run along the length, must leave 1.5 cm above it for the stamp and date stamp, and 1.5 cm from the edges. The enclosure must be folded so it cannot slide and hide the address (Clause 105). Today's regulation sets the window at 35–50 mm wide and 80–125 mm long.",
        ],
        points: [
          "Wholly transparent envelope → not transmitted",
          "Faulty panel found in transit → returned to sender",
          "Safety cinematograph film by letter post → white label 'Safety films non-inflammable' (Clause 102)",
        ],
        source: "PO Guide Part I, Clauses 102–105 · indiapost.gov.in, Letter",
        origin: "book",
      },
    ],
  },

  /* ───────────────────────────── 2.4 ───────────────────────────── */
  {
    heading: "4. Letter cards",
    source: "PO Guide Part I, Clauses 106–108 · Post Office Regulations, 2024",
    blocks: [
      {
        kind: "definition",
        term: "Letter card",
        text: "A sheet of paper of the kind ordinarily used for letter writing, suitably folded and gummed. The Post Office sells it with the postage stamp already impressed.",
        source: "PO Guide Part I, Clause 106 · Regulations, 2024, Explanation 1",
      },
      {
        kind: "para",
        text: "The letter card is the cheap sealed letter: ₹2.50 today against ₹5 for a letter. The price comes with one hard rule that never changes. Nothing may be attached to it or enclosed in it (Clause 108(1)). A photograph slipped inside turns it into a letter.",
      },
      {
        kind: "table",
        title: "Letter card specifications — book against today",
        columns: ["Item", "PO Guide (Clause 107)", "Today (Regulations, 2024)"],
        rows: [
          ["Weight", "Not over 3 g", "Not over 5 g"],
          ["Unfolded", "Max 30 × 21 cm · min 20 × 14 cm", "Max 300 × 210 mm · min 282 × 182 mm"],
          ["Folded", "Max 15 × 10.5 cm · min 10 × 7 cm", "Max 210 × 100 mm · min 152 × 90 mm"],
          ["Printed words", "'Inland Letter Card', top left of address side", "'Letter Card', top left of address side"],
          ["Paper", "—", "Minimum 70 GSM"],
          ["Private manufacture", "Allowed if specifications met", "Allowed; closed on three sides by continuous gumming"],
        ],
        source: "PO Guide Part I, Clause 107 · indiapost.gov.in, Letter Card",
      },
      {
        kind: "concept",
        title: "When a letter card breaks the rules",
        lead: "It is taxed as a letter",
        body: [
          "Unpaid: double the prepaid rate. Underpaid: double the deficiency. If any condition is broken, it is treated as a letter and double the deficiency at letter rate is recovered (Clause 108(2)). Today's regulation states the same: double the difference between the letter-card postage paid and letter postage.",
          "An inland letter card may not be sent abroad, except to Pakistan and Nepal in the Guide. Sent elsewhere, it is treated as an insufficiently paid letter (Clause 108(3)).",
        ],
        source: "PO Guide Part I, Clause 108 · indiapost.gov.in, Letter Card",
        origin: "book",
      },
    ],
  },

  /* ───────────────────────────── 2.5 ───────────────────────────── */
  {
    heading: "5. Post cards",
    source: "PO Guide Part I, Clauses 109–112 · Post Office Regulations, 2024",
    blocks: [
      {
        kind: "para",
        text: "The post card is an open message at the lowest price in the tariff: 50 paise. The Post Office issues single cards and reply cards. A reply card is two cards joined: the sender writes on one half, and the addressee detaches the other half and posts it back like an ordinary card (Clause 109).",
      },
      {
        kind: "concept",
        title: "How the address side is divided",
        lead: "Right half for the Post Office, left half and back for the sender",
        body: [
          "The right half of the address side is reserved for the addressee's address, the stamp (upper right corner) and postal directions such as 'Registered' and 'Acknowledgement due'. The left half and the whole back may carry the sender's message (Clause 111(2)). Today the left half may also carry a printed advertisement, and the sender's address may go at the top left of the back.",
          "Superscriptions such as 'Air Mail' and 'Late Fee paid', and poste restante directions such as 'to be kept till called for', go at the top of the right half (Clause 111, Note 2).",
        ],
        source: "PO Guide Part I, Clause 111 · indiapost.gov.in, Postcard",
        origin: "book",
      },
      {
        kind: "list",
        title: "The only things that may be attached to a post card (Clause 111(3))",
        items: [
          "Stamps for postage, postal fees or stamp duty (stamp-duty stamps on the back only)",
          "A gummed label, fully stuck down, with the addressee's name and address",
          "A sender's label not over 5 cm × 1.8 cm (today 50 mm × 20 mm)",
          "Thin, fully adhering engravings, illustrations, drawings or photographs",
          "A reply post card, stitched or securely attached without hiding the address",
        ],
      },
      {
        kind: "table",
        title: "Post card specifications — book against today",
        columns: ["Item", "PO Guide (Clause 110)", "Today (Regulations, 2024)"],
        rows: [
          ["Size", "Not over 15 × 10.5 cm, not under 10 × 7 cm", "140 mm × 90 mm"],
          ["Weight", "—", "Not over 5 g"],
          ["Legend", "Compulsory on reply cards only ('Post card', reply half 'Post card' + 'Reply')", "'Post Card' in Hindi or English on the address side"],
          ["Substance", "Not thinner or more flexible than the Post Office card", "Same rule"],
          ["Folded-paper cards", "Not accepted as post cards", "—"],
        ],
        source: "PO Guide Part I, Clause 110 · indiapost.gov.in, Postcard",
      },
      {
        kind: "callout",
        tone: "caution",
        title: "Penalties (Clause 112)",
        text: "Unpaid or underpaid: double the prepaid rate or double the deficiency (for a reply card, on the original half only). Folded, cut, enclosed in a cover or outside the size and substance rules: treated as a letter, and the charge is the difference between minimum letter postage and the postage paid. An inland card addressed abroad is returned to the sender, or sent to the RLO if there is no sender's address.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Two favourite one-liners",
        text: "The original sender cannot register the reply half of a reply card (Clause 111(4)). The impressed stamp may be perforated with initials; nothing else on the card may be cut (Clause 111(1)).",
      },
      { kind: "diagram", diagramId: "ch02-three-letter-forms" },
    ],
  },

  /* ───────────────────────────── 2.6 ───────────────────────────── */
  {
    heading: "6. Book packets and Book Post",
    source: "PO Guide Part I, Clauses 119–129 · Post Office Regulations, 2024",
    blocks: [
      {
        kind: "para",
        text: "The book packet exists for printed and business matter, not personal news. It is cheap because it is open: the Post Office must be able to check that no letter is hidden inside. Every book-packet rule follows from that one idea.",
      },
      {
        kind: "concept",
        title: "What a book packet may contain (Clause 120)",
        lead: "Printed matter, plus a short list of permitted writing",
        body: [
          "Newspapers, publications, printed music, blank or printed paper and card; pictures, maps, plans and photographs; business, commercial and legal documents drawn wholly or partly by hand (deeds, accounts, powers of attorney, insurance proposals and policies); manuscripts for the press; old letters that have already passed through the post; pupils' exercises; manuscript horoscopes; copies made by mechanical processes such as mimeography; and petitions to Lok Sabha or Rajya Sabha under their rules.",
          "Writing is limited. A book or greeting card may carry the addressee's name, the sender's name and address, the date and not more than five complimentary words. Invoices and receipts on printed forms may carry the needed entries. Pictures may carry a signature, date and up to five words. Press manuscripts may carry a direction of up to ten words.",
        ],
        points: [
          "Court summons, court notices and police diaries are not allowed at book-packet rates (Note to sub-clause 5)",
          "'Printing' excludes the copying press and the typewriter; 'writing' includes typewriting",
          "Things needed for safe transit, such as rollers, bindings, a pencil in a pocket-book, may go with the contents (Clause 122)",
        ],
        source: "PO Guide Part I, Clauses 120, 122",
        origin: "book",
      },
      {
        kind: "list",
        title: "Prohibitions (Clause 123)",
        items: [
          "No letter or personal communication beyond the writing Clause 120 allows",
          "No card headed 'Postcard' sent open as a book packet",
          "No paper money: unused stamps, currency notes, cheques, bank notes, bills of exchange or any order for payment of money",
          "Allowed exception: one stamped and addressed envelope, post card or wrapper for the reply",
        ],
      },
      {
        kind: "concept",
        title: "Packing: open for examination",
        lead: "Easy to open, no seal to break",
        body: [
          "A book packet goes without a cover, in an unfastened envelope, or in a cover that can be removed without breaking a seal, tearing paper or separating stuck surfaces (Clause 126). Re-sealable adhesive bands are allowed if marked as openable for postal checking.",
          "Today's Book Post rule is the same, with the inscription 'Book Post' on the address side and an envelope between 140 × 90 mm and 353 × 250 mm.",
        ],
        source: "PO Guide Part I, Clause 126 · indiapost.gov.in, Book Post",
        origin: "book",
      },
      {
        kind: "table",
        title: "Limits and penalties of a book packet",
        columns: ["Rule", "PO Guide", "Today (Book Post)"],
        rows: [
          ["Maximum weight", "5 kg; DG may fix a lower limit for any office (Clause 125)", "5 kg"],
          ["Maximum size", "Roll 80 cm, length + twice diameter 100 cm; otherwise 60 × 30 × 30 cm (Clause 124)", "Roll 800 / 1000 mm; otherwise 600 × 300 × 300 mm"],
          ["Minimum size (flat)", "Small items allowed with an address label of at least 16 cm on two adjacent sides, smaller side 4 cm", "140 × 90 mm (± 2)"],
          ["Unpaid / underpaid", "Double postage / double the deficiency (Clause 119)", "—"],
          ["Forbidden contents or wrong packing", "Letter or parcel postage, whichever is less; never under 25 paise (Clause 127(1))", "—"],
          ["Over size or weight", "Returned to sender; postage not refunded (Clause 127(2))", "—"],
          ["Postage", "—", "₹4 first 50 g, ₹3 each further 50 g"],
        ],
        source: "PO Guide Part I, Clauses 119, 124–127 · indiapost.gov.in, Book Post and Domestic Tariff",
      },
      {
        kind: "concept",
        title: "Printed books and periodicals at special rates",
        lead: "Two sub-classes with extra conditions",
        body: [
          "Printed books (Clause 128): marked 'Printed books' outside, no periodical inside, each book wholly or mainly reading matter or pictures, printed, carrying the printer's or publisher's name, no advertisements beyond incidental notices or book lists. The same five-word presentation note is allowed.",
          "Periodicals (Clause 129): registered with the Registrar of Newspapers for India under the Press and Registration of Books Act, 1867, with 'Registered with the Registrar of Newspapers for India under No. …' printed on the first or last page. Clauses 122 to 127 apply to both.",
        ],
        source: "PO Guide Part I, Clauses 128–129",
        origin: "book",
      },
      {
        kind: "compare",
        title: "Periodicals today",
        book: "Registered with the Registrar of Newspapers for India under the Press and Registration of Books Act, 1867 (Clause 129).",
        today: "Periodical Post: covered by the Press and Registration of Periodicals Act, 2023, published in India and registered with the Press Registrar General of India. Books and journals of a scientific, technical or academic nature are excluded. No separate postal registration is needed. A breach is charged as Book Post. Postage depends on the periodical's price: ₹2, ₹4 or ₹8 for the first 100 g.",
        examAnswer: "Quote RNI and the 1867 Act for PO Guide questions; PRGI and the 2023 Act for current-affairs questions.",
        source: "PO Guide Part I, Clause 129 · indiapost.gov.in, Periodical Post",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Gyan Post",
        text: "A newer product for educational books, from 300 g to 5 kg, by surface, trackable: ₹20 up to 300 g and ₹25 for 301–500 g, plus GST. It sits beside Book Post, it does not replace it.",
      },
    ],
  },

  /* ───────────────────────────── 2.7 ───────────────────────────── */
  {
    heading: "7. Pattern and sample packets",
    source: "PO Guide Part I, Clauses 130–135",
    blocks: [
      {
        kind: "para",
        text: "These carried genuine trade patterns or samples with no saleable value, with or without book-packet matter. Writing is limited to the sender's and addressee's names and addresses, a trade mark, numbers, prices and indications of weight, size or quantity (Clause 131(1)). Natural-history specimens (dried plants, preserved animals, geological samples) go at the same rate if not sent for trade (Clause 131(2)).",
      },
      {
        kind: "factgrid",
        title: "Pattern and sample packet figures",
        facts: [
          { label: "Maximum weight", value: "2 kg" },
          { label: "Size limits", value: "As book packet" },
          { label: "Unpaid", value: "Double postage" },
          { label: "Cash prepayment", value: "Min 500 packets" },
        ],
        source: "PO Guide Part I, Clauses 130, 132, 135",
      },
      {
        kind: "steps",
        title: "Packing by type of contents (Clause 133)",
        items: [
          { title: "Ordinary samples", text: "No cover, a cover open at both ends, or an unfastened envelope." },
          { title: "Seeds and drugs", text: "Boxes or bags fastened so they open easily; air-tight cases allowed if the sender certifies the contents with full signature or a business stamp." },
          { title: "Glass and fragile goods", text: "Boxes of metal, wood or strong corrugated board." },
          { title: "Liquids and oils", text: "Hermetically sealed container inside a strong box with sawdust or cotton enough to absorb a leak." },
          { title: "Fatty substances", text: "Inner box or bag inside a second box of wood, metal or thick leather." },
          { title: "Dry powders", text: "Cardboard box inside a linen or parchment bag." },
          { title: "Live bees", text: "Boxes built to prevent danger and let the contents be seen." },
        ],
        source: "PO Guide Part I, Clause 133",
      },
      {
        kind: "callout",
        tone: "caution",
        title: "Penalty (Clause 134)",
        text: "Forbidden contents, over size or weight, or wrong packing: letter or parcel postage, whichever is less. But a packet of fragile goods, liquids, fats, powders or bees packed wrongly is not forwarded at all.",
      },
      {
        kind: "compare",
        title: "Still a product?",
        book: "A separate class with its own rate (Clauses 97, 130–135).",
        today: "Pattern and sample packets are not among the domestic mail products India Post lists today.",
        examAnswer: "Learn the Guide's rules; they are still asked as PO Guide questions.",
        source: "indiapost.gov.in, Domestic Mail Services",
      },
    ],
  },

  /* ───────────────────────────── 2.8 ───────────────────────────── */
  {
    heading: "8. Literature for the Blind",
    source: "PO Guide Part I, Clauses 136–138 · Post Office Regulations, 2024",
    blocks: [
      {
        kind: "para",
        text: "Braille or other special-type material for the use of blind people travels free of postage. The Guide also exempts it from the registration fee, the acknowledgement fee and the fee for an attested copy of the receipt (Clause 136(1)). It goes by surface; for air, the airmail charge for packets must be paid (Clause 136(2)).",
      },
      {
        kind: "list",
        title: "Conditions (Clause 137)",
        items: [
          "Only specially impressed material; no ordinary writing or print except the title, table of contents and a key to the special type",
          "No enclosure except a label for returning the packet",
          "Marked 'Literature for the Blind' outside, with the sender's name and address",
          "No cover, or a cover open at both ends that is easy to remove",
          "Not over 7 kg; same size limits as book packets",
        ],
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Recordings count too",
        text: "Plates with raised writing, sound records, discs, films, tapes and wires carrying spoken messages for the blind are treated as blind literature when sent by or to an officially recognised institution for the blind (Clause 137, Explanation; same today).",
      },
      {
        kind: "callout",
        tone: "caution",
        title: "Penalty (Clause 138)",
        text: "If a condition is broken, the packet is charged letter or parcel postage, whichever is less, unless it qualifies as an ordinary packet.",
      },
    ],
  },

  /* ───────────────────────────── 2.9 ───────────────────────────── */
  {
    heading: "9. Registered newspapers",
    source: "PO Guide Part I, Clauses 139–144 · Post Office Regulations, 2024",
    blocks: [
      {
        kind: "quote",
        label: "Clause 139 — Definition of a newspaper",
        text: "Every publication, consisting wholly or in great part of political or other news or of articles relating thereto, or to other current topics, with or without advertisements, shall be deemed a newspaper, subject to the following conditions, namely: (1) that it is published in numbers at intervals of not more than thirty one days; and (2) that it has a bonafide list of subscribers.",
        decode: "Mostly news or current affairs, published at least once every 31 days, with real subscribers. A supplement counts as part of the paper only if it carries the same date and has the title and date printed at the top of each page.",
        source: "PO Guide Part I, Clause 139",
      },
      {
        kind: "steps",
        title: "Registration in the Guide (Clauses 140–142)",
        items: [
          { title: "Apply to the Division", text: "The proprietor, manager or publisher applies to the Supdt./Sr. Supdt. of Post Offices of the division where the paper is published, with 2 copies and a magistrate's certificate under the Press and Registration of Books Act, 1867." },
          { title: "Number assigned", text: "The Head of the Division assigns a registration number prefixed with the initial letter of the postal circle." },
          { title: "Print the number", text: "'Registered' and the number are printed on the first or last page, never on the wrapper." },
          { title: "Fixed posting days", text: "Posted at the window or door of the chosen office on the days fixed. Changing the days needs 3 clear days' notice. Papers posted in letter boxes do not get the concession." },
          { title: "Validity", text: "The first registration lasts till 31 December of the calendar year after the one in which it was made; each renewal lasts one calendar year." },
          { title: "Renewal", text: "Apply at least one month before expiry with 2 copies. No renewal fee, but a late fee of Rs 5. If registration lapses, the paper pays book-packet rates until renewed." },
        ],
        source: "PO Guide Part I, Clauses 140–142",
      },
      {
        kind: "concept",
        title: "Packets of newspapers and posting without stamps",
        lead: "Bulk copies go to agents; big publishers post on credit",
        body: [
          "A packet holding several copies of the same issue goes to the paper's local agent and is delivered at the window, not at a residence, marked 'To be delivered at window'. Agents need not rent a post box for this (Clause 143).",
          "A paper posting more than 500 copies at a time (100 if each copy carries only a 5-paise stamp) may post without stamps under a licence from the Head of the Circle. It deposits one month's postage as security, prints 'Licensed to post without pre-payment' under the registration number, and pays bills raised on the 16th and the 1st within 7 days. The licence is revocable on 7 days' notice, and the DG's decision on disputes is final (Clause 144).",
        ],
        source: "PO Guide Part I, Clauses 143–144",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Not every insert is a supplement",
        text: "A paper carrying an advertiser's leaflet, an order form or prospectus with an application form, or a printed circular written as a personal letter is charged as a book packet (Clause 139, Note). A paper that fails any registered-newspaper condition is still accepted, at book-packet or periodical rates (Clause 141, Note 2).",
      },
      {
        kind: "compare",
        title: "Registered newspapers today",
        book: "Defined by the Post Office Act and registered with the Supdt./Sr. Supdt. under the 1867 Act (Clauses 139–141).",
        today: "Eligible only if covered by the definition of 'newspaper' in the Press and Registration of Periodicals Act, 2023, published in India and registered with the Press Registrar General of India; procedure by administrative instructions. A DoP letter of 27 March 2026 states that only weekly publications sent in loosely folded bundles are treated as newspapers for the concessional tariff. Postage: 25 paise up to 50 g for a single copy.",
        examAnswer: "Quote the 31-day rule for PO Guide questions; quote the 2023 Act and PRGI for current questions.",
        source: "indiapost.gov.in, Registered Newspaper · DoP F. No. 27-19/2019-PO dated 27.03.2026",
      },
    ],
  },

  /* ───────────────────────────── 2.10 ───────────────────────────── */
  {
    heading: "10. Special services printed in the Guide",
    source: "PO Guide Part I, Clauses 113–118",
    blocks: [
      {
        kind: "para",
        text: "Between post cards and book packets the Guide prints three services. They are not classes of article, but they ride on letter-mail articles and are asked as PO Guide questions.",
      },
      {
        kind: "table",
        title: "Three services at a glance",
        columns: ["Service", "What it gives", "Key conditions"],
        rows: [
          ["Recorded Delivery (113)", "Delivery under receipt; intimation to sender if 'IS' fee paid", "All registrable classes except parcels; record of posting on Form RD-1; complaint within 2 months; no compensation; not treated as registered"],
          ["Quick Mail Service (114–115)", "Fastest disposal of first-class mail between capitals and important towns, air-lifted where useful, no extra charge", "PIN at the end of the address; posted in the yellow-striped QMS box before clearance; fully prepaid"],
          ["Business Reply (116–118)", "Client replies without a stamp; addressee pays postage plus 10 paise", "Permit from the Head of the Division; two thick vertical lines and 'No postage stamp necessary if posted in India'; cards not folded; envelopes always enclosed with other matter"],
        ],
        source: "PO Guide Part I, Clauses 113–118",
      },
      {
        kind: "factgrid",
        title: "Business Reply permit fee (Clause 117)",
        facts: [
          { label: "Apr–Jun", value: "Rs 100" },
          { label: "Jul–Sep", value: "Rs 75" },
          { label: "Oct–Dec", value: "Rs 50" },
          { label: "Jan–Mar", value: "Rs 25" },
        ],
        source: "PO Guide Part I, Clause 117(2) · renewal Rs 100 in March; valid to 31 March",
      },
      {
        kind: "callout",
        tone: "caution",
        title: "Breach of Business Reply rules",
        text: "Any breach of Clause 117 makes the card or envelope an unpaid letter (Clause 118). If the permit is not renewed in time, there is no grace period.",
      },
    ],
  },

  /* ───────────────────────── Quick-recall vault ───────────────────────── */
  {
    heading: "11. Memorize — quick-recall vault",
    source: "PO Guide Part I, Clauses 97–144 · Regulations, 2024",
    blocks: [
      { kind: "diagram", diagramId: "ch02-class-limits" },
      { kind: "diagram", diagramId: "ch02-penalty-map" },
      {
        kind: "factgrid",
        title: "Numbers worth one mark each",
        facts: [
          { label: "Inland classes (Guide)", value: "10" },
          { label: "Complimentary words", value: "5" },
          { label: "Press manuscript direction", value: "10 words" },
          { label: "Newspaper interval", value: "≤ 31 days" },
          { label: "Change of posting days", value: "3 days' notice" },
          { label: "Newspaper renewal late fee", value: "Rs 5" },
          { label: "Stamp-free newspaper posting", value: "> 500 copies" },
          { label: "Open panel", value: "10 × 3.5 cm" },
        ],
        source: "Clauses 97, 105, 120, 139, 140, 142, 144",
      },
      {
        kind: "table",
        title: "Current postage (Schedule I)",
        columns: ["Article", "Rate"],
        rows: [
          ["Letter", "₹5 first 20 g · ₹5 each further 20 g"],
          ["Letter card", "₹2.50"],
          ["Post card", "50 paise"],
          ["Book Post", "₹4 first 50 g · ₹3 each further 50 g"],
          ["Periodical Post", "₹2 / ₹4 / ₹8 first 100 g by price band"],
          ["Literature for the Blind", "Free"],
          ["Registered newspaper (single copy)", "25 paise up to 50 g · 50 paise up to 100 g · 20 paise each further 100 g"],
        ],
        source: "indiapost.gov.in, Domestic Tariff (Schedule I, Post Office Regulations, 2024)",
      },
    ],
  },

  /* ───────────────────────── Worked counter cases ───────────────────────── */
  {
    heading: "12. Worked counter cases",
    source: "Applied from PO Guide Part I and Schedule I",
    blocks: [
      {
        kind: "steps",
        title: "Case 1 · A 45 g letter posted with ₹5 in stamps",
        items: [
          { title: "Postage due", text: "45 g is three 20 g steps (20 + 20 + 5), so ₹5 × 3 = ₹15." },
          { title: "Deficiency", text: "₹15 − ₹5 paid = ₹10." },
          { title: "Charge on delivery", text: "Double the deficiency: ₹20 (Clause 101)." },
        ],
      },
      {
        kind: "steps",
        title: "Case 2 · A post card with a small photo pasted on the back",
        items: [
          { title: "Is it allowed?", text: "A thin photograph completely adhering to the card is allowed on the back or the left half (Clause 111(3)(d))." },
          { title: "Result", text: "It goes as a post card. If the photo is loose or the card is put inside an envelope, it becomes a letter." },
        ],
      },
      {
        kind: "steps",
        title: "Case 3 · A sealed envelope marked 'Book Packet' holding printed brochures",
        items: [
          { title: "Contents", text: "Printed brochures are permitted book-packet matter." },
          { title: "Packing", text: "The envelope is sealed, so it cannot be examined (Clause 126)." },
          { title: "Result", text: "Charged letter or parcel postage, whichever is less, minus the postage paid; never under 25 paise (Clause 127(1))." },
        ],
      },
      {
        kind: "steps",
        title: "Case 4 · A 6 kg carton of books posted as a book packet",
        items: [
          { title: "Check the limit", text: "Book packets may not exceed 5 kg (Clause 125)." },
          { title: "Result", text: "Returned to the sender; the postage is not refunded (Clause 127(2)). Advise sending it as a parcel instead." },
        ],
      },
    ],
  },

  /* ───────────────────────── Exam traps ───────────────────────── */
  {
    heading: "13. Exam traps & common mistakes",
    source: "PO Guide Part I, Clauses 97–144",
    blocks: [
      {
        kind: "list",
        ordered: true,
        items: [
          "Registered newspapers are second-class mail, sorted with first-class mail. They are not first class.",
          "'Unpaid' means double the full postage; 'underpaid' means double the shortfall. Do not double the full rate for an underpaid article.",
          "A post card or letter card that breaks a rule is taxed as a letter, not returned. A book packet that is too big or heavy is returned, not taxed.",
          "Book, sample and blind packets with forbidden contents pay letter OR parcel postage, whichever is LESS.",
          "Five complimentary words on a book packet; ten words of direction on a press manuscript. Do not swap them.",
          "Blind literature is free of postage but not of the air surcharge.",
          "A book packet may carry one stamped, addressed reply envelope or card. That alone does not make it 'paper money'.",
          "2 kg letter and 3 g letter card are the Guide's figures; 500 g and 5 g are today's. Read which source the question uses.",
          "Newspaper registration has no fee and no renewal fee; only a Rs 5 late fee for a late renewal application.",
        ],
      },
    ],
  },

  /* ───────────────────────── Recap ───────────────────────── */
  {
    heading: "14. Chapter recap",
    source: "PO Guide Part I · Regulations, 2024",
    blocks: [
      {
        kind: "list",
        items: [
          "Ten inland classes in the Guide; the contents decide the class.",
          "First class: letter, letter card, post card, flown under All-up with no surcharge. Everything else in the letter mail is second class.",
          "Letters may go unpaid at double postage; today a letter may weigh up to 500 g.",
          "Letter cards: nothing enclosed or attached. Post cards: nothing folded or cut; only the listed attachments.",
          "Book packets stay open for examination and carry no personal letter; 5 kg limit.",
          "Blind literature is free, by surface, up to 7 kg.",
          "Registered newspapers: news, at most every 31 days, real subscribers, registered with the division; today under the 2023 Act and PRGI.",
        ],
      },
    ],
  },

  /* ───────────────────────── Practice ───────────────────────── */
  {
    heading: "15. Practice set with solutions",
    source: "PO Guide Part I, Clauses 97–144",
    blocks: [
      { kind: "qa", question: "Which of these is first-class mail? (a) Book packet (b) Registered newspaper (c) Letter card (d) Blind literature packet", answer: "(c) Letter card. Letters, letter cards and post cards are first class; the rest are second class.", source: "Clause 98(1)" },
      { kind: "qa", question: "An unpaid letter that needed ₹10 postage arrives. What is charged on delivery? (a) ₹10 (b) ₹15 (c) ₹20 (d) ₹5", answer: "(c) ₹20. An unpaid letter is charged double the postage.", source: "Clause 101(1)" },
      { kind: "qa", question: "A letter card is posted with a ₹10 note inside. How is it treated? (a) Returned to sender (b) Treated as a letter and charged double the deficiency at letter rate (c) Sent free (d) Destroyed", answer: "(b) Nothing may be enclosed in a letter card; on breach it is taxed as a letter at double the deficiency.", source: "Clause 108" },
      { kind: "qa", question: "How many complimentary words may be written in a book sent as a book packet? (a) Three (b) Five (c) Ten (d) None", answer: "(b) Five, along with names, address and date.", source: "Clauses 120(1)(a), 128(1)(ii)" },
      { kind: "qa", question: "A book packet weighs 5.4 kg. What happens? (a) Charged letter postage (b) Charged parcel postage (c) Returned to sender without refund of postage (d) Sent with a surcharge", answer: "(c) An over-weight or over-size book packet is returned and the postage is not refunded.", source: "Clause 127(2)" },
      { kind: "qa", question: "What is the maximum weight of a blind literature packet? (a) 2 kg (b) 5 kg (c) 7 kg (d) 10 kg", answer: "(c) 7 kg, in the Guide and today.", source: "Clause 137(d) · Regulations, 2024" },
      { kind: "qa", question: "A newspaper qualifies for registration if it is published at intervals of not more than: (a) 7 days (b) 15 days (c) 31 days (d) 90 days", answer: "(c) 31 days, with a bona fide list of subscribers.", source: "Clause 139" },
      { kind: "qa", question: "Who can register the reply half of a reply post card? (a) The original sender (b) The addressee replying (c) Nobody (d) Only the postmaster", answer: "(b) The original sender cannot register the reply half; the addressee who posts it back can.", source: "Clause 111(4)" },
      { kind: "qa", question: "What is the maximum size of an open (cut-out) panel in an envelope? (a) 8 × 3 cm (b) 10 × 3.5 cm (c) 12 × 4 cm (d) 10 × 5 cm", answer: "(b) 10 cm × 3.5 cm, running along the length.", source: "Clause 105(1)(a)" },
      { kind: "qa", question: "Under current regulations, what is the maximum weight of a letter? (a) 2 kg (b) 1 kg (c) 500 g (d) 20 g", answer: "(c) 500 grams.", source: "Post Office Regulations, 2024 · indiapost.gov.in, Letter" },
      { kind: "qa", question: "A Business Reply permit is taken in November. What fee is paid? (a) Rs 100 (b) Rs 75 (c) Rs 50 (d) Rs 25", answer: "(c) Rs 50 for the October–December quarter.", source: "Clause 117(2)" },
      { kind: "qa", question: "Which Act and authority govern Periodical Post today? (a) 1867 Act, RNI (b) 2023 Act, Press Registrar General of India (c) Post Office Act 1898, DG Posts (d) None", answer: "(b) The Press and Registration of Periodicals Act, 2023, with registration by the Press Registrar General of India.", source: "indiapost.gov.in, Periodical Post" },
    ],
  },
];
