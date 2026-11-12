export type CurrentSchemeRate = {
  code: "SB" | "RD" | "TD" | "MIS" | "SCSS" | "NSC" | "KVP" | "PPF" | "SSY" | "MSSC";
  rate: number;
  label: string;
  sourceUrl: string;
  sourceTitle: string;
  verifiedOn: string;
  effectiveFrom: string;
  effectiveTo: string;
};

export const CURRENT_SMALL_SAVINGS_SOURCE = {
  title: "Government of India — Small Savings Rates, Q3 FY 2026–27",
  notificationUrl: "https://dea.gov.in/files/budget_division_documents/Q3ROI.pdf",
  verifiedOn: "2026-10-31",
  effectiveFrom: "2026-10-01",
  effectiveTo: "2026-12-31",
  nextPeriodStarts: "2027-01-01",
  // Rates carried forward unchanged from Q2 FY27 (1 Jul – 30 Sep 2026).
  // The Q3 notification keeps every small-savings rate at the same level;
  // the numbers below are the same declared rates, re-verified for the
  // new quarter.
  note: "Rates unchanged from the previous quarter — re-verified for Q3 FY 2026–27.",
} as const;

const INDIA_POST_SAVINGS_URL = "https://www.indiapost.gov.in/banking-services/savings";
const RATE_WINDOW = {
  verifiedOn: CURRENT_SMALL_SAVINGS_SOURCE.verifiedOn,
  effectiveFrom: CURRENT_SMALL_SAVINGS_SOURCE.effectiveFrom,
  effectiveTo: CURRENT_SMALL_SAVINGS_SOURCE.effectiveTo,
} as const;

export const CURRENT_SCHEME_RATES: Record<CurrentSchemeRate["code"], CurrentSchemeRate> = {
  SB: { code: "SB", rate: 4.0, label: "4.0% p.a.", sourceUrl: INDIA_POST_SAVINGS_URL, sourceTitle: "India Post Savings Schemes", ...RATE_WINDOW },
  RD: { code: "RD", rate: 6.7, label: "6.7% p.a. · quarterly compounded", sourceUrl: INDIA_POST_SAVINGS_URL, sourceTitle: "India Post Savings Schemes", ...RATE_WINDOW },
  TD: { code: "TD", rate: 7.5, label: "6.9%–7.5% p.a. · varies by tenure", sourceUrl: INDIA_POST_SAVINGS_URL, sourceTitle: "India Post Savings Schemes", ...RATE_WINDOW },
  MIS: { code: "MIS", rate: 7.4, label: "7.4% p.a. · payable monthly", sourceUrl: INDIA_POST_SAVINGS_URL, sourceTitle: "India Post Savings Schemes", ...RATE_WINDOW },
  SCSS: { code: "SCSS", rate: 8.2, label: "8.2% p.a. · quarterly payout", sourceUrl: INDIA_POST_SAVINGS_URL, sourceTitle: "India Post Savings Schemes", ...RATE_WINDOW },
  NSC: { code: "NSC", rate: 7.7, label: "7.7% p.a. · payable at maturity", sourceUrl: INDIA_POST_SAVINGS_URL, sourceTitle: "India Post Savings Schemes", ...RATE_WINDOW },
  KVP: { code: "KVP", rate: 7.5, label: "7.5% p.a. · doubles in 115 months", sourceUrl: INDIA_POST_SAVINGS_URL, sourceTitle: "India Post Savings Schemes", ...RATE_WINDOW },
  PPF: { code: "PPF", rate: 7.1, label: "7.1% p.a. · yearly compounded", sourceUrl: INDIA_POST_SAVINGS_URL, sourceTitle: "India Post Savings Schemes", ...RATE_WINDOW },
  SSY: { code: "SSY", rate: 8.2, label: "8.2% p.a. · yearly compounded", sourceUrl: INDIA_POST_SAVINGS_URL, sourceTitle: "India Post Savings Schemes", ...RATE_WINDOW },
  MSSC: { code: "MSSC", rate: 7.5, label: "7.5% p.a. · quarterly compounded, 2-year certificate", sourceUrl: INDIA_POST_SAVINGS_URL, sourceTitle: "India Post Savings Schemes", ...RATE_WINDOW },
};

export const CURRENT_TD_RATES: Record<number, number> = {
  12: 6.9,
  24: 7.0,
  36: 7.1,
  60: 7.5,
};

export function getCurrentSchemeRate(code: string, tenureMonths?: number): CurrentSchemeRate | undefined {
  const current = CURRENT_SCHEME_RATES[code as CurrentSchemeRate["code"]];
  if (!current) return undefined;

  if (code === "TD" && tenureMonths && CURRENT_TD_RATES[tenureMonths]) {
    const rate = CURRENT_TD_RATES[tenureMonths];
    return { ...current, rate, label: `${rate.toFixed(1)}% p.a. · ${tenureMonths / 12}-year TD` };
  }

  return current;
}
