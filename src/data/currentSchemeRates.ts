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
  title: "Government of India — Small Savings Rates, Q4 FY 2026–27 (MoF DEA OM F.No.1/4/2019-NS dated 31.12.2026)",
  notificationUrl: "https://dea.gov.in/",
  verifiedOn: "2027-01-01",
  effectiveFrom: "2027-01-01",
  effectiveTo: "2027-03-31",
  nextPeriodStarts: "2027-04-01",
  // The OM of 31.12.2026 keeps every small-savings rate for
  // 1 Jan – 31 Mar 2027 at the level notified for Q3 FY27.
  note: "Current rates for 1 January – 31 March 2027 (Q4 FY 2026–27).",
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

/** Short and long labels for the current rate quarter — the one place to
 * change when a new quarter is notified. */
export const RATE_PERIOD_SHORT = "Q4 FY27";
export const RATE_PERIOD_LABEL = "1 January – 31 March 2027";

/** "7.4%" for a scheme code; TD takes a tenure in months (12/24/36/60). */
export function pct(code: CurrentSchemeRate["code"], tenureMonths?: number): string {
  const r = code === "TD" && tenureMonths ? CURRENT_TD_RATES[tenureMonths] : CURRENT_SCHEME_RATES[code].rate;
  return `${r.toFixed(1)}%`;
}
