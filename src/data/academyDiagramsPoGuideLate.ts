/**
 * DAK 360 — Academy Diagram Packs · Post Office Guide Part I (Late Sections)
 * ─────────────────────────────────────────────────────────────────────
 * Visual packs for Academy chapters ch-28 … ch-34 — the later sections of
 * the Post Office Guide Part I (business hours, methods of address, post
 * boxes, official and prohibited articles), the current Products & Services
 * portfolio as presented on the official India Post website, and the
 * Postal Manual Volume V definitions dictionary (Rules 1 to 57-A).
 *
 * Facts policy: every figure below is verifiable from the Post Office
 * Guide Part I, the Postal Manual Volume V or the official India Post
 * website (indiapost.gov.in). No emoji, English only, source cited on
 * every stat.
 */

import type { ChapterVisualPack } from "./academyDiagrams";

// ============================================================================
// CHAPTER 28 — Business Hours, Night & Mobile Post Offices
// (PO Guide Part I, Section I, Clauses 3-8)
// ============================================================================

const ch28: ChapterVisualPack = {
  chapterId: "ch-28-business-hours-night-mobile-offices",
  diagrams: [
    {
      kind: "matrix",
      id: "ch28-counter-hours",
      title: "The counter clock",
      caption:
        "How long each counter stays open on weekdays and Saturdays under clause 5 of the Guide.",
      tone: "teal",
      columns: ["Counter or facility", "Weekdays", "Saturdays"],
      rows: [
        {
          label: "Enquiries, stamps and stationery",
          sub: "Certificates of posting granted here",
          cells: ["During the entire working hours", "During the entire working hours"],
        },
        {
          label: "Registered, insured and VP booking",
          sub: "Parcels and telegraphic money orders",
          cells: ["About 6 to 7 hours", "About 5 hours, stopping at 3 PM"],
        },
        {
          label: "Money orders, IPO and Savings Bank",
          sub: "Certificates and telephone bill payment",
          cells: ["About 5 hours", "About 3 hours, stopping at 1 PM"],
        },
        {
          label: "ED-run offices",
          sub: "Offices in charge of extra-departmental agents",
          cells: ["Maximum 5 hours only", "Maximum 5 hours only"],
        },
      ],
    },
    {
      kind: "timeline",
      id: "ch28-night-office-evening",
      title: "One evening at a night post office",
      caption:
        "The DG-approved extended hours, and the inner clocks that close earlier than the counter itself.",
      tone: "amber",
      events: [
        {
          when: "6:00 PM",
          label: "Last TMO payment",
          sub: "Telegraphic money orders are paid up to 6 PM",
        },
        {
          when: "7:00 PM",
          label: "Last Savings Bank deposit",
          sub: "SB deposits and cash certificate sales, weekdays only",
        },
        {
          when: "8:30 PM",
          label: "Counter closes",
          sub: "The ceiling up to which the Director-General may extend hours",
        },
        {
          when: "Sundays",
          label: "One shift, 10:00 to 17:00",
          sub: "No delivery, no money-order payment, no Savings Bank work",
        },
        {
          when: "All days",
          label: "Mobile PO evening rounds",
          sub: "Late posting per the published route schedule",
        },
      ],
    },
    {
      kind: "compare",
      id: "ch28-three-late-channels",
      title: "Three ways to post after hours",
      caption:
        "The ordinary office, the night post office and the mobile post office compared on closing time, Sundays and business.",
      tone: "violet",
      columns: [
        {
          label: "Ordinary post office",
          sub: "Hours fixed by the Head of the Circle",
          rows: [
            "Closes at the notified counter hours",
            "Closed on Sundays and post office holidays",
            "Registered, insured, VP and TMO booked 6 to 7 hours",
            "Late-fee posting window at important offices",
          ],
        },
        {
          label: "Night Post Office",
          sub: "Extended by the Director-General",
          rows: [
            "Open up to 8:30 PM",
            "Sundays: one shift, 10:00 to 17:00",
            "Registered, VP, TMO, IPO and stamps in extended hours",
            "SB deposits to 7 PM, TMO payment to 6 PM",
          ],
        },
        {
          label: "Mobile Post Office",
          sub: "A van on a published route",
          rows: [
            "Evening rounds at different timings",
            "Closed on Sundays and postal holidays",
            "Registered letter mail and air parcels; never insured or VP",
            "Madras and Nagpur vans also booked money orders",
          ],
        },
      ],
    },
  ],
  officialData: [
    {
      label: "Night post office ceiling",
      value: "8:30 PM",
      sub: "Extension sanctioned by the Director-General",
      source: "PO Guide Part I, Section I, Clause 3",
    },
    {
      label: "Sunday shift at night post offices",
      value: "10:00 to 17:00",
      sub: "One shift; delivery, MO and SB suspended",
      source: "PO Guide Part I, Section I, Clause 3(iii)",
    },
    {
      label: "Maximum hours for ED-run offices",
      value: "5 hours",
      sub: "Offices in charge of extra-departmental agents",
      source: "PO Guide Part I, Section I, Clause 5(ii)",
    },
    {
      label: "Cities served by Mobile Post Offices",
      value: "12",
      numeric: 12,
      sub: "From Bombay to Bhilai Industrial Township",
      source: "PO Guide Part I, Section I, Clause 4",
    },
    {
      label: "Compulsory post office holidays",
      value: "11 fixed days",
      sub: "Plus 5 circle-varying days",
      source: "PO Guide Part I, Section I, Clause 8",
    },
  ],
};

// ============================================================================
// CHAPTER 29 — Methods of Address, Certificate of Posting, Recall
// (PO Guide Part I, Section I, Clauses 26-34)
// ============================================================================

const ch29: ChapterVisualPack = {
  chapterId: "ch-29-methods-of-address-certificate-of-posting",
  diagrams: [
    {
      kind: "flow",
      id: "ch29-address-anatomy",
      title: "Anatomy of a deliverable address",
      caption:
        "The six habits of clause 26 that carry a letter straight through sorting.",
      tone: "emerald",
      steps: [
        {
          label: "Run it lengthwise",
          sub: "Address parallel to the length, lower right of the front",
        },
        {
          label: "Leave 3 cm on top",
          sub: "Clear margin for stamps, labels and postmarks",
        },
        {
          label: "Town in block capitals",
          sub: "Approved spelling, underlined",
        },
        {
          label: "PIN below the town",
          sub: "The PIN code of the post town, noted underneath",
        },
        {
          label: "Sender lower left, marked From",
          sub: "So undelivered mail returns unopened",
        },
        {
          label: "Class on top",
          sub: "Book Post, Blind Literature or Letter for concessional packets",
        },
      ],
    },
    {
      kind: "compare",
      id: "ch29-cop-vs-registration",
      title: "Certificate of posting vs registration",
      caption:
        "Two receipts for two risks: proof that the article was posted, versus accountable transmission itself.",
      tone: "rose",
      columns: [
        {
          label: "Certificate of Posting",
          sub: "Clauses 32-33, for unregistered articles",
          rows: [
            "Maximum 3 articles per certificate",
            "Written in ink with exact copies of the addresses",
            "Fee paid by a postage stamp or franking impression",
            "Number of articles written in words at the foot",
            "No claim to compensation for loss, damage or delay",
          ],
        },
        {
          label: "Registered Post",
          sub: "Accountable transmission",
          rows: [
            "Each article booked with a receipt and label",
            "Addressed article presented at the counter",
            "Registration fee plus postage prepaid",
            "Tracked by its registered number",
            "Compensation payable under the Guide's registration rules",
          ],
        },
      ],
    },
    {
      kind: "flow",
      id: "ch29-recall-procedure",
      title: "Recalling a posted article",
      caption:
        "The clause-34 path by which a sender withdraws a letter before delivery.",
      tone: "orange",
      steps: [
        {
          label: "Sender applies",
          sub: "In writing, personally or through any post office",
        },
        {
          label: "Reasons stated",
          sub: "A statement of reasons, which may travel in a sealed cover",
        },
        {
          label: "Authority decides",
          sub: "Central Government, DG, PMG or authorised first-class PM / SPOs",
        },
        {
          label: "Stop before delivery",
          sub: "Article not yet delivered, confiscated or seized",
        },
        {
          label: "Recall or re-address",
          sub: "Withdrawn from the post, or its address altered",
        },
      ],
    },
  ],
  officialData: [
    {
      label: "Clear top margin on the address",
      value: "3 cm",
      sub: "Kept clear for stamps, labels and postmarks",
      source: "PO Guide Part I, Section I, Clause 26(a)",
    },
    {
      label: "Articles per certificate of posting",
      value: "3",
      numeric: 3,
      sub: "Number written in words at the foot",
      source: "PO Guide Part I, Section I, Clause 33",
    },
    {
      label: "Army postal addresses",
      value: "56 / 99 APO",
      sub: "No., Rank, Name, Unit — never a post town",
      source: "PO Guide Part I, Section I, Clause 27",
    },
    {
      label: "Certificate of posting fee paid by",
      value: "Postage stamp",
      sub: "Or a licensed franking machine impression",
      source: "PO Guide Part I, Section I, Clause 33",
    },
  ],
};

// ============================================================================
// CHAPTER 30 — Post Boxes, Post Bags & Window Delivery
// (PO Guide Part I, Section I, Clauses 55-59)
// ============================================================================

const ch30: ChapterVisualPack = {
  chapterId: "ch-30-post-boxes-post-bags-window-delivery",
  diagrams: [
    {
      kind: "matrix",
      id: "ch30-delivery-arrangements",
      title: "Box, bag or window",
      caption:
        "The three arrangements of clauses 55 to 57 side by side — what each delivers, on what terms.",
      tone: "lime",
      columns: ["Arrangement", "What is delivered", "Charge and supply", "Key condition"],
      rows: [
        {
          label: "Post Box",
          sub: "Clause 55, a numbered locker in the office",
          cells: [
            "Fully prepaid unregistered letter mail bearing the box number",
            "Rent in advance; deposit at the first rental",
            "Registered, insured, VP and money orders still go by postman",
          ],
        },
        {
          label: "Post Bag",
          sub: "Clause 56, the renter's own bag",
          cells: [
            "The locked bag handed over the counter on the delivery ticket",
            "Bag, lock and duplicate key supplied by the renter",
            "Doubles as an outbound box for prepaid unregistered mail",
          ],
        },
        {
          label: "Window Delivery",
          sub: "Clause 57, the free arrangement",
          cells: [
            "All articles kept at the window till called for",
            "Free of any charge",
            "Written application; only where the box system is absent",
          ],
        },
      ],
    },
    {
      kind: "flow",
      id: "ch30-box-lifecycle",
      title: "Life of a post box tenancy",
      caption:
        "From application to surrender — the numeric anchors of clause 55 in order.",
      tone: "teal",
      steps: [
        {
          label: "Apply",
          sub: "Business certified by two respectable gentlemen not connected with him",
        },
        {
          label: "Pay",
          sub: "Rent in advance; deposit before the key is made over",
        },
        {
          label: "Allotment",
          sub: "A box number and a non-transferable delivery ticket",
        },
        {
          label: "Use",
          sub: "Clear during business hours; barred up to half an hour before delivery",
        },
        {
          label: "Renew",
          sub: "Before expiry; a late renewal within 15 days needs sufficient cause",
        },
        {
          label: "Surrender",
          sub: "Lock and key within 15 days, else the deposit is forfeited",
        },
      ],
    },
  ],
  officialData: [
    {
      label: "Report an address change within",
      value: "7 days",
      sub: "Failing which the box may be withdrawn without notice",
      source: "PO Guide Part I, Section I, Clause 55(4)",
    },
    {
      label: "Surrender lock and key within",
      value: "15 days",
      sub: "Deposit forfeited beyond this",
      source: "PO Guide Part I, Section I, Clause 55(7)",
    },
    {
      label: "Clearance bar before each delivery",
      value: "Half an hour",
      sub: "The maximum prohibition window",
      source: "PO Guide Part I, Section I, Clause 55(11)",
    },
    {
      label: "Uncleared box before registered notice",
      value: "1 week",
      sub: "Then postman delivery, then disposal as undeliverable",
      source: "PO Guide Part I, Section I, Clause 55",
    },
    {
      label: "Window delivery charge",
      value: "Free",
      sub: "Written application, articles taken over loose",
      source: "PO Guide Part I, Section I, Clause 57",
    },
  ],
};

// ============================================================================
// CHAPTER 31 — Official Postal Articles & Service Stamps
// (PO Guide Part I, Section III, Clauses 198-208)
// ============================================================================

const ch31: ChapterVisualPack = {
  chapterId: "ch-31-official-postal-articles-service-stamps",
  diagrams: [
    {
      kind: "flow",
      id: "ch31-official-article-journey",
      title: "Journey of an official postal article",
      caption:
        "The validity trio of clause 198 that activates service stamps on a Government cover.",
      tone: "violet",
      steps: [
        {
          label: "Official business",
          sub: "The article relates to official duty or business",
        },
        {
          label: "Superscribe",
          sub: "On India Government Service / On Service",
        },
        {
          label: "Sign and designate",
          sub: "Full signature and official designation, lower left",
        },
        {
          label: "Prepay",
          sub: "Service stamps or franking; Service Unpaid only where permitted",
        },
        {
          label: "Verification",
          sub: "Counter checks the trio; a missing element voids the stamps",
        },
        {
          label: "Dispatch",
          sub: "Travels under ordinary rates, rules and delivery",
        },
      ],
    },
    {
      kind: "matrix",
      id: "ch31-camp-bag-charges",
      title: "Camp bag booking modes",
      caption:
        "The three ways a camp bag of office files may be booked, with their postage and incidental charges.",
      tone: "orange",
      columns: ["Booked as", "Postage", "Incidental charge", "Mode"],
      rows: [
        {
          label: "Parcel",
          sub: "Clause 205(4)",
          cells: [
            "Charged as a 10-kg parcel plus registration",
            "Rs 16",
            "Surface, maximum 10 kg, loose with other bags",
          ],
        },
        {
          label: "Air parcel",
          sub: "Clause 205(4)",
          cells: ["Air parcel rates plus registration", "Rs 6", "Sent by air"],
        },
        {
          label: "Letter mail",
          sub: "Clause 205(4)",
          cells: ["Letter postage", "None — registration fee only", "Ordinary letter-mail channel"],
        },
      ],
    },
    {
      kind: "hierarchy",
      id: "ch31-service-stamp-users",
      title: "Who may use service stamps",
      caption:
        "Clause 200 and its notified register — plus the exclusions of clause 201.",
      tone: "fuchsia",
      root: {
        label: "Service stamp users",
        sub: "Clauses 200-201 of the Guide",
      },
      branches: [
        {
          label: "Government officials",
          sub: "The core class",
          children: [
            { label: "Serving officials, on official business" },
            { label: "Leave and retirement end the privilege" },
          ],
        },
        {
          label: "Notified bodies",
          sub: "The Guide's register",
          children: [
            { label: "Universities, UGC and IITs" },
            { label: "Boards, councils, DVC, ONGC" },
            { label: "Haj Committees and Film Censors' Boards" },
          ],
        },
        {
          label: "Postal ballot",
          sub: "Representation of the People Act, 1951",
          children: [
            { label: "Every postal ballot is an official postal article" },
          ],
        },
        {
          label: "Never",
          sub: "Clause 201",
          children: [{ label: "Local fund officers and local authority work" }],
        },
      ],
    },
  ],
  officialData: [
    {
      label: "Camp bag as parcel — incidental charge",
      value: "Rs 16",
      sub: "Charged as a 10-kg parcel plus registration",
      source: "PO Guide Part I, Section III, Clause 205(4)",
    },
    {
      label: "Camp bag as air parcel — incidental charge",
      value: "Rs 6",
      source: "PO Guide Part I, Section III, Clause 205(4)",
    },
    {
      label: "Parcel weight assumed for a camp bag",
      value: "10 kg",
      sub: "Irrespective of actual weight, maximum 10 kg",
      source: "PO Guide Part I, Section III, Clause 205(4)",
    },
    {
      label: "Special bags delivered on",
      value: "All days",
      sub: "Including Sundays and holidays",
      source: "PO Guide Part I, Section III, Clause 205",
    },
  ],
};

// ============================================================================
// CHAPTER 32 — Prohibited Articles, Injurious & Dutiable Treatment
// (PO Guide Part I, Section IV, Clauses 209-214)
// ============================================================================

const ch32: ChapterVisualPack = {
  chapterId: "ch-32-prohibited-articles-complete-list",
  diagrams: [
    {
      kind: "hierarchy",
      id: "ch32-prohibition-tree",
      title: "The prohibition tree of clause 209",
      caption:
        "The ten general prohibitions grouped into four branches, as fixed by Section IV of the Guide.",
      tone: "rose",
      root: {
        label: "Prohibited by the inland post",
        sub: "PO Guide Part I, Section IV",
      },
      branches: [
        {
          label: "Against the law",
          children: [
            { label: "Anything sent in contravention of an enactment" },
          ],
        },
        {
          label: "Obscene or offensive",
          children: [
            { label: "Indecent prints, photographs and books" },
            { label: "Indecent, seditious or threatening covers" },
          ],
        },
        {
          label: "Dangerous or noxious",
          children: [
            { label: "Explosives, inflammables, matches" },
            { label: "Filthy, noxious or deleterious substances" },
            { label: "Noxious living creatures" },
          ],
        },
        {
          label: "The remaining heads",
          children: [
            { label: "Unprotected sharp instruments; pins barred" },
            { label: "Lottery tickets; Government lotteries with declaration" },
            { label: "Newspapers non-compliant with the 1867 Act" },
            { label: "Gold coin or bullion over Rs 10,000" },
            { label: "Covers with divided address sides" },
          ],
        },
      ],
    },
    {
      kind: "matrix",
      id: "ch32-caught-article-treatment",
      title: "What happens to a caught article",
      caption:
        "The graded treatment of clauses 211 and 212 — detention, return, the Doubtful mark, or the customs bar.",
      tone: "amber",
      columns: ["Situation", "Treatment", "Authority or mark"],
      rows: [
        {
          label: "Injurious contents suspected",
          sub: "Likely to injure mails or staff",
          cells: ["Article detained at once", "Head of the Circle (Clause 211)"],
        },
        {
          label: "Pins caught at the office of posting",
          cells: ["Returned at once to the sender", "Detected at posting itself"],
        },
        {
          label: "Pins caught later in transit",
          cells: ["Returned through the RLO", "Pins first removed"],
        },
        {
          label: "Contraband confirmed",
          sub: "Found to contain prohibited goods",
          cells: ["Returned to the sender", "Clause 212"],
        },
        {
          label: "Contraband suspected",
          cells: ["Forwarded to destination", "Marked Doubtful; opened before the addressee"],
        },
        {
          label: "Dutiable import",
          sub: "Coin, bullion, jewellery, gold or silver",
          cells: ["Held, not transmitted", "Until customs duty is paid"],
        },
      ],
    },
    {
      kind: "compare",
      id: "ch32-general-vs-local",
      title: "General versus local prohibitions",
      caption:
        "Clause 209 bans by nature everywhere; clause 210 bans the same article by geography.",
      tone: "teal",
      columns: [
        {
          label: "General prohibitions",
          sub: "Clause 209 — everywhere in India",
          rows: [
            "Ten fixed heads",
            "Obscene prints, explosives, unprotected sharps",
            "Lottery material; gold over Rs 10,000",
            "Treatment: return to sender or the Doubtful mark",
          ],
        },
        {
          label: "Local prohibitions",
          sub: "Clause 210 — by origin and destination",
          rows: [
            "Narcotic drugs between places in India",
            "Bird skins to or from Port Blair and Nancowry",
            "Coca leaf and hemp for Punjab and Delhi",
            "Licensed chemists: insured parcel with State permits",
          ],
        },
      ],
    },
  ],
  officialData: [
    {
      label: "Gold coin or bullion limit",
      value: "Rs 10,000",
      sub: "Market value at the date and place of posting",
      source: "PO Guide Part I, Section IV, Clause 209(9)",
    },
    {
      label: "Inflammable liquid flash point",
      value: "Below 200 F",
      sub: "Tested per Schedule III, Petroleum Rules 1937",
      source: "PO Guide Part I, Section IV, Clause 209(4)",
    },
    {
      label: "Spirits treated as inflammable",
      value: "90 F or below",
      sub: "Or above 60 under proof (24% alcohol by volume)",
      source: "PO Guide Part I, Section IV, Clause 209(4)",
    },
    {
      label: "General prohibition heads",
      value: "10",
      numeric: 10,
      sub: "The clause 209 list of the Guide",
      source: "PO Guide Part I, Section IV, Clause 209",
    },
  ],
};

// ============================================================================
// CHAPTER 33 — Products & Services of India Post (Current Portfolio)
// (Official India Post website, indiapost.gov.in)
// ============================================================================

const ch33: ChapterVisualPack = {
  chapterId: "ch-33-products-services-india-post",
  diagrams: [
    {
      kind: "hierarchy",
      id: "ch33-product-families",
      title: "The five product families",
      caption:
        "The portfolio exactly as the official website presents it — Mail, Banking & Remittances, Insurance, Philately and Business.",
      tone: "violet",
      root: {
        label: "India Post products",
        sub: "As presented on indiapost.gov.in",
      },
      branches: [
        {
          label: "Mail",
          sub: "Domestic, premium and international",
          children: [
            { label: "Letter, Post Card, Book Post" },
            { label: "Gyan Post and periodicals" },
            { label: "Speed Post and parcels" },
            { label: "EMS and letter post to 219 destinations" },
          ],
        },
        {
          label: "Banking & Remittances",
          sub: "Small savings, eMO and IPPB",
          children: [
            { label: "Nine small savings schemes" },
            { label: "eMO up to Rs 10,000" },
            { label: "IPPB and net banking" },
          ],
        },
        {
          label: "Insurance",
          sub: "PLI, RPLI and social security",
          children: [
            { label: "PLI since 1884" },
            { label: "RPLI since 1995" },
            { label: "PMSBY, PMJJBY and APY" },
          ],
        },
        {
          label: "Philately",
          sub: "Stamps as ambassadors of heritage",
          children: [
            { label: "Buy Stamps portal" },
            { label: "SPARSH school programme" },
            { label: "Gangajal and retail offerings" },
          ],
        },
        {
          label: "Business",
          sub: "For bulk mailers",
          children: [
            { label: "BNPL credit" },
            { label: "Direct Post and Media Post" },
            { label: "e-Post, e-Payment and franking" },
          ],
        },
      ],
    },
    {
      kind: "statgrid",
      id: "ch33-network-grid",
      title: "The network behind the products",
      caption:
        "The verified figures the website publishes about the organisation that sells them.",
      tone: "emerald",
      stats: [
        { label: "Post offices", value: "1,64,999", sub: "1,49,385 rural and 15,614 urban" },
        { label: "Postal circles", value: "23", sub: "Plus the Base Circle for the Armed Forces" },
        { label: "Letter-post destinations", value: "219", sub: "International letter post reach" },
        { label: "Parcel weight limit", value: "35 kg", sub: "India Post Parcel gross weight" },
        { label: "KVP doubling period", value: "115 months", sub: "9 years and 7 months at 7.5%" },
        { label: "Employees and GDS", value: "4,17,000+", sub: "Including Gramin Dak Sevaks" },
      ],
    },
    {
      kind: "matrix",
      id: "ch33-speed-post-tiers",
      title: "Speed Post tiers on one card",
      caption:
        "Standard tariffs against the guaranteed clock introduced on 17 March 2026 (S.O. 4241(E)).",
      tone: "orange",
      columns: ["Tier", "Rate per 50 g, GST extra", "Coverage", "Guarantee"],
      rows: [
        {
          label: "Speed Post (standard)",
          sub: "Since 1 August 1986",
          cells: [
            "Rs 47 country / Rs 19 local",
            "Anywhere in India",
            "Time-bound delivery with OTP verification",
          ],
        },
        {
          label: "24 Speed Post",
          sub: "Documents, D+1",
          cells: [
            "Rs 38 local / Rs 94 inter-metro",
            "Six metros, every pin code",
            "Next-day delivery, Sundays counted",
          ],
        },
        {
          label: "48 Speed Post",
          sub: "Documents, D+2",
          cells: [
            "Rs 61 flat",
            "Six metros, every pin code",
            "Delivery within two days",
          ],
        },
      ],
    },
  ],
  officialData: [
    {
      label: "Post offices",
      value: "1,64,999",
      numeric: 164999,
      sub: "1,49,385 rural and 15,614 urban",
      source: "indiapost.gov.in — Our Organisation (accessed 2026)",
    },
    {
      label: "Speed Post per 50 g",
      value: "Rs 47 / Rs 19",
      sub: "Country / local, GST extra",
      source: "indiapost.gov.in — Mail Products (accessed 2026)",
    },
    {
      label: "eMO ceiling",
      value: "Rs 10,000",
      sub: "No fraction of a rupee",
      source: "indiapost.gov.in — Money Remittance (accessed 2026)",
    },
    {
      label: "KVP doubling period",
      value: "115 months",
      sub: "9 years and 7 months at 7.5%",
      source: "indiapost.gov.in — Saving Schemes (accessed 2026)",
    },
    {
      label: "PLI policies in force",
      value: "50 lakh+",
      sub: "As on 31 March 2021; the oldest insurer since 1884",
      source: "indiapost.gov.in — Insurance Services (accessed 2026)",
    },
  ],
};

// ============================================================================
// CHAPTER 34 — The Definitions Dictionary (Postal Manual Vol V, Chapter I)
// (Postal Manual Volume V, Rules 1-57-A)
// ============================================================================

const ch34: ChapterVisualPack = {
  chapterId: "ch-34-definitions-dictionary-vol5",
  diagrams: [
    {
      kind: "matrix",
      id: "ch34-examined-definitions",
      title: "The most-examined definitions",
      caption:
        "Head Office, Sub Office, Branch Office, Mail, Bag, Bundle and Beat — the seven terms Paper I keeps returning to.",
      tone: "teal",
      columns: ["Term", "Volume V meaning", "Rule anchor"],
      rows: [
        {
          label: "Head Office",
          sub: "Head Postmaster in charge",
          cells: [
            "Main office of account for its group of sub and branch offices",
            "Rules 5-8",
          ],
        },
        {
          label: "Sub Office",
          sub: "Sub-Postmaster in charge",
          cells: [
            "Subordinate to and in account with a Head Office",
            "Rules 5-8",
          ],
        },
        {
          label: "Branch Office",
          sub: "Branch Postmaster in charge",
          cells: [
            "Lowest status; direct account with its accounts office (HO or SO)",
            "Rules 5-8",
          ],
        },
        {
          label: "Mail",
          cells: [
            "What RMS carries — collected and distributed by Mail Offices and sections",
            "Rule 2",
          ],
        },
        {
          label: "Bag",
          cells: [
            "The family: mail, registered, parcel, transit, account, cash, special and camp bags",
            "Rules 26-37-A",
          ],
        },
        {
          label: "Bundle",
          cells: [
            "Faced unregistered articles tied with a check-slip; treated as one article",
            "Rules 24-25",
          ],
        },
        {
          label: "Beat",
          cells: [
            "The line worked by a section; the duty area of a postman",
            "Rule 55",
          ],
        },
      ],
    },
    {
      kind: "hierarchy",
      id: "ch34-dictionary-shelves",
      title: "The dictionary on four shelves",
      caption:
        "How Chapter I of Volume V arranges its 57 definitions — people, travelling units, bags and paperwork.",
      tone: "fuchsia",
      root: {
        label: "Volume V, Chapter I",
        sub: "Rules 1 to 57-A — the dictionary",
      },
      branches: [
        {
          label: "People and offices",
          children: [
            { label: "Postmaster-General (Rule 1)" },
            { label: "HO, GPO, SO, BO (Rules 5-8)" },
            { label: "TMO, Sorting Office, RLO (Rules 9-12)" },
          ],
        },
        {
          label: "The travelling side",
          children: [
            { label: "Transit sections (Rule 14)" },
            { label: "Mail Offices (Rule 15)" },
            { label: "Sets, trips, beats (Rules 21-22, 55)" },
          ],
        },
        {
          label: "Bags and bundles",
          children: [
            { label: "Mail, registered, parcel bags (Rules 26-31)" },
            { label: "Account, cash, special, camp bags (Rules 34-37-A)" },
            { label: "Check-slips and labelled bundles (Rules 24-25)" },
          ],
        },
        {
          label: "Paperwork and quality",
          children: [
            { label: "A orders and B orders (Rules 46-47)" },
            { label: "Due mail and sorting lists (Rules 52-53)" },
            { label: "Late, too-late, mis-sent, mis-directed (Rules 56-57)" },
          ],
        },
      ],
    },
    {
      kind: "matrix",
      id: "ch34-due-bag-board",
      title: "The due-bag board",
      caption:
        "Which bags must be made up even when empty, and which travel only as unusual mails.",
      tone: "rose",
      columns: ["Bag or bundle", "Due?", "Notes"],
      rows: [
        {
          label: "Mail bag",
          cells: ["Due", "Letter mail and unregistered parcels (Rule 26)"],
        },
        {
          label: "Registered bag",
          cells: ["Due", "Made up whether or not there is anything to send (Rule 28)"],
        },
        {
          label: "Transit bag",
          cells: ["Due", "Must contain a mail list (Rule 33)"],
        },
        {
          label: "Account bag",
          cells: ["Due", "Runs between an SO and its HO (Rule 34)"],
        },
        {
          label: "BO bag",
          cells: ["Due", "Between a BO and its accounts office (Rule 35)"],
        },
        {
          label: "Parcel bag",
          cells: ["Not due", "Unusual mail when dispatched (Rule 30)"],
        },
        {
          label: "Cash bag",
          cells: ["Not due", "Travels inside account or registered bags (Rule 36)"],
        },
        {
          label: "Special bag",
          cells: ["Not due", "Unusual when dispatched (Rule 37)"],
        },
        {
          label: "Camp bag",
          cells: ["Not due", "Unusual when dispatched (Rule 37-A)"],
        },
        {
          label: "Labelled bundle",
          cells: ["Not due", "Station above 14; territorial at 25 (Rule 24)"],
        },
        {
          label: "Registered bundle",
          cells: ["Not due", "Made when registered articles exceed two (Rule 27)"],
        },
        {
          label: "Insured bundle",
          cells: ["Not due", "Made when insured letters exceed one (Rule 29)"],
        },
      ],
    },
  ],
  officialData: [
    {
      label: "Definitions in Chapter I",
      value: "57",
      numeric: 57,
      sub: "Rules 1 to 57-A",
      source: "Postal Manual Vol V, Chapter I",
    },
    {
      label: "Station bundle threshold",
      value: "14 articles",
      sub: "Ordinarily above fourteen",
      source: "Postal Manual Vol V, Chapter I, Rule 24",
    },
    {
      label: "Territorial bundle threshold",
      value: "25 articles",
      sub: "25 and more for a state or country",
      source: "Postal Manual Vol V, Chapter I, Rule 24",
    },
    {
      label: "Airmail bag weight cap",
      value: "30 kg",
      sub: "An airmail bag or air TB must not exceed this",
      source: "Postal Manual Vol V, Chapter I, Rule 26-A",
    },
    {
      label: "Cage TB record load",
      value: "350 bags",
      numeric: 350,
      sub: "Chennai Central to Howrah, untouched in transit",
      source: "Postal Manual Vol V, Chapter I, Rule 44-A",
    },
  ],
};

// ============================================================================
// REGISTRY EXPORT
// ============================================================================

export const visualPacksPoGuideLate: ChapterVisualPack[] = [
  ch28,
  ch29,
  ch30,
  ch31,
  ch32,
  ch33,
  ch34,
];
