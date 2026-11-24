/**
 * DAK 360 — Chapter 30 — Post Boxes, Post Bags & Window Delivery
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium v2 chapter file, written to the PLAYBOOK standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the Guide's own clause order — Post Boxes (clause 55, its
 *      chapeau and eighteen conditions studied in the Guide's own five
 *      groups: scope, tenancy, money, working, winding up), Post Bags
 *      (clause 56, with the messenger's bag of clauses 58-59 beside it as
 *      the second bag system), then Window Delivery (clause 57).
 *   2. Enrichment material (every Manual Vault extract, the box-bag-window
 *      comparison fact table — carried by the chapter's matrix diagram —
 *      the number-chain fact table, both case studies, every exam trap and
 *      rapid-fire line) and the study pack's clauses 58-59 rule are WOVEN
 *      into the exact condition they explain.
 *   3. The 1985 Guide is the only source here; its figures — 7 days,
 *      15 days, half an hour, one week — are the exam's figures.
 *
 * Facts policy: every figure and designation below is printed in PO Guide
 * Part I, Section I, Clauses 55-59, or carried verbatim in the chapter's
 * enrichment and study pack. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Three arrangements let a customer receive mail without waiting for the postman. A post box is a numbered locker inside the office, rented under clause 55's eighteen conditions, into which only fully prepaid unregistered letter mail bearing the box number is dropped. A post bag is the deluxe cousin: the renter supplies the bag, the lock and the duplicate key, and the office hands the filled, locked bag over the counter against a delivery ticket. Window delivery is the free arrangement of clause 57 — one written application keeps a resident's articles at the counter, collected loose during business hours — and clauses 58-59 add the office-provided bag for messengers where no postman walks daily.",
  why: "Businesses receive fifty letters a day and send bulk mail out daily, and a home delivery twice a day floods the postman's beat to no purpose. But a rented box is also a standing risk — mail could reach the wrong person, a box could be abandoned or misused, a key could be lost — so every condition in this chapter is a small fraud-prevention device, and the exams return to its four numbers: 7 days, 15 days, half an hour, one week.",
  example: "A Chartered Accountant firm in Lucknow rents Post Box No. 147 at the Head Post Office. Each morning the sorting assistant drops all fully prepaid unregistered letters bearing 'Post Box No. 147' into the box. A registered summons from the Tribunal never enters the box — the postman carries it to the firm's office and takes a signature. One monsoon the clerk loses the key: the firm informs the Postmaster the same day and credits the cost of both lock and key, so the deposit survives; a neighbouring shop that stayed silent after the same mishap forfeited its deposit and lost the allotment.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — Post Boxes: the eighteen conditions of clause 55
  // ==========================================================================
  {
    heading: "Post Boxes",
    source: "Syllabus topic · PO Guide Part I, Section I, Clause 55",
    blocks: [
      {
        kind: "para",
        text: "A post box is a numbered locker inside the post office, held on rent, into which the sorting staff drop the renter's mail so that he collects it himself whenever he likes — no postman, no waiting at home. The Guide prints the whole system as clause 55: a single opening sentence — boxes are available on rent at offices determined by the Head of the Circle — followed by eighteen numbered conditions, best studied in five groups: what may enter the box, how a renter is admitted, the money terms, the day-to-day working, and the wind-up. The figures examiners love live here: 7 days, 15 days, half an hour, one week.",
      },
      {
        kind: "quote",
        label: "Clause 55(1) — what a post box holds",
        text: "Only fully prepaid unregistered articles of the letter mail — letters, inland letter cards, postcards, aerogrammes, registered newspapers and book-post articles — bearing the Post Box No. are delivered through post box. Registered, insured, V.P. articles as also money orders addressed payable to the particular person or firm in whose name the post box stands registered will be delivered or paid through the postman, so long as the person or firm rents the Post Box. If it is found that there is no Post Box in the name of the addressee or payee, or the addressee has ceased to be a renter of the Post Box, the article will be returned to the sender or remitter.",
        decode: "Four ticks put mail into a box: prepaid, unregistered, letter mail, box number on the address. Accountable mail — registered, insured, V.P. articles and money orders — always rides the postman, even for box renters; and if no box stands in the addressee's name, or the tenancy has lapsed, the article goes back to the sender or remitter.",
        source: "PO Guide Part I, Section I, Clause 55(1)",
      },
      {
        kind: "concept",
        title: "What enters the box — and for whom",
        lead: "Condition 1 in full: the four ticks, the postman rule and the care-of quartet",
        body: [
          "Four ticks put an article into a post box: it must be fully prepaid, unregistered, of the letter mail — letters, inland letter cards, postcards, aerogrammes, registered newspapers and book-post articles — and it must bear the post box number. Miss one tick and the article does not enter the box.",
          "Accountable mail keeps to the postman. Registered, insured and V.P. articles, and money orders, payable to the person or firm in whose name the box stands registered are delivered or paid through the postman for as long as that person or firm rents the box; and if no box stands in the addressee's name, or the addressee has ceased to be a renter, the article is returned to the sender or remitter.",
          "Articles addressed to other persons or firms care of the box do not enter it, with exactly four exceptions: legitimate personnel of the firm renting the box; family members and guests of the renter; trainees or inmates of an institution controlled by a recognised and known authority; and casual visitors and commercial representatives staying with the renter. A renter who is proprietor or agent of allied concerns may also take their mail through the same box — on payment of a separate fee for each such concern, and otherwise on the same terms.",
        ],
        points: [
          "Four ticks — fully prepaid, unregistered, letter mail, box number on the address",
          "Registered, insured, V.P. articles and money orders — always by postman",
          "No box in the addressee's name, or tenancy lapsed — returned to sender or remitter",
          "Care-of quartet — firm personnel; family and guests; institution inmates; casual visitors and commercial representatives",
          "Allied concerns — the same box, a separate fee for each concern",
        ],
        source: "PO Guide Part I, Section I, Clause 55(1)(a)-(c)",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — one box, four guests",
        text: "A Lucknow advocate rents a box for his practice. His assistant's mail arrives addressed to the assistant care of the box number — permitted, as legitimate personnel of the firm. A visiting client's letters also arrive c/o the box — permitted as casual visitor mail while staying with the renter. But a letter addressed to a total stranger with no connection to the renter is refused delivery through the box: the care-of privilege extends only to the four statutory exceptions. Lesson: the care-of window through a box is narrow — firm personnel, family and guests, institution inmates, and casual visitors or commercial representatives — nothing beyond the quartet.",
      },
      {
        kind: "concept",
        title: "Becoming a renter — the application and its discipline",
        lead: "Conditions 2 to 5: who is admitted, and what keeps the box",
        body: [
          "Any person — including a firm or other body — who wants his mail delivered through a post box submits an application in writing, in the form prescribed for the purpose, to the Postmaster concerned. The applicant specifically states the exact nature of his business, duly certified by two respectable gentlemen not connected with him in any way, and furnishes full particulars of his business address. The certification is not insisted upon for Government and semi-Government institutions, nor for private parties known to the Postmaster or who have otherwise established their identity to his satisfaction.",
          "Three discipline rules keep the tenancy honest. The Post Office reserves the right to withdraw the box without notice and without assigning any reason, if any information furnished by the applicant proves incorrect or the box is being misused. A renter who changes his business address or shifts his office must inform the Postmaster within seven days, failing which — or on furnishing wrong information — the box is again liable to be withdrawn without notice. And no renter is entitled to demand a post box of any particular number, or in any particular row or position: allotment is entirely the Postmaster's.",
        ],
        points: [
          "Application — in writing, in the prescribed form, to the Postmaster",
          "Business nature — certified by two respectable gentlemen not connected with the applicant",
          "Incorrect information or misuse — the box withdrawn without notice",
          "Change of business address — informed within seven days",
          "No right — to a chosen number, row or position",
        ],
        source: "PO Guide Part I, Section I, Clause 55(2)-(5)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Rent, deposit and the rental calendar",
        lead: "Conditions 6 to 9: the money terms of a tenancy",
        body: [
          "The prescribed rent is paid in advance, along with the application for renting the box or for its renewal. Once the box is allotted, no renter can claim a refund of the whole or any part of the rent — though a written claim that reaches the Postmaster before the allotment may be admitted, in whole or in part. Rent paid for one box cannot be adjusted against the rent or deposit due for any other box. The prescribed deposit is paid on the allotment, before the key is made over to the renter, and normally only when a post box is rented for the first time; a deposit, too, cannot be adjusted against another box.",
          "The calendar runs by whole months. No renewal application is entertained unless it reaches the Postmaster before the expiry of the period already paid for; an application received within fifteen days after expiry may still be entertained, if the applicant satisfies the Postmaster that he had sufficient cause for the delay or that circumstances beyond his control held it up — and only if the same box is still available, failing which the application counts as a fresh one for any box then available. The rental period commences from the first day of the month in which the box is allotted, and each renewal runs from the first day of the month immediately succeeding the previous rental period.",
        ],
        points: [
          "Rent — in advance, with the application or renewal",
          "Refund — none after allotment; a claim before allotment may be admitted",
          "Adjustment — neither rent nor deposit moves between boxes",
          "Deposit — on allotment, before the key is made over, normally at first rental only",
          "Calendar — rental from the first of the allotment month; renewal from the first of the next",
        ],
        source: "PO Guide Part I, Section I, Clause 55(6)-(9)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Keys, locks and the deposit's fate",
        lead: "Condition 7 in its hard cases, with condition 17's surrender",
        body: [
          "Loss of a key or lock starts a chain of duties. The renter must bring the matter immediately to the notice of the Postmaster and credit the cost of both the lock and the key — or of the key only, if only the key is lost or damaged — whereupon a new lock and key, or key, is supplied; postage charges and money-order commission for remitting the cost to a supplier at another station also fall on the renter. Failing the crediting, the deposit is forfeited; and failure to intimate the loss or damage at all entails cancellation of the allotment. One mercy is printed: on loss of the key, the renter may as a security measure deposit the cost of both lock and key, and a new lock and key is supplied to him.",
          "The surrender rules close the account. If the lock and key are not surrendered within fifteen days of the expiry of the rental period — or the renting is not renewed within that period — the deposit is forfeited. A renter who did not notify his intention not to renew, but surrenders the lock and key within fifteen days of expiry, may be granted a refund of the portion of the deposit representing the cost of the lock and key. When the box is no longer required, the renter surrenders the lock and key and the Postmaster refunds the deposit or such portion as is admissible — but no refund is granted if the lock and key, at the time of surrender, are not in working condition.",
        ],
        points: [
          "Key or lock lost — notify at once, and credit the replacement cost",
          "Silence — the deposit forfeited; failure to intimate cancels the allotment",
          "Fifteen days — the surrender-or-renew window after expiry",
          "Refund at surrender — only the admissible portion, and only if the lock and key work",
        ],
        source: "PO Guide Part I, Section I, Clause 55(7) and (17)",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the lost key and the saved deposit",
        text: "A firm's clerk loses the post box key on a Friday. The partner remembers condition 7 and informs the Postmaster the same day, crediting the cost of both lock and key — choosing to renew both as a security measure. Because the loss was notified at once and the cost credited, the deposit survives and a new lock and key are supplied. A neighbouring shop that stayed silent after the same mishap forfeited its deposit and lost the allotment altogether. Lesson: key or lock loss triggers two duties — immediate intimation to the Postmaster and crediting the cost of replacement. Silence converts a small loss into forfeiture of the deposit and cancellation of the allotment.",
      },
      { kind: "diagram", diagramId: "ch30-box-lifecycle" },
      {
        kind: "concept",
        title: "Working the box — the ticket, the clearance bar, the slips",
        lead: "Conditions 10 to 15: the day-to-day discipline",
        body: [
          "On allotment the renter receives a delivery ticket bearing the same number as the box, produced by him or his messenger on demand, and not transferable. He may clear his box at any time during the business hours of the post office — except that the Postmaster may prohibit clearance for any period not exceeding half an hour before each delivery, so that sorting proceeds with the boxes undisturbed.",
          "The addressing discipline serves correct delivery. All letters for delivery through the box are addressed to the renter with the Post Box number, the post office of delivery and the PIN — the full postal address also appearing as far as possible — and the renter must have a postal address within the delivery zone of that office. In towns with more than one delivery office where box facilities are not available at all of them, a box may be rented at any office where the facility exists, irrespective of delivery jurisdiction, with the option to shift the facility to the renter's own jurisdiction when it is provided there. And the renter has no right to delivery through the box of any article addressed to him without the Post Box number.",
          "Two service moves complete the daily routine. An article that cannot fit into the box, for size or want of space, waits in the delivery department while an intimation slip is placed in the box — the renter or his messenger presents the slip together with the delivery ticket and receives the article. And when the renter cannot clear the box, for example on loss of the key, postal articles addressed to the box are delivered to him or his messenger at the counter during the hours prescribed for window delivery, on production of the delivery ticket — unless the allotment has been cancelled.",
        ],
        points: [
          "Delivery ticket — the box's own number, produced on demand, not transferable",
          "Clearance — any time in business hours; barred up to half an hour before each delivery",
          "Addressing — Renter, Post Box No., post office of delivery, PIN; full address as far as possible",
          "No box number on the address — no right to delivery through the box",
          "Oversized article — intimation slip in the box; collected on the slip plus the ticket",
        ],
        source: "PO Guide Part I, Section I, Clause 55(10)-(15)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The uncleared box — and the wind-up",
        lead: "Conditions 16 to 18: the escalation ladder and the end of tenancy",
        body: [
          "A box left unattended escalates by steps. If the renter does not clear it for a week, the Postmaster sends a notice by registered post requiring him to clear it; when the articles are still not cleared after the notice, they are delivered through the postman if they bear the address of the renter or he has given instructions to that effect — and if they cannot be delivered through the postman in the normal manner, they are treated as undeliverable and disposed of as prescribed. The printed Note defines misuse by pattern: failure to clear the box necessitating registered notices too often, or requiring the Post Office too often to redirect articles addressed to it, amounts to misuse within the meaning of the discipline condition.",
          "The wind-up is generous to heavy receivers. A holder who receives a large quantity of mail that cannot conveniently be put into the box may rent an additional post box on the same terms and conditions — but bearing the same post box number — so that the entire mail is placed inside the box instead of being kept under, above or away from the box cabinet.",
        ],
        points: [
          "One week uncleared — a notice from the Postmaster by registered post",
          "Still uncleared — postman delivery where the address allows; else disposal as undeliverable",
          "Pattern misuse — too-frequent registered notices or redirections",
          "Heavy receivers — an additional box on the same terms, with the same number",
        ],
        source: "PO Guide Part I, Section I, Clause 55(16)-(18)",
        origin: "book",
      },
      {
        kind: "table",
        title: "The post box number chain",
        columns: ["Situation", "Time limit or rule", "Consequence"],
        rows: [
          ["Change of business address or shifting the office", "Inform the Postmaster within 7 days", "Box liable to be withdrawn without notice"],
          ["Expiry of the rental period", "Surrender lock and key within 15 days", "Deposit forfeited"],
          ["Late renewal application", "Within 15 days after expiry, with sufficient cause", "Entertained only if the same box is available; otherwise a fresh application"],
          ["Box not cleared", "For one week", "Registered notice; then postman delivery if addressed, else disposal as undeliverable"],
          ["Clearance before each delivery", "Postmaster may bar clearance for up to half an hour", "Sorting needs the boxes undisturbed"],
          ["Start of the rental period", "First day of the month of allotment", "Renewals run from the first day of the following month"],
        ],
        source: "PO Guide Part I, Section I, Clause 55 — the chapter's figure chain",
        note: "Key or lock lost: notify the Postmaster immediately and credit the replacement cost, or the deposit is forfeited and the allotment cancelled. Heavy receivers may rent an additional box bearing the same number.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — Post Bags (clause 56) and the messenger's bag (clauses 58-59)
  // ==========================================================================
  {
    heading: "Post Bags",
    source: "Syllabus topic · PO Guide Part I, Section I, Clauses 56 and 58-59",
    blocks: [
      {
        kind: "para",
        text: "The post bag is the deluxe cousin of the post box: the container travels, and the renter supplies it himself. Under clause 56 the whole post-box code applies to bags with only two modifications — and because the bag is the renter's own, it can even carry his outgoing mail back to the office. Clauses 58 and 59 add a second, humbler bag system: the office-provided locked bag that serves messengers at places no postman reaches daily.",
      },
      {
        kind: "quote",
        label: "Clause 56 — Post Bags, as printed",
        text: "The system of delivery of postal articles in a bag, which along with a lock and duplicate key is to be supplied by the renter, is available at all delivery post offices, whether post box system is available there or not. The foregoing provisions relating to the renting of post boxes apply mutatis mutandis to the renting of post bags also except in the following respects: (a) locked post bags with the postal articles placed inside the bag is handed over to the renter or his messenger over the counter on the production of the delivery ticket during the hours prescribed for making window delivery; (b) these bags with the exception of those rented in combination with post box same number may be used by the renter for dispatching to the post office fully prepaid unregistered letters, postcards, inland letter cards, newspapers and packets for posting.",
        decode: "The bag system rests on three facts: the renter brings his own bag, lock and duplicate key; it exists at every delivery office, whether or not boxes do; and the box code applies in full except for the two printed changes — the handover (locked, over the counter, on the ticket) and the outbound use. The bag is both an inbox and an outbox.",
        source: "PO Guide Part I, Section I, Clause 56",
      },
      {
        kind: "concept",
        title: "The renter's own bag — the two modifications",
        lead: "Clause 56: the box code, changed in only two respects",
        body: [
          "The bag, its lock and the duplicate key are supplied by the renter himself, and the bag system is available at all delivery post offices — whether or not the post box system exists there. Everything else in the post-box code, from the certified application to the deposit and the discipline conditions, applies to bags mutatis mutandis.",
          "The two printed exceptions are the whole difference. First, the handover: the locked bag, with the postal articles placed inside it, is handed over to the renter or his messenger over the counter on production of the delivery ticket, during the hours prescribed for window delivery — the renter does not empty a locker inside the office; he carries the whole box home. Second, the outbound channel: the bag may be used for dispatching to the post office fully prepaid unregistered letters, postcards, inland letter cards, newspapers and packets for posting — except a bag rented in combination with a post box bearing the same number.",
        ],
        points: [
          "Bag, lock and duplicate key — supplied by the renter",
          "Availability — all delivery post offices, with or without the box system",
          "Handover — locked, over the counter, on the delivery ticket, in window-delivery hours",
          "Outbound — fully prepaid unregistered letters, postcards, letter cards, newspapers and packets",
          "Exception — a bag combined with a same-numbered post box does not double as an outbox",
        ],
        source: "PO Guide Part I, Section I, Clause 56",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The messenger's bag — where no postman walks daily",
        lead: "Clauses 58-59: the office-provided bag for places beyond the beat",
        body: [
          "Persons residing at places not served daily by postmen, who send their own messengers regularly to the office, can have their unregistered articles delivered to those messengers. The messenger pays the postage due on unpaid articles — unless money is deposited in advance, in which case an account is kept and adjusted at intervals.",
          "At the addressee's expense the office provides a bag with a lock, in which all articles, receipts, acknowledgements, notices and coupons are placed together with a memo of contents; one key stays with the Postmaster and the other with the addressee. The same bag may bring back articles for posting — but never cash — and no fee is charged for the use of the bag. Registered and insured articles and money orders are delivered to messengers only under the conditions of clause 60.",
        ],
        points: [
          "Who — residents at places not served daily by postmen, through their own messengers",
          "Postage due — paid by the messenger, or drawn from an advance deposit account",
          "The bag — office-provided at the addressee's expense; one key with the Postmaster, one with the addressee",
          "Contents — articles, receipts, acknowledgements, notices and coupons; never cash; no fee charged",
          "Registered, insured articles and money orders — only under the clause 60 conditions",
        ],
        source: "PO Guide Part I, Section I, Clauses 58-59",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The bag traps",
        text: "Box against bag: the office supplies the box, the renter supplies the bag — with its lock and duplicate key. Inbound against outbound: the post bag is the only one of the three arrangements that is also a posting channel, and even it carries nothing but fully prepaid unregistered mail — with the single exception of a bag rented in combination with a same-numbered post box. And the messenger's bag of clauses 58-59 is the all-paper channel: everything travels in it except cash, and no fee is charged for its use.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — Window Delivery (clause 57) and the chapter in figures
  // ==========================================================================
  {
    heading: "Window Delivery",
    source: "Syllabus topic · PO Guide Part I, Section I, Clause 57",
    blocks: [
      {
        kind: "para",
        text: "Window delivery is the free cousin of the two rented arrangements: no locker, no bag, no fee. One written application keeps the addressee's articles at the counter, to be taken over loose during business hours instead of travelling out with the postman. The Guide prints it as a single compact clause with three conditions and one exclusivity rule — and the chapter closes by setting all three arrangements side by side.",
      },
      {
        kind: "quote",
        label: "Clause 57 — Window Delivery, as printed",
        text: "Except where the post box system is in force, any person residing within the ordinary beat of the postmen can have all letters and other postal articles received to his address delivered to him regularly, during business hours at the window of a post office, free of any charge on this account provided that the articles are taken over loose and that the addressee makes a written application to the post office asking that his letters and other articles may be retained in the Post Office till called for, instead of being sent out in the ordinary course through the postman.",
        decode: "Three conditions frame the free arrangement: the applicant must live within the postmen's ordinary beat; the articles are taken over loose — no box, no bag; and everything rests on one written application. The exclusivity rule is the examiner's favourite: window delivery exists only where the post box system is NOT in force — at any one office the two arrangements are mutually exclusive.",
        source: "PO Guide Part I, Section I, Clause 57",
      },
      {
        kind: "concept",
        title: "The free arrangement — and its three conditions",
        lead: "Clause 57: the postman's beat, the loose handover, the written word",
        body: [
          "Any person residing within the ordinary beat of the postmen can have all letters and other postal articles addressed to him delivered regularly at the window of the post office, during business hours, free of any charge — provided he makes a written application asking that his mail be retained in the Post Office till called for, instead of being sent out in the ordinary course through the postman, and provided the articles are taken over loose.",
          "The exclusivity rule decides where the facility exists at all: window delivery is available except where the post box system is in force. An office that offers post boxes offers no window delivery — the rented locker and the free counter arrangement never run together at the same office.",
        ],
        points: [
          "Charge — free of any charge on this account",
          "Applicant — a person residing within the ordinary beat of the postmen",
          "Form — one written application; the mail retained in the office till called for",
          "Delivery — loose, at the window, during business hours",
          "Exclusivity — only where the post box system is not in force",
        ],
        source: "PO Guide Part I, Section I, Clause 57",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch30-delivery-arrangements" },
      { kind: "stats" },
      {
        kind: "callout",
        tone: "exam",
        title: "The examiner's five distinctions",
        text: "First, a post box never receives registered, insured, V.P. articles or money orders — they go out by postman even for box renters, and writing the box number on accountable mail does not convert it into box mail. Second, the care-of window is exactly four categories wide: firm personnel, family and guests, institution inmates, casual visitors and commercial representatives. Third, the renter has no right to a particular number, row or position — and the delivery ticket is not transferable. Fourth, the two time limits are constantly swapped in options: seven days governs the address-change notice, fifteen days governs the surrender of lock and key and the late renewal. Fifth, window delivery exists only where the post box system is not in force.",
      },
    ],
  },
];
