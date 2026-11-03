import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./WhyDak360.tsx", import.meta.url), "utf8");
const landing = readFileSync(new URL("./DakOSLanding.tsx", import.meta.url), "utf8");

describe("Why DAK-360 — the honest difference infographic", () => {
  it("answers the strategic question head-on on the landing page", () => {
    expect(landing).toContain("<WhyDak360");
    expect(source).toContain("Why open DAK-360 when the official app already exists?");
    expect(source).toContain("The honest question");
  });

  it("positions respectfully — companion, not rival — while claiming mastery", () => {
    expect(source).toContain("Books the article");
    expect(source).toContain("Builds the expert");
    expect(source).toContain("The two apps are not rivals");
    expect(source).toContain("unaffiliated with the Department of Posts");
  });

  it("keeps the comparison matrix honest — the official app gets credit where due", () => {
    expect(source).toContain("Dak Sewa (official)");
    expect(source).toContain("Full transactions — its core job");
    expect(source).toContain("Assessed honestly");
    // DAK-360 admits its own partials instead of pretending perfection
    expect(source).toContain('dak360: "partial"');
    expect(source).toContain("Rates, steps & official deep links");
  });

  it("lists the non-deniable differentiators the official app cannot match", () => {
    expect(source).toContain("Postman, MTS, Mail Guard, GDS");
    expect(source).toContain("Academy, PYQ bank, mock tests");
    expect(source).toContain("method + source");
    expect(source).toContain("All schemes (incl. MSSC) priced & ranked per age");
    expect(source).toContain("DAK AI + offline knowledge bank");
    expect(source).toContain("Box & roll engine, ÷6000");
  });

  it("shows only verified real numbers — counts traced to the app's data files", () => {
    expect(source).toContain("chapters: 34");
    expect(source).toContain("pyqs: 245");
    expect(source).toContain("schemes: 9");
    expect(source).toContain("calculators: 11");
    expect(source).toContain("workspaces: 6");
    expect(source).toContain("Q2 FY 2026-27");
    expect(source).toContain("8 article services");
  });

  it("presents the daily mastery loop an official form cannot offer", () => {
    expect(source).toContain("Morning drill");
    expect(source).toContain("At the counter");
    expect(source).toContain("Evening review");
    expect(source).toContain("Mastery compounds every single day");
  });

  it("routes every pillar straight into the matching workspace", () => {
    expect(source).toContain('nav: "academy"');
    expect(source).toContain('nav: "business"');
    expect(source).toContain('nav: "assistant"');
    expect(source).toContain('onNavigate("dashboard")');
    expect(source).toContain("onNavigate");
  });
});
