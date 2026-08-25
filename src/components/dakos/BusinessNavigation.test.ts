import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Business navigation", () => {
  const workspace = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");
  const advisor = readFileSync(new URL("./BusinessCustomerAdvisor.tsx", import.meta.url), "utf8");
  const catalog = readFileSync(new URL("./ProductsServicesHub.tsx", import.meta.url), "utf8");
  const claims = readFileSync(new URL("./BusinessClaimGuide.tsx", import.meta.url), "utf8");
  it("keeps exactly the three requested Business journeys", () => {
    for (const label of ["Customer Advisor", "Products & Services", "Claim Procedure Guide"]) expect(workspace).toContain(label);
    for (const removed of ["Financial Intelligence", "Postal Advisory Intelligence"]) expect(workspace).not.toContain(removed);
    expect((workspace.match(/id: "/g) ?? []).length).toBe(3);
  });
  it("uses backend-owned rich legacy-style cards without a personalized recommendation engine", () => {
    for (const source of [advisor, catalog, claims]) expect(source).toContain("@/lib/business");
    expect(advisor).toContain("not a personal recommendation, eligibility decision or return projection");
    for (const unsafe of ["projectedValue", "matchScore", "computeProjection", "productsData"]) expect(`${advisor}\n${catalog}\n${claims}`).not.toContain(unsafe);
  });
  it("preserves user-reviewable product, scheme and claim cards", () => {
    for (const required of ["Products, Schemes & Services", "Legacy document checklist", "Claim Procedure", "Procedure steps", "contentStatus.replaceAll"]) expect(`${catalog}\n${claims}`).toContain(required);
  });
});
