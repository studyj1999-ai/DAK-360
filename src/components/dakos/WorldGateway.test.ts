import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const readSource = (relativePath: string) =>
  readFileSync(new URL(relativePath, import.meta.url), "utf8");

describe("world gateway — the Enter moment", () => {
  it("opens the gateway on Enter and reveals the dashboard underneath the doors", () => {
    const page = readSource("../../app/page.tsx");
    const gateway = readSource("./WorldGateway.tsx");

    // Enter triggers the gateway instead of an instant jump.
    expect(page).toContain('if (s === "dashboard") setGateway(Date.now())');
    expect(page).toContain("<WorldGateway");
    expect(page).toContain('onReveal={() => navigateTo("dashboard")}');
    // Fresh mount per Enter — timelines never double-run.
    expect(page).toContain("key={gateway}");
    // The gateway sits above both shells so it survives the world switch.
    expect(page).toContain("{shell}");
  });

  it("carries the postal identity — same navy sky, gold seal, tricolor thread", () => {
    const gateway = readSource("./WorldGateway.tsx");

    // Doors keep the landing navy — the world continues, no hard jump.
    expect(gateway).toContain("#0A1F44");
    expect(gateway).toContain("#0B2A5B");
    // Gold postal seal + edges.
    expect(gateway).toContain("#F5C542");
    // Tricolor thread down the seam.
    expect(gateway).toContain("#FF9933");
    expect(gateway).toContain("#138808");
    // Reduced-motion visitors step straight through.
    expect(gateway).toContain("prefers-reduced-motion");
  });
});
