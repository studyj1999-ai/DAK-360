import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const bar = readFileSync(new URL("./BackBar.tsx", import.meta.url), "utf8");
const bookings = readFileSync(new URL("./business/BookingsDesk.tsx", import.meta.url), "utf8");
const business = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");
const academy = readFileSync(new URL("./AcademyWorkspace.tsx", import.meta.url), "utf8");
const calculators = readFileSync(new URL("./CalculatorsHub.tsx", import.meta.url), "utf8");
const circulars = readFileSync(new URL("./CircularIntelligence.tsx", import.meta.url), "utf8");
const calendar = readFileSync(new URL("./PostalCalendar.tsx", import.meta.url), "utf8");
const developer = readFileSync(new URL("./DeveloperConsole.tsx", import.meta.url), "utf8");
const ippb = readFileSync(new URL("./business/IppbDesk.tsx", import.meta.url), "utf8");
const settings = readFileSync(new URL("./SettingsPage.tsx", import.meta.url), "utf8");
const pincode = readFileSync(new URL("./PincodeFinderPage.tsx", import.meta.url), "utf8");
const barcode = readFileSync(new URL("./BarcodeFinderPage.tsx", import.meta.url), "utf8");
const notifications = readFileSync(new URL("./OfficialNotificationsPage.tsx", import.meta.url), "utf8");
const assistant = readFileSync(new URL("./DakAssistant.tsx", import.meta.url), "utf8");
const page = readFileSync(new URL("../../app/page.tsx", import.meta.url), "utf8");

describe("BackBar — the shared sticky back row", () => {
  it("pins flush under the app header, full-bleed over the content padding", () => {
    // Negative top/margins cancel the scroll container's p-4/lg:p-6 padding —
    // same proven pattern as the Academy chapter reader's sticky bar.
    expect(bar).toContain('className="sticky z-30 -top-4 -mx-4');
    expect(bar).toContain("lg:-top-6 lg:-mx-6");
    expect(bar).toContain("backdrop-blur");
    expect(bar).toContain("<ArrowLeft");
    expect(bar).toContain('aria-label={`Back to ${label}`}');
  });

  it("keeps the back affordance a real button with a plain-text label", () => {
    expect(bar).toContain("text-xs font-semibold");
    expect(bar).toContain("hover:text-foreground");
  });
});

describe("every tool gets a proper back option — pinned, one tap away", () => {
  it("each Bookings tool pins the way back to the tool list", () => {
    expect(bookings).toContain('<BackBar onBack={() => openTool("home")} label="All booking tools">');
    expect(bookings).not.toContain("All business tools");
    // The old static breadcrumb that scrolled out of sight is gone.
    expect(bookings).not.toContain('<div className="flex items-center gap-2">');
  });

  it("each Business tool pins the way back to the tool list — IPPB's duplicate static back is retired", () => {
    expect(business).toContain('<BackBar onBack={() => setFeature("home")} label="All tools">');
    expect(business).toContain('<IppbDesk />');
    expect(ippb).not.toContain("All business tools");
    expect(ippb).not.toContain("ArrowLeft");
  });

  it("Academy pins the back row on every non-picker view — chapters keep their own reading bar", () => {
    expect(academy).toContain('view !== "exams" && view !== "chapter"');
    expect(academy).toContain("<BackBar onBack={back} label={backLabel} />");
    // The old static back button is gone.
    expect(academy).not.toContain('className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold');
  });

  it("an active calculator pins the way back to the calculator grid", () => {
    expect(calculators).toContain("<BackBar");
    expect(calculators).toContain('label="Back to all calculators"');
  });
});

describe("hidden sections get a pinned road home", () => {
  it("circulars and calendar offer a pinned back to the Dashboard", () => {
    expect(circulars).toContain("onBack?: () => void;");
    expect(circulars).toContain('<BackBar onBack={onBack} label="Dashboard" />');
    expect(calendar).toContain("onBack?: () => void");
    expect(calendar).toContain('<BackBar onBack={onBack} label="Dashboard" />');
  });

  it("the developer console pins the way back to Settings on both its login gate and its body", () => {
    const bars = developer.match(/<BackBar onBack=\{onClose\} label="Settings" \/>/g) ?? [];
    expect(bars.length).toBe(2);
  });

  it("the app shell wires the back roads for all three hidden sections", () => {
    expect(page).toContain('<DeveloperConsole onClose={() => navigateTo("settings")} />');
    expect(page).toContain('<CircularIntelligence onXpEarn={addXp} onBack={() => navigateTo("dashboard")} />');
    expect(page).toContain('<PostalCalendar onBack={() => navigateTo("dashboard")} />');
  });
});

describe("every top-level feature gets a proper back row", () => {
  it("Settings pins the way back to the Dashboard — the missing one users hit", () => {
    expect(settings).toContain('onNavigate && <BackBar onBack={() => onNavigate("dashboard")} label="Dashboard" />');
  });

  it("Find Post Office, Barcode Finder and Notifications pin the way back", () => {
    for (const source of [pincode, barcode, notifications]) {
      expect(source).toContain('onBack?: () => void');
      expect(source).toContain('onBack && <BackBar onBack={onBack} label="Dashboard" />');
    }
    expect(page).toContain('<PincodeFinderPage onBack={() => navigateTo("dashboard")} />');
    expect(page).toContain('<BarcodeFinderPage onBack={() => navigateTo("dashboard")} />');
    expect(page).toContain('<OfficialNotificationsPage onBack={() => navigateTo("dashboard")} />');
  });

  it("the assistant closes through a proper back arrow labelled Back", () => {
    expect(assistant).toContain('aria-label="Back to dashboard"');
    expect(assistant).toContain("<ArrowLeft");
    expect(assistant).not.toContain("aria-label=\"Close chat\"");
  });
});
