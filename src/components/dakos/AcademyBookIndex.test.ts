import { describe, expect, it } from "vitest";
import { academyBookIndexReaderSummary } from "./AcademyBookIndex";

describe("AcademyBookIndex", () => {
	it("describes the official-text-only reader without legacy notes, visuals, or practice claims", () => {
		expect(academyBookIndexReaderSummary).toContain("complete official source text in syllabus order");
		expect(academyBookIndexReaderSummary).toContain("No assistant explanation");
		expect(academyBookIndexReaderSummary).not.toMatch(/concise English notes|source-bound visuals|followed by/i);
	});
});
