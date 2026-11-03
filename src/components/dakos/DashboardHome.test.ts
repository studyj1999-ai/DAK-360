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

        it("leads with the selected role's advantages — the home page changes with the role", () => {
                // The greeting follows the clock and rides with the chosen role.
                expect(dashboard).toContain("Good morning");
                expect(dashboard).toContain("profile.label");
                expect(dashboard).toContain("getHours()");
                // The role edge: per-role advantage cards keyed off the four roles.
                expect(dashboard).toContain("const ROLE_HOME: Record<UserRole,");
                expect(dashboard).toContain("Your {profile ? profile.label : \"Aspirant\"} edge");
                for (const role of ["ASPIRANT", "EMPLOYEE", "CUSTOMER", "ADMIN"]) {
                        expect(dashboard).toContain(`${role}: {`);
                }
        });

        it("replaces the workspace list with a proper DAK AI feature — role-tuned prompt chips", () => {
                // The old "More workspaces" tile list is gone from the home screen.
                expect(dashboard).not.toContain("More workspaces");
                expect(dashboard).not.toContain("const WORKSPACES:");
                // In its place: the DAK AI feature block with role-tuned prompts
                // that open the chat with the question already asked.
                expect(dashboard).toContain("DAK AI — your postal brain");
                expect(dashboard).toContain("aiPrompts");
                expect(dashboard).toContain("onAskAI ? onAskAI(prompt) : onNavigate(\"assistant\")");
                expect(dashboard).toContain("Open the command chat");
                // The assistant seed rides from the home screen through the router.
                expect(page).toContain("onAskAI={(q) => navigateTo(\"assistant\", undefined, q)}");
                expect(page).toContain("initialQuestion={assistantSeed ?? undefined}");
        });

        it("keeps calculator access one tap away and honours the vertical-list language", () => {
                expect(dashboard).toContain("Open postal calculators");
                expect(dashboard).toContain('onNavigate("calculators")');
                expect(dashboard).toContain("dak-stagger space-y-2");
                expect(dashboard).toContain("flex w-full min-w-0 items-center gap-3");
                expect(dashboard).not.toContain("grid grid-cols-2 gap-2 sm:grid-cols-3");
                expect(dashboard).not.toContain("grid grid-cols-2 gap-2.5");
        });

        it("presents tools as a vertical list of full-width rows — one per line, not a card grid", () => {
                expect(dashboard).toContain("dak-stagger space-y-2");
                expect(dashboard).toContain("flex w-full min-w-0 items-center gap-3");
                expect(dashboard).not.toContain("grid grid-cols-2 gap-2 sm:grid-cols-3");
                expect(dashboard).not.toContain("grid grid-cols-2 gap-2.5");
        });
});
