/**
 * DAK 360 — Chapter 31 — Official Postal Articles & Service Stamps
 * ─────────────────────────────────────────────────────────────────────────────
 * PO Guide Part I, Section III, Clauses 198-207.
 *
 * Authoring rules obeyed here (see ./PLAYBOOK.md):
 *   1. Ordered by the Guide's own clause order — conditions and charges
 *      (198-199), the service-stamp register (200-202), the two-way
 *      'Service Unpaid' traffic and postage due (203-204), then the camp
 *      post for high officers on tour (205-207).
 *   2. Manual Vault extracts woven as quote blocks at the exact places
 *      they belong; fact tables as table blocks; case studies as insight
 *      callouts; exam traps as exam callouts and card points.
 *   3. Every sub-heading is a concept card with its own explained body.
 *
 * Facts policy: every figure below is printed in PO Guide Part I,
 * Section III (clauses 198-207) or carried verbatim in the chapter's
 * study pack and enrichment. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Section III of the Post Office Guide governs mail that belongs to the State rather than to the public: official postal articles franked with service postage stamps. The chapter walks the conditions that make an article official and how it is charged (clauses 198-199), the register of who may use service stamps (200-202), the two-way 'Service Unpaid' traffic and its postage-due discipline (203-204), and the camp post that delivers mail to the President, the Governors and the DG Posts wherever they may happen to be (205-207).",
  why: "Government runs on paper — returns, files, orders, ballots and judicial records move by post in enormous volume. The rules keep that mail moving without cash queues at every counter, and the certification ritual stops officials posting private letters at public cost: a service stamp without the superscription, signature and designation is worth nothing.",
  example: "The District Collector of Guntur sends the annual labour report to the Labour Ministry: his clerk affixes service stamps, writes 'On India Government Service' at the top, and the Deputy Collector signs with his designation at the lower left corner. In the same bag a second cover carries ordinary stamps by mistake — the Post Office still recognises it as official but reports the officer. And a letter addressed simply 'The Governor's Camp, Maharashtra' drops into the special mail bag that is delivered on Sundays and holidays too.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the conditions and the charges (clauses 198-199)
  // ==========================================================================
  {
    heading: "Conditions — the official postal article",
    source: "Syllabus topic · PO Guide Part I, Section III, Clauses 198-199",
    blocks: [
      {
        kind: "para",
        text: "When the Government itself posts a letter, it does not buy ordinary stamps. Clause 198 fixes four conditions that turn a cover into an official postal article, and clause 199 tells how such an article is charged when its postage is unpaid or short-paid. Learn the two clauses as one framework: conditions first, money second.",
      },
      {
        kind: "definition",
        term: "Official postal article",
        text: "An article transmitted by post under the superscription 'On India Government Service' (Government officials authorised to use service postage stamps) or 'On Service' (every other authorised user), supported by the signature and official designation of the sending officer, and franked with service postage stamps or stamping-machine impressions — or, in permitted cases, superscribed 'Service Unpaid' with the postage recovered on delivery.",
        source: "PO Guide Part I, Section III — Clause 198",
      },
      {
        kind: "concept",
        title: "Rate parity — ordinary rules, one exception for files",
        lead: "Clause 198(a): official mail is ordinary mail, priced and treated the same",
        body: [
          "The rates of postage and the conditions of transmission prescribed for non-official articles — including the rules for registration, insurance and value-payable posting — apply equally to official postal articles of the same classes. An official letter pays what a private letter pays and follows the same path.",
          "One tailored mercy exists. The bar in clause 145 that a parcel shall not contain more than one written communication does not apply to an official parcel of office files, provided no single file contains more than one communication of a personal nature that was not in it when the file was received in the dispatching office. And a Note lets files containing notes, orders, draft letters and fair copies exchanged between a Government officer and his office travel as letters, packets or parcels at the sender's option.",
        ],
        points: [
          "Rate parity — same postage, same registration, insurance and VP rules",
          "Files exception — the one-communication bar is lifted for parcels of office files",
          "The exception dies where a personal communication is added to a file after receipt",
          "Files may travel as letter, packet or parcel — the sender chooses",
        ],
        source: "PO Guide Part I, Section III — Clause 198(a), Exception and Note",
        origin: "book",
      },
      {
        kind: "quote",
        label: "Clause 198(b)-(c) — the validity triangle",
        text: "Every official postal article, prepaid or not, must bear the superscription 'On India Government Service' when posted by Government officials authorized to use service postage stamps, or 'On Service' when posted by all others so authorized, supported by the signature and official designation of the sending officer entered at the lower left corner. Service stamps affixed to an article which does not bear the prescribed superscription, supported by the signature and official designation, will not be recognized in payment of postage. Service postcards (stamp embossed with 'Service') need no superscription.",
        decode: "Three-part ticket to official postage: superscription, signature, full designation — say, sign, designate. Miss any one and even genuine service stamps are treated as no postage at all. The signature and designation go at the lower left corner, and they may be those of the sending officer or of the Head Clerk, Superintendent or other responsible officer to whom dispatch is assigned. Service postcards carry their embossed authority on the stamp itself.",
        source: "PO Guide Part I, Section III, Clause 198(b)-(c)",
      },
      {
        kind: "concept",
        title: "The three Explanations — where the ritual is softened",
        lead: "Clause 198(b) prints three mercies alongside its certification rule",
        body: [
          "Explanation 1: the postage stamp embossed on service postcards already bears the inscription 'Service', so the superscription is not required on such postcards. Explanation 2: postmasters may recognise abbreviated designations provided they are generally known — but no official can claim the recognition, the rule being that the designation shall be entered in full.",
          "Explanation 3: postmasters may recognise facsimile impressions of signatures made by means of stamps, never such impressions when graphic or otherwise produced. Officers using such stamps must arrange for their proper custody and use, and a postmaster who suspects misuse may decline the impression and require strict adherence to the rules. Printed names are not recognised in lieu of signatures except on official gazettes in open covers, posted in large numbers by the office of publication.",
        ],
        points: [
          "Embossed service postcards — no superscription needed",
          "Abbreviated designations — recognised if generally known, never claimable",
          "Facsimile stamps — recognised; graphic productions never; strict custody",
          "Printed names — only for official gazettes posted in bulk by the publication office",
        ],
        source: "PO Guide Part I, Section III — Clause 198(b), Explanations 1-3",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch31-official-article-journey" },
      {
        kind: "concept",
        title: "Delivery runs by designation, not by name",
        lead: "Clause 198(d) — the addressee's official designation is the key",
        body: [
          "The delivery and re-direction of articles superscribed 'On India Government Service' or 'On Service' are governed by the official designation, when given, of the addressee. The office, not the person, is the address.",
          "This is why official mail survives transfers and retirements better than private mail: a letter addressed to a designation finds whoever holds the office, while a letter addressed to a name must chase the man.",
        ],
        source: "PO Guide Part I, Section III — Clause 198(d)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Unpaid and short-paid official articles",
        lead: "Clause 199 — single rates always, and parcels always prepaid",
        body: [
          "On delivery of an unpaid postcard, letter card, letter or packet, the prepaid rate is charged; on an insufficiently paid one, only the deficiency. Doubling never applies to official mail — an unpaid official letter costs exactly what a stamped one would have cost.",
          "Where it is not advisable to entrust postage stamps to a subordinate official who has to correspond with or send returns to a superior, the superior may allow him to post official articles, other than parcels, without prepaying — the charge then falls on the receiving office. The printed Note draws the one line: the prepayment of postage on parcels is compulsory.",
        ],
        points: [
          "Unpaid official article — charged the prepaid rate on delivery",
          "Short-paid official article — charged the deficiency only",
          "A superior may sanction unpaid posting by a subordinate — parcels excepted",
          "Parcel postage — always prepaid, without exception",
        ],
        source: "PO Guide Part I, Section III — Clause 199",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the unsigned service stamp",
        text: "A tahsildar's clerk affixes service stamps on twenty covers but omits the designation under the signature. At the counter the articles are held: clause 198(c) says service stamps on an article lacking the prescribed superscription, signature and designation are not recognised as payment of postage. The clerk re-submits each cover with 'On India Government Service' at the top and the sending officer's signature and full official designation at the lower left — and the articles now pass free as official postal articles. Lesson: service stamps have no life of their own; the trio activates them.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The examiner's three picks from clauses 198-199",
        text: "One: service stamps without the trio are not recognised in payment of postage — the article is treated as unpaid, not rejected. Two: the files exception — an official parcel of office files may contain more than one written communication, provided no single file carries a personal communication added after receipt. Three: the charging ladder — unpaid official articles pay the prepaid rate, short-paid ones only the deficiency, and never double.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the service-stamp register (clauses 200-202)
  // ==========================================================================
  {
    heading: "Officials entitled to use service stamps",
    source: "Syllabus topic · PO Guide Part I, Section III, Clauses 200-202",
    blocks: [
      {
        kind: "para",
        text: "Clause 200 is the gate to the service-stamp world: it opens with all serving Government officials, then adds a notified alphabet of universities, boards, committees, corporations and councils — and one gem, the postal ballot. Clause 201 shuts one door (local funds), and clause 202 tells the counter what to do when the wrong stamp is used by mistake.",
      },
      {
        kind: "quote",
        label: "Clause 200 — who may use service stamps",
        text: "All Government officials except those who are on leave, or have retired from the Service, are entitled to use service postage stamps on official postal articles relating to the Government service, official duties or official business. Beyond these, the Guide names a notified register — Vice-Chancellors and Registrars of listed universities, boards and committees, the Damodar Valley Corporation, councils, the University Grants Commission, Provident Fund Commissioners, the IITs, the National Book Trust, the Oil and Natural Gas Commission, Haj Committees, Film Censors' Boards — and persons entitled to vote by postal ballot under the Representation of the People Act, 1951, every such postal ballot being deemed an official postal article.",
        decode: "Two bars and one gem. The bars: officials on leave or retired lose the privilege, and the stamps may be used only for articles relating to the body's official business. The gem: item (ee) — the postal ballot of a voter entitled under the Representation of the People Act, 1951 is deemed an official postal article, so the citizen's vote travels with official mail's privileges.",
        source: "PO Guide Part I, Section III, Clause 200",
      },
      { kind: "diagram", diagramId: "ch31-service-stamp-users" },
      {
        kind: "concept",
        title: "Serving officials — and the two bars",
        lead: "Item (a) of the register: the core class and its disqualifications",
        body: [
          "All Government officials are entitled to use service postage stamps on official postal articles, provided the articles relate to their official business. The privilege exists only while the official serves.",
          "Two bars are printed with the rule: an official on leave cannot use service stamps, and retirement ends the entitlement for good. The examiner quotes the pair as a statement question — 'except those who are on leave, or have retired from the Service'.",
        ],
        points: [
          "Core class — all serving Government officials, on official business",
          "Bar one — leave suspends the privilege",
          "Bar two — retirement ends it",
        ],
        source: "PO Guide Part I, Section III — Clause 200(a)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The notified register — universities to the UGC",
        lead: "Items (b) to (ddd): an alphabet of authorised bodies",
        body: [
          "Beyond serving officials, the Guide's register runs from item (b) to item (ddd): the Vice-Chancellors and Registrars of the listed universities (Agra to Sardar Vallabhbhai Vidyapeeth), the University Grants Commission, the Indian Institutes of Technology at Kharagpur, Madras and Bombay, the Damodar Valley Corporation, the Oil and Natural Gas Commission, the National Book Trust, the Haj Committees of Calcutta and Bombay, the Film Censors' Boards, the Medical Council of India, the Council of Scientific and Industrial Research, the Coffee, Rubber and Silk Boards, the State Electricity Boards and the Provident Fund Commissioners among them.",
          "Learn the shape of the register, not every item: universities and educational bodies, statutory councils and boards, public-sector corporations and welfare committees — each named by office, each entitled only for articles relating to that body's business.",
        ],
        source: "PO Guide Part I, Section III — Clause 200(b)-(ddd)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The postal ballot — item (ee)",
        lead: "The citizen's vote that travels as official mail",
        body: [
          "Persons entitled by rules made under Section 60 of the Representation of the People Act, 1951 — or public servants entitled under clause (d) of sub-section (2) of Section 169 of that Act — to give their votes by postal ballot may use service postage stamps, provided the articles posted relate solely to the giving of such vote.",
          "The printed Explanation completes the gem: every such postal ballot shall be deemed to be an official postal article for the purposes of this rule. At election time the ballot of a service voter franked with a service stamp is State mail in law.",
        ],
        points: [
          "Entitlement — rules under the Representation of the People Act, 1951",
          "Condition — the article must relate solely to giving the vote",
          "Effect — every postal ballot is deemed an official postal article",
        ],
        source: "PO Guide Part I, Section III — Clause 200(ee) and Explanation",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The local fund bar",
        lead: "Clause 201 — local fund work is not India Government service",
        body: [
          "Correspondence sent by an officer of a local authority, or by an officer of the Government acting in a capacity connected with a local authority — such as the President or Secretary of a Local Fund Committee — is not deemed official correspondence and may not be superscribed 'On India Government Service'.",
          "But nothing in the clause prevents a Government officer acting as such from using the superscription, even when the letter relates to the affairs of a local authority. The book's own illustration: the Commissioner of a Division writing in that capacity to the Secretary of a Local Fund Committee concerning its affairs may superscribe the letter 'On India Government Service'. The capacity, not the subject, decides.",
        ],
        points: [
          "Local authority officer — no Government superscription",
          "Government officer acting as such — superscription allowed even on local-fund subject",
          "The test is the capacity in which the officer writes",
        ],
        source: "PO Guide Part I, Section III — Clause 201 and Illustration",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Ordinary stamps used by mistake",
        lead: "Clause 202 — a reporting matter, never a rejection matter",
        body: [
          "Postage and other charges on an official article can be properly prepaid only by service stamps or by proper impressions of stamping machines. Where an ordinary postage stamp is used instead, the Post Office still recognises the article as an official postal article.",
          "The irregularity, however, is brought by the officer-in-charge of the posting office to the notice of the officer concerned — and, if it is of frequent occurrence, to the Head of the Circle. Official character survives the mistake; the error escalates only when repeated.",
        ],
        points: [
          "Proper prepayment — service stamps or stamping-machine impressions only",
          "Ordinary stamp by mistake — the article still ranks as official",
          "First fault — reported to the officer concerned",
          "Repeated fault — reported to the Head of the Circle",
        ],
        source: "PO Guide Part I, Section III — Clause 202",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The register's confusable pairs",
        text: "Leave versus retirement — both bar the service stamp, one temporarily, one for good. Local fund officer versus Government officer — the first may never write the superscription, the second may even on local-fund subject matter, because capacity decides. Wrong stamps — the article stays official and the error is merely reported; rejection never enters the rule.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the Service Unpaid flows and postage due (clauses 203-204)
  // ==========================================================================
  {
    heading: "Service Unpaid — Government officers and private persons",
    source: "Syllabus topic · PO Guide Part I, Section III, Clauses 203-204",
    blocks: [
      {
        kind: "para",
        text: "Clause 203 governs correspondence that crosses the Government-private line in both directions, and lets two narrow classes travel under the superscription 'Service Unpaid' — the postage recovered on delivery at single rates. Clause 204 polices the money such articles generate. Learn the three superscriptions side by side before the flows.",
      },
      {
        kind: "table",
        title: "The three superscriptions",
        columns: ["Superscription", "Who uses it", "Effect"],
        rows: [
          [
            "'On India Government Service'",
            "Government officials authorized to use service postage stamps",
            "Marks the article as an official postal article of the Government",
          ],
          [
            "'On Service'",
            "All other authorized users — notified bodies and postal-ballot voters",
            "Marks the article as official for that body",
          ],
          [
            "'Service Unpaid'",
            "Permitted cases — superior-sanctioned subordinate mail, judicial certified copies and purchased books outward, statutory citizen communications inward",
            "Postage recovered on delivery: the prepaid rate for unpaid articles, the deficiency only for short-paid — never double",
          ],
        ],
        source: "PO Guide Part I, Section III, Clauses 198-203",
        note: "Every superscription must be supported by the sender's full signature and official designation at the lower left corner; service postcards with the embossed 'Service' stamp need no superscription.",
      },
      {
        kind: "concept",
        title: "Outward — judicial copies and purchased books",
        lead: "Clause 203(1) — the two exceptions that may travel Service Unpaid",
        body: [
          "Letters, postcards and packets posted by Government officers in their official capacity and addressed to private individuals or associations are official postal articles, prepaid in the usual way — even when they relate to the private interests of the persons addressed. A tax refund letter is still Government mail.",
          "Two exceptions go the other way: the practice of Law Courts in dispatching certified copies and returning documents filed in judicial cases, and the dispatch of books or publications purchased from Government. Such documents may be posted in covers superscribed 'Service Unpaid', charged on delivery with postage at the rate they would have borne had it been prepaid — each cover endorsed with the sender's full signature and official designation, after the specimen printed on the margin of the clause.",
        ],
        points: [
          "Official letters to citizens — prepaid official articles, even on private interests",
          "Exception one — judicial certified copies and returned documents",
          "Exception two — books and publications purchased from Government",
          "Service Unpaid outward — charged the prepaid rate on delivery, fully signed and designated",
        ],
        source: "PO Guide Part I, Section III — Clause 203(1)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Inward — the citizen's statutory communications",
        lead: "Clause 203(2) — legally required letters to officers, at single rates",
        body: [
          "Letters, letter cards, postcards and packets sent by private persons to Government officers, containing communications the sender is required by a law or rule to make, may be superscribed 'Service Unpaid'. If not refused and returned unopened by the addressee, they are charged on delivery at the rates to which they would have been liable had the postage been prepaid — and not at double rates as in the case of ordinary articles.",
          "Two conditions guard the concession: the article must be addressed to the officer's full official designation, and it must be endorsed under the full signature of the sender, after the specimen form printed on the margin. The clause's printed Note repeats the line drawn in clause 199 — the prepayment of postage on parcels is compulsory.",
        ],
        points: [
          "Scope — communications required by a law or rule",
          "Charge — single prepaid rates on delivery, never double",
          "Condition one — addressed to the officer's full official designation",
          "Condition two — endorsed under the sender's full signature",
        ],
        source: "PO Guide Part I, Section III — Clause 203(2) and Note",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Postage-due discipline",
        lead: "Clause 204 — initials, words and the bar on service stamps",
        body: [
          "The amount of postage marked as due on articles delivered under 'Service Unpaid', 'On India Government Service' or 'On Service' is initialed by the Postmaster or another officer authorised by the Head of the Circle for the office of delivery. Whenever an alteration is necessary in the amount entered in figures, the amount due is written in words and attested by the full signature of that officer — a postage-due figure carries its own audit trail.",
          "Officers of the Government are bound to receive and to pay any postage due on articles addressed to them under these superscriptions and bearing the sender's full signature; refusal is not an option the rule allows. And the closing sentence is a repeated exam pick: service stamps will not be accepted in payment of postage due on such articles — the due is paid, not stamped.",
        ],
        points: [
          "Due amount — initialed by the Postmaster or authorised officer",
          "Alteration — written in words, attested under full signature",
          "Addressee officers — bound to receive and pay",
          "Service stamps — never accepted for postage due",
        ],
        source: "PO Guide Part I, Section III — Clause 204",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "How 'Service Unpaid' is actually asked",
        text: "The rate question: a properly superscribed statutory letter from a citizen is charged on delivery at the rate it would have borne if prepaid — not at double rates. The payment question: postage due on a 'Service Unpaid' article cannot be paid by service stamps — the receiving officer pays in cash. The door question: only judicial certified copies, returned judicial documents and purchased Government publications qualify outward; only legally required communications qualify inward.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — the camp post (clauses 205-207)
  // ==========================================================================
  {
    heading: "Camp articles, special bags and tour programmes",
    source: "Syllabus topic · PO Guide Part I, Section III, Clauses 205-207",
    blocks: [
      {
        kind: "para",
        text: "A President or a Governor on tour cannot have a post town. Clause 205 therefore promises the touring high officers delivery of prepaid, uninsured letter mail addressed simply 'Camp' — bagged specially while they are away from headquarters and delivered every day of the year. Clause 206 supplies the machinery (the tour programme) and clause 207 denies the privilege to the touring party itself.",
      },
      {
        kind: "quote",
        label: "Clause 205 — camp articles and special bags",
        text: "The Post Office will deliver to the President, Vice-President, Ministers of the Central Government and certain high officers, whenever they may be, fully prepaid uninsured inland camp articles of the letter mail addressed 'Camp' without the addition of the name of any post-town. So long as the officer is away from headquarters these are enclosed in a special mail bag; a registered list in every special bag details the registered articles enclosed, and the recipient tallies them, signs the list and returns it with the empty bag. Special bags are delivered on all days including Sundays and Holidays. Parcels, money orders, insured and value-payable articles and articles bearing charges due cannot be delivered in special bags and must be addressed to a post town.",
        decode: "Camp eligibility is 'P-U-L-C': Prepaid, Uninsured, Letter mail, addressed 'Camp'. The special bag works every day of the year, the registered list inside is both the tally and the receipt, and the heavy articles — parcels, money orders, insured, value-payable, charge-due — stay out and must find a post town.",
        source: "PO Guide Part I, Section III, Clause 205",
      },
      { kind: "stats" },
      {
        kind: "concept",
        title: "Inside the special bag",
        lead: "Clause 205(1)-(3) — the tally, the exclusions and the no-redirection rule",
        body: [
          "Only articles addressed to 'Camp' of the officer go into his special bag, and the Post Office cannot undertake to discriminate between official and private articles, or between articles addressed by name and by designation. Everything addressed to the camp goes in; articles addressed to a post town can be sent only to that town; and no article, whether addressed 'Camp' or to a post town, can be redirected in transit. An article addressed neither to a post town nor 'Camp' goes to the officer's headquarters station.",
          "A registered list is placed in every special bag detailing the registered articles enclosed. The recipient tallies the registered articles against the list, signs it in token of receipt and returns it with the empty bag to the postal official delivering the mail. The bag itself is delivered on all days including Sundays and holidays.",
        ],
        points: [
          "No discrimination — official or private, name or designation, all camp mail goes in",
          "Registered list — tallied, signed, returned with the empty bag",
          "Town-addressed mail — goes to that town only",
          "No redirection in transit — for camp or town articles alike",
          "Parcels, money orders, insured, value-payable and charge-due articles — outside the bag",
        ],
        source: "PO Guide Part I, Section III — Clause 205(1)-(3)",
        origin: "book",
      },
      {
        kind: "table",
        title: "What may and may not travel in a special bag",
        columns: ["Article", "In the camp bag?", "Rule"],
        rows: [
          [
            "Fully prepaid uninsured inland letter-mail articles addressed 'Camp'",
            "Yes",
            "Delivered wherever the officer is, on all days",
          ],
          [
            "Registered camp articles of the letter mail",
            "Yes",
            "Detailed on the registered list inside, tallied and signed back with the empty bag",
          ],
          [
            "Parcels, money orders, insured and value-payable articles",
            "No",
            "Must be addressed to a post town; if addressed 'Camp' or without a town, liable to be sent to the headquarters station",
          ],
          [
            "Articles bearing charges due",
            "No",
            "Cannot be delivered in special bags",
          ],
          [
            "Articles addressed to a post town",
            "No — they go to that town",
            "No article, camp-addressed or town-addressed, may be redirected in transit",
          ],
        ],
        source: "PO Guide Part I, Section III — Clause 205",
        note: "The Post Office cannot discriminate between official and private articles, or between name-addressed and designation-addressed articles — everything addressed to the camp goes into the bag.",
      },
      {
        kind: "concept",
        title: "The camp bag of office files",
        lead: "Clause 205(4) — the sender's own bag, booked three ways",
        body: [
          "Office files and other official papers may be transmitted to or from the camp of a high officer, enclosed in a bag provided by the sender and booked as a 'camp bag' — at parcel, air parcel or letter mail rate. Booked as parcel, it travels by surface, loose with the other mail bags and never enclosed in another bag, charged with the postage payable on a parcel weighing 10 kg plus the registration fee and an incidental charge of Rs 16, irrespective of the bag's actual weight, subject to a maximum of 10 kg. Booked as air parcel, it is charged the air parcel rate for its weight plus the registration fee and an incidental charge of Rs 6 for the special collection and delivery arrangements. Booked as letter mail, nothing beyond the registration fee is charged.",
          "All charges, including the incidentals, must be prepaid in service stamps, and the camp bag is booked and delivered on all days including Sundays and holidays. It carries two labels: an address label bearing the addressee's name and full address, and a tag label reading 'To be forwarded loose as Regd. parcel / air parcel / letter mail', with the post-town of destination filled in by the Post Office, the date-stamp of the office of posting, and the service postage stamps affixed on the right hand upper corner of the tag.",
        ],
        points: [
          "Parcel booking — surface, 10-kg parcel rate plus registration plus Rs 16 incidental",
          "Air parcel booking — air rate by weight plus registration plus Rs 6 incidental",
          "Letter mail booking — registration fee only",
          "All charges prepaid in service stamps; booked and delivered on all days",
          "Two labels — the address label and the striking-off tag label",
        ],
        source: "PO Guide Part I, Section III — Clause 205(4)",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch31-camp-bag-charges" },
      {
        kind: "concept",
        title: "The tour programme",
        lead: "Clause 206 — no programme, no camp post",
        body: [
          "The Post Office can only promise delivery 'wherever he may happen to be' if it knows where he will be. Each entitled officer must therefore furnish timely and exact information as a tour programme: the dates, with times, of starting from and arriving at each place, the route to be followed, the halts, and how each journey will be performed — regular or special train, steamer or boat, carriage and so on. The programme also states whether routing of camp articles through post and closing of special bags is desired, and whether conveyance of camp bags between the secretariat and the officer in camp is required.",
          "The programme goes to the right authority: the DG P&T, New Delhi, for the President and his Council of Ministers and for the Vice-President; the Postmaster General of the circle for each Governor — 'Andhra Pradesh Governor's Camp' to the PMG, Hyderabad, and so on for every State; and all Heads of Circle for the Director General of Posts, whose camp address is simply 'D.G.'s Camp'. It should reach the postal authority well before the tour begins, with instructions to correspondents carrying a specimen address, and any alteration en route is reported at the earliest to the original authority and directly to the Superintendents, Railway Mail Service, at the listed junction stations.",
        ],
        points: [
          "Contents — dates with times, route, halts, mode of travel, special services wanted",
          "President and Vice-President — tour programme to the DG P&T, New Delhi",
          "Each Governor — to the PMG of the circle",
          "DG Posts — to all Heads of Circle",
          "Alterations — to the original authority and the listed RMS junction stations",
        ],
        source: "PO Guide Part I, Section III — Clause 206",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The tour party",
        lead: "Clause 207 — the privilege stops at the officer himself",
        body: [
          "The tour programme may carry, at the officer's option, a list of the persons comprising his tour party. The Post Office does not recognise any right of those persons to the privileges extended to the high officer, nor does it make special arrangements for their correspondence.",
          "Letters sent 'care of' the high officer are dealt with exactly as the officer's own camp mail, and it is immaterial to the Post Office whether the addressee of a camp-directed article is actually with the officer — the article is disposed of according to the address it bears. The party list has one use only: in the absence of other orders it stands as instructions for redirecting the listed persons' correspondence received at the officer's headquarters.",
        ],
        points: [
          "Party members — no special-bag privilege, no special arrangements",
          "'Care of' mail — treated as the officer's own camp correspondence",
          "Party list — serves only as a redirection instruction at headquarters",
        ],
        source: "PO Guide Part I, Section III — Clause 207",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the Governor's Sunday bag",
        text: "The Governor of Maharashtra is on tour, halting at a district headquarters on a Sunday. Letters addressed 'Maharashtra Governor's Camp' — official and private, registered and unregistered — have collected in his special mail bag, and the bag is delivered that Sunday itself, because special bags work on all days including Sundays and holidays. The ADC tallies the registered articles against the registered list inside, signs it in token of receipt and returns it with the empty bag. A parcel addressed 'Camp' is absent — it had to be addressed to a post town, and was liable to be sent to the headquarters station instead.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The camp post as the examiner writes it",
        text: "The eligibility quartet: prepaid, uninsured, inland, letter mail — addressed 'Camp' with no post town. The money: '16 surface, 6 air, nothing extra by letter mail' — Rs 16 incidental on a parcel-booked camp bag charged at the 10-kg parcel rate, Rs 6 on the air parcel booking, registration fee only by letter mail. And the rearrangement favourite: tour programmes go to the DG P&T for the President and Vice-President, to the circle PMG for each Governor, and to all Heads of Circle for the DG Posts — swap any pair and the option is wrong.",
      },
    ],
  },
];
