"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useMedia } from "@/lib/hooks/useMedia";
import { useT } from "@/lib/i18n";
import { artworks } from "@/lib/data/artworks";
import { seriesTitle } from "@/lib/data/series";

const SLUGS = ["the-golfer", "the-musicians", "nina", "pool-party", "the-golf-cart", "the-london-taxi", "the-family", "48-9-celsius", "the-scream", "party-at-the-care-home"];

/** A pinned gallery that travels sideways as you scroll down. Falls back to a swipeable row. */
export function HorizontalGallery() {
  const { l } = useT();
  const reduce = useReducedMotion();
  const desktop = useMedia("(min-width: 768px)");
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-72%"]);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const items = SLUGS.map((s) => artworks.find((a) => a.slug === s)!).filter(Boolean);
  return (
    <section ref={ref} className="relative mt-32 bg-paper md:mt-48 md:h-[320vh]" aria-label={l({ en: "The gallery", fr: "La galerie" })}>
      <div className="md:sticky md:top-0 md:flex md:h-[100svh] md:flex-col md:justify-center md:overflow-hidden">
        <div className="wrap flex items-end justify-between pb-10 pt-20 md:pt-0">
          <h2 className="display text-[clamp(2.6rem,6vw,5.6rem)] leading-[0.9]">
            {l({ en: "Forty years,", fr: "Quarante ans," })} <span className="display-italic text-bronze">{l({ en: "one gaze.", fr: "un regard." })}</span>
          </h2>
          <div className="hidden w-48 md:block" aria-hidden>
            <div className="h-px w-full bg-line">
              <motion.div className="h-px bg-charcoal" style={{ width: progress }} />
            </div>
          </div>
        </div>
        <motion.ul
          style={reduce || !desktop ? undefined : { x }}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-px-[clamp(1.25rem,4vw,4rem)] px-[clamp(1.25rem,4vw,4rem)] pb-10 [-webkit-overflow-scrolling:touch] md:snap-none md:gap-6 md:overflow-visible md:pb-0"
        >
          {items.map((a, i) => (
            <li key={a.slug} className={`shrink-0 snap-start ${i % 3 === 1 ? "md:mt-16" : i % 3 === 2 ? "md:-mt-6" : ""}`}>
              <Link href={`/works/${a.slug}`} className="group block w-[70vw] sm:w-[40vw] md:w-[26vw]" data-cursor="view">
                <div className="relative overflow-hidden bg-[#fbfaf7]" style={{ aspectRatio: "4/5" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={a.officialImage} alt={`${a.title}, by Guillermo Forchino`} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-gallery)] group-hover:scale-[1.04]" />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-4">
                  <p className="display text-[1.6rem] leading-tight">{a.title}</p>
                  <p className="caption shrink-0">{a.year.value ?? ""}</p>
                </div>
                <p className="caption">{seriesTitle(a.series)}</p>
              </Link>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
