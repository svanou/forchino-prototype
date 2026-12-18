"use client";

import { useEffect, useState } from "react";
import { useDemo } from "../store";
import { inventorySnapshot } from "../commerce/inventory";
import { studioEdition } from "../data/catalogue";

/** Live inventory for the Studio Edition, recomputed on state change and every second. */
export function useInventory() {
  const state = useDemo((s) => s.releaseState);
  const sessionOrders = useDemo((s) => s.sessionOrders);
  const reservations = useDemo((s) => s.reservations);
  const [now, setNow] = useState(0);
  useEffect(() => {
    const first = setTimeout(() => setNow(Date.now()), 0);
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      clearTimeout(first);
      clearInterval(t);
    };
  }, []);
  const inv = inventorySnapshot({ total: studioEdition.editionSize, state, sessionOrders, reservations, now });
  const mine = reservations.find((r) => r.collectorId === "col-session" && r.status === "active" && r.expiresAt > now);
  return { ...inv, state, now, mine, effectiveState: inv.available === 0 && inv.reserved === 0 && state !== "announcement" && state !== "registration" ? ("sold-out" as const) : state };
}

export function mmss(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
