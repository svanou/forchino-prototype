"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";
import { useDemo } from "@/lib/store";
import { artworkBySlug } from "@/lib/data/artworks";
import { studioEdition } from "@/lib/data/catalogue";
import { ArtworkImage } from "@/components/art/ArtworkImage";
import { DemoBadge } from "@/components/ui/SourceMark";
import { Price } from "@/components/ui/Price";
import { RELEASE_PATH } from "@/lib/demo";
import { useInventory } from "@/lib/hooks/useInventory";

export function ReleasesView() {
  const { l } = useT();
  const inv = useInventory();
  const allReleases = useDemo((s) => s.releases);
  const studioReleases = allReleases.filter((r) => r.slug !== studioEdition.slug && (r.status === "live" || r.status === "scheduled"));
  const golfer = artworkBySlug("the-golfer")!;
  const soldOut = inv.effectiveState === "sold-out";
  const card = (
    <Link href={RELEASE_PATH} className="group grid gap-8 md:grid-cols-12">
      <div className="md:col-span-7">
        <ArtworkImage plate={golfer.plate} title={studioEdition.title} officialImage={golfer.officialImage} ratio="16/10" crop="wide" />
      </div>
      <div className="flex flex-col justify-end md:col-span-4 md:col-start-9">
        <p className="caption">Studio Edition No. 01 · 2027</p>
        <h3 className="display mt-2 text-[clamp(2.4rem,4vw,3.6rem)] leading-tight group-hover:underline group-hover:underline-offset-4">The Golfer</h3>
        <p className="mt-4 text-[14px]">
          100 {l({ en: "pieces", fr: "pièces" })} · <Price eur={studioEdition.priceEUR} showEUR={false} /> · {soldOut ? l({ en: "Sold out", fr: "Épuisée" }) : `${inv.available} ${l({ en: "available", fr: "disponibles" })}`}
        </p>
        <div className="mt-4">
          <DemoBadge>{l({ en: "Fictional release · demo", fr: "Édition fictive · démo" })}</DemoBadge>
        </div>
      </div>
    </Link>
  );
  return (
    <div className="pt-28 md:pt-36">
      <header className="wrap">
        <p className="eyebrow">{l({ en: "Releases", fr: "Éditions" })}</p>
        <h1 className="display mt-4 text-[clamp(3rem,8vw,7rem)]">{l({ en: "Editions, released with care", fr: "Des éditions, publiées avec soin" })}</h1>
      </header>
      <section className="wrap mt-16" aria-labelledby="cur">
        <h2 id="cur" className="border-t border-line pt-4 text-[13px] text-muted">
          {soldOut ? l({ en: "Upcoming", fr: "À venir" }) : l({ en: "Current and upcoming", fr: "En cours et à venir" })}
        </h2>
        <div className="mt-10 space-y-16">
          {!soldOut && card}
          {studioReleases.map((r) => (
            <div key={r.slug} className="border border-dashed border-stone p-6 text-[14px]">
              <p className="display text-[1.8rem]">{r.title}</p>
              <p className="caption mt-1">
                {l({ en: "Created in Studio during this session · preview only", fr: "Créée dans le Studio pendant cette session · aperçu uniquement" })} · {r.editionSize} {l({ en: "pieces", fr: "pièces" })} · <Price eur={r.priceEUR} showEUR={false} />
              </p>
            </div>
          ))}
          <div className="grid gap-6 border-y border-line py-10 md:grid-cols-12">
            <p className="display text-[2rem] md:col-span-5">{l({ en: "Studio Edition No. 02", fr: "Studio Edition No. 02" })}</p>
            <p className="text-[14px] leading-relaxed text-muted md:col-span-6 md:col-start-7">
              {l({
                en: "Not yet announced. Collectors on the studio letter hear about future editions first.",
                fr: "Pas encore annoncée. Les abonnés à la lettre de l’atelier sont informés en premier.",
              })}{" "}
              <Link href="/#ch6" className="link text-charcoal">
                {l({ en: "Receive the letter", fr: "Recevoir la lettre" })}
              </Link>
            </p>
          </div>
        </div>
      </section>
      <section className="wrap mt-24" aria-labelledby="past">
        <h2 id="past" className="border-t border-line pt-4 text-[13px] text-muted">
          {l({ en: "Release archive", fr: "Archives des éditions" })}
        </h2>
        <div className="mt-10">{soldOut ? card : <p className="text-[15px] text-muted">{l({ en: "The release archive begins with Studio Edition No. 01. Once it closes, its page will remain here permanently.", fr: "Les archives commencent avec la Studio Edition No. 01. Une fois close, sa page restera ici de façon permanente." })}</p>}</div>
      </section>
    </div>
  );
}
