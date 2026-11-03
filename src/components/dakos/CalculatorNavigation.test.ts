import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  calculateAgeFromDob,
  calculatePostalProjection,
  findPremiumAgeBand,
  formatTenure,
  getTenureOptions,
  isRpliEntryAgeEligible,
} from "../../lib/postalCalculator";
import {
  CURRENT_SCHEME_RATES,
  CURRENT_SMALL_SAVINGS_SOURCE,
  getCurrentSchemeRate,
} from "../../data/currentSchemeRates";

describe("Calculator navigation", () => {
          it("exposes the existing Calculator workspace globally and keeps duplicate calculator redirects out of Business product sections", () => {
    const page = readFileSync(new URL("../../app/page.tsx", import.meta.url), "utf8");
    const dashboard = readFileSync(new URL("./DashboardHome.tsx", import.meta.url), "utf8");
    const business = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");

    expect(page).toContain('{ id: "calculators", label: "Calculators", icon: Calculator');
    expect(page).toContain('{activeSection === "calculators" && <CalculatorsHub onNavigate');
    expect(dashboard).toContain("Open postal calculators");
    expect(dashboard).toContain('onNavigate("calculators")');
    expect(dashboard).not.toContain('{ label: "Calculators", description: "Maturity & premium calculators"');
    expect(business).not.toContain('label: "Calculators"');
    expect(business).not.toContain('<ProductsServicesHub scope="articles" />');
  });

          it("keeps Calculator selection cards compact so the active calculator is visible sooner on mobile", () => {
            const calculators = readFileSync(new URL("./CalculatorsHub.tsx", import.meta.url), "utf8");

    expect(calculators).toContain('gap-1.5 sm:gap-2');
    expect(calculators).toContain('p-2 min-h-[68px] h-full dak-card-hover');
    expect(calculators).toContain('h-7 w-7 rounded-md');
            expect(calculators).toContain('hidden sm:block text-[10px] text-muted-foreground');
            expect(calculators).toContain('Back to all calculators');
            expect(calculators).toContain('setActive(null)');
          });

  it("derives an existing PLI/RPLI premium age band from a valid date of birth", () => {
    const beforeBirthday = new Date(2026, 7, 26);
    const age = calculateAgeFromDob("1995-08-27", beforeBirthday);

    expect(age).toBe(30);
    expect(findPremiumAgeBand(age, ["20-25", "26-30", "31-35"])).toBe("26-30");
    expect(findPremiumAgeBand(19, ["20-25", "26-30"])).toBeNull();
    expect(calculateAgeFromDob("2026-08-27", beforeBirthday)).toBeNull();
    expect(isRpliEntryAgeEligible(19)).toBe(true);
    expect(isRpliEntryAgeEligible(55)).toBe(true);
    expect(isRpliEntryAgeEligible(56)).toBe(false);
  });

  it("keeps PLI/RPLI results within the verified official-quote boundary", () => {
    const calculators = readFileSync(new URL("./CalculatorsHub.tsx", import.meta.url), "utf8");

    expect(calculators).toContain("Open official PLI/RPLI quote");
    expect(calculators).toContain("RPLI entry age is 19–55 years");
    expect(calculators).not.toContain("Estimated Maturity (20-yr EA)");
    expect(calculators).not.toContain("RPLI rates ~ 5% higher");
  });

  it("uses clear tenure choices and produces non-negative scheme projections", () => {
    expect(formatTenure(115)).toBe("9 years 7 months");
    expect(getTenureOptions("TD")).toEqual([12, 24, 36, 60]);

    const rd = calculatePostalProjection({ code: "RD", interestRate: 6.7, compounding: "quarterly", principal: 0, monthlyDeposit: 1000, months: 60 });
    const sb = calculatePostalProjection({ code: "SB", interestRate: 4, compounding: "yearly", principal: 100000, monthlyDeposit: 0, months: 12 });
    const td = calculatePostalProjection({ code: "TD", interestRate: 7.5, compounding: "quarterly", principal: 100000, monthlyDeposit: 0, months: 60 });
    const mis = calculatePostalProjection({ code: "MIS", interestRate: 7.4, compounding: "monthly", principal: 100000, monthlyDeposit: 0, months: 60 });
    const scss = calculatePostalProjection({ code: "SCSS", interestRate: 8.2, compounding: "quarterly", principal: 100000, monthlyDeposit: 0, months: 60 });
    const nsc = calculatePostalProjection({ code: "NSC", interestRate: 7.7, compounding: "half-yearly", principal: 100000, monthlyDeposit: 0, months: 60 });
    const kvp = calculatePostalProjection({ code: "KVP", interestRate: 7.5, compounding: "yearly", principal: 100000, monthlyDeposit: 0, months: 115 });
    const ppf = calculatePostalProjection({ code: "PPF", interestRate: 7.1, compounding: "yearly", principal: 100000, monthlyDeposit: 0, months: 180 });
    const ssy = calculatePostalProjection({ code: "SSY", interestRate: 8.2, compounding: "yearly", principal: 100000, monthlyDeposit: 0, months: 252 });

    expect(rd?.totalInvestment).toBe(60000);
    expect(rd?.maturityValue).toBeGreaterThan(rd?.totalInvestment ?? 0);
    expect(sb?.maturityValue).toBeGreaterThan(100000);
    expect(td?.maturityValue).toBeGreaterThan(100000);
    expect(mis?.periodicPayout).toBeGreaterThan(0);
    expect(scss?.periodicPayout).toBeGreaterThan(0);
    expect(nsc?.maturityValue).toBeGreaterThan(100000);
    expect(kvp?.maturityValue).toBe(200000);
    expect(ppf?.totalInvestment).toBe(1500000);
    expect(ppf?.maturityValue).toBeGreaterThan(ppf?.totalInvestment ?? 0);
    expect(ssy?.totalInvestment).toBe(1500000);
    expect(ssy?.maturityValue).toBeGreaterThan(ssy?.totalInvestment ?? 0);
  });

  it("uses verified current Q3 FY 2026–27 rates and the selected TD tenure rate", () => {
    expect(CURRENT_SMALL_SAVINGS_SOURCE.effectiveFrom).toBe("2026-10-01");
    expect(CURRENT_SMALL_SAVINGS_SOURCE.effectiveTo).toBe("2026-12-31");
    expect(CURRENT_SCHEME_RATES.RD.rate).toBe(6.7);
    expect(CURRENT_SCHEME_RATES.MIS.rate).toBe(7.4);
    expect(CURRENT_SCHEME_RATES.SCSS.rate).toBe(8.2);
    expect(CURRENT_SCHEME_RATES.SSY.rate).toBe(8.2);
    expect(CURRENT_SCHEME_RATES.MSSC.rate).toBe(7.5);
    expect(getCurrentSchemeRate("TD", 12)?.rate).toBe(6.9);
    expect(getCurrentSchemeRate("TD", 24)?.rate).toBe(7.0);
    expect(getCurrentSchemeRate("TD", 36)?.rate).toBe(7.1);
    expect(getCurrentSchemeRate("TD", 60)?.rate).toBe(7.5);
  });

  it("keeps official external handoffs truthful instead of simulating tracking or circular ingestion", () => {
    const barcodePage = readFileSync(new URL("./BarcodeFinderPage.tsx", import.meta.url), "utf8");
    const decoder = readFileSync(new URL("./ArticleDecoder.tsx", import.meta.url), "utf8");
    const articleLib = readFileSync(new URL("../../lib/articleNumber.ts", import.meta.url), "utf8");
    const circulars = readFileSync(new URL("./CircularIntelligence.tsx", import.meta.url), "utf8");

    // The tracking handoff lives in the shared article-number library — the
    // Barcode Finder (an independent feature) imports it and stays honest:
    // decode, never simulate.
    expect(articleLib).toContain("indiapost.gov.in");
    expect(decoder).toContain("TRACK_URL");
    expect(decoder).toContain("it does not track");
    expect(decoder).not.toContain("Cannot connect to India Post.");
    expect(barcodePage).not.toContain("Cannot connect to India Post.");
    expect(circulars).toContain("Manual import is not active yet");
    expect(circulars).not.toContain("Click to simulate PDF upload");
    expect(circulars).not.toContain("Circular processed successfully!");
  });
});
