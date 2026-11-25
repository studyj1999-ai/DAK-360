/**
 * DAK 360 — Chapter 26 — Head Postman, the Postman's Book & Responsible Delivery
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium v2 chapter file, written to the PLAYBOOK standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the Manual's own arc — the supervisory layer (Rules 86-88),
 *      the Postman's Book and its issue-counter disciplines (Rules 89-91),
 *      the receipts the postman himself signs (Rules 92-93), responsible
 *      delivery at the door (Rules 95-99 with the Guide's Clause 48), and the
 *      e-Money Order payees (Rules 100-104) closing on the accountability loop.
 *   2. Enrichment material — every Manual Vault extract, both fact tables,
 *      both case studies, every exam trap and rapid-fire line, and the
 *      extended rules — is WOVEN into the exact rule it explains; the study
 *      pack for this chapter is empty, so the chapter entry's verbatim rules
 *      and the enrichment carry everything. Where the enrichment's paraphrase
 *      of Rules 97/99 conflicted with the Manual's verbatim text, the verbatim
 *      text (confirmed by the chapter's own PYQ) is the story told.
 *   3. Chapter 23 already owns the postman's general day, Rule 94's doorstep
 *      scripts, Rule 105's identity procedure, Rule 106's two speeds of
 *      reporting, Rule 107's 24-hour ceiling and Rules 111-112 (PMA); this
 *      chapter owns the supervisory and record layer and closes with those
 *      rules only as the one-line accountability loop.
 *
 * Facts policy: every figure, form number and rule number below is printed in
 * Postal Manual Vol VI Part III (2021 revised edition), the chapter entry, or
 * the chapter's enrichment. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "When a postman walks out of the post office with a bundle of letters he is not just carrying paper — he is carrying the Department's legal responsibility, and Postal Manual Volume VI Part III (2021 revised edition) writes that responsibility down in ink. The Head Postman supervises the round at both ends (Rule 86); the Postman's Book (Form Ms. 27) records every e-Money Order and registered, insured or V.P. article before the beat begins (Rule 89); a receipt is taken for everything handed over (Rules 92-96); and the special-addressee rules prescribe exactly whose mark, whose witness and whose attestation converts each delivery into legal proof. The syllabus carries all of this as 'Head Postman, Postman's Book, Receipts & Responsible Delivery'.",
  why: "A letter that leaves the counter passes out of the camera's eye — the only witnesses are the postman and the addressee — and in a service carrying e-Money Orders, insured parcels and V.P. articles the Department cannot run on trust alone. Rule 92 caps the value placed in one man's bag, and every other rule in the chapter exists for one reason: proof — proof of what was issued, proof of what was delivered, proof of what was paid.",
  example: "Postman Ravi is issued 38 ordinary letters, 6 registered articles and one e-Money Order for Rs 5,000 at the Guntur HPO counter. The Registration Assistant enters each article in Ravi's Postman's Book (Form Ms. 27) — the letter 'A' below the number of one registered article because an acknowledgment is due — and Ravi signs the registered abstract (Form R.P. 33) writing the number of articles in words. One parcel has a torn corner and is reported before he leaves (Rule 91). At house 14 the illiterate addressee's seal is taken on the receipt and attested by Ravi himself (Rule 97); at house 21 a parcel goes over only against Rs 42 postage paid in full, with no obligation to give change (Rule 95). Back at the office, the Head Postman tallies the book, the cash and the receipts — every article accounted for.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the supervisory layer: Rules 86, 87 and 88
  // ==========================================================================
  {
    heading: "The Head Postman",
    source: "Syllabus topic · PM Vol VI Part III (2021), Rules 86-88",
    blocks: [
      {
        kind: "para",
        text: "Volume VI Part III builds the delivery establishment in layers. Rule 86 gives the larger offices a supervisory postman — the Head Postman, who carries money, escorts high-value rounds and tests the work of others. Rule 87 fixes the knowledge standard every postman must carry, and Rule 88 fills his bag with the forms the public needs. The Postman's Book takes over the chapter from Rule 89 onwards.",
      },
      {
        kind: "quote",
        label: "Rule 86 — Head Postmen (as printed)",
        text: "Head Postmen.— (1) In the larger offices, there are usually one or more postmen designated head postmen who are entrusted with the duty of conveying money to and from the treasury, sub-treasury or Bank or town S.Os. Head postmen may also be required to take out for delivery articles that have been returned by other postmen as unclaimed or refused and to take up the work of any postman who may be temporarily absent. (2) For the sake of greater security, a head postman may be ordered by the postmaster to accompany a postman to whom several insured articles or e-money orders of considerable aggregate value have been made over for delivery or payment. (3) Head postmen may be employed to make enquiries into minor complaints, verify payment of e-money orders and test the work of postmen and letter-box attendants when they can be spared for such a purpose. (4) His services can be utilized in Nodal Delivery Centre where NDCs are working in HO.",
        decode: "Five duties in one rule: carry the office's money to and from the treasury, sub-treasury, Bank or town Sub-Office; take out articles other postmen have brought back unclaimed or refused; stand in for a postman who is temporarily absent; escort a colleague carrying high-value insured articles or e-Money Orders; and test the work of postmen and letter-box attendants when spare — plus duty at a Nodal Delivery Centre where one works in a Head Office. Learn the list as the examiner's enumeration: the question asks what a Head Postman does, and every clause is one mark.",
        source: "Postal Manual Vol VI Part III (2021), Rule 86, pp. 45-46",
      },
      {
        kind: "concept",
        title: "The Head Postman's five jobs",
        lead: "Money link, second-chance round, substitute, escort and tester",
        body: [
          "The Head Postman of a larger office is first the money link: he conveys money to and from the treasury, sub-treasury or Bank, and the town Sub-Offices. Second, he gives returned articles a second life — articles other postmen brought back as unclaimed or refused go out again in his hands. Third, he takes up the work of any postman who is temporarily absent.",
          "Fourth, he is the escort: for the sake of greater security the postmaster may order him to accompany a postman carrying several insured articles or e-Money Orders of considerable aggregate value. Fifth, he is the tester — enquiries into minor complaints, verification of e-Money Order payments, and testing of the work of postmen and letter-box attendants, whenever he can be spared.",
          "The supervisory face of the post is just as examinable: the Head Postman sees that the day's work is properly distributed among the postmen and that each man leaves with his book correctly written up — and when the round ends he tallies the book, the cash and the receipts.",
        ],
        points: [
          "Money link — treasury, sub-treasury, Bank, town Sub-Offices",
          "Returned articles — unclaimed and refused, taken out again",
          "Substitute — for any temporarily absent postman",
          "Escort — ordered by the postmaster for high-value rounds",
          "Tester — minor complaints, e-M.O. verification, testing postmen and letter-box attendants",
          "NDC duty — where Nodal Delivery Centres work in a Head Office",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 86",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The knowledge standard — Rule 87",
        lead: "What a postman must be able to explain at the doorstep",
        body: [
          "Postmen are expected to know thoroughly the rates of inland postage and the commission of e-Money Orders, the charges for insurance and the fee for registration. They must be fully competent to fill up the forms with which the public ordinarily deals — especially e-M.O. and V.P. forms — and be able to describe the principal features and advantages of the savings bank post office certificate, e-M.O. registration and other postal systems.",
          "The reasoning is itself examinable: the public asks questions at the doorstep, and a wrong answer from a uniformed postman is the Department's wrong answer. Every postman is therefore supplied, for personal use, with a copy of the P.O. Pocket Guide and a copy of this chapter printed in the regional language — he must be careful not to lose them, and on giving over charge must make them over to the official by whom he is relieved.",
          "The 2021 revision adds two modern lines: his services can be utilised in the field to render Mobile Banking services to members of the public, and use of the Postman Mobile Application is made after its integration with CSI.",
        ],
        points: [
          "By heart — inland postage rates, e-M.O. commission, insurance charges, registration fee",
          "Fillable — e-M.O. and V.P. forms the public ordinarily deals with",
          "Describable — features and advantages of the SB certificate and e-M.O. registration",
          "Kit — P.O. Pocket Guide + the regional-language chapter, surrendered to the relieving official",
          "Modern — Mobile Banking in the field; PMA after CSI integration",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 87, p. 46",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "A counter in the bag — Rule 88",
        lead: "V.P. forms travel with the round",
        body: [
          "When a postman proceeds on his beat he carries, in the postman bag, a small stock of forms relating to the value-payable system, and supplies them to the public when required.",
          "The rule is small but the idea is large: the bag doubles as a mini-counter, and a villager who wants a V.P. form never needs to walk to the office for one.",
        ],
        points: [
          "Small stock of V.P. forms — carried in the postman bag",
          "Supplied to the public on the round, when required",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 88, p. 46",
        origin: "manual",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the Postman's Book: Rules 89, 90 and 91
  // ==========================================================================
  {
    heading: "The Postman's Book",
    source: "Syllabus topic · PM Vol VI Part III (2021), Rule 89",
    blocks: [
      {
        kind: "para",
        text: "Form Ms. 27 is the spine of this chapter. The discipline is simple and absolute: what leaves the office is written in the book before the beat begins, and what comes back is initialled on return. Rules 90 and 91 then add two disciplines at the issue counter itself — the address the postman cannot read, and the article he should not carry.",
      },
      {
        kind: "quote",
        label: "Rule 89(1) — the Postman's Book (as printed)",
        text: "Every postman must keep a book in Form Ms. 27, in which, before proceeding on his beat, he should enter the following particulars of the e-money orders and other articles entrusted to him for payment or delivery:— (a) eM.O. registered (including insured and V.P.) articles of the letter and parcel mails — a description of each article, i.e. name of payee and amount of the letter and parcel office and date of issue of e-money order, and also the name of addressee of a registered article (including insured and V.P.) and its No. and if an acknowledgment is due the letter 'A' below its number. (b) Advices of payment for delivery to the remitters of foreign money orders — a description of each document and the No. of the money order to which it relates. For entry (a), a special column is provided in the form of postman's book. No special columns are provided in the form for entry (b) which should be written across the form. If any article made over to a postman appears to be damaged, a remark to that effect should be written in his book. The Assistants of the departments concerned are required to see that all these entries are properly made.",
        decode: "This is not a diary of ordinary letters — it is a walking ledger of exactly the streams that carry money or need proof: e-Money Orders and registered, insured and V.P. articles, each with the amount to be recovered, plus advices of payment for foreign money orders. What you TAKE, what MONEY you collect, what you RETURN — all in one place before he steps out. The 'A' below a number is the examiner's shorthand for 'acknowledgment due'.",
        source: "Postal Manual Vol VI Part III (2021), Rule 89, pp. 46-48",
      },
      {
        kind: "concept",
        title: "What goes in the book — and how",
        lead: "Entry (a) in its special column, entry (b) across the form",
        body: [
          "Entry (a) covers the e-M.O., registered, insured and V.P. articles of the letter and parcel mails. For an e-Money Order the description is the payee's name and the amount, with the office and date of issue; for a registered article (including insured and V.P.) it is the addressee's name and the article's number — and when an acknowledgment is due, the letter 'A' is written below the number. A special column is provided in the form for this entry.",
          "Entry (b) covers advices of payment to be delivered to the remitters of foreign money orders: a description of each document and the number of the money order it relates to. No special column exists for this entry, so it is written across the form.",
          "Two safeguards finish the rule. If any article made over appears damaged, a remark to that effect goes into the book at once; and the Assistants of the departments concerned are required to see that all the entries are properly made — the book is checked at issue, never merely trusted.",
        ],
        points: [
          "Entry (a) — e-M.O.: payee, amount, office and date of issue; registered/insured/V.P.: addressee, number, 'A' if acknowledgment due",
          "Entry (b) — foreign money-order advices of payment, written across the form",
          "Damaged article — a remark in the book at the moment of issue",
          "The Assistants see the entries properly made",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 89(1)",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The return ritual — Rule 89(2)",
        lead: "Nothing made over counts until it is initialled back",
        body: [
          "On his return to the office the postman obtains the initials of the Assistants concerned, or of the treasurer, in the appropriate columns of his book — an acknowledgement of everything he has made over: receipts, acknowledgments and cash relating to delivered articles, paid e-M.Os, undelivered articles, unpaid e-M.Os and cash.",
          "The book therefore balances twice a day — once at issue, once at return — and both balances carry an official's initials. A round is not finished when the postman walks in; it is finished when the columns are initialled.",
        ],
        points: [
          "Initials of the Assistants or the treasurer — in the appropriate columns, on return",
          "Acknowledged — receipts, acknowledgments, cash, paid and unpaid e-M.Os, delivered and undelivered articles",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 89(2)",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The Head Postman's own pages — Rule 89(3) and (4)",
        lead: "Treasury money recorded in the same book",
        body: [
          "A head postman also enters in his book the particulars of his drawings from, and payments into, the treasury, sub-treasury or Bank, and obtains the treasurer's acknowledgement in his book for money drawn and paid to him. For money made over to him for payment into the treasury he signs the treasurer's cash book (Form A.C.G. 2), and for drawings he signs on the reverse of the lower copy of the treasury voucher, which constitutes the office record.",
          "When cash is entrusted to him for the purchase of stamps, he gives a receipt for the amount in the treasurer's cash book and obtains a receipt in his own book from the treasurer for the stamps made over. As no special columns exist for these transactions, the particulars are written across the form.",
          "If a cash remittance is entrusted to any postman, he enters the name of the office for which it is intended and the amount of the remittance — or, if it is enclosed in a cash bag, the weight of the bag — and obtains the acknowledgement of the treasurer, Sub-Postmaster or Branch Postmaster to whom it is made over, against the entry.",
        ],
        points: [
          "Drawings and payments into treasury, sub-treasury or Bank — entered in the book",
          "Signs A.C.G. 2 (payments in) and the voucher's lower copy (drawings)",
          "Stamp-purchase cash — receipt in the treasurer's cash book, treasurer's receipt for the stamps",
          "Cash remittance — office name and amount, or the cash bag's weight, with the recipient's acknowledgement",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 89(3)-(4)",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The village postman's visit book — Rule 89(5)",
        lead: "When the beat crosses beyond a single town or village",
        body: [
          "If a postman's beat extends beyond a single town or village, he must in addition to the Postman's Book keep a village postman's visit book (Form Ms. 86), and perform all the duties of a village postman in connection with it.",
          "When the Superintendent so directs, he is also supplied with a book of receipts, enabling him to accept and grant receipts for registered articles of the letter mail on the round.",
        ],
        points: [
          "Beat beyond one town or village — Form Ms. 86 in addition to Ms. 27",
          "Book of receipts for registered letter-mail articles — when the Superintendent directs",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 89(5)",
        origin: "manual",
      },
      {
        kind: "list",
        title: "The book's fine print — the two NOTEs and the S.O. variant",
        items: [
          "Used-up postman's books are kept on record in the delivery department (NOTE 1) — the ledger is evidence long after it is full.",
          "Articles given for delivery under the 'Delivery slip' system are NOT entered in the Postman's Book — the slip serves the purpose of the book and is filed in the delivery department at the close of the day (NOTE 2).",
          "In Sub-Offices, a postman acknowledges money or vouchers for the treasury or bank on the reverse of the counterfoils of the treasury/bank receipts or vouchers, and gives a receipt for stamp-purchase cash in the S.P.M.'s receipt book (Rule 89 A).",
        ],
      },
      {
        kind: "concept",
        title: "Addresses to be noted — Rule 90",
        lead: "The baseline against which a wrong delivery is detected",
        body: [
          "The postman notes the name of the addressee on articles made over to him in every case in which he cannot himself read the language in which the address is written. The notation is his own reading list for the round — and the baseline against which a mis-delivery is later detected; detection without a baseline is guesswork.",
          "He must be careful not to receive articles addressed to persons residing in another postman's beat — the single exception is an article given to him from deposit for the purpose of enquiry, and in that case the fact is separately noted in his book. And the transfer of articles, especially articles brought back undelivered, from one postman to another without the permission of the delivery Assistant is strictly prohibited.",
        ],
        points: [
          "Cannot read the address language — note the addressee's name on the article",
          "Another beat's articles — never received, except a deposit article for enquiry, separately noted",
          "Inter-postman transfers — strictly prohibited without the delivery Assistant's permission",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 90, p. 48",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "Rule 91 — damaged articles to be noticed (as printed)",
        text: "It is a postman's duty to carefully examine every article made over to him for delivery, and to bring at once to the notice of the postmaster any article that is open or damaged, or that bears the appearance of having been tampered with. Special care must be taken to observe the condition of insured articles.",
        decode: "Timing decides whose problem a torn parcel is. Spotted and reported at the issue counter, the damage is the office's affair — recorded in the book and dealt with before the round. Discovered at the doorstep, the same tear reads as the postman's doing. One sentence, two careers — and the questions test the timing, not the tear. Insured articles get special care throughout.",
        source: "Postal Manual Vol VI Part III (2021), Rule 91, p. 48",
      },
      { kind: "diagram", diagramId: "ch26-registered-journey" },
    ],
  },

  // ==========================================================================
  // SECTION 3 — receipts for articles issued: Rules 92 and 93
  // ==========================================================================
  {
    heading: "Receipts for articles issued",
    source: "PM Vol VI Part III (2021), Rules 92-93",
    blocks: [
      {
        kind: "para",
        text: "Before the round begins, the office takes its own proof from the postman. Rule 92 makes him sign for what he receives — and then caps how much value may be placed in one man's bag at all. Rule 93 adds a second book for the intimations and notices that travel with the round.",
      },
      {
        kind: "quote",
        label: "Rule 92(1) and (2) — receipts for articles issued (as printed)",
        text: "Postman must sign the registered and parcel abstracts (Forms R.P. 33 and R.P. 8), the registers of V.P. articles received or the delivery slips, where they may be in use, for the registered letter mail and parcel mail articles made over to them for delivery. When signing for the articles, the postmen are required themselves to write, in words, the number of articles given to them, the total amount to be collected on account of any parcel postage or customs duty that may be due and the total amount to be recovered from the addressees of V.P. articles. The postmen are also required to sign the postage account in acknowledgement of the postage due on unpaid articles of the letter mail made over to them, and when doing this to write, in words and figures, the total amount of the postage for which they are responsible.",
        decode: "Two signatures, both with the totals written by the postman's own hand — in words, so that a number cannot be quietly altered afterwards. R.P. 33 carries the registered letter mail, R.P. 8 the parcel mail, and the postage account carries the unpaid letter mail. Learn the form pair with the rule: the examiner asks which form carries which stream.",
        source: "Postal Manual Vol VI Part III (2021), Rule 92, pp. 48-49",
      },
      {
        kind: "concept",
        title: "The abstracts and the postage account",
        lead: "R.P. 33 for the registered mail, R.P. 8 for the parcels",
        body: [
          "The postman signs the registered abstract (Form R.P. 33) and the parcel abstract (Form R.P. 8) — or, where delivery slips are in use, signs for the articles there, writing his entries below the last entry in the slip. In every case he himself writes, in words, the number of articles given to him, the total to be collected as parcel postage or customs duty, and the total to be recovered from the addressees of V.P. articles.",
          "If an alteration in an article's particulars is made in the delivery slip by the Assistant, it must be attested by the postman also. And the postage account is signed in acknowledgement of the postage due on unpaid letter-mail articles, with the total for which the postman is responsible written in words and figures.",
        ],
        points: [
          "R.P. 33 — registered abstract; R.P. 8 — parcel abstract",
          "Delivery-slip offices — entries below the last entry; alterations attested by the postman",
          "Postage account — signed with the total in words and figures",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 92(1)-(2)",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The money limits — Rule 92(3) and its NOTE",
        lead: "How much value one bag may carry",
        body: [
          "No postman is permitted to receive for delivery an insured article of value greater than Rs. 500 — a per-article ceiling that never moves, whatever the occasion.",
          "The aggregate value of insured, V.P., COD, Banking, money order and IPPB articles made over at one time to a single postman should not ordinarily exceed Rs. 40,000. The Divisional Head may raise that aggregate to Rs. 80,000 — but only subject to prior consultation with the police.",
          "Through a single ABPM or Dak Sevak the ceiling is lower still: the aggregate should not exceed Rs. 15,000, raisable to Rs. 25,000 on the same condition of consulting the police. Read the caps as risk management and the numbers stop being trivia — the Department never places more value in one bag than one man can be answerable for.",
        ],
        points: [
          "Single insured article — never above Rs. 500",
          "Aggregate per postman — ordinarily Rs. 40,000",
          "Divisional Head may raise it to Rs. 80,000 — only after consulting the police",
          "Through one ABPM/Dak Sevak — Rs. 15,000, raisable to Rs. 25,000 the same way",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 92(3) and NOTE",
        origin: "manual",
      },
      {
        kind: "factgrid",
        title: "The money limits ladder",
        facts: [
          { label: "Single insured article (maximum)", value: "Rs. 500" },
          { label: "Aggregate per postman", value: "Rs. 40,000" },
          { label: "Divisional Head may raise it to", value: "Rs. 80,000 (with police consultation)" },
          { label: "Aggregate through one ABPM/Dak Sevak", value: "Rs. 15,000" },
          { label: "Dak Sevak ceiling may be raised to", value: "Rs. 25,000 (with police consultation)" },
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 92(3) and NOTE",
      },
      {
        kind: "concept",
        title: "The book of receipts for intimations — Rule 93",
        lead: "Form R.P. 53, the second book in the bag",
        body: [
          "Every postman keeps, in Form R.P. 53, a book of receipts for the intimations and notices delivered. Before he proceeds on his beat, the postmaster, registration, parcel or e-M.O. Assistant enters in it the particulars of the intimations entrusted to him.",
          "The postman must himself write the name and address of the addressee or payee in the appropriate column, deliver the intimations and notices — with the receipts and acknowledgments in the case of insured articles, and the acknowledgments and coupons in the case of e-M.Os — and take the addressee's or payee's signature in the book against the entry concerned.",
          "For an insured article above Rs. 500 in value that must be delivered at the window of the Post Office, the postman asks the addressee to sign the addressee's receipt (Form R.P. 31 or R.P. 1) in his presence, and endorses on the back that the addressee has signed the receipt in his presence.",
        ],
        points: [
          "Entered before the beat — by the postmaster, registration, parcel or e-M.O. Assistant",
          "Postman writes the name and address himself; signatures taken in the book",
          "Insured above Rs. 500 at the window — R.P. 31 or R.P. 1 signed in the postman's presence, endorsed on the back",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 93, p. 49",
        origin: "manual",
      },
      {
        kind: "list",
        title: "The intimations and notices that travel in Form R.P. 53",
        items: [
          "(i) Intimations relating to insured articles",
          "(ii) Intimations relating to V.P. articles exceeding Rs. 500 in value",
          "(iii) Notices relating to e-money orders payable to planters",
          "(iv) Notices relating to articles the contents of which have been damaged or appear to be contraband; and intimations relating to registered articles and e-money orders for residents at hotels, clubs, etc.",
          "(v) Intimations relating to parcels weighing above 10 kgs",
        ],
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — responsible delivery at the door: Rules 95-99 and Clause 48
  // ==========================================================================
  {
    heading: "Responsible delivery",
    source: "Syllabus topic · PM Vol VI Part III (2021), Rules 95-99 · PO Guide Part I, Clause 48",
    blocks: [
      {
        kind: "para",
        text: "At the door, three questions decide every handover: has the money been paid in full, has the receipt been signed and returned, and — when the addressee cannot sign in the ordinary way — who attests the mark? Rules 95 to 99 answer them in the Manual's own order, and the Guide's Clause 48 compresses the whole discipline into three prohibitions.",
      },
      {
        kind: "quote",
        label: "Rule 95 — realisation of postage before delivery (as printed)",
        text: "A postman is forbidden to deliver any article on which any postage or customs duty is due, or any sum is to be recovered (as in the case of a V.P. article) until the full amount to be recovered has been paid. He is not obliged to give change. If any unnecessary delay occurs in the payment by the addressee of the charges recoverable on an article, the postman is authorised to take the article back to the post office.",
        decode: "No pay, no parcel — and no change either. 'Not obliged to give change' is the most-tested phrase of the rule: the postman collects the full amount or holds the article; he is not a change-making counter. And a delaying addressee loses the delivery, not the postman his round — the article goes back to the office the same day and is collected at the counter.",
        source: "Postal Manual Vol VI Part III (2021), Rule 95, p. 50",
      },
      {
        kind: "quote",
        label: "Rule 96(1) — receipts of addressees (as printed)",
        text: "Postman will be held responsible that receipts and acknowledgments for registered and insured articles of the letter and parcel mails delivered are in every case signed by the addressee or some person authorised to receive such articles on his behalf. They should require the addressees or their agents to sign the receipts and acknowledgments (if any) and return the signed documents to them before delivery. An article should not be left with the addressee or his agent until the receipt has been duly signed and returned. No receipts are taken from the addressees of unregistered parcels.",
        decode: "The article never leaves before the signed receipt comes back — the single most important sentence of the doorstep. And note the exception the examiner always pairs with it: unregistered parcels take no receipts at all, because no proof of delivery is promised for them.",
        source: "Postal Manual Vol VI Part III (2021), Rule 96, pp. 51-52",
      },
      {
        kind: "concept",
        title: "The receipt before the article — Rule 96's fine print",
        lead: "Ink, refusals, and the treasurer's share of the day",
        body: [
          "The postman sees that the receipts and acknowledgments of insured articles are signed in ink, or with ball pen — a pencil signature is not proof. If the addressee refuses to sign the acknowledgment but signs the receipt, the article is delivered and a remark regarding the refusal is written on the acknowledgment.",
          "On the return of the postmen, all receipts and acknowledgments are made over to the responsible Assistant concerned — with one detour: receipts for parcels and other articles on which postage or customs duty (with the relative postal or redirection fee) has been realised go first to the treasurer, together with the money. The treasurer acknowledges the amounts in the postmen's books and returns the receipts, which are then handed over without delay to the parcel Assistant; where the treasurer's duties are performed by the parcel Assistants, the collections are paid to the Assistant who receives them.",
          "In offices where delivery slips are used, the treasurer acknowledges receipt of the amounts in the delivery slip instead of in the postman's book.",
        ],
        points: [
          "Insured receipts — in ink or with ball pen",
          "Acknowledgment refused, receipt signed — deliver, and remark the refusal on the acknowledgment",
          "Money realised — first to the treasurer, who acknowledges in the book (or the delivery slip)",
          "Receipts then to the parcel Assistant, without delay",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 96(3), (4) and (6)",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "'Care of' covers and Reservist receipts",
        lead: "Rule 96's NOTE and sub-rule (2)",
        body: [
          "Articles addressed to 'A.B., care of C.D.' should, whenever possible, be delivered to A.B. himself; they may be delivered to C.D. only in A.B.'s absence, and provided C.D. is authorised to receive such articles on A.B.'s behalf. Where the care party is a general shipping agent or a Scheduled Bank or its branches in India, the article may be delivered to the care party if it is not known at the post office that the article can be at once delivered to the addressee himself.",
          "When a 'Mobilisation' or 'Reservist' cover is delivered, the signature or mark of the addressee on the receipt should be attested by the signature of the village headman, the village accountant, the school-master, or any respectable witness known to the postman — a cover that may summon a man to service is witnessed by the village's own officers.",
        ],
        points: [
          "A.B. care of C.D. — to A.B. whenever possible; to C.D. only in his absence and if authorised",
          "Care of a shipping agent or Scheduled Bank — deliverable to the care party when direct delivery is not known to be possible",
          "Mobilisation or Reservist cover — attested by the village headman, accountant, school-master or a respectable witness",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 96 NOTE and (2)",
        origin: "manual",
      },
      {
        kind: "steps",
        title: "The list procedure — Form R.P. 57 (Rule 96(5))",
        items: [
          {
            title: "Sign the abstract",
            text: "The postman signs in the registered or parcel abstract against the entry of the addressee's name and the total number of articles to be delivered by list.",
          },
          {
            title: "One receipt on the upper copy",
            text: "A single receipt for all the articles is obtained from the addressee on the upper copy of the list; acknowledgments, if any, and the receipts for articles on which charges are due are also got signed.",
          },
          {
            title: "Deliver with the lower copy",
            text: "The lower copy of the list, along with the articles, is delivered to the addressee after recovering from him the amounts due.",
          },
          {
            title: "Close the list",
            text: "Before making over the receipted copy to the registration or parcel Assistant, the postman signs it in token that the articles entered were duly delivered; in the rare event of an article being returned as undeliverable or to be redirected, the fact is noted in the 'Remarks' column against its entry.",
          },
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 96(5)",
      },
      {
        kind: "quote",
        label: "Rules 97 and 98 — the illiterate addressee (as printed)",
        text: "Rule 97: If a registered article of the letter or parcel mail is delivered to an illiterate addressee, his seal or other mark should be taken on the receipt and acknowledgment (if any) and attested by the postman. Rule 98: If the addressee of an insured article is illiterate, his thumb-impression, seal, or other mark should be obtained on the receipt and acknowledgment, in the presence of a resident witness who should be required to attest it with his signature.",
        decode: "The classic exam pair turns on one question — WHO attests. For a registered article the postman himself attests the addressee's seal or mark; for an insured article the thumb-impression is taken before a resident witness, and the witness attests with his signature. In both cases the proof of delivery never disappears when the addressee cannot sign — it only changes shape. Note carefully: the postman attests the addressee's own mark; he never signs on the addressee's behalf.",
        source: "Postal Manual Vol VI Part III (2021), Rules 97-98, p. 52",
      },
      {
        kind: "concept",
        title: "The insured article for a minor — Rule 99",
        lead: "The child signs; the guardian vouches",
        body: [
          "An insured article addressed to a minor is always delivered to the minor himself — but only in the presence of the person in whose care he is living at the time, and after the minor's signature or thumb-impression on the receipt and acknowledgment has been attested by that person. The delivery is to the child; the attestation is by the caretaker.",
          "Read Rules 97, 98 and 99 as one pattern: whenever literacy, age or identity is in doubt, the delivery is witnessed, attested or marked — and the table at the close of this chapter collects the whole pattern at a glance.",
        ],
        points: [
          "Delivered TO the minor — never to the caretaker instead",
          "In the presence of the person in whose care the minor is living",
          "The minor's signature or thumb-impression — attested by that caretaker",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 99, p. 52",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "PO Guide Part I, Clause 48 — Pay, Sign, Stay",
        text: "Postmen and other delivery agents are forbidden to deliver any article on which any sum of money is due to the Post Office without receiving immediate payment, or any registered or insured letter or parcel without obtaining the signature of the addressee or his agent; and they are forbidden to deviate from their prescribed beats.",
        decode: "Three prohibitions in one clause — count them, because the examiner will offer two. PAY: no article on which money is due is released without immediate payment. SIGN: no registered or insured letter or parcel is delivered without the addressee's or agent's signature. STAY: no deviation from the prescribed beat — not even to come back later for the money.",
        source: "Post Office Guide Part I, Clause 48",
      },
      { kind: "diagram", diagramId: "ch26-proof-chain" },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the customs-due parcel and the tempting shortcut",
        text: "At the last house of the round, an addressee receives a parcel with Rs 250 customs duty due. He asks the postman to leave the parcel now and collect the money tomorrow — 'just this once'. Clause 48 forbids both halves of the favour: the postman cannot deliver an article on which money is due without immediate payment, and he cannot deviate from his beat to return for it later. The postman explains, leaves an intimation, and takes the parcel back the same day; the addressee pays at the counter the next morning and collects it. Lesson: the three prohibitions are not obstacles to service but protection for the honest postman — no credit deliveries to be argued about later, no beat deviations to be explained, no exceptions to be remembered wrongly.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 5 — the e-Money Order payees: Rules 100-104, and the loop closes
  // ==========================================================================
  {
    heading: "Payments of e-Money Orders",
    source: "PM Vol VI Part III (2021), Rules 100-104",
    blocks: [
      {
        kind: "para",
        text: "The e-Money Order is the highest-proof article a postman carries, so Rule 100 scripts its payment like a small ceremony — the delivery slip, the escort, the signature formats and the same-day closure. Rules 101 to 104 then extend the same logic to the payees who cannot receive payment in the ordinary way: payment by pay order, minors, persons without hands or fingers, and persons of unsound mind.",
      },
      {
        kind: "concept",
        title: "The payment ritual — Rule 100(1) to (3)",
        lead: "Signatures in ink, the coupon, and the same-day close",
        body: [
          "Before the round, the copy of the eMO delivery slip must be signed by the postman in acknowledgment of the e-M.Os and cash made over to him, the total amount of cash written in words and figures over his signature. When an official is ordered to accompany a postman carrying e-M.O. articles on which customs duty is due, or V.P. articles of value above the prescribed maximum, the escort signs below the postmaster's orders in the register of e-M.Os received, stays with the round until the unpaid cash and recoverable values fall within the limit prescribed for a single postman, signs the register again before the treasurer below the postman's acquittance, and notes in the book's 'remarks' column — against the last e-M.O. paid in his presence — the time and place at which he left the postman.",
          "Before paying, the postman requires the payee — or the person authorised by the payee in writing — to sign the receipt and acknowledgment in ink. Where the payee's father's name is given in the e-M.O., the payee signs 'A, son of Z'; a person receiving payment on the payee's written authority signs 'for' the payee. The postman sees that the correct amount has been receipted and the date mentioned in the acknowledgment; then, on the signed receipt and acknowledgment being returned, he pays the amount, detaches the coupon and leaves it with the payee, and signs the e-M.O. himself as the official by whom payment was made, noting the date. The intimation portion of a V.P. money order is cut off and delivered to the payee at the time of payment; and when an unclaimed or refused e-M.O. is repaid to the remitter, his signature is taken on the receipt and only the coupon is detached and handed over.",
          "The day closes under an absolute rule: all e-M.Os given out for payment must be returned, with the acknowledgments, to the e-M.O. Assistant, and the undisbursed money to the treasurer, before the office is closed for the day — the accounts between the postman, the treasurer and the e-M.O. Assistant adjusted before close. One exception exists: the disposal of acknowledgments for e-M.Os in favour of officers of Government or District Local or Municipal Boards is governed in some cases by special rules providing for retention of the acknowledgment by the payee. In Sub-Offices, the cash on account of money orders remaining unpaid is made over by the postman to the e-M.O. Assistant.",
        ],
        points: [
          "Delivery slip — signed with the total cash in words and figures over the signature",
          "Escort — signs the register, accompanies until the load is within one postman's limit, notes time and place of leaving",
          "'A, son of Z' — when the father's name is given; 'for' the payee — on written authority",
          "Coupon — left with the payee; the postman signs as the paying official with the date",
          "Everything back — e-M.Os to the Assistant, cash to the treasurer, before the office closes",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 100(1)-(3) and A.",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The illiterate payee — Rule 100(4) and (5)",
        lead: "The left thumb, and the ladder of witnesses",
        body: [
          "If the payee of an e-M.O. is illiterate, his thumb-impression, seal or other mark is obtained on the receipt and acknowledgment in the presence of a resident witness, who attests it with his signature. The thumb procedure is prescribed to the detail: all grease and dirt are carefully removed from the ball of the left thumb, which is wiped dry, laid on the special ink-pad and very lightly rolled from left to right until sufficiently inked, then placed on the paper and rolled very lightly once from left to right for a complete impression. One or two experimental impressions on waste paper are always advisable, and before the beat the postman sees that the pad holds enough ink for his whole absence, replenishing it from the post office whenever necessary.",
          "The amount decides the fallback witness. An e-M.O. payable to an illiterate villager for less than five rupees, where no literate man is available in the village, may be paid in the presence of an illiterate witness — whose thumb-impression is taken on the e-M.O. including the acknowledgment, and whose name the postman writes on it. At five rupees or more with no literate witness, payment is attested by securing the left thumb-impression of the headman of the village, his name written when it is paid. A blind payee follows the illiterate procedure throughout.",
          "And when postmen serve villages outside post-towns, the signature of the headman of the village, the village accountant or another respectable resident of the place of payment must be taken on the e-M.O. in attestation — in every case, whether the payee is illiterate or not.",
        ],
        points: [
          "Resident witness — attests the thumb-impression, seal or mark",
          "Left thumb — cleaned, dried, lightly rolled left to right; experimental impressions on waste paper first",
          "Under Rs. 5, no literate man — an illiterate witness's thumb-impression, name written by the postman",
          "Rs. 5 or more — the village headman's left thumb-impression",
          "Blind payee — the illiterate procedure applies",
          "Villages outside post-towns — headman, accountant or respectable resident attests every payment",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 100(4)-(5) with NOTEs 1-3",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Pension e-M.O.s and the ban on commissions — Rule 100(6) and (7)",
        lead: "The alive-certificate, and the one-word penalty",
        body: [
          "When a pension e-M.O. is paid to a departmental pensioner, the postman endorses under his dated signature, on the back of the acknowledgment portion, a certificate in English or the regional language to the effect that the pensioner is alive on the date of payment. The certificate endorsed on pension money orders paid in January, April, July and October is further attested by at least two respectable persons in the village — the proof strengthens in the quarter months.",
          "The closing prohibition is the sharpest sentence in the chapter: a postman who asks for, or receives, a commission or present on paying a money order is liable to removal.",
        ],
        points: [
          "Alive-certificate — endorsed under dated signature on the back of the acknowledgment portion",
          "January, April, July, October — attested by at least two respectable persons",
          "Commission or present on paying an e-M.O. — liable to removal",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 100(6)-(7)",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Payment by pay order — Rule 101",
        lead: "The list in Form M.O. 20(a)",
        body: [
          "Where payment of e-Money Orders is to be made by pay order, the postman gives the payee the e-M.Os, the pay order and the duplicate copy of the list or lists in Form M.O. 20(a). The payee signs the acknowledgments of the e-M.Os and a receipt for the pay order and the list — in the form attached to the duplicate copy — and makes over the receipt with the e-M.Os to the postman, retaining the coupons, the intimation portions of V.P. money orders and the duplicate of the list for his own use.",
          "If the payee finds that any of the e-M.Os are not intended for him, or refuses to take payment of one drawn in his favour, he strikes out the entries of those e-M.Os from the duplicate copy, alters the total accordingly, and returns the pay order and the list to the postman.",
        ],
        points: [
          "Payee keeps — coupons, V.P. intimation portions, the duplicate list",
          "Postman receives back — the signed acknowledgments and the receipt, with the e-M.Os",
          "Wrong or refused entries — struck out, total altered, pay order and list returned",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 101, p. 55",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "e-M.O.s addressed to minors — Rule 102",
        lead: "Three situations, one indemnity",
        body: [
          "Where the minor is under years of discretion and is living with his parent or lawful guardian, payment is made to the parent or guardian on his signing the e-M.O. on behalf of the minor. Where the minor is under years of discretion and is not living with a parent or guardian who can be ascertained, payment is made to the person in whose care and custody the minor for the time being is — but only against that person's agreement of indemnity, undertaking to indemnify the Post Office against all adverse claims; if he refuses to sign the bond, payment is withheld and the e-M.O. is taken back to the post office, the prescribed form of agreement being obtained from the postmaster.",
          "Where the minor is old enough to understand the nature of the transaction, payment is made to the minor himself. Stamp duty is payable as per the latest Stamp Act, the stamp being provided by the person who executes the agreement; if a different rate is in force in any Circle, the Head of the Circle issues the necessary instructions. A single agreement of indemnity may be taken in respect of more than one e-M.O. paid at one time by one post office to the same person on behalf of a minor.",
        ],
        points: [
          "With parent or lawful guardian — payment to them, signing for the minor",
          "No guardian ascertainable — payment to the caretaker only against an agreement of indemnity; no bond, no payment",
          "Old enough to understand — payment to the minor himself",
          "Stamp duty — per the latest Act, stamp provided by the executor; one bond may cover several e-M.Os",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 102, p. 55",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Payees who cannot sign or cannot understand — Rules 103 and 104",
        lead: "Without hands; and the four classes of unsound mind",
        body: [
          "Rule 103 gives two situations. A person suffering from leprosy who has lost his fingers and is living in an asylum is paid through the head of the Institution, who signs the e-M.O. on his behalf. A person without hands or fingers — whether on account of war, disease, accident or any other cause — who is living with parents, relatives or friends, is paid through the responsible person with whom he resides, in the presence of an independent responsible witness who attests the signature or thumb-impression on the form.",
          "Rule 104 classifies persons of unsound mind into four classes: those adjudged lunatics in inquisition proceedings under the Lunacy Act with court-appointed Managers; those so adjudged without Managers appointed; those committed by proceedings under the Act to lunatic asylums or mental hospitals established or licensed by Government; and those in respect of whom no steps are taken under the Act. Only the first class receives: the post office may deliver the articles or pay the e-M.Os to the Managers. For the second and third classes — where the post office cannot decide who may properly give discharge — the articles or e-M.Os are returned to the sender or remitter under proper advice. For the fourth, the same return is made whenever the officer tendering suspects that the addressee is not of sound mind enough to appreciate the consequences of his acts.",
        ],
        points: [
          "Leprosy patient in an asylum — payment to the head of the Institution",
          "Without hands, living with family — the responsible person he resides with, before an independent responsible witness",
          "Lunatics class (i) — court-appointed Managers may receive",
          "Classes (ii), (iii) and (iv) — returned to sender or remitter under proper advice",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rules 103-104, pp. 55-56",
        origin: "manual",
      },
      {
        kind: "table",
        title: "Special delivery cases",
        columns: ["Case", "How delivery or payment is made", "Rule"],
        rows: [
          ["Illiterate addressee — registered article", "His seal or other mark on the receipt, attested by the postman", "Rule 97"],
          ["Illiterate addressee — insured article", "Thumb-impression before a resident witness, who attests", "Rule 98"],
          ["Insured article addressed to a minor", "Delivered to the minor in the caretaker's presence, attested by the caretaker", "Rule 99"],
          ["e-M.O. addressed to a minor", "Parent or guardian; or the caretaker against an indemnity; or the minor himself when old enough", "Rule 102"],
          ["Person without hands or fingers", "Head of the Institution (asylum), or the responsible resident person before an independent witness", "Rule 103"],
          ["Article with money due (postage, customs, V.P.)", "Released only after immediate payment — no credit, no call-again", "PO Guide Part I, Clause 48"],
          ["e-Money Order", "Identity verified, receipt and acknowledgment signed in ink, coupon left with the payee", "Rule 100"],
        ],
        note: "Every special case keeps the same promise: the proof of delivery never disappears — it only changes shape.",
        source: "Postal Manual Vol VI Part III, Rules 97-103; PO Guide Part I, Clause 48",
      },
      {
        kind: "table",
        title: "The postman's records",
        columns: ["Record", "What it captures", "Rule"],
        rows: [
          ["Postman's Book (Ms. 27)", "Every e-M.O. and registered, insured or V.P. article issued for delivery, with the amounts to be recovered", "Rule 89"],
          ["Receipts for articles issued (R.P. 33, R.P. 8)", "The postman's own signature for what he took, totals written in words", "Rule 92"],
          ["Book of receipts for intimations (R.P. 53)", "The intimations and notices delivered, with the addressee's signature in the book", "Rule 93"],
          ["Addressee's receipt and acknowledgment", "The addressee's signature for every registered article delivered", "Rule 96"],
          ["The evening tally", "The Head Postman checks the book, the cash and the receipts at the end of the round", "Rule 86"],
        ],
        note: "Issue-side records (what he took) and delivery-side records (what he handed over) must meet at the evening tally — the Head Postman is the meeting's chairman.",
        source: "Postal Manual Vol VI Part III, Rules 86, 89, 92, 93 and 96",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the evening tally that found the missing entry",
        text: "At the Guntur HPO counter, the Head Postman issues 6 registered articles to Postman Ravi and both initial the Postman's Book. At 2 PM the tally shows only 5 accounted for: four signatures and one article returned with a reason — the sixth is neither delivered nor returned. By evening the trace finds the article — delivered at house 34 where the addressee's agent signed, but the postman had missed the entry in his rush. The entry is completed, and both officers initial the correction. Reported the same day, it is an error; hidden, it would have been an offence. Lesson: the evening tally exists precisely so that a paper gap is discovered while memory is fresh — the book is the postman's defence only when it is made to balance daily.",
      },
      {
        kind: "concept",
        title: "Where responsibility begins — the loop this chapter closes",
        lead: "Four sentences that hang every record in place",
        body: [
          "The chapter's records meet at the evening tally, and the rules around that meeting fix the postman's position exactly. Responsibility for the correct delivery of all articles and the correct payment of all e-Money Orders attaches from the moment the book is made over — entrustment, not the start of the round, is the boundary.",
          "The moment a gap appears between the book and reality, the duty is to report it immediately, not to search quietly — immediate reporting converts the postman from suspect to reporter. Nothing rides home overnight: undelivered articles return the same day, with the reasons recorded in the book. And the same proof now rides on the Postman Mobile Application, which captures the addressee's image and GPS location — what the signature proved on paper, the phone pins in place.",
        ],
        points: [
          "Rule 105 — responsibility attaches at entrustment, the moment the book is made over",
          "Rule 106 — losses reported immediately, never at the day's convenience",
          "Rule 107 — undelivered articles return the same day, reasons recorded",
          "Rule 111 — the PMA captures the addressee's image and GPS location: the same proof, digital",
        ],
        source: "Postal Manual Vol VI Part III, Rules 105-107 and 111",
        origin: "exam",
      },
      { kind: "stats" },
    ],
  },
];
