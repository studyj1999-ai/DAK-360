/**
 * DAK 360 — Chapter 27 — Letter Boxes, Beat & the Village Postman
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium v2 chapter file, written to the PLAYBOOK standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the chapter's own arc — letter boxes and their attendants
 *      (Rules 116-118, the Nanyatha layer), the mail attendants at the
 *      railway station (Rules 113-115), the packer (Rules 119-120), the
 *      Volume V vocabulary of the trade (Rules 54, 55, 56-A, 57), and the
 *      Village Postman with the PO Guide's rural facilities.
 *   2. Enrichment material — every Manual Vault extract, both fact tables,
 *      both case studies, every exam trap, rapid-fire line and extended rule
 *      — is WOVEN into the exact rule it explains; the study pack for this
 *      chapter is empty, so the chapter entry's verbatim rules and the
 *      enrichment carry everything.
 *   3. Chapter 23 already owns the postman's practical beat (its hours and
 *      kit) and Chapter 26 owns the Postman's Book and the village postman's
 *      visit book (Ms. 86); this chapter owns the Volume V definition of the
 *      beat, the letter-box system, the station and packing establishment,
 *      and the village postman's rural portfolio.
 *
 * Facts policy: every figure, form number and rule number below is printed in
 * Postal Manual Vol VI Part III (2021 revised edition), Postal Manual Vol V,
 * PO Guide Part I, the chapter entry, or the chapter's enrichment. No emoji,
 * English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Before a single letter is delivered, three quieter jobs make delivery possible. The letter-box attendant empties the boxes on a timetable printed for the public (Rules 116-118); the mail attendant conveys the bags to and from the railway station and stands on the platform ten minutes early (Rules 113-115); and inside the office the packer stamps, faces and packs the mail (Rules 119-120). The syllabus adds the vocabulary of the trade from Volume V — facing, the beat, late letters and mis-sent mail — and closes with the Village Postman, the man who is often the only government a village sees all day.",
  why: "The Post Office promises a collection schedule printed on every letter box; if boxes are cleared late, or one beat overlaps its neighbour, the whole day's mail rhythm collapses. And in a country where the nearest bank branch may be thirty kilometres away, the man who carries letters also carries pensions, DBT credits and savings deposits — his beat is not a route, it is the government's footprint.",
  example: "At 5 p.m. in Narsaraopet, letter-box attendant Suresh receives the box keys, the changeable hour plates and a bag from the responsible Assistant, clears the wall box by the bus stand and scans the barcode inside its door — the Nanyatha software logs the box, the hour and the letter count. At the railway station, mail attendant Ibrahim has been on the platform with the mails for ten minutes, and reports one bag whose seal looks tampered with before leaving the station. Inside the office, the packer has placed the book of post-marks, with the morning's date-stamp impressions, on the postmaster's table; and at Kondiparru the village postman arrives on his bicycle with letters, a savings kit and a pension list — for twelve households he is also their bank.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — letter boxes and their attendants: Rules 116, 117 and 118
  // ==========================================================================
  {
    heading: "Letter boxes and their clearance",
    source: "Syllabus topic · PM Vol VI Part III (2021), Rules 116-118",
    blocks: [
      {
        kind: "para",
        text: "A letter box is the Post Office's front door to the public, and the Department treats its clearance with the same seriousness as cash handling: named attendants, a printed timetable, keys in strict custody — and, since the 2021 revision, an electronic witness for every clearance. Rules 116 to 118 build that system, rule by rule.",
      },
      {
        kind: "figure",
        src: "/academy/images/india-post-letter-box-anand.jpg",
        alt: "India Post letter box at Anand Head Office in Gujarat",
        caption: "A real India Post letter box anchors the collection lesson. Collection times, clearance records and attendant duties come from the cited manual rules, not from the photograph.",
        credit: "India Post Letter Box at Anand Head Office — Niraj Hitesh Chauhan / Wikimedia Commons — CC BY-SA 4.0",
        creditUrl: "https://commons.wikimedia.org/wiki/File:India_Post_Letter_Box.jpg",
      },
      {
        kind: "quote",
        label: "Rule 116 — duties of letter-box attendants (as printed)",
        text: "Letter-box attendants are required to know the hours at which the letter-boxes in their beats are cleared and at which mails are despatched from, and delivered at, the post office. It is their duty punctually to clear the letter-boxes in their beats, and also to bring to the postmaster's notice any damage to, or defect in, any letter-box that may be observed by them.",
        decode: "Two duties and one vigilance obligation. KNOW the clearance hours of every box in the beat, and the despatch and delivery hours of the office — the schedule printed on each box is a public promise. CLEAR the boxes punctually, and leave the day's last clearance with the box empty, because mail left overnight in a street box is mail abandoned. And REPORT any damage or defect in any letter box to the postmaster — a broken lock is a security incident, not a repair chore.",
        source: "Postal Manual Vol VI Part III (2021), Rule 116, p. 60",
      },
      {
        kind: "concept",
        title: "The key ceremony — Rule 117(1)",
        lead: "Keys, hour-plates and bag, made over and returned",
        body: [
          "When a letter-box attendant is about to proceed on his rounds, the postmaster or the responsible Assistant makes over to him the keys of the letter-boxes, the changeable hour plates (where the boxes are provided with them) and a bag in which to place the articles found in the boxes. After the last letter-box has been cleared, the attendant must return without delay to the post office, where the postmaster or responsible attendant receives back the keys, the hour-plates and the bag.",
          "The keys of the letter boxes and the hour-plates must be kept in the custody of the postmaster or responsible Assistant, and are never given out to the letter-box attendants except at the hours fixed for them to leave the post office for the purpose of clearing the letter-boxes.",
          "Every box opens with one key pattern, held under strict custody — a single pattern means the keys answer to one custodian at a time, and no box ever has two masters.",
        ],
        points: [
          "Keys, hour-plates and bag — made over before the round, returned without delay after the last box",
          "Custody — postmaster or responsible Assistant; released only at the fixed clearance hours",
          "One key pattern — responsibility for a box is never ambiguous",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 117(1), pp. 60-61",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Nanyatha — the electronic witness",
        lead: "Rule 117(2) and (3): every clearance has a timestamp and a name",
        body: [
          "Electronic clearance of letter boxes and its prompt monitoring are done through Nanyatha software. The application uploads, for every box, the location of the letter box, the date, the time of clearance, the number of letters and the person who has cleared it — a record of every clearance, without exception.",
          "The mechanics are deliberately tamper-proof. After opening the box, the attendant scans the barcode through the handset using the installed android application — the barcode stickers are affixed inside the LB doors, so scanning can happen only when the box is actually opened. He then types the number of letters cleared in that box, and the details travel to the central server through GPRS; the central server validates the GPS coordinates of the letter box, updates the date, time of clearance and number of letters cleared, and generates the MIS.",
        ],
        points: [
          "Nanyatha uploads — location, date, time of clearance, number of letters, and the person who cleared the box",
          "Barcode inside the LB door — the scan proves the box was opened",
          "Android handset — GPRS to the central server, GPS validation, MIS",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 117(2)-(3), pp. 60-61",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The attendant as carrier — Rule 118",
        lead: "From street box to sorting table, one chain of custody",
        body: [
          "Letter-box attendants employed in post offices that have town sub or branch offices attached to them may be employed, in addition to their other duties, in conveying mails to and from those offices. Their services may also be utilised as packers — the Manual points the reader to the note below Rule 59 of the P. & T. Manual, Volume V, for the conditions.",
          "The rule closes the loop between collection and movement: the person who empties the box may also move the mail. One official, one attested chain of custody, from the street box to the sorting table.",
        ],
        points: [
          "Conveying mails — to and from the attached town sub or branch offices",
          "Also utilised as packers",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 118, p. 61",
        origin: "manual",
      },
      {
        kind: "table",
        title: "Letter-box clearance — the logic of the timetable",
        columns: ["Box", "Who clears", "The rule in one line"],
        rows: [
          ["Letter boxes of the office", "Letter-box attendant", "Opened at the prescribed hours; no mail may remain after the last clearance (Rule 116)"],
          ["Outside (street) letter boxes", "Letter-box attendant", "Every clearance is recorded (Rule 117)"],
          ["Letter boxes on a postman's beat", "The postman on his round", "Cleared during delivery and the contents carried back to the office"],
          ["Village letter boxes", "The village postman / Gramin Dak Sevak", "Cleared along the rural beat, often across several hamlets"],
        ],
        note: "Every box opens with one key pattern held under strict custody, so responsibility for any box's contents is never ambiguous — and the clearance schedule is printed on every letter box for the public to see.",
        source: "Postal Manual Vol VI Part III, Rules 116-118",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the mail attendants at the railway station: Rules 113-115
  // ==========================================================================
  {
    heading: "Duties of mail attendants",
    source: "PM Vol VI Part III (2021), Rules 113-115",
    blocks: [
      {
        kind: "para",
        text: "Where a post office sits at or near a railway station without a mail office, a second attendant carries the bags. Rule 113 defines the mail attendant's duties and the security of the station mail boxes; Rule 114 puts him on the platform ten minutes early; Rule 115 fills the rest of his day around the train timetable.",
      },
      {
        kind: "quote",
        label: "Rule 113(1) — duties of mail attendants (as printed)",
        text: "Mail Attendants are employed in post offices situated at or near railway stations, where there are no mail offices for the purpose of conveying mails from and to the railway station exchanging bags with the R.M.S. and clearing letterboxes located at railway stations. They will be supplied with postage stamps for sale to the public, under the rules governing similar supplies to postmen, provided that they are not employed to deface postage stamps affixed to articles posted for despatch.",
        decode: "The mail attendant is the station link: bags in from the RMS, bags out to it, and the station letter boxes cleared. He also sells stamps to the public under the postmen's supply rules — with one carve-out the examiner quotes: he is never employed to deface the stamps affixed to posted articles. Defacement of stamps on despatched mail is done at the office, not by the attendant at the station.",
        source: "Postal Manual Vol VI Part III (2021), Rule 113, pp. 59-60",
      },
      {
        kind: "concept",
        title: "Answering for the bags — Rule 113(2)",
        lead: "Seals recognised, numbers checked, defects endorsed",
        body: [
          "A mail attendant must be able to recognise the seals on bags made over to him and to check the number of bags entered in mail lists. He is responsible for the number and condition of the bags he receives — from the post office, the RMS, mail contractors or other mail carriers.",
          "When he receives the bags he must bring to the notice of the official in charge of the section, mail office or official concerned any defect in the condition of the bag, seal, cord or label, or any discrepancy in the number of bags — and obtain a suitable endorsement in the mail list when prescribed, or on a separate memo. The discrepancies and defects are also brought to the notice of the postmaster immediately on his arrival at the post office.",
        ],
        points: [
          "Recognise the seals; check the bag numbers against the mail lists",
          "Responsible for the number and condition of bags received",
          "Defect of bag, seal, cord or label — endorsed in the mail list or on a separate memo",
          "Also reported to the postmaster immediately on arrival",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 113(2)",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The double-locked box — Rule 113 NOTE",
        lead: "Station mail boxes are built against theft",
        body: [
          "Mail boxes kept at railway stations for keeping bags must be provided with double locks. The hasps of the hinges are always fitted and fixed from the inside, and the screws used to bolt the staples to each box are provided with a nut on the inside of the box — an outsider with a screwdriver gains nothing.",
          "When there are two mail attendants, one of them alone must not be allowed to hold the keys of both locks — and the two locks must be of different patterns. Two locks, two patterns, never both keys in one pocket.",
        ],
        points: [
          "Mail boxes at stations — double locks",
          "Hasps fixed from the inside; staples bolted with a nut on the inside",
          "Two attendants — one man never holds both keys",
          "The two locks — always of different patterns",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 113 NOTE",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "Rule 114 — attendance on railway platform (as printed)",
        text: "The mail attendants must be present on the platform with the mails at least ten minutes before the arrival of the train by which they are to be conveyed. If there is a letter-box to be cleared by him at the railway station, he will clear it and dispose of its contents in accordance with the instructions given to him by the postmaster.",
        decode: "The ten-minute rule — on the platform WITH the mails before the train arrives, never running to the platform as it arrives. The buffer exists because a missed exchange delays two mail streams at once, the incoming and the outgoing. Any station letter-box is cleared in the same visit and its contents disposed of exactly as the postmaster has instructed.",
        source: "Postal Manual Vol VI Part III (2021), Rule 114, p. 60",
      },
      {
        kind: "concept",
        title: "The rest of the day — Rule 115 and the NOTEs",
        lead: "Packer and postman between trains",
        body: [
          "When mail attendants are not employed in exchanging mails with the Railway Mail Service, their services may be utilised in the post office as packers and outside on delivery work — the day splits around the train timetable, station duty when trains are due and office work the rest of the time.",
          "The rule's NOTEs widen the establishment: postmen are sometimes required to perform the duties of mail attendants in addition to their own, and in such cases Rules 113 and 114 apply to them too; and Departmental and GDS mail carriers may exchange mails direct with RMS sections and mail offices, and may be required to assist the mail attendants whenever necessary.",
        ],
        points: [
          "Between trains — packer inside the office, or delivery work outside",
          "Postmen on mail-attendant duty — Rules 113 and 114 apply to them as well",
          "Deptl. and GDS mail carriers — may exchange mails direct with RMS sections and mail offices",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 115 and Rule 113 NOTEs 1-2",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "How the examiner works this section",
        text: "Three recurring angles: the ten-minute rule, asked as a statement about the platform; the double-lock detail — two locks of different patterns, never both keys with one attendant; and the confusable pair of attendants — the letter-box attendant belongs to the boxes and the mail attendant to the railway station, and each answers for a different thing (clearance hours versus the number and condition of bags).",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the packer: Rules 119 and 120
  // ==========================================================================
  {
    heading: "Duties of packers",
    source: "PM Vol VI Part III (2021), Rules 119-120",
    blocks: [
      {
        kind: "para",
        text: "Inside the office, the packer holds the morning together. Rule 119 makes him the general assistant of the mail room — stamping, facing and packing — and Rule 120 gives him the first task of every working day, before any other work begins.",
      },
      {
        kind: "quote",
        label: "Rule 119(1) — duties of packers (as printed)",
        text: "Packers are general assistants in the office and must be ready to give their help wherever it is required. The chief duties of packers are to stamp articles posted for despatch or received for delivery and to face articles for sorting and examination and to assist in packing the mail and closing and sealing mail bags. Packers should be able to stamp with rapidity and clearness. They must change the type of the various stamps and seals as often as necessary and they are responsible that the stamps and seals are kept clean. Bag labels are also in their charge. Except in important offices, the duties of a packer will be performed by a postman, mail attendant or letter-box attendant.",
        decode: "The packer's trinity is stamp, face, pack: deface the stamps on articles posted for despatch or received for delivery, turn the mail address-side-up for the sorters, and assist in packing the mail and closing and sealing the bags. In all but the important offices the same work is done by a postman, a mail attendant or a letter-box attendant — one more reason every official in the delivery establishment must know the packer's craft.",
        source: "Postal Manual Vol VI Part III (2021), Rule 119, p. 61",
      },
      {
        kind: "concept",
        title: "Men of good character — Rule 119(2) and NOTE",
        lead: "The security clause behind a humble post",
        body: [
          "Packers have opportunities of stealing, or tampering with, unregistered letters with little risk of detection — and for exactly that reason the Manual insists that they must be men of good character. The rule is a security control written as a selection criterion: the post carries quiet power, so the person must be beyond suspicion.",
          "One further precaution: when a packer, or any official performing the duties of a packer, is required to carry mails, he should not, where practicable, be allowed to know the contents of the bag he carries.",
        ],
        points: [
          "Unregistered letters — handled with little risk of detection, hence the character clause",
          "A packer carrying mails — not allowed, where practicable, to know the bag's contents",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 119(2) and NOTE",
        origin: "manual",
      },
      {
        kind: "quote",
        label: "Rule 120(1) — the packer's morning (as printed)",
        text: "Every morning before the work of the office begins, the packer must take impressions of all the date-stamps and seals holding date or other movable type in the book of post-marks and place the book on the postmaster's table. He is required to see that the stamping ink is of proper consistency, that the ink-pads are in serviceable order, and that the cloth of the pads is renewed when necessary.",
        decode: "The book of post-marks is the office's morning diary: one page of impressions proves that every date-stamp was set to today's date before the first article was stamped, and the postmaster checks it on his own table. A wrong date on a stamp is a wrong date in a court of law — the morning impressions catch it before the mail does.",
        source: "Postal Manual Vol VI Part III (2021), Rule 120, p. 62",
      },
      {
        kind: "concept",
        title: "Labels, bags and blocks — Rule 120(2)",
        lead: "Loosely with string, in packing order",
        body: [
          "When a mail is about to be prepared for despatch, the packer attaches the proper label loosely with string to each bag — never pasted, so that a bag can be checked and re-served without damage — and arranges the bags near the sorting case in the order in which they will be packed.",
          "Where labels are to be mounted on wooden blocks, the mounting is done by him. The morning's impressions, the ink and the labels are one continuous responsibility: the packer owns every mark the office puts on the mail.",
        ],
        points: [
          "Labels — attached loosely with string, never pasted",
          "Bags — arranged near the sorting case in packing order",
          "Label mounting on wooden blocks — the packer's work",
        ],
        source: "Postal Manual Vol VI Part III (2021), Rule 120(2)",
        origin: "manual",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — the vocabulary of the trade: PM Vol V Rules 54, 55, 56-A, 57
  // ==========================================================================
  {
    heading: "Beat arrangement, late letters and mis-sent mail",
    source: "Syllabus topic · PM Vol V, Chapter I, Rules 54, 55, 56-A and 57",
    blocks: [
      {
        kind: "para",
        text: "Volume V supplies the vocabulary the whole delivery machine speaks, and four terms carry the examination weight: the face of an article and the act of facing; the beat; and the two disposal categories that decide whether a letter travels today or tomorrow — late and too-late — together with the same-day rule for mis-sent and mis-directed articles.",
      },
      {
        kind: "definition",
        term: "Face",
        text: "The side of an article which bears the address — the side a sorter must be able to read at a glance. The face is a side; facing is an action; the examiner splits the pair and hopes you merge them.",
        source: "Postal Manual Vol V, Chapter I, Rule 54",
      },
      {
        kind: "definition",
        term: "Facing",
        text: "The operation of turning articles address-side-up with the addresses all lying in the same direction — like a class photo where everyone looks at the camera. Facing is preparation, not sorting: assignment to destinations comes afterwards, and options calling facing 'preliminary sorting' are half-true and fully wrong. It is among the chief duties of packers under Rule 119.",
        source: "Postal Manual Vol V, Chapter I, Rule 54",
      },
      {
        kind: "quote",
        label: "Rule 55 — the beat, as printed",
        text: "For postal overseers and delivery agents such as postmen and village postmen, the beat denotes the area within which they are required to perform delivery.",
        decode: "For the postman and the village postman the beat is territory — the area within which delivery is performed. The same word on the RMS side means a stretch of railway or steamer line; always read the subject before the word. This dual meaning is the examiner's favourite cross-reference in the whole volume.",
        source: "Postal Manual Vol V, Chapter I, Rule 55",
      },
      {
        kind: "concept",
        title: "How beats are arranged",
        lead: "Compact, on natural street lines, never overlapping",
        body: [
          "A delivery beat is built to be compact and to follow the natural lines of the streets, so that the round is walkable without backtracking. It is matched to one sorted bundle of mail — the sorter's output and the postman's territory are designed together.",
          "Above all, beats never overlap: every street answers to exactly one postman, which is what makes responsibility for a delivery unambiguous and any loss traceable to one man's round — and the same definition governs the village postman, whose rural territory it frames at the close of this chapter.",
        ],
        points: [
          "Compact — built along natural street lines",
          "Matched — to one sorted bundle of mail",
          "Never overlapping — one street, one postman",
        ],
        source: "Postal Manual Vol V, Chapter I, Rule 55",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Late letters and too-late letters — Rule 56-A",
        lead: "The grace window between the closing hour and the departure",
        body: [
          "A late letter is one presented at the window of a Post Office or Mail Office — or posted in a Mail Office's letter box — after the prescribed closing hour of the mail but within the allowed interval, with the prescribed late fee affixed besides postage. It is separately stamped and attached to the very despatch whose closing hour it missed: late letters still make the train.",
          "A letter posted within the interval but without full prepayment of postage and late fee is 'too late' — it is stamped 'Detained late fee not paid' and held for the next despatch. So is any letter posted after the last opportunity for inclusion has passed. The rule is a race between the fee and the interval: fail either one — time, place or payment — and the article flips from late to too-late.",
        ],
        points: [
          "Late — after the closing hour, within the interval, fee paid: rides the missed despatch, separately stamped",
          "Too late — fee unpaid, or the interval passed: detained for the next despatch",
          "The detention stamp — 'Detained late fee not paid'",
        ],
        source: "Postal Manual Vol V, Chapter I, Rule 56-A",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Mis-sent and mis-directed articles — Rule 57",
        lead: "Wrong mail never sleeps in a tray",
        body: [
          "A mis-sent article has been forwarded erroneously to an office other than its destination, or by a route other than the prescribed one — a transit error. A mis-directed article carries a wrong destination written at the booking counter: a vernacular article on which the office of posting wrote an incorrect destination in English.",
          "Both must be re-labelled and returned to the correct stream of mail the same day. A mis-sent article lying in a tray overnight delays its customer by a full mail cycle — wrong-office mail is not stored, it is re-routed immediately.",
        ],
        points: [
          "Mis-sent — a transit error: wrong office or wrong route",
          "Mis-directed — a booking-counter error: wrong English destination written on a vernacular article",
          "Both — re-labelled and returned to the correct stream the same day",
        ],
        source: "Postal Manual Vol V, Chapter I, Rule 57",
        origin: "manual",
      },
      {
        kind: "table",
        title: "Late, too late, mis-sent, mis-directed",
        columns: ["Term", "What happened", "What the office does"],
        rows: [
          ["Late letter", "Posted after the closing hour of the despatch but within the allowed interval, with the late fee paid", "Separately stamped and attached to the correct despatch (Rule 56-A)"],
          ["Too-late letter", "Posted after the last opportunity for inclusion has passed, or without the late fee", "Detained and sent with the next despatch"],
          ["Mis-sent article", "Forwarded erroneously to an office other than its destination, or by a route other than the prescribed one", "Re-labelled and returned to the correct stream the same day (Rule 57)"],
          ["Mis-directed article", "A vernacular article on which the office of posting wrote an incorrect destination in English", "Corrected and re-routed the same day (Rule 57)"],
        ],
        note: "Two time-words (late, too late) and two error-words (mis-sent, mis-directed). The fee and the interval decide the first pair; where the error happened — transit or booking counter — decides the second.",
        source: "Postal Manual Vol V, Chapter I, Rules 56-A and 57",
      },
      { kind: "diagram", diagramId: "ch27-last-despatch" },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the letter that caught the 6:15 van",
        text: "A merchant's invoice must reach Chennai tonight. He reaches the window at 6:05 PM — five minutes after the 6 PM closing of the despatch, but inside the allowed interval — and pays the prescribed late fee besides postage. His letter is a late letter: separately stamped and attached to the correct despatch, and the 6:15 van carries it out of town. Behind him in the queue, another customer arrives at 6:20 without the fee; his article is a too-late letter — accepted, but held for the next despatch. Two customers, fifteen minutes, two completely different postal fates. Lesson: Rule 56-A is a race between the fee and the interval — the fee affixed within the window rides the missed despatch; the fee unpaid, or the window passed, waits for the next one.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The traps of the trade",
        text: "Facing is NOT sorting — it only turns articles address-side-up in one direction; assignment to destinations comes afterwards. Beat has two meanings — a delivery area for a postman or village postman, a stretch of railway or steamer line for an RMS section; read the subject first. 'Detained for the next despatch' describes a too-late letter, never a late one. And mis-sent is a transit error while mis-directed is a booking-counter error — both re-routed the same day under Rule 57.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 5 — the Village Postman: the PO Guide's rural facilities
  // ==========================================================================
  {
    heading: "The Village Postman",
    source: "Post Office Guide Part I — Facilities provided by postmen in rural areas",
    blocks: [
      {
        kind: "para",
        text: "The chapter closes where the network ends. In rural India the postman — today very often the Gramin Dak Sevak — collects and delivers mail along a beat that may stretch across several hamlets, and performs agency work besides. The Post Office Guide lists 'facilities provided by postmen in rural areas' as a syllabus topic precisely because the village postman is a counter, a bank and a pension window moving on two wheels.",
      },
      {
        kind: "quote",
        label: "PO Guide Part I — the village postman's portfolio",
        text: "Postmen in rural areas provide facilities including collection and delivery of mail, acceptance of savings bank transactions, pension and DBT disbursement, and booking of money orders.",
        decode: "Mail plus savings plus pensions plus money orders — four portfolios in one round. Where the nearest bank branch may be thirty kilometres away, this one round is the only financial service many villagers ever see. Treating the village postman as 'delivery only' loses the entire rural-facilities question.",
        source: "Post Office Guide Part I — Facilities provided by postmen in rural areas",
      },
      {
        kind: "concept",
        title: "The village postman's portfolio",
        lead: "What the man on the bicycle carries",
        body: [
          "The core work is collection and delivery of mail along the rural beat — one round that may serve several hamlets, with the village letter boxes cleared along the way back. Around that core sits the agency work: accepting savings bank deposits and withdrawals at the doorstep, disbursing pensions and DBT payments, booking money orders, and distributing small savings forms.",
          "Today the village postman is very often a Gramin Dak Sevak — and for many households he is the bank, the post office and the pension counter in one person. Where no other government officer appears all year, his honesty and his schedule are the Department's — and the government's — reputation in rural India.",
        ],
        points: [
          "Mail — collected and delivered along a beat across several hamlets; village boxes cleared on the way back",
          "Savings — deposits and withdrawals accepted at the doorstep",
          "Pensions and DBT — disbursed to waiting villagers",
          "Money orders — booked along the route; small savings forms distributed",
          "The man — very often a Gramin Dak Sevak; the only officer the village sees",
        ],
        source: "Post Office Guide Part I + PM Vol VI Part III (2021)",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch27-village-beat" },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the only officer the village sees",
        text: "The village postman covers three hamlets by bicycle: letters delivered, a savings deposit accepted, a pension payment disbursed, a money order booked — all along one rural beat. For twelve households he is the bank, the post office and the pension counter in one person. One monsoon week the road washes out; he walks the last three kilometres because the pension must be paid on schedule — the village's month depends on it. No other government officer appears in that village all year. Lesson: the Guide lists rural facilities as a syllabus topic because the village postman is infrastructure — mail plus savings plus pensions plus money orders — and his schedule is the government's footprint.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The closing numbers ladder",
        text: "Memorise the chapter's figures as one climb: the mail attendant is on the platform ten minutes before the train; every letter box opens with one key pattern held under strict custody; every clearance of an outside box is recorded; mis-sent and mis-directed articles are re-routed within the same day; and the village postman wears four portfolios at once — mail, savings, pension and money orders.",
      },
      { kind: "stats" },
    ],
  },
];
