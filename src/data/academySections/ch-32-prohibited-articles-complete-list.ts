/**
 * DAK 360 — Chapter 32 — Prohibited Articles: The Complete List
 * ─────────────────────────────────────────────────────────────────────────────
 * PO Guide Part I, Section IV, Clauses 209-214.
 *
 * Authoring rules obeyed here (see ./PLAYBOOK.md):
 *   1. Ordered by the Guide's own clause order — general prohibitions
 *      (209), local prohibitions (210), the treatment tier (211-212),
 *      then the cover rules (213-214).
 *   2. Manual Vault extracts woven as quote blocks; fact tables as table
 *      blocks; case studies as insight callouts; exam traps as exam
 *      callouts and card points — nothing of value left homeless.
 *   3. Every sub-heading is a concept card with its own explained body.
 *
 * Facts policy: every figure below is printed in PO Guide Part I,
 * Section IV, or carried verbatim in the chapter's study pack and
 * enrichment. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Section IV of the Post Office Guide is the Post Office's 'no' list, built in three tiers. Clause 209 bans ten categories of article everywhere in the inland post; clause 210 bans certain articles only on certain routes, with licensed channels for Government and for chemists; and clauses 211 to 214 prescribe what happens when a prohibited, injurious, dutiable or offending article is caught — detention and upward reference, return or onward opening before the addressee, disposal through the Returned Letter Office, or a bounce-back to the sender.",
  why: "A postal bag is a sealed, shared, moving container: one leaking acid bottle can destroy a thousand letters, one explosive can kill a train-load of people, and one packet of pest-carrying plants can damage a state's agriculture. The graded treatment matters equally — outright prohibition for what is always dangerous, conditional prohibition for what is dangerous only in the wrong hands or the wrong place, and a special procedure for suspected articles that protects both the mail and the citizen from arbitrary opening.",
  example: "At a Mumbai sorting office the examiner feels a suspicious grinding in a parcel from a watch-parts dealer — loose razor blades wrapped in newspaper, a catch under the general prohibited list, so the postmaster applies the injurious-articles rule with detention and an immediate reference upward. In the same mail a letter fastened with a pin is caught at posting itself and goes straight back to the sender, whereas had it surfaced later it would have travelled back through the Returned Letter Office instead. A third article, suspected of undeclared dutiable electronics, moves on marked 'Doubtful' for opening before the addressee.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the universal filter (clause 209)
  // ==========================================================================
  {
    heading: "General prohibitions — the ten heads",
    source: "Syllabus topic · PO Guide Part I, Section IV, Clause 209",
    blocks: [
      {
        kind: "para",
        text: "Clause 209 is the universal filter: ten numbered heads that apply to every inland article, everywhere, supported by two technical Notes on what counts as inflammable and what counts as an explosive, and an Explanation about pins. Memorise the ten in printed order — the examiner does.",
      },
      {
        kind: "quote",
        label: "Clause 209 — General Prohibitions (the ten heads)",
        text: "The transmission by the inland post of the following is prohibited: (1) anything sent in contravention of any enactment in force; (2) any indecent or obscene printing, painting, photograph, lithograph, engraving, book or card, or other indecent or obscene article; (3) any article having on it or its cover words, marks or designs of an indecent, obscene, seditious, scurrilous, threatening or grossly offensive nature; (4) any explosive, inflammable, dangerous, filthy, noxious or deleterious substance; (5) any sharp instrument not properly protected; (6) any living creatures or other thing noxious or likely to injure postal articles in transmission or postal officers; (7) any ticket, proposal or advertisement relating to a lottery; (8) newspapers that have not complied with the Press and Registration of Books Act 1867; (9) gold coin or bullion of a value exceeding Rs 10,000; (10) letter-mail articles of which the address side has been marked off into several divisions intended to receive successive addresses.",
        decode: "The big ten, in the book's own order. Learn them as a chain — Against-law, Obscene article, Obscene cover, Dangerous, Sharp, Alive, Lottery, Newspaper, Gold, Rotating address. Three numeric anchors ride with them: the flash point of 200 degrees Fahrenheit, the spirits line of 90 degrees Fahrenheit, and the gold ceiling of Rs 10,000.",
        source: "PO Guide Part I, Section IV — Clause 209",
      },
      {
        kind: "concept",
        title: "The first three heads — the law and decency",
        lead: "The catch-all and the two obscenity heads",
        body: [
          "Head (1) is the catch-all that enforces every other law: anything sent in contravention of any enactment for the time being in force is postal contraband, whatever its physical nature. The Post Office becomes the first checkpoint where enforcement agencies cannot inspect every article.",
          "Heads (2) and (3) split obscenity by location. Head (2) bans the indecent article itself — printing, painting, photograph, lithograph, engraving, book or card. Head (3) bans the cover that carries indecent, obscene, seditious, scurrilous, threatening or grossly offensive words, marks or designs — an otherwise innocent letter with an offensive cover dies under head (3), not head (2).",
        ],
        points: [
          "Head 1 — the catch-all: anything contrary to any enactment",
          "Head 2 — the indecent or obscene article itself",
          "Head 3 — indecent, seditious, scurrilous, threatening or grossly offensive matter on the article or its cover",
        ],
        source: "PO Guide Part I, Section IV — Clause 209(1)-(3)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The chemistry of 'dangerous'",
        lead: "Head (4) with its two Notes — the favourite technical pick",
        body: [
          "Head (4) bans any explosive, inflammable, dangerous, filthy, noxious or deleterious substance (but see clauses 152 and 153 for what may lawfully travel under conditions). Note 1 supplies the chemistry: a liquid is considered inflammable if its flash point is below 200 degrees Fahrenheit when tested in the manner laid down in Schedule III of the Petroleum Rules, 1937. Spirits having a flash point of 90 degrees Fahrenheit or below, or a strength greater than approximately 60 degrees under proof (24 per cent alcohol by volume), and turpentine and its products and varnishes of all kinds, including lithographic varnish, are all included in the term inflammable.",
          "Note 2 supplies the explosives: the term includes the articles defined in the Indian Explosives Act, 1884 and the Indian Explosive Substances Act, 1908, and the notifications issued under them — and, the classic one-marker, matches are also included in the term 'explosives' for the purpose of this clause.",
        ],
        points: [
          "Inflammable liquid — flash point below 200 degrees Fahrenheit (Schedule III, Petroleum Rules 1937)",
          "Spirits — flash point 90 degrees Fahrenheit or below, or above about 60 under proof (24 per cent alcohol by volume)",
          "Turpentine, its products and all varnishes — inflammable by name",
          "Explosives — as defined in the Explosives Act 1884 and the Explosive Substances Act 1908",
          "Matches — explosives for the purpose of this clause",
        ],
        source: "PO Guide Part I, Section IV — Clause 209(4), Notes 1 and 2",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Sharp instruments and the pin rule",
        lead: "Head (5) with its printed Explanation",
        body: [
          "Any sharp instrument not properly protected is prohibited — the razor blades in the watch-parts parcel, the unpadded shears, the open scalpel. Protection, not absence, is what the head demands.",
          "The printed Explanation adds the humble offender: pins may not be used to fasten together the two halves of a reply postcard, or to fasten the cover to packets of other postal articles, as they are liable to injure other small matter. The pin rule has its own procedure in clause 211 — a two-track return depending on where the fault is detected.",
        ],
        points: [
          "Sharp instruments — prohibited unless properly protected",
          "Pins — never for fastening reply-postcard halves or covers to packets",
          "Reason — pins are liable to injure other small matter in the bag",
        ],
        source: "PO Guide Part I, Section IV — Clause 209(5) and Explanation",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The last four heads — lottery, newspaper, gold, rotating address",
        lead: "Heads (7) to (10), each with its own anchor",
        body: [
          "Head (7) bans every ticket, proposal or advertisement relating to a lottery, and any other matter descriptive of a lottery calculated to act as an inducement to participate. The printed Note carves the one escape: the prohibition will not apply to a lottery organized or authorized by Government, provided the outside of the article carries a declaration by the sender that the contents relate to a Government-authorized lottery, mentioning the particulars (number, date and so on) of the authorizing notification, together with the name and address of the sender. The exemption lives on the cover, not in the packet.",
          "Head (8) bans newspapers in respect of which the rules laid down in the Press and Registration of Books Act, 1867 have not been complied with. Head (9) bans gold coin or bullion, or both, of a value exceeding Rs 10,000 — the value for this purpose being the market value on the date and at the place of posting. Head (10) bans letter-mail articles of which the whole or part of the address side has been marked off into several divisions intended to receive successive addresses — the economy trick of making one cover serve many journeys.",
        ],
        points: [
          "Lottery — banned; Government lotteries excepted with the outside declaration and sender's name and address",
          "Newspapers — must comply with the Press and Registration of Books Act, 1867",
          "Gold coin or bullion — banned above Rs 10,000, market value at the date and place of posting",
          "Divided address side — the rotating-address cover is banned",
        ],
        source: "PO Guide Part I, Section IV — Clause 209(7)-(10)",
        origin: "book",
      },
      {
        kind: "table",
        title: "The ten general prohibitions at a glance",
        columns: ["No.", "Prohibited head", "Anchor detail"],
        rows: [
          ["1", "Anything sent in contravention of any enactment", "The catch-all enforcing all law"],
          ["2", "Indecent or obscene articles", "Prints, paintings, photographs, books, cards"],
          ["3", "Offensive matter on the article or its cover", "Indecent, obscene, seditious, scurrilous, threatening or grossly offensive words, marks, designs"],
          ["4", "Explosive, inflammable, dangerous, filthy, noxious or deleterious substances", "Flash point below 200 degrees F; matches count as explosives"],
          ["5", "Sharp instruments not properly protected", "Pins may not fasten covers or reply postcards"],
          ["6", "Noxious living creatures and things likely to injure mail or staff", "Insects, vermin and the like"],
          ["7", "Lottery tickets, proposals or advertisements", "Government lotteries excepted with an outside declaration"],
          ["8", "Newspapers not complying with the Press and Registration of Books Act 1867", "Unregistered newspapers"],
          ["9", "Gold coin or bullion exceeding Rs 10,000 in value", "Market value on the date and at the place of posting"],
          ["10", "Letter mail with the address side divided for successive addresses", "The rotating-address trick"],
        ],
        source: "PO Guide Part I, Section IV — Clause 209",
        note: "The list is memorised in printed order: Against-law, Obscene article, Obscene cover, Dangerous, Sharp, Alive, Lottery, Newspaper, Gold, Rotating address. Head (6) and the drug-adjacent heads carry cross-references to the exceptions in clauses 133 and 147 to 151, and 152 to 153.",
      },
      { kind: "stats" },
      {
        kind: "callout",
        tone: "exam",
        title: "The three technical traps of clause 209",
        text: "The flash-point test is 200 degrees Fahrenheit under Schedule III of the Petroleum Rules 1937 — not 100, and not Celsius. Matches are classed with explosives for postal prohibition, not treated as ordinary harmless goods. And the gold prohibition is triggered by VALUE exceeding Rs 10,000 — market value at the date and place of posting — never by weight.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the territorial filter (clause 210)
  // ==========================================================================
  {
    heading: "Local prohibitions",
    source: "Syllabus topic · PO Guide Part I, Section IV, Clause 210",
    blocks: [
      {
        kind: "para",
        text: "Clause 210 is the territorial filter: the same article can be lawful on one route and prohibited on another. Study it locality by locality — the all-India drug head with its two licensed channels, the two Andaman heads, the Punjab-and-Delhi head, the Kutch permit system, and three plant-pest quarantines each backed by a Government notification.",
      },
      { kind: "diagram", diagramId: "ch32-general-vs-local" },
      {
        kind: "concept",
        title: "Dangerous drugs between two places in India",
        lead: "The all-India head and its two licensed channels",
        body: [
          "Between two places in India, the transmission by post of opium and morphia and their preparations, coca leaves, Indian hemp (including charas, bhang and ganja) and its extracts and tinctures, and cocaine and its allied drugs and preparations is prohibited — subject to two exemptions: transactions of account of the Government, and the dispatch of recognized medical preparations exempted under the Dangerous Drugs Act, 1930.",
          "Two licensed channels move within the ban. Government consignments can be transmitted only by the parcel post, each parcel accompanied by a declaration stating the names or designations of the consignee and consignor, the contents in detail, and the indent number and date covering the transaction. A chemist licensed to possess and sell the drugs may send them by post only if the parcels travel by the parcel post AND are insured, the dispatch is not prohibited by the Government of the dispatching State and carries a permit issued by the proper authority of the destination State, and each parcel is accompanied by a declaration stating the names of consignee and consignor, the contents in detail, the permit number and date, and the consignee's licence number or a declaration that he is exempt from holding one.",
        ],
        points: [
          "Banned substances — opium, morphia, coca leaves, Indian hemp (charas, bhang, ganja), cocaine and allied drugs",
          "Exemptions — Government transactions and recognized medical preparations under the Dangerous Drugs Act 1930",
          "Government channel — parcel post, with a declaration bearing the indent number and date",
          "Chemist channel — insured parcel post, destination-State permit, and the full declaration set",
        ],
        source: "PO Guide Part I, Section IV — Clause 210(a)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Port Blair and Nancowry — the Andaman heads",
        lead: "Two bans that bite only at the islands",
        body: [
          "To or from Port Blair and Nancowry, the skins and feathers of all birds other than domestic birds are prohibited — with two exceptions: the feathers of ostriches, and skins and feathers exported bona fide as specimens illustrative of natural history. The printed Note closes the loophole: manufactured articles containing the skins or feathers of birds, such as fans and boas, also come within the prohibition.",
          "The second Andaman head bans, to or from the same places, all dangerous drugs and narcotics as defined in the Dangerous Drugs Act, 1930. Alongside these island bans sits the state head: coca leaves and hemp and preparations thereof are prohibited to or from — and within — Punjab and Delhi.",
        ],
        points: [
          "Bird skins and feathers — banned to or from Port Blair and Nancowry, except ostrich feathers and bona fide natural-history specimens",
          "Manufactured articles — fans and boas included in the ban",
          "Dangerous drugs and narcotics as defined in the 1930 Act — banned at the islands",
          "Coca leaves and hemp preparations — banned to, from and within Punjab and Delhi",
        ],
        source: "PO Guide Part I, Section IV — Clause 210(b) and (d)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The Kutch permit system",
        lead: "A forest resin, not a district — and nine notified drugs",
        body: [
          "Kutch, for the purposes of clause 210, is a mineral resin — a forest product of Jammu and Kashmir, not the district of that name. It may not be transmitted out of Jammu and Kashmir except under a special permit signed by the Conservator of Forests, Kashmir.",
          "A notified schedule of drugs has been brought under the Kutch Act, so their transmission by post falls under the same prohibition — nine drugs in all, from Artimisia Maritima (Morin) and Inula Racemosa (Poshkar) through Atropa Belladona, Aconitum Heterophyllum (Patis) and Hyoscyamus Niger (Bazar Bhang) to Podophyllum (Bankakri). Nine drugs, one permit: every one of them hangs on the Conservator's signature.",
        ],
        points: [
          "Kutch — a mineral resin of Jammu and Kashmir, not a district",
          "Export bar — except under a special permit of the Conservator of Forests, Kashmir",
          "Nine notified drugs ride the same permit, from Morin to Bankakri",
        ],
        source: "PO Guide Part I, Section IV — Clause 210(e) and (g)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Three plant quarantines",
        lead: "The Destructive Insects and Pests Act, 1914 heads",
        body: [
          "Three quarantine heads protect agriculture, each issued under the Destructive Insects and Pests Act, 1914 and backed by a quoted Government notification. First, articles likely to carry the destructive insect known as the San Jose scale may not move by letter or sample post from Punjab, Uttar Pradesh, Jammu and Kashmir, Tamil Nadu, West Bengal, Assam, Orissa and Himachal Pradesh to any other State.",
          "Second, articles likely to carry the insect Icerya Purchasi are barred by letter and sample post from Tamil Nadu, Kerala and Karnataka to any other State. Third, bananas may not move from Maharashtra, Kerala and Orissa to any other State, because of the danger of carrying the destructive disease known as Bunchy Top Mosaic.",
        ],
        points: [
          "San Jose scale — from Punjab, UP, Jammu and Kashmir, Tamil Nadu, West Bengal, Assam, Orissa, Himachal Pradesh",
          "Icerya Purchasi — from Tamil Nadu, Kerala and Karnataka",
          "Bananas — from Maharashtra, Kerala and Orissa (Bunchy Top Mosaic)",
          "Channel — letter and sample post barred; each head under the 1914 Act",
        ],
        source: "PO Guide Part I, Section IV — Clause 210(g)(ii)-(iv)",
        origin: "book",
      },
      {
        kind: "table",
        title: "Local prohibitions — where geography changes the law",
        columns: ["Article", "Geography", "Condition"],
        rows: [
          [
            "Opium, morphia, coca leaves, Indian hemp (charas, bhang, ganja), cocaine and allied drugs",
            "Between two places in India",
            "Government: parcel post with declaration (indent number and date). Licensed chemists: insured parcel post with destination-State permit and declarations",
          ],
          [
            "Bird skins and feathers (other than domestic birds), including manufactured fans and boas",
            "To or from Port Blair and Nancowry",
            "Ostrich feathers and bona fide natural-history specimens excepted",
          ],
          [
            "Dangerous drugs and narcotics as defined in the Dangerous Drugs Act 1930",
            "To or from Port Blair and Nancowry",
            "Local ban at those places",
          ],
          [
            "Coca leaves and hemp preparations",
            "To or from Punjab and Delhi",
            "Local prohibition, also within the two States",
          ],
          [
            "Kutch (the mineral resin)",
            "Out of Jammu and Kashmir",
            "Only under a special permit of the Conservator of Forests",
          ],
          [
            "San Jose scale carriers",
            "From Punjab, UP, Jammu and Kashmir, Tamil Nadu, West Bengal, Assam, Orissa, Himachal Pradesh",
            "Quarantine under the Destructive Insects and Pests Act 1914",
          ],
          [
            "Icerya Purchasi carriers",
            "From Tamil Nadu, Kerala, Karnataka",
            "Plant quarantine",
          ],
          [
            "Bananas",
            "From Maharashtra, Kerala, Orissa",
            "Bunchy Top Mosaic quarantine",
          ],
        ],
        source: "PO Guide Part I, Section IV — Clause 210",
        note: "The drug prohibitions operate subject to Government transactions and recognized exempted medical preparations under the Dangerous Drugs Act 1930.",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the chemist and the smuggler",
        text: "Two parcels of the same narcotic preparation are posted in the same week. The first, from a licensed chemist holding a destination-State permit, moves lawfully by insured parcel post — each parcel accompanied by the declaration of consignee and consignor, detailed contents, permit number and date, and the consignee's licence number. The second, from an unlicensed individual, is a prohibited article between two places in India under clause 210: it is detained, and the treatment of clause 212 follows. Lesson: the same substance is lawful or prohibited purely by paperwork.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "How the local list is asked",
        text: "The channel pair: 'Chemists insure, Governments declare' — the chemist route needs the State permit, the insured parcel and the declarations; the Government route needs the parcel post and the indent-bearing declaration. The geography pair: bird skins and feathers belong to Port Blair and Nancowry (ostrich excepted), coca and hemp to Punjab and Delhi. And the quarantine trio: San Jose scale from eight States, Icerya Purchasi from three, bananas from three because of Bunchy Top.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the treatment tier (clauses 211-212)
  // ==========================================================================
  {
    heading: "Treatment of injurious, prohibited and dutiable articles",
    source: "Syllabus topic · PO Guide Part I, Section IV, Clauses 211-212",
    blocks: [
      {
        kind: "para",
        text: "The prohibitions say what may not travel; clauses 211 and 212 say what the Post Office does when a banned or suspect article is found. The rules are graded — detention and upward reference for the dangerous, return for the confirmed, onward transmission under a mark for the doubtful, and a duty bar for the dutiable.",
      },
      {
        kind: "quote",
        label: "Clause 211 — Treatment of Injurious Article",
        text: "In any case in which a postmaster has good reason to suspect that the contents of any postal article are likely to injure the mails or harm the person of any one engaged in the postal service he is directed to detain the suspected article and to refer the case at once for the orders of the Head of the Circle. Articles fastened with pins will be returned at once to the senders, if the irregularity is detected at the office of posting. If detected subsequently, they will be returned through the Returned Letter Office, the pins being first removed.",
        decode: "The postmaster's power is detention plus reference — he never opens, never destroys and never adjudicates on his own authority; the Head of the Circle decides. The pin rule runs on a two-track return: immediate return to the sender if caught at the office of posting, return through the Returned Letter Office with the pins first removed if caught later.",
        source: "PO Guide Part I, Section IV — Clause 211",
      },
      {
        kind: "concept",
        title: "Injurious suspects — detain and refer",
        lead: "The postmaster catches and holds; the Head of the Circle decides",
        body: [
          "Whenever a postmaster has good reason to suspect that an article's contents are likely to injure the mails or harm the person of anyone engaged in the postal service, he detains the suspected article and refers the case at once for the orders of the Head of the Circle. The razor blades, the leaking bottle, the grinding parcel — all are held, never taxed, returned or destroyed at the counter.",
          "The rule deliberately separates the catch from the judgment. The examiner's job is detection and custody; the disposal belongs to the Head of the Circle, which protects both the mail and the sender from an officer acting alone.",
        ],
        points: [
          "Trigger — good reason to suspect injury to mails or harm to postal staff",
          "Action — detain the article and refer the case at once",
          "Authority — the Head of the Circle decides the disposal",
        ],
        source: "PO Guide Part I, Section IV — Clause 211",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The pin two-track return",
        lead: "One irregularity, two routes — decided by where it is detected",
        body: [
          "An article fastened with pins is caught at the office of posting: it is returned at once to the sender — the cheapest correction, because the article has not yet entered the stream.",
          "The same article is caught later, in transit or at delivery: it is returned through the Returned Letter Office, and the pins are first removed — the RLO handles the journey back, and the dangerous fastening never travels forward again.",
        ],
        points: [
          "Detected at the office of posting — returned at once to the sender",
          "Detected subsequently — returned through the RLO, pins first removed",
        ],
        source: "PO Guide Part I, Section IV — Clause 211",
        origin: "book",
      },
      {
        kind: "definition",
        term: "The 'Doubtful' mark",
        text: "The mark applied to an article only suspected — not found — to contain goods imported or transmitted in contravention of an enactment. Marked 'Doubtful', the article is forwarded to the office of destination, where it is opened in the presence of the addressee before delivery is completed.",
        source: "PO Guide Part I, Section IV — Clause 212(1)",
      },
      {
        kind: "concept",
        title: "Enactment contravention and the customs bar",
        lead: "Clause 212 — confirmed back, suspect onward, duty blocks",
        body: [
          "Except where otherwise provided, a postal article found to contain goods being imported or transmitted by post in contravention of any enactment in force is returned to the sender. An article only suspected of containing such goods is forwarded, marked 'Doubtful', to the office of destination, where it is opened in the presence of the addressee — enforcement gains its evidence while the addressee's interest is protected by the witness of the opening.",
          "Sub-clause (2) draws the customs line: an imported postal article containing coin, bullion, precious stones, jewellery, articles of gold or silver, or other articles liable to customs duty will not be transmitted by post unless and until the customs duty payable has been paid. The duty is a bar to transmission, not a charge on delivery.",
        ],
        points: [
          "Confirmed contravention — returned to the sender",
          "Suspected contravention — forwarded marked 'Doubtful', opened before the addressee",
          "Dutiable imports — not transmitted until the customs duty is paid",
        ],
        source: "PO Guide Part I, Section IV — Clause 212",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch32-caught-article-treatment" },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the parcel that ground",
        text: "At a sorting office the examiner hears a suspicious grinding from a watch-parts dealer's parcel. Opened in the prescribed manner, it reveals loose razor blades wrapped in newspaper — sharp instruments not properly protected, squarely prohibited by clause 209(5). The parcel is detained and the case is referred at once for the orders of the Head of the Circle under clause 211; the examiner does not return it, destroy it or tax it on his own authority. Lesson: injurious or prohibited contents are a detention-plus-reference matter — the examiner catches and holds, the Head of the Circle decides.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The two habitual swaps",
        text: "One: 'Doubtful' means the suspected article travels FORWARD to the destination office for opening in the addressee's presence — it is not returned; confirmed contraband is what returns to the sender. Remember it as 'Sure — sender; Shady — onward'. Two: the pin routes — caught at posting, straight back to the sender; caught later, back through the RLO with the pins removed. The two routes are habitually swapped in the options.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — the cover rules (clauses 213-214)
  // ==========================================================================
  {
    heading: "Prejudicial matter and the address side",
    source: "Syllabus topic · PO Guide Part I, Section IV, Clauses 213-214",
    blocks: [
      {
        kind: "para",
        text: "The last two clauses of Section IV police the outside of the article. Clause 213 bans the message that threatens public order or glorifies crime, and routes contraventions to the Returned Letter Office; clause 214 reserves the address side for the address and the postage, and bounces look-alikes and dead stamps back to the sender.",
      },
      {
        kind: "quote",
        label: "Clause 213 — matter prejudicial to the maintenance of law and order",
        text: "No article will be transmitted by post which has thereon, or on the cover thereof, any matter which is prejudicial to the maintenance of law and order or which is in furtherance of the aims of a Political Party or organization, or any matter which tends directly to cause loss or injury to any community or class of persons whatsoever. No article will be transmitted by post which has thereon, or on the cover thereof, any pictorial representation of a person who is proclaimed offender, or who has been convicted of an offence punishable under Chapter VI of the Indian Penal Code or the Defense of India Rules or who has been directed to be detained under the provisions of rule 26 of the said Rules. If any article in course of transmission by post is found to contravene the provisions of sub-clause (1) or (2), it will be sent to the Returned Letter Office for disposal.",
        decode: "The message itself can stop the mail, even when the contents are otherwise lawful: threats to law and order, party-political propaganda, matter injuring a community or class, and portraits of proclaimed offenders or convicts in circumstances inviting admiration or sympathy. A caught article goes to the Returned Letter Office for disposal — never delivered, never merely returned.",
        source: "PO Guide Part I, Section IV — Clause 213",
      },
      {
        kind: "concept",
        title: "Prejudicial covers — disposal through the RLO",
        lead: "Clause 213's two bans and one consequence",
        body: [
          "Sub-clause (1) bans three kinds of matter on the article or its cover: matter prejudicial to the maintenance of law and order; matter in furtherance of the aims of a political party or organization; and matter tending directly to cause loss or injury to any community or class of persons whatsoever. Sub-clause (2) adds the offender portrait — any pictorial representation of a proclaimed offender, or of a person convicted under Chapter VI of the Indian Penal Code or the Defence of India Rules, or directed to be detained under rule 26 of those Rules.",
          "The consequence is the point the examiner pairs with the ban: an article found in course of transmission to contravene either sub-clause is sent to the Returned Letter Office for disposal. It is not delivered, and it is not returned to the sender — the RLO disposes of it.",
        ],
        points: [
          "Ban one — prejudicial to law and order",
          "Ban two — party-political or community-injuring matter",
          "Ban three — pictorial representations of proclaimed offenders and convicts",
          "Consequence — sent to the RLO for disposal",
        ],
        source: "PO Guide Part I, Section IV — Clause 213",
        origin: "book",
      },
      {
        kind: "definition",
        term: "Returned Letter Office (RLO)",
        text: "The office that handles undeliverable articles and articles withdrawn from delivery. Under clause 213, articles bearing prejudicial or offender-linked matter are sent to the RLO for disposal; under clause 211, pin-fastened articles detected after posting return through the RLO with the pins removed.",
        source: "PO Guide Part I, Section IV — Clauses 211 and 213",
      },
      {
        kind: "concept",
        title: "The address side — look-alikes and dead stamps",
        lead: "Clause 214 reserves the address side for the address and the postage",
        body: [
          "Sub-clause (1) bars anything written, printed or otherwise impressed upon, or attached to, the address side that is likely to be mistaken for a stamp used for the payment of postage, or that stands in inconvenient proximity to such a stamp, or that tends to prevent the easy and quick reading of the address, or that is otherwise likely — in the opinion of the Director-General — to embarrass the Post Office in dealing with the article.",
          "Sub-clause (2) bars any stamp that was at any time but is not now in use for the payment of postage, and any facsimile, imitation, likeness, reproduction or representation of such a stamp, printed or impressed or attached to the article or any part of it. Sub-clause (3) fixes the consequence: an article found in course of transmission to contravene either sub-clause is returned to the sender.",
        ],
        points: [
          "Address side — nothing that mimics, masks or crowds the postage and the address",
          "Dead stamps and their reproductions — banned outright",
          "The DG's opinion — the final test for 'embarrassing' the office",
          "Consequence — returned to the sender",
        ],
        source: "PO Guide Part I, Section IV — Clause 214",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Always pair the ban with its consequence",
        text: "Prejudicial or offender-linked matter — the article goes to the Returned Letter Office for disposal. Address-side stamp mimicry or dead stamps — the article is returned to the sender. Injurious suspects — detention and immediate reference upward. Confirmed enactment contravention — return to the sender; mere suspicion — onward, marked 'Doubtful', for opening before the addressee. Four rules, four different endings: the examiner's favourite question is the ending, not the ban.",
      },
    ],
  },
];
