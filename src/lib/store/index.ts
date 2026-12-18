"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { AnalyticsEvent, Currency, FulfilmentStatus, Lang, Order, PaymentStatus, Release, ReleaseState, Reservation } from "../types";
import { studioEdition } from "../data/catalogue";

export const RESERVATION_MS = 10 * 60 * 1000;

export interface CartLine {
  productId: string;
  qty: number;
}

export interface Enquiry {
  id: string;
  artworkSlug: string;
  kind: string;
  name: string;
  email: string;
  country: string;
  message: string;
  at: number;
}

export interface DemoState {
  // preferences
  lang: Lang;
  currency: Currency;
  favourites: string[];
  controlsHidden: boolean;
  debugAnalytics: boolean;
  newsletter: boolean;
  commsPrefs: { releases: boolean; exhibitions: boolean; studio: boolean };

  // identity
  signedIn: boolean;

  // release + commerce
  releaseState: ReleaseState;
  registeredInterest: boolean;
  waitlisted: boolean;
  cart: CartLine[];
  reservations: Reservation[];
  sessionOrders: Order[];
  enquiries: Enquiry[];
  declineNextPayment: boolean;
  lastOrderId: string | null;

  // studio
  releases: Release[];
  checklist: Record<string, boolean>;
  orderOverrides: Record<string, { fulfilment?: FulfilmentStatus; payment?: PaymentStatus }>;

  // analytics
  events: AnalyticsEvent[];
}

interface Actions {
  set: (partial: Partial<DemoState>) => void;
  toggleFavourite: (slug: string) => boolean;
  addToCart: (productId: string, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  pushEvent: (e: AnalyticsEvent) => void;
  upsertRelease: (r: Release) => void;
  setOrderStatus: (id: string, patch: { fulfilment?: FulfilmentStatus; payment?: PaymentStatus }) => void;
  resetDemo: () => void;
}

const initial: DemoState = {
  lang: "en",
  currency: "EUR",
  favourites: [],
  controlsHidden: false,
  debugAnalytics: false,
  newsletter: false,
  commsPrefs: { releases: true, exhibitions: true, studio: false },
  signedIn: false,
  releaseState: "public",
  registeredInterest: false,
  waitlisted: false,
  cart: [],
  reservations: [],
  sessionOrders: [],
  enquiries: [],
  declineNextPayment: false,
  lastOrderId: null,
  releases: [studioEdition],
  checklist: {
    assets: true,
    artist: true,
    product: true,
    pricing: true,
    stock: true,
    shipping: true,
    payment: true,
    analytics: true,
    emails: false,
    legal: false,
    mobile: true,
    load: false,
    incident: true,
  },
  orderOverrides: {},
  events: [],
};

export const useDemo = create<DemoState & Actions>()(
  persist(
    (set, get) => ({
      ...initial,
      set: (partial) => set(partial),
      toggleFavourite: (slug) => {
        const has = get().favourites.includes(slug);
        set({ favourites: has ? get().favourites.filter((s) => s !== slug) : [...get().favourites, slug] });
        return !has;
      },
      addToCart: (productId, qty = 1) => {
        const cart = get().cart;
        const line = cart.find((l) => l.productId === productId);
        set({
          cart: line
            ? cart.map((l) => (l.productId === productId ? { ...l, qty: l.qty + qty } : l))
            : [...cart, { productId, qty }],
        });
      },
      removeFromCart: (productId) => set({ cart: get().cart.filter((l) => l.productId !== productId) }),
      setQty: (productId, qty) =>
        set({ cart: get().cart.map((l) => (l.productId === productId ? { ...l, qty: Math.max(1, Math.min(5, qty)) } : l)) }),
      clearCart: () => set({ cart: [] }),
      pushEvent: (e) => set({ events: [e, ...get().events].slice(0, 150) }),
      upsertRelease: (r) => {
        const exists = get().releases.some((x) => x.slug === r.slug);
        set({ releases: exists ? get().releases.map((x) => (x.slug === r.slug ? r : x)) : [...get().releases, r] });
      },
      setOrderStatus: (id, patch) =>
        set({ orderOverrides: { ...get().orderOverrides, [id]: { ...get().orderOverrides[id], ...patch } } }),
      resetDemo: () => {
        const { lang, currency, controlsHidden } = get();
        set({ ...initial, lang, currency, controlsHidden });
      },
    }),
    {
      name: "forchino-prototype-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);

export const useLang = () => useDemo((s) => s.lang);
export const useCurrency = () => useDemo((s) => s.currency);

import { useSyncExternalStore } from "react";

/** True once persisted demo state has been restored from localStorage. */
export function useHydrated() {
  return useSyncExternalStore(
    (cb) => useDemo.persist.onFinishHydration(cb),
    () => useDemo.persist.hasHydrated(),
    () => false,
  );
}
