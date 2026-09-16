import { describe, expect, it } from "vitest";
import {
  INDIA_POST_ORDERS_URL,
  INDIA_POST_ORIGIN,
  ddmmyyyyToIso,
  orderNotificationId,
  orderToNotification,
  parseIndiaPostOrders,
  recentOrdersForBell,
  relativeTimeLabel,
} from "./officialOrders";

/**
 * The real page embeds the order list inside the RSC payload as an
 * escaped JSON array: self.__next_f.push([1,"…\"sectionData\":[{…}]…"]).
 * This fixture mirrors that exact escaping (three documents, mixed dates).
 */
const escapedPayloadHtml = [
  '<script>self.__next_f.push([1,"e:[\\"$\\",\\"$L1a\\",null,{\\"section\\":\\"ordersandnotices\\",',
  '\\"sectionData\\":[{',
  '\\"id\\":\\"7e77a050-4a79-447f-aff9-896504812fd3\\",',
  '\\"slug\\":\\"public-notice-20250816-b365e3\\",',
  '\\"title\\":\\"Public Notice\\",',
  '\\"date\\":\\"16-08-2025\\",',
  '\\"size\\":\\"483.9 KB\\",',
  '\\"version\\":\\"English Version\\",',
  '\\"type\\":\\"PDF\\",',
  '\\"url\\":\\"/api/documents/file/1035tg32nz0j0ib6h3d98k0iqrq09un\\",',
  '\\"encryptedId\\":\\"1035tg32\\"},{',
  '\\"id\\":\\"59dbb6dc-b718-468b-88a6-8f22beddda10\\",',
  '\\"slug\\":\\"sb-orders-2026-20260908\\",',
  '\\"title\\":\\"SB Orders 2026 ( Upto Order No.10 )\\",',
  '\\"date\\":\\"08-09-2026\\",',
  '\\"size\\":\\"22.8 MB\\",',
  '\\"version\\":\\"English Version\\",',
  '\\"type\\":\\"PDF\\",',
  '\\"url\\":\\"/api/documents/file/1005niv2kphm3kbh500ged0iqrq0a9zg\\",',
  '\\"encryptedId\\":\\"1005niv2\\"},{',
  '\\"id\\":\\"b25eea1c-6729-4b25-9f10-0c1e6d0a0000\\",',
  '\\"slug\\":\\"p-o-s-b-orders-2005-20260108-187807\\",',
  '\\"title\\":\\"P.O.S.B Orders (2005) [Part 2]\\",',
  '\\"date\\":\\"01-01-2006\\",',
  '\\"size\\":\\"3.3 MB\\",',
  '\\"version\\":\\"English Version\\",',
  '\\"type\\":\\"PDF\\",',
  '\\"url\\":\\"/api/documents/file/10393400obgl3lq1l000zm0hc7a073a2\\",',
  '\\"encryptedId\\":\\"10393400\\"}]}\\n"])</script>',
].join("");

/** Same list, unescaped (inline RSC rendering). */
const plainPayloadHtml = [
  '<div id="__rsc">{"section":"ordersandnotices","sectionData":[',
  '{"id":"a1","slug":"sb-orders-2026","title":"SB Orders 2026","date":"08-09-2026",',
  '"size":"22.8 MB","version":"English Version","url":"/api/documents/file/abc"}',
  "]}</div>",
].join("");

describe("officialOrders — the indiapost.gov.in orders feed", () => {
  it("parses the escaped RSC payload and sorts newest first", () => {
    const orders = parseIndiaPostOrders(escapedPayloadHtml);
    expect(orders).toHaveLength(3);
    expect(orders[0].title).toBe("SB Orders 2026 ( Upto Order No.10 )");
    expect(orders[0].dateIso).toBe("2026-09-08");
    expect(orders[1].title).toBe("Public Notice");
    expect(orders[1].dateIso).toBe("2025-08-16");
    expect(orders[2].title).toBe("P.O.S.B Orders (2005) [Part 2]");
    expect(orders[2].dateIso).toBe("2006-01-01");
  });

  it("keeps brackets inside titles from breaking the scanner and builds absolute PDF urls", () => {
    const orders = parseIndiaPostOrders(escapedPayloadHtml);
    expect(orders[2].title).toContain("[Part 2]");
    for (const o of orders) {
      expect(o.pdfUrl.startsWith(`${INDIA_POST_ORIGIN}/api/documents/file/`)).toBe(true);
    }
  });

  it("parses the plain unescaped payload form too", () => {
    const orders = parseIndiaPostOrders(plainPayloadHtml);
    expect(orders).toHaveLength(1);
    expect(orders[0].title).toBe("SB Orders 2026");
    expect(orders[0].pdfUrl).toBe(`${INDIA_POST_ORIGIN}/api/documents/file/abc`);
  });

  it("degrades honestly on pages without the payload or with malformed JSON", () => {
    expect(parseIndiaPostOrders("<html><body>Orders page under maintenance</body></html>")).toEqual([]);
    expect(parseIndiaPostOrders('x"sectionData":[{broken')).toEqual([]);
    expect(parseIndiaPostOrders("")).toEqual([]);
  });

  it("drops entries missing a title, date or url instead of crashing", () => {
    const partial = [
      '{"sectionData":[',
      '{"id":"ok","slug":"ok","title":"Real order","date":"01-02-2026","url":"/api/documents/file/x"},',
      '{"id":"bad","title":"No date"},',
      '{"id":"bad2","title":"No url","date":"01-02-2026"}',
      "]}",
    ].join("");
    const orders = parseIndiaPostOrders(partial);
    expect(orders).toHaveLength(1);
    expect(orders[0].title).toBe("Real order");
  });

  it("converts dd-mm-yyyy dates and rejects impossible ones", () => {
    expect(ddmmyyyyToIso("16-08-2025")).toBe("2025-08-16");
    expect(ddmmyyyyToIso("08-09-2026")).toBe("2026-09-08");
    expect(ddmmyyyyToIso("2026-08-16")).toBeNull(); // yyyy-mm-dd is not the page's format
    expect(ddmmyyyyToIso("32-13-2025")).toBeNull();
    expect(ddmmyyyyToIso("")).toBeNull();
  });

  it("feeds only recent orders to the bell, capped at the limit", () => {
    const orders = parseIndiaPostOrders(escapedPayloadHtml); // 2026, 2025, 2006
    const now = new Date("2026-09-15T10:00:00Z");
    const forBell = recentOrdersForBell(orders, 5, now);
    expect(forBell.map((o) => o.title)).toEqual(["SB Orders 2026 ( Upto Order No.10 )", "Public Notice"]);
    expect(recentOrdersForBell(orders, 1, now)).toHaveLength(1);
    // A fresh install in 2030 sees even these as old — the bell stays current.
    expect(recentOrdersForBell(orders, 5, new Date("2030-01-01T00:00:00Z"))).toEqual([]);
  });

  it("maps orders to bell notifications with stable ids and PDF links", () => {
    const orders = parseIndiaPostOrders(escapedPayloadHtml);
    const now = new Date("2026-09-20T10:00:00Z");
    const fresh = orderToNotification(orders[0], now); // 12 days old
    expect(fresh.id).toBe("n-order-sb-orders-2026-20260908");
    expect(fresh.category).toBe("department_order");
    expect(fresh.priority).toBe("high");
    expect(fresh.url).toBe(orders[0].pdfUrl);
    expect(fresh.source).toContain("indiapost.gov.in");
    expect(fresh.body).toContain("22.8 MB");

    const older = orderToNotification(orders[1], now); // 2025-08-16 — over a year old
    expect(older.priority).toBe("normal");
    expect(older.publishedAt).toBe("2025-08-16");
    expect(older.id).toBe("n-order-public-notice-20250816-b365e3");
  });

  it("points the feed at the official first-party page", () => {
    expect(INDIA_POST_ORDERS_URL).toBe("https://www.indiapost.gov.in/documents/ordersandnotices");
  });

  it("derives one stable notification id per order — bell and page share it", () => {
    const orders = parseIndiaPostOrders(escapedPayloadHtml);
    expect(orderNotificationId(orders[0])).toBe("n-order-sb-orders-2026-20260908");
    expect(orderNotificationId(orders[0])).toBe(orderToNotification(orders[0]).id);
    // No slug — falls back to the document id.
    expect(orderNotificationId({ id: "uuid-1", slug: "" })).toBe("n-order-uuid-1");
  });
});

describe("relativeTimeLabel — one date language for the official feed", () => {
  it("labels dates in human relative time", () => {
    const now = new Date("2026-09-12T12:00:00");
    expect(relativeTimeLabel("2026-09-12T11:30:00", now)).toBe("Just now");
    expect(relativeTimeLabel("2026-09-12T09:00:00", now)).toBe("3h ago");
    expect(relativeTimeLabel("2026-09-11", now)).toBe("Yesterday");
    expect(relativeTimeLabel("2026-09-08", now)).toBe("4 days ago");
    expect(relativeTimeLabel("2026-08-30", now)).toContain("week");
    expect(relativeTimeLabel("2026-05-11", now)).toMatch(/May|Jun/);
  });
});
