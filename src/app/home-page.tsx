"use client";

import { photos } from "@/lib/data/photos";
import { HorizontalGallery } from "@/components/luxe/HorizontalGallery";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useT } from "@/lib/i18n";
import { artworkBySlug, artworks } from "@/lib/data/artworks";
import { series } from "@/lib/data/series";
import { exhibitions } from "@/lib/data/exhibitions";
import { studioEdition } from "@/lib/data/catalogue";
import { workshopSteps } from "@/lib/data/stories";
import { ArtworkImage } from "@/components/art/ArtworkImage";
import { ChapterMark } from "@/components/site/Chapter";
import { Reveal } from "@/components/ui/Reveal";
import { Newsletter } from "@/components/site/Newsletter";
import { DemoBadge } from "@/components/ui/SourceMark";
import { useDemo } from "@/lib/store";
import { RELEASE_PATH } from "@/lib/demo";

const ease = [0.22, 1, 0.36, 1] as const;

function Hero() {
  const { t } = useT();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "8%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, reduce ? 1 : 0]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [3, -3]), { stiffness: 60, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), { stiffness: 60, damping: 20 });
  const tx = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 60, damping: 20 });
  const golfer = artworkBySlug("the-golfer")!;
  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden pt-16 md:pt-[4.5rem]"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-[38%] top-[18%] hidden h-[62vh] w-[62vh] rounded-full lg:block"
        style={{ background: "radial-gradient(circle, rgba(191,143,58,0.16), rgba(191,143,58,0) 62%)", x: tx }}
      />
      <div className="wrap grid min-h-[calc(100svh-4.5rem)] grid-cols-1 gap-8 pb-10 lg:grid-cols-12 lg:gap-6">
        <motion.div style={{ opacity: fade }} className="relative z-10 flex flex-col justify-end pt-10 lg:col-span-6 lg:pb-16">
          <motion.p
            className="mb-10 flex items-center gap-4 text-[11px] uppercase tracking-[0.24em] text-muted"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
          >
            <span>{t("hero.since")}</span>
            <span className="text-stone">·</span>
            <span>Rosario</span>
            <motion.span aria-hidden className="h-px w-12 origin-left bg-bronze" initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.4, delay: 0.5, ease }} />
            <span>Paris</span>
          </motion.p>
          <h1 className="display text-[clamp(3rem,7vw,7.6rem)] leading-[0.9]">
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span className="block" initial={reduce ? false : { y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.3, delay: 0.35, ease }}>
                {t("hero.title1")}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span className="display-italic block text-bronze" initial={reduce ? false : { y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.3, delay: 0.5, ease }}>
                {t("hero.title2")}
              </motion.span>
            </span>
          </h1>
          <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.1, ease }}>
            <p className="mt-8 max-w-md text-[1.0625rem] leading-relaxed text-charcoal/80">{t("hero.sub")}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/works" className="btn btn-primary">
                {t("hero.cta1")} <ArrowRight size={16} strokeWidth={1.25} />
              </Link>
              <Link href="/artist" className="link text-[14px]">
                {t("hero.cta2")}
              </Link>
            </div>
          </motion.div>
        </motion.div>
        <motion.figure
          className="relative lg:col-span-6 lg:col-start-7"
          initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.6, delay: 0.1, ease }}
        >
          <motion.div style={{ y, rotateX: rx, rotateY: ry, transformPerspective: 1400 }} className="h-full">
            <ArtworkImage plate={golfer.plate} title={golfer.title} officialImage={golfer.officialImage} ratio="4/5" className="h-full max-h-[calc(100svh-7rem)] w-full lg:aspect-auto!" priority />
          </motion.div>
          <figcaption className="caption mt-3 flex justify-between">
            <span>
              <em className="display-italic text-[1.05rem] text-charcoal">{golfer.title}</em>, 2026 · Comœdia Mundi
            </span>
            <span className="hidden sm:inline">© Guillermo Forchino · forchino.com</span>
          </figcaption>
        </motion.figure>
      </div>
      <motion.div
        aria-hidden
        style={{ opacity: fade }}
        className="pointer-events-none absolute bottom-6 left-[46%] hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-muted lg:flex"
      >
        <span>Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-line">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.4s_cubic-bezier(0.65,0,0.35,1)_infinite] bg-charcoal" />
        </span>
      </motion.div>
    </section>
  );
}

function ArtistChapter() {
  const { t, lang } = useT();
  const facts = [
    { k: "1952", v: lang === "fr" ? "Naissance à Rosario" : "Born in Rosario" },
    { k: "1985", v: lang === "fr" ? "Installation à Paris" : "Settles in Paris" },
    { k: "~150", v: lang === "fr" ? "Pièces de Comœdia Mundi" : "Comœdia Mundi pieces" },
    { k: "5", v: lang === "fr" ? "Séries" : "Series" },
  ];
  return (
    <section className="wrap pt-28 md:pt-40" aria-labelledby="ch1">
      <ChapterMark n="01" title={t("nav.artist")} />
      <div className="mt-14 grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <ArtworkImage plate={artworkBySlug("hlm")!.plate} title="Desafinados, the early work" officialImage={artworkBySlug("hlm")!.officialImage} ratio="3/4" crop="wide" />
          <p className="caption mt-3">{lang === "fr" ? "Desafinados, le papier mâché des débuts" : "Desafinados: the early papier-mâché"}</p>
        </Reveal>
        <div className="md:col-span-7 md:col-start-6 md:pt-24">
          <Reveal>
            <h2 id="ch1" className="display text-[clamp(2.4rem,5vw,4.8rem)]">
              {t("home.artist.title")}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lede mt-10 max-w-2xl text-charcoal/85">{t("home.artist.body")}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <dl className="mt-14 grid grid-cols-2 border-t border-line sm:grid-cols-4">
              {facts.map((f) => (
                <div key={f.k} className="border-b border-line py-5 pr-4 sm:border-b-0">
                  <dt className="display text-[2.6rem] leading-none">{f.k}</dt>
                  <dd className="caption mt-2">{f.v}</dd>
                </div>
              ))}
            </dl>
            <Link href="/artist" className="link mt-10 inline-block text-[14px]">
              {t("home.artist.cta")}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function WorksChapter() {
  const { t, l } = useT();
  return (
    <section className="pt-32 md:pt-48" aria-labelledby="ch2">
      <div className="wrap">
        <ChapterMark n="02" title={t("nav.works")} />
        <Reveal>
          <h2 id="ch2" className="display mt-14 max-w-4xl text-[clamp(2.4rem,5vw,4.8rem)]">
            {t("home.works.title")}
          </h2>
        </Reveal>
      </div>
      <div className="mt-20 space-y-28 md:space-y-40">
        {series.map((s, i) => {
          const works = artworks.filter((a) => a.series === s.slug);
          const lead = works[0];
          const plate = lead?.plate ?? { motif: "object" as const, bg: s.palette.bg, body: s.palette.ink, skin: "#C9B79C", accent: s.palette.accent };
          const flip = i % 2 === 1;
          return (
            <article key={s.slug} className="wrap grid items-end gap-8 md:grid-cols-12">
              <Reveal className={`md:col-span-7 ${flip ? "md:order-2 md:col-start-6" : ""}`}>
                <Link href={`/series/${s.slug}`} className="group block">
                  <div className="overflow-hidden">
                    <div className="transition-transform duration-[1.6s] ease-[var(--ease-gallery)] group-hover:scale-[1.025]">
                      {s.slug === "ajustes" ? (
                        <div className="relative" style={{ aspectRatio: "16/10", background: s.palette.bg }}>
                          <ArtworkImage plate={{ ...plate, motif: "object", photo: photos.studio }} title="Ajustes" crop="wide" ratio="auto" label={false} className="absolute inset-0 h-full w-full opacity-30 grayscale" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="display-italic text-[clamp(3rem,9vw,8rem)] text-charcoal/80">Ajustes</span>
                          </div>
                        </div>
                      ) : (
                        <ArtworkImage plate={plate} title={lead?.title ?? s.title} officialImage={lead?.officialImage} ratio={i === 0 ? "16/10" : "4/3"} crop={i === 0 ? "wide" : "full"} seed={i} />
                      )}
                    </div>
                  </div>
                </Link>
              </Reveal>
              <Reveal delay={0.1} className={`md:col-span-4 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-9"}`}>
                <p className="eyebrow tabular-nums">
                  0{i + 1} · {l({ en: "Since", fr: "Depuis" })} {s.started.value}
                </p>
                <h3 className="display mt-3 text-[clamp(2.2rem,4vw,3.6rem)]">
                  <Link href={`/series/${s.slug}`} className={s.slug === "la-mirada-negada" ? "display-italic" : ""}>
                    {s.title}
                  </Link>
                </h3>
                <p className="mt-5 text-[15px] leading-relaxed text-charcoal/80">{l(s.summary)}</p>
                <Link href={`/series/${s.slug}`} className="link mt-6 inline-block text-[14px]">
                  {l({ en: "Enter the series", fr: "Entrer dans la série" })}
                </Link>
              </Reveal>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ReleaseChapter() {
  const { t, l, lang } = useT();
  const state = useDemo((s) => s.releaseState);
  const golfer = artworkBySlug("the-golfer")!;
  const date = new Date(studioEdition.publicAt).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  return (
    <section className="mt-32 bg-charcoal py-24 text-ivory md:mt-48 md:py-36" aria-labelledby="ch3">
      <div className="wrap">
        <ChapterMark n="03" title={l({ en: "The next release", fr: "La prochaine édition" })} light />
        <div className="mt-14 grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <ArtworkImage plate={{ ...golfer.plate, bg: "#2A2926" }} title={studioEdition.title} officialImage={golfer.officialImage} ratio="4/5" />
          </Reveal>
          <div className="flex flex-col justify-between md:col-span-5 md:col-start-8">
            <Reveal>
              <p className="display-italic text-[1.4rem] text-[#C9A86A]">{t("home.release.kicker")}</p>
              <h2 id="ch3" className="display mt-6 text-[clamp(2.6rem,5.5vw,5.4rem)]">
                The Golfer
                <span className="mt-3 block text-[0.45em] text-ivory/70">Studio Edition No. 01</span>
              </h2>
              <p className="mt-8 max-w-md text-[1.0625rem] leading-relaxed text-ivory/75">{t("home.release.body")}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <dl className="mt-12 grid grid-cols-3 border-t border-ivory/15 text-[13px]">
                {[
                  [l({ en: "Public opening", fr: "Ouverture" }), date],
                  [l({ en: "Edition", fr: "Édition" }), "100"],
                  [l({ en: "Per collector", fr: "Par collectionneur" }), "1"],
                ].map(([k, v]) => (
                  <div key={k} className="border-r border-ivory/15 py-4 pr-3 last:border-r-0 [&:not(:first-child)]:pl-4">
                    <dt className="text-ivory/50">{k}</dt>
                    <dd className="mt-1 text-ivory">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link href={RELEASE_PATH} className="btn btn-light">
                  {state === "sold-out" ? l({ en: "View the edition", fr: "Voir l’édition" }) : t("home.release.cta")}
                </Link>
                <span className="[&_.chip]:border-ivory/30 [&_.chip]:text-ivory/60">
                  <DemoBadge>{l({ en: "Fictional release · demo", fr: "Édition fictive · démo" })}</DemoBadge>
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkshopChapter() {
  const { t, l } = useT();
  const plates = ["figure", "pair", "object", "wine", "golfer"] as const;
  return (
    <section className="pt-32 md:pt-48" aria-labelledby="ch4">
      <div className="wrap">
        <ChapterMark n="04" title={t("home.workshop.title")} />
        <div className="mt-14 grid gap-8 md:grid-cols-12">
          <h2 id="ch4" className="display text-[clamp(2.4rem,5vw,4.8rem)] md:col-span-6">
            {l({ en: "Slow hands, quick wit.", fr: "Des mains lentes, un esprit vif." })}
          </h2>
          <p className="max-w-md self-end text-[15px] leading-relaxed text-charcoal/80 md:col-span-4 md:col-start-9">
            {l({
              en: "Behind every comic gesture lies a long sequence of studio operations. Steps marked illustrative describe a typical process, not a documented one.",
              fr: "Derrière chaque geste comique se cache une longue suite d’opérations d’atelier. Les étapes marquées « illustratif » décrivent un processus type, non documenté.",
            })}
          </p>
        </div>
      </div>
      <ol className="no-scrollbar mt-16 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4" style={{ paddingInline: "clamp(1.25rem, 4vw, 4rem)", scrollPaddingInline: "clamp(1.25rem, 4vw, 4rem)" }}>
        {workshopSteps.map((s, i) => (
          <li key={s.key} className="w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[30vw] xl:w-[24vw]">
            <ArtworkImage
              plate={{ motif: plates[i], bg: ["#E6DFD2", "#E2DCCF", "#DAD3C5", "#E9E2D3", "#E4DED2"][i], body: ["#8C7A62", "#C9B79C", "#6E5132", "#702D32", "#3E5E4A"][i], skin: "#D8BFA2", accent: "#927656", photo: s.photo }}
              title={l(s.title)}
              crop={(["head", "middle", "full", "middle", "base"] as const)[i]}
              ratio="3/4"
              seed={i}
            />
            <div className="mt-4 flex items-baseline justify-between">
              <h3 className="display text-[1.9rem]">
                <span className="mr-3 text-[0.55em] text-muted tabular-nums">0{i + 1}</span>
                {l(s.title)}
              </h3>
              {s.illustrative && <span className="chip text-muted">{t("illustrative")}</span>}
            </div>
            <p className="mt-2 text-[14px] leading-relaxed text-charcoal/75">{l(s.text)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function LegacyChapter() {
  const { t, l } = useT();
  const main = exhibitions[0];
  return (
    <section className="wrap pt-32 md:pt-48" aria-labelledby="ch5">
      <ChapterMark n="05" title={t("home.legacy.title")} />
      <div className="mt-14 grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <p className="eyebrow">{l({ en: "Past exhibition · Paris, 2026", fr: "Exposition passée · Paris, 2026" })}</p>
          <h2 id="ch5" className="display-italic mt-4 text-[clamp(3.2rem,9vw,9rem)] leading-[0.9]">
            Noi, I Grotteschi
          </h2>
          <p className="display mt-4 text-[1.6rem] text-muted">{l({ en: "We, the Grotesques", fr: "Nous, les grotesques" })}</p>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-4 md:col-start-9 md:self-end">
          <dl className="divide-y divide-line border-y border-line text-[14px]">
            {[
              [l({ en: "Venue", fr: "Lieu" }), "Galerie Joseph, 116 rue de Turenne, Paris"],
              [l({ en: "Dates", fr: "Dates" }), l({ en: "6–29 November 2026", fr: "6–29 novembre 2026" })],
              [l({ en: "Works", fr: "Œuvres" }), l({ en: "124 sculptures", fr: "124 sculptures" })],
              [l({ en: "Span", fr: "Période" }), l({ en: "Four decades of creation", fr: "Quatre décennies de création" })],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-3 gap-4 py-3">
                <dt className="text-muted">{k}</dt>
                <dd className="col-span-2">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[14px] leading-relaxed text-charcoal/75">{l(main.note)}</p>
        </Reveal>
      </div>
      <Reveal delay={0.1}>
        <ol className="mt-20 border-t border-line">
          {exhibitions.slice(1, 6).map((e) => (
            <li key={e.id} className="grid grid-cols-12 items-baseline gap-4 border-b border-line py-5 text-[14px]">
              <span className="col-span-3 tabular-nums text-muted md:col-span-2">{e.year}</span>
              <span className="display col-span-9 text-[1.5rem] md:col-span-5">{e.title}</span>
              <span className="col-span-12 text-muted md:col-span-5 md:text-right">
                {e.venue}, {e.city}
              </span>
            </li>
          ))}
        </ol>
        <Link href="/exhibitions" className="link mt-8 inline-block text-[14px]">
          {l({ en: "The exhibition archive", fr: "Les archives des expositions" })}
        </Link>
      </Reveal>
    </section>
  );
}

function LetterChapter() {
  const { t, l } = useT();
  return (
    <section className="wrap pt-32 md:pt-48" aria-labelledby="ch6">
      <ChapterMark n="06" title={l({ en: "Stay connected", fr: "Rester en contact" })} />
      <div className="mt-14 grid gap-12 md:grid-cols-12">
        <h2 id="ch6" className="display text-[clamp(2.4rem,5vw,4.8rem)] md:col-span-7">
          {t("home.letter.title")}
        </h2>
        <div className="md:col-span-4 md:col-start-9">
          <p className="text-[15px] leading-relaxed text-charcoal/80">{t("home.letter.body")}</p>
          <div className="relative mt-8">
            <Newsletter />
          </div>
          <p className="caption mt-4">{l({ en: "Demonstration: no email is stored or sent.", fr: "Démonstration : aucun e-mail n’est enregistré ni envoyé." })}</p>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <Hero />
      <ArtistChapter />
      <WorksChapter />
      <HorizontalGallery />
      <ReleaseChapter />
      <WorkshopChapter />
      <LegacyChapter />
      <LetterChapter />
    </>
  );
}
