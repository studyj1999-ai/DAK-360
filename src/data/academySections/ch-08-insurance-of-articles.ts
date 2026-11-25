/**
 * DAK 360 — Chapter 8 — Insurance of Postal Articles
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium v2 chapter, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here (see ./PLAYBOOK.md):
 *   1. Ordered by the Guide's own clause order (172-185): what may be
 *      insured, the booking procedure with packing and sealing, then
 *      transmission and delivery, compensation, and the VPP deeming rule.
 *   2. The fee conflict (the Guide's printed Rs 55 first slab vs the
 *      working 1 per cent rate) and the ceiling conflict (the printed
 *      Rs 5,00,000 maximum vs the scrutiny narrative) are shown honestly
 *      in compare blocks, with the exam's answer spelled out in each.
 *   3. Study-pack extracts and Manual Vault entries are woven in as quote
 *      blocks at their exact places; fact tables, case studies and exam
 *      traps live inside the concepts they belong to — nothing homeless,
 *      nothing repeated.
 *
 * Facts policy: every figure below is printed in PO Guide Part I, the
 * chapter's study pack or its enrichment. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Registration proves that an article was posted; insurance makes the Department answerable for what it was worth. This chapter covers the insurance rules of the PO Guide Part I — what may be insured and what must be insured, how the value is declared and the fee charged, how insured articles are packed, sealed, carried and delivered, and what compensation is paid when one is lost.",
  why: "The Department's liability for an ordinary registered article stops at Rs 1,000 — a cap far too small for jewellery, currency or costly goods. Insurance exists for exactly those sendings, and the syllabus examines its rules clause by clause, year after year.",
  example: "Mr. Verma brings a diamond ring worth Rs 80,000 to the Jaipur GPO counter — brought open, never sealed at home. He declares the value in writing on Form F-1, pays the postage, the Rs 19 registration fee and the 1 per cent insurance fee of Rs 800, and watches the counter assistant seal the cover with the Department's insurance seal. In Chennai his daughter signs for the ring in the Insurance Delivery Book, a witness beside her.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — what may be insured (the Guide's opening insurance rules)
  // ==========================================================================
  {
    heading: "What may be insured",
    source: "Syllabus topic · PO Guide Part I, Section II, Clauses 172-185",
    blocks: [
      {
        kind: "para",
        text: "Registration gives a sender proof of posting and a traceable route, but the Department's liability for an ordinary registered article stops at Rs 1,000. Insurance exists for everything above that line: the sender declares a value, pays a fee on it, and the Department becomes answerable for the full declared value of the article. The rules live in clauses 172 to 185 of the PO Guide Part I, and this chapter walks them in the Guide's own order.",
      },
      {
        kind: "quote",
        label: "Clauses 172-185 — What may be insured",
        text: "Any letter, packet or parcel may be insured except such articles as are prohibited; postcards and letter cards cannot be insured; gold, silver, jewellery, precious stones, currency notes and high-value goods shall be sent only by insured post.",
        decode: "Two lists, examined in both directions. An open postcard cannot be sealed or valued, so it is out; a gold ring must not travel any other way. Remember the pairing — one service excluded, one class of goods compelled.",
        source: "PO Guide Part I, Clauses 172-185 (Insurance)",
      },
      {
        kind: "concept",
        title: "The articles that qualify for insurance",
        lead: "Letters, packets and parcels — never the open cards",
        body: [
          "Any letter, packet or parcel may be insured, provided its contents are insurable and not prohibited. The test is physical as much as legal: an insured article must be capable of being enclosed in a cover or box, sealed, and given a declared value.",
          "Postcards and letter cards fail that test — they travel open, so nothing can be sealed or valued — and prohibited articles cannot be insured at all. Examiners quote the exclusion as a one-mark question.",
        ],
        points: [
          "May be insured — letters, packets, parcels",
          "Cannot be insured — postcards and letter cards",
          "Never insurable — prohibited articles",
        ],
        source: "PO Guide Part I, Section II — Clauses 172-185",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Insurance is compulsory for valuables",
        lead: "Gold, silver, jewellery, precious stones, currency notes and high-value goods go insured — or not at all",
        body: [
          "The Guide compels insurance for a defined class of valuables: gold, silver, jewellery, precious stones, currency notes and high-value goods shall be sent only by insured post. Registration alone does not satisfy the rule for these articles — the sender who books a gold chain by ordinary registered post breaks it, even though registration is itself required for valuables.",
          "Documents of high consequence — share certificates, property papers, court decrees — are commonly insured, and the counter invites the sender of any valuable to declare and insure it.",
        ],
        points: [
          "Compulsory — gold, silver, jewellery, precious stones, currency notes, high-value goods",
          "Registration alone does not satisfy the rule for these articles",
        ],
        source: "PO Guide Part I, Section II — Clause 184",
        origin: "book",
      },
      {
        kind: "concept",
        title: "What insurance buys over registration",
        lead: "Registration buys proof; insurance buys the value",
        body: [
          "Registration and insurance are not rivals but storeys. Registration gives proof of posting, a traceable route and a compensation ceiling of Rs 1,000; insurance, paid on top, raises the Department's liability to the full declared value of the article.",
          "Insurance therefore rides on registration — an insured article pays the registration fee too, and travels with every registered safeguard plus its own insured bundle, its own list and its own two-signature delivery.",
        ],
        points: [
          "Registered — proof and tracking, compensation up to Rs 1,000",
          "Insured — the full declared value, on top of registration",
          "The Rs 19 registration fee is payable for insured articles too",
        ],
        source: "PO Guide Part I, Section II — Clauses 162-185",
        origin: "book",
      },
      {
        kind: "table",
        title: "Registration vs insurance — the examiner's eight rows",
        columns: ["Feature", "Registered (ordinary)", "Insured"],
        rows: [
          ["What it protects against", "Loss without record", "Loss of value"],
          ["Fee", "Rs 19 per article", "1% of declared value (minimum Rs 25)"],
          ["Compensation on loss", "Up to Rs 1,000", "Full declared value"],
          ["Sealing", "Sender may seal", "Department's insurance seal, at the counter"],
          ["Transmission", "Registered bundle", "Separate insured bag with Insurance List (AR-3)"],
          ["Delivery record", "Addressee's signature", "Addressee + witness in Insurance Delivery Book (MS-7)"],
          ["Receipt to sender", "Form FR-1", "Form V-1"],
          ["Claim window", "6 months", "6 months"],
        ],
        source: "PO Guide Part I, Clauses 162-185",
        note: "Insurance is always ON TOP of registration — the Rs 19 registration fee is payable for insured articles too.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the procedure: declaration, fee, packing and sealing
  // ==========================================================================
  {
    heading: "Procedure, packing and sealing",
    source: "Syllabus topic · PO Guide Part I, Section II, Clauses 175-178",
    blocks: [
      {
        kind: "para",
        text: "The insurance contract is made at the counter, in the sender's presence, in one continuous ritual: the value is declared in writing, the fees are prepaid, the label is affixed and the Department's own seal is set on the cover. Nothing may be sealed at home beforehand — the whole security of the service hangs on that rule.",
      },
      {
        kind: "quote",
        label: "Declaration of value — Form F-1",
        text: "The sender must declare the value of the insured article in writing on the prescribed form and pay, in addition to postage and registration fee, an insurance fee of 1 per cent of the declared value, subject to a minimum (Rs 25).",
        decode: "The declaration is the contract. Write the value, pay the fee on it, and the Department owes you exactly that amount if the article is lost — never a rupee more, whatever the article was worth.",
        source: "PO Guide Part I — Insurance (Form F-1)",
      },
      {
        kind: "concept",
        title: "The declaration of value",
        lead: "Form F-1 — the figure that becomes the Department's liability",
        body: [
          "The sender declares the value in writing on Form F-1 before anything else is paid. That figure does two jobs at once: it fixes the insurance fee, and it caps the compensation — the Department's liability is in no case greater than the value declared at the time of booking.",
          "Under-declaration to save fee is therefore the sender's own risk, taken knowingly at the counter. The Department pays what was declared, never a rupee more.",
        ],
        points: [
          "Declared on Form F-1, in writing, before payment",
          "The declaration fixes both the fee and the ceiling of compensation",
          "Under-declaration is the sender's risk",
        ],
        source: "PO Guide Part I — Insurance",
        origin: "book",
      },
      {
        kind: "quote",
        label: "Clause 175 — Insurance fee (as printed in the Guide)",
        text: "The postage, the registration fee and the insurance fee on an insured article must all be prepaid at the time of booking. The insurance fee is prescribed in slabs of the value declared: for a value not exceeding Rs 500 the fee is Rs 55, and each higher slab carries the fee laid down for it in the Guide.",
        decode: "Everything is paid upfront — postage, the Rs 19 registration fee and the insurance fee together. And the Guide fixes the fee by slabs of declared value, not by loose arithmetic: the first slab, any value up to Rs 500, costs Rs 55.",
        source: "PO Guide Part I, Section II — Clause 175",
      },
      {
        kind: "compare",
        title: "The insurance fee — the printed slab or the working rate?",
        book: "The Guide's own schedule fixes the fee by slabs of insured value: Rs 55 for any value up to Rs 500 (Clause 177), with each higher slab carrying the fee laid down for it — at higher values the schedule runs close to one per cent of the value, which is why an Rs 80,000 ring pays about Rs 800.",
        today: "The working figure quoted across the current material is simpler: 1 per cent of the declared value, subject to a minimum fee of Rs 25 — the rate the worked examples below are calculated on.",
        examAnswer:
          "Match the question's wording: a declared value within the first slab (up to Rs 500) expects the printed answer Rs 55; a higher declared value expects 1 per cent of it, minimum Rs 25.",
        source: "PO Guide Part I, Section II — Clauses 175 & 177",
      },
      {
        kind: "table",
        title: "Insurance fee worked examples (1% of declared value)",
        columns: ["Declared value", "Insurance fee (1%)", "Registration fee (also payable)"],
        rows: [
          ["Rs 2,000", "Rs 25 (minimum applies, since 1% is Rs 20)", "Rs 19"],
          ["Rs 5,000", "Rs 50", "Rs 19"],
          ["Rs 10,000", "Rs 100", "Rs 19"],
          ["Rs 20,000", "Rs 200", "Rs 19"],
          ["Rs 50,000", "Rs 500", "Rs 19"],
          ["Rs 80,000", "Rs 800", "Rs 19"],
          ["Rs 1,00,000", "Rs 1,000", "Rs 19"],
        ],
        source: "PO Guide Part I — Insurance (rate as prescribed in the chapter)",
        note: "Postage is additional, per the article's weight and type. Fee = 1% of declared value, minimum Rs 25.",
      },
      {
        kind: "steps",
        title: "The booking ritual at the counter",
        items: [
          {
            title: "Brought open to the counter",
            text: "The article is presented open — a cover already sealed by the sender is liable to be refused, because the contents cannot then be verified.",
          },
          {
            title: "Value declared in writing",
            text: "The sender declares the value on Form F-1; the counter satisfies itself that the article is one that may be insured.",
          },
          {
            title: "Fees prepaid",
            text: "Postage, the Rs 19 registration fee and the insurance fee are paid together at booking — nothing may be paid later.",
          },
          {
            title: "'INSURED' label affixed",
            text: "The label bears a unique insurance number, printed in red, which follows the article through every register and list.",
          },
          {
            title: "Sealed at the counter",
            text: "The cover is fastened and sealed with the Department's insurance seal, in the sender's presence, at the time of booking.",
          },
          {
            title: "Entered and receipted",
            text: "The article is entered in the Insurance Register and the sender receives the Form V-1 receipt — the paper every future claim stands on.",
          },
        ],
        source: "PO Guide Part I, Section II — Clauses 175-176",
      },
      {
        kind: "quote",
        label: "Clause 176 — Packing and sealing (as printed in the Guide)",
        text: "An insured article must be enclosed in a strong cover or box, and the cover must be fastened and sealed at the post office counter, in the presence of the sender, at the time of booking. A cover presented at the counter already sealed is liable to be refused, as the contents cannot then be verified.",
        decode: "Bring it open. The seal is the Department's, set before the sender's eyes, so that nobody — including the sender — can later dispute what was inside when the seal was set.",
        source: "PO Guide Part I, Section II — Clause 176",
      },
      {
        kind: "concept",
        title: "Packing and sealing — the rule and the parcel extension",
        lead: "Strong cover inside, stout cloth outside for parcels, and the seal goes on at the counter",
        body: [
          "An insured article must be put up in a strong cover or box, strong enough for the journey. Insured parcels go further: a stout cloth wrapping with the seams stitched or otherwise secured, and the seals affixed so that the cover cannot be opened without breaking them.",
          "Every later handler examines the seals. A broken or disturbed seal is treated as tampering and triggers an immediate enquiry — the seal is not decoration, it is the evidence the whole service travels on.",
        ],
        points: [
          "Strong cover or box for every insured article",
          "Insured parcels — stout cloth, seams stitched or secured",
          "Seals set so the cover cannot be opened without breaking them",
          "A disturbed seal is tampering — enquiry follows at once",
        ],
        source: "PO Guide Part I, Section II — Clauses 176 & 178",
        origin: "book",
      },
      {
        kind: "factgrid",
        title: "The four forms of insured post",
        facts: [
          { label: "Declaration of value", value: "Form F-1" },
          { label: "Insurance receipt to the sender", value: "Form V-1" },
          { label: "Insurance List accompanying the insured bundle", value: "Form AR-3" },
          { label: "Insurance Delivery Book at the door", value: "Form MS-7" },
        ],
        source: "PO Guide Part I, Section II — Insurance forms",
      },
      { kind: "diagram", diagramId: "ch08-insured-route" },
    ],
  },

  // ==========================================================================
  // SECTION 3 — transmission and delivery
  // ==========================================================================
  {
    heading: "Transmission and delivery",
    source: "Syllabus topic · PO Guide Part I, Section II (Insurance)",
    blocks: [
      {
        kind: "para",
        text: "Once sealed, an insured article leaves the ordinary stream of mail. It travels in its own convoy, under its own manifest, and is counted and signed for at every handover until it reaches the addressee's door.",
      },
      {
        kind: "quote",
        label: "The insured bag and the Insurance List",
        text: "Insured articles travel in a separate insured bundle inside the mail bag, accompanied by an Insurance List showing each article by number; at every interchange the receiving officer counts the insured articles against the list and signs, and any discrepancy triggers an immediate inquiry.",
        decode: "Insured mail moves like a consignment of cash — its own bundle, its own list (Form AR-3), and a count at every exchange. A mismatch is not tomorrow's job; it is a now job.",
        source: "PO Guide Part I — Insurance (transmission)",
      },
      {
        kind: "concept",
        title: "Transmission — the convoy and the count",
        lead: "A separate bundle, a numbered list, and a signature at every interchange",
        body: [
          "Insured articles are entered in separate registers and travel in a separate insured bundle inside the mail bag, never loose with the ordinary mail. The bundle is accompanied by the Insurance List, Form AR-3, showing every insured article by its number.",
          "At every interchange the receiving officer counts the articles against the list and signs for them. Any discrepancy — one article short, one number unmatched — triggers an immediate enquiry; there is no 'will check tomorrow' for insured mail.",
        ],
        points: [
          "Separate insured bundle inside the mail bag",
          "Insurance List (AR-3) carries every article by number",
          "Counted and signed at every interchange",
          "Discrepancy — immediate enquiry",
        ],
        source: "PO Guide Part I — Insurance",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "Delivery of insured articles",
        text: "Insured articles are delivered personally to the addressee against his signature in the Insurance Delivery Book, attested by a witness; the article is opened at the delivering office only if the addressee requests verification of the contents.",
        decode: "Two signatures at the door — the addressee and a witness — because money-value is changing hands. And the right to open belongs to the addressee, not to the office.",
        source: "PO Guide Part I — Insurance (delivery)",
      },
      {
        kind: "concept",
        title: "Delivery — two signatures and the addressee's right to open",
        lead: "Personal delivery, the Insurance Delivery Book, and a sealed handover unless the receiver asks otherwise",
        body: [
          "Delivery is personal: the article is handed to the addressee himself, who signs the Insurance Delivery Book (Form MS-7) with a witness attesting beside him. The witness gives the signature legal sanctity, exactly as a witness attests an illiterate payee's thumb impression elsewhere in the book.",
          "The article is opened at the delivering office only where the addressee asks for the contents to be verified; otherwise it is handed over sealed, and the choice belongs entirely to the receiver.",
        ],
        points: [
          "Personal delivery to the addressee",
          "Addressee + witness sign the Insurance Delivery Book (MS-7)",
          "Opened only on the addressee's request — otherwise handed over sealed",
        ],
        source: "PO Guide Part I — Insurance",
        origin: "book",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — compensation and the claim
  // ==========================================================================
  {
    heading: "Compensation",
    source: "Syllabus topic · PO Guide Part I, Section II, Clauses 182-183",
    blocks: [
      {
        kind: "para",
        text: "Insurance is a contract of indemnity: if the article is lost or damaged in transit, the Department pays the insured value. The claim discipline never changes — within six months, with the original receipt, for the declared value and no more.",
      },
      {
        kind: "quote",
        label: "Clause 182 — Insurance compensation",
        text: "The Post Office is responsible for the insured value of an insured article lost or damaged in transit; the claim must be preferred within six months with the original insurance receipt, and compensation is refused for force majeure, fraudulent declaration, prohibited contents or the sender's faulty packing.",
        decode: "Full and final up to the declared value — but it is an honest contract. Cheat on the declaration, pack it badly, send what is prohibited, or claim late, and the cover evaporates.",
        source: "PO Guide Part I, Section II — Clause 182",
      },
      {
        kind: "concept",
        title: "The claim — full declared value, within six months",
        lead: "The V-1 receipt is the ticket; six months is the window",
        body: [
          "A claim for a lost or damaged insured article is preferred within six months, supported by the original Form V-1 receipt. Once the loss is confirmed on inquiry, the Department pays the full declared value — to the sender, or to the addressee where the loss is detected at the delivering office.",
          "The window and the receipt are examined together more often than the arithmetic is: the exam asks 'within how many months' and 'with which form' far more often than it asks for a sum.",
        ],
        points: [
          "Compensation — the full declared value",
          "Window — 6 months from booking",
          "Evidence — the original V-1 receipt",
          "Paid to the sender, or the addressee if the loss is found at the delivering office",
        ],
        source: "PO Guide Part I, Section II — Clause 182",
        origin: "book",
      },
      {
        kind: "compare",
        title: "Is there a maximum insurable value?",
        book: "The Guide's insurance rules print a hard ceiling: no inland article may be insured for a value exceeding Rs 5,00,000, and the Department's liability is in no case greater than the value declared at booking (Clause 183). A consignment worth more must be split, or sent under the special arrangements the Department permits for high-value mail.",
        today: "The chapter's working narrative carries no statutory maximum for inland insurance; instead, very high declared values — about Rs 5 lakh and above — attract additional scrutiny and may require the special permission of the Head of the Circle. Foreign insured articles follow the lower caps of the Universal Postal Union.",
        examAnswer:
          "For 'the maximum value for which an article can be insured' the exam's printed answer is Rs 5,00,000. Read the scrutiny rule as the operational caution that gathers around that figure.",
        source: "PO Guide Part I, Section II — Clause 183",
      },
      { kind: "stats" },
      {
        kind: "list",
        title: "When compensation is refused",
        items: [
          "Force majeure — the article was lost by flood, fire, riot or a similar cause beyond the Department's control",
          "Fraudulent declaration — the value was under-declared to save fee, or the declaration was false",
          "Prohibited contents — the article contained what the post may not carry",
          "The sender's own faulty packing — the loss traces to how the article was put up",
        ],
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the under-declared laptop",
        text: "A seller in Indore ships a laptop worth Rs 65,000 but declares only Rs 40,000 to keep the insurance fee low. The article is lost in transit; the enquiry confirms the loss, and the Department pays exactly what the declaration said — Rs 40,000. The missing Rs 25,000 is not a dispute, it is the sender's own risk, taken knowingly at the counter. Lesson: insurance compensates the declared value only — under-declaring to save one per cent is betting against yourself.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 5 — the VPP deeming rule (the Guide's own closing sub-topic)
  // ==========================================================================
  {
    heading: "Insurance of VPP articles",
    source: "Syllabus topic · PO Guide Part I, Section II (Value-Payable Post)",
    blocks: [
      {
        kind: "para",
        text: "Value-payable post — where the post office collects the price of goods from the buyer at the door — meets insurance halfway. The Guide deems every value-payable article insured up to the amount it is to collect, and charges nothing extra for it.",
      },
      {
        kind: "quote",
        label: "Value-payable articles deemed insured",
        text: "Value-payable (VPP) articles are automatically insured up to the value-payable amount, without payment of a separate insurance fee.",
        decode: "VPP is a two-in-one product: the post office is already collecting the goods' price from the buyer, so it quietly insures that amount for the return journey too — no extra fee, no extra form.",
        source: "PO Guide Part I — Insurance / Value-Payable Post",
      },
      {
        kind: "concept",
        title: "VPP — insurance built into the price",
        lead: "Cover up to the value-payable amount, at no separate fee",
        body: [
          "A value-payable parcel travels with insurance up to the value-payable amount already attached. The sender pays no separate insurance fee and fills no separate form; the protection is deemed, not bought.",
          "The deeming protects the sender in the very transaction VPP exists for — the buyer who refuses the goods. Whatever happens to the article on its way back, the value-payable amount is covered.",
        ],
        points: [
          "Automatic insurance up to the value-payable amount",
          "No separate insurance fee, no separate form",
          "Protection runs on the return journey too",
        ],
        source: "PO Guide Part I — Insurance / Value-Payable Post",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the VPP parcel that insured itself",
        text: "A bookseller sends a consignment worth Rs 3,000 by value-payable post — the buyer is to pay Rs 3,000 at the door. The buyer changes his mind and refuses delivery. Because VPP articles are automatically insured up to the value-payable amount, the bookseller's goods are covered on their way back to him without his having paid any separate insurance fee. Lesson: VPP carries built-in insurance for the return journey — it costs nothing extra.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The examiner's insurance paper — the questions that repeat",
        text: "Fee: 1 per cent of the DECLARED value, minimum Rs 25 — and for a value up to Rs 500 of cover, the Guide's printed slab is Rs 55. Compensation: the declared value, never the actual value. Sealing: at the counter with the Department's seal, never at home — a pre-sealed cover is refused. Eligibility: letters, packets and parcels yes; postcards and letter cards never. The Rs 19 registration fee rides on every insured article. And the four forms in their four jobs: F-1 declared, V-1 receipted, AR-3 listed, MS-7 delivered.",
      },
    ],
  },
];
