import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { INDIA_POST_ORDERS_URL } from "@/lib/officialOrders";

const componentSource = readFileSync(
  new URL("./CircularIntelligence.tsx", import.meta.url),
  "utf8"
);
const pageSource = readFileSync(new URL("../../../src/app/page.tsx", import.meta.url), "utf8");
const hookSource = readFileSync(new URL("../../../src/lib/useOfficialOrders.ts", import.meta.url), "utf8");
const routeSource = readFileSync(
  new URL("../../../src/app/api/official-orders/route.ts", import.meta.url),
  "utf8"
);

describe("CircularIntelligence — the official orders feed goes live", () => {
  it("mounts the shared official-orders hook and renders every status honestly", () => {
    expect(componentSource).toContain("useOfficialOrders()");
    expect(componentSource).toContain('official.status === "loading"');
    expect(componentSource).toContain('official.status === "live"');
    expect(componentSource).toContain('official.status === "offline"');
    expect(componentSource).toContain("Official feed unreachable");
    expect(componentSource).toContain("The official feed is unreachable right now");
  });

  it("shows the live panel with the source, document count and PDF buttons", () => {
    expect(componentSource).toContain("Live official feed");
    expect(componentSource).toContain("Orders &amp; Notices — straight from the source");
    expect(componentSource).toContain("{official.orders.length} documents");
    expect(componentSource).toContain('href={o.pdfUrl}');
    expect(componentSource).toContain('href={INDIA_POST_ORDERS_URL}');
    expect(componentSource).toContain(INDIA_POST_ORDERS_URL);
  });

  it("never fetches from the component — the fetch lives in the shared lib hook", () => {
    expect(componentSource).not.toContain("fetch(");
    expect(hookSource).toContain('fetch("/api/official-orders")');
  });

  it("keeps the honest upload-placeholder copy — no fabricated ingestion", () => {
    expect(componentSource).toContain("Manual import is not active yet");
    expect(componentSource).toContain("file ingestion not active yet");
    // The honest history note stays — it explains what this screen will NOT fake.
    expect(componentSource).toContain("no longer claims that a file was uploaded");
  });

  it("updates the header subtitle to the connected-feed truth", () => {
    expect(componentSource).toContain("official orders feed live from indiapost.gov.in");
    expect(componentSource).not.toContain("live official-feed and file ingestion are not connected yet");
  });
});

describe("the notification bell — official India Post orders only", () => {
  it("builds the bell from the official order feed and nothing else", () => {
    expect(pageSource).toContain("useOfficialOrders()");
    expect(pageSource).toContain("recentOrdersForBell");
    expect(pageSource).toContain("orderToNotification");
    expect(pageSource).toContain("bellNotifications");
    // The app-generated live feed is gone for good — official orders only.
    expect(pageSource).not.toContain("buildLiveNotificationFeed");
    expect(pageSource).not.toContain("liveNotifications");
  });

  it("opens the official PDF in a new tab for order items, the notifications page for the rest", () => {
    expect(pageSource).toContain('window.open(n.url, "_blank", "noopener,noreferrer")');
    expect(pageSource).toContain('navigateTo("notifications")');
    // Order items are flagged with an external-link marker.
    expect(pageSource).toContain('n.url && <ExternalLink');
  });

  it("keeps read/dismiss persistence for the merged feed", () => {
    // The bell filters by the persisted store, not by the source of the item.
    expect(pageSource).toMatch(/bellNotifications\.filter\(\(n\) => !notifState\.dismissed\.includes\(n\.id\)\)/);
    expect(pageSource).toContain("markAllNotificationsRead(visibleNotifications.map((n) => n.id))");
  });
});

describe("the /api/official-orders route — first-party, cached, honest", () => {
  it("fetches only the official India Post page with a browser user agent", () => {
    // The URL constant is imported from the tested lib — never inlined twice.
    expect(routeSource).toContain("INDIA_POST_ORDERS_URL");
    expect(routeSource).toContain('"User-Agent"');
    expect(routeSource).not.toMatch(/newsapi|rss2json|feedburner|scraperapi|scrapingbee/i);
  });

  it("caches the upstream page for 30 minutes and fails soft with a reason", () => {
    expect(routeSource).toContain("revalidate: 1800");
    expect(routeSource).toContain("items: []");
    expect(routeSource).toContain("note");
  });
});
