import type { Currency, Lang } from "./types";

/** Demonstration exchange rates (1 EUR = x). Not live market data. */
export const DEMO_RATES: Record<Currency, number> = { EUR: 1, CHF: 0.94, USD: 1.08, GBP: 0.85 };
export const DEMO_RATES_DATE = "18 December 2026";
export const CURRENCIES: Currency[] = ["EUR", "CHF", "USD", "GBP"];

export function convert(eur: number, currency: Currency) {
  return eur * DEMO_RATES[currency];
}

export function formatMoney(eur: number, currency: Currency, lang: Lang, opts: { exact?: boolean } = {}) {
  const value = convert(eur, currency);
  const rounded = currency === "EUR" || opts.exact ? value : Math.round(value / 10) * 10;
  return new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-GB", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(rounded);
}

export function formatEUR(eur: number, lang: Lang = "en") {
  return formatMoney(eur, "EUR", lang);
}

export const formatNumber = (n: number, lang: Lang = "en") =>
  new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-GB").format(n);
