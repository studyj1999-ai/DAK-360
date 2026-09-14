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

  it("keeps the landing a lean entrance door and leaves detailed Academy source-order claims inside the Academy workspace", () => {
    // The intro page is intentionally minimal: the classic animated hero,
    // the enter door, and the reference footer — no workspace feature cards.
    expect(landingSource).not.toContain("complete Guide or Manual source text presented once in source order");
    expect(landingSource).not.toContain("Each Guide or Manual fact is presented once");
    expect(landingSource).not.toContain("Every service, one national platform");
    expect(landingSource).toContain("Enter the Dashboard");
    expect(landingSource).toContain('onNavigate("dashboard")');
  });
});
