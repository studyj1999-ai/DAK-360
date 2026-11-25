/**
 * DAK 360 — Chapter 33 — Products & Services of India Post
 * ─────────────────────────────────────────────────────────────────────────────
 * A v2 premium chapter, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the syllabus's own list — Mails, Banking & Remittances,
 *      Insurance, Stamps, Business — after one opening section on the
 *      organisation that sells them (the website's own Our Organisation page).
 *   2. The India Post website is the PRIMARY reference (the syllabus itself
 *      names it); current names, rates and dates are the main story.
 *   3. Study pack and enrichment material (the Offerings map, the premium and
 *      domestic service tables, the case studies, the exam traps, the
 *      rapid-fire lines) is WOVEN into the exact shelf it belongs to — nothing
 *      sits in a separate "from the website" section.
 *   4. This is the OVERVIEW chapter: each dedicated product chapter (letters,
 *      parcels, Speed Post, the savings schemes, the money order) owns the
 *      deep procedure; this chapter owns the map and the headline numbers its
 *      own examFocus lists — network figures, Speed Post anchors, the rate
 *      table, the eMO ceiling, the PLI dates, the BNPL arithmetic.
 *
 * Facts policy: every figure below is printed in the chapter's own entry, its
 * study pack, its enrichment or its visual pack (all sourced to the India
 * Post website and Department of Posts orders). No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "The exam syllabus itself fixes the reference for this topic: 'Products and Services: Mails, Banking & Remittances, Insurance, Stamps and Business (Reference: India Post website)'. This chapter is that reference compressed into one map — the organisation behind the products, then each product family on its own shelf: the mail tiers from Letter to the guaranteed 24/48 Speed Post clock, the small-savings portfolio and the electronic money order, Postal Life Insurance and its rural sibling, and the business services that carry the bulk mailer.",
  why: "The Department has changed faster than any manual could keep up — the Post Office Act, 2023 replaced the 1898 Act, the Registered Parcel returned as India Post Parcel (Retail), Speed Post gained a time-definite guarantee, and the money order became the electronic eMO. An examinee who studies only the old guide will quote dead products and old rates, so the examiner points straight at the website's current names and numbers.",
  example: "A young family uses almost every shelf in one month. The father posts a Gyan Post book to his daughter in a hostel and a Speed Post document to a court, delivered with an OTP verified at the doorstep. The mother opens a Sukanya Samriddhi account at 8.2% and a Mahila Samman Savings Certificate at 7.5%. The grandfather, a retired teacher, pays his PLI premium online. And the family's garment business, posting more than Rs 50,000 of Speed Post a month, takes the cash discount instead of joining BNPL — while their neighbour's firm, crossing only Rs 10,000 a month, signs the BNPL agreement with a bank guarantee.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the organisation behind the products
  // ==========================================================================
  {
    heading: "The organisation behind the products",
    source: "Syllabus topic · India Post website — Our Organisation",
    blocks: [
      {
        kind: "para",
        text: "Everything the Department sells is sold through one machine: the Directorate in New Delhi, twenty-three Circles, and the largest postal network in the world. Learn the network's figures first — every product family below stands on them — then the legal frame that was rewritten in our own time.",
      },
      {
        kind: "concept",
        title: "The network in figures",
        lead: "The verified numbers the website publishes about itself",
        body: [
          "India Post, working under the Ministry of Communications, runs 1,64,999 post offices — 1,49,385 rural and 15,614 urban — across 23 postal circles and 54 regions, each Circle under a Chief Postmaster General. Besides the 23, the Base Circle serves the Armed Forces through the Army Postal Service.",
          "The machine is staffed by over 4,17,000 employees and Gramin Dak Sevaks, with 2,265 offices on Core Banking Solutions and 13,352 Aadhaar enrolment and updation centres. The Postal Services Board — the Chairman and seven Members holding Personnel, Operations, Technology, Financial Services, HRD, Infrastructure, and Service Quality & Marketing, with the Additional Secretary and Financial Advisor as permanent invitee — manages it all.",
        ],
        points: [
          "1,64,999 post offices — 1,49,385 rural, 15,614 urban",
          "23 Circles + the Base Circle · 54 regions",
          "4,17,000+ employees and Gramin Dak Sevaks",
          "2,265 CBS offices · 13,352 Aadhaar centres",
        ],
        source: "India Post website — Our Organisation (accessed 2026)",
        origin: "current",
      },
      {
        kind: "quote",
        label: "The Offerings map — the website's own table of contents",
        text: "The India Post website groups everything it sells under Offerings: Mail Parcel (Mail Products, 24/48 Speed Post); Business Services; Banking (Saving Schemes, India Post Payments Bank, Net Banking, Handbooks, Money Remittance Services); Insurance (Postal Life Insurance, Rural Postal Life Insurance, PMSBY, PMJJBY, Atal Pension Yojana); Citizen services (Aadhaar Services, India Post Passenger Reservation System, Post Office Passport Seva Kendra, Self Service Portal, Gangajal Services, Holy Blessings); Philately; and Initiatives (DIGIPIN, SPARSH/Philately, Competitions and Awards). The Mails and Parcel Services page is organised in three tabs: Premium, Domestic and International.",
        decode: "The syllabus says 'Reference: India Post website' — so the website's own menu is the exam's table of contents. Seven shelves (Mail Parcel, Business Services, Banking, Insurance, Citizen services, Philately, Initiatives) and three mail tabs (Premium, Domestic, International). Every 'which category does X belong to' question is answered from this map alone.",
        source: "India Post website — Offerings menu and Mails & Parcel Services page, Nov 2026",
      },
      { kind: "diagram", diagramId: "ch33-product-families" },
      {
        kind: "concept",
        title: "The legal frame — rewritten in our own time",
        lead: "The 2023 Act and the 2024 Regulations now frame the operational detail",
        body: [
          "The Post Office Act, 2023 replaced the century-old Indian Post Office Act, 1898, and the Post Office Regulations, 2024 — cited on the current website for parcel and payment rules — now carry the operational detail. The classic Guide remains the syllabus's book for procedure, but the product names and numbers below are the website's present.",
        ],
        points: [
          "Post Office Act, 2023 — replaced the Indian Post Office Act, 1898",
          "Post Office Regulations, 2024 — parcel and payment rules",
          "Present the Guide as the classic rules, the website as current practice",
        ],
        source: "India Post website — legal backdrop, Nov 2026",
        origin: "current",
      },
      { kind: "stats" },
      {
        kind: "callout",
        tone: "exam",
        title: "The examiner's opening volley",
        text: "Network numbers open this topic every year: 1,64,999 post offices (1,49,385 rural and 15,614 urban), 23 circles and 54 regions — the largest network in the world. Then the shelves: quote the family a product belongs to exactly as the Offerings map shelves it.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — Mails
  // ==========================================================================
  {
    heading: "Mails",
    source: "Syllabus topic · India Post website — Mails & Parcel Services",
    blocks: [
      {
        kind: "para",
        text: "The mail shelf is the website's first Offerings tab, organised in three tiers — Premium, Domestic and International. The domestic tier lists ten services; the premium tier is led by Speed Post and its new guaranteed clock; the international tier reaches 219 destinations.",
      },
      {
        kind: "concept",
        title: "The domestic ten",
        lead: "The official list, in the website's own order",
        body: [
          "The Domestic Mail Services page names ten services: Letter, Letter Card, Post Card, Book Post, Literature for Blind, Periodical Post, Registered Newspaper, India Post Parcel (Retail), India Post Parcel Last Mile, and Gyan Post — the concessional book transmission for students and learners.",
          "Each of these has its own dedicated chapter in this course; this chapter owns the list itself, exactly as the website prints it.",
        ],
        points: [
          "Letter, Letter Card, Post Card, Book Post",
          "Literature for Blind, Periodical Post, Registered Newspaper",
          "India Post Parcel (Retail), India Post Parcel Last Mile",
          "Gyan Post — books for learners, 300 g to 5 kg",
        ],
        source: "India Post website — Mails & Parcel Services, Domestic, Nov 2026",
        origin: "website",
      },
      {
        kind: "quote",
        label: "Speed Post — the flagship, born 1 August 1986",
        text: "The Department introduced Speed Post on 1st August 1986 for fast and reliable delivery of letters across the country. It is an affordable service delivering across the country at INR 47.00 (GST extra) and local at INR 19.00 (GST extra) for consignments up to 50 grams. Specifications for a Speed Post document: maximum weight up to 500 grams; size shall not exceed 420 mm x 297 mm x 24 mm (length, breadth, thickness). New features: OTP-based secure delivery, online payment facility, SMS-based delivery notifications, convenient online booking, real-time delivery updates, and registration facility for users.",
        decode: "Speed Post in one breath: born 1 August 1986; Rs 47 anywhere in India and Rs 19 local, per 50 grams, GST extra; documents up to 500 grams and 420 x 297 x 24 mm; OTP-based secure delivery at the doorstep; pick-up, proof of delivery, insurance and registration available as paid value-added services.",
        source: "India Post website — Mail Products, Premium services (Speed Post), Nov 2026",
      },
      {
        kind: "concept",
        title: "Speed Post's money rules",
        lead: "The compensation, insurance and discount figures the Premium page prints",
        body: [
          "Speed Post articles are insured up to Rs 5.00 lakh. Compensation for delay is a refund of the Speed Post charges; for loss of article, pilferage or damage it is double the Speed Post charges or Rs 1,000, whichever is less. A 24-hour booking facility operates at selected offices in major cities, and free pick-up serves corporate and bulk customers.",
          "The Book Now Pay Later credit facility exists for corporate and contract customers; a bulk customer who declines the credit and pays in full earns the Bulk Customer Discount when monthly Speed Post business exceeds Rs 2,00,000 in a calendar month.",
        ],
        points: [
          "Insurance ceiling — Rs 5.00 lakh",
          "Delay — refund of Speed Post charges",
          "Loss, pilferage or damage — double the charges or Rs 1,000, whichever is LESS",
          "Bulk Customer Discount — above Rs 2,00,000 a month, only if credit is declined and payment is in full",
        ],
        source: "India Post website — Mail Products, Premium services (Speed Post), Nov 2026",
        origin: "website",
      },
      {
        kind: "concept",
        title: "The guaranteed clock — 24 and 48 Speed Post",
        lead: "The first time-definite guarantee in the Department's history, from 17 March 2026",
        body: [
          "With effect from 17 March 2026, 24 Speed Post guarantees next-day (D+1) delivery of documents and 24 Speed Post Parcel the same D+1 for goods, while 48 Speed Post guarantees delivery within 2 days (D+2) — metro-to-metro across every pin code of New Delhi, Mumbai, Bengaluru, Chennai, Kolkata and Hyderabad, when booked before the 4 PM cut-off at identified Post Offices.",
          "The premium tiers count calendar days, so Sundays are delivering days; a missed D+1/D+2 date earns the sender the full postage back, claimed online within 7 days quoting the article number. July 2026 brought the first-ever postal definition of a document — paper-like, 500 grams or less, within 420 x 297 x 24 mm.",
        ],
        points: [
          "24 Speed Post — D+1, documents and goods",
          "48 Speed Post — D+2, flat Rs 61 up to 50 g",
          "Six metros, every pin code, book by 4 PM",
          "Sundays count — a missed date returns the full postage (claim online within 7 days)",
        ],
        source: "Department of Posts — S.O. 4241(E) and the 24/48 Speed Post pages (accessed 2026)",
        origin: "current",
      },
      { kind: "diagram", diagramId: "ch33-speed-post-tiers" },
      {
        kind: "factgrid",
        title: "The guaranteed tiers' retail anchors",
        facts: [
          { label: "24 Speed Post, local", value: "Rs 38 up to 50 g" },
          { label: "24 Speed Post, inter-metro", value: "Rs 94 up to 50 g" },
          { label: "48 Speed Post", value: "Rs 61 flat, any distance" },
          { label: "All tariffs", value: "w.e.f. 1 Aug 2026, GST extra" },
        ],
        source: "S.O. 4241(E) — retail tariffs w.e.f. 1 August 2026",
      },
      {
        kind: "concept",
        title: "Gyan Post — the student's concession with teeth",
        lead: "Books for learners, 300 grams to 5 kilograms",
        body: [
          "Gyan Post carries books prescribed in syllabi of recognised boards, universities and statutory bodies, literature of social, cultural or religious nature, and textbooks for competitive examinations. The packet bears the inscription 'Gyan Post' outside, carries no advertisements beyond incidental announcements, no commercial books, and no price lists — an invoice of the sent publication is the only exception.",
          "Gyan Post items are trackable only — never untracked or ordinary — and travel by surface mode, address-specific; registration, proof of delivery and insurance are available on payment. On infringement, the packet is treated as an India Post Parcel (Retail) item and charged on delivery with double the deficiency between postage already paid and postage payable.",
        ],
        points: [
          "Minimum weight 300 grams — maximum 5 kg",
          "Surface mode only, trackable only",
          "Inscription 'Gyan Post' outside the packet",
          "Infringement — re-billed as a retail parcel at double the deficiency",
        ],
        source: "India Post website — Mails & Parcel Services, Domestic (Gyan Post), Nov 2026",
        origin: "website",
      },
      {
        kind: "concept",
        title: "India Post Parcel (Retail) — the Registered Parcel reborn",
        lead: "Anything over 500 grams or 140 x 90 mm, fully pre-paid and accountable",
        body: [
          "The Registered Parcel Service, earlier in operation, has been reintroduced as India Post Parcel (Retail), offered to individual and bulk customers, every parcel treated as an accountable item. An item is a parcel if it weighs more than 500 grams OR meets the minimum dimensions — 100 mm in roll form (sum of length and twice diameter 170 mm) or 140 x 90 mm otherwise (tolerance plus or minus 2 mm).",
          "The ceilings: length up to 1.5 metres, length plus girth up to 3 metres, gross weight up to 35 kg. Every parcel bears the inscription 'India Post Parcel', postage is fully pre-paid under rule 9 of the Post Office Regulations, 2024, and non-letter items are declared 'merchandise' by the customer under regulation 87(1).",
        ],
        points: [
          "The parcel test — more than 500 g OR the minimum size; either suffices",
          "1.5 m length · 3 m length-plus-girth · 35 kg gross",
          "Every parcel an accountable, inscribed, fully pre-paid item",
        ],
        source: "India Post website — Mails & Parcel Services, Domestic (India Post Parcel, Retail), Nov 2026",
        origin: "website",
      },
      {
        kind: "concept",
        title: "The international tier — 219 destinations",
        lead: "EMS at the top, letter post at the base, three parcel speeds",
        body: [
          "Express Mail Service is the fastest documented service worldwide; the International Letter Post Item is the basic service, booked at all post offices and available for 219 destinations — letters, postcards, aerogramme, printed papers, blind literature and the M Bag of bulk printed matter for one addressee at one address.",
          "Above postage, registration costs Rs 150 per article (Rs 750 per M Bag). The tracked shelves are the International Tracked Packet Service and Air Parcel; surface airlifted (SAL) and surface parcel complete the family. Export of commercial items through the postal channel is supported by the DakGhar Niryat Kendra portals.",
        ],
        points: [
          "EMS — the fastest documented service",
          "Letter post — 219 destinations, books at every post office",
          "Registration — Rs 150 per article, Rs 750 per M Bag",
          "Air Parcel, SAL and surface parcel — the three speeds",
        ],
        source: "India Post website — Mails & Parcel Services, International, Nov 2026",
        origin: "website",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Speed Post or registered post — the customer's arithmetic",
        text: "A customer sending an original certificate to a university weighs the two services: Speed Post books at Rs 47 plus GST up to 50 grams to any address in the country, carries OTP-based secure delivery and insurance up to Rs 5 lakh — but its compensation for loss, pilferage or damage is capped at double the charges or Rs 1,000, whichever is less. Registered post offers the classic accountable receipt and proof of delivery. The choice is about the clock and the OTP, never about bigger compensation.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The mail-shelf traps",
        text: "Gyan Post is trackable only and travels by surface, never by air — its 300 grams is a MINIMUM, the only minimum weight in the domestic family. The parcel test is EITHER more than 500 grams OR at least 140 x 90 mm. And Speed Post compensation is double the charges or Rs 1,000, whichever is LESS — never whichever is more.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — Banking & Remittances
  // ==========================================================================
  {
    heading: "Banking & Remittances",
    source: "Syllabus topic · India Post website — Saving Schemes and Money Remittance",
    blocks: [
      {
        kind: "para",
        text: "The Banking shelf carries the full small-savings portfolio with the website's current rates, the electronic money order, and India Post Payments Bank. The rate table below is the fastest multi-mark question bank on this topic — learn it as one table, exactly as the website prints it.",
      },
      {
        kind: "table",
        title: "Small savings rates as published on the website",
        columns: ["Scheme", "Rate", "How paid or compounded"],
        rows: [
          ["Post Office Savings Account", "4.0% per annum", "Simple interest"],
          ["National Savings Recurring Deposit", "6.7% per annum", "Quarterly compounded"],
          ["National Savings Time Deposit", "6.9% to 7.5%", "Varies based on the period"],
          ["Monthly Income Scheme", "7.4% per annum", "Payable monthly"],
          ["Senior Citizens Savings Scheme", "8.2% per annum", "The highest current rate"],
          ["Public Provident Fund", "7.1% per annum", "Compounded yearly"],
          ["Sukanya Samriddhi Account", "8.2% per annum", "Yearly compounded"],
          ["Kisan Vikas Patra", "7.5%", "Compounded yearly — doubles in 115 months (9 years 7 months)"],
          ["Mahila Samman Savings Certificate, 2023", "7.5%", "Compounded quarterly"],
          ["National Savings Certificate (VIII Issue)", "7.7%", "Payable at maturity, compounded yearly"],
        ],
        source: "India Post website — Saving Schemes, Nov 2026",
        note: "The PM CARES for Children Scheme, 2021 is also listed under schemes, administered without a declared rate of interest. Nomination is compulsory at opening and covers up to four individuals (change costs Rs 50 plus GST); accounts transfer between CBS offices for Rs 100 plus GST; maturity values below Rs 20,000 are paid in cash, Rs 20,000 and above only by account-payee cheque or credit to a PO Savings Account.",
      },
      {
        kind: "concept",
        title: "The electronic money order — eMO",
        lead: "Rs 10,000, no fractions, paid at the doorstep",
        body: [
          "The money order today is the electronic eMO: a single money order may be issued for a maximum of ten thousand rupees and shall not include a fraction of a rupee. Payment is ordinarily made at the address of the payee, to the payee or any person authorised by the payee; a certificate of payment is issued on request within three months from the date of booking.",
          "Redirection is free on the payee's request with identity proof; the remitter may stop payment until the delivery office issues the order to the postman, the refund then excluding commission; a refusal sends the amount back, again excluding commission.",
        ],
        points: [
          "Ceiling — Rs 10,000 per single money order, no fraction of a rupee",
          "Certificate of payment — requested within three months of booking",
          "Redirection free; stop-payment only until the postman carries the order",
        ],
        source: "India Post website — Money Remittance Services, Nov 2026",
        origin: "website",
      },
      {
        kind: "concept",
        title: "IPPB, net banking and ePassbook",
        lead: "The digital counter behind the schemes",
        body: [
          "India Post Payments Bank, net banking and mobile banking complete the shelf: net banking opens RD and TD accounts and takes deposits into RD, PPF and SSA; ePassbook — registered with account number and CIF ID — offers balance enquiry anytime and a mini statement of the last five transactions for SB, PPF and SSA.",
          "Mutual fund products and ECS ride the same counter. The deep procedure of each scheme belongs to its own chapter in this course; this chapter owns the shelf and the rates.",
        ],
        points: [
          "ePassbook — balance enquiry and last-five-transactions mini statement",
          "Net banking — opens RD/TD, deposits into RD, PPF and SSA",
          "IPPB — the payments bank arm",
        ],
        source: "India Post website — Banking, Nov 2026",
        origin: "website",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The rate champions",
        text: "The two 8.2s are SCSS and Sukanya Samriddhi; NSC's 7.7 pays at maturity; KVP's 7.5 doubles in 115 months — 9 years and 7 months; and the eMO ceiling of Rs 10,000 with no fraction of a rupee is the single most-repeated banking number on this shelf.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — Insurance
  // ==========================================================================
  {
    heading: "Insurance",
    source: "Syllabus topic · India Post website — Insurance Services",
    blocks: [
      {
        kind: "para",
        text: "The insurance shelf has two of its own products — Postal Life Insurance, the country's oldest life insurer, and Rural Postal Life Insurance, born of a committee's finding — and distributes the Government's three social security schemes beside them.",
      },
      {
        kind: "concept",
        title: "Postal Life Insurance — the oldest life insurer in the country",
        lead: "1 February 1884, a welfare scheme that outgrew the Department",
        body: [
          "PLI was introduced on 1 February 1884 as a welfare scheme for postal employees, extended to the Telegraph Department in 1888, and in 1894 to female employees of the P&T Department when no other insurer covered female lives. It holds more than 50 lakh policies as on 31 March 2021.",
          "Eligibility has widened to employees of Central and State Governments, Defence and Para-Military services, PSUs, banks, educational institutions, local bodies, professionals — doctors, engineers, chartered accountants, MBAs, lawyers — and employees of companies listed on the NSE and BSE.",
        ],
        points: [
          "1884 — postal employees · 1888 — Telegraph · 1894 — female employees",
          "The oldest life insurer in India, 50 lakh+ policies (31 March 2021)",
          "Premiums payable online at pli.indiapost.gov.in",
        ],
        source: "India Post website — Insurance Services (PLI), Nov 2026",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Rural Postal Life Insurance — born of the Malhotra finding",
        lead: "24 March 1995, for weaker sections and women workers",
        body: [
          "RPLI was introduced on 24 March 1995 after the Malhotra Committee found in 1993 that only 22 per cent of the insurable population was insured and life insurance funds were just 10 per cent of gross household savings. It exists to cover the rural public — especially weaker sections and women workers — through the vast rural post-office network at low cost.",
          "RPLI eligibility has since been extended to persons maintaining an operative Savings Bank Account with a Post Office Savings Bank or any Scheduled Bank in India.",
        ],
        points: [
          "24 March 1995 — after the Malhotra Committee (1993)",
          "Malhotra's finding — 22% insured, 10% of household savings",
          "Now open to any operative POSB or Scheduled Bank account holder",
        ],
        source: "India Post website — Insurance Services (RPLI), Nov 2026",
        origin: "website",
      },
      {
        kind: "table",
        title: "The social security schemes at the post office",
        columns: ["Scheme", "Cover", "Who can join", "Where or how"],
        rows: [
          ["APY — Atal Pension Yojana", "Pension", "Completed 18 years and below 40 on the day of applying", "Any authorised CBS post office; contributions debited from the Savings Account on Standing Instruction"],
          ["PMSBY", "Accidental death and disability — accident only, one-year cover renewable yearly", "Savings bank account holders aged 18 to 70, through one savings bank account only", "General insurers via banks; Aadhaar the primary KYC"],
          ["PMJJBY", "Life insurance — death due to ANY reason, one-year cover renewable yearly", "Savings bank account holders aged 18 to 50, through one savings bank account only", "Life Insurance Corporation of India and other life insurers via banks; Aadhaar the primary KYC"],
        ],
        source: "India Post website — Insurance pages (APY, PMSBY, PMJJBY), Nov 2026",
        note: "APY is shown on the website under the Jansuraksha Scheme umbrella together with PMSBY and PMJJBY; APY contributions are debited monthly, quarterly or half-yearly as opted, based on the Standing Instruction in the APY Subscriber Registration Form.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The examiner's favourite swap",
        text: "PMSBY covers accidental death and disability only, ages 18 to 70; PMJJBY covers death due to ANY reason, ages 18 to 50, through LIC. Both allow enrolment through one savings bank account only, with Aadhaar as the primary KYC — and both are one-year covers, renewable from year to year. Learn the pairing as a pair, never as one scheme.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 5 — Stamps, Business and the citizen counter
  // ==========================================================================
  {
    heading: "Stamps, Business and the citizen counter",
    source: "Syllabus topic · India Post website — Philately, Business Services, Citizen Services",
    blocks: [
      {
        kind: "para",
        text: "The last shelves carry the Department's cultural products, its credit machine for bulk mailers, and the citizen services that bring other arms of the Government to the postal counter. The syllabus names them as 'Stamps' and 'Business'; the website shelves them as Philately, Business Services, Citizen Services and Initiatives.",
      },
      {
        kind: "concept",
        title: "Philately and the distinctive retail shelf",
        lead: "Stamps as ambassadors of a nation's heritage",
        body: [
          "Philately is the Department's cultural product — served by the Philately website, the philatelic bureaux, the 'Buy Stamps' portal and the SPARSH school programme. Stamps are sold on the e-Post Office portal.",
          "The distinctive retail offerings include Gangajal — 250 ml Gangotri bottles at Rs 30 across counters, delivered at Rs 121, Rs 201 and Rs 321 for one, two and four bottles including Speed Post charges, with no GST charged on Gangajal — and Holy Blessings.",
        ],
        points: [
          "SPARSH — the school philately programme",
          "Gangajal — Rs 30 at the counter; Rs 121 / 201 / 321 delivered, no GST",
          "Stamps buyable on the e-Post Office portal",
        ],
        source: "India Post website — Philately, Citizen services (Gangajal), Nov 2026",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Book Now Pay Later — the bulk mailer's credit",
        lead: "Rs 10,000 a month qualifies; the bill comes by the 7th",
        body: [
          "A bulk customer is anyone providing Rs 10,000 worth of Speed Post business in a calendar month at a Speed Post booking office. The BNPL customer applies in the prescribed form, signs an agreement with the designated authority and furnishes a bank guarantee; the contract runs one year, renewable annually.",
          "Bills are prepared monthly and raised by the 7th day of the following month, payable in full by the last day of that month; default attracts penalty at 12 per cent per annum from the bill date. A bulk customer who declines credit and pays at booking gets a discount when the month's Speed Post business reaches Rs 50,000 or more.",
        ],
        points: [
          "Rs 10,000 a month — the qualifying threshold",
          "Agreement + bank guarantee — one year, renewable annually",
          "Bill by the 7th, pay by month-end, 12% p.a. penalty on default",
          "Rs 50,000+ cash business earns the discount instead",
        ],
        source: "indiapost.gov.in — Business Services, BNPL overview (accessed 2026)",
        origin: "website",
      },
      {
        kind: "compare",
        title: "The bulk discount threshold — two pages, two figures",
        book: "The BNPL overview page rewards the cash-paying bulk customer at Rs 50,000 or more of Speed Post business in a calendar month.",
        today: "The Speed Post Premium page prints the Bulk Customer Discount at monthly Speed Post business exceeding Rs 2,00,000 — and only for bulk customers who decline the credit facility and pay in full.",
        examAnswer:
          "Read the question's source: a question quoting the BNPL page expects Rs 50,000; a question quoting the Speed Post page's Bulk Customer Discount expects Rs 2,00,000 with the declined-credit condition.",
        source: "India Post website — BNPL overview · Speed Post Premium services, Nov 2026",
      },
      {
        kind: "concept",
        title: "The rest of the business shelf",
        lead: "Direct Post, Media Post, e-Post, e-Payment and franking",
        body: [
          "Direct Post carries unaddressed mail; Media Post sells advertising space on postcards, letters and even mail vans; e-Post is the email-to-post hybrid; e-Payment is the collect-any-bill platform; franking solutions serve machine-made impressions; and Direct Marketing services complete the shelf.",
        ],
        points: [
          "Direct Post — unaddressed mail",
          "Media Post — advertising on postcards, letters and mail vans",
          "e-Post — email-to-post hybrid · e-Payment — collect-any-bill",
          "Franking solutions — machine-made impressions",
        ],
        source: "India Post website — Business Services, Nov 2026",
        origin: "website",
      },
      {
        kind: "concept",
        title: "Citizen services and the digital counter",
        lead: "Aadhaar, railway tickets, passports — and one helpline",
        body: [
          "Citizen services bring the Government to the counter: Aadhaar enrolment and updation at 13,352 centres, Passenger Reservation System railway tickets, Post Office Passport Seva Kendras with the Ministry of External Affairs, bill collection and the sale of forms.",
          "The DakSewa app and the customer portal put tracking — consignment, money order and complaint IDs — postage calculation and e-receipts on the phone. The helpline 18002666868 works 8 AM to 8 PM with IVRS round the clock, 365 days; IPPB queries go to 155299. The DIGIPIN initiative gives every address a standard national digital address code.",
        ],
        points: [
          "13,352 Aadhaar centres · PRS tickets · POPSK passports",
          "Helpline 18002666868 — 8 AM to 8 PM, IVRS 24x7, 365 days",
          "IPPB queries — 155299",
          "DIGIPIN — the national digital address code",
        ],
        source: "India Post website — Customer Care and Citizen Services, Nov 2026",
        origin: "website",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "One family, every shelf",
        text: "The chapter's opening scene is the exam in miniature: a Gyan Post book (Mails), a Sukanya account at 8.2% and a Mahila Samman certificate at 7.5% (Banking), a PLI premium paid online (Insurance), and a garment business choosing the Rs 50,000 cash discount over BNPL (Business). If you can place each product on its shelf, you can answer every 'which family' question the examiner writes.",
      },
    ],
  },
];
