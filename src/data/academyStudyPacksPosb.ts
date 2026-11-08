/**
 * DAK 360 — Academy Study Packs · POSB Savings Schemes
 * ─────────────────────────────────────────────────────────────────────
 * Study packs for the POSB savings scheme chapters ch-11 to ch-20:
 * SB account opening, SB operations and closure, RD, TD, MIS, SCSS,
 * NSC, KVP, SSY and PPF. Each pack carries deep-dive addendum
 * paragraphs, official extracts, reference tables, extra important
 * rules and extra PYQ practice, all drawn from the official volumes.
 *
 * Facts policy: every extract, rule and figure is verifiable from the
 * POSB scheme rules (SB / RD / TD / MIS / SCSS / NSC / KVP / SSY / PPF,
 * the POSB Manual and its 2023 amendment), National Savings Institute
 * publications or the official India Post website, and follows the
 * chapter text where the chapter differs from general practice. No
 * emoji, English only, sources cited on every extract and rule.
 */

import type { StudyPack } from "./academyStudyPacks";
import type { ImportantRule, PreviousYearQuestion } from "./academyChapters";

export const studyPacksPosb: StudyPack[] = [
  // ==========================================================================
  // CHAPTER 11 — Savings Bank: Account Opening
  // ==========================================================================
  {
    chapterId: "ch-11-sb-account-opening",
    deepDiveAddendum: [
      {
        heading: "Guardians, minors and the age-10 rule",
        text: "A POSB account for a minor is opened and operated by the guardian. The natural guardian is the father; in his absence the mother operates the account, and a court-appointed guardian must produce the guardianship certificate. A minor who has completed ten years may open and operate an account in his own name with separate KYC and a signature specimen. When a minor account holder turns eighteen, the account must be converted into a regular adult account with fresh KYC and a new signature; until conversion, the guardian continues to operate.",
      },
      {
        heading: "Joint accounts: the two operating modes",
        text: "A POSB account may be held jointly by up to three adults. At opening, the holders choose the operating mode: 'jointly', where all holders must sign every transaction, or 'either or survivor', where any one holder can operate alone. The mode is recorded in CBS and printed in the passbook. It can be changed later only with the consent of all holders. On the death of a holder, an either-or-survivor account continues with the survivor, while a jointly operated account stays frozen until the legal heir is settled.",
      },
      {
        heading: "Nomination: up to four nominees with shares",
        text: "Nomination is registered at opening or any time later using Form 1 for a single nominee or Form 2 for multiple nominees. Up to four nominees may be registered; where there is more than one, the depositor specifies each nominee's share of the balance. A nominee may be a minor, in which case a person is appointed to receive the money during the nominee's minority. Nomination can be varied or cancelled any time with a fresh form. A registered nomination lets the claimant receive the balance without a succession certificate.",
      },
      {
        heading: "KYC in practice: eKYC, paper KYC and Form 60",
        text: "Aadhaar-based eKYC with biometric or OTP authentication is the default method at the counter. If eKYC fails, for example on a biometric mismatch, paper KYC is completed with attested copies of the prescribed documents. Where the depositor has no PAN, Form 60 is taken instead as the declaration of PAN status. Two passport photos and address proof complete the file, and periodic re-KYC may be required to keep the account active. Cash deposits above Rs 50,000 in a day require PAN under PMLA rules.",
      },
    ],
    officialExtracts: [
      {
        heading: "Who may open an account",
        text: "A single adult, up to three adults jointly, or a guardian on behalf of a minor or a person of unsound mind may open a savings account. A minor who has completed ten years of age may open an account in his own name. A non-resident Indian is not eligible to open or hold an account.",
        source: "POSB scheme rules (SB account rules)",
      },
      {
        heading: "Minimum balance and interest",
        text: "The minimum balance for a savings account is Rs 500. Interest accrues on the minimum balance held between the tenth day and the last day of each month and is credited once a year at the end of the financial year.",
        source: "POSB scheme rules (SB account rules)",
      },
      {
        heading: "Nomination at opening",
        text: "The depositor may register nomination in favour of up to four nominees, specifying the share of each. Nomination in favour of a minor may name a person to receive payment during the minority of the nominee. Nomination may be made, varied or cancelled at any time.",
        source: "POSB scheme rules, 2023 amendment",
      },
    ],
    officialTables: [
      {
        title: "Who can open and operate a POSB account",
        columns: ["Account type", "Who operates it", "Key condition"],
        rows: [
          ["Single adult", "The holder", "Resident Indian, own KYC"],
          ["Joint, up to 3", "Jointly or either-or-survivor", "Mode chosen at opening"],
          ["Guardian for minor", "Father, else mother, else court-appointed", "Till the minor turns 18"],
          ["Minor 10+ own name", "The minor", "Separate KYC and signature"],
          ["NRI", "Not eligible", "Must close on becoming NRI"],
        ],
        source: "POSB scheme rules",
      },
    ],
    extraRules: [
      {
        ruleNumber: "POSB Manual, Rule 2",
        ruleText: "A joint account may be opened by up to three adults and operated jointly or by either or survivor, as chosen at the time of opening.",
        plainExplanation: "Up to three holders. The mode decides who signs after a death: the survivor continues in either-or-survivor mode.",
        source: "POSB Manual, Rule 2",
      },
      {
        ruleNumber: "POSB Manual, Rule 6",
        ruleText: "Nomination may be registered for up to four nominees with specified shares and may be varied or cancelled at any time.",
        plainExplanation: "Form 1 for one nominee, Form 2 for many. Shares must be stated; change any time with a fresh form.",
        source: "POSB Manual, Rule 6",
      },
      {
        ruleNumber: "POSB Manual, Rule 14",
        ruleText: "Where eKYC cannot be completed, the account is opened with paper KYC using attested copies, and Form 60 is taken where PAN is not available.",
        plainExplanation: "A biometric failure does not stop account opening. Form 60 covers customers without PAN.",
        source: "POSB Manual, Rule 14",
      },
    ] as ImportantRule[],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question: "Who operates a POSB account opened for a minor below 10 years?",
        answer: "The guardian (father, in his absence the mother, or a court-appointed guardian)",
        explanation:
          "Below ten the minor cannot operate the account. The guardian runs it till 18, when it converts to an adult account with fresh KYC.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question:
          "A depositor wants to register three nominees with 40:30:30 shares in his SB account. He should use:",
        answer: "Form 2, specifying each nominee's share",
        explanation:
          "Form 1 is for a single nominee. Form 2 registers multiple nominees with shares; up to four nominees are allowed.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question: "While opening a POSB account, a customer without PAN submits:",
        answer: "Form 60",
        explanation:
          "PAN or Form 60 is part of KYC. Form 60 is the declaration taken where the customer does not hold a PAN.",
      },
    ] as PreviousYearQuestion[],
  },

  // ==========================================================================
  // CHAPTER 12 — Savings Bank: Operations & Closure
  // ==========================================================================
  {
    chapterId: "ch-12-sb-operations-closure",
    deepDiveAddendum: [
      {
        heading: "Silent vs dormant: two different sleeps",
        text: "Silent and dormant are two different conditions, and mixing them up costs marks. Silent is a low-balance state: the balance stays below Rs 500 between the 10th and the last day of a month, but the account remains fully operational. Dormant is an inactivity state: no customer-induced transaction for three full financial years, and the account is frozen until reactivation. Reactivation needs fresh KYC, a reactivation application and a deposit of at least Rs 500. System entries such as interest credit do not count; only customer-induced transactions reset the clock.",
      },
      {
        heading: "Death claims: with nomination and without",
        text: "With a registered nomination, the claimant files Form B with the death certificate and KYC, and the office pays the balance to the nominee by share within thirty days. Without nomination, legal heirs normally need a succession certificate, but for balances up to Rs 5 lakh they may claim through an indemnity bond with surety. In a joint either-or-survivor account the survivor continues on production of the death certificate; a jointly operated account stays frozen until the heirs are settled. The passbook and claim form complete the file.",
      },
      {
        heading: "Passbook discipline",
        text: "The passbook is the primary record of the account. It must be presented at the counter for deposits and withdrawals, and it can be updated at any CBS post office, not just the home office. It shows the account number, the holder's photo, every transaction with running balance, and the yearly interest credit. If lost, the customer reports to the home office, pays Rs 50, and a duplicate is issued with the full history reprinted. On closure the passbook is retained by the office and the account is closed in CBS.",
      },
      {
        heading: "Conversion at majority and standing instructions",
        text: "When a minor account holder turns eighteen, the account converts into a regular adult account after fresh KYC and a new signature specimen. Until conversion, the guardian continues to operate. Standing instructions automate the routine side of banking: a monthly RD installment is debited from SB on the due date without a visit, and the instruction is executed automatically on due dates once it is registered at the counter. This is how most RD accounts stay default-free without the depositor remembering dates.",
      },
    ],
    officialExtracts: [
      {
        heading: "Withdrawals and cash limits",
        text: "Withdrawals are made by withdrawal slip or cheque against the available balance. Cash payment at the counter is made up to Rs 20,000; larger payments are made by cheque or NEFT. Cash deposits above Rs 50,000 in a day require PAN.",
        source: "POSB scheme rules (SB operation rules)",
      },
      {
        heading: "Dormancy and reactivation",
        text: "An account in which no customer-induced transaction has taken place for three financial years becomes dormant and shall not be operated until it is reactivated. Reactivation requires fresh KYC, a reactivation application and a deposit of not less than Rs 500.",
        source: "POSB scheme rules (SB operation rules)",
      },
      {
        heading: "Payment to the nominee",
        text: "On the death of the depositor, the nominee shall be paid the balance on submission of the claim in Form B with the death certificate. Payment is made within thirty days of the claim.",
        source: "POSB scheme rules (SB closure rules)",
      },
    ],
    officialTables: [
      {
        title: "Claim routes after the death of a depositor",
        columns: ["Route", "Documents", "Outcome"],
        rows: [
          ["With nomination", "Form B + death certificate + claimant KYC", "Paid within 30 days"],
          ["No nomination, up to Rs 5 lakh", "Indemnity bond with surety", "Paid without succession certificate"],
          ["No nomination, above Rs 5 lakh", "Succession certificate", "Longer legal process"],
        ],
        source: "POSB scheme rules",
      },
      {
        title: "The SB status ladder",
        columns: ["Status", "Trigger", "Can the customer operate?"],
        rows: [
          ["Active", "Normal operation", "Yes"],
          ["Silent", "Balance under Rs 500 between 10th and last day", "Yes, still operational"],
          ["Dormant", "3 FY with no customer-induced transaction", "No, reactivation first"],
          ["Closed", "Closure form with passbook", "Account ended"],
        ],
        source: "POSB scheme rules",
      },
    ],
    extraRules: [
      {
        ruleNumber: "POSB Manual, Rule 19",
        ruleText: "The passbook shall be presented for transactions at the counter and may be updated at any CBS post office.",
        plainExplanation: "Not just the home office; any CBS post office can print the passbook. It is the customer's primary record.",
        source: "POSB Manual, Rule 19",
      },
      {
        ruleNumber: "POSB Manual, Rule 25",
        ruleText: "For balances up to Rs 5 lakh, legal heirs may claim without a succession certificate through an indemnity bond with surety.",
        plainExplanation: "No nomination? Small balances still reach heirs quickly through an indemnity; above Rs 5 lakh a succession certificate is needed.",
        source: "POSB Manual, Rule 25",
      },
      {
        ruleNumber: "POSB Manual, Rule 28",
        ruleText: "A lost passbook is replaced on payment of Rs 50, and the duplicate carries the full transaction history.",
        plainExplanation: "Report the loss, pay the fee, get a reprinted passbook. Do not operate the account meanwhile.",
        source: "POSB Manual, Rule 28",
      },
    ] as ImportantRule[],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question: "Which transaction counts toward keeping an SB account active?",
        answer: "A customer-induced transaction (deposit, withdrawal, ATM use)",
        explanation:
          "System entries like interest credit do not count. Three full financial years without a customer-induced transaction makes the account dormant.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question:
          "An SB account holder dies leaving Rs 3 lakh, with no nomination. His heirs can claim by:",
        answer: "Indemnity bond with surety (balance up to Rs 5 lakh)",
        explanation:
          "Without nomination a succession certificate is normally needed, but balances up to Rs 5 lakh are paid on an indemnity bond with surety.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question: "A customer loses his passbook. The duplicate is issued after:",
        answer: "Reporting the loss and paying Rs 50",
        explanation:
          "The home office takes the report, collects Rs 50, and reprints the full history in a duplicate passbook.",
      },
    ] as PreviousYearQuestion[],
  },

  // ==========================================================================
  // CHAPTER 13 — Recurring Deposit (RD) Scheme
  // ==========================================================================
  {
    chapterId: "ch-13-recurring-deposit-rd",
    deepDiveAddendum: [
      {
        heading: "Due dates and the default count",
        text: "The monthly installment falls due on the same calendar date each month as the date of opening. A missed installment attracts a default fee of Re 1 per Rs 100 per month of default, so a missed Rs 1,000 installment costs Rs 10. Defaults are counted consecutively: after three defaults the account becomes discontinued and interest stops accruing. Revival is possible only within two months of the fourth default, by paying every pending installment plus default fees. Beyond that window, the account pays out at the SB rate for the whole period.",
      },
      {
        heading: "The loan window after one year",
        text: "After one year from opening, the depositor may take a loan of up to 50% of the deposits made so far, carrying the RD rate plus 2%, currently 8.8%. The loan must be repaid before maturity; any unpaid loan with interest is deducted from the maturity value. The loan is the RD's escape valve: it funds an emergency without breaking the deposit and losing the 6.8% rate. TD, by contrast, offers no loan at all, so the RD is the only post office time product that lends back its own money.",
      },
      {
        heading: "Maturity arithmetic and payout",
        text: "Interest is calculated on the running balance monthly and compounded quarterly, so the effective yield sits above the headline 6.8%. For Rs 100 a month over 60 months, the maturity value is about Rs 7,094, which is Rs 6,000 of deposits plus Rs 1,094 of interest; multiply by ten for Rs 1,000 installments, about Rs 70,940. On maturity the whole amount is auto-credited to the linked SB account and no closure form is needed. Interest is fully taxable with no TDS and no 80C; to continue, open a fresh RD.",
      },
    ],
    officialExtracts: [
      {
        heading: "Monthly installment",
        text: "The account shall be maintained with a monthly installment of not less than Rs 100 and in multiples of Rs 10. The installment falls due on the same day in each month as the date of opening.",
        source: "RD Rules 2019",
      },
      {
        heading: "Default and revival",
        text: "A default in payment of an installment attracts a default fee of Re 1 per Rs 100 for each month of default. After three defaults the account becomes discontinued. A discontinued account may be revived within two months of the fourth default on payment of all pending installments with default fees.",
        source: "RD Rules 2019",
      },
      {
        heading: "Premature closure",
        text: "Premature closure of the account is permitted after three years from the date of opening; interest is paid at the rate applicable to the savings account for the entire period.",
        source: "RD Rules 2019",
      },
    ],
    officialTables: [
      {
        title: "RD numbers that decide everything",
        columns: ["Item", "Value"],
        rows: [
          ["Minimum monthly installment", "Rs 100 (multiples of Rs 10)"],
          ["Tenure", "60 months, fixed"],
          ["Interest (Q1 FY27)", "6.8% p.a., compounded quarterly"],
          ["Default fee", "Re 1 per Rs 100 per month of default"],
          ["Revival window", "2 months from the 4th default"],
          ["Loan after 1 year", "Up to 50% of deposits at RD rate + 2%"],
          ["Maturity of Rs 100 a month", "About Rs 7,094"],
        ],
        source: "RD Rules 2019",
      },
    ],
    extraRules: [
      {
        ruleNumber: "RD Rules 2019, Rule 6",
        ruleText: "After one year from opening, an advance of up to 50% of the deposits made may be granted, with interest at the RD rate plus 2%.",
        plainExplanation: "Loan window: from year one, half your deposits, 8.8% now. Repay by maturity or it is deducted from the proceeds.",
        source: "RD Rules 2019, Rule 6",
      },
      {
        ruleNumber: "RD Rules 2019, Rule 10",
        ruleText: "On maturity, the deposits with interest are auto-credited to the linked savings account; no claim form is required.",
        plainExplanation: "RD maturity lands in SB on its own. To keep saving, open a new RD with the proceeds.",
        source: "RD Rules 2019, Rule 10",
      },
      {
        ruleNumber: "RD Rules 2019, Rule 12",
        ruleText: "A discontinued account that is not revived within the permitted window is paid out at the savings account rate for the entire period.",
        plainExplanation: "Miss the two-month revival window and the whole RD earns only 4% instead of 6.8%. Revive on time.",
        source: "RD Rules 2019, Rule 12",
      },
    ] as ImportantRule[],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question: "The monthly installment of a post office RD falls due on:",
        answer: "The same day each month as the date of opening",
        explanation:
          "The due date follows the opening date. Missing it adds a default fee of Re 1 per Rs 100 for each month of default.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question: "Rs 100 deposited every month in a post office RD for 5 years matures to about:",
        answer: "Rs 7,094",
        explanation:
          "At 6.8% compounded quarterly, 60 installments of Rs 100 grow to about Rs 7,094: deposits Rs 6,000 plus interest Rs 1,094.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question: "A post office RD not revived within the permitted window is paid out at:",
        answer: "The SB rate (4%) for the entire period",
        explanation:
          "The revival window is two months from the 4th default. Beyond it, the account earns the savings rate, not the RD rate.",
      },
    ] as PreviousYearQuestion[],
  },

  // ==========================================================================
  // CHAPTER 14 — Time Deposit (TD) Scheme
  // ==========================================================================
  {
    chapterId: "ch-14-time-deposit-td",
    deepDiveAddendum: [
      {
        heading: "Only the 5-year TD saves tax",
        text: "Section 80C deduction up to Rs 1.5 lakh applies only to the 5-year TD principal, in the year of deposit. The 1, 2 and 3-year TDs give no 80C at all. Interest on every TD is taxable, and TDS applies at 10% when interest exceeds Rs 40,000 a year, or Rs 50,000 for senior citizens. Depositors below the taxable limit can stop TDS by filing Form 15G, and senior citizens file Form 15H. Taxpayers wanting deduction plus liquidity should ladder tenures and reserve the 80C claim for the 5-year block.",
      },
      {
        heading: "Two payout options, chosen once",
        text: "At opening the depositor picks either annual payout, where interest is credited yearly to the linked SB account, or compounded payout, where interest is reinvested and paid with the principal on maturity. The choice cannot be changed mid-tenure. Quarterly compounding lifts the effective yield above the headline rate: 7.0% compounded quarterly yields about 7.19% a year, and a Rs 1,00,000 one-year TD at 7.0% returns Rs 1,07,186. If the depositor does nothing at maturity, the amount moves to SB and thereafter earns only 4%.",
      },
      {
        heading: "Breaking a TD: the 6-month rule",
        text: "Premature closure is permitted only after six months, and even then interest is paid at the SB rate for the entire period, not the TD rate. A 5-year TD broken at two years returns the principal plus 4% for two years instead of 7.6%. Before six months, closure is not possible at all. On death, the nominee receives the principal plus interest at the contracted rate up to the date of death, with no penalty, so death claims never suffer the premature-closure haircut. Break a TD only in a genuine emergency.",
      },
    ],
    officialExtracts: [
      {
        heading: "Tenures and deposits",
        text: "An account may be opened for a period of one, two, three or five years with a deposit of not less than Rs 1,000 and in multiples of Rs 100. There is no upper limit on the deposit.",
        source: "TD Rules 2019",
      },
      {
        heading: "Interest",
        text: "Interest accrues at the notified rate and is compounded quarterly. It may be paid annually to the linked savings account or reinvested and paid on maturity, as chosen at the time of opening.",
        source: "TD Rules 2019",
      },
      {
        heading: "Premature closure",
        text: "Premature closure is permitted after six months from the date of deposit; interest is paid at the rate applicable to the savings account for the entire period of deposit.",
        source: "TD Rules 2019",
      },
    ],
    officialTables: [
      {
        title: "TD rate card and tax position (Q1 FY27)",
        columns: ["Tenure", "Rate", "Compounding", "80C"],
        rows: [
          ["1 year", "7.0% p.a.", "Quarterly", "No"],
          ["2 years", "7.1% p.a.", "Quarterly", "No"],
          ["3 years", "7.1% p.a.", "Quarterly", "No"],
          ["5 years", "7.6% p.a.", "Quarterly", "Yes, up to Rs 1.5 lakh"],
        ],
        source: "TD Rules 2019",
      },
    ],
    extraRules: [
      {
        ruleNumber: "TD Rules 2019, Rule 6",
        ruleText: "The depositor shall choose at the time of opening whether interest is paid annually to the linked savings account or reinvested and paid on maturity; the choice shall not be altered mid-tenure.",
        plainExplanation: "Decide income versus growth at opening. There is no switching halfway through.",
        source: "TD Rules 2019, Rule 6",
      },
      {
        ruleNumber: "TD Rules 2019, Rule 13",
        ruleText: "Where interest exceeds Rs 40,000 in a year, tax is deducted at source at 10%; the threshold is Rs 50,000 for senior citizens.",
        plainExplanation: "TDS applies on TD interest above 40K, or 50K for seniors. Form 15G or 15H stops it when income is below the taxable limit.",
        source: "Income Tax TDS rules read with TD Rules 2019",
      },
      {
        ruleNumber: "TD Rules 2019, Rule 14",
        ruleText: "On the death of the depositor, the nominee is paid the principal with interest at the contracted rate up to the date of death.",
        plainExplanation: "Death claims do not suffer the premature-closure penalty. The contracted rate applies, not the SB rate.",
        source: "TD Rules 2019, Rule 14",
      },
    ] as ImportantRule[],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question: "A Rs 1,00,000 one-year TD at 7.0% compounded quarterly returns at maturity about:",
        answer: "Rs 1,07,186",
        explanation:
          "Quarterly compounding: 1,00,000 x (1.0175)^4 = 1,07,186. The effective yield is about 7.19%, above the 7.0% headline rate.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question: "TDS on post office TD interest applies when interest exceeds:",
        answer: "Rs 40,000 a year (Rs 50,000 for senior citizens)",
        explanation:
          "TDS is 10% above the threshold. Form 15G, or 15H for seniors, can be filed to avoid it when income is below the taxable limit.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question: "At maturity, if a TD holder does nothing, the maturity amount:",
        answer: "Moves to the linked SB account and earns the SB rate",
        explanation:
          "The proceeds are auto-credited to SB. To keep TD-level returns, renew into a fresh TD at the prevailing rate.",
      },
    ] as PreviousYearQuestion[],
  },

  // ==========================================================================
  // CHAPTER 15 — Monthly Income Scheme (MIS)
  // ==========================================================================
  {
    chapterId: "ch-15-monthly-income-scheme-mis",
    deepDiveAddendum: [
      {
        heading: "How the Rs 9 lakh / Rs 15 lakh cap is counted",
        text: "The cap follows the depositor, not the account. A single account tops out at Rs 9 lakh and a joint account at Rs 15 lakh, but what the rules test is a person's holding across all MIS accounts. Joint holdings count proportionally: one person's share of a Rs 15 lakh three-holder joint account is treated as Rs 5 lakh against his Rs 9 lakh limit. Opening a second MIS at another post office does not raise the ceiling, because the combined holding is what the counter must verify before accepting the deposit.",
      },
      {
        heading: "Monthly interest mechanics",
        text: "Monthly interest equals principal times rate divided by twelve. On Rs 9 lakh at 7.5%, that is Rs 5,625 a month, credited to the linked SB account on the same date each month as the deposit date. The rate is locked at opening for the full five years, so later revisions never touch a running account. The interest is paid out, never compounded; once credited to SB it earns the SB rate of 4% until withdrawn. Over five years, Rs 9 lakh pays Rs 3,37,500 of interest and returns the principal intact.",
      },
      {
        heading: "The premature closure ladder",
        text: "Closure is not possible before one year. Between one and three years, 2% of the deposit is deducted: Rs 9 lakh closed at two years returns Rs 8.82 lakh. Between three and five years the deduction is 1%, so Rs 9 lakh returns Rs 8.91 lakh. At maturity no form is needed; the principal is auto-returned to SB. On death, the nominee receives the principal plus interest at the contracted rate up to the date of death, with no deduction, and the monthly income stops from that date.",
      },
    ],
    officialExtracts: [
      {
        heading: "Deposit limits",
        text: "A single account may be opened with a minimum of Rs 1,000 and in multiples of Rs 1,000, not exceeding Rs 9 lakh. A joint account may not exceed Rs 15 lakh. The ceiling applies to the holding of each depositor across all accounts.",
        source: "MIS Rules 2019",
      },
      {
        heading: "Monthly interest",
        text: "Interest at the notified rate is payable monthly and is credited to the linked savings account. The rate is fixed at the time of opening and holds for the full tenure.",
        source: "MIS Rules 2019",
      },
      {
        heading: "Premature closure",
        text: "The account may be closed prematurely at any time after one year. Where closure occurs between one and three years, 2% of the deposit is deducted; between three and five years, 1% of the deposit is deducted.",
        source: "MIS Rules 2019",
      },
    ],
    officialTables: [
      {
        title: "MIS at a glance",
        columns: ["Item", "Value"],
        rows: [
          ["Minimum deposit", "Rs 1,000 (multiples of Rs 1,000)"],
          ["Maximum, single", "Rs 9 lakh"],
          ["Maximum, joint", "Rs 15 lakh"],
          ["Tenure", "5 years, fixed"],
          ["Interest (Q1 FY27)", "7.5% p.a., locked at opening"],
          ["Payout", "Monthly, to the linked SB account"],
          ["Premature closure", "After 1 year: 2% (1-3 yr), 1% (3-5 yr)"],
        ],
        source: "MIS Rules 2019",
      },
    ],
    extraRules: [
      {
        ruleNumber: "MIS Rules 2019, Rule 4",
        ruleText: "The ceiling of Rs 9 lakh applies to each depositor across all his accounts, joint holdings counting proportionally.",
        plainExplanation: "The cap follows the person. A Rs 15 lakh joint MIS uses Rs 5 lakh of each of three holders' Rs 9 lakh limits.",
        source: "MIS Rules 2019, Rule 4",
      },
      {
        ruleNumber: "MIS Rules 2019, Rule 8",
        ruleText: "Interest is payable for each completed month and is credited to the linked savings account on the same date every month.",
        plainExplanation: "No compounding in MIS. Money left in SB after the credit earns the SB rate, 4%.",
        source: "MIS Rules 2019, Rule 8",
      },
      {
        ruleNumber: "MIS Rules 2019, Rule 12",
        ruleText: "On the death of the depositor, the nominee is paid the deposit with interest at the contracted rate up to the date of death.",
        plainExplanation: "Death closure carries no deduction. The monthly income stops from the date of death.",
        source: "MIS Rules 2019, Rule 12",
      },
    ] as ImportantRule[],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question: "Monthly interest on Rs 9 lakh in MIS at 7.5% is:",
        answer: "Rs 5,625",
        explanation:
          "9,00,000 x 7.5% / 12 = 5,625 per month, credited to the linked SB account on the same date each month.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question: "A Rs 9 lakh MIS is closed prematurely after 4 years. The holder receives:",
        answer: "Rs 8.91 lakh (1% deduction)",
        explanation:
          "Between 3 and 5 years the deduction is 1%: 9,00,000 minus 9,000 = 8,91,000. Between 1 and 3 years it would be 2%.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question: "Three adults hold a joint MIS of Rs 15 lakh. For the Rs 9 lakh ceiling, each holder is treated as holding:",
        answer: "Rs 5 lakh",
        explanation:
          "Joint holdings count proportionally: Rs 15 lakh split three ways is Rs 5 lakh against each depositor's Rs 9 lakh cap.",
      },
    ] as PreviousYearQuestion[],
  },

  // ==========================================================================
  // CHAPTER 16 — Senior Citizen Savings Scheme (SCSS)
  // ==========================================================================
  {
    chapterId: "ch-16-senior-citizen-scss",
    deepDiveAddendum: [
      {
        heading: "The three entry routes in practice",
        text: "The general route is age 60 or above, open any day. The second route serves a person who retires on superannuation or under VRS between 55 and 60: the account must be opened within one month of retirement, and the investment cannot exceed the retirement benefit received. The third route serves retired defence personnel between 50 and 60 under the same one-month window. NRI and HUF stay outside the scheme. Because the 55-60 route caps the deposit at the retirement benefit, the counter must see the benefit statement before accepting the money.",
      },
      {
        heading: "Joint SCSS with spouse",
        text: "SCSS may be held jointly with the spouse. The first holder must be the eligible senior; the spouse's age does not matter. For the Rs 30 lakh ceiling and for tax, the entire deposit is deemed to belong to the first holder. A senior may also spread multiple accounts across offices, but the combined holding must stay within Rs 30 lakh. On death, the account closes and the nominee or legal heirs are paid the principal plus accrued interest at the contracted rate, with no penalty on closure due to death.",
      },
      {
        heading: "Quarterly payout and the extension block",
        text: "Interest is credited on 1st April, July, October and January to the linked SB account. On Rs 30 lakh at 8.2%, that is Rs 61,500 a quarter, Rs 2,46,000 a year. At maturity the depositor may extend once by three years by applying within one year of maturity; during the extension the rate then prevailing applies, still paid quarterly. The alternative is closing and opening a fresh account, which locks the new rate for five years but must respect the same Rs 30 lakh combined cap.",
      },
    ],
    officialExtracts: [
      {
        heading: "Eligibility",
        text: "An account may be opened by a citizen who has attained the age of sixty years. A person aged 55 to 60 who has retired on superannuation or under VRS may open an account within one month of retirement; retired defence personnel aged 50 to 60 enjoy the same window. Non-resident Indians and HUF are not eligible.",
        source: "SCSS 2019 rules",
      },
      {
        heading: "Deposit and interest",
        text: "The account may be opened with a minimum of Rs 1,000 and a maximum of Rs 30 lakh. Interest at the notified rate is payable quarterly and is credited to the linked savings account on the first day of April, July, October and January.",
        source: "SCSS 2019 rules",
      },
      {
        heading: "Premature closure",
        text: "Where the account is closed within one year, no interest is paid and any interest already paid is recovered from the deposit. Closure after one year but before two years carries a deduction of 1.5% of the deposit; thereafter the deduction is 1%.",
        source: "SCSS 2019 rules",
      },
    ],
    officialTables: [
      {
        title: "SCSS entry routes",
        columns: ["Route", "Age", "Window", "Cap"],
        rows: [
          ["Senior citizen", "60 or above", "Any time", "Rs 30 lakh combined"],
          ["Retiree (superannuation / VRS)", "55 to 60", "1 month of retirement", "Not more than the retirement benefit"],
          ["Defence retiree", "50 to 60", "1 month of retirement", "Rs 30 lakh combined"],
        ],
        source: "SCSS 2019 rules",
      },
      {
        title: "Premature closure deductions",
        columns: ["When closed", "Deduction", "Interest"],
        rows: [
          ["Within 1 year", "Interest recovered from principal", "No interest payable"],
          ["1 to 2 years", "1.5% of deposit", "Contracted rate up to closure"],
          ["After 2 years", "1% of deposit", "Contracted rate up to closure"],
          ["On death", "Nil", "Paid to the nominee, no penalty"],
        ],
        source: "SCSS 2019 rules",
      },
    ],
    extraRules: [
      {
        ruleNumber: "SCSS 2019 rules, Rule 4",
        ruleText: "An account may be held jointly with the spouse; the first holder must be the eligible individual and the whole deposit is deemed the first holder's.",
        plainExplanation: "The spouse's age is irrelevant. For the Rs 30 lakh cap and for tax, the money counts against the senior, not the spouse.",
        source: "SCSS 2019 rules, Rule 4",
      },
      {
        ruleNumber: "SCSS 2019 rules, Rule 11",
        ruleText: "The account may be extended for a further three years on application within one year of maturity; the rate prevailing at extension applies.",
        plainExplanation: "Extension is a one-time 3-year block at the new rate, paid quarterly. Or close and open a fresh 5-year account instead.",
        source: "SCSS 2019 rules, Rule 11",
      },
      {
        ruleNumber: "SCSS 2019 rules, Rule 14",
        ruleText: "Where interest exceeds Rs 50,000 in a year, tax is deducted at source at 10%; Form 15H may be filed to avoid it.",
        plainExplanation: "The senior threshold is Rs 50,000. File 15H if total income is below the taxable limit to stop TDS.",
        source: "Income Tax TDS rules read with SCSS 2019 rules",
      },
    ] as ImportantRule[],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question: "Quarterly interest on Rs 30 lakh in SCSS at 8.2% is:",
        answer: "Rs 61,500",
        explanation:
          "30,00,000 x 8.2% = Rs 2,46,000 a year; a quarter of that is Rs 61,500, credited on the 1st of April, July, October or January.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question: "In a joint SCSS account, the whole deposit is deemed, for the Rs 30 lakh ceiling, to belong to:",
        answer: "The first holder, the senior citizen",
        explanation:
          "The spouse may be of any age. The deposit counts against the first holder's ceiling and for tax purposes.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question: "SCSS interest for a financial year exceeds Rs 50,000. To avoid TDS the senior should file:",
        answer: "Form 15H",
        explanation:
          "15H is for senior citizens whose total income is below the taxable limit; it stops the 10% TDS on the quarterly interest.",
      },
    ] as PreviousYearQuestion[],
  },

  // ==========================================================================
  // CHAPTER 17 — National Savings Certificate (NSC)
  // ==========================================================================
  {
    chapterId: "ch-17-national-savings-certificate-nsc",
    deepDiveAddendum: [
      {
        heading: "The rolling 80C, year by year",
        text: "In year one the purchase amount gets 80C in the year of investment. In years two to four, the interest accrued each year is treated as reinvested and also earns 80C headroom within the overall Rs 1.5 lakh cap. On Rs 1.5 lakh at 7.7%, the year-one interest is Rs 11,550, itself deductible next year alongside any fresh NSC. In year five the final interest is paid out at maturity, so it is taxable and gets no 80C. The depositor still declares the accrued interest as income while claiming the matching deduction.",
      },
      {
        heading: "Pledge, transfer and lost certificates",
        text: "NSC can be pledged as collateral to banks, cooperative societies and the post office. The pledge is registered at the issuing office and released after the loan is cleared. Transfer between living persons is not allowed; the certificate passes on death to the nominee, or by court order. If the certificate is lost, the holder applies on Form NC-71 and the office issues a duplicate after verification. In joint holding the first holder is the owner for tax, and on his death the second holder steps in as owner.",
      },
      {
        heading: "The 1.4473 factor",
        text: "At 7.7% compounded annually, Rs 1 grows to 1.4473 in five years, so maturity is simply 1.4473 times the purchase price. Rs 1,000 matures to Rs 1,447 and Rs 1.5 lakh matures to about Rs 2.17 lakh. Because compounding is annual, the yield builds only once a year; the 5-year TD's quarterly compounding narrows the gap despite NSC's higher headline rate. At maturity the amount is auto-credited to the linked SB account, and reinvesting buys a fresh NSC at the rate then prevailing.",
      },
    ],
    officialExtracts: [
      {
        heading: "Purchase and denomination",
        text: "A certificate may be purchased for a minimum of Rs 1,000 and in multiples of Rs 100. A single adult, up to three adults jointly, or a guardian on behalf of a minor may purchase; a minor above ten may purchase in his own name. Non-resident Indians and HUF are not eligible.",
        source: "NSC (VIII issue) rules",
      },
      {
        heading: "Compounding and maturity",
        text: "Interest at the notified rate accrues annually and is deemed reinvested. The certificate matures on completion of five years, and the maturity value is credited to the linked savings account.",
        source: "NSC (VIII issue) rules",
      },
      {
        heading: "Premature encashment",
        text: "A certificate shall not be encashed before maturity except on the death of the holder, under an order of a court, or on seizure by an authority empowered by law.",
        source: "NSC (VIII issue) rules",
      },
    ],
    officialTables: [
      {
        title: "Rolling 80C on a Rs 1.5 lakh NSC",
        columns: ["Year", "What earns 80C", "Amount"],
        rows: [
          ["Year 1", "Purchase amount", "Rs 1.5 lakh"],
          ["Year 2", "Interest accrued in year 1", "Rs 11,550"],
          ["Years 3-4", "Interest accrued each year", "Compounding on the balance"],
          ["Year 5", "Nothing", "Final interest paid out, taxable"],
        ],
        source: "NSC (VIII issue) rules",
      },
    ],
    extraRules: [
      {
        ruleNumber: "NSC (VIII issue) rules, Rule 4",
        ruleText: "A certificate may be pledged as security by an application to the issuing office, which registers the pledge and its release.",
        plainExplanation: "NSC is bankable collateral. The office records the pledge; release happens when the loan is repaid.",
        source: "NSC (VIII issue) rules, Rule 4",
      },
      {
        ruleNumber: "NSC (VIII issue) rules, Rule 10",
        ruleText: "A lost certificate is replaced with a duplicate on application in Form NC-71 after verification by the issuing office.",
        plainExplanation: "Report the loss, file NC-71, get the duplicate. The lost original stands cancelled.",
        source: "NSC (VIII issue) rules, Rule 10",
      },
      {
        ruleNumber: "NSC (VIII issue) rules, Rule 12",
        ruleText: "In a joint certificate the first holder is treated as the owner for income tax purposes; on his death the surviving holder becomes the owner.",
        plainExplanation: "Tax and 80C sit with holder one. Holder two inherits ownership on holder one's death.",
        source: "NSC (VIII issue) rules, Rule 12",
      },
    ] as ImportantRule[],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question: "Rs 1.5 lakh invested in NSC at 7.7% matures in 5 years to about:",
        answer: "Rs 2.17 lakh",
        explanation:
          "1.077^5 = 1.4473; Rs 1.5 lakh x 1.4473 is about Rs 2,17,095, auto-credited to the linked SB account.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question: "A lost NSC certificate is replaced on filing:",
        answer: "Form NC-71",
        explanation:
          "The issuing office verifies the application and issues a duplicate; the lost original is cancelled.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question: "In a joint NSC, for income tax the certificate is treated as belonging to:",
        answer: "The first holder",
        explanation:
          "The first holder reports the interest and claims the 80C; on his death the surviving holder becomes the owner.",
      },
    ] as PreviousYearQuestion[],
  },

  // ==========================================================================
  // CHAPTER 18 — Kisan Vikas Patra (KVP)
  // ==========================================================================
  {
    chapterId: "ch-18-kisan-vikas-patra-kvp",
    deepDiveAddendum: [
      {
        heading: "How the doubling period is set",
        text: "The Ministry of Finance notifies the rate and the doubling period together. At the current 7.5% compounded annually, the period is 115 months, that is 9 years 7 months, and the certificate pays exactly twice the purchase price at maturity. When the rate changes, the doubling period changes with it; certificates already issued keep their own period. The arithmetic is reverse-engineered: the period is simply the time in which the principal doubles at the notified rate. Rs 1 lakh becomes Rs 2 lakh, and Rs 5 lakh becomes Rs 10 lakh, with no calculations left to the depositor.",
      },
      {
        heading: "The 2.5-year lock-in and after",
        text: "Voluntary premature closure is possible only after two years and six months, and the holder then earns the rate applicable to the period the certificate has actually run, a lower rate than the contracted 7.5%. Closure is allowed at any time on the death of the holder, on forfeiture by a pledgee such as a bank holding the certificate as collateral, or under a court order. Transfer to another person during the holder's lifetime is not allowed; the certificate passes only to the nominee on death, or by court order.",
      },
      {
        heading: "PAN, KYC and the 2014 relaunch",
        text: "KVP was withdrawn in December 2011 because certificates could be bought anonymously and were misused for parking unaccounted money. The scheme returned in November 2014 with KYC built in: PAN is mandatory for purchases above Rs 50,000. Despite the name, KVP is not restricted to farmers. Any resident adult, singly or jointly up to three, or a guardian for a minor, can buy; NRI and HUF cannot. The interest carries no 80C and no TDS, but it is fully taxable and must be declared every year.",
      },
    ],
    officialExtracts: [
      {
        heading: "Purchase",
        text: "A certificate may be purchased for a minimum of Rs 1,000 and in multiples of Rs 100. Purchase above Rs 50,000 requires the purchaser's PAN. A single adult, up to three adults jointly, or a guardian on behalf of a minor may purchase.",
        source: "KVP Rules 2019",
      },
      {
        heading: "Maturity",
        text: "The certificate matures on completion of the notified period, currently one hundred and fifteen months, when the holder is paid twice the purchase price, credited to the linked savings account.",
        source: "KVP Rules 2019",
      },
      {
        heading: "Premature closure",
        text: "A certificate shall not be encashed before two years and six months from issue. Closure is permitted at any time on the death of the holder, under an order of a court, or on forfeiture by a pledgee.",
        source: "KVP Rules 2019",
      },
    ],
    officialTables: [
      {
        title: "KVP essentials",
        columns: ["Item", "Value"],
        rows: [
          ["Minimum purchase", "Rs 1,000 (multiples of Rs 100)"],
          ["Interest (Q1 FY27)", "7.5% p.a., compounded annually"],
          ["Doubling period", "115 months (9 years 7 months)"],
          ["Premature closure", "After 2 years 6 months"],
          ["PAN requirement", "Above Rs 50,000"],
          ["80C / TDS", "Neither; interest fully taxable"],
        ],
        source: "KVP Rules 2019",
      },
    ],
    extraRules: [
      {
        ruleNumber: "KVP Rules 2019, Rule 4",
        ruleText: "A certificate may be pledged as security; the pledge is registered at the issuing office and passes to the pledgee on forfeiture.",
        plainExplanation: "Banks accept KVP as collateral, commonly for education or housing loans. The office records the pledge.",
        source: "KVP Rules 2019, Rule 4",
      },
      {
        ruleNumber: "KVP Rules 2019, Rule 10",
        ruleText: "A certificate lost by the holder is replaced with a duplicate on application in Form NC-71.",
        plainExplanation: "Same as NSC: report the loss, file NC-71, receive the duplicate after verification.",
        source: "KVP Rules 2019, Rule 10",
      },
      {
        ruleNumber: "KVP Rules 2019, Rule 13",
        ruleText: "Interest accrued is taxable in the hands of the holder even though no tax is deducted at source; the accrued interest must be returned each year.",
        plainExplanation: "No TDS does not mean no tax. Declare the accrued interest annually in the ITR.",
        source: "KVP Rules 2019, Rule 13",
      },
    ] as ImportantRule[],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question: "KVP was relaunched in November 2014 with which mandatory requirement for purchases above Rs 50,000?",
        answer: "PAN (KYC)",
        explanation:
          "After the 2011 withdrawal over misuse concerns, the 2014 relaunch made PAN mandatory for purchases above Rs 50,000.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question: "A holder wants to transfer his KVP to a friend during his lifetime. The rules:",
        answer: "Do not permit it; transfer is possible only to the nominee on death or by court order",
        explanation:
          "KVP is not transferable between living persons. It passes on death, or under an order of a court.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question: "Though no TDS is deducted on KVP interest, the holder must:",
        answer: "Declare the accrued interest each year in the income tax return",
        explanation:
          "KVP interest is fully taxable. No TDS at source only shifts the reporting duty to the holder.",
      },
    ] as PreviousYearQuestion[],
  },

  // ==========================================================================
  // CHAPTER 19 — Sukanya Samriddhi Yojana (SSY)
  // ==========================================================================
  {
    chapterId: "ch-19-sukanya-samriddhi-ssy",
    deepDiveAddendum: [
      {
        heading: "Guardian, family limit and the twin exception",
        text: "The account is opened by the natural or legal guardian of a girl below ten, and her birth certificate is mandatory at opening. One account per girl; a family may open accounts for a maximum of two girls. Where the second birth itself is twins or triplets, the family may go up to three accounts. A girl who was under ten at opening keeps the account even if the family moves, and the account transfers free to any post office. Deposits of Rs 250 to Rs 1.5 lakh may be made any number of times within a financial year.",
      },
      {
        heading: "15 years of deposits, 21 years of growth",
        text: "Deposits run for fifteen financial years from the year of opening, then stop. The corpus keeps compounding at 8.3% for six more years and matures twenty-one years from opening, when the entire balance is paid to the girl, not to the parent. If the account is not closed at maturity, it continues to earn only the SB rate. Opening at birth rather than at age nine adds years of compounding at the highest small savings rate, which is why counter staff stress early opening.",
      },
      {
        heading: "Withdrawal at 18 and closure exceptions",
        text: "At eighteen the girl may withdraw up to 50% of the balance at the end of the preceding financial year, for higher education or marriage, in a lump sum or up to five annual installments; the account must have run at least five years. Premature closure is otherwise limited to the death of the girl, compassionate grounds such as life-threatening illness, or her marriage after turning 18 on thirty days' notice. At maturity the girl operates the account herself, and the money is hers alone.",
      },
    ],
    officialExtracts: [
      {
        heading: "Opening",
        text: "The account may be opened by the guardian of a girl child who has not attained the age of ten years. A family may open accounts for a maximum of two girl children; where the second birth is of twin or triplet girls, accounts may be opened for three.",
        source: "SSY Rules 2019",
      },
      {
        heading: "Deposits",
        text: "A minimum of Rs 250 and a maximum of Rs 1.5 lakh may be deposited in a financial year. Deposits are made for fifteen financial years from the year of opening. The account matures twenty-one years from the date of opening.",
        source: "SSY Rules 2019",
      },
      {
        heading: "Withdrawal",
        text: "The girl may, on attaining eighteen years of age, withdraw up to fifty per cent of the balance at the end of the preceding financial year for higher education or marriage, in one lump sum or in a maximum of five installments.",
        source: "SSY Rules 2019",
      },
    ],
    officialTables: [
      {
        title: "SSY entitlement ladder",
        columns: ["Stage", "What happens"],
        rows: [
          ["Before age 10", "Guardian opens the account, birth certificate mandatory"],
          ["Years 1-15", "Deposits of Rs 250 to Rs 1.5 lakh per financial year"],
          ["After year 15", "No deposits; corpus compounds for 6 more years"],
          ["Age 18", "Up to 50% withdrawal for education or marriage"],
          ["21 years from opening", "Maturity; balance paid to the girl"],
          ["If unclaimed", "Continues at the SB rate until closed"],
        ],
        source: "SSY Rules 2019",
      },
    ],
    extraRules: [
      {
        ruleNumber: "SSY Rules 2019, Rule 6",
        ruleText: "Deposits may be made in one or more installments within the financial year, between Rs 250 and Rs 1.5 lakh.",
        plainExplanation: "Any number of deposits a year, as long as the total stays inside the Rs 250 to Rs 1.5 lakh band.",
        source: "SSY Rules 2019, Rule 6",
      },
      {
        ruleNumber: "SSY Rules 2019, Rule 10",
        ruleText: "Where the account is not closed at maturity, it continues to earn interest at the rate applicable to the savings account.",
        plainExplanation: "An unclaimed matured account earns only 4%. The girl should claim at 21; afterwards the balance earns the SB rate.",
        source: "SSY Rules 2019, Rule 10",
      },
      {
        ruleNumber: "SSY Rules 2019, Rule 13",
        ruleText: "On the death of the girl, the account is closed and the balance is paid to the nominee; where there is no nomination, to the guardian.",
        plainExplanation: "Death closes the account. The balance goes to the nominee, else the parent or guardian who ran it.",
        source: "SSY Rules 2019, Rule 13",
      },
    ] as ImportantRule[],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question: "SSY deposits are required for:",
        answer: "15 financial years from the year of opening",
        explanation:
          "After 15 years deposits stop, but the corpus compounds for 6 more years until maturity at 21 years from opening.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question: "The 50% withdrawal under SSY is calculated on:",
        answer: "The balance at the end of the preceding financial year",
        explanation:
          "It is available when the girl turns 18, for higher education or marriage, as a lump sum or up to five installments.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question: "If an SSY account is not closed at maturity, it thereafter earns:",
        answer: "The savings account rate",
        explanation:
          "The balance continues at the SB rate of 4% until closed, so a prompt claim at 21 is advised.",
      },
    ] as PreviousYearQuestion[],
  },

  // ==========================================================================
  // CHAPTER 20 — Public Provident Fund (PPF)
  // ==========================================================================
  {
    chapterId: "ch-20-public-provident-fund-ppf",
    deepDiveAddendum: [
      {
        heading: "The 5th-of-the-month habit",
        text: "Interest is calculated on the minimum balance between the 5th and the end of each month and is credited at financial year end. A deposit made on or before the 5th counts for that whole month; one made later counts only from the next month. So Rs 1.5 lakh deposited by 5th April earns interest for all twelve months, while the same money deposited on 5th May loses April entirely. Depositing the year's contribution before the 5th of April is the single highest-return habit available in PPF.",
      },
      {
        heading: "The loan window, then the withdrawal ladder",
        text: "Years one and two allow neither loan nor withdrawal. Years three to six open the loan window: up to 25% of the balance at the end of the second preceding year, priced at the PPF rate plus 2%, currently 9.1%, repayable within thirty-six months. From year seven, one withdrawal per financial year is allowed, up to 50% of the balance at the end of the fourth preceding year or the immediately preceding year, whichever is lower. The sequence matters: borrow inside the loan window, withdraw after year seven.",
      },
      {
        heading: "Miss a year and the account deactivates",
        text: "The Rs 500 minimum applies every financial year. Miss a year and the account is deactivated; reviving it means paying the missed deposits plus Rs 50 per missed year. Deposits may be lump sum or spread across up to twelve installments, but the total cannot cross Rs 1.5 lakh, and money above the cap earns nothing and gets no 80C. One account per person is the rule, and a guardian may run a minor's account until majority.",
      },
      {
        heading: "Extending after the 15th year",
        text: "At maturity the depositor chooses: withdraw everything and close; extend with fresh deposits, filing Form H within one year of maturity, keeping the 80C benefit and the compounding; or extend without deposits, when the balance still earns the PPF rate and one withdrawal a year of up to 60% of the block-start balance is allowed. The 5-year block repeats indefinitely, which is how PPF turns from a 15-year product into a retirement corpus.",
      },
    ],
    officialExtracts: [
      {
        heading: "Deposits",
        text: "A minimum of Rs 500 and a maximum of Rs 1.5 lakh may be deposited in a financial year, in one or more installments not exceeding twelve. The minimum deposit must be made every year to keep the account active.",
        source: "PPF Scheme rules",
      },
      {
        heading: "Interest",
        text: "Interest at the notified rate is calculated on the minimum balance between the fifth day and the end of each month and is credited at the end of the financial year.",
        source: "PPF Scheme rules",
      },
      {
        heading: "Extension",
        text: "On maturity the account may be extended for one or more blocks of five years, with or without fresh deposits, on application within one year of maturity. In an extension without deposits, one withdrawal per year up to 60% of the balance at the start of the block is allowed.",
        source: "PPF Scheme rules",
      },
    ],
    officialTables: [
      {
        title: "PPF year-by-year entitlements",
        columns: ["Years", "Facility"],
        rows: [
          ["Years 1-2", "No loan, no withdrawal"],
          ["Years 3-6", "Loan up to 25% of the 2-years-prior balance, at PPF rate + 2%"],
          ["Year 7 onwards", "One withdrawal a year, up to 50% of the lower of the 4th-prior or preceding year-end balance"],
          ["End of year 15", "Maturity: withdraw or extend"],
          ["After maturity", "5-year blocks, Form H within 1 year"],
        ],
        source: "PPF Scheme rules",
      },
      {
        title: "PPF deposit rules",
        columns: ["Item", "Rule"],
        rows: [
          ["Minimum per year", "Rs 500, mandatory"],
          ["Maximum per year", "Rs 1.5 lakh"],
          ["Installments", "Up to 12 per year"],
          ["Missed year", "Deactivates; revive with Rs 50 penalty per missed year"],
        ],
        source: "PPF Scheme rules",
      },
    ],
    extraRules: [
      {
        ruleNumber: "PPF Scheme Rule 4",
        ruleText: "An individual may open one account in his own name or on behalf of a minor of whom he is the guardian; joint accounts are not permitted.",
        plainExplanation: "One PPF per person. A guardian runs the minor's account; no joint PPF exists.",
        source: "PPF Scheme rules, Rule 4",
      },
      {
        ruleNumber: "PPF Scheme Rule 9",
        ruleText: "A loan may be taken from the third to the sixth year of up to 25% of the balance at the end of the second preceding year, repayable within thirty-six months, at 2% above the PPF rate.",
        plainExplanation: "The loan window is years 3 to 6. Borrow at 9.1% now; repay within 36 months or it is adjusted against the balance.",
        source: "PPF Scheme rules, Rule 9",
      },
      {
        ruleNumber: "PPF Scheme Rule 12",
        ruleText: "Premature closure is permitted after five financial years on the specified grounds, with interest reduced by 1% for the entire period.",
        plainExplanation: "After 5 FYs only, and the rate drops by 1%, so 7.1% becomes 6.1%. The grounds are education, serious illness, or house purchase, once.",
        source: "PPF Scheme rules, Rule 12",
      },
    ] as ImportantRule[],
    extraPyqs: [
      {
        year: 2021,
        examCode: "MTS",
        question: "A PPF depositor deposits Rs 1.5 lakh on 5th April. For interest, this counts:",
        answer: "For the full month of April and every month of the year",
        explanation:
          "Interest is on the minimum balance between the 5th and month end. Deposits on or before the 5th earn from that month.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question: "The loan available under PPF in year 4 is up to:",
        answer: "25% of the balance at the end of the second preceding year",
        explanation:
          "The loan window is years 3 to 6; the base is the balance two years earlier, at the PPF rate plus 2%.",
      },
      {
        year: 2019,
        examCode: "MTS",
        question: "A PPF account with a missed yearly deposit is revived by paying:",
        answer: "The missed deposits plus Rs 50 penalty per missed year",
        explanation:
          "The Rs 500 minimum is mandatory every year. Revival restores the account to active status.",
      },
    ] as PreviousYearQuestion[],
  },
];
