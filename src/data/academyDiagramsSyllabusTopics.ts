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
 * III (2021) Rules 86–104 for the delivery topics, Postal Manual Vol VII
 * Chapter II Rules 23, 41 and 115 for the set topics, and PO Guide Part
 * I Clauses 72–73 with regulation 69 (2024) for change of address. No
 * figures, form numbers or rule numbers are invented.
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
];
