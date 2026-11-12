/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — KNOWLEDGE BRAIN · study material (Academy) — backend
 * Tracks: MTS · Postman/Mail Guard · PA/SA & GDS
 * All rates quoted are the verified current rates (Nov 2026) matching
 * the other knowledge modules (mail, parcels, savings, ippb, pli).
 * Corrections applied 3 Nov 2026: Post Office Act 2023 in force from
 * 18 June 2024 (S.O. 2352(E)); + new chapters on 24/48 Speed Post &
 * the document definition, MSSC, and the official rules compendium.
 * ═══════════════════════════════════════════════════════════════════ */

import type { Chapter, Subject, Track } from './types'

export const TRACKS: Track[] = [
  {
    id: 'mts',
    name: 'MTS',
    full: 'Multi-Tasking Staff',
    pattern: 'Paper I (100 marks): GK·25, Maths·25, Reasoning·25, English·25 — 90 minutes. Paper II (descriptive) is qualifying.',
    eligibility: 'Matriculation (10th pass); 18–30 years (relaxations apply)',
    accent: 'from-[#C8102E] to-[#E4572E]',
  },
  {
    id: 'postman',
    name: 'Postman / MG',
    full: 'Postman & Mail Guard',
    pattern: 'Paper I (100 marks): Post & Mail related GK·25, Maths·25, Reasoning·25, English·25 — 90 minutes. Paper II (descriptive / local language) qualifying.',
    eligibility: '10th pass (12th for some circles); 18–32 years (relaxations apply)',
    accent: 'from-[#7C3AED] to-[#A855F7]',
  },
  {
    id: 'pa-gds',
    name: 'PA / SA / GDS',
    full: 'Postal Assistant, Sorting Assistant & Gramin Dak Sevak',
    pattern: 'PA/SA: Paper I aptitude (100 marks) + Paper II computer/typing test. GDS: 10th-marks merit list + local language — the Engaged selection is merit-based on class-X.',
    eligibility: '10+2 for PA/SA (with computer knowledge); 10th with local language for GDS',
    accent: 'from-[#0D9488] to-[#2DD4BF]',
  },
]

export const SUBJECTS: Subject[] = [
  { id: 'products', name: 'Products & Services', icon: 'package', blurb: 'The complete postal shelf — mail, parcels, financial and citizen services with current rates' },
  { id: 'banking', name: 'Banking & Insurance', icon: 'landmark', blurb: 'POSB schemes, IPPB, PLI/RPLI — rates, rules and claims' },
  { id: 'organisation', name: 'Organisation & Law', icon: 'building', blurb: 'DoP structure, the 2023 Act, Regulations 2024, PIN and addressing' },
  { id: 'operations', name: 'Operations & Customer Care', icon: 'clipboard', blurb: 'Counter work, mail flow, sorting, delivery and grievance redressal' },
]

/* ═════════════════ CHAPTERS ═════════════════ */

export const CHAPTERS: Chapter[] = [
  /* ── 1. Products & Services ── */
  {
    id: 'ch-mail-products',
    subjectId: 'products',
    title: 'Mail Products — Letters, Cards & Book Post',
    minutes: 14,
    summary: 'First-class mail, postcards, letter cards, book post, periodicals and newspapers — the complete domestic rate card with the current tariff.',
    blocks: [
      { type: 'h', text: 'The mail family' },
      {
        type: 'p',
        text: 'India Post’s domestic mail products divide into first-class (letters, letter cards, postcards) which get priority transmission, and second-class printed matter (book post, periodical post, registered newspapers, literature for the blind). Tariffs flow from Schedule I of the Post Office Regulations, 2024.',
      },
      {
        type: 'table',
        caption: 'Current domestic tariff (Schedule I, Post Office Regulations 2024 — as on Nov 2026)',
        head: ['Product', 'Slab', 'Rate'],
        rows: [
          ['Letter', 'Up to 20 g', '₹5'],
          ['Letter', 'Every 20 g / part after', '₹5'],
          ['Letter Card (ILC)', 'Flat', '₹2.50'],
          ['Postcard', 'Single', '₹0.50'],
          ['Postcard', 'Reply (double)', '₹1'],
          ['Postcard', 'Printed / picture', '₹6'],
          ['Book Post', 'First 50 g', '₹4'],
          ['Book Post', 'Each additional 50 g / part', '₹3'],
          ['Periodical (₹1–20 value)', 'First 100 g · addl 100 g', '₹2 · ₹3'],
          ['Periodical (₹21–50)', 'First 100 g · addl 100 g', '₹4 · ₹5'],
          ['Periodical (₹51+)', 'First 100 g · addl 100 g', '₹8 · ₹9'],
          ['Registered newspaper', 'Single copy ≤50 g · addl 100 g', '₹0.25 · ₹0.20'],
          ['Literature for the blind', 'Any', 'Free'],
          ['Gyan Post', '≤300 g · 301–500 g', '₹20 · ₹25 (+GST)'],
        ],
      },
      { type: 'h', text: 'Letters — the rules that get tested' },
      {
        type: 'list',
        items: [
          'A domestic letter may weigh up to 500 g. Above that, book as a parcel product.',
          'Letters must be in closed covers — an open card is a postcard.',
          'First-class mail gets priority transmission (bags and sorting) over second-class printed matter.',
          '₹5 per 20 g means a 21 g letter costs ₹10 (two slabs).',
        ],
      },
      {
        type: 'note',
        tone: 'trick',
        text: 'MEMORY TRICK — “50p card, 2½ card-fold, 5-rupee twenty”: Postcard ₹0.50 · ILC ₹2.50 · Letter ₹5 per 20 g. Book post “4 + 3” (₹4 first 50 g, ₹3 each next 50 g).',
      },
      { type: 'h', text: 'Postcards' },
      {
        type: 'p',
        text: 'The postcard (14 × 9 cm) is the cheapest postal article at ₹0.50 — an open card with message and address on the same side. A reply postcard (₹1) carries a prepaid reply half. Printed/picture postcards cost ₹6. Competition postcards with entry coupons are sold for quiz/contest use.',
      },
      { type: 'h', text: 'Book Post, Periodicals & Newspapers' },
      {
        type: 'list',
        items: [
          'Book Post carries printed books, sheet music, maps — covers must allow inspection, and no personal message may be enclosed.',
          'Periodical Post is for periodicals registered with the RNI or a State authority; the rate depends on the publication’s cover value (₹1–20, ₹21–50, ₹51+).',
          'Registered newspapers: single copy ₹0.25 up to 50 g; multi-copy packets are delivered to a recognised agent at the post office, not at residences.',
          'Literature for the blind is exempt from postage — up to 7 kg internationally.',
        ],
      },
      {
        type: 'note',
        tone: 'exam',
        text: 'PYQ PATTERN — Examiners love: (1) postcard rate ₹0.50; (2) ILC ₹2.50; (3) letter slab ₹5/20 g; (4) which product is postage-free (blind literature); (5) newspapers delivered to the agent, not residence.',
      },
      { type: 'qa', q: 'A letter weighing 45 g is booked at the counter. What is the postage?', a: '₹15 — the first 20 g costs ₹5, and 45 g spans three 20 g-slabs (up to 20, 21–40, 41–45): 3 × ₹5.' },
      { type: 'qa', q: 'Which domestic product is transmitted free of postage?', a: 'Literature for the blind.' },
      { type: 'qa', q: 'What is the maximum weight of a domestic letter?', a: '500 g.' },
    ],
  },
  {
    id: 'ch-speed-post',
    subjectId: 'products',
    title: 'Speed Post — Documents & Parcels (2025–26 Tariff Revisions)',
    minutes: 16,
    summary: 'The express flagship: revised document tariff from 1 Oct 2025 and the brand-new zonal parcel tariff from 1 Aug 2026 — with VAS, discounts and features.',
    blocks: [
      { type: 'h', text: 'Why two revisions in one year?' },
      {
        type: 'p',
        text: 'Speed Post started on 1 August 1986 and its document tariff had not changed since October 2012. Two big changes have landed recently: (1) the document tariff was revised from 1 October 2025 (Gazette No. 4256 dated 25.09.2025) with new trust features; (2) from 1 August 2026, all parcel products — including Speed Post Parcel — moved to a uniform zonal tariff (S.O. 4241(E) dated 31.07.2026).',
      },
      {
        type: 'table',
        caption: 'Speed Post DOCUMENT tariff — effective 1 October 2025 (GST extra)',
        head: ['Weight', 'Local', '≤200 km', '201–500 km', '501–1000 km', '1001–2000 km', '>2000 km'],
        rows: [
          ['Up to 50 g', '₹19', '₹47', '₹47', '₹47', '₹47', '₹47'],
          ['51–250 g', '₹24', '₹59', '₹63', '₹68', '₹72', '₹77'],
          ['251–500 g', '₹28', '₹70', '₹75', '₹82', '₹86', '₹93'],
        ],
      },
      {
        type: 'list',
        items: [
          'Documents above 500 g are booked as Speed Post Parcel.',
          'New value-added services: Registration (addressee-specific delivery) ₹5 + GST, and OTP-based secure delivery ₹5 + GST.',
          'Discounts: 10% for students, 5% for new bulk customers.',
          'New features announced with the revision: online payment, SMS delivery notifications, online booking, real-time updates, registration facility.',
        ],
      },
      { type: 'h', text: 'Speed Post Parcel — zonal tariff (1 Aug 2026)' },
      {
        type: 'p',
        text: 'Parcel pricing now has just four columns: Local, Within State, Zone/Metro, and Other States. Zones: North (J&K, HP, Punjab, Uttarakhand, Haryana, Delhi, UP), South (AP, Karnataka, Kerala, TN, Telangana), East (Bihar, WB, Assam, NE, Jharkhand, Chhattisgarh, Odisha), West (Rajasthan, MP, Gujarat, Maharashtra). Metro cities: Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad — with Zone taking priority if tariffs ever differ.',
      },
      {
        type: 'table',
        caption: 'Speed Post Parcel — Retail (GST extra)',
        head: ['Weight', 'Local', 'Within State', 'Zone / Metro', 'Other States'],
        rows: [
          ['Up to 500 g', '₹28', '₹76', '₹82', '₹90'],
          ['501–1000 g', '₹48', '₹101', '₹137', '₹143'],
          ['1001–1500 g', '₹60', '₹130', '₹182', '₹228'],
          ['1501–2000 g', '₹87', '₹178', '₹254', '₹319'],
          ['2001–3000 g', '₹116', '₹243', '₹355', '₹450'],
          ['3001–4000 g', '₹145', '₹298', '₹441', '₹560'],
          ['4001–5000 g', '₹174', '₹361', '₹539', '₹686'],
          ['Each additional kg', '₹35', '₹60', '₹95', '₹120'],
        ],
      },
      {
        type: 'table',
        caption: 'Speed Post Parcel — Contractual (GST extra)',
        head: ['Weight', 'Local', 'Within State', 'Zone / Metro', 'Other States'],
        rows: [
          ['Up to 500 g', '₹28', '₹36', '₹40', '₹47'],
          ['1001–1500 g', '₹36', '₹64', '₹110', '₹150'],
          ['2001–3000 g', '₹57', '₹111', '₹190', '₹250'],
          ['4001–5000 g', '₹81', '₹156', '₹275', '₹350'],
          ['Each additional kg', '₹15', '₹25', '₹60', '₹65'],
        ],
      },
      { type: 'h', text: '24/48 Speed Post — the premium tier' },
      {
        type: 'list',
        items: [
          'Next-day delivery on a dedicated high-speed network (24) or within 48 hours (48)',
          'Money-back guarantee for delayed deliveries',
          'OTP-based secure delivery; delivery 7 days a week including Sundays',
          'Priority handling and priority air transmission',
        ],
      },
      {
        type: 'note',
        tone: 'exam',
        text: 'PYQ PATTERN — (1) Speed Post launch year: 1986; (2) document tariff revised from 01.10.2025, earlier revision October 2012; (3) up to 50 g document: ₹19 local / ₹47 anywhere; (4) OTP delivery fee ₹5 + GST; (5) student discount 10%; (6) parcel zones — North/South/East/West with Zone priority over Metro.',
      },
      {
        type: 'note',
        tone: 'trick',
        text: 'MEMORY TRICK — “19–47 anywhere”: a 50 g Speed Post document costs ₹19 in your own city and ₹47 to any corner of India. Parcel zones spell NEWS: North·East·West·South.',
      },
      { type: 'qa', q: 'When was the Speed Post document tariff last revised before 2025?', a: 'October 2012 — the 2025 revision (effective 1 October 2025) was the first in 13 years.' },
      { type: 'qa', q: 'A 300 g Speed Post document is sent Delhi → Chennai (>2000 km). Postage?', a: '₹86 + GST (251–500 g slab, above 2000 km column).' },
      { type: 'qa', q: 'Which service delivers on Sundays with a money-back guarantee?', a: '24/48 Speed Post — premium tier with OTP secure delivery.' },
    ],
  },
  {
    id: 'ch-2448-speedpost',
    subjectId: 'products',
    title: '24/48 Speed Post & the Document–Parcel Definition',
    minutes: 11,
    summary: 'The time-definite premium tier launched with effect from 1 August 2026, and the first-ever notified definition of a “document” — the new gateway rule that decides document rates vs parcel rates.',
    blocks: [
      { type: 'h', text: 'What 24/48 Speed Post is' },
      {
        type: 'p',
        text: 'Alongside the parcel tariff reform of 01.08.2026, the Department notified two time-definite premium services: 24 Speed Post (delivery within 24 hours) and 48 Speed Post (delivery within 48 hours). They are currently available in six cities — Delhi, Mumbai, Chennai, Kolkata, Bengaluru and Hyderabad.',
      },
      {
        type: 'list',
        items: [
          'Next-day delivery promise (24 Speed Post) via a dedicated high-speed network',
          'OTP-based secure delivery — an SMS OTP verifies the recipient before handover',
          '7-days-a-week delivery, including Sundays',
          'Money-back guarantee for delayed deliveries',
          'Priority handling from booking to final delivery, with priority air transmission',
          'Real-time tracking across the delivery journey',
        ],
      },
      {
        type: 'table',
        caption: '24/48 Speed Post — notified rates (GST extra, effective 1 August 2026)',
        head: ['Service', 'Customer', 'Notified range'],
        rows: [
          ['24 Speed Post', 'Retail', '₹38 – ₹186 per item (≤50 g: ₹38 local · ₹94 across India; 51–250 g: ₹118–154; 251–500 g: ₹140–186)'],
          ['24 Speed Post', 'Contractual bulk', '₹38 – ₹100 per item'],
          ['48 Speed Post', 'Retail', '₹61 – ₹121 per item'],
          ['48 Speed Post', 'Contractual bulk', '₹48 – ₹72 per item'],
        ],
      },
      {
        type: 'note',
        tone: 'info',
        text: 'For retail customers the REGULAR Speed Post document tariff of 01.10.2025 (₹19 local / ₹47 beyond, up to 50 g) is unchanged — 24/48 Speed Post is an additional premium tier on top, not a replacement.',
      },
      { type: 'h', text: 'The first-ever definition of a “document”' },
      {
        type: 'p',
        text: 'For the first time, the Department of Posts has notified what counts as a DOCUMENT: a letter and any printed or complimentary items without resale value. Documents attract the lower document-category rates; all other items fall under the parcel category.',
      },
      {
        type: 'list',
        items: [
          'Banking, financial services and insurance items: welcome kits or letters, passbooks, cheque books, bank statements, plastic cards, debit cards, credit cards',
          'Government documents: PAN cards, Aadhaar cards, Electoral Photo Identity cards, passports, driving licences',
          'Items up to 500 g like Rakhi envelopes or packages, and greeting cards or packages — except merchandise or commercial items',
          'Everything else is dealt with under the parcel category',
        ],
      },
      {
        type: 'note',
        tone: 'exam',
        text: 'EXAM ANGLE — the July 2026 notification pairs two ideas: (1) document vs parcel classification, and (2) time-definite 24/48 premium services in six metros. Remember “documents = no resale value” and the six city names.',
      },
      { type: 'qa', q: 'A merchant wants next-day delivery of a 40 g contract to Bengaluru with Sunday delivery. What fits?', a: '24 Speed Post — ≤50 g at ₹94 across India (retail), OTP-verified, Sunday delivery, money-back on delay.' },
      { type: 'qa', q: 'A parcel contains a PAN card and a T-shirt. How is it classified?', a: 'The PAN card is a document, but the T-shirt has resale value — the item is merchandise and moves under the parcel category.' },
    ],
  },
  {
    id: 'ch-parcels',
    subjectId: 'products',
    title: 'India Post Parcel & the 2026 Zonal Tariff',
    minutes: 15,
    summary: 'The complete parcel story: retail vs contractual, Last Mile for e-commerce, zones, discounts and the rules that replaced Express/Business Parcel.',
    blocks: [
      { type: 'h', text: 'One tariff to unify them all — 1 August 2026' },
      {
        type: 'p',
        text: 'A Department of Posts committee found the old parcel menu confusing: India Post Parcel Retail was flat nationwide, contractual pricing was state-based, and Speed Post Parcel was distance-based. From 1 August 2026 (S.O. 4241(E) dated 31.07.2026), everything is zonal. The old Express Parcel and Business Parcel brands are gone — just two categories now: India Post Parcel and Speed Post Parcel, each in Retail and Contractual variants, plus the new contractual-only “Last Mile” product.',
      },
      {
        type: 'table',
        caption: 'India Post Parcel — Retail (GST extra)',
        head: ['Weight', 'Local', 'Within State', 'Zone / Metro', 'Other States'],
        rows: [
          ['Up to 500 g', '₹28', '₹65', '₹70', '₹72'],
          ['501–1000 g', '₹48', '₹91', '₹106', '₹114'],
          ['1001–1500 g', '₹60', '₹117', '₹142', '₹171'],
          ['1501–2000 g', '₹87', '₹160', '₹198', '₹239'],
          ['2001–3000 g', '₹116', '₹219', '₹277', '₹337'],
          ['3001–4000 g', '₹145', '₹268', '₹344', '₹420'],
          ['4001–5000 g', '₹174', '₹324', '₹420', '₹515'],
          ['Each additional kg', '₹30', '₹50', '₹70', '₹90'],
        ],
      },
      {
        type: 'list',
        items: [
          'Retail registration fee ₹17 is mandatory; insurance ₹10 up to ₹200 (then ₹6 per ₹100); POD ₹10; COD ₹10 (1.6%, min ₹10); AD ₹3; redirection ₹10; RTS ₹5; door pickup ₹10.',
          'Contractual customers: registration included under SLA, e-POD ₹5, pickup free, COD remitted via eMO.',
          'Discount slabs on monthly revenue: 5–7% (₹50k–5L) up to 15–17% (above ₹5 crore) — credit vs advance-deposit facility.',
        ],
      },
      { type: 'h', text: 'India Post Parcel Last Mile' },
      {
        type: 'p',
        text: 'For e-commerce shippers who only need delivery — parcels inducted at the delivery post office or an identified parcel hub, for delivery within that office’s local jurisdiction. Maximum 5 kg, priced on volumetric or gross weight (whichever is higher): up to 2 kg ₹15 (inducted at delivery office) / ₹20 (at a hub); 2–5 kg ₹22 / ₹35.',
      },
      { type: 'h', text: 'Special rules from the tariff circular' },
      {
        type: 'list',
        items: [
          'APS (Army Postal Service) shipments are always “Other States”, moving via 1 CBPO / 2 CBPO.',
          'NCR municipal areas — all Delhi districts, Faridabad, Ghaziabad, Gurgaon, Gautam Budh Nagar — count as Local.',
          'Chennai, Bengaluru and Hyderabad are metros inside their own zones; Delhi, Mumbai, Kolkata sit in three different zones. Zone beats Metro when they differ (currently identical).',
          'UT mapping: North (J&K, Ladakh, Chandigarh, Delhi), West (DNH & Daman), East (A&N), South (Lakshadweep, Puducherry).',
        ],
      },
      { type: 'h', text: 'Service standards — from booking to delivery' },
      {
        type: 'table',
        caption: 'Delivery standards for parcels (official product pages, indiapost.gov.in)',
        head: ['Success indicator', 'Average time taken'],
        rows: [
          ['Local *', '1–2 Days'],
          ['Metro–Metro', '1–3 Days'],
          ['State Capital to State Capital', '1–4 Days'],
          ['Same State', '1–4 Days'],
          ['Rest of the Country', '4–5 Days'],
        ],
      },
      {
        type: 'list',
        items: [
          'For all categories of parcel, delivery in Branch Offices takes one additional day.',
          '“Local” means: booked and delivered within identified PIN codes for Metro Cities; within Municipality limits for cities other than Metro cities; or within the same PIN-code delivery jurisdiction for Small Towns (Kasbas) or Mufussil areas having no defined town delivery area.',
        ],
      },
      {
        type: 'note',
        tone: 'exam',
        text: 'PYQ PATTERN — (1) effective date 01.08.2026; (2) S.O. 4241(E); (3) four tariff columns Local/Within State/Zone-Metro/Other States; (4) Last Mile ≤2 kg ₹15/₹20; (5) which brands were subsumed (Express Parcel, Business Parcel); (6) NCR = Local; (7) service standards — Local 1–2 days, Metro–Metro 1–3, Rest of India 4–5, Branch Office +1 day.',
      },
      { type: 'qa', q: 'Name the only two end-to-end parcel categories after 1 Aug 2026.', a: 'India Post Parcel and Speed Post Parcel — each with Retail and Contractual variants (plus the contractual Last Mile service).' },
      { type: 'qa', q: 'A Speed Post Parcel is booked in Delhi for a Branch Office in a remote district. Delivery standard?', a: 'Rest of the Country = 4–5 days, plus one additional day because delivery is at a Branch Office.' },
      { type: 'qa', q: 'A 4.5 kg retail parcel goes from Mumbai to Nagpur (within Maharashtra). Rate?', a: '₹324 + GST — the 4001–5000 g slab, Within State column (both cities are in the West zone state of Maharashtra).' },
      { type: 'qa', q: 'Who can use India Post Parcel Last Mile?', a: 'Only bulk/corporate customers with an agreement, up to 5 kg, for local-jurisdiction delivery — ₹15/₹20 up to 2 kg and ₹22/₹35 for 2–5 kg (DO vs hub induction).' },
    ],
  },
  {
    id: 'ch-registered-vas',
    subjectId: 'products',
    title: 'Registered Post, Insurance, VPP & Value-Added Services',
    minutes: 12,
    summary: 'Accountable mail: registration, insurance, AD, COD/VPP, POD and redirection — current fees for every product family.',
    blocks: [
      { type: 'h', text: 'What registration buys' },
      {
        type: 'p',
        text: 'Registration converts ordinary mail into accountable mail: the article gets a unique identity, travels only through accountable channels, and is delivered against signature to the addressee or an authorised person. The sender receives a counter receipt — legal proof of posting.',
      },
      {
        type: 'table',
        caption: 'Current VAS fee schedule (official calculator, Nov 2026)',
        head: ['Service', 'Letters / cards', 'Speed Post', 'India Post Parcel (Retail)', 'Contractual'],
        rows: [
          ['Registration', '₹5', 'Included · addressee-specific VAS ₹5+GST', '₹17 (mandatory)', 'Included (SLA)'],
          ['Insurance', '₹10 ≤₹200 · ₹6/₹100 after', 'same', 'same', 'at declared value'],
          ['POD', '₹10', '₹10', '₹10', '₹5 (e-POD)'],
          ['COD', '₹10 (1.6%, min ₹10)', '₹10 (1.6%, min ₹10)', '₹10 (1.6%, min ₹10)', '₹10 (via eMO)'],
          ['Acknowledgement (AD)', '₹3', '₹3', '₹3', '—'],
          ['Redirection / RTS', '₹10 / —', '₹10 / —', '₹10 / ₹5', '₹10 / ₹5'],
          ['Pickup', '—', '₹10 (bulk free)', '₹10', 'Free'],
        ],
      },
      { type: 'h', text: 'Insurance' },
      {
        type: 'list',
        items: [
          'Domestic: ₹10 covers declared value up to ₹200; ₹6 more for every additional ₹100 of value.',
          'Insurance is available for letters, parcels and Speed Post; the declared value must be supported if claimed.',
          'International letter insurance from ₹25; tracked packet up to ₹50,000 at ₹35; parcels from ₹50.',
        ],
      },
      { type: 'h', text: 'VPP (Value Payable Post) & COD' },
      {
        type: 'p',
        text: 'VPP is the classic “collect the amount on delivery and remit to the sender” service; the modern COD (₹10 + 1.6% of the amount, minimum ₹10) is its e-commerce version, with collected sums remitted to sellers electronically via eMO. Maximum VPP amount: ₹50,000.',
      },
      {
        type: 'note',
        tone: 'exam',
        text: 'PYQ PATTERN — (1) letter registration ₹5; (2) parcel registration ₹17; (3) AD ₹3; (4) insurance ₹10 + ₹6/100; (5) COD fee structure 1.6% min ₹10; (6) VPP max ₹50,000.',
      },
      { type: 'qa', q: 'What is the fee for returning the acknowledgement card to the sender?', a: 'Acknowledgement Due (AD) — ₹3.' },
      { type: 'qa', q: 'A parcel with declared value ₹600 is insured. Insurance fee?', a: '₹22 — ₹10 for the first ₹200 plus ₹6 × 4 for the remaining ₹400.' },
      { type: 'qa', q: 'How is COD money remitted to sellers in the contractual parcel segment?', a: 'Through eMO (electronic money order) remittance.' },
    ],
  },
  {
    id: 'ch-gyan-intl',
    subjectId: 'products',
    title: 'Gyan Post & International Mail Services',
    minutes: 13,
    summary: 'The new Gyan Post educational-books product and the full international line: letters, EMS, parcels, tracked packets and M bags.',
    blocks: [
      { type: 'h', text: 'Gyan Post — the study-materials product' },
      {
        type: 'p',
        text: 'Gyan Post is a dedicated product for educational books: syllabus and correspondence-course books of recognised boards, universities and government bodies; socially, culturally or religiously significant literature; and textbooks used by competitive-exam aspirants.',
      },
      {
        type: 'list',
        items: [
          'Rates: up to 300 g ₹20; 301–500 g ₹25 (GST extra; higher weights per the published scale). Minimum booking weight 300 g, maximum 5 kg.',
          'Always trackable — never accepted as ordinary/untracked mail; delivery is address-specific.',
          'Transmission is by surface mode; VAS (registration ₹5, POD ₹10, insurance) available.',
          'Packets must bear the inscription “Gyan Post”; regular-interval publications (magazines, journals) and commercial/business books are NOT allowed.',
          'Infringing packets are charged on delivery as India Post Parcel Retail with double the postage deficiency.',
        ],
      },
      { type: 'h', text: 'International letter post' },
      {
        type: 'list',
        items: [
          'Network: 219 destinations, bookable at any post office.',
          'Weight limits: letters and printed papers up to 2 kg; literature for the blind up to 7 kg; M bags up to 30 kg.',
          'Size: letters max 900 mm combined L+W+D (no side over 600 mm); minimum surface 90 × 140 mm; postcard 14 × 9 cm.',
          'Registration ₹150 (letters/postcards/aerogrammes); acknowledgement/advice of delivery ₹15–₹35.',
          'Compensation for loss of registered items: contents value or 30 SDR (whichever is less) plus postage; M bag 150 SDR; 1 SDR = ₹115.2060 (2026).',
        ],
      },
      { type: 'h', text: 'EMS and parcels abroad' },
      {
        type: 'table',
        caption: 'International product line',
        head: ['Product', 'Best for', 'Registration', 'Notes'],
        rows: [
          ['International Letter Post', 'Letters, postcards, aerogrammes', '₹150', 'Basic product; 219 destinations'],
          ['EMS (Speed Post intl.)', 'Fastest documents & merchandise', 'Per tariff', 'Priority air, end-to-end tracking'],
          ['Air / Surface Parcel', 'Heavy merchandise up to 20–30 kg', '₹30', 'Surface = economy; air = speed'],
          ['Tracked Packet', 'E-commerce packets', '₹20', 'Insurance up to ₹50,000 at ₹35'],
          ['M Bag', 'Bulk printed matter', '₹25', 'Insurance ₹40; AoD ₹20; max 30 kg'],
        ],
      },
      {
        type: 'note',
        tone: 'info',
        text: 'Country-wise postage depends on destination and weight — the official calculator at indiapost.gov.in computes exact amounts. For exams, remember the fixed fees (₹150/₹30/₹20/₹25 registrations) and the weight limits (2 kg / 7 kg / 30 kg).',
      },
      { type: 'qa', q: 'What is the maximum weight of an international M bag?', a: '30 kg — special bags of newspapers, periodicals and books for one addressee.' },
      { type: 'qa', q: 'Gyan Post packets must bear what inscription?', a: '“Gyan Post” — on the outside of the packet.' },
      { type: 'qa', q: 'Compensation for a lost international registered letter?', a: 'Value of contents or 30 SDR, whichever is less, plus the postage paid.' },
    ],
  },
  {
    id: 'ch-business-services',
    subjectId: 'products',
    title: 'Business, Retail & Citizen Services',
    minutes: 12,
    summary: 'From Business Post to Dak Ghar Niryat Kendra, Media Post to DIGIPIN — the commercial and citizen-facing shelf of India Post.',
    blocks: [
      { type: 'h', text: 'The business shelf' },
      {
        type: 'list',
        items: [
          'Business Post — one contract for corporate mail: scheduled pickup, mailroom, production and delivery with MIS.',
          'Media Post — brand advertising on postal products (My Stamp sheets, postcards) and premises.',
          'Direct Post — unaddressed flyers/leaflets to every address in a chosen PIN area at concessional rates.',
          'ePost — email in, physical letter out: messages printed and delivered by the postal network.',
          'Retail Post — post offices as an agency channel: utility bill collection, form sales, exam services.',
          'Logistics Post — B2B supply-chain: warehousing, pick-pack, line-haul, distribution on SLAs.',
          'Dak Ghar Niryat Kendra (DNK) — export facilitation for artisans and small exporters: pickup, customs paperwork (CN23/e-COM), concessional commercial-export tariffs.',
          'COD/VPP — collect on delivery (₹10 + 1.6%, min ₹10) and Value Payable Post up to ₹50,000.',
        ],
      },
      { type: 'h', text: 'Citizen services at the counter' },
      {
        type: 'list',
        items: [
          'Aadhaar — enrolment (incl. Bal Aadhaar), demographic/mobile updates; IPPB has done 9.47 crore mobile updates and 1.35 crore Bal Aadhaar enrolments.',
          'Post Office Passport Seva Kendra (POPSK) — passport application submission with MEA.',
          'Passenger Reservation System (PRS) — reserved railway tickets at identified counters.',
          'Digital Life Certificate (Jeevan Pramaan) — biometric DLCs for pensioners; 29.43 lakh issued via IPPB.',
          'Gangajal — sealed Ganga water bottles booked by post; Holy Blessings — shrine prasad delivery.',
          'Philately — commemorative stamps, My Stamp personalisation, Deen Dayal Sparsh scholarships for school philatelists.',
          'DIGIPIN — the open-source digital address code framework developed by India Post for precise addressing.',
        ],
      },
      {
        type: 'note',
        tone: 'trick',
        text: 'MEMORY TRICK — business products spell “B-M-D-eR-L-D”: Business, Media, Direct, ePost, Retail, Logistics, DNK. Citizen services: “A-P-P-D-G-P” — Aadhaar, Passport, PRS, DLC, Gangajal, Philately (+DIGIPIN).',
      },
      {
        type: 'note',
        tone: 'exam',
        text: 'PYQ PATTERN — (1) DNK is for small exporters/artisans; (2) My Stamp = personalised stamps; (3) ePost = email→physical letter; (4) Direct Post = unaddressed mail; (5) POPSK = passport applications with MEA.',
      },
      { type: 'qa', q: 'Which service converts electronic messages into physical letters for delivery?', a: 'ePost.' },
      { type: 'qa', q: 'What is the purpose of Dak Ghar Niryat Kendra?', a: 'To facilitate exports by artisans, weavers and small sellers through the postal channel — pickup, customs documentation and concessional export tariffs.' },
      { type: 'qa', q: 'Who can receive Deen Dayal Sparsh scholarships?', a: 'School students with strong philately interests and collections, through the Department of Posts’ scheme.' },
    ],
  },

  /* ── 2. Banking & Insurance ── */
  {
    id: 'ch-small-savings',
    subjectId: 'banking',
    title: 'Small Savings Schemes — Complete Rate Card & Rules',
    minutes: 18,
    summary: 'All nine POSB schemes with current interest rates (Oct–Dec 2026), min/max limits, tax treatment and the classic exam questions.',
    blocks: [
      { type: 'h', text: 'The quarterly rate card' },
      {
        type: 'p',
        text: 'Interest rates are notified by the Ministry of Finance every quarter and have stayed unchanged since 1 April 2021. Current notification: 1 October – 31 December 2026 (Q3 FY 2026-27).',
      },
      {
        type: 'table',
        caption: 'Current rates (unchanged since Apr 2021)',
        head: ['Scheme', 'Rate', 'Payout'],
        rows: [
          ['Savings Account (SB)', '4.0% p.a.', 'Annual'],
          ['TD — 1 year', '6.9% p.a.', 'Annual (quarterly option)'],
          ['TD — 2 years', '7.0% p.a.', 'Annual (quarterly option)'],
          ['TD — 3 years', '7.1% p.a.', 'Annual (quarterly option)'],
          ['TD — 5 years (§80C)', '7.5% p.a.', 'Annual'],
          ['Recurring Deposit (RD)', '6.7% p.a.', 'Quarterly compounding'],
          ['NSC (VIII issue, 5 yr)', '7.7% p.a.', 'Annual compounding, at maturity'],
          ['Kisan Vikas Patra (KVP)', '7.5% p.a.', 'Doubles in 115 months'],
          ['Monthly Income Scheme (MIS)', '7.4% p.a.', 'Monthly'],
          ['Senior Citizen SCSS', '8.2% p.a.', 'Quarterly (§80C)'],
          ['Public Provident Fund (PPF)', '7.1% p.a.', 'Annual compounding (§80C)'],
          ['Sukanya Samriddhi (SSA)', '8.2% p.a.', 'Annual compounding (§80C)'],
        ],
      },
      { type: 'h', text: 'Limits that examiners love' },
      {
        type: 'table',
        head: ['Scheme', 'Min', 'Max'],
        rows: [
          ['SB', '₹500 balance (₹1,000 cheque facility)', 'No ceiling'],
          ['RD', '₹100/month', 'No ceiling'],
          ['TD', '₹1,000', 'No ceiling'],
          ['NSC', '₹1,000', 'No ceiling'],
          ['KVP', '₹1,000', 'No ceiling'],
          ['MIS', '₹1,000', '₹9 lakh single · ₹15 lakh joint'],
          ['SCSS', '₹1,000', '₹30 lakh (combined)'],
          ['PPF', '₹500/yr', '₹1.5 lakh/yr'],
          ['SSA', '₹250/yr', '₹1.5 lakh/yr'],
        ],
      },
      { type: 'h', text: 'Interest mechanics — three dates to memorise' },
      {
        type: 'list',
        items: [
          'SB: interest on the minimum balance between the 10th and the last day of each month; credited yearly.',
          'PPF & SSA: interest on the minimum balance between the 5th and the last day of each month; credited 31 March — deposit before the 5th to earn that month.',
          'RD: quarterly compounding; TD/NSC/PPF/SSA: annual compounding; SCSS & MIS: periodic payouts.',
        ],
      },
      { type: 'h', text: 'Scheme-specific classics' },
      {
        type: 'list',
        items: [
          'KVP doubles money in 115 months (9 years 7 months) at 7.5%.',
          'SCSS: age 60+ (55+ superannuation, 50+ defence), ₹30 lakh cap, premature closure 1.25% deduction after 1 year.',
          'MIS: no minors/HUF/trusts; premature — 2% deduction before 3 years, 1% after.',
          'PPF: 15-year term, loan in years 3–6, 50% withdrawal from year 7, extendable in 5-year blocks; EEE.',
          'SSA: girl child under 10, max two accounts (three for twins/triplets), deposits stop after 15 years, maturity 21 years, 50% education withdrawal at 18.',
          'NSC: ₹1,000 becomes ₹1,449.02 in 5 years; accrued interest counts for §80C except the final year.',
          'RD: default fee ₹0.05/₹100/month; loan up to 50% after 12 installments.',
        ],
      },
      {
        type: 'note',
        tone: 'exam',
        text: 'PYQ PATTERN — (1) highest rate: SCSS/SSA 8.2%; (2) KVP 115 months; (3) MIS caps ₹9L/₹15L; (4) SCSS ₹30L; (5) PPF loan window 3rd–6th year; (6) SSA two-account rule; (7) 10th vs 5th day interest rules; (8) §80C list: 5-yr TD, NSC, SCSS, PPF, SSA (+ accrued NSC interest).',
      },
      { type: 'qa', q: 'Which scheme pays the highest interest among small savings schemes?', a: 'SCSS and SSA, both at 8.2% p.a. (Oct–Dec 2026).' },
      { type: 'qa', q: 'A customer wants monthly income from a ₹9 lakh deposit. Which product and how much?', a: 'Monthly Income Scheme — ₹9,00,000 × 7.4% ÷ 12 = ₹5,550 per month for 5 years.' },
      { type: 'qa', q: 'When does an SSA account stop accepting deposits?', a: 'After 15 years from opening — the account matures at 21 years with interest continuing.' },
    ],
  },
  {
    id: 'ch-mssc',
    subjectId: 'banking',
    title: 'Mahila Samman Savings Certificate — the Closed Scheme You Must Still Know',
    minutes: 10,
    summary: 'MSSC complete rules — 7.5% quarterly compounding, 2 years, women and girl children only — and the critical status rule: fresh accounts closed since 31 March 2025.',
    blocks: [
      { type: 'h', text: 'The scheme in one minute' },
      {
        type: 'p',
        text: 'The Mahila Samman Savings Certificate (MSSC) was announced in the Union Budget 2023-24 as a special two-year window for women and girl children. Accounts could be opened from 1 April 2023 to 31 March 2025 under the Mahila Samman Savings Certificate Scheme, 2023, framed under the Government Savings Promotion Act, 1873.',
      },
      {
        type: 'table',
        caption: 'MSSC — complete facts',
        head: ['Feature', 'Rule'],
        rows: [
          ['Interest', '7.5% p.a., compounded quarterly, paid at maturity'],
          ['Maturity value', '₹1,000 grows to about ₹1,160 in 2 years'],
          ['Minimum deposit', '₹1,000 (multiples of ₹100)'],
          ['Maximum deposit', '₹2 lakh in aggregate across all MSSC accounts'],
          ['Tenure', '2 years from the date of opening'],
          ['Who', 'Any woman for herself; guardian for a minor girl'],
          ['Partial withdrawal', 'Up to 40% of the balance, once, after 1 year from opening'],
          ['Tax', 'Interest taxable as per slab; no §80C benefit'],
          ['Status', 'CLOSED for fresh accounts since 31 March 2025'],
        ],
      },
      { type: 'h', text: 'Premature closure' },
      {
        type: 'list',
        items: [
          'After 6 months from opening: allowed, with interest at the (SB) savings rate for the period run',
          'Compassionate closure (death of the account holder, life-threatening disease, medical treatment of the holder/dependent): full interest preserved',
          'On death of the guardian in a minor’s account: the new guardian may close or continue',
        ],
      },
      {
        type: 'note',
        tone: 'warn',
        text: 'COUNTER RULE — the window for FRESH MSSC accounts closed on 31 March 2025 (Budget 2025-26 did not extend it). Do not accept new MSSC deposits. Existing certificates run their full course — the last maturities fall due by 31 March 2027.',
      },
      {
        type: 'note',
        tone: 'exam',
        text: 'EXAM TRAPS — (1) MSSC is NOT §80C eligible; (2) interest compounds QUARTERLY (most other POSB certificates compound annually); (3) partial withdrawal is 40% after ONE year, not 50% after 18 (that is SSA); (4) the scheme is closed — a question asking “can a customer open MSSC today?” is testing that you know it cannot be opened.',
      },
      { type: 'qa', q: 'A woman deposited ₹2 lakh in MSSC in March 2024. When does it mature and at what value?', a: 'March 2026 — ₹2 lakh compounded at 7.5% p.a. quarterly for 2 years ≈ ₹2.32 lakh.' },
      { type: 'qa', q: 'Can a customer open a fresh MSSC account today?', a: 'No — the window closed on 31 March 2025. Only existing certificates continue to maturity.' },
    ],
  },
  {
    id: 'ch-ippb',
    subjectId: 'banking',
    title: 'IPPB — India Post Payments Bank (Complete Module)',
    minutes: 18,
    summary: 'Everything about IPPB: the payments-bank model, all account types with charges, doorstep banking, AePS, remittances and the 2026 milestones.',
    blocks: [
      { type: 'h', text: 'What IPPB is' },
      {
        type: 'p',
        text: 'India Post Payments Bank (IPPB) is a 100% Government of India-owned payments bank set up under the Department of Posts, Ministry of Communications. It received an RBI payments-bank licence and commenced operations on 1 September 2018, riding on 1.6 lakh+ post offices and the postman/GDS network to deliver banking at the doorstep.',
      },
      {
        type: 'note',
        tone: 'info',
        text: 'Payments-bank rulebook: demand deposits up to ₹2 lakh per customer (end-of-day), no lending, no credit cards — deposits go into permitted securities. IPPB complements this by distributing insurance, mutual funds and partner loans.',
      },
      { type: 'h', text: 'Scale (as on 31 March 2026)' },
      {
        type: 'list',
        items: [
          '13.25 crore customers — 77% rural, 49% women',
          'Deposits ₹29,104 crore',
          '₹21.61 lakh crore of digital transactions; ₹7.41 lakh crore UPI remittances',
          '6.5 crore DBT beneficiaries (≈ ₹1.55 lakh crore delivered)',
          '12.06 crore AePS transactions (₹36,140 crore disbursed)',
          '29.43 lakh Digital Life Certificates; 9.47 crore Aadhaar mobile updates; 1.35 crore Bal Aadhaar enrolments',
        ],
      },
      { type: 'h', text: 'The account family' },
      {
        type: 'table',
        caption: 'Savings accounts (interest 2.00% up to ₹1 lakh · 2.25% above ₹1–2 lakh, paid quarterly)',
        head: ['Account', 'Opening', 'Annual', 'For whom'],
        rows: [
          ['Regular', 'NIL', '—', 'Anyone 10+ with KYC; zero MAB'],
          ['Basic', 'NIL', '—', 'Simple banking; 4 free withdrawals/month'],
          ['DigiSmart', 'NIL', '—', 'Digital-first app account'],
          ['Saksham Yuva', 'NIL', '—', 'Scheme-registered youth'],
          ['SHG', 'NIL', '—', 'Self Help Groups, rural micro-entrepreneurs'],
          ['Surakshit', '₹149+GST', '₹99+GST', '₹25,000 cyber-insurance (phishing, spoofing, SIM jacking)'],
          ['Aarogya', '₹149+GST', '₹99+GST', 'Wellness benefits + premium banking'],
          ['Sampoorna', '₹199+GST', '₹149+GST', 'Aarogya + Surakshit combined — flagship'],
          ['Current', 'Per schedule', '—', 'Merchants & businesses; Sound Box acceptance'],
        ],
      },
      { type: 'h', text: 'Key charges (Regular Savings)' },
      {
        type: 'table',
        head: ['Service', 'Charge'],
        rows: [
          ['Cash deposit', 'Free up to ₹10,000/month; then 0.50% (min ₹25)'],
          ['Cash withdrawal', 'Free up to ₹25,000/month; then 0.50% (min ₹25)'],
          ['AePS withdrawal/deposit (non-IPPB)', '₹20 per transaction'],
          ['AePS mini statement', '₹5'],
          ['Virtual debit card', '₹25 issue / reissue / AMC'],
          ['SMS alerts', '₹0.25 + GST per SMS (quarterly cap ₹100+GST)'],
          ['Balance certificate', '₹50'],
          ['Account closure', 'NIL'],
          ['Doorstep banking', 'NIL charges till further notice'],
        ],
      },
      { type: 'h', text: 'Services' },
      {
        type: 'list',
        items: [
          'Doorstep Banking — account opening, cash deposit/withdrawal, transfers, bill payments, AePS, insurance, mutual funds, Aadhaar mobile update, Digital Life Certificate, and POSB product payments (SSA, PPF, RD, PLI, RPLI, LARD) at home through postman/GDS. Requests via 155299; slots 11 AM–4 PM, T+2 to T+10.',
          'Aadhaar ATM (AePS) — withdrawal, balance, mini statement, Aadhaar-to-Aadhaar transfer with just Aadhaar + biometrics; works for other banks too.',
          'Remittances — IMPS (24×7), NEFT, RTGS (₹2 lakh+), UPI (IPPB app, DakPay, assisted UPI at micro-ATM — a first in India with a default VPA for every customer).',
          'Payments — bills, recharges, e-NACH, DOP product payments, QR card (free), virtual debit card, DakPay Sound Box for merchants (launched 1 Sep 2026).',
          'DBT — pensions, scholarships, MGNREGA and government benefits direct to accounts.',
          'Insurance & investment — PLI/RPLI premium payment, PMJJBY/PMSBY enrolment, Digital Insurance Technology Platform and Digital Mutual Fund Platform (both 2026); loan referrals (home, vehicle, gold, personal, business).',
          'IPPB–POSA linkage — balances above ₹2 lakh auto-sweep to the linked Post Office Savings Account (sweep-in cap ₹50,000 for the first 3 days after linkage).',
        ],
      },
      { type: 'h', text: 'Apps and access' },
      {
        type: 'list',
        items: [
          'IPPB Mobile Banking app — full-service banking',
          'DakPay app — DoP+IPPB unified payments, banking and article tracking',
          'Missed call banking, SMS banking, phone banking (155299 / 033-22029000)',
          'Report unauthorised transactions: 1800 8899 860',
        ],
      },
      {
        type: 'note',
        tone: 'exam',
        text: 'PYQ PATTERN — (1) launched 1 Sept 2018; (2) deposits cap ₹2 lakh; (3) interest 2.00%/2.25% quarterly; (4) doorstep NIL; (5) AePS ₹20; (6) 13.25 crore customers; (7) MD & CEO R. Viswesvaran; (8) POSA sweep for balances above ₹2 lakh; (9) 2026 launches: Sound Box + insurance & MF platforms.',
      },
      {
        type: 'note',
        tone: 'trick',
        text: 'MEMORY TRICK — “2-2-2”: ₹2 lakh deposit cap, 2% interest (up to ₹1 lakh), 2-rupee-ish AePS fees (₹20). And “SAS”: Sampoorna = Surakshit + Aarogya.',
      },
      { type: 'qa', q: 'Can an IPPB customer hold more than ₹2 lakh with IPPB?', a: 'Not in the IPPB account itself — but with IPPB–POSA linkage, end-of-day balances above ₹2 lakh sweep automatically to the linked Post Office Savings Account.' },
      { type: 'qa', q: 'What is the charge for AePS cash withdrawal over the non-IPPB network?', a: '₹20 per transaction (mini statement ₹5).' },
      { type: 'qa', q: 'Name the three platforms IPPB launched on its 9th Foundation Day (1 Sep 2026).', a: 'DakPay Sound Box for merchants, a Digital Insurance Technology Platform, and a Digital Mutual Fund Platform.' },
    ],
  },
  {
    id: 'ch-pli-rpli',
    subjectId: 'banking',
    title: 'PLI & RPLI — Plans, Bonuses and Claims',
    minutes: 16,
    summary: 'Both insurers, all twelve plans, FY 2026-27 bonus rates, eligibility (including the Aug 2026 RPLI expansion) and the claim journey.',
    blocks: [
      { type: 'h', text: 'Two insurers, one Department' },
      {
        type: 'list',
        items: [
          'PLI — since 1 February 1884 (welfare scheme for postal employees; India’s oldest life insurer). Now covers government, semi-government, defence, PSU/bank employees, professionals, graduates and listed-company employees.',
          'RPLI — since 24 October 1995 (Malhotra Committee recommendation) for rural India. From 14 August 2026, holding an operative savings account (POSB or any scheduled bank) is an additional eligibility route.',
          'Max sum assured: ₹50 lakh (PLI) · ₹10 lakh (RPLI).',
        ],
      },
      { type: 'h', text: 'The plans' },
      {
        type: 'table',
        caption: 'PLI plans (FY 2026-27 bonus rates)',
        head: ['Plan', 'Name', 'Entry age', 'Bonus / ₹1,000 SA'],
        rows: [
          ['Whole Life', 'Suraksha', '19–55', '₹76'],
          ['Endowment', 'Santosh', '19–55', '₹52'],
          ['Convertible WLA', 'Suvidha', '19–50', '₹76 → ₹52 after conversion'],
          ['Money-back (AEA)', 'Sumangal', '19–45 (15y) · 19–40 (20y)', '₹48'],
          ['Joint Life', 'Yugal Suraksha', '21–45 (spouses)', '₹52'],
          ['Children', 'Bal Jeevan Bima', '5–20 (child)', '₹52'],
        ],
      },
      {
        type: 'table',
        caption: 'RPLI plans (latest declared rates)',
        head: ['Plan', 'Name', 'Bonus / ₹1,000 SA'],
        rows: [
          ['Whole Life', 'Gram Suraksha', '₹60'],
          ['Endowment', 'Gram Santosh', '₹48'],
          ['Convertible WLA', 'Gram Suvidha', '₹60 → ₹48 after conversion'],
          ['Money-back (AEA)', 'Gram Sumangal', '₹45'],
          ['10-yr Money-back', 'Gram Priya', '₹45 (AEA)'],
          ['Children', 'Bal Jeevan Bima', 'EA rates'],
        ],
      },
      { type: 'h', text: 'How the money grows' },
      {
        type: 'list',
        items: [
          'Bonuses are SIMPLE REVERSIONARY — declared annually, vested once declared, added to the claim. Interim bonus at the same rate covers claims in the current year.',
          'Terminal bonus: ₹20 per ₹10,000 SA (max ₹1,000) for WLA and EA policies with terms of 20 years or more.',
          'Sumangal money-back: 20% of SA at 6, 9, 12 years (15-yr plan) or 6, 9, 12, 15 years (20-yr plan); balance 40% + bonus at maturity.',
          'Suvidha: whole life to start; converts to endowment after 5 years (automatically at the end of the 6th year unless declined).',
          'Yugal Suraksha: both spouses in one policy at ~10% premium discount vs two separate policies.',
          'Bal Jeevan Bima: for children of insured parents; premiums stop on the parent’s death (waiver) and the policy runs on.',
        ],
      },
      { type: 'h', text: 'Operations & claims' },
      {
        type: 'list',
        items: [
          'Premium modes: monthly (salary deduction), quarterly, half-yearly, yearly — grace 30 days; rebates ~2% yearly / ~1% half-yearly.',
          'Loan after 3 completed years (EA) / 4 years (WLA); surrender after 3 (EA) / 4 (WLA) years; revival within 5 years of first unpaid premium.',
          'Claim papers: policy bond, discharge voucher, KYC, NEFT mandate (+ death certificate, claimant statement, nomination/ heir proof for death claims).',
          'Settlement within 30 days of complete documents; early claims (within 3 years) take longer (up to 90–120 days).',
          'Tax: premiums under §80C; proceeds generally exempt under §10(10D) subject to prevailing conditions.',
        ],
      },
      {
        type: 'note',
        tone: 'exam',
        text: 'PYQ PATTERN — (1) PLI 1884, RPLI 1995; (2) ₹76/₹52/₹48 bonus (PLI FY 2026-27); (3) terminal bonus ₹20 per ₹10,000 capped ₹1,000; (4) Suvidha conversion after 5 years; (5) Yugal = joint spouses; (6) max SA ₹50L/₹10L; (7) RPLI eligibility expanded 14 Aug 2026 via operative savings account.',
      },
      { type: 'qa', q: 'What bonus does a Suraksha (WLA) policy earn in FY 2026-27?', a: '₹76 per ₹1,000 sum assured per year — the highest PLI rate.' },
      { type: 'qa', q: 'A ₹5 lakh Santosh policy runs 25 years. Terminal bonus?', a: '₹20 per ₹10,000 SA = 50 × ₹20 = ₹1,000 (the maximum) — payable because the term is 20+ years.' },
      { type: 'qa', q: 'How does a money-back (Sumangal) plan pay out?', a: '20% of SA at intervals (6, 9, 12 years for the 15-year term; also 15 for the 20-year term) and the balance 40% + accrued bonus at maturity.' },
    ],
  },

  /* ── 3. Organisation & Law ── */
  {
    id: 'ch-organisation',
    subjectId: 'organisation',
    title: 'The Department of Posts — Structure & Network',
    minutes: 14,
    summary: 'From the Postmaster General to the GDS: circles, regions, divisions and the world’s largest postal network.',
    blocks: [
      { type: 'h', text: 'The hierarchy' },
      {
        type: 'list',
        items: [
          'Ministry of Communications → Department of Posts (DoP), headed by the Secretary (Posts) / Director General Postal Services.',
          '23 postal Circles (generally one per state; some states share, some have two) + the Army Postal Service (APS), each headed by a Chief Postmaster General (CPMG).',
          'Each circle: Regions headed by Postmaster Generals (PMG); the Base Sorting Circle concept for sorting; DPS (Director of Postal Services) assists in regions.',
          'Divisions headed by Superintendents of Post Offices (SPOs) / Superintendents of Railway Mail Service (SRMS); each division has post offices of various grades (PO, SO, BO/GDS).',
          'India Post operates 1.64 lakh+ post offices — the largest postal network in the world — with ~90% in rural areas, run largely by Gramin Dak Sevaks (GDS).',
        ],
      },
      { type: 'h', text: 'Mail offices' },
      {
        type: 'list',
        items: [
          'Sorting offices: Sorting Hubs, NSPC (National Sorting Hubs) and RMS (Railway Mail Service) offices exchange closed mail bags.',
          'Mail Network Optimization Programme (MNOP) rationalised sorting into hubs — National (NSH) and State/Regional sorting hubs.',
          'Business predecessor of the parcel reorganisation: the Parcel Directorate (since 2023) steers India Post Parcel, Speed Post Parcel and Last Mile.',
        ],
      },
      { type: 'h', text: 'Post office classes' },
      {
        type: 'table',
        head: ['Type', 'Runs', 'Services'],
        rows: [
          ['Head Office (HO)', 'Division HQ', 'Full counter services + transit accounts'],
          ['Sub Office (SO)', 'Under HO', 'Full/near-full counter services'],
          ['Branch Office (BO)', 'GDS / SEPO', 'Limited services in villages — the last mile'],
        ],
      },
      {
        type: 'note',
        tone: 'exam',
        text: 'PYQ PATTERN — (1) largest postal network in the world; (2) 23 circles + APS; (3) CPMG heads a circle; (4) SPO/SRMS head divisions; (5) GDS man Branch Offices; (6) Secretary (Posts) is the administrative head.',
      },
      { type: 'qa', q: 'Who heads a postal circle?', a: 'The Chief Postmaster General (CPMG). The Army Postal Service is headed separately under APS directorate.' },
      { type: 'qa', q: 'How many post offices does India Post operate?', a: 'Over 1.64 lakh — the largest network in the world, with about 90% in rural areas.' },
    ],
  },
  {
    id: 'ch-pin-law',
    subjectId: 'organisation',
    title: 'PIN Codes, Addressing & the Post Office Act 2023',
    minutes: 13,
    summary: 'The six-digit PIN system, correct addressing, DIGIPIN, and the new legal framework — Post Office Act 2023 and Regulations 2024.',
    blocks: [
      { type: 'h', text: 'PIN — Postal Index Number' },
      {
        type: 'list',
        items: [
          'Introduced on 15 August 1972; six digits, 8 PIN regions (1–8; 9 is for APS).',
          'Digit 1 = region · Digits 1-2 = sub-region/circle · Digits 1-3 = sorting district · Digit 4 = route · Digits 5-6 = delivery post office.',
          'Example: 110001 — region 1 (Delhi), sorting district 110, delivery office 01 (Connaught Place).',
          '9XXXXX codes belong to the Army Postal Service (FPO/APO).',
        ],
      },
      { type: 'h', text: 'Addressing & DIGIPIN' },
      {
        type: 'list',
        items: [
          'Correct address order: name → house/street → locality → village/town → district → PIN. Write PIN on the last line, left side; use PIN in all addresses — it speeds sorting dramatically.',
          'DIGIPIN (2024-25, DoP + IIT Hyderabad): an open-source digital-address framework encoding any location into a short code for precise addressing — now used for serviceability mapping and delivery accuracy.',
        ],
      },
      { type: 'h', text: 'The legal framework' },
      {
        type: 'list',
        items: [
          'Indian Post Office Act, 1898 → replaced by the Post Office Act, 2023 (in force from 18 June 2024 vide Notification S.O. 2352(E) dated 17.06.2024).',
          'The 2023 Act: simplifies the legislative framework (just 16 sections), enables modern and citizen-centric services by notification, gives the Post Office the exclusive privilege of ISSUING POSTAGE STAMPS (the 1898 letter-conveyance monopoly is gone), and keeps a single penal provision — a fine up to ₹50,000 for a postal officer opening an article in the course of transmission.',
          'Post Office Regulations, 2024 (S.O. 2694(E) dated 16.10.2024): the operational rulebook — Schedules carry the tariff tables (Schedule I Table I = domestic postage). The 2025-26 tariff changes (Speed Post documents, parcels, Gyan Post) amend these schedules by Gazette notification.',
          'India Post is a “Department” under the Government of India — not a company; IPPB is its payments-bank subsidiary established under the Companies Act with RBI licence.',
        ],
      },
      {
        type: 'note',
        tone: 'exam',
        text: 'PYQ PATTERN — (1) PIN launched 15 Aug 1972; (2) first digit = region; 9 = APS; (3) 1898 Act replaced by the Post Office Act 2023 (effective 18 June 2024, S.O. 2352(E)); (4) Schedule I Table I of Regulations 2024 = domestic tariff; (5) DIGIPIN = digital address code by India Post.',
      },
      { type: 'qa', q: 'What does the first digit of a PIN represent?', a: 'The PIN region — India has 8 PIN regions (1–8); the 9-series is reserved for the Army Postal Service.' },
      { type: 'qa', q: 'Which Schedule of the Post Office Regulations, 2024 contains the domestic tariff?', a: 'Schedule I (Table I) — the domestic rate tables cited on the India Post tariff page.' },
    ],
  },
  {
    id: 'ch-rules-compendium',
    subjectId: 'organisation',
    title: 'Acts, Regulations, Claims & the Official Reference Library',
    minutes: 12,
    summary: 'The rulebook behind the counter: GSP Act 1873, PPF Act 1968, the 2023 Act and 2024 Regulations, deceased-claim settlement, compensation rules, grievance channels — and exactly where the official books live.',
    blocks: [
      { type: 'h', text: 'The two laws every counter hand must know' },
      {
        type: 'list',
        items: [
          'Government Savings Promotion Act, 1873 (as amended) — the parent law for SB, TD, RD, NSC, KVP, MIS, SCSS (2019 Rules), SSA (2016 Rules) and MSSC (2023 Scheme).',
          'Public Provident Fund Act, 1968 — PPF runs under its own Act and the PPF Scheme framed under it.',
          'Post Office Act, 2023 — in force from 18 June 2024 (S.O. 2352(E) dated 17.06.2024); repeals the Indian Post Office Act, 1898.',
          'Post Office Regulations, 2024 — the operational rulebook; Schedule I carries the tariff tables.',
        ],
      },
      { type: 'h', text: 'Accounts, nomination and claims' },
      {
        type: 'list',
        items: [
          'Nomination is provided under Section 57 of the GSP Act 1873 — register it at opening (or later); it can be changed any time.',
          'Accounts become SILENT after 3 complete financial years without operation; revive with fresh KYC plus one transaction.',
          'Deceased claims: with valid nomination the nominee is paid on simple ID proof; without nomination, claims up to ₹5 lakh settle without a succession certificate (indemnity-bond route); above that, legal evidence is needed.',
          'Interest is taxable as per slab except PPF/SSA (EEE class); TDS applies to SCSS interest above the threshold.',
          'PAN must be quoted for deposits above ₹10 lakh in a financial year and cash transactions above ₹50,000 in a day.',
        ],
      },
      { type: 'h', text: 'Compensation & grievances' },
      {
        type: 'list',
        items: [
          'Speed Post: delay → refund of Speed Post charges; loss/pilferage/damage → double the Speed Post charges or ₹1,000, whichever is less.',
          'Insured articles: compensation is the lower of actual value or insured value.',
          'International registered items: contents value or 30 SDR whichever is less, plus postage; M bags 150 SDR (1 SDR = ₹115.206 for 2026).',
          'Complaints: helpline 1924, all-India call centre 1800-266-66868 (8 AM–8 PM), online via CPGRAMS or the India Post website; escalate post office → division → region → circle → Chief Postmaster General → the Department.',
        ],
      },
      { type: 'h', text: 'Prohibited & restricted articles' },
      {
        type: 'list',
        items: [
          'Never accepted: explosives (gunpowder, dynamite, detonators), inflammable, dangerous or filthy substances, corrosives, compressed gases, oxidising and poisonous substances, radioactive material.',
          'Narcotic drugs and psychotropic substances must not be sent by post; obscene articles and anything whose transmission is an offence are prohibited.',
          'Live animals are generally prohibited — the classic permitted exceptions are bees, leeches and silkworms, under prescribed conditions.',
          'Indian currency notes and coins are subject to RBI/Government restrictions; counterfeits and lottery circulars contravening the Lottery (Regulation) Act, 1998 are refused.',
          'Prohibited articles are refused at booking; if detected in transit they are detained at the nearest post office and dealt with as instructed. International mail additionally follows the destination country’s prohibitions and Indian customs rules.',
        ],
      },
      { type: 'h', text: 'Where the official books live' },
      {
        type: 'p',
        text: 'Every rule in this app traces to a publication you can read yourself on the official portals. The Documents section of indiapost.gov.in carries Publications, e-Books, Handbooks, Forms, Gazette Notifications, Orders & Notices, Recruitment Rules, Annual Reports and Acts & Policies. IPPB’s complete charge schedule sits at ippbonline.bank.in → Rates & Charges; PLI/RPLI portals and notifications live at pli.indiapost.gov.in; the Ministry of Finance notifies small savings rates quarterly (also carried by PIB).',
      },
      {
        type: 'note',
        tone: 'trick',
        text: 'MEMORY TRICK — “1873 savings, 1968 PPF, 2023 post, 2024 rules”: GSP Act 1873 · PPF Act 1968 · Post Office Act 2023 · Post Office Regulations 2024.',
      },
      { type: 'qa', q: 'Under which Act was the Mahila Samman Savings Certificate Scheme, 2023 framed?', a: 'The Government Savings Promotion Act, 1873 — like the other small savings schemes.' },
      { type: 'qa', q: 'A depositor dies without nomination and the balance is ₹4.8 lakh. What is the settlement route?', a: 'Under ₹5 lakh — settle without a succession certificate using the indemnity-bond and affidavit route.' },
    ],
  },

  /* ── 4. Operations ── */
  {
    id: 'ch-counter',
    subjectId: 'operations',
    title: 'Counter Operations & Customer Service',
    minutes: 13,
    summary: 'Booking to delivery: counter workflow, accountable handling, complaints and CPGRAMS — the daily service drill.',
    blocks: [
      { type: 'h', text: 'At the counter' },
      {
        type: 'list',
        items: [
          'Booking: weigh → class (letter/book/parcel/speed) → VAS (registration/insurance/AD/COD) → franking/stamps → receipt. Registered articles get an identity number and travel only in accountable bags.',
          'Counter timings: 8 AM–4 PM typical for counters (HO/SO vary); GDS BOs work part-day. Speed Post booking at computerised counters till late evening in select offices.',
          'ePayment/ePost Office counters: accept utility bills, forms and online-booking pickups.',
        ],
      },
      { type: 'h', text: 'Delivery work' },
      {
        type: 'list',
        items: [
          'Postmen deliver beat-wise; accountable items against signature; Speed Post with OTP where enabled.',
          'Undelivered accountable items: reason recorded (addressee absent / address insufficient / refused), kept for 7 days (speed post/registered) — then returned to sender (RTS).',
          'Redirection and re-delivery on request at applicable fees.',
        ],
      },
      { type: 'h', text: 'Complaints & grievances' },
      {
        type: 'table',
        head: ['Channel', 'Use'],
        rows: [
          ['Post Office / CPC 1924', 'Article-level complaints (loss, delay, damage)'],
          ['CPGRAMS (pgportal.gov.in)', 'Government grievance portal — DoP is a top responder'],
          ['India Post app / website', 'Track, complaints, feedback'],
          ['IPPB 155299', 'Banking service and doorstep requests'],
        ],
      },
      {
        type: 'note',
        tone: 'exam',
        text: 'PYQ PATTERN — (1) undeliverable accountable items kept 7 days; (2) RTS = return to sender; (3) CPGRAMS = Centralized Public Grievance Redress and Monitoring System; (4) CPC helpline 1924 for postal complaints.',
      },
      { type: 'qa', q: 'A registered article is undelivered because the addressee is absent. What happens?', a: 'The reason is recorded and the article is retained (7 days), with intimation left for the addressee; if still undelivered it is returned to sender (RTS).' },
      { type: 'qa', q: 'Which portal handles public grievances against the Department of Posts?', a: 'CPGRAMS — the Centralized Public Grievance Redress and Monitoring System at pgportal.gov.in.' },
    ],
  },
  {
    id: 'ch-mail-flow',
    subjectId: 'operations',
    title: 'Mail Flow: Bags, Seals & Sorting',
    minutes: 12,
    summary: 'How mail actually moves: bags and seals, sorting hubs, RMS, transmission modes and the language of the sorting floor.',
    blocks: [
      { type: 'h', text: 'The mail pipeline' },
      {
        type: 'list',
        items: [
          'Collection → sorting (delivery/ transit) → despatch in closed bags → line-haul (road/ rail/ air) → receipt & opening at destination sorting office → delivery office sorting (beat-wise) → postman delivery.',
          'Sorting happens at three levels: delivery office (intra-office beat sorting), sorting hubs/NSH (area sorting by PIN), and RMS/ transit offices en route.',
          'Bags are locked with numbered seals; each bag movement is recorded (bogie/ dispatch) — accountable mail only moves in locked bags with seal numbers noted.',
        ],
      },
      { type: 'h', text: 'Transmission modes' },
      {
        type: 'list',
        items: [
          'Speed Post & parcels: priority air/road line-haul with real-time scans.',
          'Gyan Post: surface mode only.',
          'International: air (AMS), surface (SAL/sea), and priority tiers for EMS.',
          '24/48 Speed Post: dedicated high-speed network with priority air transmission.',
        ],
      },
      { type: 'h', text: 'Sorting floor vocabulary' },
      {
        type: 'list',
        items: [
          'Beat — a postman’s delivery area; BO/ SO/ HO sort for their own beats.',
          'Sorting case / frame — the pigeon-hole cabinet of addresses/PINs.',
          'Bag & seal — “closing” a bag; seal number + bag list travel with it.',
          'Delivery verification — Speed Post scans, e-DV for accountable items.',
        ],
      },
      {
        type: 'note',
        tone: 'exam',
        text: 'PYQ PATTERN — (1) accountable mail moves only in locked bags with recorded seals; (2) MNOP created sorting hubs; (3) Gyan Post is surface-only; (4) RMS = Railway Mail Service.',
      },
      { type: 'qa', q: 'Why do registered articles travel only in closed, sealed bags?', a: 'Accountable mail must move through recorded, tamper-evident channels — seal numbers and bag lists create the legal audit trail from booking to delivery.' },
    ],
  },
  {
    id: 'ch-financial-inclusion',
    subjectId: 'operations',
    title: 'Financial Inclusion & Social Security',
    minutes: 11,
    summary: 'DBT, PMJDY, PMJJBY, PMSBY and APY — how the postal network carries government welfare to the last mile.',
    blocks: [
      { type: 'h', text: 'The welfare stack at the post office' },
      {
        type: 'list',
        items: [
          'DBT (Direct Benefit Transfer): pensions, scholarships, MGNREGA wages credited to POSB/IPPB accounts — IPPB alone serves 6.5 crore beneficiaries (≈ ₹1.55 lakh crore delivered).',
          'PMJJBY: ₹2 lakh renewable life cover (1 June–31 May) for 18–50 year-olds with a savings account — enrolment at POSB/IPPB counters.',
          'PMSBY: ₹2 lakh accidental death/disability cover for 18–70 year-olds with savings accounts.',
          'Atal Pension Yojana (APY): guaranteed pension of ₹1,000–₹5,000 per month from age 60 for unorganised-sector workers.',
          'Jeevan Pramaan / DLC: biometric life certificates for pensioners — 29.43 lakh issued by IPPB so far.',
          'AePS and assisted UPI bring banking to citizens who cannot visit branches.',
        ],
      },
      { type: 'h', text: 'Why the post office wins at inclusion' },
      {
        type: 'list',
        items: [
          '1.64 lakh+ post offices vs ~1.5 lakh bank branches — with 90% of post offices in rural India.',
          'Postmen/GDS as Banking Correspondents — doorstep cash, AePS and account services.',
          'IPPB interoperability: Aadhaar-seeded accounts of ANY bank work at post office micro-ATMs.',
        ],
      },
      {
        type: 'note',
        tone: 'exam',
        text: 'PYQ PATTERN — (1) PMJJBY cover ₹2 lakh (18–50); (2) PMSBY ₹2 lakh (18–70); (3) APY pension ₹1,000–₹5,000; (4) DBT = Direct Benefit Transfer; (5) DLC = Digital Life Certificate / Jeevan Pramaan.',
      },
      { type: 'qa', q: 'Which scheme offers ₹2 lakh accidental cover through savings accounts?', a: 'PMSBY — Pradhan Mantri Suraksha Bima Yojana, for 18–70 year-olds.' },
      { type: 'qa', q: 'What pension range does APY guarantee from age 60?', a: '₹1,000 to ₹5,000 per month, depending on the subscriber’s contribution slab.' },
    ],
  },
]

export const CHAPTER_COUNT = CHAPTERS.length

/* Helpers for progress & navigation */
export const chaptersBySubject = (subjectId: string) => CHAPTERS.filter((c) => c.subjectId === subjectId)
export const getChapter = (id: string) => CHAPTERS.find((c) => c.id === id)
export const chapterIndex = (id: string) => CHAPTERS.findIndex((c) => c.id === id)
