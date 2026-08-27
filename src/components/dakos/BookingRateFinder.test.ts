import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./BookingRateFinder.tsx", import.meta.url), "utf8");

describe("Booking Rate Finder", () => {
  it("keeps compact article choices and requires origin, destination and weight before the official rate handoff", () => {
    expect(source).toContain('grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5');
    expect(source).toContain('Origin PIN or place');
    expect(source).toContain('Destination PIN or place');
    expect(source).toContain('Weight (grams)');
    expect(source).toContain('disabled={!canCheck}');
    expect(source).toContain('https://www.indiapost.gov.in/calculate-postage');
  });

	it("only calculates the verified domestic Letter and Book Post base tariff locally", () => {
		expect(source).toContain('service === "letter"');
		expect(source).toContain('service === "book-post"');
		expect(source).toContain('does not guess a tariff zone');
		expect(source).not.toContain('tariffData');
	});

	it("limits the fixed Speed Post benchmark to its published 50 g condition", () => {
		expect(source).toContain('service === "speed-document" && weight > 0 && weight <= 50');
	});

	it("offers the detailed PIN or place lookup without using it to infer a tariff", () => {
		expect(source).toContain('PostOfficeLookup');
		expect(source).toContain('Find post office');
		expect(source).toContain('does not set a tariff zone or rate');
	});
});
