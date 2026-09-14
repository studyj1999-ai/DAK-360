import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const projectFile = (relativePath: string) =>
  readFileSync(path.join(process.cwd(), relativePath), "utf8");

describe("public DAK 360 brand contract", () => {
  it("uses DAK 360 in browser metadata and the installable-app manifest", () => {
    const layout = projectFile("src/app/layout.tsx");
    const manifest = JSON.parse(projectFile("public/manifest.json")) as {
      name: string;
      short_name: string;
      description: string;
    };

    expect(layout).toContain('title: "DAK 360 — Postal Knowledge, Services & Learning"');
    expect(manifest.name).toBe("DAK 360 — Postal Knowledge, Services & Learning");
    expect(manifest.short_name).toBe("DAK 360");
    expect(manifest.description).toContain("Postal Knowledge, Services & Learning");
  });

  it("does not reintroduce retired public-brand terminology in core public surfaces", () => {
    const sources = [
      projectFile("README.md"),
      projectFile("src/app/layout.tsx"),
      projectFile("public/manifest.json"),
      projectFile("src/app/page.tsx"),
      projectFile("src/components/dakos/DakOSLanding.tsx"),
    ].join("\n");

    expect(sources).not.toMatch(/DAK OS|Operating System|Digital Brain of India Post/i);
  });
});
