import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./StudyExpand.tsx", import.meta.url), "utf8");

describe("StudyExpand — the shared click-to-expand study pattern", () => {
  it("offers collapsed summaries that unfold on click", () => {
    // The whole point: click → expanded studies in place.
    expect(source).toContain("Expanded study — tap to go deeper");
    expect(source).toContain("tap any topic and the full study unfolds in place");
    expect(source).toContain("aria-expanded={isOpen}");
    expect(source).toContain("onClick={() => toggle(i)}");
    expect(source).toContain("ChevronDown");
    expect(source).toContain("AnimatePresence");
  });

  it("teaches with heading-plus-body blocks under every topic", () => {
    expect(source).toContain("interface StudyTopic");
    expect(source).toContain("interface StudyBlock");
    expect(source).toContain("blocks.map");
  });

  it("carries the colour accents the guides use, with a safe default", () => {
    for (const accent of ["violet", "sky", "emerald", "rose", "amber", "indigo"]) {
      expect(source).toContain(`${accent}: {`);
    }
    expect(source).toContain("ACCENTS[accent] ?? ACCENTS.violet");
  });
});
