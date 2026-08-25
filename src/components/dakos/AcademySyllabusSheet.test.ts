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
      "Data entry of 600 key depressions (±5%)",
    ]) {
      expect(source).toContain(expected);
    }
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
