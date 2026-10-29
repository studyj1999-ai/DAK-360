import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const readerSource = readFileSync(new URL("./AcademyChapterReader.tsx", import.meta.url), "utf8");

describe("AcademyChapterReader — the complete colorful study lesson page", () => {
  it("arranges all ten study sections in teaching order", () => {
    expect(readerSource).toContain('label: "Start here"');
    expect(readerSource).toContain('label: "Why it exists"');
    expect(readerSource).toContain('label: "Real example"');
    expect(readerSource).toContain('label: "Workflow"');
    expect(readerSource).toContain('label: "Deep dive"');
    expect(readerSource).toContain('label: "Rules"');
    expect(readerSource).toContain('label: "Exam focus"');
    expect(readerSource).toContain('label: "PYQ practice"');
    expect(readerSource).toContain('label: "Memory tricks"');
    expect(readerSource).toContain('label: "One-minute revision"');
  });

  it("keeps the page properly aligned as a centered reading column", () => {
    expect(readerSource).toContain("mx-auto w-full max-w-3xl");
    expect(readerSource).toContain("space-y-10 sm:space-y-12");
    expect(readerSource).toContain("scroll-mt-24");
  });

  it("carries a solid sticky reading bar flush with the viewport top, with chapter position and mark-as-read", () => {
    expect(readerSource).toContain(
      'className="sticky z-30 -top-4 -mx-1 border-b border-border bg-background lg:-top-6"',
    );
    expect(readerSource).toContain("Mark read");
    expect(readerSource).toContain("Chapter {indexInBook + 1} of {totalInBook}");
  });

  it("renders the deep dive as book prose with a drop cap", () => {
    expect(readerSource).toContain("chapter.detailedExplanation.split(/\\n\\n+/)");
    expect(readerSource).toContain("first-letter:float-left");
    expect(readerSource).toContain("first-letter:text-4xl");
  });

  it("shows rules as quote + plain words + source, and PYQs with reveal", () => {
    expect(readerSource).toContain("In plain words");
    expect(readerSource).toContain("{rule.source}");
    expect(readerSource).toContain("Reveal answer");
    expect(readerSource).toContain("{pyq.explanation}");
  });

  it("closes with one-minute revision, continue CTA and track-scoped prev/next navigation", () => {
    expect(readerSource).toContain("60-second recap");
    expect(readerSource).toContain("Mark read & continue");
    expect(readerSource).toContain("Previous chapter");
    expect(readerSource).toContain("Next chapter");
    expect(readerSource).toContain("nextChapterInTrack(examTrack, chapter.id)");
    expect(readerSource).toContain("previousChapterInTrack(examTrack, chapter.id)");
  });

  it("tells the user which part of the exam the chapter serves", () => {
    expect(readerSource).toContain("const paperTag = examTrack.papers.length === 1 ? \"Part A\" : chapter.paper;");
    expect(readerSource).toContain("{paperTag} · {examTrack.shortLabel}");
    expect(readerSource).toContain("Also asked in {alsoIn}");
    expect(readerSource).toContain("examTrack.papers.length > 1 ? alsoAskedIn(chapter.id)");
    expect(readerSource).toContain("{paperTag} materials");
    expect(readerSource).toContain("onBackToMaterials");
  });

  it("renders the chapter as a colorful infographic lesson", () => {
    // Animated at-a-glance stat row right under the hero.
    expect(readerSource).toContain('from "@/components/dakos/infographics/InfographicKit"');
    expect(readerSource).toContain("StatTile");
    expect(readerSource).toContain('aria-label="Chapter at a glance"');
    // Numbered medallions on every rule card.
    expect(readerSource).toContain("const STEP_TINTS = [");
    expect(readerSource).toContain("{tint.badge}");
    // Sticky-note pinboard for memory tricks — pin, tilt and pastel tints.
    expect(readerSource).toContain("const TRICK_TINTS = [");
    expect(readerSource).toContain("hover:rotate-0");
    expect(readerSource).toContain("pt-6");
    // Numbered exam-focus targets and Q-numbered PYQ chips.
    expect(readerSource).toContain("from-red-500 to-rose-500");
    expect(readerSource).toContain("Q{i + 1}");
  });

  it("stays fully local — no backend dependency", () => {
    expect(readerSource).not.toContain("/api/v1");
    expect(readerSource).not.toMatch(/academyApi/);
  });
});
