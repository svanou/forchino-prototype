"use client";

import { formatMoney } from "@/lib/currency";
import { useDemo } from "@/lib/store";

export function Price({ eur, className = "", showEUR = true }: { eur: number; className?: string; showEUR?: boolean }) {
  const currency = useDemo((s) => s.currency);
  const lang = useDemo((s) => s.lang);
  return (
    <span className={className}>
      {currency !== "EUR" && "≈ "}
      {formatMoney(eur, currency, lang)}
      {currency !== "EUR" && showEUR && (
        <span className="ml-2 text-[0.8em] text-muted">({formatMoney(eur, "EUR", lang)})</span>
      )}
    </span>
  );
}
