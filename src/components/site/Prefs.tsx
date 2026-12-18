"use client";

import { CURRENCIES } from "@/lib/currency";
import { useDemo } from "@/lib/store";
import type { Currency } from "@/lib/types";

export function LangSwitch({ className = "" }: { className?: string }) {
  const lang = useDemo((s) => s.lang);
  const set = useDemo((s) => s.set);
  return (
    <div className={`flex items-center gap-1 text-[13px] ${className}`} role="group" aria-label="Language">
      {(["en", "fr"] as const).map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span className="text-stone">/</span>}
          <button
            onClick={() => set({ lang: l })}
            aria-pressed={lang === l}
            className={lang === l ? "text-current" : "text-current/50 hover:text-current"}
            lang={l}
          >
            {l.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}

export function CurrencySelect({ className = "" }: { className?: string }) {
  const currency = useDemo((s) => s.currency);
  const set = useDemo((s) => s.set);
  return (
    <label className={`relative inline-flex items-center text-[13px] ${className}`}>
      <span className="sr-only">Currency</span>
      <select
        value={currency}
        onChange={(e) => set({ currency: e.target.value as Currency })}
        className="cursor-pointer appearance-none bg-transparent pr-3 focus:outline-none"
      >
        {CURRENCIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <span aria-hidden className="pointer-events-none absolute right-0 text-[9px]">▾</span>
    </label>
  );
}
