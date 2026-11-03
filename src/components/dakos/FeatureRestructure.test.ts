import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const page = readFileSync(new URL("../../app/page.tsx", import.meta.url), "utf8");
const dashboard = readFileSync(new URL("./DashboardHome.tsx", import.meta.url), "utf8");
const landing = readFileSync(new URL("./DakOSLanding.tsx", import.meta.url), "utf8");
const search = readFileSync(new URL("./GlobalSearch.tsx", import.meta.url), "utf8");
const pincodePage = readFileSync(new URL("./PincodeFinderPage.tsx", import.meta.url), "utf8");
const barcodePage = readFileSync(new URL("./BarcodeFinderPage.tsx", import.meta.url), "utf8");
const notificationsPage = readFileSync(new URL("./OfficialNotificationsPage.tsx", import.meta.url), "utf8");
const lookup = readFileSync(new URL("./PostOfficeLookup.tsx", import.meta.url), "utf8");
const business = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");
const decoder = readFileSync(new URL("./ArticleDecoder.tsx", import.meta.url), "utf8");
const articleLib = readFileSync(new URL("../../lib/articleNumber.ts", import.meta.url), "utf8");
const providers = readFileSync(new URL("../../lib/external-apis.ts", import.meta.url), "utf8");

describe("Citizen is completely removed", () => {
  it("the CitizenWorkspace file and its suite are gone", () => {
    expect(existsSync(new URL("./CitizenWorkspace.tsx", import.meta.url))).toBe(false);
    expect(existsSync(new URL("./CitizenDeskRewrite.test.ts", import.meta.url))).toBe(false);
    expect(existsSync(new URL("./CitizenBookingRouting.test.ts", import.meta.url))).toBe(false);
    expect(existsSync(new URL("./CitizenPostOfficeSource.test.ts", import.meta.url))).toBe(false);
  });

  it("no citizen section, nav item or workspace tile remains anywhere", () => {
    expect(page).not.toContain("citizen");
    expect(page).not.toContain("Citizen");
    expect(dashboard).not.toContain("citizen");
    expect(dashboard).not.toContain('label: "Citizen"');
    expect(landing).not.toContain('section: "citizen"');
    expect(search).not.toContain('onNavigate("citizen")');
  });
});

describe("Find Post Office — an independent feature under its everyday name", () => {
  it("is a top-level section alongside Business and Academy", () => {
    expect(page).toContain('{ id: "pincode", label: "Find Post Office", icon: MapPin');
    expect(page).toContain('{activeSection === "pincode" && <PincodeFinderPage onBack={() => navigateTo("dashboard")} />}');
    expect(pincodePage).toContain(">Find Post Office</h1>");
    expect(pincodePage).toContain('label="Dashboard"');
  });

  it("mounts the live post-office lookup with its official-verification boundary", () => {
    expect(pincodePage).toContain("<PostOfficeLookup />");
    expect(lookup).toContain("https://www.indiapost.gov.in/locate-postoffice");
    expect(lookup).toContain("More official details");
    expect(lookup).toContain("not presented as an official India Post API response");
    expect(providers).toContain("not verified as an India Post API");
  });
});

describe("Barcode Finder — an independent feature, honest about iOS", () => {
  it("is a top-level section alongside Business and Academy", () => {
    expect(page).toContain('{ id: "barcode", label: "Barcode Finder", icon: ScanBarcode');
    expect(page).toContain('{activeSection === "barcode" && <BarcodeFinderPage onBack={() => navigateTo("dashboard")} />}');
    expect(barcodePage).toContain('label="Dashboard"');
  });

  it("says up front that iOS does not support live scanning — typing works everywhere", () => {
    expect(barcodePage).toContain("<ArticleDecoder />");
    expect(barcodePage).toContain("not supported on iOS");
    expect(barcodePage).toContain("type the article number instead");
  });

  it("keeps the decoder honest — on-device scanning, manual entry, official tracker", () => {
    expect(decoder).toContain("Barcode Scan");
    expect(decoder).toContain("BarcodeDetector");
    expect(decoder).toContain("getUserMedia");
    expect(decoder).toContain("Start scanning");
    expect(decoder).toContain("Or type the number");
    expect(decoder).toContain("TRACK_URL");
    expect(decoder).toContain("it does not track");
    // Camera hygiene: the stream is stopped on unmount and on every hit.
    expect(decoder).toContain("getTracks().forEach((t) => t.stop())");
    expect(articleLib).toContain("indiapost.gov.in");
    expect(articleLib).toContain("s10CheckDigit");
    expect(articleLib).toContain("classifyScannedText");
  });
});

describe("Notifications — official India Post notifications only", () => {
  it("is an independent top-level section alongside Business and Academy", () => {
    expect(page).toContain('{ id: "notifications", label: "Notifications", icon: Bell');
    expect(page).toContain('{activeSection === "notifications" && <OfficialNotificationsPage onBack={() => navigateTo("dashboard")} />}');
    expect(notificationsPage).toContain('label="Dashboard"');
  });

  it("the app-generated live feed is gone — the bell carries official orders only", () => {
    expect(existsSync(new URL("../../lib/liveNotifications.ts", import.meta.url))).toBe(false);
    expect(existsSync(new URL("../../lib/liveNotifications.test.ts", import.meta.url))).toBe(false);
    expect(page).not.toContain("buildLiveNotificationFeed");
    expect(page).not.toContain("liveNotifications");
    expect(page).toContain("recentOrdersForBell(officialOrders.orders)");
    expect(page).toContain("Fetched live from indiapost.gov.in");
    // The bell footer opens the independent notifications page, not the circulars desk.
    expect(page).toContain('navigateTo("notifications")');
    expect(page).toContain("Open the full official notifications page");
  });

  it("the notifications page shows the department's own documents — nothing generated", () => {
    expect(notificationsPage).toContain("useOfficialOrders()");
    expect(notificationsPage).toContain("orderNotificationId");
    expect(notificationsPage).toContain("relativeTimeLabel");
    expect(notificationsPage).toContain("INDIA_POST_ORDERS_URL");
    expect(notificationsPage).toContain("Only official India Post documents appear here");
    expect(notificationsPage).toContain('window.open(order.pdfUrl, "_blank", "noopener,noreferrer")');
    // Read/dismiss state is the same persisted store the bell uses.
    expect(notificationsPage).toContain("markNotificationRead");
    expect(notificationsPage).toContain("dismissNotification");
    expect(notificationsPage).toContain("resetNotificationState");
  });

  it("keeps the honest-empty state language for a unreachable official feed", () => {
    expect(notificationsPage).toContain("Could not reach the official feed");
    expect(notificationsPage).toContain("Restore dismissed notifications");
  });

  it("shows a deeper list than the bell, with all/new filters and mark-all-read", () => {
    expect(notificationsPage).toContain("PAGE_LIMIT = 40");
    expect(notificationsPage).toContain('useState<"all" | "new">("all")');
    expect(notificationsPage).toContain("Mark all read");
    expect(notificationsPage).toContain("markAllNotificationsRead(visible.map(({ nid }) => nid))");
  });
});

describe("Landing — the doors match the new structure", () => {
  it("quick actions point at real sections and the workspace count is honest", () => {
    expect(landing).toContain('section: "barcode"');
    expect(landing).not.toContain('section: "citizen"');
    expect(landing).toContain('section: "bookings"');
    expect(landing).toContain("Check postage rates");
    expect(landing).toContain("Find a post office");
    expect(landing).toContain("{ value: 9, suffix: \"\", label: \"Integrated workspaces\" }");
    expect(landing).toContain("Bookings for postage rates and send rules");
  });
});

describe("Business — four money-side counter tools in separated files", () => {
  it("offers insurance, savings, advisory and IPPB health — Bookings is its own top-level section now", () => {
    const ids = [...business.matchAll(/\{ id: "(\w+)", label:/g)].map((m) => m[1]);
    expect(ids).toEqual(["insurance", "savings", "advisory", "ippb"]);
    // The bookings desk is no longer a Business feature — it is a
    // top-level section rendered straight from the app shell.
    expect(business).not.toContain('import BookingsDesk');
    expect(business).not.toContain('id: "bookings"');
    expect(page).toContain('import BookingsDesk from "@/components/dakos/business/BookingsDesk"');
    expect(page).toContain('{ id: "bookings", label: "Bookings", icon: Send');
    expect(page).toContain('{activeSection === "bookings" && <BookingsDesk />}');
    // The IPPB mount still lives in its own file inside business/.
    expect(business).toContain('import IppbDesk from "./business/IppbDesk"');
  });

  it("keeps the GlobalSearch FAQ door pointed at DAK AI, not a removed workspace", () => {
    expect(search).toContain('onNavigate("assistant")');
    expect(search).toContain("FAQ · Ask DAK AI");
    expect(search).not.toContain("Citizen Mode");
  });
});
