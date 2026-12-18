import type { Order, ReleaseState } from "../types";
import { allocate, mulberry32 } from "../rng";
import { studioEdition } from "./catalogue";

/**
 * Simulated launch data for "The Golfer — Studio Edition No. 01".
 * Everything here is fictional and deterministic, so every metric on the
 * Studio dashboard can be recomputed and cross-checked from the same orders.
 */

export const SEED_SOLD_BY_STATE: Record<ReleaseState, number> = {
  announcement: 0,
  registration: 0,
  private: 41,
  public: 87,
  "last-three": 97,
  "sold-out": 100,
  "payment-failure": 87,
  success: 87,
};

export const VISITORS_BY_STATE: Record<ReleaseState, number> = {
  announcement: 3180,
  registration: 6940,
  private: 9120,
  public: 12450,
  "last-three": 13020,
  "sold-out": 13610,
  "payment-failure": 12450,
  success: 12450,
};

export const REGISTERED_BY_STATE: Record<ReleaseState, number> = {
  announcement: 410,
  registration: 1240,
  private: 1240,
  public: 1240,
  "last-three": 1240,
  "sold-out": 1240,
  "payment-failure": 1240,
  success: 1240,
};

export const FAILED_PER_SOLD = 6 / 87;

const firstNames = ["Camille", "Hugo", "Léa", "Marco", "Sofia", "James", "Amélie", "Lukas", "Chiara", "Olivia", "Henri", "Yuki", "Noah", "Elena", "Pieter", "Isabelle", "Thomas", "Giulia", "Max", "Charlotte", "Omar", "Anna", "Félix", "Sara"];
const lastNames = ["Moreau", "Keller", "Rossi", "Laurent", "Bauer", "Fontaine", "Hughes", "Visser", "Martin", "Conti", "Tanaka", "Dubois", "Meier", "Bennett", "Ricci", "Lambert", "Weber", "Janssens", "Mercier", "Carter"];

/** Country mix for the first 87 sales, then for the remaining 13. Sums are exact. */
export const COUNTRY_WEIGHTS: [string, number][] = [
  ["FR", 24], ["CH", 14], ["US", 13], ["GB", 11], ["DE", 8], ["IT", 6], ["BE", 4], ["NL", 3], ["JP", 2], ["AE", 2],
];

function countrySequence(n: number, rand: () => number) {
  const counts = allocate(n, COUNTRY_WEIGHTS.map(([, w]) => w));
  const seq: string[] = [];
  COUNTRY_WEIGHTS.forEach(([c], i) => {
    for (let k = 0; k < counts[i]; k++) seq.push(c);
  });
  for (let i = seq.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [seq[i], seq[j]] = [seq[j], seq[i]];
  }
  return seq;
}

const OPEN = Date.parse(studioEdition.publicAt);
const PRIVATE = Date.parse(studioEdition.privateAt);
const SHIP: Record<string, number> = { FR: 35, DE: 35, IT: 35, BE: 35, NL: 35, CH: 55, GB: 55, US: 85, JP: 85, AE: 85 };
const TAX: Record<string, number> = { FR: 0.2, DE: 0.19, IT: 0.22, BE: 0.21, NL: 0.21, CH: 0.081, GB: 0.2, US: 0, JP: 0.1, AE: 0.05 };

let cache: { paid: Order[]; failed: Order[] } | null = null;

/** 100 paid orders (edition numbers 1–100) and 7 failed attempts, generated once. */
export function seedOrders() {
  if (cache) return cache;
  const rand = mulberry32(1952);
  const first = countrySequence(87, rand);
  const rest = countrySequence(13, rand);
  const countries = [...first, ...rest];
  const paid: Order[] = countries.map((country, i) => {
    // 41 sales during private access, then a steep public opening curve.
    const t =
      i < 41
        ? PRIVATE + Math.floor((i / 41) ** 1.6 * 20 * 3600_000 + rand() * 600_000)
        : OPEN + Math.floor(((i - 41) / 59) ** 2.2 * 30 * 3600_000 + rand() * 900_000);
    const ship = SHIP[country];
    const tax = Math.round(studioEdition.priceEUR * TAX[country]);
    return {
      id: `SE01-${String(1001 + i)}`,
      collectorName: `${firstNames[Math.floor(rand() * firstNames.length)]} ${lastNames[Math.floor(rand() * lastNames.length)]}`,
      country,
      releaseSlug: studioEdition.slug,
      editionNumber: i + 1,
      items: [{ productId: "prd-golfer-studio-01", title: studioEdition.title, qty: 1, priceEUR: studioEdition.priceEUR }],
      subtotalEUR: studioEdition.priceEUR,
      shippingEUR: ship,
      taxEUR: tax,
      totalEUR: studioEdition.priceEUR + ship + tax,
      payment: "paid",
      fulfilment: "unfulfilled",
      createdAt: new Date(t).toISOString(),
      source: "seed",
    };
  });
  const failed: Order[] = Array.from({ length: 8 }, (_, i) => {
    const country = countries[(i * 11) % countries.length];
    return {
      id: `SE01-F${String(101 + i)}`,
      collectorName: `${firstNames[(i * 5) % firstNames.length]} ${lastNames[(i * 7) % lastNames.length]}`,
      country,
      releaseSlug: studioEdition.slug,
      items: [{ productId: "prd-golfer-studio-01", title: studioEdition.title, qty: 1, priceEUR: studioEdition.priceEUR }],
      subtotalEUR: studioEdition.priceEUR,
      shippingEUR: 0,
      taxEUR: 0,
      totalEUR: studioEdition.priceEUR,
      payment: "failed",
      fulfilment: "unfulfilled",
      createdAt: new Date(OPEN + (i + 1) * 2.5 * 3600_000).toISOString(),
      source: "seed",
    };
  });
  cache = { paid, failed };
  return cache;
}

export const TRAFFIC_SOURCES: [string, number][] = [
  ["Collector newsletter", 34],
  ["Direct", 22],
  ["Instagram", 19],
  ["Gallery referral", 9],
  ["Organic search", 11],
  ["Press", 5],
];

export const ENQUIRY_SEED = [
  { id: "ENQ-0141", artwork: "The Golf Cart", collector: "Henri Mercier", country: "FR", kind: "Private viewing", status: "Advisor assigned", at: "2027-03-10" },
  { id: "ENQ-0142", artwork: "Enzo II Bronze", collector: "Olivia Bennett", country: "GB", kind: "Enquiry", status: "Proposal sent", at: "2027-03-10" },
  { id: "ENQ-0143", artwork: "The Golfer", collector: "Lukas Meier", country: "CH", kind: "Enquiry", status: "New", at: "2027-03-12" },
  { id: "ENQ-0144", artwork: "The Musicians", collector: "Yuki Tanaka", country: "JP", kind: "Shipping information", status: "Answered", at: "2027-03-12" },
  { id: "ENQ-0145", artwork: "The Putter", collector: "Noah Carter", country: "US", kind: "Speak with an advisor", status: "Call booked", at: "2027-03-13" },
];
