import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const librarySource = readFileSync(new URL("./AcademyManualsLibrary.tsx", import.meta.url), "utf8");
const workspaceSource = readFileSync(new URL("./AcademyWorkspace.tsx", import.meta.url), "utf8");
const postalData = readFileSync(new URL("../../data/postalData.ts", import.meta.url), "utf8");

describe("Academy Manuals & Guides — the second lens", () => {
  it("states the two-lens contract and marks EXAM coverage explicitly", () => {
    expect(librarySource).toContain(
      "The complete official text, browsable as books. The EXAM tag marks exactly which sections the syllabus-scoped Study Material already covers."
    );
    expect(librarySource).not.toContain('title="EXAM"'); // badge is a styled span, not a titled control
    expect(librarySource).toContain("font-black uppercase tracking-wider text-emerald-700");
    expect(librarySource).toMatch(/>\s*EXAM\s*<\/span>/);
    expect(librarySource).toContain("not in the current exam syllabus");
    expect(librarySource).toContain("Open in Study Material");
  });

  it("maps the frontend manual catalog to backend source documents", () => {
    expect(librarySource).toContain('"po-guide-part-1": "po-guide-part-i"');
    expect(librarySource).toContain('"postal-manual-vol-v": "postal-manual-v"');
    expect(librarySource).toContain('"postal-manual-vol-vi": "postal-manual-vi-iii"');
    expect(librarySource).toContain('"postal-manual-vol-vii": "postal-manual-vii"');
  });

  it("loads official text lazily from the study backend and never paraphrases", () => {
    expect(librarySource).toContain(".getTopic(topicId)");
    expect(librarySource).toContain("officialExtract");
    expect(librarySource).toContain("The official text for this section is not yet published. Nothing is substituted for it.");
    expect(librarySource).not.toMatch(/coaching note|summary card|ai paraphrase/i);
  });

  it("browses the real manual catalog from postalData", () => {
    expect(postalData).toContain('id: "po-guide-part-1"');
    expect(postalData).toContain('id: "postal-manual-vol-vii"');
    expect(librarySource).toContain("postalManuals");
  });
});

describe("AcademyWorkspace — Manuals & Guides placement", () => {
  it("sits as a tab on the exam home, not a top-level nav item", () => {
    expect(workspaceSource).toContain('title="Manuals &amp; Guides"');
    expect(workspaceSource).toContain('openManuals');
    expect(workspaceSource).toContain('view === "manuals"');
    expect(workspaceSource).toContain('setView(topicOrigin === "manuals" ? "manuals" : "books")');
  });

  it("loads all topics once for the shelf and reuses the study reader for deep links", () => {
    expect(workspaceSource).toContain("academyApi.listTopics()");
    expect(workspaceSource).toContain('onOpenTopic={(topic) => openTopic(topic, "manuals")}');
    expect(workspaceSource).toContain("AcademyManualsLibrary");
  });
});
