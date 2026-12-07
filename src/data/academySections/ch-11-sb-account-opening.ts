/**
 * DAK 360 — Chapter 11 — Savings Bank: Account Opening
 * ─────────────────────────────────────────────────────────────────────────────
 * A v2 premium chapter, written to the PLAYBOOK.md standard.
 *
 * Authoring rules obeyed here:
 *   1. Ordered by the scheme's own logic — the scheme and its law first, then
 *      who may open, the opening procedure, the balance and interest rules,
 *      and nomination at opening (the scheme rules' own order).
 *   2. Today's official figures are the primary story — the 4% rate, the
 *      Rs 500 minimum and the 10th-to-last-day rule are quoted from the
 *      current scheme rules and the India Post website (Nov 2026).
 *   3. Study pack and enrichment material (Manual Vault entries, fact
 *      tables, case studies, exam traps, rapid-fire oneliners) is WOVEN
 *      into the exact concept it belongs to — nothing sits in a separate
 *      "from the website" section, nothing of value is homeless.
 *   4. Sub-headings are concept cards; the opening procedure is a steps
 *      block; official extracts are quotes with plain-English decodes.
 *   5. Dormancy machinery, transfer, closure and the Form B death claim
 *      are owned by the operations chapter (ch-12); they appear here only
 *      as one-line pointers, never as a second telling.
 *
 * Facts policy: every figure below is printed in the POSB Manual Vol VI
 * extracts, the SB scheme rules, or the India Post website extract carried
 * in the study pack / enrichment. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "The Post Office Savings Bank account is the foundation stone of every postal savings transaction: opened with Rs 500 at any CBS post office, paying 4% a year on the monthly minimum balance, and serving as the gateway through which RD, TD, MIS, SCSS, NSC, KVP, PPF and SSY are all held and paid. This chapter covers who may open the account, the KYC file and the counter procedure, the minimum balance and interest rules, and nomination at opening.",
  why: "No other scheme account moves until the SB account exists — the interest and maturity proceeds of every postal scheme flow through it — so the eligibility list, the KYC file and the 10th-to-last-day interest rule are asked straight from the book, year after year.",
  example: "Lakshmi, a homemaker from a village in Telangana, walks into the Branch Office with Rs 500 and her Aadhaar card. The Branch Postmaster takes her biometric eKYC on the IPPB device, opens the account in CBS, prints a passbook carrying the first entry, registers her husband as nominee and raises her RuPay card request — and she walks out ten minutes later eligible for every scheme in the family.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 1 — the scheme itself and the law it stands on
  // ==========================================================================
  {
    heading: "The Post Office Savings Bank",
    source: "Syllabus topic · POSB Manual Vol VI and the SB scheme rules",
    blocks: [
      {
        kind: "para",
        text: "Every postal savings relationship begins with one account. The Post Office Savings Bank account — POSB in every rule book — is opened with Rs 500 at any of the 1.55 lakh post offices that now run on the Core Banking System, and every other scheme, from RD to PPF, is held and paid through it. This section sets out what the account is and the law it stands on; the sections that follow take up who may open it, how it is opened, and the balance and interest rules that govern it once it exists.",
      },
      {
        kind: "figure",
        src: "/academy/images/indian-post-office-context.jpg",
        alt: "Indian post office building used as contextual study imagery",
        caption: "Context image: the post-office setting where POSB and small-savings services are delivered. This photograph is illustrative, not evidence of a particular counter procedure.",
        credit: "An indian post office — Pratheep P S / Wikimedia Commons — CC BY-SA 3.0",
        creditUrl: "https://commons.wikimedia.org/wiki/File:An_indian_post_office.JPG",
      },
      {
        kind: "quote",
        label: "The parent law — Government Savings Promotion Act, 1873",
        text: "All post office small savings schemes operate under the Government Savings Promotion Act 1873 and their respective 2019 scheme rules; deposits carry the sovereign guarantee of the Government of India.",
        decode: "One Act runs the whole family — SB, RD, TD, MIS, SCSS, NSC, KVP, SSY and PPF. A post office deposit is backed directly by the Government of India itself, not by deposit insurance — the bank model caps protection at DICGC's Rs 5 lakh.",
        source: "Government Savings Promotion Act, 1873; scheme rules 2019",
      },
      {
        kind: "concept",
        title: "One Act, one family of schemes",
        lead: "The statutory tree every postal scheme grows from",
        body: [
          "Every post office savings scheme operates under the Government Savings Promotion Act, 1873, and its respective 2019 scheme rules. The SB account, RD, TD, MIS, SCSS, NSC, KVP, SSY and PPF are all branches of this one statutory tree.",
          "Deposits in every one of them carry the sovereign guarantee of the Government of India. That is the structural difference from a bank: a bank deposit is insured by DICGC only up to Rs 5 lakh, while a post office deposit is backed by the Government itself.",
        ],
        points: [
          "Parent law — Government Savings Promotion Act, 1873",
          "Scheme rules — framed in 2019 under the Act",
          "Guarantee — sovereign, from the Government of India",
          "Bank contrast — DICGC insurance stops at Rs 5 lakh",
        ],
        source: "Government Savings Promotion Act, 1873; scheme rules 2019",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The gateway account",
        lead: "Why every other scheme runs through the SB account",
        body: [
          "The POSB account is not just another savings account — it is the gateway account. Every other postal savings scheme, RD, TD, MIS, SCSS, NSC, KVP, PPF and SSY, requires the customer to first hold a POSB account, because interest payments and maturity proceeds flow through it. One account, many products: that integration is what keeps the system simple.",
          "The scheme is old and its reach is unmatched. Created in 1882 to give Indians a safe, government-backed place for small savings, the POSB was the only bank in most of rural India until the nationalised banks arrived in 1969 — and even today, with 1.55 lakh post offices against about 1.4 lakh bank branches, the post office remains the only financial institution in thousands of villages.",
        ],
        points: [
          "Created — 1882, as a safe home for small savings",
          "Gateway — RD, TD, MIS, SCSS, NSC, KVP, PPF and SSY all ride on the SB account",
          "Reach — 1.55 lakh post offices against about 1.4 lakh bank branches",
        ],
        source: "POSB Manual Vol VI; Department of Posts history",
        origin: "book",
      },
      {
        kind: "definition",
        term: "CBS — Core Banking System",
        text: "The single digital platform on which all post office savings accounts are maintained, linking every office in the country. CBS is what makes any-branch banking possible: an account opened at one post office can be operated, updated and transferred at any other.",
        source: "Current CBS operating procedure, Department of Posts",
      },
    ],
  },

  // ==========================================================================
  // SECTION 2 — who may open (the scheme rules' own eligibility list)
  // ==========================================================================
  {
    heading: "Who may open an account",
    source: "SB scheme rules — who may open an account",
    blocks: [
      {
        kind: "para",
        text: "The scheme rules open with a short eligibility list, and the examiner reads it closely. Five kinds of applicant may come through the door; one category is barred by name. Learn the list as printed, because every wrong option in the paper is a variation of it.",
      },
      {
        kind: "quote",
        label: "POSB Manual — who may open an SB account",
        text: "A single adult; a joint account of up to three adults (jointly, or survivor / anyone or survivor); a guardian on behalf of a minor or a person of unsound mind; a minor above 10 years in his or her own name. NRI not eligible — a resident who becomes an NRI must close the account.",
        decode: "Five doors into the bank: alone, with up to two partners (three names maximum on the passbook), for a child, for a person who cannot manage his or her own affairs, and by a child of ten or more acting alone. The only person turned away at the door is a non-resident Indian.",
        source: "POSB Manual Vol VI / current scheme rules",
      },
      { kind: "diagram", diagramId: "ch11-sb-account-family" },
      {
        kind: "concept",
        title: "Joint accounts — up to three adults",
        lead: "Three names maximum, and the operating mode is fixed at opening",
        body: [
          "A POSB account may be held jointly by up to three adults — not two, a distinction the options love. At opening the holders choose how the account will operate: 'jointly', where all holders must sign every transaction, or 'either or survivor', where any one holder can operate the account alone.",
          "The mode is recorded in CBS and printed in the passbook, and it can be changed later only with the consent of all holders. The choice matters most on death — a survivor-mode account continues with the survivor, a strictly joint account does not — a consequence the account-operations chapter takes up in full.",
        ],
        points: [
          "Maximum — three adults on a joint account",
          "Mode 'jointly' — all holders sign every transaction",
          "Mode 'either or survivor' — any one holder operates alone",
          "Change of mode — only with every holder's consent",
        ],
        source: "POSB Manual, Rule 2; SB scheme rules",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "Guardians, minors and the age-10 rule",
        lead: "Who signs for a child, and when the child may sign alone",
        body: [
          "An account for a minor is opened and operated by the guardian. The natural guardian is the father; in his absence the mother operates the account, and a court-appointed guardian must produce the guardianship certificate. The same route serves a person of unsound mind, whose guardian operates the account on the depositor's behalf.",
          "The law gives a minor who has completed ten years a door of his or her own: from age 10 a minor may open and operate an account in his or her own name, with separate KYC and a specimen signature. At eighteen the account must be converted into a regular adult account with fresh KYC — the conversion procedure sits with the account's other operations.",
        ],
        points: [
          "Guardian order — father, then mother, then court-appointed with certificate",
          "Age 10 — a minor may hold and operate an account in his or her own name",
          "Guardian accounts also serve a person of unsound mind",
        ],
        source: "POSB Manual Vol VI; SB scheme rules",
        origin: "manual",
      },
      {
        kind: "table",
        title: "Who can open and operate a POSB account",
        columns: ["Account type", "Who operates it", "Key condition"],
        rows: [
          ["Single adult", "The holder", "Resident Indian, own KYC"],
          ["Joint, up to 3", "Jointly or either-or-survivor", "Mode chosen at opening"],
          ["Guardian for minor", "Father, else mother, else court-appointed", "Till the minor turns 18"],
          ["Guardian for a person of unsound mind", "The guardian", "Operates on the depositor's behalf"],
          ["Minor 10+ own name", "The minor", "Separate KYC and signature"],
          ["NRI", "Not eligible", "Must close on becoming NRI"],
        ],
        source: "POSB scheme rules",
        note: "Three names maximum on a joint account — options offering two are the classic trap.",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — one passbook, three legal states",
        text: "Meena is born in 2016. Her father opens an SB account in her name as guardian while she is two. In 2026, at ten, she can hold and operate an account in her own name with her own KYC and specimen signature. In 2034, at eighteen, the account converts to a regular adult account after fresh KYC. The same passbook travels through guardian-operated, minor-own and adult states without ever being closed. Age 10 and age 18 are the two KYC milestones of a minor's account — both tested, both fixed in law.",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The eligibility traps",
        text: "Joint accounts run to three adults — 'two' is the offered wrong option. An NRI can neither open nor hold an account: 'NRI can open with RBI permission' is a classic wrong option, and a resident who becomes an NRI must close the account. And the minor of ten-plus signs alone — the guardian has no hand in an own-name account once the separate KYC is done.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the KYC file and the counter procedure
  // ==========================================================================
  {
    heading: "Account opening procedure",
    source: "POSB Manual Vol VI — account opening procedure",
    blocks: [
      {
        kind: "para",
        text: "Opening the account is a single counter visit whenever Aadhaar eKYC succeeds. The Manual prescribes the file first, then the flow: form, KYC, CBS entry, deposit, passbook, nomination, card. Learn the sequence — statement questions quote it in order.",
      },
      {
        kind: "quote",
        label: "KYC at opening — the five-point file",
        text: "Aadhaar (biometric eKYC is the default), PAN card or Form 60 where PAN is unavailable, two recent passport photographs, address proof, and the initial deposit of Rs 500. Nomination is registered on Form 1 (single nominee) or Form 2 (multiple nominees with shares).",
        decode: "Aadhaar, PAN-or-Form-60, two photos, address proof, Rs 500 — that is the complete file. Nomination is strongly recommended but optional, and it can be changed or cancelled any time later on the same forms.",
        source: "POSB Manual Vol VI / current scheme rules",
      },
      {
        kind: "concept",
        title: "eKYC first, paper KYC as fallback",
        lead: "Aadhaar biometric is the default; a failure never stops the opening",
        body: [
          "Aadhaar-based eKYC, by biometric or OTP authentication, is the default method at the counter. If eKYC fails — a biometric mismatch, for instance — the account is simply opened with paper KYC using attested copies of the prescribed documents.",
          "Where the depositor has no PAN, Form 60 is taken instead, as the declaration of PAN status. Periodic re-KYC may be required later to keep the account active.",
        ],
        points: [
          "Default — Aadhaar eKYC, biometric or OTP",
          "Fallback — paper KYC with attested copies",
          "No PAN — Form 60",
          "Later — periodic re-KYC keeps the account active",
        ],
        source: "POSB Manual, Rule 14; SB scheme rules",
        origin: "manual",
      },
      { kind: "diagram", diagramId: "ch11-sb-opening-flow" },
      {
        kind: "steps",
        title: "From form to active account",
        items: [
          {
            title: "Account Opening Form (AOF-1)",
            text: "The customer fills in personal details, KYC details, nomination and the mode of the initial deposit.",
          },
          {
            title: "Aadhaar eKYC",
            text: "The PA captures the biometric (fingerprint or iris) through the IPPB/Aadhaar device; on failure, paper KYC with attested copies.",
          },
          {
            title: "CBS entry",
            text: "Customer data, photograph and KYC documents are uploaded, and a unique account number is generated.",
          },
          {
            title: "Initial deposit",
            text: "Rs 500 minimum, by cash, cheque or transfer — cash is accepted up to Rs 50,000, and above that a cheque or NEFT is mandatory under the PMLA rule.",
          },
          {
            title: "Passbook printed",
            text: "The passbook carries the account number, the customer's name and photograph, and the first transaction — it is the customer's primary record.",
          },
          {
            title: "Nomination registered",
            text: "Form 1 for a single nominee, Form 2 for multiple nominees with their shares.",
          },
          {
            title: "RuPay ATM card",
            text: "The card request is generated in CBS at CBS-enabled offices; the card is delivered in 7-10 days.",
          },
          {
            title: "Account active",
            text: "The customer can now open an RD, TD, MIS or any other scheme, all linked to the SB account.",
          },
        ],
        source: "POSB Manual Vol VI; CBS operating procedure",
      },
      {
        kind: "concept",
        title: "Card, cheque and net banking",
        lead: "The facilities that arrive with the account",
        body: [
          "A CBS savings account is a full modern bank account. On request the depositor receives a RuPay ATM-cum-debit card, interoperable through the NFS network at all bank ATMs; the annual fee is Rs 100 plus GST, currently waived in many cases. Cheque books are issued free of cost on request.",
          "Internet and mobile banking are available on request as well — the digital side of the account, from ePassbook to online scheme deposits, is taken up with the account's operations.",
        ],
        points: [
          "RuPay ATM-cum-debit card — all bank ATMs through NFS",
          "Annual card fee — Rs 100 plus GST (currently waived in many cases)",
          "Cheque book — free on request",
          "Internet and mobile banking — on request",
        ],
        source: "POSB Manual Vol VI; current CBS operating procedure",
        origin: "manual",
      },
    ],
  },

  // ==========================================================================
  // SECTION 4 — minimum balance and interest (the scheme's running rules)
  // ==========================================================================
  {
    heading: "Minimum balance and interest",
    source: "SB scheme rules — minimum balance and interest",
    blocks: [
      {
        kind: "para",
        text: "Two numbers govern the account once it is alive: Rs 500, the minimum balance, and 4%, the interest rate. The first decides whether the account stays in good standing; the second runs on the most-tested rule in the POSB syllabus — the 10th-to-last-day minimum.",
      },
      {
        kind: "quote",
        label: "SB interest — 4% on the 10th-to-last-day minimum",
        text: "Interest at 4% per annum (simple interest) is calculated on the minimum balance between the 10th and the last day of each month and credited annually at the end of the financial year.",
        decode: "The most-tested SB rule. Money in by the 10th earns for that month; money kept out till the month-end loses that month's interest. The interest is tallied month by month but paid into the account only once a year.",
        source: "India Post website — Saving Schemes, Nov 2026; POSB Manual Vol VI",
      },
      {
        kind: "concept",
        title: "Minimum balance and the silent account",
        lead: "Rs 500 parked from the 10th keeps the account in good standing",
        body: [
          "The minimum balance for a savings account is Rs 500. If the balance falls below Rs 500 between the 10th and the last day of any month, the account becomes silent — it still works, but its condition is flagged. There is no statutory maximum balance, though very large balances may attract scrutiny under the PMLA.",
          "Silent is not the end of the road. Three financial years of inactivity is: the account then becomes dormant and stays frozen until it is reactivated. The dormancy machinery — what counts as inactivity and how the account is revived — belongs to the account's operations and is treated there in full.",
        ],
        points: [
          "Minimum balance — Rs 500",
          "Below Rs 500 between the 10th and month-end — silent, still operational",
          "No statutory maximum — large balances may attract PMLA scrutiny",
          "Three financial years of inactivity — dormant, frozen until reactivated",
        ],
        source: "POSB Manual, Rule 4; SB scheme rules",
        origin: "manual",
      },
      {
        kind: "concept",
        title: "The 10th-to-last-day rule",
        lead: "How SB interest is actually counted — the most-tested rule in the syllabus",
        body: [
          "Interest accrues at 4% per annum, simple interest, on the minimum balance held between the tenth day and the last day of each month. Money deposited after the 10th earns nothing for that month; money withdrawn before the last day reduces what the month is credited on.",
          "The interest is tallied month by month but paid only once a year — it is credited to the account at the end of the financial year, not monthly. And there is no compounding inside the SB rate itself: 4% simple, month by minimum-month, is the whole arithmetic.",
        ],
        points: [
          "Rate — 4% per annum, simple interest",
          "Basis — minimum balance between the 10th and the last day of the month",
          "Deposit by the 10th — or the deposit earns nothing that month",
          "Credit — once a year, at the end of the financial year",
        ],
        source: "India Post website — Saving Schemes, Nov 2026; POSB Manual, Rule 7",
        origin: "current",
      },
      {
        kind: "callout",
        tone: "insight",
        title: "Case study — the 28th-of-the-month deposit that earned nothing",
        text: "Mr. Rao holds Rs 30,000 in his SB account. On the 28th he deposits another Rs 20,000. For that month the post office takes the minimum balance between the 10th and the last day — and until the 28th the balance was only Rs 30,000, so the month is credited on Rs 30,000: interest equals 30,000 x 4% / 12, or Rs 100. Had he walked in on the 9th, the whole month would have counted Rs 50,000: interest of Rs 166.67. The nine-day wait cost him about Rs 67 for that single month. The 10th is the cut-off, not the month-end.",
      },
      {
        kind: "concept",
        title: "Tax on the interest — 80TTA and 80TTB",
        lead: "Taxable by default, with two exemption ceilings",
        body: [
          "SB interest is taxable as income from other sources. The post office deducts no TDS; the depositor must declare the interest in the income-tax return.",
          "Two exemption ceilings soften this. Under Section 80TTA, savings-account interest up to Rs 10,000 a year is exempt for individuals and HUFs; senior citizens get Rs 50,000 under Section 80TTB, from FY 2018-19. The two figures get swapped in options — fix the pairing: 10,000 general, 50,000 senior.",
        ],
        points: [
          "Taxable — as income from other sources; no TDS by the post office",
          "80TTA — Rs 10,000 a year exempt, individuals and HUFs",
          "80TTB — Rs 50,000 for senior citizens",
          "Declare the balance of the interest in the ITR",
        ],
        source: "Income-tax Act, Sections 80TTA and 80TTB, as carried in the POSB study pack",
        origin: "current",
      },
      { kind: "stats" },
      {
        kind: "table",
        title: "SB numbers to memorise — opening, interest and tax",
        columns: ["Item", "Figure", "Why it matters"],
        rows: [
          ["Minimum balance", "Rs 500", "Below this from the 10th, the account goes silent"],
          ["Interest rate", "4% p.a., simple", "India Post website, Nov 2026"],
          ["Interest basis", "Minimum balance, 10th to last day", "Deposits after the 10th earn nothing that month"],
          ["Interest credit", "Annually at FY end", "Calculated monthly, paid yearly"],
          ["Joint account maximum", "3 adults", "Not 2 — a favourite wrong option"],
          ["Minor's own account", "From age 10", "With separate KYC"],
          ["Dormancy", "3 financial years inactivity", "Reactivation: fresh KYC + Rs 500"],
          ["Cash deposit PAN trigger", "Rs 50,000 a day", "PMLA rule, not a POSB rule"],
          ["Cash withdrawal by slip", "Up to Rs 20,000", "Above that, cheque or NEFT"],
          ["Tax-free interest (80TTA)", "Rs 10,000 (Rs 50,000 under 80TTB for seniors)", "Declare the rest in the ITR"],
        ],
        source: "POSB Manual Vol VI / current scheme rules; India Post website — Saving Schemes, Nov 2026",
        note: "4% is simple interest — there is no compounding inside the SB rate itself.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 5 — nomination at opening
  // ==========================================================================
  {
    heading: "Nomination at opening",
    source: "SB scheme rules — nomination at opening",
    blocks: [
      {
        kind: "para",
        text: "One optional form at opening decides how fast the family gets the money on the depositor's death. Nomination costs nothing, takes a minute, and converts a potential court case into a counter transaction.",
      },
      {
        kind: "quote",
        label: "Nomination at opening",
        text: "The depositor may register nomination in favour of up to four nominees, specifying the share of each. Nomination in favour of a minor may name a person to receive payment during the minority of the nominee. Nomination may be made, varied or cancelled at any time.",
        decode: "One form at opening names who receives the balance on death — up to four names, each with a share. A minor nominee needs an adult appointed to receive the money during the minority. Nothing here is frozen: the same forms vary or cancel the nomination later.",
        source: "POSB scheme rules, 2023 amendment",
      },
      {
        kind: "concept",
        title: "Form 1, Form 2 and the four-nominee limit",
        lead: "The nomination forms, the shares, and the minor nominee",
        body: [
          "Nomination may be filed at opening or any time later. Form 1 names a single nominee; Form 2 names several — up to four — with each nominee's share of the balance specified. Nomination can be varied or cancelled at any time on the same forms.",
          "A nominee may be a minor, in which case a person is appointed to receive the money during the nominee's minority. And the payoff is the cleanest sentence in the rule book: a registered nomination lets the claimant receive the balance on death without a succession certificate.",
        ],
        points: [
          "Form 1 — a single nominee",
          "Form 2 — multiple nominees, up to four, with shares specified",
          "Minor nominee — a person is appointed to receive during minority",
          "Varied or cancelled — any time, on the same forms",
        ],
        source: "POSB Manual, Rule 6; SB scheme rules, 2023 amendment",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The nomination traps",
        text: "Nomination is recommended, not mandatory — but without it the heirs need a succession certificate, and the indemnity route currently reaches only up to Rs 5 lakh. Multiple nominees with shares always means Form 2, never Form 1. And the ceiling is four nominees — a number the options enjoy bending.",
      },
    ],
  },
];
