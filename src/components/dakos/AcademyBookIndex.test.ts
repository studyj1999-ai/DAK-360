import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const indexSource = readFileSync(new URL("./AcademyBookIndex.tsx", import.meta.url), "utf8");

describe("AcademyBookIndex — one manual as a properly arranged book", () => {
  it("opens with a gradient cover banner and study stats", () => {
    expect(indexSource).toContain("${book.palette.gradient}");
    expect(indexSource).toContain("bookStats(book)");
    expect(indexSource).toContain("<CoverStat");
    expect(indexSource).toContain("What you will learn");
  });

  it("lists the chapters in reading order with per-chapter study meta", () => {
    expect(indexSource).toContain("Contents — read in order");
    expect(indexSource).toContain("chapterReadingMinutes(chapter)");
    expect(indexSource).toContain("{chapter.importantRules.length} rules");
    expect(indexSource).toContain("{chapter.pyqs.length} PYQs");
  });

  it("marks finished chapters with a read state and progress bar", () => {
    expect(indexSource).toContain("readChapterIds.includes(chapter.id)");
    expect(indexSource).toContain("CheckCircle2");
    expect(indexSource).toContain("{readInBook}/{stats.chapters} read");
  });

  it("keeps every action local — no backend fetches", () => {
    expect(indexSource).not.toContain("/api/v1");
    expect(indexSource).not.toMatch(/academyApi/);
  });
});
