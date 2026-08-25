import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("AcademySyllabusSheet", () => {
  it("preserves the supplied Paper I–IV headings, marks, durations and question splits", () => {
    const source = readFileSync(new URL("./AcademySyllabusSheet.tsx", import.meta.url), "utf8");

    for (const expected of [
      "Paper-I: Basic Postal Knowledge and General Awareness",
      "Paper-II: Knowledge of Postal Operations",
      "Paper-III: Knowledge of Local Language",
      "Paper-IV: Data Entry Skill Test",
      "(Duration: {duration})",
      "[30 questions of 2 marks each]",
	      "23 questions",
	      "7 questions",
	      "[20 questions of 2 marks each]",
	      "10 questions",
	      "Data entry on computer: 600 key depressions, plus or minus 5 percent",
	    ]) {
	      expect(source).toContain(expected);
	    }
	  });

	it("keeps the Paper III language-test variants and Paper IV skill requirement in controlled-syllabus order without added teaching content", () => {
		const source = readFileSync(new URL("./AcademySyllabusSheet.tsx", import.meta.url), "utf8");
		const ordered = [
			"English to local language translation",
			"Local language to English translation",
			"Letter writing in local language",
			"Paragraph or short essay in local language",
			"English comprehension",
			"Letter writing in English",
			"Paper-IV: Data Entry Skill Test",
			"Data entry on computer: 600 key depressions, plus or minus 5 percent",
		];
		let previousIndex = -1;
		for (const marker of ordered) {
			const index = source.indexOf(marker);
			expect(index, `missing controlled syllabus marker: ${marker}`).toBeGreaterThan(previousIndex);
			previousIndex = index;
		}
		for (const required of [
			"15 multiple-choice questions of 1 mark each",
			"40 to 50 words; one question attempted out of three options; 10 marks",
			"Multiple-choice questions; 10 questions of 2 marks each",
			"One question attempted out of three options; 15 marks",
			"For appointment to the posts of MTS / Postman / Mail Guard; for all Circles excluding the Postal / RMS Divisions covering Arunachal Pradesh, Nagaland and Meghalaya of North-East Circle",
			"For appointment to the posts of MTS / Postman / Mail Guard; for Postal / RMS Divisions covering Arunachal Pradesh, Nagaland and Meghalaya of North-East Circle",
			"For appointment to the posts of Postman / Mail Guard only",
		]) expect(source).toContain(required);
		for (const assistantMarker of ["How to prepare", "Practice plan", "Quick revision", "Explanation"]) expect(source).not.toContain(assistantMarker);
	});

	  it("uses source-image table grouping without the old extra Academy boundary or action content", () => {
    const source = readFileSync(new URL("./AcademySyllabusSheet.tsx", import.meta.url), "utf8");

    expect(source).toContain('topics.filter((topic) => topic.sourceDocumentId === "po-guide-part-i")');
		expect(source).toContain("const guideItems = guideTopics.flatMap");
    expect(source).not.toContain("Current-source boundary:");
    expect(source).not.toContain("View syllabus topics");
    expect(source).not.toContain("Complete visual exam sheet");
  });
});
