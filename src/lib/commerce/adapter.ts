import type { Order, Reservation } from "../types";
import type { InventorySnapshot } from "./inventory";

export type ReserveResult =
  | { ok: true; reservation: Reservation }
  | { ok: false; reason: "sold-out" | "limit-reached" | "not-open" | "no-access" };

export type PaymentResult =
  | { ok: true; order: Order }
  | { ok: false; reason: "declined" | "reservation-expired" | "unsupported-destination" };

export interface CheckoutDetails {
  collectorName: string;
  email: string;
  country: string;
  deliveryMethod: string;
  shippingEUR: number;
  taxEUR: number;
  lines: { productId: string; title: string; qty: number; priceEUR: number }[];
}

/**
 * The storefront only talks to this interface. The prototype ships a local
 * mock (`mock-adapter.ts`); a production build would provide a Shopify
 * Storefront API adapter plus a small server-side inventory service.
 */
export interface CommerceAdapter {
  readonly name: string;
  getInventory(releaseSlug: string): Promise<InventorySnapshot>;
  reserve(releaseSlug: string, collectorId: string): Promise<ReserveResult>;
  releaseReservation(id: string, reason?: "expired" | "released"): Promise<void>;
  pay(args: { reservationId?: string; details: CheckoutDetails; method: "approve" | "decline" }): Promise<PaymentResult>;
  submitEnquiry(args: { artworkSlug: string; kind: string; name: string; email: string; country: string; message: string }): Promise<{ id: string }>;
}
