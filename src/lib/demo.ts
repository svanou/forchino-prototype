"use client";

import { useDemo } from "./store";
import type { Order, ReleaseState } from "./types";
import { studioEdition, studioEditionProduct } from "./data/catalogue";
import { demoCollector } from "./data/collector";
import { SEED_SOLD_BY_STATE } from "./data/drop-seed";

export const RELEASE_STATES: { id: ReleaseState; label: string; hint: string }[] = [
  { id: "announcement", label: "Announcement", hint: "Edition revealed, no sale yet" },
  { id: "registration", label: "Registration open", hint: "Collectors register interest" },
  { id: "private", label: "Private collector access", hint: "Signed-in early-access collectors only" },
  { id: "public", label: "Public sale", hint: "Open to all · 13 remaining" },
  { id: "last-three", label: "Last three pieces", hint: "97 of 100 sold" },
  { id: "sold-out", label: "Sold out", hint: "Waiting list + permanent archive" },
  { id: "payment-failure", label: "Payment failure", hint: "Next payment will be declined" },
  { id: "success", label: "Successful purchase", hint: "Creates an order and opens confirmation" },
];

export const RELEASE_PATH = `/releases/${studioEdition.slug}`;

/** Build a confirmed session order for the demo collector (used by the "success" scenario). */
export function makeDemoOrder(): Order {
  const s = useDemo.getState();
  const sold = SEED_SOLD_BY_STATE.success + s.sessionOrders.filter((o) => o.editionNumber).length;
  return {
    id: `SE01-${2000 + s.sessionOrders.length + 1}`,
    collectorName: demoCollector.name,
    country: demoCollector.country,
    releaseSlug: studioEdition.slug,
    editionNumber: sold + 1,
    items: [{ productId: studioEditionProduct.id, title: studioEdition.title, qty: 1, priceEUR: studioEdition.priceEUR }],
    subtotalEUR: studioEdition.priceEUR,
    shippingEUR: 55,
    taxEUR: Math.round(studioEdition.priceEUR * 0.081),
    totalEUR: studioEdition.priceEUR + 55 + Math.round(studioEdition.priceEUR * 0.081),
    payment: "paid",
    fulfilment: "unfulfilled",
    createdAt: new Date().toISOString(),
    source: "session",
  };
}

export function applyReleaseState(state: ReleaseState) {
  const s = useDemo.getState();
  const patch: Partial<typeof s> = { releaseState: state, declineNextPayment: state === "payment-failure" };
  if (state === "sold-out" || state === "announcement" || state === "registration") {
    patch.reservations = s.reservations.map((r) => (r.status === "active" ? { ...r, status: "released" as const } : r));
  }
  if (state === "announcement" || state === "registration") {
    patch.sessionOrders = s.sessionOrders.filter((o) => !o.releaseSlug);
  }
  if (state === "success") {
    const has = s.sessionOrders.some((o) => o.releaseSlug && o.payment === "paid");
    if (!has) {
      const order = makeDemoOrder();
      patch.sessionOrders = [...s.sessionOrders, order];
      patch.lastOrderId = order.id;
    } else {
      patch.lastOrderId = s.sessionOrders.filter((o) => o.releaseSlug).at(-1)?.id ?? s.lastOrderId;
    }
    patch.signedIn = true;
  }
  if (state === "private") patch.signedIn = true;
  useDemo.setState(patch);
}
