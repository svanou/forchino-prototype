/**
 * Domain model. The prototype keeps an explicit separation between
 *  - Artwork  : the permanent work of art (exists in the archive forever)
 *  - Edition  : a specific physical interpretation of an artwork (material, size, run)
 *  - Offer    : a commercial decision (price, channel, territories, timing, availability)
 */

export type Lang = "en" | "fr";
export type Currency = "EUR" | "CHF" | "USD" | "GBP";
export type L10n = { en: string; fr: string };

/** Where a fact comes from. `verified` = published by the artist (forchino.com). */
export type Source = "verified" | "listed" | "demo";
export type Sourced<T> = { value: T; source: Source };

export type SeriesSlug =
  | "comoedia-mundi"
  | "me-ne-frego"
  | "la-mirada-negada"
  | "ajustes"
  | "desafinados";

export interface Artist {
  name: string;
  born: Sourced<string>;
  base: Sourced<string>;
  practiceSince: number;
  milestones: { year: string; text: L10n; source: Source }[];
  materials: L10n;
  website: string;
}

export interface Series {
  slug: SeriesSlug;
  title: string;
  started: Sourced<string>;
  approxWorks: Sourced<number>;
  summary: L10n; // paraphrase of the artist's published description
  mood: L10n; // design intent, original copy
  palette: { bg: string; ink: string; accent: string };
  layout: "grand" | "split" | "quiet" | "raw" | "stark";
}

export type PlateMotif =
  | "golfer"
  | "putter"
  | "cart"
  | "car"
  | "musicians"
  | "pool"
  | "figure"
  | "pair"
  | "family"
  | "wine"
  | "papier"
  | "heat"
  | "care"
  | "object";

export interface PlateStyle {
  motif: PlateMotif;
  bg: string;
  body: string;
  skin: string;
  accent: string;
  /** Published photograph (forchino.com) shown in place of the plate. */
  photo?: string;
}

export interface Artwork {
  slug: string;
  title: string;
  series: SeriesSlug;
  year: Sourced<number | null>;
  materials: Sourced<string[]>;
  dimensionsCm: Sourced<[number, number, number] | null>;
  context: L10n; // short editorial context, original copy built on verified facts
  exhibitions: { exhibitionId: string; source: Source }[];
  tags: string[];
  availability: "available" | "enquiry" | "sold" | "archive";
  plate: PlateStyle;
  officialImage?: string;
}

export interface Edition {
  id: string;
  artworkSlug: string;
  label: L10n;
  material: string;
  size: Sourced<number | null>; // run size
  dimensionsCm: Sourced<[number, number, number] | null>;
  numbering: string;
  source: Source;
}

export type OfferChannel = "enquiry" | "direct" | "release";

export interface Offer {
  id: string;
  editionId: string;
  channel: OfferChannel;
  priceEUR: number;
  priceSource: Source;
  territories: "worldwide" | string[];
  available: number | null;
  perCollectorLimit?: number;
  opensAt?: string;
}

export interface Product {
  id: string;
  kind: "fine-art" | "edition" | "object";
  title: string;
  subtitle: L10n;
  artworkSlug?: string;
  offerId: string;
  priceEUR: number;
  speculative?: boolean;
  plate: PlateStyle;
}

export type ReleaseState =
  | "announcement"
  | "registration"
  | "private"
  | "public"
  | "last-three"
  | "sold-out"
  | "payment-failure"
  | "success";

export interface Release {
  slug: string;
  title: string;
  artworkSlug: string;
  editionSize: number;
  priceEUR: number;
  perCollectorLimit: number;
  earlyAccess: boolean;
  announceAt: string;
  privateAt: string;
  publicAt: string;
  status: "draft" | "scheduled" | "live" | "paused" | "sold-out" | "archived";
  demo: true;
  dimensionsCm: [number, number, number];
  material: string;
}

export interface Inventory {
  releaseSlug: string;
  total: number;
  sold: number;
  reserved: number;
}

export interface Reservation {
  id: string;
  releaseSlug: string;
  collectorId: string;
  editionNumber: number;
  createdAt: number;
  expiresAt: number;
  status: "active" | "converted" | "expired" | "released";
}

export interface Collector {
  id: string;
  name: string;
  email: string;
  city: string;
  country: string;
  memberSince: string;
  earlyAccess: boolean;
  demo: true;
}

export type PaymentStatus = "paid" | "failed" | "refunded" | "pending";
export type FulfilmentStatus = "unfulfilled" | "in-production" | "packed" | "shipped" | "delivered";

export interface Order {
  id: string;
  collectorName: string;
  country: string;
  releaseSlug?: string;
  editionNumber?: number;
  items: { productId: string; title: string; qty: number; priceEUR: number }[];
  subtotalEUR: number;
  shippingEUR: number;
  taxEUR: number;
  totalEUR: number;
  payment: PaymentStatus;
  fulfilment: FulfilmentStatus;
  createdAt: string;
  source: "seed" | "session";
}

export interface Certificate {
  id: string;
  orderId: string;
  artworkTitle: string;
  editionLabel: string;
  editionNumber: number;
  editionSize: number;
  issuedAt: string;
  holder: string;
}

export interface Exhibition {
  id: string;
  title: string;
  subtitle?: string;
  venue: string;
  city: string;
  year: string;
  dates?: string;
  kind: "solo" | "group" | "collection" | "award";
  note: L10n;
  source: Source;
}

export interface Story {
  slug: string;
  title: L10n;
  dek: L10n;
  body: L10n[];
  kind: "biography" | "essay" | "studio";
  basis: L10n; // what the story is based on
  plate: PlateStyle;
}

export type AnalyticsEventName =
  | "view_artwork"
  | "view_item"
  | "view_release"
  | "save_artwork"
  | "register_interest"
  | "join_waitlist"
  | "submit_enquiry"
  | "add_to_cart"
  | "begin_checkout"
  | "add_shipping_info"
  | "add_payment_info"
  | "payment_failed"
  | "purchase"
  | "view_certificate"
  | "generate_lead";

export interface AnalyticsEvent {
  id: string;
  name: AnalyticsEventName;
  at: number;
  params: Record<string, string | number | boolean | undefined>;
}
