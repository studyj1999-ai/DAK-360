import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const businessSource = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");
const savingsSource = readFileSync(new URL("./SavingsSchemeIntelligence.tsx", import.meta.url), "utf8");
const bookingsDeskSource = readFileSync(new URL("./business/BookingsDesk.tsx", import.meta.url), "utf8");
const ippbDeskSource = readFileSync(new URL("./business/IppbDesk.tsx", import.meta.url), "utf8");

describe("Business product navigation", () => {
        it("keeps savings, postal insurance and IPPB as distinct Business journeys — Bookings is top-level now", () => {
                expect(businessSource.indexOf('{ id: "insurance", label: "PLI / RPLI Insurance"')).toBeLessThan(
                        businessSource.indexOf('{ id: "savings", label: "Savings & Claims"'),
                );
                // The calculator is inline inside every scheme row now — only the
                // insurance handoff remains as a cross-feature jump.
                expect(businessSource).toContain('<SavingsSchemeIntelligence onOpenInsurance={() => setFeature("insurance")} />');
                expect(businessSource).toContain('<PostalInsuranceIntelligence />');
                // The bookings desk is rendered from the app shell, not Business;
                // health content still lives in IPPB's own file.
                expect(businessSource).not.toContain('BookingsDesk');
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
