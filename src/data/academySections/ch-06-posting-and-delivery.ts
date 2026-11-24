/**
 * DAK 360 — Chapter 6 — Posting & Delivery of Postal Articles
 * ─────────────────────────────────────────────────────────────────────────────
 * A premium v2 chapter file, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the Guide's own clause order — the posting clauses first
 *      (18-25), then the delivery clauses (35-37, 50, 89), then the Guide's
 *      own kinds of delivery (free, window, afternoon, special).
 *   2. Study-pack extracts and enrichment material (Manual Vault entries,
 *      fact tables, case studies, exam traps, rapid-fire oneliners) are
 *      WOVEN into the exact concept they belong to — nothing homeless,
 *      nothing repeated.
 *   3. Sub-headings are concept cards; the journey of accepted mail is a
 *      steps block; the Act's definition of delivery is a definition block;
 *      official extracts are quote blocks with plain-English decodes.
 *
 * Facts policy: every figure below is printed in PO Guide Part I, its study
 * pack, or the chapter's enrichment (Manual Vault extracts). No emoji,
 * English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Posting puts a postal article into the system; delivery takes it out. This chapter carries the Guide's general rules on both ends — where and when mail may be handed over, how postage must be shown, what the law counts as delivery, and how registered articles change hands at the door.",
  why: "The Department handles about 17 crore articles a day, and only a time-tabled routine — fixed letterbox clearances, fixed counter hours, fixed delivery rounds — keeps a nationwide network on schedule. The examiner tests both ends of that routine, clause by clause.",
  example: "Meera, an LIC agent in Nagpur, drops a premium reminder into a street letterbox at 4:30 PM. The box's last clearance is 5:00 PM, so the letter is collected the same evening, travels overnight to Wardha, and the postman delivers it by 11 AM the next day. Had she dropped it at 5:15 PM, it would have slept in the box, taken the next morning's date stamp and lost a day — the whole chapter hangs on that difference.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — where mail enters the system (clauses 18-20 and the journey)
  // ==========================================================================
  {
    heading: "Posting of postal articles",
    source: "Syllabus topic · PO Guide Part I, Section I",
    blocks: [
      {
        kind: "para",
        text: "Posting is the act of getting an article into the postal system, and the Guide's first posting rules answer one practical question: where may mail be handed over? The base answer is the letter box — every kind of it — with a standing exclusion for machine-franked articles, special boxes kept exclusive, and the window of the van or office for what will not fit a box. Once accepted, every article receives the date stamp and enters the bagged, receipted journey of the mails.",
      },
      {
        kind: "quote",
        label: "Clause 18 — Letter Boxes (as printed in the Guide)",
        text: "Letter Boxes – Letters, postcards, inland letter cards & packets may be posted in the letter-boxes in the post offices/mail offices, installed in public places, in mobile post offices and steamers provided the postage due and late-fee prescribed for the purposes are fully prepaid. Machine franked articles should not be posted in these letter boxes.",
        decode: "One generous rule with one standing exception: letters, postcards, inland letter cards and packets may be dropped into any letter box — at post offices and mail offices, in public places, with mobile post offices, aboard steamers — provided the postage due and any prescribed late fee are fully prepaid. Machine-franked articles are the exception: they never travel through a letter box.",
        source: "PO Guide Part I, Section I — Clause 18",
      },
      {
        kind: "concept",
        title: "The letter box and its clearance label",
        lead: "A box is a promise printed on a label",
        body: [
          "Letterboxes stand at all post offices and at prominent public places, and each box carries a label showing the times at which it will be cleared — usually three to four clearances a day in cities and once or twice in rural areas.",
          "The box is emptied at those hours by the Box Detaching Assistant or by the postman on the beat, and the contents travel to the parent office in a locked bag. The label is a promise: cleared at these hours, no exceptions — and an article dropped after the last clearance waits for the next day's first round.",
        ],
        points: [
          "Fixed at all post offices and prominent public places",
          "Label shows the clearance times — 3 to 4 a day in cities, 1 to 2 in rural areas",
          "Emptied by the Box Detaching Assistant or the postman",
          "Contents carried to the parent office in a locked bag",
        ],
        source: "PO Guide Part I — Posting",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Special boxes are exclusive",
        lead: "'For letters only' means letters and postcards — nothing else",
        body: [
          "Boxes marked 'For letters only' must be used for the posting of letters and postcards only. The special boxes provided in the cities for Air Mail articles and Quick Mail Service (QMS) articles are equally exclusive — any other article posted in them is liable to detention.",
          "A QMS article must bear the full PIN below the name of the town of destination, so that the quick stream can be sorted without a pause.",
        ],
        points: [
          "'For letters only' — letters and postcards only",
          "Air Mail and QMS boxes — their own classes only; wrong postings liable to detention",
          "QMS articles — full PIN below the destination town's name",
        ],
        source: "PO Guide Part I, Section I — Clause 19",
        origin: "book",
      },
      {
        kind: "concept",
        title: "What will not fit a box — the window",
        lead: "Oversize letters and bulk postings are received by hand",
        body: [
          "Large official or other letters which, owing to their size, cannot be posted in the letter boxes may be received by hand at the window of the van or the post office. There is equally no objection to receiving at the window letters or packets posted in bulk.",
          "The condition is the same as for the box: the postage and any late fee must be fully prepaid. Size or bulk is the reason for the window — it is never a way around counter booking for articles that must be booked, receipted and registered.",
        ],
        points: [
          "Oversize official and other letters — handed in at the van or office window",
          "Bulk postings of letters or packets — equally acceptable at the window",
          "Condition — postage and any late fee fully prepaid",
        ],
        source: "PO Guide Part I, Section I — Clause 20",
        origin: "book",
      },
      {
        kind: "quote",
        label: "PO Guide Part I — the date stamp at the parent office",
        text: "All articles, whether collected from letterboxes or booked at the counter, are stamped at the parent office with the date stamp, which shows the office name, date and hour of stamping; unstamped or post-dated articles are liable to be returned.",
        decode: "The round mark is the article's birth certificate. Whether the article came from a letter box or the counter, the parent office stamps it with the office name, the date and the hour — and that impression, not the moment of dropping, fixes the official date of posting, the date from which every guarantee and time limit runs. Articles found unstamped, insufficiently stamped, or bearing a post-dated impression are liable to be returned to the sender; and an article posted in a box after the day's last clearance is stamped with the date of the following clearance and dispatched with the next day's mail.",
        source: "PO Guide Part I — Posting (Manual Vault extract)",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the 5:15 appeal",
        text: "A trader finishes an appeal letter at 5 PM and drops it into the street letterbox at 5:15 — fifteen minutes after the last clearance. The letter lies in the box all night, receives the next morning's date stamp, and misses that day's mail van as well. When the appeal reaches the authority, the deadline has passed by exactly the day the letter spent sleeping in the box. Lesson: the official date of posting follows the clearance, not the drop — post before the last clearance.",
      },
      {
        kind: "steps",
        title: "From the box to the dispatch — how accepted mail travels",
        items: [
          {
            title: "Sorted into bundles",
            text: "Articles are sorted by destination into bundles, each tied with a label showing the destination office.",
          },
          {
            title: "Bagged and sealed",
            text: "The bundles are made over in sealed mail bags bearing labels that show the dispatching office, the destination, the dispatch number and the date — and every bag is handed over against a receipt.",
          },
          {
            title: "Counted and signed at every interchange",
            text: "At each interchange the receiving officer counts the bags against the dispatch list and signs for them before onward transmission, so a missing bag is noticed within hours.",
          },
        ],
        source: "PO Guide Part I — bagging, dispatch and transit custody",
      },
      { kind: "diagram", diagramId: "ch06-letter-day" },
      {
        kind: "table",
        title: "How articles enter the system (posting)",
        columns: ["Article", "How it must be posted", "Why"],
        rows: [
          ["Ordinary letter / postcard", "Letterbox or counter", "No receipt or record needed"],
          ["Registered article", "Counter only", "Receipt issued; article entered in register"],
          ["Insured article", "Counter only, sealed at the counter", "Value declared and covered"],
          ["Value-payable (VPP) article", "Counter only", "Amount to be collected from addressee"],
          ["Parcel", "Parcel counter only", "Weighed, examined and booked"],
        ],
        note: "Rule of thumb: if the service gives a receipt, the article cannot enter by letter box.",
        source: "PO Guide Part I — Posting",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The letterbox traps the examiner sets",
        text: "Machine-franked articles are never posted in letter boxes — clause 18's standing exception. Registered, insured, value-payable and parcel articles enter only over the counter, because each issues a receipt and an entry in a register. And a wrong posting into a special box is not forwarded — it is detained.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — when to post and how postage must be shown (clauses 21-25)
  // ==========================================================================
  {
    heading: "Articles requiring special treatment",
    source: "Syllabus topic · PO Guide Part I, Section I",
    blocks: [
      {
        kind: "para",
        text: "The Guide's remaining posting rules fix time and manner. Clause 21 gives anything needing special treatment a deadline of its own; clause 22 advises the ordinary poster to post early; clauses 23 to 25 govern the stamps themselves. Behind them runs the mail's own clock — the morning mail reaches the delivery office by about 6 AM, the postman has sorted his beat by 8, and the round begins by 9.",
      },
      {
        kind: "concept",
        title: "The half-hour rule",
        lead: "Registered, insured, value-payable and certificate-of-posting articles must beat the mail by thirty minutes",
        body: [
          "Articles intended to be registered or insured, articles intended to be sent value-payable, and articles for which certificates of posting are required must be presented at the post office at least half an hour before the time fixed for the closing of the mail they are meant for. The required superscription — 'Registered', 'Insured for Rs ___', 'Value-payable for Rs ___' — goes at the top of the address side of the cover.",
          "One companion rule: air mail articles bearing high-value adhesive postage stamps may be presented at the counters of post offices or mail offices to have the stamps defaced in the presence of the person presenting the articles, before they are sent for onward transmission.",
        ],
        points: [
          "Half an hour before the mail closes — the presentation deadline",
          "Superscription at the top of the address side",
          "High-value adhesives on air mail — defaced at the counter in the presenter's presence",
        ],
        source: "PO Guide Part I, Section I — Clause 21",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Post early — the desirability rule",
        lead: "Last-minute posting congests the office and the R.M.S. and ends in detention",
        body: [
          "If articles are posted just at the time the mails are due to be dispatched, there is heavy congestion in Post Offices and R.M.S. Offices and a real likelihood of detention and delay. The public are therefore advised to post their mails as and when they are ready, without waiting for the last clearance, and to endeavour to post as early in the day as possible.",
          "The advice exists because last-minute posting is precisely what ends in detention and delay — the two penalties clause 22 names.",
        ],
        points: [
          "Post as and when ready — never save mail for the last clearance",
          "Aim for the earliest hour of the day",
          "Last-minute posting — congestion in Post Offices and R.M.S. Offices, detention and delay",
        ],
        source: "PO Guide Part I, Section I — Clause 22",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Two different lines in the day — late fee and final dispatch",
        text: "Each office prescribes a late-fee cut-off, typically about 30 minutes before closing: an article booked after it attracts a late fee but is still dispatched the same day. An article booked after the final dispatch time waits for the next dispatch. Trap: late fee does NOT mean next-day dispatch — cross the first line and you pay for speed; cross the second and you lose the day.",
      },
      {
        kind: "concept",
        title: "Manner of affixing postage stamps",
        lead: "Stuck to the article itself, at the top right of the address side",
        body: [
          "Stamps affixed to a letter or packet must be completely adherent to the article itself — never to any part of its contents, nor to any separate label or other device tied or attached to the article. They should be affixed to the right-hand top corner of the address side.",
          "A stamp that rides on a label or on a content is not postage properly shown. The position rule exists so that the counter and the sorting staff can read the prepayment and the address in one glance.",
        ],
        points: [
          "Completely adherent to the article itself",
          "Never to the contents or to a tied label or device",
          "Right-hand top corner of the address side",
        ],
        source: "PO Guide Part I, Section I — Clause 23",
        origin: "book",
      },
      {
        kind: "concept",
        title: "No stamp lookalikes — and the fewest stamps",
        lead: "The address side carries nothing that mimics a stamp; higher denominations beat stamp clutter",
        body: [
          "Labels, stamps, seals or other markings which are not postage stamps but are likely to be mistaken for postage stamps must not be attached to or impressed on the address side — charity labels and seals are the classic offenders. The prohibition applies equally where any marking makes the address difficult to decipher or hampers the work of the postal officials, and impressions likely to be mistaken for franking-machine impressions are barred as well.",
          "The positive half of the rule: use the minimum number of stamps by choosing the appropriate higher denominations. A rash of low-value stamps takes up unnecessary space on the article, leaves less room for the address, increases the staff's work and entails waste of valuable stamp paper and printing charges.",
        ],
        points: [
          "No charity labels, seals or franking-like impressions on the address side",
          "Nothing that obscures the address or hampers the staff",
          "Fewest stamps — higher denominations preferred",
        ],
        source: "PO Guide Part I, Section I — Clauses 24-25",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch06-day-clock" },
      { kind: "stats" },
    ],
  },

  // ==========================================================================
  // SECTION 3 — what the law counts as delivery (clauses 35-37, 50, 89)
  // ==========================================================================
  {
    heading: "Delivery of postal articles",
    source: "Syllabus topic · PO Guide Part I, Section I",
    blocks: [
      {
        kind: "para",
        text: "Delivery takes the article out of the system, and the Guide opens the delivery rules with the definition the Post Office Act itself uses. From that definition flow the signature rule for registered articles, the seven-day ladder for refusal and absence, and the special cases of the addressee who will not pay, or has died.",
      },
      {
        kind: "definition",
        term: "Delivery",
        text: "For the purposes of the Post Office Act, a postal article is deemed to be delivered to the addressee when it is delivered at his house or office, or to the addressee, or to his servant or agent or other person considered to be authorized to receive the article according to the usual manner of delivering postal articles to the addressee.",
        source: "PO Guide Part I, Section I — Clause 35",
      },
      {
        kind: "concept",
        title: "Who may receive — the usual-manner test",
        lead: "Ordinary mail touches the letterbox; accountable mail touches the hand",
        body: [
          "Unregistered articles are delivered by being dropped into the addressee's letterbox where one exists, or handed over personally. Registered articles are delivered personally against the addressee's signature in the delivery book — the two classes travel the same streets but finish by different doors.",
          "The definition tolerates a servant, an agent, or another person whom the usual course of the addressee's business or household treats as authorized to receive postal articles. It does not tolerate a passing well-wisher — and for registered articles the Post Office asks for the authority in writing.",
        ],
        points: [
          "Unregistered — the addressee's letterbox, or a personal handover",
          "Registered — personal delivery against signature in the delivery book",
          "Servant or agent in the usual course may receive; a stranger may not",
        ],
        source: "PO Guide Part I — Delivery",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the neighbour who could not sign",
        text: "A postman reaches a house with a registered article; the elderly addressee is out and only a neighbour is present. The neighbour offers to take the article, but the postman declines: delivery is complete only at the addressee's house or office, to the addressee, or to a person the usual course treats as authorized. He drops an intimation slip instead, and the addressee collects the article at the office the next day, signing the delivery book there. Lesson: a neighbour may witness, but only the addressee or an authorized agent may receive a registered article.",
      },
      {
        kind: "concept",
        title: "Registered delivery — the signed receipt and the intimation slip",
        lead: "No registered article moves without a signature; absence buys seven days, not a waiver",
        body: [
          "No registered article of any kind will be delivered unless and until the addressee, or his agent authorized in writing, has signed a receipt for it — in the prescribed form, which the postman presents for signature at the door. The signature is the legal proof that the article reached the right hands.",
          "When the addressee is absent, the postman drops an intimation slip (Form MS-3) and the article is retained at the office for seven days for collection; if it is still undelivered at the end of that period, it is returned to the sender. The clock runs from the first intimation, not from the customer's convenience.",
        ],
        points: [
          "Receipt in the prescribed form — signed before delivery",
          "Addressee, or an agent authorized in writing",
          "Absent addressee — intimation slip Form MS-3 and seven days at the office",
        ],
        source: "PO Guide Part I, Section I — Clause 36 and delivery procedure",
        origin: "book",
      },
      {
        kind: "quote",
        label: "Clause 37 — Refusal of registered articles presented for delivery (as printed in the Guide)",
        text: "If the addressee, while refusing to take delivery on presentation of the registered article to him, makes an application in writing to the post office of delivery for the detention of the article or if the addressee is not found at the address given on the article, the article shall be detained in the post office for a period not exceeding 7 days from the date of its presentation to the addressee or from the date it is last sent out for delivery as the case may be. If the addressee fails to take delivery of the article from the post office within the said period of seven days, the article will be returned to the office of posting for delivery to the sender. The remark 'Refused' will be recorded on the article if the addressee fails to take delivery after requesting for detention. NOTE - The expression 'office of posting' means the delivery post office which serves the address of the sender.",
        decode: "Two doors into detention: a written application after refusal, or an addressee not found at the given address. Either way the article waits at the office for up to seven days, counted from the day it was presented to the addressee or last sent out for delivery; then it travels back to the office of posting for delivery to the sender. Detention asked for and never used earns the remark 'Refused'. And memorise the Note: the office of posting is not the booking counter — it is the delivery post office which serves the sender's address.",
        source: "PO Guide Part I, Section I — Clause 37",
      },
      {
        kind: "concept",
        title: "When the addressee will not pay",
        lead: "No take, no pay — 'Refused' across the cover",
        body: [
          "The addressee of an article on which an amount is due is not bound to pay that amount to the Post Office if he does not want to take delivery of the article. In that case the postman writes the word 'Refused' across the cover, and the article returns.",
          "The refusal must be endorsed with the date, and a witness's signature obtained where possible — an unendorsed 'Refused' can be legally challenged, which is why the endorsement discipline is examined.",
        ],
        points: [
          "The addressee is not bound to pay for an article he will not take",
          "'Refused' written across the cover by the postman",
          "Endorse with the date; witness where possible",
        ],
        source: "PO Guide Part I, Section I — Clause 50 · official practice",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Articles addressed to persons who have died",
        lead: "Unclaimed treatment — with a postmaster's discretion for the near relative",
        body: [
          "Articles addressed to deceased persons are ordinarily dealt with in the same manner as unclaimed articles. A postmaster may, however, exercise his discretion and deliver such an article to a near relative of the deceased who has applied for it or wishes to receive it — provided four conditions hold.",
          "The article must be uninsured and must not appear to contain any valuable property; there must be no doubt as to the applicant's title to receive it; and there must be no counter-claimant and no likelihood of dispute. In all other cases, the application is addressed to the Head of the Circle concerned.",
        ],
        points: [
          "Ordinary course — treated as unclaimed articles",
          "Discretion — a near relative may receive, if the article is uninsured",
          "No valuables, no doubt of title, no dispute — or the Head of the Circle decides",
        ],
        source: "PO Guide Part I, Section I — Clause 89",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch06-registered-vs-unregistered" },
      {
        kind: "table",
        title: "How articles leave the system (delivery)",
        columns: ["Situation", "What the postman does", "Time limit"],
        rows: [
          ["Addressee present — unregistered article", "Drops it in the letterbox / hands it over", "—"],
          ["Addressee present — registered article", "Personal delivery against signature in the delivery book", "—"],
          ["Addressee absent — registered article", "Drops intimation slip (Form MS-3); article held at office", "7 days"],
          ["Addressee refuses delivery", "Endorses 'Refused' with date (witness where possible); returns via RLO", "—"],
          ["Urgent article after hours", "Delivery authorised by the postmaster against a special fee", "—"],
        ],
        source: "PO Guide Part I, Section I — Clauses 35-37 (delivery)",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Detention mathematics — the examiner's arithmetic",
        text: "The seven days run from the date of presentation to the addressee or from the last delivery attempt — never from the date of booking. One written application after refusal buys up to seven days in detention, and detention requested but never used earns the 'Refused' remark. The seven-day retention belongs to registered articles awaiting the addressee; parcels follow their own seven-and-fifteen-day schedule in the parcel chapter.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — the Guide's own kinds of delivery (free, window, afternoon, special)
  // ==========================================================================
  {
    heading: "Kinds of delivery recognised in the Guide",
    source: "Syllabus topic · PO Guide Part I, Section I",
    blocks: [
      {
        kind: "para",
        text: "Not every article reaches the door. Where the postman's round stops, the Guide substitutes other kinds of delivery — the window for addresses beyond the free limits, a second afternoon round for registered articles that failed in the morning, and a special messenger for genuine urgency. Learn the four kinds side by side.",
      },
      {
        kind: "quote",
        label: "PO Guide Part I — Free delivery (official extract)",
        text: "All postal articles addressed to places within the free delivery limits of a post office are delivered free of all charge at the residences of the addressees. Beyond the free delivery limits, articles are not carried out by the postman; they are delivered at the post office, intimation being sent to the addressees.",
        decode: "Free delivery stops at the notified limits, and the limits are the whole rule. Inside them the postman carries to the residence, parcels included. Beyond them the article waits at the office, an intimation goes out, and the addressee collects at the window.",
        source: "PO Guide Part I, Section I",
      },
      {
        kind: "concept",
        title: "The free delivery area — and where it stops",
        lead: "Inside the limits, free at the door; beyond them, the window",
        body: [
          "Every delivery post office draws up the limits within which its postmen carry mail to the door — the free delivery area. Within these limits all articles, parcels included, are delivered free of charge, ordinarily once a day, and bigger offices may be sanctioned a second round.",
          "Beyond the limits there is no free delivery: the article is kept at the post office, an intimation is sent to the addressee, and he collects it at the window — the Guide's window delivery. A customer who expects frequent mail beyond the limits may instead rent a private post box at the office, so that his articles wait safely for him.",
        ],
        points: [
          "Limits drawn up by every delivery office",
          "Inside — free at the residence, ordinarily once a day, a second round where sanctioned",
          "Beyond — article kept at the office, intimation sent, collection at the window",
          "Frequent mail beyond the limits — rent a private post box",
        ],
        source: "PO Guide Part I, Section I — free delivery and window delivery",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Afternoon delivery of registered articles",
        lead: "Morning failures go out again with the second round",
        body: [
          "An unregistered letter can simply be dropped into the addressee's letterbox, but a registered article needs a signature — and addressees are often out at work when the morning round calls. Where a post office has more than one delivery, registered articles which cannot be delivered with the ordinary or morning delivery are presented again with the afternoon delivery, instead of lying at the office.",
          "The addressee may alternatively arrange with the delivering office to take delivery at the post office itself, against the intimation slip and his signature. Either way, the seven-day retention period still applies before the article is returned.",
        ],
        points: [
          "Applies where the office maintains more than one delivery",
          "Morning failures — presented again with the afternoon round",
          "Or window collection against the intimation slip and signature",
          "Seven-day retention still runs before return",
        ],
        source: "PO Guide Part I, Section I — afternoon delivery",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Special delivery — when the messenger goes out",
        lead: "A fee per article, in addition to postage, for delivery beyond the limits or outside the hours",
        body: [
          "When an article must reach an address outside the free delivery limits, or at an hour outside the ordinary rounds, delivery may be arranged by special messenger: the postmaster sanctions the deputation, and the prescribed special delivery fee is payable for each article so delivered, in addition to all postage already paid. The facility is reserved for genuinely urgent articles — legal notices, medical samples, emergency communications. After-hours delivery similarly needs the postmaster's authority against the special fee, and Speed Post articles are delivered on priority.",
          "It must not be confused with the additional fee charged for doorstep delivery of parcels by the parcel postman: that is a delivery charge on a parcel, not a messenger fee for urgency. In cash-on-delivery parcels the postman collects the price and issues a receipt before handing the parcel over — cash first, parcel second, receipt always.",
        ],
        points: [
          "The postmaster sanctions the deputation",
          "Prescribed fee per article, in addition to the postage",
          "For urgent articles beyond the limits or outside the ordinary hours",
          "Distinct from the parcel postman's doorstep delivery fee",
        ],
        source: "PO Guide Part I, Section I — special delivery",
        origin: "book",
      },
      {
        kind: "table",
        title: "Kinds of delivery recognised in the Guide",
        columns: ["Kind of delivery", "How it works"],
        rows: [
          ["Ordinary delivery", "Free, at the addressee's residence, with the daily round; a second round only where sanctioned"],
          ["Window delivery", "Article kept at the office for addresses beyond the free delivery limits; addressee collects against intimation"],
          ["Afternoon delivery", "Registered articles failed in the morning round are presented again with the afternoon round where one exists"],
          ["Special delivery", "By special messenger, outside the free delivery limits or the ordinary hours, on the prescribed fee per article"],
        ],
        source: "PO Guide Part I, Section I",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The delivery checklist the examiner reads out",
        text: "Inside the free limits — delivered free at the residence, parcels included. Beyond the limits — no carry-out; intimation and window delivery. Registered — never without a signature on the prescribed form, whether the article succeeds in the morning round or goes out again in the afternoon. Special messenger — the postmaster's sanction and the fee per article on top of the postage. And the private post box is the customer's own answer to life beyond the limits.",
      },
    ],
  },
];
