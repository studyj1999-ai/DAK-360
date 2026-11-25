/**
 * DAK 360 — Chapter 28 — Business Hours, Night & Mobile Post Offices
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium v2 chapter file, written to the PLAYBOOK standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the syllabus topic's own arc — the graded counter timetable
 *      first (Clause 5), then the two special facilities that sit on top of it
 *      (Clause 3 night post offices, Clause 4 mobile post offices), then the
 *      Sunday and holiday regime (Clauses 7 and 8).
 *   2. Enrichment material (every Manual Vault extract, all three fact
 *      tables — carried by the chapter's three diagrams — both case studies,
 *      every exam trap and the rapid-fire lines) is WOVEN into the exact
 *      clause it explains; the study pack adds no new matter beyond PYQs.
 *   3. The 1985 Guide is the only source for this chapter's regime; its
 *      figures are the exam's figures and are presented as printed.
 *
 * Facts policy: every figure below (8:30 PM, 7:00 PM, 6:00 PM, 10:00 to
 * 17:00, 3 PM, 1 PM, five hours, twelve cities, eleven plus five holidays)
 * is printed in PO Guide Part I, Section I, or carried verbatim in the
 * chapter's enrichment. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Not every post office stays open all day for every kind of work. The Guide builds a graded timetable for the counters of principal offices — the stamp counter all day, the registration counter about six to seven hours, the money order and Savings Bank counter about five — and then layers two special facilities on top of it: the night post office, an ordinary office whose hours the Director-General may stretch to 8:30 PM, Sundays included, and the mobile post office, a van that tours a city on a published schedule. One rule switches nearly everything off on Sundays and Post Office holidays, and another fixes the eleven compulsory holidays plus five circle-wise days.",
  why: "Post offices serve two publics with two clocks: office-goers who reach the counter only after six, and businesses that must catch the overnight mail — but keeping every office open late would waste staff and invite risk. The timetable therefore follows public convenience and the mail timings of each town, and the exams return to its numbers year after year.",
  example: "A Bangalore engineer finishes work at 7 PM on a Saturday and remembers his mother's birthday is tomorrow. His suburban sub office shut its registered counter at 3 PM, but the city's night post office is still open: he books the registered letter at 8:10 PM and it catches the overnight mail. The same evening a Madras trader misses his office's last clearance and runs instead to the mobile post office van on its evening round — while in a village nearby, the E.D. Branch Office has already shut after five hours, the maximum allowed for an extra-departmental agent.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the graded counter timetable (Clause 5)
  // ==========================================================================
  {
    heading: "Business hours",
    source: "Syllabus topic · PO Guide Part I, Section I, Clause 5",
    blocks: [
      {
        kind: "para",
        text: "The counter day is a graded timetable, not one flat window. At every Post Office and RMS Office the hours of business with the public and the times of mail delivery and dispatch are conspicuously notified, the hours are fixed around local convenience and the arrival and departure of the mails, and all counter work stops precisely at the latest hour fixed. Heavier counters keep shorter hours than the stamp counter — and an office run by an extra-departmental agent keeps the shortest hours of all.",
      },
      {
        kind: "quote",
        label: "Clause 5(i) — the master rule on business hours",
        text: "The hours of business with the public and the times of mail delivery and dispatch are conspicuously notified at every Post Office and RMS Office. The hours are fixed with regard to local convenience and the arrival and departure timings of the mails, and all work at the Post Office counters is stopped precisely at the latest hours fixed.",
        decode: "Every office displays its timetable publicly on a board. The timetable is not arbitrary — it is built around when the mails arrive and depart in that town, because the counter must close before the mail leaves. And when the counter closes, it closes exactly: 'stopped precisely' is the phrase examiners lift straight into questions.",
        source: "PO Guide Part I, Section I, Clause 5(i)",
      },
      {
        kind: "concept",
        title: "Who fixes the hours — and why they differ from town to town",
        lead: "The authority behind the timetable, and the logic it follows",
        body: [
          "The working hours of post offices are generally fixed by the Head of the Circle, according to the timings laid down in clause 5. The hours of one town therefore need not match another's: what matters is when that town's mails arrive and depart, and what suits its public.",
          "Two duties follow from the master rule. The office must notify its hours and its mail timings conspicuously — the public is entitled to read them. And the staff must stop all counter work precisely at the latest hour fixed; business is never allowed to drift past the notified closing time.",
        ],
        points: [
          "Hours fixed by — the Head of the Circle, per clause 5 timings",
          "Fixed with regard to — local convenience and mail arrival and departure timings",
          "Displayed — conspicuously at every Post Office and RMS Office",
          "Counter work — stopped precisely at the latest hour fixed",
        ],
        source: "PO Guide Part I, Section I, Clauses 3(i) and 5(i)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The three counter bands of a principal office",
        lead: "The stamp counter runs all day; the money counters run shorter",
        body: [
          "In principal Post Offices the business hours are graded by how heavy the counter's work is. The reference and enquiry counter — which also sells postage stamps and stationery and grants certificates of posting — stays open during the entire working hours of the office. The counter for booking registered and insured articles, value-payable articles, parcels and telegraphic money orders keeps about six to seven hours on weekdays, and on Saturdays usually about five hours, stopping at 3 PM.",
          "The counter for the issue of money orders, sale and payment of postal orders, Savings Bank and Post Office Certificate transactions and payment of telephone bills keeps about five hours on weekdays, and on Saturdays about three hours, stopping at 1 PM. The clause's Note adds a shadow rule: window delivery of registered, insured and V.P. articles, and payment of money orders at the window, is usually attended to between the hours fixed for booking the respective classes of articles — the delivery window follows the booking window of its own class.",
        ],
        points: [
          "Enquiries, stamps, certificates of posting — the entire working hours",
          "Registered, insured, V.P., parcels, TMO booking — about 6-7 hours; Saturdays about 5, stopping 3 PM",
          "Money orders, postal orders, Savings Bank, certificates — about 5 hours; Saturdays about 3, stopping 1 PM",
          "Window delivery of an article — between the booking hours fixed for that class",
        ],
        source: "PO Guide Part I, Section I, Clause 5(i) with its Note",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch28-counter-hours" },
      {
        kind: "concept",
        title: "The five-hour ceiling — offices run by extra-departmental agents",
        lead: "Clause 5(ii): a maximum, not a standard",
        body: [
          "Post Offices in charge of extra-departmental agents — the village-level offices of the network — are kept open for a maximum period of five hours only. The figure is a ceiling, not a norm: a departmental office in a town may run much longer, but the extra-departmental office can never be kept open beyond five hours a day.",
          "This is one of the most repeated one-mark facts of the whole section, and the examiner's phrasing is deliberate: 'a maximum period of five hours only'. Both words carry the mark — maximum, and only.",
        ],
        points: [
          "E.D.-run offices — maximum five hours a day, every day of the week",
          "A ceiling, not a standard period — departmental offices face no such cap",
        ],
        source: "PO Guide Part I, Section I, Clause 5(ii)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Beyond the office counter — RMS offices and the late-fee window",
        lead: "Clause 5(iii) and (iv): where business continues after hours",
        body: [
          "Most stationary RMS offices do a notified slice of counter work — the booking of registered articles of the letter mail, registered newspaper articles, and the sale of postage stamps and stationery. The hours are notified at each office, and the list of RMS offices doing such post office work is printed in Part III of the Guide.",
          "Beyond the normal scheduled hours, facilities are provided at all important offices for the posting of correspondence and the booking of registered letters, for a limited period, on payment of a late fee. The rates of the late fee are indicated in the Appendix to the Part — the fee is the price of catching a mail your own counter has already closed for.",
        ],
        points: [
          "Stationary RMS offices — registered letter mail, newspaper articles, stamps and stationery, in notified hours",
          "List of RMS offices doing post office work — Part III of the Guide",
          "Important offices — late posting and late registered booking on payment of a late fee",
          "Late-fee rates — printed in the Appendix to this Part",
        ],
        source: "PO Guide Part I, Section I, Clause 5(iii)-(iv)",
        origin: "book",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — Night Post Offices (Clause 3)
  // ==========================================================================
  {
    heading: "Night post offices",
    source: "Syllabus topic · PO Guide Part I, Section I, Clause 3",
    blocks: [
      {
        kind: "para",
        text: "A night post office is not a separate class of office — it is an ordinary post office whose clock has been stretched by the highest authority in the Department. The Head of the Circle fixes ordinary hours under clause 5; the Director-General alone may extend them up to 8:30 PM and keep the office open on Sundays as well. The extension is lean: a short menu of transactions, two inner cut-offs inside the evening, and a bare single shift on Sundays and holidays.",
      },
      {
        kind: "quote",
        label: "Clause 3 — creation of a night post office and its evening menu",
        text: "The Director-General may extend the working hours of any post office up to 8:30 P.M. and keep them open on Sundays as well. Such post offices will be termed 'night post offices' and will transact those transactions which have been authorized by the Director-General in this behalf. During the extended hours, these post offices will generally book registered articles including V.P. articles, issue T.M.O.s, and sell I.P.O.s and postage stamps. Deposits into Savings Bank Account and sale of cash certificates will be available up to 7.00 p.m. on week days only. Payment of T.M.O.s will also be effected up to 6 p.m.",
        decode: "Two things change when an office becomes a night post office: the day stretches to 8:30 PM, and the office works on Sundays. But the extension is not all-services — booking runs to 8:30 PM, Savings Bank deposits stop at 7 PM on weekdays, and TMO payment stops at 6 PM. Learn the ladder in the card below; examiners quote its three hours in a single question.",
        source: "PO Guide Part I, Section I, Clause 3(i)-(ii)",
      },
      {
        kind: "definition",
        term: "Night post office",
        text: "An ordinary post office whose working hours the Director-General has extended up to 8:30 PM, kept open on Sundays as well, transacting during the extended hours the business the Director-General has authorized. Night post offices are indicated in the List of Post Offices published as Part III of the Guide.",
        source: "PO Guide Part I, Section I, Clause 3",
      },
      {
        kind: "concept",
        title: "The evening ladder — 8:30 open, 7:00 save, 6:00 pay",
        lead: "The three hours of a night post office, inner cut-offs included",
        body: [
          "The extended evening offers a lean menu: booking of registered articles including V.P. articles, issue of telegraphic money orders, and sale of Indian Postal Orders and postage stamps. That menu runs to the 8:30 PM ceiling.",
          "Two transactions close earlier than the counter itself. Deposits into Savings Bank accounts and the sale of cash certificates are available only up to 7:00 PM, and on week days only — a Sunday-evening deposit is refused even inside working hours. Payment of T.M.O.s stops at 6:00 PM. The ladder reads: 8:30 open, 7:00 save, 6:00 pay.",
        ],
        points: [
          "Counter business — registered and V.P. booking, TMO issue, IPO and stamp sale, up to 8:30 PM",
          "Savings Bank deposits and cash certificates — up to 7:00 PM, week days only",
          "TMO payment — up to 6:00 PM",
        ],
        source: "PO Guide Part I, Section I, Clause 3(ii)",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch28-night-office-evening" },
      {
        kind: "quote",
        label: "Clause 3(iii) — Sundays and holidays at a night post office",
        text: "On Sundays and National Holidays as well as other P.O. holidays the night Post Offices function and observe restricted working hours. These offices work for one shift only from 10:00 to 17.00 hours. The delivery functions of the offices are entirely suspended as well as the payment of Money Orders and Saving Banks and post office Certificates are also suspended on these days.",
        decode: "The night post office is the one office that works at all on a Sunday — but it works a single shift, 10 AM to 5 PM, and inside that shift three functions stand suspended: delivery, money-order payment, and Savings Bank and certificate work. Learn it as '10-to-5, no D, no M, no S'.",
        source: "PO Guide Part I, Section I, Clause 3(iii)",
      },
      {
        kind: "concept",
        title: "The bare Sunday shift — 10 to 5, no D, no M, no S",
        lead: "Restricted working hours, with three functions switched off",
        body: [
          "On Sundays, National Holidays and other Post Office holidays the night post office does not close — every other office does — but it shrinks to one shift, from 10:00 to 17:00 hours. The word 'restricted' is the operative one: the office functions, yet delivery functions are entirely suspended, and so are the payment of money orders and all Savings Bank and Post Office Certificate work.",
          "The logic is practical. A single shift cannot run delivery rounds, and the cash-heavy counters are not opened for a shortened day. The examiner's phrasing turns on both halves: how many shifts (one), which hours (10:00 to 17:00), and what is suspended (delivery, money orders, Savings Bank and certificates).",
        ],
        points: [
          "Working — one shift only, 10:00 to 17:00 hours",
          "Delivery functions — entirely suspended",
          "Money-order payment — suspended",
          "Savings Bank and Post Office Certificates — suspended",
        ],
        source: "PO Guide Part I, Section I, Clause 3(iii)",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the 8:10 PM court deadline",
        text: "An advocate in Bangalore must get a typed appeal posted before tomorrow's mail. It is Saturday evening, 7:45 PM. His suburban sub office shut its registered counter at 3 PM. He drives to the city's night post office — created by the Director-General's extension — and books the registered article at 8:10 PM, inside the 8:30 PM limit. Had he also wanted to make a Savings Bank deposit, the counter would have refused him: SB deposits stop at 7 PM, and on weekdays only. Lesson: the night post office extension is not an all-services extension — the ladder '8:30 open, 7:00 save, 6:00 pay' decides what a late customer can actually transact.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The two night-post-office traps",
        text: "First, the authority swap: hours up to 8:30 PM are extended by the Director-General — the Head of the Circle only fixes the normal hours under clause 5. Options that credit the Head of the Circle with the 8:30 PM extension are wrong. Second, the Sunday shift: night post offices do work on Sundays, but in one shift (10:00 to 17:00) with delivery, money-order payment and Savings Bank work suspended — never full hours, never those three functions.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — Mobile Post Offices (Clause 4)
  // ==========================================================================
  {
    heading: "Mobile post offices",
    source: "Syllabus topic · PO Guide Part I, Section I, Clause 4",
    blocks: [
      {
        kind: "para",
        text: "The mobile post office is the third answer to the late customer: not an office with stretched hours, but a van that brings the counter to different areas of a city at different timings, according to a fixed schedule. Where the night post office keeps one place open late, the mobile post office spreads a thin, scheduled facility across a whole city — and, unlike the night office, it rests on Sundays and postal holidays.",
      },
      {
        kind: "quote",
        label: "Clause 4 — Mobile Post Offices, as printed",
        text: "Mobile Post Offices are functioning at Bombay, Calcutta, Delhi, Madras, Ahmedabad, Nagpur, Hyderabad, Bangalore, Kanpur, Poona, Jaipur and Bhilai Industrial Township. These Mobile Post Offices are intended to provide the facility of late posting in the different areas of the cities at different timings according to a fixed schedule (excluding insured and V.P.). These offices remain closed on Sundays and Postal Holidays. The Mobile Post Offices sell stamps and Postal stationery, grant certificate of posting, book surface and air mail registered articles of the letter mail (excluding insured and V.P.) and air parcels besides accepting unregistered articles of the letter mail for dispatch. The mobile Post Offices at Madras and Nagpur are also permitted to book money orders.",
        decode: "Twelve cities ran these vans, each on its own published schedule. The van's menu is deliberately light — stamps and stationery, certificates of posting, registered letter mail (surface and air) and air parcels, plus unregistered letter mail for dispatch — and insured and value-payable articles are expressly barred. Only the Madras and Nagpur vans booked money orders, and the vans observe no working on Sundays and postal holidays.",
        source: "PO Guide Part I, Section I, Clause 4",
      },
      {
        kind: "concept",
        title: "A van on a published schedule — the twelve cities",
        lead: "Clause 4's own list, learnt as one roll-call",
        body: [
          "The Guide names the mobile post offices city by city: Bombay, Calcutta, Delhi, Madras, Ahmedabad, Nagpur, Hyderabad, Bangalore, Kanpur, Poona, Jaipur and Bhilai Industrial Township — twelve in all. The count is asked as often as the names.",
          "The principle matters more than the geography: the vans exist to provide the facility of late posting in different areas of the cities at different timings, according to a fixed schedule. A trader who misses his office's last clearance can still meet the van on its evening round, and the schedule — not the clock — decides where the facility is available at any hour.",
        ],
        points: [
          "Twelve cities — from Bombay to Bhilai Industrial Township",
          "Different areas, different timings — one fixed published schedule",
          "Closed on Sundays and postal holidays",
        ],
        source: "PO Guide Part I, Section I, Clause 4",
        origin: "book",
      },
      {
        kind: "definition",
        term: "Mobile post office",
        text: "A van-mounted post office providing the facility of late posting in different areas of a city at different timings according to a fixed schedule, transacting a light menu of business — stamps and stationery, certificates of posting, surface and air registered letter mail and air parcels — and remaining closed on Sundays and postal holidays.",
        source: "PO Guide Part I, Section I, Clause 4",
      },
      {
        kind: "concept",
        title: "The mobile menu — what the van takes and what it refuses",
        lead: "Registered letter mail yes; insured and value-payable never",
        body: [
          "The van sells postage stamps and postal stationery, grants certificates of posting, books surface and air mail registered articles of the letter mail and air parcels, and accepts unregistered articles of the letter mail for dispatch. The menu is written narrowly on purpose: a moving counter cannot hold valuables or cash beyond a minimum.",
          "Two exclusions are printed twice in the clause — insured and value-payable articles are barred from the mobile office. Registered letter mail is accepted; 'registered' does not mean 'insured', and the examiner tests exactly that distinction. The single cash exception: the mobile post offices at Madras and Nagpur were also permitted to book money orders.",
        ],
        points: [
          "Sells — stamps and postal stationery",
          "Grants — certificates of posting",
          "Books — surface and air registered letter mail, and air parcels",
          "Accepts — unregistered letter mail for dispatch",
          "Refuses — insured and value-payable articles; money orders except at Madras and Nagpur",
        ],
        source: "PO Guide Part I, Section I, Clause 4",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the mobile van that could not take the insured parcel",
        text: "A Madras merchant reaches the Mobile Post Office van on its evening round carrying two articles: a registered letter and an insured parcel. The counter assistant accepts the registered letter — surface and air registered letter mail is on the van's menu — but refuses the insured parcel, because insured and value-payable articles are expressly excluded from mobile offices. On the same visit the merchant could have booked a money order: Madras is one of the two vans, with Nagpur, permitted to do so. Lesson: the mobile menu equals stamps and stationery, certificates of posting, registered letter mail and air parcels — with money orders only at Madras and Nagpur, and insured and V.P. articles never.",
      },
      { kind: "diagram", diagramId: "ch28-three-late-channels" },
      {
        kind: "callout",
        tone: "exam",
        title: "The mobile-office traps",
        text: "Registered is not insured: registered letter mail (surface and air) and air parcels are booked at a mobile office; insured and value-payable articles are never booked there. Money orders were booked only by the Madras and Nagpur vans. And on Sundays the two facilities are opposites — the night post office works its one shift, the mobile post office stays closed with every other office.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — Sundays and Post Office holidays (Clauses 7-8)
  // ==========================================================================
  {
    heading: "Sundays and Post Office holidays",
    source: "Syllabus topic · PO Guide Part I, Section I, Clauses 7-8",
    blocks: [
      {
        kind: "para",
        text: "The default on Sundays and Post Office holidays is shutdown: apart from the night post offices, no office and no mobile post office transacts business with the public, no street letter box is cleared and no mail is delivered. What keeps the post alive on those days is a short list of exceptions — the late-fee channel, the registered newspaper privilege, limited RMS counter work, and the telegraph branches of combined offices. Clause 8 then fixes the calendar itself: eleven compulsory holidays, plus five more that vary circle by circle.",
      },
      {
        kind: "quote",
        label: "Clause 7 — Sundays and P.O. holidays, the rule and its exceptions",
        text: "Except the Night Post Offices all post offices and Mobile Post Offices are generally closed on Sundays and P.O. Holidays and no business is transacted with the public. There is also no clearance of street letter post boxes and no delivery of mails on such days. Facilities are provided for the posting of letters on which the prescribed late fee is paid during certain specific hours in the letter boxes at RMS offices and at selected offices. Such postings can also be made in the letter boxes of the mail vans of R.M.S. Sections. Machine franked articles should not be posted either in the Post Office letter box or the mail van letter box. Registered newspapers and packets of registered newspapers are accepted on Sundays and P.O. holidays without payment of any late fee in Press Sorting Offices, R.M.S. offices and at Night Post Offices.",
        decode: "Closure means closure — no counter business, no street-box clearance, no delivery. The exceptions run largely through the late-fee channel and the newspaper privilege, both listed in the card below. Note the one negative rule inside the exception: machine-franked articles never go into a post office or mail-van letter box, not even during the late-fee hours.",
        source: "PO Guide Part I, Section I, Clause 7(a)-(c)",
      },
      {
        kind: "concept",
        title: "The Sunday default — and the four safety valves",
        lead: "Clause 7's closure rule, with everything that still works",
        body: [
          "Except the night post offices, all post offices and mobile post offices are generally closed on Sundays and Post Office holidays. No business is transacted with the public, there is no clearance of street letter post boxes and no delivery of mails. The shutdown is total — which is exactly why the four exceptions below are examined so closely.",
          "First, letters on which the prescribed late fee is paid may be posted during specific hours in the letter boxes at RMS offices and at selected offices, and in the letter boxes of mail vans of RMS sections — but never machine-franked articles, which must not be posted either in a post office letter box or a mail-van letter box. Second, registered newspapers and packets of registered newspapers are accepted without any late fee at Press Sorting Offices, RMS offices and night post offices. Third, RMS offices generally sell stamps and postal stationery, grant certificates of posting and book registered articles on payment of the usual late fee during specified hours. Fourth, postage stamps, postcards, inland letters and envelopes are also sold at the telegraph branches of combined post and telegraph offices, during the hours those branches are open to the public.",
        ],
        points: [
          "Default — no public business, no street-box clearance, no delivery",
          "Late-fee letters — RMS and selected office boxes, and mail-van boxes; never machine-franked",
          "Registered newspapers — free of late fee at Press Sorting Offices, RMS offices and night post offices",
          "RMS counters — stamps, certificates of posting, registered booking, against the usual late fee",
          "Combined offices — stamps, postcards, inland letters and envelopes at the telegraph branch",
        ],
        source: "PO Guide Part I, Section I, Clause 7(a)-(d) with Note 1",
        origin: "book",
      },
      {
        kind: "quote",
        label: "Clause 8 — the Post Office holiday list, as printed",
        text: "The following holidays are observed as Post Office holidays: (1) Republic Day (26th January); (2) Independence Day (15th August); (3) Mahatma Gandhi's Birthday (2nd October); (4) Idul-Zuha (Bakr-Id); (5) Muharram; (6) Idul-Fitr; (7) Good Friday (Friday before Easter Sunday); (8) Christmas Day (25th December); (9) Budha Purnima; (10) Guru Nanak Birthday; (11) Mahavir Jayanti. In addition the post offices observe post office holidays on 5 other days which vary from circle to circle.",
        decode: "Eleven fixed holidays — three national dates and eight religious observances — plus five more days each Circle chooses for itself, so the full calendar varies circle-wise. Anchor the dated trio first: 26 January, 15 August, 2 October. Questions otherwise turn on the counts (11 and 5) and on which festivals appear in the list.",
        source: "PO Guide Part I, Section I, Clause 8",
      },
      {
        kind: "concept",
        title: "Eleven fixed holidays — plus five circle days",
        lead: "The calendar the examiner counts",
        body: [
          "The three national dates carry their dates with them — Republic Day on 26 January, Independence Day on 15 August, Mahatma Gandhi's Birthday on 2 October — and they are the most tested. The remaining eight fixed holidays are religious observances: Idul-Zuha (Bakr-Id), Muharram, Idul-Fitr, Good Friday, Christmas Day, Budha Purnima, Guru Nanak Birthday and Mahavir Jayanti.",
          "On top of the eleven, the post offices in each Circle observe five other holidays as notified by the Circle concerned. The full holiday calendar therefore varies circle-wise — a question about 'total holidays' must be read carefully for whether it means the fixed eleven or the circle-wise five.",
        ],
        points: [
          "Dated trio — 26 January, 15 August, 2 October",
          "Eight religious observances — from Bakr-Id to Mahavir Jayanti",
          "Plus five — holidays notified circle by circle",
        ],
        source: "PO Guide Part I, Section I, Clause 8",
        origin: "book",
      },
      { kind: "stats" },
      {
        kind: "callout",
        tone: "exam",
        title: "The hours ladder — one rung-climb through the chapter",
        text: "The examiner's drill, in the order the clauses print it: counter bands — stamps all day, registration 6-7 hours (Saturdays 5, stop 3 PM), money orders and Savings Bank 5 hours (Saturdays 3, stop 1 PM); E.D. offices — maximum 5 hours only; night post office — 8:30 open, 7:00 save, 6:00 pay, Sunday one shift 10:00 to 17:00; mobile post offices — 12 cities, closed Sundays; holidays — 11 fixed plus 5 circle-varying days. Every figure in that climb has been asked; none of them is optional knowledge.",
      },
    ],
  },
];
