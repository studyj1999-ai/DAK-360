/**
 * DAK 360 — Chapter 4 — Postage & Payment Methods
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium v2 chapter — payment of postage by stamps, embossed stationery,
 * the licensed franking machine and authorized cash prepayment
 * (PO Guide Part I, Section I, Clauses 9-14), with today's bulk-payment
 * practice woven in beside the book.
 *
 * Authoring rules obeyed here (see ./PLAYBOOK.md):
 *   1. Ordered by the Guide's own clause ladder — prepayment (9), the normal
 *      modes (10), franking (11), cash (12), then stamp validity (13-14) and
 *      the postage-due rule that prices default.
 *   2. The Guide's franking-licensing world is the examinable story; today's
 *      withdrawal of machine licensing and the Postage Deposit Account ride
 *      beside it in a compare block — never presented as the book's text.
 *   3. Study-pack and enrichment material (Manual Vault extracts, fact
 *      tables, case studies, exam traps, rapid-fire lines) is woven into the
 *      exact concepts it belongs to — nothing homeless, nothing repeated.
 *   4. Sub-headings are concept cards; the counter routine is a steps block;
 *      terms are definitions; figures land in factgrid and the official strip.
 *
 * Facts policy: every figure below is printed in PO Guide Part I or carried
 * in the chapter's study pack, enrichment or visual pack. No emoji, English
 * only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Postage is the fee the Post Office charges to carry an article from the office of posting to the office of delivery, and PO Guide Part I, Section I builds its payment into a ladder: postage stamps and embossed stationery for every sender, a licensed franking machine for regular business volume, and prepayment in cash at authorized offices for the biggest postings. This chapter walks the ladder rung by rung, then closes with the rules that guard the revenue — what happens to mail that slips through unpaid, and which stamps will never be honoured.",
  why: "The same counter serves a villager posting one letter and a firm posting hundreds of packets in a single lot, and the examiner tests exactly that spread: which payment method applies, at what volume, and which stamps are valid.",
  example: "Three senders at one window. Ravi affixes a postage stamp on his letter. A bank branch hands in its day's batch of franked notices at an office named in its licence, Daily Docket in hand. A mail-order firm delivers hundreds of unregistered packets in one lot and pays the entire postage in cash. One mail stream, three payment routes, one common thread — the article must leave the sender fully prepaid.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — prepayment and the normal modes (Clauses 9-10)
  // ==========================================================================
  {
    heading: "Payment of postage, stamps and stationery",
    source: "Syllabus topic · PO Guide Part I, Section I — Clauses 9-10",
    blocks: [
      {
        kind: "para",
        text: "Postage is the fee the Post Office charges to carry an article from the office of posting to the office of delivery, and the Guide builds its payment into a small ladder with one rung for every size of sender: stamps and embossed stationery for everyone, a licensed franking machine for regular business volume, and bulk cash prepayment for the biggest postings. This section opens with the rule that explains why prepayment matters at all, then takes the first rung — the normal modes — in the Guide's own order.",
      },
      {
        kind: "definition",
        term: "Postage",
        text: "The fee charged for carrying a postal article from the office of posting to the office of delivery. It is calculated on the type of article and its weight slab — and, for some categories, on the distance as well.",
        source: "PO Guide Part I — Postage",
      },
      {
        kind: "quote",
        label: "Clause 9 — Prepayment (as printed in the Guide)",
        text: "It is the endeavour of the Post Office to forward by the earliest possible mail and effect delivery as expeditiously as possible of all fully prepaid postal articles. Unpaid articles or articles on which the postage is not fully prepaid are not afforded any greater security in transmission over other unregistered mail. On the other hand, such articles are liable to detention for the purpose of taxing the postage due on them. They are, also, not issued along with the special deliveries intended only for unregistered mails but held over for the general deliveries for all classes of mail.",
        decode: "Prepaid mail rides the earliest dispatch and the quickest delivery. Unpaid or short-paid mail suffers three disabilities: no extra security, detention while the shortfall is taxed, and exclusion from the special deliveries. Learn the three as a list — the examiner quotes them as a group.",
        source: "PO Guide Part I, Section I — Clause 9",
      },
      {
        kind: "concept",
        title: "Why full prepayment matters",
        lead: "The three disabilities of unpaid mail",
        body: [
          "The Guide states the Department's standing endeavour first — forward by the earliest possible mail, effect delivery as expeditiously as possible — and that favour belongs only to fully prepaid articles. Every rule in this chapter is a device for keeping an article in the prepaid class.",
          "An unpaid or short-paid article is not thrown away, but it travels as the least favoured passenger: it gets no greater security than any other unregistered mail, it can be detained while the postage due is taxed on it, and it misses the special deliveries intended for unregistered mails — waiting instead for the general deliveries.",
        ],
        points: [
          "Fully prepaid — the earliest possible mail, delivery as expeditiously as possible",
          "Unpaid — no greater security than other unregistered mail",
          "Unpaid — liable to detention while the postage due is taxed",
          "Unpaid — held back from the special deliveries to the general deliveries",
        ],
        source: "PO Guide Part I, Section I — Clause 9",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Prepayment — desirable always, compulsory sometimes",
        text: "Prepayment of postage is desirable in every case and compulsory for registered, insured and value-payable articles, which are refused at the counter without it. The examiner's phrasing: which articles must be fully prepaid before booking? Registered, insured and VPP — every time.",
      },
      {
        kind: "quote",
        label: "Clause 10 — Stamps and stationery (operative extract)",
        text: "(i) Payment of postage is normally to be effected by means of postage stamps issued by the Indian Post Office under the authority of the Govt. of India. The Post Office issues, also, certain items of stationery like envelopes, inland letter cards, postcards with the value of the requisite stamps embossed on them. If the postage required on such embossed postal stationery is more than the value of the stamp printed on the article, the difference can be made good by affixing additional postage stamps of the requisite value. (ii) The denominations of postage stamps and the varieties of postal stationery issued by the Indian Post Office have been indicated in the Appendix to this Part. NOTE: Post Offices also sell Revenue stamps issued by the Central Government. These stamps cannot be used for payment of postage. (iii) Postage charges can, also, be paid by means of a proper impression or impressions of a franking machine or in certain cases in cash as indicated in Clauses 11 and 12 respectively.",
        decode: "Stamps and embossed stationery are the normal modes; sub-clause (iii) is the signpost to the two special modes — franking (Clause 11) and cash (Clause 12) — which the next two sections take in turn. The printed NOTE is a standing exam favourite: revenue stamps are sold at the counter but never pay postage.",
        source: "PO Guide Part I, Section I — Clause 10",
      },
      {
        kind: "concept",
        title: "Stamps and embossed stationery — the normal modes",
        lead: "One rung for every sender, from one letter to a small business",
        body: [
          "Two instruments serve the ordinary sender, and neither needs a licence. The adhesive postage stamp is bought across the counter and affixed to the article; the embossed article — the envelope, inland letter card or postcard — carries its stamp value printed on itself, and when its printed value falls short of the postage required, additional stamps make up the difference.",
          "The stamp's journey ends at the counter: stamps affixed on an article are cancelled with the date stamp at the time of booking so that they cannot be used again. The wavy lines and the round date mark are not decoration — they kill the stamp, and an article without them carries no proof of payment. The denominations of stamps and the varieties of stationery are listed in the Appendix to this Part of the Guide.",
        ],
        points: [
          "Adhesive stamp — a gummed label affixed to the article",
          "Impressed or embossed stamp — the value printed on the stationery itself",
          "Shortfall on embossed stationery — made good with additional stamps",
          "Denominations and varieties — the Appendix to this Part",
        ],
        source: "PO Guide Part I, Section I — Clause 10",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Revenue stamps — sold at the counter, never valid for postage",
        lead: "The NOTE every examiner quotes",
        body: [
          "The printed NOTE in Clause 10 is blunt: Post Offices also sell Revenue stamps issued by the Central Government, and these stamps cannot be used for payment of postage. The same holds for every non-postal stamp — court-fee, charity and foreign stamps carry no postal value in India.",
          "An article bearing such a stamp is not turned away unopened; it is treated as unpaid, and the postage-due rule later in this chapter fixes the price of that mistake.",
        ],
        points: [
          "Revenue stamps — sold at Post Offices, never pay postage",
          "Court-fee, charity and foreign stamps — no postal value in India",
          "An article bearing them — treated as unpaid",
        ],
        source: "PO Guide Part I, Section I — Clause 10, NOTE",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Philatelic Bureaux — the collectors' counter",
        lead: "Clause 10(iv): where the stamp collector is served",
        body: [
          "To cater to the needs of philatelists and stamp collectors, the Department maintains Philatelic Bureaux at the principal Post Offices, with overseas orders executed at the Indian Philatelic Bureau, Bombay G.P.O. The bureaux are a service window for collectors, not a payment method for postage.",
          "The details live in Section VII of the Guide — the exam at most asks where the collectors' service is housed.",
        ],
        source: "PO Guide Part I, Section I — Clause 10(iv)",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch04-pay-instruments" },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the franking machine (Clause 11)
  // ==========================================================================
  {
    heading: "The franking machine",
    source: "Syllabus topic · PO Guide Part I, Section I — Clause 11",
    blocks: [
      {
        kind: "para",
        text: "The second rung belongs to volume. For a firm posting hundreds of articles a day, sticking individual stamps is impossible and counting cash article-by-article would choke the window — so the Guide admits one machine into the payment system, under the tightest discipline in the whole topic: approved dies, a licence from the Head of the Postal Division, named offices of posting, and a daily account rendered at the counter.",
      },
      {
        kind: "definition",
        term: "Postal franking machine",
        text: "A stamping machine intended to stamp impressions of dies of approved design on private and official postal articles in payment of postage and postal fees. A commission of 1-1/2 per cent is permitted on the value of franks used.",
        source: "PO Guide Part I, Section I — Clause 11",
      },
      {
        kind: "concept",
        title: "A valid frank — the two dies",
        lead: "No value die or no licence die means no prepayment",
        body: [
          "For an impression of frank to be recognized as valid it must consist of two dies: the Value die and the Licence die. Franking is allowed up to any amount, so an article may carry more than one impression of the value die — but only one impression of the licence die.",
          "The impressions must be of bright red colour, clear and distinct, and must not overlap; as far as possible they sit at the right top corner of the address side of the article itself, or of an address wrapper or label firmly attached to it. Once recorded, the impressions must not be interfered with in any way.",
        ],
        points: [
          "Value die + Licence die — both required for a valid frank",
          "Any amount — several value-die impressions, but only one licence die per article",
          "Bright red, clear, distinct, non-overlapping — right top corner of the address side",
          "Recorded impressions — never interfered with",
        ],
        source: "PO Guide Part I, Section I — Clause 11",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The licence — from the Head of the Postal Division",
        lead: "One licence per machine, applied for through the authorized dealer",
        body: [
          "The use of a franking machine is prohibited except under a valid licence issued by the Head of the Postal Division in which the machine is located. An applicant applies to the Head of the Postal Division concerned in the prescribed form through the authorized dealer — and a separate licence is necessary for each franking machine used.",
          "Today the route runs online: a business applies on the India Post website, attaching its business registration certificate and a passport-size photograph with the fee, submits the papers at the nearest post office, and approval usually takes about fifteen days. The machine may then be bought from India Post or an authorised dealer, or the subscription franking service may be used instead.",
        ],
        points: [
          "Issuing authority — Head of the Postal Division where the machine is located",
          "Application — prescribed form, through the authorized dealer",
          "One licence for each machine",
          "Today — online application, about 15 days to approval, subscription service as the alternative",
        ],
        source: "PO Guide Part I, Section I — Clause 11 + India Post — Franking Machine Licence",
        origin: "manual",
      },
      {
        kind: "steps",
        title: "Handing in franked mail — the daily routine at the counter",
        items: [
          {
            title: "Post only at the named offices",
            text: "Machine-franked articles can be posted at not more than two offices specified by the Superintendent of Post Offices in the licence. With one office of posting, the articles are handed in by a representative of the licensee at the counter; with two, they may be handed in at a post office and a night post office.",
          },
          {
            title: "Tender in separate bundles",
            text: "The franked articles are handed in at the counter in separate bundles, sorted according to the value of the franks.",
          },
          {
            title: "Show the Window Delivery Ticket",
            text: "Each consignment must be accompanied by a Window Delivery Ticket, which identifies the licensee's representative to the office of posting.",
          },
          {
            title: "Render the Daily Docket",
            text: "With the last despatch of the day — or on the close of business hours — the licensee tenders at the office of posting a Daily Docket in the prescribed form, duly filled in, signed and dated.",
          },
        ],
        source: "PO Guide Part I, Section I — Clause 11",
      },
      {
        kind: "quote",
        label: "Manual Vault — how a franking machine works",
        text: "A licensee prepays the post office for a meter setting; as each article is fed through the licensed machine, it prints an impression showing the date, value and licence number, and the meter reading rises; franked articles must be posted on the same day, with the impression in indelible ink — red for first-class and green for second-class mail.",
        decode: "Think of the machine as a prepaid wallet that stamps instead of paying cash. Every print is numbered and traceable to a licence — and it dies at midnight: frank today, post today. In current practice the colours split by class, red for first-class and green for second-class, while the Guide's own text simply requires bright red impressions.",
        source: "PO Guide Part I, Clause 11 (Franking)",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The franking traps — four ways a frank fails",
        text: "Letter box = unpaid: machine-franked articles posted in letter boxes are treated as unpaid articles. Previous date = refused: unregistered articles bearing impressions of a previous date are not accepted — frank today, post today. Wrong authority = no licence: the licence issues from the Head of the Postal Division, never from the postmaster. And the impressions, once recorded, must never be interfered with — an altered frank is no frank at all.",
      },
      { kind: "diagram", diagramId: "ch04-franking-licence" },
    ],
  },

  // ==========================================================================
  // SECTION 3 — prepayment in cash, and today's bulk modes (Clause 12)
  // ==========================================================================
  {
    heading: "Prepayment of postage in cash",
    source: "Syllabus topic · PO Guide Part I, Section I — Clause 12",
    blocks: [
      {
        kind: "para",
        text: "The third rung is a restricted concession, not a counter convenience. Cash prepayment exists only at offices authorized by the Head of the Circle, only for bulk postings, and each of its channels carries a minimum quantity that question-setters quote exactly. This section takes the channels in the Guide's own order, then shows where today's bulk mailers actually park their postage.",
      },
      {
        kind: "quote",
        label: "Clause 12 — Prepayment of postage in cash (as printed in the Guide)",
        text: "(1) Certain important post offices are authorized by the Head of the Circle to realize the postage charges in cash from firms or other persons who post a very large number of unregistered packets subject to a minimum of 500 packets at a time in big cities and 250 in small towns. Certain post offices in Bombay, Calcutta, Madras, Nagpur and Delhi are also authorized by the Heads of the circle to realize the postage and registration fee on ordinary registered articles of letter mail in cash provided the sender uses special registered journals for booking of registered articles and the total number of articles of the same type and weight to be registered at one time is not less than 50. Particulars of this facility can be ascertained from the nearest principal post office. The facility of pre-payment of postage in cash is also available at selected Gazetted and HSG Post Offices to Firms or business establishments who post not less than 500 articles at a time in respect of letters (closed covers), Inland Letter Cards, Post Cards and un-registered parcels. (2) A similar procedure is extended in the case of registered newspapers, details of which will be found in clause 143. (3) The facility of prepayment of postage charges in cash is not available for any other classes of postal articles.",
        decode: "Three channels, three doors. Bulk unregistered packets at important offices — 500 at a time in big cities, 250 in small towns. Registered letter mail at the five named cities — postage and registration fee together in cash, through special registered journals, 50 articles of the same type and weight at one time. Firm mail at selected Gazetted and HSG offices — 500 articles at a time of letters, inland letter cards, postcards and unregistered parcels. Registered newspapers follow clause 143; for every other class the door is shut.",
        source: "PO Guide Part I, Section I — Clause 12",
      },
      {
        kind: "concept",
        title: "The bulk-packets concession",
        lead: "Clause 12(1) — the first channel",
        body: [
          "Certain important post offices, authorized by the Head of the Circle, realize the postage charges in cash from firms or persons posting a very large number of unregistered packets — subject to a minimum of 500 packets at a time in big cities and 250 in small towns. Particulars of the facility can be ascertained from the nearest principal post office.",
          "The articles in such a drop are marked as postage prepaid in cash: no stamps, no meter, one payment for the whole pile.",
        ],
        points: [
          "Authorization — the Head of the Circle, at certain important post offices",
          "Minimum — 500 packets at a time in big cities, 250 in small towns",
          "The articles — marked postage prepaid in cash",
        ],
        source: "PO Guide Part I, Section I — Clause 12(1)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Registered letter mail and firm mail",
        lead: "The second and third channels",
        body: [
          "Certain post offices in Bombay, Calcutta, Madras, Nagpur and Delhi are authorized to realize the postage and registration fee in cash on ordinary registered articles of letter mail — provided the sender uses special registered journals for the booking and tenders not less than 50 articles of the same type and weight at one time.",
          "The third channel runs at selected Gazetted and HSG Post Offices for firms and business establishments posting not less than 500 articles at a time — letters in closed covers, inland letter cards, postcards and unregistered parcels.",
        ],
        points: [
          "Five cities — Bombay, Calcutta, Madras, Nagpur and Delhi",
          "Registered channel — special registered journals, at least 50 articles of the same type and weight at one time",
          "Firm channel — selected Gazetted and HSG offices, at least 500 articles at a time",
          "Eligible classes — letters (closed covers), inland letter cards, postcards, unregistered parcels",
        ],
        source: "PO Guide Part I, Section I — Clause 12(1)",
        origin: "book",
      },
      {
        kind: "factgrid",
        title: "The cash minimums, as one ladder",
        facts: [
          { label: "Unregistered packets — big cities", value: "500 at a time" },
          { label: "Unregistered packets — small towns", value: "250 at a time" },
          { label: "Registered letter mail — the five cities", value: "50 at one time" },
          { label: "Firm mail — selected Gazetted and HSG offices", value: "500 at a time" },
        ],
        source: "PO Guide Part I, Section I — Clause 12",
      },
      {
        kind: "callout",
        tone: "caution",
        title: "Two closing doors on the cash facility",
        text: "Registered newspapers follow their own procedure under clause 143, and the facility of prepayment of postage charges in cash is not available for any other classes of postal articles — the printed words of clause 12(3). The examiner's negative question — for which classes is cash prepayment NOT available? — is answered by that single sub-clause: every class not named in the ladder.",
      },
      {
        kind: "compare",
        title: "The Guide's bulk modes or today's?",
        book: "The 1985 Guide runs volume payment through licensed franking machines — authorized dealers, the value and licence dies, named offices of posting, the Daily Docket — and the cash concession of Clause 12 at authorized offices with its minimum quantities.",
        today: "India Post has progressively withdrawn the franking-machine licensing the Guide describes. Retail payment still runs on stamps and postal stationery; bulk mailers route volume through Business Post and authorized-franker arrangements, with Postage Deposit Accounts (minimum Rs 5,000, debited daily) serving banks, LIC and government departments.",
        examAnswer:
          "The examiner's questions are drawn from the Guide's text — answer from the book: the value die plus the licence die, the licence from the Head of the Postal Division, the 500/250/50 minimums. Treat today's practice as the live picture carried beside it, never as the book's answer.",
        source: "PO Guide Part I, Section I, Clauses 11-12 · India Post website — current practice",
      },
      {
        kind: "quote",
        label: "Manual Vault — the Postage Deposit Account",
        text: "Bulk mailers may open a Postage Deposit Account with the post office (minimum deposit Rs 5,000); the postage due on articles posted is debited against the account on verification of the daily statement.",
        decode: "For a bank sending fifty thousand notices, licking stamps is impossible. Instead it parks money with the post office, files a daily statement of postings, and the office keeps debiting the pot after checking the physical mail. The Rs 5,000 is a minimum prepaid balance — not a fee, not a charge.",
        source: "PO Guide Part I — Postage",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — five lakh notices, zero stamps",
        text: "LIC's regional office must dispatch premium notices to five lakh policyholders in one week; sticking stamps would need a small army. Instead it opens a Postage Deposit Account, deposits the required amount, and files a daily statement of articles and value. The office verifies each statement against the physical mail and debits the account — no stamps, no meter, full audit trail. Lesson: volume decides the payment method — stamps for the one-letter customer, deposit accounts for the bulk mailer.",
      },
      {
        kind: "quote",
        label: "Manual Vault — refunds of postage",
        text: "Postage stamps once sold are not refunded; an unused franking meter setting may be refunded on payment of a small administrative fee; a Postage Deposit Account may be closed and the balance refunded on request.",
        decode: "Stamps are like cinema tickets — bought is bought. But money parked in a meter or a deposit account remains the mailer's own and can be withdrawn, minus a small fee for the meter. The rule distinguishes a purchase from a deposit.",
        source: "PO Guide Part I — Postage",
      },
      { kind: "stats" },
      { kind: "diagram", diagramId: "ch04-pay-toolbox" },
    ],
  },

  // ==========================================================================
  // SECTION 4 — postage due and stamp validity (Clauses 13-14)
  // ==========================================================================
  {
    heading: "Postage due, spoilt and fictitious stamps",
    source: "Syllabus topic · PO Guide Part I, Section I — Clauses 13-14",
    blocks: [
      {
        kind: "para",
        text: "The final part of the topic guards the revenue. The postage-due rule prices the default; Clause 13 strikes out the stamps that cannot be recognised in payment; Clause 14 deals in fakes. Learn the three together — they are the examiner's closing ground on payment.",
      },
      {
        kind: "concept",
        title: "Postage due — the double-charge rule",
        lead: "Unpaid mail is not rejected; it is taxed on delivery",
        body: [
          "When an unregistered article slips through unpaid or short-paid, the post does not send it back — it collects on delivery. The addressee is charged double the deficient postage, the classic penalty that pays for the handling of an unplanned collection.",
          "An article bearing non-postal stamps — court-fee, revenue, charity or foreign — is treated exactly the same, because such stamps carry no postal value in India. The due amount is marked on the article, and the postman may not deliver it without collecting the money in full.",
        ],
        points: [
          "Unpaid or short-paid unregistered article — double the deficient postage, collected on delivery",
          "Non-postal stamps — the article ranks as unpaid",
          "The due is marked on the article; the postman collects in full before delivery",
        ],
        source: "PO Guide Part I, Section I — postage due",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the court-fee stamp letter",
        text: "A litigant short of postage stamps affixes a Rs 5 court-fee stamp, reasoning that 'a stamp is a stamp'. The article is treated as unpaid, and the addressee — his own lawyer — is asked to pay double the deficient postage before receiving it. Lesson: only Department-issued postage stamps have postal value; every other stamp makes the article unpaid, at double the deficiency.",
      },
      {
        kind: "quote",
        label: "Clause 13 — Spoilt or defaced stamps (as printed in the Guide)",
        text: "(1) Postage stamps (whether adhesive, embossed, or impressed) which have been obliterated, defaced, torn, cut or otherwise rendered imperfect, or which have any word, letter, figure, or design written printed or impressed upon them otherwise than by the authority of the Central Government or which have been cut or otherwise separated from embossed envelopes, postcards, or wrapper, cannot be recognized in payment of postage. The special registration envelopes provided by the Post Office cannot be used for the transmission of unregistered postal articles. NOTE: The perforation of postage stamps with initials, or other identifying marks traced in minute holes is not prohibited, provided they do not render the indications regarding the country of origin and value of stamps illegible. (2) The using for the payment of postage or postal fees, with intent to cause loss to the Central Government, of a stamp that has already been used for that or any other purpose, is an offence under the Indian Penal Code.",
        decode: "Imperfect and altered stamps pay nothing, and the special registration envelopes serve registered transmission only. The printed NOTE is the exception examiners test: perforating a stamp with initials in minute holes is not prohibited while the indications of country of origin and value stay legible. And a stamp deliberately reused to cause loss to the Central Government is an offence under the Indian Penal Code.",
        source: "PO Guide Part I, Section I — Clause 13",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The Clause 13 true/false pair",
        text: "Statement one: perforation of postage stamps with initials is prohibited — FALSE; it is not prohibited unless the minute holes render the indications of country of origin and value illegible. Statement two: the special registration envelopes provided by the Post Office can be used for unregistered articles — FALSE; they cannot. Both statements are printed in the book's own words, and both are set as traps.",
      },
      {
        kind: "quote",
        label: "Clause 14 — Fictitious stamp (as printed in the Guide)",
        text: "The manufacture and use of fictitious postage stamps for any purpose whatsoever is prohibited, and is an offence punishable under Section 263-A of the Indian Penal Code. Reproduction of stamps is, however, allowed for illustration purposes in a philatelic publication or in an article or section relating wholly to postage stamps which may appear in a publication of a general character. Such productions, however, must only be in black.",
        decode: "Fakes are banned for every purpose — the manufacture and the use alike — with Section 263-A of the Indian Penal Code behind the ban. One narrow exception: reproductions illustrating philatelic publications or the stamp sections of general publications, and those only in black.",
        source: "PO Guide Part I, Section I — Clause 14",
      },
      {
        kind: "table",
        title: "Stamp validity quick table",
        columns: ["What is affixed", "Status"],
        rows: [
          ["Genuine adhesive postage stamp", "Valid prepayment — cancelled at booking"],
          ["Spoilt, torn, soiled or washed stamp", "Not accepted in prepayment — replace it"],
          ["Revenue, court-fee, charity or foreign stamp", "No postal value — the article is treated as unpaid"],
          ["Article treated as unpaid", "Addressee charged double the deficient postage on delivery"],
          ["Fictitious (counterfeit) stamp", "Offence — Section 263-A, Indian Penal Code; banned for any purpose"],
        ],
        note: "Spoilt means refused; counterfeit means prosecuted — two very different consequences for very different stamps.",
        source: "PO Guide Part I, Section I — Clauses 13-14",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Spoilt versus counterfeit",
        text: "A spoilt stamp costs the sender a replacement — the article is simply not accepted in prepayment. A fictitious stamp brings the criminal law — Section 263-A of the Indian Penal Code bans its manufacture and use for any purpose. The examiner pairs the two deliberately; never give one consequence for the other.",
      },
    ],
  },
];
