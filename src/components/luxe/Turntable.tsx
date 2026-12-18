"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useT } from "@/lib/i18n";

type Light = "gallery" | "warm" | "evening" | "daylight";
const LIGHTS: Record<Light, { label: { en: string; fr: string }; filter: string; glow: string; bg: string }> = {
  gallery: { label: { en: "Gallery", fr: "Galerie" }, filter: "contrast(1.04)", glow: "rgba(255,255,255,0.55)", bg: "#F6F4EF" },
  daylight: { label: { en: "Daylight", fr: "Lumière du jour" }, filter: "brightness(1.06) saturate(1.02)", glow: "rgba(235,245,255,0.6)", bg: "#F3F5F7" },
  warm: { label: { en: "Warm", fr: "Chaude" }, filter: "sepia(0.18) saturate(1.1) brightness(1.02)", glow: "rgba(255,214,160,0.55)", bg: "#F4EDE2" },
  evening: { label: { en: "Evening", fr: "Soirée" }, filter: "brightness(0.78) contrast(1.12) sepia(0.12)", glow: "rgba(255,190,120,0.5)", bg: "#2B2723" },
};

/**
 * A 360° view built from a ring of studio photographs: drag to turn, the two nearest
 * views cross-fade with a slight parallax, and a movable light sweeps across the surface.
 */
export function Turntable({ views, title, className = "" }: { views: string[]; title: string; className?: string }) {
  const { l } = useT();
  const reduce = useReducedMotion();
  const n = views.length;
  const [pos, setPos] = useState(0); // continuous, in view units
  const [light, setLight] = useState<Light>("gallery");
  const [glow, setGlow] = useState({ x: 35, y: 25 });
  const [zoom, setZoom] = useState(false);
  const [loaded, setLoaded] = useState(0);
  const drag = useRef<{ x: number; p: number; t: number; v: number } | null>(null);
  const vel = useRef(0);
  const idle = useRef(true);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    views.forEach((src) => {
      const im = new Image();
      im.onload = () => alive && setLoaded((c) => c + 1);
      im.src = src;
    });
    return () => {
      alive = false;
    };
  }, [views]);

  // Inertia and a slow idle rotation until the visitor takes over.
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(64, t - last) / 1000;
      last = t;
      if (!drag.current) {
        if (Math.abs(vel.current) > 0.01) {
          setPos((p) => p + vel.current * dt);
          vel.current *= Math.pow(0.04, dt);
        } else if (idle.current && !reduce) {
          setPos((p) => p + 0.18 * dt);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  const wrap = (p: number) => ((p % n) + n) % n;
  const p = wrap(pos);
  const a = Math.floor(p);
  const b = (a + 1) % n;
  const f = p - a;
  const ease = f * f * (3 - 2 * f);
  const deg = Math.round((p / n) * 360);

  const onDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, p: pos, t: performance.now(), v: 0 };
    idle.current = false;
    vel.current = 0;
  };
  const onMove = (e: React.PointerEvent) => {
    const r = box.current?.getBoundingClientRect();
    if (r) setGlow({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
    if (!drag.current || !r) return;
    const dx = e.clientX - drag.current.x;
    const next = drag.current.p - (dx / r.width) * n * 0.9;
    const now = performance.now();
    const dtt = Math.max(1, now - drag.current.t) / 1000;
    drag.current.v = (next - pos) / dtt;
    drag.current.t = now;
    setPos(next);
  };
  const onUp = () => {
    if (drag.current) vel.current = Math.max(-6, Math.min(6, drag.current.v * 0.6));
    drag.current = null;
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { idle.current = false; setPos((q) => Math.round(q) + 1); }
    if (e.key === "ArrowLeft") { idle.current = false; setPos((q) => Math.round(q) - 1); }
  };
  const L = LIGHTS[light];
  const shift = (f - 0.5) * 2; // -1..1

  return (
    <div className={className}>
      <div
        ref={box}
        className="relative cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
        style={{ aspectRatio: "3/2", background: L.bg, transition: "background 0.8s" }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onDoubleClick={() => setZoom((z) => !z)}
        onKeyDown={onKey}
        tabIndex={0}
        role="img"
        aria-label={`${title}, 360° view, ${deg}°. ${l({ en: "Drag or use the arrow keys to turn.", fr: "Glissez ou utilisez les flèches pour tourner." })}`}
        data-cursor="drag"
      >
        <div className="absolute inset-0 transition-transform duration-700 ease-out" style={{ transform: zoom ? "scale(1.7)" : "scale(1.12)", transformOrigin: `${glow.x}% ${glow.y}%` }}>
          {views.map((src, i) => {
            const op = i === a ? 1 - ease : i === b ? ease : 0;
            const dx = i === a ? -shift * 2 : i === b ? (1 - f) * 2 : 0;
            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={src}
                src={src}
                alt=""
                draggable={false}
                className="absolute inset-0 h-full w-full object-contain mix-blend-multiply"
                style={{ opacity: op, transform: `translateX(${dx}%)`, filter: L.filter, transition: "filter 0.8s" }}
              />
            );
          })}
        </div>
        {/* Movable light: a soft specular pool that follows the pointer */}
        <div
          className="pointer-events-none absolute inset-0 mix-blend-soft-light transition-[background] duration-300"
          style={{ background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, ${L.glow} 0%, transparent 45%)` }}
        />
        {loaded < n && (
          <div className="absolute inset-x-0 bottom-0 h-px bg-line">
            <div className="h-px bg-charcoal transition-[width]" style={{ width: `${(loaded / n) * 100}%` }} />
          </div>
        )}
        <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-3 text-[11px] tracking-wide text-charcoal/60">
          <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
            <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeOpacity="0.25" />
            {views.map((_, i) => {
              const t = (i / n) * Math.PI * 2 - Math.PI / 2;
              return <circle key={i} cx={20 + 17 * Math.cos(t)} cy={20 + 17 * Math.sin(t)} r="1.6" fill="currentColor" fillOpacity="0.5" />;
            })}
            <line x1="20" y1="20" x2={20 + 14 * Math.cos((p / n) * Math.PI * 2 - Math.PI / 2)} y2={20 + 14 * Math.sin((p / n) * Math.PI * 2 - Math.PI / 2)} stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span className="tabular-nums">{deg}°</span>
        </div>
        <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 text-[11px] text-charcoal/50" style={{ color: light === "evening" ? "rgba(244,241,234,0.6)" : undefined }}>
          {l({ en: "Drag to turn · double-click to look closer", fr: "Glissez pour tourner · double-clic pour approcher" })}
        </p>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label={l({ en: "Lighting", fr: "Éclairage" })}>
          {(Object.keys(LIGHTS) as Light[]).map((k) => (
            <button key={k} onClick={() => setLight(k)} aria-pressed={light === k} className={`chip ${light === k ? "border-charcoal bg-charcoal text-ivory" : ""}`}>
              {l(LIGHTS[k].label)}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button className="chip" onClick={() => { idle.current = false; setPos((q) => Math.round(q) - 1); }} aria-label={l({ en: "Previous view", fr: "Vue précédente" })}>←</button>
          <button className="chip" onClick={() => { idle.current = false; setPos((q) => Math.round(q) + 1); }} aria-label={l({ en: "Next view", fr: "Vue suivante" })}>→</button>
        </div>
      </div>
    </div>
  );
}
