"use client";

import type { CommerceAdapter, PaymentResult, ReserveResult } from "./adapter";
import { inventorySnapshot, isPurchasable } from "./inventory";
import { RESERVATION_MS, useDemo } from "../store";
import { studioEdition } from "../data/catalogue";
import type { Order, Reservation } from "../types";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const latency = () => wait(350 + Math.random() * 450);

/**
 * Local, in-browser simulation. It demonstrates the *behaviour* of reservations
 * and overselling protection. It is NOT a concurrency guarantee: production
 * requires a server-side transactional inventory (row lock / atomic decrement).
 */
function snapshot() {
  const s = useDemo.getState();
  return inventorySnapshot({
    total: studioEdition.editionSize,
    state: s.releaseState,
    sessionOrders: s.sessionOrders,
    reservations: s.reservations,
  });
}

/** Mark any reservation past its expiry as expired. Returns how many were released. */
export function sweepExpired(now = Date.now()) {
  const s = useDemo.getState();
  let n = 0;
  const next = s.reservations.map((r) => {
    if (r.status === "active" && r.expiresAt <= now) {
      n++;
      return { ...r, status: "expired" as const };
    }
    return r;
  });
  if (n) useDemo.setState({ reservations: next });
  return n;
}

export const mockAdapter: CommerceAdapter = {
  name: "Local demonstration adapter",

  async getInventory() {
    await wait(120);
    sweepExpired();
    return snapshot();
  },

  async reserve(releaseSlug, collectorId): Promise<ReserveResult> {
    await latency();
    sweepExpired();
    const s = useDemo.getState();
    if (!isPurchasable(s.releaseState)) return { ok: false, reason: "not-open" };
    if (s.releaseState === "private" && !s.signedIn) return { ok: false, reason: "no-access" };
    const mine = s.reservations.find((r) => r.collectorId === collectorId && r.status === "active");
    if (mine) return { ok: true, reservation: mine };
    const alreadyBought = s.sessionOrders.some((o) => o.releaseSlug === releaseSlug && o.payment === "paid" && collectorId === "col-session");
    if (alreadyBought) return { ok: false, reason: "limit-reached" };
    // "critical section" — single-threaded in the browser, transactional on a server.
    const inv = snapshot();
    if (inv.available <= 0) return { ok: false, reason: "sold-out" };
    const now = Date.now();
    const reservation: Reservation = {
      id: `RSV-${now.toString(36).toUpperCase()}`,
      releaseSlug,
      collectorId,
      editionNumber: inv.sold + inv.reserved + 1,
      createdAt: now,
      expiresAt: now + RESERVATION_MS,
      status: "active",
    };
    useDemo.setState({ reservations: [...s.reservations, reservation] });
    return { ok: true, reservation };
  },

  async releaseReservation(id, reason = "released") {
    await wait(100);
    const s = useDemo.getState();
    useDemo.setState({
      reservations: s.reservations.map((r) => (r.id === id && r.status === "active" ? { ...r, status: reason } : r)),
    });
  },

  async pay({ reservationId, details, method }): Promise<PaymentResult> {
    await wait(1100 + Math.random() * 600);
    sweepExpired();
    const s = useDemo.getState();
    const res = reservationId ? s.reservations.find((r) => r.id === reservationId) : undefined;
    if (reservationId && (!res || res.status !== "active")) return { ok: false, reason: "reservation-expired" };
    if (method === "decline" || s.declineNextPayment) {
      useDemo.setState({ declineNextPayment: false });
      return { ok: false, reason: "declined" };
    }
    const inv = snapshot();
    const subtotal = details.lines.reduce((a, l) => a + l.qty * l.priceEUR, 0);
    const order: Order = {
      id: `SE01-${(2000 + s.sessionOrders.length + 1).toString()}`,
      collectorName: details.collectorName,
      country: details.country,
      releaseSlug: res ? res.releaseSlug : undefined,
      editionNumber: res ? Math.min(inv.total, inv.sold + 1) : undefined,
      items: details.lines,
      subtotalEUR: subtotal,
      shippingEUR: details.shippingEUR,
      taxEUR: details.taxEUR,
      totalEUR: subtotal + details.shippingEUR + details.taxEUR,
      payment: "paid",
      fulfilment: "unfulfilled",
      createdAt: new Date().toISOString(),
      source: "session",
    };
    useDemo.setState({
      sessionOrders: [...s.sessionOrders, order],
      reservations: s.reservations.map((r) => (r.id === reservationId ? { ...r, status: "converted" as const } : r)),
      lastOrderId: order.id,
    });
    return { ok: true, order };
  },

  async submitEnquiry(args) {
    await latency();
    const id = `ENQ-${Date.now().toString(36).toUpperCase()}`;
    const s = useDemo.getState();
    useDemo.setState({ enquiries: [{ id, ...args, at: Date.now() }, ...s.enquiries] });
    return { id };
  },
};

export const commerce: CommerceAdapter = mockAdapter;
