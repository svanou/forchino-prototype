import type { Collector } from "../types";

/** Fictional collector used for the demonstration account. */
export const demoCollector: Collector = {
  id: "col-demo-001",
  name: "Camille Vautrin",
  email: "camille.vautrin@example.com",
  city: "Geneva",
  country: "CH",
  memberSince: "2027-02-12",
  earlyAccess: true,
  demo: true,
};

/** A prior acquisition, fictional, so the collection never looks empty. */
export const priorAcquisition = {
  id: "ACQ-2025-0412",
  artworkSlug: "pool-party",
  title: "Pool Party",
  editionLabel: "Gallery edition · Painted resin",
  editionNumber: 5,
  editionSize: 8,
  acquiredAt: "2025-10-04",
  priceEUR: 11500,
};
