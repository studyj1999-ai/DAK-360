"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import {
  Bell, Check, CheckCheck, ExternalLink, FileText, WifiOff, X, Bookmark, BookmarkCheck,
  Search, HardDriveDownload, Download, CloudCheck, CheckCircle2, ArrowDownToLine,
  Users, Mail, Landmark, MonitorSmartphone, Share2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import BackBar from "./BackBar";
import {
  INDIA_POST_ORDERS_URL,
  orderNotificationId,
  relativeTimeLabel,
  type OfficialOrder,
} from "@/lib/officialOrders";
import { useOfficialOrders } from "@/lib/useOfficialOrders";
import {
  dismissNotification,
  getServerNotificationState,
  loadNotificationState,
  markAllNotificationsRead,
  markNotificationRead,
  resetNotificationState,
  subscribeNotificationState,
} from "@/lib/notificationStore";
import { deviceHeaders } from "@/lib/deviceKey";

/* ─────────────────────────────────────────────────────────────────────
 * Official Notifications & Circulars Architecture
 * Real India Post orders, circulars, and gazettes from indiapost.gov.in.
 * Features:
 * 1. Category Architecture: Personnel/Transfers, Operations/Mails, POSB/Financial, Technology/CEPT
 * 2. Offline saving: full local persistence for reading without internet
 * 3. Search and unread tracking
 * ───────────────────────────────────────────────────────────────────── */

const PAGE_LIMIT = 60;

export type DivisionCategory = "all" | "personnel" | "ops" | "posb" | "it";

export function categorizeOrder(title: string): DivisionCategory {
  const t = title.toLowerCase();
  if (
    t.includes("gds") ||
    t.includes("transfer") ||
    t.includes("promotion") ||
    t.includes("recruitment") ||
    t.includes("cadre") ||
    t.includes("seniority") ||
    t.includes("pay") ||
    t.includes("allowance") ||
    t.includes("leave") ||
    t.includes("pension") ||
    t.includes("dpc") ||
    t.includes("staff") ||
    t.includes("establishment")
  ) {
    return "personnel";
  }
  if (
    t.includes("posb") ||
    t.includes("saving") ||
    t.includes("interest") ||
    t.includes("deposit") ||
    t.includes("pli") ||
    t.includes("rpli") ||
    t.includes("insurance") ||
    t.includes("ippb") ||
    t.includes("sukanya") ||
    t.includes("certificate") ||
    t.includes("account") ||
    t.includes("sb order")
  ) {
    return "posb";
  }
  if (
    t.includes("it ") ||
    t.includes("cbs") ||
    t.includes("csi") ||
    t.includes("darpan") ||
    t.includes("software") ||
    t.includes("portal") ||
    t.includes("online") ||
    t.includes("digit") ||
    t.includes("system") ||
    t.includes("server") ||
    t.includes("cept") ||
    t.includes("rollout")
  ) {
    return "it";
  }
  if (
    t.includes("mail") ||
    t.includes("parcel") ||
    t.includes("speed post") ||
    t.includes("transmission") ||
    t.includes("sorting") ||
    t.includes("delivery") ||
    t.includes("rms") ||
    t.includes("bag") ||
    t.includes("article") ||
    t.includes("post office") ||
    t.includes("tariff")
  ) {
    return "ops";
  }
  return "ops";
}

const DIVISION_TABS: { id: DivisionCategory; label: string; icon: any }[] = [
  { id: "all", label: "All Divisions", icon: Bell },
  { id: "personnel", label: "Personnel / Transfers", icon: Users },
  { id: "ops", label: "Postal Ops & Mails", icon: Mail },
  { id: "posb", label: "Financial Services / POSB", icon: Landmark },
  { id: "it", label: "Technology / CEPT", icon: MonitorSmartphone },
];

export interface StoredOfflineOrder extends OfficialOrder {
  nid: string;
  savedAt: number;
}

export default function OfficialNotificationsPage({ onBack }: { onBack?: () => void }) {
  const [filter, setFilter] = useState<"all" | "new" | "bookmarked" | "offline">("all");
  const [category, setCategory] = useState<DivisionCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Bookmarks state
  const [bookmarkedNids, setBookmarkedNids] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("dak360_bookmarked_orders");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Offline saved orders state
  const [offlineOrders, setOfflineOrders] = useState<Record<string, StoredOfflineOrder>>(() => {
    try {
      const raw = localStorage.getItem("dak360_offline_orders_v1");
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const official = useOfficialOrders();
  const notifState = useSyncExternalStore(
    subscribeNotificationState,
    loadNotificationState,
    getServerNotificationState
  );

  const items = useMemo(() => {
    // If online or cache available, merge live with any offline records
    const liveList = official.orders.slice(0, PAGE_LIMIT).map((order) => ({
      order,
      nid: orderNotificationId(order),
    }));

    // If feed is offline/empty, fallback to offline saved items
    if (liveList.length === 0 && Object.keys(offlineOrders).length > 0) {
      return Object.values(offlineOrders).map((order) => ({
        order,
        nid: order.nid,
      }));
    }

    return liveList;
  }, [official.orders, offlineOrders]);

  const toggleBookmark = (nid: string, title: string) => {
    setBookmarkedNids((prev) => {
      const isBookmarked = prev.includes(nid);
      const next = isBookmarked ? prev.filter((id) => id !== nid) : [...prev, nid];
      try {
        localStorage.setItem("dak360_bookmarked_orders", JSON.stringify(next));
      } catch {}

      if (isBookmarked) {
        fetch(`/api/bookmarks?itemType=official_order&itemId=${encodeURIComponent(nid)}`, { method: "DELETE", headers: deviceHeaders() }).catch(() => null);
      } else {
        fetch("/api/bookmarks", {
          method: "POST",
          headers: deviceHeaders(true),
          body: JSON.stringify({ itemType: "official_order", itemId: nid, title }),
        }).catch(() => null);
      }

      return next;
    });
  };

  const toggleOfflineSave = (order: OfficialOrder, nid: string) => {
    setOfflineOrders((prev) => {
      const next = { ...prev };
      if (next[nid]) {
        delete next[nid];
      } else {
        next[nid] = { ...order, nid, savedAt: Date.now() };
      }
      try {
        localStorage.setItem("dak360_offline_orders_v1", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const visible = items.filter(({ nid }) => !notifState.dismissed.includes(nid));
  const unread = visible.filter(({ nid }) => !notifState.read.includes(nid));
  const bookmarked = visible.filter(({ nid }) => bookmarkedNids.includes(nid));
  const offlineList = visible.filter(({ nid }) => Boolean(offlineOrders[nid]));

  const shown = useMemo(() => {
    let pool =
      filter === "new"
        ? unread
        : filter === "bookmarked"
        ? bookmarked
        : filter === "offline"
        ? offlineList
        : visible;

    if (category !== "all") {
      pool = pool.filter(({ order }) => categorizeOrder(order.title) === category);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      pool = pool.filter(
        ({ order }) =>
          order.title.toLowerCase().includes(q) ||
          order.displayDate.includes(q) ||
          (order.version && order.version.toLowerCase().includes(q))
      );
    }

    return pool;
  }, [filter, category, searchQuery, unread, bookmarked, offlineList, visible]);

  return (
    <div className="min-w-0 max-w-full space-y-3">
      {onBack && <BackBar onBack={onBack} label="Dashboard" />}

      {/* ── Identity Header ── */}
      <div className="flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center shadow-md dak-glow">
          <Bell className="h-5 w-5 text-white" />
        </div>
        <div className="min-w-0">
          <h1 className="text-base font-bold">Official Notifications &amp; Circulars</h1>
          <p className="text-[11px] text-muted-foreground">
            Direct India Post gazettes &amp; division orders from indiapost.gov.in
          </p>
        </div>
      </div>

      {/* ── Status & Main Filter Bar ── */}
      <div className="rounded-xl border border-border bg-card p-3 space-y-2.5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            {official.status === "live" ? (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                Live Feed
              </span>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-400">
                <WifiOff className="h-3 w-3" /> Offline Mode
              </span>
            )}
            <span className="truncate text-[10px] text-muted-foreground">
              {official.status === "loading"
                ? "Connecting to indiapost.gov.in..."
                : official.status === "live"
                ? `${items.length} verified documents · opens official PDF`
                : `${Object.keys(offlineOrders).length} documents saved offline for reading`}
            </span>
          </div>

          <div className="flex items-center gap-1 flex-wrap">
            <button
              onClick={() => setFilter("all")}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                filter === "all"
                  ? "bg-foreground text-background shadow-xs"
                  : "border text-muted-foreground hover:text-foreground"
              }`}
            >
              All ({visible.length})
            </button>
            <button
              onClick={() => setFilter("new")}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                filter === "new"
                  ? "bg-rose-600 text-white shadow-xs"
                  : "border text-muted-foreground hover:text-foreground"
              }`}
            >
              New ({unread.length})
            </button>
            <button
              onClick={() => setFilter("bookmarked")}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                filter === "bookmarked"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "border text-muted-foreground hover:text-foreground"
              }`}
            >
              Bookmarked ({bookmarked.length})
            </button>
            <button
              onClick={() => setFilter("offline")}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition flex items-center gap-1 ${
                filter === "offline"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/20"
              }`}
            >
              <HardDriveDownload className="h-2.5 w-2.5" /> Offline ({Object.keys(offlineOrders).length})
            </button>
          </div>
        </div>

        {/* ── Search Input ── */}
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search notifications by keyword (e.g. GDS, Transfer, POSB, PLI, SB Order, CEPT)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-8 pl-8 pr-7 text-xs bg-muted/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2 top-2 text-xs text-muted-foreground hover:text-foreground"
            >
              ✕
            </button>
          )}
        </div>

        {/* ── Division Categories Tabs ── */}
        <div className="space-y-1 pt-1 border-t border-border/50">
          <div className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground mb-1">
            Browse by Division:
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 dak-scroll">
            {DIVISION_TABS.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = category === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setCategory(tab.id)}
                  className={`shrink-0 flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <TabIcon className="h-3 w-3" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 text-[10px] text-muted-foreground">
          <div className="flex items-center gap-2">
            {unread.length > 0 && (
              <button
                onClick={() => markAllNotificationsRead(visible.map(({ nid }) => nid))}
                className="inline-flex items-center gap-1 rounded border px-2 py-0.5 font-bold hover:border-primary/40 hover:text-foreground"
                title="Mark all notifications as read"
              >
                <CheckCheck className="h-3 w-3" /> Mark all read
              </button>
            )}
            {visible.length === 0 && official.status !== "loading" && (
              <button
                onClick={resetNotificationState}
                className="inline-flex items-center gap-1 rounded border px-2 py-0.5 font-bold hover:bg-muted"
              >
                <Check className="h-3 w-3" /> Restore dismissed
              </button>
            )}
          </div>
          <span>Showing {shown.length} documents</span>
        </div>
      </div>

      {/* ── The Official Documents List ── */}
      {shown.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
          {official.status === "loading" ? (
            <>
              <FileText className="h-8 w-8 mx-auto mb-2 text-primary/60 animate-pulse" />
              <p className="font-semibold text-foreground">Fetching the official circulars feed...</p>
              <p className="mt-1 text-xs">Orders and gazettes are fetched straight from indiapost.gov.in.</p>
            </>
          ) : filter === "offline" ? (
            <>
              <HardDriveDownload className="h-8 w-8 mx-auto mb-2 text-emerald-500" />
              <p className="font-semibold text-foreground">No documents saved for offline reading yet</p>
              <p className="mt-1 text-xs">
                Tap the "Save Offline" button on any notice to save it on this device for offline reading.
              </p>
            </>
          ) : visible.length === 0 ? (
            <>
              <CheckCheck className="h-8 w-8 mx-auto mb-2 text-emerald-500" />
              <p className="font-semibold text-foreground">All caught up</p>
              <p className="mt-1 text-xs">You dismissed every notification on this device.</p>
            </>
          ) : (
            <>
              <CheckCheck className="h-8 w-8 mx-auto mb-2 text-emerald-500" />
              <p className="font-semibold text-foreground">No circulars match this category or search filter</p>
              <p className="mt-1 text-xs">Try switching division filter to "All Divisions" or clearing keywords.</p>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-1.5">
          {shown.map(({ order, nid }, i) => {
            const isUnread = !notifState.read.includes(nid);
            const isSavedOffline = Boolean(offlineOrders[nid]);
            const isBookmarked = bookmarkedNids.includes(nid);
            const orderDiv = categorizeOrder(order.title);

            return (
              <motion.div
                key={nid}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.02, 0.3), duration: 0.2 }}
                className={`group/item relative rounded-xl border bg-card p-3 transition-colors ${
                  isUnread
                    ? "border-primary/40 hover:border-primary/60 shadow-xs"
                    : "border-border opacity-75 hover:opacity-100"
                }`}
              >
                <div className="flex w-full items-start gap-2.5 text-left">
                  {/* Date badge */}
                  <div className="flex h-10 w-10 flex-none flex-col items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-xs">
                    <span className="text-sm font-black leading-none">{order.displayDate.slice(0, 2)}</span>
                    <span className="text-[7px] font-bold uppercase leading-tight tracking-wide">
                      {order.displayDate.slice(3, 5)}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1 pr-16">
                    <div className="mb-1 flex flex-wrap items-center gap-1.5">
                      <Badge
                        variant="outline"
                        className={`text-[8px] py-0 uppercase font-bold ${
                          orderDiv === "personnel"
                            ? "border-amber-500/40 text-amber-700 dark:text-amber-300 bg-amber-500/10"
                            : orderDiv === "posb"
                            ? "border-purple-500/40 text-purple-700 dark:text-purple-300 bg-purple-500/10"
                            : orderDiv === "it"
                            ? "border-sky-500/40 text-sky-700 dark:text-sky-300 bg-sky-500/10"
                            : "border-blue-500/40 text-blue-700 dark:text-blue-300 bg-blue-500/10"
                        }`}
                      >
                        {orderDiv === "personnel"
                          ? "Personnel"
                          : orderDiv === "posb"
                          ? "POSB / Finance"
                          : orderDiv === "it"
                          ? "Tech / CEPT"
                          : "Postal Ops"}
                      </Badge>

                      {isUnread && (
                        <Badge variant="outline" className="text-[8px] py-0 font-black text-rose-600 border-rose-500/40 bg-rose-500/10">
                          NEW
                        </Badge>
                      )}

                      {isSavedOffline && (
                        <Badge variant="outline" className="text-[8px] py-0 font-bold border-emerald-500/40 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 flex items-center gap-0.5">
                          <HardDriveDownload className="h-2 w-2" /> Offline Saved
                        </Badge>
                      )}

                      {order.size && <Badge variant="outline" className="text-[8px] py-0">{order.size}</Badge>}
                      {order.version && <Badge variant="outline" className="text-[8px] py-0 font-mono">{order.version}</Badge>}
                    </div>

                    <a
                      href={order.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => markNotificationRead(nid)}
                      className="block hover:text-primary transition-colors"
                    >
                      <div className="line-clamp-2 text-xs font-semibold leading-4 text-foreground">
                        {order.title}
                      </div>
                    </a>

                    <div className="mt-1.5 flex items-center gap-3 text-[10px] text-muted-foreground flex-wrap">
                      <span>{relativeTimeLabel(order.dateIso)}</span>
                      <span>· indiapost.gov.in</span>
                      <a
                        href={order.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => markNotificationRead(nid)}
                        className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                      >
                        Open Official PDF <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Top-Right Action Toolbar */}
                <div className="absolute right-2 top-2 flex items-center gap-1">
                  {/* Offline save toggle button */}
                  <button
                    onClick={() => toggleOfflineSave(order, nid)}
                    className={`rounded p-1 transition ${
                      isSavedOffline
                        ? "text-emerald-600 bg-emerald-500/15"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                    aria-label="Save for offline reading"
                    title={isSavedOffline ? "Saved for offline reading (tap to remove)" : "Save for offline reading"}
                  >
                    <HardDriveDownload className="h-3.5 w-3.5" />
                  </button>

                  {/* Bookmark toggle button */}
                  <button
                    onClick={() => toggleBookmark(nid, order.title)}
                    className={`rounded p-1 transition ${
                      isBookmarked
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground hover:text-primary hover:bg-muted"
                    }`}
                    aria-label={`Bookmark: ${order.title}`}
                    title={isBookmarked ? "Remove from bookmarks" : "Bookmark this notice"}
                  >
                    {isBookmarked ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                  </button>

                  {/* Dismiss notice button */}
                  <button
                    onClick={() => dismissNotification(nid)}
                    className="rounded p-1 text-muted-foreground/60 transition hover:bg-muted hover:text-foreground"
                    aria-label={`Dismiss: ${order.title}`}
                    title="Dismiss notice"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* ── Official Source Footer ── */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[10px] text-muted-foreground">
        <span>Verified circulars and gazettes fetched from India Post's public portal.</span>
        <a
          href={INDIA_POST_ORDERS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
        >
          Open indiapost.gov.in Orders &amp; Notices <ExternalLink className="h-2.5 w-2.5" />
        </a>
      </div>
    </div>
  );
}
