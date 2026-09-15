import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const businessSource = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");
const savingsSource = readFileSync(new URL("./SavingsSchemeIntelligence.tsx", import.meta.url), "utf8");
const bookingsDeskSource = readFileSync(new URL("./business/BookingsDesk.tsx", import.meta.url), "utf8");
const ippbDeskSource = readFileSync(new URL("./business/IppbDesk.tsx", import.meta.url), "utf8");

describe("Business product navigation", () => {
	it("keeps savings, postal insurance, the bookings desk and IPPB as distinct Business journeys", () => {
		expect(businessSource.indexOf('{ id: "insurance", label: "PLI / RPLI Insurance"')).toBeLessThan(
			businessSource.indexOf('{ id: "savings", label: "Savings & Claims"'),
		);
		// The calculator is inline inside every scheme row now — only the
		// insurance handoff remains as a cross-feature jump.
		expect(businessSource).toContain('<SavingsSchemeIntelligence onOpenInsurance={() => setFeature("insurance")} />');
		expect(businessSource).toContain('<PostalInsuranceIntelligence />');
		// Article & bookings live in their own file; health content in IPPB's.
		expect(businessSource).toContain('<BookingsDesk onBack={() => setFeature("home")} />');
		expect(businessSource).toContain('<IppbDesk onBack={() => setFeature("home")} />');
		expect(bookingsDeskSource).toContain("<BookingRateFinder />");
		expect(ippbDeskSource).toContain("<HealthCoverGuide />");
	});

	it("folds the Claims screen into Savings and retires Financial Intelligence as a separate feature", () => {
		// Financial Intelligence showed the same CURRENT_SCHEME_RATES layer as Savings — removed.
		expect(businessSource).not.toContain('id: "financial"');
		expect(businessSource).not.toContain("FinancialIntelligence");
		// Claims now live inside the Savings workspace as its third view.
		expect(businessSource).not.toContain('<ClaimIntelligence onOpenInsurance={() => setFeature("insurance")} />');
		expect(savingsSource).toContain('<ClaimIntelligence onOpenInsurance={onOpenInsurance} />');
	});
});
