import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const citizen = readFileSync(new URL("./CitizenWorkspace.tsx", import.meta.url), "utf8");
const page = readFileSync(new URL("../../app/page.tsx", import.meta.url), "utf8");
const business = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");

describe("Citizen Booking Rate Finder routing", () => {
  it("deep-links straight into the canonical Business articles tool with no stub page in between", () => {
    // The Citizen tile calls onOpenBooking directly — the redirect stub screen is gone.
    expect(citizen).toContain("Booking Rates");
    expect(citizen).toContain("Current verified tariffs");
    expect(citizen).toContain('onClick={onOpenBooking}');
    expect(citizen).not.toContain('PostageCalculator');
    expect(citizen).not.toContain('tariffData');
    expect(page).toContain('onOpenBooking={() => navigateTo("business", "articles")}');
    expect(business).toContain('initialFeature?: Feature');
  });

  it("keeps the citizen home a small-card grid with the office lookup free of weather", () => {
    expect(citizen).toContain('grid grid-cols-2 gap-2 sm:grid-cols-3');
    expect(citizen).not.toContain('fetchWeatherDirect');
    expect(citizen).not.toContain('open-meteo');
    expect(citizen).not.toContain('Current Weather');
    expect(citizen).toContain('{feature === "find" && <PostOfficeLookup />}');
  });
});
