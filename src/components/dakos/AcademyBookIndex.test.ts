import { describe, expect, it } from "vitest";
import { academyBookIndexReaderSummary } from "./AcademyBookIndex";

describe("AcademyBookIndex", () => {
  it("describes the English-only official-first reader without a stale Hinglish claim", () => {
    expect(academyBookIndexReaderSummary).toContain("official source text first");
    expect(academyBookIndexReaderSummary).toContain("concise English notes");
    expect(academyBookIndexReaderSummary).not.toMatch(/Hinglish/i);
  });
});
