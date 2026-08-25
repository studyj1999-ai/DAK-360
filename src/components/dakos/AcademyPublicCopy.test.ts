import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const dashboardSource = readFileSync(new URL("./DashboardHome.tsx", import.meta.url), "utf8");
const landingSource = readFileSync(new URL("./DakOSLanding.tsx", import.meta.url), "utf8");

describe("public Academy source-only copy", () => {
  it("does not promise practice or generic visual maps in routed Academy labels", () => {
    expect(dashboardSource).not.toContain('subtitle: "Official text, visual maps, Practice Questions"');
    expect(dashboardSource).not.toContain('label: "Practice Questions"');
    expect(dashboardSource).not.toContain('label: "Visual Study Maps"');
    expect(landingSource).not.toContain("visual study maps, and clearly labelled Practice Questions");
    expect(landingSource).not.toContain("before attempting Practice Questions");
  });

  it("states that source material is presented once in source order", () => {
    expect(dashboardSource).toContain("Official source text is shown once only");
    expect(landingSource).toContain("complete Guide or Manual source text presented once in source order");
    expect(landingSource).toContain("Each Guide or Manual fact is presented once");
  });
});
