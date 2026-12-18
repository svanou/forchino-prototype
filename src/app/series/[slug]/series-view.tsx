"use client";

import { photos } from "@/lib/data/photos";
import Link from "next/link";
import { artworks } from "@/lib/data/artworks";
import { series, seriesBySlug } from "@/lib/data/series";
import { useT } from "@/lib/i18n";
import { ArtworkCard } from "@/components/art/ArtworkCard";
import { ArtworkImage } from "@/components/art/ArtworkImage";
import { Sourced } from "@/components/ui/SourceMark";
import { Reveal } from "@/components/ui/Reveal";

export function SeriesView({ slug }: { slug: string }) {
  const s = seriesBySlug(slug)!;
  const { l } = useT();
  const works = artworks.filter((a) => a.series === s.slug);
  const idx = series.findIndex((x) => x.slug === s.slug);
  const next = series[(idx + 1) % series.length];
  const lead = works[0];
  const italic = s.layout === "quiet" || s.layout === "raw";

  return (
    <div>
      <section className="relative pt-28 md:pt-36" style={{ background: s.palette.bg, color: s.palette.ink }}>
        <div className="wrap grid gap-10 pb-16 md:grid-cols-12 md:pb-24">
          <div className="md:col-span-6 md:self-end">
            <p className="eyebrow !text-current opacity-70">
              {l({ en: "Series", fr: "Série" })} 0{idx + 1} · {l({ en: "since", fr: "depuis" })} <Sourced source={s.started.source}>{s.started.value}</Sourced>
            </p>
            <h1 className={`${italic ? "display-italic" : "display"} mt-4 text-[clamp(3.4rem,10vw,10rem)] leading-[0.88]`}>{s.title}</h1>
            <p className="display-italic mt-6 text-[1.5rem] opacity-80">{l(s.mood)}</p>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            {lead ? (
              <ArtworkImage plate={lead.plate} title={lead.title} officialImage={lead.officialImage} ratio="4/5" priority />
            ) : (
              <div className="relative" style={{ aspectRatio: "4/5" }}>
                <ArtworkImage plate={{ motif: "object", bg: s.palette.bg, body: "#5E5A52", skin: "#BDB6AA", accent: s.palette.accent, photo: photos.studio }} title={s.title} ratio="auto" className="absolute inset-0 h-full w-full grayscale" />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="wrap mt-20 grid gap-10 md:mt-28 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <p className="lede">{l(s.summary)}</p>
          <p className="caption mt-4">{l({ en: "Paraphrased from the series description published by the artist.", fr: "Paraphrase de la description publiée par l’artiste." })}</p>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-3 md:col-start-10">
          <dl className="divide-y divide-line border-y border-line text-[14px]">
            <div className="flex justify-between py-3">
              <dt className="text-muted">{l({ en: "Begun", fr: "Commencée" })}</dt>
              <dd>
                <Sourced source={s.started.source}>{s.started.value}</Sourced>
              </dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-muted">{l({ en: "Works in the archive", fr: "Œuvres aux archives" })}</dt>
              <dd>{s.approxWorks.source === "verified" ? `~${s.approxWorks.value}` : "—"}</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-muted">{l({ en: "In this selection", fr: "Dans cette sélection" })}</dt>
              <dd>{works.length}</dd>
            </div>
          </dl>
        </Reveal>
      </section>

      <section className="wrap mt-20">
        {works.length > 0 ? (
          <div className={`grid gap-x-6 gap-y-14 ${s.layout === "grand" ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"}`}>
            {works.map((a, i) => (
              <div key={a.slug} className={s.layout !== "grand" && i % 2 === 1 ? "sm:mt-32" : ""}>
                <ArtworkCard a={a} index={i} ratio={s.layout === "grand" ? "4/5" : "3/4"} />
              </div>
            ))}
          </div>
        ) : (
          <div className="border-y border-line py-20 text-center">
            <p className="display text-[2rem]">{l({ en: "A series in progress.", fr: "Une série en cours." })}</p>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-muted">
              {l({
                en: "Individual works from Ajustes have not yet been catalogued in this prototype. They would appear here as the studio documents them.",
                fr: "Les œuvres d’Ajustes n’ont pas encore été cataloguées dans ce prototype. Elles apparaîtront ici à mesure que l’atelier les documente.",
              })}
            </p>
          </div>
        )}
      </section>

      <Link href={`/series/${next.slug}`} className="group mt-32 block border-t border-line">
        <div className="wrap flex items-end justify-between py-16">
          <div>
            <p className="eyebrow">{l({ en: "Next series", fr: "Série suivante" })}</p>
            <p className="display mt-3 text-[clamp(2.6rem,7vw,6rem)] transition-transform duration-700 group-hover:translate-x-3">{next.title}</p>
          </div>
          <span className="text-[2rem]">→</span>
        </div>
      </Link>
    </div>
  );
}
