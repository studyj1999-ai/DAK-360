/**
 * DAK 360 — Chapter 10 — Money Order Service
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium v2 chapter, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here (see ./PLAYBOOK.md):
 *   1. Ordered by the Guide's own clause order (216-242, with Clause 47's
 *      payment rules at their natural place): the types of money orders,
 *      the booking procedure, payment, then stoppage, redirection and the
 *      void order, closing with the Indian Postal Order and the records.
 *   2. Study-pack extracts and Manual Vault entries are woven in as quote
 *      blocks at their exact places; the fact tables, case studies and
 *      exam traps live inside the concepts they belong to — nothing
 *      homeless, nothing repeated.
 *   3. The dead service (the telegraphic money order, 2013) is taught as
 *      history exactly as the exam asks it; today's family — ordinary,
 *      eMO, IPO, IPPB — is the living story.
 *
 * Facts policy: every figure below is printed in PO Guide Part I, the
 * chapter's study pack or its enrichment. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "The money order is the Department's cash-remittance service: money paid in at one office is paid out, in cash, at the payee's door anywhere in India. This chapter covers the money order rules of the PO Guide Part I — the family of services from the ordinary order to the eMO, the Indian Postal Order and IPPB doorstep remittance — together with the booking and payment procedure and the rules on stoppage, redirection and void orders.",
  why: "The service began in 1880 and for a century was the only way to send money to a village; the syllabus carries it because the exam still asks its forms, limits and timelines — and because doorstep cash delivery remains a live service.",
  example: "Suresh, a migrant worker in Surat, books Rs 5,000 to his mother near Varanasi on Form MO-1, adding the free twenty-word message the Indian money order allows. He pays the amount plus the commission and receives the MO-2 receipt; the order travels electronically, and the next day the village postman counts out Rs 5,000 at his mother's door, taking her signature — or a thumb impression with a witness — on the acknowledgement that travels back to Suresh as proof.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the types of money orders (the Guide's opening division)
  // ==========================================================================
  {
    heading: "Types of money orders",
    source: "Syllabus topic · PO Guide Part I, Section V, Clauses 216-242",
    blocks: [
      {
        kind: "para",
        text: "One idea — cash carried to the doorstep — has been carried by five technologies across a century and a half: paper, wire, computer, printed order and biometrics. The money order family of today is the ordinary order, the electronic money order, the Indian Postal Order and IPPB remittance; the telegraphic money order is history.",
      },
      {
        kind: "quote",
        label: "Clauses 216-242 — The money order family",
        text: "Money orders are of several kinds: the ordinary money order transmitted through the mail; the electronic money order (eMO) transmitted electronically, typically paid within a day or two; the telegraphic money order (discontinued with the closure of the telegraph service in 2013); the Indian Postal Order of fixed denominations; and remittance through India Post Payments Bank.",
        decode: "In the exam, know which of the family is alive — ordinary, eMO, IPO, IPPB — and which is history: the TMO, dead with the telegraph in 2013, its modern replacement the eMO.",
        source: "PO Guide Part I, Section V — Clauses 216-242",
      },
      {
        kind: "table",
        title: "Money order variants",
        columns: ["Variant", "How it travels", "Status"],
        rows: [
          ["Ordinary money order", "Coupon travels by mail to the destination office", "Classic service"],
          ["Electronic money order (eMO)", "Transmitted electronically (CBS), typically paid in 1-2 days", "Current standard"],
          ["Telegraphic money order (TMO)", "Transmitted by telegraph", "Discontinued with the telegraph closure in 2013"],
          ["Indian Postal Order (IPO)", "Pre-printed order of fixed denomination", "Sold and encashed at post offices; used for fees"],
          ["IPPB money order", "IPPB savings account to doorstep cash via the postman's biometric device", "Modern avatar (IPPB launched 2018)"],
        ],
        source: "PO Guide Part I, Section V — Clauses 216-242",
      },
      { kind: "diagram", diagramId: "ch10-mo-milestones" },
      {
        kind: "concept",
        title: "The living and the dead",
        lead: "Alive — ordinary, eMO, IPO, IPPB; dead — the TMO",
        body: [
          "The telegraphic money order was the same-day service of the telegraph era, discontinued when the telegraph service closed in 2013; the electronic money order is its modern replacement, transmitted over the CBS network and typically paid within a day or two.",
          "The examiner's lens is simple: which services are current, which is discontinued, and what replaced it.",
        ],
        points: [
          "TMO — discontinued in 2013 with the telegraph",
          "Its replacement — the eMO over CBS",
          "Alive today — ordinary, eMO, IPO, IPPB remittance",
        ],
        source: "PO Guide Part I, Section V + India Post website",
        origin: "current",
      },
      {
        kind: "concept",
        title: "eMO and iMO — the two electronic ceilings",
        lead: "eMO up to Rs 5,000; iMO from Rs 1,000 to Rs 50,000, payable within minutes",
        body: [
          "Electronic transmission did not abolish the money order; it split it into two services with two different ceilings. The ordinary electronic money order — eMO — is booked across the counter for any amount up to Rs 5,000, and is paid at the destination office or at the payee's door.",
          "The instant money order — iMO — sits at the other end of the scale: booked for any sum from Rs 1,000 up to Rs 50,000, it moves through the instant system and is payable at the iMO counter almost at once, against the payee's identity.",
        ],
        points: [
          "eMO — up to Rs 5,000 an order",
          "iMO — Rs 1,000 to Rs 50,000",
          "iMO — payable within minutes at the iMO counter, against identity",
        ],
        source: "India Post website — eMO and iMO",
        origin: "website",
      },
      {
        kind: "concept",
        title: "IPPB — the postman with a biometric device",
        lead: "The same delivery model on an electronic backbone",
        body: [
          "India Post Payments Bank, launched in 2018, turns the postman into a doorstep banker. A customer can walk into an IPPB counter — or use the IPPB mobile app — and remit money for doorstep delivery in cash; the postman carries a biometric device, and the beneficiary authenticates with Aadhaar or a fingerprint and receives the money at the door.",
          "It is the modern evolution of the money order: the same delivery model the service has used since 1880, on a biometric backbone.",
        ],
        points: [
          "IPPB — launched 2018",
          "Doorstep cash — via the postman's biometric device",
          "Authentication — Aadhaar or fingerprint",
        ],
        source: "India Post Payments Bank — doorstep banking services",
        origin: "website",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the booking procedure
  // ==========================================================================
  {
    heading: "Procedure for booking a money order",
    source: "Syllabus topic · PO Guide Part I, Section V, Clauses 216-218",
    blocks: [
      {
        kind: "para",
        text: "A money order is paperwork before it is cash. The form the sender fills at the booking office becomes the coupon the paying office pays against, and the acknowledgement that comes back signed is the sender's final proof. The whole remittance hangs on three slips of paper.",
      },
      {
        kind: "quote",
        label: "Clause 218 — The money order form",
        text: "The sender of a money order shall fill in the prescribed form, stating the amount to be remitted in words and figures, the name and address of the payee, and his own name and address, and may add for transmission to the payee a message of not more than twenty words, which is conveyed free of charge.",
        decode: "Form MO-1 carries four entries — the amount in words and figures, the payee, the sender, and the free message. The twenty words are the Indian money order's signature feature, printed on the coupon that travels with the cash.",
        source: "PO Guide Part I, Section V — Clause 218",
      },
      {
        kind: "concept",
        title: "The three parts of the form",
        lead: "The sender's half, the coupon, and the acknowledgement",
        body: [
          "A money order form has three detachable lives. The sender fills in his half — the payee's name and address, the amount in words and figures, his own name and address, and the free message — and receives the booking receipt (Form MO-2) as his proof.",
          "The coupon is the payee's half: the authority on which the paying office and the postman pay out the cash, carrying the amount, the payee's particulars and the message. The acknowledgement is the payee's signed receipt, which journeys back to the sender as proof that the money reached the right hands.",
        ],
        points: [
          "Sender's half — Form MO-1, answered with the MO-2 receipt",
          "Coupon — the authority to pay, carried to the payee",
          "Acknowledgement — the payee's signed receipt, returned to the sender",
        ],
        source: "PO Guide Part I, Section V",
        origin: "book",
      },
      {
        kind: "definition",
        term: "The free message",
        text: "Up to twenty words the sender may add to a money order, conveyed to the payee free of charge and printed on the coupon — a feature unique to the Indian money order.",
        source: "PO Guide Part I, Section V — Clause 218",
      },
      {
        kind: "concept",
        title: "Commission — the price of the remittance",
        lead: "Charged in slabs on the amount, prepaid at the counter",
        body: [
          "The commission is charged in slabs on the amount remitted and is prepaid at the counter along with the amount — never collected afterwards. For ordinary orders the working figure is 5 per cent of the amount, subject to a prescribed minimum and a maximum; the instant service carries its own, higher slab.",
          "The commission is also the one part of the transaction that never comes back: on a void order the amount is refunded, the commission is not.",
        ],
        points: [
          "Charged in slabs on the amount remitted",
          "Currently 5%, subject to prescribed minimum and maximum",
          "Prepaid with the amount — never collected later",
          "iMO — its own, higher slab",
        ],
        source: "PO Guide Part I, Section V",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Where a money order can be booked",
        lead: "Any office authorized to transact money order business",
        body: [
          "Money orders are booked at any post office authorized to transact money order business — all Head Offices and most Sub-Offices do. Branch Offices generally do not, but their public is not stranded: a Branch Office can book through its parent office.",
          "On payment of the amount with the commission, the sender receives the receipt — Form MO-2 — bearing the money order number, the paper required for any enquiry or stop-payment request later.",
        ],
        points: [
          "All Head Offices and most Sub-Offices book money orders",
          "Branch Offices — through the parent office",
          "Receipt — Form MO-2, bearing the unique MO number",
        ],
        source: "PO Guide Part I, Section V — Clause 216",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch10-emo-journey" },
    ],
  },

  // ==========================================================================
  // SECTION 3 — payment, and Clause 47's rules at the door
  // ==========================================================================
  {
    heading: "Payment of a money order",
    source: "PO Guide Part I, Section I — Clause 47 · Section V — Clause 222",
    blocks: [
      {
        kind: "para",
        text: "The postman who carries a money order is a walking cashier with a ledger, and the rules of payment are built around one fear — paying the wrong person. The payee is identified, the cash is paid at the door, and two slips come back signed: the money order and its acknowledgement.",
      },
      {
        kind: "quote",
        label: "Clause 47 — Payment of money orders (as printed in the Guide)",
        text: "(1) The payment of a money order will ordinarily be made at the address of the payee on his signing the money order and acknowledgement and returning them to the postman. The coupon should be retained by the payee. (2) If the money order is payable to a person who is not permanently residing within the jurisdiction of the office of payment or personally not known to the postmaster or any of his subordinates, the money order will be paid only on satisfactory proof of the identity of the claimant with the person named in the money order. (3) Special arrangements are available at important post offices for the payment of money orders by cheque or postal pay order or by book adjustment in the case of firms, business houses, Government offices, etc., which receive a large number of Money orders or where the amount of money orders payable to a single person exceeds Rs. 100. NOTE: A payee cannot have payment of money orders both by cheque and by postal pay order. (4) A money order exceeding Rs. 500 is not normally paid by the Village Postman and the payment of such money order will be made at the window of the post office for which intimation will be sent through the Village Postman. NOTE: In certain cases money orders up to Rupees 2000 are paid by the village Postman.",
        decode: "The ordinary course first: cash at the door, against the payee signing and returning the money order and the acknowledgement — the coupon stays with him. Then three variations: an unknown payee must prove identity; big or frequent payees — firms, Government offices, or a single person entitled to more than Rs. 100 — can be paid by cheque, postal pay order or book adjustment, but never by both cheque and pay order together; and an order above Rs. 500 is normally paid at the window, not by the village postman, though in certain cases orders up to Rs. 2,000 are paid by him.",
        source: "PO Guide Part I, Section I — Clause 47",
      },
      {
        kind: "concept",
        title: "The ordinary course — cash at the door",
        lead: "Sign, return the two slips, keep the coupon",
        body: [
          "Payment is ordinarily made at the payee's address: he signs the money order and the acknowledgement and returns them to the postman, and the cash is his. The coupon itself stays with the payee.",
          "If the payee is absent, the postman leaves an intimation and the amount is held at the office for 7 days; if it is still unclaimed, the money order is returned unpaid. The sender's remedies then are the stop-payment and redirection rules of the next section.",
        ],
        points: [
          "Paid at the payee's address, against signature",
          "The payee signs and returns the money order and the acknowledgement",
          "The coupon is retained by the payee",
          "Absent payee — intimation, 7 days' hold, then returned unpaid",
        ],
        source: "PO Guide Part I — Clauses 47 & 222",
        origin: "book",
      },
      {
        kind: "quote",
        label: "Clause 222 — Identification of the payee",
        text: "Payment of a money order is made only on proper identification of the payee. The payee signs the acknowledgement; where the payee cannot sign, a thumb impression is taken and attested by a witness, whose signature is also obtained on the acknowledgement.",
        decode: "The postman must satisfy himself about identity BEFORE the cash leaves his bag — signature, identity proof, or a thumb impression with a witness. Once paid, the transaction cannot be reversed.",
        source: "PO Guide Part I, Section V — Clause 222",
      },
      {
        kind: "concept",
        title: "The walking cashier's three proofs",
        lead: "Signature, identity proof, or thumb impression with a witness",
        body: [
          "Where the payee is not permanently residing within the jurisdiction of the paying office, or is not personally known to the postmaster or his subordinates, payment is made only on satisfactory proof of the claimant's identity with the person named in the order.",
          "An illiterate payee gives a thumb impression, attested by a witness whose signature is also taken on the acknowledgement — the witness protects both the payee and the Department against fraudulent claims.",
        ],
        points: [
          "Known payee — signature on the money order and acknowledgement",
          "Unknown payee — satisfactory proof of identity",
          "Illiterate payee — thumb impression, attested by a witness",
        ],
        source: "PO Guide Part I, Section V — Clause 222",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The two Notes of Clause 47 the examiner lifts verbatim",
        text: "Note one: an order exceeding Rs. 500 is NOT normally paid by the Village Postman — it is paid at the window, the intimation going through the Village Postman; in certain cases, orders up to Rs. 2,000 are paid by him. Note two: a payee cannot have payment BOTH by cheque and by postal pay order. Both notes are printed exactly so, and both are repeatedly examined exactly so.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — stoppage, redirection and the void order
  // ==========================================================================
  {
    heading: "Stoppage of payment, redirection and void money orders",
    source: "Syllabus topic · PO Guide Part I, Section V, Clauses 228-230",
    blocks: [
      {
        kind: "para",
        text: "Between booking and payment the order lives in a race: the sender may try to stop it, the payee may redirect it, and if neither happens and six months pass, the order dies. Three rules govern that race.",
      },
      {
        kind: "quote",
        label: "Clause 228 — Stoppage of payment",
        text: "The sender may stop payment of a money order by written request to the booking office at any time before payment is made, on payment of the prescribed fee; once the amount has been paid, the transaction cannot be reversed.",
        decode: "Stop-payment is a race between your letter and the postman's knock. If the cash has already left his bag, no order from any office can call it back.",
        source: "PO Guide Part I, Section V — Clause 228",
      },
      {
        kind: "concept",
        title: "Stop payment — a race against the knock",
        lead: "Written request, before payment, with the prescribed fee",
        body: [
          "The sender stops payment by written request to the booking office, at any time before the money is paid, on payment of a small prescribed fee. The booking office flashes the instruction down the line, and the destination office confirms that the order is still unpaid.",
          "The moment of payment is the moment of no return — a paid money order cannot be reversed, which is why a stop-payment request is always urgent.",
        ],
        points: [
          "Written request — to the booking office",
          "Only before payment is made",
          "Prescribed fee payable",
          "Once paid — irreversible",
        ],
        source: "PO Guide Part I, Section V — Clause 228",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Redirection — the payee pulls the order to a new address",
        lead: "The request must be the payee's, in writing, with the fee",
        body: [
          "An unpaid money order may be redirected to a new address on the written request of the payee, on payment of a prescribed fee. The request must be the payee's own — not the sender's — because it is the payee's money that is waiting.",
          "It is the counterpart of stoppage: the sender can stop the order, but only the payee can move it.",
        ],
        points: [
          "Unpaid orders only",
          "The payee's written request — never the sender's",
          "Prescribed fee payable",
        ],
        source: "PO Guide Part I — Money Order",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The void money order",
        lead: "Six months unpaid, and the order dies — the amount returns, the commission does not",
        body: [
          "A money order which remains unpaid for six months from the date of booking becomes void. The amount is refunded to the sender on application — but the commission is not refunded; it stays with the Department as the price of the attempt.",
          "The two clocks must never be confused: 7 days is the retention at the destination office before the order is returned unpaid; 6 months is the life of the order itself.",
        ],
        points: [
          "Unpaid for 6 months from booking — void",
          "Amount refunded to the sender on application",
          "Commission — never refunded",
          "7 days (unpaid return) vs 6 months (void) — never interchange",
        ],
        source: "PO Guide Part I, Section V — Clause 230",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the stop-payment that won the race",
        text: "Within an hour of booking Rs 3,000 to an online 'seller' who stops answering calls, the sender rushes a written stop-payment request to the booking office. The office flashes the instruction down the line; the destination office confirms the money order has not been paid, and payment is stopped for a small fee. Had the postman already knocked and paid, no order from any office could have retrieved the cash. Lesson: stop-payment works only before payment — and a paid money order cannot be reversed.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 5 — the Indian Postal Order, the records, and the wrap
  // ==========================================================================
  {
    heading: "Indian Postal Order (IPO)",
    source: "PO Guide Part I, Section V — Indian Postal Orders",
    blocks: [
      {
        kind: "para",
        text: "The Indian Postal Order is a money order on paper: bought today across the counter, filled in, sent by any means, and encashed at any post office. It exists for the small fixed sums of official life — examination fees, application fees, minor remittances — and it carries one famously subtle validity rule.",
      },
      {
        kind: "quote",
        label: "Indian Postal Orders",
        text: "Indian Postal Orders are sold at post offices in fixed denominations (Rs 1, 2, 5, 10, 20, 50 and 100); the purchaser fills in the payee's name and signs the counterfoil, and the payee encashes the order at any post office; an Indian Postal Order is valid for six months from the last day of the month of issue.",
        decode: "Buy it, name the payee, sign the counterfoil. The validity clock starts at the END of the issue month — not the date of purchase — which quietly gives the holder a few extra days.",
        source: "PO Guide Part I — Indian Postal Orders",
      },
      {
        kind: "concept",
        title: "The IPO product",
        lead: "Fixed denominations from Rs 1 to Rs 100, for fees and small remittances",
        body: [
          "Indian Postal Orders are sold at post offices in fixed denominations — Rs 1, 2, 5, 10, 20, 50 and 100. The purchaser writes the payee's name on the order and signs the counterfoil; the payee encashes it at any post office by signing on the back.",
          "Their natural habitat is the government counter: application and examination fees for bodies such as the UPSC, the SSC and the passport offices, and small official remittances — the places where a fixed, pre-printed instrument is exactly what is asked for.",
        ],
        points: [
          "Denominations — Rs 1, 2, 5, 10, 20, 50, 100",
          "Purchaser — fills the payee's name, signs the counterfoil",
          "Payee — encashes at any post office against signature",
          "Typical use — government application and examination fees",
        ],
        source: "PO Guide Part I — Indian Postal Orders",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Validity — six months from the last day",
        lead: "The clock starts at the end of the issue month, not the date of purchase",
        body: [
          "An Indian Postal Order is valid for six months from the last day of the month of issue. An order bought in March lives until the end of September, whatever day in March it was bought.",
          "The subtlety is examined on purpose: the candidate who counts from the date of purchase loses a few days and, in the case study below, the fee.",
        ],
        points: [
          "Six months — from the LAST DAY of the issue month",
          "Not from the date of purchase",
        ],
        source: "PO Guide Part I — Indian Postal Orders",
        origin: "exam",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the expired postal order",
        text: "A candidate buys an Indian Postal Order in March to pay an examination fee, but the notification is delayed and he tries to encash it in the first week of October. The counter declines: an IPO is valid for six months from the LAST day of the month of issue — the end of September — and his order is time-expired. He must buy a fresh one for the new notification. Lesson: IPO validity runs from the last day of the month of issue — mark that date the day you buy it.",
      },
      { kind: "diagram", diagramId: "ch10-emo-vs-ipo" },
      {
        kind: "concept",
        title: "Records and audit — the order that lives twice",
        lead: "Entered at the booking office and the paying office; closed by the acknowledgement",
        body: [
          "Every money order is entered in the Money Order Register twice — once at the booking office, once at the paying office. The payee's signed acknowledgement travels back to the booking office and is preserved there as proof of payment.",
          "Daily and monthly abstracts go up to the Head Office for audit, so every order is traceable at both ends of its journey until the loop is closed.",
        ],
        points: [
          "Money Order Register — at the booking office and the paying office",
          "Acknowledgement — returns to the booking office, preserved as proof",
          "Daily and monthly abstracts — submitted for audit",
        ],
        source: "PO Guide Part I — Money Order",
        origin: "manual",
      },
      { kind: "stats" },
      {
        kind: "callout",
        tone: "exam",
        title: "The examiner's money order paper — the traps that repeat",
        text: "Forms: the sender FILLS MO-1 and RECEIVES MO-2 — one in, one out. Clocks: 7 days is the hold at the destination before 'unpaid'; 6 months is when the order becomes VOID — never interchange them. Refund: the amount returns on a void order, the commission never does. Stop-payment: only before payment, and a paid order cannot be reversed. IPO: validity runs from the LAST DAY of the issue month. And the TMO died with the telegraph in 2013 — its replacement is the eMO.",
      },
    ],
  },
];
