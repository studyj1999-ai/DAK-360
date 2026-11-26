/**
 * DAK 360 — Chapter 4 — Postage & Payment Methods
 * ─────────────────────────────────────────────────────────────────────────────
 * Streamlined 3-section format:
 *   1. Payment of Postage, Stamps & Postal Stationery (Clauses 9, 10, 13-15)
 *   2. Licensed Franking Machines & Prepayment in Cash (Clauses 11, 12)
 *   3. High-Yield Exam Traps & Multi-Circle Solved PYQs
 *
 * Source: PO Guide Part I, Section I, Clauses 9-15.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Postage is the fee charged by the Post Office for the transmission of postal articles. PO Guide Part I establishes a clear hierarchy of payment: adhesive postage stamps and embossed stationery for retail users, licensed franking machines for business postings, and cash prepayment at authorized offices for bulk mailers.",
  why: "Examiners heavily test the technical rules of payment: where stamps must be affixed, licensing authority and posting limits for franking machines, the legal consequences of dropping franked articles in a letterbox, and statutory penalties for fictitious stamps under IPC Section 263A.",
  example: "A customer posts a letter with stamps affixed at the top-right corner; a commercial firm tenders 200 franked articles at its licensed counter accompanied by a Window Delivery Ticket; and a bulk mailer tenders 1,000 unregistered packets paying total postage in cash under official authorization.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1: Payment of Postage, Stamps & Postal Stationery
  // ==========================================================================
  {
    heading: "Payment of Postage, Stamps and Postal Stationery",
    source: "PO Guide Part I, Section I, Clauses 9, 10, 13-15",
    blocks: [
      {
        kind: "para",
        text: "Under Clause 9 of PO Guide Part I, full prepayment of postage is strongly advised. Fully prepaid articles receive expeditious transmission and priority in delivery, whereas unpaid or insufficiently paid articles are liable to detention for taxing postage due and are excluded from special mail deliveries.",
      },
      {
        kind: "diagram",
        diagramId: "ch04-pay-instruments",
      },
      {
        kind: "concept",
        title: "Methods of Prepayment & Affixing Stamps",
        lead: "Adhesive stamps, embossed stationery, and proper placement.",
        body: [
          "Postage must normally be prepaid using postage stamps issued under the authority of the Government of India. The Department also issues postal stationery with embossed stamp values (postcards, inland letter cards, and stamped envelopes). If postage exceeds the embossed value, the difference is made up by affixing additional adhesive stamps.",
          "Stamps must be affixed to the right-hand top corner of the address side of the article. Affixing stamps on the reverse side or across folds and edges is prohibited.",
        ],
        points: [
          "Placement: Top-right corner of the address side.",
          "Revenue Stamps: Issued by the Central Government, strictly invalid for postal charges.",
          "Philatelic Bureaux: Principal post offices maintain dedicated bureaux for philatelic and commemorative issues (Section VII).",
        ],
        source: "PO Guide Part I, Clause 10",
      },
      {
        kind: "table",
        title: "Rules on Stamp Validity & Revenue Protections",
        columns: ["Item / Condition", "Official Rule", "Consequence / Penalty"],
        rows: [
          ["Cut-out embossed stamps", "Stamps cut from embossed envelopes or cards cannot be used as adhesive stamps", "Treated as unpaid / defaced"],
          ["Defaced or reused stamps", "Stamps previously cancelled, oiled, or chemically cleaned are invalid", "Article treated as unpaid; fraudulent reuse penalized"],
          ["Perforated stamps", "Permitted for private identification if perforated with initials only (max 1/3 stamp area)", "Valid; perforation must not obliterate face value"],
          ["Fictitious / counterfeit stamps", "Manufacturing, possessing, or using fictitious stamps is a penal offense", "Criminal prosecution under Section 263A of Indian Penal Code"],
        ],
        source: "PO Guide Part I, Clauses 13-15",
      },
      {
        kind: "callout",
        tone: "caution",
        title: "Cut-Out Embossed Stamps Trap",
        text: "Candidates frequently assume that cutting out a valid embossed stamp from an unused envelope and pasting it onto another letter is legal. Under Clause 13, this is strictly prohibited—the article will be treated as unpaid and taxed double the deficiency on delivery.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2: Licensed Franking Machines & Prepayment in Cash
  // ==========================================================================
  {
    heading: "Licensed Franking Machines & Prepayment in Cash",
    source: "PO Guide Part I, Section I, Clauses 11 & 12",
    blocks: [
      {
        kind: "para",
        text: "Commercial firms with large correspondence volumes use licensed franking machines to print approved die impressions directly on articles or franking labels in lieu of adhesive stamps. For bulk mailers without machines, prepayment in cash is authorized at designated offices.",
      },
      {
        kind: "diagram",
        diagramId: "ch04-pay-toolbox",
      },
      {
        kind: "concept",
        title: "Franking Machine Licensing & Operating Framework",
        lead: "Statutory rules governing franking machine operations.",
        body: [
          "Licensing Authority: A franking machine license is issued by the Head of the Postal Division (Senior Superintendent or Superintendent of Post Offices). A separate license is required for each individual machine.",
          "Two Essential Dies: A valid franked impression must carry both the Value Die (amount of postage) and the License/Date Die (license number, date, and office of posting). The color of the impression must always be Bright Red.",
          "Rebate / Commission: A 3% rebate (historically 1.5% in early editions) is granted on the value of franks used beyond the prescribed threshold setting.",
        ],
        points: [
          "Posting offices: Tended only at the counter of not more than TWO designated post offices specified in the license.",
          "Required documentation: Each batch must be accompanied by the Window Delivery Ticket (WDT) and the licensee's Daily Docket with the final consignment of the day.",
          "Advancing dates: Articles bearing impressions of a previous date are not accepted.",
        ],
        source: "PO Guide Part I, Clause 11",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "Franked Articles in Letter Boxes = UNPAID",
        text: "Rule 11(7): If an article bearing a franked impression is posted in a letter box instead of being tendered at the designated counter, it is treated as an UNPAID article and taxed accordingly on delivery. This is one of the most frequently asked questions in postal examinations.",
      },
      {
        kind: "concept",
        title: "Prepayment of Postage in Cash",
        lead: "Procedure for bulk postings at authorized offices.",
        body: [
          "Prepayment of postage in cash is permitted at specially authorized Head Post Offices and major Sub Post Offices for bulk mailers posting large quantities of unregistered packets and letters.",
          "Minimum Posting Thresholds: A minimum of 500 articles at a time in big industrial cities and Head Offices, or 250 articles in other designated offices.",
          "Impression: Articles are marked with a distinct 'POSTAGE PAID' stamp in red or black ink, and a consolidated receipt is issued to the sender.",
        ],
        points: [
          "Minimum volume: 500 articles (large cities / HOs) or 250 articles (designated SOs).",
          "Applicability: Unregistered letters, packets, and circulars.",
          "Clearance: Eliminates the labor of affixing and cancelling thousands of individual adhesive stamps.",
        ],
        source: "PO Guide Part I, Clause 12",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3: High-Yield Exam Traps & Solved Multi-Circle PYQs
  // ==========================================================================
  {
    heading: "High-Yield Exam Traps & Multi-Circle Solved PYQs",
    source: "PO Guide Part I · Multi-Circle Solved Question Bank",
    blocks: [
      {
        kind: "callout",
        tone: "exam",
        title: "Five Essential Exam Traps for Chapter 4",
        text: "1. Franked articles dropped in letter boxes are treated as UNPAID (taxed double on delivery).\n2. Maximum 2 post offices can be authorized in a franking license for posting.\n3. The ink color for franking impressions is strictly Bright Red.\n4. Section 263A of IPC deals with the prohibition and penalties for fictitious stamps.\n5. Cash prepayment minimum is 500 articles in big cities (250 in smaller authorized offices).",
      },
      {
        kind: "qa",
        question: "If an article bearing a franking machine impression is posted in a letter box, how is it treated by the Post Office?",
        answer: "Under Clause 11 of PO Guide Part I, it is treated as an UNPAID article and postage due (double the deficiency) is charged on delivery.",
        source: "PO Guide Part I, Clause 11",
      },
      {
        kind: "qa",
        question: "Who is the competent authority to issue a license for using a postal franking machine?",
        answer: "The Head of the Postal Division (Senior Superintendent of Post Offices / Superintendent of Post Offices - SSPOs/SPOs).",
        source: "PO Guide Part I, Clause 11",
      },
      {
        kind: "qa",
        question: "At how many post offices can a licensee post articles bearing franked impressions?",
        answer: "At not more than TWO post offices specified in the license.",
        source: "PO Guide Part I, Clause 11",
      },
      {
        kind: "qa",
        question: "Which Section of the Indian Penal Code (IPC) prohibits the manufacture, possession, and use of fictitious postage stamps?",
        answer: "Section 263A of the Indian Penal Code (IPC).",
        source: "PO Guide Part I, Clause 15",
      },
    ],
  },
];
