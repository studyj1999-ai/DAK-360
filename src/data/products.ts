/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — Products & Services catalogue (verified Nov 2026)
 * Categories: Mail & Parcels · International · Business · Financial ·
 * Citizen & Other services.
 * ═══════════════════════════════════════════════════════════════════ */

export type ProductCategory = 'mail' | 'international' | 'business' | 'financial' | 'citizen'

export const CATEGORY_META: Record<ProductCategory, { label: string; blurb: string; tile: string }> = {
  mail: { label: 'Mail & Parcels', blurb: 'Everyday domestic products — letters, postcards, parcels and the new tariff lines', tile: 'from-[#C8102E] to-[#E4572E]' },
  international: { label: 'International', blurb: '219 destinations — letters, EMS, parcels, tracked packets and M bags', tile: 'from-[#0D9488] to-[#38BDF8]' },
  business: { label: 'Business & Bulk', blurb: 'Bulk acceptance, e-commerce logistics and export facilitation', tile: 'from-[#7C3AED] to-[#A855F7]' },
  financial: { label: 'Banking & Insurance', blurb: 'POSB schemes, IPPB accounts, PLI/RPLI and social security', tile: 'from-[#15803D] to-[#4ADE80]' },
  citizen: { label: 'Citizen & Other Services', blurb: 'Aadhaar, passport, railways, Gangajal, philately and DIGIPIN', tile: 'from-[#B8860B] to-[#F5C542]' },
}

export interface Product {
  id: string
  name: string
  category: ProductCategory
  tagline: string
  what: string
  features: string[]
  rates?: string[]
  ratesNote?: string
  rules?: string[]
  link?: { label: string; href: string }
}

export const PRODUCTS: Product[] = [
  /* ── MAIL & PARCELS ─────────────────────────────────────────── */
  {
    id: 'letter',
    name: 'Letter (Inland Letter Post)',
    category: 'mail',
    tagline: 'The classic sealed first-class mail — up to 500 g.',
    what: 'A letter is first-class domestic mail in a closed envelope, enjoying priority transmission and delivery. It is the base product of the postal network.',
    features: [
      'Up to 20 g ₹5; every additional 20 g or part ₹5',
      'Maximum weight 500 g for domestic letters',
      'First-class transmission: priority in bags and sorting',
      'Can be registered, insured or sent with AD at applicable VAS fees',
    ],
    rates: ['Up to 20 g — ₹5', 'Every 20 g / part thereafter — ₹5'],
    rules: [
      'Registration fee for letters ₹5; insurance from ₹10; POD ₹10; AD ₹3',
      'Letters must be in closed covers; open covers are treated as postcards',
    ],
    link: { label: 'Domestic tariff (official)', href: 'https://www.indiapost.gov.in/mail&Parcel/mailproducts/domesticservices/domestictariff' },
  },
  {
    id: 'letter-card',
    name: 'Inland Letter Card',
    category: 'mail',
    tagline: 'The blue airmail card — ₹2.50, words travel without envelopes.',
    what: 'A single folded card that forms its own envelope; writing inside, address outside. A fixed-rate product — whatever fits, goes for ₹2.50.',
    features: ['Flat ₹2.50 postage', 'Fixed format — no weight slabs', 'Priority first-class transmission'],
    rates: ['Letter card — ₹2.50'],
  },
  {
    id: 'postcard',
    name: 'Postcard',
    category: 'mail',
    tagline: '₹0.50 — the most affordable written communication in India.',
    what: 'An open card (14 × 9 cm) with the message on one side and the address on the other. The single postcard costs 50 paise — the cheapest postal article in the country.',
    features: [
      'Single postcard ₹0.50 · reply postcard ₹1 · printed/picture postcard ₹6',
      'Open communication — not sealed; not for confidential content',
      'Historic note: Meghdoot and competition postcards were earlier sold for event/quiz use',
    ],
    rates: ['Single postcard — ₹0.50', 'Reply postcard — ₹1', 'Printed / picture postcard — ₹6'],
  },
  {
    id: 'book-post',
    name: 'Book Post',
    category: 'mail',
    tagline: 'Printed books and similar matter at concessional rates.',
    what: 'For printed books, sheet music, maps and similar printed matter sent in open or transparent covers, at rates below letters.',
    features: ['First 50 g ₹4; every additional 50 g/part ₹3', 'Cover must permit contents inspection', 'No personal correspondence may be enclosed'],
    rates: ['First 50 g — ₹4', 'Each additional 50 g / part — ₹3'],
  },
  {
    id: 'periodical-post',
    name: 'Periodical Post',
    category: 'mail',
    tagline: 'Registered newspapers & periodicals by value slabs.',
    what: 'For periodicals registered with the RNI (or State authority) — the tariff depends on the cover value of the publication: ₹2/₹3 for ₹1–₹20 value, up to ₹8/₹9 for ₹51+.',
    features: [
      'Value ₹1–₹20: first 100 g ₹2, addl ₹3',
      'Value ₹21–₹50: first 100 g ₹4, addl ₹5',
      'Value ₹51+: first 100 g ₹8, addl ₹9',
      'Registered newspapers (single copy): ₹0.25 up to 50 g',
    ],
    rates: ['Periodical ₹1–₹20 — ₹2 + ₹3/100 g', 'Periodical ₹21–₹50 — ₹4 + ₹5/100 g', 'Periodical ₹51+ — ₹8 + ₹9/100 g', 'Newspaper single copy ≤50 g — ₹0.25'],
  },
  {
    id: 'blind-literature',
    name: 'Literature for the Blind',
    category: 'mail',
    tagline: 'Postage-free, up to 7 kg.',
    what: 'Books, papers and letters impressed in Braille or other special type for the use of the blind — transmitted free of postage domestically and up to 7 kg internationally.',
    features: ['Fully exempt from postage', 'Domestic: free', 'International: up to 7 kg'],
  },
  {
    id: 'gyan-post',
    name: 'Gyan Post',
    category: 'mail',
    tagline: 'New educational-books product — 300 g to 5 kg, trackable.',
    what: 'Introduced for sending educational books: syllabus books of recognised boards/universities, government correspondence courses, socially/culturally/religically significant literature, and textbooks used by competitive-exam aspirants.',
    features: [
      'Up to 300 g ₹20 · 301–500 g ₹25 (GST extra; higher weights on the published scale)',
      'Minimum 300 g, maximum 5 kg',
      'Always trackable — never untracked/ordinary; address-specific delivery',
      'Surface transmission; VAS available (registration ₹5, POD ₹10, insurance)',
      'Ineligible content (periodicals, commercial books, ads beyond limits) is charged as India Post Parcel Retail with double the deficiency on delivery',
    ],
    rates: ['Up to 300 g — ₹20 (+GST)', '301–500 g — ₹25 (+GST)'],
    rules: [
      'Packets must bear the inscription “Gyan Post”',
      'No regular-interval publications (magazines/journals) allowed',
      'Each book must carry the printer/publisher name',
    ],
  },
  {
    id: 'registered-post',
    name: 'Registered Post',
    category: 'mail',
    tagline: 'Accountable, traceable delivery with proof of posting.',
    what: 'Registration converts any letter article into accountable mail: a unique number, counter receipt, transmission through accountable bags, and delivery to the addressee (or authorised person) with record. Insurance, VPP, AD and COD can be added.',
    features: [
      'Registration ₹5 (letters) / ₹17 (India Post Parcel, mandatory)',
      'Insurance ₹10 up to ₹200 declared value, then ₹6 per ₹100',
      'Acknowledgement Due (AD) ₹3 — card comes back signed as proof',
      'COD ₹10 (1.6% of value, min ₹10) · Redirection ₹10',
    ],
    rates: ['Registration (letters) — ₹5', 'Registration (India Post Parcel) — ₹17', 'Insurance — ₹10 (≤₹200) + ₹6/₹100', 'AD — ₹3', 'COD — ₹10 (1.6%, min ₹10)'],
  },
  {
    id: 'speed-post',
    name: 'Speed Post',
    category: 'mail',
    tagline: 'India’s largest express network — documents from ₹19 (new tariff).',
    what: 'Launched 1 August 1986, Speed Post is the flagship time-bound express service. Documents and parcels move with priority, air transmission and real-time tracking. Document tariff was revised effective 1 October 2025 (first revision since October 2012).',
    features: [
      'Documents: up to 50 g ₹19 local / ₹47 anywhere; 51–250 g and 251–500 g slabs by distance',
      'Parcels: zonal Speed Post Parcel tariff (effective 01.08.2026)',
      'New VAS: addressee-specific Registration ₹5+GST; OTP-based secure delivery ₹5+GST',
      '10% student discount · 5% new bulk customer discount',
      'Money-back guarantee, OTP secure delivery and Sunday delivery under 24/48 Speed Post',
    ],
    rates: ['Up to 50 g — ₹19 local / ₹47 other', '51–250 g — ₹24 local to ₹77 (above 2000 km)', '251–500 g — ₹28 local to ₹93 (above 2000 km)', 'GST extra'],
    rules: [
      'Documents above 500 g are booked as Speed Post Parcel',
      'Booking at counters, online (self-booking) and free pickup for bulk customers',
    ],
    link: { label: 'PIB — revised Speed Post tariff', href: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2171937' },
  },
  {
    id: '24-48-speed-post',
    name: '24/48 Speed Post',
    category: 'mail',
    tagline: 'Premium guaranteed next-day / 48-hour delivery.',
    what: 'The premium Speed Post tier: next-day delivery on the dedicated high-speed network (24), or within 48 hours (48), with a money-back guarantee for delayed deliveries.',
    features: [
      'Next-day delivery via dedicated network',
      'OTP-based secure delivery',
      '7-days-a-week delivery, including Sundays',
      'Money-back guarantee on delay',
      'Priority handling and priority air transmission',
      'Real-time tracking',
    ],
  },
  {
    id: 'ipp',
    name: 'India Post Parcel',
    category: 'mail',
    tagline: 'The re-branded national parcel — zonal tariff from 1 Aug 2026.',
    what: 'India Post Parcel is the core merchandise product (subsuming the old Retail/Express Parcel brands). From 1 August 2026 it runs on a uniform zonal tariff in Retail and Contractual variants — local, within-state, zone/metro and other-states rates.',
    features: [
      'Retail from ₹28 (≤500 g local) · Contractual from ₹27 (other states ₹35)',
      'Every additional kg beyond 5 kg: ₹30/₹50/₹70/₹90 (retail)',
      'Mandatory registration ₹17 (retail); insurance, POD, COD available',
      'Contractual customers get revenue-slab discounts (5–17%) and pickup included',
      'Book up to 20 kg (counter); higher by arrangement',
    ],
    rates: ['Retail ≤500 g — ₹28 / ₹65 / ₹70 / ₹72', 'Retail 4–5 kg — ₹174 / ₹324 / ₹420 / ₹515', 'Addl. kg (retail) — ₹30 / ₹50 / ₹70 / ₹90', 'GST extra'],
    link: { label: 'Parcel tariff circular (Aug 2026)', href: 'https://utilities.cept.gov.in/dop/pdfbind.ashx?id=15332' },
  },
  {
    id: 'last-mile',
    name: 'India Post Parcel Last Mile',
    category: 'mail',
    tagline: 'New contractual product (01.08.2026) — delivery-only logistics.',
    what: 'For e-commerce and bulk shippers who induct parcels at the delivery post office or an identified parcel hub for local-jurisdiction delivery — paying only for the last mile.',
    features: [
      '≤2 kg: ₹15 (delivery office) / ₹20 (hub) · 2–5 kg: ₹22 / ₹35',
      'Agreement-based (bulk/corporate customers only)',
      'Max 5 kg; volumetric or gross weight, whichever is higher',
      'POD, insurance, COD available at India Post Parcel fees',
    ],
    rates: ['Up to 2000 g — ₹15 (DO) / ₹20 (hub)', '2001–5000 g — ₹22 (DO) / ₹35 (hub)', 'GST extra'],
  },
  {
    id: 'logistics-post',
    name: 'Logistics Post',
    category: 'mail',
    tagline: 'End-to-end B2B supply-chain solutions.',
    what: 'Customised logistics for enterprises: warehousing, pick-pack, line-haul and distribution using the postal network — priced by contract.',
    features: ['Dedicated supply-chain design', 'Warehousing and inventory handling', 'Multi-modal line-haul', 'Custom SLAs and KPI reporting'],
  },

  /* ── INTERNATIONAL ──────────────────────────────────────────── */
  {
    id: 'intl-letter',
    name: 'International Letter Post',
    category: 'international',
    tagline: 'Letters and postcards to 219 countries.',
    what: 'Basic international letter-post: letters, postcards, aerogrammes, printed papers and literature for the blind to every major destination, booked at any post office.',
    features: [
      '219 destinations',
      'Letters/printed papers up to 2 kg; blind literature up to 7 kg',
      'Registration ₹150; acknowledgement/advice of delivery ₹15–₹35',
      'Registered-item compensation: contents value or 30 SDR, whichever is less, plus postage',
    ],
    rules: ['Postcard size 14 × 9 cm', 'Letters: max 900 mm L+W+D; min surface 90 × 140 mm', '1 SDR = ₹115.2060 (2026)'],
    link: { label: 'Official postage calculator', href: 'https://www.indiapost.gov.in/calculate-postage' },
  },
  {
    id: 'ems',
    name: 'International EMS (Speed Post)',
    category: 'international',
    tagline: 'The express international product.',
    what: 'Express Mail Service — the fastest international postal product, with priority handling, air transmission, end-to-end tracking and delivery information exchanged between postal operators.',
    features: ['Country- and weight-based tariff (official calculator)', 'Trackable end to end', 'Documents and merchandise', 'Insurance and registration available'],
  },
  {
    id: 'intl-parcel',
    name: 'International Air / Surface Parcel',
    category: 'international',
    tagline: 'Up to 20–30 kg parcels across the globe.',
    what: 'Air parcel and surface (sea/land) parcel services for merchandise — surface for economy, air for speed. Registration ₹30, track & trace ₹25, insurance from ₹50.',
    features: ['Registration ₹30', 'Track & trace ₹25', 'Insurance from ₹50', 'Customs declaration (CN22/CN23) required'],
  },
  {
    id: 'intl-tracked-packet',
    name: 'International Tracked Packet',
    category: 'international',
    tagline: 'E-commerce packets with tracking, up to 2 kg.',
    what: 'A competitively priced packet product for lightweight e-commerce merchandise with end-to-end tracking — registration ₹20, insurance up to ₹50,000 at ₹35.',
    features: ['Registration ₹20', 'Insurance ₹35 (up to ₹50,000)', 'Ideal for small cross-border sellers'],
  },
  {
    id: 'm-bag',
    name: 'M Bag (Bulk Bag)',
    category: 'international',
    tagline: 'Special bags of printed matter — up to 30 kg.',
    what: 'Special bags containing newspapers, periodicals, books and similar printed documentation for the same addressee at the same address — up to 30 kg per bag.',
    features: ['Registration ₹25', 'Insurance ₹40', 'Advice of delivery ₹20', 'M-Bag compensation: 150 SDR'],
  },

  /* ── BUSINESS & BULK ────────────────────────────────────────── */
  {
    id: 'business-post',
    name: 'Business Post',
    category: 'business',
    tagline: 'One window for corporate mail — pickup to delivery.',
    what: 'Business Post gives corporate customers end-to-end mail management: scheduled pickup, mailroom solutions, franking/production, transmission priority and delivery — all on one contract.',
    features: ['Dedicated account management', 'Pickup and mailroom services', 'Volume-linked pricing', 'MIS reporting'],
  },
  {
    id: 'media-post',
    name: 'Media Post',
    category: 'business',
    tagline: 'Brands on postal products and premises.',
    what: 'Advertising space on postal articles and premises: customized ‘My Stamp’ sheets with brand art, postcards, letter-box wraps and space branding at post offices.',
    features: ['My Stamp corporate sheets', 'Postcard and letter advertising', 'Post-office premises branding'],
  },
  {
    id: 'direct-post',
    name: 'Direct Post',
    category: 'business',
    tagline: 'Unaddressed direct mail at scale.',
    what: 'Unaddressed advertising material — flyers, leaflets, samples — delivered to every address in a chosen beat/ PIN-code area at concessional rates.',
    features: ['Geo-targeted by PIN/beat', 'High-volume concessional pricing', 'Sample and leaflet delivery'],
  },
  {
    id: 'epost',
    name: 'ePost',
    category: 'business',
    tagline: 'Email in, postal mail out.',
    what: 'ePost converts electronic messages into physical letters printed and delivered by the postal network — bridging digital senders and offline recipients.',
    features: ['Send from the ePost portal', 'Printed and delivered like ordinary mail', 'Useful for bills, notices and rural reach'],
  },
  {
    id: 'retail-post',
    name: 'Retail Post',
    category: 'business',
    tagline: 'Post offices as a retail channel.',
    what: 'Bill collection (electricity, water, telephone), sale of forms and applications, exam-candidate services and other agency work through post office counters.',
    features: ['Utility bill collection', 'Application/form sales', 'Government agency services at counters'],
  },
  {
    id: 'dnk',
    name: 'Dak Ghar Niryat Kendra (DNK)',
    category: 'business',
    tagline: 'Postal exports for artisans and small exporters.',
    what: 'DNK centers help artisans, weavers, craftsmen and small exporters ship abroad through the postal channel — with pickup, packaging guidance, customs paperwork (e-COM/ CN23), and concessional tariffs for commercial exports.',
    features: ['Export facilitation at the post office', 'Guidance on customs declarations', 'Access to commercial export postal tariffs', 'Support for GI-tagged and artisan products'],
  },
  {
    id: 'cod-vpp',
    name: 'COD / VPP for e-commerce',
    category: 'business',
    tagline: 'Collect payment on delivery through the mail.',
    what: 'Cash-on-Delivery on parcels (₹10 fee + 1.6% of collected value, remitted via eMO) and Value Payable Post for collect-on-delivery articles — the backbone of COD e-commerce in Bharat.',
    features: ['COD ₹10 (1.6%, min ₹10)', 'VPP for value-payable delivery', 'eMO-based remittance to sellers', 'Available with India Post & Speed Post parcels'],
  },

  /* ── BANKING & INSURANCE ────────────────────────────────────── */
  {
    id: 'posb',
    name: 'Post Office Savings Bank (POSB)',
    category: 'financial',
    tagline: '9 small savings schemes — SB to Sukanya Samriddhi.',
    what: 'The 160-year-old savings bank of India Post: Savings Account, RD, TD, NSC, KVP, MIS, SCSS, PPF and SSA — with rates notified quarterly (unchanged since April 2021).',
    features: [
      'Savings 4.0% · TD up to 7.5% (5-yr) · NSC 7.7% · KVP 7.5% (115 months)',
      'MIS 7.4% monthly · SCSS 8.2% · PPF 7.1% · SSA 8.2% (Oct–Dec 2026)',
      '§80C on 5-yr TD, NSC, SCSS, PPF, SSA',
      'eBanking and IPPB linkage',
    ],
  },
  {
    id: 'ippb-product',
    name: 'India Post Payments Bank (IPPB)',
    category: 'financial',
    tagline: '₹2-lakh payments bank at 1.6 lakh+ access points.',
    what: 'IPPB — 100% GoI owned payments bank under DoP (started 1 September 2018). Savings and current accounts, doorstep banking, AePS, UPI/IMPS/NEFT/RTGS, DBT, insurance and mutual fund distribution.',
    features: [
      '13.25 crore customers; ₹29,104 crore deposits (31.03.2026)',
      'Interest 2.00%/2.25% slabs, paid quarterly',
      'Doorstep banking — NIL charges',
      'AePS ₹20 withdrawal; virtual debit card ₹25',
    ],
  },
  {
    id: 'pli-product',
    name: 'PLI / RPLI',
    category: 'financial',
    tagline: 'Oldest life insurer in India — low premium, high bonus.',
    what: 'Postal Life Insurance (since 1884) and Rural Postal Life Insurance (since 1995): six plans each — whole life, endowment, convertible, money-back, joint-life and children policies.',
    features: [
      'FY 2026-27 bonus: ₹76 (WLA) / ₹52 (EA) / ₹48 (AEA) per ₹1,000 SA',
      'Max SA: ₹50 lakh (PLI) / ₹10 lakh (RPLI)',
      'Terminal bonus for 20-year-plus terms',
      'Claims settled within 30 days of complete papers',
    ],
  },
  {
    id: 'social-security',
    name: 'Social Security Schemes',
    category: 'financial',
    tagline: 'PMJJBY · PMSBY · APY at the post office.',
    what: 'Government micro-insurance and pension schemes distributed through post offices and IPPB.',
    features: [
      'PMJJBY: ₹2 lakh life cover (1 June–31 May year), enrolment through POSB/IPPB',
      'PMSBY: ₹2 lakh accidental cover',
      'Atal Pension Yojana (APY): guaranteed pension ₹1,000–₹5,000 from 60',
      'Antyodaya Shramik Suraksha Yojana via IPPB',
    ],
  },

  /* ── CITIZEN & OTHER ────────────────────────────────────────── */
  {
    id: 'aadhaar',
    name: 'Aadhaar Services',
    category: 'citizen',
    tagline: 'Enrolment & update at post offices and doorstep.',
    what: 'Post offices and IPPB offer Aadhaar enrolment (including Bal Aadhaar), demographic and mobile-number updates, and eKYC facilitation.',
    features: ['Aadhaar enrolment at designated centres', 'Mobile number update (also at doorstep via IPPB)', '9.47 crore mobile updates by IPPB', '1.35 crore Bal Aadhaar enrolments'],
  },
  {
    id: 'popsk',
    name: 'Post Office Passport Seva Kendra (POPSK)',
    category: 'citizen',
    tagline: 'Passport applications at the post office.',
    what: 'In partnership with MEA, POPSKs accept passport applications, verification and fee payment — extending passport services to smaller cities.',
    features: ['Passport application submission', 'Document verification', 'Appointment-based service'],
  },
  {
    id: 'prs',
    name: 'Passenger Reservation System (PRS)',
    category: 'citizen',
    tagline: 'Railway tickets at designated counters.',
    what: 'Designated post offices book reserved railway tickets through IRCTC’s PRS — especially useful in towns without railway booking counters.',
    features: ['Reserved rail tickets', 'Cancellation facility', 'Available at identified post offices'],
  },
  {
    id: 'dlc',
    name: 'Digital Life Certificate (Jeevan Pramaan)',
    category: 'citizen',
    tagline: 'Pensioners’ life certificate — at the counter or doorstep.',
    what: 'IPPB and post offices generate Digital Life Certificates using biometric authentication — 29.43 lakh issued so far — so pensioners don’t travel to banks each November.',
    features: ['Biometric DLC generation', 'Doorstep DLC via postman/GDS', 'CELC services at counters'],
  },
  {
    id: 'philately',
    name: 'Philately & My Stamp',
    category: 'citizen',
    tagline: 'The hobby of kings — and personalised stamps.',
    what: 'India Post’s philately division issues commemorative stamps, first-day covers and the personalised ‘My Stamp’ sheets; the Deen Dayal Sparsh Yojana awards scholarships to school philatelists.',
    features: ['My Stamp: personalised sheets with your photo alongside a postage stamp', 'Commemorative & definitive issues', 'Deen Dayal Sparsh scholarships for students', 'Philatelic deposit accounts'],
  },
  {
    id: 'gangajal',
    name: 'Gangajal & Holy Blessings',
    category: 'citizen',
    tagline: 'Ganga water and prasad delivered by post.',
    what: 'Gangajal (Ganga water in sealed bottles, in partnership with UP and UK governments) and Holy Blessings (prasad from major shrines) booked and delivered through the postal network.',
    features: ['Gangajal bottles at counters', 'Shrine prasad delivery', 'Delivered like accountable mail'],
  },
  {
    id: 'digipin',
    name: 'DIGIPIN',
    category: 'citizen',
    tagline: 'India Post’s open digital address system.',
    what: 'DIGIPIN — the digital address framework developed by India Post — encodes any location into a short, shareable code, powering precise addressing for mail, e-commerce and public services.',
    features: ['Open-source geocoding standard', 'Short alphanumeric address codes', 'Improving delivery accuracy and serviceability mapping'],
  },
]

export const PRODUCT_SEARCH_HINTS = 'Try: speed post, parcel, gyan post, ippb, scss, aadhaar, digipin…'
