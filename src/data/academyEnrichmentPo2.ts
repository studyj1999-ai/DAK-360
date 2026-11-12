/**
 * DAK 360 — Enrichment: PO Guide Part I, second half (ch-28..ch-33)
 * ────────────────────────────────────────────────────────────────
 * The deep-study layer for:
 *   ch-28 Business Hours · Night & Mobile Post Offices
 *   ch-29 Methods of Address · Certificate of Posting · Recall
 *   ch-30 Post Boxes · Post Bags · Window Delivery
 *   ch-31 Official Postal Articles & Service Stamps
 *   ch-32 Prohibited Articles — the complete list
 *   ch-33 Products & Services of India Post — the flagship chapter,
 *        built directly from the official India Post website extracts
 *        (indiapost.gov.in, pages as updated November 2026).
 *
 * Constraints: no emoji, English only, no invented figures. Every number
 * comes from the chapter's own manual citations, the official website
 * extracts (docs-src/official-website-extracts.md), or classic public
 * fact. Clause numbers are used only where the base chapter cites them.
 */

import type { ChapterEnrichment } from "./academyEnrichment";

export const academyEnrichmentPo2: ChapterEnrichment[] = [
  // ==========================================================================
  // CHAPTER 28 — Business Hours · Night & Mobile Post Offices
  // ==========================================================================
  {
    chapterId: "ch-28-business-hours-night-mobile-offices",
    manualVault: [
      {
        label: "Clause 5 — the master rule on business hours",
        extract:
          "The hours of business with the public and the times of mail delivery and dispatch are conspicuously notified at every Post Office and RMS Office. The hours are fixed with regard to local convenience and the arrival and departure timings of the mails, and all work at the Post Office counters is stopped precisely at the latest hours fixed.",
        decode:
          "Every office displays its timetable publicly on a board. The timetable is not arbitrary — it is built around when mails arrive and depart in that town. And when the counter closes, it closes exactly: 'stopping precisely' is the operative phrase examiners lift straight into questions.",
        source: "PO Guide Part I, Section I, Clause 5(i)",
      },
      {
        label: "Clause 5 — the three counters and their clocks",
        extract:
          "Reference and enquiries, sale of postage stamps and stationery and grant of certificates of posting — during the entire working hours of the office. Booking of registered and insured articles, value-payable articles, parcels and telegraphic money orders — about six to seven hours on weekdays, usually about five hours on Saturdays, stopping at 3 PM. Issue of money orders, sale and payment of Indian Postal Orders, Savings Bank and Post Office Certificate transactions — about five hours on weekdays, about three hours on Saturdays, stopping at 1 PM.",
        decode:
          "Three counters, three clocks. The stamp counter runs all day; the registered counter runs six to seven hours (Saturdays shorter, hard stop 3 PM); the money-order and Savings Bank counter runs about five hours (Saturdays three hours, hard stop 1 PM). Window delivery and MO payment follow the booking hours fixed for the same class of article.",
        source: "PO Guide Part I, Section I, Clause 5",
      },
      {
        label: "Clause 5(ii) — the five-hour ceiling for ED offices",
        extract:
          "Post Offices in charge of extra-departmental agents are kept open for a maximum period of five hours only.",
        decode:
          "The village Branch Office run by an extra-departmental agent (the forerunner of today's GDS-run offices) can never be kept open beyond five hours a day — even though a departmental office runs much longer. One of the most repeated one-mark facts of the whole section.",
        source: "PO Guide Part I, Section I, Clause 5(ii)",
      },
      {
        label: "Clause 3 — creation of a night post office",
        extract:
          "The Director-General may extend the working hours of any post office up to 8:30 P.M. and keep them open on Sundays as well. Such post offices are termed 'night post offices' and will transact those transactions which have been authorized by the Director-General. During extended hours they will generally book registered articles including VP articles, issue TMOs, and sell IPOs and postage stamps. Savings Bank deposits and sale of cash certificates are available up to 7:00 PM on week days only, and payment of TMOs is effected up to 6:00 PM.",
        decode:
          "A night post office is an ordinary office upgraded by the Director-General's own authority — the Head of the Circle only fixes normal hours. Two things change: the day stretches to 8:30 PM and the office works on Sundays. But the extension is not all-services: booking runs to 8:30 PM, Savings Bank stops at 7 PM on weekdays, TMO payment stops at 6 PM — the ladder '8:30 open, 7:00 save, 6:00 pay'.",
        source: "PO Guide Part I, Section I, Clause 3",
      },
      {
        label: "Clause 3(iii) — Sunday at a night post office",
        extract:
          "On Sundays and National and other P.O. holidays the Night Post Offices function and observe restricted working hours — one shift only from 10:00 to 17:00 hours. The delivery functions are entirely suspended, as well as payment of Money Orders and Savings Bank and Post Office Certificates.",
        decode:
          "Sunday shift is 10 AM to 5 PM, one shift only, and three functions stand suspended: delivery, money-order payment and Savings Bank work. Learn it as '10-to-5, no D, no M, no S'. Night post offices are indicated in the List of Post Offices published as Part III of the Guide.",
        source: "PO Guide Part I, Section I, Clause 3(iii)",
      },
      {
        label: "Clause 4 — Mobile Post Offices",
        extract:
          "Mobile Post Offices provide late posting facility in different areas of a city at different timings according to a fixed schedule. They sell stamps and postal stationery, grant certificates of posting, book surface and air-mail registered articles of the letter mail (excluding insured and value-payable articles) and air parcels, and accept unregistered letter-mail articles for dispatch. The Mobile Post Offices at Madras and Nagpur were also permitted to book money orders. They remain closed on Sundays and Postal Holidays.",
        decode:
          "The mobile office is a scheduled van — it functioned at twelve cities including Bombay, Calcutta, Delhi and Madras. Its menu: stamps and stationery, certificates of posting, registered letter mail (surface and air) and air parcels — never insured or value-payable articles. Only the Madras and Nagpur vans booked money orders. Unlike night post offices, mobile offices close on Sundays and postal holidays.",
        source: "PO Guide Part I, Section I, Clause 4",
      },
      {
        label: "Clause 7 — Sundays and PO holidays",
        extract:
          "Except the Night Post Offices all post offices are generally closed on Sundays and P.O. Holidays, and no business is transacted with the public, no clearance of street letter boxes and no delivery of mails on such days. Facilities exist for posting letters with the prescribed late fee during specified hours in the letter boxes at RMS offices and selected offices, and in the letter boxes of mail vans of RMS sections — but machine-franked articles must not be posted in a post-office letter box or a mail-van letter box. Registered newspapers and packets of registered newspapers are accepted on Sundays and P.O. holidays without any late fee at Press Sorting Offices, RMS offices and Night Post Offices.",
        decode:
          "The Sunday shutdown has exactly three safety valves: late-fee posting in RMS and mail-van letter boxes, newspaper acceptance free of late fee at PSO, RMS and night post office counters, and the night post offices themselves. Note the negative rule — machine-franked articles never go into a post-office or mail-van letter box.",
        source: "PO Guide Part I, Section I, Clause 7",
      },
      {
        label: "Clause 8 — the holiday list",
        extract:
          "Post offices observe as compulsory holidays: Republic Day (26 January), Independence Day (15 August), Mahatma Gandhi's Birthday (2 October), Idul-Zuha (Bakr-Id), Muharram, Idul-Fitr, Good Friday (the Friday before Easter Sunday), Christmas Day (25 December), Budha Purnima, Guru Nanak Birthday and Mahavir Jayanti. In addition, post offices observe holidays on 5 other days which vary from circle to circle.",
        decode:
          "Eleven fixed holidays — three national dates (26 January, 15 August, 2 October) and eight religious festivals — plus five more days that each Circle chooses for itself. Questions ask either the fixed count (11), the circle-varying count (5), or the three national dates.",
        source: "PO Guide Part I, Section I, Clause 8",
      },
    ],
    factTables: [
      {
        title: "Counter clocks on weekdays and Saturdays",
        columns: ["Counter", "Weekdays", "Saturdays"],
        rows: [
          [
            "Enquiries, sale of stamps and stationery, certificates of posting",
            "Entire working hours",
            "Entire working hours",
          ],
          [
            "Registered, insured, VP articles, parcels, TMO booking",
            "About 6-7 hours",
            "About 5 hours, stopping 3 PM",
          ],
          [
            "Money orders, IPOs, Savings Bank, Post Office Certificates",
            "About 5 hours",
            "About 3 hours, stopping 1 PM",
          ],
          [
            "Offices in charge of extra-departmental agents",
            "Maximum 5 hours",
            "Maximum 5 hours",
          ],
        ],
        note: "Hard anchors: 3 PM for the registered counter and 1 PM for the MO/SB counter on Saturdays, and the five-hour ceiling for ED offices every day. RMS offices generally sell stamps, grant certificates of posting and book registered articles during notified hours.",
        source: "PO Guide Part I, Section I, Clause 5",
        tone: "teal",
      },
      {
        title: "The night post office time ladder",
        columns: ["Transaction", "Latest hour"],
        rows: [
          [
            "Counter business (registered and VP booking, TMO issue, IPO and stamp sale)",
            "Up to 8:30 PM",
          ],
          [
            "Savings Bank deposits and sale of cash certificates",
            "Up to 7:00 PM, weekdays only",
          ],
          ["Payment of TMOs", "Up to 6:00 PM"],
          ["Sunday and holiday working", "One shift, 10:00 to 17:00"],
        ],
        note: "Sunday triple suspension: no delivery, no money-order payment, no Savings Bank or Post Office Certificate work. All extended-hour business is only what the Director-General has authorised.",
        source: "PO Guide Part I, Section I, Clause 3",
        tone: "violet",
      },
      {
        title: "After hours — what each facility can and cannot do",
        columns: ["Facility", "Availability", "May do", "May not do"],
        rows: [
          [
            "Night Post Office",
            "Up to 8:30 PM; works Sundays and PO holidays",
            "Registered and VP booking, TMO issue, IPO and stamp sale; SB deposits to 7 PM on weekdays; TMO payment to 6 PM",
            "On Sundays and holidays: delivery, MO payment and SB work stand suspended",
          ],
          [
            "Mobile Post Office",
            "Fixed schedule around the city; closed Sundays and postal holidays",
            "Stamps and stationery, certificates of posting, registered letter mail (surface and air) and air parcels; MO booking at Madras and Nagpur only",
            "Insured and value-payable articles — expressly excluded",
          ],
          [
            "Late-fee posting at important offices",
            "Limited period beyond normal hours, on payment of the late fee",
            "Posting of letters and registered-letter booking; RMS offices also sell stamps and book registered articles on holidays",
            "Machine-franked articles in a post-office letter box or a mail-van letter box",
          ],
        ],
        note: "Registered newspapers enjoy the Sunday privilege free: accepted without late fee at Press Sorting Offices, RMS offices and Night Post Offices.",
        source: "PO Guide Part I, Section I, Clauses 3, 4 and 7",
        tone: "amber",
      },
    ],
    caseStudies: [
      {
        title: "The 8:10 PM court deadline",
        story:
          "An advocate in Bangalore must get a typed appeal posted before tomorrow's mail. It is Saturday evening, 7:45 PM. His suburban sub office shut its registered counter at 3 PM. He drives to the city's night post office — created by the Director-General's extension — and books the registered article at 8:10 PM, inside the 8:30 PM limit. Had he also wanted to make a Savings Bank deposit, the counter would have refused him: SB deposits stop at 7 PM, and on weekdays only.",
        lesson:
          "The night post office extension is not an all-services extension. Booking runs to 8:30 PM, Savings Bank stops at 7 PM on weekdays, TMO payment stops at 6 PM — the ladder '8:30 open, 7:00 save, 6:00 pay' decides what a late customer can actually transact.",
      },
      {
        title: "The mobile van that could not take the insured parcel",
        story:
          "A Madras merchant reaches the Mobile Post Office van on its evening round carrying two articles: a registered letter and an insured parcel. The counter assistant accepts the registered letter — surface and air registered letter mail is on the van's menu — but refuses the insured parcel, because insured and value-payable articles are expressly excluded from mobile offices. On the same visit the merchant could have booked a money order: Madras is one of the two vans, with Nagpur, permitted to do so.",
        lesson:
          "Mobile Post Office menu equals stamps and stationery, certificates of posting, registered letter mail and air parcels — with money orders only at Madras and Nagpur. Insured and VP articles are never booked on the van, and the van itself rests on Sundays and postal holidays.",
      },
    ],
    examTraps: [
      "Extension up to 8:30 PM is sanctioned by the Director-General — the Head of the Circle only fixes the normal hours under clause 5. Examiners love swapping the two authorities.",
      "Night post offices do work on Sundays — but in one shift (10:00 to 17:00), not full hours, and with delivery, money-order payment and Savings Bank work suspended.",
      "Mobile Post Offices are closed on Sundays and postal holidays; it is the night post office that stays open. The two facilities are opposites on Sunday.",
      "Insured and value-payable articles are excluded from Mobile Post Offices — but registered letter mail is accepted. 'Registered' does not mean 'insured'.",
      "The five-hour rule for ED offices is a maximum period of opening, not the standard period — departmental offices face no such ceiling.",
      "Machine-franked articles must never be posted in a post-office letter box or a mail-van letter box — not even during late-fee Sunday hours. Only ordinarily stamped mail uses that channel.",
    ],
    rapidFire: [
      "The latest hour up to which the Director-General may extend a post office: 8:30 PM.",
      "Night post offices on Sundays and holidays: one shift, 10:00 to 17:00 hours.",
      "Night post office functions suspended on Sundays: delivery, money-order payment, Savings Bank and Post Office Certificate work.",
      "Savings Bank deposits at a night post office: up to 7:00 PM, weekdays only.",
      "Payment of TMOs at a night post office: up to 6:00 PM.",
      "Enquiry and stamp counters stay open during the entire working hours of the office.",
      "Registered, insured, VP, parcel and TMO counter: about 6-7 hours on weekdays, about 5 hours on Saturdays stopping at 3 PM.",
      "Money order, IPO and Savings Bank counter: about 5 hours on weekdays, about 3 hours on Saturdays stopping at 1 PM.",
      "Offices in charge of extra-departmental agents: kept open a maximum of five hours only.",
      "Business hours are fixed with regard to local convenience and the arrival and departure timings of the mails.",
      "Night post offices are indicated in the List of Post Offices published as Part III of the Guide.",
      "The Mobile Post Offices at Madras and Nagpur were permitted to book money orders.",
      "Registered newspapers are accepted on Sundays and PO holidays without late fee at Press Sorting Offices, RMS offices and Night Post Offices.",
      "Post offices observe 11 fixed holidays plus 5 other days which vary from circle to circle.",
    ],
    extendedRules: [
      {
        ruleNumber: "PO Guide Part I, Clause 5",
        ruleText:
          "Window delivery of registered, insured and V.P. articles and payment of money orders is usually attended to between the hours fixed for booking the respective classes of articles.",
        plainExplanation:
          "The delivery window shadows the booking window of the same class — when registered booking stops at 3 PM on a Saturday, registered window delivery is also wound up around that hour.",
        source: "PO Guide Part I, Section I, Clause 5",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 5",
        ruleText:
          "Most stationary RMS offices also book registered letter-mail articles, registered newspaper articles and sell postage stamps and stationery during the notified hours.",
        plainExplanation:
          "RMS offices are not just transit hubs — stationary RMS offices run limited counter business: registered letter mail, registered newspaper articles, stamps and stationery, during hours they notify.",
        source: "PO Guide Part I, Section I, Clause 5",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 7",
        ruleText:
          "Stamps, postcards, inland letters and envelopes are also sold at the telegraph branches of combined post and telegraph offices during their public hours.",
        plainExplanation:
          "Even where a full post counter is shut, the combined post-and-telegraph office's telegraph branch keeps selling the four basic items — stamps, postcards, inland letters and envelopes — during its own public hours.",
        source: "PO Guide Part I, Section I, Clause 7",
      },
    ],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question:
          "Post Offices in charge of extra-departmental agents are kept open for a maximum period of:",
        answer: "Five hours",
        explanation:
          "Clause 5(ii) fixes a five-hour daily ceiling for ED-run offices; departmental offices face no such cap. The figure is a favourite one-marker.",
      },
      {
        year: 2019,
        examCode: "POSTMAN_MG",
        question:
          "On Saturdays, the counter for issue of money orders and Savings Bank transactions generally stops at:",
        answer: "1 PM",
        explanation:
          "Clause 5: the MO/IPO/SB counter runs about three hours on Saturdays stopping at 1 PM; the registered and insured counter stops at 3 PM the same day.",
      },
      {
        year: 2016,
        examCode: "MTS",
        question: "Which of the following articles can be booked at a Mobile Post Office?",
        answer:
          "Surface and air-mail registered articles of the letter mail, and air parcels",
        explanation:
          "Clause 4 excludes insured and value-payable articles from mobile offices; registered letter mail (surface and air) and air parcels are on the menu, with money orders only at Madras and Nagpur.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 29 — Methods of Address · Certificate of Posting · Recall
  // ==========================================================================
  {
    chapterId: "ch-29-methods-of-address-certificate-of-posting",
    manualVault: [
      {
        label: "Clause 26(a) — the geometry of the address",
        extract:
          "The address should be written parallel to the length of the cover, in the lower half and towards the right-hand side of the front of the article, leaving a clear margin of at least 3 centimetres at the top for the postage stamps and labels, postmarks and other indications.",
        decode:
          "Four positional rules in one sentence: parallel to the length (not the breadth), lower half, towards the right, and 3 cm clear at the top so stamps, registration labels and postmarks never collide with the address. Every 'how should the address be written' question is answered from here.",
        source: "PO Guide Part I, Section I, Clause 26(a)",
      },
      {
        label: "Clause 26(b) — post town, PIN and the ban on 'via'",
        extract:
          "The post town should be noted in block letters, according to the approved spelling in the List of Post Offices, and should be underlined; the PIN Code of the post town should be noted below it. Indications of route like 'via' should not be given. For foreign articles the address should be in Roman letters and Arabic figures.",
        decode:
          "The town line is a three-part ritual: BLOCK CAPITALS, approved spelling, underlined — and the PIN sits below it, never beside or above. 'Via' routing hints are forbidden because the PIN does the routing. Foreign addresses use Roman letters and Arabic figures only.",
        source: "PO Guide Part I, Section I, Clause 26(b)",
      },
      {
        label: "Clause 26 — the urban order of particulars",
        extract:
          "For urban delivery the order is: (i) name of addressee; (ii) profession, if any; (iii) number and/or name of the house and name of the street or road; (iv) name of the locality or mohalla; (v) post box number, if any; (vi) name of the post town and PIN code; (vii) name of the district and state.",
        decode:
          "Seven lines, top to bottom: name, profession, house and street, locality, post box, town with PIN, district and state. The district matters most when two post towns share a name and the PIN is missing — and if the district name equals the town's name, write the state instead.",
        source: "PO Guide Part I, Section I, Clause 26",
      },
      {
        label: "Clause 26 — the rural order of particulars",
        extract:
          "For rural delivery: (i) name of addressee; (ii) father's or husband's name; (iii) profession, if any; (iv) number of house, if any, with the name of the street, if any; (v) name of the village and thana/firka/hobli; (vi) name of the post office of delivery and the PIN code; (vii) name of the taluk or tahsil — not necessary if the correct PIN is written; (viii) name of the district and state — not necessary if the correct PIN is written.",
        decode:
          "The rural address is eight lines and carries two signature features: the father's or husband's name in line two (never present in the urban order) and the PIN waiver — taluk and district may be dropped when the PIN is correct. The Guide's own specimen is 'Lakshmi, Wife of Chikka Ramudu Dhobi, Bukkapatnam Village, BUKKAPATNAM-515144, Penukonda Taluq, Anantapur District'.",
        source: "PO Guide Part I, Section I, Clause 26",
      },
      {
        label: "Clause 27 — mail for the Army and the Air Force",
        extract:
          "Mails for Defence Services personnel serving in the Army and Air Force should always be furnished with No., Rank, Name and Unit, and addressed to 56 A.P.O. or 99 A.P.O. etc. without the addition of any post town.",
        decode:
          "The soldier's address is a fixed four-line formula — Number, Rank, Name, Unit — ending at 56 APO or 99 APO. The one thing you must never add is a post town: the Army Post Office system does its own routing.",
        source: "PO Guide Part I, Section I, Clause 27",
      },
      {
        label: "Clause 28 — mail for the Navy",
        extract:
          "Mail for Navy personnel on board INS ships is addressed c/o the Fleet Mail Office, Bombay, with the number, rank and particulars of the addressee and the name of the ship.",
        decode:
          "Sailors' mail has its own gateway: c/o Fleet Mail Office, Bombay — plus number, rank, name and the ship's name. Keep the two defence formulas apart: soldiers go to 56/99 APO without a town, sailors go through the Fleet Mail Office.",
        source: "PO Guide Part I, Section I, Clause 28",
      },
      {
        label: "Clause 29 — definite versus indefinite addresses",
        extract:
          "No article will be delivered unless it bears a definite address. Articles addressed in a general way, to initials or figures, to clearly fictitious names, or to a Christian name without a surname, are regarded as not bearing a definite address — unless addressed to the care of some definite person or firm, or specifying some definite place of delivery such as a particular house, post box, or street number. Articles addressed merely to a post office, or 'Poste Restante', or to the care of a postmaster, will not be delivered.",
        decode:
          "The Post Office delivers to people and places, not to descriptions. The Guide's own examples: 'The Chief Secretary to the Govt. of H.P., Ellerslie, Simla' is definite; 'Chief Secretary, Shimla' is not. 'The Occupant, No. 10 Park Street, Calcutta-700016' is definite; 'The non-commissioned officer, Meerut' is not. Registration, insurance, VP and money orders are refused without a definite address.",
        source: "PO Guide Part I, Section I, Clause 29",
      },
      {
        label: "Clause 30 — the sender's address, the return ticket",
        extract:
          "Every article should bear, on the bottom lower left-hand corner, the name and address of the sender including PIN, in order that the post office may be able, in case of non-delivery, to return it unopened and without delay. The indication 'From' should be used to prevent confusion with the addressee's particulars.",
        decode:
          "The sender's address is what brings an undeliverable article home. Without it — inside or outside — the article ends up destroyed at the Returned Letter Office, and the Guide records that a large number are destroyed every year for this single reason. Mark it 'From' at the lower left so it is never misread as part of the delivery address.",
        source: "PO Guide Part I, Section I, Clause 30",
      },
      {
        label: "Clauses 32-33 — the Certificate of Posting",
        extract:
          "The object is to afford the public assurance that letters and articles entrusted to servants or messengers have actually been posted. The certificate, written in ink, must be presented to an officer on duty along with the articles, during the hours fixed for grant of such certificates; it must contain an exact copy of the addresses on the articles and have a postage stamp (or stamps) affixed in payment of the prescribed fee — a licensed franking machine impression is accepted; the actual number of articles must be written in words at the foot; no more than three articles may be entered in a single certificate. It does not certify that the articles were fully prepaid, guarantees no same-day dispatch, confers no claim to compensation for loss, damage or delay, and proves nothing about contents.",
        decode:
          "The certificate is the poor man's registration — proof of posting only, nothing more. Its conditions: ink, exact address copies, fee stamp (franking accepted), number in words, maximum three articles, presented together with those articles. It is not granted for letters posted in train or steamer letter boxes, nor for redirected articles, and no form with over-writing or a corrected total is accepted.",
        source: "PO Guide Part I, Section I, Clauses 32-33",
      },
      {
        label: "Clause 34 — recall of articles",
        extract:
          "The sender of a postal article posted in India may have it withdrawn from the post, or its address altered, so long as it has not been delivered to the addressee, has not been confiscated or destroyed by competent authorities, and has not been seized under any law. No article shall be recalled except under the orders of the Central Government, the Director-General, a Postmaster-General, or such other authorised authority. The application, accompanied by a statement of the reasons (which may be in a sealed cover), is made by the sender or a person authorised by him in writing.",
        decode:
          "Recall is possible, but only before delivery (and before confiscation, destruction or seizure), only on the order of high authority — Central Government, DG, PMG, a first-class Postmaster for articles posted at his own office, or the Superintendent of Post Offices of the area — and only with written reasons. The sealed cover of reasons is opened only by the authority empowered to order redelivery. For foreign articles, only countries notified by the Director-General are covered.",
        source: "PO Guide Part I, Section I, Clause 34",
      },
    ],
    factTables: [
      {
        title: "Urban versus rural — the order of particulars",
        columns: ["Line", "Urban address", "Rural address"],
        rows: [
          ["1", "Name of addressee", "Name of addressee"],
          ["2", "Profession, if any", "Father's or husband's name"],
          ["3", "Number and/or name of house, street or road", "Profession, if any"],
          ["4", "Name of the locality or mohalla", "House number and street, if any"],
          ["5", "Post box number, if any", "Village and thana/firka/hobli"],
          ["6", "Post town and PIN code", "Post office of delivery and PIN code"],
          ["7", "District and state", "Taluk or tahsil (waived if PIN correct)"],
          ["8", "—", "District and state (waived if PIN correct)"],
        ],
        note: "The father's or husband's name is the signature line of the rural address — it never appears in the urban order. Foreign addresses: Roman letters and Arabic figures, with no 'via' indications.",
        source: "PO Guide Part I, Section I, Clause 26",
        tone: "teal",
      },
      {
        title: "Certificate of Posting — the conditions",
        columns: ["Condition", "Requirement"],
        rows: [
          ["Articles covered", "Any postal article for which the post office gives no receipt"],
          ["Form", "Written in ink; plain paper acceptable with the entries and fee stamps"],
          ["Address entries", "An exact copy of the addresses on the articles"],
          ["Fee", "Postage stamp(s) affixed, or a licensed franking machine impression"],
          ["Count", "Actual number of articles written in words at the foot"],
          ["Limit", "Not more than three articles per certificate"],
          ["Presentation", "To an officer on duty, together with the articles, during the fixed hours"],
        ],
        note: "Never granted for letters posted in train or steamer letter boxes, or for redirected articles. It proves posting only — not prepayment, not contents, and no compensation attaches to it.",
        source: "PO Guide Part I, Section I, Clauses 32-33",
        tone: "amber",
      },
      {
        title: "Definite or indefinite? The Guide's own examples",
        columns: ["Address", "Treated as", "Why"],
        rows: [
          [
            "The Chief Secretary to the Govt. of H.P., Ellerslie, Simla",
            "Definite",
            "A particular person at a particular place",
          ],
          ["Chief Secretary, Shimla", "Indefinite", "A class of person, no definite place"],
          [
            "The Occupant, No. 10 Park Street, Calcutta-700016",
            "Definite",
            "A definite place of delivery is specified",
          ],
          ["The non-commissioned officer, Meerut", "Indefinite", "A class of persons, no place"],
          [
            "Articles addressed 'Poste Restante' or care of a postmaster",
            "Not delivered",
            "No definite addressee or place",
          ],
        ],
        note: "Registration, insurance, value-payable transmission and money orders are accepted only when definitely addressed to a particular person or firm — though a person or firm 'care of' a post box registered in that name is acceptable.",
        source: "PO Guide Part I, Section I, Clause 29",
        tone: "rose",
      },
    ],
    caseStudies: [
      {
        title: "The servant, the firm and the certificate",
        story:
          "A firm hands sixty unregistered letters to an office boy each evening and fears the boy may drop half of them on the way. The counter clerk explains the Certificate of Posting: the addresses are copied in ink, three articles per certificate (twenty certificates for sixty letters), a fee stamp is affixed on each, the number of articles is written in words at the foot, and each certificate is presented to the officer on duty together with its articles. The officer obliterates the stamps, impresses the date stamp against each entry and returns the certificates. The boy can no longer claim he posted what he did not.",
        lesson:
          "The certificate proves only that posting happened — not that the articles were prepaid, not what they contained, and it carries no claim to compensation. Its limits: three articles per certificate, written in ink, exact address copies, number in words.",
      },
      {
        title: "The cheque posted without a signature",
        story:
          "A merchant posts a cheque to a supplier, then realises he forgot to sign it. The letter is still in the post. Under clause 34 he applies at once — with a statement of reasons in a sealed cover — to the Superintendent of Post Offices of the area, one of the authorities empowered to order redelivery. The order reaches the mail before delivery, and the letter comes back. Had the letter already been delivered, no authority in the Department could recall it.",
        lesson:
          "Recall works only before delivery (and before confiscation, destruction or seizure), only on the order of the Central Government, the Director-General, a Postmaster-General or the other authorised authorities, and only on an application supported by written reasons.",
      },
    ],
    examTraps: [
      "The address runs parallel to the LENGTH of the cover, in the lower half towards the RIGHT — not across the breadth and not on the reverse.",
      "The 3 cm clear margin is at the TOP — for stamps, labels and postmarks. Not at the bottom, not at the sides.",
      "The PIN code is written BELOW the underlined post town — never above it and never beside it.",
      "The father's or husband's name appears only in the RURAL order of particulars — putting it in an urban order in a written answer costs the mark.",
      "Never add 'via' routing indications — the post town and the PIN do the routing; foreign addresses use Roman letters and Arabic figures.",
      "The Certificate of Posting is not a registration receipt: no compensation, no proof of prepayment, no proof of contents — and it is never granted for train or steamer letter-box postings or redirected articles.",
    ],
    rapidFire: [
      "The address is written parallel to the length of the cover, in the lower half, towards the right-hand side of the front.",
      "A clear margin of at least 3 centimetres is left at the top for postage stamps, labels and postmarks.",
      "The post town is written in block letters, per the approved spelling in the List of Post Offices, and underlined.",
      "The PIN code of the post town is noted below the town name.",
      "Route indications like 'via' must not be given in an address.",
      "Foreign articles are addressed in Roman letters and Arabic figures.",
      "Army and Air Force mail shows No., Rank, Name and Unit, addressed to 56 APO or 99 APO, with no post town added.",
      "Navy personnel on INS ships receive mail c/o the Fleet Mail Office, Bombay.",
      "The rural address carries the father's or husband's name in the second line; the urban address does not.",
      "Taluk and district are not necessary in a rural address if the correct PIN code is written.",
      "The sender's name and address go at the bottom lower left-hand corner, with the indication 'From'.",
      "Maximum three articles per certificate of posting, the actual number written in words at the foot.",
      "Certificates of posting are not granted for letters posted in train or steamer letter boxes, or for redirected articles.",
      "Recall or alteration of an address is ordered only by the Central Government, the Director-General, a Postmaster-General or other authorised authority.",
    ],
    extendedRules: [
      {
        ruleNumber: "PO Guide Part I, Clause 26(g)",
        ruleText:
          "Articles entitled to concessional or free transmission must clearly show the class on the top of the address side — 'Book-Post', 'Blind Literature' — and bulky letter packets that could be mistaken for other classes should bear the indication 'Letter'.",
        plainExplanation:
          "The concession must be claimed on the cover itself: Book Post and Blind Literature written on top, and 'Letter' on bulky packets that could be mistaken for parcels or other classes.",
        source: "PO Guide Part I, Section I, Clause 26",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 29",
        ruleText:
          "Articles tendered for registration, insurance, value-payable transmission, or money orders, will not be accepted unless definitely addressed to a particular person or firm; articles addressed to a person or firm 'care of' a post box in whose name the box stands registered are acceptable, and are returned if no such box exists.",
        plainExplanation:
          "Accountable mail demands a definite person or firm. A post box 'care of' address works only when the box actually stands registered in the addressee's name — otherwise the article goes back to the sender.",
        source: "PO Guide Part I, Section I, Clause 29",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 33",
        ruleText:
          "The officer on duty, after satisfying himself, obliterates the stamp or stamps, impresses the date stamp against each entry, indicates the time and date of posting, and returns the certificate. No form containing over-writing, alteration or correction in the total number of articles will be accepted.",
        plainExplanation:
          "The certificate becomes proof only after the officer's obliteration and date stamp against every entry — and a corrected or overwritten total voids the form entirely.",
        source: "PO Guide Part I, Section I, Clause 33",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 30",
        ruleText:
          "For photographs sent by packet post the sender's name and address should be written on the back of the photograph itself.",
        plainExplanation:
          "A photograph can be separated from its cover, so the sender's address travels ON the photograph — the one article where the return address is written on the contents.",
        source: "PO Guide Part I, Section I, Clause 30",
      },
    ],
    extraPyqs: [
      {
        year: 2020,
        examCode: "MTS",
        question: "In a rural address, the second line after the addressee's name is:",
        answer: "Father's or husband's name",
        explanation:
          "Clause 26's rural order: name, father's or husband's name, profession, house, village and firka, post office and PIN, taluk, district. The urban order puts the profession in the second line instead.",
      },
      {
        year: 2018,
        examCode: "POSTMAN_MG",
        question:
          "Mail for Naval personnel serving on board INS ships is addressed:",
        answer:
          "C/o Fleet Mail Office, Bombay, with number, rank, name and the name of the ship",
        explanation:
          "Clause 28 routes Naval mail through the Fleet Mail Office at Bombay, while Army and Air Force mail uses No., Rank, Name, Unit and 56/99 APO without any post town (clause 27).",
      },
      {
        year: 2015,
        examCode: "MTS",
        question:
          "Which authority can order the recall of a postal article before delivery?",
        answer:
          "The Central Government, the Director-General, a Postmaster-General, or such other authorised authority (a first-class Postmaster for his own office, the Superintendent of Post Offices for the area)",
        explanation:
          "Clause 34: recall needs high authority and an application with written reasons, made before the article is delivered, confiscated, destroyed or seized.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 30 — Post Boxes, Post Bags & Window Delivery
  // ==========================================================================
  {
    chapterId: "ch-30-post-boxes-post-bags-window-delivery",
    manualVault: [
      {
        label: "Clause 55(1) — what a post box holds",
        extract:
          "Only fully prepaid unregistered articles of the letter mail — letters, inland letter cards, postcards, aerogrammes, registered newspapers, book-post articles — bearing the post box number are delivered through post box. Registered, insured and V.P. articles as also money orders addressed payable to the person or firm in whose name the post box stands registered will be delivered or paid through the postman.",
        decode:
          "Four ticks put mail into a box: prepaid, unregistered, letter mail, box number on the address. Accountable mail — registered, insured, VP and money orders — always rides the postman, even for box renters. If no box exists in the addressee's name or he has ceased to be a renter, the article returns to the sender or remitter.",
        source: "PO Guide Part I, Section I, Clause 55(1)",
      },
      {
        label: "Clause 55(1) — the four 'care of' exceptions",
        extract:
          "Articles addressed to other persons or firms 'care of' the box are not delivered through it, with four exceptions: (i) legitimate personnel of the firm renting the box; (ii) family members and guests of the renter; (iii) trainees or inmates of an institution controlled by a recognised authority; (iv) casual visitors and commercial representatives staying with the renter.",
        decode:
          "The c/o window through a box is exactly four categories wide — firm personnel, family and guests, institution inmates, and casual visitors or commercial representatives. Anything else addressed 'care of' the box does not enter it. Learn the quartet as 'Staff, Family, Hostel, Guests'.",
        source: "PO Guide Part I, Section I, Clause 55(1)",
      },
      {
        label: "Clause 55 — the application, the rent and the deposit",
        extract:
          "The applicant states the exact nature of his business, certified by two respectable gentlemen not connected with him, and furnishes his business address — not insisted upon for Government and semi-Government institutions or parties known to the Postmaster. The Post Office may withdraw a box without notice if the information furnished is incorrect or the box is misused. Rent is payable in advance with the application or renewal, is not refundable once allotted, and cannot be adjusted against another box; the deposit is paid on allotment before the key is made over, normally only at first rental. No renter can demand a particular number, row or position of box.",
        decode:
          "Two respectable strangers vouch for the applicant's business; the Postmaster can snatch the box back without notice for wrong information or misuse. Rent is advance-paid and non-refundable; the deposit is taken once, before the key changes hands; and the renter chooses nothing — the Postmaster allots the number.",
        source: "PO Guide Part I, Section I, Clause 55",
      },
      {
        label: "Clause 55(4) — seven days for an address change",
        extract:
          "In the event of the renter of a post box changing his business address or shifting his office, he should invariably inform the Postmaster of the change within seven days, failing which the post box is liable to be withdrawn without notice.",
        decode:
          "A box is a standing trust between the renter and the office — the office must always know where the renter actually is. Seven days is the whole grace period; after that the box can be withdrawn without notice and without reasons assigned.",
        source: "PO Guide Part I, Section I, Clause 55(4)",
      },
      {
        label: "Clause 55(7) — keys, locks, deposit and the 15-day surrender",
        extract:
          "If the key or lock is lost or damaged, the renter must immediately notify the Postmaster and credit the cost of both lock and key (or of the key alone if only the key is affected); failing this the deposit is forfeited. On crediting the cost, a new lock and key is supplied. Failure to intimate loss or damage entails cancellation of the allotment. If the lock and key are not surrendered within 15 days of the expiry of the period of rent, or the renting is not renewed within the aforesaid period, the deposit will be forfeited. The rental period commences from the first day of the month in which the box is allotted; renewals commence from the first day of the following month.",
        decode:
          "The key rules are a chain of duties: notify loss at once, credit the replacement cost, or lose the deposit and the allotment. After the rental period ends, fifteen days is the window to surrender lock and key (or renew with sufficient cause) before the deposit is forfeited. A renewal application reaching the Postmaster late by up to 15 days can be entertained only for sufficient cause and only if the same box is still available.",
        source: "PO Guide Part I, Section I, Clause 55(7)",
      },
      {
        label: "Clause 55(11) — clearing the box, and the week rule",
        extract:
          "It is open to the renter to clear his post box at any time during the business hours of the post office, provided that the Postmaster may prohibit the clearance of the post box for any period not exceeding half an hour before each delivery. If the box is not cleared for a week, the Postmaster sends a notice by registered post requiring clearance; articles still not cleared are delivered through the postman if they bear the renter's address; failing that they become undeliverable and are disposed of accordingly. Too-frequent registered notices or frequent redirection of box mail amounts to misuse.",
        decode:
          "Clear the box whenever the office is open — except in the half-hour before each delivery when sorting needs the boxes undisturbed. Let it lie a week and a registered notice follows; still uncleared mail goes out by postman if the address allows, or dies as undeliverable. Misuse is judged by pattern: repeated notices and constant redirection.",
        source: "PO Guide Part I, Section I, Clause 55(11)",
      },
      {
        label: "Clause 56 — post bags, the renter's own container",
        extract:
          "The system of delivery of postal articles in a bag — the bag, lock and duplicate key supplied by the renter — is available at all delivery post offices whether or not the post box system exists. All the post box provisions apply mutatis mutandis except: (a) the locked bag, with the postal articles inside, is handed to the renter or his messenger over the counter on production of the delivery ticket during window-delivery hours; (b) except for bags rented in combination with a post box bearing the same number, the bag may be used by the renter for dispatching to the post office fully prepaid unregistered letters, postcards, inland letter cards, newspapers and packets for posting.",
        decode:
          "The post bag is the deluxe cousin: the renter supplies the bag, the lock and the duplicate key, and the office hands the filled, locked bag over the counter against the delivery ticket. It is both an inbox and an outbox — outbound prepaid unregistered mail rides back to the office in the same bag, except for bags paired with a same-numbered post box.",
        source: "PO Guide Part I, Section I, Clause 56",
      },
      {
        label: "Clause 57 — window delivery, the free arrangement",
        extract:
          "Except where the post box system is in force, any person residing within the ordinary beat of the postmen can have all letters and other postal articles addressed to him delivered to him regularly, during business hours at the window of a post office, free of any charge, provided the articles are taken over loose and the addressee makes a written application asking that his mail be retained in the office till called for.",
        decode:
          "Window delivery is the free, poor man's post box: one written application, mail kept at the counter, collected loose during business hours. Two conditions frame it — the applicant must live within the postmen's ordinary beat, and the facility exists only where the post box system is not in force.",
        source: "PO Guide Part I, Section I, Clause 57",
      },
      {
        label: "Clauses 58-59 — messengers and the provided bag",
        extract:
          "Persons residing at places not served daily by postmen who send their own messengers regularly can have unregistered articles delivered to the messengers, who pay postage due on unpaid articles unless money is deposited in advance, in which case an account is kept and adjusted at intervals. At the addressee's expense the office provides a bag with a lock in which all articles, receipts, acknowledgements, notices and coupons are placed with a memo of contents — one key stays with the Postmaster, one with the addressee — and the same bag may bring back articles for posting, but never cash. No fee is charged for the use of this bag.",
        decode:
          "Where no postman walks daily, the messenger becomes the delivery agent: postage due is paid by him (or drawn from an advance deposit), and the office's locked bag — one key with the Postmaster, one with the addressee — carries everything except cash, in both directions, free of any bag fee. Registered and insured articles and money orders reach messengers only under the clause 60 conditions; VP articles follow clause 43.",
        source: "PO Guide Part I, Section I, Clauses 58-59",
      },
    ],
    factTables: [
      {
        title: "Post box, post bag and window delivery compared",
        columns: ["Feature", "Post box", "Post bag", "Window delivery"],
        rows: [
          [
            "Who supplies the container",
            "The Post Office",
            "The renter (bag, lock and duplicate key)",
            "The Post Office (articles kept loose at the window)",
          ],
          [
            "Charge",
            "Rent in advance, plus deposit at first allotment",
            "Post box provisions apply mutatis mutandis",
            "Free of any charge",
          ],
          [
            "What it holds",
            "Fully prepaid unregistered letter mail bearing the box number",
            "The same class of mail, handed over locked against the delivery ticket",
            "All articles addressed to the written applicant",
          ],
          [
            "Outbound use",
            "Not a posting channel",
            "Prepaid unregistered letters, postcards, letter cards, newspapers and packets — except bags paired with a same-numbered box",
            "Not a posting channel",
          ],
          [
            "Availability",
            "Offices where the Head of the Circle provides boxes",
            "All delivery post offices",
            "Only where the post box system is not in force",
          ],
        ],
        note: "For box and bag renters alike, registered, insured and VP articles and money orders always travel by postman — the box number never converts accountable mail into counter mail.",
        source: "PO Guide Part I, Section I, Clauses 55-57",
        tone: "violet",
      },
      {
        title: "The post box number chain",
        columns: ["Situation", "Time limit or rule", "Consequence"],
        rows: [
          [
            "Change of business address or shifting the office",
            "Inform the Postmaster within 7 days",
            "Box liable to be withdrawn without notice",
          ],
          [
            "Expiry of the rental period",
            "Surrender lock and key within 15 days",
            "Deposit forfeited",
          ],
          [
            "Late renewal application",
            "Within 15 days after expiry, with sufficient cause",
            "Entertained only if the same box is available; otherwise a fresh application",
          ],
          [
            "Box not cleared",
            "For one week",
            "Registered notice; then postman delivery if addressed, else disposal as undeliverable",
          ],
          [
            "Clearance before each delivery",
            "Postmaster may bar clearance for up to half an hour",
            "Sorting needs the boxes undisturbed",
          ],
          [
            "Start of the rental period",
            "First day of the month of allotment",
            "Renewals run from the first day of the following month",
          ],
        ],
        note: "Key or lock lost: notify the Postmaster immediately and credit the replacement cost, or the deposit is forfeited and the allotment cancelled. Heavy receivers may rent an additional box bearing the same number.",
        source: "PO Guide Part I, Section I, Clause 55",
        tone: "amber",
      },
    ],
    caseStudies: [
      {
        title: "The lost key and the saved deposit",
        story:
          "A firm's clerk loses the post box key on a Friday. The partner remembers clause 55(7) and informs the Postmaster the same day, crediting the cost of both lock and key — choosing to renew both as a security measure. Because the loss was notified at once and the cost credited, the deposit survives and a new lock and key are supplied. A neighbouring shop that stayed silent after the same mishap forfeited its deposit and lost the allotment altogether.",
        lesson:
          "Key or lock loss triggers two duties — immediate intimation to the Postmaster and crediting the cost of replacement. Silence converts a small loss into forfeiture of the deposit and cancellation of the allotment.",
      },
      {
        title: "One box, four guests",
        story:
          "A Lucknow advocate rents a box for his practice. His assistant's mail arrives addressed to the assistant 'care of' the box number — permitted, as legitimate personnel of the firm. A visiting client's letters also arrive c/o the box — permitted as casual visitor mail while staying with the renter. But a letter addressed to a total stranger with no connection to the renter is refused delivery through the box: the 'care of' privilege extends only to the four statutory exceptions.",
        lesson:
          "The c/o window through a box is narrow: firm personnel, family and guests, institution inmates, and casual visitors or commercial representatives — nothing beyond the quartet.",
      },
    ],
    examTraps: [
      "A post box never receives registered, insured, VP articles or money orders — they go out by postman even for box renters. Writing the box number on accountable mail does not convert it into box mail.",
      "'Care of' delivery through a box is limited to four categories: firm personnel, family and guests, institution inmates, and casual visitors or commercial representatives. A general c/o privilege does not exist.",
      "The renter has no right to demand a particular box number, row or position — allotment is entirely the Postmaster's, and the delivery ticket is non-transferable.",
      "Seven days govern the address-change notice; fifteen days govern the lock-and-key surrender and late renewal. The two limits are constantly swapped in options.",
      "Window delivery exists only where the post box system is NOT in force — at any one office the two arrangements are mutually exclusive.",
      "The messenger bag provided under clauses 58-59 carries articles, receipts, acknowledgements, notices and coupons — but never cash, even though no fee is charged for the bag itself.",
    ],
    rapidFire: [
      "Only fully prepaid unregistered articles of the letter mail bearing the post box number are delivered through a post box.",
      "Registered, insured, value-payable articles and money orders for a box renter are delivered or paid through the postman.",
      "Two respectable gentlemen not connected with the applicant certify the nature of his business on the box application.",
      "A renter must report a change of business address or shifting of office within seven days.",
      "Lock and key must be surrendered within 15 days of expiry of the rental period, or the deposit is forfeited.",
      "The delivery ticket bears the box number, is produced on demand, and is not transferable.",
      "The Postmaster may bar box clearance for not more than half an hour before each delivery.",
      "A box not cleared for a week brings a notice from the Postmaster by registered post.",
      "Heavy receivers may rent an additional box bearing the same number so all mail fits inside the cabinet.",
      "The post bag, its lock and the duplicate key are supplied by the renter himself.",
      "Except bags combined with a same-numbered post box, a post bag may be used to dispatch fully prepaid unregistered mail to the post office.",
      "Window delivery is free of charge, on a written application, to any person residing within the ordinary beat of the postmen.",
      "The messenger bag provided at the addressee's expense carries everything except cash, and no fee is charged for its use.",
    ],
    extendedRules: [
      {
        ruleNumber: "PO Guide Part I, Clause 55",
        ruleText:
          "If an article cannot fit into the box, an intimation slip is placed inside the box; the renter presents the slip with the delivery ticket and receives the article from the delivery department.",
        plainExplanation:
          "Oversized mail waits at the delivery counter — the slip in the box is the renter's summons, and the delivery ticket is his identity for collecting it.",
        source: "PO Guide Part I, Section I, Clause 55",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 55",
        ruleText:
          "If the renter cannot clear the box, for example on loss of key, articles are delivered at the counter during window-delivery hours on production of the delivery ticket, unless the allotment has been cancelled.",
        plainExplanation:
          "A lost key does not strand the mail — the delivery ticket still earns counter delivery for as long as the allotment stands.",
        source: "PO Guide Part I, Section I, Clause 55",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 55",
        ruleText:
          "The renter may also take delivery through the same box, on payment of a separate fee for each concern, of mail for allied concerns of which he is proprietor or agent.",
        plainExplanation:
          "One box can serve several allied businesses — but each concern pays its own separate fee; the box never becomes a free multi-firm letterbox.",
        source: "PO Guide Part I, Section I, Clause 55",
      },
    ],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question: "A post bag rented under clause 56 is handed over to the renter:",
        answer:
          "Locked, over the counter, on production of the delivery ticket, during window-delivery hours",
        explanation:
          "The bag — with lock and duplicate key supplied by the renter — is delivered filled and locked at the counter against the ticket, unlike the post box which the renter empties himself inside the office.",
      },
      {
        year: 2017,
        examCode: "POSTMAN_MG",
        question: "Window delivery of postal articles at a post office is available:",
        answer:
          "Free of charge, on a written application, to persons residing within the postmen's ordinary beat, where the post box system is not in force",
        explanation:
          "Clause 57 creates the free window arrangement only at offices without the box system; the applicant takes the articles over loose during business hours.",
      },
      {
        year: 2014,
        examCode: "MTS",
        question:
          "If a post box renter does not surrender the lock and key within 15 days of expiry of the rental period:",
        answer: "The deposit is forfeited",
        explanation:
          "Clause 55(7)(iv): the 15-day surrender window protects the deposit; a renewal application arriving within 15 days after expiry additionally requires sufficient cause and availability of the same box.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 31 — Official Postal Articles & Service Stamps
  // ==========================================================================
  {
    chapterId: "ch-31-official-postal-articles-service-stamps",
    manualVault: [
      {
        label: "Clause 198 — ordinary rules, one big exception for files",
        extract:
          "The rates of postage and conditions of transmission prescribed for non-official articles, including registration, insurance and value-payable rules, apply equally to official postal articles of the same classes. Exception: the bar on more than one written communication in a parcel does not apply to an official parcel of office files, provided no single file contains more than one communication of a personal nature added after the file was received. Office files containing notes, orders, drafts and fair copies exchanged between a Government officer and his office may be sent as letters, packets or parcels at the sender's option.",
        decode:
          "Official mail is ordinary mail for rates and rules — with one tailored mercy: a parcel of office files may carry many communications, because a file is one unit, and the sender may even choose to send files as letter, packet or parcel. The exception ends where a personal communication sneaks into a file after receipt.",
        source: "PO Guide Part I, Section III, Clause 198",
      },
      {
        label: "Clause 198(b)-(c) — the validity triangle",
        extract:
          "Every official postal article, prepaid or not, must bear the superscription 'On India Government Service' when posted by Government officials authorized to use service postage stamps, or 'On Service' when posted by all others so authorized, supported by the signature and official designation of the sending officer entered at the lower left corner. Service stamps affixed to an article which does not bear the prescribed superscription, supported by the signature and official designation, will not be recognized in payment of postage. Service postcards (stamp embossed with 'Service') need no superscription.",
        decode:
          "Three-part ticket to official postage: superscription, signature, full designation — 'Say, Sign, Designate'. Miss any one and even genuine service stamps are treated as no postage at all. Two mercies exist: service postcards carry their embossed authority, and Postmasters may recognise well-known abbreviated designations and facsimile signature stamps (never graphic productions) — printed names are recognised only for official gazettes posted in bulk by the publication office.",
        source: "PO Guide Part I, Section III, Clause 198(b)-(c)",
      },
      {
        label: "Clause 199 — unpaid and short-paid official articles",
        extract:
          "On delivery of an unpaid postcard, letter card, letter or packet, the prepaid rate is charged; on an insufficiently paid one, only the deficiency. Where it is not advisable to entrust postage stamps to a subordinate official corresponding with a superior, the superior may allow him to post official articles other than parcels without prepayment, the charge falling on the receiving office. Prepayment of postage on parcels is compulsory.",
        decode:
          "Unpaid official mail is charged the ordinary prepaid rate (not double), and short-paid mail only the deficiency. A superior can authorise a subordinate to post without stamps — the receiving office bears the charge — but parcels are the line: parcel postage is always prepaid.",
        source: "PO Guide Part I, Section III, Clause 199",
      },
      {
        label: "Clause 200 — who may use service stamps",
        extract:
          "All Government officials except those on leave or retired, in respect of articles relating to their official business, are entitled to use service postage stamps. Beyond these, the Guide names a notified register — Vice-Chancellors and Registrars of listed universities, boards and committees, the Damodar Valley Corporation, councils, the University Grants Commission, Provident Fund Commissioners, the IITs, the National Book Trust, the Oil and Natural Gas Commission, Haj Committees, Film Censors' Boards — and persons entitled to vote by postal ballot under the Representation of the People Act, 1951, every such postal ballot being deemed an official postal article.",
        decode:
          "Two bars and one gem: officials on leave or retired lose the privilege; local fund officers never had it (clause 201); and the postal ballot of a voter under the Representation of the People Act, 1951 is deemed an official postal article — the citizen's vote travels with official mail's privileges.",
        source: "PO Guide Part I, Section III, Clause 200",
      },
      {
        label: "Clause 201 — the local fund bar",
        extract:
          "Correspondence sent by an officer of a local authority, or by an officer of the Government acting in a capacity connected with a local authority, is not deemed official correspondence and may not be superscribed 'On India Government Service'. A Government officer acting as such may use the superscription even when writing about local-fund affairs.",
        decode:
          "Local fund work is not India Government service. The Local Fund Committee's President or Secretary cannot write the superscription — but a Government officer acting in his Government capacity (the Commissioner writing to the Secretary of a Local Fund Committee) may, even on local-fund subject matter.",
        source: "PO Guide Part I, Section III, Clause 201",
      },
      {
        label: "Clauses 202-203 — wrong stamps and the 'Service Unpaid' flows",
        extract:
          "If an ordinary postage stamp is used instead of a service stamp, the Post Office still recognises the article as official but reports the irregularity to the officer concerned, and to the Head of the Circle if frequent. Judicial certified copies and purchased books may be posted by Government officers in covers superscribed 'Service Unpaid' and charged on delivery at the prepaid rate, endorsed with the sender's full signature and designation. Letters sent by private persons to Government officers containing communications required by a law or rule, if superscribed 'Service Unpaid', are charged on delivery at the rates they would have borne had postage been prepaid — and not at double rates — provided the article is addressed to the officer's full official designation and endorsed under the sender's full signature.",
        decode:
          "Wrong stamps are a reporting matter, not a rejection matter. 'Service Unpaid' flows both directions — Government to citizen (judicial copies, purchased books) and citizen to Government (statutory returns) — and both are charged at single rates, never double, when the designation is full and the signature is full.",
        source: "PO Guide Part I, Section III, Clauses 202-203",
      },
      {
        label: "Clause 204 — postage due on official articles",
        extract:
          "The postage marked due on articles delivered under 'Service Unpaid', 'On India Government Service' or 'On Service' superscriptions is initialed by the Postmaster or another officer authorized by the Head of the Circle; any alteration in the figure amount must be written in words and attested by the full signature of that officer. Government officers are bound to receive and pay any postage due on such articles bearing the sender's full signature. Service stamps are not accepted in payment of postage due on such articles.",
        decode:
          "Postage-due figures carry their own audit trail — the authorised officer's initials, and alterations written in words and attested in full. The receiving officer cannot refuse an article bearing the sender's full signature, and he cannot pay the due in service stamps: the due is paid, not stamped.",
        source: "PO Guide Part I, Section III, Clause 204",
      },
      {
        label: "Clause 205 — camp articles and special bags",
        extract:
          "The Post Office will deliver to the President, Vice-President, Ministers of the Central Government and certain high officers, whenever they may be, fully prepaid uninsured inland camp articles of the letter mail addressed 'Camp' without the addition of the name of any post-town. So long as the officer is away from headquarters these are enclosed in a special mail bag; a registered list in every special bag details the registered articles enclosed, and the recipient tallies them, signs the list and returns it with the empty bag. Special bags are delivered on all days including Sundays and Holidays. Parcels, money orders, insured and value-payable articles and articles bearing charges due cannot be delivered in special bags and must be addressed to a post town.",
        decode:
          "Camp mail eligibility is 'P-U-L-C': Prepaid, Uninsured, Letter mail, addressed 'Camp'. The special bag works 365 days, the registered list inside is the tally and the receipt, and everything addressed to the camp goes in — official or private, name-addressed or designation-addressed, with no discrimination and no redirection in transit. Camp bags of office files travel as parcel (charged as a 10-kg parcel plus registration fee plus an incidental charge of Rs 16, maximum 10 kg, by surface), as air parcel (air parcel rates plus registration plus Rs 6 incidental), or as letter mail (registration fee only) — all charges prepaid in service stamps, the bag booked and delivered on all days.",
        source: "PO Guide Part I, Section III, Clause 205",
      },
      {
        label: "Clause 206 — the tour programme",
        extract:
          "Each entitled officer must give the Post Office timely and exact information of movements: a tour programme showing dates and times of starting from and arriving at each place, the route, the halts, and how each journey will be performed, and whether routing of camp articles through post and closing of special bags is desired. The programme goes to the DG P&T for the President and his Council of Ministers and the Vice-President; to the PMG of the circle for each Governor; and to all Heads of Circle for the Director General of Posts. Alterations en route must be reported at the earliest to the original postal authority and to the listed RMS Superintendents at junction stations.",
        decode:
          "No tour programme, no camp delivery — the Post Office can only promise 'wherever he may happen to be' if it knows where he will be. The officer's postal address is the standard form 'Andhra Pradesh Governor's Camp' style, and instructions to correspondents should carry a specimen address.",
        source: "PO Guide Part I, Section III, Clause 206",
      },
    ],
    factTables: [
      {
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
        note: "Every superscription must be supported by the sender's full signature and official designation at the lower left corner; service postcards with the embossed 'Service' stamp need no superscription.",
        source: "PO Guide Part I, Section III, Clauses 198-203",
        tone: "teal",
      },
      {
        title: "Camp bag charging — parcel, air and letter mail",
        columns: ["Booking mode", "Charges", "Incidental charge"],
        rows: [
          [
            "Parcel (surface)",
            "Postage of a 10-kg parcel plus registration fee — maximum weight 10 kg",
            "Rs 16, irrespective of weight",
          ],
          [
            "Air parcel",
            "Air parcel rates plus registration fee",
            "Rs 6",
          ],
          ["Letter mail", "Registration fee only", "Nil"],
        ],
        note: "All charges are prepaid in service stamps; the bag travels loose (never enclosed in other bags) with two labels — an address label and a tag label reading 'To be forwarded loose as Regd. parcel / air parcel / letter mail' — and camp bags are booked and delivered on all days including Sundays and holidays.",
        source: "PO Guide Part I, Section III, Clause 205(4)",
        tone: "amber",
      },
      {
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
        note: "The Post Office cannot discriminate between official and private articles, or between name-addressed and designation-addressed articles — everything addressed to the camp goes into the bag.",
        source: "PO Guide Part I, Section III, Clause 205",
        tone: "rose",
      },
    ],
    caseStudies: [
      {
        title: "The unsigned service stamp",
        story:
          "A tahsildar's clerk affixes service stamps on twenty covers but omits the designation under the signature. At the counter the articles are held: clause 198(c) says service stamps on an article lacking the prescribed superscription, signature and designation are not recognised as payment of postage. The clerk re-submits each cover with 'On India Government Service' at the top and the sending officer's signature and full official designation at the lower left — and the articles now pass free as official postal articles.",
        lesson:
          "Service stamps have no life of their own. The superscription, the signature and the official designation together activate them; one missing element makes genuine service stamps worthless as postage on that article.",
      },
      {
        title: "The Governor's Sunday bag",
        story:
          "The Governor of Maharashtra is on tour, halting at a district headquarters on a Sunday. Letters addressed 'Maharashtra Governor's Camp' — official and private, registered and unregistered — have collected in his special mail bag. The bag is delivered that Sunday itself, because special bags work on all days including Sundays and holidays. The ADC tallies the registered articles against the registered list inside the bag, signs it in token of receipt and returns it with the empty bag. A parcel addressed 'Camp' is absent from the bag — it had to be addressed to a post town, and was liable to be sent to the headquarters station instead.",
        lesson:
          "The special bag is all-days, letter-mail-only, prepaid-and-uninsured: everything addressed to the camp goes in, the registered list is the receipt that travels inside, and parcels, money orders, insured and VP articles stay out.",
      },
    ],
    examTraps: [
      "An official parcel of office files may contain more than one written communication — the one-communication bar does not apply, provided no single file contains a personal communication added after it was received.",
      "Officials on leave or retired cannot use service stamps — the privilege exists only for serving officials on official business.",
      "Local fund officers cannot write 'On India Government Service' — but a Government officer acting as such may, even when writing about local-fund affairs.",
      "Ordinary stamps used by mistake do not destroy official character — the article is still recognised as official; the irregularity is merely reported, and to the Head of the Circle if frequent.",
      "Service stamps are never accepted in payment of postage due on 'Service Unpaid' articles — the receiving officer pays the due in cash.",
      "Tour programmes: the President and Vice-President to the DG P&T, each Governor to the PMG of the circle, and the DG Posts to all Heads of Circle — the trio is a favourite rearrangement question.",
    ],
    rapidFire: [
      "Official postal articles bear the superscription 'On India Government Service' or 'On Service', supported by the signature and official designation of the sending officer.",
      "Service stamps on an article without the prescribed superscription, signature and designation are not recognised in payment of postage.",
      "Service postcards with the stamp embossed 'Service' need no superscription.",
      "The signature and official designation are entered at the lower left corner of the cover.",
      "Facsimile signature stamps may be recognised; printed names only for official gazettes posted in bulk by the publication office.",
      "Postal ballot articles of voters under the Representation of the People Act, 1951 are deemed official postal articles.",
      "Unpaid official postcards, letter cards, letters and packets are charged the prepaid rate on delivery; short-paid ones only the deficiency.",
      "Prepayment of postage on official parcels is compulsory.",
      "Government officers are bound to receive and pay postage due on 'Service Unpaid' articles bearing the sender's full signature.",
      "Special bags are delivered on all days including Sundays and holidays.",
      "A camp bag booked as a parcel is charged as a 10-kg parcel plus registration fee plus Rs 16 incidental; by air parcel, plus Rs 6; by letter mail, only the registration fee.",
      "Camp articles must be fully prepaid, uninsured, inland, of the letter mail, and addressed 'Camp' without any post town.",
      "The registered list inside every special bag is signed by the recipient and returned with the empty bag.",
      "Tour programmes go to the DG P&T for the President and Vice-President, to the PMG for Governors, and to all Heads of Circle for the DG Posts.",
    ],
    extendedRules: [
      {
        ruleNumber: "PO Guide Part I, Clause 198",
        ruleText:
          "Office files containing notes, orders, drafts and fair copies exchanged between a Government officer and his office may be sent as letters, packets or parcels at the sender's option.",
        plainExplanation:
          "Files are a class of their own: the sender chooses the channel — letter, packet or parcel — and in parcel form the multi-communication bar is lifted for them.",
        source: "PO Guide Part I, Section III, Clause 198",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 202",
        ruleText:
          "If an ordinary postage stamp is used instead of a service stamp, the Post Office still recognises the article as official but reports the irregularity to the officer concerned, and to the Head of the Circle if it is frequent.",
        plainExplanation:
          "Wrong stamps are a reporting matter, not a rejection matter — official character survives the mistake, and the error escalates only when repeated.",
        source: "PO Guide Part I, Section III, Clause 202",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 204",
        ruleText:
          "The postage marked due on articles delivered under 'Service Unpaid', 'On India Government Service' or 'On Service' superscriptions is initialed by the Postmaster or another officer authorized by the Head of the Circle; any alteration in the figure amount must be written in words and attested by the full signature of that officer.",
        plainExplanation:
          "Postage-due figures carry their own audit trail: the initials of the authorised officer, and every alteration written in words and attested in full signature.",
        source: "PO Guide Part I, Section III, Clause 204",
      },
    ],
    extraPyqs: [
      {
        year: 2020,
        examCode: "MTS",
        question: "Which of the following is deemed an official postal article?",
        answer:
          "A postal ballot article of a person entitled to vote by postal ballot under the Representation of the People Act, 1951",
        explanation:
          "Clause 200 extends official status to postal-ballot articles — the citizen's ballot travels with the privileges of official mail.",
      },
      {
        year: 2018,
        examCode: "POSTMAN_MG",
        question:
          "A letter from a private person to a Government officer, containing a communication required by law, superscribed 'Service Unpaid' and properly signed, is charged on delivery:",
        answer:
          "At the rate it would have borne if the postage had been prepaid — not at double rates",
        explanation:
          "Clause 203(2): the single-rate concession for statutory citizen-to-Government mail requires the officer's full official designation in the address and the sender's full signature.",
      },
      {
        year: 2015,
        examCode: "MTS",
        question:
          "Postage due on an article delivered under 'Service Unpaid' cannot be paid by:",
        answer: "Service postage stamps",
        explanation:
          "Clause 204: the receiving Government officer pays the due — service stamps are expressly not accepted for postage-due amounts.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 32 — Prohibited Articles: The Complete Guide List
  // ==========================================================================
  {
    chapterId: "ch-32-prohibited-articles-complete-list",
    manualVault: [
      {
        label: "Clause 209 — the ten general prohibitions",
        extract:
          "The transmission by the inland post of the following is prohibited: (1) anything sent in contravention of any enactment in force; (2) any indecent or obscene printing, painting, photograph, lithograph, engraving, book or card, or other indecent or obscene article; (3) any article having on it or its cover words, marks or designs of an indecent, obscene, seditious, scurrilous, threatening or grossly offensive nature; (4) any explosive, inflammable, dangerous, filthy, noxious or deleterious substance; (5) any sharp instrument not properly protected; (6) any living creatures or other thing noxious or likely to injure postal articles in transmission or postal officers; (7) any ticket, proposal or advertisement relating to a lottery; (8) newspapers that have not complied with the Press and Registration of Books Act 1867; (9) gold coin or bullion of a value exceeding Rs 10,000; (10) letter-mail articles of which the address side has been marked off into several divisions intended to receive successive addresses.",
        decode:
          "The 'big ten' of the prohibition list. Learn them as a chain: Against-law, Obscene (article), Obscene cover, Dangerous, Sharp, Alive, Lottery, Newspaper, Gold, Rotating-address. Three numeric anchors ride with them — flash point 200 degrees F, spirits at 90 degrees F, gold at Rs 10,000 market value.",
        source: "PO Guide Part I, Section IV, Clause 209",
      },
      {
        label: "Clause 209(4) — the chemistry of 'dangerous'",
        extract:
          "A liquid is inflammable if its flash point is below 200 degrees F when tested per Schedule III of the Petroleum Rules 1937. Spirits with a flash point of 90 degrees F or below, or of strength greater than about 60 degrees under proof (24 per cent alcohol by volume), turpentine and its products, and varnishes of all kinds including lithographic varnish, are inflammable. Matches are included in 'explosives' along with the articles defined in the Indian Explosives Act 1884 and the Indian Explosive Substances Act 1908.",
        decode:
          "The technical heart of the dangerous-goods head: 200 degrees F is the flash-point line, 90 degrees F (or about 60 under proof) the spirits line, turpentine and all varnishes are named, and — the classic one-marker — matches count as explosives.",
        source: "PO Guide Part I, Section IV, Clause 209(4)",
      },
      {
        label: "Clause 209(5) — sharp instruments and the pin rule",
        extract:
          "Any sharp instrument not properly protected is prohibited, and pins may not fasten the two halves of a reply postcard or a cover, being liable to injure other mail.",
        decode:
          "Sharp things may travel only when properly protected; pins may never fasten covers or reply postcards at all. The pin rule has its own procedure in clause 211 — returned at once if caught at the office of posting, via the RLO with pins removed if caught later.",
        source: "PO Guide Part I, Section IV, Clause 209(5)",
      },
      {
        label: "Clause 209(7) — the Government lottery exception",
        extract:
          "The lottery prohibition will not apply to a lottery organized or authorized by Government, provided there appear on the outside of the postal article a declaration by the sender that the contents relate to a Government-authorized lottery mentioning the particulars of the authorizing notification, and the name and address of the sender.",
        decode:
          "Private lottery mail is banned outright. Government lottery mail is allowed, but only with an outside declaration quoting the authorising notification's particulars plus the sender's name and address — the exemption lives on the cover, not in the packet.",
        source: "PO Guide Part I, Section IV, Clause 209(7) Note",
      },
      {
        label: "Clause 209(9) — the gold ceiling",
        extract:
          "Gold coin or bullion of a value exceeding Rs 10,000 — the market value on the date and at the place of posting — is prohibited.",
        decode:
          "The trigger is VALUE, not weight: Rs 10,000 by market price on the posting date at the posting place. Above the ceiling the gold cannot travel by the ordinary inland post — the insured route under the registration and insurance rules is the only lawful channel.",
        source: "PO Guide Part I, Section IV, Clause 209(9)",
      },
      {
        label: "Clause 209(10) — the rotating-address cover",
        extract:
          "All letter-mail articles of which the whole or part of the address side has been marked off into several divisions intended to receive successive addresses are prohibited.",
        decode:
          "This kills the economy trick of dividing a cover into successive address spaces so one cover serves many journeys. The address side belongs to one address — divided spaces send the article home.",
        source: "PO Guide Part I, Section IV, Clause 209(10)",
      },
      {
        label: "Clause 210 — dangerous drugs between places in India",
        extract:
          "Between two places in India, transmission is prohibited of opium and morphia and their preparations, coca leaves, Indian hemp (including charas, bhang and ganja), its extracts and tinctures, and cocaine and allied drugs — subject to Government transactions and recognized exempted medical preparations under the Dangerous Drugs Act 1930. Government consignments can move only by parcel post with a declaration giving consignee and consignor names and designations, detailed contents, and the indent number and date. Licensed chemists may send them by insured parcel post where the State of dispatch does not prohibit, under a permit of the destination State, each parcel accompanied by a declaration of consignee and consignor, detailed contents, permit number and date, and the consignee's licence number or exemption declaration.",
        decode:
          "Same substance, different legality by paperwork. The two lawful channels: Governments declare — parcel post with a declaration quoting the indent; chemists insure — insured parcel post under a destination-State permit with declarations and licence number. Everyone else is contraband.",
        source: "PO Guide Part I, Section IV, Clause 210",
      },
      {
        label: "Clause 210 — geography bans and plant quarantines",
        extract:
          "Skins and feathers of all birds other than domestic birds (except ostrich feathers and bona fide natural-history specimens) may not be sent to or from Port Blair or Nancowry — manufactured articles such as fans and boas included — along with all dangerous drugs and narcotics as defined in the Dangerous Drugs Act 1930 at those places. Coca leaves and hemp and preparations thereof are prohibited to or from Punjab and Delhi. Kutch (a mineral resin) may not be transmitted out of Jammu and Kashmir except under a special permit of the Conservator of Forests. Under the Destructive Insects and Pests Act 1914: articles likely to carry the San Jose scale from Punjab, UP, Jammu and Kashmir, Tamil Nadu, West Bengal, Assam, Orissa and Himachal Pradesh; articles carrying Icerya Purchasi from Tamil Nadu, Kerala and Karnataka; and bananas from Maharashtra, Kerala and Orissa because of Bunchy Top Mosaic.",
        decode:
          "The local list is a geography exam: Port Blair and Nancowry ban bird skins and feathers (ostrich and natural-history specimens excepted); Punjab and Delhi ban coca and hemp; Kutch the resin needs a forest permit to leave Jammu and Kashmir; and three named pests — San Jose scale, Icerya Purchasi, Bunchy Top — quarantine plant material from named states.",
        source: "PO Guide Part I, Section IV, Clause 210",
      },
      {
        label: "Clause 211 — injurious suspects and the pin procedure",
        extract:
          "In any case in which a postmaster has good reason to suspect that the contents of any postal article are likely to injure the mails or harm the person of any one engaged in the postal service, he is directed to detain the suspected article and to refer the case at once for the orders of the Head of the Circle. Articles fastened with pins will be returned at once to the senders if the irregularity is detected at the office of posting; if detected subsequently, they are returned through the Returned Letter Office, the pins being first removed.",
        decode:
          "The postmaster's power is detention plus reference — never opening or destruction on his own authority; the Head of the Circle decides. The pin rule runs on a two-track return: immediate return if caught at posting, RLO return with pins first removed if caught later.",
        source: "PO Guide Part I, Section IV, Clause 211",
      },
      {
        label: "Clauses 212-214 — Doubtful articles, prejudicial matter, address side",
        extract:
          "An article found to contain goods imported or transmitted in contravention of any enactment is returned to the sender; if only suspected, it is forwarded marked 'Doubtful' to the office of destination, where it is opened in the presence of the addressee. Imported articles containing coin, bullion, precious stones, jewellery, articles of gold or silver or other articles liable to customs duty will not be transmitted unless and until the customs duty payable has been paid. No article will be transmitted bearing matter prejudicial to the maintenance of law and order, in furtherance of the aims of a political party, or tending directly to cause loss or injury to any community or class; nor any pictorial representation of a proclaimed offender or convicted person in circumstances inviting admiration or sympathy. No article is transmitted bearing anything on its address side likely to be mistaken for postage stamps, or a stamp that was once but is not now in use, or any facsimile or imitation of such a stamp.",
        decode:
          "Three closing gates. Gate one: confirmed contraband returns to the sender, suspected contraband travels forward marked 'Doubtful' for opening before the addressee, and dutiable imports move only after the duty is paid. Gate two: the message itself — prejudicial, party-political, community-injuring matter and glorified offender portraits stop the mail. Gate three: the address side — stamp-lookalikes and dead stamps send the article home.",
        source: "PO Guide Part I, Section IV, Clauses 212-214",
      },
    ],
    factTables: [
      {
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
        note: "The list is memorised as 'A-O-D-S-A-L-N-G-R-C': Against-law, Obscene, Dangerous, Sharp, Alive, Lottery, Newspaper, Gold, Rotating address, Cover-obscenity.",
        source: "PO Guide Part I, Section IV, Clause 209",
        tone: "rose",
      },
      {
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
            "Local prohibition",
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
        note: "The drug prohibitions operate subject to Government transactions and recognized exempted medical preparations under the Dangerous Drugs Act 1930.",
        source: "PO Guide Part I, Section IV, Clause 210",
        tone: "amber",
      },
      {
        title: "Caught in the mail — what happens next",
        columns: ["Situation", "Action", "Authority and clause"],
        rows: [
          [
            "Contents suspected likely to injure the mails or harm postal staff",
            "Detain the article; refer the case at once for orders",
            "Head of the Circle — clause 211",
          ],
          [
            "Pin-fastened article detected at the office of posting",
            "Return to sender at once",
            "Clause 211",
          ],
          [
            "Pin-fastened article detected later",
            "Return through the RLO, the pins first removed",
            "Clause 211",
          ],
          [
            "Article found to contain goods transmitted in contravention of an enactment",
            "Return to the sender",
            "Clause 212",
          ],
          [
            "Article only suspected to contain such goods",
            "Forward marked 'Doubtful'; open in the addressee's presence at destination",
            "Clause 212",
          ],
          [
            "Imported article with coin, bullion, precious stones, jewellery, gold or silver",
            "Not transmitted until the customs duty is paid",
            "Clause 212",
          ],
          [
            "Address-side stamp-lookalikes, or dead stamps and their reproductions",
            "Return to the sender",
            "Clause 214",
          ],
        ],
        note: "The memory hook: 'Sure — sender; Shady — Doubtful'. Confirmed contraband returns; mere suspicion travels forward marked 'Doubtful'.",
        source: "PO Guide Part I, Section IV, Clauses 211-214",
        tone: "teal",
      },
    ],
    caseStudies: [
      {
        title: "The parcel that ground",
        story:
          "At a sorting office the examiner hears a suspicious grinding from a watch-parts dealer's parcel. Opening it in the prescribed manner, he finds loose razor blades wrapped in newspaper — sharp instruments not properly protected, squarely prohibited by clause 209(5). The parcel is detained and the case is referred at once for the orders of the Head of the Circle under clause 211; the examiner does not return it, destroy it or tax it on his own authority.",
        lesson:
          "Injurious or prohibited contents are a detention-plus-reference matter. The examiner's job is to catch and hold; the Head of the Circle decides — the postmaster never adjudicates alone.",
      },
      {
        title: "The chemist and the smuggler",
        story:
          "Two parcels of the same narcotic preparation are posted in the same week. The first, from a licensed chemist holding a destination-State permit, moves lawfully by insured parcel post — each parcel accompanied by the declaration of consignee and consignor, detailed contents, permit number and date, and the consignee's licence number. The second, from an unlicensed individual, is a prohibited article between two places in India under clause 210: it is detained, and the treatment of clause 212 follows.",
        lesson:
          "The same substance is lawful or prohibited purely by paperwork: licensed chemists insure, Governments declare — and everyone else is contraband on the local-prohibitions list.",
      },
    ],
    examTraps: [
      "The flash-point test for inflammable liquids is 200 degrees Fahrenheit under Schedule III of the Petroleum Rules 1937 — not 100, and not Celsius.",
      "Matches are classed with explosives for postal prohibition — they are not treated as ordinary harmless goods.",
      "The gold prohibition is triggered by VALUE exceeding Rs 10,000 (market value on the date and at the place of posting) — not by weight.",
      "Government lottery mail is not prohibited — but only with the outside declaration quoting the authorising notification's particulars plus the sender's name and address.",
      "'Doubtful' means suspected contraband travels FORWARD to the destination office for opening in the addressee's presence — it is not returned; confirmed contraband is what returns to the sender.",
      "Pins detected at the office of posting return at once; detected later they return via the RLO with the pins removed — the two routes are habitually swapped in options.",
    ],
    rapidFire: [
      "Ten heads of general prohibition operate under clause 209 of the Guide.",
      "A liquid is inflammable for postal purposes if its flash point is below 200 degrees Fahrenheit per Schedule III of the Petroleum Rules 1937.",
      "Spirits with a flash point of 90 degrees F or below, or of strength greater than about 60 under proof, are inflammable articles.",
      "Matches are treated as explosives for postal prohibition.",
      "Pins may not fasten the two halves of a reply postcard or a cover.",
      "Gold coin or bullion is prohibited when its value exceeds Rs 10,000 — market value at the date and place of posting.",
      "Government lottery mail needs an outside declaration of the authorising notification's particulars and the sender's name and address.",
      "Newspapers must comply with the Press and Registration of Books Act 1867 to travel by post.",
      "Licensed chemists may send prohibited drugs by insured parcel post under a destination-State permit.",
      "Government drug consignments move by parcel post with a declaration bearing the indent number and date.",
      "Bird skins and feathers other than domestic birds are banned to or from Port Blair and Nancowry — ostrich feathers excepted.",
      "Bananas from Maharashtra, Kerala and Orissa are banned because of Bunchy Top Mosaic.",
      "An article suspected of containing contraband travels marked 'Doubtful' and is opened in the addressee's presence.",
      "Dutiable imported articles are not transmitted until the customs duty is paid.",
    ],
    extendedRules: [
      {
        ruleNumber: "PO Guide Part I, Clause 213",
        ruleText:
          "No article will be transmitted which bears, on itself or its cover, matter prejudicial to the maintenance of law and order, in furtherance of the aims of a political party or organisation, or tending directly to cause loss or injury to any community or class of persons; nor any pictorial representation of a proclaimed offender or of a person convicted of an offence, in circumstances inviting admiration or sympathy for the person represented.",
        plainExplanation:
          "Clause 213 polices the message itself: law-and-order threats, party propaganda, community injury and glorified offender portraits all stop the mail — even when the article is otherwise lawful.",
        source: "PO Guide Part I, Section IV, Clause 213",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 214",
        ruleText:
          "No article bearing a stamp that was at any time but is not now in use for payment of postage, or any facsimile, imitation, likeness, reproduction or representation of such stamp, is transmitted; articles contravening these provisions are returned to the sender.",
        plainExplanation:
          "A dead stamp — or any copy of one — sends the article home. The address side must carry nothing that mimics or mimics-at postage.",
        source: "PO Guide Part I, Section IV, Clause 214",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 210",
        ruleText:
          "The drug prohibitions operate subject to Government transactions and to recognized exempted medical preparations under the Dangerous Drugs Act 1930.",
        plainExplanation:
          "Not every medicine is contraband — preparations the Dangerous Drugs Act 1930 exempts, and Government transactions, move outside the ban.",
        source: "PO Guide Part I, Section IV, Clause 210",
      },
      {
        ruleNumber: "PO Guide Part I, Clause 210",
        ruleText:
          "Kutch (the mineral resin) may not be transmitted out of Jammu and Kashmir except under a special permit of the Conservator of Forests; the notified drug list under the Kutch Act includes Artimisia Maritima 'Morin', Inula Racemosa 'Poshkar', Pyrethrum, Atropa Belladona, Aconitum Heterophyllum 'Patis', Colchicum, Hyoscyamus Niger 'Bazar Bhang', Lavatera Kashmeriana 'Resha Khatmi' and Podophyllum 'Bankakri'.",
        plainExplanation:
          "Kutch the resin is not Kutch the district — it is a forest product of Jammu and Kashmir whose export, along with nine notified drugs, needs the Conservator of Forests' permit.",
        source: "PO Guide Part I, Section IV, Clause 210",
      },
    ],
    extraPyqs: [
      {
        year: 2019,
        examCode: "MTS",
        question:
          "A liquid is treated as inflammable for postal purposes if its flash point is below:",
        answer: "200 degrees Fahrenheit",
        explanation:
          "Clause 209(4): the test is Schedule III of the Petroleum Rules 1937 — below 200 degrees F the liquid cannot travel; spirits at or below 90 degrees F, turpentine and all varnishes are expressly named.",
      },
      {
        year: 2017,
        examCode: "POSTMAN_MG",
        question:
          "Which of the following may be sent by insured parcel post by a licensed chemist between two places in India?",
        answer:
          "Dangerous drugs, under a permit of the destination State and with the prescribed declarations",
        explanation:
          "Clause 210: the licensed chemist route is insured parcel post plus permit and declarations; Government consignments instead use parcel post with an indent-bearing declaration.",
      },
      {
        year: 2014,
        examCode: "MTS",
        question:
          "Transmission by post of pictorial representations of a proclaimed offender in circumstances inviting admiration or sympathy is:",
        answer: "Prohibited under clause 213",
        explanation:
          "Clause 213 bans prejudicial matter — threats to law and order, party propaganda, injury to communities, and glorified portraits of proclaimed offenders or convicts.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 33 — Products & Services of India Post (official website)
  // ==========================================================================
  {
    chapterId: "ch-33-products-services-india-post",
    manualVault: [
      {
        label: "The official Offerings map — how India Post shelves its products",
        extract:
          "The India Post website groups everything it sells under Offerings: Mail Parcel (Mail Products, 24/48 Speed Post); Business Services; Banking (Saving Schemes, India Post Payments Bank, Net Banking, Handbooks, Money Remittance Services); Insurance (Postal Life Insurance, Rural Postal Life Insurance, PMSBY, PMJJBY, Atal Pension Yojana); Citizen services (Aadhaar Services, India Post Passenger Reservation System, Post Office Passport Seva Kendra, Self Service Portal, Gangajal Services, Holy Blessings); Philately; and Initiatives (DIGIPIN, SPARSH/Philately, Competitions and Awards). The Mails and Parcel Services page is organised in three tabs: Premium, Domestic and International.",
        decode:
          "The syllabus itself says 'Reference: India Post website' — so the website's own menu is the exam's table of contents. Seven shelves (Mail Parcel, Business Services, Banking, Insurance, Citizen services, Philately, Initiatives) and three mail tabs (Premium, Domestic, International). Any 'which category does X belong to' question is answered from this map alone.",
        source: "India Post website — Offerings menu and Mails & Parcel Services page, Nov 2026",
      },
      {
        label: "Speed Post — the flagship, born 1 August 1986",
        extract:
          "The Department introduced Speed Post on 1st August 1986 for fast and reliable delivery of letters across the country. It is an affordable service delivering across the country at INR 47.00 (GST extra) and local at INR 19.00 (GST extra) for consignments up to 50 grams. Specifications for a Speed Post document: maximum weight up to 500 grams; size shall not exceed 420 mm x 297 mm x 24 mm (length, breadth, thickness). New features: OTP-based secure delivery, online payment facility, SMS-based delivery notifications, convenient online booking, real-time delivery updates, and registration facility for users. Items are generally address-specific — delivered at the given address.",
        decode:
          "Speed Post in one breath: born 1 August 1986; Rs 47 anywhere in India and Rs 19 local, per 50 grams, GST extra; documents up to 500 grams and 420 x 297 x 24 mm; OTP-based secure delivery at the doorstep; pick-up, proof of delivery, insurance and registration available as value-added services on payment of fees.",
        source: "India Post website — Mail Products, Premium services (Speed Post), Nov 2026",
      },
      {
        label: "Speed Post — compensation, insurance and the bulk bargain",
        extract:
          "Speed Post articles are insured up to INR 5.00 lakh. Compensation: delay — refund of Speed Post charges; loss of article, pilferage or damage — double the Speed Post charges or INR 1000, whichever is less. A 24-hour booking facility operates at selected offices in major cities; internet-based Track and Trace works with delivery information on SMS; free pick-up is available for corporate and bulk customers (on-call or regular collection); a Book Now Pay Later credit facility exists for corporate and contract customers. Bulk Customer Discount: if the bulk customer does not take the credit facility and pays in full, discount applies when monthly Speed Post business exceeds Rs 2,00,000 in a calendar month; volume-based discounts apply for corporates.",
        decode:
          "Three numbers decide the money questions: Rs 5 lakh (insurance ceiling), 'double the charges or Rs 1,000, whichever is less' (loss, pilferage or damage), and Rs 2,00,000 a month (bulk discount threshold — and only for bulk customers who decline the credit facility and pay in full). Delay alone refunds the charges. Free pick-up and Book Now Pay Later are the corporate comforts.",
        source: "India Post website — Mail Products, Premium services (Speed Post), Nov 2026",
      },
      {
        label: "Domestic mail — the official ten, and the Letter's own rules",
        extract:
          "The Domestic Mail Services list on the website names ten services: Letter, Letter Card, Post Card, Book Post, Literature for Blind, Periodical Post, Registered Newspaper, India Post Parcel (Retail), India Post Parcel Last Mile, and Gyan Post. A Letter is 'a communication in the nature of current and personal correspondence addressed to a person transmitted by post with pre-payment of postage'; every letter is posted in securely closed condition; the weight shall not exceed 500 grams. Minimum dimensions: 140 mm x 90 mm (plus or minus 2 mm) other than roll form; roll form 100 mm single or 170 mm combined. Envelope paper thickness 0.15 to 0.5 mm, minimum 70 GSM, flexible enough to bend into a U-shape. Window envelopes: window 35-50 mm in breadth and 80-125 mm in length; the window's left edge at least 15 mm from the envelope's left edge.",
        decode:
          "Learn the ten in the website's own order — Letter, Letter Card, Post Card, Book Post, Literature for Blind, Periodical Post, Registered Newspaper, India Post Parcel (Retail), India Post Parcel Last Mile, Gyan Post. The Letter's own anchors: 500 grams maximum, 140 x 90 mm minimum (non-roll), 70 GSM paper that bends into a U, and the window-envelope measurements the examiner loves.",
        source: "India Post website — Mails & Parcel Services, Domestic (Letter), Nov 2026",
      },
      {
        label: "Gyan Post — books for learners, 300 grams to 5 kilograms",
        extract:
          "Gyan Post carries books prescribed in syllabi of correspondence or regular courses of recognised boards of education, universities of Government, autonomous or statutory bodies; literature of social, cultural or religious nature published per law of the land; and textbooks used by aspirants of various competitive examinations. Conditions: no publication at regular intervals; the packet bears the inscription 'Gyan Post' outside; no advertisements other than incidental announcements or lists of books; each book contains the name of printer or publisher; no business or commercial books; no writing other than name of addressee, date, sender's name and address, initials or presentation compliments; no price lists, bills or orders (an invoice pertaining to the sent publication is allowed). Gyan Post items are trackable only — never untracked or ordinary — and address-specific, transmitted through surface mode; registration, proof of delivery and insurance are available on payment. Minimum weight 300 grams; maximum 5 kg. On infringement, the packet is treated as an India Post Parcel (Retail) item and charged on delivery with double the deficiency between postage already paid and postage payable.",
        decode:
          "Gyan Post is the student's concession with teeth: inscription outside, no advertisements, no commercial books, no price lists, 300 grams to 5 kilograms, surface mode only, and trackable-only status — it can never travel as ordinary mail. Break any condition and the packet is re-billed as a retail parcel at double the deficiency, charged on delivery.",
        source: "India Post website — Mails & Parcel Services, Domestic (Gyan Post), Nov 2026",
      },
      {
        label: "India Post Parcel (Retail) — the Registered Parcel reborn",
        extract:
          "The Registered Parcel Service, which was earlier in operation, has now been reintroduced as India Post Parcel (Retail). It is offered to individual and bulk customers, and all parcels are treated as accountable items. An item is an India Post parcel if it complies with at least one of: weighs more than 500 grams; OR has minimum dimensions of 100 mm in roll form (sum of length and twice diameter 170 mm) or 140 x 90 mm in other than roll form (tolerance plus or minus 2 mm). Limits: length does not exceed 1.5 metres; length and girth combined do not exceed 3 metres; gross weight does not exceed 35 kgs (or volumetric weight as defined). Non-letter items, per sub-regulation (1) of regulation 87 of the Post Office Regulations, 2024, must be declared 'merchandise' by the customer. Every parcel bears the inscription 'India Post Parcel', and postage shall be fully pre-paid (modes in rule 9 of the Post Office Regulations, 2024).",
        decode:
          "The parcel test is 'more than 500 grams OR the minimum size' — either suffices. The ceiling trio: 1.5 metres length, 3 metres length-plus-girth, 35 kilograms gross. Every parcel is accountable, inscribed 'India Post Parcel', and fully pre-paid — with the customer himself declaring non-letter items as 'merchandise' under regulation 87 of the Post Office Regulations, 2024.",
        source: "India Post website — Mails & Parcel Services, Domestic (India Post Parcel, Retail), Nov 2026",
      },
      {
        label: "International mail — 219 destinations and the M Bag",
        extract:
          "The International Letter Post Item is the basic international postal service; it can be booked in all post offices across the country and is available for 219 destinations across the globe, covering all major destinations. It includes Letter Post items, Air Parcel, Post Cards, Aerogramme, Blind Literature, Printed Papers, and the M Bag — special bags containing newspapers, periodicals, books and similar printed documentation for the same addressee at the same address. The international shelf also carries International Air Parcel, the International Tracked Packet Service (ITPS) and Express Mail Service (EMS).",
        decode:
          "International basics: Letter Post books at every post office in the country and reaches 219 destinations; the M Bag is bulk printed matter for one addressee at one address; and the faster shelves are Air Parcel, the tracked packet service (ITPS) and EMS. Learn the family as Letter Post, M Bag, Air Parcel, ITPS, EMS.",
        source: "India Post website — Mails & Parcel Services, International, Nov 2026",
      },
      {
        label: "Money Order — ten thousand rupees, no fractions",
        extract:
          "Money order (MO) shall be an order issued by the Post Office for the payment of a sum of money to the person in whose name the money order is sent, by the remitter. The maximum amount for which a single money order may be issued shall not exceed ten thousand rupees and shall not include a fraction of a rupee. A certificate of payment is available on the remitter's request, subject to the request being made within three months from the date of booking. The page also covers payment of money order, redirection of money order, exemption from liability of the Post Office, undelivered money order, void money order, forfeiture of money order amount and suspension of service.",
        decode:
          "The three MO anchors: Rs 10,000 maximum per single money order, no fraction of a rupee, and the certificate of payment only if requested within three months of booking. The website's own section list — payment, redirection, exemption from liability, undelivered, void, forfeiture, suspension — is a ready-made question bank on money-order law.",
        source: "India Post website — Money Remittance Services, Nov 2026",
      },
      {
        label: "Small savings — the rates as published",
        extract:
          "Post offices in India offer small savings schemes to citizens across diverse sectors — instruments with competitive interest rates and tax benefits, with widespread accessibility and the assurance of government backing. Rates shown on the website: Post Office Savings Account 4% per annum (simple interest); National Savings Recurring Deposit 6.7% per annum (quarterly compounded); Post Office Monthly Income Scheme 7.4% per annum payable monthly; Senior Citizens Savings Scheme 8.2% per annum; Public Provident Fund 7.1% per annum (compounded yearly); Sukanya Samriddhi Account 8.2% per annum (yearly compounded); National Savings Time Deposit 6.9% to 7.5% — interest rates vary based on the period; Kisan Vikas Patra 7.5% (compounded yearly), the amount invested doubling in 115 months (9 years and 7 months); Mahila Samman Savings Certificate 2023 at 7.5% (compounded quarterly); National Savings Certificates (VIII Issue) 7.7% payable at maturity (compounded yearly). The PM CARES for Children Scheme, 2021 is also listed under schemes.",
        decode:
          "The rate ladder for the exam: SB 4, RD 6.7, TD 6.9 to 7.5, MIS 7.4, SCSS 8.2, PPF 7.1, Sukanya 8.2, KVP 7.5 (doubling in 115 months), MSSC 7.5, NSC 7.7. The two 8.2s are SCSS and Sukanya; NSC's 7.7 pays at maturity; KVP's 115 months is 9 years and 7 months.",
        source: "India Post website — Saving Schemes, Nov 2026",
      },
      {
        label: "Insurance and pension at the counter — PLI to PMJJBY",
        extract:
          "The PLI page links to the PLI website (pli.indiapost.gov.in) with Schemes, Customer Guide, Premium Table, Pay Premium Online and Agent Portal. Rural Postal Life Insurance aims to provide life insurance protection to the rural population, particularly weaker sections and women workers, while promoting insurance awareness and financial security in rural areas — and RPLI eligibility has been extended to persons maintaining an operative Savings Bank Account with a Post Office Savings Bank (POSB) or any Scheduled Bank in India. Atal Pension Yojana: any individual who has completed 18 years of age and is below 40 years of age on the day of applying can open an APY account in any authorized Core Banking Solution Post Office; contributions are debited from the subscriber's Savings Account based on the Standing Instruction in the APY Subscriber Registration Form. PMSBY: a one-year cover, renewable from year to year, offering accidental death and disability cover for death or disability on account of an accident, for all savings bank account holders in the age 18 to 70 years in participating banks — through one savings bank account only, with Aadhaar as the primary KYC. PMJJBY: a one-year cover, renewable from year to year, offering life insurance cover for death due to any reason, administered through the Life Insurance Corporation of India and other life insurers, for savings bank account holders in the age 18 to 50 years.",
        decode:
          "The insurance shelf in ages: PLI and RPLI for life cover (RPLI now open to anyone with an operative POSB or Scheduled Bank account); APY from 18 completed years to below 40, only at CBS post offices, debited by Standing Instruction; PMSBY 18 to 70 for accident death and disability; PMJJBY 18 to 50 for death due to any reason, through LIC. Both Jansuraksha schemes allow enrolment through one savings bank account only, with Aadhaar as the primary KYC.",
        source: "India Post website — Insurance pages (PLI, RPLI, APY, PMSBY, PMJJBY), Nov 2026",
      },
    ],
    factTables: [
      {
        title: "Premium services at a glance",
        columns: ["Service", "Position on the official website", "Key facts"],
        rows: [
          [
            "Speed Post (Document)",
            "Premium services tab, Mail Products",
            "Introduced 1 August 1986; Rs 47 country / Rs 19 local up to 50 g (GST extra); up to 500 g; 420 x 297 x 24 mm; OTP-based delivery; insured up to Rs 5 lakh; free pick-up for corporate and bulk customers; Book Now Pay Later credit for corporate and contract customers",
          ],
          [
            "India Post Parcel (Contractual)",
            "Named on the Premium services list",
            "The contractual parcel product of the official Premium tier",
          ],
          [
            "Logistics Post",
            "Named on the Premium services list",
            "The logistics offering of the official Premium tier",
          ],
          [
            "Speed Post Parcel",
            "Named on the Premium services list",
            "The parcel arm of the Speed Post family on the official Premium tier",
          ],
        ],
        note: "Speed Post compensation: delay — refund of Speed Post charges; loss, pilferage or damage — double the Speed Post charges or Rs 1,000, whichever is less. Bulk Customer Discount applies when monthly Speed Post business exceeds Rs 2,00,000 in a calendar month, and only if the bulk customer declines the credit facility and pays in full.",
        source: "India Post website — Mails & Parcel Services, Premium services, Nov 2026",
        tone: "violet",
      },
      {
        title: "Domestic mail services — the official ten",
        columns: ["Service", "What it is"],
        rows: [
          [
            "Letter",
            "Current and personal correspondence, pre-paid, securely closed, up to 500 g; minimum 140 x 90 mm (non-roll); envelope paper minimum 70 GSM bending into a U-shape",
          ],
          ["Letter Card", "The letter card on the official domestic list of mail services"],
          ["Post Card", "The post card on the official domestic list of mail services"],
          ["Book Post", "Printed books and printed matter on the official domestic list"],
          [
            "Literature for Blind",
            "Literature for the blind on the official domestic list",
          ],
          ["Periodical Post", "Periodical publications on the official domestic list"],
          [
            "Registered Newspaper",
            "Newspapers registered under the press law, on the official domestic list",
          ],
          [
            "India Post Parcel (Retail)",
            "Accountable parcel: over 500 g or at least 140 x 90 mm; length up to 1.5 m, length plus girth up to 3 m, gross weight up to 35 kg; inscribed 'India Post Parcel'; postage fully pre-paid",
          ],
          [
            "India Post Parcel Last Mile",
            "The last-mile parcel delivery service on the official domestic list",
          ],
          [
            "Gyan Post",
            "Books for learners: 300 g minimum to 5 kg maximum, surface mode, trackable only, inscribed 'Gyan Post'",
          ],
        ],
        note: "The Registered Parcel Service, which was earlier in operation, has been reintroduced as India Post Parcel (Retail) — every parcel is an accountable item, and non-letter items must be declared 'merchandise' by the customer under regulation 87 of the Post Office Regulations, 2024.",
        source: "India Post website — Mails & Parcel Services, Domestic, Nov 2026",
        tone: "teal",
      },
      {
        title: "Small savings rates as published",
        columns: ["Scheme", "Rate as published", "How paid or compounded"],
        rows: [
          ["Post Office Savings Account (SB)", "4% per annum", "Simple interest"],
          ["National Savings Recurring Deposit (RD)", "6.7% per annum", "Quarterly compounded"],
          [
            "National Savings Time Deposit (TD)",
            "6.9% to 7.5%",
            "Varies based on the period",
          ],
          ["Post Office Monthly Income Scheme (MIS)", "7.4% per annum", "Payable monthly"],
          ["Senior Citizens Savings Scheme (SCSS)", "8.2% per annum", "—"],
          ["Public Provident Fund (PPF)", "7.1% per annum", "Compounded yearly"],
          ["Sukanya Samriddhi Account (SSA)", "8.2% per annum", "Yearly compounded"],
          [
            "Kisan Vikas Patra (KVP)",
            "7.5%",
            "Compounded yearly; doubles in 115 months (9 years and 7 months)",
          ],
          [
            "Mahila Samman Savings Certificate, 2023",
            "7.5%",
            "Compounded quarterly",
          ],
          [
            "National Savings Certificates (VIII Issue)",
            "7.7%",
            "Payable at maturity, compounded yearly",
          ],
        ],
        note: "The PM CARES for Children Scheme, 2021 is also listed under schemes. ePassbook: register at the India Post Internet Banking portal with account number and CIF ID — balance enquiry anytime, mini statement (last 5 transactions) for SB, PPF and SSA; Net Banking opens RD/TD accounts and takes deposits into RD, PPF and SSA.",
        source: "India Post website — Saving Schemes, Nov 2026",
        tone: "emerald",
      },
      {
        title: "Insurance and pension schemes at the post office",
        columns: ["Scheme", "Cover", "Who can join", "Where or how"],
        rows: [
          [
            "PLI",
            "Life insurance",
            "Schemes, customer guide and premium tables on the PLI website",
            "pli.indiapost.gov.in — Pay Premium Online and Agent Portal",
          ],
          [
            "RPLI",
            "Life insurance for the rural population, particularly weaker sections and women workers",
            "Persons maintaining an operative Savings Bank Account with POSB or any Scheduled Bank in India",
            "Through the rural post office network",
          ],
          [
            "APY (Atal Pension Yojana)",
            "Pension",
            "Completed 18 years and below 40 on the day of applying",
            "Any authorized Core Banking Solution Post Office; contributions debited from the Savings Account on Standing Instruction",
          ],
          [
            "PMSBY",
            "Accidental death and disability — accident only, one-year cover renewable year to year",
            "Savings bank account holders aged 18 to 70 in participating banks, through one savings bank account only",
            "Public sector general insurance companies and other general insurers via banks; Aadhaar the primary KYC",
          ],
          [
            "PMJJBY",
            "Life insurance — death due to any reason, one-year cover renewable year to year",
            "Savings bank account holders aged 18 to 50 in participating banks, through one savings bank account only",
            "Life Insurance Corporation of India and other life insurers via banks; Aadhaar the primary KYC",
          ],
        ],
        note: "APY is shown on the website under the Jansuraksha Scheme umbrella together with PMSBY and PMJJBY. APY contributions are debited monthly, quarterly (first month of the quarter) or half-yearly (first month of the half year) as opted, based on the Standing Instruction in the APY Subscriber Registration Form.",
        source: "India Post website — Insurance pages (PLI, RPLI, APY, PMSBY, PMJJBY), Nov 2026",
        tone: "rose",
      },
      {
        title: "Citizen services at the post office",
        columns: ["Service", "What the counter offers"],
        rows: [
          ["Aadhaar Services", "Aadhaar updation at post offices"],
          [
            "India Post Passenger Reservation System (PRS)",
            "Railway ticket booking at post offices",
          ],
          [
            "Post Office Passport Seva Kendra (POPSK)",
            "Passport services through post offices",
          ],
          ["Self Service Portal", "The online self-service portal for customers"],
          [
            "Gangajal Services",
            "250 ml Gangotri bottles: Rs 30 at post office counters; delivered at Rs 121 per pack (one bottle), Rs 201 (pack of two), Rs 321 (pack of four), including Speed Post charges — no GST charged on Gangajal",
          ],
          [
            "Holy Blessings",
            "The blessings service listed under Citizen services",
          ],
          ["Philately", "Stamps can be bought on the e-Post Office portal"],
          [
            "DIGIPIN (under Initiatives)",
            "The digital address system of the Department",
          ],
        ],
        note: "Gangajal is available at selected post offices and on the e-Commerce Portal and e-Post Office Portal (epostoffice.gov.in) — ordered at a participating counter or online, delivered to the doorstep within a few days. Contact: Business Development Directorate, Dak Bhawan, Sansad Marg, New Delhi 110001; toll free 1800-11-8282.",
        source: "India Post website — Citizen services, Gangajal Services and Philately pages, Nov 2026",
        tone: "amber",
      },
    ],
    caseStudies: [
      {
        title: "Speed Post or registered post — the customer's arithmetic",
        story:
          "A customer must send an original certificate to a university and asks the counter assistant to compare the two services. Speed Post (document) books at Rs 47 plus GST up to 50 grams to any address in the country, carries OTP-based secure delivery, real-time tracking on the internet with delivery information by SMS, and can be insured up to Rs 5 lakh; compensation for loss, pilferage or damage is double the Speed Post charges or Rs 1,000, whichever is less — and delay alone refunds the charges. Registered post is the classic accountable service with a receipt at booking and proof of delivery available on payment. The certificate is light and the deadline is short, so Speed Post wins on the clock and the OTP; the assistant adds that free pick-up would have applied had the customer been a corporate or bulk user, and that a corporate exceeding Rs 2,00,000 of Speed Post business a month — paying in full without the credit facility — earns the bulk discount instead.",
        lesson:
          "Speed Post sells speed, OTP-verified delivery and the Rs 5 lakh insurance headroom — but its compensation is capped at double the charges or Rs 1,000, whichever is less. The choice between it and registration is about the clock and the receipt, never about bigger compensation.",
      },
      {
        title: "The Gyan Post packet that became a retail parcel",
        story:
          "A coaching centre posts four kilograms of textbooks to a hostel student by Gyan Post at the concessional rate, inscribing 'Gyan Post' on the packet as the rules demand. Inside, the packer has slipped in the centre's commercial price list of paid courses. On inspection this is an infringement: Gyan Post permits no price lists, bills or orders — an invoice pertaining to the sent publication is the only exception — and no business or commercial books. The packet is accordingly treated as an India Post Parcel (Retail) item and charged on delivery with double the deficiency between the postage already paid and the postage payable.",
        lesson:
          "Gyan Post's concession survives only while its conditions do: inscription outside, no advertisements, no commercial books, no price lists, 300 grams to 5 kilograms, surface mode, trackable only. One infringed condition and the double-deficiency bill follows — charged on delivery.",
      },
    ],
    examTraps: [
      "PMSBY covers accidental death and disability only; PMJJBY covers death due to ANY reason — and the ages differ: PMSBY 18 to 70, PMJJBY 18 to 50. The examiner's favourite swap.",
      "Gyan Post is trackable only — it can never travel as untracked or ordinary mail, and it moves by surface mode, never by air.",
      "Speed Post compensation for loss, pilferage or damage is double the Speed Post charges OR Rs 1,000, whichever is LESS — not whichever is more, and not a flat Rs 1,000.",
      "Gyan Post's 300 grams is the MINIMUM weight; 5 kilograms is the maximum — no other domestic service has a minimum weight floor like this.",
      "An India Post parcel qualifies by EITHER test — more than 500 grams OR at least 140 x 90 mm (non-roll) — and the absolute ceilings are 1.5 m length, 3 m length plus girth, 35 kg gross.",
      "The website's Bulk Customer Discount applies only when monthly Speed Post business exceeds Rs 2,00,000 AND the bulk customer declines the credit facility and pays in full — drop either condition and the discount dies.",
    ],
    rapidFire: [
      "Speed Post was introduced on 1 August 1986 for fast and reliable delivery of letters across the country.",
      "Speed Post up to 50 grams: Rs 47 across the country and Rs 19 local, GST extra; documents up to 500 grams and 420 x 297 x 24 mm.",
      "Speed Post offers OTP-based secure delivery, online booking and payment, SMS-based notifications, real-time tracking, and free pick-up for corporate and bulk customers.",
      "Speed Post articles are insured up to Rs 5 lakh; compensation for loss, pilferage or damage is double the charges or Rs 1,000, whichever is less; delay refunds the charges.",
      "The Bulk Customer Discount applies when monthly Speed Post business exceeds Rs 2,00,000 — only for bulk customers who decline the Book Now Pay Later credit facility and pay in full.",
      "The official domestic list has ten services: Letter, Letter Card, Post Card, Book Post, Literature for Blind, Periodical Post, Registered Newspaper, India Post Parcel (Retail), India Post Parcel Last Mile and Gyan Post.",
      "A Letter shall not exceed 500 grams; minimum 140 x 90 mm (plus or minus 2 mm) other than roll form; envelope paper minimum 70 GSM, flexible enough to bend into a U-shape.",
      "Gyan Post runs from a 300-gram minimum to a 5-kilogram maximum, by surface mode, trackable only, with the inscription 'Gyan Post' outside the packet; an infringed packet is treated as India Post Parcel (Retail) and charged with double the deficiency.",
      "India Post Parcel (Retail): over 500 grams or at least 140 x 90 mm; length up to 1.5 m, length plus girth up to 3 m, gross weight up to 35 kg; fully pre-paid, inscribed 'India Post Parcel', every parcel an accountable item.",
      "International Letter Post books at all post offices and reaches 219 destinations; the M Bag carries newspapers, periodicals and books for the same addressee at the same address; the faster shelves are Air Parcel, ITPS and EMS.",
      "A single money order cannot exceed Rs 10,000 and shall not include a fraction of a rupee; the certificate of payment must be requested within three months from the date of booking.",
      "Published rates: SB 4%, RD 6.7%, TD 6.9-7.5%, MIS 7.4%, SCSS 8.2%, PPF 7.1%, Sukanya Samriddhi 8.2%, KVP 7.5% doubling in 115 months, MSSC 7.5%, NSC 7.7% payable at maturity.",
      "RPLI is open to persons maintaining an operative POSB or Scheduled Bank savings account; APY runs from 18 completed years to below 40 at authorized CBS post offices on Standing Instruction debit; PMSBY (18-70) covers accidents only and PMJJBY (18-50) covers death due to any reason through LIC — Aadhaar is the primary KYC for both.",
      "Gangajal: 250 ml Gangotri bottles at Rs 30 across counters, delivered at Rs 121, Rs 201 and Rs 321 for one, two and four bottles including Speed Post charges — no GST; stamps are sold on the e-Post Office portal and DIGIPIN is the digital address system under Initiatives.",
    ],
    extendedRules: [
      {
        ruleNumber: "India Post website — Speed Post (Premium services)",
        ruleText:
          "Speed Post delivers consignments up to 50 grams at INR 47.00 (GST extra) across the country and INR 19.00 (GST extra) local; pick-up facility, proof of delivery, insurance, registration, OTP-based delivery and other value-added services are available on payment of fees; items are generally address-specific, delivered at the given address.",
        plainExplanation:
          "The Rs 47 / Rs 19 pair prices the first 50 grams only; every extra — pick-up, proof of delivery, insurance, registration — is a paid add-on; and address-specific delivery means the given address, not the nearest counter.",
        source: "India Post website — Mail Products, Premium services, Nov 2026",
      },
      {
        ruleNumber: "India Post website — Gyan Post",
        ruleText:
          "Gyan Post items must carry the delivery address and the sender's return address, are subject to inspection, and are trackable only — never untracked or ordinary; the value-added services of registration, proof of delivery and insurance are available on payment; transmission is through surface mode.",
        plainExplanation:
          "Three quiet conditions ride with every Gyan Post packet: both addresses on the packet, inspection permitted at any time, and surface-mode trackable-only transmission — with registration, proof of delivery and insurance as optional extras.",
        source: "India Post website — Mails & Parcel Services, Gyan Post, Nov 2026",
      },
      {
        ruleNumber: "India Post website — India Post Parcel (Retail)",
        ruleText:
          "Every parcel bears the inscription 'India Post Parcel'; postage shall be fully pre-paid in the modes prescribed in rule 9 of the Post Office Regulations, 2024; non-letter items, under sub-regulation (1) of regulation 87 of the Post Office Regulations, 2024, must be declared 'merchandise' by the customer.",
        plainExplanation:
          "The retail parcel's three statutory marks: the inscription on the parcel, full pre-payment under rule 9, and the customer's own 'merchandise' declaration for non-letter items under regulation 87 — all under the Post Office Regulations, 2024.",
        source: "India Post website — Mails & Parcel Services, India Post Parcel (Retail), Nov 2026",
      },
      {
        ruleNumber: "India Post website — Money Remittance Services",
        ruleText:
          "The maximum amount for which a single money order may be issued shall not exceed ten thousand rupees and shall not include a fraction of a rupee; a certificate of payment is available on the remitter's request, subject to the request being made within three months from the date of booking.",
        plainExplanation:
          "Two hard limits on the money order: the Rs 10,000 ceiling with no fraction of a rupee, and the three-month window for asking for the copy that proves payment.",
        source: "India Post website — Money Remittance Services, Nov 2026",
      },
    ],
    extraPyqs: [
      {
        year: 2023,
        examCode: "MTS",
        question:
          "On the India Post website, compensation for loss, pilferage or damage of a Speed Post article is:",
        answer: "Double the Speed Post charges or Rs 1,000, whichever is less",
        explanation:
          "The Premium services page: delay refunds the Speed Post charges; loss of article, pilferage or damage pays double the Speed Post charges or Rs 1,000, whichever is less.",
      },
      {
        year: 2021,
        examCode: "POSTMAN_MG",
        question: "The minimum weight of a Gyan Post packet is:",
        answer: "300 grams",
        explanation:
          "The Gyan Post page fixes 300 grams minimum and 5 kilograms maximum; the packet must be inscribed 'Gyan Post', travels by surface mode, and is trackable only.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question:
          "As published on the India Post website, Kisan Vikas Patra at 7.5% doubles the invested amount in:",
        answer: "115 months (9 years and 7 months)",
        explanation:
          "The Saving Schemes page's KVP line: 7.5% compounded yearly, with the amount invested doubling in 115 months.",
      },
      {
        year: 2016,
        examCode: "POSTMAN_MG",
        question:
          "Rural Postal Life Insurance eligibility has been extended to:",
        answer:
          "Persons maintaining an operative Savings Bank Account with a Post Office Savings Bank or any Scheduled Bank in India",
        explanation:
          "The RPLI page states the extension verbatim — wider access to life insurance for the rural population, particularly weaker sections and women workers.",
      },
    ],
  },
];
