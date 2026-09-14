import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const workspaceSource = readFileSync(new URL("./AcademyWorkspace.tsx", import.meta.url), "utf8");
const pickerSource = readFileSync(new URL("./AcademyExamPicker.tsx", import.meta.url), "utf8");
const examHomeSource = readFileSync(new URL("./AcademyExamHome.tsx", import.meta.url), "utf8");

describe("AcademyWorkspace — the exam-first study home", () => {
  it("is fully local: no backend fetch, no Go study backend copy", () => {
    expect(workspaceSource).not.toContain("/api/v1");
    expect(workspaceSource).not.toContain("Go study backend");
    expect(workspaceSource).not.toContain("Loading Academy from the");
    expect(workspaceSource).not.toMatch(/academyApi|from "@\/lib\/academy"/);
  });

  it("opens on the exam picker — the first thing in the Academy is the exams", () => {
    expect(workspaceSource).toContain('type View = "exams" | "exam" | "chapter" | "syllabus" | "pyqbank"');
    expect(workspaceSource).toContain('useState<View>(initialView ?? (deepChapter ? "chapter" : "exams"))');
    expect(workspaceSource).toContain("<AcademyExamPicker");
    expect(workspaceSource).toContain("<AcademyExamHome");
    expect(workspaceSource).toContain("<AcademyChapterReader");
    expect(workspaceSource).not.toContain("AcademyLibraryShelf");
    expect(workspaceSource).not.toContain("AcademyBookIndex");
  });

  it("arranges study pages exam-wise with a persisted track choice", () => {
    expect(workspaceSource).toContain("loadExamTrackId");
    expect(workspaceSource).toContain("dak360.academy.examTrack.v1");
    expect(workspaceSource).toContain("getExamTrack(examTrackId)");
    expect(workspaceSource).toContain("examTrack={examTrack}");
    expect(workspaceSource).toContain("onSelectExam={selectExam}");
    // The syllabus sheet renders the selected track's papers.
    expect(workspaceSource).toContain("examTrack.papers.map");
  });

  it("shows each exam's own PYQ bank — filtered by the track's exam codes", () => {
    expect(workspaceSource).toContain("<PyqBank examTrack={examTrack}");
    expect(workspaceSource).toContain("examTrack.pyqExamCodes.includes(entry.chapter.examCode)");
    expect(workspaceSource).toContain("{examTrack.shortLabel} — PYQ practice");
  });

  it("honours GlobalSearch deep links: a chapter opens its lesson, a view opens directly", () => {
    expect(workspaceSource).toContain("initialChapterId");
    expect(workspaceSource).toContain("initialView");
    expect(workspaceSource).toContain("findBookOfChapter(initialChapterId)");
    // A deep-linked chapter is recorded as last-opened for "Continue reading".
    expect(workspaceSource).toContain("setLastOpened(deepBook.id, deepChapter.id)");
  });

  it("describes the Academy as exam-first, instant and manual-arranged", () => {
    expect(workspaceSource).toContain("academyWorkspaceLibraryDescription");
    expect(workspaceSource).toContain("opens on the exam picker");
    expect(workspaceSource).toContain("opens instantly");
    expect(workspaceSource).toContain("paper by paper");
  });

  it("keeps reading progress on the device and restores where you left off", () => {
    expect(workspaceSource).toContain("useSyncExternalStore(subscribeAcademyProgress, loadProgress, getServerProgress)");
    expect(workspaceSource).toContain("setLastOpened");
    expect(workspaceSource).toContain("lastOpened={progress.last}");
  });
});

describe("AcademyExamPicker — the first screen of the Academy", () => {
  it("shows the exams and nothing else — clean, not confusing", () => {
    expect(pickerSource).toContain("Choose your exam");
    expect(pickerSource).toContain("examTracks.map");
    expect(pickerSource).toContain("Available now");
    expect(pickerSource).toContain("Coming soon");
    expect(pickerSource).toContain("onSelectExam(track.id)");
    // No library hero, no bookshelf on the picker.
    expect(pickerSource).not.toContain("The Academy Library");
  });

  it("keeps the picker local and instant", () => {
    expect(pickerSource).not.toContain("/api/v1");
    expect(pickerSource).not.toContain("fetch(");
  });
});

describe("AcademyExamHome — one exam, three things: materials, syllabus, PYQs", () => {
  it("arranges study materials paper by paper, grouped by manual", () => {
    expect(examHomeSource).toContain("Study materials");
    expect(examHomeSource).toContain("paperStudyGroups(track, paper)");
    expect(examHomeSource).toContain("examTrack.papers.map");
    expect(examHomeSource).toContain("From {group.book.title}");
    expect(examHomeSource).toContain("{chapter.paper}");
  });

  it("offers the syllabus and PYQ bank as the exam's two doors", () => {
    expect(examHomeSource).toContain("onOpenSyllabus");
    expect(examHomeSource).toContain("onOpenPyqBank");
    expect(examHomeSource).toContain("PYQ practice");
  });

  it("marks papers without manual chapters as practice-separately, honestly", () => {
    expect(examHomeSource).toContain("No manual chapters — practice separately");
  });

  it("shows continue reading with the paper the chapter serves", () => {
    expect(examHomeSource).toContain("Continue reading");
    expect(examHomeSource).toContain("lastChapter.paper");
    expect(examHomeSource).toContain("onResetProgress");
  });

  it("cross-references chapters the syllabus also asks in the other paper", () => {
    expect(examHomeSource).toContain("alsoAskedIn(chapter.id)");
    expect(examHomeSource).toContain("also in {alsoIn}");
  });

  it("stays fully local", () => {
    expect(examHomeSource).not.toContain("/api/v1");
    expect(examHomeSource).not.toContain("fetch(");
  });
});
