/* ─────────────────────────────────────────────────────────────────────
 * counterScenarios.ts — Virtual Counter trainer scenario engine
 *
 * The citizen workspace's differentiator: the user plays the counter
 * clerk serving simulated customers. Every tariff answer is computed
 * live from the verified booking engine (bookingRates.ts), so trainer
 * answers can never drift from the rates shown in Booking Rates.
 * Dak Sewa serves the customer; this trains the person at the counter.
 * ───────────────────────────────────────────────────────────────────── */

import {
  quoteBooking,
  quoteEMO,
  SPEED_POD_FEE,
  VOLUMETRIC_DIVISOR,
} from "./bookingRates";

export type CounterQuestionKind = "service" | "tariff" | "knowledge";

export interface CounterQuestion {
  kind: CounterQuestionKind;
  persona: string;
  customerLine: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explain: string;
  examTip: string;
}

export const KIND_LABEL: Record<CounterQuestionKind, string> = {
  service: "Service choice",
  tariff: "Tariff quote",
  knowledge: "Counter knowledge",
};

/* Money formatter — ₹5 stays whole, ₹2.50 keeps its paise. */
const fmt = (n: number) => (Number.isInteger(n) ? `₹${n}` : `₹${n.toFixed(2)}`);

/* ============================================================================
 * SERVICE CHOICE — which article should the clerk book?
 * ==========================================================================*/

export const serviceQuestions: CounterQuestion[] = [
  {
    kind: "service",
    persona: "Ramesh",
    customerLine: "These signed tender papers must reach Mumbai by tomorrow morning. Which service do I use?",
    prompt: "Pick the right service for Ramesh.",
    options: ["Book Post", "Letter", "Speed Post", "Gyan Post"],
    answerIndex: 2,
    explain:
      "A time-bound, next-day need is the Speed Post use case — express, end-to-end tracked, up to 35 kg. Ordinary Letter and Book Post carry no delivery guarantee.",
    examTip: "Exams phrase it as: time-bound express mail service = Speed Post (domestic 24–72 h).",
  },
  {
    kind: "service",
    persona: "Sunita",
    customerLine: "I am sending 350 g of study material to a village school. Is there a concessional rate?",
    prompt: "Pick the right service for Sunita.",
    options: ["Parcel", "Book Post", "Speed Post", "Gyan Post"],
    answerIndex: 3,
    explain:
      "Educational and study material up to 500 g travels at the concessional Gyan Post rate — ₹20 up to 300 g, ₹25 for 301–500 g. General books go by Book Post; merchandise goes by Parcel.",
    examTip: "Gyan Post = educational material, 500 g ceiling, two slabs — a favourite one-mark fact.",
  },
  {
    kind: "service",
    persona: "Farhan",
    customerLine: "Four kilograms of printed university textbooks within the state — the cheapest eligible service?",
    prompt: "Pick the cheapest eligible service for Farhan.",
    options: ["Parcel", "Book Post", "Speed Post", "Letter"],
    answerIndex: 1,
    explain:
      "Printed books go as Book Post — packet kept open for inspection at booking, up to 5 kg, ₹4 for the first 50 g and ₹3 for every additional 50 g. Cheaper than Parcel for printed matter.",
    examTip: "Book Post: open packet, 5 kg max, 50 g steps — all three points appear in exams.",
  },
  {
    kind: "service",
    persona: "Lakshmi",
    customerLine: "A 12 kg carton of household goods to another state — the ordinary cheapest route?",
    prompt: "Pick the service for Lakshmi's 12 kg carton.",
    options: ["Book Post", "Letter", "Parcel", "Gyan Post"],
    answerIndex: 2,
    explain:
      "Book Post stops at 5 kg, so a 12 kg carton must be booked as an India Post Parcel — retail tariffs up to 35 kg gross or volumetric.",
    examTip: "Remember the ceilings: Letter 2 kg, Book Post 5 kg, Gyan Post 500 g, Parcel 35 kg.",
  },
  {
    kind: "service",
    persona: "Vikram",
    customerLine: "A legal notice — I am not in a hurry, but I need signature proof that it was delivered.",
    prompt: "Pick the right service for Vikram.",
    options: ["Post Card", "Registered Post", "Book Post", "eMO"],
    answerIndex: 1,
    explain:
      "Recorded booking, article traceability and a signed delivery acknowledgment make Registered Post the evidence route — without the speed promise of Speed Post.",
    examTip: "Proof of delivery without urgency → Registered Post; with urgency → Speed Post.",
  },
  {
    kind: "service",
    persona: "Meena",
    customerLine: "I need to send ₹2,000 to my mother today — she has no bank branch nearby.",
    prompt: "Pick the right service for Meena.",
    options: ["iMO", "eMO (electronic Money Order)", "Letter with cash enclosed", "IPO"],
    answerIndex: 1,
    explain:
      "eMO carries up to ₹5,000 per order to the doorstep or paid office — commission ₹1 per ₹20 or part thereof. iMO starts at ₹1,000 and works through the instant-transfer window.",
    examTip: "eMO ceiling ₹5,000; iMO window ₹1,000–₹50,000 at ₹100/₹110 flat.",
  },
  {
    kind: "service",
    persona: "Ganesh",
    customerLine: "Just a personal letter, 15 g, nothing special.",
    prompt: "Pick the right service for Ganesh.",
    options: ["Speed Post", "Letter (inland)", "Registered Post", "Letter Card"],
    answerIndex: 1,
    explain:
      "A plain 15 g letter is ordinary inland mail — ₹5 up to 20 g, then ₹5 per further 20 g. No tracking, no proof of delivery.",
    examTip: "Ordinary inland letter: ₹5 for the first 20 g — the most quoted rate in the syllabus.",
  },
];

/* ============================================================================
 * TARIFF QUOTE — computed live from the verified booking engine.
 * ==========================================================================*/

interface TariffTemplate {
  marker: string; // stable substring for tests, e.g. "60 g"
  persona: string;
  customerLine: string;
  prompt: string;
  compute: () => { amount: number; methodNote: string };
  distractors: number[];
  answerSlot: 0 | 1 | 2 | 3;
  extraNote?: string;
  examTip: string;
}

const TARIFF_TEMPLATES: TariffTemplate[] = [
  {
    marker: "15 g letter",
    persona: "Priya",
    customerLine: "Just this 15 g letter to my brother, please.",
    prompt: "Quote the counter postage for Priya's 15 g letter.",
    compute: () => {
      const q = quoteBooking({ service: "letter", weightGrams: 15 })!;
      return { amount: q.baseAmount, methodNote: q.methodNote };
    },
    distractors: [10, 2.5, 15],
    answerSlot: 2,
    examTip: "First 20 g of a letter = ₹5 flat.",
  },
  {
    marker: "60 g letter",
    persona: "Suresh",
    customerLine: "A 60 g letter going to Nashik — how much postage?",
    prompt: "Quote the postage for Suresh's 60 g letter.",
    compute: () => {
      const q = quoteBooking({ service: "letter", weightGrams: 60 })!;
      return { amount: q.baseAmount, methodNote: q.methodNote };
    },
    distractors: [10, 20, 5],
    answerSlot: 1,
    examTip: "60 g = 3 × 20 g steps. Weight-step arithmetic is a guaranteed exam question.",
  },
  {
    marker: "letter card",
    persona: "Anita",
    customerLine: "One letter card, please.",
    prompt: "Quote the price of one letter card for Anita.",
    compute: () => {
      const q = quoteBooking({ service: "letter-card", weightGrams: 5 })!;
      return { amount: q.baseAmount, methodNote: q.methodNote };
    },
    distractors: [5, 0.5, 4],
    answerSlot: 3,
    examTip: "Letter Card ₹2.50 and Post Card 50 paise — learn them as a pair.",
  },
  {
    marker: "post card",
    persona: "Kavita",
    customerLine: "A single post card, please.",
    prompt: "Quote the price of one post card for Kavita.",
    compute: () => {
      const q = quoteBooking({ service: "postcard", weightGrams: 5 })!;
      return { amount: q.baseAmount, methodNote: q.methodNote };
    },
    distractors: [2.5, 1, 5],
    answerSlot: 0,
    examTip: "Post Card is 50 paise — the cheapest article at the counter.",
  },
  {
    marker: "120 g",
    persona: "Arjun",
    customerLine: "This book packet weighs 120 g — already opened for your inspection.",
    prompt: "Quote the Book Post rate for Arjun's 120 g packet.",
    compute: () => {
      const q = quoteBooking({ service: "book-post", weightGrams: 120 })!;
      return { amount: q.baseAmount, methodNote: q.methodNote };
    },
    distractors: [7, 13, 4],
    answerSlot: 2,
    examTip: "Book Post: ₹4 first 50 g, then ₹3 per 50 g or fraction — 120 g = 3 steps.",
  },
  {
    marker: "350 g",
    persona: "Deepa",
    customerLine: "Study notes, 350 g, under the Gyan Post concessional rate.",
    prompt: "Quote the Gyan Post rate for Deepa's 350 g material.",
    compute: () => {
      const q = quoteBooking({ service: "gyan-post", weightGrams: 350 })!;
      return { amount: q.baseAmount, methodNote: q.methodNote };
    },
    distractors: [20, 15, 30],
    answerSlot: 1,
    examTip: "Gyan Post slabs: ₹20 up to 300 g, ₹25 for 301–500 g.",
  },
  {
    marker: "800 g",
    persona: "Mohan",
    customerLine: "This 800 g parcel goes to Pune — same state.",
    prompt: "Quote the pre-GST counter tariff for Mohan's 800 g parcel (within state).",
    compute: () => {
      const q = quoteBooking({ service: "parcel", weightGrams: 800, band: "within-state" })!;
      return { amount: q.baseAmount, methodNote: q.methodNote };
    },
    distractors: [65, 106, 48],
    answerSlot: 2,
    extraNote: "GST is charged extra on the parcel family — the quote above is the pre-GST counter tariff.",
    examTip: "Retail parcel 501–1000 g, within state = ₹91. Slab lookups are asked directly.",
  },
  {
    marker: "6 kg",
    persona: "Rekha",
    customerLine: "A 6 kg parcel to Guwahati — other state.",
    prompt: "Quote the pre-GST counter tariff for Rekha's 6 kg parcel (other states).",
    compute: () => {
      const q = quoteBooking({ service: "parcel", weightGrams: 6000, band: "other-states" })!;
      return { amount: q.baseAmount, methodNote: q.methodNote };
    },
    distractors: [515, 695, 420],
    answerSlot: 3,
    extraNote: "Beyond the 5 kg slab, each extra kg is charged on top — GST extra.",
    examTip: "5 kg slab ₹515 (other states) + 1 × ₹90 per extra kg = ₹605.",
  },
  {
    marker: "40 g",
    persona: "Nikhil",
    customerLine: "These 40 g documents, within the city, by Speed Post please.",
    prompt: "Quote the opening base tariff (pre-GST) for Nikhil's 40 g local Speed Post document.",
    compute: () => {
      const q = quoteBooking({ service: "speed-document", weightGrams: 40, localDelivery: true })!;
      return { amount: q.baseAmount, methodNote: q.methodNote };
    },
    distractors: [47, 35, 29],
    answerSlot: 0,
    extraNote: "Across the country the same 40 g would open at ₹47 — GST is applicable over these rates.",
    examTip: "Speed Post document up to 50 g: ₹19 local, ₹47 across the country.",
  },
  {
    marker: "2,000",
    persona: "Jyoti",
    customerLine: "Sending ₹2,000 by eMO to my son — what commission do I pay?",
    prompt: "Quote the eMO commission for Jyoti's ₹2,000 order.",
    compute: () => {
      const q = quoteEMO(2000);
      return { amount: q.commission, methodNote: q.methodNote };
    },
    distractors: [50, 200, 10],
    answerSlot: 1,
    examTip: "eMO commission: ₹1 per ₹20 or part — ₹2,000 = 100 units = ₹100.",
  },
  {
    marker: "Proof of Delivery",
    persona: "Imran",
    customerLine: "And add Proof of Delivery on my Speed Post parcel — what is the POD fee?",
    prompt: "Quote the Speed Post Proof of Delivery fee for Imran.",
    compute: () => ({
      amount: SPEED_POD_FEE,
      methodNote: `Proof of Delivery — ₹${SPEED_POD_FEE}, charged in addition to Speed Post charges.`,
    }),
    distractors: [18, 25, 5],
    answerSlot: 2,
    examTip: "POD = ₹10 over Speed Post charges. Value-added services are charged separately.",
  },
];

export function tariffQuestions(): CounterQuestion[] {
  return TARIFF_TEMPLATES.map((t) => {
    const { amount, methodNote } = t.compute();
    const options: string[] = ["", "", "", ""];
    options[t.answerSlot] = fmt(amount);
    let d = 0;
    for (let i = 0; i < 4; i++) {
      if (i === t.answerSlot) continue;
      options[i] = fmt(t.distractors[d++]);
    }
    return {
      kind: "tariff" as const,
      persona: t.persona,
      customerLine: t.customerLine,
      prompt: t.prompt,
      options,
      answerIndex: t.answerSlot,
      explain: t.extraNote ? `${methodNote} ${t.extraNote}` : methodNote,
      examTip: t.examTip,
    };
  });
}

/* ============================================================================
 * COUNTER KNOWLEDGE — procedure and limit questions.
 * ==========================================================================*/

export const knowledgeQuestions: CounterQuestion[] = [
  {
    kind: "knowledge",
    persona: "Pooja",
    customerLine: "How heavy can my book packet be?",
    prompt: "What is the Book Post weight ceiling?",
    options: ["2 kg", "5 kg", "500 g", "35 kg"],
    answerIndex: 1,
    explain:
      "Book packets are accepted up to 5 kg, and the packet must be open for inspection at booking. Beyond printed matter limits, the article moves to Parcel.",
    examTip: "Book Post 5 kg + open packet — two marks hiding in one fact.",
  },
  {
    kind: "knowledge",
    persona: "Vasant",
    customerLine: "What is the heaviest article you will still send as a letter?",
    prompt: "What is the Letter weight ceiling?",
    options: ["500 g", "2 kg", "5 kg", "35 kg"],
    answerIndex: 1,
    explain:
      "Up to 2 kg the article remains a letter; beyond that it must be booked as a parcel.",
    examTip: "Letter ceiling = 2 kg. Cross it and the article becomes a parcel.",
  },
  {
    kind: "knowledge",
    persona: "Neha",
    customerLine: "Speed Post documents — is there a weight cap?",
    prompt: "What is the Speed Post document weight cap?",
    options: ["50 g", "500 g", "2 kg", "35 kg"],
    answerIndex: 1,
    explain:
      "Speed Post documents are accepted up to 500 g. Heavier articles travel in the Speed Post parcel family, up to 35 kg.",
    examTip: "Speed document 500 g; Speed parcel 35 kg — pair them in memory.",
  },
  {
    kind: "knowledge",
    persona: "Rafiq",
    customerLine: "What is the maximum amount I can put in one eMO?",
    prompt: "What is the single eMO ceiling?",
    options: ["₹1,000", "₹5,000", "₹50,000", "₹1,00,000"],
    answerIndex: 1,
    explain:
      "A single eMO is capped at ₹5,000. Larger amounts are split across eMOs or sent by iMO, whose window is ₹1,000–₹50,000 at a flat fee.",
    examTip: "eMO ₹5,000 vs iMO ₹1,000–₹50,000 — exams love this contrast.",
  },
  {
    kind: "knowledge",
    persona: "Harish",
    customerLine: "What is the largest parcel you will accept at this counter?",
    prompt: "What is the parcel weight cap (gross or volumetric)?",
    options: ["20 kg", "30 kg", "35 kg", "50 kg"],
    answerIndex: 2,
    explain:
      "Parcels are accepted up to 35 kg — and chargeable weight is the higher of gross and volumetric weight, so a light but bulky box can still hit the cap.",
    examTip: "35 kg cap + higher-of rule — both points are examinable together.",
  },
  {
    kind: "knowledge",
    persona: "Tanvi",
    customerLine: "How will you charge my big-but-light box?",
    prompt: `Which divisor converts the box dimensions into chargeable weight?`,
    options: ["1000", "3000", "6000", "9000"],
    answerIndex: 2,
    explain: `Length × Breadth × Height in cm ÷ ${VOLUMETRIC_DIVISOR} = volumetric weight in kg. Billable weight is the higher of gross and volumetric.`,
    examTip: "Volumetric divisor 6000 cm³ per kg — India Post standard.",
  },
  {
    kind: "knowledge",
    persona: "Bela",
    customerLine: "Letter postage rises with weight — how often does it step?",
    prompt: "Letter postage steps every how many grams?",
    options: ["10 g", "20 g", "50 g", "100 g"],
    answerIndex: 1,
    explain:
      "₹5 for the first 20 g, and ₹5 for every additional 20 g or fraction thereof.",
    examTip: "Letter steps at 20 g; Book Post steps at 50 g — do not swap them.",
  },
  {
    kind: "knowledge",
    persona: "Sameer",
    customerLine: "I want an instant transfer of ₹20,000 — what is the iMO range?",
    prompt: "What is the iMO amount window?",
    options: ["₹500–₹5,000", "₹1,000–₹50,000", "₹5,000–₹1,00,000", "₹10,000–₹5,00,000"],
    answerIndex: 1,
    explain:
      "iMO works from ₹1,000 to ₹50,000 at a flat fee (₹100 / ₹110 depending on the payout route) — instant, ID-based transfer.",
    examTip: "iMO = instant window ₹1,000–₹50,000, flat fee.",
  },
  {
    kind: "knowledge",
    persona: "Shalini",
    customerLine: "You people also give insurance now? So IPPB is which kind of bank exactly?",
    prompt: "What kind of bank is India Post Payments Bank (IPPB)?",
    options: ["Payments bank", "Commercial bank", "Cooperative bank", "Non-banking finance company"],
    answerIndex: 0,
    explain:
      "IPPB is a 100% Government of India owned payments bank, launched in September 2018. It accepts savings deposits but cannot lend or issue credit cards — which is exactly why its insurance role is distribution, not underwriting.",
    examTip: "Payments banks: deposits yes, loans never. IPPB est. 2018, fully GOI-owned.",
  },
  {
    kind: "knowledge",
    persona: "Dinesh",
    customerLine: "Then whose name comes on the health policy — IPPB's or someone else's?",
    prompt: "IPPB distributes insurance in which capacity?",
    options: ["Direct underwriter", "IRDAI-registered corporate agent", "Insurance broker", "Reinsurance company"],
    answerIndex: 1,
    explain:
      "IPPB holds an IRDAI corporate-agent licence — its counters and app connect customers to partner insurers (Bajaj Allianz, Niva Bupa, Tata AIG and others) who issue the actual policies and settle claims.",
    examTip: "Corporate agent = licensed distributor; the partner insurer issues the policy.",
  },
  {
    kind: "knowledge",
    persona: "Asha",
    customerLine: "The super top-up health plan is so cheap — what is the catch?",
    prompt: "When does a super top-up health plan start paying?",
    options: [
      "From the very first rupee of every bill",
      "Only after the deductible threshold is crossed in a policy year",
      "Only for accident-related treatment",
      "From the second year of the policy",
    ],
    answerIndex: 1,
    explain:
      "A super top-up wakes up only after the deductible is crossed — e.g. ₹15 lakh of cover above a ₹5 lakh threshold means the first ₹5 lakh comes from your base plan or pocket. That is why each rupee of booster cover costs less.",
    examTip: "Super top-up = cover after deductible; pair it with a smaller base plan.",
  },
  {
    kind: "knowledge",
    persona: "Mangesh",
    customerLine: "My brother says ₹436 a year gives life cover through the post office — true?",
    prompt: "What does PMJJBY provide for its yearly premium?",
    options: ["₹1 lakh health cover", "₹2 lakh life cover", "₹5 lakh accident cover", "₹10 lakh disability cover"],
    answerIndex: 1,
    explain:
      "PMJJBY — ₹436 a year for a ₹2 lakh life cover (entry age 18–50). Its sibling PMSBY costs ₹20 a year for ₹2 lakh accident cover (₹1 lakh for partial disability). Both are enrolled through the IPPB network.",
    examTip: "PMJJBY ₹436 → ₹2 L life; PMSBY ₹20 → ₹2 L accident. Learn them as a pair.",
  },
  {
    kind: "knowledge",
    persona: "Naseem",
    customerLine: "Can I just put two thousand rupees inside this envelope and post it to my sister?",
    prompt: "Can cash be sent inside a letter or parcel?",
    options: [
      "Yes, if the envelope is sealed well",
      "Yes, up to ₹500 only",
      "No — money must travel by Money Order",
      "Yes, if registered instead of ordinary",
    ],
    answerIndex: 2,
    explain:
      "Cash inside letters or parcels is prohibited — even registered or insured does not make it legal. Money travels by the financial route: eMO up to ₹5,000 per order, iMO ₹1,000–₹50,000 instant.",
    examTip: "Money in mail = prohibited. The route is always Money Order family. Classic exam MCQ.",
  },
  {
    kind: "knowledge",
    persona: "Roopa",
    customerLine: "I want to post my daughter's gold bangles for her wedding. How do I send them safely?",
    prompt: "How may gold jewellery be sent by post?",
    options: [
      "Ordinary parcel with good packing",
      "Insured parcel with declared value",
      "Registered letter with ack",
      "Speed Post document cover",
    ],
    answerIndex: 1,
    explain:
      "Valuables like jewellery travel only as insured parcels with the value declared at booking — never inside an ordinary letter or uninsured packet. The insurance premium is small against the value protected.",
    examTip: "Valuables = insured + declared. Ordinary mail never carries jewellery.",
  },
  {
    kind: "knowledge",
    persona: "Vijay",
    customerLine: "These homemade sweets for the festival — can they go by post to Nagpur?",
    prompt: "How are perishable food articles handled?",
    options: [
      "Prohibited outright in all mail",
      "Sender's risk with proper packing and a fast service",
      "Only by insured parcel",
      "Only within the same city",
    ],
    answerIndex: 1,
    explain:
      "Perishables are accepted at the sender's risk — sturdy sealed packing, and a fast service like Speed Post so transit stays short. Pickles and liquids need leak-proof containers marked as liquid.",
    examTip: "Perishables: sender's risk + quick service. Liquids: sealed, marked, parcel only.",
  },
  {
    kind: "knowledge",
    persona: "Anita",
    customerLine: "It is urgent — this must reach Mumbai tomorrow. Can you promise that?",
    prompt: "What does the 24 Speed Post service guarantee?",
    options: [
      "Next-day (D+1) delivery between the six metro cities",
      "Delivery within 6 hours anywhere in India",
      "Same-day delivery within the same city only",
      "Delivery within 48 hours to foreign countries",
    ],
    answerIndex: 0,
    explain:
      "24 Speed Post, launched 17 March 2026, guarantees next-day (D+1) delivery between the six metros — New Delhi, Mumbai, Bengaluru, Chennai, Kolkata and Hyderabad — when booked before the 4 PM cut-off at identified offices. 48 Speed Post guarantees two days (D+2) on the same corridors.",
    examTip: "24 Speed Post = D+1 metro-to-metro; 48 Speed Post = D+2. Cut-off 4 PM.",
  },
  {
    kind: "knowledge",
    persona: "Manoj",
    customerLine: "And if your guaranteed delivery misses the next day — then what?",
    prompt: "What compensation applies if a 24 Speed Post D+1 delivery is missed?",
    options: [
      "Nothing — the norms are only indicative",
      "Full postage refund, claimed online within 7 days",
      "Double the postage as penalty",
      "A ₹100 voucher at the counter",
    ],
    answerIndex: 1,
    explain:
      "The premium tiers carry a money-back promise: if the guaranteed D+1 delivery is not met, the full postage is refunded — a claim filed online within 7 days. It is the first hard refund promise on a domestic India Post product, and the premium clocks even run on Sundays in the six metros.",
    examTip: "Miss the D+1 clock → full postage refund, online claim within 7 days.",
  },
  {
    kind: "knowledge",
    persona: "Farhan",
    customerLine: "I am posting this small gift abroad — which customs form goes on it?",
    prompt: "Which customs declaration applies to a postal item valued under SDR 300?",
    options: ["CN22", "CN23", "CN38", "No form needed for gifts"],
    answerIndex: 0,
    explain:
      "International mail carries a customs declaration on the outside of the item: CN22 for value below SDR 300, and CN23 above that line or when the destination wants detail. True contents and true value are what move it through both borders — mis-declaration risks seizure.",
    examTip: "CN22 under 300 SDR; CN23 above. Two form numbers, one line.",
  },
  {
    kind: "knowledge",
    persona: "Kavita",
    customerLine: "I sell online and want to export my products by post — what paperwork at the foreign post office?",
    prompt: "Commercial exports by post require which filing at the FPO?",
    options: [
      "Nothing — same as a personal gift",
      "Postal Bill of Export with invoice, packing list, IEC and GSTN",
      "Only a CN23 form",
      "A passport copy of the sender",
    ],
    answerIndex: 1,
    explain:
      "Personal gifts abroad are personal exports — no bill needed. But commercial and e-commerce exports must file a Postal Bill of Export (PBE) at the Foreign Post Office with invoice, packing list, IEC certificate, GSTN and remittance proof. Small exporters get hand-holding at Dak Ghar Niryat Kendras.",
    examTip: "Gift = no bill. Business = PBE + IEC + GSTN at the FPO.",
  },
];

/* ============================================================================
 * SESSION + GRADE LADDER
 * ==========================================================================*/

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** One counter session: 2 service + 2 tariff + 1 knowledge, shuffled. */
export function buildSession(): CounterQuestion[] {
  const services = shuffle(serviceQuestions).slice(0, 2);
  const tariffs = shuffle(tariffQuestions()).slice(0, 2);
  const knowledge = shuffle(knowledgeQuestions).slice(0, 1);
  return shuffle([...services, ...tariffs, ...knowledge]);
}

export interface CounterGrade {
  title: string;
  note: string;
  gradient: string;
}

/** Career ladder mapped to session accuracy — the exam ladder itself. */
export const GRADE_LADDER: CounterGrade[] = [
  { title: "Trainee", note: "Revisit the Send Checker and Booking Rates — then serve the queue again.", gradient: "from-zinc-400 to-zinc-500" },
  { title: "Postman / Mail Guard", note: "Delivery-level command of everyday articles.", gradient: "from-emerald-500 to-teal-600" },
  { title: "Postal Assistant (PA/SA)", note: "Solid counter work — services, slabs and steps are clicking.", gradient: "from-sky-500 to-blue-600" },
  { title: "Inspector (IP)", note: "Sharp quoting — near-flawless service and tariff judgement.", gradient: "from-violet-500 to-purple-600" },
  { title: "Counter Master (ASP)", note: "Flawless session — counter command at supervisory level.", gradient: "from-amber-500 to-orange-600" },
];

export function gradeFor(correct: number, total: number): CounterGrade | null {
  if (total <= 0) return null;
  const acc = correct / total;
  if (acc >= 1) return GRADE_LADDER[4];
  if (acc >= 0.8) return GRADE_LADDER[3];
  if (acc >= 0.6) return GRADE_LADDER[2];
  if (acc >= 0.4) return GRADE_LADDER[1];
  return GRADE_LADDER[0];
}
