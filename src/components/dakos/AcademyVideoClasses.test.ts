import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { academyChapters } from "@/data/academyChapters";
import {
  demoVideoSets,
  durationMinutes,
  pyqVideoSets,
  videoChannel,
  videoClasses,
  videoCourseStats,
  videoUnits,
  youtubeWatchUrl,
} from "@/data/academyVideoClasses";

const pageSource = readFileSync(new URL("./AcademyVideoClasses.tsx", import.meta.url), "utf8");
const workspaceSource = readFileSync(new URL("./AcademyWorkspace.tsx", import.meta.url), "utf8");
const examHomeSource = readFileSync(new URL("./AcademyExamHome.tsx", import.meta.url), "utf8");

const VIDEO_ID_RE = /^[A-Za-z0-9_-]{11}$/;
const DURATION_RE = /^\d{1,2}:\d{2}(:\d{2})?$/;
const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{2B50}]/u;

describe("academyVideoClasses data — the YouTube study route", () => {
  it("carries the whole free course: 58 teaching classes and 66 PYQ videos", () => {
    expect(videoClasses).toHaveLength(58);
    // Class numbers run 1..58 in order — the teaching route.
    expect(videoClasses.map((v) => v.classNumber)).toEqual(
      Array.from({ length: 58 }, (_, i) => i + 1)
    );
    const pyqTotal = pyqVideoSets.reduce((sum, set) => sum + set.videos.length, 0);
    expect(pyqTotal).toBe(66);
    expect(videoCourseStats.totalVideos).toBe(58 + pyqTotal + demoVideoSets.reduce((s, d) => s + d.videos.length, 0));
  });

  it("has valid video ids, durations and watch URLs everywhere", () => {
    const all = [
      ...videoClasses,
      ...pyqVideoSets.flatMap((set) => set.videos),
      ...demoVideoSets.flatMap((set) => set.videos),
    ];
    expect(all.length).toBeGreaterThanOrEqual(145);
    for (const vc of all) {
      expect(VIDEO_ID_RE.test(vc.videoId), `bad video id: ${vc.videoId}`).toBe(true);
      expect(vc.title.length, `empty title: ${vc.videoId}`).toBeGreaterThan(3);
      expect(vc.topics.length).toBeGreaterThan(0);
      if (vc.duration) {
        expect(DURATION_RE.test(vc.duration), `bad duration: ${vc.duration}`).toBe(true);
        expect(durationMinutes(vc.duration)).toBeGreaterThan(0);
      }
    }
    expect(youtubeWatchUrl("abc123XYZ_-")).toBe("https://www.youtube.com/watch?v=abc123XYZ_-");
  });

  it("maps every teaching class onto a syllabus unit, in order", () => {
    const unitIds = new Set(videoUnits.map((u) => u.id));
    expect(videoUnits).toHaveLength(13);
    for (const vc of videoClasses) {
      expect(unitIds.has(vc.unitId), `class ${vc.classNumber} has no unit`).toBe(true);
    }
    // Every unit holds at least one class.
    for (const unit of videoUnits) {
      expect(
        videoClasses.some((vc) => vc.unitId === unit.id),
        `empty unit: ${unit.id}`
      ).toBe(true);
    }
    // The units cover the official syllabus topics by name.
    const allTopics = videoUnits.flatMap((u) => u.syllabusTopics);
    for (const official of [
      "Organisation of the Department",
      "Type of Post Offices",
      "Business Hours",
      "Payment of postage, stamps and stationery",
      "General rules as to packing, sealing and posting, including the manner of affixing postage stamps",
      "Methods of address",
      "Post boxes and Post bags",
      "Official postal articles",
      "Prohibited postal articles",
      "Definitions (Rules 1-57)",
      "Products and Services: Mails",
      "Products and Services: Banking and Remittances",
      "Products and Services: Insurance",
      "Products and Services: Business",
    ]) {
      expect(allTopics, `unit topic missing: ${official}`).toContain(official);
    }
  });

  it("links every chapter reference to a real Academy lesson", () => {
    const chapterIds = new Set(academyChapters.map((c) => c.id));
    let linked = 0;
    for (const vc of videoClasses) {
      for (const chapterId of vc.chapterIds) {
        expect(chapterIds.has(chapterId), `unknown chapter: ${chapterId}`).toBe(true);
      }
      if (vc.chapterIds.length > 0) linked += 1;
    }
    // The large majority of teaching classes carry in-app notes.
    expect(linked).toBeGreaterThanOrEqual(50);
  });

  it("groups the PYQ videos by exam year with real circles", () => {
    const years = pyqVideoSets.map((set) => set.year);
    expect(years).toEqual([2025, 2024, 2023, 2022, 2021]);
    const titles = pyqVideoSets.flatMap((set) => set.videos.map((v) => v.title));
    for (const circle of ["Punjab", "Rajasthan", "West Bengal", "Bihar", "Andhra Pradesh", "Assam", "Kerala", "Maharashtra", "Odisha", "Tamil Nadu", "Telangana"]) {
      expect(titles.some((t) => t.startsWith(circle)), `circle missing: ${circle}`).toBe(true);
    }
    expect(titles.some((t) => t.includes("mock test"))).toBe(true);
  });

  it("carries the demo sets — 2026 demos, eligibility overviews and PDF classes", () => {
    expect(demoVideoSets.map((d) => d.id)).toEqual(["demo-2026", "demo-eligibility", "demo-members"]);
    const pdfSet = demoVideoSets.find((d) => d.id === "demo-members");
    expect(pdfSet?.videos).toHaveLength(6);
    for (const vc of pdfSet?.videos ?? []) {
      expect((vc.pdfUrls?.length ?? 0)).toBeGreaterThan(0);
      expect(vc.pdfUrls?.every((p) => p.startsWith("https://"))).toBe(true);
    }
    expect(demoVideoSets.find((d) => d.id === "demo-2026")?.videos).toHaveLength(9);
    expect(demoVideoSets.find((d) => d.id === "demo-eligibility")?.videos).toHaveLength(6);
  });

  it("keeps the channel source links and no emoji anywhere", () => {
    expect(videoChannel.name).toBe("Postoffice Coaching");
    expect(videoChannel.handle).toBe("@postofficecoaching");
    expect(videoChannel.courseUrl).toContain("youtube.com/playlist?list=");
    expect(videoChannel.membersPlaylist).toContain("PLqm2ntwvQfWp1-WCW32vYFjQ4Ic6PHF-3");
    const all = [
      ...videoClasses,
      ...pyqVideoSets.flatMap((set) => set.videos),
      ...demoVideoSets.flatMap((set) => set.videos),
    ];
    for (const vc of all) {
      expect(EMOJI_RE.test(vc.title), `emoji in title: ${vc.title}`).toBe(false);
      expect(vc.topics.every((t) => !EMOJI_RE.test(t))).toBe(true);
    }
  });
});

describe("AcademyVideoClasses page — watch + readable notes", () => {
  it("renders the route as expandable units with thumbnails and watch links", () => {
    expect(pageSource).toContain("Watch the syllabus, read the notes");
    expect(pageSource).toContain("aria-expanded={open}");
    expect(pageSource).toContain("Expand all units");
    expect(pageSource).toContain("youtubeWatchUrl(vc.videoId)");
    expect(pageSource).toContain("i.ytimg.com/vi/");
    expect(pageSource).toContain('target="_blank"');
    expect(pageSource).toContain('rel="noopener noreferrer"');
  });

  it("gives every linked class a rich class-notes panel in clean typography", () => {
    expect(pageSource).toContain("Class notes — read before or after the video");
    expect(pageSource).toContain("The idea in plain words");
    expect(pageSource).toContain("Key rules to remember");
    expect(pageSource).toContain("In plain words — ");
    expect(pageSource).toContain("One-minute revision");
    expect(pageSource).toContain("Open the full lesson");
    // Reading typography: comfortable size and leading for study.
    expect(pageSource).toContain("text-[15px] font-medium leading-7");
    expect(pageSource).toContain("text-sm font-bold leading-6");
  });

  it("honestly explains the members-only playlist you shared", () => {
    expect(pageSource).toContain("About the playlist you shared");
    expect(pageSource).toContain("members-only course of 65 lessons");
    expect(pageSource).toContain("freely watchable classes");
  });

  it("stays fully local — no backend, no fetch", () => {
    expect(pageSource).not.toContain("/api/v1");
    expect(pageSource).not.toContain("fetch(");
  });
});

describe("Academy wiring — the video classes door", () => {
  it("opens the video classes view from the exam home door, carrying the exam track", () => {
    expect(workspaceSource).toContain('"videoclasses"');
    expect(workspaceSource).toContain('<AcademyVideoClasses examTrack={examTrack} onOpenChapter={openChapter} />');
    expect(workspaceSource).toContain('onOpenVideoClasses={() => setView("videoclasses")}');
    expect(examHomeSource).toContain("Video classes");
    expect(examHomeSource).toContain("onOpenVideoClasses");
    expect(examHomeSource).toContain("Watch + notes");
  });

  it("supports the videoclasses deep-link view", () => {
    expect(workspaceSource).toContain('"syllabus" | "pyqbank" | "videoclasses"');
    expect(workspaceSource).toContain('|| view === "videoclasses") setView("exam")');
  });

  it("gives PA/SA its own video route — the MTS course never opens inside it", () => {
    // The route is exam-wise: the PA/SA track renders its own syllabus topics.
    expect(pageSource).toContain("examTrack: ExamTrack;");
    expect(pageSource).toContain('examTrack.id === "pa-sa"');
    expect(pageSource).toContain("function PaSaVideoRoute(");
    expect(pageSource).toContain("function PaSaGroupCard(");
    expect(pageSource).toContain("{examTrack.shortLabel} — video classes");
    expect(pageSource).toContain("Nothing from the MTS · Postman · Mail Guard course is shown");
    // Every PA/SA topic row links straight to its YouTube class.
    expect(pageSource).toContain("encodeURIComponent(item.videoQuery)");
    expect(pageSource).toContain('aria-label={`Watch a YouTube class for ${item.label}`}');
    // The MTS route stays separate and complete.
    expect(pageSource).toContain("function MtsVideoRoute(");
    expect(pageSource).toContain("Watch the syllabus, read the notes");
  });
});
