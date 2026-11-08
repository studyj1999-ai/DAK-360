/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — India Post Payments Bank (IPPB) complete module
 * Verified 3 Nov 2026 from ippbonline.bank.in (charges, products,
 * services) and PIB Release ID 2305689 (9th Foundation Day, 01.09.2026,
 * milestones as on 31.03.2026).
 * ═══════════════════════════════════════════════════════════════════ */

export const IPPB_ABOUT = {
  name: 'India Post Payments Bank (IPPB)',
  tagline: 'Aapka Bank, Aapke Dwaar — banking for every citizen',
  setup:
    'IPPB has been established under the Department of Posts, Ministry of Communications, Government of India, as a public limited company. It received RBI’s payments bank licence and commenced operations on 1 September 2018, leveraging the unmatched last-mile reach of 1.6+ lakh post offices and the postman/GDS network.',
  model:
    'As a payments bank, IPPB takes demand deposits (savings and current accounts), offers remittances, payments, DBT distribution, and distributes third-party insurance, mutual funds and loans. It cannot lend directly or issue credit cards; deposits are invested per RBI norms.',
  ceo: 'Shri R. Viswesvaran, MD & CEO',
  contact: { phone: '155299 / 033-22029000', email: 'contact@ippbonline.in', unauthorizedTxn: '1800 8899 860' },
}

export const IPPB_MILESTONES = {
  asOn: '31 March 2026',
  items: [
    { value: '13.25 crore', label: 'Pan-India customers', note: '77% in rural areas · 49% women' },
    { value: '₹29,104 crore', label: 'Deposits' },
    { value: '₹21.61 lakh crore', label: 'Digital financial transactions (cumulative value)' },
    { value: '₹7.41 lakh crore', label: 'UPI remittances (cumulative value)' },
    { value: '6.5 crore', label: 'DBT beneficiaries', note: '≈ ₹1.55 lakh crore of benefits delivered' },
    { value: '12.06 crore', label: 'AePS transactions', note: '₹36,140 crore disbursed' },
    { value: '29.43 lakh', label: 'Digital Life Certificates issued to pensioners' },
    { value: '9.47 crore', label: 'Aadhaar mobile updates', note: '+ 1.35 crore Bal Aadhaar enrolments' },
  ],
  foundationDay:
    'On its 9th Foundation Day (1 September 2026), IPPB launched the DakPay Sound Box for merchants, a Digital Insurance Technology Platform and a Digital Mutual Fund Platform — expanding from everyday banking into protection and investment.',
}

export interface IppbAccount {
  id: string
  name: string
  tag: 'core' | 'premium' | 'special'
  headline: string
  eligibility: string
  opening: string
  renewal: string
  minBalance: string
  maxEod: string
  interest: string
  highlights: string[]
}

export const IPPB_ACCOUNTS: IppbAccount[] = [
  {
    id: 'regular',
    name: 'Regular Savings Account',
    tag: 'core',
    headline: 'The default full-service savings account.',
    eligibility: 'Anybody above 10 years with KYC',
    opening: 'NIL initial deposit',
    renewal: '—',
    minBalance: 'NIL MAB (zero-balance)',
    maxEod: '₹2,00,000 end-of-day balance',
    interest: '2.00% p.a. up to ₹1 lakh · 2.25% p.a. above ₹1 lakh up to ₹2 lakh (paid quarterly)',
    highlights: [
      'Free cash deposits up to ₹10,000/month; then 0.50% (min ₹25) per transaction',
      'Free cash withdrawals up to ₹25,000/month; then 0.50% (min ₹25) per transaction',
      'Free QR card, free bill payments and recharges',
      'Free monthly e-statement; balance certificate ₹50',
      'Virtual debit card ₹25 issue / ₹25 reissue / ₹25 annual maintenance',
      'AePS withdrawal/deposit at non-IPPB micro-ATMs ₹20; mini statement ₹5',
      'SMS alerts ₹0.25 + GST per SMS (quarterly cap ₹100 + GST)',
    ],
  },
  {
    id: 'basic',
    name: 'Basic Savings Account',
    tag: 'core',
    headline: 'Simplified account with free core transactions.',
    eligibility: 'Anybody above 10 years with KYC',
    opening: 'NIL initial deposit',
    renewal: '—',
    minBalance: 'NIL',
    maxEod: '₹2,00,000 end-of-day balance',
    interest: '2.00% / 2.25% p.a. slab (paid quarterly), same as Regular',
    highlights: [
      'Free cash deposits (no charge)',
      'Free cash withdrawals up to 4 per month; then 0.50% (min ₹25)',
      'Free QR card, free SMS alerts, free monthly e-statement',
      'Balance certificate ₹50; account closure NIL',
    ],
  },
  {
    id: 'digismart',
    name: 'DigiSmart Savings Account',
    tag: 'core',
    headline: 'Digital-first account with a smartphone experience.',
    eligibility: 'Anybody above 10 years with KYC (opened digitally)',
    opening: 'NIL',
    renewal: '—',
    minBalance: 'NIL',
    maxEod: '₹2,00,000 end-of-day balance',
    interest: '2.00% p.a. (paid quarterly)',
    highlights: [
      'Instant digital opening through the IPPB app',
      'Full mobile banking, UPI, virtual debit card',
      'Same core charge schedule as the savings family',
    ],
  },
  {
    id: 'saksham',
    name: 'Saksham Yuva Savings Account',
    tag: 'special',
    headline: 'For youth under the Saksham Yuva scheme.',
    eligibility: 'Eligible youth under the Haryana Saksham Yuva / scheme guidelines',
    opening: 'NIL',
    renewal: '—',
    minBalance: 'NIL',
    maxEod: '₹2,00,000 end-of-day balance',
    interest: 'Savings slab rate (paid quarterly)',
    highlights: ['Scheme-linked benefits for registered youth', 'Zero balance with standard savings services'],
  },
  {
    id: 'shg',
    name: 'Self Help Group (SHG) Account',
    tag: 'special',
    headline: 'Rolled out in 2025-26 for SHGs and rural micro-entrepreneurs.',
    eligibility: 'Registered Self Help Groups / rural micro-entrepreneurs',
    opening: 'NIL',
    renewal: '—',
    minBalance: 'NIL',
    maxEod: 'As per group banking limits',
    interest: 'Savings slab rate (paid quarterly)',
    highlights: [
      'Simple, secure group banking for SHGs',
      'Doorstep cash services via GDS/postman',
      'Anchors group savings with payments and remittances',
    ],
  },
  {
    id: 'surakshit',
    name: 'Surakshit Savings Account',
    tag: 'premium',
    headline: 'Premium account with ₹25,000 cyber-insurance.',
    eligibility: 'Above 18 years',
    opening: '₹149 + GST subscription',
    renewal: '₹99 + GST per year',
    minBalance: 'NIL MAB (min opening deposit ₹200)',
    maxEod: '₹2,00,000 end-of-day balance',
    interest: '2.00% / 2.25% p.a. slab (paid quarterly)',
    highlights: [
      '₹25,000 cyber-insurance against phishing, spoofing and SIM jacking',
      'Free cash deposits and withdrawals',
      'Free SMS alerts',
      'Closure after 3 months: ₹50 + GST',
    ],
  },
  {
    id: 'aarogya',
    name: 'Aarogya Savings Account',
    tag: 'premium',
    headline: 'Premium account with wellness benefits.',
    eligibility: '18 to 80 years',
    opening: '₹149 + GST subscription',
    renewal: '₹99 + GST per year',
    minBalance: 'NIL MAB (min opening deposit ₹200)',
    maxEod: '₹2,00,000 end-of-day balance',
    interest: '2.00% / 2.25% p.a. slab (paid quarterly)',
    highlights: [
      'Aarogya wellness benefits bundled with premium banking',
      'Free cash deposits and withdrawals',
      'Virtual debit card free reissuance',
    ],
  },
  {
    id: 'sampoorna',
    name: 'Sampoorna Savings Account',
    tag: 'premium',
    headline: 'The flagship premium account — Aarogya + Surakshit combined.',
    eligibility: '18 to 80 years',
    opening: '₹199 + GST subscription',
    renewal: '₹149 + GST per year',
    minBalance: 'NIL MAB (min opening deposit ₹300)',
    maxEod: '₹2,00,000 end-of-day balance',
    interest: '2.00% / 2.25% p.a. slab (paid quarterly)',
    highlights: [
      'Combines Aarogya wellness + Surakshit cyber protection',
      'Free cash deposits and withdrawals',
      'Free SMS alerts',
      'Closure after 3 months: ₹50 + GST',
    ],
  },
  {
    id: 'current',
    name: 'Current Account',
    tag: 'special',
    headline: 'For merchants, businesses and institutional customers.',
    eligibility: 'Individuals, proprietorships, partnership firms, companies, merchants',
    opening: 'As per current account schedule',
    renewal: '—',
    minBalance: 'As per schedule',
    maxEod: 'As per KYC category',
    interest: '0.00% (payments bank current account)',
    highlights: [
      'Unlimited transactions for business use',
      'QR / Sound Box (DakPay) payment acceptance',
      'Merchant Discount Rate (MDR) as per merchant schedule',
      'Doorstep cash pickup for merchants',
    ],
  },
]

export const IPPB_DOORSTEP = {
  headline: 'Doorstep Banking (DSB)',
  intro:
    'Banking at home through the trusted postman / GDS network — available across every district, town and village of the country. Requests: call 155299 / 033-22029000, ask the GDS/postman, or submit at the post office.',
  slots: 'Service request: minimum T+2 to maximum T+10 days. Delivery time slots between 11:00 AM and 4:00 PM on the scheduled date (subject to slot availability).',
  charges: 'NIL charges for doorstep banking service till further notice (account opening at doorstep is always free).',
  services: [
    { name: 'Account opening', detail: 'Instant, digital account opening at the doorstep' },
    { name: 'Cash deposits & withdrawals', detail: 'Safe cash transactions at home' },
    { name: 'Money transfers', detail: '24×7 fund transfers anywhere in India' },
    { name: 'Recharge & bill payments', detail: 'Mobile, DTH, water and electricity bills' },
    { name: 'Account services', detail: 'POSA linkage, PAN/nomination updates, statements, standing instructions, QR card' },
    { name: 'AePS services', detail: 'Cash withdrawal, balance enquiry, mini statement on Aadhaar-linked accounts of any bank' },
    { name: 'Life insurance & general insurance', detail: 'Purchase / premium payment through referral and DoP products' },
    { name: 'Mutual funds', detail: 'Referral-based investment assistance' },
    { name: 'Aadhaar mobile number update', detail: 'Mobile update in Aadhaar at the doorstep' },
    { name: 'Digital Life Certificate (Jeevan Pramaan)', detail: 'DLC generation for pensioners' },
    { name: 'Post office product payments', detail: 'Sukanya Samriddhi, PPF, RD, PLI, RPLI, LARD premium payments' },
  ],
}

export const IPPB_SERVICES = [
  {
    id: 'aeps',
    name: 'Aadhaar ATM (AePS)',
    icon: 'fingerprint',
    what: 'Withdraw cash, check balance, get a mini statement or transfer funds Aadhaar-to-Aadhaar using only your Aadhaar number and biometric authentication — no card, no PIN.',
    points: [
      'Works for IPPB customers and customers of other banks (assisted mode at post offices and doorstep)',
      'Transactions available: cash withdrawal, balance enquiry, mini statement, Aadhaar-to-Aadhaar fund transfer',
      'Charges (non-IPPB network): withdrawal/deposit ₹20, mini statement ₹5',
      'Requirements: Aadhaar number, Aadhaar-seeded bank account, bank name, mobile for OTP',
    ],
  },
  {
    id: 'remittance',
    name: 'Remittances & Fund Transfers',
    icon: 'send',
    what: 'IMPS (24×7 instant), NEFT (nationwide batch settlement), RTGS (₹2 lakh and above, real-time gross) and UPI — through the IPPB mobile app, DakPay app, counters, micro-ATM (assisted UPI) or doorstep.',
    points: [
      'Assisted UPI: every customer gets a default VPA generated at account opening — transact on UPI without any app or debit card registration (a first of its kind in India)',
      'High-value RTGS available on the app and at selected access points',
      'Non-credit/delay complaints go to the bank’s Customer Facilitation Centre (CFC)',
    ],
  },
  {
    id: 'payments',
    name: 'Payments & Collections',
    icon: 'qr',
    what: 'Bill payments, recharges, DOP product payments, e-NACH mandates, QR card and virtual debit card — plus merchant QR and the DakPay Sound Box for payment acceptance.',
    points: [
      'Bill payments and recharges are free for savings customers',
      'QR card: free with the welcome kit',
      'Virtual debit card: ₹25 issuance / reissuance / annual maintenance',
      'DakPay Sound Box (launched 1 Sep 2026): instant voice confirmation of QR payments for merchants',
    ],
  },
  {
    id: 'dbt',
    name: 'DBT & Government Services',
    icon: 'landmark',
    what: 'Direct Benefit Transfer distribution for 6.5 crore beneficiaries — pensions, scholarships, MGNREGA wages and other government benefits credited straight to IPPB accounts.',
    points: [
      '≈ ₹1.55 lakh crore of DBT delivered so far',
      'Interoperable with Aadhaar-seeded accounts across banks',
      'Digital Life Certificate (Jeevan Pramaan) — 29.43 lakh issued',
      'CELC (Common Electronics Life Certificate) services at counters',
    ],
  },
  {
    id: 'insurance-investment',
    name: 'Insurance & Investments',
    icon: 'shield',
    what: 'Referral and distribution services: PLI/RPLI premium payments, life & general insurance distribution, PMJJBY / PMSBY enrolment, and the Digital Mutual Fund Platform (2026).',
    points: [
      'Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY) and Pradhan Mantri Suraksha Bima Yojana (PMSBY) enrolment',
      'Antyodaya Shramik Suraksha Yojana distribution',
      'Digital Insurance Technology Platform (launched 1 Sep 2026) connecting customers to life, health and general insurance',
      'Loan referral services: home, vehicle, gold, personal and business loans through partner lenders',
    ],
  },
  {
    id: 'posa',
    name: 'IPPB–POSA Linkage',
    icon: 'link',
    what: 'Link the IPPB savings account with the Post Office Savings Account (POSA). Balances above ₹2 lakh at end of day are automatically swept to the linked POSA.',
    points: [
      'Link at the time of opening or later — through the doorstep service or at the counter',
      'Cumulative sweep-in transaction limit ₹50,000 for the first 3 days after successful linkage',
      'Lets customers hold more than ₹2 lakh (the payments bank cap) effectively at one window',
    ],
  },
]

export const IPPB_CHARGES_NOTE =
  'All charges are exclusive of GST unless stated. Charges are subject to change by the Bank — verify the current schedule at ippbonline.bank.in → Rates & Charges.'

export const IPPB_APP = [
  {
    name: 'IPPB Mobile Banking App',
    detail: 'Full-service app: account opening, UPI, IMPS/NEFT/RTGS, bill payments, statements, virtual debit card',
  },
  { name: 'DakPay App', detail: 'DoP+IPPB unified app — payments, banking, tracking postal articles and government services' },
  { name: 'Missed Call Banking', detail: 'Balance on a missed call from the registered mobile number' },
  { name: 'SMS Banking', detail: 'Balance and mini statement over SMS (₹0.25 + GST per alert)' },
  { name: 'Phone Banking', detail: '155299 / 033-22029000 — assisted banking and doorstep request booking' },
]

export const IPPB_EXAM_FACTS = [
  'IPPB commenced operations on 1 September 2018 (set up 2016, launched by the Prime Minister).',
  'It is 100% Government of India owned, under the Department of Posts, Ministry of Communications.',
  'Payments banks can accept demand deposits up to ₹2 lakh per customer (RBI cap), and cannot lend or issue credit cards.',
  'IPPB interest: 2.00% p.a. up to ₹1 lakh, 2.25% p.a. above ₹1 lakh up to ₹2 lakh — paid quarterly.',
  'Doorstep banking is currently NIL-charged; account opening at the doorstep is always free.',
  '13.25 crore customers as on 31 March 2026 — 77% rural, 49% women.',
  'AePS charges at non-IPPB micro-ATMs: ₹20 withdrawal/deposit, ₹5 mini statement.',
  '9th Foundation Day (01.09.2026) launches: DakPay Sound Box, Digital Insurance Technology Platform, Digital Mutual Fund Platform.',
  'MD & CEO: Shri R. Viswesvaran.',
  'IPPB apps: IPPB Mobile Banking and DakPay; assisted UPI via micro-ATM/CBS (first of its kind in India).',
]
