import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { academyChapters } from "@/data/academyChapters";
import {
  examPapers,
  syllabusTopicCount,
  getExamTrack,
  paperLabel,
} from "@/data/academyLibrary";

const sheetSource = readFileSync(new URL("./AcademySyllabusSheet.tsx", import.meta.url), "utf8");

/** Every topic label of the official syllabus, word-for-word (pages 13-15 of 22). */
const OFFICIAL_PAPER1_GUIDE_TOPICS = [
  "Organisation of the Department",
  "Type of Post Offices",
  "Business Hours",
  "Payment of postage, stamps and stationery",
  "General rules as to packing, sealing and posting, including the manner of affixing postage stamps",
  "Methods of address",
  "Post boxes and Post bags",
  "Duties of Letter Box Peon",
  "Official postal articles",
  "Prohibited postal articles",
  "Products and Services: Mails, Banking and Remittances, Insurance, Stamps and Business",
];

const OFFICIAL_PAPER1_PARTB_TOPICS = [
  "Indian Geography",
  "Civics",
  "General Knowledge",
  "Indian culture and freedom struggle",
  "Ethics and morale study",
  "BODMAS: brackets, orders, division, multiplication, addition and subtraction",
  "Percentage",
  "Profit and loss",
  "Simple interest",
  "Average",
  "Time and work",
  "Time and distance",
  "Unitary method",
];

const OFFICIAL_PAPER2_GUIDE_TOPICS = [
  "Delivery of mails",
  "Refusal of article",
  "Payment of eMoney Order",
  "Redirection",
  "Instructions regarding address change",
  "Articles addressed to a deceased person",
  "Liability to detention of certain mails",
  "Facilities provided by Postman in rural areas",
];

const OFFICIAL_PAPER2_MANUAL6_TOPICS = [
  "Head Postman",
  "Knowledge of Postal Business",
  "Supply of forms to be carried out",
  "Sale of stamps",
  "Postman's Book",
  "Address to be noted on Postal Articles",
  "Damaged articles to be noticed",
  "Receipts for articles issued for delivery",
  "Book of receipts for intimations and notices delivery",
  "Instructions for delivery",
  "Realization of postage before delivery",
  "Receipts of addresses for registered articles",
  "Delivery to illiterate addressees and Pardanashin women",
  "Delivery of insured articles addressed to minors",
  "Payment of e-Money Orders",
  "e-Money Orders addressed to minors",
  "Payment of e-MO and delivery of registered letters to lunatics",
  "Duties of Village Postman",
];

const OFFICIAL_PAPER2_MANUAL7_TOPICS = [
  "Stamps and Seals",
  "Portfolio and its contents",
  "Stationery",
  "Preparation of daily report",
  "Mail Abstract",
  "Exchange of Mails",
  "Cage TB",
  "Disposal of Mails addressed to a section or a mail office",
  "Closing of transit bags",
  "Duties and responsibilities of Mail Guard / Agent",
  "Final duties before quitting Van or office",
  "'A' order and 'B' order",
];

const OFFICIAL_PAPER3_TOPICS = [
  "English to local-language translation — 15 MCQs",
  "Local-language to English translation — 15 MCQs",
  "Letter writing in local language (40-50 words)",
  "Paragraph / short essay in local language",
  "English comprehension",
  "Letter writing in English",
];

const ALL_OFFICIAL_TOPICS = [
  ...OFFICIAL_PAPER1_GUIDE_TOPICS,
  ...OFFICIAL_PAPER1_PARTB_TOPICS,
  ...OFFICIAL_PAPER2_GUIDE_TOPICS,
  ...OFFICIAL_PAPER2_MANUAL6_TOPICS,
  ...OFFICIAL_PAPER2_MANUAL7_TOPICS,
  ...OFFICIAL_PAPER3_TOPICS,
];

function allTopics() {
  return examPapers.flatMap((paper) => paper.groups.flatMap((group) => group.items.map((item) => item.label)));
}

describe("Academy syllabus sheet — not a single topic missed", () => {
  it("lists every official syllabus topic word-for-word", () => {
    const listed = allTopics();
    for (const topic of ALL_OFFICIAL_TOPICS) {
      expect(listed, `missing official topic: ${topic}`).toContain(topic);
    }
    expect(listed.length).toBeGreaterThanOrEqual(ALL_OFFICIAL_TOPICS.length);
    expect(syllabusTopicCount(examPapers)).toBe(listed.length);
  });

  it("keeps the official paper structure — parts, groups, counts and sources", () => {
    const paper1 = examPapers.find((p) => p.code === "PAPER_I");
    expect(paper1?.parts?.map((part) => part.label)).toEqual([
      "Part A — Basic Postal Knowledge",
      "Part B — General Awareness & Basic Arithmetic",
    ]);
    expect(paper1?.parts?.[0].marks).toBe(60);
    expect(paper1?.parts?.[0].questions).toBe(30);
    expect(paper1?.parts?.[1].marks).toBe(40);
    expect(paper1?.parts?.[1].questions).toBe(20);

    // Group labels + question allocation follow the official extract.
    expect(paper1?.groups.map((g) => g.label)).toEqual([
      "Post Office Guide Part I",
      "Postal Manual Volume V",
      "General Awareness",
      "Basic Arithmetic",
    ]);
    expect(paper1?.groups.map((g) => g.questions)).toEqual([23, 7, 10, 10]);

    const paper2 = examPapers.find((p) => p.code === "PAPER_II");
    expect(paper2?.groups.map((g) => g.questions)).toEqual([5, 10, 10]);

    // Sources are named on every group.
    for (const paper of examPapers) {
      for (const group of paper.groups) {
        expect(group.source?.length, `${paper.code} ${group.label} source`).toBeGreaterThan(3);
      }
    }
  });

  it("locks the official marks, duration and question arithmetic", () => {
    const [p1, p2, p3, p4] = examPapers;
    expect(p1.marksNumeric).toBe(100);
    expect(p1.minutesNumeric).toBe(60);
    expect(p1.questionsNumeric).toBe(50);
    expect(p2.marksNumeric).toBe(50);
    expect(p2.minutesNumeric).toBe(30);
    expect(p2.questionsNumeric).toBe(25);
    expect(p3.marksNumeric).toBe(50);
    expect(p3.minutesNumeric).toBe(60);
    expect(p4.marksNumeric).toBe(25);
    expect(p4.minutesNumeric).toBe(15);

    // Totals: 225 marks, 165 minutes, 75 MCQs.
    expect(examPapers.reduce((sum, p) => sum + p.marksNumeric, 0)).toBe(225);
    expect(examPapers.reduce((sum, p) => sum + p.minutesNumeric, 0)).toBe(165);
    expect(examPapers.reduce((sum, p) => sum + (p.questionsNumeric ?? 0), 0)).toBe(75);

    // Paper III skills sum to the paper's 50 marks, in both variants.
    const general = p3.groups.find((g) => g.label === "General circles");
    const northEast = p3.groups.find((g) => g.label === "North-East circle exception");
    expect(general?.items.reduce((sum, item) => sum + (item.marks ?? 0), 0)).toBe(50);
    expect(northEast?.items.reduce((sum, item) => sum + (item.marks ?? 0), 0)).toBe(50);
  });

  it("resolves every topic lesson link to a real chapter on the shelf", () => {
    const chapterIds = new Set(academyChapters.map((c) => c.id));
    let linked = 0;
    for (const paper of examPapers) {
      for (const group of paper.groups) {
        for (const item of group.items) {
          for (const chapterId of item.chapterIds ?? []) {
            expect(chapterIds.has(chapterId), `unknown chapter link: ${chapterId}`).toBe(true);
            linked += 1;
          }
        }
      }
    }
    // A large share of the postal syllabus is genuinely taught by lessons.
    expect(linked).toBeGreaterThanOrEqual(40);
  });

  it("gives every postal topic a plain-English scope note", () => {
    for (const paper of examPapers) {
      for (const group of paper.groups) {
        for (const item of group.items) {
          // Every topic that has a lesson (or a marks weight) explains itself.
          if (item.chapterIds?.length || item.marks !== undefined) {
            expect(item.note?.length, `${item.label} note`).toBeGreaterThan(20);
          }
        }
      }
    }
    // Arithmetic and general-awareness topics carry their short notes too.
    const arith = examPapers[0].groups.find((g) => g.label === "Basic Arithmetic");
    expect(arith?.items.every((item) => (item.note?.length ?? 0) > 10)).toBe(true);
  });

  it("renders the syllabus as rich digital infographics with expandable groups", () => {
    // Infographic kit pieces drive the visuals.
    expect(sheetSource).toContain('from "@/components/dakos/infographics/InfographicKit"');
    expect(sheetSource).toContain("DonutChart");
    expect(sheetSource).toContain("HBarList");
    expect(sheetSource).toContain("ProcessFlow");
    expect(sheetSource).toContain("StatTile");
    expect(sheetSource).toContain("CountUp");
    // Groups expand on tap — the expandable-first pattern.
    expect(sheetSource).toContain("useState<Record<string, boolean>>");
    expect(sheetSource).toContain("aria-expanded={open}");
    expect(sheetSource).toContain("onToggleGroup");
    expect(sheetSource).toContain("Expand all groups");
    // Topics deep-link into the chapter lessons.
    expect(sheetSource).toContain("Open lesson · {book.shortTitle}");
    expect(sheetSource).toContain("onOpenChapter(book, chapter)");
    // Honest chips for topics without lessons.
    expect(sheetSource).toContain("From the syllabus — practice separately");
    // The skill-test band meter.
    expect(sheetSource).toContain("KeyDepressionMeter");
    expect(sheetSource).toContain("600");
    expect(sheetSource).toContain("570");
    expect(sheetSource).toContain("630");
    // Fully local.
    expect(sheetSource).not.toContain("/api/v1");
    expect(sheetSource).not.toContain("fetch(");
  });

  it("uses no emoji and keeps simple English", () => {
    const emoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u;
    expect(emoji.test(sheetSource)).toBe(false);
    for (const paper of examPapers) {
      for (const group of paper.groups) {
        for (const item of group.items) {
          expect(emoji.test(item.label), `emoji in ${item.label}`).toBe(false);
          expect(emoji.test(item.note ?? ""), `emoji in note of ${item.label}`).toBe(false);
        }
      }
    }
  });

  it("works for the PA/SA track too — the standing pattern renders, cycle dates removed, notes and YouTube classes in", () => {
    const track = getExamTrack("pa-sa");
    expect(syllabusTopicCount(track.papers)).toBeGreaterThan(0);
    expect(track.papers[0].marksNumeric).toBe(100);
    expect(track.papers[0].minutesNumeric).toBe(120);
    expect(track.papers[0].questionsNumeric).toBe(100);
    expect(paperLabel("PAPER_I")).toBe("Paper I");

    // The DEST paper carries the 1000-key-depression band for PA/SA.
    const dest = track.papers.find((p) => p.code === "PAPER_III");
    expect(dest?.skillTest).toEqual({ target: 1000, low: 950, high: 1050 });

    // The passed cycle's date cards are gone — no notification, no exam-date strip.
    expect(sheetSource).not.toContain("NotificationDetails");
    expect(sheetSource).not.toContain("Official notification");
    expect(sheetSource).not.toContain("examTrack.notification");
    expect(sheetSource).not.toContain("21 June 2026");
    // The standing pattern facts card replaces the notification in full.
    expect(sheetSource).toContain("PatternFactsCard");
    expect(sheetSource).toContain("How the exam works — the standing pattern");
    expect(sheetSource).toContain("pattern.qualifyingPaper1.map");
    expect(sheetSource).toContain("pattern.selectionNotes.map");
    expect(sheetSource).toContain("No language paper — Paper II removed");
    // Every topic row offers its YouTube class.
    expect(sheetSource).toContain("item.videoQuery");
    expect(sheetSource).toContain("Watch on YouTube");
    expect(sheetSource).toContain("youtube.com/results?search_query=");
    // The skill meter is data-driven — one meter, two bands (600 MTS / 1000 PA-SA).
    expect(sheetSource).toContain("paper.skillTest");
    expect(sheetSource).toContain("KeyDepressionMeter target={paper.skillTest.target}");
    // Groups expand for both tracks — the button is not coming-soon gated.
    expect(sheetSource).not.toContain("{!comingSoon && (\n          <button\n            type=\"button\"\n            onClick={() => setAllGroups(!allOpen)}");
  });

  it("renders the PA/SA exam home without the passed cycle's date cards, honest materials panel intact", () => {
    const examHomeSource = readFileSync(new URL("./AcademyExamHome.tsx", import.meta.url), "utf8");
    // The notification card is gone — the exam day has passed.
    expect(examHomeSource).not.toContain("examTrack.notification");
    expect(examHomeSource).not.toContain("Official notification");
    expect(examHomeSource).not.toContain("21 June 2026");
    // The honest materials story continues, now gradual.
    expect(examHomeSource).toContain("PA/SA study materials being added gradually");
    expect(examHomeSource).toContain("Nothing is borrowed from another exam");
    expect(examHomeSource).toContain("Switch to the complete track");
    expect(examHomeSource).toContain("every topic with a study note and a YouTube class");
  });
});
