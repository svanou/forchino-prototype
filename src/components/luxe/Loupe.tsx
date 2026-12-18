"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Jeweller's loupe: a round lens that follows a fine pointer and enlarges the photograph
 * beneath it, the way a collector leans in at a vitrine.
 */
export function Loupe({ src, children, zoom = 2.6, size = 190 }: { src?: string; children: React.ReactNode; zoom?: number; size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [nat, setNat] = useState<{ w: number; h: number } | null>(null);
  useEffect(() => {
    if (!src) return;
    const img = new Image();
    img.onload = () => setNat({ w: img.naturalWidth, h: img.naturalHeight });
    img.src = src;
  }, [src]);
  // Match object-fit: cover so the lens shows exactly what lies beneath it.
  const k = p && nat ? Math.max(p.w / nat.w, p.h / nat.h) : 1;
  const dw = p && nat ? nat.w * k : 0;
  const dh = p && nat ? nat.h * k : 0;
  const ox = p ? (p.w - dw) / 2 : 0;
  const oy = p ? (p.h - dh) / 2 : 0;
  return (
    <div
      ref={ref}
      className="relative"
      onPointerMove={(e) => {
        if (!src || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        setP({ x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height });
      }}
      onPointerLeave={() => setP(null)}
    >
      {children}
      {src && p && nat && (
        <span
          aria-hidden
          className="pointer-events-none absolute z-10 hidden rounded-full border border-[#bf8f3a]/70 shadow-[0_18px_50px_-12px_rgba(25,25,24,0.45),inset_0_0_0_6px_rgba(253,252,250,0.55)] md:block"
          style={{
            width: size,
            height: size,
            left: p.x - size / 2,
            top: p.y - size / 2,
            backgroundColor: "#f3f0ea",
            backgroundImage: `url(${src})`,
            backgroundRepeat: "no-repeat",
            backgroundBlendMode: "multiply",
            backgroundSize: `${dw * zoom}px ${dh * zoom}px`,
            backgroundPosition: `${size / 2 - (p.x - ox) * zoom}px ${size / 2 - (p.y - oy) * zoom}px`,
          }}
        />
      )}
    </div>
  );
}
