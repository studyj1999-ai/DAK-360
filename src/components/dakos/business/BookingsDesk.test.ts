import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const desk = readFileSync(new URL("./BookingsDesk.tsx", import.meta.url), "utf8");
const ippb = readFileSync(new URL("./IppbDesk.tsx", import.meta.url), "utf8");
const business = readFileSync(new URL("../BusinessWorkspace.tsx", import.meta.url), "utf8");
const finder = readFileSync(new URL("../BookingRateFinder.tsx", import.meta.url), "utf8");
const sender = readFileSync(new URL("../SendChecker.tsx", import.meta.url), "utf8");
const customs = readFileSync(new URL("../CustomsDeskGuide.tsx", import.meta.url), "utf8");
const clock = readFileSync(new URL("../DeliveryClockGuide.tsx", import.meta.url), "utf8");
const study = readFileSync(new URL("../StudyExpand.tsx", import.meta.url), "utf8");
const decoder = readFileSync(new URL("../ArticleDecoder.tsx", import.meta.url), "utf8");

describe("Business · Article & Bookings — a separate file inside Business", () => {
  it("Business routes the bookings feature to its own desk file", () => {
    expect(business).toContain('import BookingsDesk from "./business/BookingsDesk"');
    expect(business).toContain('{ id: "bookings", label: "Article & Bookings"');
    expect(business).toContain('{feature === "bookings" && <BookingsDesk onBack={() => setFeature("home")} />}');
    // The old flat articles mount is gone — the desk owns the tools now.
    expect(business).not.toContain('id: "articles"');
    expect(business).not.toContain("{feature === \"articles\" && <BookingRateFinder />}");
  });

  it("mounts the working tools — booking rates and the send checker", () => {
    expect(desk).toContain('<BookingRateFinder />');
    expect(desk).toContain('<BookingRateFinder focus="items" />');
    expect(desk).toContain('id: "rates"');
    expect(desk).toContain('id: "items"');
    // The engine itself is untouched.
    expect(finder).toContain("quoteBooking");
    expect(finder).toContain("DESK_ROWS");
    expect(finder).toContain("BookingTypePanel");
    expect(finder).toContain("aria-expanded");
    expect(finder).toContain("weightChips");
    expect(finder).toContain("Letter Card");
    expect(finder).toContain("Post Card");
    expect(finder).toContain('<SendChecker />');
  });

  it("customs lives in the bookings desk only — nowhere else in Business", () => {
    expect(desk).toContain('id: "customs"');
    expect(desk).toContain("{tool === \"customs\" && <CustomsDeskGuide />}");
    expect(customs).toContain("Honest corner");
    expect(customs).toContain("Exam corner");
    // Not in the IPPB file, not a Business feature of its own.
    expect(ippb).not.toContain("CustomsDeskGuide");
    expect(business).not.toContain("<CustomsDeskGuide />");
  });

  it("the delivery clock stays with the booked articles", () => {
    expect(desk).toContain('id: "clock"');
    expect(desk).toContain("{tool === \"clock\" && <DeliveryClockGuide />}");
    expect(clock).toContain("24 Speed Post");
    expect(clock).toContain("money-back");
  });

  it("the desk home is a small-card grid — icon and label only", () => {
    expect(desk).toContain("grid grid-cols-4 gap-1.5");
    expect(desk).toContain("h-8 w-8 rounded-lg");
    expect(desk).toContain("text-[9px] font-bold");
    expect(desk).not.toContain("desc:");
  });

  it("the desk carries its own back road to the Business tool list", () => {
    expect(desk).toContain("onBack: () => void");
    expect(desk).toContain("<button onClick={onBack}");
    expect(desk).toContain("All business tools");
    expect(desk).toContain('openTool("home")');
  });
});

describe("Send Checker — the item list & prohibited list, expandable", () => {
  it("lives inside the booking desk as an expandable rule book", () => {
    expect(finder).toContain("What can you post?");
    expect(finder).toContain("the item list & the prohibited list");
    expect(desk).toContain('<BookingRateFinder focus="items" />');
  });

  it("carries the three-way verdict system with routes, unfolded on tap", () => {
    expect(sender).toContain('"allowed"');
    expect(sender).toContain('"restricted"');
    expect(sender).toContain('"prohibited"');
    expect(sender).toContain("The route:");
    expect(sender).toContain("verdictFilter");
    expect(sender).toContain("aria-expanded");
    expect(sender).toContain("ChevronDown");
  });

  it("drops the search box — the browse is the whole interface", () => {
    expect(sender).not.toContain("<Input");
    expect(sender).not.toContain('placeholder="Search');
    expect(sender).not.toContain("setQuery");
    expect(sender).toContain("browse the mail rules at a glance");
  });

  it("teaches the classic prohibitions correctly", () => {
    expect(sender).toContain("Cash / currency notes");
    expect(sender).toContain("route for money is a Money Order");
    expect(sender).toContain("Explosives & fireworks");
    expect(sender).toContain("Narcotic drugs");
    expect(sender).toContain("corrosive");
    expect(sender).toContain("Gold & jewellery");
    expect(sender).toContain("insured");
    expect(sender).toContain("Live animals");
    expect(sender).toContain("bees");
    expect(sender).toContain("rule book");
  });
});

describe("The guide pair — one anatomy, two desks", () => {
  it("both guides follow the DAK-360 guide anatomy — hero, honest corner, exam corner, verify footer", () => {
    for (const src of [clock, customs]) {
      expect(src).toContain("bg-gradient-to-br");
      expect(src).toContain("Honest corner");
      expect(src).toContain("Exam corner");
      expect(src).toContain("Our own summary for orientation");
      expect(src).toContain("dak-glow");
    }
  });

  it("both guides point their exam facts at the Academy drills", () => {
    expect(clock).toContain("Drill these in the Academy exam practice — 24/48 Speed Post facts");
    expect(customs).toContain("Drill these in the Academy exam practice — foreign-post facts");
  });
});

describe("Expanded study — every explaining feature unfolds on tap", () => {
  it("the shared pattern exists and is honest about being optional depth", () => {
    expect(study).toContain("tap any topic and the full study unfolds in place");
    expect(study).toContain("aria-expanded");
  });

  it("every guide and knowledge tool carries the expanded-study block", () => {
    for (const src of [decoder, sender, clock, customs]) {
      expect(src).toContain("StudyExpand");
      expect(src).toContain('topics={[');
    }
    // Each brings real depth, not empty shells.
    expect(decoder).toContain("The check digit — catch a typo before the counter does");
    expect(sender).toContain("Why the mail bag is so strict");
    expect(clock).toContain("How a delivery date becomes a promise");
    expect(customs).toContain("Inside the Foreign Post Office");
  });
});
