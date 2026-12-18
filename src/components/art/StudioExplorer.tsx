"use client";

import Link from "next/link";
import { useState } from "react";
import { EXAMPLE_PROMPTS, explore, type ExploreResult } from "@/lib/search";
import { useT } from "@/lib/i18n";
import { ArtworkImage } from "./ArtworkImage";
import { Price } from "@/components/ui/Price";

type Turn = { q: string; r: ExploreResult };

export function StudioExplorer() {
  const { lang, l } = useT();
  const [q, setQ] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const ask = (text: string) => {
    if (!text.trim()) return;
    setTurns((t) => [...t, { q: text, r: explore(text, lang) }]);
    setQ("");
  };
  return (
    <div className="flex h-full flex-col">
      <p className="text-[13px] leading-relaxed text-muted">
        {l({
          en: "Describe what you are drawn to and the studio will suggest works from the catalogue. This demonstration uses local search over structured data — no AI service is connected, and it never invents details.",
          fr: "Décrivez ce qui vous attire et l’atelier vous suggérera des œuvres du catalogue. Cette démonstration utilise une recherche locale sur des données structurées — aucun service d’IA n’est connecté, et rien n’est inventé.",
        })}
      </p>
      <div className="mt-6 flex-1 space-y-8">
        {turns.length === 0 && (
          <ul className="space-y-2">
            {EXAMPLE_PROMPTS[lang].map((p) => (
              <li key={p}>
                <button onClick={() => ask(p)} className="display-italic text-left text-[1.35rem] leading-snug text-charcoal/80 hover:text-charcoal">
                  “{p}”
                </button>
              </li>
            ))}
          </ul>
        )}
        {turns.map((t, i) => (
          <div key={i}>
            <p className="display-italic text-[1.35rem]">“{t.q}”</p>
            <p className="mt-3 text-[14px]">{t.r.intro}</p>
            {t.r.note && <p className="mt-1 text-[13px] text-muted">{t.r.note}</p>}
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {t.r.works.map(({ artwork: a, reason, priceEUR }) => (
                <li key={a.slug}>
                  <Link href={`/works/${a.slug}`} className="flex items-center gap-4 py-3 hover:bg-ivory">
                    <ArtworkImage plate={a.plate} title={a.title} ratio="1/1" className="w-16 shrink-0" label={false} />
                    <span className="min-w-0 flex-1">
                      <span className="display block text-[1.25rem] leading-tight">{a.title}</span>
                      <span className="block truncate text-[12px] text-muted">{reason}</span>
                    </span>
                    {priceEUR && <Price eur={priceEUR} showEUR={false} className="shrink-0 text-[13px]" />}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(q);
        }}
        className="sticky bottom-0 mt-8 flex gap-3 border-t border-line bg-paper pt-4"
      >
        <label className="flex-1">
          <span className="sr-only">{l({ en: "Ask the studio", fr: "Demander à l’atelier" })}</span>
          <input className="field" value={q} onChange={(e) => setQ(e.target.value)} placeholder={l({ en: "I am interested in…", fr: "Je m’intéresse à…" })} />
        </label>
        <button className="btn btn-primary">{l({ en: "Ask", fr: "Demander" })}</button>
      </form>
    </div>
  );
}
