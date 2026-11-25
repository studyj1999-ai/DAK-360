/**
 * DAK 360 — Chapter 2 — Postal Articles: Definition & Types
 * ─────────────────────────────────────────────────────────────────────────────
 * A premium v2 chapter file, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the Guide's own clause order — the classification first
 *      (Section II's own list: letters, letter cards, postcards, packets,
 *      parcels, registered newspapers), then the service-bearing articles
 *      (insured, value-payable), closing at the border with foreign post.
 *   2. Study-pack extracts and enrichment material (Manual Vault entries,
 *      fact tables, case studies, exam traps, rapid-fire oneliners) are
 *      WOVEN into the exact concept they belong to — nothing homeless,
 *      nothing repeated.
 *   3. Sub-headings are concept cards; the counter's class-fixing routine
 *      is a steps block; each article type is a definition-style quote plus
 *      its teaching card; the concessional family is gathered in one table;
 *      the weight limits close as a factgrid ladder.
 *
 * Facts policy: every figure below is printed in PO Guide Part I, its study
 * pack, or the chapter's enrichment (Manual Vault extracts). No emoji,
 * English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Everything a customer hands across the counter to be sent by post is a postal article, and the PO Guide Part I sorts every inland article into six classes — letters, letter cards, postcards, packets, parcels and registered newspapers. The class decides the postage, the weight limit and the mail stream the article travels in; this chapter takes each class in the Guide's own order, then follows the article to the foreign border.",
  why: "No counter transaction can begin until the class is fixed, because the class carries the rate, the limits and the handling rules. The examiner quotes these limits year after year, straight from Section II of the Guide.",
  example: "A customer presents four items at one window: a birthday card in a sealed envelope (a letter), a wedding photograph printout on a folded pre-paid card (a letter card), a small bag of silk samples for a buyer (a pattern and sample packet) and a 3 kg box of Diwali sweets (a parcel). The counter assistant fixes a different class for each, charges each its own postage, and dispatches them into different mail streams.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the classification itself, and the conditions of acceptance
  // ==========================================================================
  {
    heading: "Classes of inland articles",
    source: "Syllabus topic · PO Guide Part I, Section II",
    blocks: [
      {
        kind: "para",
        text: "The Department classifies mail because each type travels differently: a thin letter can be sorted by machine at 30,000 pieces an hour, while a 5 kg parcel cannot pass through a machine at all. The class an article belongs to fixes its postage, its weight and size limits, and the bag it rides in. This section sets out the classification itself, the conditions every article must satisfy before acceptance, and the routine by which the counter fixes the class.",
      },
      {
        kind: "definition",
        term: "Postal article",
        text: "Anything a customer hands to the post office to be sent by post, from a single postcard to a sealed parcel. The Guide's classes for inland articles are printed in the clause quoted below.",
        source: "PO Guide Part I, Section II",
      },
      {
        kind: "quote",
        label: "Classes of inland articles (as printed in the Guide)",
        text: "Articles transmitted by inland post are classified as letters, letter cards, postcards, packets, parcels and registered newspapers. The class follows the contents: a communication in a closed cover is a letter; printed books, periodicals and newspapers alone make a book packet; trade samples make a pattern or sample packet; merchandise and goods make a parcel.",
        decode: "Six classes, and the contents — never the wrapper — decide the class. Learn the list in this order: it is quoted verbatim in the paper, and every card in this chapter expands one word of it.",
        source: "PO Guide Part I, Section II (Letter & Parcel Post)",
      },
      { kind: "diagram", diagramId: "ch02-class-limits" },
      {
        kind: "steps",
        title: "How the counter fixes the class",
        items: [
          {
            title: "Ask what is being posted",
            text: "The counter assistant opens with the category question — letter, card, packet, parcel or newspaper — because the class decides everything that follows.",
          },
          {
            title: "Check contents, weight and dimensions",
            text: "The article is examined against the prescribed limits for the class it claims: contents, weight and size must all fit.",
          },
          {
            title: "Calculate the postage",
            text: "Postage follows the type, the weight slab and the distance — the three dials of the tariff.",
          },
          {
            title: "Affix the payment",
            text: "Postage stamps are affixed, or a franking machine impression is struck for bulk postings.",
          },
          {
            title: "Send it into the right stream",
            text: "The article joins the letter mail, parcel mail or periodical mail stream and is dispatched in the appropriate bag with its corresponding label.",
          },
        ],
        source: "PO Guide Part I, Section II — the counter routine",
      },
      {
        kind: "concept",
        title: "The three conditions before acceptance",
        lead: "What the counter verifies before affixing the postage",
        body: [
          "Before the counter accepts any article, it must satisfy three conditions. It must be within the prescribed weight and size limits for its class. It must not contain prohibited articles — coins, bullion, ornaments, jewellery, precious stones, explosives and the like. And it must be properly packed and sealed where the class requires it.",
          "The counter assistant verifies all three before affixing the postage; an article that fails any one of them is refused or re-classed, never waved through.",
        ],
        points: [
          "Within the prescribed weight and size limits",
          "Free of prohibited contents",
          "Properly packed and sealed where required",
        ],
        source: "PO Guide Part I, Section II",
        origin: "book",
      },
      {
        kind: "quote",
        label: "Clause 17 — Valuables (as printed in the Guide)",
        text: "Coins, bullion, gold or silver ornaments, jewellery, or precious stones shall not be sent by post except as permitted by the Post Office.",
        decode: "Cash-like and valuable contents cannot ride in ordinary mail. They travel only as the Post Office permits — insured post, and insured articles must in any case be registered. Remember the chain: valuables mean insurance, and insurance means registration; the next chapter makes that compulsory.",
        source: "PO Guide Part I, p.1 (Section I, Clause 17)",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — the letter post: letters, letter cards, postcards
  // ==========================================================================
  {
    heading: "Letters, letter cards and postcards",
    source: "PO Guide Part I, Section II — Letter Post",
    blocks: [
      {
        kind: "para",
        text: "The letter post carries written communication in three physical forms: the letter, sealed inside a cover; the letter card, a sheet that folds into its own cover; and the postcard, a single open card. Learn them as a falling ladder of privacy and price — sealed, folded, open — because the examiner tests the differences between them more than the definitions themselves.",
      },
      {
        kind: "quote",
        label: "The letter — as defined in the Guide",
        text: "A letter is any communication in writing, or in any other form of expression that can be read by the human eye, sent in a closed cover; the maximum weight of an inland letter is 2 kg.",
        decode: "'Closed cover' is the key phrase — the contents travel sealed, so the post office cannot read them in transit, and letters therefore carry the highest postage among unregistered mail. The 2 kg limit is the number examiners love.",
        source: "PO Guide Part I, Section II — Letter Post",
      },
      {
        kind: "concept",
        title: "The letter — sealed, and free to carry enclosures",
        lead: "The classic form: a private communication in a closed cover",
        body: [
          "Because the cover is closed, a letter may carry enclosures — a photograph, a certificate, a cheque — anything within its weight ceiling. The sealed cover also earns the letter priority handling among paper mail: it is the customer's private communication, and the Department prices that privacy and priority at the top of the unregistered tariff.",
          "A letter may also be registered for an extra fee, and insured for a declared value — the two services taken up in full by their own chapters.",
        ],
        points: [
          "Closed cover — contents sealed from the handler's eye",
          "Enclosures allowed, within the 2 kg ceiling",
          "May be registered and insured",
        ],
        source: "PO Guide Part I, Section II — Letter Post",
        origin: "book",
      },
      {
        kind: "quote",
        label: "The letter card — as defined in the Guide",
        text: "A letter card is a sheet of paper folded once, with the address on the outside and the communication inside, fastened by gummed flaps; it is prepaid and cannot contain any enclosure.",
        decode: "A do-it-yourself envelope: fold, write inside, gum the flaps shut. The price includes the postage — nothing to affix — but not even a single photograph may travel inside it.",
        source: "PO Guide Part I, Section II — Letter Post",
      },
      {
        kind: "concept",
        title: "The letter card — the letter without an envelope",
        lead: "Pre-paid in its price, sealed by its own flaps",
        body: [
          "The letter card strips the letter down to a single sheet: the message is written on the inside, the address on the outside, and the gummed flaps do the sealing. Because the printed price includes the postage, the sender affixes nothing — the card is its own stamp and cover together.",
          "The strict condition is that nothing else may travel inside. The all-inclusive price assumes only the card itself moves; an enclosure turns the article into something it was never sold as.",
        ],
        points: [
          "Folded once, gummed flaps, address outside",
          "Pre-paid — the price includes the postage",
          "No enclosures of any kind",
        ],
        source: "PO Guide Part I, Section II — Letter Post",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the photograph inside the letter card",
        text: "A student buys a letter card, writes his message inside, then slips a passport-size photograph under the flap to save the envelope cost. At the counter the assistant refuses the article as booked: a letter card cannot contain any enclosure, and its concessional all-inclusive price assumes only the card itself travels. He either removes the photograph or buys an envelope and pays letter postage. Lesson: enclosures need a letter (a closed cover) or a packet — never a letter card.",
      },
      {
        kind: "quote",
        label: "The postcard — as defined in the Guide",
        text: "A postcard is a single card of prescribed size (14 x 9 cm) on which the address is written on one half and the communication on the other; picture postcards and reply postcards are also recognised.",
        decode: "The cheapest open communication — anyone handling it can read it, which is exactly why it costs the least. The card's face is split: one half for the address, the other for the message.",
        source: "PO Guide Part I, Section II — Letter Post",
      },
      {
        kind: "definition",
        term: "Reply postcard",
        text: "Two postcards attached as a pair, divided by a perforated line: the receiver detaches the second, pre-paid card and posts it back as the answer. One purchase, two journeys — the sender prepays both the question and the reply.",
        source: "PO Guide Part I, Section II — Letter Post",
      },
      { kind: "diagram", diagramId: "ch02-three-letter-forms" },
      {
        kind: "callout",
        tone: "exam",
        title: "The three forms — the pairs the examiner swaps",
        text: "Letter vs letter card — a letter is a CLOSED cover and may carry enclosures; a letter card is a folded card that cannot carry any enclosure. Postcard vs letter card — the postcard is open (the message is visible to every handler); the letter card folds shut with the message inside. Memory hook: letter card = letter without an envelope; postcard = card without an envelope; letter = sealed cover.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the packet family: book, pattern and sample, blind literature
  // ==========================================================================
  {
    heading: "Book packets, pattern and sample packets, and blind literature",
    source: "PO Guide Part I, Section II — Packets",
    blocks: [
      {
        kind: "para",
        text: "Below the letter post sits the packet family: articles that are not private communications but printed matter or trade goods. The Department carries them at lower rates because they are lower-priority mail, open to inspection — and each member of the family has its own weight ceiling, which the examiner quotes as a set. Three members matter: the book packet, the pattern and sample packet, and blind literature.",
      },
      {
        kind: "quote",
        label: "Book packets (as printed in the Guide)",
        text: "A book packet may contain only printed books, periodicals and newspapers; it must not contain any letter or other written communication. The maximum weight of an inland book packet is 5 kilograms. Articles entitled to concessional or free transmission must show the class, such as 'Book Post', at the top of the address side.",
        decode: "Printed matter rides cheaper than private secrets, on one strict condition: nothing written to a person may travel inside. One personal chit and the concession ends — the whole article is charged as a letter, at letter postage.",
        source: "PO Guide Part I, Section II (book packets)",
      },
      {
        kind: "concept",
        title: "The book packet — printed matter at a concessional rate",
        lead: "Books, journals and periodicals — and nothing written to anyone",
        body: [
          "The book packet exists because printed matter is open to inspection and cheaper to carry than a sealed communication. Inside may go printed books, journals, periodicals and newspapers — the printed works themselves, and nothing else.",
          "The concession is visible on the face of the article: the class is shown at the top of the address side, so every hand that touches the packet can see it rides as Book Post. Break the condition — slip a note to the recipient inside — and the whole article pays letter postage, not just the note.",
        ],
        points: [
          "Contents — printed books, periodicals, newspapers only",
          "Weight — up to 5 kilograms",
          "Endorsement — 'Book Post' at the top of the address side",
          "One written chit inside — the whole article charged at the letter rate",
        ],
        source: "PO Guide Part I, Section II — Packets",
        origin: "book",
      },
      {
        kind: "quote",
        label: "Pattern and sample packets (as printed in the Guide)",
        text: "Pattern and sample packets contain trade samples and similar merchandise, transmitted at packet rates subject to a maximum weight of 2 kg.",
        decode: "A silk swatch a merchant sends a buyer is neither a letter nor a parcel — it is a sample packet. Its ceiling (2 kg) is lower than a book packet's (5 kg); do not mix the two numbers.",
        source: "PO Guide Part I, Section II — Packets",
      },
      {
        kind: "concept",
        title: "Pattern and sample packets — the merchant's mail",
        lead: "Trade samples at packet rates, up to 2 kilograms",
        body: [
          "When the contents are physical goods rather than printed matter — cloth patterns, product samples, merchandise sent for a buyer's inspection — the article moves as a pattern or sample packet, at rates below the letter rate. It is the trading community's class: cheap enough for commerce, capped at 2 kilograms.",
          "The number is the trap. Book packet 5 kg, sample packet 2 kg — both are 'packets', and the examiner swaps their ceilings as a standing question.",
        ],
        points: [
          "Contents — trade samples and similar merchandise",
          "Weight — up to 2 kilograms (the book packet's 5 kg is the confusable)",
        ],
        source: "PO Guide Part I, Section II — Packets",
        origin: "book",
      },
      {
        kind: "quote",
        label: "Blind literature (as printed in the Guide)",
        text: "Books, papers and periodicals embossed for the use of the blind are transmitted free of postage (or at concessional rates), in keeping with a long-standing convention.",
        decode: "Reading material for the blind is the freest mail of all — the strongest concession in the entire tariff, and a one-liner in almost every recruitment paper.",
        source: "PO Guide Part I, Section II — Concessional Articles",
      },
      {
        kind: "concept",
        title: "Blind literature — the freest mail of all",
        lead: "Free postage, a 7 kg ceiling, and its own endorsement",
        body: [
          "Books, papers and periodicals embossed for use of the blind form a class of their own. Inland blind literature is transmitted free of postage, and its weight ceiling stands at 7 kilograms — higher than the 5 kilograms allowed for an ordinary book packet, a deliberate generosity.",
          "The packet must bear the endorsement 'Blind Literature' on the address side so the concession is visible at every stage of handling. The principle travels internationally too: blind literature moves free across the member countries of the Universal Postal Union, and the inland rule mirrors that long-standing courtesy.",
        ],
        points: [
          "Postage — free, the strongest concession in the tariff",
          "Weight — up to 7 kilograms, above the book packet's 5",
          "Endorsement — 'Blind Literature' on the address side",
        ],
        source: "PO Guide Part I, Section II — blind literature packets",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The packet-family traps",
        text: "Book packet 5 kg vs pattern and sample packet 2 kg — both are packets; quoting one ceiling for the other costs the mark. Letter 2 kg vs parcel 35 kg — the two most-quoted limits in the paper; never swap them. And the blind literature concession applies to literature embossed FOR the blind — not to ordinary books about blindness.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — parcels and registered newspapers; insured and value-payable
  // ==========================================================================
  {
    heading: "Parcels and registered newspapers",
    source: "PO Guide Part I, Section II · Periodicals, Clauses 132-141",
    blocks: [
      {
        kind: "para",
        text: "The Guide's class list ends with the two heavyweights: the parcel, which carries goods, and the registered newspaper, which carries the press in bulk. Two further designations — insured and value-payable — are not classes of contents but services an article can carry, and they complete the picture of what may be handed across the counter.",
      },
      {
        kind: "concept",
        title: "Parcels — the goods stream",
        lead: "Merchandise and goods beyond the packet limits",
        body: [
          "When the contents are merchandise and the weight runs past the packet limits, the article becomes a parcel: booked at the parcel counter, packed to parcel standards in a strong box, and carried in a separate parcel stream because it is heavier and needs separate handling. Postage is fixed by weight and distance, and the contents are declared at booking.",
          "The general inland ceiling is up to 35 kilograms for an ordinary parcel, subject to the parcel class — the largest weight number in the paper, and the easiest to swap with the letter's 2 kg.",
        ],
        points: [
          "Contents — merchandise and goods, declared at booking",
          "Packing — a strong box, to parcel standards",
          "Ceiling — up to 35 kg, subject to parcel class",
          "Stream — the parcel mail bag, separate from letter mail",
        ],
        source: "PO Guide Part I, Section II — Parcel Post",
        origin: "book",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the sweets box that could not be a letter",
        text: "A customer seals 3 kg of Diwali sweets inside a thick envelope and asks for letter postage. The counter assistant weighs it: 3 kg, over the 2 kg letter limit — and the contents are goods, not a communication. She explains that contents plus weight decide the category: the box must be booked as a parcel, packed in a strong box, and charged by weight and distance. Lesson: the category of an article is decided by its contents and weight under the rules — never by the packing or the customer's preference.",
      },
      {
        kind: "quote",
        label: "Clauses 132-141 — Registered newspapers (as printed in the Guide)",
        text: "Newspapers and periodicals registered under the prescribed clauses are transmitted at concessional rates when posted by the publisher in bulk; registration requires the publisher to file a declaration and furnish copies of each issue.",
        decode: "The cheap newspaper rate is a publisher's privilege, not a reader's. The title must be registered with the Head of the Circle, and the publisher must deposit copies of every issue as a condition of the concession.",
        source: "PO Guide Part I, Clauses 132-141 (Periodicals)",
      },
      {
        kind: "concept",
        title: "Registered newspapers — the publisher's privilege",
        lead: "Concessional transmission for the registered press, posted in bulk",
        body: [
          "Newspapers and periodicals registered with the Department under the periodical-registration clauses ride at a concessional rate when the publisher posts them in bulk — thousands of copies to one town need one bag label and one entry in the dispatch book, which is why the rate is low. Registration works as a contract: the publisher files a declaration, the title is registered with the Head of the Circle, and two copies of each issue are furnished to the Department.",
          "The concession never attaches to the single copy. A reader posting one newspaper gets no concessional rate — the privilege belongs to the bulk-posting publisher alone.",
        ],
        points: [
          "Concessional rate — only when posted by the publisher in bulk",
          "Registration — declaration filed, title registered with the Head of the Circle",
          "Condition — two copies of each issue furnished to the Department",
        ],
        source: "PO Guide Part I, Clauses 132-141",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Insured articles — the article carrying a declared value",
        lead: "Letters, packets and parcels insured for their value",
        body: [
          "A letter, packet or parcel may be insured for a declared value: the sender states the value, and the Department becomes answerable for that amount. Insured articles travel in separate insured bags and are entered in separate registers — the money-class mail of the network.",
          "Not every class qualifies. Postcards and letter cards cannot be insured; only the classes that can carry documents or goods — letters, packets and parcels — can carry a declared value.",
        ],
        points: [
          "Available for — letters, packets and parcels",
          "Not available for — postcards and letter cards",
          "Handling — separate insured bags, separate registers",
        ],
        source: "PO Guide Part I, Section II (see Chapter 8 — insured post)",
        origin: "book",
      },
      {
        kind: "concept",
        title: "Value-payable articles — the post office as collecting agent",
        lead: "VPP: the price collected from the addressee, remitted to the sender",
        body: [
          "On value-payable post, the packet or parcel travels with a price attached: the post office collects the price of the goods from the addressee at the door, and remits it to the sender through a money order. The mail service and the payment ride together — the customer pays on delivery, the seller is paid after it.",
          "Value-payable post is a service carried by packets and parcels, and is taken up fully in its own chapter.",
        ],
        points: [
          "The post office collects the price of goods from the addressee",
          "The amount is remitted to the sender via money order",
          "Carried by — packets and parcels",
        ],
        source: "PO Guide Part I, Section II (see Chapter 4 — value-payable post)",
        origin: "book",
      },
      {
        kind: "table",
        title: "Concessional and special categories",
        columns: ["Category", "Concession", "Condition"],
        rows: [
          ["Blind literature", "Free (or concessional) postage", "Must be embossed for use of the blind"],
          ["Registered newspapers", "Concessional rate", "Title registered with the Head of the Circle; posted by the publisher in bulk"],
          ["Book packets", "Lower than letter rate", "Printed matter only; no personal communication inside"],
          ["Reply postcard", "Prepaid reply", "A pair of cards; the second half carries the reply back"],
          ["Insured articles", "Full value cover", "Letters, packets and parcels only (not postcards or letter cards)"],
        ],
        source: "PO Guide Part I, Section II & Clauses 132-141",
        note: "Every concessional rate rides on a condition — embossed for the blind, printed matter only, publisher's bulk, a declared value. Ask what the condition is, and the category names itself.",
      },
      {
        kind: "factgrid",
        title: "The weight-limit ladder — five numbers, one strip",
        facts: [
          { label: "Letter", value: "2 kg" },
          { label: "Pattern or sample packet", value: "2 kg" },
          { label: "Book packet", value: "5 kg" },
          { label: "Blind literature", value: "7 kg" },
          { label: "Ordinary inland parcel", value: "Up to 35 kg" },
        ],
        source: "PO Guide Part I, Section II",
      },
    ],
  },

  // ==========================================================================
  // SECTION 5 — the border: foreign post
  // ==========================================================================
  {
    heading: "Foreign post",
    source: "Post Office Guide Part II — foreign post",
    blocks: [
      {
        kind: "para",
        text: "Everything this chapter has described is inland post, ruled by the Post Office Guide Part I. The moment an article crosses a border it enters a different world — foreign post, ruled by the Post Office Guide Part II and by the Acts of the Universal Postal Union, the common code of the world's postal administrations, of which India has been a member since 1876.",
      },
      {
        kind: "quote",
        label: "Foreign post (as printed in the Guide)",
        text: "Foreign postal articles are dealt with under the Post Office Guide Part II and the Acts of the Universal Postal Union, of which India is a member. The letter post comprises letters, letter cards, postcards, printed papers, small packets, blind literature and aerogrammes; parcels are carried under parcel agreements with the foreign administrations concerned. Articles other than documents must bear a customs declaration.",
        decode: "Inland rules stop at the border. The classes also change shape: foreign letter post speaks of printed papers, small packets and aerogrammes, and parcels move under separate agreements. Anything that is not a document must declare itself to customs.",
        source: "Post Office Guide Part II (foreign post)",
      },
      {
        kind: "concept",
        title: "One border, two rulebooks",
        lead: "What changes when the article leaves India",
        body: [
          "The classes change shape at the border: the familiar book packet gives way to printed papers and small packets, and parcels move under parcel agreements with the foreign administrations concerned. Articles other than documents must carry a customs declaration, and the restrictions on currency and valuables are tighter than inland.",
          "Blind literature keeps its courtesy across the border: it moves free among the member countries of the Universal Postal Union, the same principle the inland rule mirrors.",
        ],
        points: [
          "Governed by — Guide Part II and the Acts of the UPU",
          "India — a UPU member since 1876",
          "Non-document articles — customs declaration required",
          "Currency and valuables — tighter restrictions than inland",
        ],
        source: "Post Office Guide Part II + PO Guide Part I, Section II",
        origin: "book",
      },
      {
        kind: "definition",
        term: "Aerogramme",
        text: "A single sheet folded into an envelope, with the postage printed on it and transmission by air — a form historical for inland post but alive in the foreign letter post, where it is a recognised class.",
        source: "PO Guide Part I, Section II · Post Office Guide Part II",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The border questions",
        text: "Which book governs foreign articles? The Post Office Guide Part II, together with the Acts of the Universal Postal Union — never Part I alone. Since when has India been a UPU member? 1876. What must a foreign article other than a document carry? A customs declaration.",
      },
    ],
  },
];
