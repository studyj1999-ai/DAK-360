import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const workspaceSource = readFileSync(new URL("./AcademyWorkspace.tsx", import.meta.url), "utf8");

describe("AcademyWorkspace source-only learner path", () => {
  it("describes the study reader as official-text-only", () => {
    expect(workspaceSource).toContain("complete official source text in syllabus order");
    expect(workspaceSource).toContain("No assistant explanation");
    expect(workspaceSource).not.toMatch(/then an explanation|Hinglish explanation|Coaching module/i);
  });

  it("keeps verified PYQs separate from self-authored practice", () => {
    expect(workspaceSource).toContain("Verified PYQs");
    expect(workspaceSource).toContain("No self-authored practice question");
  });
});
