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
	    expect(products).toContain('fixed right-3 top-3 z-[10000] h-10 w-10');
	    expect(products).toContain('border-2 border-primary/45 bg-card text-foreground shadow-xl');
	    expect(products).toContain('h-[calc(100dvh-1rem)]');
	    expect(products).toContain('document.body.style.overflow = "hidden"');
	    expect(products).toContain('createPortal((');
	    expect(products).toContain('), document.body);');
	    expect(products).toContain('fixed inset-0 z-[9999]');
	    expect(products).toContain('min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain');
	    expect(products).toContain('onTouchEnd={handleTouchEnd}');
	    expect(products).toContain('Math.abs(deltaX) < 56 || Math.abs(deltaX) <= Math.abs(deltaY)');
	  });

	  it("keeps Savings scheme cards equal in height while preserving their detail access", () => {
	    expect(products).toContain('h-[142px] overflow-hidden p-2 dak-card-hover cursor-pointer');
	    expect(products).toContain('sm:h-[150px] sm:p-2.5');
	  });

	it("prevents the preparation-review screen from creating page-level overflow", () => {
		expect(claims).toContain('min-w-0 max-w-full space-y-4 overflow-x-hidden');
		expect(claims).toContain('min-w-0 rounded-lg border-2 p-2 text-center');
		expect(claims).toContain('Details recorded for official review');
		expect(claims).not.toContain('ELIGIBLE — Proceed with claim');
	});
});
