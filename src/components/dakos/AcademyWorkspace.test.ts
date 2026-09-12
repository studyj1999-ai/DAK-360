import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const workspaceSource = readFileSync(new URL("./AcademyWorkspace.tsx", import.meta.url), "utf8");

describe("AcademyWorkspace — library-first local study home", () => {
  it("is fully local: no backend fetch, no Go study backend copy", () => {
    expect(workspaceSource).not.toContain("/api/v1");
    expect(workspaceSource).not.toContain("Go study backend");
    expect(workspaceSource).not.toContain("Loading Academy from the");
    expect(workspaceSource).not.toMatch(/academyApi|from "@\/lib\/academy"/);
  });

  it("drives the library → book → chapter study path plus syllabus and PYQ bank", () => {
    expect(workspaceSource).toContain('type View = "library" | "book" | "chapter" | "syllabus" | "pyqbank"');
    expect(workspaceSource).toContain("AcademyLibraryShelf");
    expect(workspaceSource).toContain("AcademyBookIndex");
    expect(workspaceSource).toContain("AcademyChapterReader");
    expect(workspaceSource).toContain("<SyllabusSheet />");
    expect(workspaceSource).toContain("<PyqBank");
  });

  it("describes the library as instant and manual-arranged", () => {
    expect(workspaceSource).toContain("academyWorkspaceLibraryDescription");
    expect(workspaceSource).toContain("opens instantly");
    expect(workspaceSource).toContain("manual by manual");
  });

  it("keeps reading progress on the device and restores where you left off", () => {
    expect(workspaceSource).toContain("useSyncExternalStore(subscribeAcademyProgress, loadProgress, getServerProgress)");
    expect(workspaceSource).toContain("setLastOpened");
    expect(workspaceSource).toContain("lastOpened={progress.last}");
  });
});
