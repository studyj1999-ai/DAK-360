import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Dashboard/Home hierarchy", () => {
        const dashboard = readFileSync(new URL("./DashboardHome.tsx", import.meta.url), "utf8");
        const page = readFileSync(new URL("../../app/page.tsx", import.meta.url), "utf8");

        it("shows every Business counter feature directly on the home screen — no sidebar hunting", () => {
                expect(dashboard).toContain("PLI / RPLI Insurance");
                expect(dashboard).toContain("Savings & Claims");
                expect(dashboard).toContain("Customer Advisor");
                expect(dashboard).toContain("Articles & Booking");
                expect(dashboard).toContain("onOpenBusinessFeature");
                expect(dashboard).not.toContain('section: "academy"');
                expect(dashboard).not.toContain("Study material for MTS");
                expect(dashboard).not.toContain("MODE_MENUS");
                // The retired separate Financial Intelligence / Claims Intelligence
                // tiles are folded into Savings & Claims — they must not come back.
                expect(dashboard).not.toContain('id: "financial"');
                expect(dashboard).not.toContain('id: "claims"');
        });

        it("deep-links Business features from the home screen through the page router", () => {
                expect(page).toContain('onOpenBusinessFeature={(f) => navigateTo("business", f)}');
                expect(page).toContain('<BusinessWorkspace key={businessInitialFeature ?? "home"}');
                expect(page).toContain('initialFeature={businessInitialFeature}');
        });

        it("keeps the other workspaces and calculator access one tap away", () => {
                expect(dashboard).toContain('id: "academy"');
                expect(dashboard).toContain('id: "citizen"');
                expect(dashboard).toContain('id: "calculators"');
                expect(dashboard).toContain('id: "assistant"');
                expect(dashboard).toContain('onClick={() => onNavigate(w.id)}');
                expect(dashboard).toContain("Open postal calculators");
        });
});
