import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const readSource = (relativePath: string) =>
  readFileSync(new URL(relativePath, import.meta.url), "utf8");

describe("unified DAK AI workspace", () => {
  it("keeps the Home entry and sidebar on the single assistant route", () => {
    const dashboard = readSource("./DashboardHome.tsx");
    const page = readSource("../../app/page.tsx");

    expect(dashboard).toContain('onClick={() => onNavigate("assistant")}');
    expect(page).toContain('{ id: "assistant", label: "DAK AI"');
    expect(page).toContain('<DakAssistant role={role} onXpEarn={addXp} />');
  });

	it("uses four focused DAK AI starter actions without provider/free-tier messaging", () => {
		const assistant = readSource("./DakAssistant.tsx");

		expect(assistant).toContain("export const DAK_AI_QUICK_STARTS");
		expect(assistant).toContain('label: "Explain clearly"');
		expect(assistant).toContain('label: "Find official route"');
		expect(assistant).toContain('label: "Work a calculation"');
		expect(assistant).toContain('label: "Prepare a customer case"');
		expect(assistant).toContain("Command chat");
		expect(assistant).not.toContain("Free fallback AI provider");
	});

	it("labels source modes and prevents stale generic financial and insurance claims", () => {
		const assistant = readSource("./DakAssistant.tsx");
		const route = readSource("../../app/api/study-assistant/route.ts");
		const fallback = readSource("../../lib/ai-fallback.ts");

		expect(assistant).toContain("Sources used");
    expect(route).toContain('sourceModes: sourceModes.length > 0 ? sourceModes : ["No retrieved source"]');
		expect(route).toContain("Treat current rates, tariffs, eligibility, terms and notifications as time-sensitive");
		expect(route).toContain("Do not invent or estimate a premium, bonus, maturity payout, surrender payout, loan amount or death benefit");
		expect(route).not.toContain("CURRENT INTEREST RATES (Q3 FY26");
		expect(route).not.toContain("PLI Bonus 2025-26");
		expect(route).toContain("Give the direct answer first.");
		expect(route).toContain("DAK AI is temporarily unavailable. Please try again in a moment");
		expect(route).not.toContain("explore the Digital Postal Academy or Knowledge Engine sections");
		expect(fallback).toContain('process.env.OPENROUTER_MODEL?.trim() || "openrouter/free"');
		expect(fallback).not.toContain("meta-llama/llama-3.1-8b-instruct:free");
	});
});
