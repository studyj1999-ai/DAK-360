/**
 * DAK 360 — Chapter 9 — Parcel Post (Inland)
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium v2 chapter, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here (see ./PLAYBOOK.md):
 *   1. Ordered by the Guide's own clause order (142-160): the two classes
 *      of parcels, then weight and size limits, packing and addressing,
 *      postage, booking and transmission, and finally delivery, retention
 *      and compensation — with the special services closing the story.
 *   2. Study-pack extracts and Manual Vault entries are woven in as quote
 *      blocks at their exact places; the fact tables' rows live inside the
 *      concepts, steps and official-figures strip that carry them best —
 *      nothing homeless, nothing repeated.
 *   3. The chapter's four governing numbers (35, 5, 1, 1.5) are taught
 *      once as rules, then anchored by the official-data strip — the
 *      examiner's own favourites.
 *
 * Facts policy: every figure below is printed in PO Guide Part I, the
 * chapter's study pack or its enrichment. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Parcel post is the merchandise-carrying arm of the Department — the stream that carries goods too heavy or too bulky for the letter mail, from a few hundred grams up to 35 kg, packed in stout boxes and charged by weight and distance. This chapter walks the inland parcel from the two classes of carriage and the two tape tests at the counter, through the packing code and the booking ritual, to delivery, retention and compensation.",
  why: "A 20 kg parcel cannot be sorted by machine or ride in a canvas letter bag, so the Department runs a separate parcel stream with its own limits, rates and handling — the original goods-logistics network of India, and a steady source of exam questions.",
  example: "A mango farmer in Ratnagiri books ten ventilated wooden crates of Alphonso mangoes, straw-padded, at the parcel counter of the Head Post Office. Each 3 kg parcel is weighed, charged on the weight-and-distance slabs, entered in the Parcel Register and receipted on Form CP-3; the crates ride the passenger train's parcel van and are collected against the receipts at the Mumbai parcel office the next morning.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the two classes of parcels (the Guide's opening division)
  // ==========================================================================
  {
    heading: "Classes of parcels",
    source: "Syllabus topic · PO Guide Part I, Section II, Clauses 142-160",
    blocks: [
      {
        kind: "para",
        text: "A parcel is a package of merchandise or goods — bigger and heavier than anything the letter mail can carry — and the parcel stream runs on its own rules of weight, size, packing, rate and handling. The Guide first divides parcels into two classes by how they travel, and the class decides both the speed and the price.",
      },
      {
        kind: "quote",
        label: "First and second class parcels",
        text: "First class parcels travel by passenger train (guard's van) or mail van and are charged in 500-gram weight slabs; second class parcels travel by goods train or surface at lower rates in 1-kilogram slabs.",
        decode: "Speed costs money. First class rides the passenger train and gets priority; second class rides the goods train and gets economy. The slab difference — 500 grams against 1 kilogram — is a favourite one-mark question.",
        source: "PO Guide Part I — Parcel Post",
      },
      {
        kind: "concept",
        title: "The two classes side by side",
        lead: "First class — priority by passenger train; second class — economy by goods train",
        body: [
          "First class parcels are the ordinary goods parcels of commerce, booked for priority carriage in the guard's van of a passenger train or by mail van. Second class parcels are book packets and printed papers above packet weight, moving by goods train or surface at the lower rate.",
          "Learn the two as locked pairs — passenger train with 500-gram slabs, goods train with 1-kilogram slabs. The examiner splits the pairs to build his wrong options: 'first class, 1 kg slabs' is the trap, not the rule.",
        ],
        points: [
          "First class — passenger train or mail van, priority, 500 g slabs",
          "Second class — goods train or surface, cheaper, 1 kg slabs",
          "First gets priority; second gets economy",
        ],
        source: "PO Guide Part I — Parcel Post",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch09-two-classes" },
      {
        kind: "concept",
        title: "Book packets — the concessional lane and its ceiling",
        lead: "Printed matter at concessional rates up to 5 kg; above that, the parcel stream",
        body: [
          "Printed books, periodicals and other printed papers have their own concessional lane: the book packet, at printed-matter rates, up to a maximum weight of 5 kg per packet.",
          "Once the weight crosses 5 kg the consignment leaves the book-packet lane and enters the parcel stream as a second-class parcel, on the cheaper goods-train carriage. Two ceilings therefore sit side by side — 5 kg for the concessional book packet, 35 kg for the ordinary parcel — and printed matter between the two travels as second-class parcels.",
        ],
        points: [
          "Book packet — concessional printed-matter rate, up to 5 kg",
          "Above 5 kg — transmissible only as a second-class parcel",
          "Two ceilings side by side: 5 kg and 35 kg",
        ],
        source: "PO Guide Part I, Section II — Clause 150",
        origin: "book",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — weight and size limits (the four governing numbers)
  // ==========================================================================
  {
    heading: "Weight and size limits",
    source: "Syllabus topic · PO Guide Part I, Section II, Clauses 142-149",
    blocks: [
      {
        kind: "para",
        text: "Four numbers rule the parcel counter — 35, 5, 1 and 1.5 — and every parcel is weighed and measured against them before it is accepted. The weight limits and the size limits are separate tests, and a parcel must pass all of them.",
      },
      {
        kind: "quote",
        label: "Clauses 142-146 — Weight and size limits",
        text: "No inland parcel shall exceed a weight of 35 kg, nor shall its dimensions exceed one metre in any one direction, nor shall the sum of its length and girth exceed one and a half metres. Parcels exceeding these limits cannot be accepted for transmission by parcel post.",
        decode: "Four numbers rule the parcel counter: 35, 5, 1 and 1.5. Weigh it, measure its longest side, then measure length plus girth — break any limit and the parcel goes back home.",
        source: "PO Guide Part I, Section II, Clauses 142-146",
      },
      {
        kind: "concept",
        title: "The weight ceilings",
        lead: "35 kg for the ordinary parcel, 5 kg for the book packet",
        body: [
          "The maximum weight of an inland parcel is 35 kg, subject to the parcel class rules and train capacity. For book packets and printed papers sent as parcels the limit is 5 kg — the concessional lane's own ceiling.",
          "Special services carry their own limits: the premium parcel products publish their own terms, and the counter reads them from the current instructions rather than from the 35 kg rule.",
        ],
        points: [
          "Ordinary inland parcel — up to 35 kg",
          "Book packet — up to 5 kg",
          "Special services — their own prescribed limits",
        ],
        source: "PO Guide Part I, Section II — Clauses 142-146",
        origin: "book",
      },
      {
        kind: "definition",
        term: "Girth",
        text: "The measurement round a parcel at its thickest part, taken at right angles to its length. The size rule adds the girth to the length: the two together may not exceed 1.5 metres.",
        source: "PO Guide Part I, Section II — Clause 149",
      },
      {
        kind: "concept",
        title: "The two tape tests",
        lead: "No single side over 1 metre, and length plus girth within 1.5 metres",
        body: [
          "The size rule hides two separate tape tests, and a parcel must pass both. First, no one dimension — length, breadth or depth — may exceed 1 metre. Second, the length added to the girth must not exceed 1.5 metres.",
          "A long, thin box can fail the second test while passing the first, and a squat box the reverse. A parcel 0.8 m on its longest side and 0.6 m round at its thickest passes both — 0.8 m under the metre bar, 1.4 m under the length-plus-girth bar. An oversize parcel is refused, or travels only under the special arrangements the Department makes for bulk and outsized consignments.",
        ],
        points: [
          "Test one — no dimension over 1 metre",
          "Test two — length + girth not over 1.5 metres",
          "Girth — round the thickest part, at right angles to the length",
          "Oversize — refused, or special arrangements",
        ],
        source: "PO Guide Part I, Section II — Clause 149",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the thirty-six kilogram problem",
        text: "A machinery dealer brings a 36 kg carton of spares to the parcel counter. The counter assistant weighs it and shakes his head: the inland maximum for an ordinary parcel is 35 kg. The dealer has two lawful routes — split the consignment into two parcels, or move to Logistics Post, which carries bulk parcels and pieces above 35 kg under contract. He splits the carton and books two parcels the same afternoon. Lesson: 35 kg is the ceiling for an ordinary inland parcel — above it, split the load or contract it as Logistics Post.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — packing, addressing and what a parcel may not carry
  // ==========================================================================
  {
    heading: "Packing and addressing",
    source: "Syllabus topic · PO Guide Part I, Section II, Clauses 142-151",
    blocks: [
      {
        kind: "para",
        text: "Parcels are thrown, stacked and slid from counter to van to counter again, and the packing must survive all of it. The Guide prescribes the materials, adds a three-way code for fragile, liquid and perishable contents, and reserves the right to refuse whatever it cannot carry safely.",
      },
      {
        kind: "quote",
        label: "Packing of parcels",
        text: "Parcels must be packed in wood, hardboard, strong corrugated cardboard or stout canvas, strong enough to bear handling and stacking; liquids in double containers with absorbent material; fragile articles marked on all sides; perishables in ventilated packing; the Department may refuse inadequately packed parcels.",
        decode: "The counter is the last chance to catch a bad pack — once accepted, it is too late. The Department does not carry what it cannot carry safely.",
        source: "PO Guide Part I, Section II, Clauses 142-146",
      },
      {
        kind: "concept",
        title: "The standard packing rule and the address",
        lead: "Wood, hardboard, corrugated cardboard or stout canvas — and a complete address with PIN",
        body: [
          "Every parcel goes out in packing strong enough to bear handling and stacking — wood, hardboard, strong corrugated cardboard or stout canvas. The address must be legible and complete with the PIN code, and the sender's name and address must appear on the back of the parcel or on a separate slip inside it.",
          "Inadequate packing is itself ground for refusal. The counter that refuses a badly packed parcel today is preventing a damage claim next week.",
        ],
        points: [
          "Materials — wood, hardboard, strong corrugated cardboard, stout canvas",
          "Address — legible, complete, with PIN code",
          "Sender's name and address — on the back or on a slip inside",
          "Inadequate packing — ground for refusal",
        ],
        source: "PO Guide Part I, Section II",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Fragile, liquid and perishable — the packing code",
        lead: "Rigid and marked; double and absorbent; ventilated and short-distance",
        body: [
          "Fragile articles — glass, china, electronics — travel in rigid outer packing with cushioning inside, and 'FRAGILE' written boldly on every face, so that no handler can later claim he did not see the warning. Liquids travel only in double containers with absorbent material packed between the two, so that a break soaks the packing and not the mail around it.",
          "Perishables such as fruit and plants are accepted in ventilated packing and only for short-distance transmission; meat and fish are restricted to short-distance parcel post. The mail bag has no refrigerator — the faster the goods spoil, the shorter the journey allowed.",
        ],
        points: [
          "Fragile — rigid outside, cushioned inside, 'FRAGILE' on all faces",
          "Liquids — double containers with absorbent material between",
          "Perishables — ventilated packing, short distances only",
        ],
        source: "PO Guide Part I, Section II — Clause 151",
        origin: "book",
      },
      {
        kind: "concept",
        title: "What a parcel may not carry",
        lead: "The prohibited list applies in full — and the counter checks before booking",
        body: [
          "The general list of prohibited articles applies to parcels exactly as to the letter mail: explosives, acids, narcotics and live animals cannot travel. The counter assistant verifies the contents before accepting a parcel — the first check of the booking ritual, and one more reason a parcel can never simply be dropped into a letterbox.",
          "The list is short but absolute, and it is examined as a straight question: name the articles prohibited in parcel post.",
        ],
        points: [
          "Prohibited — explosives, acids, narcotics, live animals",
          "Contents verified at the counter before booking",
        ],
        source: "PO Guide Part I, Section II — Parcel Post",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — twelve jars of pickle",
        text: "A home entrepreneur presents twelve glass jars of pickle, each wrapped only in newspaper. The parcel counter refuses them: glass and liquids need double containers with absorbent material, and the box must be strong enough to be stacked. She returns the next day with each jar sealed in polythene, nested in absorbent padding, inside a strapped corrugated box marked 'FRAGILE' on all sides. Booked as first-class parcels, they ride the passenger train and reach Chennai intact. Lesson: adequate packing is a condition of booking, not a courtesy — the counter's refusal today prevents a claim tomorrow.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — postage, booking and transmission
  // ==========================================================================
  {
    heading: "Postage, booking and transmission",
    source: "Syllabus topic · PO Guide Part I, Section II, Clauses 155-157",
    blocks: [
      {
        kind: "para",
        text: "From the counter the parcel enters a separate stream — its own register, its own stouter bags, its own carriage on the passenger train's guard's van or the road mail van. The postage is fixed before anything moves, by weight and by distance together.",
      },
      {
        kind: "concept",
        title: "Postage — weight slab by distance slab",
        lead: "The fare is fixed the way a train ticket is: heavier and farther costs more",
        body: [
          "Parcel postage is chargeable by weight slabs and distance slabs as prescribed in the rate pamphlet the Directorate publishes — 500-gram slabs for first class parcels and 1-kilogram slabs for second class. The distance slabs run from local up through the wider circles, and the pamphlet is revised periodically.",
          "Postage, and any registration or insurance fee, must be prepaid: there is no postage-due option for parcels except in the special value-payable cases. Distance and weight together fix the fare, exactly like a train ticket.",
        ],
        points: [
          "Postage = weight slab x distance slab",
          "First class — 500 g slabs; second class — 1 kg slabs",
          "Rates — the Directorate's parcel rate pamphlet, revised periodically",
          "Postage always prepaid",
        ],
        source: "PO Guide Part I, Section II — Clause 157",
        origin: "book",
      },
      {
        kind: "quote",
        label: "Clause 156 — Booking of parcels",
        text: "Every parcel must be presented at the counter of a post office; it shall not be posted in a letterbox. The parcel is weighed on the parcel scale, entered in the Parcel Register, and a receipt (Form CP-3) bearing a unique parcel number is issued to the sender.",
        decode: "No letterbox on earth fits a parcel, and none may legally receive one. The counter ritual — weigh, enter, receipt — is what makes a parcel accountable from the first minute.",
        source: "PO Guide Part I, Section II — Clause 156",
      },
      {
        kind: "steps",
        title: "The counter ritual",
        items: [
          {
            title: "Presented at the parcel counter",
            text: "Packed, addressed and open to verification — never posted in a letterbox, and never booked unseen.",
          },
          {
            title: "Contents, size and weight checked",
            text: "No prohibited articles; the two tape tests on the size; the parcel scale for the weight.",
          },
          {
            title: "Postage calculated",
            text: "The weight slab is read against the distance slab in the rate pamphlet.",
          },
          {
            title: "Postage paid and affixed",
            text: "Stamps or a franked impression — the payment is complete before the parcel moves.",
          },
          {
            title: "Entered in the Parcel Register",
            text: "The parcel takes a unique parcel number and the sender receives the CP-3 receipt.",
          },
          {
            title: "Labelled and bagged",
            text: "A destination label is fixed and the parcel is dispatched in a parcel bag, separate from the letter mail.",
          },
        ],
        source: "PO Guide Part I, Section II — Clauses 156-157",
      },
      {
        kind: "concept",
        title: "Transmission — the stouter bags",
        lead: "Parcel bags, never letter bags; the guard's van or the road mail van",
        body: [
          "Parcels travel in separate parcel bags, stouter than the letter mail's, made of canvas with steel-strapped edges, each bag labelled for its destination parcel office. At transit offices the parcels are sorted by destination and re-bagged for the next leg.",
          "Parcels generally travel by passenger train, in the guard's van, or by road in the mail van. They are never mixed with the letter mail — the weight and the handling are different worlds.",
        ],
        points: [
          "Separate, stouter canvas parcel bags with steel-strapped edges",
          "Bag label — the destination parcel office",
          "Sorted and re-bagged at transit offices",
          "Passenger train guard's van, or road mail van",
        ],
        source: "PO Guide Part I, Section II — Parcel Post",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch09-parcel-journey" },
      {
        kind: "concept",
        title: "Special parcel services — speed, scale and commerce",
        lead: "Express Parcel Post, Logistics Post and Cash-on-Delivery",
        body: [
          "Beyond the ordinary parcel stand three premium doors, each answering a different business need. Express Parcel Post offers time-bound delivery — typically one to two days between metros — at a higher rate: speed. Logistics Post carries bulk parcels — pieces above 35 kg, or bulk quantities — under contract: scale.",
          "Cash-on-Delivery (COD) answers commerce: the postman collects the price of the goods before handing the parcel over, so the seller's money and the buyer's goods cross at the same door.",
        ],
        points: [
          "Express Parcel Post — time-bound delivery at higher rates",
          "Logistics Post — bulk parcels and pieces above 35 kg, under contract",
          "COD — the postman collects the price before handing over",
        ],
        source: "PO Guide Part I — Parcel Post / Business services",
        origin: "book",
      },
    ],
  },

  // ==========================================================================
  // SECTION 5 — delivery, retention and compensation (the closing rules)
  // ==========================================================================
  {
    heading: "Delivery, retention and compensation",
    source: "Syllabus topic · PO Guide Part I, Section II, Clauses 142-160",
    blocks: [
      {
        kind: "para",
        text: "A parcel may travel ordinary, registered, insured or value-payable, and the cover bought at booking decides what its sender collects if it is lost. At the destination the parcel leaves the system one of two ways — across the counter, or at the addressee's door — and if nobody claims it, the clock of the retention rule starts running.",
      },
      {
        kind: "concept",
        title: "Delivery — the counter or the door",
        lead: "Present the receipt at the parcel counter, or pay the fee and the postman brings it",
        body: [
          "Parcels are delivered either at the parcel counter of the destination office — the addressee or his agent presents the parcel receipt and collects the parcel — or at the addressee's address by the parcel postman, for which an additional delivery fee is charged.",
          "Two ways out of the system, and both are accounted: the counter against the receipt, the doorstep against the postman's book.",
        ],
        points: [
          "At the parcel counter — against the CP-3 receipt",
          "At the door — by the parcel postman, for an additional delivery fee",
        ],
        source: "PO Guide Part I — Parcel Post",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Retention — the 7-and-15 clock",
        lead: "Second intimation after 7 days; return to sender after 15",
        body: [
          "If a parcel is not collected, a second intimation is sent after 7 days. If it is still unclaimed after 15 days from arrival, the parcel is returned to the sender as 'Unclaimed'.",
          "The clock keeps parcel offices from being choked with goods nobody comes for — and its two figures are examined relentlessly. A parcel arriving on the 1st of June goes back around the 16th if nobody claims it.",
        ],
        points: [
          "Second intimation — after 7 days",
          "Return to sender — after 15 days from arrival, as 'Unclaimed'",
        ],
        source: "PO Guide Part I, Section II — Clause 160",
        origin: "book",
      },
      {
        kind: "quote",
        label: "Parcel compensation",
        text: "For ordinary parcels the compensation for loss is limited (up to Rs 1,000 on production of the receipt); insured parcels are compensated to their declared value; value-payable parcels are automatically insured up to the value-payable amount.",
        decode: "One loss, three levels of recovery — the cover you bought at booking decides what you collect. An ordinary parcel ticket is not an insurance policy.",
        source: "PO Guide Part I — Parcel Post",
      },
      {
        kind: "concept",
        title: "One loss, three levels of recovery",
        lead: "Ordinary up to Rs 1,000; insured to the declared value; value-payable deemed insured",
        body: [
          "An ordinary parcel is not insured: compensation for its loss is limited to Rs 1,000, and only on production of the receipt. An insured parcel is compensated to its full declared value. A value-payable parcel is deemed insured up to the value-payable amount, automatically.",
          "Full cover, in short, is never the default — it is bought, at the counter, by declaring the value and paying the insurance fee of one per cent on it.",
        ],
        points: [
          "Ordinary parcel — up to Rs 1,000 on the receipt",
          "Insured parcel — the declared value",
          "Value-payable parcel — auto-insured up to the value-payable amount",
        ],
        source: "PO Guide Part I — Parcel Post",
        origin: "book",
      },
      { kind: "stats" },
      {
        kind: "callout",
        tone: "exam",
        title: "The examiner's parcel paper — the traps that repeat",
        text: "Three weights, never confused: 35 kg (parcel), 5 kg (book packet as parcel), 2 kg (letter). Two sizes, never swapped: 1 metre for any ONE dimension, 1.5 metres for LENGTH + GIRTH. Parcels are never posted in a letterbox. The pairs stay locked: first class = passenger train + 500 g slabs; second class = goods train + 1 kg slabs. Retention: second intimation at 7 days, but 15 — not 7 — ends the story. And the parcel receipt is CP-3, never FR-1 and never V-1.",
      },
    ],
  },
];
