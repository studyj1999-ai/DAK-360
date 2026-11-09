"use client";

/**
 * DAK 360 — shared client hook for the official Orders & Notices feed.
 *
 * Fetches /api/official-orders (which reads indiapost.gov.in server-side
 * with a 30-minute cache) and keeps the result fresh with a slow poll.
 * One module-level cache + in-flight dedup means the bell (page shell)
 * and the Circular Intelligence panel can both mount the hook without
 * doubling the requests.
 *
 * Failure keeps the last good list: status only drops to "offline" when
 * nothing was ever loaded.
 */

import { useEffect, useState } from "react";
import type { OfficialOrder } from "./officialOrders";

export type OfficialOrdersStatus = "loading" | "live" | "offline";

export interface OfficialOrdersState {
  status: OfficialOrdersStatus;
  orders: OfficialOrder[];
  fetchedAt: string | null;
  /** Human-readable reason when the feed is unreachable. */
  note: string | null;
}

interface CachedState extends OfficialOrdersState {
  at: number;
}

const REFRESH_MS = 15 * 60_000; // poll the route every 15 minutes
const SHARE_MS = 5 * 60_000; // reuse a load younger than 5 minutes

let cache: CachedState | null = null;
let inFlight: Promise<OfficialOrdersState> | null = null;

async function loadOfficialOrders(): Promise<OfficialOrdersState> {
  try {
    const res = await fetch("/api/official-orders");
    const data: unknown = await res.json();
    if (data && typeof data === "object") {
      const d = data as { items?: unknown; fetchedAt?: unknown; note?: unknown };
      const items = Array.isArray(d.items) ? (d.items as OfficialOrder[]) : [];
      if (items.length > 0) {
        return {
          status: "live",
          orders: items,
          fetchedAt: typeof d.fetchedAt === "string" ? d.fetchedAt : new Date().toISOString(),
          note: null,
        };
      }
      return {
        status: "offline",
        orders: [],
        fetchedAt: typeof d.fetchedAt === "string" ? d.fetchedAt : null,
        note: typeof d.note === "string" ? d.note : "The official feed is empty right now.",
      };
    }
  } catch {
    // network failure — fall through to the offline state
  }
  return {
    status: "offline",
    orders: [],
    fetchedAt: null,
    note: "Could not reach the official feed just now.",
  };
}

function fetchShared(): Promise<OfficialOrdersState> {
  if (cache && Date.now() - cache.at < SHARE_MS) return Promise.resolve(cache);
  if (!inFlight) {
    inFlight = loadOfficialOrders().then((state) => {
      cache = { ...state, at: Date.now() };
      inFlight = null;
      return state;
    });
  }
  return inFlight;
}

export function useOfficialOrders(): OfficialOrdersState {
  const [state, setState] = useState<OfficialOrdersState>(
    () => cache ?? { status: "loading", orders: [], fetchedAt: null, note: null }
  );

  useEffect(() => {
    let alive = true;
    const pull = () => {
      void fetchShared().then((fresh) => {
        if (alive) setState(fresh);
      });
    };
    pull();
    const timer = window.setInterval(pull, REFRESH_MS);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, []);

  return state;
}
