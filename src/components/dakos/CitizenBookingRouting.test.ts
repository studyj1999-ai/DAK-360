import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const citizen = readFileSync(new URL("./CitizenWorkspace.tsx", import.meta.url), "utf8");
const page = readFileSync(new URL("../../app/page.tsx", import.meta.url), "utf8");
const business = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");

describe("Citizen Booking Rate Finder routing", () => {
  it("removes the stale local tariff dependency and opens canonical Business articles", () => {
    expect(citizen).toContain('label: "Booking Rate Finder"');
    expect(citizen).toContain('<PostageCalculator onOpenBooking={onOpenBooking} />');
    expect(citizen).not.toContain('tariffData');
    expect(page).toContain('setBusinessInitialFeature("articles"); navigateTo("business");');
    expect(business).toContain('initialFeature?: "articles"');
  });
});
