"use client";

import { useState } from "react";
import { useT } from "@/lib/i18n";

type Ref = { id: string; h: number; w: number; label: { en: string; fr: string }; draw: (w: number, h: number) => React.ReactNode };

const REFS: Ref[] = [
  {
    id: "hand",
    h: 19,
    w: 9,
    label: { en: "A hand, 19 cm", fr: "Une main, 19 cm" },
    draw: (w, h) => (
      <svg viewBox="0 0 90 190" width={w} height={h} aria-hidden>
        <path d="M30 190 V110 Q18 100 14 80 L6 52 Q4 44 11 43 Q17 43 20 52 L28 78 V20 Q28 12 35 12 Q42 12 42 20 V70 V8 Q42 0 49 0 Q56 0 56 8 V70 V14 Q56 6 63 6 Q70 6 70 14 V76 V30 Q70 23 76 23 Q83 23 83 30 V110 Q83 140 70 155 V190 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "bottle",
    h: 30,
    w: 7.5,
    label: { en: "A wine bottle, 30 cm", fr: "Une bouteille de vin, 30 cm" },
    draw: (w, h) => (
      <svg viewBox="0 0 75 300" width={w} height={h} aria-hidden>
        <path d="M28 0 H47 V70 Q47 95 66 115 Q75 125 75 140 V292 Q75 300 67 300 H8 Q0 300 0 292 V140 Q0 125 9 115 Q28 95 28 70 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "book",
    h: 29.7,
    w: 21,
    label: { en: "An A4 book, 29.7 cm", fr: "Un livre A4, 29,7 cm" },
    draw: (w, h) => (
      <svg viewBox="0 0 210 297" width={w} height={h} aria-hidden>
        <rect x="1" y="1" width="208" height="295" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <line x1="14" y1="1" x2="14" y2="296" stroke="currentColor" strokeWidth="1" />
      </svg>
    ),
  },
];

/** True-scale comparison of a work against familiar objects, using the published dimensions. */
export function ScaleView({ photo, title, dims }: { photo?: string; title: string; dims: [number, number, number] }) {
  const { l, lang } = useT();
  const [ref, setRef] = useState(REFS[1]);
  const sorted = [...dims].sort((x, y) => y - x);
  const h = sorted[0];
  const w = sorted[1];
  const scene = 360; // px for the tallest object
  const k = scene / Math.max(h, ref.h);
  const fmt = (n: number) => n.toLocaleString(lang === "fr" ? "fr-FR" : "en-GB");
  return (
    <div>
      <div className="relative flex items-end justify-center gap-10 border-b border-charcoal/30 bg-paper px-6 pb-8 pt-10" style={{ height: scene + 90 }}>
        <div className="relative flex flex-col items-center" style={{ height: h * k, width: w * k }}>
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt={`${title}, to scale`} className="h-full w-full object-cover mix-blend-multiply" />
          ) : (
            <div className="h-full w-full bg-line" />
          )}
          <span className="pointer-events-none absolute inset-0 border border-dashed border-charcoal/35" />
          <span className="absolute -top-6 whitespace-nowrap text-[12px] tabular-nums text-muted">{fmt(h)} cm</span>
          <span className="absolute -bottom-6 whitespace-nowrap text-[12px] tabular-nums text-muted">{fmt(w)} cm</span>
        </div>
        <div className="relative flex flex-col items-center text-charcoal/60">
          {ref.draw(ref.w * k, ref.h * k)}
          <span className="absolute -top-6 whitespace-nowrap text-[12px] tabular-nums text-muted">{fmt(ref.h)} cm</span>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={l({ en: "Compare with", fr: "Comparer avec" })}>
        {REFS.map((r) => (
          <button key={r.id} onClick={() => setRef(r)} aria-pressed={ref.id === r.id} className={`chip ${ref.id === r.id ? "border-charcoal bg-charcoal text-ivory" : ""}`}>
            {l(r.label)}
          </button>
        ))}
      </div>
      <p className="caption mt-4">
        {l({
          en: "Drawn to scale from the dimensions published on forchino.com. The dashed frame shows the height and width; the photograph is cropped to it.",
          fr: "Dessiné à l’échelle d’après les dimensions publiées sur forchino.com. Le cadre pointillé indique hauteur et largeur ; la photographie y est recadrée.",
        })}
      </p>
    </div>
  );
}
