"use client";

import type { Certificate as Cert } from "@/lib/types";

/** Demonstration certificate. Deliberately watermarked; contains no signature. */
export function Certificate({ c, material, dims }: { c: Cert; material: string; dims?: string }) {
  return (
    <article className="relative overflow-hidden border border-[#d9cfbd] bg-[#FBF8F1] p-8 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)] sm:p-12" aria-label={`Demonstration certificate ${c.id}`}>
      <div className="pointer-events-none absolute inset-3 border border-[#e6dccb]" aria-hidden />
      <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="-rotate-[24deg] whitespace-nowrap font-sans text-[clamp(1.1rem,3.2vw,2.2rem)] tracking-[0.12em] text-burgundy/20">CONCEPT — NOT A VALID CERTIFICATE</span>
      </div>
      <div className="relative">
        <p className="text-center text-[11px] tracking-[0.2em] text-bronze">CERTIFICATE OF AUTHENTICITY · DEMONSTRATION</p>
        <p className="display mt-6 text-center text-[clamp(2rem,5vw,3.4rem)] leading-none">{c.artworkTitle}</p>
        <p className="display-italic mt-2 text-center text-[1.3rem] text-muted">{c.editionLabel}</p>
        <div className="mx-auto mt-8 flex w-fit items-baseline gap-2">
          <span className="display text-[4rem] leading-none tabular-nums">{c.editionNumber}</span>
          <span className="text-[14px] text-muted">/ {c.editionSize}</span>
        </div>
        <dl className="mx-auto mt-10 grid max-w-xl grid-cols-2 gap-x-8 gap-y-4 text-[13px]">
          {[
            ["Artist", "Guillermo Forchino"],
            ["Material", material],
            ["Dimensions", dims ?? "—"],
            ["Issued", c.issuedAt],
            ["Registered holder", c.holder],
            ["Certificate ID", c.id],
          ].map(([k, v]) => (
            <div key={k} className="border-t border-[#e6dccb] pt-2">
              <dt className="text-[11px] text-muted">{k}</dt>
              <dd className="mt-0.5">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mx-auto mt-10 grid max-w-xl grid-cols-2 gap-8 text-[11px] text-muted">
          <div className="border-t border-dashed border-stone pt-2">Artist’s signature — not reproduced in this concept</div>
          <div className="border-t border-dashed border-stone pt-2">Studio registry seal — concept</div>
        </div>
        <p className="mx-auto mt-8 max-w-xl text-center text-[11px] leading-relaxed text-muted">
          This document is a design concept produced for an independent prototype. It is not issued by the artist or his studio and has no legal or commercial value.
        </p>
      </div>
    </article>
  );
}
