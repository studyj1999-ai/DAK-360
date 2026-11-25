/**
 * DAK 360 — Chapter 29 — Methods of Address, Certificate of Posting & Recall
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium v2 chapter file, written to the PLAYBOOK standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the Guide's own three groups, whose titles the examiner
 *      frames questions around: Method of Address (clauses 26-31),
 *      Certificates of Posting (clauses 32-33), and Redelivery to the sender
 *      or alteration or correction of address of postal articles in the
 *      course of transmission by post (clause 34). Within the first group
 *      the clauses run in order: 26 the master clause, 27-28 the Defence
 *      formats, 29 indefinite addresses, 30-31 the sender's corner.
 *   2. Enrichment material (every Manual Vault extract, the urban-versus-
 *      rural fact table, the certificate-conditions fact table carried by
 *      the steps block, the definite/indefinite examples, both case studies,
 *      every exam trap and rapid-fire line) is WOVEN into the exact clause
 *      it explains; the study pack adds no new matter beyond PYQs.
 *   3. The 1985 Guide is the only source here; its printed lists, model
 *      addresses and example columns are presented as printed.
 *
 * Facts policy: every figure and designation below (3 centimetres, seven and
 * eight lines, three articles per certificate, 56 A.P.O., 99 A.P.O., the
 * Fleet Mail Office Bombay) is printed in PO Guide Part I, Section I, or
 * carried verbatim in the chapter's enrichment. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Every postal article lives or dies by its address, and this chapter is the Post Office's complete rulebook for that front face: the geometry of the address and the order of its particulars for town and village deliveries (clause 26), the special formats for the Defence Services (clauses 27-28), the bar on indefinite addresses (clause 29) and the sender's own corner (clauses 30-31). Two smaller procedures complete it: the Certificate of Posting, which proves that unregistered articles were genuinely handed over (clauses 32-33), and the recall procedure, by which a sender may try to withdraw or re-address an article while it is still travelling (clause 34).",
  why: "Delivery failure has one dominant cause: the address. A vaguely addressed letter cannot be delivered, cannot be returned if the sender's corner is missing too, and ends up destroyed at the Returned Letter Office — so the Department standardised the geometry and content of addresses until a sorter in another state can route a letter from the PIN and the underlined post town alone.",
  example: "A Calcutta firm hands an office boy three unregistered letters for the box. The counter clerk accepts them under the certificate procedure and returns a stamped, dated certificate; the manager knows this paper proves the handing-over and nothing else. One letter is for a son serving in the Army, so it carries the service particulars and no town; another is for a relative in a village, laid out line by line as the rural column prescribes. The third is addressed carelessly — a title, no house, no PIN — and the indefinite-address rule sends it towards the Returned Letter Office, where the missing sender's corner would doom it. Next morning the manager discovers a wrong enclosure and turns to the recall procedure to attempt a withdrawal.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the master clause and the Defence formats (clauses 26-28)
  // ==========================================================================
  {
    heading: "Methods of address",
    source: "Syllabus topic · PO Guide Part I, Section I, Clause 26",
    blocks: [
      {
        kind: "para",
        text: "The prompt delivery of a postal article is greatly facilitated if it is addressed in the correct manner — the Guide's own opening sentence, and the reason this chapter exists: delay to correspondence and mistakes in delivery most often result from an incorrect or incomplete postal address. Clause 26 is the master clause, built as eight lettered points from (a) to (h) plus four printed model addresses. Clauses 27 and 28 then give the Army, the Air Force and the Navy their own formats, and this section walks all of them in the Guide's order.",
      },
      {
        kind: "quote",
        label: "Clause 26(a) — the geometry of the address",
        text: "The address should be written parallel to the length of the cover and in the lower half and towards the right-hand side of the front of the article, leaving a clear margin of at least 3 centimetres at the top for the postage stamps and labels, postmarks and other indications.",
        decode: "Four positional rules in one sentence: parallel to the length (not the breadth), lower half, towards the right, and 3 centimetres clear at the top so that stamps, registration labels and postmark impressions never collide with the address. Every 'how should the address be written' question is answered from this sentence.",
        source: "PO Guide Part I, Section I, Clause 26(a)",
      },
      {
        kind: "concept",
        title: "Where the address goes — the geometry",
        lead: "Clause 26(a), learnt as four separate marks",
        body: [
          "The address runs parallel to the length of the cover — never across its breadth — and sits in the lower half, towards the right-hand side of the front of the article. At the top, a clear margin of at least 3 centimetres is kept for the postage stamps and labels, postmarks and other indications, so that franking and address never overlap.",
          "The examiner tests each element separately. Options that put the margin at the bottom or the sides, run the address across the breadth, or move it to the reverse of the article are all wrong — each element carries its own mark.",
        ],
        points: [
          "Parallel to the length of the cover",
          "Lower half, towards the right-hand side of the front",
          "Clear margin at the top — at least 3 centimetres",
          "The margin serves stamps, labels, postmarks and other indications",
        ],
        source: "PO Guide Part I, Section I, Clause 26(a)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The town line — block letters, approved spelling, PIN below",
        lead: "Clause 26(b), (d) and (e): how the routing line is written",
        body: [
          "The post town is noted in block letters, according to the approved spelling in the List of Post Offices printed as Part III of the Guide, and it is underlined. The PIN Code of the post town is noted below it — never above it, never beside it.",
          "The district carries the address when geography repeats itself: where more than one post town bears the same name and no PIN is noted, the District must appear — and if the District's name is the same as the town's, the State goes in instead. Route indications like 'via' must never be given; the town and the PIN do the routing. Articles addressed to foreign countries are written in Roman letters and Arabic figures.",
        ],
        points: [
          "Town — block letters, approved spelling from the Part III list, underlined",
          "PIN Code — below the underlined town",
          "Same-name towns without a PIN — the District required; the State if District and town share a name",
          "Route indications like 'via' — never given",
          "Foreign articles — Roman letters and Arabic figures",
        ],
        source: "PO Guide Part I, Section I, Clause 26(b), (d), (e)",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch29-address-anatomy" },
      { kind: "stats" },
      {
        kind: "table",
        title: "The order of particulars — as the book prints them",
        columns: ["Urban delivery — seven lines", "Rural delivery — eight lines"],
        rows: [
          ["Name of addressee", "Name of addressee"],
          ["Profession, if any", "Father's or husband's name"],
          ["Number and/or name of the house, and name of the street or road", "Profession, if any"],
          ["Name of the locality or Mohalla", "Number of house, if any, with the name of the street, if any"],
          ["Post Box No., if any", "Name of the village and Thana, Firka, Hobli, etc."],
          ["Name of the Post Town and PIN Code", "Name of the Post Office of delivery and the PIN Code"],
          ["Name of the District and State", "Name of the Taluk or Tahsil — not necessary if the correct PIN is written"],
          ["—", "Name of the District and State — not necessary if the correct PIN is written"],
        ],
        source: "PO Guide Part I, Section I — Clause 26(c), the printed two-column list",
        note: "Rural beats urban by one line, and the last two rural lines fall away when the correct PIN is written. The father's or husband's name is the signature line of the rural order — it never appears in the urban list, and inserting it there in a written answer costs the mark.",
      },
      {
        kind: "table",
        title: "The four model addresses printed with the rule",
        columns: ["Addressee", "The address as printed"],
        rows: [
          ["ABC, Engineer (the urban model)", "Mandir Marg, Gole Market, New Delhi-110001"],
          ["Lakshmi, wife of Chikka Ramudu Dhobi (the rural model)", "Bukkapatnam Village, BUKKAPATNAM-515144, Pennukonda Taluq, Anantpur District"],
          ["Govindaswamy, son of Kumaraswamy, Head Gangman", "Quarter No. T/23, Kurumalai R.S., S.R., Idaiseval P.O., Nallatinaputhur-627716 (Tirunelveli District), Tamil Nadu"],
          ["Private Secretary to the Prime Minister of India (the camp model)", "Prime Minister's Camp"],
        ],
        source: "PO Guide Part I, Section I — Clause 26(2), the model addresses",
        note: "In the rural model, note the post town in block letters with the PIN below it, exactly as clause 26(b) prescribes. The camp model belongs to the camp-delivery privilege of clause 26(h) — mail for the listed high officers is addressed only to their camp, never to a post town.",
      },
      {
        kind: "concept",
        title: "Class indications and the camp privilege",
        lead: "Clause 26(g) and (h): the words written above the address",
        body: [
          "The concession must be claimed on the cover itself. Articles entitled to concessional rates of postage, or to transmission free of postage, must carry the class clearly noted on the top of the address side — 'Book-Post', 'Blind Literature'. Bulky letter packets which, on account of their size or make-up, might be mistaken for other classes of packets should bear the indication 'Letter'.",
          "The camp privilege is the other special treatment printed in the master clause. The President, the Prime Minister and other Ministers of the Government of India, and certain high government officers, are allowed delivery of their mails wherever they happen to be on tour within India — the list of officers entitled to the privilege is printed in clause 206. Articles intended for delivery in camp to such officers are not addressed to any post town, but only to their camp.",
        ],
        points: [
          "Concessional or free articles — the class on top: 'Book-Post', 'Blind Literature'",
          "Bulky letter packets — marked 'Letter' so they are not mistaken for another class",
          "Camp privilege — the President, the Prime Minister, Ministers and the officers listed in clause 206",
          "Camp mail — addressed only to the camp, never to a post town",
        ],
        source: "PO Guide Part I, Section I, Clause 26(g), (h)",
        origin: "book",
      },
      {
        kind: "quote",
        label: "Clause 27 — mail for the Army and the Air Force",
        text: "Mails for Defence Services personnel serving in the Army and Air Force, which are to be delivered through Army Post Offices, should always be furnished with the following particulars in the address: No., Rank, Name, Unit. Such mails should be addressed to 56 A.P.O., 99 A.P.O., etc. without the addition of any post town.",
        decode: "The soldier's address is a fixed four-line formula — Number, Rank, Name, Unit — ending at 56 A.P.O. or 99 A.P.O. The one thing you must never add is a post town: the Army Post Office system does its own routing, and a town name would defeat both the sorting and the security.",
        source: "PO Guide Part I, Section I, Clause 27",
      },
      {
        kind: "concept",
        title: "Service mail — the soldier's formula and the sailor's gateway",
        lead: "Clause 28 for the Navy, and the contrast the examiner tests",
        body: [
          "Sailors' mail has its own gateway. Mail for Navy personnel on board I.N.S. ships is addressed c/o the Fleet Mail Office, Bombay, with the number, rank and other particulars of the addressee, and the name of the ship indicated. Everything routes through the one designated fleet office, and the ship's name must appear.",
          "Keep the two Defence formats apart — a classic examiner's trap. The soldier's letter answers to an A.P.O. and never carries a town; the sailor's letter answers to the Fleet Mail Office and must name the ship. Mixing the two formats in a written answer costs the mark.",
        ],
        points: [
          "Army and Air Force — No., Rank, Name, Unit, then 56 A.P.O. or 99 A.P.O.; never a post town",
          "Navy — c/o the Fleet Mail Office, Bombay",
          "Navy — number, rank and particulars of the addressee, plus the name of the ship",
        ],
        source: "PO Guide Part I, Section I, Clauses 27-28",
        origin: "book",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — indefinite addresses and the sender's corner (clauses 29-31)
  // ==========================================================================
  {
    heading: "Articles bearing indefinite addresses",
    source: "Syllabus topic · PO Guide Part I, Section I, Clauses 29-31",
    blocks: [
      {
        kind: "para",
        text: "No article will be delivered by the Post Office unless it bears a definite address — the principle of clause 29, and the rule that decides the fate of every vaguely written cover. This section takes the indefinite-address rule with its printed examples, the stricter version that governs registered, insured, value-payable and money-order business, and the sender's corner that brings undelivered mail safely home.",
      },
      {
        kind: "quote",
        label: "Clause 29(1) — definite versus indefinite addresses",
        text: "No article will be delivered by the Post Office unless it bears a definite address. Articles addressed in a general way, i.e., addressed to a class of persons in contradistinction to a particular person or firm, and articles addressed to initials or figures or to clearly fictitious names, or to a Christian name without a surname, are regarded as not bearing a definite address unless they are to the care of some definite person or firm, or unless the address specifies some definite place of delivery such as a particular house or a particular post box or a particular No. in a street. Articles addressed in a general way or to initials, figures, Christian names without surnames, fictitious names or conventional marks of any kind will not be delivered if addressed merely to a post office or 'Poste Restante' or to the care of a postmaster.",
        decode: "The Post Office delivers to people and places, not to descriptions. A shaky address is saved by either of two things — the care of a definite person or firm, or a definite place of delivery. And three addresses are never delivered at all: merely to a post office, to 'Poste Restante', or to the care of a postmaster.",
        source: "PO Guide Part I, Section I, Clause 29(1)",
      },
      {
        kind: "concept",
        title: "The working rule — person or place, or no delivery",
        lead: "What counts as indefinite, what saves it, what never passes",
        body: [
          "Four kinds of address are regarded as indefinite: articles addressed in a general way — to a class of persons instead of a particular person or firm; articles addressed to initials or figures; articles addressed to clearly fictitious names; and articles addressed to a Christian name without a surname.",
          "Two mercies can save such an address. It is treated as definite if it is to the care of some definite person or firm, or if it specifies a definite place of delivery — a particular house, a particular post box, a particular number in a street. But three forms never pass at all: an article addressed merely to a post office, to 'Poste Restante', or to the care of a postmaster will not be delivered, whatever else the address says.",
        ],
        points: [
          "Indefinite — a class of persons, initials or figures, clearly fictitious names, a Christian name without a surname",
          "Saved by — care of a definite person or firm, or a definite place: a house, a post box, a street number",
          "Never delivered — merely to a post office, 'Poste Restante', or the care of a postmaster",
        ],
        source: "PO Guide Part I, Section I, Clause 29(1)",
        origin: "book",
      },
      {
        kind: "table",
        title: "The Guide's own examples — definite and indefinite",
        columns: ["Definite — therefore deliverable", "Indefinite — therefore undeliverable"],
        rows: [
          ["The Chief Secretary to the Govt. of H.P., Ellerslie, Simla", "Chief Secretary, Shimla"],
          ["The Occupant, No. 10 Park Street, Calcutta-700016", "The non-commissioned Officer, Meerut"],
          ["The President of the Officers' Mess, Mathura — definite, as there is only one Officers' Mess at Mathura", "The President of the Officers' Mess, Delhi — indefinite, as Delhi has several Officers' Messes"],
          ["E-97, Pioneer Press, Lucknow", "The Station Master, Lalpur, C.R. — indefinite here, as the post office of destination is not given"],
          ["Invester, No. 2 Victoria Gardens, Bombay-400027", "—"],
        ],
        source: "PO Guide Part I, Section I — Clause 29(2), the printed example columns",
        note: "Learn the pairs side by side: the same description — 'Chief Secretary', 'President of the Officers' Mess' — sits on both sides of the line, and the place detail is what decides. 'The Occupant' passes because a particular house is named; 'Poste Restante' or the care of a postmaster never passes at all.",
      },
      {
        kind: "concept",
        title: "The stricter rule for accountable mail",
        lead: "Clause 29(3): registration, insurance, V.P. and money orders",
        body: [
          "The definite-address rule bites harder at the booking counter. Parcels or other articles tendered for transmission under the registration, insurance or value-payable system, as also money orders, will not be accepted unless they are definitely addressed to a particular person or firm.",
          "One special provision covers post-box addressing. An article addressed to a particular person or firm care of a post box is accepted, provided the addressee is the person in whose name the box stands registered, and the name of the office where the post box stands registered is given. At the office of delivery, if there is no post box in the addressee's name, or the addressee has ceased to be a renter, the article is returned to the sender or remitter.",
        ],
        points: [
          "Registration, insurance, value-payable and money orders — a definite person or firm only",
          "Care of a post box — accepted only in the registered renter's name",
          "No such box, or the tenancy lapsed — returned to the sender or remitter",
        ],
        source: "PO Guide Part I, Section I, Clause 29(3)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The sender's corner — the return ticket",
        lead: "Clauses 30 and 31: the address that brings mail home",
        body: [
          "Every article should bear, on the bottom lower left-hand corner, the name and address of the sender including the PIN — with the indication 'From', as clause 26(f) prescribes, so the sender's particulars are never mistaken for the addressee's. The purpose is printed plainly: so that the Post Office may, in case of non-delivery, return the article unopened and without delay. This is specially desirable for registered articles, whether letters or parcels, and for unregistered parcels.",
          "The cost of omission is printed just as plainly. A large number of undelivered articles is destroyed every year at the various Returned Letter Offices because they contain no clue, outside or inside, to the whereabouts of the senders. For photographs sent by packet post, the sender's name and address should be written on the back of the photograph itself — the one article where the return address travels on the contents, because a photograph can be separated from its cover.",
          "Clause 31 closes the group with a one-line advisory: when furnishing an address to correspondents abroad, the public should mention the name of the State in India in which they reside — the easiest mark in the paper.",
        ],
        points: [
          "Position — bottom lower left-hand corner, marked 'From', PIN included",
          "Specially desirable — registered letters and parcels, and unregistered parcels",
          "Omission — undelivered articles are destroyed at the Returned Letter Offices",
          "Photographs by packet post — the sender's address on the back of the photograph",
          "Correspondents abroad — always name the State",
        ],
        source: "PO Guide Part I, Section I, Clauses 26(f), 30, 31",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The address-rule traps, letter by letter",
        text: "The address runs parallel to the LENGTH of the cover, in the lower half towards the RIGHT — not across the breadth, not on the reverse. The 3-centimetre clear margin is at the TOP, for stamps, labels and postmarks. The PIN sits BELOW the underlined post town — never above it, never beside it. The father's or husband's name appears only in the RURAL order of particulars. Route indications like 'via' are never given, and foreign addresses use Roman letters and Arabic figures. Each of these has been asked as a one-mark distinction.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the Certificate of Posting (clauses 32-33)
  // ==========================================================================
  {
    heading: "Certificate of posting",
    source: "Syllabus topic · PO Guide Part I, Section I, Clauses 32-33",
    blocks: [
      {
        kind: "para",
        text: "The Certificate of Posting answers a social problem older than franking machines: a master handing fifty letters to an office boy needs proof that the letters reached the box and not the boy's pocket. The certificate is that proof — a small stamped document, granted at the counter, witnessing the handing-over of unregistered articles. It proves exactly one fact, and the examiner's questions are built around everything it does not prove.",
      },
      {
        kind: "quote",
        label: "Clauses 32-33 — the object, the limits and the conditions",
        text: "The object in granting certificates of posting is to afford the public an assurance that letters and other articles entrusted to servants or messengers for posting have actually been posted. The certificate, written in ink, must be presented to an officer on duty along with the articles, during the hours fixed for grant of such certificates; it must contain an exact copy of the addresses on the articles and have a postage stamp (or stamps) affixed in payment of the prescribed fee — a licensed franking machine impression is accepted; the actual number of articles must be written in words at the foot; no more than three articles may be entered in a single certificate. It does not certify that the articles were fully prepaid, guarantees no same-day dispatch, confers no claim to compensation for loss, damage or delay, and proves nothing about the contents.",
        decode: "The certificate is the poor man's registration — proof of posting only, nothing more. Its conditions run as a five-word drill: ink, copy, stamp, words, three. And its limits are as important as its conditions: not prepayment, not same-day dispatch, not registration, not compensation, not contents.",
        source: "PO Guide Part I, Section I, Clauses 32-33",
      },
      {
        kind: "concept",
        title: "What the certificate proves — and what it never proves",
        lead: "Clause 32: one fact established, four claims refused",
        body: [
          "A certificate of posting may be obtained in respect of any postal article for which the post office gives no receipt — in practice, the unregistered articles. The certificate establishes exactly one fact: that the articles were handed over to the Post Office.",
          "Everything else is refused, and the refusal is printed. The certificate does not certify that the articles were fully prepaid with postage stamps. It does not guarantee dispatch the same day, unless the articles are handed in well in time to catch the last dispatch of mails for the day for the particular destination. It does not register the articles — they are treated in exactly the same manner as if they had been posted in a letter box. And in the event of loss, damage or delay it confers no claim to compensation, nor any proof of the nature of the contents.",
        ],
        points: [
          "Covers — any postal article for which the post office gives no receipt",
          "Proves — that the articles were actually posted",
          "Does not prove — full prepayment",
          "Does not guarantee — same-day dispatch, unless handed in well before the last dispatch",
          "Never — registration status, compensation, or proof of contents",
        ],
        source: "PO Guide Part I, Section I, Clause 32",
        origin: "book",
      },
      {
        kind: "steps",
        title: "How a certificate of posting is obtained",
        source: "PO Guide Part I, Section I, Clause 33",
        items: [
          {
            title: "Write and present",
            text: "The certificate is written in ink and presented to an officer on duty at the post office, together with the articles to be posted, during the hours fixed for the grant of such certificates.",
          },
          {
            title: "Copy the addresses",
            text: "The certificate must contain an exact copy of the addresses on the articles to which it relates.",
          },
          {
            title: "Affix the fee",
            text: "A postage stamp (or stamps) is affixed in payment of the prescribed fee; the impression of a licensed franking machine is accepted.",
          },
          {
            title: "Count in words",
            text: "The actual number of articles in respect of which the certificate is required is written in words at the foot of the certificate.",
          },
          {
            title: "Keep to three",
            text: "No more than three articles are entered in a single certificate, and each certificate is presented along with the articles entered in it.",
          },
          {
            title: "The officer's marks",
            text: "The officer on duty, after satisfying himself, obliterates the stamp or stamps, impresses the date stamp against each entry, indicates the time and date of posting and returns the certificate.",
          },
          {
            title: "No corrections",
            text: "No form containing any over-writing, alteration or correction in the total number of articles is accepted by the Post Office.",
          },
        ],
      },
      {
        kind: "concept",
        title: "The two printed Notes — plain paper, trains and steamers",
        lead: "The mercy and the exclusions at the end of clause 33",
        body: [
          "The first Note is a mercy: a certificate of posting can be obtained on plain paper, provided the paper contains the entries of the articles and the prescribed fee stamps are affixed on it. No special form is required.",
          "The second Note draws the boundary. Certificates of posting are not granted in respect of letters posted in train and steamer letter boxes, nor for redirected articles — the certificate must witness a handing-over at an office counter, and redirected articles were already in the post when last handled.",
        ],
        points: [
          "Plain paper acceptable — with the entries of the articles and the fee stamps affixed",
          "Never granted — for letters posted in train and steamer letter boxes",
          "Never granted — for redirected articles",
        ],
        source: "PO Guide Part I, Section I, Clause 33, Notes 1-2",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch29-cop-vs-registration" },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the servant, the firm and the certificate",
        text: "A firm hands sixty unregistered letters to an office boy each evening and fears the boy may drop half of them on the way. The counter clerk explains the Certificate of Posting: the addresses are copied in ink, three articles per certificate (twenty certificates for sixty letters), a fee stamp is affixed on each, the number of articles is written in words at the foot, and each certificate is presented to the officer on duty together with its articles. The officer obliterates the stamps, impresses the date stamp against each entry and returns the certificates. The boy can no longer claim he posted what he did not. Lesson: the certificate proves only that posting happened — not that the articles were prepaid, not what they contained, and it carries no claim to compensation.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The certificate traps",
        text: "The Certificate of Posting is not a registration receipt: no compensation for loss, damage or delay, no proof of prepayment, no proof of contents. It is never granted for letters posted in train or steamer letter boxes, nor for redirected articles. The ceiling is three articles per certificate, with the actual number written in words at the foot — a form with an overwritten or corrected total is refused outright. Five words carry the conditions: ink, copy, stamp, words, three.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — recall and alteration of address (clause 34)
  // ==========================================================================
  {
    heading: "Recall and alteration of address of postal articles",
    source: "Syllabus topic · PO Guide Part I, Section I, Clause 34",
    blocks: [
      {
        kind: "para",
        text: "A letter posted in error — a cheque without a signature, a wrong enclosure — should be recoverable before it harms anyone; but the Post Office cannot let senders interfere with mail in transit at will. Clause 34, printed in the Guide as redelivery to the sender or alteration or correction of address of postal articles in the course of transmission by post, therefore builds a strict procedure: recall is possible only while the article is still travelling, only on the order of high authority, and only on an application supported by written reasons and a fee.",
      },
      {
        kind: "quote",
        label: "Clause 34 — recall, the bars and the authorities",
        text: "The sender of a postal article posted in India may have it withdrawn from the post, or have its address altered, so long as the article has not been delivered to the addressee, has not been confiscated or destroyed by the competent authorities of the country in which the article may be for the time being, and has not been seized by virtue of any law of the country of destination. No postal article shall be recalled nor shall the address thereon be altered under this clause except under and in accordance with the orders of the Central Government, the Director-General, Postmaster-General or such other authority as may be authorized by the Central Government in this behalf. An application for the recall or alteration of address shall be made by the sender or by any person authorized by him in writing, accompanied by a statement (which may be enclosed in a sealed cover) indicating the reasons why redelivery is sought.",
        decode: "Three situations end the right to recall — delivery, confiscation or destruction, seizure. Four authorities may order it — the Central Government, the Director-General, a Postmaster-General, or an authority the Central Government has authorised (in practice, the first-class Postmaster for an article posted at his own office, or the Superintendent of Post Offices of the area). The application always carries written reasons, which may travel sealed.",
        source: "PO Guide Part I, Section I, Clause 34(1)-(3)",
      },
      {
        kind: "concept",
        title: "The three bars — where the right to recall dies",
        lead: "Clause 34(1): delivery, confiscation, seizure",
        body: [
          "Recall is a race against three events. The sender of a postal article posted in India may have it withdrawn from the post, or have its address altered, only so long as the article has not been delivered to the addressee.",
          "Two further bars come from the authorities. The right dies if the article has been confiscated or destroyed by the competent authorities of the country in which it happens for the time being to be, and equally if it has been seized by virtue of any law of the country of destination. Once any of the three bars has fallen, no authority in the Department can recall the article.",
        ],
        points: [
          "Bar one — delivered to the addressee",
          "Bar two — confiscated or destroyed by the competent authorities",
          "Bar three — seized under any law of the country of destination",
        ],
        source: "PO Guide Part I, Section I, Clause 34(1)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Who may order a recall",
        lead: "Clause 34(2): high authority, or authority expressly authorised",
        body: [
          "No postal article is recalled, and no address on an article is altered, except under and in accordance with the orders of the Central Government, the Director-General, a Postmaster-General, or such other authority as may be authorized by the Central Government in this behalf.",
          "The authorised authorities are named in the clause itself: the first-class Postmaster, if the article was posted at his office, or the Superintendent of Post Offices of the area. A sender who cannot reach the Directorate can therefore take a correctly posted application to the local Superintendent — but to no one below that level.",
        ],
        points: [
          "Central Government, Director-General, Postmaster-General",
          "First-class Postmaster — for an article posted at his own office",
          "Superintendent of Post Offices — of the area",
        ],
        source: "PO Guide Part I, Section I, Clause 34(2)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "The application, the fee and the receipt",
        lead: "Clause 34(3)-(5): the paper trail of a recall",
        body: [
          "The application is made by the sender, or by a person authorised by him in writing, to any of the recall authorities — either directly or through any officer in charge of a post office. It must be accompanied by a statement indicating the reasons why redelivery is sought; the statement may be enclosed in a sealed cover, which is opened only by the authority empowered to order redelivery or, where that authority is the Central Government, by the Secretary to the Central Government. One proviso confines foreign recalls: an application for an article addressed abroad is entertained only if the destination is among the countries notified for the purpose by the Director-General in the Post Office Guide.",
          "The prescribed fee is paid in postage stamps affixed to the application, and is never refunded in any circumstances. Where several identical articles were posted at the same time, at the same office, by the same sender, to the same addressee, they are treated as a single article for calculating the fee. And where the application concerns an insured or registered article, it must also carry a copy of the original receipt granted by the post office.",
        ],
        points: [
          "By the sender, or a person authorised by him in writing — directly or through any post office",
          "Reasons stated — which may travel in a sealed cover",
          "Fee — in postage stamps on the application; never refunded",
          "Identical multiple postings — treated as one article for the fee",
          "Insured or registered article — a copy of the original receipt attached",
          "Foreign articles — only destinations notified by the Director-General",
        ],
        source: "PO Guide Part I, Section I, Clause 34(3)-(5)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Air, telegraph, immunity — and the one shortcut",
        lead: "Clause 34(6)-(8): speed at a price, and the simple correction",
        body: [
          "Speed costs money, and the clause says whose. The application may ask that any communication needed for recalling the article be transmitted by air mail or telegraph — and the sender then pays the air mail or telegraph charges. An article withdrawn from the post is returned by air only when the sender undertakes to pay the necessary air surcharge; an article redirected by air following an alteration of address has the surcharge collected from the addressee, and it remains the property of the delivering administration.",
          "Two closing protections frame the procedure. The Central Government incurs no liability by reason of the misdelivery of any article contrary to a recall application. And the one step that needs no authority machinery at all: a sender may request a simple correction of the address — one not involving a change in the name or status of the addressee — directly from the office of destination of the article.",
        ],
        points: [
          "Air mail or telegraph communications — at the sender's cost",
          "Withdrawn and returned by air — the sender undertakes the surcharge",
          "Redirected by air — the addressee pays the surcharge; the delivering administration keeps it",
          "Misdelivery contrary to the application — no liability for the Central Government",
          "Simple correction of address — direct to the office of destination, no authority needed",
        ],
        source: "PO Guide Part I, Section I, Clause 34(6)-(8)",
        origin: "book",
      },
      { kind: "diagram", diagramId: "ch29-recall-procedure" },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the cheque posted without a signature",
        text: "A merchant posts a cheque to a supplier, then realises he forgot to sign it. The letter is still in the post. Under clause 34 he applies at once — with a statement of reasons in a sealed cover — to the Superintendent of Post Offices of the area, one of the authorities empowered to order redelivery. The order reaches the mail before delivery, and the letter comes back. Had the letter already been delivered, no authority in the Department could recall it. Lesson: recall works only before delivery (and before confiscation, destruction or seizure), only on the order of the named authorities, and only on an application supported by written reasons.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The recall traps",
        text: "Recall dies on delivery, confiscation or seizure — the three bars, asked as a list. Authority orders it and written reasons accompany it, always; the fee is paid in postage stamps and never comes back. Identical articles posted together count as one article for the fee. For an insured or registered article, the copy of the original receipt travels with the application. And the simple-correction request to the office of destination is the only step a sender can take without the authority machinery — the examiner's favourite distinction.",
      },
    ],
  },
];
