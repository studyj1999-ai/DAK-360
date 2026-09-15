import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./PostalInsuranceIntelligence.tsx", import.meta.url), "utf8");

describe("PLI/RPLI next-level redesign — official heritage and trust band", () => {
  it("carries the official heritage facts for both families", () => {
    expect(source).toContain("1 February 1884");
    expect(source).toContain("the oldest life insurer in India");
    expect(source).toContain("24 March 1995");
    expect(source).toContain("Malhotra Committee");
    expect(source).toContain("22% of rural India");
  });

  it("carries the official scale and service figures with their as-on dates", () => {
    expect(source).toContain("50 lakh+");
    expect(source).toContain("as on 31.03.2021");
    expect(source).toContain("1.46 cr+");
    expect(source).toContain("as on 31.03.2017");
    expect(source).toContain("99.99%");
    expect(source).toContain("30 days");
  });

  it("renders the trust band and heritage stat strip from the shared infographic kit", () => {
    expect(source).toContain("MetricBanner");
    expect(source).toContain("variant=\"dark\"");
    expect(source).toContain("Why families choose postal life insurance");
    expect(source).toContain("online payment success");
    expect(source).toContain("claim with nomination");
    expect(source).toContain("80C deduction / yr");
  });
});

describe("PLI/RPLI next-level redesign — official eligibility panel", () => {
  it("presents the official PLI eligibility list", () => {
    expect(source).toContain("function EligibilityPanel(");
    expect(source).toContain("Who can buy");
    expect(source).toContain("Central & State Government employees");
    expect(source).toContain("Defence & Para-Military services");
    expect(source).toContain("Professionals");
    expect(source).toContain("Companies with 10%+ Govt / PSU stake");
    expect(source).toContain("Credit co-operative societies");
  });

  it("presents the official RPLI eligibility list", () => {
    expect(source).toContain("Rural residents");
    expect(source).toContain("Gramin Dak Sevaks (GDS)");
    expect(source).toContain("Gram Panchayat & rural staff");
    expect(source).toContain("Farmers, artisans & self-employed");
    expect(source).toContain("No income proof");
  });

  it("links the eligibility panel to the official family page", () => {
    expect(source).toContain("Official {family} page");
    expect(source).toContain("infoUrl");
  });
});

describe("PLI/RPLI next-level redesign — how to buy and FAQ", () => {
  it("walks the official purchase route with the shared process flow", () => {
    expect(source).toContain("function HowToBuyBand(");
    expect(source).toContain("How to buy {family} — six simple steps");
    expect(source).toContain("HOW_TO_BUY_STEPS");
    expect(source).toContain("Check your eligibility");
    expect(source).toContain("Go to the PLI counter");
    expect(source).toContain("Receive the policy bond");
    expect(source).toContain("Open the customer portal");
  });

  it("answers the essential customer questions with official facts", () => {
    expect(source).toContain("function FaqBand(");
    expect(source).toContain("PLI_RPLI_FAQS");
    expect(source).toContain("Who can buy PLI?");
    expect(source).toContain("Who can buy RPLI?");
    expect(source).toContain("How do I pay my premium?");
    expect(source).toContain("What happens if I miss a premium?");
    expect(source).toContain("revived within 5 years");
    expect(source).toContain("How fast is a claim paid?");
    expect(source).toContain("Where do I get the exact premium?");
  });
});

describe("PLI/RPLI next-level redesign — presentation upgrades", () => {
  it("gives the hero grand-poster typography and a live stat strip", () => {
    expect(source).toContain("text-3xl font-black tracking-tight text-white");
    expect(source).toContain("rounded-3xl");
    expect(source).toContain("years of trust");
    expect(source).toContain("max sum assured");
    expect(source).toContain("bonus per ₹1,000 / yr");
  });

  it("enlarges the policy cards: big Hindi name, boxed bonus, richer stats", () => {
    expect(source).toContain("text-[26px] font-black leading-none tracking-tight");
    expect(source).toContain("bonus/₹1k");
    expect(source).toContain("linear-gradient(180deg, ${scheme.accent}, ${scheme.accent}66)");
  });

  it("keeps the family switcher rich and accessible", () => {
    expect(source).toContain("aria-pressed={activeFamily}");
    expect(source).toContain("policies · max SA");
  });

  it("keeps every view honest: estimates labelled, official quotes required", () => {
    expect(source).toContain("Planning reference only");
    expect(source).toContain("INDICATIVE estimates");
    expect(source).toContain("the official quote always governs");
    expect(source).toContain("future bonuses are re-declared every year");
  });
});
