import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const citizen = readFileSync(new URL("./CitizenWorkspace.tsx", import.meta.url), "utf8");
const decoder = readFileSync(new URL("./ArticleDecoder.tsx", import.meta.url), "utf8");
const articleLib = readFileSync(new URL("../../lib/articleNumber.ts", import.meta.url), "utf8");
const sender = readFileSync(new URL("./SendChecker.tsx", import.meta.url), "utf8");
const clock = readFileSync(new URL("./DeliveryClockGuide.tsx", import.meta.url), "utf8");
const desk = readFileSync(new URL("./CustomsDeskGuide.tsx", import.meta.url), "utf8");
const health = readFileSync(new URL("./HealthCoverGuide.tsx", import.meta.url), "utf8");
const study = readFileSync(new URL("./StudyExpand.tsx", import.meta.url), "utf8");

describe("Citizen Desk — rewritten from scratch", () => {
  it("keeps the two flagship experiences mounted", () => {
    expect(citizen).toContain("Virtual Counter");
    expect(citizen).toContain('setFeature("counter")');
    expect(citizen).toContain("<CounterTrainer />");
    expect(citizen).toContain("Health Cover");
    expect(citizen).toContain("<HealthCoverGuide />");
  });

  it("mounts the knowledge tools — barcode scan and send checker", () => {
    expect(citizen).toContain("Barcode Scan");
    expect(citizen).toContain("<ArticleDecoder />");
    expect(citizen).toContain('{feature === "decode" && <ArticleDecoder />}');
    expect(citizen).toContain("Send Checker");
    expect(citizen).toContain("<SendChecker />");
    expect(citizen).toContain('{feature === "send" && <SendChecker />}');
  });

  it("mounts the 24/48 clock and the customs desk — the latest official data tiles", () => {
    expect(citizen).toContain("Delivery Clock");
    expect(citizen).toContain("<DeliveryClockGuide />");
    expect(citizen).toContain("Customs Desk");
    expect(citizen).toContain("<CustomsDeskGuide />");
    // Routed as real features, listed in the grid and the meta map.
    expect(citizen).toContain('{feature === "clock" && <DeliveryClockGuide />}');
    expect(citizen).toContain('{feature === "customs" && <CustomsDeskGuide />}');
    expect(citizen).toContain('id: "clock"');
    expect(citizen).toContain('id: "customs"');
    // The tiles say what they do — guarantee speed and the abroad checklist.
    expect(citizen).toContain("24 & 48-hr guaranteed Speed Post");
    expect(citizen).toContain("Send abroad — full checklist");
  });

  it("organises the desk into working sections with booking inside Citizen", () => {
    expect(citizen).toContain("Article & Booking");
    expect(citizen).toContain("Know the Post");
    expect(citizen).toContain('id: "booking"');
    expect(citizen).toContain("<BookingRateFinder />");
    expect(citizen).toContain("Scan barcode / QR — number shows on screen");
  });

  it("drops the unwanted static tiles — link-farm era is over", () => {
    // Track (thin link-out) → replaced by the decoder.
    expect(citizen).not.toContain("Track Your Article");
    expect(citizen).not.toContain("TrackArticle");
    // Service Guide (static one-liners) → covered by the counter + checker.
    expect(citizen).not.toContain("Service Guide");
    expect(citizen).not.toContain("ServiceGuide");
    // Static FAQ → DAK AI's job now.
    expect(citizen).not.toContain("FaqCenter");
    expect(citizen).not.toContain("FAQ Center");
    // Static grievance page → removed with its tile.
    expect(citizen).not.toContain("ComplaintAssistant");
    expect(citizen).not.toContain('label: "Grievance"');
  });

  it("keeps the live post-office lookup with its official-verification boundary", () => {
    expect(citizen).toContain('{feature === "find" && <PostOfficeLookup />}');
    expect(citizen).toContain("grid grid-cols-2 gap-2 sm:grid-cols-3");
    expect(citizen).not.toContain("open-meteo");
  });

  it("keeps the DAK AI hand-off", () => {
    expect(citizen).toContain('onNavigate("assistant")');
  });
});

describe("Barcode Scan — the number shows on screen", () => {
  it("scans live with the on-device detector and always offers manual entry", () => {
    expect(decoder).toContain("Barcode Scan");
    expect(decoder).toContain("The number on your screen");
    expect(decoder).toContain("BarcodeDetector");
    expect(decoder).toContain("getUserMedia");
    expect(decoder).toContain("Start scanning");
    expect(decoder).toContain("Or type the number");
    expect(decoder).toContain("Copy number");
    // Camera hygiene: the stream is stopped on unmount and on every hit.
    expect(decoder).toContain("getTracks().forEach((t) => t.stop())");
    expect(decoder).toContain("This session&apos;s scans");
  });

  it("keeps the UPU S10 anatomy in the shared library, not the component", () => {
    expect(decoder).toContain("service family");
    expect(decoder).toContain("serial number");
    expect(decoder).toContain("origin country");
    expect(decoder).toContain('from "@/lib/articleNumber"');
    expect(articleLib).toContain("Speed Post (EMS)");
    expect(articleLib).toContain("Registered Post");
    expect(articleLib).toContain("Parcel Post");
    // Honest framing of the delivery windows — window language stays honest
    // wherever it lives: lib notes and component note both.
    expect(articleLib).toContain("connectivity decide");
    expect(decoder).toContain("indicative");
    // Validation education, not just a green/red light.
    expect(articleLib).toContain("13 characters");
    expect(articleLib).toContain("2 letters + 9 digits + 2 letters");
    // The check digit — the typo catcher.
    expect(articleLib).toContain("s10CheckDigit");
    expect(decoder).toContain("Check digit");
    // The handoff to the official tracker.
    expect(articleLib).toContain("indiapost.gov.in");
  });

  it("classifies whatever the camera sees — postal, retail, payment, link", () => {
    expect(articleLib).toContain("classifyScannedText");
    expect(articleLib).toContain('"article" | "ean" | "upi" | "url" | "other"');
    expect(articleLib).toContain("Retail product barcode");
    expect(articleLib).toContain("UPI payment QR");
  });
});

describe("Send Checker — the postal rule book in one tap", () => {
  it("carries the three-way verdict system with routes", () => {
    expect(sender).toContain('"allowed"');
    expect(sender).toContain('"restricted"');
    expect(sender).toContain('"prohibited"');
    expect(sender).toContain("The route:");
    // The verdict chips stay as the browse control.
    expect(sender).toContain("verdictFilter");
  });

  it("drops the search box — the browse is the whole interface", () => {
    expect(sender).not.toContain("<Input");
    expect(sender).not.toContain('placeholder="Search');
    expect(sender).not.toContain("setQuery");
    expect(sender).toContain("browse the mail rules at a glance");
  });

  it("teaches the classic prohibitions correctly", () => {
    // Cash never travels in a letter — money goes by Money Order.
    expect(sender).toContain("Cash / currency notes");
    expect(sender).toContain("route for money is a Money Order");
    // Explosives, narcotics, corrosives — outright prohibited.
    expect(sender).toContain("Explosives & fireworks");
    expect(sender).toContain("Narcotic drugs");
    expect(sender).toContain("corrosive");
    // Valuables are conditional — insured, declared, never ordinary.
    expect(sender).toContain("Gold & jewellery");
    expect(sender).toContain("insured");
    // Live animals with the narrow exceptions.
    expect(sender).toContain("Live animals");
    expect(sender).toContain("bees");
    // Counter rule book keeps the final word.
    expect(sender).toContain("rule book");
  });
});

describe("The guide pair — one anatomy, two desks", () => {
  it("both guides follow the DAK-360 guide anatomy — hero, honest corner, exam corner, verify footer", () => {
    for (const src of [clock, desk]) {
      expect(src).toContain("bg-gradient-to-br");
      expect(src).toContain("Honest corner");
      expect(src).toContain("Exam corner");
      expect(src).toContain("Our own summary for orientation");
      expect(src).toContain("dak-glow");
    }
  });

  it("both guides feed the exam queue through the Virtual Counter", () => {
    expect(clock).toContain("24/48 Speed Post questions are now in the queue");
    expect(desk).toContain("foreign-post questions are now in the queue");
  });
});

describe("Expanded study — every explaining feature unfolds on tap", () => {
  it("the shared pattern exists and is honest about being optional depth", () => {
    expect(study).toContain("tap any topic and the full study unfolds in place");
    expect(study).toContain("aria-expanded");
  });

  it("every guide and knowledge tool carries the expanded-study block", () => {
    for (const src of [decoder, sender, clock, desk, health]) {
      expect(src).toContain("StudyExpand");
      expect(src).toContain('topics={[');
    }
    // Each brings real depth, not empty shells.
    expect(decoder).toContain("The check digit — catch a typo before the counter does");
    expect(sender).toContain("Why the mail bag is so strict");
    expect(clock).toContain("How a delivery date becomes a promise");
    expect(desk).toContain("Inside the Foreign Post Office");
    expect(health).toContain("Deductible math, worked out");
  });
});
