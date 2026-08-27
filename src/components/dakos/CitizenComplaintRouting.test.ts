import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const citizen = readFileSync(new URL("./CitizenWorkspace.tsx", import.meta.url), "utf8");

describe("Citizen service grievance routing", () => {
  it("keeps CPGRAMS on service-grievance scope and directs policy servicing to Business", () => {
    expect(citizen).toContain('label: "Service Grievance"');
    expect(citizen).toContain('Account or policy service—not a CPGRAMS claim?');
    expect(citizen).toContain('Open Business services');
    expect(citizen).toContain('For PLI/RPLI maturity, surrender, loan or death claim, use Postal Insurance Intelligence.');
    expect(citizen).not.toContain('"PLI/RPLI claim"');
  });
});
