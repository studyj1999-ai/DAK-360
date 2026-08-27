import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const citizen = readFileSync(new URL("./CitizenWorkspace.tsx", import.meta.url), "utf8");
const route = readFileSync(new URL("../../app/api/pincode/route.ts", import.meta.url), "utf8");
const providers = readFileSync(new URL("../../lib/external-apis.ts", import.meta.url), "utf8");

describe("Citizen post-office lookup source boundary", () => {
	  it("keeps the detailed lookup active while providing an official verification handoff", () => {
	    expect(citizen).toContain('{feature === "find" && <PostOfficeLookup />}');
	    expect(citizen).toContain('https://www.indiapost.gov.in/locate-postoffice');
	    expect(citizen).toContain('More official details');
	    expect(citizen).toContain('not presented as an official India Post API response');
  });

  it("does not label the unverified postal-code provider as an official India Post API", () => {
		expect(route).toContain('India Post API status is not verified');
    expect(providers).toContain('not verified as an India Post API');
    expect(providers).not.toContain('India Post Pincode API: https://api.postalpincode.in (official, free)');
  });
});
