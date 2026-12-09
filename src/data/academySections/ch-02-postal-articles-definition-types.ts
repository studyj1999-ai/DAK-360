/**
 * DAK 360 — Products and Services (k.1): Mails — postal articles
 *
 * This legacy source ID is used by the syllabus composer for Paper-I topic
 * (k.1). It is not the source for topic (b), Type of Post Offices.
 *
 * Sources: PO Guide Part I, Clauses 97–144; Post Office Act, 2023;
 * Post Office Regulations, 2024; official India Post Domestic Mail Services
 * and Domestic Tariff pages.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "This Products and Services part teaches Mails — postal articles. It begins with the PO Guide's historical classes, then gives current India Post rules for the main domestic products.",
  why: "An exam question may use the older PO Guide language or the current India Post product name. The answer must match the source of the question, so historical figures and current figures are shown separately.",
  example: "Classify the article first. Then check its current weight, dimensions, packing condition and tariff. Do not use a Book Post rule for a letter or a current letter limit for a historical PO Guide question.",
};

export const sections: ChapterSection[] = [
  {
    heading: "1. Postal articles and the two rule sets",
    source: "PO Guide Part I, Clause 97 · Post Office Act, 2023 · Post Office Regulations, 2024",
    blocks: [
      {
        kind: "para",
        text: "A postal article is an item accepted for transmission through the post. Its contents and preparation determine the product class. The class then determines postage, packing, examination, transmission and delivery treatment.",
      },
      {
        kind: "compare",
        title: "Historical PO Guide and current catalogue",
        book: "The PO Guide answers the historical classification question with ten inland classes: letters, letter cards, post cards, book packets, registered newspapers, pattern and sample packets, blind literature, parcels, money orders and Indian Postal Orders as separately described in its opening classification.",
        today: "The current India Post domestic catalogue lists products such as Letter, Letter Card, Post Card, Book Post, Speed Post Parcel, Literature for the Blind, Periodical Post, Registered Newspaper, India Post Parcel Retail, India Post Parcel Last Mile and Gyan Post.",
        examAnswer: "Use the PO Guide class when the question quotes the Guide. Use the current product name when the question asks about present India Post services.",
        source: "PO Guide Part I, Clause 97 · India Post, Domestic Mail Services",
      },
      { kind: "diagram", diagramId: "ch02-class-tree" },
      {
        kind: "callout",
        tone: "exam",
        title: "First decision at the counter",
        text: "Identify the contents and the product requested. A sealed personal communication is handled as a letter. Printed matter that is eligible for Book Post must remain open or easily examinable. Current parcel products have their own limits and tariffs.",
      },
    ],
  },
  {
    heading: "2. First-class and second-class mail in the PO Guide",
    source: "PO Guide Part I, Clause 98",
    blocks: [
      {
        kind: "para",
        text: "In the historical Guide, letters, letter cards and post cards are first-class mail. Book packets, registered newspapers, pattern and sample packets and literature for the blind are second-class mail.",
      },
      {
        kind: "concept",
        title: "Transmission rule",
        lead: "First class receives priority treatment",
        body: [
          "Under the Guide's All-up arrangement, first-class articles may be carried by air where an air link will speed delivery, without a separate air surcharge. Second-class articles go by air only when marked for air and the prescribed air surcharge is paid.",
          "A registered newspaper is second class even though it is sorted with first-class mail. That distinction is a frequent objective-question trap.",
        ],
        points: [
          "First class: letters, letter cards and post cards",
          "Second class: book packets and the listed special classes",
          "Registered newspaper: second class, sorted with first class",
        ],
        source: "PO Guide Part I, Clause 98",
        origin: "book",
      },
    ],
  },
  {
    heading: "3. Letter",
    source: "PO Guide Part I, Clauses 99–105 · Post Office Regulations, 2024 · India Post, Letter",
    blocks: [
      {
        kind: "definition",
        term: "Current letter",
        text: "A letter is current or personal correspondence addressed to a person, sent with postage prepaid and securely closed.",
        source: "Post Office Regulations, 2024 · India Post, Letter",
      },
      {
        kind: "compare",
        title: "Letter limits",
        book: "PO Guide: maximum weight 2 kg. A roll may be up to 800 mm long, with length plus twice the diameter up to 1,000 mm. A non-roll article may have a maximum single dimension of 600 mm and a maximum combined dimension of 900 mm.",
        today: "Current India Post: maximum weight 500 g. Roll maximum 800 mm, with length plus twice the diameter 1,000 mm. Non-roll maximum single dimension 600 mm and combined dimension 900 mm. Minimum non-roll size is 140 × 90 mm, subject to the stated tolerance.",
        examAnswer: "2 kg is the historical Guide figure; 500 g is the current regulation figure.",
        source: "PO Guide Part I, Clauses 99–100 · India Post, Letter",
      },
      {
        kind: "figure",
        src: "/academy/images/india-post-inland-letter.jpg",
        alt: "India Post inland letter form",
        caption: "An inland letter is a current example of a prepaid, securely closed personal communication.",
        credit: "Athulvis, Wikimedia Commons — CC BY-SA 4.0",
        creditUrl: "https://commons.wikimedia.org/wiki/File:India_Post_Inland_Letter.jpg",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Current letter tariff",
        text: "The current domestic tariff is ₹5 up to 20 g and ₹5 for each further 20 g or fraction. Literature about the historical unpaid-letter penalty belongs to the PO Guide answer, not to the current prepaid product definition.",
      },
    ],
  },
  {
    heading: "4. Letter Card",
    source: "PO Guide Part I, Clauses 106–108 · Post Office Regulations, 2024 · India Post, Letter Card",
    blocks: [
      {
        kind: "definition",
        term: "Letter Card",
        text: "A prepaid folded writing sheet supplied as a postal product. Nothing may be attached to it or enclosed in it.",
        source: "PO Guide Part I, Clauses 106–108 · India Post, Letter Card",
      },
      {
        kind: "table",
        title: "Current Letter Card specifications",
        columns: ["Particular", "Current rule"],
        rows: [
          ["Weight", "Maximum 5 g"],
          ["Unfolded size", "Maximum 300 × 210 mm; minimum 282 × 182 mm"],
          ["Folded size", "Maximum 210 × 100 mm; minimum 152 × 90 mm"],
          ["Paper", "Minimum 70 GSM"],
          ["Construction", "Three flaps; nothing attached or enclosed"],
          ["Tariff", "₹2.50"],
        ],
        source: "India Post, Letter Card · India Post, Domestic Tariff",
      },
      {
        kind: "callout",
        tone: "caution",
        title: "If the condition is broken",
        text: "An enclosure or attachment changes the treatment. For PO Guide questions, learn the stated conversion and deficiency rule. For current questions, identify the article as a letter when the Letter Card conditions are not met.",
      },
    ],
  },
  {
    heading: "5. Post Card",
    source: "PO Guide Part I, Clauses 109–112 · Post Office Regulations, 2024 · India Post, Postcard",
    blocks: [
      {
        kind: "para",
        text: "A post card is an open prepaid card. The current product weighs no more than 5 g and measures 140 × 90 mm. It must carry the Post Card legend and must not be folded, enclosed, cut or altered, except as specifically permitted for the impressed stamp.",
      },
      {
        kind: "list",
        title: "Current permitted attachments",
        items: [
          "Postage, postal-fee or stamp-duty stamps",
          "A fully adherent address label",
          "A sender label up to 50 × 20 mm",
          "A thin illustration or photograph that is fully adherent",
        ],
      },
      {
        kind: "concept",
        title: "Reply cards and address space",
        lead: "The address side must remain usable",
        body: [
          "The PO Guide's reply card consists of two connected cards. The addressee detaches the reply half and posts it back. The address, postage and postal directions must remain visible in the prescribed area.",
          "An attachment that hides the address or a card that is folded or enclosed loses post-card treatment under the applicable rule.",
        ],
        source: "PO Guide Part I, Clauses 109–112 · India Post, Postcard",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Current post-card tariff",
        text: "The current domestic tariff for a post card is 50 paise.",
      },
    ],
  },
  {
    heading: "6. Book Post",
    source: "PO Guide Part I, Clauses 119–129 · Post Office Regulations, 2024 · India Post, Book Post",
    blocks: [
      {
        kind: "para",
        text: "Book Post is intended for eligible printed matter and related material. Its lower rate depends on open or easily examinable packing. The item must be marked Book Post and must not contain a letter or paper money.",
      },
      {
        kind: "concept",
        title: "What may be sent",
        lead: "Printed matter with limited permitted writing",
        body: [
          "Eligible matter includes books, newspapers, publications, printed music, pictures, maps, plans, photographs and certain business or legal documents allowed by the PO Guide. The Guide permits only limited identifying or complimentary writing in the specified cases.",
          "One stamped and addressed reply envelope, postcard or wrapper may be included where the rule permits it. Paper money and personal correspondence are not Book Post contents.",
        ],
        points: [
          "Maximum current weight: 5 kg",
          "Current roll maximum: 800 mm; length plus twice diameter 1,000 mm",
          "Current non-roll maximum: 600 × 300 × 300 mm",
          "Current minimum non-roll size: 140 × 90 mm, subject to tolerance",
          "Packing: open or easily examinable",
        ],
        source: "PO Guide Part I, Clauses 119–127 · India Post, Book Post",
        origin: "book",
      },
      {
        kind: "compare",
        title: "Current Book Post rules",
        book: "The Guide sets historical classes, contents, packing and penalties. Its book-packet figures should be quoted when the question cites a clause of the Guide.",
        today: "Current Book Post is marked Book Post, remains open or examinable, has a maximum weight of 5 kg and has a tariff of ₹4 for the first 50 g and ₹3 for each additional 50 g or fraction.",
        examAnswer: "Open packing and permitted contents are the central Book Post tests. A sealed packet or a packet containing paper money fails the product conditions.",
        source: "PO Guide Part I, Clauses 119–127 · India Post, Book Post and Domestic Tariff",
      },
    ],
  },
  {
    heading: "7. Literature for the Blind",
    source: "PO Guide Part I, Clauses 136–138 · Post Office Regulations, 2024 · India Post, Literature for the Blind",
    blocks: [
      {
        kind: "para",
        text: "Literature for the Blind consists of Braille or other special-type material for blind readers. It must be marked Literature for the Blind and must be open at both ends or without a cover so that it can be examined.",
      },
      {
        kind: "factgrid",
        title: "Current conditions",
        facts: [
          { label: "Maximum weight", value: "7 kg" },
          { label: "Postage", value: "Exempted" },
          { label: "Air transmission", value: "Air-mail fee applies" },
          { label: "Contents", value: "Braille/special-type material" },
        ],
        source: "India Post, Literature for the Blind",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Do not confuse postage and air fee",
        text: "Postage is exempted. An air-mail fee is payable when the item is sent by air.",
      },
    ],
  },
  {
    heading: "8. Periodical Post and Registered Newspaper",
    source: "PO Guide Part I, Clauses 128–144 · Post Office Regulations, 2024 · India Post, Periodical Post and Registered Newspaper",
    blocks: [
      {
        kind: "concept",
        title: "Periodical Post",
        lead: "Current periodical rules",
        body: [
          "A periodical must be published in India and registered with the Press Registrar General of India under the Press and Registration of Periodicals Act, 2023. It must bear the required superscription. Ordinary periodicals do not require separate postal registration.",
        ],
        points: [
          "Published in India",
          "Registered with the Press Registrar General of India",
          "Required superscription on the publication",
          "Separate postal registration is not required for ordinary periodicals",
        ],
        source: "India Post, Periodical Post",
        origin: "current",
      },
      {
        kind: "concept",
        title: "Registered Newspaper",
        lead: "A concessional newspaper product with eligibility conditions",
        body: [
          "Current eligibility is linked to the Press and Registration of Periodicals Act, 2023 and registration with the Press Registrar General of India. The publication must satisfy the current official conditions for the concessional registered-newspaper treatment.",
          "The PO Guide contains older newspaper rules, including its historical definition and registration procedure. Use the older Act and authority only when the question specifically asks for the Guide position.",
        ],
        source: "PO Guide Part I, Clauses 139–144 · India Post, Registered Newspaper",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Current registered-newspaper tariff",
        text: "For a single copy, the current tariff is 25 paise up to 50 g, 50 paise up to 100 g and 20 paise for each additional 100 g or fraction.",
      },
    ],
  },
  {
    heading: "9. Gyan Post and current mail-product recall",
    source: "India Post, Gyan Post · India Post, Domestic Mail Services · India Post, Domestic Tariff",
    blocks: [
      {
        kind: "concept",
        title: "Gyan Post",
        lead: "Books and educational literature",
        body: [
          "Gyan Post carries books for educational syllabi, social, cultural or religious literature and competitive-examination books. It is trackable, transmitted by surface, address-specific and open to inspection.",
        ],
        points: [
          "Minimum weight: 300 g",
          "Maximum weight: 5 kg",
          "Transmission: surface",
          "Current tariff: ₹20 up to 300 g and ₹25 for 301–500 g, excluding applicable taxes",
        ],
        source: "India Post, Gyan Post and Domestic Tariff",
        origin: "current",
      },
      {
        kind: "list",
        title: "Current domestic mail catalogue",
        items: [
          "Letter and Letter Card",
          "Post Card and Book Post",
          "Speed Post Parcel",
          "Literature for the Blind",
          "Periodical Post and Registered Newspaper",
          "India Post Parcel Retail and India Post Parcel Last Mile",
          "Gyan Post",
        ],
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Product names are not the old class list",
        text: "The current catalogue is the answer for present services. The ten-class answer belongs to the historical PO Guide. Write the version that the question asks for.",
      },
    ],
  },
  {
    heading: "10. Practice questions",
    source: "PO Guide Part I, Clauses 97–144 · India Post domestic product pages",
    blocks: [
      { kind: "qa", question: "What is the current maximum weight of a letter?", answer: "500 g.", source: "India Post, Letter" },
      { kind: "qa", question: "What is the current tariff for a letter card?", answer: "₹2.50.", source: "India Post, Domestic Tariff" },
      { kind: "qa", question: "What is the current size of a post card?", answer: "140 × 90 mm, with maximum weight 5 g.", source: "India Post, Postcard" },
      { kind: "qa", question: "What is the key packing rule for Book Post?", answer: "It must remain open or easily examinable and must be marked Book Post.", source: "India Post, Book Post" },
      { kind: "qa", question: "Is Literature for the Blind free by air?", answer: "Postage is exempted, but the air-mail fee applies for air transmission.", source: "India Post, Literature for the Blind" },
      { kind: "qa", question: "What is the PO Guide answer for the number of inland classes?", answer: "Ten classes, when the question quotes the historical Guide classification.", source: "PO Guide Part I, Clause 97" },
      { kind: "qa", question: "What is the minimum weight of Gyan Post?", answer: "300 g.", source: "India Post, Gyan Post" },
    ],
  },
];
