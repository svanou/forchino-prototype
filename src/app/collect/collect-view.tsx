"use client";

import Link from "next/link";
import { useState } from "react";
import { artworks } from "@/lib/data/artworks";
import { fineArtOffer, objects, studioEdition } from "@/lib/data/catalogue";
import { useT } from "@/lib/i18n";
import { useDemo } from "@/lib/store";
import { track } from "@/lib/analytics";
import { ArtworkImage } from "@/components/art/ArtworkImage";
import { Price } from "@/components/ui/Price";
import { DemoBadge, Sourced, SourceLegend } from "@/components/ui/SourceMark";
import { RELEASE_PATH } from "@/lib/demo";
import { useInventory } from "@/lib/hooks/useInventory";
import { seriesTitle } from "@/lib/data/series";

export function CollectView() {
  const { l } = useT();
  const inv = useInventory();
  const add = useDemo((s) => s.addToCart);
  const [added, setAdded] = useState<string | null>(null);
  const available = artworks.filter((a) => a.availability === "available").sort((a, b) => (fineArtOffer(a.slug)?.priceEUR ?? 0) - (fineArtOffer(b.slug)?.priceEUR ?? 0));
  const golfer = artworks.find((a) => a.slug === "the-golfer")!;

  return (
    <div className="pt-28 md:pt-36">
      <header className="wrap grid gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="eyebrow">{l({ en: "Collect", fr: "Collectionner" })}</p>
          <h1 className="display mt-4 text-[clamp(3rem,8vw,7rem)]">{l({ en: "Living with the work", fr: "Vivre avec l’œuvre" })}</h1>
        </div>
        <p className="text-[15px] leading-relaxed text-charcoal/80 md:col-span-4 md:col-start-9 md:self-end">
          {l({
            en: "Three ways to collect, each with its own rhythm: original sculptures by private enquiry, numbered editions released at chosen moments, and a speculative category of smaller objects.",
            fr: "Trois façons de collectionner, chacune à son rythme : les sculptures originales sur demande privée, les éditions numérotées publiées à des moments choisis, et une catégorie spéculative d’objets plus accessibles.",
          })}
        </p>
      </header>

      <nav className="wrap mt-12 flex gap-8 border-y border-line py-4 text-[14px]" aria-label="Categories">
        <a href="#fine-art" className="link-reveal">
          A · {l({ en: "Fine art", fr: "Œuvres originales" })}
        </a>
        <a href="#editions" className="link-reveal">
          B · {l({ en: "Limited editions", fr: "Éditions limitées" })}
        </a>
        <a href="#objects" className="link-reveal">
          C · {l({ en: "Objects", fr: "Objets" })}
        </a>
      </nav>

      <section id="fine-art" className="wrap scroll-mt-28 pt-20" aria-labelledby="fa">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="fa" className="display text-[clamp(2.2rem,4vw,3.4rem)]">
            {l({ en: "Fine art · by enquiry", fr: "Œuvres originales · sur demande" })}
          </h2>
          <SourceLegend />
        </div>
        <ul className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {available.map((a, i) => {
            const o = fineArtOffer(a.slug)!;
            return (
              <li key={a.slug}>
                <Link href={`/works/${a.slug}`} className="group block">
                  <div className="overflow-hidden">
                    <div className="transition-transform duration-[1.4s] group-hover:scale-[1.03]">
                      <ArtworkImage plate={a.plate} title={a.title} officialImage={a.officialImage} ratio="4/5" seed={i} />
                    </div>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="display text-[1.7rem] leading-tight">{a.title}</h3>
                      <p className="caption">
                        {seriesTitle(a.series)}, {a.year.value}
                      </p>
                    </div>
                    <p className="pt-1 text-[14px]">
                      <Sourced source={o.priceSource}>
                        <Price eur={o.priceEUR} showEUR={false} />
                      </Sourced>
                    </p>
                  </div>
                  <span className="link mt-3 inline-block text-[13px]">{l({ en: "Enquire about this work", fr: "Se renseigner" })}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="editions" className="mt-32 scroll-mt-28 bg-paper py-20" aria-labelledby="le">
        <div className="wrap grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 id="le" className="display text-[clamp(2.2rem,4vw,3.4rem)]">
              {l({ en: "Limited editions · direct", fr: "Éditions limitées · en direct" })}
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-charcoal/80">
              {l({
                en: "Released at chosen moments, with registration, early access for collectors and a fixed number of pieces. Each release keeps its page in the archive.",
                fr: "Publiées à des moments choisis, avec inscription, accès anticipé pour les collectionneurs et un nombre fixe de pièces. Chaque édition conserve sa page aux archives.",
              })}
            </p>
            <div className="mt-6">
              <DemoBadge>{l({ en: "Fictional release · demo", fr: "Édition fictive · démo" })}</DemoBadge>
            </div>
          </div>
          <Link href={RELEASE_PATH} className="group grid gap-6 sm:grid-cols-2 md:col-span-7">
            <ArtworkImage plate={golfer.plate} title={studioEdition.title} officialImage={golfer.officialImage} ratio="4/5" />
            <div className="flex flex-col justify-end">
              <p className="caption">Studio Edition No. 01</p>
              <p className="display text-[2.4rem] leading-tight group-hover:underline group-hover:underline-offset-4">The Golfer</p>
              <p className="mt-3 text-[14px]">
                <Price eur={studioEdition.priceEUR} showEUR={false} /> · {inv.effectiveState === "sold-out" ? l({ en: "Sold out", fr: "Épuisée" }) : `${inv.available} / 100 ${l({ en: "available", fr: "disponibles" })}`}
              </p>
              <span className="link mt-4 w-fit text-[13px]">{l({ en: "View the release", fr: "Voir l’édition" })}</span>
            </div>
          </Link>
        </div>
      </section>

      <section id="objects" className="wrap scroll-mt-28 pt-28" aria-labelledby="ob">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 id="ob" className="display text-[clamp(2.2rem,4vw,3.4rem)]">
              {l({ en: "Objects · a speculative category", fr: "Objets · une catégorie spéculative" })}
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-charcoal/80 md:col-span-5 md:col-start-8">
            {l({
              en: "An exploration of how artist-approved books, prints and studio miniatures could welcome new collectors without diluting the work. Kept visually quieter than the art, never discounted, and released in small numbers.",
              fr: "Une exploration : comment des livres, tirages et miniatures approuvés par l’artiste pourraient accueillir de nouveaux collectionneurs sans diluer l’œuvre. Plus discrets visuellement que l’art, jamais soldés, et publiés en petit nombre.",
            })}
          </p>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-3">
          {objects.map((o, i) => (
            <li key={o.id} className="border border-line p-4">
              <ArtworkImage plate={o.plate} title={o.title} ratio="1/1" seed={i + 4} />
              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="display text-[1.35rem] leading-tight">{o.title}</h3>
                  <p className="caption">{l(o.subtitle)}</p>
                </div>
                <Price eur={o.priceEUR} showEUR={false} className="shrink-0 text-[14px]" />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <DemoBadge tone="muted">{l({ en: "Concept · demo", fr: "Concept · démo" })}</DemoBadge>
                <button
                  className="link text-[13px]"
                  onClick={() => {
                    add(o.id);
                    setAdded(o.id);
                    track("add_to_cart", { item_id: o.id, item_name: o.title, price: o.priceEUR, currency: "EUR", quantity: 1 });
                    setTimeout(() => setAdded(null), 2000);
                  }}
                >
                  {added === o.id ? l({ en: "Added to your bag", fr: "Ajouté au sac" }) : l({ en: "Add to bag", fr: "Ajouter au sac" })}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
