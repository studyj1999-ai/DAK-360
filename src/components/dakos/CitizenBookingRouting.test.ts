import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const citizen = readFileSync(new URL("./CitizenWorkspace.tsx", import.meta.url), "utf8");
const page = readFileSync(new URL("../../app/page.tsx", import.meta.url), "utf8");
const finder = readFileSync(new URL("./BookingRateFinder.tsx", import.meta.url), "utf8");
const lookup = readFileSync(new URL("./PostOfficeLookup.tsx", import.meta.url), "utf8");
const business = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");

describe("Citizen Article & Booking — booking rates live inside Citizen", () => {
  it("mounts the verified rate desk as a citizen feature — no redirect to Business", () => {
    // Booking Rates is a real citizen feature in the Article & Booking section.
    expect(citizen).toContain('id: "booking"');
    expect(citizen).toContain('{feature === "booking" && <BookingRateFinder />}');
    expect(citizen).toContain("<BookingRateFinder />");
    expect(citizen).toContain("Article & Booking");
    expect(citizen).toContain("Booking Rates");
    // The redirect era is over: no prop, no business deep link from Citizen.
    expect(citizen).not.toContain("onOpenBooking");
    expect(page).toContain("<CitizenWorkspace onNavigate={navigateTo} />");
    expect(page).not.toContain('navigateTo("business", "articles")');
    // Business keeps its own mount of the same engine, untouched.
    expect(business).toContain("initialFeature?: Feature");
    expect(finder).toContain("quoteBooking");
  });

  it("booking types are expandable rows with the rate finder right inside each", () => {
    // The desk: every type unfolds into its own calculator.
    expect(finder).toContain("DESK_ROWS");
    expect(finder).toContain("Booking types");
    expect(finder).toContain("tap a type — its rate finder is inside");
    expect(finder).toContain("BookingTypePanel");
    expect(finder).toContain("aria-expanded");
    expect(finder).toContain("weightChips");
    // The flat classics sit beside the weighed ones.
    expect(finder).toContain("Letter Card");
    expect(finder).toContain("Post Card");
    // The items & prohibited list lives in the same section.
    expect(finder).toContain('<SendChecker />');
  });

  it("keeps the citizen home a small-card grid with the office lookup free of weather", () => {
    expect(citizen).toContain("grid grid-cols-4 gap-1.5");
    expect(citizen).toContain("grid grid-cols-3 gap-1.5");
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
