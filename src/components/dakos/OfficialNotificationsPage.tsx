"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import {
  Bell, ExternalLink, CheckCheck, FileText, WifiOff, Check, X,
  Bookmark, BookmarkCheck, Search, Filter,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  INDIA_POST_ORDERS_URL,
  relativeTimeLabel,
  orderNotificationId,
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
import BackBar from "./BackBar";

/* ─────────────────────────────────────────────────────────────────────
 * Independent feature — Official Notifications.
 * An independent workspace alongside Business and Academy. Every item
 * here is a real India Post notification, fetched live from the
 * official Orders & Notices page on indiapost.gov.in — no app-update
 * notices, no upload pings, no generated digests. Each card opens the
 * department's own PDF; read/dismiss state is shared with the bell and
 * persists on this device.
 * ───────────────────────────────────────────────────────────────────── */

const PAGE_LIMIT = 50;

type NotifCategory = "all" | "ops" | "posb" | "personnel" | "it";

function categorizeOrder(title: string): NotifCategory {
  const t = title.toLowerCase();
  if (t.includes("gds") || t.includes("transfer") || t.includes("promotion") || t.includes("recruitment") || t.includes("cadre") || t.includes("seniority") || t.includes("pay") || t.includes("allowance") || t.includes("leave") || t.includes("pension") || t.includes("dpc") || t.includes("staff")) {
    return "personnel";
  }
  if (t.includes("posb") || t.includes("saving") || t.includes("interest") || t.includes("deposit") || t.includes("pli") || t.includes("rpli") || t.includes("insurance") || t.includes("ippb") || t.includes("sukanya") || t.includes("certificate") || t.includes("account")) {
    return "posb";
  }
  if (t.includes("mail") || t.includes("parcel") || t.includes("speed post") || t.includes("transmission") || t.includes("sorting") || t.includes("delivery") || t.includes("rms") || t.includes("bag") || t.includes("article") || t.includes("post office")) {
    return "ops";
  }
  if (t.includes("it ") || t.includes("cbs") || t.includes("csi") || t.includes("darpan") || t.includes("software") || t.includes("portal") || t.includes("online") || t.includes("digit") || t.includes("system") || t.includes("server")) {
    return "it";
  }
  return "ops";
}

const CATEGORY_TABS: { id: NotifCategory; label: string }[] = [
  { id: "all", label: "All Topics" },
  { id: "ops", label: "✉️ Mails & Ops" },
  { id: "posb", label: "🏦 POSB & FinTech" },
  { id: "personnel", label: "👥 Personnel & GDS" },
  { id: "it", label: "💻 IT & Systems" },
];


export default function OfficialNotificationsPage({ onBack }: { onBack?: () => void }) {
  const [filter, setFilter] = useState<"all" | "new" | "bookmarked">("all");
  const [category, setCategory] = useState<NotifCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [bookmarkedNids, setBookmarkedNids] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("dak360_bookmarked_orders");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const official = useOfficialOrders();
  const notifState = useSyncExternalStore(
    subscribeNotificationState,
    loadNotificationState,
    getServerNotificationState
  );

  const items = useMemo(
    () =>
      official.orders.slice(0, PAGE_LIMIT).map((order) => ({
        order,
        nid: orderNotificationId(order),
      })),
    [official.orders]
  );

  const toggleBookmark = (nid: string, title: string) => {
    setBookmarkedNids((prev) => {
      const isBookmarked = prev.includes(nid);
      const next = isBookmarked ? prev.filter((id) => id !== nid) : [...prev, nid];
      try {
        localStorage.setItem("dak360_bookmarked_orders", JSON.stringify(next));
      } catch {}

      if (isBookmarked) {
        fetch(`/api/bookmarks?itemType=official_order&itemId=${encodeURIComponent(nid)}`, { method: "DELETE" }).catch(() => null);
      } else {
        fetch("/api/bookmarks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ itemType: "official_order", itemId: nid, title }),
        }).catch(() => null);
      }

      return next;
    });
  };

  const visible = items.filter(({ nid }) => !notifState.dismissed.includes(nid));
  const unread = visible.filter(({ nid }) => !notifState.read.includes(nid));
  const bookmarked = visible.filter(({ nid }) => bookmarkedNids.includes(nid));

  const shown = useMemo(() => {
    let pool = filter === "new" ? unread : filter === "bookmarked" ? bookmarked : visible;
    if (category !== "all") {
      pool = pool.filter(({ order }) => categorizeOrder(order.title) === category);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      pool = pool.filter(({ order }) => order.title.toLowerCase().includes(q) || order.displayDate.includes(q));
    }
    return pool;
  }, [filter, category, searchQuery, unread, bookmarked, visible]);

  return (
    <div className="min-w-0 max-w-full space-y-3">
      {onBack && <BackBar onBack={onBack} label="Dashboard" />}
      {/* ── identity header ── */}
      <div className="flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center shadow-md dak-glow">
          <Bell className="h-5 w-5 text-white" />
        </div>
        <div className="min-w-0">
          <h1 className="text-base font-bold">Official Notifications</h1>
          <p className="text-[11px] text-muted-foreground">
            India Post orders &amp; notices — live from indiapost.gov.in
          </p>
        </div>
      </div>

      {/* ── status + filters ── */}
      <div className="rounded-xl border border-border bg-card p-2.5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            {official.status === "live" ? (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                Live
              </span>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-muted-foreground">
                <WifiOff className="h-3 w-3" /> Offline
              </span>
            )}
            <span className="truncate text-[10px] text-muted-foreground">
              {official.status === "loading"
                ? "Reaching indiapost.gov.in…"
                : official.status === "live"
                  ? `${items.length} official documents · every card opens the official PDF`
                  : official.note ?? "Could not reach the official feed just now."}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {(["all", "new", "bookmarked"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-2.5 py-1 text-[10px] font-black transition ${
                  filter === f
                    ? "bg-foreground text-background"
                    : "border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {f === "all"
                  ? `All · ${visible.length}`
                  : f === "new"
                    ? `New · ${unread.length}`
                    : `Saved · ${bookmarked.length}`}
              </button>
            ))}
          </div>
        </div>

        {/* ── Search & Quick Categories ── */}
        <div className="space-y-2 pt-1 border-t border-border/60">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by keywords (e.g. GDS, Transfer, PLI, SB, Gazette, Exam)..."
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

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 dak-scroll">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCategory(tab.id)}
                className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold transition ${
                  category === tab.id
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 text-[10px] text-muted-foreground">
          <div className="flex items-center gap-2">
            {unread.length > 0 && (
              <button
                onClick={() => markAllNotificationsRead(visible.map(({ nid }) => nid))}
                className="inline-flex items-center gap-1 rounded border px-2 py-0.5 font-bold hover:border-primary/40 hover:text-foreground"
                title="Mark every notification as read"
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
          <span>Showing {shown.length} notices</span>
        </div>
      </div>

      {/* ── the official documents ── */}
      {shown.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
          {official.status === "loading" ? (
            <>
              <FileText className="h-8 w-8 mx-auto mb-2 text-primary/60" />
              <p className="font-semibold text-foreground">Fetching the official feed…</p>
              <p className="mt-1 text-xs">Orders &amp; notices are read straight from indiapost.gov.in.</p>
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
              <p className="font-semibold text-foreground">Nothing new</p>
              <p className="mt-1 text-xs">Switch to All to revisit the documents you have read.</p>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-1.5">
          {shown.map(({ order, nid }, i) => {
            const isUnread = !notifState.read.includes(nid);
            return (
              <motion.div
                key={nid}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.02, 0.3), duration: 0.2 }}
                className={`group/item relative rounded-xl border bg-card p-2.5 transition-colors ${
                  isUnread
                    ? "border-primary/30 hover:border-primary/50"
                    : "border-border opacity-70 hover:opacity-100"
                }`}
              >
                <button
                  onClick={() => {
                    markNotificationRead(nid);
                    window.open(order.pdfUrl, "_blank", "noopener,noreferrer");
                  }}
                  className="flex w-full items-start gap-2.5 text-left"
                >
                  <div className="flex h-9 w-9 flex-none flex-col items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-sm">
                    <span className="text-[13px] font-black leading-none">{order.displayDate.slice(0, 2)}</span>
                    <span className="text-[7px] font-bold uppercase leading-tight tracking-wide">
                      {order.displayDate.slice(3, 5)}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-0.5 flex flex-wrap items-center gap-1.5">
                      <Badge variant="outline" className="text-[8px] py-0 uppercase">Order / Notice</Badge>
                      {isUnread && (
                        <Badge variant="outline" className="text-[8px] py-0 font-black text-primary border-primary/40">NEW</Badge>
                      )}
                      {order.size && <Badge variant="outline" className="text-[8px] py-0">{order.size}</Badge>}
                      {order.version && <Badge variant="outline" className="text-[8px] py-0">{order.version}</Badge>}
                    </div>
                    <div className="line-clamp-2 text-xs font-semibold leading-4">{order.title}</div>
                    <div className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground">
                      <span>{relativeTimeLabel(order.dateIso)}</span>
                      <span>· indiapost.gov.in</span>
                      <ExternalLink className="h-2.5 w-2.5" aria-label="Opens the official PDF" />
                    </div>
                  </div>
                </button>
                <div className="absolute right-1.5 top-1.5 flex items-center gap-0.5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleBookmark(nid, order.title);
                    }}
                    className={`rounded p-1 transition ${
                      bookmarkedNids.includes(nid)
                        ? "text-primary opacity-100 bg-primary/10"
                        : "text-muted-foreground/60 opacity-0 group-hover/item:opacity-100 hover:text-primary hover:bg-muted"
                    }`}
                    aria-label={`Bookmark: ${order.title}`}
                    title={bookmarkedNids.includes(nid) ? "Remove from bookmarks" : "Save / Bookmark notice"}
                  >
                    {bookmarkedNids.includes(nid) ? (
                      <BookmarkCheck className="h-3 w-3" />
                    ) : (
                      <Bookmark className="h-3 w-3" />
                    )}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      dismissNotification(nid);
                    }}
                    className="rounded p-1 text-muted-foreground/60 opacity-0 transition hover:bg-muted hover:text-foreground focus-visible:opacity-100 group-hover/item:opacity-100"
                    aria-label={`Dismiss: ${order.title}`}
                    title="Dismiss this notification"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* ── source footer — the department's own page, one tap away ── */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[10px] text-muted-foreground">
        <span>Only official India Post documents appear here — nothing generated by this app.</span>
        <a
          href={INDIA_POST_ORDERS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
        >
          Open Orders &amp; Notices on indiapost.gov.in <ExternalLink className="h-2.5 w-2.5" />
        </a>
      </div>
    </div>
  );
}
