import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Dashboard/Home hierarchy", () => {
        const dashboard = readFileSync(new URL("./DashboardHome.tsx", import.meta.url), "utf8");
        const page = readFileSync(new URL("../../app/page.tsx", import.meta.url), "utf8");

        it("shows every Business counter feature directly on the home screen — no sidebar hunting", () => {
                expect(dashboard).toContain("PLI / RPLI Insurance");
                expect(dashboard).toContain("Savings & Claims");
                expect(dashboard).toContain("Customer Advisor");
                expect(dashboard).toContain("IPPB Health Cover");
                expect(dashboard).toContain("onOpenBusinessFeature");
                // Bookings is its own top-level workspace now, not a Business tile.
                expect(dashboard).not.toContain('id: "bookings",\n    label: "Article & Bookings"');
                expect(dashboard).not.toContain("Article & Bookings");
                expect(dashboard).not.toContain('section: "academy"');
                expect(dashboard).not.toContain("Study material for MTS");
                expect(dashboard).not.toContain("MODE_MENUS");
                // The retired separate Financial Intelligence / Claims Intelligence
                // tiles are folded into Savings & Claims — they must not come back.
                expect(dashboard).not.toContain('id: "financial"');
                expect(dashboard).not.toContain('id: "claims"');
                // The citizen workspace is gone for good.
                expect(dashboard).not.toContain('id: "citizen"');
        });

        it("deep-links Business features from the home screen through the page router", () => {
                expect(page).toContain('onOpenBusinessFeature={(f) => navigateTo("business", f)}');
                expect(page).toContain('<BusinessWorkspace key={businessInitialFeature ?? "home"');
                expect(page).toContain('initialFeature={businessInitialFeature}');
        });

        it("greets with the selected role — personal as well as time-aware", () => {
                // The greeting follows the clock and rides with the chosen role.
                expect(dashboard).toContain("Good morning");
                expect(dashboard).toContain("profile.label");
                expect(dashboard).toContain("getHours()");
        });

        it("keeps the other workspaces and calculator access one tap away", () => {
                expect(dashboard).toContain('id: "academy"');
                expect(dashboard).toContain('id: "bookings"');
                expect(dashboard).toContain('label: "Bookings"');
                expect(dashboard).toContain('id: "pincode"');
                expect(dashboard).toContain('label: "Find Post Office"');
                expect(dashboard).toContain('id: "barcode"');
                expect(dashboard).toContain('id: "notifications"');
                expect(dashboard).toContain('id: "calculators"');
                expect(dashboard).toContain('id: "assistant"');
                expect(dashboard).toContain('onClick={() => onNavigate(w.id)}');
                expect(dashboard).toContain("Open postal calculators");
        });

        it("presents tools as a vertical list of full-width rows — one per line, not a card grid", () => {
                expect(dashboard).toContain("dak-stagger space-y-2");
                expect(dashboard).toContain("flex w-full min-w-0 items-center gap-3");
                expect(dashboard).not.toContain("grid grid-cols-2 gap-2 sm:grid-cols-3");
                expect(dashboard).not.toContain("grid grid-cols-2 gap-2.5");
        });
});
