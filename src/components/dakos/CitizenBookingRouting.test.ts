import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const citizen = readFileSync(new URL("./CitizenWorkspace.tsx", import.meta.url), "utf8");
const page = readFileSync(new URL("../../app/page.tsx", import.meta.url), "utf8");
const finder = readFileSync(new URL("./BookingRateFinder.tsx", import.meta.url), "utf8");
const lookup = readFileSync(new URL("./PostOfficeLookup.tsx", import.meta.url), "utf8");
const business = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");

describe("Citizen Article & Booking — booking rates live inside Citizen", () => {
  it("mounts the verified rate finder as a citizen feature — no redirect to Business", () => {
    // Booking Rates is a real citizen feature in the Article & Booking section.
    expect(citizen).toContain('id: "booking"');
    expect(citizen).toContain('{feature === "booking" && (');
    expect(citizen).toContain("<BookingRateFinder />");
    expect(citizen).toContain("Article & Booking");
    expect(citizen).toContain("Booking Rates");
    expect(citizen).toContain("Verified tariffs — inside Citizen");
    expect(citizen).toContain("the tariff counter, inside Citizen");
    // The redirect era is over: no prop, no business deep link from Citizen.
    expect(citizen).not.toContain("onOpenBooking");
    expect(page).toContain("<CitizenWorkspace onNavigate={navigateTo} />");
    expect(page).not.toContain('navigateTo("business", "articles")');
    // Business keeps its own mount of the same engine, untouched.
    expect(business).toContain("initialFeature?: Feature");
    expect(finder).toContain("quoteBooking");
  });

  it("keeps the citizen home a small-card grid with the office lookup free of weather", () => {
    expect(citizen).toContain("grid grid-cols-2 gap-2 sm:grid-cols-3");
    expect(citizen).not.toContain("fetchWeatherDirect");
    expect(citizen).not.toContain("open-meteo");
    expect(citizen).not.toContain("Current Weather");
    expect(citizen).toContain('{feature === "find" && <PostOfficeLookup />}');
  });

  it("keeps the lookup as its own module with the official verification boundary", () => {
    // PostOfficeLookup moved to its own file; Citizen re-exports it so the
    // finder imports it without any circular dependency.
    expect(citizen).toContain('import { PostOfficeLookup } from "./PostOfficeLookup"');
    expect(citizen).toContain("export { PostOfficeLookup };");
    expect(finder).toContain('from "./PostOfficeLookup"');
    expect(lookup).toContain("https://www.indiapost.gov.in/locate-postoffice");
    expect(lookup).toContain("not presented as an official India Post API response");
  });
});
