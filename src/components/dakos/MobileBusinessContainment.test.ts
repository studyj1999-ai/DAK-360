import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const products = readFileSync(new URL("./ProductsServicesHub.tsx", import.meta.url), "utf8");
const claims = readFileSync(new URL("./ClaimIntelligence.tsx", import.meta.url), "utf8");

describe("Business mobile containment", () => {
  it("uses the dedicated Insurance Intelligence route rather than opening legacy PLI/RPLI detail data", () => {
    expect(products).toContain('if (scope === "insurance") return <PostalInsuranceIntelligence />;');
  });

  it("keeps the legacy detail panel in the viewport with an explicit reachable close control", () => {
    expect(products).toContain('aria-label="Close product details"');
    expect(products).toContain('absolute right-2 top-2 h-9 w-9');
    expect(products).toContain('min-w-0 flex-1 overflow-x-hidden overflow-y-auto');
  });

  it("prevents the claim description and timeline label from creating page-level overflow", () => {
    expect(claims).toContain('min-w-0 max-w-full space-y-4 overflow-x-hidden');
    expect(claims).toContain('max-w-full whitespace-normal break-words');
    expect(claims).toContain('Details complete for official review');
    expect(claims).not.toContain('ELIGIBLE — Proceed with claim');
  });
});
