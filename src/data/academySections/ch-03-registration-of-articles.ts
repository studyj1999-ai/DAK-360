/**
 * DAK 360 — Chapter 3 — Registration of Postal Articles
 * ─────────────────────────────────────────────────────────────────────────────
 * Study-book pattern: intuition opener → numbered teaching sections →
 * quick-recall vault → worked counter cases → exam traps → recap →
 * solved practice set. Infographics come from this chapter's visual pack
 * (academyDiagramsPoGuide.ts, ch03) and are placed inline.
 *
 * Sources
 *  • PO Guide Part I (corrected to 1 July 1985), Clauses 162–171, checked
 *    line by line against src/data/manuals/po-guide-part-1.json.
 *  • Post Office Act, 2023 (in force 18.06.2024, S.O. 2352(E)) and Post
 *    Office Regulations, 2024 (in force 16.12.2024, S.O. 5440(E)):
 *    regulation 2(1)(a) accountable items; regulation 132 registration;
 *    Schedule IV Table I (attested copy fee) and Table IV (POD fee).
 *  • Post Office (Fourth Amendment) Regulations, 2025 (S.O. 4375(E),
 *    in force 01.10.2025) and DoP FAQ on rationalisation of Speed Post and
 *    Registered Post: registration as a ₹5 + GST value-added service.
 * Insurance (Clause 172 onward) is taught in Ch 8; V.P. in its own chapter.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "An ordinary letter disappears into a letter box with no record. A registered article is receipted at the window, numbered, and handed from one postal officer to the next under special precautions until the addressee signs for it. Registration buys a paper trail and secure handling, not a guarantee.",
  why: "Clauses 162 to 171 are short, full of numbers, and asked almost word for word: what may be registered, what must be registered, the AD procedure, the time limits and the Rs 100 act-of-grace compensation. Today the same idea lives on as the Registration value-added service on Speed Post.",
  example: "A firm posts a 5 kg parcel without registering it. Parcels over 4 kg must be registered (Clause 171(1)(a)), so the addressee is charged twice the registration fee on delivery (Clause 171(2)).",
};

export const sections: ChapterSection[] = [
  /* ───────────────────────────── 3.1 ───────────────────────────── */
  {
    heading: "1. Object of registration",
    source: "PO Guide Part I, Clause 162",
    blocks: [
      {
        kind: "quote",
        label: "Clause 162 — Object",
        text: "Registration makes the transmission of an article more secure, as it passes through the hands of postal officers, under special precautions. But the Post Office is not responsible for the loss of a registered article, or for any injury which its contents may sustain during the transmission though the post.",
        decode: "Registration gives safer handling and a record at every hand-over. It does not make the Post Office legally liable. Any payment for loss is an act of grace under Clause 170. The Guide adds that the special registration envelopes sold at post offices reduce the risk of damage.",
        source: "PO Guide Part I, Clause 162",
      },
      {
        kind: "para",
        text: "Keep three levels of protection apart. An ordinary article has no record. A registered article has a receipt, a number and a signature at delivery, and may earn up to Rs 100 as an act of grace. An insured article is registered and also covered for a declared value; that is Chapter 8.",
      },
      { kind: "diagram", diagramId: "ch03-three-levels" },
      {
        kind: "callout",
        tone: "exam",
        title: "Liability is the trap",
        text: "'The Post Office is responsible for loss of a registered article' is false. Clause 162 denies responsibility, and Clause 170 pays compensation 'solely as an act of grace, and not in consequence of any legal liability'.",
      },
    ],
  },

  /* ───────────────────────────── 3.2 ───────────────────────────── */
  {
    heading: "2. Articles that can be registered",
    source: "PO Guide Part I, Clauses 163–164",
    blocks: [
      {
        kind: "para",
        text: "Letters, letter cards, postcards, book and pattern packets, blind literature packets, parcels, and newspapers prepaid at newspaper rates may be registered at any post office for any other post office (Clause 163). Postage and the registration fee must both be prepaid; an unpaid registered article does not exist (Clause 164).",
      },
      { kind: "diagram", diagramId: "ch03-registrable" },
      {
        kind: "callout",
        tone: "insight",
        title: "Blind literature pays no registration fee",
        text: "Blind literature packets may be registered free: they are exempt from the registration fee, the acknowledgement fee and the attested-copy fee (Clause 136(1)). Regulation 132 of the 2024 Regulations keeps this: no fee is charged for registering a blind literature item.",
      },
    ],
  },

  /* ───────────────────────────── 3.3 ───────────────────────────── */
  {
    heading: "3. Manner of registering and the sender's receipt",
    source: "PO Guide Part I, Clauses 165–167",
    blocks: [
      {
        kind: "para",
        text: "Registration happens face to face. A registered article is never dropped in a letter box; it must be presented at the post office window during the hours fixed for registration, and the sender receives a receipt (Clauses 165(1), 166).",
      },
      { kind: "diagram", diagramId: "ch03-booking-flow" },
      {
        kind: "steps",
        title: "What the counter checks before accepting (Clause 165)",
        items: [
          { title: "Room for the labels", text: "The address side must have space for the official registration labels. An article too small, or covered with writing or sealing wax, is refused, unless it carries a tied address label with enough clear space." },
          { title: "No talk of value", text: "An article saying it is insured for a sum, or that it holds valuables, is refused for registration unless it is also insured. Scoring out those words does not help." },
          { title: "Number of articles", text: "The Postmaster-General may limit how many registered articles one person or firm may tender at one time; at Night and Mobile Post Offices the limit is displayed on the notice board." },
          { title: "Prepayment", text: "Postage and registration fee are collected in full (Clause 164)." },
          { title: "Receipt", text: "A receipt is issued for every article accepted (Clause 166)." },
        ],
        source: "PO Guide Part I, Clauses 164–166",
      },
      {
        kind: "concept",
        title: "Bulk booking (Clause 167)",
        lead: "The sender writes the receipts; the counter only checks",
        body: [
          "Firms and institutions posting at least ten registered (non-insured) articles a day may write out the receipts themselves and present them with the articles, so the counter is not held up.",
          "There is no extra charge. Details are obtained from the local Superintendent of Post Offices.",
        ],
        points: ["Minimum: 10 registered articles daily", "Insured articles excluded", "No extra charge"],
        source: "PO Guide Part I, Clause 167",
        origin: "book",
      },
    ],
  },

  /* ───────────────────────────── 3.4 ───────────────────────────── */
  {
    heading: "4. Acknowledgement Due and attested copies",
    source: "PO Guide Part I, Clauses 168–169",
    blocks: [
      {
        kind: "para",
        text: "A receipt proves posting. An acknowledgement proves delivery. For an extra fee paid at posting, the sender gets back a form signed in ink by the addressee or the authorised agent. If they refuse to sign, the form says so (Clause 168(1)).",
      },
      {
        kind: "steps",
        title: "Preparing an AD article (Clause 168)",
        items: [
          { title: "Superscription", text: "Write 'Acknowledgement Due' on the address side, and the sender's name and address on the cover: bottom left of the address side or on the back for a letter; bottom left of the address side for a postcard." },
          { title: "Fill the form", text: "The prescribed acknowledgement form must be filled in; without it the article is not accepted for registration with AD." },
          { title: "Tie, do not pierce", text: "Thread through the centre of the form, tied crossways round both form and article. The thread must not pass through the registered article." },
          { title: "Parcels differ", text: "For a registered parcel the form is not attached; it is handed over along with the parcel." },
          { title: "Mark the receipt", text: "The sender's receipt has 'A.D.' written across it." },
        ],
        source: "PO Guide Part I, Clause 168 and Notes",
      },
      {
        kind: "concept",
        title: "Attested copy of the receipt (Clause 169)",
        lead: "A second proof of delivery, on request",
        body: [
          "The sender may obtain an attested copy of the receipt signed by the addressee by paying a special fee, if the request is made within six months of the date the addressee signed.",
          "The Post Office Regulations, 2024 fix this fee at two rupees (Schedule IV, Table I). Proof of Delivery for items today costs ₹10 per item (Schedule IV, Table IV).",
        ],
        points: ["Time limit: 6 months from the addressee's signature", "Fee today: ₹2", "Free for blind literature (Clause 136)"],
        source: "PO Guide Part I, Clause 169 · Post Office Regulations, 2024, Schedule IV",
        origin: "book",
      },
    ],
  },

  /* ───────────────────────────── 3.5 ───────────────────────────── */
  {
    heading: "5. Cases in which registration is compulsory",
    source: "PO Guide Part I, Clause 171",
    blocks: [
      {
        kind: "para",
        text: "Some articles may not travel unregistered, because they are heavy, valuable, cross a customs border, or have already been treated as registered. Clause 171(1) lists seven cases.",
      },
      { kind: "diagram", diagramId: "ch03-compulsory" },
      {
        kind: "callout",
        tone: "insight",
        title: "Memory hook: P-I-C-S-W-R-V",
        text: "Parcel over 4 kg · Insured article · Customs-declaration parcel · Stamps, cheques or notes known to be inside · Word 'registered' on the cover · Re-posted registered article · V.P. article.",
      },
      {
        kind: "callout",
        tone: "caution",
        title: "Penalty: twice the fee (Clause 171(2))",
        text: "If such an article is posted without the registration fee, twice the fee is charged on delivery. If the fee was part-paid, twice the shortfall is charged.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The reply-envelope exception",
        text: "A packet does not need registration only because it contains one stamped, addressed envelope, postcard or wrapper for the reply, as Clause 123(c) allows (Clause 171, Exception).",
      },
    ],
  },

  /* ───────────────────────────── 3.6 ───────────────────────────── */
  {
    heading: "6. Compensation",
    source: "PO Guide Part I, Clause 170",
    blocks: [
      {
        kind: "quote",
        label: "Clause 170(1) — Who pays, how much, and why",
        text: "The Head of the Circle may grant to the sender, or at his request to the addressee solely as an act of grace, and not in consequence of any legal liability compensation up to a limit of Rs.100 for the loss of any inland letter, packet or parcel, or its contents or for any damage caused to it in course of transmission by post…",
        decode: "The Head of the Circle decides. The money normally goes to the sender, or to the addressee if the sender asks. The ceiling is Rs 100, and it is a favour, not a legal debt.",
        source: "PO Guide Part I, Clause 170(1)",
      },
      { kind: "diagram", diagramId: "ch03-claim-clock" },
      {
        kind: "list",
        title: "Conditions for any compensation (Clause 170(1))",
        items: [
          "The registration fee was prepaid along with the postage",
          "Claim within 3 months of posting for loss of the article; within 1 month of delivery for loss of contents or damage",
          "Not more than the actual loss, and the amount must be traceable to that loss",
          "The Director-General's decision on all questions of compensation is final",
        ],
      },
      {
        kind: "table",
        title: "No compensation is paid when (Clause 170(2) and Notes)",
        columns: ["Case", "Authority"],
        rows: [
          ["Loss or damage caused by the sender's fault or negligence", "170(2)(a)"],
          ["Contents not allowed in the inland post", "170(2)(a)"],
          ["Damage to liquid, perishable or exceptionally fragile contents", "170(2)(b)"],
          ["Contents that had to be insured, or were not allowed in that class", "Note 1"],
          ["Postage, registration fee or packing charges", "Note 2 — never compensated"],
        ],
        source: "PO Guide Part I, Clause 170(2)",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Extended time limits (Note 3)",
        text: "The 3-month limit becomes 1 year for V.P. articles (Clause 197) and 6 months for registered articles to or from members and units of the Armed Forces.",
      },
    ],
  },

  /* ───────────────────────────── 3.7 ───────────────────────────── */
  {
    heading: "7. Registration today",
    source: "Post Office Act, 2023 · Post Office Regulations, 2024 · Fourth Amendment, 2025",
    blocks: [
      {
        kind: "para",
        text: "The Indian Post Office Act, 1898 was repealed by the Post Office Act, 2023, in force from 18 June 2024. The Post Office Regulations, 2024 followed on 16 December 2024. Registration survives, but as a value-added service rather than a product of its own.",
      },
      { kind: "diagram", diagramId: "ch03-timeline" },
      {
        kind: "concept",
        title: "Regulation 132 — Registration of domestic items",
        lead: "Addressee-specific, receipted, signed for",
        body: [
          "Items specified by administrative instructions may be registered on payment of the fee in Schedule IV. No fee is charged for registering a blind literature item.",
          "An item that is insured, or intended to be insured, for a specific sum is not accepted for registration under this regulation. A registered item is addressee specific: it is booked against a receipt and delivered to the addressee or an authorised person against a signed receipt.",
        ],
        source: "Post Office Regulations, 2024, regulation 132",
        origin: "current",
      },
      {
        kind: "definition",
        term: "Accountable items",
        text: "Items that give a receipt at booking for track and trace and need the signature (ink or digital) of the addressee, payee or authorised person on delivery, such as India Post Parcel, Speed Post, Money Order and items with value-added services like registration, insurance and COD.",
        source: "Post Office Regulations, 2024, regulation 2(1)(a)",
      },
      {
        kind: "compare",
        title: "Registered Post, then and now",
        book: "A separate service for letters, cards, packets, parcels and newspapers, with its own fee, booked at the window against a receipt (Clauses 163–166).",
        today: "From 1 September 2025 Registered Post was merged into Speed Post. Registration continues as a value-added service on Speed Post documents and parcels: ₹5 + GST per item (down from ₹17), and the item is delivered only to the addressee or a person authorised by the addressee. The Speed Post document tariff was revised from 1 October 2025.",
        examAnswer: "For PO Guide questions answer from Clauses 162–171. For current-affairs questions: merged into Speed Post, registration is a ₹5 value-added service.",
        source: "DoP FAQ on rationalisation of Speed Post and Registered Post · S.O. 4375(E), 25.09.2025",
      },
      {
        kind: "factgrid",
        title: "Current fees worth knowing",
        facts: [
          { label: "Registration VAS", value: "₹5 + GST" },
          { label: "Proof of Delivery", value: "₹10" },
          { label: "Attested copy", value: "₹2" },
          { label: "Speed Post local, ≤ 50 g", value: "₹19" },
        ],
        source: "Fourth Amendment Regulations, 2025 · Regulations, 2024, Schedule IV · Speed Post tariff from 01.10.2025",
      },
    ],
  },

  /* ───────────────────────── Quick-recall vault ───────────────────────── */
  {
    heading: "8. Memorize — quick-recall vault",
    source: "PO Guide Part I, Clauses 162–171",
    blocks: [
      {
        kind: "table",
        title: "Every number in Clauses 162–171",
        columns: ["Rule", "Figure", "Clause"],
        rows: [
          ["Parcel that must be registered", "Over 4 kg", "171(1)(a)"],
          ["Penalty for unregistered compulsory article", "Twice the fee (or twice the shortfall)", "171(2)"],
          ["Bulk booking", "At least 10 registered articles daily", "167"],
          ["Attested copy of receipt", "Within 6 months of the addressee's signature", "169"],
          ["Compensation ceiling", "Rs 100, act of grace", "170(1)"],
          ["Claim for loss of article", "Within 3 months of posting", "170(1)(b)"],
          ["Claim for loss of contents or damage", "Within 1 month of delivery", "170(1)(b)"],
          ["V.P. articles", "1 year", "170, Note 3"],
          ["Armed Forces articles", "6 months", "170, Note 3"],
        ],
        source: "PO Guide Part I, Clauses 167–171",
      },
      {
        kind: "table",
        title: "Who decides what",
        columns: ["Authority", "Power"],
        rows: [
          ["Postmaster-General", "Limits the number of registered articles one person may tender at a time (165(3)–(4))"],
          ["Superintendent of Post Offices", "Gives details of bulk booking (167)"],
          ["Head of the Circle", "Grants compensation up to Rs 100 (170(1))"],
          ["Director-General", "Final decision on all compensation questions (170(1)(d))"],
        ],
        source: "PO Guide Part I, Clauses 165–170",
      },
    ],
  },

  /* ───────────────────────── Worked counter cases ───────────────────────── */
  {
    heading: "9. Worked counter cases",
    source: "Applied from PO Guide Part I, Clauses 162–171",
    blocks: [
      {
        kind: "steps",
        title: "Case 1 · An envelope marked 'Contains gold ring' offered for registration",
        items: [
          { title: "Rule", text: "An article saying it holds valuable contents is not registered unless it is also insured (Clause 165(2)(a))." },
          { title: "Advice", text: "Offer insurance. Striking out the words does not make it acceptable (Clause 165(2)(b))." },
        ],
      },
      {
        kind: "steps",
        title: "Case 2 · A letter with 'Registered' written on it, dropped in a letter box with ordinary postage",
        items: [
          { title: "Compulsory?", text: "Yes. Any article bearing the word 'registered' must be registered (Clause 171(1)(e))." },
          { title: "Charge", text: "Twice the registration fee is recovered from the addressee on delivery (Clause 171(2))." },
        ],
      },
      {
        kind: "steps",
        title: "Case 3 · A registered parcel arrives damaged; the claim is made 40 days after delivery",
        items: [
          { title: "Time limit", text: "For damage the claim must be made within 1 month of delivery (Clause 170(1)(b))." },
          { title: "Result", text: "Time-barred. No compensation, whatever the loss." },
        ],
      },
      {
        kind: "steps",
        title: "Case 4 · A lost registered letter held a book worth Rs 250",
        items: [
          { title: "Ceiling", text: "Compensation cannot exceed Rs 100 (Clause 170(1))." },
          { title: "Fees", text: "Postage and registration fee are never part of compensation (Clause 170, Note 2)." },
          { title: "Answer", text: "At most Rs 100, as an act of grace, if claimed within 3 months of posting." },
        ],
      },
    ],
  },

  /* ───────────────────────── Exam traps ───────────────────────── */
  {
    heading: "10. Exam traps & common mistakes",
    source: "PO Guide Part I, Clauses 162–171",
    blocks: [
      {
        kind: "list",
        ordered: true,
        items: [
          "Registration does not create legal liability. Compensation is an act of grace.",
          "Compulsory registration starts ABOVE 4 kg for parcels; a parcel of exactly 4 kg need not be registered.",
          "Loss of the article: 3 months from POSTING. Loss of contents or damage: 1 month from DELIVERY.",
          "Head of the Circle grants compensation; the Director-General's decision is final. Do not swap them.",
          "The AD thread goes round the article, never through it. For parcels the AD form is handed over, not tied.",
          "Registration fee prepayment is compulsory; a registered article cannot be posted unpaid.",
          "Blind literature is registered free; that does not make the air surcharge free.",
          "Postage, registration fee and packing charges are never compensated.",
          "Today registration is a ₹5 value-added service on Speed Post, not a separate Registered Post product.",
        ],
      },
    ],
  },

  /* ───────────────────────── Recap ───────────────────────── */
  {
    heading: "11. Chapter recap",
    source: "PO Guide Part I · Regulations, 2024",
    blocks: [
      {
        kind: "list",
        items: [
          "Registration gives secure handling and a record, not liability (Clause 162).",
          "Almost every class may be registered; postage and fee must be prepaid (Clauses 163–164).",
          "Booked only at the window, against a receipt; bulk senders of 10 or more a day write their own receipts (Clauses 165–167).",
          "AD returns a signed form; attested copy within 6 months (Clauses 168–169).",
          "Seven compulsory cases; unpaid fee charged twice on delivery (Clause 171).",
          "Up to Rs 100 by the Head of the Circle, within 3 months or 1 month (Clause 170).",
          "Since September 2025, registration is a ₹5 + GST value-added service on Speed Post.",
        ],
      },
    ],
  },

  /* ───────────────────────── Practice ───────────────────────── */
  {
    heading: "12. Practice set with solutions",
    source: "PO Guide Part I, Clauses 162–171",
    blocks: [
      { kind: "qa", question: "Registration of an article: (a) makes the Post Office legally liable for loss (b) makes transmission more secure but creates no liability (c) is the same as insurance (d) is optional for all articles", answer: "(b) Clause 162: more secure transmission, but the Post Office is not responsible for loss.", source: "Clause 162" },
      { kind: "qa", question: "Above what weight is registration of a parcel compulsory? (a) 2 kg (b) 3 kg (c) 4 kg (d) 5 kg", answer: "(c) Any parcel exceeding 4 kg.", source: "Clause 171(1)(a)" },
      { kind: "qa", question: "An article that must be registered is posted with no registration fee. What is recovered on delivery? (a) The fee (b) Twice the fee (c) Three times the fee (d) Nothing; it is returned", answer: "(b) Twice the registration fee (twice the shortfall if part-paid).", source: "Clause 171(2)" },
      { kind: "qa", question: "Who may grant compensation for loss of a registered article? (a) Postmaster (b) Superintendent (c) Head of the Circle (d) Director-General", answer: "(c) The Head of the Circle; the Director-General's decision on disputes is final.", source: "Clause 170(1)" },
      { kind: "qa", question: "Maximum compensation for loss of an inland registered article under the Guide: (a) Rs 50 (b) Rs 100 (c) Rs 200 (d) Actual value", answer: "(b) Rs 100, and never more than the actual loss.", source: "Clause 170(1)" },
      { kind: "qa", question: "Time limit for claiming damage to the contents of a registered parcel: (a) 1 month from posting (b) 1 month from delivery (c) 3 months from posting (d) 6 months from delivery", answer: "(b) Within 1 month of the date of delivery.", source: "Clause 170(1)(b)" },
      { kind: "qa", question: "For V.P. articles, the 3-month limit for claims is extended to: (a) 6 months (b) 9 months (c) 1 year (d) 2 years", answer: "(c) 1 year. Armed Forces registered articles get 6 months.", source: "Clause 170, Note 3" },
      { kind: "qa", question: "Minimum daily registered articles to use the bulk booking facility: (a) 5 (b) 10 (c) 25 (d) 50", answer: "(b) At least ten registered (non-insured) articles daily; no extra charge.", source: "Clause 167" },
      { kind: "qa", question: "How is the AD form fixed to a registered letter? (a) Pasted on the back (b) Stapled (c) Tied crossways with thread through the form, not through the article (d) Handed over separately", answer: "(c) Thread through the centre of the form, tied crossways round both; a parcel's form is handed over instead.", source: "Clause 168(2)" },
      { kind: "qa", question: "Within what period can an attested copy of the addressee's receipt be obtained? (a) 1 month (b) 3 months (c) 6 months (d) 1 year", answer: "(c) Within six months of the date the addressee signed.", source: "Clause 169" },
      { kind: "qa", question: "Which is NOT compensated? (a) Lost contents of a properly registered packet (b) Registration fee paid (c) Loss of a registered letter claimed in time (d) Damage to a registered parcel claimed in time", answer: "(b) Postage, registration and packing charges are never compensated.", source: "Clause 170, Note 2" },
      { kind: "qa", question: "From 1 October 2025, the fee for the Registration value-added service on a Speed Post item is: (a) ₹17 (b) ₹10 (c) ₹5 + GST (d) Free", answer: "(c) ₹5 per item plus GST; the item is delivered only to the addressee or an authorised person.", source: "Post Office (Fourth Amendment) Regulations, 2025 · DoP FAQ" },
    ],
  },
];
