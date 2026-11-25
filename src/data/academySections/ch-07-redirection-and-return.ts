/**
 * DAK 360 — Chapter 7 — Redirection & Return of Postal Articles
 * ─────────────────────────────────────────────────────────────────────────────
 * A premium v2 chapter file, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the Guide's own clause order — the forwarding rules first
 *      (clauses 67-71), then the change-of-address instruction (72-73),
 *      then the return ladder (74-76).
 *   2. The Guide's clauses as printed are the primary narrative. The
 *      enrichment's fee-based redirection regime (Form CP-1, Rs 200 a year,
 *      one-year validity, old-to-new parcel postage) differs from the book's
 *      printed clauses on duration and parcel fees — each conflict is shown
 *      honestly in a compare block with the exam answer spelled out, never
 *      silently replaced.
 *   3. Study-pack and enrichment material (Manual Vault extracts, fact
 *      tables, case studies, exam traps, rapid-fire oneliners) is WOVEN into
 *      the exact concept it belongs to — nothing homeless, nothing repeated.
 *
 * Facts policy: every figure below is printed in PO Guide Part I, its study
 * pack, or the chapter's enrichment (Manual Vault extracts). No emoji,
 * English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Redirection forwards a postal article that cannot be delivered because the addressee is elsewhere; return brings back an article that cannot be delivered anywhere. This chapter walks the Guide's safety-valve pair — the forwarding clauses with their bars and fees, the change-of-address instruction that switches redirection on, and the return ladder that ends at the sender's door.",
  why: "People move constantly — for work, marriage, education — and without redirection every move would mean lost mail; without return, undeliverable articles would pile up inside the network. Together the two rules keep the promise that mail either reaches or comes back, but is never silently lost.",
  example: "Mr. Sharma lived in Pune for thirty years, then moved to Bangalore to live with his son. He furnishes written instructions at both offices — the one he leaves and the one he goes to. Thereafter every letter addressed to Pune is redirected free to Bangalore; his parcels pay further postage of half the prepaid rate for each redirection, on his written instruction; and the instruction lives three months, renewable within that time, or it lapses.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the forwarding rules (clauses 67-71)
  // ==========================================================================
  {
    heading: "Redirection",
    source: "Syllabus topic · PO Guide Part I, Section I",
    blocks: [
      {
        kind: "para",
        text: "Redirection is the book's safety valve for mail that cannot be delivered because the addressee is elsewhere: instead of coming back, the article is forwarded to another post office for delivery to him. Study it as one generous base rule with two hard bars, a fee exception for parcels, and the written instruction that switches it on.",
      },
      {
        kind: "quote",
        label: "Clause 67 — Redirection (as printed in the Guide)",
        text: "(1) A postal article which cannot be delivered by the post office to which it is addressed owing to the addressee being elsewhere may be redirected, free of charge, save as otherwise provided in clause 71 to another post office for delivery to him. (2) If a postal article or a notice of the arrival has once been tendered to the addressee by the post office, it will not be re-directed to his address elsewhere.",
        decode: "The base rule is generous — free forwarding to another post office when the addressee is elsewhere, with clause 71's parcel fee the only carve-out. The second half is the first hard bar: once the article, or even a notice of its arrival, has been tendered to the addressee, it will never be redirected. Tender ends the journey's flexibility.",
        source: "PO Guide Part I, Section I — Clause 67",
      },
      {
        kind: "concept",
        title: "The two bars — never after tender, never in transit",
        lead: "Redirection happens only at the addressed office, and only before tender",
        body: [
          "Bar one is clause 67(2): if a postal article, or a notice of its arrival, has once been tendered to the addressee by the post office, it will not be re-directed to his address elsewhere. Tender fixes the article to that addressee at that address.",
          "Bar two is clause 68: a postal article cannot be intercepted and re-directed while in transit. It can only be re-directed at the post office to which it is addressed — the one place where the instruction on file can be applied to it.",
        ],
        points: [
          "Once tendered — never redirected",
          "No interception and redirection while in transit",
          "The addressed office is the only place redirection happens",
        ],
        source: "PO Guide Part I, Section I — Clauses 67(2) and 68",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Re-posting after delivery — unopened travels free",
        lead: "By the Post Office always free; by the addressee's agent only if unopened",
        body: [
          "A postal article redirected to any place served by the inland post by an officer of the Post Office, after its delivery, is always transmitted free of further charge. Redirected by an agent of the addressee, it travels free only on conditions: the article must not have been opened, and it must have been either returned to the postman or re-posted at the place of delivery — a registered article must come back to the postman at the place of delivery with the receipt unsigned. A postmaster so authorized by a general or special order of the Head of the Circle may require the addressee to give a receipt at the time of delivery.",
          "The penalty arm follows: an article re-posted after having been opened, or re-posted at any place other than the place at which it was delivered, is treated as posted for the first time and charged with postage accordingly. A registered article of which delivery has been taken can be re-posted only under the conditions prescribed for a fresh registered posting — though no fresh postage is charged if the article has not been opened.",
        ],
        points: [
          "Officer of the Post Office — always transmitted free",
          "Agent of the addressee — unopened, and returned to the postman or re-posted at the place of delivery",
          "Registered article — back to the postman with the receipt unsigned",
          "Opened, or re-posted elsewhere — a fresh posting, charged with postage accordingly",
        ],
        source: "PO Guide Part I, Section I — Clauses 69-70",
        origin: "book",
      },
      {
        kind: "concept",
        title: "What may be redirected",
        lead: "Everything follows the addressee except two cautious cases",
        body: [
          "Letters, letter cards, postcards, packets and parcels may all be redirected. Two classes travel under restraint: registered newspapers may be redirected for one issue only, and insured articles may be redirected only if the new address lies within the same Circle.",
          "The restraint is a risk rule — the Department will not let high-value mail hop across Circle boundaries under a simple endorsement, and it will not carry a subscriber's newspaper to a new town on the strength of one standing instruction.",
        ],
        points: [
          "Letters, letter cards, postcards, packets, parcels — redirectable",
          "Registered newspapers — one issue only",
          "Insured articles — only within the same Circle",
        ],
        source: "PO Guide Part I — Redirection",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Parcels pay half the prepaid rate",
        lead: "Each redirection charges half the original postage — with printed exceptions",
        body: [
          "A parcel redirected to any place served by the inland post is chargeable, in respect of each redirection, with further postage amounting to half the prepaid rate — except where the original address and the substituted address are within the delivery area of the same post office or within the same post town. Parcel redirection is not undertaken unless the addressee or his agent gives written instruction in the matter.",
          "Two printed Notes complete the rule. Note 1: no redirection fee is recovered from the sender where a parcel has been returned as unclaimed or refused, for delivery to him within the delivery area of the post office of issue or the same post town — in other cases the sender pays half the prepaid rate for each redirection. Note 2: no redirection fee is charged on inland parcels addressed to troops, which travel free when redirected within India.",
        ],
        points: [
          "Half the prepaid rate — for each redirection of a parcel",
          "Exception — same post office's delivery area, or the same post town",
          "Undertaken only on the addressee's or his agent's written instruction",
          "Troop parcels — redirected free within India",
        ],
        source: "PO Guide Part I, Section I — Clause 71",
        origin: "book",
      },
      {
        kind: "compare",
        title: "What a redirected parcel pays — the book's clause or today's schedule",
        book: "Clause 71 of the Guide charges each redirection of a parcel with further postage amounting to half the prepaid rate — except where the original and the substituted address lie within the delivery area of the same post office or the same post town — and undertakes parcel redirection only on the addressee's or his agent's written instruction.",
        today: "Under the fee-based redirection provisions, a redirected parcel is charged the additional postage for the leg from the old office to the new office, collected on delivery from the addressee.",
        examAnswer:
          "Read the question's wording: questions quoting clause 71 expect half the prepaid rate per redirection; questions about today's fee-based facility expect the old-office-to-new-office postage, collected on delivery.",
        source: "PO Guide Part I, Section I — Clause 71 · fee-based redirection provisions",
      },
      { kind: "diagram", diagramId: "ch07-redirection-return" },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the instruction that switches redirection on (clauses 72-73)
  // ==========================================================================
  {
    heading: "Change of address",
    source: "Syllabus topic · PO Guide Part I, Section I",
    blocks: [
      {
        kind: "para",
        text: "Redirection does not run by itself — the addressee switches it on with written instructions, and the Guide is particular about their form, their scope and their life. Clause 72 prescribes instructions at both offices, simple and direct; clause 73 gives them three months. Today the same job is also administered as a fee-based facility on a prescribed form — the two regimes are set side by side below.",
      },
      {
        kind: "concept",
        title: "Instructions at both offices",
        lead: "Written instructions at the office you leave and the office you join — simple and direct",
        body: [
          "Persons changing their address should furnish the post office both at the place which they are leaving and at the place to which they are going with written instructions regarding the disposal of postal articles — including money orders — received to their address. The instruction must be simple and direct, and must state whether it is intended to apply to all postal articles, and whether to the person giving it only or also to members of his family or household.",
          "Complicated or conditional instructions, or anything in the nature of a tour programme, will not be attended to. And separate written instructions are required for every change of address — one instruction does not travel with the addressee to his next move.",
        ],
        points: [
          "Both offices — the one left and the one joined",
          "Scope stated in writing — all articles; the person only, or family and household",
          "Money orders included",
          "Complicated, conditional or tour-programme instructions not attended to",
        ],
        source: "PO Guide Part I, Section I — Clauses 72(1) and 73",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The foreign-post bar",
        lead: "Inland letter mail stops at the edge of the inland post",
        body: [
          "Articles of the letter mail originally posted for transmission by the inland post will not be redirected to places not served by the inland post — not without express instructions from the addressee in writing to that effect, and not unless the conditions required for transmission by the Foreign Post are fulfilled. Persons leaving India are therefore advised to leave written instructions, or to appoint an agent in India to receive letters and other articles that may arrive after departure.",
          "Unpaid or insufficiently paid inland packets will not be redirected to foreign countries unless fully prepaid at the rate applicable for transmission by the Foreign Post. And the Indian Post Office is not responsible for any action taken by the country of destination on an inland article received by it in contravention of that country's regulations.",
        ],
        points: [
          "No redirection beyond the inland post without express written instructions",
          "Foreign-post conditions must also be fulfilled",
          "Persons leaving India — leave instructions, or appoint an agent in India",
          "Unpaid or short-paid inland packets — not redirected abroad unless fully prepaid at the foreign rate",
        ],
        source: "PO Guide Part I, Section I — Clause 72(2)",
        origin: "book",
      },
      {
        kind: "quote",
        label: "PO Guide Part I — the fee-based redirection request",
        text: "An addressee moving to a new address within India may have his articles redirected by filing a redirection request at the post office serving his old address, specifying the new address, the period (up to one year, renewable) and the family members covered, on payment of the prescribed fee (Rs 200 for one year for individuals).",
        decode: "One form, one fee, one year of following mail — that is today's fee-based facility. Note the filing point, a favourite trick: the request is filed at the OLD office, the one serving the address being left. Clause 72's advice to instruct both offices remains the book's printed position; the fee regime runs the same service on a single prescribed form.",
        source: "PO Guide Part I — the fee-based redirection provisions (Manual Vault extract)",
      },
      {
        kind: "factgrid",
        title: "The fee-based facility — quick figures",
        facts: [
          { label: "Application form", value: "CP-1" },
          { label: "Where filed", value: "The old post office — the one serving the address being left" },
          { label: "Fee (individuals)", value: "Rs 200 for one year" },
          { label: "Maximum period", value: "One year, renewable" },
          { label: "After expiry", value: "Articles returned to the sender as 'Addressee Left'" },
        ],
        source: "PO Guide Part I — the fee-based redirection provisions",
      },
      {
        kind: "compare",
        title: "How long a redirection instruction lives",
        book: "Clause 73: instructions will not ordinarily be attended to for a longer period than three months unless renewed within that time; a longer period may be specified only by persons leaving India. Separate written instructions are required for every change of address.",
        today: "The fee-based facility on Form CP-1 runs for up to one year for individuals at Rs 200, renewable on payment.",
        examAnswer:
          "Read the question's wording: questions quoting the Guide's clause expect three months, renewable within that time; questions about today's facility expect one year at Rs 200 for individuals.",
        source: "PO Guide Part I, Section I — Clause 73 · fee-based redirection provisions",
      },
      { kind: "diagram", diagramId: "ch07-instruction-clock" },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the thirteenth month",
        text: "A retired professor moves from Coimbatore to his native village and files a redirection request, paying Rs 200 for one year. For twelve months his journals and letters follow him faithfully. In the thirteenth month, having forgotten the expiry, he waits for an important pension letter — which arrives at Coimbatore, meets an expired redirection, and travels back to the sender as 'Addressee Left'. He must now renew the redirection and ask the sender to re-post. Lesson: a redirection lives only as long as its period — renew before it runs out, or incoming mail starts bouncing home.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The redirection traps",
        text: "Direction first: redirection is forward, to the new address; return is backward, to the sender — the examiner banks on the swap. The Rs 200 fee is per year for an individual — never per article, never per month. The fee-based request is filed at the old office, the one serving the address being left. And complicated, conditional or tour-programme instructions are simply not attended to.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the return ladder (clauses 74-76)
  // ==========================================================================
  {
    heading: "Return to sender",
    source: "Syllabus topic · PO Guide Part I, Section I",
    blocks: [
      {
        kind: "para",
        text: "Return is the opposite safety valve: what cannot be delivered anywhere must come back to the sender. The Guide builds the journey home as a detention ladder with fixed waiting periods, a set of at-once rules that skip the waiting, the Returned Letter Office for articles that carry no way home on the cover — and the sender's own obligation to pay what is due on arrival.",
      },
      {
        kind: "concept",
        title: "The waiting rules — seven days, three days, seven days",
        lead: "Unknown addressees are searched for; the article waits while enquiries run",
        body: [
          "Articles whose addressees are not known, have left the station of address without intimating their fresh address, or are not found at the address given on the article, are ordinarily kept in deposit in the head, sub or branch post office to which they are addressed, for a period of seven days after all enquiries to find the addressee have proved unsuccessful. After the seven days, articles — insured articles included — which bear clearly on the outside the names and addresses of the senders and on which no postage or other sum is due to be recovered, are returned direct to the senders; the other articles are forwarded to the Returned Letter Office for disposal.",
          "Two shorter clocks run alongside: undelivered telegrams in course of transmission by post are kept in the post office to which they are addressed for three days and then returned to the telegraph office by which they were posted; and undelivered packets of registered newspapers are returned direct to the sender after seven days. A redirected article found undeliverable is not kept in deposit at all, once it has been ascertained that the addressee cannot be found.",
        ],
        points: [
          "Unknown, left without intimation, or not found — seven days in deposit after enquiries fail",
          "Sender-named and nothing due — returned direct after the seven days",
          "Telegrams in transmission by post — three days, then back to the posting telegraph office",
          "Newspaper packets — direct to the sender after seven days",
          "Redirected and undeliverable — no deposit",
        ],
        source: "PO Guide Part I, Section I — Clause 74(b)-(d)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The at-once rules — refused, gone from India, deceased",
        lead: "Three cases skip the waiting, with printed exceptions that go straight home",
        body: [
          "Articles whose addresses are so illegible or incomplete as to render delivery impossible, or whose wrappers get lost or detached, are sent at once to the Returned Letter Office for disposal — except when they are fully prepaid and the sender's name and address appear on the outside, in which case they are returned to the sender. The same at-once route applies where the addressee has refused or omitted to take delivery after due notice, is known to have gone away from India without leaving instructions for the redirection of his correspondence, or is dead with no person to whom the article could properly be delivered.",
          "Two printed exceptions send articles home without the RLO. Refused unregistered articles which bear the sender's name and address clearly on the outside are returned direct to the office of posting by head and sub-offices. And unclaimed or refused insured articles, and refused uninsured registered articles including V.P. articles, are returned at once direct to the offices of posting for delivery to the sender — if such a sender cannot be found, only then do they go to the Returned Letter Office.",
        ],
        points: [
          "Illegible address or lost wrapper — at once to the RLO, unless fully prepaid with the sender outside",
          "Refused, gone from India without instructions, deceased with no proper recipient — at once to the RLO",
          "Refused unregistered with the sender named — direct to the office of posting",
          "Unclaimed or refused insured, and refused uninsured registered including V.P. — direct to the offices of posting",
        ],
        source: "PO Guide Part I, Section I — Clause 74(a) and (e)",
        origin: "book",
      },
      {
        kind: "definition",
        term: "Office of posting",
        text: "The delivery post office which serves the address of the sender — not the counter at which the article was booked. Articles returned 'to the office of posting' go home to the sender's own delivery office, which delivers them to the sender.",
        source: "PO Guide Part I, Section I — Note to Clause 74",
      },
      { kind: "diagram", diagramId: "ch07-detention-ladder" },
      {
        kind: "table",
        title: "The seven return endorsements",
        columns: ["Endorsement", "Meaning", "Formality"],
        rows: [
          ["Not Known", "Addressee not known at the address", "Witness (neighbour) signs where possible"],
          ["Refused", "Addressee refused to take delivery", "Endorsed with date; witness where possible"],
          ["Unclaimed", "Not collected within the retention period", "Office record of intimation"],
          ["Insufficient Address", "Address incomplete (e.g., no PIN code)", "—"],
          ["Postage Due", "Postage insufficient", "Deficiency noted"],
          ["Addressee Left", "Addressee gone; redirection expired", "—"],
          ["Prohibited", "Contents prohibited", "May lead to detention or prosecution"],
        ],
        note: "The endorsement is the legal reason for return — no endorsement, no valid return.",
        source: "PO Guide Part I — return of articles (fee provisions)",
      },
      {
        kind: "quote",
        label: "Clause 75 — Disposal in the Returned Letter Office (as printed in the Guide)",
        text: "(1) In the Returned Letter Office, further endeavours are made to find the addressees of articles other than refused articles or articles addressed to deceased persons. If the addressees cannot be found, those articles which bear the name of the sender in the cover are returned to the office of posting for delivery to the sender. Those which do not bear the name of sender on the cover are opened, for the purpose of ascertaining the name and address of the sender; if the necessary information is found, the article are returned to the sender; if it cannot be found, they are disposed of in the Returned Letter Office after being detained for a certain fixed period. (2) Refused articles and articles addressed to deceased persons are treated in the Returned Letter Office, in the same manner as articles the addresses of which cannot be found.",
        decode: "Inside the RLO the article gets its last chance: further endeavours to find the addressee — except for refused articles and articles addressed to deceased persons, which are treated as unfindable. A cover bearing the sender's name goes back to the office of posting; a cover bearing nothing is opened to find the sender. Found, and the article returns; not found, and it is detained for the certain fixed period and disposed of.",
        source: "PO Guide Part I, Section I — Clause 75",
      },
      {
        kind: "concept",
        title: "Inside the RLO — and the Dead Letter Office beyond",
        lead: "It opens only before a gazetted officer, and it keeps nothing forever",
        body: [
          "The Returned Letter Office examines each undeliverable article and opens it where necessary to find the sender's address and re-dispatch the article to him — and opening is a serious act, done only in the presence of a gazetted officer. Articles whose senders cannot be traced even after opening pass on to the Dead Letter Office: the RLO tries to send undeliverable mail home, the DLO receives what has no home to go to.",
          "Even the Dead Letter Office's shelves are not permanent. Articles remaining unclaimed are disposed of after the prescribed retention of about six months — printed matter by destruction, goods of value by auction.",
        ],
        points: [
          "Opening an article — only in the presence of a gazetted officer",
          "Sender untraceable even after opening — to the Dead Letter Office",
          "Disposal after about six months — destruction for printed matter, auction for goods of value",
          "RLO vs DLO — the RLO sends mail home; the DLO receives the homeless",
        ],
        source: "PO Guide Part I — return of articles",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the parcel that could not find its father",
        text: "An insured parcel arrives for a name nobody in the building recognises. The postman endorses 'Not Known', obtains a neighbour's signature, and sends it back through the Returned Letter Office. On the parcel's back, the sender's address is smudged beyond reading. The RLO — in the presence of a gazetted officer — opens the parcel, finds an invoice bearing the sender's name and address inside, and re-dispatches it to him. Lesson: the sender's address on the back is the article's ticket home, and when it fails, the RLO's opening before a gazetted officer is the last resort.",
      },
      {
        kind: "concept",
        title: "The sender pays — and may enquire",
        lead: "Every sum due on a returned article is owed by the sender; the enquiry form starts the search",
        body: [
          "The sender is bound to pay any postage or other sum due on the undelivered or refused articles returned to him, and if he refuses, the Post Office has the remedy described in clause 52 to recover the amount. Under the fee provisions the second journey has its own price list: return is free for letters and book packets, while parcels and insured articles bear a return fee equal to the original postage, recovered from the sender on delivery of the returned article.",
          "The sender is not left without a weapon of his own. The sender of a registered article that has not been delivered may file an enquiry — Form CP-2 — and offices along the route must certify the article's movement: if it has been returned, the sender is informed; if it is still in the system, a search is initiated.",
        ],
        points: [
          "Letters and book packets — returned free",
          "Parcels and insured articles — return fee equal to the original postage, collected on delivery",
          "Refusal to pay — the clause 52 remedy",
          "Enquiry — Form CP-2 sets the trace in motion along the route",
        ],
        source: "PO Guide Part I, Section I — Clause 76 · return and enquiry provisions",
        origin: "book",
      },
      { kind: "stats" },
      {
        kind: "callout",
        tone: "exam",
        title: "The 7-3-7 ladder — and the return traps",
        text: "Detention by clock: seven days for an unknown addressee, three days for a telegram in transmission by post, seven days for newspaper packets — while refusals, gone-from-India and deceased addressees wait not at all. The refused and insured exceptions return direct to the office of posting, which is the delivery office serving the sender — never the booking counter. And the RLO opens a sender-less cover only before a gazetted officer; the truly untraceable end in the Dead Letter Office.",
      },
    ],
  },
];
