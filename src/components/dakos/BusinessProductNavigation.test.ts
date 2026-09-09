import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const businessSource = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");
const citizenSource = readFileSync(new URL("./CitizenWorkspace.tsx", import.meta.url), "utf8");

describe("Business product navigation", () => {
        it("keeps savings, postal insurance and articles as distinct Business journeys", () => {
                expect(businessSource.indexOf('{ id: "advisory", label: "Customer Advisor"')).toBeLessThan(
                        businessSource.indexOf('{ id: "savings", label: "Savings Schemes"'),
                );
                expect(businessSource).toContain('<SavingsSchemeIntelligence onOpenCalculators={() => onNavigate?.("calculators")} />');
                expect(businessSource).toContain('<PostalInsuranceIntelligence />');
                expect(businessSource).toContain('<BookingRateFinder />');
        });

        it("removes duplicate Citizen savings and product-hub shortcut redirects", () => {
                expect(citizenSource).not.toContain('onNavigate("business")');
        });

        it("retains the restored Claims and Financial Intelligence feature screens", () => {
                expect(businessSource).toContain('<FinancialIntelligence onOpenCalculators={() => onNavigate?.("calculators")} />');
                expect(businessSource).toContain('id: "financial"');
                expect(businessSource).toContain('<ClaimIntelligence onOpenInsurance={() => setFeature("insurance")} />');
        });
});
