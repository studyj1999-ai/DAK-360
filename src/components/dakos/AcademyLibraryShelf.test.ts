import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const shelfSource = readFileSync(new URL("./AcademyLibraryShelf.tsx", import.meta.url), "utf8");

describe("AcademyLibraryShelf — the colorful bookshelf home", () => {
  it("shows the four study books from the local library data", () => {
    expect(shelfSource).toContain("academyBooks");
    expect(shelfSource).toContain('const BOOK_ICONS = { guide: BookOpen, savings: PiggyBank, rail: Train, postman: Footprints }');
    expect(shelfSource).toContain('bg-gradient-to-br ${book.palette.gradient}');
    expect(shelfSource).not.toContain("/api/v1");
  });

  it("offers continue reading with a library progress bar", () => {
    expect(shelfSource).toContain("Continue reading");
    expect(shelfSource).toContain("Library progress");
    expect(shelfSource).toContain("readCount");
    expect(shelfSource).toContain("overallProgress");
  });

  it("searches every chapter across books and opens the hit directly", () => {
    expect(shelfSource).toContain("searchChapters(query)");
    expect(shelfSource).toContain("Search every chapter");
    expect(shelfSource).toContain("onOpenChapter(book, chapter)");
  });

  it("exposes quick doors to the exam pattern sheet and the PYQ bank", () => {
    expect(shelfSource).toContain("Exam pattern");
    expect(shelfSource).toContain("&amp; syllabus");
    expect(shelfSource).toContain("PYQ bank");
    expect(shelfSource).toContain("onOpenSyllabus");
    expect(shelfSource).toContain("onOpenPyqBank");
  });

  it("offers the exam-wise track selector — MTS/PM/MG active, PA/SA coming soon", () => {
    expect(shelfSource).toContain("examTracks");
    expect(shelfSource).toContain("Your exam track");
    expect(shelfSource).toContain("Available now");
    expect(shelfSource).toContain("Coming soon");
    expect(shelfSource).toContain("onSelectExamTrack(track.id)");
    expect(shelfSource).toContain("trackBooks.map((book)");
    // The bookshelf shows the selected track's books, not a hardcoded list.
    expect(shelfSource).not.toContain("academyBooks.map((book)");
  });

  it("shows an honest under-construction panel with usable books for the PA/SA track", () => {
    expect(shelfSource).toContain("comingSoon");
    expect(shelfSource).toContain("Track under construction");
    expect(shelfSource).toContain("content building next");
    expect(shelfSource).toContain("Usable today — these books cover the PA/SA postal-knowledge portion");
    expect(shelfSource).toContain("View the PA/SA syllabus");
    expect(shelfSource).toContain('onSelectExamTrack("mts-pm-mg")');
    // Search and quick doors stay active-track only.
    expect(shelfSource).toContain("!comingSoon && (");
  });
});
