import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Global source search", () => {
	it("does not revive frontend-owned product, FAQ or removed-feature content", () => {
		const source = readFileSync(new URL("./GlobalSearch.tsx", import.meta.url), "utf8");
		for (const required of ["/api/knowledge/query", "Search source-governed records", "Source record"]) expect(source).toContain(required);
		for (const removed of ["@/data/academyChapters", "@/data/examTutorData", "@/data/productsData", "const faqs", "Calculus Lab", "Boutique India Post", 'onNavigate("citizen")']) expect(source).not.toContain(removed);
	});
});
