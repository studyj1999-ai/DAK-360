/**
 * DAK 360 — Chapter 28 — Business Hours & Post Office Holidays
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium v2 chapter file, written to the PLAYBOOK standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the syllabus topic's own arc — the graded counter timetable
 *      first (Clause 5), then the Sunday and holiday regime (Clauses 7 and 8).
 *   2. Enrichment material (every Manual Vault extract, the fact table —
 *      carried by the chapter's diagram — both case studies, every exam trap
 *      and the rapid-fire lines) is WOVEN into the exact clause it explains.
 *   3. The 1985 Guide is the only source for this chapter's regime; its
 *      figures are the exam's figures and are presented as printed.
 *   4. Night Post Offices (Clause 3) and Mobile Post Offices (Clause 4) are
 *      taught ONCE, in Chapter 1, where Clauses 1–4 live together. This
 *      chapter cross-references them where clause 7 names them, and never
 *      restates their figures.
 *
 * Facts policy: every figure below (3 PM, 1 PM, five hours, eleven plus five
 * holidays) is printed in PO Guide Part I, Section I, or carried verbatim in
 * the chapter's enrichment. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Not every post office stays open all day for every kind of work. The Guide builds a graded timetable for the counters of principal offices — the stamp counter all day, the registration counter about six to seven hours, the money order and Savings Bank counter about five — with a five-hour ceiling for offices run by extra-departmental agents. One rule then switches nearly everything off on Sundays and Post Office holidays, and another fixes the eleven compulsory holidays plus five circle-wise days. The night and mobile post offices that stay open inside this regime are taught in Chapter 1, with Clauses 1–4.",
  why: "The timetable exists because the counter must close before the mail leaves: the last clearance, the dispatch of bags and the arrival of mails all dictate when counters shut, and public convenience differs from town to town. The exams return to the timetable's numbers year after year.",
  example: "A Saturday customer reaches his suburban sub office at 3:30 PM to book a registered letter — the registration counter stopped precisely at 3 PM, and he is turned to the enquiry counter, which is still selling stamps for the whole working day. In a village nearby, the E.D. Branch Office opened at 8 AM and closed by 1 PM after five hours, the maximum allowed for an extra-departmental agent.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the graded counter timetable (Clause 5)
  // ==========================================================================
  {
    heading: "1. Business hours",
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
          "The working hours of post offices are generally fixed by the Head of the Circle, according to the timings laid down in clause 5. The hours of one town therefore need not match another's: what matters is when that town's mails arrive and depart, and what suits its public. (The one authority that stretches hours beyond this timetable — up to 8:30 PM — is the Director-General, whose night post offices are taught in Chapter 1.)",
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
  // SECTION 2 — Sundays and Post Office holidays (Clauses 7-8)
  // ==========================================================================
  {
    heading: "2. Sundays and Post Office holidays",
    source: "Syllabus topic · PO Guide Part I, Section I, Clauses 7-8",
    blocks: [
      {
        kind: "para",
        text: "The default on Sundays and Post Office holidays is shutdown: apart from the night post offices, no office and no mobile post office transacts business with the public, no street letter box is cleared and no mail is delivered. What keeps the post alive on those days is a short list of exceptions — the late-fee channel, the registered newspaper privilege, limited RMS counter work, and the telegraph branches of combined offices. Clause 8 then fixes the calendar itself: eleven compulsory holidays, plus five more that vary circle by circle. The night post office's own Sunday shift is taught in Chapter 1, with Clause 3.",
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
    ],
  },
];
