"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "@/lib/i18n";

/**
 * A quiet "View" disc that follows the pointer over artworks (elements with data-cursor).
 * Fine pointers only; the native cursor is kept for accessibility.
 */
export function Cursor() {
  const { l } = useT();
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    let magnet: HTMLElement | null = null;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const release = () => {
      if (magnet) {
        magnet.style.transform = "";
        magnet = null;
      }
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      // Magnetic call-to-action buttons: they lean gently towards the pointer.
      const m = reduce ? null : (e.target as HTMLElement | null)?.closest<HTMLElement>(".btn-primary, .btn-light, [data-magnetic]");
      if (m !== magnet) release();
      if (m) {
        magnet = m;
        const r = m.getBoundingClientRect();
        const dx = (x - (r.left + r.width / 2)) * 0.22;
        const dy = (y - (r.top + r.height / 2)) * 0.35;
        m.style.transition = "transform 0.5s cubic-bezier(0.22,1,0.36,1), color 0.5s, background-color 0.3s";
        m.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      }
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(el ? el.dataset.cursor || "view" : null);
    };
    const loop = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      if (ref.current) ref.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
      release();
    };
  }, []);
  const text = label === "zoom" ? l({ en: "Zoom", fr: "Zoom" }) : label === "drag" ? l({ en: "Drag", fr: "Glisser" }) : l({ en: "View", fr: "Voir" });
  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[150] hidden md:block">
      <div
        className={`flex h-20 w-20 items-center justify-center rounded-full bg-charcoal/85 text-[12px] tracking-wide text-ivory backdrop-blur-sm transition-[opacity,transform] duration-300 ease-out ${label ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
      >
        {text}
      </div>
    </div>
  );
}
