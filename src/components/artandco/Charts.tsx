"use client";

import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { observedPrices } from "@/lib/data/artandco";
import { useT } from "@/lib/i18n";

/** Validated on #0F1B2D: bronze vs steel blue, CVD ΔE ≥ 23. */
export const C = { bronze: "#BF8F3A", resin: "#5F8DDB", ink: "#F4F1EA", muted: "rgba(244,241,234,0.55)", grid: "rgba(244,241,234,0.12)", surface: "#0F1B2D" };

const eur = (n: number, lang: string) => new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

export function CountUp({ to, format = (n: number) => String(Math.round(n)), className = "" }: { to: number; format?: (n: number) => string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      queueMicrotask(() => setV(to));
      return;
    }
    const c = animate(0, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {format(v)}
    </span>
  );
}

function TooltipBox({ active, payload, lang }: { active?: boolean; payload?: { payload: (typeof observedPrices)[number] }[]; lang: string }) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return (
    <div className="border border-ivory/15 bg-[#0B1422] px-3 py-2 text-[12px] text-ivory shadow-xl">
      <p className="display text-[1.1rem]">{p.title}</p>
      <p className="tabular-nums text-ivory/70">
        {eur(p.price, lang)} · {p.material === "bronze" ? "Bronze" : lang === "fr" ? "Résine" : "Resin"}
      </p>
    </div>
  );
}

export function PriceChart() {
  const { l, lang } = useT();
  const data = [...observedPrices].sort((a, b) => b.price - a.price);
  return (
    <figure>
      <div className="mb-5 flex flex-wrap items-center gap-5 text-[12px] text-ivory/70" aria-hidden>
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-[2px]" style={{ background: C.bronze }} /> Bronze</span>
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-[2px]" style={{ background: C.resin }} /> {l({ en: "Resin", fr: "Résine" })}</span>
      </div>
      <div className="h-[380px] w-full">
        <ResponsiveContainer>
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 84, bottom: 0, left: 0 }} barCategoryGap={6}>
            <XAxis type="number" hide domain={[0, 42000]} />
            <YAxis type="category" dataKey="title" width={118} tickLine={false} axisLine={false} tick={{ fill: C.muted, fontSize: 12 }} />
            <Tooltip cursor={{ fill: "rgba(244,241,234,0.05)" }} content={<TooltipBox lang={lang} />} />
            <Bar dataKey="price" radius={[0, 4, 4, 0]} isAnimationActive animationDuration={1400}>
              {data.map((d) => (
                <Cell key={d.title} fill={d.material === "bronze" ? C.bronze : C.resin} />
              ))}
              <LabelList dataKey="price" position="right" formatter={(v: unknown) => eur(Number(v), lang)} style={{ fill: C.ink, fontSize: 12 }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <figcaption className="mt-4 text-[12px] text-ivory/50">
        {l({ en: "Prices displayed on the nine public shop pages of forchino.com, read on 18 December 2026. They are list prices, not sales.", fr: "Prix affichés sur les neuf fiches publiques de la boutique forchino.com, relevés le 18 décembre 2026. Ce sont des prix affichés, pas des ventes." })}
      </figcaption>
      <table className="sr-only">
        <caption>Observed shop prices</caption>
        <tbody>
          {data.map((d) => (
            <tr key={d.title}><th>{d.title}</th><td>{d.material}</td><td>{d.price}</td></tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** Funnel of the prototype's fictional launch dataset. */
export function DemoFunnel() {
  const { l, lang } = useT();
  const steps = [
    { k: l({ en: "Unique visitors", fr: "Visiteurs uniques" }), v: 12450 },
    { k: l({ en: "Pre-registered collectors", fr: "Collectionneurs préinscrits" }), v: 1240 },
    { k: l({ en: "Paid orders", fr: "Commandes payées" }), v: 87 },
  ];
  const fmt = (n: number) => n.toLocaleString(lang === "fr" ? "fr-FR" : "en-GB");
  return (
    <ol className="space-y-5">
      {steps.map((s, i) => {
        const w = Math.max(2, Math.sqrt(s.v / steps[0].v) * 100);
        return (
          <li key={s.k}>
            <div className="flex items-baseline justify-between text-[13px]">
              <span className="text-ivory/70">{s.k}</span>
              <span className="display text-[1.6rem] tabular-nums text-ivory">
                <CountUp to={s.v} format={(n) => fmt(Math.round(n))} />
              </span>
            </div>
            <div className="mt-2 h-2 w-full bg-ivory/10">
              <div className="h-2 rounded-r-[4px] transition-[width] duration-[1.4s] ease-out" style={{ width: `${w}%`, background: i === 2 ? C.bronze : C.resin }} />
            </div>
          </li>
        );
      })}
      <li className="pt-2 text-[12px] text-ivory/50">
        {l({ en: "Bar length on a square-root scale so the last step stays visible. Fictional dataset of this prototype: €82,650 revenue, 87% sell-through.", fr: "Longueur des barres en racine carrée pour garder la dernière étape visible. Données fictives de ce prototype : 82 650 € de ventes, 87 % écoulés." })}
      </li>
    </ol>
  );
}
