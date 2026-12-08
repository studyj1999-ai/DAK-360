import type { ChapterSection } from "./academyChapters";

/**
 * DAK 360 — the v1.18 authored sections: the second textbook layer.
 * ─────────────────────────────────────────────────────────────────────
 * The twenty-three sections written for the final fourteen thin topics
 * of the MTS / Postman / Mail Guard syllabus map — ten recall drills and
 * thirteen explanations. Extracted to their own module so the syllabus
 * composer stays a readable size; every section is imported and wired
 * into its topic's picks in academySyllabusMts.ts, exactly as the v1.16
 * and v1.17 sections there are wired.
 *
 * Facts policy: identical to the batches before it — every rule number,
 * form number and figure restates what the carrier blocks' sources
 * already teach (PO Guide Part I, the 2024 Regulations, Vol VI Part III
 * and Vol VII). The recall diagrams referenced by the drills live in the
 * topic-keyed packs of academyDiagramsSyllabusTopics.ts.
 */

/* ═════════════════════ Drill sections — the v1.18 second batch ═════════════════════
 * The ten topics that reached v1.17 with a rule carrier (and, for some,
 * an explanation) but no drill: the Guide's refusal, deceased-persons,
 * detention and rural-facilities topics; the sale of stamps, the receipts
 * for issued articles and the village postman of Vol VI; and the Vol VII
 * portfolio, mail abstract and A/B order topics. Same discipline as the
 * v1.16 drills: one framing para, one topic-keyed recall diagram, one
 * exam callout that compresses the flips — never a restatement of the
 * rule carrier above it. */

export const refusalDrillSection: ChapterSection = {
  heading: "Take it or refuse it — the two doors of Clause 50",
  source: "PO Guide Part I, Clauses 50–53 · Regulations, 2024, regulations 62–63",
  packChapterId: "mts-p2-guide-b-refusal",
  blocks: [
    {
      kind: "para",
      text: "The examiner writes this topic as a fork: at every door where money is due the addressee stands at one of two doors — accept and pay what is marked, or refuse and pay nothing. The two columns are the answer key; the callout carries the fine print of what happens after each choice.",
    },
    { kind: "diagram", diagramId: "guideb-accept-or-refuse" },
    {
      kind: "callout",
      tone: "exam",
      title: "The flips after the choice",
      text: "ACCEPTED, THEN UNPAID — the amount is recovered like a fine, and other articles to that person may be withheld until it is paid, except articles On India Government Service (Clause 52). MALICIOUS UNPAID MAIL — the Head of the Circle may remit the postage; Superintendents and First Class Postmasters up to Rs. 10 (Clause 53). INTERNATIONAL REFUSAL — the item goes back to the foreign post office, not to the RLO (regulation 62(3)). And the word 'Refused' is always written by the POSTMAN, ACROSS THE COVER.",
    },
  ],
};

export const deceasedDrillSection: ChapterSection = {
  heading: "The four gates of Clause 89 — one picture",
  source: "PO Guide Part I, Clause 89 · Regulations, 2024, regulations 51, 65(2)",
  packChapterId: "mts-p2-guide-f-deceased",
  blocks: [
    {
      kind: "para",
      text: "An article for a person who has died starts as an unclaimed article and reaches a near relative only if it passes all four gates of the postmaster's discretion. The flow carries the four gates in the order the rule sets them; the callout carries the examiner's own questions about them.",
    },
    { kind: "diagram", diagramId: "guidef-deceased-decision" },
    {
      kind: "callout",
      tone: "exam",
      title: "Who decides, and on what",
      text: "POSTMASTER — only when all four hold: uninsured, no apparent valuable property, no doubt of title, no counter-claimant or likelihood of dispute. HEAD OF THE CIRCLE — every other case, on application. Regulation 51 keeps the default: a dead person's item is treated as unclaimed and disposed of under regulation 65(2). Money orders of deceased payees are a separate treatment under Clause 230 — never answer them from Clause 89.",
    },
  ],
};

export const detentionDrillSection: ChapterSection = {
  heading: "Clause 90's waiting room — who waits, and where",
  source: "PO Guide Part I, Clause 90",
  packChapterId: "mts-p2-guide-g-detention",
  blocks: [
    {
      kind: "para",
      text: "The clause sorts every article into those the mails must never delay and those that may wait, and gives the waiting ones two different waiting rooms — one at the office of posting, one at the office of delivery. The tree fixes the sorting; the callout carries the two exceptions the examiner tests.",
    },
    { kind: "diagram", diagramId: "guideg-who-waits" },
    {
      kind: "callout",
      tone: "exam",
      title: "The exceptions write the paper",
      text: "REGISTERED NEWSPAPERS are never detained under this clause — the exclusion is express. PARCELS may be held at the office of posting for up to one day but are the exception to 'held over till the next delivery' at the office of delivery. LETTERS and the rest of the letter mail are what the clause protects — they are never held back for heavier mail.",
    },
  ],
};

export const ruralDrillSection: ChapterSection = {
  heading: "A registered letter booked on the road — Clause 91 as a process",
  source: "PO Guide Part I, Clause 91",
  packChapterId: "mts-p2-guide-h-rural-facilities",
  blocks: [
    {
      kind: "para",
      text: "The village postman's five facilities read as a list; the examiner asks them as a sequence at the door. The flow walks the one that needs every step in order — the registered letter booked on the road, from the farmer's hand to the office's dispatch — and the callout carries the figures that make the other four a one-mark answer each.",
    },
    { kind: "diagram", diagramId: "guideh-registered-on-the-road" },
    {
      kind: "callout",
      tone: "exam",
      title: "The five facilities, and the figures",
      text: "SELLS stamps and stationery of the more frequently used denominations. CARRIES the commonly required forms, acknowledgement forms among them. MONEY ORDER FORMS at ten paise each (the Guide's own figure). BOOKS registered letters and post cards tendered on the round — a receipt is issued every time. COLLECTS letters tendered for dispatch. The modern Guide adds the fourth generation of the same idea: savings bank transactions, pension and DBT disbursement, and money order booking — the village postman as counter, bank and pension window (see the village postman's portfolio in the next section).",
    },
  ],
};

export const saleOfStampsDrillSection: ChapterSection = {
  heading: "The imprest that never grows — Rule 109's cycle",
  source: "Postal Manual Vol VI Part III — earlier edition, Rule 109 · 2021 revision, Rule 113",
  packChapterId: "mts-p2-vol6-d-sale-of-stamps",
  blocks: [
    {
      kind: "para",
      text: "The stock of stamps in the postman's hands is government money wearing a different shape, and the rule keeps its value constant the way an imprest does: whatever goes out as stamps comes back as cash, and the cash is instantly exchanged for fresh stamps of the same value. The flow is the whole cycle in five steps.",
    },
    { kind: "diagram", diagramId: "vol6d-stamp-imprest-cycle" },
    {
      kind: "callout",
      tone: "exam",
      title: "Who supplies, who fixes, where it is receipted",
      text: "SUPPLIED BY the treasurer. AMOUNT FIXED BY the postmaster, per postman. RECEIPTED IN the memo of stamp advances, against the entry of the postman's name. THE EXCHANGE — money realised on the round is made over to the treasurer, who issues fresh forms and stamps EQUAL IN VALUE. And the 2021 revision note: no separate 'Sale of stamps' heading survives, but Rule 113 still routes the mail attendants' supplies through 'the rules governing similar supplies to postmen' — answer from Rule 109.",
    },
  ],
};

export const receiptsIssuedDrillSection: ChapterSection = {
  heading: "Three signatures, all in the postman's own words — Rule 92 as a sequence",
  source: "Postal Manual Vol VI Part III (2021), Rule 92",
  packChapterId: "mts-p2-vol6-h-receipts-for-articles",
  blocks: [
    {
      kind: "para",
      text: "Rule 92 is asked as a sequence: what the postman signs, what he writes in his own hand, and what the office does before the round can begin. The flow carries the signing ritual; the callout carries the form pair and the reason the totals are written in words.",
    },
    { kind: "diagram", diagramId: "vol6h-rounds-proof" },
    {
      kind: "callout",
      tone: "exam",
      title: "R.P. 33 or R.P. 8 — and why in words",
      text: "R.P. 33 carries the REGISTERED letter mail, R.P. 8 the PARCEL mail — where delivery slips are in use, the postman signs there and writes his entries BELOW THE LAST ENTRY. The totals — number of articles, parcel postage and customs duty, V.P. amounts — are written BY THE POSTMAN, IN WORDS, so a figure cannot be quietly altered; the same rule makes him attest any alteration the Assistant makes in a delivery slip. The money limits that cap what one bag may carry at all sit in the ladder above — the per-article Rs. 500 insured ceiling never moves.",
    },
  ],
};

export const villagePostmanDrillSection: ChapterSection = {
  heading: "Rule 89(5) at a glance — the book that proves the round",
  source: "Postal Manual Vol VI Part III (2021), Rule 89(5)",
  packChapterId: "mts-p2-vol6-r-village-postman",
  blocks: [
    {
      kind: "para",
      text: "The village postman's paperwork is two books and one condition: the postman's book every postman keeps, the visit book Ms. 86 that begins the moment the beat crosses village limits, and the receipt book that arrives only when the Superintendent directs it. The flow shows how the three arrive on the beat; the callout carries the pair the examiner swaps.",
    },
    { kind: "diagram", diagramId: "vol6r-visit-book-round" },
    {
      kind: "callout",
      tone: "exam",
      title: "The two books the examiner swaps",
      text: "Ms. 27, the POSTMAN'S BOOK (Rule 89), belongs to every postman — the e-M.O.s and accountable articles entrusted for the round, accounted for on return (the Postman's Book topic carries it). Ms. 86, the VISIT BOOK, belongs to the beat that runs beyond a single town or village — each village on the round signs it, proving the postman went there that day. The RECEIPT BOOK for registered articles of the letter mail is a third thing entirely: supplied only when the SUPERINTENDENT so directs.",
    },
  ],
};

export const portfolioDrillSection: ChapterSection = {
  heading: "Two containers, two custodies — Rules 21–22 for recall",
  source: "Postal Manual Vol VII, Ch. II, Rules 21–22",
  packChapterId: "mts-p2-vol7-b-portfolio",
  blocks: [
    {
      kind: "para",
      text: "The set's kit travels in two containers governed by different disciplines: the portfolio, locked and personal, and the sealed bag of the sweep-and-seal stock. The comparison carries the rules side by side; the callout carries the custody flip the examiner loves.",
    },
    { kind: "diagram", diagramId: "vol7b-two-containers" },
    {
      kind: "callout",
      tone: "exam",
      title: "The custody flips of Rule 22",
      text: "The custodian is the HEAD SORTING ASSISTANT OR MAIL GUARD — whoever commands the set, never 'the set' itself. The Department must provide the means of locking the portfolio BOTH at headquarters AND at the outstation; the box's designation — the section's name and the set's number — is painted on it. Both containers move with the set under A REMARK ON THE MAIL LIST, and those entries are never included in the total struck at the foot of the mail list. The books of Rule 21 travel inside the portfolio — the guidance book among them, which is where the B orders land (see the A and B order topic).",
    },
  ],
};

export const mailAbstractDrillSection: ChapterSection = {
  heading: "Balancing the abstract — Rule 46's working order",
  source: "Postal Manual Vol VII, Ch. II, Rules 39, 46",
  packChapterId: "mts-p2-vol7-e-mail-abstract",
  blocks: [
    {
      kind: "para",
      text: "The abstract is a balance sheet that must be proved before the day closes, and the Manual scripts its completion in a fixed order — due figures first, the trip's actuals next, the unusual last, and both parts balanced before the form leaves the set's hands. The flow is that order; the callout is the flip set around it.",
    },
    { kind: "diagram", diagramId: "vol7e-balance-the-abstract" },
    {
      kind: "callout",
      tone: "exam",
      title: "The abstract's four marks",
      text: "THE FORMS — M-42 rides the trains (a transit section), M-43 sits in the office (a mail office). THE TIMING — a section completes its abstract BEFORE ARRIVING AT THE TERMINAL STATION, a mail office before closing work for the day. THE BALANCE — under 'Mails' the forward bags received and dispatched agree; under 'Bags' every bag from every source agrees, after adding the bags in hand returned to the Record Office. THE DUE FIGURES — supplied by the Record Officer before the abstract is issued to the set. And the mail lists are stitched in order and attached to it.",
    },
  ],
};

export const ordersDrillSection: ChapterSection = {
  heading: "The order family's fixed addresses — one table",
  source: "Postal Manual Vol VII, Ch. V, Rules 137, 142",
  packChapterId: "mts-p2-vol7-l-a-and-b-orders",
  blocks: [
    {
      kind: "para",
      text: "Every order in the family has one fixed address, and the examiner's whole question is whether the candidate knows the address. The matrix is the address book; the callout carries the paperwork cycle that keeps the addresses current.",
    },
    { kind: "diagram", diagramId: "vol7l-order-family-addresses" },
    {
      kind: "callout",
      tone: "exam",
      title: "Copied, filed, corrected — and initialled",
      text: "B ORDERS are COPIED into the guidance book of each set concerned — only those sets — and the staff INITIAL each one in evidence of having understood it; the Record Officer answers for any omission or error. T.B. AND TOUR ORDERS are FILED separately in a guard file, indexed, and filed year-wise in a guard book in consecutive order of numbers. A ORDERS surface only in the CORRECTED SORTING LISTS — submitted on the day the train timings are revised, to the Superintendent and the Training Centre's Principal, corrected legibly in RED INK quoting the order's number and date, the Record Officer personally responsible. Cancellation remarks go under the Record Officer's signature across both the copies and the originals.",
    },
  ],
};

/* ═════════════════════ Explanation sections — the v1.18 second batch ════════════════════
 * The textbook layer for the fourteen topics that reached v1.17 as rule
 * carriers (or carriers with a drill) but without the explanation between
 * them: the five Guide topics of Paper II (refusal, change of address,
 * deceased persons, detention, rural facilities), three more of Vol VI
 * Part III (receipts for issued articles, the R.P. 53 book, the village
 * postman) and five of Vol VII (the portfolio, the mail abstract, the
 * Cage T.B., final duties, the A and B orders). The same editorial
 * standard as the first batch: connected paragraphs that explain why the
 * rule exists and how it works at the door, every fact from the sources
 * already quoted in the carrier blocks, foundations that live in another
 * topic cross-referenced there, never retaught here. */

export const refusalExplanationSection: ChapterSection = {
  heading: "Refuse or pay — the economics of the open hand",
  source: "PO Guide Part I, Clauses 50–53 · Regulations, 2024, regulations 62–63",
  blocks: [
    {
      kind: "para",
      text: "The rule of refusal rests on a simple boundary: the Post Office can carry, but it cannot compel. A bearing article is an offer at the addressee's door — postage due, a V.P. price, a customs charge — and the Guide leaves the addressee free to close his hand on nothing. Refusal costs the addressee nothing precisely because acceptance costs him everything marked on the article: the two halves of Clause 50 make one honest transaction, and the postman standing at the door is not a debt collector deciding who owes what. His part in the refusal is one physical act, fixed by regulation 62 — the word 'Refused' written across the cover, by the postman himself, so the office of posting can see at a glance why the article came back.",
    },
    {
      kind: "para",
      text: "What happens next follows the sender's interest, not the addressee's. An unclaimed or refused item returns at once, direct, to the office of posting for delivery back to the sender — the office of posting being where the sender can actually be found — and only when the sender cannot be traced there does the item move on to the Returned Letter Office. The order is practical: the sender learns fastest through the office he used, and the RLO is the last resort, not the first. An international item returns one step less — to the foreign post office, which alone knows the foreign sender's whereabouts (regulation 62(3)). The refusal of an addressee, in other words, starts the mail moving backwards along its own route.",
    },
    {
      kind: "para",
      text: "The clauses after refusal cover the man who wants the article without paying for it. Taking delivery binds him to the amount marked, and a complaint of overcharge must go to the postmaster of the delivery office before the article is opened — after the opening, the question becomes unanswerable (Clause 51; regulation 63). If he takes the article and still will not pay, the amount is recovered as if it were a fine, and other articles addressed to him may be withheld until it is paid — with one standing exception, articles On India Government Service, which are never caught in a private debt (Clause 52). And where the unpaid mail was maliciously sent — postage engineered to harass rather than to deliver — the Head of the Circle may remit it altogether, and Superintendents and First Class Postmasters up to Rs. 10 (Clause 53).",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the V.P. parcel at the door",
      text: "A V.P. parcel carrying Rs. 600 is offered; the addressee looks at the sender's name and shakes his head. The postman writes 'Refused' across the cover, brings the parcel back, and it travels to the office of posting for return to the sender — the addressee pays nothing, not even the V.P. charge, because he never accepted the article. Had he taken it in his hands and then refused, the Rs. 600 would be recoverable like a fine (the procedure for a V.P. addressee who will not pay is Rule 94(3)'s, in the instructions-for-delivery topic). The whole distinction turns on one moment — the article accepted or the article refused — which is why the examiner keeps returning to it.",
    },
  ],
};

export const changeOfAddressExplanationSection: ChapterSection = {
  heading: "The Department never guesses — why instructions move the mail",
  source: "PO Guide Part I, Clauses 72–73 · Regulations, 2024, regulation 69",
  blocks: [
    {
      kind: "para",
      text: "Redirection is the Department's half of a promise the customer must first make in writing. An office serving thousands of addresses cannot decide on its own that a letter for an old house should follow its owner; it redirects only on the addressee's express instructions, because only the addressee knows where he is going, whether the family follows him, and for how long the mail should trail behind. This topic — instruction regarding change of address — is therefore the customer's side of the handshake: what the customer must do for the machinery of the previous topic (redirection itself) to start turning. The Guide's requirements are few and each has a reason. The instructions are given in writing, at both offices — the one being left and the one being moved to — because the old office must know to forward and the new office must know what will arrive; the instructions may cover money orders too; and each change needs its own separate instructions, because a move is a new fact, not an amendment of the old one.",
    },
    {
      kind: "para",
      text: "The form of the instructions is where the examiner's questions live. They must be simple and direct — whether they apply to all articles, and to family members, should be said plainly — and complicated, conditional or tour-programme instructions are ignored altogether: an office cannot redirect on a set of ifs and routes it would need a lawyer to apply. The period is three months unless renewed, a limit that keeps the Department's obligation from becoming an eternal one; a person leaving India may specify a longer period, and regulation 69 of the 2024 Regulations keeps the three-month rule current today. Renewal is the customer's own act — an instruction that lapses leaves the mail behind, which is the customer's consequence to bear. And the border case is honest about its own limits: inland letter mail is redirected abroad only on express written instructions and if the foreign-post conditions are met, and an unpaid or underpaid inland packet goes abroad only when fully prepaid at the foreign rate (Clause 72(2)).",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the move to Pune",
      text: "A customer about to move from Solapur to Pune fills the change-of-address request at her delivery office before moving day, and again at the Pune office that will serve her new address — two offices, one written instruction, covering her articles and her family's. Three months later the redirection is still running only if she renewed it; had she moved again in between, the second move needed its own separate instructions. The postman's part is smaller than the customer's: when a letter for the old address reaches him with the redirection marking, he is executing a promise the customer wrote — the machinery of the redirection topic, powered by this one.",
    },
  ],
};

export const deceasedExplanationSection: ChapterSection = {
  heading: "Why 'unclaimed' is the default — the trust a dead address keeps",
  source: "PO Guide Part I, Clause 89 · Regulations, 2024, regulations 51, 65(2)",
  blocks: [
    {
      kind: "para",
      text: "An article addressed to a person who has died has not lost its addressee; it has lost the proof of its addressee. Delivery is an act of trust — the Department hands the article to the person the address names — and death ends that trust without ending the mail. The Guide's answer is to treat the article as unclaimed, because unclaimed is the honest description: nobody at that address holds the right, by name, to receive it. To hand a dead man's letter to whoever is standing in his house would be to deliver on occupancy instead of entitlement, and the postal trust does not run on occupancy. Regulation 51 of the 2024 Regulations keeps the same default, disposing of such items under regulation 65(2)'s unclaimed-item machinery.",
    },
    {
      kind: "para",
      text: "The discretion Clause 89 then gives the postmaster is narrow by design, and each of its four conditions closes one way the trust could leak. The article must be uninsured, because insurance declares a value and a value invites a succession the postmaster cannot adjudicate. It must not appear to contain valuable property, for the same reason unspoken. There must be no doubt of the applicant's title — a near relative who has applied or desires to receive — and there must be no counter-claimant or likelihood of dispute, because a delivery between disputants makes the Department a party to the dispute. Only when all four hold can the postmaster hand over the letter; every other case goes up to the Head of the Circle on application, where the question can be decided with the whole file rather than at the door.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the son and the ordinary letter",
      text: "A son at the family house asks for an ordinary letter addressed to his late father. Uninsured, nothing apparent of value, the son's title beyond doubt, no one contesting it — all four of Clause 89's conditions hold, and the postmaster may deliver it to him without more. Change one fact and the answer changes: the article is an insured packet, and the postmaster's discretion is gone — the application goes to the Head of the Circle. The examiner's method is exactly this: keep the default (unclaimed) and flip one condition at a time to see whether the candidate knows which condition moved.",
    },
  ],
};

export const detentionExplanationSection: ChapterSection = {
  heading: "Letters first — the priority the clause protects",
  source: "PO Guide Part I, Clause 90",
  blocks: [
    {
      kind: "para",
      text: "Clause 90 exists because mail is not equally urgent. A letter is a date-sensitive instrument — an interview call, a remittance advice, a court notice — whose value decays by the day; a book packet of catalogues or a sample parcel can arrive a day later and lose nothing. The clause therefore builds a priority into the transmission and delivery streams: where the heavier articles would delay the letters, the heavier articles wait. It is a rule about congestion — the office that cannot carry everything at once carries the urgent thing first — and its asymmetry is deliberate. The detention at the office of posting may not exceed one day, so a held book packet is never forgotten for a week; and at the office of delivery, the held-over articles (parcels excepted) wait only until the next delivery, not the next convenience.",
    },
    {
      kind: "para",
      text: "The two exclusions define the rule's edges. Registered newspapers are named out of the clause altogether — the press's mail moves on the ordinary stream regardless of congestion, a standing policy of the postal law toward newspapers. Parcels stand in the middle: they may be held back at the office of posting with the other heavy mail, but they are the exception to the held-over-until-next-delivery arrangement at the office of delivery — a parcel once out for delivery is delivered or returned, not parked. For the postman the rule is read at the shoulder-bag level: on a day the bag is full of book packets and there is one delivery left, the letters go out now and the book packets travel on the next delivery. Nothing in the clause lets him leave a letter behind to make room.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the crowded evening delivery",
      text: "The evening mail brings forty letters, a dozen book packets and three parcels, and the delivery window is short. The letters must go out on this delivery; Clause 90 lets the book packets be held over at the office till the next delivery, and the parcels too may be held at the office of posting on the dispatch side for up to a day — but the parcels are not candidates for the delivery-side holdover. The postman sorts accordingly: letters into the bag first, always, and the waiting room fills behind them.",
    },
  ],
};

export const ruralExplanationSection: ChapterSection = {
  heading: "The counter that walks — why the village needs the postman",
  source: "PO Guide Part I, Clause 91",
  blocks: [
    {
      kind: "para",
      text: "In a town the counter is a building with a queue; in a village the counter may be a day's walk away. That distance is the whole reason Clause 91 exists: the Department cannot shorten the road to the post office, so it sends the post office down the road. The village postman carries a small stock of the things a counter sells — postage stamps and stationery of the more frequently used denominations, the commonly required forms, acknowledgement forms among them, and money order forms at ten paise each — so the ordinary postal errand never needs a journey. The stock is deliberately small and deliberately common: it is the counter's fastest-moving shelf, not the counter itself, and what the village needs weekly travels while what it needs rarely waits for the visit to town.",
    },
    {
      kind: "para",
      text: "The other two facilities complete the counter in both directions. A registered letter or a post card tendered to the village postman on the round is booked there, at the field, and a receipt is issued for it — the receipt being the thing that turns a promise into a transaction — and letters tendered for dispatch are collected, which is the counter's inbound half. Taken together, the five facilities (sell, carry, issue, book, collect) make the postman the only officer of the Department many villagers ever meet. The Guide's modern line extends the same idea to money — savings bank transactions accepted at the doorstep, pension and DBT payments disbursed, money orders booked — and that fuller portfolio is the next section's subject. The stocks themselves belong to different men under different rules, a distinction the supply-of-forms topic draws in full (Rule 88's V.P. forms beside this clause); here it is enough that the counter travels because the customer cannot.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the farmer and the registered letter",
      text: "A farmer meets the village postman on the road with a registered letter ready for dispatch. He does not hear 'come to the office': the postman books it there in the field, gives him his receipt, and the letter rides back to the office in the bag. Had the farmer wanted a money order form instead, it came from the same bag at ten paise; had he wanted stamps, the same stock. One encounter, five facilities — the walking counter at work.",
    },
  ],
};

export const receiptsIssuedExplanationSection: ChapterSection = {
  heading: "The office proves itself first — the meaning of Rule 92",
  source: "Postal Manual Vol VI Part III (2021), Rule 92",
  blocks: [
    {
      kind: "para",
      text: "Rule 92 answers a question the public never asks and the examiner always does: who proves what happened at the moment the mail left the office? Once the round begins, the postman is the Department — every registered letter, parcel, V.P. article and unpaid letter in his bag is in his sole custody until he accounts for it at night. The office therefore takes its proof before the bag leaves: the postman signs the registered abstract (Form R.P. 33) and the parcel abstract (Form R.P. 8) — or the delivery slips, where they are in use — and signs the postage account for the unpaid letter mail. The signatures are only half the ritual. The postman writes, in his own hand and in words, the number of articles given to him and the totals to be collected — parcel postage, customs duty, V.P. amounts — because words cannot be quietly altered the way a figure can, and the amount is his liability the moment he signs it.",
    },
    {
      kind: "para",
      text: "The rule's second half caps what may be placed in one man's bag at all, and the caps are risk management, not arithmetic. No single insured article above Rs. 500 is issued to a postman for delivery — a per-article ceiling that never moves. The aggregate value of insured, V.P., COD, banking, money order and IPPB articles entrusted at one time to one postman is held ordinarily to Rs. 40,000, and the Divisional Head may raise it to Rs. 80,000 only after consulting the police; through a single ABPM or Dak Sevak the ceiling is lower, Rs. 15,000 ordinarily and Rs. 25,000 raised the same way. The pattern is the Department placing no more value in one bag than one man can reasonably answer for — and when it must place more, it first asks the police, because a bigger bag is a bigger target.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — twelve registered letters before the round",
      text: "Twelve registered letters are made over for the morning round. The postman signs Form R.P. 33, and beside his signature writes 'twelve' — in words — with the totals of anything to be collected. At the evening tally each of the twelve must be delivered, paid or returned, and the entry he wrote that morning is the office's yardstick. If the Assistant later alters a particular in a delivery slip, the alteration is attested by the postman too — his liability, his handwriting, his agreement. The whole of Rule 92 is the office's answer to one question at the door at night: what exactly left with you this morning?",
    },
  ],
};

export const rp53ExplanationSection: ChapterSection = {
  heading: "A notice nobody can deny — the purpose of Form R.P. 53",
  source: "Postal Manual Vol VI Part III (2021), Rule 93",
  blocks: [
    {
      kind: "para",
      text: "An intimation is the Department saying 'your article is here' — and the addressee saying 'I never received any notice' is the reply the Department must be able to beat. Rule 93's book of receipts, Form R.P. 53, is built for exactly that argument. The particulars of every intimation and notice entrusted to the postman are entered in it before he leaves — by the postmaster, registration, parcel or e-M.O. Assistant — and the postman then writes the addressee's name and address in the appropriate column himself, delivers the intimation, and takes the addressee's signature in the book against the entry concerned. The signature against the entry is the proof: not that some notice was delivered somewhere, but that this notice reached this person. The Postman's Book (Ms. 27) proves what left the office with the postman; R.P. 53 proves what the postman delivered as information — two books, two proofs, and the examiner's favourite swap between them.",
    },
    {
      kind: "para",
      text: "The rule's last sentence carries its own small ceremony for the window. An insured article above Rs. 500 in value must be delivered at the post office window, and the postman is present when the addressee signs the receipt — Form R.P. 31 or R.P. 1 — in his presence, and he endorses on the back that the addressee signed it in his presence. The endorsement converts a signature the postman watched into a fact the record states. What travels in the book, meanwhile, is a fixed family of paper: intimations for insured articles; intimations for V.P. articles exceeding Rs. 500 in value; notices for e-money orders payable to planters; notices for articles whose contents are damaged or appear contraband, and intimations for registered articles and e-M.O.s for residents at hotels and clubs; and intimations for parcels above 10 kg — the cases, in other words, where what follows the notice is a window, an identity or a decision, and the notice itself must be beyond dispute.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the insured parcel's paper trail",
      text: "An insured parcel for Rs. 2,000 arrives; the intimation goes into the postman's R.P. 53 book that morning, entered by the parcel Assistant. At the address the postman takes the addressee's signature against the entry, and the addressee comes to the window — where the receipt R.P. 31 is signed in the postman's presence and endorsed on its back. Two signatures in two books, one for the notice and one for the article, and the delivery can be proved twice over. When the examiner asks which book proves the intimation, the answer is the book that was signed against the entry — never the Postman's Book.",
    },
  ],
};

export const villagePostmanExplanationSection: ChapterSection = {
  heading: "Proof of presence — why the visit book rides the beat",
  source: "Postal Manual Vol VI Part III (2021), Rule 89(5)",
  blocks: [
    {
      kind: "para",
      text: "A town beat is supervised by being watched; a beat that crosses village limits can be supervised only by being recorded. Rule 89(5) therefore begins where the town's supervision ends: the moment a postman's beat extends beyond a single town or village, he keeps, in addition to the postman's book every postman keeps, a village postman's visit book — Form Ms. 86 — and performs all the duties of a village postman in connection with it. The visit book is an attendance register for places: each village on the round signs it, and the day's page proves the round happened. For the village household that sees no other government officer, the postman's arrival is not a courtesy but the service itself, and the visit book is how the Division knows the service reached where the map says it should.",
    },
    {
      kind: "para",
      text: "The second book arrives by order, not by default: when the Superintendent so directs, the postman is supplied with a book of receipts, enabling him to accept and grant receipts for registered articles of the letter mail — the walking counter again, opened or closed by the Superintendent's judgment of the beat's need. Together with the rural stock of stamps, stationery and forms that Clause 91 places in his bag (the rural facilities topic carries that counter in full), the visit book and the receipt book complete the village postman's three pieces of paper: the postman's book for the accountable mail (the Postman's Book topic), the visit book for the round itself, and the receipt book for what he books on the road. The examiner asks which book is which and by whose order — the answers are Ms. 27 by Rule 89's general duty, Ms. 86 by the beat crossing village limits, and the receipt book by the Superintendent's direction.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — three hamlets and a signature each",
      text: "The beat leaves the town in the morning and crosses into three hamlets before the afternoon. At each, the village's entry goes into Form Ms. 86 — the day's proof that the postman stood there. A farmer in the second hamlet tenders a registered letter; if the Superintendent has directed the receipt book for this beat, the postman books it there in the field and grants the receipt. Back at the office, the postman's book accounts for the article and the visit book accounts for the round — two ledgers, one day, each answering for the other.",
    },
  ],
};

export const portfolioExplanationSection: ChapterSection = {
  heading: "The authority travels in a box — why Rule 22 makes it personal",
  source: "Postal Manual Vol VII, Ch. II, Rules 21–22",
  blocks: [
    {
      kind: "para",
      text: "A set of a section is a working post office that happens to ride a train, and everything that makes it one — the work papers, the stamps and seals, the books, the writing materials — travels in one locked box: the portfolio, painted with the section's designation and the set's number. Rule 22(3) then fixes the one rule a locked box needs to mean anything: it remains always in the personal custody of the Head Sorting Assistant or Mail Guard, whoever commands the set, and he is responsible for its safety. The Department, for its part, must provide the means of locking or securing the portfolio both at headquarters and at the outstation — the rule binds the custodian and equips him in the same breath, because a personal custody without a place to lock the box at night is custody in name only. If the box is lost, the set does not merely lose stationery; it loses the kit its authority to work the mail is made of.",
    },
    {
      kind: "para",
      text: "The sweep-and-seal stock rides separately, in the sealed bag — brush, labels, twine, seal holders, wooden blocks, sealing wax — the tools of closing bags rather than working mail, packed for the purpose they serve. The two containers move with the set wherever it goes, dispatched to and received from the mail, record or Post Offices under a remark on the mail list; and the remark is the guard against double-counting, for those entries are never included in the total struck at the foot of the mail list. The books of Rule 21 — sorting list, guidance book, service message forms, the Order Book, the Telegraphic Message Code, the Due Mail List, the Classified List, the PIN Code Directory — travel inside the portfolio, each supplied to the sets that can use it and withheld from the sets that cannot (a guidance book is not supplied to a transit section, nor a PIN Code Directory; the Post Office Guide's volumes I and II stay with offices, only volume III rides). The portfolio is thus both toolbox and library, and its custody rule is the set's whole chain of custody compressed into one sentence.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the halt at the junction",
      text: "The set halts forty minutes at a junction where its mail is exchanged. The portfolio stays with the Mail Guard through the halt — personal custody does not pause with the train — and when the set's working kit is needed to check a label, the box opens in his hands. At the outstation the locking means Rule 22(3) obliges the Department to provide are waiting, and the portfolio spends the night locked in them, not in the van. The rule's logic is the same one the mail bag's own seal runs on: what cannot be watched every second must be locked every second it is not watched.",
    },
  ],
};

export const mailAbstractExplanationSection: ChapterSection = {
  heading: "The trip must balance — the abstract as a balance sheet",
  source: "Postal Manual Vol VII, Ch. II, Rules 39, 46",
  blocks: [
    {
      kind: "para",
      text: "A set receives mail and hands mail over, hour after hour, across every interchange of a trip; the mail abstract is the form that makes the whole trip prove itself in one statement. Two forms carry it — M-42 for a transit section, M-43 for a mail office — and both are divided into two parts, 'Mails' and 'Bags', each of which must agree. The part headed 'Mails' shows, under Receipts, the due mails due to be received and actually received and the unusual mails received — the bags opened by the section or office and the forward bags shown separately — and, under Dispatches, the same for the mails sent out; the totals of forward bags on both sides should agree. The part headed 'Bags' shows, under Receipts, the empty bags of each description due from the UBO/DBO, and under Dispatches the bags closed with the due mails and returned to the record or sub-record office, the totals agreeing after the bags in hand are accounted for. The design is a double-entry statement for physical objects: what came in must equal what went out plus what remains, and the remainder must be named.",
    },
    {
      kind: "para",
      text: "Rule 46 scripts when the balancing is proved. The Mail Guard or Mail Agent of a section writes up and completes the abstract before arriving at the terminal station; in a mail office, the Head Sorting Assistant completes it before closing work for the day — the balance is struck while the trip's memory is fresh and while discrepancies can still be traced to an interchange. The Record Officer supplies, before the abstract is issued to the set, the figures for the due bags to be received, so the set measures its actuals against a due that was fixed in advance; the unusual mails and bags are entered from the lists received and the duplicates dispatched, with particulars of insured bags and bags used as coverings on the reverse. And the abstract must explain every case in which due mails or forward bags unaccompanied by mail lists were received or dispatched short or in excess, and every case in which the description of a bag differs from the description due — the explanation being the difference between a discrepancy the record explains and a discrepancy the record hides. The mail lists themselves are stitched in order and attached to the completed abstract.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the short bag at the night interchange",
      text: "At a night interchange the set is due four bags and receives three. The abstract cannot simply record three: the due figure (supplied by the Record Officer) is four, the actual is three, and the shortfall is entered and explained from the mail list of the exchange — a bag short of its list, or a list short a bag. At the terminal station the abstract balances with the discrepancy visible and traced to its interchange, mail lists stitched behind it. The set that balances is the set that can answer for everything it carried — which is why Rule 46 is timed before the day closes, not after.",
    },
  ],
};

export const cageTbExplanationSection: ChapterSection = {
  heading: "The key that rides apart — the design of Rule 41",
  source: "Postal Manual Vol VII, Ch. II, Rule 41",
  blocks: [
    {
      kind: "para",
      text: "The Cage T.B. is a transit bag with the dimensions of a room: the cage of a mail van, closed by the mail office of the originating station and addressed to the mail office of the terminal station, carrying the bags that arrive too late to be sorted by any other means. Rule 41 governs its opening, and the rule is built on one security principle visible at every step: the outside is read before the inside is touched. The Head Sorting Assistant enters the van and examines the seal and the fastening first, to ascertain whether they have been tampered with — only then does he open the cage and examine the seals, cords, labels and condition of the bags inside, checking them with the mail list contained in it, and only then are the bags taken delivery of. The sequence converts the cage from a container into evidence: a tampered seal found before the lock is turned is a fact about the journey; the same seal found after the cage stands open is an argument nobody can win.",
    },
    {
      kind: "para",
      text: "The rule's last line carries its sharpest detail: the key of the Cage T.B. never travels inside the cage — it is forwarded in a sealed cover. Lock and key ride to the terminal station by different roads, so that no hand that could open the cage unobserved also holds the means of opening it. It is the same separation the postal law applies wherever custody must be self-proving — the postman signs before the round begins (Rule 92, receipts for issued articles), the payment is witnessed, the seal is examined before the bag is opened — and the examiner asks it as the classic one-mark question of this rule: where does the key travel? In a sealed cover, apart from the lock it belongs to.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the last station's late letters",
      text: "At the last station before the terminus, three letters are handed in after the direct mail has closed. They do not wait for tomorrow: they go into the Cage T.B., which the originating mail office has closed and addressed to the terminal station's mail office. On arrival the Head Sorting Assistant reads the cage's seal and fastening, opens it, checks every bag inside against the mail list the cage carries, and takes delivery. The key had come on before, in its sealed cover. Four beats and a separation — examine, open, check, take delivery, and the key never in the lock's pocket — is the whole of Rule 41.",
    },
  ],
};

export const finalDutiesExplanationSection: ChapterSection = {
  heading: "Custody ends formally — the point of Rule 115",
  source: "Postal Manual Vol VII, Ch. IV, Rule 115",
  blocks: [
    {
      kind: "para",
      text: "Rule 105 makes the Mail Guard or Mail Agent answerable for every mail in his charge; Rule 115 is how that answer ends. A trip does not close when the train stops — it closes when the van or office has been swept of every obligation, and the rule lists those obligations in the order a careful man would naturally work them. In the van, the fittings, lamps and everything else are examined to see nothing is damaged or lost; the stamps, seals and books go back into the portfolio; the empty bags for return to the Record Office go into the bag kept for the purpose, and the letter bag is labelled and sealed; the mails to be delivered are given out, and where the trip ends at a changing station, the mails for the relieving set are made over to the official in charge together with the sectional mail list. Each step is a custody being formally ended — the van returned, the kit restored, the empties bagged, the mails handed over with their proof — so that nothing of the trip remains loose in a corner when the man leaves it.",
    },
    {
      kind: "para",
      text: "The office variant of the rule ends with a lock and a key, because an office is a place and a place must be shut. The Mail Agent examines and checks the articles detailed in the List of Articles, puts away the stationery, stamps, seals and books, labels and seals the empty-bag bag, secures the mail box, and leaves the office room swept and everything in tidy order. He then locks the office room — and the key's fate is the rule's own last question: where there is no relieving Mail Agent he retains the key in his personal custody, the same personal custody the portfolio runs on; where a succeeding set exists, he makes over the deposit mails under entry in the mail list and hands over charge of the office to his reliever. The choice between keeping and handing over is not a preference — it is the difference between a custody that continues by name and a custody that transfers by record.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the van at the terminus",
      text: "The mail van arrives at the terminus and the Mail Guard's trip still has minutes in it. He walks the van — fittings, lamps, nothing damaged, nothing left. The stamps, seals and books go back into the portfolio; the empties go into their bag, labelled and sealed. The day's mails are given out, and the relieving set's mails are made over with the sectional mail list. In the office he checks the List of Articles, secures the mail box, sweeps the room, and locks it — the key in his pocket tonight, because no relieving Mail Agent comes until morning. Rule 115's lesson is that the last duty of a man in charge is to stop being the man in charge properly: everything handed over or locked up, and nothing merely abandoned where the trip left it.",
    },
  ],
};

export const ordersExplanationSection: ChapterSection = {
  heading: "Standing orders need fixed addresses — why the family is sorted",
  source: "Postal Manual Vol VII, Ch. V, Rules 137, 142",
  blocks: [
    {
      kind: "para",
      text: "A set works to instructions that change with the mail's arrangements — timings, routes, sorting patterns — and the Manual's problem is how a standing instruction reaches every man it concerns, unchanged, and stays reachable after it changes. The answer is a family of orders with fixed addresses. A B order, arriving from the Superintendent, is copied by the Record Officer — neatly, by one of the Sorting Assistants — into the guidance book of each set concerned, and only those sets; the T.B. Orders and Tour Orders are filed separately in a guard file; and the Record Officer explains the meaning of the order to all the Sorting Assistants including the Head Sorting Assistants, or to the Mail Guard, who initial it in evidence of having understood it. The initial is the last step of the journey: an order read is an instruction, but an order initialled is an instruction the Department can prove was understood.",
    },
    {
      kind: "para",
      text: "Keeping the addresses current is the Record Officer's own responsibility, and Rule 137 writes it as a paperwork cycle. When a B Order or T.B. Order becomes obsolete, cancelled or amended, the remark 'Cancelled (or amended) by B Order or T.B. Order No. ... of 20..., See Page ...' is written, under the Record Officer's signature, across the copies in the guidance books, and a similar remark, omitting the page reference, across the originals in the guard file; the cancelled order is mentioned by the record clerk in his daily report. Each year's B Orders and T.B. Orders are filed in a guard book in the consecutive order of their numbers, and an index of T.B. Orders is maintained with each guard file. The exceptions are few and precise: spare copies of T.B. Orders go only to a mail office or section whose staff are exempt from Record Office attendance, and only where the office is not located in the same building as the Record Office or keeps different working hours, one guard file rotating from set to set — with a separate guard file for each set in important and big mail offices where the Head of the Circle so orders; and B Orders are not copied into the guidance books of mail offices located in the same building as the sub-record office.",
    },
    {
      kind: "para",
      text: "The A order is the family's quiet third member: it never travels as a document to the sets at all. On the day of the revision of train timings, the Record Officer submits to the Superintendent — and to the Principal of the Training Centre concerned — corrected copies of the sorting lists of all the mail offices attached to the Record Office, containing all the changes intimated in the monthly sorting orders, the Sorting Memos and the A orders up to date; the corrections are made legibly and neatly in red ink, quoting the number and date of the order; and the correct and punctual submission of these lists is an important duty for which the Record Officer is personally responsible. The A order thus lives nowhere but in the sorting list it corrects — which is why the examiner's shorthand for the whole family is fair: A changes the sorting list, in red ink; B guides the set, through the guidance book; T.B. tours the guard file.",
    },
    {
      kind: "callout",
      tone: "insight",
      title: "Worked example — the new B order",
      text: "A B order arrives from the Superintendent changing a set's exchange arrangements. The Record Officer has it neatly copied into the guidance book of each set concerned — and no other set's — and explains its meaning to the Sorting Assistants and the Mail Guard, who initial it in evidence of understanding. Six weeks later a further order amends it: the cancellation remark goes under the Record Officer's signature across the guidance-book copies, a similar remark across the guard-file original, and the record clerk mentions it in his daily report. At the year's end both orders are filed in the guard book in the order of their numbers. Nothing was mailed to any set, and every set the order concerned now works to it — that is what a fixed address buys.",
    },
  ],
};
