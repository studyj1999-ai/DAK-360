import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const products = readFileSync(new URL("./ProductsServicesHub.tsx", import.meta.url), "utf8");
const claims = readFileSync(new URL("./ClaimIntelligence.tsx", import.meta.url), "utf8");

describe("Business mobile containment", () => {
  it("uses the dedicated Insurance Intelligence route rather than opening legacy PLI/RPLI detail data", () => {
    expect(products).toContain('if (scope === "insurance") return <PostalInsuranceIntelligence />;');
  });

	  it("keeps the legacy detail panel in the viewport with an explicit reachable close control", () => {
	    expect(products).toContain('aria-label="Close scheme details"');
	    expect(products).toContain('absolute right-2 top-2 z-10 h-8 w-8');
	    expect(products).toContain('border-2 border-primary/35 bg-card text-foreground shadow-md');
	    expect(products).toContain('min-w-0 flex-1 overflow-x-hidden overflow-y-auto');
	  });

	it("prevents the preparation-review screen from creating page-level overflow", () => {
		expect(claims).toContain('min-w-0 max-w-full space-y-4 overflow-x-hidden');
		expect(claims).toContain('min-w-0 rounded-lg border-2 p-2 text-center');
		expect(claims).toContain('Details recorded for official review');
		expect(claims).not.toContain('ELIGIBLE — Proceed with claim');
	});
});
