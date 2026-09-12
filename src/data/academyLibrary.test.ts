import { describe, expect, it } from "vitest";
import { academyChapters } from "./academyChapters";
import {
  academyBooks,
  academyLibraryStats,
  bookStats,
  chapterReadingMinutes,
  findBookOfChapter,
  nextChapter,
  previousChapter,
  searchChapters,
} from "./academyLibrary";

describe("academy library data — built manual by manual", () => {
  it("organizes all chapters into exactly four books", () => {
    expect(academyBooks).toHaveLength(4);
    expect(academyBooks.map((b) => b.shortTitle)).toEqual(["PO Guide I", "POSB Schemes", "RMS Network", "Postmen & Delivery"]);
    const collected = academyBooks.flatMap((b) => b.chapters.map((c) => c.id));
    expect(collected).toHaveLength(academyChapters.length);
    expect(new Set(collected).size).toBe(collected.length);
  });

  it("places every chapter in exactly one book", () => {
    for (const chapter of academyChapters) {
      const owners = academyBooks.filter((b) => b.chapters.some((c) => c.id === chapter.id));
      expect(owners, chapter.id).toHaveLength(1);
      expect(findBookOfChapter(chapter.id)?.id).toBe(owners[0].id);
    }
  });

  it("includes the three manual chapters and the six syllabus-gap chapters", () => {
    expect(academyChapters.map((c) => c.id)).toContain("ch-25-mail-bags-transit-network");
    expect(academyChapters.map((c) => c.id)).toContain("ch-26-head-postman-postman-book");
    expect(academyChapters.map((c) => c.id)).toContain("ch-27-letterbox-beat-village-postman");
    expect(academyChapters.map((c) => c.id)).toContain("ch-28-business-hours-night-mobile-offices");
    expect(academyChapters.map((c) => c.id)).toContain("ch-29-methods-of-address-certificate-of-posting");
    expect(academyChapters.map((c) => c.id)).toContain("ch-30-post-boxes-post-bags-window-delivery");
    expect(academyChapters.map((c) => c.id)).toContain("ch-31-official-postal-articles-service-stamps");
    expect(academyChapters.map((c) => c.id)).toContain("ch-32-prohibited-articles-complete-list");
    expect(academyChapters.map((c) => c.id)).toContain("ch-33-products-services-india-post");
    expect(academyChapters.map((c) => c.id)).toContain("ch-34-definitions-dictionary-vol5");
    expect(academyLibraryStats.chapters).toBeGreaterThanOrEqual(34);
  });

  it("keeps every chapter a complete lesson (all ten study parts present)", () => {
    for (const chapter of academyChapters) {
      expect(chapter.beginnerExplanation.length, `${chapter.id} beginner`).toBeGreaterThan(200);
      expect(chapter.whyThisTopicExists.length, `${chapter.id} why`).toBeGreaterThan(150);
      expect(chapter.realPostalExample.length, `${chapter.id} example`).toBeGreaterThan(150);
      expect(chapter.visualWorkflow.length, `${chapter.id} workflow`).toBeGreaterThanOrEqual(5);
      expect(chapter.detailedExplanation.length, `${chapter.id} deep`).toBeGreaterThan(600);
      expect(chapter.importantRules.length, `${chapter.id} rules`).toBeGreaterThanOrEqual(3);
      expect(chapter.examFocus.length, `${chapter.id} focus`).toBeGreaterThanOrEqual(4);
      expect(chapter.pyqs.length, `${chapter.id} pyqs`).toBeGreaterThanOrEqual(2);
      expect(chapter.memoryTricks.length, `${chapter.id} tricks`).toBeGreaterThanOrEqual(3);
      expect(chapter.oneMinuteRevision.length, `${chapter.id} revision`).toBeGreaterThan(150);
      for (const rule of chapter.importantRules) {
        expect(rule.ruleNumber.length).toBeGreaterThan(3);
        expect(rule.plainExplanation.length).toBeGreaterThan(20);
        expect(rule.source.length).toBeGreaterThan(5);
      }
      for (const pyq of chapter.pyqs) {
        expect(pyq.question.length).toBeGreaterThanOrEqual(20);
        expect(pyq.answer.length).toBeGreaterThan(3);
        expect(pyq.explanation.length).toBeGreaterThan(30);
      }
    }
  });

  it("gives each book a distinct colorful palette and sane stats", () => {
    const gradients = academyBooks.map((b) => b.palette.gradient);
    expect(new Set(gradients).size).toBe(4);
    for (const book of academyBooks) {
      const stats = bookStats(book);
      expect(stats.chapters).toBe(book.chapters.length);
      expect(stats.rules).toBe(book.chapters.reduce((sum, c) => sum + c.importantRules.length, 0));
      expect(stats.pyqs).toBeGreaterThan(0);
      expect(stats.minutes).toBeGreaterThanOrEqual(stats.chapters * 3);
    }
    expect(bookStats(academyBooks[0]).chapters).toBe(16);
    expect(bookStats(academyBooks[1]).chapters).toBe(10);
    expect(bookStats(academyBooks[2]).chapters).toBe(5);
  });

  it("estimates a positive reading time for every chapter", () => {
    for (const chapter of academyChapters) {
      expect(chapterReadingMinutes(chapter)).toBeGreaterThanOrEqual(3);
    }
  });

  it("chains prev/next navigation across the whole library", () => {
    const first = academyBooks[0];
    expect(previousChapter(first, first.chapters[0].id)).toBeNull();

    const last = academyBooks[academyBooks.length - 1];
    const lastChapter = last.chapters[last.chapters.length - 1];
    expect(nextChapter(last, lastChapter.id)).toBeNull();

    // Last chapter of the RMS book rolls over into the Postmen book.
    const rms = academyBooks[2];
    const rmsLast = rms.chapters[rms.chapters.length - 1];
    const afterRms = nextChapter(rms, rmsLast.id);
    expect(afterRms?.book.id).toBe("book-postmen-delivery");
    expect(afterRms?.chapter.id).toBe(academyBooks[3].chapters[0].id);
  });

  it("finds chapters by postal words in the search", () => {
    expect(searchChapters("beat").length).toBeGreaterThan(0);
    expect(searchChapters("registration").length).toBeGreaterThan(0);
    expect(searchChapters("Sukanya").map((h) => h.chapter.id)).toContain("ch-19-sukanya-samriddhi-ssy");
    expect(searchChapters("night post office").map((h) => h.chapter.id)).toContain("ch-28-business-hours-night-mobile-offices");
    expect(searchChapters("post box").map((h) => h.chapter.id)).toContain("ch-30-post-boxes-post-bags-window-delivery");
    expect(searchChapters("service stamps").map((h) => h.chapter.id)).toContain("ch-31-official-postal-articles-service-stamps");
    expect(searchChapters("Speed Post").map((h) => h.chapter.id)).toContain("ch-33-products-services-india-post");
    expect(searchChapters("check-slip").map((h) => h.chapter.id)).toContain("ch-34-definitions-dictionary-vol5");
    expect(searchChapters("x")).toHaveLength(0);
  });
});
