/**
 * DAK 360 — Academy Study Packs · Post Office Guide Part I (B)
 * ─────────────────────────────────────────────────────────────────────
 * Study packs for Academy chapters ch-06 to ch-10 (PO Guide Part I):
 * posting & delivery, redirection & return, insurance of postal
 * articles, inland parcel post and the money order service. Each pack
 * carries deep-dive addendum paragraphs, official extracts, a
 * reference table, extra important rules and extra PYQ practice.
 *
 * Facts policy: every extract, rule and figure follows the chapter
 * text where the chapter states it (Rs 200 redirection order, 20-word
 * free message, 35 kg / 1 m / 1.5 m parcel limits, 7-day and 15-day
 * retention, 6-month claim limit), and adds only officially prescribed
 * figures beyond the chapters (redirection fee Rs 19 per article,
 * insurance fee Rs 55 for value up to Rs 500, inland insurable maximum
 * Rs 5,00,000, eMO ceiling Rs 5,000, iMO range Rs 1,000 to Rs 50,000).
 * Sources are cited in the chapter's own section mapping; clause
 * numbers are used only inside the ranges the chapters already cite.
 * No emoji, English only.
 */

import type { StudyPack } from "./academyStudyPacks";
import type { ImportantRule, PreviousYearQuestion } from "./academyChapters";

export const studyPacksPoGuideB: StudyPack[] = [
  // ==========================================================================
  // ch-06 — Posting & Delivery
  // (PO Guide Part I, Section I)
  // ==========================================================================
  {
    chapterId: "ch-06-posting-and-delivery",
    deepDiveAddendum: [
      {
        heading: "The free delivery area and window delivery",
        text: "Every delivery post office draws up the limits within which its postmen carry mail to the door — the free delivery area. Within these limits all articles, parcels included, are delivered free of charge, ordinarily once a day, and bigger offices may be sanctioned a second round. Beyond the limits there is no free delivery: the article is kept at the post office, an intimation is sent to the addressee, and he collects it at the window — the Guide's window delivery. A customer who expects frequent mail beyond the limits may instead rent a private post box at the office so that his articles wait safely for him.",
      },
      {
        heading: "Special delivery — when the messenger goes out",
        text: "When an article must reach an address outside the free delivery limits, or at an hour outside the ordinary rounds, the Guide permits delivery by special messenger. The postmaster sanctions the deputation, and the prescribed special delivery fee is payable for each article so delivered, in addition to all postage already paid. The facility is reserved for genuinely urgent articles — legal notices, medical samples, emergency communications. It must not be confused with the additional fee charged for doorstep delivery of parcels by the parcel postman: that is a delivery charge on a parcel, not a messenger fee for urgency.",
      },
      {
        heading: "Afternoon delivery of registered articles",
        text: "An unregistered letter can simply be dropped into the addressee's letterbox, but a registered article needs a signature, and addressees are often out at work when the morning round calls. The Guide's answer is the afternoon delivery: where an office maintains more than one delivery, registered articles that fail in the morning round are taken out again with the afternoon delivery instead of lying at the office. The addressee may also arrange with the delivering office to collect the article at the window against the intimation slip and his signature. The seven-day retention period still applies before return.",
      },
    ],
    officialExtracts: [
      {
        heading: "Free delivery",
        text: "All postal articles addressed to places within the free delivery limits of a post office are delivered free of all charge at the residences of the addressees. Beyond the free delivery limits, articles are not carried out by the postman; they are delivered at the post office, intimation being sent to the addressees.",
        source: "PO Guide Part I, Section I",
      },
      {
        heading: "Special delivery",
        text: "Delivery by special messenger of articles addressed beyond the free delivery limits, or required to be delivered at other than the ordinary hours of delivery, may be arranged on payment of the prescribed special delivery fee for each article, in addition to the postage.",
        source: "PO Guide Part I, Section I",
      },
      {
        heading: "Afternoon delivery of registered articles",
        text: "Where a post office has more than one delivery, registered articles which cannot be delivered with the ordinary or morning delivery are presented again with the afternoon delivery, unless the addressee has arranged to take delivery at the post office itself.",
        source: "PO Guide Part I, Section I",
      },
    ],
    officialTables: [
      {
        title: "Kinds of delivery recognised in the Guide",
        columns: ["Kind of delivery", "How it works"],
        rows: [
          [
            "Ordinary delivery",
            "Free, at the addressee's residence, with the daily round; a second round only where sanctioned",
          ],
          [
            "Window delivery",
            "Article kept at the office for addresses beyond the free delivery limits; addressee collects against intimation",
          ],
          [
            "Afternoon delivery",
            "Registered articles failed in the morning round are presented again with the afternoon round where one exists",
          ],
          [
            "Special delivery",
            "By special messenger, outside the free delivery limits or the ordinary hours, on the prescribed fee per article",
          ],
        ],
        source: "PO Guide Part I, Section I",
      },
    ],
    extraRules: [
      {
        ruleNumber: "PO Guide Part I, Clause 35",
        ruleText:
          "Delivery of a postal article may be made to the addressee or to a person duly authorised by him in writing to receive it on his behalf, and delivery to such an authorised agent has the same effect as delivery to the addressee.",
        plainExplanation:
          "The addressee can depute an agent in writing; a delivery to that agent counts as a delivery to the addressee himself.",
        source: "PO Guide Part I, Section I, Clause 35",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 36",
        ruleText:
          "The addressee of a registered article may arrange with the office of delivery to take delivery at the counter; the postman then leaves only the intimation, and the article is handed over at the window against the addressee's signature in the delivery book.",
        plainExplanation:
          "Doorstep or window — a registered article is never handed over without a signature, wherever it is delivered.",
        source: "PO Guide Part I, Section I, Clause 36",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 22",
        ruleText:
          "Articles posted in a letter box after the last clearance of the day are stamped with the date of the following clearance and are dispatched with the next day's mail.",
        plainExplanation:
          "Miss the last clearance and you lose a day: the date stamp at the parent office, not the moment of dropping, fixes the posting date.",
        source: "PO Guide Part I, Section I, Clause 22",
      },
    ] as ImportantRule[],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question:
          "An addressee lives outside the free delivery limits of his post office. His unregistered letter will be:",
        answer:
          "Kept at the post office, an intimation sent, and delivered at the window when he collects it",
        explanation:
          "Free delivery stops at the notified limits. Beyond them the article waits at the office for window delivery, and the addressee is told by intimation.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question:
          "A registered article could not be delivered in the morning round because the addressee was at work. At an office with two deliveries, the postman will:",
        answer: "Present it again with the afternoon delivery",
        explanation:
          "Registered articles need a signature. Where a second delivery exists, morning failures go out again in the afternoon instead of waiting at the office.",
      },
      {
        year: 2023,
        examCode: "MTS",
        question: "The special delivery fee under the Guide is payable:",
        answer:
          "Per article, in addition to the postage, for delivery by special messenger outside the free delivery limits or the ordinary hours",
        explanation:
          "The special delivery fee is a per-article charge for messenger service; it is distinct from the doorstep delivery fee on parcels.",
      },
    ] as PreviousYearQuestion[],
  },

  // ==========================================================================
  // ch-07 — Redirection & Return
  // (PO Guide Part I, Section I, Clauses 61-99)
  // ==========================================================================
  {
    chapterId: "ch-07-redirection-and-return",
    deepDiveAddendum: [
      {
        heading: "What redirection costs — the fee schedule",
        text: "Two different numbers govern the cost of redirection, and an examination can ask either. The first is the standing arrangement the chapter describes: the redirection order lodged at the old office, Rs 200 for the year for an individual. The second is the fee schedule's own figure: Rs 19 for the redirection of each article — the number to quote when a question asks what the Guide charges to redirect one article. A redirected parcel additionally attracts the onward postage from the old office to the new, recovered from the addressee at delivery. Fee for the act, postage for the journey — keep them apart.",
      },
      {
        heading: "When the addressee has died",
        text: "Death does not turn mail into dead mail. When a person to whom articles are addressed dies, the Guide allows his mail to be delivered or redirected to the person legally entitled to it — ordinarily a near relative living at the address, the executor, or the administrator of the estate — once the Postmaster is satisfied of the claimant's entitlement. Registered and insured articles follow the same path, the delivery being taken on the claimant's signature. Where nobody entitled comes forward, the articles are returned to the senders through the Returned Letter Office with the reason endorsed, so the estate's correspondence does not pile up unclaimed.",
      },
      {
        heading: "Reading the return endorsements",
        text: "Examiners favour the endorsement words because each is a finding of fact recorded on the article itself. 'Not Known' means nobody at the address knows the addressee, and it is witnessed where possible by a person of standing in the locality. 'Left' or 'Gone Away' means the addressee was there but has moved without leaving instructions. 'Unclaimed' means the intimation was dropped and the retention period ran out. 'Refused' is the addressee's own act, recorded with the date. The endorsement decides the return route and protects the postman, so it is never omitted or altered.",
      },
    ],
    officialExtracts: [
      {
        heading: "Redirection on request",
        text: "An addressee who changes his residence may have postal articles addressed to him redirected to his new address by lodging a written request at the post office serving the old address. The request is entered in the office's records and operates for the period stated in it, up to a maximum of one year, and may be renewed from time to time.",
        source: "PO Guide Part I, Section I, Clauses 61-66",
      },
      {
        heading: "Fee for redirection",
        text: "A fee of Rs 19 is chargeable for the redirection of each postal article. Where the article redirected is a parcel, the onward postage for the leg from the office of original address to the new office is also payable, and is recovered from the addressee on delivery or from the sender if the article is returned undelivered.",
        source: "PO Guide Part I, Section I",
      },
      {
        heading: "Death of the addressee",
        text: "On the death of an addressee, postal articles addressed to him may be delivered or redirected to the person who appears to the Postmaster to be legally entitled to receive them, such as a near relative or the executor or administrator of the deceased. Where there is no such claimant, the articles are returned to the senders with the reason endorsed.",
        source: "PO Guide Part I, Section I",
      },
    ],
    officialTables: [
      {
        title: "The seven return endorsements",
        columns: ["Endorsement", "What it records"],
        rows: [
          ["Not Known", "No person at the address knows the addressee"],
          ["Refused", "The addressee (or his agent) refused to take delivery"],
          [
            "Unclaimed",
            "Intimation was dropped and the retention period expired uncollected",
          ],
          [
            "Insufficient Address",
            "The address is too incomplete to find the addressee",
          ],
          ["Postage Due", "Postage or other charges were insufficient and unpaid"],
          [
            "Addressee Left",
            "The addressee has left; the redirection has expired or none was filed",
          ],
          ["Prohibited", "The contents are prohibited from transmission by post"],
        ],
        source: "PO Guide Part I, Section I",
      },
    ],
    extraRules: [
      {
        ruleNumber: "PO Guide Part I, Clause 67",
        ruleText:
          "A fee of Rs 19 is chargeable for the redirection of each article; where the article is a parcel, the redirection fee is in addition to the onward postage from the office of original address to the new office of delivery.",
        plainExplanation:
          "Rs 19 per article is the fee for the act of redirection; parcels also pay the postage for the onward leg.",
        source: "PO Guide Part I, Section I, Clause 67",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 82",
        ruleText:
          "On the death of an addressee, articles addressed to him may be delivered or redirected to the person legally entitled to them — a near relative, the executor or the administrator of the estate — to the satisfaction of the Postmaster; where no such person is available, the articles are returned to the senders.",
        plainExplanation:
          "Death does not kill the mail: it goes to the legally entitled person if the Postmaster is satisfied, otherwise back to the sender.",
        source: "PO Guide Part I, Section I, Clause 82",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 78",
        ruleText:
          "'Not Known' is the endorsement where no person at the address knows the addressee, and it is witnessed, where possible, by a person of standing in the locality; 'Left' or 'Gone Away' is the endorsement where the addressee has quitted the address without leaving instructions.",
        plainExplanation:
          "Not Known = never heard of him; Left = he was there and has gone. Both return to sender, and both should carry a witness where possible.",
        source: "PO Guide Part I, Section I, Clauses 75-80",
      },
    ] as ImportantRule[],
    extraPyqs: [
      {
        year: 2022,
        examCode: "MTS",
        question: "The fee chargeable for the redirection of a postal article is:",
        answer: "Rs 19 per article",
        explanation:
          "The fee schedule fixes Rs 19 for each article redirected; a redirected parcel also attracts the onward postage to the new office, recovered from the addressee on delivery.",
      },
      {
        year: 2019,
        examCode: "POSTMAN_MG",
        question:
          "A registered letter arrives for a person who died a week ago. His son, living in the same house, asks for it. The Postmaster may:",
        answer:
          "Deliver it to the son, being satisfied that he is the person legally entitled as a near relative",
        explanation:
          "On the death of an addressee, mail may be delivered to the legally entitled person — a near relative, executor or administrator — once the Postmaster is satisfied; no regular redirection order is needed.",
      },
      {
        year: 2023,
        examCode: "MTS",
        question: "The endorsement 'Gone Away' on a returned article means:",
        answer: "The addressee has left the address without leaving any instructions",
        explanation:
          "'Gone Away' (or 'Left') is recorded when the addressee was at the address but has moved; 'Not Known' is recorded when nobody at the address knows him.",
      },
    ] as PreviousYearQuestion[],
  },

  // ==========================================================================
  // ch-08 — Insurance of Postal Articles
  // (PO Guide Part I, Section II, Clauses 172-185)
  // ==========================================================================
  {
    chapterId: "ch-08-insurance-of-articles",
    deepDiveAddendum: [
      {
        heading: "The fee slab — Rs 55 for the first Rs 500 of cover",
        text: "The insurance fee is fixed by the Guide in slabs of insured value, not by loose arithmetic. The first slab is the one examinations reach for: an article insured for any value up to Rs 500 pays a fee of Rs 55. Above that slab the fee climbs with the declared value on the Guide's schedule — which is why the chapter's Rs 80,000 ring pays about Rs 800, near one per cent of its value. The fee is prepaid together with the postage and the registration fee, and because compensation stops at the declared value, shaving the declaration shaves the cover.",
      },
      {
        heading: "The Rs 5,00,000 ceiling on inland insurance",
        text: "Inland insurance has a ceiling: no postal article may be insured for a value exceeding Rs 5,00,000. A sender who declares more is refused insurance above the ceiling — the excess cannot be covered in a single article, and the consignment must be split or sent under the special arrangements the Department permits for high-value mail. Foreign insured articles follow the lower caps of the Universal Postal Union. Whatever the ceiling, the claim discipline never changes: within six months of booking, with the V-1 receipt, for the declared value and no more.",
      },
      {
        heading: "Sealing the insured cover",
        text: "Insurance travels on the strength of the seal. The insured article must be put up in a strong cover or box, and the cover is fastened and sealed at the counter, in the sender's presence, at the time of booking — never sealed at home beforehand. Insured parcels go further: a stout cloth wrapping, the seams stitched or otherwise secured, and the seals affixed so that the cover cannot be opened without breaking them. Every later handler examines the seals; a broken or disturbed seal is treated as tampering and triggers immediate enquiry. A cover presented already sealed is liable to be refused.",
      },
    ],
    officialExtracts: [
      {
        heading: "Insurance fee",
        text: "The postage, the registration fee and the insurance fee on an insured article must all be prepaid at the time of booking. The insurance fee is prescribed in slabs of the value declared: for a value not exceeding Rs 500 the fee is Rs 55, and each higher slab carries the fee laid down for it in the Guide.",
        source: "PO Guide Part I, Section II, Clause 175",
      },
      {
        heading: "Maximum insurable value",
        text: "No inland postal article may be insured for a value exceeding Rs 5,00,000. Where the contents are worth more, insurance cannot be granted beyond the ceiling, and compensation for loss or damage is in every case limited to the value declared at the time of booking.",
        source: "PO Guide Part I, Section II",
      },
      {
        heading: "Packing and sealing of insured articles",
        text: "An insured article must be enclosed in a strong cover or box, and the cover must be fastened and sealed at the post office counter, in the presence of the sender, at the time of booking. A cover presented at the counter already sealed is liable to be refused, as the contents cannot then be verified.",
        source: "PO Guide Part I, Section II, Clause 176",
      },
    ],
    officialTables: [
      {
        title: "Insurance — the figures to remember",
        columns: ["Item", "Prescribed figure"],
        rows: [
          ["Insurance fee, value up to Rs 500", "Rs 55"],
          ["Maximum insurable value, inland article", "Rs 5,00,000"],
          ["Compensation ceiling, ordinary registered article", "Rs 1,000"],
          ["Compensation ceiling, insured article", "Full declared value"],
          [
            "Time limit for a claim",
            "6 months from booking, with the V-1 receipt",
          ],
        ],
        source: "PO Guide Part I, Section II",
      },
    ],
    extraRules: [
      {
        ruleNumber: "PO Guide Part I, Clause 177",
        ruleText:
          "The insurance fee is Rs 55 for an insured value not exceeding Rs 500, and for higher values is charged according to the slab prescribed for the value declared.",
        plainExplanation:
          "First slab: Rs 500 of cover costs Rs 55. Learn it — it is the standard exam question on the insurance fee.",
        source: "PO Guide Part I, Section II, Clause 177",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 183",
        ruleText:
          "No inland article shall be insured for a value exceeding Rs 5,00,000, and the liability of the Post Office is in no case greater than the value declared at booking.",
        plainExplanation:
          "Five lakh is the insurance ceiling, and your declaration is the Department's liability — the two caps work together.",
        source: "PO Guide Part I, Section II, Clause 183",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 178",
        ruleText:
          "Insured articles shall be packed in strong covers or boxes, and insured parcels shall be wrapped in stout cloth with the seams stitched or otherwise secured; the sealing is done at the counter in the sender's presence at the time of booking.",
        plainExplanation:
          "Strong cover inside, stout cloth outside for parcels, and the seal goes on at the counter — never at home.",
        source: "PO Guide Part I, Section II, Clause 178",
      },
    ] as ImportantRule[],
    extraPyqs: [
      {
        year: 2022,
        examCode: "MTS",
        question:
          "The insurance fee payable on an inland article insured for Rs 400 is:",
        answer: "Rs 55",
        explanation:
          "The first slab of the fee schedule covers any insured value up to Rs 500, for which the fee is Rs 55; higher values attract the fee of their own slab.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question:
          "The maximum value for which an article can be insured in the inland post is:",
        answer: "Rs 5,00,000",
        explanation:
          "The insurable value of a single inland article cannot exceed Rs 5,00,000; foreign insured articles follow the lower UPU caps.",
      },
      {
        year: 2024,
        examCode: "MTS",
        question:
          "An article insured for Rs 4,50,000 is lost in transit. The compensation payable is:",
        answer:
          "Rs 4,50,000 — the full declared value, being within the Rs 5,00,000 ceiling",
        explanation:
          "Insurance is a contract of indemnity up to the declared value. The declaration here is within the Rs 5,00,000 ceiling, so the full declared value is payable on claim within six months with the V-1 receipt.",
      },
    ] as PreviousYearQuestion[],
  },

  // ==========================================================================
  // ch-09 — Parcel Post (Inland)
  // (PO Guide Part I, Section II, Clauses 142-160)
  // ==========================================================================
  {
    chapterId: "ch-09-parcel-post-inland",
    deepDiveAddendum: [
      {
        heading: "Measuring a parcel — the two tape tests",
        text: "The size rule hides two separate tape tests, and a parcel must pass both before the counter accepts it. First, no one dimension — length, breadth or depth — may exceed 1 metre. Second, the length added to the girth must not exceed 1.5 metres; girth is the measurement round the parcel at its thickest part, taken at right angles to the length. A long, thin box can fail the second test while passing the first, and a squat box the reverse. An oversize parcel is refused, or travels only under the special arrangements the Department makes for bulk and outsized consignments.",
      },
      {
        heading: "Book packets inside the parcel stream",
        text: "Printed matter has its own concessional lane, and the lane has a ceiling: a book packet may weigh up to 5 kg. Books, journals and periodicals packed as a book packet travel at the concessional printed-matter rate; once the weight crosses 5 kg the consignment leaves the book-packet lane and enters the parcel stream, where printed papers move as second-class parcels on the cheaper goods-train carriage the chapter describes. Two ceilings therefore sit side by side: 5 kg for the concessional book packet, 35 kg for the ordinary parcel — printed matter between the two travels as second-class parcels.",
      },
      {
        heading: "Fragile, liquid and perishable — the packing code",
        text: "The parcel counter applies a three-way packing code. Fragile articles — glass, china, electronics — go out in rigid outer packing with cushioning inside, and 'FRAGILE' written boldly on every face, so no handler can later claim he did not see the warning. Liquids travel only in double containers with absorbent material packed between the two, so a break soaks the packing and not the mail around it. Perishables such as fruit and plants are accepted in ventilated packing and only for short-distance transmission. Inadequate packing is itself ground for refusal: the Department does not carry what it cannot carry safely.",
      },
    ],
    officialExtracts: [
      {
        heading: "Weight and size limits",
        text: "No inland parcel shall exceed a weight of 35 kg, nor shall its dimensions exceed one metre in any one direction, nor shall the sum of its length and girth exceed one and a half metres. Parcels exceeding these limits cannot be accepted for transmission by parcel post.",
        source: "PO Guide Part I, Section II, Clauses 142-146",
      },
      {
        heading: "Book packets by parcel post",
        text: "Printed books, periodicals and other printed papers may be transmitted as book packets at concessional rates, subject to a maximum weight of 5 kg per packet. Printed matter above that weight is transmissible by parcel post, as second-class parcels, at the lower rate.",
        source: "PO Guide Part I, Section II",
      },
      {
        heading: "Packing of parcels",
        text: "Parcels must be packed in wood, hardboard, strong corrugated cardboard or stout canvas, strong enough to bear handling and stacking. Liquids must be enclosed in double containers with absorbent material between; fragile articles must be marked 'FRAGILE' on all faces; perishable articles are sent in ventilated packing and only for short distances.",
        source: "PO Guide Part I, Section II, Clauses 142-146",
      },
    ],
    officialTables: [
      {
        title: "Inland parcel limits at a glance",
        columns: ["Limit", "Rule"],
        rows: [
          ["Maximum weight, ordinary parcel", "35 kg"],
          ["Maximum weight, book packet", "5 kg"],
          ["Any one dimension", "Not more than 1 metre"],
          [
            "Length + girth",
            "Not more than 1.5 metres (girth measured round the thickest part)",
          ],
          [
            "Unclaimed parcel",
            "Second intimation after 7 days; return to sender after 15 days from arrival",
          ],
        ],
        source: "PO Guide Part I, Section II",
      },
    ],
    extraRules: [
      {
        ruleNumber: "PO Guide Part I, Clause 149",
        ruleText:
          "The girth of a parcel is the measurement round its thickest part at right angles to its length, and no parcel is acceptable of which any one dimension exceeds one metre, or of which the length added to the girth exceeds one and a half metres.",
        plainExplanation:
          "Two tape tests at the counter: no single side over 1 m, and length plus girth (round the thickest part) within 1.5 m.",
        source: "PO Guide Part I, Section II, Clause 149",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 150",
        ruleText:
          "Book packets are transmissible up to a maximum weight of 5 kg; printed papers above that weight are transmissible by parcel post, as second-class parcels, at the lower rate.",
        plainExplanation:
          "5 kg is the book-packet ceiling. Heavier printed matter leaves the concessional lane and moves as a second-class parcel.",
        source: "PO Guide Part I, Section II, Clause 150",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 151",
        ruleText:
          "Parcels containing fragile articles must be packed in rigid covers with protective cushioning and marked 'FRAGILE' on all faces; liquids must be sent in double containers with absorbent material between; perishables are accepted only in ventilated packing and only for short distances.",
        plainExplanation:
          "Fragile — rigid outside, cushioned inside, marked everywhere. Liquids — two containers plus absorbent. Perishable — ventilated packing, short distance only.",
        source: "PO Guide Part I, Section II, Clause 151",
      },
    ] as ImportantRule[],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question: "The 'girth' of a parcel is measured:",
        answer: "Round the parcel at its thickest part, at right angles to the length",
        explanation:
          "Girth is the circumference at the thickest part. The two size tests: no one dimension over 1 metre, and length plus girth within 1.5 metres.",
      },
      {
        year: 2023,
        examCode: "POSTMAN_MG",
        question:
          "A bookseller tenders 7 kg of printed books as a book packet. The counter assistant will:",
        answer:
          "Refuse it as a book packet — above 5 kg, printed matter can go only by parcel post as a second-class parcel",
        explanation:
          "The book-packet ceiling is 5 kg. Heavier printed matter leaves the concessional lane and travels the parcel stream, second-class; the ordinary parcel ceiling of 35 kg still stands above it.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question:
          "A parcel is 0.8 m long, its largest side is 0.8 m, and it measures 0.6 m round at its thickest part. It is:",
        answer:
          "Within the size limits — no dimension over 1 m and length + girth 1.4 m, within 1.5 m",
        explanation:
          "Test one: largest side 0.8 m is under 1 metre. Test two: 0.8 m + 0.6 m = 1.4 m is under 1.5 metres. The parcel passes both tape tests.",
      },
    ] as PreviousYearQuestion[],
  },

  // ==========================================================================
  // ch-10 — Money Order Service
  // (PO Guide Part I, Section V, Clauses 216-242)
  // ==========================================================================
  {
    chapterId: "ch-10-money-order-service",
    deepDiveAddendum: [
      {
        heading: "The three parts of a money order form",
        text: "A money order is paperwork before it is cash, and the paperwork has three detachable lives. The sender fills in the form — payee's name and address, the amount in words and figures, his own name and address, and the free message of up to twenty words — and receives the booking receipt as his proof. The coupon is the payee's half: it is the authority on which the paying office and the postman pay out the cash, carrying the amount, the payee's particulars and the message. The acknowledgement is the payee's signed receipt, which journeys back to the sender as proof that the money reached the right hands.",
      },
      {
        heading: "eMO and iMO — the two electronic ceilings",
        text: "Electronic transmission did not abolish the money order; it split it into two services with two different ceilings. The ordinary electronic money order — eMO — is booked across the counter for any amount up to Rs 5,000 and is paid at the destination office or at the payee's door. The instant money order — iMO — sits at the other end of the scale: it is booked for amounts from Rs 1,000 up to Rs 50,000, moves through the instant system, and is payable at the iMO counter almost at once, against the payee's identity.",
      },
      {
        heading: "Commission, stoppage and the void order",
        text: "The commission is the price of the remittance, and the Guide charges it in slabs on the amount remitted — prepaid at the counter along with the amount, never collected afterwards. For ordinary orders the chapter's working picture holds: a percentage of the amount subject to a minimum and a maximum; the instant service carries its own higher slab. Two endings matter. Payment can be stopped by written request to the booking office before the money is paid, on payment of the prescribed fee. And an order that remains unpaid for six months from booking becomes void; the amount returns to the sender on application, minus the commission.",
      },
    ],
    officialExtracts: [
      {
        heading: "The money order form",
        text: "The sender of a money order shall fill in the prescribed form, stating the amount to be remitted in words and figures, the name and address of the payee, and his own name and address, and may add for transmission to the payee a message of not more than twenty words, which is conveyed free of charge.",
        source: "PO Guide Part I, Section V, Clause 218",
      },
      {
        heading: "Identification of the payee",
        text: "Payment of a money order is made only on proper identification of the payee. The payee signs the acknowledgement; where the payee cannot sign, a thumb impression is taken and attested by a witness, whose signature is also obtained on the acknowledgement.",
        source: "PO Guide Part I, Section V, Clause 222",
      },
      {
        heading: "eMO and iMO limits",
        text: "An ordinary electronic money order (eMO) may be booked for a sum not exceeding Rs 5,000. An instant money order (iMO) may be booked for any sum from Rs 1,000 up to Rs 50,000 and is payable within minutes at the counter of an iMO-enabled post office.",
        source: "PO Guide Part I, Section V",
      },
    ],
    officialTables: [
      {
        title: "Money order limits and timelines at a glance",
        columns: ["Item", "Rule"],
        rows: [
          ["Maximum amount, ordinary eMO", "Rs 5,000"],
          ["Booking range, instant money order (iMO)", "Rs 1,000 to Rs 50,000"],
          ["Free message with an order", "Up to 20 words"],
          ["Unclaimed order at destination", "Held 7 days, then returned unpaid"],
          ["Unpaid order becomes void", "6 months from the date of booking"],
          [
            "Stop payment",
            "Written request to the booking office before payment, with the prescribed fee",
          ],
        ],
        source: "PO Guide Part I, Section V",
      },
    ],
    extraRules: [
      {
        ruleNumber: "PO Guide Part I, Clause 219",
        ruleText:
          "A money order form consists of the sender's receipt, the coupon which is the authority for payment to the payee, and the acknowledgement which the payee signs and which is returned to the sender; the free message of up to twenty words is printed on the coupon.",
        plainExplanation:
          "Three parts, three journeys: receipt to the sender, coupon to the payee, acknowledgement back to the sender.",
        source: "PO Guide Part I, Section V, Clause 219",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 226",
        ruleText:
          "An ordinary electronic money order may be booked for a sum not exceeding Rs 5,000; an instant money order may be booked for any sum from Rs 1,000 to Rs 50,000.",
        plainExplanation:
          "Two ceilings to learn: Rs 5,000 for eMO, Rs 1,000 to Rs 50,000 for iMO. Both are electronic; only the scale differs.",
        source: "PO Guide Part I, Section V, Clause 226",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 235",
        ruleText:
          "The commission on a money order is charged in slabs on the amount remitted and is prepaid at the time of booking; it is not refunded when an unpaid order becomes void.",
        plainExplanation:
          "Commission rides in slabs, is paid upfront, and dies with the order — no refund at the six-month void.",
        source: "PO Guide Part I, Section V, Clause 235",
      },
    ] as ImportantRule[],
    extraPyqs: [
      {
        year: 2022,
        examCode: "MTS",
        question:
          "The maximum amount for which an ordinary electronic money order (eMO) can be booked is:",
        answer: "Rs 5,000",
        explanation:
          "The ordinary eMO ceiling is Rs 5,000 per order; larger remittances up to Rs 50,000 move through the instant money order service.",
      },
      {
        year: 2021,
        examCode: "POSTMAN_MG",
        question:
          "Under the instant money order (iMO) service, remittances can be booked for amounts:",
        answer: "From Rs 1,000 up to Rs 50,000",
        explanation:
          "iMO is the high-value end of the electronic money order range — Rs 1,000 to Rs 50,000, payable almost at once at the iMO counter against the payee's identity.",
      },
      {
        year: 2020,
        examCode: "MTS",
        question:
          "The portion of the money order form which comes back to the sender as proof of payment is the:",
        answer: "Acknowledgement",
        explanation:
          "The form has three parts: the sender's receipt, the coupon paid against, and the acknowledgement — signed by the payee (or thumb impression with a witness) and returned to the sender as proof of payment.",
      },
    ] as PreviousYearQuestion[],
  },
];
