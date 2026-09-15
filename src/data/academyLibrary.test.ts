import { describe, expect, it } from "vitest";
import { academyChapters } from "./academyChapters";
import {
  academyBooks,
  academyLibraryStats,
  alsoAskedIn,
  bookStats,
  chapterReadingMinutes,
  examPapers,
  examTracks,
  findBookOfChapter,
  getExamTrack,
  nextChapter,
  owningTrackOf,
  paperLabel,
  paperStudyGroups,
  previousChapter,
  searchChapters,
  syllabusTopicCount,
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

  it("arranges study pages exam-wise: MTS/PM/MG active, PA/SA coming next", () => {
    expect(examTracks).toHaveLength(2);

    const active = examTracks.find((t) => t.id === "mts-pm-mg");
    expect(active?.status).toBe("active");
    expect(active?.bookIds).toEqual(academyBooks.map((b) => b.id));
    expect(active?.papers).toBe(examPapers); // all four official papers
    expect(active?.pyqExamCodes).toContain("MTS");
    expect(active?.pyqExamCodes).toContain("POSTMAN_MG");

    const paSa = examTracks.find((t) => t.id === "pa-sa");
    expect(paSa?.status).toBe("coming-soon");
    // The official 2026 pattern: Paper I + the qualifying DEST.
    expect(paSa?.papers).toHaveLength(2);
    expect(paSa?.papers[0].marks).toContain("100 questions");
    expect(paSa?.papers[0].minutesNumeric).toBe(120);
    expect(paSa?.papers[0].marksNumeric).toBe(100);
    expect(paSa?.papers[1].code).toBe("PAPER_III");
    expect(paSa?.papers[1].title).toContain("Data Entry Skill Test");
    expect(paSa?.papers[1].marksNumeric).toBe(25);
    expect(paSa?.papers[1].skillTest).toEqual({ target: 1000, low: 950, high: 1050 });
    // PA/SA study materials are NOT added yet — the track owns no books and
    // never borrows chapters from the MTS/PM/MG shelf.
    expect(paSa?.bookIds).toEqual([]);
  });

  it("carries the standing PA/SA LDCE pattern facts — and no cycle notification (the 2026 exam has passed)", () => {
    const paSa = examTracks.find((t) => t.id === "pa-sa");
    const p = paSa?.pattern;
    expect(p).toBeDefined();
    // The date-bound notification is gone — no exam date, apply-by, schedule,
    // centres, eligibility or vacancies remain on the track.
    expect((paSa as unknown as { notification?: unknown }).notification ?? null).toBeNull();
    // No language paper — the standing Paper II removal.
    expect(p?.noLanguagePaper).toContain("29-05-2024");
    expect(p?.noLanguagePaper).toContain("no language paper");
    // Qualifying marks for Paper I and the DEST.
    expect(p?.qualifyingPaper1.find((q) => q.category === "SC / ST")?.marks).toContain("33%");
    expect(p?.qualifyingPaper1.find((q) => q.category === "Others")?.marks).toContain("40%");
    expect(p?.qualifyingDest.find((q) => q.category === "Gen / OBC / EWS")?.marks).toBe("75%");
    // The selection rules.
    expect(p?.selectionNotes.some((s) => s.includes("three times"))).toBe(true);
    expect(p?.selectionNotes.some((s) => s.includes("never added to the merit"))).toBe(true);
    // The standing Directorate-letter sources.
    expect(p?.sources.length).toBeGreaterThanOrEqual(4);
    expect(p?.sources.some((s) => s.includes("17-08/2018-SPB-I"))).toBe(true);
  });

  it("lists every official PA/SA LDCE topic word-for-word from the notification", () => {
    const paSa = examTracks.find((t) => t.id === "pa-sa");
    const topics = (paSa?.papers ?? []).flatMap((p) => p.groups.flatMap((g) => g.items.map((i) => i.label)));
    const officialTopics = [
      "Post Office Guide Part I (except Telegraphic Money Order)",
      "Post Office Guide Part II (except British and Irish Postal Orders)",
      "Basic terminologies related to IT",
      "Modernisation project of Department of Posts",
      "Products and Services: Mails, Banking & Remittances, Insurance, Stamps and Business (Reference: India Post Website)",
      "Postal Manual Volume VI – Part I",
      "Postal Manual Volume VI – Part III (chapter I and II)",
      "Updated SB Orders issued by Directorate till 31st December of the preceding year in which exam is being conducted",
      "Postal Manual Volume VII",
      "Foreign Post Manual",
      "Indian Geography",
      "Civics",
      "General knowledge",
      "Indian culture & freedom struggle",
      "Ethics and morale study",
      "BODMAS: brackets, orders, division, multiplication, addition and subtraction",
      "Percentage",
      "Profit and loss",
      "Simple interest",
      "Average",
      "Time and work",
      "Time and distance",
      "Unitary method",
      "Reasoning and Analytical Ability (Non Verbal / Pictorial)",
      "Computer data entry for 15 minutes — 1000 key depressions",
    ];
    for (const topic of officialTopics) {
      expect(topics, `missing official PA/SA topic: ${topic}`).toContain(topic);
    }
    // Question arithmetic: Part A 10+10+10+10+5+5 and Part B 10+20+20 = 100.
    const paper1 = paSa?.papers[0];
    expect(paper1?.groups.map((g) => g.questions)).toEqual([10, 10, 10, 10, 5, 5, 10, 20, 20]);
    expect(paper1?.groups.reduce((sum, g) => sum + (g.questions ?? 0), 0)).toBe(100);
    expect(paper1?.parts?.map((part) => part.marks)).toEqual([50, 50]);
    expect(paper1?.parts?.reduce((sum, part) => sum + part.questions, 0)).toBe(100);
    // The PA/SA track borrows no lessons — topics carry no chapter links.
    expect(topics.length).toBeGreaterThanOrEqual(25);
    expect((paSa?.papers ?? []).every((p) => p.groups.every((g) => g.items.every((i) => !i.chapterIds)))).toBe(true);
    // Every PA/SA topic carries a full study note and a YouTube class query.
    const items = (paSa?.papers ?? []).flatMap((p) => p.groups.flatMap((g) => g.items));
    expect(items.length).toBe(25);
    expect(items.every((i) => (i.note ?? "").length >= 120)).toBe(true);
    expect(items.every((i) => (i.videoQuery ?? "").length >= 5)).toBe(true);
    expect(items.filter((i) => i.videoQuery).length).toBe(25);
  });

  it("resolves track ids safely, falling back to the first track", () => {
    expect(getExamTrack("mts-pm-mg").id).toBe("mts-pm-mg");
    expect(getExamTrack("pa-sa").id).toBe("pa-sa");
    expect(getExamTrack("nonsense").id).toBe("mts-pm-mg");
    expect(getExamTrack(null).id).toBe("mts-pm-mg");
    expect(getExamTrack(undefined).id).toBe("mts-pm-mg");
  });

  it("arranges study materials paper-wise: chapters grouped by their manual", () => {
    expect(paperLabel("PAPER_II")).toBe("Paper II");

    const mts = getExamTrack("mts-pm-mg");
    const paper1 = mts.papers.find((p) => p.code === "PAPER_I");
    const paper2 = mts.papers.find((p) => p.code === "PAPER_II");
    expect(paper1).toBeTruthy();
    expect(paper2).toBeTruthy();

    // Paper I: every chapter tagged "Paper I" of the track's books, grouped by manual.
    const paper1Groups = paperStudyGroups(mts, paper1!);
    const paper1Chapters = paper1Groups.flatMap((g) => g.chapters);
    expect(paper1Chapters).toHaveLength(academyChapters.filter((c) => c.paper === "Paper I").length);
    for (const group of paper1Groups) {
      for (const chapter of group.chapters) {
        expect(chapter.paper).toBe("Paper I");
        expect(group.book.chapters.some((c) => c.id === chapter.id)).toBe(true);
      }
    }

    // Paper II: tagged chapters plus the cross-referenced PO Guide delivery topics.
    const paper2Groups = paperStudyGroups(mts, paper2!);
    const paper2Ids = paper2Groups.flatMap((g) => g.chapters.map((c) => c.id));
    for (const id of ["ch-06-posting-and-delivery", "ch-07-redirection-and-return", "ch-10-money-order-service"]) {
      expect(paper2Ids).toContain(id);
    }
    const guideGroup = paper2Groups.find((g) => g.book.id === "book-po-guide-part-i");
    expect(guideGroup?.crossReferenced).toBe(true);
    // The tagged Paper II chapters (RMS + Postmen books) are also present.
    for (const chapter of academyChapters.filter((c) => c.paper === "Paper II")) {
      expect(paper2Ids).toContain(chapter.id);
    }

    // Papers III and IV have no manual chapters — grouped lists are empty.
    const paper3 = mts.papers.find((p) => p.code === "PAPER_III");
    const paper4 = mts.papers.find((p) => p.code === "PAPER_IV");
    expect(paperStudyGroups(mts, paper3!)).toHaveLength(0);
    expect(paperStudyGroups(mts, paper4!)).toHaveLength(0);

    // The PA/SA track owns no books — its single paper shows NO chapters
    // (MTS/PM/MG material must never appear inside it).
    const paSa = getExamTrack("pa-sa");
    expect(paperStudyGroups(paSa, paSa.papers[0])).toHaveLength(0);
  });

  it("resolves chapters only under the track whose shelf owns their book", () => {
    // owningTrackOf maps every book to the MTS/PM/MG track (PA/SA owns nothing).
    for (const book of academyBooks) {
      expect(owningTrackOf(book.id)?.id).toBe("mts-pm-mg");
    }
    expect(owningTrackOf("book-po-guide-part-i")?.id).toBe("mts-pm-mg");
    expect(owningTrackOf("no-such-book")).toBeNull();
  });

  it("cross-references the PO Guide delivery topics into Paper II", () => {
    expect(alsoAskedIn("ch-06-posting-and-delivery")).toBe("Paper II");
    expect(alsoAskedIn("ch-07-redirection-and-return")).toBe("Paper II");
    expect(alsoAskedIn("ch-10-money-order-service")).toBe("Paper II");
    expect(alsoAskedIn("ch-01-organization-types-of-offices")).toBeNull();
  });

  it("carries the complete official syllabus sheet with topic-level detail", () => {
    // 70+ topic rows across the four papers, each with its exact label.
    expect(syllabusTopicCount(examPapers)).toBeGreaterThanOrEqual(70);
    // The postal-knowledge groups carry lesson links into the shelf chapters.
    const guide = examPapers[0].groups[0];
    expect(guide.items.every((item) => (item.chapterIds?.length ?? 0) > 0)).toBe(true);
    // General awareness and arithmetic honestly carry no chapter links.
    const ga = examPapers[0].groups.find((g) => g.label === "General Awareness");
    const arith = examPapers[0].groups.find((g) => g.label === "Basic Arithmetic");
    expect(ga?.items.every((item) => item.chapterIds === undefined)).toBe(true);
    expect(arith?.items.every((item) => item.chapterIds === undefined)).toBe(true);
    // Paper II groups all teach through manual chapters.
    const manual6 = examPapers[1].groups.find((g) => g.label === "Postal Manual Volume VI · Part III");
    const manual7 = examPapers[1].groups.find((g) => g.label === "Postal Manual Volume VII");
    expect(manual6?.items.every((item) => (item.chapterIds?.length ?? 0) > 0)).toBe(true);
    expect(manual7?.items.every((item) => (item.chapterIds?.length ?? 0) > 0)).toBe(true);
  });
});
