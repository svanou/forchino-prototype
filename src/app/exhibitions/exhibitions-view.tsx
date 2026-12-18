"use client";

import Link from "next/link";
import { exhibitions } from "@/lib/data/exhibitions";
import { artworks } from "@/lib/data/artworks";
import { useT } from "@/lib/i18n";
import { ArtworkCard } from "@/components/art/ArtworkCard";
import { Reveal } from "@/components/ui/Reveal";

export function ExhibitionsView() {
  const { l } = useT();
  const main = exhibitions[0];
  const shown = artworks.filter((a) => a.exhibitions.some((e) => e.exhibitionId === main.id));
  const kind = { solo: { en: "Solo", fr: "Personnelle" }, group: { en: "Group", fr: "Collective" }, collection: { en: "Collection", fr: "Collection" }, award: { en: "Award", fr: "Prix" } };
  return (
    <div className="pt-28 md:pt-36">
      <header className="wrap">
        <p className="eyebrow">{l({ en: "Exhibitions", fr: "Expositions" })}</p>
        <h1 className="display mt-4 text-[clamp(3.4rem,10vw,9rem)]">{l({ en: "Exhibitions", fr: "Expositions" })}</h1>
      </header>

      <section className="mt-16 bg-charcoal py-20 text-ivory md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-[13px] text-ivory/60">{l({ en: "Past · first major retrospective", fr: "Passée · première grande rétrospective" })}</p>
            <h2 className="display-italic mt-4 text-[clamp(3rem,8vw,8rem)] leading-[0.9]">{main.title}</h2>
            <p className="display mt-4 text-[1.6rem] text-ivory/60">{main.subtitle}</p>
          </div>
          <div className="md:col-span-4 md:col-start-9 md:self-end">
            <dl className="divide-y divide-ivory/15 border-y border-ivory/15 text-[14px]">
              {[
                [l({ en: "Venue", fr: "Lieu" }), main.venue + ", " + main.city],
                [l({ en: "Dates", fr: "Dates" }), main.dates!],
                [l({ en: "Works", fr: "Œuvres" }), "124 sculptures"],
                [l({ en: "Series", fr: "Séries" }), "5"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-3 gap-4 py-3">
                  <dt className="text-ivory/50">{k}</dt>
                  <dd className="col-span-2">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[14px] leading-relaxed text-ivory/75">{l(main.note)}</p>
            <p className="mt-4 text-[13px] text-ivory/50">
              {l({ en: "Also: the short film “Libre comme l’Art” by Alexandre and Peyo Lissarrague (2026).", fr: "Aussi : le court métrage « Libre comme l’Art » d’Alexandre et Peyo Lissarrague (2026)." })}
            </p>
          </div>
        </div>
      </section>

      <section className="wrap mt-20">
        <h2 className="display border-t border-line pt-4 text-[2.2rem]">{l({ en: "Shown in Paris (selection)", fr: "Présentées à Paris (sélection)" })}</h2>
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-6">
          {shown.map((a, i) => (
            <ArtworkCard key={a.slug} a={a} size="sm" index={i} />
          ))}
        </div>
      </section>

      <section className="wrap mt-28" aria-labelledby="arch">
        <h2 id="arch" className="display border-t border-line pt-4 text-[2.2rem]">
          {l({ en: "Exhibition archive", fr: "Archives des expositions" })}
        </h2>
        <ol className="mt-8">
          {exhibitions.map((e, i) => (
            <Reveal key={e.id} delay={Math.min(i * 0.03, 0.2)}>
              <li className="grid grid-cols-12 items-baseline gap-4 border-b border-line py-6">
                <span className="col-span-3 tabular-nums text-muted md:col-span-2">{e.year}</span>
                <div className="col-span-9 md:col-span-6">
                  <p className="display text-[1.7rem] leading-tight">{e.title}</p>
                  {e.subtitle && <p className="caption">{e.subtitle}</p>}
                </div>
                <p className="col-span-9 col-start-4 text-[14px] text-muted md:col-span-3 md:col-start-auto">
                  {e.venue}
                  {e.city !== "-" ? `, ${e.city}` : ""}
                </p>
                <span className="col-span-12 text-[12px] text-muted md:col-span-1 md:text-right">{l(kind[e.kind])}</span>
              </li>
            </Reveal>
          ))}
        </ol>
        <p className="caption mt-6">
          {l({ en: "Compiled from the biography published on forchino.com. ", fr: "Établi à partir de la biographie publiée sur forchino.com. " })}
          <Link href="/artist" className="link">
            {l({ en: "Full chronology", fr: "Chronologie complète" })}
          </Link>
        </p>
      </section>
    </div>
  );
}
