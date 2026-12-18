"use client";

import { photos } from "@/lib/data/photos";
import Link from "next/link";
import { artist } from "@/lib/data/artist";
import { series } from "@/lib/data/series";
import { artworkBySlug } from "@/lib/data/artworks";
import { useT } from "@/lib/i18n";
import { ArtworkImage } from "@/components/art/ArtworkImage";
import { Reveal } from "@/components/ui/Reveal";

export function ArtistView() {
  const { l } = useT();
  return (
    <div className="pt-28 md:pt-36">
      <header className="wrap grid gap-10 md:grid-cols-12">
        <div className="md:col-span-8">
          <p className="eyebrow">{l({ en: "The Artist", fr: "L’artiste" })}</p>
          <h1 className="display mt-4 text-[clamp(3.4rem,10vw,10rem)] leading-[0.86]">
            Guillermo
            <br />
            <span className="display-italic">Forchino</span>
          </h1>
        </div>
        <div className="md:col-span-3 md:col-start-10 md:self-end">
          <dl className="space-y-3 text-[14px]">
            <div>
              <dt className="text-muted">{l({ en: "Born", fr: "Né" })}</dt>
              <dd>{artist.born.value}</dd>
            </div>
            <div>
              <dt className="text-muted">{l({ en: "Lives and works", fr: "Vit et travaille" })}</dt>
              <dd>{artist.base.value}</dd>
            </div>
          </dl>
        </div>
      </header>

      <section className="wrap mt-20 grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <ArtworkImage plate={{ motif: "object", bg: "#E6DFD2", body: "#6B5A45", skin: "#E8B998", accent: "#927656", photo: photos.portrait }} title="Guillermo Forchino in his workshop" ratio="4/5" priority />
          <p className="caption mt-3">
            {l({
              en: "The studio, Paris. A portrait of the artist would be used here with permission.",
              fr: "L’atelier, Paris. Un portrait de l’artiste serait utilisé ici avec autorisation.",
            })}
          </p>
        </Reveal>
        <div className="md:col-span-6 md:col-start-7">
          <Reveal>
            <p className="lede">
              {l({
                en: "A sculptor of human behaviour: our vanities, rituals, tenderness and blind spots, given form with humour and an unusual degree of care.",
                fr: "Un sculpteur des comportements humains : nos vanités, nos rituels, nos tendresses et nos angles morts, mis en forme avec humour et un soin peu commun.",
              })}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="prose-gallery mt-10">
              <p>
                {l({
                  en: "Guillermo Forchino was born in Rosario, Argentina, in 1952, into a family that encouraged his artistic calling from childhood. He studied Fine Arts at the National University of Rosario, then restoration and conservation at Paris 1 Panthéon-Sorbonne on a scholarship from the French Ministry of Foreign Affairs.",
                  fr: "Guillermo Forchino naît à Rosario, en Argentine, en 1952, dans une famille qui encourage très tôt sa vocation. Il étudie les Beaux-Arts à l’Université nationale de Rosario, puis la restauration et la conservation à Paris 1 Panthéon-Sorbonne, grâce à une bourse du ministère français des Affaires étrangères.",
                })}
              </p>
              <p>
                {l({
                  en: "His early work used interwoven canvas strips, papier-mâché, natural pigments and wax. Over the years it moved to resins and silicones and, more recently, to bronze. His restoration training led him to Cennino Cennini’s Il libro dell’arte, which, as his biography recalls, he read “as if it were a novel”.",
                  fr: "Ses premières œuvres utilisent des bandes de toile entrelacées, le papier mâché, les pigments naturels et la cire. Au fil des années viennent les résines et silicones, puis plus récemment le bronze. Sa formation de restaurateur l’a conduit au Libro dell’arte de Cennino Cennini, qu’il a lu, rappelle sa biographie, « comme un roman ».",
                })}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="wrap mt-32" aria-labelledby="chron">
        <div className="flex items-baseline justify-between border-t border-line pt-4">
          <h2 id="chron" className="display text-[2.4rem]">
            {l({ en: "Chronology", fr: "Chronologie" })}
          </h2>
          <span className="caption">{l({ en: "Source: biography published on forchino.com", fr: "Source : biographie publiée sur forchino.com" })}</span>
        </div>
        <ol className="mt-8">
          {artist.milestones.map((m, i) => (
            <Reveal key={i} delay={Math.min(i * 0.03, 0.2)}>
              <li className="grid grid-cols-12 gap-4 border-b border-line py-6">
                <span className="display col-span-3 text-[1.8rem] leading-none tabular-nums md:col-span-2">{m.year}</span>
                <p className="col-span-9 max-w-2xl text-[15px] leading-relaxed md:col-span-8">{l(m.text)}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="wrap mt-32" aria-labelledby="ser">
        <h2 id="ser" className="display border-t border-line pt-4 text-[2.4rem]">
          {l({ en: "The five series", fr: "Les cinq séries" })}
        </h2>
        <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
          {series.map((s) => {
            const lead = artworkBySlug(
              { "comoedia-mundi": "the-musicians", "me-ne-frego": "48-9-celsius", "la-mirada-negada": "party-at-the-care-home", ajustes: "", desafinados: "the-scream" }[s.slug],
            );
            return (
              <li key={s.slug}>
                <Link href={`/series/${s.slug}`} className="group block">
                  <ArtworkImage
                    plate={lead?.plate ?? { motif: "object", bg: s.palette.bg, body: "#5E5A52", skin: "#BDB6AA", accent: s.palette.accent, photo: photos.studio }}
                    title={s.title}
                    ratio="3/4"
                    label={false}
                    className={lead ? "" : "grayscale"}
                  />
                  <p className="display mt-3 text-[1.6rem] group-hover:underline group-hover:underline-offset-4">{s.title}</p>
                  <p className="caption">{s.started.value}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
