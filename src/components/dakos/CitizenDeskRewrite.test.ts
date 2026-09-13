import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const citizen = readFileSync(new URL("./CitizenWorkspace.tsx", import.meta.url), "utf8");
const decoder = readFileSync(new URL("./ArticleDecoder.tsx", import.meta.url), "utf8");
const sender = readFileSync(new URL("./SendChecker.tsx", import.meta.url), "utf8");
const clock = readFileSync(new URL("./DeliveryClockGuide.tsx", import.meta.url), "utf8");
const desk = readFileSync(new URL("./CustomsDeskGuide.tsx", import.meta.url), "utf8");

describe("Citizen Desk — rewritten from scratch", () => {
  it("keeps the two flagship experiences mounted", () => {
    expect(citizen).toContain("Virtual Counter");
    expect(citizen).toContain('setFeature("counter")');
    expect(citizen).toContain("<CounterTrainer />");
    expect(citizen).toContain("Health Cover");
    expect(citizen).toContain("<HealthCoverGuide />");
  });

  it("mounts the two new knowledge tools — decoder and send checker", () => {
    expect(citizen).toContain("Article Decoder");
    expect(citizen).toContain("<ArticleDecoder />");
    expect(citizen).toContain("Send Checker");
    expect(citizen).toContain("<SendChecker />");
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
    expect(citizen).toContain("https://www.indiapost.gov.in/locate-postoffice");
    expect(citizen).toContain("not presented as an official India Post API response");
    expect(citizen).toContain("grid grid-cols-2 gap-2 sm:grid-cols-3");
    expect(citizen).not.toContain("open-meteo");
  });

  it("keeps the booking-rates deep link and the DAK AI hand-off", () => {
    expect(citizen).toContain("Booking Rates");
    expect(citizen).toContain("Current verified tariffs");
    expect(citizen).toContain('onClick={onOpenBooking}');
    expect(citizen).toContain('onNavigate("assistant")');
  });
});

describe("Article Decoder — reads article numbers like a clerk", () => {
  it("knows the UPU S10 anatomy and the common India Post families", () => {
    expect(decoder).toContain("service family");
    expect(decoder).toContain("serial number");
    expect(decoder).toContain("origin country");
    expect(decoder).toContain("Speed Post (EMS)");
    expect(decoder).toContain("Registered Post");
    expect(decoder).toContain("Parcel Post");
    // Honest framing of the delivery windows.
    expect(decoder).toContain("indicative");
    expect(decoder).toContain("connectivity decide");
    // Validation education, not just a green/red light.
    expect(decoder).toContain("13 characters");
    expect(decoder).toContain("2 letters + 9 digits + 2 letters");
    // The handoff to the official tracker.
    expect(decoder).toContain("indiapost.gov.in");
  });
});

describe("Send Checker — the postal rule book in one tap", () => {
  it("carries the three-way verdict system with routes", () => {
    expect(sender).toContain('"allowed"');
    expect(sender).toContain('"restricted"');
    expect(sender).toContain('"prohibited"');
    expect(sender).toContain("The route:");
    // Search + filter affordances.
    expect(sender).toContain("Search — cash, gold, liquids");
    expect(sender).toContain("verdictFilter");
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
