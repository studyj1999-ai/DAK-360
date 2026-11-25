/**
 * DAK 360 — Chapter 23 — Postman Duties & Delivery Procedure
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium v2 chapter file, written to the PLAYBOOK standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the Manual's own arc — the day and the beat (Rules 60-94),
 *      then delivery by article type and identity (Rules 75, 100, 105, 108),
 *      then the failure cases and the returns (Rules 85, 90, 106, 107) with
 *      the penalties (109-110), then the modern layer (Rules 111-112).
 *   2. Enrichment material (Rules 60, 75, 85, 90, 100, the money-order ritual
 *      and the code of conduct, both case studies, the delivery matrix, every
 *      exam trap and rapid-fire line) is WOVEN into the exact rule it
 *      explains — the study pack for this chapter is empty, so the enrichment
 *      and the chapter's own verbatim rules carry everything.
 *   3. The mail-exchange routine belongs to Chapter 21 and the sorting bench
 *      to Chapter 22; this chapter keeps only the postman's side of the proof.
 *
 * Facts policy: every figure, form number and rule number below is printed in
 * Postal Manual Vol VI Part III (2021 revised edition), the chapter entry, or
 * the chapter's enrichment. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "The postman is the face of India Post at the doorstep, and Postal Manual Volume VI Part III (2021 revised edition) turns his round into a chain of written proof: a beat fixed by the postmaster, identity verified whenever doubt exists, a fixed return hour for undelivered articles, and a fixed cash accounting against the postage account. The same accountability now rides on the Postman Mobile Application.",
  why: "Once a letter leaves the counter, the only witnesses of delivery are the postman and the addressee — and in a service that carries registered, insured and V.P. articles and pays e-Money Orders in cash, the Department cannot run on trust alone. Every rule in this chapter exists to convert the round into proof.",
  example: "On his Guntur round, Postman Suresh asks the neighbours about a shifted addressee and notes the new address on the article; a V.P. addressee who refuses at home signs the receipt attached to the intimation, and the receipt is pasted into his book; an e-Money Order payee he does not know is paid only against an Identifier's Certificate; one undelivered registered letter comes back the same hour with the reason, his dated initials and Beat No. on the address side — before he pays his postage-account balance to the treasurer and marks his deliveries in the app.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the postman's day, his beat and his conduct
  // ==========================================================================
  {
    heading: "Postman Duties & Delivery Procedure",
    source: "Syllabus topic · Postal Manual Vol VI Part III (2021)",
    blocks: [
      {
        kind: "para",
        text: "Volume VI Part III builds the postman's day as an arc, not a list of separate rules: Rule 94 frames the WHERE — the beat is fixed and never left; Rule 105 frames the TO WHOM — identity is verified whenever doubt exists; Rules 106 and 107 frame the FAILURE CASES; Rule 108 frames the MONEY; Rules 109 and 110 close the loop with penalties; Rules 111 and 112 carry the same accountability onto the mobile screen. The day itself runs to a rhythm worth memorising before any of them.",
      },
      {
        kind: "quote",
        label: "Rule 60 — the day begins at the attendance register",
        text: "The postman shall report at the office at the prescribed time and sign the attendance register.",
        decode: "Punctuality is not cosmetic: the whole day's chain — sorting, sequencing, the start of the round — collapses if the postman arrives late. The signature in the attendance register is the first legal entry of the day and the first document an inquiry reads.",
        source: "Postal Manual Vol VI Part III, Rule 60",
      },
      {
        kind: "concept",
        title: "The postman's day — 9, 10, 2, 3",
        lead: "The rhythm the Manual builds its rules around",
        body: [
          "The postman reports at the office at the prescribed time and signs the attendance register — about 9 AM. Between reporting and the round he counts his articles and arranges them in delivery order, so that the round can start by about 10 AM.",
          "He returns from the beat about 2 PM, accounts for undelivered articles and uncollected money order cash, and by about 3 PM the supervisor's evening verification closes the day — the delivery book, the undelivered articles and the cash checked against each other.",
        ],
        points: [
          "9 AM — report and sign the attendance register",
          "9-10 AM — count and sequence the articles for the round",
          "10 AM to 2 PM — on the beat",
          "2-3 PM — return, account, supervisor's verification",
        ],
        source: "Postal Manual Vol VI Part III — the postman's working day",
        origin: "manual",
      },
      {
        kind: "definition",
        term: "Posting up",
        text: "Sequencing the articles in delivery order before the round begins — the postman's own sort, done at the office before he sets out.",
        source: "Postal Manual Vol VI Part III — preparation for the round",
      },
      {
        kind: "concept",
        title: "The beat and the kit",
        lead: "A round designed to be finished, and the tools that finish it",
        body: [
          "A beat is designed to be coverable in 4 to 6 hours on foot or by cycle — city beats especially. On his beat the postman also clears the street letter boxes and carries the collected mail back to the office: he is the network's collection point as well as its delivery point.",
          "His kit is standard issue: a mail bag with shoulder strap, the delivery book, pen and ink, a date stamp, a whistle, and a bicycle or motorcycle where the beat demands it.",
        ],
        points: [
          "Beat — built to finish in 4 to 6 hours, on foot or cycle",
          "Street letter boxes on the beat — cleared and carried back",
          "Kit — mail bag, delivery book, pen and ink, date stamp, whistle, bicycle or motorcycle",
        ],
        source: "Postal Manual Vol VI Part III — beat arrangement and equipment",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "The postman's code of conduct",
        text: "The postman must be polite and courteous to addressees, must not demand or accept tips or bribes, must not disclose the contents of any article, must not delay or withhold delivery, and must report suspicious articles or activities to the supervisor.",
        decode: "The uniform makes the postman the Department's face at every doorstep, so the Manual polices behaviour as strictly as cash. 'Not disclosing contents' is a secrecy rule; 'not withholding delivery' is an anti-blackmail rule — both are service offences, not etiquette tips.",
        source: "Postal Manual Vol VI Part III, Rules 60-120",
      },
      { kind: "diagram", diagramId: "ch23-postman-day" },
      {
        kind: "callout",
        tone: "exam",
        title: "How the examiner works this chapter",
        text: "Three ways, every year: which rule number carries which duty (94 the beat, 105 identity, 106 loss, 107 the 24-hour ceiling, 108 the cash); the exact prohibitions (the NOTE on advertising matter under Rule 94, the penalty boundaries of 109 and 110); and the correct sequence after a loss or a refusal. Learn the rule numbers with the duties — the cards below pair them deliberately.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — Rule 94: instructions for delivery
  // ==========================================================================
  {
    heading: "Instructions for delivery",
    source: "Postal Manual Vol VI Part III (2021), Rule 94",
    blocks: [
      {
        kind: "para",
        text: "Rule 94 is the delivery constitution. It fixes the beat, forbids the postman to leave it, orders him to deliver everything he can before returning, and then scripts the two hardest scenes of the round — the addressee who cannot be found, and the V.P. addressee who will not or cannot take delivery.",
      },
      {
        kind: "quote",
        label: "Rule 94(1) with its NOTE — the beat, as printed",
        text: "Each postman's beat is fixed by the postmaster and he must on no account deviate from the beat prescribed. Postman is required to deliver, if possible, before he returns to the post office, all the articles entrusted to him for delivery to persons residing within the limits of his beat. NOTE.— Postmen, while on duty, are prohibited from distributing advertisements, handbills, trade circulars or notices of any description on behalf of the members of the public.",
        decode: "The beat makes responsibility unambiguous — if every postman wandered, no loss could ever be pinned to anyone. And the NOTE is a printed prohibition the exam quotes verbatim: no advertising matter of any description, on behalf of the public, while on duty.",
        source: "Postal Manual Vol VI Part III (2021), Rule 94(1) and NOTE",
      },
      {
        kind: "concept",
        title: "The beat is the boundary",
        lead: "Fixed by the postmaster, never deviated from",
        body: [
          "The beat is fixed by the postmaster, and the postman must on no account deviate from it. He is required to deliver, if possible, before he returns to the post office, all the articles entrusted to him for delivery to persons residing within the limits of his beat.",
          "Why the rule is written so absolutely: a fixed beat means the public knows exactly where he will come, and the Department knows exactly who is answerable for every street. The fixed beat is what makes every later rule enforceable.",
        ],
        points: [
          "Beat — fixed by the postmaster",
          "No deviation — on no account",
          "Deliver all possible, before returning, within the beat's limits",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 94(1)",
        origin: "manual",
      },
      {
        kind: "steps",
        title: "Rule 94(2) — when the addressee cannot be found",
        items: [
          {
            title: "Enquire",
            text: "Ask the neighbours about the addressee's changed address.",
          },
          {
            title: "Trustworthy information",
            text: "Deliver at the new address if it lies within the postman's own beat.",
          },
          {
            title: "Outside the beat",
            text: "Note the new address on the article, so it is made over to another postman at the next delivery or redirected to another post-town (for the redirection of parcels the Manual points to rule 189 of Part I).",
          },
          {
            title: "No sufficient information",
            text: "Return the article to the postmaster as unclaimed.",
          },
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 94(2)",
      },
      {
        kind: "steps",
        title: "Rule 94(3) — V.P. addressee at home, but does not take delivery",
        items: [
          {
            title: "Take the signature",
            text: "Require the addressee to sign the receipt attached to the intimation.",
          },
          {
            title: "Detach and deliver",
            text: "Detach the intimation from its receipt and deliver the intimation to the addressee.",
          },
          {
            title: "Paste the receipt",
            text: "Paste the receipt into the postman's book of receipts for intimations and notices delivered, against an entry of the number of the article made in the book at the time.",
          },
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 94(3)",
      },
      {
        kind: "steps",
        title: "Rule 94(4) — V.P. addressee known to reside there, but absent",
        items: [
          {
            title: "Write the remark",
            text: "Write a remark to that effect on the article.",
          },
          {
            title: "Second attempt",
            text: "If delivery still cannot be effected when the article is given out the second time, deliver the intimation to an adult member of the household, or to a person considered authorised to receive ordinary correspondence, under receipt in the postman's book of receipts.",
          },
          {
            title: "If that person is illiterate",
            text: "Write the person's name in the book and deliver the intimation in the presence of a witness, whose signature is obtained in the book.",
          },
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 94(4)",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The V.P. pair, untangled",
        text: "At home but refusing — the addressee SIGNS the receipt attached to the intimation, and the receipt is pasted into the book. Absent — a REMARK goes on the article, and at the second attempt the intimation itself goes to an adult member under receipt, with a witness if that person is illiterate. Candidates swap the two mechanics; the rule keeps them apart by who is at the door.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — delivery by article type, identity and money
  // ==========================================================================
  {
    heading: "Delivery rules by article type",
    source: "Postal Manual Vol VI Part III (2021), Rules 75, 100, 105 & 108",
    blocks: [
      {
        kind: "para",
        text: "The pattern across every article type is a ladder of proof: no proof for ordinary mail, a signature for registered, signature plus witness for insured, and the full identity-and-count ritual for cash. An ordinary letter is dropped in the addressee's letter box — or delivered personally, or to a responsible family member, where no box exists — and no proof is taken. Every step above that adds a document.",
      },
      {
        kind: "quote",
        label: "Rule 75 — registered mail is never dropped",
        text: "Registered articles shall be delivered personally to the addressee against his signature in the Delivery Book.",
        decode: "The letterbox is for ordinary mail only. A registered article is a legal promise of custody, so it moves from hand to hand: the addressee signs (Form MS-7), or, if illiterate, gives a thumb impression attested by a witness's signature. No signature, no handover — ever.",
        source: "Postal Manual Vol VI Part III, Rule 75",
      },
      {
        kind: "concept",
        title: "Registered and insured articles",
        lead: "MS-7 for the signed stream, MS-7A for the witnessed one",
        body: [
          "A registered article is delivered personally to the addressee only — never into a letter box, even when the addressee's box is right there. The addressee signs the Delivery Book (Form MS-7); an illiterate addressee gives a thumb impression attested by a witness's signature, because a bare thumb impression is not valid proof of delivery.",
          "An insured article demands more still: the addressee's signature AND a witness's signature (Form MS-7A). The article is opened at the delivering office only if the addressee asks for verification of contents.",
        ],
        points: [
          "Registered — personal delivery only, signature in MS-7",
          "Illiterate addressee — thumb impression ATTESTED by a witness",
          "Insured — signature plus witness, MS-7A",
          "Insured article opened — only if the addressee requests verification of contents",
        ],
        source: "Postal Manual Vol VI Part III, Rules 60-120 — delivery books and proofs",
        origin: "manual",
      },
      {
        kind: "definition",
        term: "Parcel delivery",
        text: "Parcels are delivered at the parcel counter, or by the parcel postman at the door for an additional fee; above 10 kg special handling is needed, and signature is taken on delivery.",
        source: "Postal Manual Vol VI Part III — parcel delivery",
      },
      {
        kind: "quote",
        label: "Money order payment at the door",
        text: "The postman receives money order cash from the cashier, counts it and signs for receipt; at delivery he verifies the payee's identity, counts the cash in front of the payee, obtains the payee's signature or thumb impression with witness on the acknowledgement, and hands over the cash. Undelivered money orders return with the cash to the office.",
        decode: "Four verbs in fixed order — verify, count, take signature, hand over. The counting happens in FRONT of the payee so no dispute about shortage can arise later, and the acknowledgement (signature, or thumb impression plus witness) is the receipt the Department banks on.",
        source: "Postal Manual Vol VI Part III, Rules 60-120",
      },
      {
        kind: "quote",
        label: "Rule 105, clauses (1) and (4) — identity is the postman's defence",
        text: "(1) Postman is responsible for the correct delivery of all articles and the correct payment of all e-money orders entrusted to them. In all cases of doubt, the postman must satisfy himself as to the addressee's or payee's identity by making proper enquiries before delivering the article or paying the e-money order. (4) In any case in which the postman is not fully and clearly satisfied as to the addressee's or payee's identity, he should not make delivery or payment, but adopt the safer plan of taking back the registered or insured article or e-M.O. to the post office, at which the person who claims to be the addressee or payee should be requested to call for the purpose of obtaining delivery or payment.",
        decode: "Responsibility and doubt travel together: because the postman answers for every delivery, he is told to satisfy himself FIRST — and when he cannot, the safer plan is always to take the article back and let the claimant call at the post office. No rule in this chapter is blunter.",
        source: "Postal Manual Vol VI Part III (2021), Rule 105(1) and (4)",
      },
      {
        kind: "concept",
        title: "The unknown addressee — witness and Identifier's Certificate",
        lead: "Rule 105's script for the person the postman does not know",
        body: [
          "For uninsured registered articles of the letter mail and registered parcels where the addressee is not personally known, delivery is made in the presence of a respectable witness residing in the locality, whose name is noted on the receipt. For insured articles for an unknown person the same procedure is followed, but the witness must also be able to identify the addressee.",
          "An e-Money Order for a payee not permanently resident within the jurisdiction of the office of payment, or not personally known, is paid only on satisfactory proof of identity. The identifier notes the payee's permanent address on the e-M.O. and adds his own address below his signature under the 'Identifier's Certificate'; if he refuses, the postman exercises greater care in accepting the identification as genuine. The postman always asks the identifier how he became acquainted with the claimant and how long he has known him — statements are not accepted without full enquiry.",
          "Whenever an article is delivered or an e-M.O. paid in the presence of a witness, or taken back because the postman is not satisfied, the circumstances are reported immediately to the Assistant concerned and also to the postmaster. The precautions matter most for persons not well known; at the residence of well-known persons they are not pressed so hard.",
        ],
        points: [
          "Unknown registered addressee — respectable local witness, name noted on the receipt",
          "Unknown insured addressee — the witness must also identify the addressee",
          "Unknown e-MO payee — Identifier's Certificate with the payee's permanent address",
          "The identifier is questioned — how acquainted, and for how long",
          "Witnessed delivery or take-back — reported at once to the Assistant and the postmaster",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 105(2), (3) and (5)",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The postage account — cash never sits with the postman",
        lead: "Rule 108's accounting, and its one prohibition",
        body: [
          "The postage due on letter-mail articles returned by each postman is entered in the postage account by the postmaster, and the delivery Assistant deducts it from the postage charged to the postman and strikes a balance. The postman must pay the balance at once, in cash, to the treasurer, who initials the postage account in acknowledgment of having received the money.",
          "One prohibition stands on pain of removal: postmen may not pay any sums on account of postage, postal fee or customs duty to the delivery or parcel Assistant. Sums realised on V.P. articles delivered go back only to the Assistant (registration or parcel) who made the articles over for delivery — with his receipt taken in the postman's book.",
        ],
        points: [
          "Balance — paid at once, in cash, to the treasurer, who initials the account",
          "Never to the delivery or parcel Assistant — punishable by removal",
          "V.P. realisations — only to the issuing Assistant, against his receipt in the book",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 108",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "Rule 100 — the bag is a liability",
        text: "The postman is personally accountable for all articles and cash in his custody.",
        decode: "From the moment the Sorting Department hands over the beat's mail and the cashier hands over the money order cash, every article and every rupee is the postman's responsibility. The counterweight to this liability is his proof: the delivery book signatures. Mail in the bag, money in the bag — my responsibility.",
        source: "Postal Manual Vol VI Part III, Rule 100",
      },
      { kind: "diagram", diagramId: "ch23-delivery-rules" },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — Rs 35,000 on a bicycle: the money order round",
        text: "Suresh draws money order cash from the cashier — Rs 35,000 in eight money orders — counts it at the counter and signs for receipt. At the first door he verifies the payee's identity card, counts the notes in front of her, takes her signature on the acknowledgement and hands over the cash. At the second house the payee is illiterate: her thumb impression is attested by a neighbour's signature as witness. One money order proves undeliverable — the payee has shifted house — so the cash travels back to the office the same afternoon and is deposited against the postman's account. At 2 PM the Supervisor verifies the delivery book, the acknowledgement stubs and the returned cash. Every rupee is proof-bound. Lesson: money order delivery is Rule 100 in motion — personal accountability from the cashier's counter to the payee's hand and back. The ritual is what makes a lone cyclist the safest bank branch in the street.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — the failure cases: absent, refused, lost, undelivered
  // ==========================================================================
  {
    heading: "Return of undelivered articles",
    source: "Postal Manual Vol VI Part III (2021), Rules 85, 90 & 106-110",
    blocks: [
      {
        kind: "para",
        text: "A delivery attempt can fail three ways — the addressee is absent, the addressee refuses, or the article is lost — and every failure still ends in ink. The undelivered article comes back to the office at a fixed hour, never stays in the postman's hands beyond twenty-four hours, and the rules that punish the wilful versions of failure stand at the end of the same chapter.",
      },
      {
        kind: "quote",
        label: "Rule 85 — the absent addressee and the seven-day clock",
        text: "If the addressee is absent, an intimation slip (Form MS-3) shall be dropped and the article retained for 7 days.",
        decode: "The slip is a miniature legal notice: article type, article number, the office to collect from, and the retention window. Seven days — not three, not fifteen. On day eight the article stops being 'retained' and becomes 'Unclaimed', and it journeys back to the sender through the Returned Letter Office.",
        source: "Postal Manual Vol VI Part III, Rule 85",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — House 9: the addressee who was never home",
        text: "Postman Suresh reaches house 9 with a registered article; the addressee has left for a week's tour. Suresh drops an intimation slip (Form MS-3) into the letter box — it names the article type, the article number, the office where it can be collected, and the seven-day window. The addressee's son returns on day five and collects the article at the counter against his signature. A similar slip at another house goes unanswered: on day eight the article is endorsed 'Unclaimed' and begins its journey back to the sender through the Returned Letter Office. Lesson: Rule 85 converts an empty house into a documented procedure — the slip starts a seven-day clock, the office holds the article, and the RLO closes the story. Nothing is left to memory or mercy.",
      },
      {
        kind: "quote",
        label: "Rule 90 — a refusal needs a witness",
        text: "Refused articles shall be endorsed 'Refused' with date and a witness, and returned to the office.",
        decode: "A verbal 'no' at the door proves nothing six months later. The postman endorses the article 'Refused' with the date and takes a witness's signature — a neighbour is ideal. Without the witness, the addressee can later claim he never refused, and the refusal collapses in inquiry.",
        source: "Postal Manual Vol VI Part III, Rule 90",
      },
      { kind: "diagram", diagramId: "ch23-absent-refused" },
      {
        kind: "concept",
        title: "Loss of articles — two speeds of reporting",
        lead: "Rule 106's distinction, asked as a one-mark question",
        body: [
          "If a postman loses an e-M.O., an insured article, a registered article of the letter mail, or any parcel mail article, he should return immediately to the post office and report the loss to the postmaster. The high-value stream does not wait for the round to end.",
          "If any other article is lost, the fact is reported by him on his return to the post office. The distinction itself — immediate return for the money and signed-for stream, report on return for the rest — is a favourite one-mark question.",
        ],
        points: [
          "e-M.O., insured, registered or parcel article lost — return IMMEDIATELY and report",
          "Any other article lost — report on return",
          "Both reports go to the postmaster",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 106",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "Rule 107 — the return of undelivered articles (as printed)",
        text: "Postmen are required to return to the Assistant concerned, at the hour fixed by the postmaster, all the articles that they have been unable to deliver. A postman may in no circumstances keep an article in his possession more than twenty-four hours. When a paid unregistered article or a registered article of the letter or parcel mail or an e-money order entered in the postman's book (Ms. 27) is brought back undelivered or unpaid, a remark stating why it was not delivered or paid should be written briefly but legibly on the address side by the postman who should also note under his dated initials, Beat No. on the article and copy the remarks in his book or on the delivery slip. If there are reasonable grounds for thinking that a returned article can be delivered at the next delivery, it may, after examination, be handed back to the postman.",
        decode: "The 24-hour ceiling is the heart of the rule: no article may stay in a postman's possession beyond twenty-four hours. Every returned article carries its reason — briefly but legibly — on the address side, with dated initials and Beat No., copied into the book or the delivery slip.",
        source: "Postal Manual Vol VI Part III (2021), Rule 107(1)",
      },
      {
        kind: "concept",
        title: "The 24-hour ceiling",
        lead: "Nothing lingers in personal custody",
        body: [
          "Undelivered articles go back to the Assistant concerned at the hour fixed by the postmaster, and a postman may in no circumstances keep an article more than twenty-four hours. The reason for non-delivery is written on the address side — briefly but legibly — under the postman's dated initials with his Beat No., and copied into his book (Ms. 27) or on the delivery slip.",
          "Undelivered unregistered articles of the letter mail are returned to the postmaster, or to the official to whom that duty has been delegated. And if the addressee of a V.P. article refuses the intimation itself, the postman notes the fact under his dated initials and his No. on the intimation.",
        ],
        points: [
          "Return — at the fixed hour, to the Assistant concerned",
          "Ceiling — never more than twenty-four hours in the postman's possession",
          "On the article — reason, dated initials, Beat No.; copied into the book or delivery slip",
          "Unregistered undelivered — to the postmaster or the delegated official",
          "V.P. intimation refused — dated initials and No. noted on the intimation",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 107",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The penalties that guard the chain",
        lead: "Rules 109 and 110 — detention and neglect",
        body: [
          "Rule 109: a postman who wilfully detains or delays any postal article in his possession, or who returns an article falsely representing it as undeliverable, renders himself liable to severe penalties under the Post Office Act. The word to notice is 'wilfully'.",
          "Rule 110: a postman found guilty of habitually loitering on his beat, or employing the agency of unauthorised persons or persons unconnected with the Post Office to deliver articles entrusted to him, or otherwise neglecting his duty, is liable to removal or prosecution in a Court of Law. Not a memo — removal or prosecution.",
        ],
        points: [
          "Wilful detention, delay, or false 'undeliverable' — severe penalties under the Post Office Act",
          "Habitual loitering or unauthorised agency — removal or prosecution in a Court of Law",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rules 109-110",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The failure-case traps",
        text: "The retention period after an MS-3 intimation is 7 days — options offering 3 or 15 are distractors. A registered article is never dropped into a letter box, even when the box is right there. A refusal endorsed without a witness signature can be challenged later. And the 24-hour ceiling is asked as a maximum-possession question: 'A postman may keep an undelivered article for a maximum of' — twenty-four hours.",
      },
      { kind: "stats" },
    ],
  },

  // ==========================================================================
  // SECTION 5 — the modern postman: PMA and additional duties
  // ==========================================================================
  {
    heading: "Additional duties of postman",
    source: "Postal Manual Vol VI Part III (2021), Rules 111-112",
    blocks: [
      {
        kind: "para",
        text: "The 2021 revision adds the digital layer: the Postman Mobile Application and a written list of additional duties, from data entry to doorstep banking. The proof moves from paper to screen, but the structure of responsibility is unchanged — the postman of today is also a data operator, a PLI/RPLI agent and a doorstep banker.",
      },
      {
        kind: "concept",
        title: "The Postman Mobile Application",
        lead: "Rule 111 — the app that rides with the bag",
        body: [
          "As per the SOP of the PMA, the postman supplied with a mobile gets the data of his beat's articles in the postman mobile app for six streams: Electronic Money Order, Speed Post, Registered Post, Parcel Post, Parcel COD and Bulk Delivery. He updates the delivery particulars in the app in addition to the delivery slip — the app is an addition, never a replacement.",
          "After updating the delivery particulars, the postman submits his returns to the Delivery PA with the undelivered articles tallied with proper remarks. The paper trail and the digital trail must agree before the day closes.",
        ],
        points: [
          "Six streams — EMO, Speed Post, Registered Post, Parcel Post, Parcel COD, Bulk Delivery",
          "Delivery particulars updated in the app IN ADDITION to the delivery slip",
          "Returns — submitted to the Delivery PA, undelivered articles tallied with remarks",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 111",
        origin: "manual",
      },
      {
        kind: "steps",
        title: "PMA-invoiced e-Money Orders — the sequence before transfer",
        items: [
          {
            title: "Invoice",
            text: "Invoice the articles and the EMOs to the postman.",
          },
          {
            title: "Approve",
            text: "Complete the supervisor approval.",
          },
          {
            title: "Pay across",
            text: "Complete the EMO and cash payment to Postman process.",
          },
          {
            title: "Transfer",
            text: "Only then is the data transferred from SAP to mobile — never before.",
          },
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 111",
      },
      {
        kind: "concept",
        title: "The 80-minute window",
        lead: "Rule 112(a) — the arithmetic of data entry",
        body: [
          "Data entry in the various software modules — for all mail articles given to the postman for delivery — is performed during an 80-minute period: 60 minutes before the hours of delivery and 20 minutes after return from the beat, on each working day, within the overall duty hours.",
          "The examiner asks the split as often as the total: 80 minutes, of which 60 before and 20 after. Every late minute at the attendance register is stolen from this window.",
        ],
        points: [
          "80 minutes a day — for data entry on delivery articles",
          "60 minutes before the hours of delivery",
          "20 minutes after return from the beat",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 112(a)",
        origin: "manual",
      },
      {
        kind: "list",
        title: "Rule 112 — the additional duties, (a) to (j)",
        items: [
          "(a) Data entry in various software modules of all mail articles given for delivery — within the 80-minute window",
          "(b) Assistance to the Sorting Postman/Head Postman in beat sorting; where no such posts exist, the postman attends to beat sorting himself",
          "(c) Delivery of pamphlets or brochures presented under Direct Post",
          "(d) Collection of surplus cash from sub post offices lying in the beat and remitting it to the main post office, whenever ordered by the Postmaster",
          "(e) Assistance in table sorting and segregation of missent and misdirected articles; special delivery slips for bulk addressees by data entry in the Postman module",
          "(f) Beat-wise sorting of accountable articles and e-Money Orders and their computer entry for printing delivery slips; entry of undelivered ones in the Postman module",
          "(g) Agency for promoting PLI/RPLI and Business Development products; assistance to treasurers in sorting currency notes denomination-wise and escorting them while drawing and remitting cash",
          "(h) Drawal of revenue stamps from the Treasury when ordered; data entry of RPLI/PLI proposals and generating acceptance memos on payment of incentive; preparing and updating the beat list and beat map",
          "(i) IPPB and IPPB third-party transactions (Aadhaar update) and doorstep banking",
          "(j) Any other duty assigned by the Department or the Head of the office",
        ],
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The numbers and names the match-the-following row wants",
        text: "The 80-minute window (60 before + 20 after), the six PMA streams, Direct Post pamphlets, surplus-cash collection, PLI/RPLI agency, treasurer escort, revenue stamps, and IPPB with Aadhaar-update doorstep banking — lists (a) to (j) are asked as match-the-following questions, and the SAP-to-mobile sequence (supervisor approval and cash payment BEFORE transfer) is the newest statement question in the set.",
      },
    ],
  },
];
