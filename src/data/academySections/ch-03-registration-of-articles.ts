/**
 * DAK 360 — Chapter 3 — Registration of Postal Articles
 * ─────────────────────────────────────────────────────────────────────────────
 * A premium v2 chapter file, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the Guide's own clause run (clauses 162-171) and the
 *      chapter's own flow — what may (and must) be registered, the fee and
 *      prepayment (164), presentation and booking at the counter (165),
 *      transmission and delivery, and finally compensation and enquiry (170).
 *   2. Study-pack extracts and enrichment material (Manual Vault entries,
 *      fact tables, case studies, exam traps, rapid-fire oneliners) are
 *      WOVEN into the exact concept they belong to — nothing homeless,
 *      nothing repeated.
 *   3. Sub-headings are concept cards; the booking routine is a steps block;
 *      the clauses are quote blocks with plain-English decodes; the current
 *      fee figures are carried once in the official-data stats strip, and
 *      the legacy Rs 5 fee conflict is settled in a compare block.
 *
 * Facts policy: every figure below is printed in PO Guide Part I, its study
 * pack, or the chapter's enrichment (Manual Vault extracts) — the fee
 * figures as notified (Rs 19 ordinary, Rs 32 Speed Post, Rs 5 A/D). No
 * emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "An ordinary letter dropped in a letterbox travels on trust: no proof of posting, no record in transit, no claim if it is lost. Registration replaces trust with accountability — for a fee, the article is recorded in the Department's books, given a unique number, carried under a signed chain of custody and delivered against the addressee's own signature. The rules live in clauses 162 to 171 of the PO Guide Part I, and this chapter walks them from the counter to the claim.",
  why: "Registration is the Department's contract-bound service: it is how a sender proves posting, how valuables are lawfully carried, and how a lost article is traced and compensated. Every recruitment paper asks its fees, limits and time limits.",
  example: "Ramesh in Pune must send his original SSC marksheet to a recruiter in Mumbai. At the counter he says 'register this', pays the postage plus the registration fee, and receives a receipt bearing the article's registration number. In Mumbai the postman hands the marksheet over only against the addressee's signature in the delivery book. If it never arrives, the receipt number opens an enquiry — and a claim.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the service, and what may (or must) be registered
  // ==========================================================================
  {
    heading: "Registration of postal articles",
    source: "Syllabus topic · PO Guide Part I, Section II, Clauses 162-171",
    blocks: [
      {
        kind: "para",
        text: "Drop a letter in the box and the Department owes you no proof it was ever posted — no record, no trace, no compensation. Registration changes the legal position completely: the article is entered in the register, stamped with a unique number, receipted to the sender, counted and signed for at every exchange, and delivered personally against a signature. The rules are printed in clauses 162 to 171 of the Guide, and this chapter follows them from the counter to the claim.",
      },
      {
        kind: "definition",
        term: "Registration",
        text: "The process by which a postal article is recorded in the Department's books, given a unique identification number, and tracked through every handover until delivery.",
        source: "PO Guide Part I, Section II, Clauses 162-171",
      },
      {
        kind: "quote",
        label: "Clause 163 — What may be registered (as printed in the Guide)",
        text: "Any letter, parcel, or packet may be registered, except such articles as are prohibited.",
        decode: "Almost anything that can be posted can be registered — letters, packets and parcels alike — unless it is a prohibited item. Registration is voluntary by default; the compulsory cases arrive in Clause 171, printed below.",
        source: "PO Guide Part I, Section II, Clause 163",
      },
      {
        kind: "concept",
        title: "The registration stamp does not lift the class ceiling",
        lead: "A registered letter still stops at 2 kilograms",
        body: [
          "Almost anything can be registered, but registering an article does not raise the limits of its class. A letter offered for registration stops at 2 kilograms, the letter-post ceiling — and so do pattern and sample packets. Printed matter can go further as a registered book packet, up to 5 kilograms.",
          "Beyond those limits the article must travel as a parcel, booked at the parcel counter with parcel packing. The registration fee buys the record and the custody chain, not extra weight.",
        ],
        points: [
          "Registered letter or sample packet — up to 2 kg",
          "Registered book packet — up to 5 kg",
          "Heavier goods — book as a parcel",
        ],
        source: "PO Guide Part I, Section II — registration weight limits",
        origin: "book",
      },
      {
        kind: "quote",
        label: "Clause 171 — Compulsory registration (as printed in the Guide)",
        text: "Registration is compulsory for articles containing cash, gold, jewellery, or precious stones, and for insured articles.",
        decode: "For valuables the choice is not the customer's. Cash, gold, jewellery, precious stones and insured articles MUST be registered — posting them unregistered is an offence, not a mere irregularity.",
        source: "PO Guide Part I, Section II, Clause 171",
      },
      {
        kind: "concept",
        title: "Compulsory registration — the articles that must be registered",
        lead: "Cash, gold, jewellery, precious stones, insured articles",
        body: [
          "The compulsory-registration list is short and absolute: any article containing cash, gold, jewellery or precious stones, and any insured article. Put a banknote in an envelope and drop it in a letterbox and you commit an offence — the article cannot lawfully travel unregistered.",
          "The rule joins hands with Clause 17 of the Guide, which forbids coins, bullion and ornaments in ordinary mail altogether: valuables travel only as the Post Office permits, which means insured — and insured means registered. Remember the list as C-G-J-I: cash, gold, jewels, insured.",
        ],
        points: [
          "Cash — must be registered",
          "Gold, jewellery, precious stones — must be registered",
          "Insured articles — must be registered",
          "Posting these unregistered — an offence, not an irregularity",
        ],
        source: "PO Guide Part I, Section II, Clause 171",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch03-ordinary-vs-registered" },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the marksheet that vanished",
        text: "Ravi drops his original degree certificate into a street letterbox — no receipt, no number, no record. It never reaches the recruiter, and when he complains the office can only shrug: there is no proof the article was ever posted, so there is nothing to trace and nothing to claim. His neighbour who registered the same document that week had a receipt, a traceable number and a compensation route had it been lost. Lesson: registration converts a hope into an enforceable contract — proof of posting, chain of custody, and a claim route.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the fee and prepayment (Clause 164)
  // ==========================================================================
  {
    heading: "Registration fee and prepayment",
    source: "PO Guide Part I, Section II, Clause 164",
    blocks: [
      {
        kind: "para",
        text: "A registered article is paid for in layers: the ordinary postage of the article, which rises with its weight and class like any other mail, and on top of it the registration fee — a fixed charge that buys the record, the receipt and the chain of custody. Every layer must be prepaid before the receipt is issued.",
      },
      {
        kind: "quote",
        label: "Clause 164 — Prepayment (as printed in the Guide)",
        text: "Both the postage and the registration fee must be prepaid at the time of booking. The registration fee for an inland article is Rs 19, in addition to the postage; an acknowledgement due card may be attached on payment of Rs 5. A registered article is not accepted with postage due.",
        decode: "No credit at the registration counter. The fee is fixed at Rs 19 whatever the cover weighs — 20 grams or two kilograms — because the fee pays for the record and the custody, not the carriage. The Rs 5 acknowledgement card is optional and separate.",
        source: "PO Guide Part I, Section II, Clause 164",
      },
      {
        kind: "concept",
        title: "The fee ladder at the registration counter",
        lead: "Postage, fee, acknowledgement — and the late fee",
        body: [
          "The first layer is the ordinary postage, rising with weight and class. The second is the registration fee — Rs 19 per article, the same whether the cover weighs 20 grams or two kilograms, because the fee buys the record, the receipt and the chain of custody, not the carriage. In the express stream, the Speed Post registration fee is Rs 32.",
          "The third layer is optional: Rs 5 for an acknowledgement due card, which the addressee signs and the office returns to the sender. Book after the prescribed cut-off time and a late fee is added — but the article is still dispatched the same day; only booking after the final dispatch time costs a day. GST applies to these fees as notified.",
        ],
        points: [
          "Ordinary registration fee — Rs 19 per article, prepaid with the postage",
          "Speed Post registration — Rs 32",
          "Acknowledgement due — Rs 5, optional",
          "Late fee — after the cut-off time; the article still goes the same day",
        ],
        source: "PO Guide Part I, Section II — fees as notified",
        origin: "current",
      },
      {
        kind: "compare",
        title: "The registration fee — which figure is the exam's?",
        book: "Some legacy notes — including this chapter's own older worked example — print the registration fee as Rs 5 and show Rs 19 as the postage on a 50-gram article.",
        today: "The figures carried in the official extracts and the fee card: Rs 19 for ordinary inland registration, Rs 32 for Speed Post registration, and Rs 5 for the acknowledgement due card — GST extra as notified.",
        examAnswer:
          "Write Rs 19 as the ordinary inland registration fee. Rs 5 is the A/D card's fee — the examiner deliberately pairs the two numbers as a trap.",
        source: "PO Guide Part I, Section II — fees as notified",
      },
      { kind: "stats" },
      {
        kind: "callout",
        tone: "exam",
        title: "Fee vs compensation — the two numbers the examiner swaps",
        text: "The registration FEE is Rs 19 per article, always payable at booking. The registration COMPENSATION is Rs 1,000, payable only if the article is lost. The fee buys accountability, not cover — quoting Rs 5 (the A/D fee) as the registration fee, or Rs 19 as the compensation limit, are the two classic lost marks.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — presentation and booking at the counter (Clause 165)
  // ==========================================================================
  {
    heading: "Presentation at the counter",
    source: "PO Guide Part I, Section II, Clause 165",
    blocks: [
      {
        kind: "para",
        text: "A registered article is booked, not posted: it must be handed across the counter of an office that transacts registration business, examined, paid for and receipted. The presentation rules are few and absolute.",
      },
      {
        kind: "quote",
        label: "Clause 165 — Presentation (as printed in the Guide)",
        text: "An article intended for registration must be presented at the counter of a post office which transacts registration business; it must not be posted in a letter box. The article must be fully and correctly addressed, and the sender's name and address should be written on the cover.",
        decode: "Never a letterbox — the assistant must see the article, examine the cover and issue the receipt. The sender's own name and address on the cover is not a formality: it is where the article comes home to if it cannot be delivered.",
        source: "PO Guide Part I, Section II, Clause 165",
      },
      {
        kind: "concept",
        title: "The cover, the seal and the sender's address",
        lead: "What the assistant checks before booking",
        body: [
          "Any person can present an article for registration at any post office that does registration business. The article itself must be packed in a strong envelope or cover and sealed — with wax, tape or a seal — at the time of booking, so that what was examined is what travels. It must be fully and correctly addressed, and the sender writes his own name and address on the back or the flap.",
          "These checks happen before anything is affixed or receipted. An improperly sealed or addressed article is corrected at the counter, not waved through — the registration record is only as good as the cover it describes.",
        ],
        points: [
          "Strong cover, sealed at the time of booking",
          "Fully and correctly addressed",
          "Sender's name and address on the back or flap",
          "Any person, at any office transacting registration business",
        ],
        source: "PO Guide Part I, Section II, Clause 165",
        origin: "book",
      },
      {
        kind: "steps",
        title: "Booking a registered article, step by step",
        items: [
          {
            title: "Weigh and calculate",
            text: "The assistant weighs the article and calculates the postage plus the registration fee — both must be prepaid before anything else happens.",
          },
          {
            title: "Affix postage and the 'R' label",
            text: "Postage stamps are affixed, and a printed 'R' label carrying the article's unique registration number goes on the cover.",
          },
          {
            title: "Enter in the Registration Register",
            text: "The article is entered in the Registration Register — Form M-2, or its electronic equivalent in CBS-enabled offices.",
          },
          {
            title: "Issue the FR-1 receipt",
            text: "The sender receives Form FR-1 bearing the same registration number — the only proof of posting.",
          },
          {
            title: "Seal into the registered bundle",
            text: "The article joins the sealed registered bundle with its registered list (Form AR-1), and begins its journey on paper as well as by road.",
          },
        ],
        source: "PO Guide Part I, Section II — registration practice",
      },
      {
        kind: "quote",
        label: "The registration receipt (as printed in the Guide)",
        text: "On payment of the registration fee the sender is given a receipt bearing the registration number of the article; this receipt is the proof of posting and must be produced for any enquiry or claim.",
        decode: "The small printed slip (Form FR-1) is the single most important document in registered post. Lose it and you cannot enquire, trace or claim — it is your ticket, your boarding pass and your insurance certificate in one.",
        source: "PO Guide Part I, Clauses 162-171 (Registration)",
      },
      {
        kind: "quote",
        label: "Acknowledgement due — A/D (as printed in the Guide)",
        text: "For an additional fee (Rs 5) the sender may have an acknowledgement card attached to the registered article; on delivery the addressee signs and dates the card, which is then returned to the sender.",
        decode: "Registration proves you posted; A/D proves he received. The green card travels with the article, collects the addressee's signature at the door, and comes back to you — written, signed confirmation of delivery.",
        source: "PO Guide Part I — Registration",
      },
      {
        kind: "concept",
        title: "Bulk booking — one list, one receipt",
        lead: "How corporate customers register in quantity",
        body: [
          "Corporate customers, government departments and bulk mailers can register articles in bulk under the bulk registration system: a single list (Form AR-1) is prepared showing all the registration numbers, and a lump-sum receipt is issued for the lot. The counter saves time, and nothing else changes.",
          "The custody chain is unchanged — every article on the list is counted and signed for at every exchange, exactly as a single article would be.",
        ],
        points: [
          "Single AR-1 list carrying all the registration numbers",
          "Lump-sum receipt issued for the lot",
          "Available to corporate customers, departments and bulk mailers",
        ],
        source: "PO Guide Part I, Section II — bulk registration",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Two proofs, one letterbox rule",
        text: "The receipt (FR-1) is proof of POSTING; the A/D card, which returns after delivery, is proof of DELIVERY — two different proofs, never confuse them. Registered articles are never posted in a letterbox — counter presentation is mandatory (Clause 165). And preserve the receipt: without it, no enquiry and no claim, even for a proven loss.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — transmission, custody and delivery
  // ==========================================================================
  {
    heading: "Transmission and delivery of registered articles",
    source: "PO Guide Part I, Section II — registration",
    blocks: [
      {
        kind: "para",
        text: "Between the receipt and the signature lies the journey — and the journey is what the fee really buys. A registered article never travels loose: it rides in a sealed bundle, on a list, with a signature taken at every change of hands, until it reaches the addressee in person.",
      },
      { kind: "diagram", diagramId: "ch03-registered-journey" },
      {
        kind: "quote",
        label: "Transmission of registered articles (as printed in the Guide)",
        text: "Registered articles travel in sealed registered bundles accompanied by a registered list; at every exchange the receiving officer counts the articles against the list and signs, and any mismatch is investigated immediately.",
        decode: "Every time your registered letter changes hands, an officer counts it and signs for it. That signature trail is the chain of custody — the legal spine of the whole service.",
        source: "PO Guide Part I — Registration",
      },
      {
        kind: "concept",
        title: "The chain of custody — count and sign at every exchange",
        lead: "BO to SO, SO to HO, HO to RMS, RMS to the delivering office",
        body: [
          "At every exchange point in the network the receiving officer counts the registered articles against the list and signs; that signature is the legal proof of custody transfer. A count mismatch is investigated immediately — the paper trail never breaks, and that is what makes a registered article traceable and the Department answerable.",
          "Money follows the same discipline: an electronic money order is never dropped in a letterbox. It is booked at the counter in the manner of a registered article — receipted, carried under recorded custody, and paid to the payee against signature or thumb impression after identity is verified.",
        ],
        points: [
          "Sealed bundles, never loose in the mail bag",
          "Count against the registered list (Form AR-1) at every exchange",
          "The signature — legal proof of custody transfer",
          "eMO — booked like a registered article, paid against signature",
        ],
        source: "PO Guide Part I, Section II & Section V (money orders)",
        origin: "book",
      },
      {
        kind: "quote",
        label: "Delivery of registered articles (as printed in the Guide)",
        text: "Registered articles are delivered to the addressee in person against signature (or thumb impression attested by a witness for illiterate addressees); if the addressee is absent, an intimation slip is dropped and the article is retained for 7 days.",
        decode: "No letterbox drops for registered mail. The postman must meet the addressee, take a signature — or a thumb impression attested by a witness — and if nobody is home, the article waits exactly seven days at the office.",
        source: "PO Guide Part I — Registration",
      },
      {
        kind: "concept",
        title: "Personal delivery — and the seven-day clock",
        lead: "Signature at the door; one week's grace if nobody is home",
        body: [
          "The chain of custody ends only in the addressee's hands: the postman obtains the signature — or the witnessed thumb impression of an illiterate addressee — in the delivery book before handing the article over. If the addressee is absent, an intimation slip is dropped and the article is retained at the office of delivery for seven days from the intimation.",
          "If the seven days pass unclaimed, the article starts home: it is returned to the sender through the Returned Letter Office, with the reason for non-delivery noted on the record.",
        ],
        points: [
          "Delivery — in person, against signature in the delivery book",
          "Illiterate addressee — thumb impression, attested by a witness",
          "Absent — intimation slip; article held 7 days",
          "Unclaimed after 7 days — returned to the sender via the RLO",
        ],
        source: "PO Guide Part I, Section II — delivery of registered articles",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the eighth day",
        text: "A registered letter for Mr. Iyer arrives while he is on a pilgrimage. The postman drops an intimation slip on day one and the article is held at the office. His son sees the slip on day six but forgets; they return together on day eight — the article has already left as 'Unclaimed' for the Returned Letter Office, and the family must wait for it to come back to the sender and be re-sent. Lesson: the seven-day clock starts with the first intimation — collect within the week.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The delivery rules the examiner quotes",
        text: "The 7-day retention runs from the FIRST intimation, not from the date of arrival. The thumb impression of an illiterate addressee must be ATTESTED BY A WITNESS — a bare thumb impression is not delivery. And a registered article is delivered to the addressee personally, against signature in the delivery book — never left in a letterbox.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 5 — compensation and enquiry (Clause 170)
  // ==========================================================================
  {
    heading: "Compensation for registered articles",
    source: "PO Guide Part I, Section II, Clause 170",
    blocks: [
      {
        kind: "para",
        text: "If a registered article is lost, mis-delivered or damaged in the post, the sender may claim compensation — the claim route is what separates registered post from a mere drop in the box. The rules fix the amount, the window and the exceptions, and all three are examined.",
      },
      {
        kind: "quote",
        label: "Clause 170 — Compensation for loss (as printed in the Guide)",
        text: "Compensation for the loss, mis-delivery or damage of a registered article is payable up to the prescribed limit — Rs 1,000 or the actual value of the article, whichever is less — on application within six months of the date of posting, supported by the receipt. No compensation is payable where the loss arose from force majeure, from the sender's own fault in packing, or from prohibited contents.",
        decode: "The claim travels with three tickets: the receipt, the six-month window, and the loss itself. Rs 1,000 is the ceiling for an ordinary registered article — or the actual value, if that is less.",
        source: "PO Guide Part I, Section II, Clause 170",
      },
      {
        kind: "concept",
        title: "What the cap means — accountability, not insurance",
        lead: "Rs 1,000 or actual value; full cover needs insurance",
        body: [
          "The fee buys accountability, not full insurance: for an ordinary registered article the limit is Rs 1,000 or the actual value of the contents, whichever is less. That is why valuable contents are excluded from the cap's comfort — a Rs 80,000 ring needs the insured post, where the cover runs to the full insured value and the article must in any case be registered.",
          "The claim is lodged within six months of the date of posting, supported by the receipt granted at booking. A claim without the receipt, or beyond the window, fails — even if the loss is proven.",
        ],
        points: [
          "Ordinary registered article — up to Rs 1,000, or the actual value if less",
          "Insured article — up to the insured value",
          "Claim — within 6 months of posting, with the original receipt",
        ],
        source: "PO Guide Part I, Section II, Clause 170",
        origin: "book",
      },
      {
        kind: "concept",
        title: "When compensation is refused",
        lead: "The four bars: force majeure, prohibited contents, bad packing, late claim",
        body: [
          "The Department pays for Department failures, not for acts of God, illegal postings or bad packing. Compensation is refused where the loss arose from force majeure — flood, fire or riot; where the article contained prohibited contents, whose transmission was itself unlawful; where the loss flowed from the sender's own defective packing; and where the application is time-barred.",
          "Note the fourth bar carefully: the six-month door shuts firmly. A proven loss outside the window still gets nothing.",
        ],
        points: [
          "Force majeure — flood, fire, riot",
          "Prohibited contents in the article",
          "Sender's own defective packing",
          "Claim made after the time limit",
        ],
        source: "PO Guide Part I — Registration",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Enquiry — setting the chain in motion",
        lead: "The receipt opens the trail; every office certifies",
        body: [
          "The sender of a registered article may make an enquiry regarding its disposal on production of the receipt. The offices along the route then certify its movement — each one records whether the article passed through its hands, and the trail either completes at delivery or ends at a point of failure.",
          "This is why the receipt is preserved so carefully: it is the key that starts the enquiry, and the same document supports the compensation claim if the trail breaks.",
        ],
        points: [
          "Enquiry — on production of the receipt",
          "Offices along the route certify the article's movement",
          "The same receipt supports the compensation claim",
        ],
        source: "PO Guide Part I — Enquiry about registered articles",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The compensation questions, as asked",
        text: "Time limit for a compensation claim? Six months from the date of booking. Limit for an ordinary registered article? Rs 1,000, or the actual value, whichever is less. What defeats a claim even when the loss is proven? Force majeure, prohibited contents, defective packing — or a late application. Remember the three C's of a claim: 6 months, Rs 1,000, original receipt.",
      },
    ],
  },
];
