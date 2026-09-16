import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const desk = readFileSync(new URL("./BookingsDesk.tsx", import.meta.url), "utf8");
const sendDesk = readFileSync(new URL("./SendDesk.tsx", import.meta.url), "utf8");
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

  it("mounts the working tools — booking rates and the send checker as separate pages", () => {
    expect(desk).toContain('import SendDesk from "./SendDesk"');
    expect(desk).toContain('<BookingRateFinder />');
    expect(desk).toContain('<SendDesk />');
    expect(desk).toContain('id: "rates"');
    expect(desk).toContain('id: "items"');
    // The two tools are no longer the same screen: the rates page prices, the
    // send desk carries the rules. No focus-prop scroll trick remains.
    expect(desk).not.toContain('focus="items"');
    expect(desk).not.toContain('<BookingRateFinder focus');
    // The engine itself is untouched.
    expect(finder).toContain("quoteBooking");
    expect(finder).toContain("DESK_ROWS");
    expect(finder).toContain("BookingTypePanel");
    expect(finder).toContain("aria-expanded");
    expect(finder).toContain("weightChips");
    expect(finder).toContain("Letter Card");
    expect(finder).toContain("Post Card");
    // The send rules moved to their own file.
    expect(sendDesk).toContain('<SendChecker />');
  });

  it("splits the services: rates page prices only, send desk rules only", () => {
    // The rates page answers the price question and nothing else.
    expect(finder).toContain("Booking Rates — what does it cost?");
    expect(finder).not.toContain('<SendChecker />');
    expect(finder).not.toContain('PostOfficeLookup');
    expect(finder).not.toContain('INTL_LIVE_SERVICES');
    expect(finder).not.toContain("Sending abroad");
    // The send desk answers the rules question: item list, prohibited list,
    // international 2026 change and the counter finder.
    expect(sendDesk).toContain("Send Checker — can I post it, and how?");
    expect(sendDesk).toContain("SEND RULES · NOT PRICES");
    expect(sendDesk).toContain('<SendChecker />');
    expect(sendDesk).toContain("INTL_LIVE_SERVICES");
    expect(sendDesk).toContain("INTL_DISCONTINUED_SERVICES");
    expect(sendDesk).toContain("PostOfficeLookup");
    expect(sendDesk).toContain("Find post office");
    expect(sendDesk).not.toContain("quoteBooking");
    expect(sendDesk).not.toContain("DESK_ROWS");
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
  it("lives on its own send desk page, not inside the rate finder", () => {
    expect(sendDesk).toContain("The rules side of the desk");
    expect(sendDesk).toContain("Prices live in Booking Rates — rules live here");
    expect(sendDesk).toContain("<SendChecker />");
    expect(finder).not.toContain("<SendChecker />");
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
