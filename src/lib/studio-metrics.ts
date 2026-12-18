import { ENQUIRY_SEED, FAILED_PER_SOLD, REGISTERED_BY_STATE, seedOrders, TRAFFIC_SOURCES, VISITORS_BY_STATE } from "./data/drop-seed";
import { studioEdition } from "./data/catalogue";
import { allocate } from "./rng";
import type { DemoState } from "./store";
import type { Order } from "./types";
import { SEED_SOLD_BY_STATE } from "./data/drop-seed";

export const PAID_MEDIA_SPEND_EUR = 3600; // simulated

/**
 * Every Studio number is derived here from one list of orders plus a handful of
 * state-level inputs (visitors, registrations), so charts and tables always agree.
 */
export function computeMetrics(s: Pick<DemoState, "releaseState" | "sessionOrders" | "orderOverrides" | "enquiries">) {
  const state = s.releaseState;
  const seed = seedOrders();
  const seedSold = SEED_SOLD_BY_STATE[state];
  const sessionEditionOrders = s.sessionOrders.filter((o) => o.releaseSlug && o.payment === "paid");
  const paidRaw: Order[] = [...seed.paid.slice(0, Math.min(seedSold, 100 - sessionEditionOrders.length)), ...sessionEditionOrders];
  const failedCount = seedSold === 0 ? 0 : Math.min(seed.failed.length, Math.round(seedSold * FAILED_PER_SOLD));
  const failed = seed.failed.slice(0, failedCount);
  const applyOverride = (o: Order): Order => ({ ...o, ...s.orderOverrides[o.id] });
  const paid = paidRaw.map(applyOverride).filter((o) => o.payment === "paid");
  const allOrders = [...paidRaw.map(applyOverride), ...failed.map(applyOverride)].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const visitors = VISITORS_BY_STATE[state] + s.sessionOrders.length * 3;
  const registered = REGISTERED_BY_STATE[state];
  const units = paid.filter((o) => o.editionNumber).length;
  const revenue = paid.reduce((a, o) => a + o.subtotalEUR, 0);
  const aov = units ? revenue / units : 0;
  const sellThrough = units / studioEdition.editionSize;
  const available = studioEdition.editionSize - units;
  const pendingFulfilment = paid.filter((o) => o.fulfilment !== "shipped" && o.fulfilment !== "delivered").length;
  const attempts = units + failed.length;
  const paymentSuccess = attempts ? units / attempts : 0;

  // Funnel (simulated ratios, anchored on real order counts so it always closes)
  const beginCheckout = attempts + Math.round(attempts * 0.55);
  const addToCart = beginCheckout + Math.round(beginCheckout * 0.18);
  const viewRelease = Math.max(addToCart, Math.round(visitors * 0.71));
  const funnel = [
    { step: "Visitors", value: visitors },
    { step: "Viewed release", value: viewRelease },
    { step: "Reserved (add to bag)", value: addToCart },
    { step: "Began checkout", value: beginCheckout },
    { step: "Payment attempted", value: attempts },
    { step: "Purchased", value: units },
  ];

  // Revenue over time (hours since private access)
  const t0 = Date.parse(studioEdition.privateAt);
  const byHour = new Map<number, number>();
  paid.forEach((o) => {
    const h = Math.max(0, Math.floor((Date.parse(o.createdAt) - t0) / 3600_000));
    byHour.set(h, (byHour.get(h) ?? 0) + o.subtotalEUR);
  });
  const lastHour = Math.max(0, ...byHour.keys());
  let cum = 0;
  const revenueSeries = Array.from({ length: lastHour + 1 }, (_, h) => {
    cum += byHour.get(h) ?? 0;
    return { hour: h, label: `T+${h}h`, revenue: cum, orders: (byHour.get(h) ?? 0) / studioEdition.priceEUR };
  });

  const countryMap = new Map<string, number>();
  paid.forEach((o) => countryMap.set(o.country, (countryMap.get(o.country) ?? 0) + 1));
  const byCountry = [...countryMap.entries()].map(([country, n]) => ({ country, units: n, revenue: n * studioEdition.priceEUR })).sort((a, b) => b.units - a.units);

  const trafficAlloc = allocate(visitors, TRAFFIC_SOURCES.map(([, w]) => w));
  const traffic = TRAFFIC_SOURCES.map(([source], i) => ({ source, visitors: trafficAlloc[i] }));

  const registeredBuyers = paid.filter((_, i) => i % 9 !== 0).length;
  const returning = paid.filter((_, i) => i % 4 === 0).length;
  const newCollectors = units - returning;
  const enquiries = [
    ...s.enquiries.map((e) => ({ id: e.id, artwork: e.artworkSlug, collector: e.name, country: e.country, kind: e.kind, status: "New · this session", at: new Date(e.at).toISOString().slice(0, 10) })),
    ...ENQUIRY_SEED,
  ];

  return {
    state,
    visitors,
    registered,
    units,
    revenue,
    aov,
    sellThrough,
    available,
    failedPayments: failed.length,
    pendingFulfilment,
    paymentSuccess,
    attempts,
    funnel,
    revenueSeries,
    byCountry,
    traffic,
    registeredBuyers,
    registrationToPurchase: registered ? registeredBuyers / registered : 0,
    visitorToPurchase: visitors ? units / visitors : 0,
    returning,
    newCollectors,
    cac: newCollectors ? PAID_MEDIA_SPEND_EUR / newCollectors : 0,
    enquiries,
    orders: allOrders,
  };
}

export type Metrics = ReturnType<typeof computeMetrics>;

export const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;
export const eur = (x: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(x);
export const num = (x: number) => new Intl.NumberFormat("en-GB").format(Math.round(x));
