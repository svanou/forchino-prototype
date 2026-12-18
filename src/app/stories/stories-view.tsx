"use client";

import { stories } from "@/lib/data/stories";
import { useT } from "@/lib/i18n";
import { ArtworkImage } from "@/components/art/ArtworkImage";
import { Reveal } from "@/components/ui/Reveal";

export function StoriesView() {
  const { l } = useT();
  const kind = { biography: { en: "Biography", fr: "Biographie" }, essay: { en: "Essay", fr: "Essai" }, studio: { en: "Studio", fr: "Atelier" } };
  return (
    <div className="pt-28 md:pt-36">
      <header className="wrap">
        <p className="eyebrow">{l({ en: "Editorial", fr: "Éditorial" })}</p>
        <h1 className="display mt-4 text-[clamp(3.4rem,10vw,9rem)]">{l({ en: "Stories", fr: "Récits" })}</h1>
        <nav className="mt-10 flex flex-wrap gap-x-8 gap-y-2 border-y border-line py-4 text-[14px]" aria-label="Stories">
          {stories.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="link-reveal">
              {l(s.title)}
            </a>
          ))}
        </nav>
      </header>
      <div className="mt-20 space-y-32">
        {stories.map((s, i) => (
          <article key={s.slug} id={s.slug} className="wrap grid scroll-mt-28 gap-10 md:grid-cols-12">
            <Reveal className={`md:col-span-5 ${i % 2 ? "md:order-2 md:col-start-8" : ""}`}>
              <ArtworkImage plate={s.plate} title={l(s.title)} ratio={i % 2 ? "3/4" : "4/5"} seed={i} />
            </Reveal>
            <div className={`md:col-span-6 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}>
              <p className="eyebrow">
                {l(kind[s.kind])} · 0{i + 1}
              </p>
              <h2 className="display mt-3 text-[clamp(2.4rem,5vw,4.4rem)]">{l(s.title)}</h2>
              <p className="lede mt-6 text-charcoal/80">{l(s.dek)}</p>
              <div className="prose-gallery mt-8">
                {s.body.map((p, k) => (
                  <p key={k}>{l(p)}</p>
                ))}
              </div>
              <p className="caption mt-6 border-t border-line pt-3">{l(s.basis)}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
