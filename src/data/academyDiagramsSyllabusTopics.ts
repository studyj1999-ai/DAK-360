import type { ChapterVisualPack } from "./academyDiagrams";

/**
 * DAK 360 — syllabus-topic visual packs (single-layer deepening)
 * ─────────────────────────────────────────────────────────────────────
 * One pack per thin Paper II topic of the MTS / Postman / Mail Guard
 * syllabus map, each carrying exactly one recall diagram referenced by
 * that topic's drill section in academySyllabusMts.ts. Because the packs
 * are keyed by the topic chapter ids (never by a source chapter id), no
 * diagram here can be woven into another topic's classic tail, and each
 * illustration renders exactly once — immediately after the concept it
 * explains.
 *
 * Facts policy: every label, sub-label and caption below restates only
 * what the source material already teaches — Postal Manual Vol VI Part
 * III (2021) Rules 86–104 and 89(5), 92–93 and the earlier edition's
 * Rule 109 for the delivery topics; Postal Manual Vol VII Rules 21–23,
 * 39, 41, 46, 115, 137 and 142 for the set topics; PO Guide Part I
 * Clauses 39, 50–53, 72–73 and 89–91 with the 2024 Regulations
 * (regulations 51, 62–63, 65(2), 69) for the Guide topics. No figures,
 * form numbers or rule numbers are invented.
 */
export const visualPacksSyllabusTopics: ChapterVisualPack[] = [
  {
    chapterId: "mts-p2-vol6-a-head-postman",
    diagrams: [
      {
        kind: "hierarchy",
        id: "vol6a-head-postman-five-jobs",
        title: "Rule 86 — the head postman's five jobs",
        caption: "The enumeration the examiner scores: five duties, one mark each.",
        tone: "teal",
        root: { label: "Head Postman", sub: "Rule 86 — the larger offices" },
        branches: [
          {
            label: "Money link",
            sub: "Treasury, sub-treasury, Bank, town Sub-Offices",
            children: [{ label: "Carries money to and from" }, { label: "Signs A.C.G. 2 on payments in" }],
          },
          {
            label: "Second-chance round",
            sub: "Unclaimed and refused articles",
            children: [{ label: "Taken out again in his hands" }],
          },
          {
            label: "Substitute",
            sub: "For any temporarily absent postman",
            children: [{ label: "Takes up the work of the absent man" }],
          },
          {
            label: "Escort",
            sub: "Ordered by the postmaster",
            children: [{ label: "High-value insured and e-M.O. rounds" }],
          },
          {
            label: "Tester",
            sub: "When he can be spared",
            children: [{ label: "Minor complaints, e-M.O. verification" }, { label: "Testing postmen and letter-box attendants" }, { label: "NDC duty where NDCs work in a Head Office" }],
          },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-vol6-b-knowledge-of-postal-business",
    diagrams: [
      {
        kind: "hierarchy",
        id: "vol6b-knowledge-standard",
        title: "Rule 87 — the knowledge standard",
        caption: "What every postman must know, fill, describe and carry — the rule's five branches.",
        tone: "violet",
        root: { label: "The knowledge standard", sub: "Rule 87 — measured at the doorstep" },
        branches: [
          {
            label: "Know by heart",
            children: [{ label: "Inland postage rates" }, { label: "e-M.O. commission" }, { label: "Insurance charges" }, { label: "Registration fee" }],
          },
          {
            label: "Fill correctly",
            children: [{ label: "e-M.O. forms" }, { label: "V.P. forms" }, { label: "The forms the public ordinarily deals with" }],
          },
          {
            label: "Describe",
            children: [{ label: "Savings bank certificate — features and advantages" }, { label: "e-M.O. registration — features and advantages" }],
          },
          {
            label: "Carry the kit",
            children: [{ label: "P.O. Pocket Guide — personal copy" }, { label: "The chapter in the regional language" }, { label: "Both made over to the relieving official" }],
          },
          {
            label: "Modern lines",
            children: [{ label: "Mobile Banking rendered in the field" }, { label: "Postman Mobile Application after CSI integration" }],
          },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-vol6-c-supply-of-forms",
    diagrams: [
      {
        kind: "flow",
        id: "vol6c-vp-forms-bag",
        title: "Rule 88 — the value-payable forms in the bag",
        caption: "The rule in the three words the examiner quotes: small stock, postman bag, when required.",
        tone: "amber",
        steps: [
          { label: "Carry", sub: "A small stock of V.P. system forms, in the postman bag" },
          { label: "Proceed", sub: "On his beat, with the forms travelling with him" },
          { label: "Supply", sub: "To the public, when required on the round" },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-vol6-f-address-to-be-noted",
    diagrams: [
      {
        kind: "compare",
        id: "vol6f-address-disciplines",
        title: "Rule 90 — must, never receives, never transfers",
        caption: "The three disciplines of the issue counter in one picture.",
        tone: "rose",
        columns: [
          {
            label: "Must",
            sub: "The notation",
            rows: [
              "Note the addressee's name on the article",
              "In every case where he cannot read the language of the address",
              "His own reading list — the baseline against mis-delivery",
            ],
          },
          {
            label: "Never receives",
            sub: "Another beat's articles",
            rows: [
              "Not articles for persons in another postman's beat",
              "One exception: a deposit article for enquiry",
              "The exception separately noted in his book",
            ],
          },
          {
            label: "Never transfers",
            sub: "Between postmen",
            rows: [
              "No transfer without the delivery Assistant's permission",
              "Especially articles brought back undelivered",
            ],
          },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-vol6-g-damaged-articles",
    diagrams: [
      {
        kind: "compare",
        id: "vol6g-damage-timing",
        title: "Rule 91 — timing decides whose problem a torn parcel is",
        caption: "The same tear, two careers: reported at the issue counter it is the office's affair; discovered later, the postman's to explain.",
        tone: "orange",
        columns: [
          {
            label: "Spotted at the issue counter",
            sub: "Before signing",
            rows: [
              "Brought at once to the notice of the postmaster",
              "The damage is the office's affair",
              "A remark goes into the Postman's Book",
              "The round leaves without a dispute",
            ],
          },
          {
            label: "Discovered after acceptance",
            sub: "Signed for without comment",
            rows: [
              "The postman has already accounted for the article",
              "The damage reads as the postman's doing",
              "Insured articles take special care throughout",
            ],
          },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-vol6-i-book-of-receipts-intimations",
    diagrams: [
      {
        kind: "flow",
        id: "vol6i-rp53-cycle",
        title: "Form R.P. 53 — the second book's four beats",
        caption: "Rule 93 runs in four beats: entered before the round, written by the postman himself, delivered, signed in the book.",
        tone: "teal",
        steps: [
          { label: "Enter", sub: "Before the beat — by the postmaster, registration, parcel or e-M.O. Assistant" },
          { label: "Write", sub: "The postman writes the addressee's or payee's name and address himself" },
          { label: "Deliver", sub: "Intimations and notices — with receipts and acknowledgments where due" },
          { label: "Sign", sub: "The addressee's or payee's signature taken in the book, against the entry" },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-vol6-n-insured-to-minors",
    diagrams: [
      {
        kind: "flow",
        id: "vol6n-minor-three-beats",
        title: "Rule 99 — three prepositions, one delivery",
        caption: "The insured article for a minor: delivered to the minor, in the presence of the caretaker, attested by the caretaker.",
        tone: "fuchsia",
        steps: [
          { label: "TO the minor", sub: "Always delivered to the minor himself — never to the caretaker instead" },
          { label: "IN THE PRESENCE OF", sub: "The person in whose care the minor is living at the time" },
          { label: "ATTESTED BY", sub: "That caretaker attests the minor's signature or thumb-impression" },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-vol6-p-emo-to-minors",
    diagrams: [
      {
        kind: "matrix",
        id: "vol6p-emo-minor-situations",
        title: "Rule 102 — the three situations and their payees",
        caption: "The payee follows the minor's situation, not his name — the examiner swaps the payee in each.",
        tone: "violet",
        columns: ["The minor's situation", "Who is paid", "What is required"],
        rows: [
          {
            label: "Living with parent or lawful guardian",
            sub: "Under years of discretion",
            cells: ["The parent or guardian", "Signs the e-M.O. on behalf of the minor"],
          },
          {
            label: "No guardian can be ascertained",
            sub: "Under years of discretion",
            cells: ["The person in whose care and custody the minor is", "An agreement of indemnity — no bond, no payment"],
          },
          {
            label: "Old enough to understand",
            sub: "The nature of the transaction",
            cells: ["The minor himself", "Signature taken directly"],
          },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-vol6-q-lunatics",
    diagrams: [
      {
        kind: "matrix",
        id: "vol6q-who-may-receive",
        title: "Rules 103–104 — who may receive, case by case",
        caption: "Only the court-appointed Manager receives; every other class is returned under proper advice.",
        tone: "rose",
        columns: ["The case", "Who receives or is paid", "The rule"],
        rows: [
          {
            label: "Adjudged lunatic with court-appointed Manager",
            cells: ["The Manager", "Rule 104, class (i) — the only class that receives"],
          },
          {
            label: "Adjudged, no Manager appointed",
            cells: ["Nobody", "Returned to sender or remitter under proper advice"],
          },
          {
            label: "Committed to a Government asylum or mental hospital",
            cells: ["Nobody", "Returned under proper advice"],
          },
          {
            label: "No steps taken under the Act",
            cells: ["Nobody", "Returned whenever unsoundness of mind is suspected"],
          },
          {
            label: "Leprosy patient in an asylum, fingers lost",
            cells: ["The head of the Institution", "Rule 103 — signs on the payee's behalf"],
          },
          {
            label: "Without hands or fingers, living with family",
            cells: ["The responsible person he resides with", "Rule 103 — before an independent responsible witness"],
          },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-vol7-c-stationery",
    diagrams: [
      {
        kind: "flow",
        id: "vol7c-stationery-cycle",
        title: "Rule 23 — the stationery cycle",
        caption: "From the Superintendent's rate list to the sealed spare bag: a day's stock in the hand, the month's balance under lock.",
        tone: "emerald",
        steps: [
          { label: "Rate list", sub: "The Superintendent fixes each set's quantities" },
          { label: "Month's draw", sub: "On the 1st, against a receipt in the stationery register" },
          { label: "Day's stock", sub: "Given out at the start of each day's work" },
          { label: "Balance sealed", sub: "Spare bag closed and deposited with the Record Officer" },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-vol7-g-cage-tb",
    diagrams: [
      {
        kind: "flow",
        id: "vol7g-cage-tb-beats",
        title: "Rule 41 — opening the Cage T.B. in four beats",
        caption: "Examine the outside, open, check against the mail list, take delivery — and the key never rides inside the cage.",
        tone: "orange",
        steps: [
          { label: "Examine the outside", sub: "The HSA checks the seal and the fastening for tampering" },
          { label: "Open the cage", sub: "Only after the outside is satisfied" },
          { label: "Check the inside", sub: "Seals, cords, labels and condition — every bag against the mail list" },
          { label: "Take delivery", sub: "The bags are taken delivery of" },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-vol7-k-final-duties",
    diagrams: [
      {
        kind: "flow",
        id: "vol7k-final-duties-drill",
        title: "Rule 115 — the drill before the door",
        caption: "The trip ends twice, in the van and in the office; the examiner asks the sequence.",
        tone: "teal",
        steps: [
          { label: "Examine", sub: "Fittings, lamps, everything in the van — nothing damaged or lost" },
          { label: "Restore", sub: "Stamps, seals and books back into the portfolio" },
          { label: "Bag the empties", sub: "Empty bags in the bag provided; label and seal it" },
          { label: "Give out the mails", sub: "At a changing station, made over to the relieving set with the sectional mail list" },
          { label: "Secure", sub: "Office: check the List of Articles, put away the kit, lock up — or hand over" },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-guide-e-change-of-address",
    diagrams: [
      {
        kind: "flow",
        id: "guidee-change-of-address-key",
        title: "Clauses 72–73 — the customer's side of the handshake",
        caption: "Written instructions at both offices, kept simple, valid three months — the key that unlocks redirection.",
        tone: "amber",
        steps: [
          { label: "In writing", sub: "At the office being left and the one being moved to — money orders covered too" },
          { label: "Simple and direct", sub: "Complicated, conditional or tour-programme instructions are ignored" },
          { label: "Three months", sub: "Valid unless renewed — regulation 69 keeps the limit today" },
          { label: "Leaving India", sub: "A longer period may be specified — the one exception" },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-guide-b-refusal",
    diagrams: [
      {
        kind: "compare",
        id: "guideb-accept-or-refuse",
        title: "Clause 50's two doors — accept or refuse",
        caption: "At every door where money is due, the addressee stands at one of two doors. Each column is one complete answer.",
        tone: "rose",
        columns: [
          {
            label: "Accepts the article",
            sub: "Clause 50 · regulation 63",
            rows: [
              "Pays the amount marked upon it",
              "Overcharge complaint — to the delivery-office postmaster, before the article is opened (Clause 51)",
              "Accepted, then unpaid — recovered like a fine; other articles may be withheld, except On India Government Service (Clause 52)",
              "Malicious unpaid mail — Head of the Circle may remit; SPOs and First Class Postmasters up to Rs. 10 (Clause 53)",
            ],
          },
          {
            label: "Refuses the article",
            sub: "Clause 50 · regulation 62",
            rows: [
              "Pays nothing at all",
              "'Refused' written across the cover — by the postman himself",
              "Returns at once, direct, to the office of posting for delivery to the sender",
              "Sender not found there — then to the Returned Letter Office",
              "International item — back to the foreign post office (regulation 62(3))",
            ],
          },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-guide-f-deceased",
    diagrams: [
      {
        kind: "flow",
        id: "guidef-deceased-decision",
        title: "Clause 89 — the four gates to a near relative",
        caption: "An article for a dead person starts as unclaimed; it reaches a relative only through the postmaster's four checks.",
        tone: "violet",
        steps: [
          { label: "Deceased addressee", sub: "Treated as an unclaimed article — the default (regulation 51)" },
          { label: "Gate 1 — Uninsured", sub: "An insured article never leaves on discretion" },
          { label: "Gate 2 — Nothing valuable", sub: "Must not appear to contain valuable property" },
          { label: "Gate 3 — Title clear", sub: "No doubt that the near relative is entitled" },
          { label: "Gate 4 — No dispute", sub: "No counter-claimant, no likelihood of dispute" },
          { label: "All four pass", sub: "Postmaster delivers to the near relative — any fails: Head of the Circle" },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-guide-g-detention",
    diagrams: [
      {
        kind: "hierarchy",
        id: "guideg-who-waits",
        title: "Clause 90 — who waits, and where",
        caption: "Letters are protected; the heavier mail waits — at the office of posting up to one day, at the office of delivery till the next delivery.",
        tone: "teal",
        root: { label: "Clause 90", sub: "When heavier mail would delay the letters" },
        branches: [
          {
            label: "Never waits",
            sub: "What the clause protects",
            children: [
              { label: "Letters", sub: "Never held back for heavier mail" },
              { label: "Registered newspapers", sub: "Expressly excluded from detention" },
            ],
          },
          {
            label: "Waits at the office of posting",
            sub: "Up to one day",
            children: [
              { label: "Book packets" },
              { label: "Pattern and sample packets" },
              { label: "Parcels" },
            ],
          },
          {
            label: "Waits at the office of delivery",
            sub: "Till the next delivery — parcels excepted",
            children: [
              { label: "Book packets" },
              { label: "Pattern and sample packets" },
              { label: "Parcels — the exception: not held over at delivery" },
            ],
          },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-guide-h-rural-facilities",
    diagrams: [
      {
        kind: "flow",
        id: "guideh-registered-on-the-road",
        title: "Clause 91 — a registered letter booked on the road",
        caption: "The facility that needs every step in order: from the farmer's hand to the office's dispatch, all on the village beat.",
        tone: "emerald",
        steps: [
          { label: "Tendered on the round", sub: "A registered letter or post card handed to the village postman" },
          { label: "Booked in the field", sub: "The postman accepts it for dispatch — no journey to the office needed" },
          { label: "Receipt issued", sub: "Every booking gets its receipt — the transaction's proof" },
          { label: "Back to the office", sub: "The article rides in the bag; the counter has already moved" },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-vol6-d-sale-of-stamps",
    diagrams: [
      {
        kind: "flow",
        id: "vol6d-stamp-imprest-cycle",
        title: "Rule 109 — the imprest that never grows",
        caption: "The stamp stock's value stays constant: whatever goes out as stamps comes back as cash, and cash becomes stamps again.",
        tone: "orange",
        steps: [
          { label: "Treasurer supplies", sub: "M.O. forms, low-denomination stamps, post cards, letter cards, embossed envelopes" },
          { label: "Receipt in the memo", sub: "Of stamp advances, against the entry of the postman's name" },
          { label: "Sold on the round", sub: "The amount per postman fixed by the postmaster" },
          { label: "Cash made over", sub: "On return, the money realised goes back to the treasurer" },
          { label: "Equal fresh stock", sub: "Forms and stamps equal in value to the cash received" },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-vol6-h-receipts-for-articles",
    diagrams: [
      {
        kind: "flow",
        id: "vol6h-rounds-proof",
        title: "Rule 92 — the round's proof, taken before the round",
        caption: "Sign, write in words, sign again: the office's proof is complete before the bag leaves.",
        tone: "rose",
        steps: [
          { label: "Articles made over", sub: "Registered mail on R.P. 33, parcels on R.P. 8 — or the delivery slips in use" },
          { label: "The postman signs", sub: "For what he takes out" },
          { label: "Writes the totals in words", sub: "Number of articles, parcel postage, customs duty, V.P. amounts — his own hand" },
          { label: "Postage account signed", sub: "The unpaid letter mail, total in words and figures" },
          { label: "The round may begin", sub: "The caps on value — Rs. 500 per insured article, the aggregate ladder — already fixed" },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-vol6-r-village-postman",
    diagrams: [
      {
        kind: "flow",
        id: "vol6r-visit-book-round",
        title: "Rule 89(5) — the beat crosses village limits",
        caption: "Two books and a condition: the visit book that begins with the beat, the receipt book that waits for the Superintendent.",
        tone: "amber",
        steps: [
          { label: "Beat extends beyond one town or village", sub: "The trigger of Rule 89(5)" },
          { label: "Visit book Ms. 86 added", sub: "Kept besides the postman's book Ms. 27" },
          { label: "Each village signs", sub: "The day's proof that the round happened" },
          { label: "Superintendent so directs", sub: "The receipt book arrives — registered letters booked on the road" },
          { label: "The walking counter opens", sub: "With the rural stock of Clause 91, the village has its post office" },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-vol7-b-portfolio",
    diagrams: [
      {
        kind: "compare",
        id: "vol7b-two-containers",
        title: "Rules 21–22 — the two containers of a set",
        caption: "The locked toolbox and the sweep-and-seal stock: different kits, one custody discipline.",
        tone: "violet",
        columns: [
          {
            label: "The portfolio",
            sub: "Rule 22 — the working kit",
            rows: [
              "Locked, with the section's designation and the set's number painted on",
              "Work papers, stamps and seals, writing materials, First Aid Box",
              "The books of Rule 21 — sorting list, guidance book, Due Mail List, Order Book",
              "Personal custody of the HSA or Mail Guard — always (Rule 22(3))",
              "Locking means provided at headquarters and the outstation",
            ],
          },
          {
            label: "The sealed bag",
            sub: "Rule 22(2), (4) — the sweep-and-seal kit",
            rows: [
              "Sweeping brush, labels for bags, jute and ball twine",
              "Seal holders, wooden blocks, sealing wax, stamp brush",
              "Late fee notice board, covers",
              "Travels with the set beside the portfolio",
              "Both containers move under a remark on the mail list — never in the total",
            ],
          },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-vol7-e-mail-abstract",
    diagrams: [
      {
        kind: "flow",
        id: "vol7e-balance-the-abstract",
        title: "Rule 46 — completing the mail abstract",
        caption: "Due figures first, the trip's actuals next, the unusual last — and both parts proved before the form leaves the set.",
        tone: "teal",
        steps: [
          { label: "Due figures supplied", sub: "By the Record Officer, before the abstract is issued to the set" },
          { label: "Write up on the trip", sub: "Reproduce the dues in 'Actually received' and 'Actually dispatched'" },
          { label: "Enter the unusual", sub: "Mails from the lists; bags from the details on the reverse" },
          { label: "Balance 'Mails'", sub: "Forward bags received and dispatched agree" },
          { label: "Balance 'Bags'", sub: "Every bag from every source — after adding the bags in hand" },
          { label: "Before the day closes", sub: "A section: before the terminal station; a mail office: before closing work" },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "mts-p2-vol7-l-a-and-b-orders",
    diagrams: [
      {
        kind: "matrix",
        id: "vol7l-order-family-addresses",
        title: "Rules 137, 142 — the order family's fixed addresses",
        caption: "A changes the sorting list, in red ink; B guides the set, through the guidance book; T.B. tours the guard file.",
        tone: "fuchsia",
        columns: ["Order", "Where it lives", "Who acts", "The flip"],
        rows: [
          {
            label: "A order",
            sub: "Rule 142",
            cells: [
              "Corrected sorting lists only — red ink, quoting the order's number and date",
              "Record Officer submits on train-timing revision day, to the Superintendent and the Training Centre's Principal — personally responsible",
              "Never travels as a document to the sets",
            ],
          },
          {
            label: "B order",
            sub: "Rule 137(1)",
            cells: [
              "Copied into the guidance book of each set concerned — only those sets",
              "Record Officer copies it neatly, explains it; the staff initial in evidence of understanding",
              "Copied, never filed — the examiner's first swap",
            ],
          },
          {
            label: "T.B. / Tour order",
            sub: "Rule 137(1)",
            cells: [
              "Filed separately in a guard file, indexed; year-wise guard book in consecutive order of numbers",
              "Spare copies only to sets exempt from Record Office attendance — one guard file, rotating",
              "Filed, never copied — the mirror image of the B order",
            ],
          },
        ],
      },
    ],
    officialData: [],
  },
];
