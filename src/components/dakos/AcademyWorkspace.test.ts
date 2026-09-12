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
    expect(workspaceSource).toContain("<SyllabusSheet examTrack={examTrack}");
    expect(workspaceSource).toContain("<PyqBank");
  });

  it("arranges study pages exam-wise with a persisted track choice", () => {
    expect(workspaceSource).toContain("loadExamTrackId");
    expect(workspaceSource).toContain("dak360.academy.examTrack.v1");
    expect(workspaceSource).toContain("getExamTrack(examTrackId)");
    expect(workspaceSource).toContain("examTrack={examTrack}");
    expect(workspaceSource).toContain("trackBooks={trackBooks}");
    expect(workspaceSource).toContain("onSelectExamTrack={selectExamTrack}");
    // The active syllabus sheet renders the selected track's papers.
    expect(workspaceSource).toContain("examTrack.papers.map");
  });

  it("honours GlobalSearch deep links: a chapter opens its lesson, a view opens directly", () => {
    expect(workspaceSource).toContain("initialChapterId");
    expect(workspaceSource).toContain("initialView");
    expect(workspaceSource).toContain("findBookOfChapter(initialChapterId)");
    expect(workspaceSource).toContain('initialView ?? (deepChapter ? "chapter" : "library")');
    // A deep-linked chapter is recorded as last-opened for "Continue reading".
    expect(workspaceSource).toContain("setLastOpened(deepBook.id, deepChapter.id)");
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
