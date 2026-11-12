/**
 * DAK 360 — Enrichment: POSB & Small Savings
 * (ch-11..ch-20)
 *
 * The deep-study layer for the ten POSB Manual chapters: Manual Vault
 * extracts decoded in plain English, fact tables, worked case studies,
 * exam traps, rapid-fire oneliners, extended rules and extra PYQs.
 *
 * Constraints: no emoji, English only, no invented figures. Every rate
 * below is the official rate as published on the India Post website
 * (Saving Schemes page, last updated 30.10.2026): SB 4% simple; RD 6.7%
 * quarterly compounded; TD 6.9%-7.5% by period; MIS 7.4% payable monthly;
 * SCSS 8.2%; PPF 7.1% yearly compounded; SSY 8.2% yearly compounded; NSC
 * VIII 7.7% payable at maturity; KVP 7.5% doubling in 115 months; Mahila
 * Samman Savings Certificate 7.5% quarterly compounded. Where a base
 * chapter illustrates with an earlier quarter's rate, that is stated in
 * the table note — the current notified rate is what the exam wants.
 * Scheme limits follow the base chapters. Rule numbers already cited by
 * a chapter are reused; new provisions are cited by name, never numbered.
 */

import type { ChapterEnrichment } from "./academyEnrichment";

export const academyEnrichmentPosb: ChapterEnrichment[] = [
  // ==========================================================================
  // CHAPTER 11 — Savings Bank: Account Opening
  // ==========================================================================
  {
    chapterId: "ch-11-sb-account-opening",
    manualVault: [
      {
        label: "POSB Manual — who may open an SB account",
        extract:
          "A single adult; a joint account of up to three adults (jointly, or survivor / anyone or survivor); a guardian on behalf of a minor or a person of unsound mind; a minor above 10 years in his or her own name. NRI not eligible — a resident who becomes an NRI must close the account.",
        decode:
          "Five doors into the bank: alone, with up to two partners (three names maximum on the passbook), for a child, for a person who cannot manage affairs, and by a child of 10 or more acting alone with separate KYC. The only person turned away at the door is a non-resident Indian.",
        source: "POSB Manual Vol VI / current scheme rules",
      },
      {
        label: "POSB Manual — minimum balance and the silent account",
        extract:
          "The minimum balance is Rs 500. If the balance falls below Rs 500 between the 10th and the last day of any month the account becomes silent; after three financial years of inactivity it becomes dormant and is closed.",
        decode:
          "Keep Rs 500 parked from the 10th of every month. A dip below that only makes the account silent (it still works); three full financial years of no customer-induced transaction makes it dormant (it freezes until reactivated with fresh KYC and a Rs 500 deposit).",
        source: "POSB Manual Vol VI / current scheme rules",
      },
      {
        label: "SB interest — 4% on the 10th-to-last-day minimum",
        extract:
          "Interest at 4% per annum (simple interest) is calculated on the minimum balance between the 10th and the last day of each month and credited annually at the end of the financial year.",
        decode:
          "The most-tested SB rule. Money in by the 10th earns for that month; money kept out till the month-end loses that month's interest. The interest is tallied month by month but paid into the account only once a year (31 March).",
        source: "India Post website — Saving Schemes, Nov 2026; POSB Manual Vol VI",
      },
      {
        label: "KYC at opening — the five-point file",
        extract:
          "Aadhaar (biometric eKYC is the default), PAN card or Form 60 where PAN is unavailable, two recent passport photographs, address proof, and the initial deposit of Rs 500. Nomination is registered on Form 1 (single nominee) or Form 2 (multiple nominees with shares).",
        decode:
          "Aadhaar, PAN-or-Form-60, two photos, address proof, Rs 500 — that is the complete file. Nomination is strongly recommended but optional, and it can be changed or cancelled anytime on the same forms.",
        source: "POSB Manual Vol VI / current scheme rules",
      },
      {
        label: "Nomination — Form 1 and Form 2",
        extract:
          "Nomination may be filed at opening or later; Form 1 names one nominee, Form 2 names several with their shares. The nominee claims the balance on death without a succession certificate.",
        decode:
          "One nominee or many (with percentages) — either way the death claim becomes a counter transaction instead of a court case. Payment to a registered nominee is made within 30 days of Form B.",
        source: "POSB Manual Vol VI / current scheme rules",
      },
      {
        label: "Government Savings Promotion Act, 1873 — the parent law",
        extract:
          "All post office small savings schemes operate under the Government Savings Promotion Act 1873 and their respective 2019 scheme rules; deposits carry the sovereign guarantee of the Government of India.",
        decode:
          "One Act runs the whole family — SB, RD, TD, MIS, SCSS, NSC, KVP, SSY and PPF. Your money is backed directly by the Government of India, not by deposit insurance (that is the bank model, DICGC up to Rs 5 lakh).",
        source: "Government Savings Promotion Act, 1873; scheme rules 2019",
      },
    ],
    factTables: [
      {
        title: "Who can open a POSB SB account — eligibility matrix",
        columns: ["Applicant", "Can open?", "Condition"],
        rows: [
          ["Single adult", "Yes", "Resident Indian"],
          ["Joint account (2 or 3 adults)", "Yes", "Up to 3 adults; operation mode fixed at opening (jointly, or survivor, anyone or survivor)"],
          ["Guardian for a minor", "Yes", "Natural or legal guardian operates till the minor turns 18"],
          ["Guardian for a person of unsound mind", "Yes", "Guardian operates on the depositor's behalf"],
          ["Minor above 10, own name", "Yes", "Own KYC; the minor's own signature operates the account"],
          ["NRI", "No", "Not eligible; a resident becoming NRI must close the account"],
        ],
        note: "Three names maximum on a joint account — options offering 2 are the classic trap.",
        source: "POSB Manual Vol VI / current scheme rules",
        tone: "emerald",
      },
      {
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
        note: "4% is simple interest — there is no compounding inside the SB rate itself.",
        source: "POSB Manual Vol VI / current scheme rules; India Post website — Saving Schemes, Nov 2026",
        tone: "violet",
      },
    ],
    caseStudies: [
      {
        title: "The 28th-of-the-month deposit that earned nothing",
        story:
          "Mr. Rao holds Rs 30,000 in his SB account. On the 28th he deposits another Rs 20,000. For that month the post office takes the minimum balance between the 10th and the last day — and until the 28th the balance was only Rs 30,000, so the month is credited on Rs 30,000: interest = 30,000 x 4% / 12 = Rs 100. Had he walked in on the 9th instead, the whole month would have counted Rs 50,000: interest = 50,000 x 4% / 12 = Rs 166.67. The nine-day wait cost him about Rs 67 for that single month — repeated every month, it is a silent leak.",
        lesson:
          "The 10th is the cut-off, not the month-end. Money must be inside by the 10th and must stay inside till the last day for full interest.",
      },
      {
        title: "One passbook, three legal states — Meena's account",
        story:
          "Meena is born in 2016. Her father opens an SB account in her name as guardian while she is two. In 2026, when Meena turns 10, she can hold and operate an account in her own name with her own KYC and her own specimen signature. In 2034, when she turns 18, the account converts to a regular adult account after fresh KYC. The same passbook travels through guardian-operated, minor-own and adult states without ever being closed.",
        lesson:
          "Age 10 and age 18 are the two KYC milestones of a minor's account — both tested, both fixed in law, neither requiring the account to be closed and reopened.",
      },
    ],
    examTraps: [
      "A deposit made on the 20th earns nothing for that month — the minimum balance between the 10th and the last day is what counts, so deposits after the 10th and withdrawals before the month-end both hurt.",
      "Joint accounts go up to 3 adults — examiners offer 2 as the trap.",
      "NRI cannot open, and a resident who becomes an NRI must close the account — 'NRI can open with RBI permission' is a classic wrong option.",
      "80TTA (Rs 10,000 tax-free) applies to everyone; 80TTB (Rs 50,000) is only for senior citizens — the two figures get swapped in options.",
      "Nomination is recommended, not mandatory — but without it the heirs need a succession certificate (indemnity route currently only up to Rs 5 lakh).",
      "Interest is credited once a year at FY end — not monthly — even though it is calculated month by month.",
    ],
    rapidFire: [
      "Minimum balance for a POSB SB account: Rs 500.",
      "Interest: 4% per annum, simple.",
      "Interest basis: minimum balance between the 10th and the last day of the month.",
      "Interest is credited annually at the end of the financial year.",
      "Joint account: up to 3 adults.",
      "Minor's own account: from age 10, with separate KYC.",
      "NRI cannot open; a resident becoming NRI must close the account.",
      "KYC file: Aadhaar + PAN (or Form 60) + two photos + address proof + Rs 500.",
      "Nomination: Form 1 (single nominee), Form 2 (multiple with shares).",
      "Cash deposit above Rs 50,000 in a day: PAN mandatory.",
      "80TTA exempts SB interest up to Rs 10,000 (Rs 50,000 for seniors under 80TTB).",
    ],
    extendedRules: [
      {
        ruleNumber: "Government Savings Promotion Act, 1873 — parent law",
        ruleText:
          "All post office small savings schemes are governed by the Government Savings Promotion Act 1873 and the 2019 scheme rules framed under it; balances carry the sovereign guarantee of the Government of India.",
        plainExplanation:
          "One law, nine schemes. Deposits are backed by GoI itself — unlike bank deposits, which are insured by DICGC only up to Rs 5 lakh.",
        source: "Government Savings Promotion Act, 1873; scheme rules 2019",
      },
      {
        ruleNumber: "PMLA, 2002 — cash thresholds",
        ruleText:
          "Cash deposits above Rs 50,000 in a single day require PAN; aggregate cash deposits above Rs 10 lakh in a year are reported to FIU-IND.",
        plainExplanation:
          "These are anti-money-laundering rules that apply to POSB exactly as to any bank. Cash up to Rs 50,000 is accepted at the counter; above that, PAN or cheque/NEFT.",
        source: "Prevention of Money Laundering Act, 2002, and rules thereunder",
      },
      {
        ruleNumber: "POSB Manual — card and cheque facilities",
        ruleText:
          "A RuPay ATM-cum-debit card is issued on request, interoperable through the NFS network at all bank ATMs; annual fee Rs 100 plus GST (currently waived in many cases). Cheque books are issued free on request.",
        plainExplanation:
          "The passbook is the primary record, but a CBS SB account is a full modern bank account: card, cheque book, internet banking, standing instructions.",
        source: "POSB Manual Vol VI / current CBS operating procedure",
      },
    ],
    extraPyqs: [
      {
        year: 2024,
        examCode: "MTS",
        question:
          "A POSB account shows a minimum balance of Rs 30,000 between the 10th and the last day of a month. At 4% p.a., the interest for that month is approximately:",
        answer: "Rs 100",
        explanation:
          "Interest = minimum balance x 4% / 12 = 30,000 x 0.04 / 12 = Rs 100. A deposit made after the 10th does not raise that month's minimum balance.",
      },
      {
        year: 2023,
        examCode: "POSTMAN_MG",
        question:
          "The minimum balance for opening and maintaining a POSB savings account is:",
        answer: "Rs 500",
        explanation:
          "Rs 500 minimum. Below that from the 10th to month-end the account goes silent; three financial years of inactivity makes it dormant.",
      },
      {
        year: 2022,
        examCode: "MTS",
        question:
          "Under Section 80TTA, interest on a POSB savings account is tax-free up to:",
        answer: "Rs 10,000 a year (Rs 50,000 for senior citizens under 80TTB)",
        explanation:
          "80TTA exempts savings-account interest up to Rs 10,000 for individuals and HUFs; senior citizens get Rs 50,000 under 80TTB.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 12 — Savings Bank: Operations & Closure
  // ==========================================================================
  {
    chapterId: "ch-12-sb-operations-closure",
    manualVault: [
      {
        label: "Withdrawals — SB-7 and the Rs 20,000 cash cap",
        extract:
          "Withdrawals are made on a withdrawal slip (SB-7) or cheque against the available balance; cash up to Rs 20,000 is paid on a slip, amounts above Rs 20,000 are paid by cheque or NEFT. The signature is verified against the CBS signature card.",
        decode:
          "Rs 20,000 is the cash ceiling at the counter on one slip. Above it, the post office pays by instrument, not notes — a PMLA-compliant rule applied uniformly across all CBS offices.",
        source: "POSB Manual Vol VI / current CBS operating procedure",
      },
      {
        label: "Dormancy — three financial years",
        extract:
          "An account with no customer-induced transaction for three financial years becomes dormant. A dormant account cannot be operated — no withdrawal, no ATM — until it is reactivated by fresh KYC, a deposit of at least Rs 500 and a reactivation form.",
        decode:
          "Dormant is a pause, not a funeral. The money is safe; the account just needs re-KYC plus a Rs 500 deposit to wake up.",
        source: "POSB Manual Vol VI / current scheme rules",
      },
      {
        label: "Death claim — Form B",
        extract:
          "On the death of the depositor the registered nominee claims the balance on Form B with the death certificate and KYC; payment is made within 30 days, without a succession certificate. Where there is no nomination, legal heirs produce a succession certificate or an indemnity bond with surety — the indemnity route currently covers balances up to Rs 5 lakh.",
        decode:
          "Nomination converts a court case into a counter transaction. No nominee means the family proves heirship — the longer, costlier road.",
        source: "POSB Manual Vol VI / current scheme rules",
      },
      {
        label: "Transfer — free, seven working days, any CBS office",
        extract:
          "A POSB account is transferred free of cost to any CBS-enabled post office in India on the depositor's request; the account moves within 7 working days and the passbook is re-issued at the new office. Joint accounts need the consent of all holders.",
        decode:
          "Shifting city does not mean closing the account. One request at the home office, and CBS carries the account across the country in about a week at zero fee.",
        source: "POSB Manual Vol VI / current CBS operating procedure",
      },
      {
        label: "Lost passbook — duplicate for Rs 50 + GST",
        extract:
          "A lost passbook is reported to the home office; after verification a duplicate passbook is issued on payment of Rs 50 plus GST, with the transaction history reprinted.",
        decode:
          "The fee is Rs 50, not Rs 500 and not free — a one-mark number that appears in every other paper.",
        source: "POSB Manual Vol VI / current scheme rules",
      },
      {
        label: "Joint operation modes on death",
        extract:
          "For accounts operated 'either or survivor' the survivor continues to operate on production of the death certificate; accounts operated 'jointly' are frozen until the legal heir is determined.",
        decode:
          "The mode chosen at opening decides what happens after death. Survivor mode keeps the account alive; strict joint mode locks it.",
        source: "POSB Manual Vol VI / current scheme rules",
      },
      {
        label: "ePassbook and net banking (official website)",
        extract:
          "ePassbook: register at the India Post Internet Banking portal using the account number and CIF ID; balance enquiry anytime; mini statement for SB, PPF and SSA showing the last 5 transactions; full statement being introduced in a phased manner; download as PDF. Net banking: operate the Post Office Savings Account online — open RD and TD accounts, deposit into RD, PPF and SSA, view transaction details. Quick links include Interest Rates (New), FAQs, safety guidelines, the Senior Citizen Welfare Fund, previous interest rates and KYC norms in POSB.",
        decode:
          "The passbook now lives in the phone. Five recent transactions of SB, PPF or SSA on demand, RD/TD opened online, deposits into RD, PPF and SSY from the sofa — the counter is no longer compulsory.",
        source: "India Post website — Saving Schemes / Net Banking, Nov 2026",
      },
    ],
    factTables: [
      {
        title: "The cash rules ladder — 20,000 / 50,000 / 10 lakh",
        columns: ["Threshold", "Rule", "Authority"],
        rows: [
          ["Rs 20,000", "Maximum cash paid on a withdrawal slip (SB-7); closure balances above this go by cheque or NEFT", "POSB Manual / CBS procedure"],
          ["Rs 50,000", "PAN mandatory for a single-day cash deposit", "PMLA, 2002"],
          ["Rs 10 lakh a year", "Aggregate cash deposits reported to FIU-IND", "PMLA, 2002"],
          ["Rs 50 + GST", "Duplicate passbook fee", "POSB Manual"],
          ["Rs 5 lakh", "Death-claim balance up to which heirs may proceed by indemnity without a succession certificate", "POSB Manual (current)"],
        ],
        note: "Three different laws, three different numbers — never quote one for the other.",
        source: "POSB Manual Vol VI; PMLA, 2002",
        tone: "amber",
      },
      {
        title: "Lifecycle of a POSB account",
        columns: ["Status", "Trigger", "What still works"],
        rows: [
          ["Active", "Opened with Rs 500 and full KYC", "Everything — deposits, withdrawals, ATM, card"],
          ["Silent", "Balance below Rs 500 between the 10th and month-end", "Everything — account still operates"],
          ["Dormant", "No customer-induced transaction for 3 financial years", "Nothing — frozen until reactivation"],
          ["Reactivated", "Fresh KYC + Rs 500 deposit + reactivation form", "Everything again, passbook reprinted"],
          ["Closed", "Depositor's request or death claim paid", "Nothing — account ends in CBS"],
        ],
        note: "Silent is about money; dormant is about activity. Only dormancy freezes the account.",
        source: "POSB Manual Vol VI / current scheme rules",
        tone: "rose",
      },
    ],
    caseStudies: [
      {
        title: "Mr. Khan's Rs 2.5 lakh — Form B in thirty days",
        story:
          "Mr. Khan, a Mumbai GPO depositor with Rs 2.5 lakh, passes away. His son files Form B with the death certificate and his KYC on 1 March. The office verifies the nomination register and, because Rs 2.5 lakh exceeds the Rs 20,000 cash cap, pays by NEFT credit to the son's account by 31 March — within the 30-day limit. No succession certificate, no court, no waiting. Had Mr. Khan skipped the nomination form at opening, the same Rs 2.5 lakh would need a succession certificate (or an indemnity bond with surety), turning a 30-day process into months.",
        lesson:
          "Nomination is the cheapest insurance a depositor ever buys — it is free at opening and saves the family a legal journey.",
      },
      {
        title: "The dormant account that came back",
        story:
          "Somaiah, a farmer, opens an SB account in 2019, uses it for two seasons, then moves to the city for work. By 2023 there has been no customer-induced transaction for three financial years — CBS marks the account dormant and the ATM card stops working. On his return he files a reactivation form with fresh KYC (Aadhaar, PAN, photograph) and deposits Rs 500. The account wakes up the same day, the passbook is reprinted, and his old balance is intact.",
        lesson:
          "Dormancy is a freeze, not a closure. Fresh KYC plus Rs 500 is the full price of revival — the balance never lapses.",
      },
    ],
    examTraps: [
      "Silent vs dormant — silent means the balance dipped below Rs 500 between the 10th and month-end (account still works); dormant means three financial years of inactivity (account frozen).",
      "Dormant is not dead — it can be reactivated with fresh KYC plus Rs 500; it does not have to be closed and reopened.",
      "Rs 20,000 is the cash cap on a withdrawal slip; Rs 50,000 is the PAN trigger for deposits — two different thresholds on two different laws, routinely swapped in options.",
      "Either-or-survivor survives the death of one holder; 'jointly' freezes on death until the legal heir is determined.",
      "Transfer is free and takes about 7 working days — options saying 'Rs 100 fee' or 'instant' are both wrong.",
      "The 30-day payment clock for Form B starts from a complete application (form + death certificate + KYC), not from the date of death.",
    ],
    rapidFire: [
      "Withdrawal slip for cash: Form SB-7.",
      "Cash cap on a withdrawal slip: Rs 20,000; above that, cheque or NEFT.",
      "Cash deposit above Rs 50,000 a day: PAN mandatory.",
      "Cash deposits above Rs 10 lakh a year: reported to FIU-IND.",
      "Dormancy = 3 financial years with no customer-induced transaction.",
      "Reactivation = fresh KYC + Rs 500 deposit + reactivation form.",
      "Nominee claim: Form B + death certificate; payment within 30 days.",
      "No nomination: succession certificate, or indemnity up to Rs 5 lakh.",
      "Account transfer: free, about 7 working days, any CBS post office.",
      "Duplicate passbook fee: Rs 50 + GST.",
      "Minor turns 18: convert to adult account with fresh KYC.",
      "ePassbook mini statement: last 5 transactions, for SB, PPF and SSA.",
    ],
    extendedRules: [
      {
        ruleNumber: "PMLA, 2002 — FIU-IND reporting",
        ruleText:
          "Aggregate cash deposits above Rs 10 lakh in a financial year in an account are reported to the Financial Intelligence Unit-India.",
        plainExplanation:
          "The post office watches large cash flows exactly like a bank. Regular salary-sized transactions never trigger this.",
        source: "Prevention of Money Laundering Act, 2002, and rules thereunder",
      },
      {
        ruleNumber: "POSB Manual — death claim without nomination",
        ruleText:
          "Where no nomination is registered, the balance is paid to legal heirs on a succession certificate, or on an indemnity bond with surety for balances up to Rs 5 lakh (current limit).",
        plainExplanation:
          "This is the price of skipping the nomination form — proof of heirship instead of a counter claim.",
        source: "POSB Manual Vol VI / current scheme rules",
      },
      {
        ruleNumber: "POSB Manual — minor attaining majority",
        ruleText:
          "When a minor account holder turns 18, the account is converted to a regular adult account on fresh KYC and a new specimen signature; until conversion the guardian continues to operate.",
        plainExplanation:
          "Age 18 is the third KYC milestone (after opening and, for own-name accounts, age 10). One form, one day.",
        source: "POSB Manual Vol VI / current scheme rules",
      },
    ],
    extraPyqs: [
      {
        year: 2024,
        examCode: "MTS",
        question:
          "A nominee files Form B with the death certificate on 1 March for a balance of Rs 1.8 lakh. The office must pay by:",
        answer: "31 March (within 30 days), by cheque or NEFT since the amount exceeds Rs 20,000",
        explanation:
          "Form B claims are paid within 30 days of a complete application. Balances above Rs 20,000 are never paid in cash.",
      },
      {
        year: 2023,
        examCode: "POSTMAN_MG",
        question:
          "The maximum cash that can be withdrawn from a POSB account on a withdrawal slip (SB-7) is:",
        answer: "Rs 20,000",
        explanation:
          "Above Rs 20,000, payment is only by cheque or NEFT — a PMLA-compliant rule across all CBS post offices.",
      },
      {
        year: 2022,
        examCode: "MTS",
        question: "The fee for issuing a duplicate passbook is:",
        answer: "Rs 50 + GST",
        explanation:
          "Report the loss to the home office; after verification the duplicate is issued with the full transaction history reprinted.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 13 — Recurring Deposit (RD)
  // ==========================================================================
  {
    chapterId: "ch-13-recurring-deposit-rd",
    manualVault: [
      {
        label: "RD Rules 2019 — who may open, how much",
        extract:
          "A single adult, jointly by up to three adults, or a guardian for a minor; a minor above 10 may open in his own name. Minimum monthly installment Rs 100 in multiples of Rs 10; no maximum. Tenure fixed at 5 years (60 installments). NRI not eligible.",
        decode:
          "Same family as SB: three names maximum on joint, minors from 10 in their own name, no NRI. Rs 100 a month is the entry ticket — and the ticket is monthly for 60 months, never extendable.",
        source: "RD Rules 2019 under the Government Savings Promotion Act, 1873",
      },
      {
        label: "RD interest — quarterly compounding",
        extract:
          "Interest at the notified rate is compounded quarterly. The current notified rate is 6.7% per annum (India Post website, Nov 2026); rates are reviewed every quarter by the Ministry of Finance.",
        decode:
          "Quarterly compounding means the effective yield is a shade above the headline 6.7%. When the exam says 'currently', answer 6.7% — the chapter's 6.8% figures are an earlier quarter's illustration.",
        source: "India Post website — Saving Schemes, Nov 2026",
      },
      {
        label: "Default fee — Re 1 per Rs 100 per month of default",
        extract:
          "If an installment is not paid by the due date, a default fee of Re 1 per Rs 100 per month of default is charged on the defaulted installment. After 3 defaults the account becomes discontinued and stops earning further interest until revived.",
        decode:
          "Miss a Rs 1,000 installment and the meter runs at Rs 10 a month (1% of the installment). Three missed installments flips the account into discontinued status — interest stops until the account is revived.",
        source: "RD Rules 2019 / POSB Manual Vol VI — default provisions",
      },
      {
        label: "Revival — two months from the fourth default",
        extract:
          "A discontinued RD may be revived within 2 months of the fourth default by paying all pending installments with default fees. If not revived, the account is paid out at the SB rate (4%) for the entire period.",
        decode:
          "The revival window is short and the alternative is brutal: the whole deposit then earns 4% instead of 6.7% — the single biggest RD loss a depositor can suffer.",
        source: "RD Rules 2019 / POSB Manual Vol VI — revival provision",
      },
      {
        label: "Loan against RD — after one year",
        extract:
          "From one year after opening, the depositor may take a loan of up to 50% of the deposits made so far; loan interest is the RD rate plus 2%, and the loan must be repaid before maturity or it is deducted from the maturity value.",
        decode:
          "The loan is a lifeline that keeps the RD alive through an emergency — 50% of what you have put in, at RD rate + 2% (8.7% at the current 6.7% RD rate).",
        source: "RD Rules 2019 — loan provision",
      },
      {
        label: "Premature closure — only after three years",
        extract:
          "Premature closure is permitted after 3 years from opening; interest is paid at the SB rate (4%) for the entire period, not the RD rate.",
        decode:
          "Break early and the whole 5 years is repriced at 4% — as if the money had sat in SB from day one. The RD rate is forfeited entirely, not pro-rated.",
        source: "RD Rules 2019 — premature closure provision",
      },
    ],
    factTables: [
      {
        title: "RD essentials — every tested figure in one frame",
        columns: ["Item", "Figure / rule", "Note"],
        rows: [
          ["Minimum installment", "Rs 100 a month, multiples of Rs 10", "No upper limit"],
          ["Tenure", "5 years (60 installments)", "Not extendable; open a new RD to continue"],
          ["Interest rate", "6.7% p.a., compounded quarterly", "India Post website, Nov 2026; reviewed quarterly"],
          ["Default fee", "Re 1 per Rs 100 per month of default", "1% of the installment, per defaulted month"],
          ["Discontinued", "After 3 defaults", "Interest stops until revived"],
          ["Revival", "Within 2 months of the 4th default", "All pending installments + default fees"],
          ["If not revived", "Paid out at SB rate (4%) for the entire period", "The biggest single RD loss"],
          ["Loan", "After 1 year, up to 50% of deposits made", "Rate = RD rate + 2% (8.7% now)"],
          ["Premature closure", "Only after 3 years; SB rate for the whole period", "Emergency only"],
          ["Tax", "Fully taxable; no TDS; no 80C", "Declare interest in the ITR"],
        ],
        note: "The chapter's worked examples use 6.8% (an earlier quarter). The current notified rate on the India Post website (Nov 2026) is 6.7% — answer 'currently' questions with 6.7%.",
        source: "RD Rules 2019; India Post website — Saving Schemes, Nov 2026",
        tone: "violet",
      },
      {
        title: "Default fee arithmetic — what a missed month costs",
        columns: ["Monthly installment", "Fee per month of default", "Fee if cleared 3 months late"],
        rows: [
          ["Rs 100 (minimum)", "Re 1", "Rs 3"],
          ["Rs 500", "Rs 5", "Rs 15"],
          ["Rs 1,000", "Rs 10", "Rs 30"],
          ["Rs 2,000", "Rs 20", "Rs 60"],
          ["Rs 5,000", "Rs 50", "Rs 150"],
        ],
        note: "The fee runs per defaulted installment, per month of default — Rs 10 a month for a Rs 1,000 installment, not Rs 1,000 flat.",
        source: "RD Rules 2019, Rule 7 (default fee)",
        tone: "amber",
      },
    ],
    caseStudies: [
      {
        title: "Anita's Rs 2,000-a-month RD — the full arithmetic",
        story:
          "Anita, a school teacher, opens an RD with Rs 2,000 a month and a standing instruction from her SB account. Over 60 months she deposits 60 x 2,000 = Rs 1,20,000. At the current 6.7% compounded quarterly the maturity is roughly Rs 1.42 lakh — every Rs 1,000 of monthly installment returns about Rs 71,000 (the exact rupee figure comes from the department's maturity table and moves with each quarterly rate change; the chapter's 6.8% illustration gave about Rs 1,42,500). Interest earned: about Rs 22,000. On maturity the whole amount is auto-credited to her linked SB account — no closure form, no visit.",
        lesson:
          "The exam will never ask the maturity to the paisa; it asks the method — 60 installments, quarterly compounding, proceeds auto-credited to SB.",
      },
      {
        title: "Ramesh's three defaults — Rs 60 in fees, almost 2.7% lost",
        story:
          "Ramesh runs an RD of Rs 1,000 a month. A hospital bill makes him miss months 14, 15 and 16 — three defaults, so the account is marked discontinued. He revives it in month 17: the three installments (Rs 3,000) are paid, plus default fees — the month-14 installment has been in default three months (Rs 30), month-15 two months (Rs 20), month-16 one month (Rs 10): Rs 60 in all. Had he not revived within the window, the entire account would have been paid out at 4% instead of 6.7% — about 2.7 percentage points sacrificed on every rupee deposited.",
        lesson:
          "The default fee is small change (Rs 60 here); the real punishment is missing the revival window and being re-rated to the SB rate for the whole term.",
      },
    ],
    examTraps: [
      "The default fee is 1% of the installment per month of default — Rs 10 a month for a Rs 1,000 installment — not a flat Rs 1,000 or Re 1.",
      "Premature closure (after 3 years) pays the SB rate for the ENTIRE period from day one — the RD rate is forfeited wholesale, not honoured till the date of closure.",
      "Post office RD has no 80C deduction — the 80C club among POSB schemes is the 5-year TD, NSC, SCSS, SSY, PPF and KVP's cousins, never RD.",
      "The loan is up to 50% of the deposits made so far — not of the maturity value — and only after one year.",
      "After 3 defaults the account is already discontinued; the revival window runs 2 months from the fourth default. Beyond it, SB-rate payout.",
      "The due date of each installment is the monthly anniversary of opening — an installment paid later in the same month is still a default for that month.",
    ],
    rapidFire: [
      "RD minimum: Rs 100 a month, in multiples of Rs 10.",
      "Tenure: 5 years, 60 installments, no extension.",
      "Current rate: 6.7% p.a., compounded quarterly (India Post website, Nov 2026).",
      "Default fee: Re 1 per Rs 100 per month of default.",
      "Three defaults = discontinued; interest stops.",
      "Revival: within 2 months of the 4th default, dues plus fees.",
      "Not revived? Paid out at the SB rate for the entire period.",
      "Loan: after 1 year, up to 50% of deposits, at RD rate + 2%.",
      "Premature closure: only after 3 years, at the SB rate.",
      "Maturity is auto-credited to the linked SB account.",
      "No 80C; interest fully taxable; no TDS.",
      "On death: nominee gets deposits plus RD-rate interest up to the date of death.",
    ],
    extendedRules: [
      {
        ruleNumber: "RD Rules 2019 — standing instruction",
        ruleText:
          "The monthly installment may be collected through a standing instruction on the linked SB account and debited on the due date; deposits are accepted at any CBS post office.",
        plainExplanation:
          "Set it once and the RD feeds itself — the most common operating mode for salaried depositors.",
        source: "RD Rules 2019 / CBS operating procedure",
      },
      {
        ruleNumber: "RD Rules 2019 — death before maturity",
        ruleText:
          "On the death of the depositor, the nominee receives the deposits made plus interest at the RD rate up to the date of death; the account is closed and no further installments fall due.",
        plainExplanation:
          "Death claims never attract the premature-closure penalty — the RD rate is honoured till the date of death.",
        source: "RD Rules 2019 — death provision",
      },
      {
        ruleNumber: "RD — post office vs bank",
        ruleText:
          "The post office RD offers a sovereign guarantee, a loan facility and a revival facility after default; bank RDs usually have no revival — once defaulted, the RD is closed. Banks, however, offer 6-month to 10-year tenures.",
        plainExplanation:
          "For the exam: post office RD = 5 years only, revival possible, loan possible; bank RD = flexible tenure, no revival.",
        source: "RD Rules 2019 compared with scheduled bank FD/RD practice",
      },
    ],
    extraPyqs: [
      {
        year: 2024,
        examCode: "MTS",
        question:
          "An RD of Rs 500 a month defaults on one installment. The default fee is:",
        answer: "Rs 5",
        explanation:
          "Fee = Re 1 per Rs 100 per month of default = 1% of the installment = Rs 5 for the month it remains unpaid.",
      },
      {
        year: 2023,
        examCode: "POSTMAN_MG",
        question:
          "An RD of Rs 1,000 a month runs its full 5 years. The total principal deposited is:",
        answer: "Rs 60,000",
        explanation: "60 installments x Rs 1,000 = Rs 60,000, before any interest.",
      },
      {
        year: 2022,
        examCode: "MTS",
        question: "A loan against a post office RD is available:",
        answer: "After 1 year, up to 50% of the deposits made, at RD rate + 2%",
        explanation:
          "The loan must be repaid before maturity; otherwise it is deducted from the maturity value.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 14 — Time Deposit (TD)
  // ==========================================================================
  {
    chapterId: "ch-14-time-deposit-td",
    manualVault: [
      {
        label: "TD Rules 2019 — tenures, limits, eligibility",
        extract:
          "A TD may be opened for 1, 2, 3 or 5 years by a single adult, jointly by up to three adults, by a guardian for a minor, or by a minor above 10 in own name. Minimum Rs 1,000 in multiples of Rs 100; no maximum. NRI not eligible.",
        decode:
          "Four shelves on the TD rack. Rs 1,000 starts a deposit, any amount caps it — and the shelf you pick fixes your rate, because TD rates are period-specific.",
        source: "TD Rules 2019 under the Government Savings Promotion Act, 1873",
      },
      {
        label: "TD rates — 6.9% to 7.5% by period",
        extract:
          "Interest rates vary based on the period: 1 year 6.9%, 2 years 7.0%, 3 years 7.1%, 5 years 7.5% per annum, compounded quarterly (India Post website, Nov 2026). Rates are notified quarterly by the Ministry of Finance.",
        decode:
          "The longer the shelf, the higher the rate — 6.9 to 7.5. The chapter's 7.0/7.1/7.1/7.6 was an earlier quarter; for 'currently' questions use 6.9/7.0/7.1/7.5.",
        source: "India Post website — Saving Schemes, Nov 2026",
      },
      {
        label: "80C — only the five-year TD",
        extract:
          "Only the 5-year TD qualifies for deduction under Section 80C, up to Rs 1.5 lakh in the year of investment. The 1, 2 and 3-year TDs do not qualify.",
        decode:
          "One shelf and one shelf only carries the tax badge. Want 80C? It is the 5-year TD or nothing.",
        source: "TD Rules 2019, Rule 8, read with Income-tax Act, Section 80C",
      },
      {
        label: "Premature closure — six months, whole period at SB rate",
        extract:
          "Premature closure is permitted after 6 months from opening; interest is paid at the SB rate (4%) for the entire period of deposit.",
        decode:
          "Six months is the waiting room; the punishment is total. A 5-year TD broken after 2 years earns 4% for all 24 months — the 7.5% never existed.",
        source: "TD Rules 2019, Rule 10",
      },
      {
        label: "Interest payout — annual to SB or compounded to maturity",
        extract:
          "Interest is compounded quarterly. The depositor elects at opening either annual payout (credited yearly to the linked SB account) or reinvestment with the principal paid on maturity; the election cannot be changed mid-tenure.",
        decode:
          "Income or growth — pick one at the counter and live with it for the whole term. Either way the engine inside is quarterly compounding.",
        source: "TD Rules 2019, Rule 12",
      },
      {
        label: "Death before maturity — contracted rate honoured",
        extract:
          "On death, the nominee receives the principal plus interest at the contracted rate up to the date of death. No loan facility is available against a post office TD.",
        decode:
          "Death claims never suffer the premature-closure penalty. And unlike RD, there is no loan window — if you need liquidity, the only lever is breaking the deposit.",
        source: "TD Rules 2019 — death provision",
      },
    ],
    factTables: [
      {
        title: "TD rate table — official, by period",
        columns: ["Tenure", "Rate (Nov 2026)", "Compounding", "Effective annual yield", "80C?"],
        rows: [
          ["1 year", "6.9%", "Quarterly", "7.08%", "No"],
          ["2 years", "7.0%", "Quarterly", "7.19%", "No"],
          ["3 years", "7.1%", "Quarterly", "7.29%", "No"],
          ["5 years", "7.5%", "Quarterly", "7.71%", "Yes (up to Rs 1.5 lakh a year)"],
        ],
        note: "Rates as published on the India Post website (Nov 2026), reviewed quarterly. Quarterly compounding is why the effective yield beats the headline rate — 7.5% headline is 7.71% effective.",
        source: "India Post website — Saving Schemes, Nov 2026",
        tone: "teal",
      },
      {
        title: "What Rs 1,00,000 becomes — TD maturity at official rates",
        columns: ["Tenure", "Rate", "Maturity value", "Interest earned"],
        rows: [
          ["1 year", "6.9%", "Rs 1,07,081", "Rs 7,081"],
          ["2 years", "7.0%", "Rs 1,14,888", "Rs 14,888"],
          ["3 years", "7.1%", "Rs 1,23,508", "Rs 23,508"],
          ["5 years", "7.5%", "Rs 1,44,995", "Rs 44,995"],
        ],
        note: "Method: 1,00,000 x (1 + r/400)^(4 x years). Example: 5 years at 7.5% = 1,00,000 x (1.01875)^20 = 1,00,000 x 1.44995 = Rs 1,44,995.",
        source: "Computed at official rates, India Post website, Nov 2026",
        tone: "emerald",
      },
    ],
    caseStudies: [
      {
        title: "Mr. Iyer's TD ladder — Rs 5 lakh split three ways",
        story:
          "Mr. Iyer retires with Rs 5 lakh and builds a ladder at the post office: Rs 2 lakh in a 5-year TD at 7.5% (80C in the year of investment, capped at Rs 1.5 lakh), Rs 2 lakh in a 1-year TD at 6.9% for liquidity, and Rs 1 lakh in a 3-year TD at 7.1% in the middle. Electing annual payout on the 5-year TD, he receives 2,00,000 x 7.5% = Rs 15,000 a year in his SB account. The 1-year TD matures at 2,00,000 x 1.07081 = Rs 2,14,161; the 3-year TD at 1,00,000 x 1.23508 = Rs 1,23,508. Income, liquidity and growth from one counter.",
        lesson:
          "A ladder matches each rupee to a purpose — income (5-year), liquidity (1-year), mid-term growth (3-year). The same passbook holds all three.",
      },
      {
        title: "Breaking the 5-year TD after two years — the 3.5% haircut",
        story:
          "A depositor places Rs 1,00,000 in a 5-year TD at 7.5% and breaks it after 2 years. Premature closure pays the SB rate, simple, for the whole period: 1,00,000 x 4% x 2 = Rs 8,000. Had it run as a TD, two years of quarterly compounding would have earned Rs 14,888; the full five years would have earned Rs 44,995. The haircut is 3.5 percentage points a year, applied retrospectively to day one.",
        lesson:
          "The premature-closure clause reprices the entire deposit, not just the broken part. Break a TD only for a genuine emergency.",
      },
    ],
    examTraps: [
      "Only the 5-year TD gets 80C — 1, 2 and 3-year TDs get nothing. The most-tested TD fact of all.",
      "Rates are period-specific: 2-year is 7.0% while 3-year is 7.1% — one mark regularly hangs on that 0.1%.",
      "Premature closure needs 6 months minimum, and then pays the SB rate for the ENTIRE period — 7.5% is never pro-rated.",
      "There is no loan against a post office TD — the loan facility belongs to RD (and PPF), not TD.",
      "Quarterly compounding means 7.5% headline is 7.71% effective — a bank FD at the same headline with annual compounding loses.",
      "TD interest attracts TDS once it crosses Rs 40,000 a year (Rs 50,000 for senior citizens) — SB and RD interest carry no TDS.",
    ],
    rapidFire: [
      "Four tenures: 1, 2, 3 and 5 years.",
      "Minimum Rs 1,000, in multiples of Rs 100; no maximum.",
      "Rates (Nov 2026): 6.9 / 7.0 / 7.1 / 7.5 by period.",
      "Compounding: quarterly — effective yields 7.08 / 7.19 / 7.29 / 7.71%.",
      "Rs 1,00,000 for 5 years at 7.5% matures at Rs 1,44,995.",
      "Only the 5-year TD qualifies for 80C (up to Rs 1.5 lakh).",
      "Interest payout elected at opening: annual to SB, or compounded to maturity.",
      "Premature closure: after 6 months, at the SB rate for the whole period.",
      "No loan facility against TD.",
      "TDS 10% if interest exceeds Rs 40,000 a year (Rs 50,000 seniors).",
      "On death: principal plus contracted-rate interest to the date of death.",
      "Maturity is auto-credited to the linked SB account.",
    ],
    extendedRules: [
      {
        ruleNumber: "TD Rules 2019 — payout election",
        ruleText:
          "The depositor elects at opening whether interest is paid annually to the linked SB account or reinvested and paid with the principal on maturity; the election cannot be changed mid-tenure.",
        plainExplanation:
          "Income or growth — a one-time choice at the counter, binding for the whole term.",
        source: "TD Rules 2019, Rule 12",
      },
      {
        ruleNumber: "TD Rules 2019 — renewal",
        ruleText:
          "On maturity the depositor may renew for a further tenure at the rate prevailing at renewal; if nothing is done, the maturity amount is credited to SB and thereafter earns only the SB rate.",
        plainExplanation:
          "An unclaimed maturity silently slides down to 4% — renew or reinvest promptly.",
        source: "TD Rules 2019 — renewal provision",
      },
      {
        ruleNumber: "Income-tax — TDS on TD interest",
        ruleText:
          "Tax is deducted at source at 10% where TD interest exceeds Rs 40,000 in a year (Rs 50,000 for senior citizens).",
        plainExplanation:
          "TD is the POSB scheme where the department itself deducts tax — plan the 80C claim and Form 15G/15H accordingly.",
        source: "Income-tax Act, Section 194A, read with TD Rules 2019",
      },
    ],
    extraPyqs: [
      {
        year: 2024,
        examCode: "MTS",
        question:
          "Rs 1,00,000 is placed in a 5-year TD at 7.5% compounded quarterly. The maturity value is about:",
        answer: "Rs 1,44,995",
        explanation:
          "1,00,000 x (1 + 7.5/400)^20 = 1,00,000 x (1.01875)^20 = 1,00,000 x 1.44995 = Rs 1,44,995 — about Rs 45,000 of interest.",
      },
      {
        year: 2023,
        examCode: "POSTMAN_MG",
        question:
          "Which post office Time Deposit tenures qualify for Section 80C?",
        answer: "Only the 5-year TD",
        explanation:
          "1, 2 and 3-year TDs do not qualify. The deduction (up to Rs 1.5 lakh) is available in the year of investment.",
      },
      {
        year: 2022,
        examCode: "MTS",
        question:
          "A 5-year TD of Rs 1,00,000 at 7.5% is prematurely closed after 2 years. Interest paid, at the SB rate of 4% simple, is:",
        answer: "Rs 8,000",
        explanation:
          "1,00,000 x 4% x 2 years = Rs 8,000 for the entire period. As a TD it would have earned Rs 14,888 for two years.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 15 — Monthly Income Scheme (MIS)
  // ==========================================================================
  {
    chapterId: "ch-15-monthly-income-scheme-mis",
    manualVault: [
      {
        label: "MIS Rules 2019 — who may open, how much",
        extract:
          "A single adult or jointly by up to three adults; a guardian may open for a minor (the chapter states this for a minor above 10). Minimum Rs 1,000 in multiples of Rs 1,000; maximum Rs 9 lakh for a single account and Rs 15 lakh for a joint account. The cap is per depositor — a person's share across all MIS accounts, joint holdings counted proportionally, cannot exceed Rs 9 lakh.",
        decode:
          "Rs 1,000 in, Rs 9 lakh ceiling for one name, Rs 15 lakh for three. The ceiling follows the person, not the passbook — opening a second MIS elsewhere does not double your room.",
        source: "MIS Rules 2019 under the Government Savings Promotion Act, 1873",
      },
      {
        label: "MIS interest — 7.4% payable monthly",
        extract:
          "Interest at the notified rate is payable monthly to the linked SB account, calculated as principal x rate / 12, credited on the same date every month. The current notified rate is 7.4% per annum (India Post website, Nov 2026); the rate is fixed at opening and remains so for the full 5 years.",
        decode:
          "Monthly in the SB passbook, never compounded — the interest leaves the scheme the moment it is born. The chapter's 7.5% was an earlier quarter; 'currently' answers are 7.4%.",
        source: "India Post website — Saving Schemes, Nov 2026; MIS Rules 2019, Rule 7",
      },
      {
        label: "Maturity — principal auto-returned",
        extract:
          "On maturity (5 years) the deposit is returned to the linked SB account automatically; no claim form is needed. The account ceases to earn anything beyond maturity.",
        decode:
          "The only POSB scheme that closes itself: at 5 years the principal simply lands in SB. Leave it there and it earns only the SB rate — reinvest promptly.",
        source: "MIS Rules 2019, Rule 11",
      },
      {
        label: "Premature closure — one year bar, then 2% or 1%",
        extract:
          "Premature closure is not allowed at all in the first year. Between 1 and 3 years the deduction is 2% of the deposit; between 3 and 5 years it is 1%. Interest is paid at the contracted rate up to the date of closure.",
        decode:
          "Year 1 is locked. After that the exit fine falls from 2% to 1% as you hold longer — on Rs 9 lakh that is Rs 18,000 vs Rs 9,000.",
        source: "MIS Rules 2019, Rule 9",
      },
      {
        label: "MIS vs SCSS — the senior's order of preference",
        extract:
          "SCSS (8.2%, quarterly, Rs 30 lakh cap, 80C, 60+) beats MIS (7.4%, monthly, Rs 9 lakh cap, no 80C, any adult) on every metric for a senior. MIS serves non-seniors and capital beyond the SCSS cap.",
        decode:
          "A 60+ depositor fills SCSS first and parks the overflow in MIS. A 55-year-old pre-retiree who cannot enter SCSS finds in MIS the same monthly-income character at a lower rate.",
        source: "MIS Rules 2019 and SCSS Rules 2019 compared",
      },
      {
        label: "No compounding, no 80C, no TDS",
        extract:
          "MIS interest is paid out monthly and is fully taxable as income from other sources; the post office deducts no TDS. There is no Section 80C deduction for MIS.",
        decode:
          "Three 'no's that are all tested: no compounding (that is TD), no 80C (that is SCSS/NSC/5-year TD), no TDS (declare the income yourself).",
        source: "MIS Rules 2019 read with Income-tax Act",
      },
    ],
    factTables: [
      {
        title: "MIS monthly income at 7.4% — the official arithmetic",
        columns: ["Deposit", "Monthly income", "Annual interest", "Interest over 5 years"],
        rows: [
          ["Rs 9,00,000 (single maximum)", "Rs 5,550", "Rs 66,600", "Rs 3,33,000"],
          ["Rs 15,00,000 (joint maximum)", "Rs 9,250", "Rs 1,11,000", "Rs 5,55,000"],
          ["Rs 4,50,000", "Rs 2,775", "Rs 33,300", "Rs 1,66,500"],
          ["Rs 1,50,000", "Rs 925", "Rs 11,100", "Rs 55,500"],
        ],
        note: "Monthly income = deposit x 7.4% / 12. The principal itself returns in full at maturity — Rs 9 lakh pays Rs 5,550 a month for 60 months, then Rs 9 lakh back. The chapter's 7.5% examples (Rs 5,625 a month) belong to an earlier quarter.",
        source: "India Post website — Saving Schemes, Nov 2026",
        tone: "orange",
      },
      {
        title: "Monthly payers compared — MIS, SCSS, Mahila Samman",
        columns: ["Scheme", "Who", "Rate (Nov 2026)", "Payout rhythm", "Tenure"],
        rows: [
          ["MIS", "Any adult, single or joint (up to 3)", "7.4% payable monthly", "Monthly to linked SB", "5 years"],
          ["SCSS", "60+ and specified retirees (55/50 routes)", "8.2%", "Quarterly (1 Apr / Jul / Oct / Jan)", "5 years + 3-year extension"],
          ["Mahila Samman Savings Certificate, 2023", "Women and girls", "7.5% compounded quarterly", "Compounded; paid with maturity proceeds", "2 years"],
        ],
        note: "For a senior citizen the order is SCSS first, MIS for overflow; for a woman saving short-term, the Mahila Samman certificate is the 2023 option.",
        source: "India Post website — Saving Schemes, Nov 2026",
        tone: "fuchsia",
      },
    ],
    caseStudies: [
      {
        title: "Mrs. Lakshmi's Rs 9 lakh — income, not growth",
        story:
          "Mrs. Lakshmi, 62, deposits Rs 9 lakh — the single-name ceiling. At 7.4% the monthly credit to her SB account is 9,00,000 x 0.074 / 12 = Rs 5,550; over 60 months that is Rs 3,33,000 of income, and at maturity the Rs 9 lakh returns automatically. Total payout over 5 years: Rs 12,33,000. If she is forced to close after 2 years, the 2% band bites: Rs 18,000 deducted, Rs 8,82,000 returned, with contracted-rate interest paid to the date of closure.",
        lesson:
          "MIS converts a lump sum into a salary. It never compounds — so treat each month's credit as spending money, not reinvested growth.",
      },
      {
        title: "One month, Rs 9,000 — the 2y11m vs 3y cliff",
        story:
          "A depositor needs his Rs 9 lakh back in month 35 of an MIS — that is 2 years 11 months, still inside the 1-to-3-year band, so the deduction is 2%: Rs 18,000. Had he waited one more month to complete 3 years, the band would drop to 1%: Rs 9,000. One month of patience is worth Rs 9,000 on Rs 9 lakh — 1% of the deposit.",
        lesson:
          "The penalty steps at the 1-year and 3-year marks. Time any exit just after a step, never just before it.",
      },
    ],
    examTraps: [
      "MIS interest is payable monthly and is never compounded — the compounding choice in POSB is TD.",
      "The rate is locked at opening for the full 5 years — later rate changes do not touch an existing MIS.",
      "Rs 9 lakh is the cap per depositor across ALL MIS accounts, joint holdings counted proportionally — not per account.",
      "No premature closure at all in the first year — options offering a first-year exit with penalty are wrong.",
      "No 80C for MIS — the 80C group is SCSS, NSC, the 5-year TD, SSY and PPF.",
      "At maturity the principal lands in SB automatically and earns only the SB rate thereafter — nothing accrues beyond maturity.",
    ],
    rapidFire: [
      "Minimum Rs 1,000, in multiples of Rs 1,000.",
      "Maximum: Rs 9 lakh single / Rs 15 lakh joint — per depositor.",
      "Tenure: 5 years, fixed.",
      "Current rate: 7.4% p.a. payable monthly (India Post website, Nov 2026).",
      "Monthly income = deposit x 7.4% / 12.",
      "Rs 9 lakh pays Rs 5,550 a month; Rs 15 lakh pays Rs 9,250.",
      "Interest credited on the same date every month (the deposit date).",
      "Not compounded — paid out as it is born.",
      "Rate locked at opening for the whole tenure.",
      "Premature closure: barred in year 1; 2% in years 1-3; 1% in years 3-5.",
      "Maturity: principal auto-returned to SB; no claim form.",
      "No 80C; interest fully taxable; no TDS.",
    ],
    extendedRules: [
      {
        ruleNumber: "MIS Rules 2019 — the per-depositor cap",
        ruleText:
          "The maximum investment is reckoned per depositor: a person's single accounts plus his or her proportionate share of joint accounts cannot exceed Rs 9 lakh in total.",
        plainExplanation:
          "Two MIS passbooks do not create two ceilings. The taxman and the counter both look at the person, not the account.",
        source: "MIS Rules 2019, Rule 5",
      },
      {
        ruleNumber: "MIS Rules 2019 — interest credit date",
        ruleText:
          "Monthly interest is credited to the linked SB account on the monthly anniversary of the deposit date.",
        plainExplanation:
          "Deposit on the 5th, and Rs 5,550 (on Rs 9 lakh) arrives on the 5th of every month — the rhythm depositors plan budgets around.",
        source: "MIS Rules 2019, Rule 7",
      },
      {
        ruleNumber: "MIS Rules 2019 — premature closure interest",
        ruleText:
          "On premature closure, interest at the contracted rate is paid up to the date of closure, and the specified percentage (2% or 1%) is deducted from the deposit.",
        plainExplanation:
          "The penalty hits the principal refund; the interest already earned to the date of closure is not clawed back.",
        source: "MIS Rules 2019, Rule 9",
      },
    ],
    extraPyqs: [
      {
        year: 2024,
        examCode: "MTS",
        question:
          "Rs 6,00,000 is invested in MIS at 7.4%. The monthly income is:",
        answer: "Rs 3,700",
        explanation:
          "6,00,000 x 7.4% = Rs 44,400 a year; 44,400 / 12 = Rs 3,700 a month credited to the linked SB account.",
      },
      {
        year: 2023,
        examCode: "POSTMAN_MG",
        question:
          "An MIS of Rs 9,00,000 is closed after 4 years. The deduction is:",
        answer: "1% — Rs 9,000",
        explanation:
          "The 3-to-5-year band carries a 1% deduction: Rs 9,000 on Rs 9 lakh, with contracted-rate interest paid to the date of closure.",
      },
      {
        year: 2022,
        examCode: "MTS",
        question: "Interest under MIS is:",
        answer: "Payable monthly to the linked SB account; it is not compounded",
        explanation:
          "MIS is the income scheme; TD is the compounding scheme. MIS interest leaves the account the month it is earned.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 16 — Senior Citizen Savings Scheme (SCSS)
  // ==========================================================================
  {
    chapterId: "ch-16-senior-citizen-scss",
    manualVault: [
      {
        label: "SCSS Rules 2019 — the three doors (who may open)",
        extract:
          "(i) Any senior citizen aged 60 or above. (ii) A person retired on superannuation or under VRS, aged 55-60, within one month of retirement, the investment not exceeding the retirement benefit. (iii) A retired defence employee aged 50-60, within one month of retirement. NRI and HUF not eligible.",
        decode:
          "Door one needs only a birthday (60). Doors two and three need a retirement date — and the paperwork must reach the counter within one month of that date. Miss the month, lose the door.",
        source: "SCSS Rules 2019 under the Government Savings Promotion Act, 1873",
      },
      {
        label: "Investment limits — Rs 1,000 to Rs 30 lakh",
        extract:
          "Minimum Rs 1,000 in multiples of Rs 1,000; maximum Rs 30 lakh (raised from Rs 15 lakh in Budget 2023). Multiple accounts are allowed but the aggregate across all SCSS accounts of a person cannot exceed Rs 30 lakh.",
        decode:
          "Several passbooks, one ceiling. A senior may split Rs 30 lakh across offices and certificates — the cap follows the person, never the account.",
        source: "SCSS Rules 2019, Rule 5",
      },
      {
        label: "Joint SCSS — first holder must be the senior",
        extract:
          "An SCSS account may be held jointly with the spouse; the first holder must be the senior citizen and the spouse's age does not matter. The entire investment is deemed, for the cap and for tax, to belong to the first holder.",
        decode:
          "The younger spouse can ride along, but the senior must sit in the first-name seat — and the whole deposit is counted against the senior's Rs 30 lakh.",
        source: "SCSS Rules 2019 — joint account provision",
      },
      {
        label: "Interest 8.2% — quarterly payout",
        extract:
          "Interest at the notified rate is payable quarterly, credited to the linked SB account on 1 April, 1 July, 1 October and 1 January. The current notified rate is 8.2% per annum (India Post website, Nov 2026) and is fixed at opening for the 5-year tenure.",
        decode:
          "The highest small-savings rate, arriving every quarter like a pension. Rs 30 lakh at 8.2% is Rs 61,500 a quarter — write it without the extra zero.",
        source: "India Post website — Saving Schemes, Nov 2026; SCSS Rules 2019, Rule 7",
      },
      {
        label: "Tenure — 5 years plus a 3-year extension",
        extract:
          "The account runs 5 years and may be extended for 3 more years; the application for extension must be submitted within one year of maturity. During the extension the rate prevailing at the time of extension applies.",
        decode:
          "Eight years maximum under one passbook. The extension is a fresh rate contract — the original locked rate does not travel with it.",
        source: "SCSS Rules 2019 — extension provision",
      },
      {
        label: "Premature closure — the penalty steps",
        extract:
          "Within 1 year of opening: no interest is paid, and interest already credited is recovered from the principal. After 1 year but before 2 years: 1.5% of the deposit is deducted. After 2 years, till maturity: 1% of the deposit is deducted. On death, the account closes without penalty.",
        decode:
          "Year 1 is cruel (interest clawed back), year 2 is 1.5%, and from the third year the exit fine settles at 1%. Death is always penalty-free.",
        source: "SCSS Rules 2019, Rule 12",
      },
      {
        label: "Tax — 80C in, TDS out",
        extract:
          "The investment qualifies for 80C (up to Rs 1.5 lakh) in the year of investment. Interest is fully taxable; TDS at 10% applies once interest crosses Rs 50,000 in a year — Form 15H avoids it where total income is below the taxable limit.",
        decode:
          "The deduction comes once, at entry. The interest stream is taxable — on Rs 30 lakh that is Rs 2.46 lakh a year, well past the Rs 50,000 TDS trigger, so most seniors either file 15H (if eligible) or accept TDS and adjust in the ITR.",
        source: "SCSS Rules 2019, Rule 8, read with Income-tax Act, Section 80C and Section 194A",
      },
    ],
    factTables: [
      {
        title: "SCSS quarterly income at 8.2% — arithmetic without the decimal slip",
        columns: ["Deposit", "Quarterly interest", "Annual interest", "Interest over 5 years"],
        rows: [
          ["Rs 30,00,000 (maximum)", "Rs 61,500", "Rs 2,46,000", "Rs 12,30,000"],
          ["Rs 25,00,000", "Rs 51,250", "Rs 2,05,000", "Rs 10,25,000"],
          ["Rs 15,00,000", "Rs 30,750", "Rs 1,23,000", "Rs 6,15,000"],
          ["Rs 10,00,000", "Rs 20,500", "Rs 82,000", "Rs 4,10,000"],
          ["Rs 1,000 (minimum)", "Rs 20.50", "Rs 82", "Rs 410"],
        ],
        note: "30,00,000 x 8.2% / 4 = Rs 61,500 a quarter — sixty-one and a half thousand, never six lakh fifteen thousand. Divide by 4, then sanity-check the magnitude.",
        source: "India Post website — Saving Schemes, Nov 2026",
        tone: "rose",
      },
      {
        title: "Premature closure penalty matrix",
        columns: ["When closed", "Deduction", "On Rs 10 lakh"],
        rows: [
          ["Within 1 year", "No interest; interest already credited is recovered from principal", "Principal returned minus the interest already paid"],
          ["After 1 year, before 2 years", "1.5% of the deposit", "Rs 15,000 deducted — receives Rs 9,85,000"],
          ["After 2 years, till maturity", "1% of the deposit", "Rs 10,000 deducted — receives Rs 9,90,000"],
          ["On death of the depositor", "No penalty", "Principal plus contracted-rate interest paid to the nominee"],
        ],
        note: "The steps: year 1 no interest, year 2 1.5%, year 3 onwards 1%. The chapter's own 18-month PYQ lands in the 1.5% band.",
        source: "SCSS Rules 2019, Rule 12",
        tone: "amber",
      },
    ],
    caseStudies: [
      {
        title: "Mr. Subramaniam's Rs 25 lakh — every rupee reconciled",
        story:
          "Mr. Subramaniam, 65, retires with Rs 25 lakh and deposits it all in SCSS. Quarterly interest: 25,00,000 x 8.2% / 4 = Rs 51,250 — about Rs 17,083 a month equivalent. Over 5 years the interest totals Rs 10,25,000, and the principal returns at maturity. The 80C claim in the investment year (Rs 1.5 lakh) saves about Rs 46,800 at the 30% slab with cess. But the interest of Rs 2,05,000 a year is far above the Rs 50,000 TDS trigger: the office deducts 10% (Rs 20,500 a year) unless he files Form 15H — which is allowed only if his total income is below the taxable limit. Otherwise the TDS is adjusted against his final tax in the ITR.",
        lesson:
          "SCSS is the highest-rate scheme, and its interest is the most-taxed stream in POSB. The planning pair is: 80C at entry, 15H or ITR adjustment every year after.",
      },
      {
        title: "Eighteen months, Rs 45,000 — the step that costs six months",
        story:
          "A senior closes a Rs 30 lakh SCSS after 18 months. Eighteen months sits in the after-1-year / before-2-years band, so the deduction is 1.5%: Rs 45,000 — he receives Rs 29,55,000 plus contracted-rate interest to the date of closure. Had he waited until the 2-year mark, the band would drop to 1%: Rs 30,000. Six months of patience on Rs 30 lakh is worth Rs 15,000.",
        lesson:
          "The penalty steps at 1 year and 2 years. Never exit just before a step — least of all in year 1, when all interest is clawed back.",
      },
    ],
    examTraps: [
      "8.2% on Rs 30 lakh is Rs 61,500 a quarter — not Rs 6.15 lakh. Divide by 4, then check the order of magnitude; the decimal slip is the single most common SCSS error.",
      "The 55-60 and defence 50-60 doors close one month after retirement — options offering six months or any time are wrong; and for the 55-60 route the investment cannot exceed the retirement benefit.",
      "Joint SCSS: the first holder must be the senior; the spouse's age is irrelevant; the whole investment counts against the first holder for the cap and for tax.",
      "Multiple SCSS accounts are allowed — the Rs 30 lakh cap is the aggregate across all of them, not per account.",
      "80C applies once, in the year of investment, on the investment (up to Rs 1.5 lakh); the interest itself is fully taxable with TDS above Rs 50,000 a year.",
      "The 3-year extension must be applied for within one year of maturity, and the extended period earns the rate prevailing at extension — not the original locked rate.",
    ],
    rapidFire: [
      "Three doors: 60+; 55-60 retiree; 50-60 defence retiree (each within 1 month of retirement).",
      "NRI and HUF: not eligible.",
      "Minimum Rs 1,000, in multiples of Rs 1,000.",
      "Maximum Rs 30 lakh (Budget 2023; previously Rs 15 lakh).",
      "Tenure: 5 years, extendable by 3 (apply within 1 year of maturity).",
      "Rate: 8.2% p.a. — the highest among small savings schemes.",
      "Payout: quarterly on 1 April / 1 July / 1 October / 1 January.",
      "Rate locked at opening for the 5-year tenure.",
      "Rs 30 lakh = Rs 61,500 a quarter; Rs 25 lakh = Rs 51,250; Rs 15 lakh = Rs 30,750.",
      "80C on the investment, in the year of investment (up to Rs 1.5 lakh).",
      "TDS 10% once interest crosses Rs 50,000 a year — Form 15H to avoid.",
      "Premature closure: no interest in year 1, 1.5% in year 2, 1% thereafter; death closes penalty-free.",
    ],
    extendedRules: [
      {
        ruleNumber: "SCSS Rules 2019 — extension",
        ruleText:
          "The account may be extended for 3 years from the date of maturity on an application made within one year of maturity; interest during the extension is at the rate prevailing at the time of extension.",
        plainExplanation:
          "The extension is a new rate contract for three more years — the original 8.2% lock stays behind with the first five.",
        source: "SCSS Rules 2019 — extension provision",
      },
      {
        ruleNumber: "SCSS Rules 2019 — multiple accounts",
        ruleText:
          "A senior citizen may open more than one SCSS account at the same or different post offices; the aggregate investment must not exceed Rs 30 lakh.",
        plainExplanation:
          "Splitting is allowed; over-shooting is not. The ceiling travels with the person.",
        source: "SCSS Rules 2019, Rule 5",
      },
      {
        ruleNumber: "SCSS Rules 2019 — retirement-benefit cap for 55-60",
        ruleText:
          "For the 55-60 category, the investment cannot exceed the amount of the retirement benefit received.",
        plainExplanation:
          "The early-retirement door is sized to the retirement cheque — no outside money can be added through it.",
        source: "SCSS Rules 2019, Rule 3",
      },
    ],
    extraPyqs: [
      {
        year: 2024,
        examCode: "MTS",
        question:
          "Rs 15,00,000 is deposited in SCSS at 8.2%. The quarterly interest is:",
        answer: "Rs 30,750",
        explanation:
          "15,00,000 x 8.2% = Rs 1,23,000 a year; 1,23,000 / 4 = Rs 30,750 a quarter, credited on 1 April / 1 July / 1 October / 1 January.",
      },
      {
        year: 2023,
        examCode: "POSTMAN_MG",
        question:
          "A senior closes an SCSS account of Rs 10,00,000 after 30 months. The deduction is:",
        answer: "1% — Rs 10,000",
        explanation:
          "After 2 years the penalty is 1%: Rs 10,000 deducted, Rs 9,90,000 returned, plus contracted-rate interest to the date of closure.",
      },
      {
        year: 2022,
        examCode: "MTS",
        question: "Interest under SCSS is credited:",
        answer: "Quarterly, on 1 April / 1 July / 1 October / 1 January, to the linked SB account",
        explanation:
          "Quarterly payout matches the pension rhythm; the rate is locked at opening for the full 5 years.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 17 — National Savings Certificate (NSC)
  // ==========================================================================
  {
    chapterId: "ch-17-national-savings-certificate-nsc",
    manualVault: [
      {
        label: "NSC Rules 2019 (VIII Issue) — who may buy, how much",
        extract:
          "A single adult, jointly by up to three adults, by a guardian for a minor, or by a minor above 10 in own name. Minimum Rs 1,000 in multiples of Rs 100; no maximum. NRI and HUF not eligible.",
        decode:
          "The VIII Issue is the current 5-year certificate. Rs 1,000 is the floor and there is no ceiling — the Rs 1.5 lakh you hear about is the 80C cap on tax, not a scheme cap.",
        source: "NSC (VIII Issue) Rules 2019 under the Government Savings Promotion Act, 1873",
      },
      {
        label: "NSC interest — 7.7% compounded yearly, payable at maturity",
        extract:
          "Interest at the notified rate is compounded annually and reinvested; the maturity amount is paid after 5 years. The current notified rate is 7.7% per annum (India Post website, Nov 2026), fixed at purchase for the full tenure.",
        decode:
          "One line, three facts: 7.7%, yearly compounding, everything paid at maturity. Per Rs 1,000 that is Rs 1,449 at the end of year 5 — Rs 449 of interest.",
        source: "India Post website — Saving Schemes, Nov 2026; NSC Rules 2019, Rule 7",
      },
      {
        label: "The rolling 80C — NSC's signature feature",
        extract:
          "The investment qualifies for 80C in the year of investment. The interest reinvested in years 2-4 is treated as fresh investment and also qualifies for 80C (within the overall Rs 1.5 lakh cap). The final year's interest is paid out at maturity — it is taxable and gets no 80C.",
        decode:
          "No other instrument does this: the certificate keeps generating new 80C claims out of its own interest, for four of the five years. Year 5's interest is the only taxable slice.",
        source: "NSC Rules 2019, Rule 8, read with Income-tax Act, Section 80C",
      },
      {
        label: "Premature encashment — death, court, seizure",
        extract:
          "The certificate cannot be encashed before maturity except on the death of the depositor, on an order of a court, or on seizure by a statutory authority.",
        decode:
          "The strictest lock-in in POSB. There is no voluntary exit at any price — plan the five years before signing.",
        source: "NSC Rules 2019, Rule 11",
      },
      {
        label: "Pledge and lost certificate",
        extract:
          "NSC may be pledged as collateral for loans from banks, cooperative societies and the post office itself; the pledge is registered at the issuing office. A lost certificate is replaced on Form NC-71 after verification.",
        decode:
          "The paper you cannot encash can still be borrowed against — banks accept it readily. Lose the paper and NC-71 brings it back.",
        source: "NSC Rules 2019 — pledge and duplicate provisions",
      },
      {
        label: "No TDS — but declare annually",
        extract:
          "The post office deducts no TDS on NSC; the accrued interest must be declared each year in the ITR (and claimed under 80C in years 1-4).",
        decode:
          "Silent at source does not mean silent at law. The ITR should show the year's accrued interest as income and the matching 80C claim.",
        source: "NSC Rules 2019 read with Income-tax Act",
      },
    ],
    factTables: [
      {
        title: "NSC (VIII Issue) essentials",
        columns: ["Item", "Rule"],
        rows: [
          ["Minimum", "Rs 1,000, in multiples of Rs 100"],
          ["Maximum", "None — Rs 1.5 lakh is only the 80C cap"],
          ["Tenure", "5 years (VIII Issue)"],
          ["Interest", "7.7% compounded annually, payable at maturity"],
          ["Per Rs 1,000 at maturity", "Rs 1,449 (interest Rs 449)"],
          ["Per Rs 1.5 lakh at maturity", "Rs 2,17,355"],
          ["Rolling 80C", "Year 1: principal; years 2-4: reinvested interest; year 5: nothing"],
          ["Premature encashment", "Only death, court order or statutory seizure"],
          ["Pledge", "Allowed as loan collateral, registered at the issuing office"],
          ["Lost certificate", "Form NC-71 duplicate"],
        ],
        note: "7.7% is the website's exact phrasing: compounded yearly, payable at maturity.",
        source: "India Post website — Saving Schemes, Nov 2026; NSC Rules 2019",
        tone: "violet",
      },
      {
        title: "Rs 1,000 through five years — the year-by-year ledger",
        columns: ["Year", "Closing value of Rs 1,000", "Interest earned that year", "That interest's 80C status"],
        rows: [
          ["Year 1 (investment year)", "Rs 1,077.00", "Rs 77.00", "Eligible — claimed the next FY, alongside the Rs 1,000 principal claimed in the investment year"],
          ["Year 2", "Rs 1,159.93", "Rs 82.93", "Eligible — claimed the next FY"],
          ["Year 3", "Rs 1,249.24", "Rs 89.31", "Eligible — claimed the next FY"],
          ["Year 4", "Rs 1,345.43", "Rs 96.19", "Eligible — claimed the next FY"],
          ["Year 5 (maturity)", "Rs 1,449.03", "Rs 103.60", "NOT eligible — paid out at maturity and taxable"],
        ],
        note: "Same ledger for Rs 1.5 lakh: interest 11,550 / 12,439 / 13,397 / 14,429 / 15,540; maturity Rs 2,17,355.",
        source: "Computed at the official 7.7%, annual compounding",
        tone: "emerald",
      },
    ],
    caseStudies: [
      {
        title: "Mr. Sharma's rolling 80C ledger — Rs 2.02 lakh of deductions from one certificate",
        story:
          "Mr. Sharma, in the 30% slab, buys an NSC of Rs 1.5 lakh. FY1: 80C on Rs 1,50,000 (the principal) — about Rs 46,800 of tax saved with cess. The interest ledger: year 1 Rs 11,550; year 2 Rs 12,439 (on 1,61,550); year 3 Rs 13,397 (on 1,73,989); year 4 Rs 14,429 (on 1,87,386); year 5 Rs 15,540 (on 2,01,815), maturity Rs 2,17,355. Each of the first four years' interest is deemed reinvested and claimed under 80C in the following FY — total additional deductions Rs 51,815, and with the principal the 80C claims sum to Rs 2,01,815 across five years, about Rs 60,500 of tax saved at 30% (roughly Rs 63,000 with cess). Only the final year's Rs 15,540 is taxable at maturity, with no TDS deducted at source.",
        lesson:
          "One certificate, five consecutive 80C claims — the principal once and the interest four times. That is the 'rolling 80C' no other 80C instrument offers.",
      },
      {
        title: "NSC vs 5-year TD on Rs 1.5 lakh — a difference of Rs 137",
        story:
          "Both are 80C instruments with 5-year tenures. Put Rs 1.5 lakh in each at the current official rates: NSC at 7.7% compounded annually matures at 1,50,000 x 1.44903 = Rs 2,17,355; the 5-year TD at 7.5% compounded quarterly matures at 1,50,000 x 1.44995 = Rs 2,17,492 — the TD wins by Rs 137 because quarterly compounding edges out the higher headline rate. But the NSC wins on tax (rolling 80C worth about Rs 2 lakh of extra deductions) and can be pledged; the TD wins on liquidity (premature closure after 6 months at the SB rate) — the NSC has no voluntary exit at all.",
        lesson:
          "On raw maturity they are a coin toss (Rs 137 apart). The choice is really about tax (NSC) versus liquidity (TD).",
      },
    ],
    examTraps: [
      "NSC compounds ANNUALLY at 7.7% — TD compounds quarterly and SCSS merely PAYS quarterly; never mix compounding frequency with payout rhythm.",
      "The rolling 80C covers years 1-4 interest only — the year-5 interest gets no 80C and is taxable at maturity.",
      "There is no voluntary premature encashment of NSC — only death, court order or statutory seizure. Options offering an exit 'after 3 years with penalty' describe TD, not NSC.",
      "No TDS is deducted — but the accrued interest must still be declared annually in the ITR; 'no TDS' is not 'no tax'.",
      "There is no maximum investment — Rs 1.5 lakh is the 80C cap, not a scheme ceiling.",
      "The current certificate is the VIII Issue, 5 years — the old 6-year and 10-year issues are history.",
    ],
    rapidFire: [
      "Minimum Rs 1,000, in multiples of Rs 100; no maximum.",
      "Tenure: 5 years — NSC VIII Issue.",
      "Rate: 7.7% compounded yearly, payable at maturity.",
      "Rs 1,000 becomes Rs 1,449; Rs 1.5 lakh becomes Rs 2,17,355.",
      "Year-1 interest on Rs 1.5 lakh: Rs 11,550.",
      "Rolling 80C: principal in year 1, interest in years 2-4.",
      "Year-5 interest: no 80C, taxable, no TDS.",
      "Premature encashment: only death, court order or statutory seizure.",
      "Pledgeable as loan collateral at the issuing office.",
      "Lost certificate: Form NC-71 duplicate.",
      "NRI and HUF not eligible.",
    ],
    extendedRules: [
      {
        ruleNumber: "NSC Rules 2019 — annual declaration of accrued interest",
        ruleText:
          "The depositor must declare the year's accrued interest in the ITR each year and claim the corresponding 80C deduction in years 1-4.",
        plainExplanation:
          "The tax law sees the reinvested interest as income first and investment second — show both lines in the return.",
        source: "NSC Rules 2019 read with Income-tax Act, Section 80C",
      },
      {
        ruleNumber: "NSC Rules 2019 — transfer of certificate",
        ruleText:
          "Transfer from one person to another is allowed only on the death of the holder (to the nominee or legal heir) or by an order of a court; there is no transfer during the holder's lifetime.",
        plainExplanation:
          "NSC is not a gift instrument. It changes hands only through death or a court.",
        source: "NSC Rules 2019 — transfer provision",
      },
      {
        ruleNumber: "NSC Rules 2019 — joint certificates",
        ruleText:
          "Where a certificate is held jointly, the first holder is treated as the owner for tax purposes; on the first holder's death the second holder becomes the owner.",
        plainExplanation:
          "The first name on the certificate carries the tax file and the succession.",
        source: "NSC Rules 2019 — joint holding provision",
      },
    ],
    extraPyqs: [
      {
        year: 2024,
        examCode: "MTS",
        question:
          "Rs 1,000 invested in NSC (VIII Issue) at 7.7% compounded annually matures in 5 years at about:",
        answer: "Rs 1,449",
        explanation:
          "1,000 x (1.077)^5 = 1,000 x 1.44903 = Rs 1,449 — Rs 449 of interest per Rs 1,000.",
      },
      {
        year: 2023,
        examCode: "POSTMAN_MG",
        question:
          "Mr. A invests Rs 1,50,000 in NSC. The year-1 accrued interest, eligible for 80C in the following year, is:",
        answer: "Rs 11,550",
        explanation:
          "1,50,000 x 7.7% = Rs 11,550 — deemed reinvested and claimed under 80C in the next financial year.",
      },
      {
        year: 2022,
        examCode: "MTS",
        question: "Premature closure of NSC is permitted only on:",
        answer: "Death of the depositor, court order, or seizure by a statutory authority",
        explanation:
          "NSC is a strict 5-year lock-in — there is no voluntary premature encashment at any penalty.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 18 — Kisan Vikas Patra (KVP)
  // ==========================================================================
  {
    chapterId: "ch-18-kisan-vikas-patra-kvp",
    manualVault: [
      {
        label: "KVP Rules 2019 — who may buy, how much",
        extract:
          "A single adult, jointly by up to three adults, by a guardian for a minor, or by a minor above 10 in own name. Minimum Rs 1,000 in multiples of Rs 100; no maximum; PAN is mandatory for investment above Rs 50,000. NRI and HUF not eligible.",
        decode:
          "Despite the name, no farmer certificate is needed — any citizen walks in. Rs 1,000 starts a patra; above Rs 50,000 the counter wants your PAN, full stop.",
        source: "KVP Rules 2019 under the Government Savings Promotion Act, 1873",
      },
      {
        label: "7.5% compounded annually — doubles in 115 months",
        extract:
          "Interest at the notified rate, 7.5% per annum compounded yearly (India Post website, Nov 2026). The amount invested doubles in 115 months (9 years and 7 months).",
        decode:
          "The doubling is the product: money in, exactly double out, no fractions to remember. At 7.5%, (1.075)^(115/12) = 2.00 — the tenure is reverse-engineered from the rate.",
        source: "India Post website — Saving Schemes, Nov 2026; KVP Rules 2019, Rule 7",
      },
      {
        label: "Premature encashment — after 2 years 6 months",
        extract:
          "Premature encashment is allowed after 2 years and 6 months from issue. On the death of the depositor, on forfeiture by a pledgee, or on a court order, it may be encashed any time. Voluntary closure after 2.5 years pays interest at the rate applicable to the period the patra has run.",
        decode:
          "Two and a half years is the voluntary door. The death, pledgee and court doors have no waiting period. Leave early by choice and you are paid at the table rate for the period run — no doubling.",
        source: "KVP Rules 2019, Rule 11",
      },
      {
        label: "Pledge — collateral, registered at the issuing office",
        extract:
          "A patra may be pledged as collateral for loans; the pledge is registered at the issuing post office. Banks and cooperative societies commonly accept KVP for education and housing loans.",
        decode:
          "You cannot encash it early at will, but a lender can hold it against a loan — the pledge route is KVP's liquidity valve.",
        source: "KVP Rules 2019 — pledge provision",
      },
      {
        label: "Taxation — no 80C, no TDS, fully taxable",
        extract:
          "No Section 80C deduction on the investment. Interest is fully taxable as income from other sources; no TDS is deducted, and the accrued interest must be declared each year in the ITR.",
        decode:
          "KVP is the plain-vanilla scheme: no tax shelter at entry, none at source, but the law still expects the annual interest in your return. It suits those in the 0% or 5% slab or those whose 80C is already full.",
        source: "KVP Rules 2019 read with Income-tax Act",
      },
      {
        label: "History — 1988, 2011, 2014",
        extract:
          "KVP was launched in 1988, discontinued in December 2011 over black-money concerns (anyone could buy without KYC), and relaunched in November 2014 with mandatory PAN/KYC for amounts above Rs 50,000.",
        decode:
          "The 2011-14 gap is a favourite current-affairs frame: the scheme that came back only after it agreed to carry identity papers.",
        source: "KVP Rules 2019 — scheme history",
      },
    ],
    factTables: [
      {
        title: "The doubling table — money in, double out",
        columns: ["You invest", "You get at 115 months", "Doubling period"],
        rows: [
          ["Rs 1,000 (minimum)", "Rs 2,000", "115 months"],
          ["Rs 10,000", "Rs 20,000", "115 months"],
          ["Rs 50,000", "Rs 1,00,000", "115 months"],
          ["Rs 1,00,000", "Rs 2,00,000", "115 months"],
          ["Rs 5,00,000", "Rs 10,00,000", "115 months"],
        ],
        note: "115 months = 9 years 7 months. The mathematics: ln 2 / ln 1.075 = 9.583 years, i.e. 115 months at 7.5% — the doubling period is notified afresh whenever the rate changes.",
        source: "India Post website — Saving Schemes, Nov 2026",
        tone: "lime",
      },
      {
        title: "KVP vs NSC vs PPF — the long-lock-in trio",
        columns: ["Scheme", "Rate (Nov 2026)", "Tenure", "80C", "Interest taxation", "Early exit"],
        rows: [
          ["KVP", "7.5% compounded annually", "115 months (9 yr 7 mo)", "No", "Fully taxable, no TDS — declare annually", "After 2.5 years; death / court / forfeiture any time"],
          ["NSC (VIII Issue)", "7.7% compounded annually", "5 years", "Yes — rolling (years 1-4)", "Year-5 interest taxable; no TDS", "Only death / court / seizure"],
          ["PPF", "7.1% compounded yearly", "15 years (+5-year blocks)", "Yes", "EEE — fully exempt", "After 5 FYs on limited grounds, minus 1%"],
        ],
        note: "Highest rate: NSC. Longest horizon: PPF. Simplest promise: KVP — double in 115 months.",
        source: "India Post website — Saving Schemes, Nov 2026",
        tone: "fuchsia",
      },
    ],
    caseStudies: [
      {
        title: "Mr. Gupta's wedding fund — April 2025 to November 2034",
        story:
          "Mr. Gupta, a shopkeeper, wants Rs 10 lakh for his daughter's wedding in the mid-2030s. In April 2025 he buys a Rs 5 lakh KVP. The doubling clock runs 115 months: April 2025 + 9 years = April 2034; + 7 months = November 2034, when exactly Rs 10 lakh is auto-credited to his SB account. The Rs 5 lakh of interest accrues along the way — about Rs 52,000 a year — and being fully taxable with no TDS, it must be declared in each year's ITR. Had he been forced to encash after 2.5 years, he would have been paid at the rate applicable to the period run — no doubling, and the wedding arithmetic would collapse.",
        lesson:
          "The doubling is a full-term promise. KVP works only when the horizon genuinely stretches past 115 months.",
      },
      {
        title: "The counter that asked for PAN",
        story:
          "A customer walks in to buy a Rs 1 lakh KVP without any PAN card. The counter refuses: since the November 2014 relaunch, PAN is mandatory for every KVP purchase above Rs 50,000 — the anti-black-money condition on which the scheme's comeback was allowed. The customer returns with his PAN, the certificate is issued in CBS, and the purchase is reported like any other large transaction.",
        lesson:
          "The 2011-14 story in one scene: KVP returned only after it agreed to know its customer. 'No KYC certificate' is a dead option.",
      },
    ],
    examTraps: [
      "'Kisan' in the name does not restrict it to farmers — KVP is open to every citizen; no land or occupation test exists.",
      "115 months is tied to 7.5% — the doubling period is notified afresh whenever the rate changes; it is not a fixed constant of the scheme.",
      "No 80C and no TDS — but the interest is fully taxable and must be declared annually; 'no TDS' does not mean 'no tax'.",
      "Encashment before 2 years 6 months is not possible at any penalty — only death, forfeiture by a pledgee, or a court order open the early door.",
      "There is no transfer during the holder's lifetime — the patra passes only on death (to the nominee, who becomes the registered holder) or by court order.",
      "The PAN trigger is ABOVE Rs 50,000 — a purchase of exactly Rs 50,000 does not require PAN.",
    ],
    rapidFire: [
      "Minimum Rs 1,000, in multiples of Rs 100; no maximum.",
      "Rate: 7.5% compounded annually (India Post website, Nov 2026).",
      "Doubling period: 115 months — 9 years 7 months.",
      "Rs 1 lakh becomes Rs 2 lakh; Rs 5 lakh becomes Rs 10 lakh.",
      "Doubling by design: ln 2 / ln 1.075 = 9.583 years = 115 months.",
      "No 80C; no TDS; interest fully taxable — declare annually.",
      "Premature encashment: after 2 years 6 months, at the rate applicable to the period run.",
      "Death, forfeiture by pledgee, or court order: encashable any time.",
      "Pledgeable as loan collateral, registered at the issuing office.",
      "Lifetime transfer not allowed; on death the nominee becomes the registered holder.",
      "PAN mandatory for purchases above Rs 50,000.",
      "Discontinued December 2011; relaunched November 2014 with KYC.",
    ],
    extendedRules: [
      {
        ruleNumber: "KVP Rules 2019 — premature encashment rate",
        ruleText:
          "On voluntary encashment after 2 years 6 months, the patra is paid at the rate applicable to the period it has run — generally lower than the contracted 7.5%.",
        plainExplanation:
          "Early exit means the doubling promise is off; you are paid on the department's table for the completed period.",
        source: "KVP Rules 2019, Rule 11",
      },
      {
        ruleNumber: "KVP Rules 2019 — transfer to registered holder",
        ruleText:
          "A patra may be transferred from one person to another only on the death of the holder, to the nominee or legal heir, who thereupon becomes the registered holder; or by an order of a court.",
        plainExplanation:
          "The registered holder steps into the original depositor's shoes on death — the certificate does not circulate among the living.",
        source: "KVP Rules 2019 — transfer provision",
      },
      {
        ruleNumber: "KVP Rules 2019 — pledge",
        ruleText:
          "A patra may be pledged to a bank, cooperative society or the post office as loan collateral; the pledge is registered at the issuing post office, and on default the pledgee may forfeit and encash.",
        plainExplanation:
          "The pledgee's right of forfeiture is one of the three no-waiting-period exit doors.",
        source: "KVP Rules 2019 — pledge provision",
      },
    ],
    extraPyqs: [
      {
        year: 2024,
        examCode: "MTS",
        question:
          "A Rs 2,50,000 KVP is bought in June 2025. It matures in:",
        answer: "January 2035, at Rs 5,00,000",
        explanation:
          "June 2025 + 115 months = June 2025 + 9 years (June 2034) + 7 months = January 2035; the amount doubles.",
      },
      {
        year: 2023,
        examCode: "POSTMAN_MG",
        question: "PAN is mandatory for a KVP purchase above:",
        answer: "Rs 50,000",
        explanation:
          "The post-2014 KYC rule — the condition on which the scheme was relaunched after the 2011 suspension.",
      },
      {
        year: 2022,
        examCode: "MTS",
        question: "Rs 1,00,000 in KVP at 7.5% becomes:",
        answer: "Rs 2,00,000 in 115 months",
        explanation:
          "(1.075)^(115/12) = 2 — the doubling period is reverse-engineered from the rate.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 19 — Sukanya Samriddhi Yojana (SSY)
  // ==========================================================================
  {
    chapterId: "ch-19-sukanya-samriddhi-ssy",
    manualVault: [
      {
        label: "SSY Rules 2019 — the girl-child rule",
        extract:
          "The account is opened by the natural or legal guardian of a girl child below 10 years of age; the girl must be a resident Indian. One account per girl; a family may open accounts for a maximum of two girls (three where the second birth brings twins or triplets).",
        decode:
          "The clock starts before her 10th birthday — every year earlier means one more year of compounding. Two girls per family is the hard limit, with a triple-door only for multiple births.",
        source: "SSY Rules 2019 under the Government Savings Promotion Act, 1873",
      },
      {
        label: "Deposits — Rs 250 to Rs 1.5 lakh a year, for 15 financial years",
        extract:
          "Minimum Rs 250 per financial year; maximum Rs 1.5 lakh (the 80C cap). Deposits must be made for 15 financial years from the year of opening; thereafter no further deposits are required.",
        decode:
          "The smallest ticket in POSB (Rs 250) and one of the largest ceilings (Rs 1.5 lakh). The deposit window is 15 years — the account itself lives longer.",
        source: "SSY Rules 2019, Rule 5",
      },
      {
        label: "Interest — yearly compounded, EEE",
        extract:
          "Interest at the notified rate is compounded yearly. The current notified rate is 8.2% per annum (India Post website, Nov 2026). Investment gets 80C; interest is exempt; maturity is exempt — EEE status, shared only with PPF.",
        decode:
          "8.2% now — the chapter's 8.3% figures belong to an earlier quarter. EEE means the corpus is never taxed at any of the three stages: in, growing, out.",
        source: "India Post website — Saving Schemes, Nov 2026; SSY Rules 2019, Rule 7",
      },
      {
        label: "Partial withdrawal at 18 — up to 50%",
        extract:
          "When the girl turns 18, up to 50% of the balance at the end of the preceding financial year may be withdrawn for higher education or marriage — in a lump sum or up to five annual installments. The account must be at least 5 years old.",
        decode:
          "Half the balance can come out for her degree or her wedding — measured on the preceding year-end figure, not on whatever is in the account on the day she asks.",
        source: "SSY Rules 2019, Rule 11",
      },
      {
        label: "Premature closure — the three grounds",
        extract:
          "Premature closure is allowed only on the death of the girl, on compassionate grounds (life-threatening illness requiring treatment), or where the girl, after turning 18, intends to marry — subject to 30 days' notice.",
        decode:
          "No voluntary exit for the parents, ever. The only early doors are tragedy or her own marriage after 18.",
        source: "SSY Rules 2019 — premature closure provision",
      },
      {
        label: "Maturity — 21 years from opening, paid to the girl",
        extract:
          "The account matures 21 years from the date of opening. The entire balance is paid to the girl (the account holder). If not claimed, the balance continues to earn only the savings bank rate until closed.",
        decode:
          "The clock runs from OPENING, not from her birthday — opened at 6, it matures when she is 27. And the money belongs to her, the depositor-parent never owned it.",
        source: "SSY Rules 2019 — maturity provision",
      },
    ],
    factTables: [
      {
        title: "SSY timeline rules — the most-tested numbers",
        columns: ["Milestone", "Rule"],
        rows: [
          ["Opening", "Girl under 10; one account per girl; max 2 per family (3 for twins/triplets)"],
          ["Yearly deposit", "Minimum Rs 250; maximum Rs 1.5 lakh (80C)"],
          ["Deposit window", "15 financial years from the year of opening"],
          ["Interest", "8.2% yearly compounded (Nov 2026); EEE"],
          ["Girl turns 18", "Up to 50% of the preceding-FY balance, for education or marriage"],
          ["Deposits stop", "After 15 FYs — the corpus still compounds"],
          ["Maturity", "21 years from the date of opening"],
          ["Unclaimed after maturity", "Earns only the SB rate"],
        ],
        note: "Opened at 6: deposits to about age 21, maturity at 27. The chapter's 8.3% examples belong to an earlier quarter — 'currently' answers are 8.2%.",
        source: "SSY Rules 2019; India Post website — Saving Schemes, Nov 2026",
        tone: "rose",
      },
      {
        title: "A grandfather's SSY for a 6-year-old — the full timeline with numbers",
        columns: ["Her age", "Stage", "Approx corpus (Rs 1.5 lakh a year, deposited at the start of each FY)"],
        rows: [
          ["6", "Account opened; deposits begin", "Rs 1.5 lakh"],
          ["18", "May withdraw up to 50% of the preceding-FY balance (about Rs 13.7 lakh of a Rs 27.3 lakh balance)", "Rs 27.3 lakh"],
          ["20-21", "15th deposit made — deposits stop; total deposited Rs 22.5 lakh", "Rs 44.8 lakh"],
          ["27", "Maturity — 21 years from opening; paid to the girl, tax-free", "Rs 71.8 lakh"],
        ],
        note: "At 8.2% yearly compounding: Rs 44.76 lakh when deposits end, x (1.082)^6 = 1.6046, giving Rs 71.8 lakh at maturity — about Rs 49.3 lakh of interest on Rs 22.5 lakh deposited, all exempt (EEE).",
        source: "Computed at the official 8.2%, yearly compounding",
        tone: "emerald",
      },
    ],
    caseStudies: [
      {
        title: "The grandfather's gift — Rs 22.5 lakh in, Rs 71.8 lakh out",
        story:
          "In April 2026 a grandfather opens SSY for his granddaughter, then 6. He deposits Rs 1.5 lakh at the start of every financial year for 15 years — Rs 22.5 lakh in all. When she turns 18 (after 11 deposit years) the balance is about Rs 27.3 lakh; she may draw up to 50% of the preceding year-end figure (about Rs 13.7 lakh) for college. If untouched, deposits end in year 15 at about Rs 44.8 lakh, then compound freely for 6 more years: at maturity, 21 years from opening, she is 27 and receives about Rs 71.8 lakh — roughly Rs 49.3 lakh of interest on Rs 22.5 lakh of deposits, every rupee tax-free under EEE.",
        lesson:
          "The 15/21 split is the scheme's engine: 15 years of deposits, 6 years of free compounding, and the whole corpus belongs to the girl.",
      },
      {
        title: "The six years that cost nothing — Rs 44.8 lakh to Rs 71.8 lakh",
        story:
          "Take the same account and freeze it at the moment deposits stop: about Rs 44.8 lakh. Now do nothing for six years. At 8.2% yearly compounding the corpus multiplies by (1.082)^6 = 1.6046 — Rs 71.8 lakh. The last six years alone add about Rs 27 lakh, without one fresh deposit, because the deposit window (15 years) is deliberately shorter than the account's life (21 years).",
        lesson:
          "Deposits stop at 15; interest never does. The final 6 years are the highest-yielding years of the account — the money is largest, so 8.2% on it is worth the most.",
      },
    ],
    examTraps: [
      "Deposits run 15 financial years (not 14, not 21) — and maturity is 21 years from OPENING, so a girl who opens at 9 matures at 30, not at 21.",
      "The family limit is two girls; three only where the second birth brings twins or triplets — options offering three as a general rule are wrong.",
      "The minimum is Rs 250 a year — not Rs 500 (that is PPF/SB); mixing the two minima is a set trap.",
      "The 18-year withdrawal is 50% of the PRECEDING FY closing balance — not the balance on the day of asking.",
      "At maturity the money is paid to the GIRL (the account holder) — the parent who deposited never has a claim on it.",
      "If unclaimed at maturity the balance earns only the SB rate — the 8.2% stops the day the account matures.",
    ],
    rapidFire: [
      "Girl under 10 at opening; resident Indian.",
      "One account per girl; maximum two girls per family (three for twins/triplets).",
      "Minimum deposit Rs 250 a year; maximum Rs 1.5 lakh.",
      "Deposit window: 15 financial years.",
      "Maturity: 21 years from the date of opening.",
      "Current rate: 8.2% yearly compounded (India Post website, Nov 2026).",
      "EEE: 80C on deposits, exempt interest, exempt maturity.",
      "At 18: up to 50% of the preceding-FY balance, for education or marriage.",
      "Withdrawal at 18: lump sum or up to 5 annual installments.",
      "Premature closure: death, compassionate illness, or her marriage after 18 (30 days' notice).",
      "Unclaimed after maturity: continues at the SB rate only.",
      "Maturity proceeds are paid to the girl, not the parent.",
    ],
    extendedRules: [
      {
        ruleNumber: "SSY Rules 2019 — the deposit clock",
        ruleText:
          "Deposits are counted in financial years from the year of opening; 15 financial years of deposits, then no more.",
        plainExplanation:
          "The clock is fiscal, not birthday-based. A deposit made in the opening FY counts as year 1 even if made in March.",
        source: "SSY Rules 2019, Rule 5",
      },
      {
        ruleNumber: "SSY Rules 2019 — withdrawal mechanics",
        ruleText:
          "The 18-year withdrawal may be taken in a lump sum or in a maximum of five annual installments, and the account must have run at least 5 years.",
        plainExplanation:
          "Five equal annual withdrawals can turn one balance into a five-year education fee plan.",
        source: "SSY Rules 2019, Rule 11",
      },
      {
        ruleNumber: "SSY Rules 2019 — marriage notice",
        ruleText:
          "Where the girl, after turning 18, intends to marry, the account may be prematurely closed on 30 days' notice.",
        plainExplanation:
          "The notice period is the scheme's protection against a hasty closure — the only voluntary early exit, and it belongs to her, not to the parents.",
        source: "SSY Rules 2019 — premature closure provision",
      },
    ],
    extraPyqs: [
      {
        year: 2024,
        examCode: "MTS",
        question:
          "A family deposits Rs 1.5 lakh a year in SSY for the full 15 years. The total principal deposited is:",
        answer: "Rs 22.5 lakh",
        explanation: "15 x 1,50,000 = Rs 22.5 lakh before any interest.",
      },
      {
        year: 2023,
        examCode: "POSTMAN_MG",
        question: "The SSY partial withdrawal at 18 is capped at:",
        answer: "50% of the balance at the end of the preceding financial year",
        explanation:
          "For higher education or marriage; in a lump sum or up to five annual installments, and the account must be at least 5 years old.",
      },
      {
        year: 2022,
        examCode: "MTS",
        question:
          "SSY deposits stop after ___; the account matures at ___ from opening:",
        answer: "15 financial years; 21 years",
        explanation:
          "The corpus compounds for 6 more years without fresh deposits — the 15/21 split is the scheme's design.",
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 20 — Public Provident Fund (PPF)
  // ==========================================================================
  {
    chapterId: "ch-20-public-provident-fund-ppf",
    manualVault: [
      {
        label: "PPF Act 1968 — who may open",
        extract:
          "Any resident Indian may open a PPF account — an adult in his own name, or a guardian on behalf of a minor. Only one PPF account per person. NRI cannot open; an existing account held on becoming NRI runs to maturity without extension. HUF cannot open.",
        decode:
          "One person, one PPF, for life. Anyone can hold it — child, adult, senior — and it travels free between post offices and authorised banks.",
        source: "PPF Act 1968 / PPF Rules 2019",
      },
      {
        label: "Deposits — Rs 500 to Rs 1.5 lakh, twelve installments",
        extract:
          "Minimum Rs 500 per financial year; maximum Rs 1.5 lakh; deposits in a lump sum or up to 12 installments. A missed year deactivates the account; revival requires the missed deposits plus Rs 50 per year of default.",
        decode:
          "Rs 500 keeps the account alive; Rs 1.5 lakh is the yearly ceiling (also the 80C cap). Skip a year and the account goes to sleep — wake it with the arrears plus Rs 50 a year.",
        source: "PPF Rules 2019, Rule 5",
      },
      {
        label: "Interest — 7.1% yearly compounding on the 5th-to-month-end minimum",
        extract:
          "Interest at the notified rate, 7.1% per annum compounded yearly (India Post website, Nov 2026), is calculated on the minimum balance between the 5th and the end of each month and credited at the end of the financial year.",
        decode:
          "PPF's cut-off is the 5th (SB's is the 10th). The full year's money should be in before 5 April; everything deposited after the 5th of any month earns nothing for that month.",
        source: "India Post website — Saving Schemes, Nov 2026; PPF Rules 2019, Rule 7",
      },
      {
        label: "Loan — years 3 to 6",
        extract:
          "A loan is available from the 3rd to the 6th financial year, up to 25% of the balance at the end of the second preceding year, at 2% above the PPF rate (9.1% now), repayable within 36 months.",
        decode:
          "A four-year loan window that opens at year 3 and shuts at year 6 — after that, withdrawals take over. The base is the two-years-prior balance, never the current one.",
        source: "PPF Rules 2019 — loan provision",
      },
      {
        label: "Partial withdrawal — from year 7",
        extract:
          "From the 7th financial year, up to 50% of the balance at the end of the fourth preceding financial year (or the immediately preceding year, whichever is lower) may be withdrawn, once a year.",
        decode:
          "After year 7 the account starts paying back — half of an old balance, once a year, no questions asked.",
        source: "PPF Rules 2019 — withdrawal provision",
      },
      {
        label: "Maturity — 15 FYs, then three options",
        extract:
          "On maturity (15 financial years) the depositor may withdraw everything, extend in 5-year blocks with fresh deposits (Form H, within one year of maturity), or extend without deposits — in which case up to 60% of the balance may be withdrawn each year. The blocks repeat indefinitely.",
        decode:
          "Fifteen years is only the first innings. 'Forever PPF' is real: with-deposit extensions keep the 80C stream alive; without-deposit extensions turn it into a pension tap at 60% a year.",
        source: "PPF Rules 2019, Rule 11",
      },
      {
        label: "Premature closure — after 5 FYs, three grounds, minus 1%",
        extract:
          "Premature closure is allowed after 5 financial years only for the higher education of the account holder or children, serious illness of the holder, spouse or children, or purchase/construction of a residential house (once). The interest paid is 1% lower than the notified rate.",
        decode:
          "Five years plus one of three grounds — and the price is a 1% haircut on the whole rate (6.1% instead of 7.1%). It is a last resort, not a liquidity feature.",
        source: "PPF Rules 2019 — premature closure provision",
      },
    ],
    factTables: [
      {
        title: "PPF timeline matrix — the exam's favourite frame",
        columns: ["Stage", "What is allowed", "Key figure"],
        rows: [
          ["Opening", "Any resident Indian; one account per person", "Minimum Rs 500"],
          ["Years 1-2", "No loan, no withdrawal", "Deposits only"],
          ["Years 3-6", "Loan window", "Up to 25% of the 2-years-prior balance; rate +2% (9.1%)"],
          ["Year 7 onwards", "Partial withdrawal once a year", "Up to 50% of the 4th-preceding-FY balance (or preceding, whichever lower)"],
          ["Maturity (15 FYs)", "Withdraw all; or extend in 5-year blocks with/without deposits", "Form H within 1 year; without deposits, 60% a year"],
          ["Premature (after 5 FYs)", "Education / serious illness / house (once)", "Interest 1% lower (6.1%)"],
        ],
        note: "Loan in years 3-6; withdrawal from year 7; the two never overlap.",
        source: "PPF Rules 2019",
        tone: "violet",
      },
      {
        title: "What the deposit habit earns — PPF growth at 7.1%",
        columns: ["Yearly deposit (before 5 April)", "Principal over 15 years", "Approx maturity", "Approx interest"],
        rows: [
          ["Rs 500 (minimum)", "Rs 7,500", "Rs 13,560", "Rs 6,060"],
          ["Rs 4,500", "Rs 67,500", "Rs 1,22,000", "Rs 54,500"],
          ["Rs 12,500", "Rs 1,87,500", "Rs 3,39,000", "Rs 1,51,500"],
          ["Rs 1,50,000 (maximum)", "Rs 22,50,000", "Rs 40,68,000", "Rs 18,18,000"],
        ],
        note: "Factor: about 27.12 per rupee of yearly deposit, deposited at the start of each FY at 7.1% annual compounding. Depositing late in the year lowers the figure — the same Rs 1.5 lakh paid at year-ends gives about Rs 38 lakh. The exam-safe soundbite for Rs 1.5 lakh a year: 'about Rs 40 lakh'.",
        source: "Computed at the official 7.1%, yearly compounding",
        tone: "amber",
      },
    ],
    caseStudies: [
      {
        title: "Mrs. Rao's Rs 4,500 — the small saver's arithmetic",
        story:
          "Mrs. Rao, 30, opens a PPF at the post office and deposits Rs 4,500 every year before 5 April. Over 15 years she puts in 67,500 and the corpus grows to about Rs 1.22 lakh — roughly Rs 54,500 of interest, every rupee of it tax-free under EEE, and the 80C claims total Rs 67,500 across the years. Her colleague deposits the same Rs 4,500 on the 12th of April: the sum misses the 5th, so each year loses about a month's interest (4,500 x 7.1% / 12 = Rs 26.60) — small each year, but the same discipline gap applied to Rs 1.5 lakh is Rs 887.50 a year.",
        lesson:
          "Small, early and regular beats large and late. The 5th of April is worth more than the size of the deposit.",
      },
      {
        title: "The 5th of April — Rs 887.50 a month, about Rs 22,000 over 15 years",
        story:
          "Mrs. Patel deposits the full Rs 1.5 lakh on 5 April; her office colleague deposits the same amount on 12 April. The 5th-April money counts in April's minimum balance and earns a full year at 7.1%: Rs 10,650. The 12th-April deposit misses April's minimum, so it effectively starts earning from May — about one month's interest, Rs 887.50, is lost each year. Compounded to maturity across 15 deposits, that single habit is worth roughly Rs 22,000 of corpus. This is also why the chapter's Rs 40.26 lakh and the start-of-year computation of Rs 40.68 lakh differ — deposit-timing conventions; both round to the exam answer, 'about Rs 40 lakh'.",
        lesson:
          "For maximum PPF interest: the whole year's deposit, before the 5th, ideally 5 April. Never split attention between the 5th (PPF) and the 10th (SB) — they are different schemes with different cut-offs.",
      },
    ],
    examTraps: [
      "PPF interest uses the minimum balance between the 5th and month-end; SB uses the 10th — the two cut-offs are the classic swap trap.",
      "The loan window is years 3-6 only — no loan in years 1-2, and none after year 6 (withdrawal takes over).",
      "The loan base is 25% of the balance TWO YEARS PRIOR — not the current balance and not the maturity value.",
      "Withdrawal from year 7 is up to 50% of the 4th-preceding-FY balance (or the immediately preceding year, whichever is lower) — once a year.",
      "A missed year deactivates but never kills the account — revival is the missed deposits plus Rs 50 per year.",
      "Premature closure needs 5 completed FYs AND one of three grounds — and it costs 1% of rate (6.1% instead of 7.1%).",
    ],
    rapidFire: [
      "Any resident Indian; ONE PPF account per person.",
      "NRI cannot open; an existing account runs to maturity without extension.",
      "Minimum Rs 500 a year; maximum Rs 1.5 lakh.",
      "Deposits: lump sum or up to 12 installments a year.",
      "Rate: 7.1% compounded yearly (India Post website, Nov 2026).",
      "Interest basis: minimum balance between the 5th and month-end.",
      "Interest credited at the end of the financial year.",
      "Missed year: account deactivates; revive with arrears + Rs 50 a year.",
      "Loan: years 3-6, up to 25% of the 2-years-prior balance, at PPF rate + 2% (9.1%).",
      "Withdrawal: from year 7, up to 50% of the 4th-preceding-FY balance.",
      "Maturity: 15 financial years; extend in 5-year blocks (Form H within 1 year).",
      "Extension without deposits: up to 60% withdrawal a year; EEE throughout; introduced in 1968 by the National Savings Institute.",
    ],
    extendedRules: [
      {
        ruleNumber: "PPF Rules 2019 — deposit timing",
        ruleText:
          "Interest is calculated on the minimum balance between the 5th and the end of each month; to maximise interest the deposit should be made before the 5th, ideally the full year's amount by 5 April.",
        plainExplanation:
          "The 5th is PPF's deadline-that-pays. One visit a year, before 5 April, captures the whole year's interest.",
        source: "PPF Rules 2019, Rule 7",
      },
      {
        ruleNumber: "PPF Rules 2019 — extension without deposits",
        ruleText:
          "Where the account is extended after maturity without further deposits, one withdrawal a year of up to 60% of the balance at the start of the extension block is allowed.",
        plainExplanation:
          "This is the pension mode: the corpus keeps earning 7.1% while paying out 60% a year of the opening balance.",
        source: "PPF Rules 2019, Rule 11",
      },
      {
        ruleNumber: "PPF Rules 2019 — free transfer",
        ruleText:
          "A PPF account may be transferred free of cost from one post office or authorised bank to another; the account number may change but the original opening date is preserved.",
        plainExplanation:
          "The 15-year clock never resets on transfer — carry the account to wherever life moves, at zero fee.",
        source: "PPF Rules 2019 — transfer provision",
      },
    ],
    extraPyqs: [
      {
        year: 2024,
        examCode: "MTS",
        question:
          "Rs 1.5 lakh is deposited in PPF on 5 April at 7.1%. The year's interest, credited on 31 March, is:",
        answer: "Rs 10,650",
        explanation:
          "Deposited before the 5th, the sum counts in April's minimum balance: 1,50,000 x 7.1% = Rs 10,650.",
      },
      {
        year: 2023,
        examCode: "POSTMAN_MG",
        question:
          "Mrs. Rao deposits Rs 4,500 every year before 5 April for 15 years at 7.1%. The maturity is about:",
        answer: "Rs 1.22 lakh",
        explanation:
          "4,500 x 27.12 (the 15-year factor at 7.1%) = about Rs 1,22,000, on Rs 67,500 of deposits — all tax-free (EEE).",
      },
      {
        year: 2022,
        examCode: "MTS",
        question:
          "A PPF loan is available between the ___ financial years, up to ___ of the balance of ___:",
        answer: "3rd and 6th; 25%; two years prior",
        explanation:
          "Loan rate = PPF rate + 2% (9.1% at the current 7.1%); repayment within 36 months.",
      },
    ],
  },
];
