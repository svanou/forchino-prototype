import type { AnalyticsEvent, AnalyticsEventName } from "./types";

type Params = AnalyticsEvent["params"];
type Listener = (e: AnalyticsEvent) => void;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

const listeners = new Set<Listener>();
let counter = 0;

/**
 * Mock analytics layer. Events are pushed to `window.dataLayer` using GA4
 * recommended event names, so a future Google Tag Manager container can pick
 * them up unchanged. Nothing leaves the browser in this prototype.
 */
export function track(name: AnalyticsEventName, params: Params = {}) {
  const event: AnalyticsEvent = { id: `${Date.now()}-${counter++}`, name, at: Date.now(), params };
  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({ event: name, ...params, prototype: true });
  }
  listeners.forEach((l) => l(event));
  return event;
}

export function onTrack(l: Listener) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

/** Enquiries are a separate conversion from direct purchases. */
export const CONVERSION_GROUPS: Record<string, AnalyticsEventName[]> = {
  discovery: ["view_artwork", "view_item", "view_release", "save_artwork"],
  relationship: ["register_interest", "join_waitlist", "submit_enquiry"],
  commerce: ["add_to_cart", "begin_checkout", "add_shipping_info", "add_payment_info", "payment_failed", "purchase"],
  aftercare: ["view_certificate"],
};
