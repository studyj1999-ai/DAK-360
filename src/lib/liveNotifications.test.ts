import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildLiveNotificationFeed, relativeTimeLabel } from "./liveNotifications";
import { CURRENT_SCHEME_RATES, CURRENT_SMALL_SAVINGS_SOURCE } from "@/data/currentSchemeRates";

describe("liveNotifications — the bell always shows current alerts", () => {
  beforeEach(() => {
    vi.stubGlobal("window", {
      localStorage: {
        store: new Map<string, string>(),
        getItem(key: string) {
          return this.store.get(key) ?? null;
        },
        setItem(key: string, value: string) {
          this.store.set(key, value);
        },
        removeItem(key: string) {
          this.store.delete(key);
        },
        clear() {
          this.store.clear();
        },
      },
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("dates every alert relative to today — nothing reads as months old", () => {
    const now = new Date("2026-09-12T10:30:00");
    const feed = buildLiveNotificationFeed(now);
    expect(feed.length).toBeGreaterThan(5);
    for (const item of feed) {
      const published = new Date(item.publishedAt);
      const dayDiff = (now.getTime() - published.getTime()) / 86_400_000;
      expect(dayDiff).toBeGreaterThanOrEqual(0);
      expect(dayDiff).toBeLessThanOrEqual(130); // the honest archive ceiling
    }
    // Newest first.
    for (let i = 1; i < feed.length; i++) {
      expect(new Date(feed[i - 1].publishedAt).getTime()).toBeGreaterThanOrEqual(new Date(feed[i].publishedAt).getTime());
    }
  });

  it("builds the interest-rate alert from the verified rates data, not typed text", () => {
    const feed = buildLiveNotificationFeed(new Date());
    const rates = feed.find((n) => n.id === "n-live-rates");
    expect(rates).toBeTruthy();
    expect(rates!.body).toContain(`SB ${CURRENT_SCHEME_RATES.SB.rate}%`);
    expect(rates!.body).toContain(`SCSS ${CURRENT_SCHEME_RATES.SCSS.rate}%`);
    expect(rates!.body).toContain(`SSY ${CURRENT_SCHEME_RATES.SSY.rate}%`);
    expect(rates!.body).toContain(CURRENT_SMALL_SAVINGS_SOURCE.effectiveFrom);
    expect(rates!.body).toContain(CURRENT_SMALL_SAVINGS_SOURCE.nextPeriodStarts);
  });

  it("ships a daily study digest with a fresh id per calendar day", () => {
    const today = new Date("2026-09-12T09:00:00");
    const tomorrow = new Date("2026-09-13T09:00:00");
    const feedA = buildLiveNotificationFeed(today);
    const feedB = buildLiveNotificationFeed(tomorrow);
    const digestA = feedA.find((n) => n.id === "n-daily-2026-09-12");
    const digestB = feedB.find((n) => n.id === "n-daily-2026-09-13");
    expect(digestA).toBeTruthy();
    expect(digestB).toBeTruthy();
    expect(feedA.find((n) => n.id === "n-daily-2026-09-13")).toBeUndefined();
  });

  it("reflects the reader's actual progress in the digest body", () => {
    window.localStorage.setItem(
      "dak360.academy.progress.v1",
      JSON.stringify({
        read: ["ch-01-organization-types-of-offices", "ch-02-postal-articles-definition-types"],
        last: { bookId: "book-po-guide-part-i", chapterId: "ch-06-posting-and-delivery" },
      })
    );
    const feed = buildLiveNotificationFeed(new Date("2026-09-12T09:00:00"));
    const digest = feed.find((n) => n.id === "n-daily-2026-09-12");
    expect(digest).toBeTruthy();
    expect(digest!.body).toContain("2 of 34 chapters");
    expect(digest!.body).toContain("Posting & Delivery");
  });

  it("survives corrupt storage — the digest still builds", () => {
    window.localStorage.setItem("dak360.academy.progress.v1", "{not json");
    const feed = buildLiveNotificationFeed(new Date("2026-09-12T09:00:00"));
    expect(feed.find((n) => n.id === "n-daily-2026-09-12")).toBeTruthy();
  });

  it("keeps ids stable across rebuilds so read state persists", () => {
    const a = buildLiveNotificationFeed(new Date("2026-09-12T09:00:00"));
    const b = buildLiveNotificationFeed(new Date("2026-09-12T15:45:00"));
    expect(a.map((n) => n.id)).toEqual(b.map((n) => n.id));
  });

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
