/**
 * DAK 360 — Chapter 6 — Posting & Delivery (delivery of postal articles)
 * ─────────────────────────────────────────────────────────────────────────────
 * Posting (Clauses 15–25) is taught in Ch 5; this chapter is delivery.
 * Post boxes, bags and window delivery: Ch 30. Redirection and detention of
 * undelivered items: Ch 7. Postman's duties: Ch 23.
 *
 * Sources
 *  • PO Guide Part I, Clauses 35–42, 44, 46–47, 49–54, 58–63, 89
 *    (src/data/manuals/po-guide-part-1.json).
 *  • Post Office Regulations, 2024: Chapter III, regulations 41–54, 59–63.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Delivery is where the Post Office's job ends and its liability is settled. The Guide and today's Regulations define what counts as delivery, who may receive each kind of item, how many times it is taken out, and what happens when the addressee refuses or cannot be found.",
  why: "Paper I asks for exact figures and conditions: 7-day detention, the 10 kg parcel line, the ₹500 insured limit, two delivery attempts for accountable items, and who signs for whom.",
  example: "A Speed Post item finds nobody home. It goes out once more the next day. If it still can't be delivered after two attempts it is not sent out again, and the addressee gets a notice to collect it from the post office (Regulation 42).",
};

export const sections: ChapterSection[] = [
  /* ───────────────────────────── 6.1 ───────────────────────────── */
  {
    heading: "1. What counts as delivery",
    source: "PO Guide Part I, Clause 35 · Regulations, 2024, regulation 41",
    blocks: [
      {
        kind: "quote",
        label: "Clause 35 — Definition",
        text: "The delivery of a postal article at the house or office of the addressee or to addressee or his servant or agent or other person considered to be authorized to receive the article according to the usual manner of delivering postal articles to the addressee is deemed to be delivered to the addressee.",
        decode: "Handing the article in the usual way at the addressee's house or office, or to the addressee, a servant, an agent or anyone normally treated as authorised, is legal delivery. The Post Office's duty ends there.",
        source: "PO Guide Part I, Clause 35",
      },
      {
        kind: "figure",
        src: "/academy/images/india-postman-delivery.webp",
        alt: "An India Post postman in khaki uniform checking his delivery list beside a bicycle loaded with mail",
        caption: "A postman checks his beat list before delivering. Clause 35 decides when his delivery counts as delivery to the addressee.",
        credit: "Photo: Harvinder Chandigarh · CC BY-SA 4.0 · via Wikimedia Commons",
        creditUrl: "https://commons.wikimedia.org/wiki/File:Sikh_postman_01.jpg",
      },
      { kind: "diagram", diagramId: "ch06-who-receives" },
      {
        kind: "table",
        title: "Who receives an accountable item today (regulation 41)",
        columns: ["Item", "Delivered to"],
        rows: [
          ["Registered, insured, Cash on Delivery, money order", "The addressee or the authorised person"],
          ["Speed Post, India Post Parcel, etc.", "The authorised person, or at the address"],
        ],
        source: "Post Office Regulations, 2024, regulation 41",
      },
    ],
  },

  /* ───────────────────────────── 6.2 ───────────────────────────── */
  {
    heading: "2. Registered articles",
    source: "PO Guide Part I, Clauses 36–40 · Regulations, 2024, regulations 42–43, 50, 52",
    blocks: [
      {
        kind: "list",
        title: "Delivery rules for registered articles",
        items: [
          "No registered article is delivered until the addressee, or an agent authorised in writing, signs the receipt presented by the postman (Clause 36).",
          "If the addressee asks in writing for the article to be held after refusing it, or is not found, it is detained for up to 7 days. If not collected it goes back to the office of posting, marked 'Refused' where detention was requested (Clause 37).",
          "'Office of posting' here means the delivery office that serves the sender's address (Clause 37, Note).",
          "Firms that receive many registered articles get a special list in duplicate. They sign the upper copy and keep the lower one; no individual receipts are prepared. Articles with charges to recover are kept off the list (Clause 38).",
          "For a pardanashin woman with no written agent, her signature or mark is attested by a respectable witness, usually a relative known to the postman, and the article is delivered to the witness (Clause 39).",
        ],
      },
      {
        kind: "concept",
        title: "Two attempts, then the counter",
        lead: "Regulation 42",
        body: [
          "An accountable item that cannot be delivered on its first presentation is issued once more. After two failed attempts it is never issued for delivery again.",
          "A notice of arrival is then given so the addressee or an authorised person can collect it from the post office.",
        ],
        source: "Post Office Regulations, 2024, regulation 42",
        origin: "current",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Damaged items: 7 days inland, 15 days foreign",
        text: "When a registered article or parcel arrives damaged, the addressee is asked to attend the post office within 7 days (inland) or 15 days (foreign) to take delivery personally or through an agent (Clause 40). Regulation 52 keeps the same 7 and 15 days for damaged accountable items.",
      },
    ],
  },

  /* ───────────────────────────── 6.3 ───────────────────────────── */
  {
    heading: "3. Parcels, insured articles and customs-duty items",
    source: "PO Guide Part I, Clauses 41, 42, 44, 46 · Regulations, 2024, regulations 43, 61",
    blocks: [
      { kind: "diagram", diagramId: "ch06-window-or-door" },
      {
        kind: "compare",
        title: "Parcels in the Guide and today",
        book: "A parcel up to 10 kg (except V.P. and Poste Restante parcels) is taken out only once. If undelivered, a notice of arrival follows. Parcels above 10 kg are delivered only at the window. If not collected within 7 days of the notice, the parcel is treated as 'Unclaimed' (Clause 41).",
        today: "Every accountable item, parcels included, gets two delivery attempts, then a notice of arrival to collect from the post office (regulation 42).",
        examAnswer: "For a question on the Guide: one attempt for parcels up to 10 kg, window delivery above 10 kg, 7 days to collect. For a question on current rules: two attempts.",
        source: "Clause 41 · Regulation 42",
      },
      {
        kind: "list",
        title: "Insured articles (Clause 42)",
        items: [
          "Insured up to ₹500: delivered in the ordinary way. Above ₹500: delivered only at the post office window after an intimation.",
          "The addressee or a written agent signs the receipt and acknowledgement in ink.",
          "If the cover looks tampered with, it is opened at the post office before the postmaster, and an inventory is made in duplicate and signed by the addressee. One copy goes to the sender with the unsigned acknowledgement. Regulation 43 keeps this procedure today.",
          "An insured article refused once is not sent out a second time; an intimation is given instead.",
          "Superintendents may empower no-delivery town offices to deliver over-value insured and V.P. articles at the window (Clause 46).",
        ],
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Customs duty at the window",
        text: "The Guide sends items with customs duty above ₹50 (₹100 at Presidency and First Class Head Offices) to window delivery, payable in cash or by cheque (Clause 44). Today the threshold is set by administrative instructions, and duty can be paid in cash, by cheque or any other specified mode (regulation 61).",
      },
    ],
  },

  /* ───────────────────────────── 6.4 ───────────────────────────── */
  {
    heading: "4. Money orders and offices without a postman",
    source: "PO Guide Part I, Clauses 47, 49, 58–60",
    blocks: [
      {
        kind: "list",
        items: [
          "A money order is ordinarily paid at the payee's address when they sign the money order and acknowledgement; the payee keeps the coupon (Clause 47(1)).",
          "A payee not resident in the office's jurisdiction or not known to the staff is paid only on satisfactory proof of identity (Clause 47(2)).",
          "Firms and offices receiving many money orders can be paid by cheque, postal pay order or book adjustment, but not by both cheque and pay order (Clause 47(3)).",
          "In small rural offices with no postman, the postmaster delivers unregistered articles and sends for addressees to take registered and insured articles and money orders at the office (Clause 49).",
          "People in places not served daily may send their own messenger. With written authority the postmaster also hands the messenger registered and insured articles and pays money orders; V.P. articles follow their own rule. A locked bag can be provided at the addressee's expense, with no fee for its use, but no cash may be sent in it to the post office (Clauses 58–60).",
        ],
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Village Postman limit",
        text: "A money order above ₹500 is not normally paid by the Village Postman; it is paid at the window after an intimation. In certain cases the Village Postman pays up to ₹2,000 (Clause 47(4) and Note).",
      },
    ],
  },

  /* ───────────────────────────── 6.5 ───────────────────────────── */
  {
    heading: "5. Refusal, charges and special addressees",
    source: "PO Guide Part I, Clauses 50–54, 62, 89 · Regulations, 2024, regulations 49, 51, 62–63",
    blocks: [
      {
        kind: "steps",
        title: "When money is due on an article",
        items: [
          { title: "Refuse", text: "The addressee need not pay if they don't want the article. The postman writes 'Refused' across the cover (Clause 50; regulation 62(1))." },
          { title: "Accept and pay", text: "Taking delivery means paying the amount marked. Complaints of overcharge go to the postmaster of the delivery office, before the article is opened (Clause 51; regulation 63)." },
          { title: "Refuse to pay after taking it", text: "The amount is recovered like a fine, and other articles to that person (except On India Government Service) may be withheld until it is paid (Clause 52)." },
          { title: "Malicious unpaid mail", text: "The Head of Circle may remit the postage. Superintendents and First Class Postmasters may remit it up to ₹10 (Clause 53)." },
        ],
      },
      {
        kind: "table",
        title: "Special addressees",
        columns: ["Addressee", "Rule", "Source"],
        rows: [
          ["Defence units", "Delivered to an orderly deputed by the Officer Commanding. 'Forces Letters' and 'Green Envelopes' with an Army Post Office date stamp are delivered without recovery", "Clause 54"],
          ["Planters, firms, permit holders", "Deposit in advance; postage due adjusted from an account", "Clause 62"],
          ["Public officers, 'On India Government Service'", "Delivered or redirected by official designation, even if the named officer has moved", "Reg 49(1)"],
          ["Deceased persons", "Treated as unclaimed. The Guide lets the postmaster deliver uninsured, non-valuable articles to a near relative where there is no dispute", "Clause 89 · Reg 51"],
          ["Firms and companies", "Delivered to the person authorised in writing by the owner, partner or proprietor", "Reg 50"],
        ],
      },
      {
        kind: "concept",
        title: "Identity checks",
        lead: "Clause 63 · regulation 54",
        body: [
          "The Guide's identity card: obtainable at a head office (or applied for through a sub-office), valid for 3 years, photograph 88 mm × 63 mm or slightly smaller, use entirely optional.",
          "Today the postman may ask for identification if the recipient is not known. Accountable items containing a passport, PAN card or driving licence are delivered only after the recipient's identity is checked (regulation 54).",
        ],
        source: "PO Guide Part I, Clause 63 · Regulations, 2024, regulation 54",
      },
    ],
  },

  /* ───────────────────────── Vault ───────────────────────── */
  {
    heading: "6. Memorize — quick-recall vault",
    source: "PO Guide Part I · Regulations, 2024",
    blocks: [
      {
        kind: "table",
        title: "Numbers that are asked",
        columns: ["Point", "Answer", "Source"],
        rows: [
          ["Detention of refused or not-found registered article", "Up to 7 days", "Clause 37"],
          ["Damaged article: attend within", "7 days inland · 15 days foreign", "Clause 40 · Reg 52"],
          ["Parcel taken out only once (Guide)", "Up to 10 kg", "Clause 41"],
          ["Parcel delivered only at window (Guide)", "Above 10 kg", "Clause 41"],
          ["Insured article at window", "Insured above ₹500", "Clause 42"],
          ["Village Postman money order limit", "₹500 (up to ₹2,000 in certain cases)", "Clause 47(4)"],
          ["Remission of malicious postage by SPOs", "Up to ₹10", "Clause 53"],
          ["Identity card validity", "3 years", "Clause 63(2)"],
          ["Delivery attempts, accountable items (today)", "Two", "Reg 42"],
        ],
      },
    ],
  },

  /* ───────────────────────── Cases ───────────────────────── */
  {
    heading: "7. Worked counter cases",
    source: "Applied from Clauses 35–63 and Regulations, 2024",
    blocks: [
      {
        kind: "steps",
        title: "Case 1 · Insured article for ₹2,000, cover looks torn",
        items: [
          { title: "Where", text: "Above ₹500, so window delivery only (Clause 42)." },
          { title: "How", text: "Opened before the postmaster; inventory in duplicate signed by the addressee; one copy to the sender with the unsigned acknowledgement (Clause 42; regulation 43)." },
        ],
      },
      {
        kind: "steps",
        title: "Case 2 · A PAN card arrives by Speed Post for an addressee the postman doesn't know",
        items: [
          { title: "Rule", text: "Delivered only after the recipient's identity is checked (regulation 54(2))." },
        ],
      },
      {
        kind: "steps",
        title: "Case 3 · Addressee accepts an unpaid letter, then won't pay",
        items: [
          { title: "Rule", text: "Recovered like a fine; other articles may be withheld until paid, except On India Government Service mail (Clause 52)." },
        ],
      },
    ],
  },

  /* ───────────────────────── Traps ───────────────────────── */
  {
    heading: "8. Exam traps & common mistakes",
    source: "PO Guide Part I, Clauses 35–63, 89",
    blocks: [
      {
        kind: "list",
        ordered: true,
        items: [
          "'Office of posting' in Clause 37 means the delivery office serving the sender's address, not the booking office.",
          "The ₹500 insured limit decides window delivery. It is not the Village Postman's ₹500 money order limit, even though the figure is the same.",
          "The Clause 41 one-attempt rule excludes V.P. parcels and Poste Restante parcels.",
          "Firms on the special list sign one list, not individual receipts. Articles with charges due never go on the list.",
          "Damaged foreign articles get 15 days, not 7.",
        ],
      },
    ],
  },

  /* ───────────────────────── Recap ───────────────────────── */
  {
    heading: "9. Chapter recap",
    source: "PO Guide Part I · Regulations, 2024",
    blocks: [
      {
        kind: "list",
        items: [
          "Delivery in the usual manner to the addressee, servant or agent is legal delivery.",
          "Registered articles need a signed receipt; refused or not-found ones are held for up to 7 days.",
          "Today every accountable item gets two attempts, then a notice to collect.",
          "Insured above ₹500 and (in the Guide) parcels above 10 kg are delivered at the window.",
          "Refusal is free; acceptance means paying what is marked.",
          "Identity checks are compulsory for passports, PAN cards and driving licences.",
        ],
      },
    ],
  },

  /* ───────────────────────── Practice ───────────────────────── */
  {
    heading: "10. Practice set with solutions",
    source: "PO Guide Part I · Regulations, 2024",
    blocks: [
      { kind: "qa", question: "A refused registered article whose addressee requested detention is kept for up to: (a) 3 days (b) 7 days (c) 10 days (d) 15 days", answer: "(b) 7 days.", source: "Clause 37" },
      { kind: "qa", question: "A damaged foreign registered article: the addressee must attend within: (a) 7 days (b) 10 days (c) 15 days (d) 30 days", answer: "(c) 15 days.", source: "Clause 40 · Regulation 52" },
      { kind: "qa", question: "Under the Guide, parcels above what weight are delivered only at the window? (a) 5 kg (b) 10 kg (c) 15 kg (d) 20 kg", answer: "(b) 10 kg.", source: "Clause 41" },
      { kind: "qa", question: "An insured article is delivered only at the window if insured for more than: (a) ₹100 (b) ₹200 (c) ₹500 (d) ₹1,000", answer: "(c) ₹500.", source: "Clause 42" },
      { kind: "qa", question: "Under Regulation 42, an accountable item is issued for delivery at most: (a) once (b) twice (c) three times (d) until delivered", answer: "(b) Twice.", source: "Regulation 42" },
      { kind: "qa", question: "Who may remit postage on maliciously sent unpaid articles up to ₹10? (a) Postman (b) SPOs and First Class Postmasters (c) Sub-Postmaster (d) Only the Head of Circle", answer: "(b) Superintendents and First Class Postmasters.", source: "Clause 53" },
      { kind: "qa", question: "The Guide's postal identity card is valid for: (a) 1 year (b) 2 years (c) 3 years (d) 5 years", answer: "(c) 3 years.", source: "Clause 63(2)" },
      { kind: "qa", question: "Which items must be delivered only after checking the recipient's identity? (a) Book Post (b) Passport, PAN card, driving licence (c) Postcards (d) Newspapers", answer: "(b) Passport, PAN card and driving licence items.", source: "Regulation 54(2)" },
    ],
  },
];
