"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useT } from "@/lib/i18n";
import { artandco, observedPrices, trademarkClasses } from "@/lib/data/artandco";
import { photos } from "@/lib/data/photos";
import { LangSwitch } from "@/components/site/Prefs";
import { Reveal } from "@/components/ui/Reveal";
import { C, CountUp, DemoFunnel, PriceChart } from "@/components/artandco/Charts";

const N = "#0F1B2D";
const ease = [0.22, 1, 0.36, 1] as const;

function Eyebrow({ n, children, light = false }: { n: string; children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[12px] tracking-[0.18em] uppercase ${light ? "text-ivory/50" : "text-muted"}`}>
      <span className="tabular-nums">{n}</span>
      <span className={`h-px w-10 ${light ? "bg-ivory/25" : "bg-line"}`} />
      {children}
    </p>
  );
}

export function ArtAndCoView() {
  const { l, lang } = useT();
  const a = artandco;
  const reduce = useReducedMotion();
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const eur = (n: number) => new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(Math.round(n));
  const bronze = observedPrices.filter((p) => p.material === "bronze");
  const resin = observedPrices.filter((p) => p.material === "resin");
  const avg = (xs: typeof observedPrices) => xs.reduce((s, x) => s + x.price, 0) / xs.length;

  return (
    <div className="bg-ivory">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="wrap flex items-center justify-between py-6 text-[13px] text-ivory/80">
          <Link href="/" className="link-reveal flex items-center gap-2">
            <ArrowLeft size={14} strokeWidth={1.25} /> Guillermo Forchino
          </Link>
          <LangSwitch />
        </div>
      </header>

      {/* Hero */}
      <section ref={hero} className="relative isolate overflow-hidden text-ivory" style={{ background: N }}>
        <motion.div className="absolute inset-0 -z-10 opacity-35" style={reduce ? undefined : { scale: imgScale }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photos.gallery} alt="" className="h-full w-full object-cover grayscale" />
        </motion.div>
        <div className="absolute inset-0 -z-10" style={{ background: `linear-gradient(180deg, ${N}cc 0%, ${N}99 45%, ${N} 100%)` }} />
        <div className="wrap flex min-h-[100svh] flex-col justify-between pb-14 pt-36">
          <motion.div style={reduce ? undefined : { y: titleY }}>
            <motion.p className="text-[12px] tracking-[0.3em] text-ivory/55 uppercase" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }}>
              The Honourable Merchants Group · {l({ en: "Art division", fr: "Division art" })}
            </motion.p>
            <h1 className="display mt-6 overflow-hidden text-[clamp(5rem,19vw,18rem)] leading-[0.8]">
              <motion.span className="inline-block" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1.3, ease }}>
                Art
              </motion.span>
              <motion.span className="display-italic inline-block" style={{ color: C.bronze }} initial={{ y: "100%", rotate: -8 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 1.3, delay: 0.12, ease }}>
                &amp;
              </motion.span>
              <motion.span className="inline-block" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1.3, delay: 0.24, ease }}>
                Co
              </motion.span>
            </h1>
          </motion.div>
          <motion.div className="grid gap-10 md:grid-cols-12 md:items-end" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.7, ease }}>
            <p className="display-italic text-[clamp(1.9rem,3.8vw,3.2rem)] leading-[1.08] md:col-span-7">“{l(a.creed)}”</p>
            <div className="md:col-span-4 md:col-start-9">
              <p className="text-[15px] leading-relaxed text-ivory/75">{l(a.mission)}</p>
              <p className="mt-6 flex items-center gap-3 text-[12px] text-ivory/45">
                <span className="h-8 w-px animate-pulse bg-ivory/40" /> {l({ en: "Scroll", fr: "Défiler" })}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-b border-line bg-paper py-5" aria-hidden>
        <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-14 whitespace-nowrap">
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-14">
              {["Legacy", "Collectors", "Editions", "Provenance", "Scarcity", "Transmission", "Independence", "Craft"].map((w) => (
                <span key={w + k} className="display-italic text-[2rem] text-charcoal/70">
                  {w} <span className="not-italic" style={{ color: C.bronze }}>·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Key figures */}
      <section className="border-b border-line"><div className="wrap grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        {[
          { v: 4, f: (n: number) => String(Math.round(n)), k: { en: "Houses in the THMG constellation", fr: "Maisons dans la constellation THMG" } },
          { v: 100, f: (n: number) => `${Math.round(n)}k`, k: { en: "Art & Co SA share capital, CHF", fr: "Capital d’Art & Co SA, CHF" } },
          { v: 124, f: (n: number) => String(Math.round(n)), k: { en: "Sculptures at the Paris retrospective", fr: "Sculptures à la rétrospective parisienne" } },
          { v: 6, f: (n: number) => String(Math.round(n)), k: { en: "Trademark classes filed", fr: "Classes de marque déposées" } },
        ].map((x) => (
          <div key={x.k.en} className="bg-ivory px-2 py-12 sm:px-8">
            <p className="display text-[clamp(3rem,5vw,4.6rem)] leading-none">
              <CountUp to={x.v} format={x.f} />
            </p>
            <p className="mt-3 text-[13px] text-muted">{l(x.k)}</p>
          </div>
        ))}
      </div></section>

      {/* What they do */}
      <section className="wrap py-28 md:py-40">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Eyebrow n="01">{l({ en: "What Art&Co does", fr: "Ce que fait Art&Co" })}</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2.6rem,5.4vw,4.8rem)] leading-[0.92]">
              {l({ en: "The artist creates.", fr: "L’artiste crée." })} <span className="display-italic" style={{ color: "#927656" }}>{l({ en: "Art&Co carries the rest.", fr: "Art&Co porte le reste." })}</span>
            </h2>
          </div>
          <p className="text-[17px] leading-relaxed text-charcoal/80 md:col-span-6 md:col-start-7 md:pt-12">
            {l({
              en: "Art&Co is the art division of The Honourable Merchants Group. It supports established artists in managing and developing their activity, and gives each one an official digital home that joins storytelling, heritage, collector relationships and direct commerce, while the artist keeps full independence.",
              fr: "Art&Co est la division art de The Honourable Merchants Group. Elle accompagne des artistes établis dans la gestion et le développement de leur activité, et offre à chacun une maison numérique officielle qui réunit récit, patrimoine, relation collectionneur et commerce direct, tandis que l’artiste garde toute son indépendance.",
            })}
          </p>
        </div>
        <ol className="mt-20 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {a.pillars.map((p, i) => (
            <Reveal key={p.title.en} delay={i * 0.05}>
              <li className="group h-full bg-ivory p-8 transition-colors duration-500 hover:bg-[#0F1B2D] hover:text-ivory md:p-10">
                <span className="text-[12px] tabular-nums text-muted group-hover:text-ivory/50">0{i + 1}</span>
                <p className="display mt-10 text-[2.3rem] leading-none">{l(p.title)}</p>
                <p className="mt-4 text-[14px] leading-relaxed text-charcoal/75 group-hover:text-ivory/70">{l(p.text)}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Market reading: charts */}
      <section className="py-28 text-ivory md:py-40" style={{ background: N }}>
        <div className="wrap">
          <Eyebrow n="02" light>{l({ en: "Reading the market", fr: "Lire le marché" })}</Eyebrow>
          <div className="mt-6 grid gap-10 md:grid-cols-12">
            <h2 className="display text-[clamp(2.6rem,5.4vw,4.8rem)] leading-[0.92] md:col-span-6">
              {l({ en: "Nine works for sale. One hundred and eighty-five in the archive.", fr: "Neuf œuvres en vente. Cent quatre-vingt-cinq aux archives." })}
            </h2>
            <p className="text-[15px] leading-relaxed text-ivory/70 md:col-span-5 md:col-start-8 md:pt-4">
              {l({
                en: "Today the public shop shows a price and an email form, with no direct payment. That gap is the opportunity: decide which pieces can be bought online and which deserve an advisor.",
                fr: "Aujourd’hui, la boutique publique affiche un prix puis un formulaire, sans paiement direct. Cet écart est l’opportunité : décider quelles pièces s’achètent en ligne et lesquelles méritent un conseiller.",
              })}
            </p>
          </div>

          <div className="mt-16 grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <PriceChart />
            </div>
            <div className="grid content-start gap-px bg-ivory/10 sm:grid-cols-2 lg:col-span-4 lg:col-start-9 lg:grid-cols-1">
              {[
                { v: avg(bronze), k: { en: "Average bronze", fr: "Moyenne bronze" }, c: C.bronze },
                { v: avg(resin), k: { en: "Average resin", fr: "Moyenne résine" }, c: C.resin },
                { v: 12500, k: { en: "Median of the nine", fr: "Médiane des neuf" }, c: C.ink },
              ].map((x) => (
                <div key={x.k.en} className="p-6" style={{ background: N }}>
                  <p className="flex items-center gap-2 text-[12px] text-ivory/55">
                    <span className="h-2 w-2 rounded-full" style={{ background: x.c }} /> {l(x.k)}
                  </p>
                  <p className="display mt-2 text-[2.6rem] leading-none text-ivory">
                    <CountUp to={x.v} format={eur} />
                  </p>
                </div>
              ))}
              <div className="p-6" style={{ background: N }}>
                <p className="text-[12px] text-ivory/55">{l({ en: "Shop entries vs archive entries", fr: "Fiches boutique face aux archives" })}</p>
                <div className="mt-4 flex items-center gap-4">
                  <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90" aria-hidden>
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(244,241,234,0.12)" strokeWidth="3" />
                    <motion.circle cx="18" cy="18" r="15.9" fill="none" stroke={C.bronze} strokeWidth="3" strokeLinecap="round" strokeDasharray="100 100" initial={{ strokeDashoffset: 100 }} whileInView={{ strokeDashoffset: 100 - 4.9 }} viewport={{ once: true }} transition={{ duration: 1.6, ease }} />
                  </svg>
                  <p className="display text-[2.6rem] leading-none text-ivory">
                    <CountUp to={4.9} format={(n) => (lang === "fr" ? `${n.toFixed(1).replace(".", ",")} %` : `${n.toFixed(1)}%`)} />
                  </p>
                </div>
                <p className="mt-2 text-[12px] text-ivory/45">9 / ~185</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder's track record */}
      <section className="wrap py-28 md:py-40">
        <div className="grid items-center gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <div className="relative overflow-hidden bg-line" style={{ aspectRatio: "4/5" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.founder.photo} alt={`${a.founder.name}, founder of The Honourable Merchants Group`} className="absolute inset-0 h-full w-full object-cover grayscale" loading="lazy" />
              <span className="absolute bottom-2 left-2 bg-paper/80 px-1.5 py-0.5 text-[10px] text-muted">© THMG · thehonourablemerchantsgroup.com</span>
            </div>
          </Reveal>
          <div className="md:col-span-6 md:col-start-7">
            <Eyebrow n="03">{l({ en: "The founder", fr: "Le fondateur" })}</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.9]">{a.founder.name}</h2>
            <p className="mt-4 text-[14px] text-muted">{l({ en: "Founder and CEO, The Honourable Merchants Group · former CEO of Audemars Piguet", fr: "Fondateur et PDG, The Honourable Merchants Group · ancien PDG d’Audemars Piguet" })}</p>

            <figure className="mt-12 border-t border-line pt-6">
              <figcaption className="text-[12px] text-muted">{l({ en: "Audemars Piguet turnover under his leadership, as reported by THMG (CHF)", fr: "Chiffre d’affaires d’Audemars Piguet sous sa direction, selon THMG (CHF)" })}</figcaption>
              <div className="mt-6 flex items-end gap-8" style={{ height: 220 }}>
                {[
                  { k: l({ en: "On becoming CEO", fr: "À sa nomination" }), v: 500, label: "500 M" },
                  { k: l({ en: "On leaving", fr: "À son départ" }), v: 2000, label: lang === "fr" ? "> 2 Md" : "> 2 bn" },
                ].map((b, i) => (
                  <div key={b.k} className="flex flex-1 flex-col items-center justify-end" style={{ height: "100%" }}>
                    <p className="display mb-2 text-[1.8rem] tabular-nums">{b.label}</p>
                    <motion.div
                      className="w-full rounded-t-[4px]"
                      style={{ background: i ? "#927656" : "#C9C2B4" }}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${(b.v / 2000) * 150}px` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, delay: i * 0.2, ease }}
                    />
                    <p className="mt-3 text-[12px] text-muted">{b.k}</p>
                  </div>
                ))}
                <div className="flex h-full flex-col justify-center">
                  <p className="display-italic text-[4rem] leading-none" style={{ color: "#927656" }}>×4</p>
                  <p className="text-[12px] text-muted">{l({ en: "with a shift to direct distribution and the AP Houses", fr: "avec un virage vers la distribution directe et les AP Houses" })}</p>
                </div>
              </div>
            </figure>

            <ul className="mt-10">
              {a.founder.facts.map((f) => (
                <li key={f.en} className="border-t border-line py-4 text-[15px] leading-relaxed">{l(f)}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="relative overflow-hidden py-28 text-ivory md:py-40" style={{ background: N }}>
        <div className="wrap grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <Eyebrow n="04" light>Vision</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.9]">
              {l({ en: "Grow an artist like a maison,", fr: "Faire grandir un artiste comme une maison," })} <span className="display-italic" style={{ color: C.bronze }}>{l({ en: "never like a brand.", fr: "jamais comme une marque." })}</span>
            </h2>
          </div>
          <div className="space-y-6 text-[16px] leading-relaxed text-ivory/75 md:col-span-5 md:col-start-8 md:pt-16">
            <p>
              {l({
                en: "Three decades in haute horlogerie taught the founder a set of codes that apply to art: scarcity that is chosen, a relationship with each collector that outlives the transaction, and a heritage that is documented and handed on.",
                fr: "Trois décennies de haute horlogerie ont appris au fondateur des codes qui valent pour l’art : une rareté choisie, une relation avec chaque collectionneur qui survit à la transaction, et un patrimoine documenté et transmis.",
              })}
            </p>
            <p>{l({ en: "THMG states its rule plainly: profit must align with purpose.", fr: "THMG énonce sa règle simplement : le profit doit s’aligner sur le sens." })}</p>
          </div>
        </div>
        <div className="wrap mt-20">
          <p className="text-[12px] text-ivory/50">
            {l({ en: "Six ideas from the founder’s interview, Art & Marché, B SMART, 3 November 2026 (paraphrased)", fr: "Six idées de l’entretien du fondateur, Art & Marché, B SMART, 3 novembre 2026 (propos résumés)" })}{" "}
            <a href={a.interview.url} target="_blank" rel="noreferrer" className="link text-ivory/80">↗</a>
          </p>
          <ol className="mt-6 grid gap-px bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
            {a.interview.themes.map((t, i) => (
              <Reveal key={t.en} delay={i * 0.06}>
                <li className="h-full p-8" style={{ background: N }}>
                  <span className="display-italic text-[2.4rem] leading-none" style={{ color: C.bronze }}>{i + 1}</span>
                  <p className="display mt-5 text-[1.55rem] leading-snug text-ivory/90">{l(t)}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Platform in numbers + trademarks */}
      <section className="wrap grid gap-20 py-28 md:py-40 lg:grid-cols-2">
        <div>
          <Eyebrow n="05">{l({ en: "What the trademark covers", fr: "Ce que couvre la marque" })}</Eyebrow>
          <h3 className="display mt-6 text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.95]">{l({ en: "From the sculpture to the catalogue.", fr: "De la sculpture au catalogue." })}</h3>
          <ul className="mt-10 grid grid-cols-2 gap-px bg-line sm:grid-cols-3">
            {trademarkClasses.map((c) => (
              <li key={c.n} className={`p-5 ${c.key ? "text-ivory" : "bg-ivory"}`} style={c.key ? { background: N } : undefined}>
                <p className="display text-[2.4rem] leading-none">{c.n}</p>
                <p className={`mt-3 text-[12px] leading-snug ${c.key ? "text-ivory/75" : "text-muted"}`}>{l(c.label)}</p>
              </li>
            ))}
          </ul>
          <p className="caption mt-4">
            {l({ en: "International registration “Guillermo Forchino”, published in the UK IPO journal 2026/049. Class 35 covers online sales.", fr: "Enregistrement international « Guillermo Forchino », publié au journal de l’IPO britannique 2026/049. La classe 35 couvre la vente en ligne." })}
          </p>
        </div>
        <div className="p-8 text-ivory md:p-12" style={{ background: N }}>
          <p className="flex items-center justify-between text-[12px] tracking-[0.18em] text-ivory/50 uppercase">
            <span>{l({ en: "A first release, simulated", fr: "Une première sortie, simulée" })}</span>
            <span className="rounded-full border border-ivory/25 px-2 py-0.5 text-[10px] tracking-normal normal-case">{l({ en: "Demo data", fr: "Données démo" })}</span>
          </p>
          <h3 className="display mt-6 text-[clamp(2rem,3.4vw,2.8rem)] leading-[0.95]">The Golfer · Studio Edition No. 01</h3>
          <div className="mt-10">
            <DemoFunnel />
          </div>
          <Link href="/studio" className="link mt-8 inline-flex items-center gap-1 text-[14px] text-ivory">
            {l({ en: "Open the Studio console", fr: "Ouvrir la console Studio" })} <ArrowUpRight size={14} strokeWidth={1.25} />
          </Link>
        </div>
      </section>

      {/* Company, people, timeline */}
      <section className="bg-paper py-28 md:py-36">
        <div className="wrap grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Eyebrow n="06">Art &amp; Co SA</Eyebrow>
            <dl className="mt-8 text-[14px]">
              {a.company.rows.map(([k, v]) => (
                <div key={k.en} className="grid grid-cols-[9rem_1fr] gap-4 border-t border-line py-3">
                  <dt className="text-muted">{l(k)}</dt>
                  <dd>{l(v)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[14px] leading-relaxed text-charcoal/75">{l(a.company.purpose)}</p>
            <a href={a.company.source} target="_blank" rel="noreferrer" className="caption link mt-3 inline-block">
              {l({ en: "Swiss commercial register, via Moneyhouse", fr: "Registre du commerce suisse, via Moneyhouse" })} ↗
            </a>
            <p className="mt-14 text-[12px] tracking-[0.18em] text-muted uppercase">{l({ en: "People", fr: "Équipe" })}</p>
            <ul className="mt-4">
              {a.people.map((p) => (
                <li key={p.name} className="border-t border-line py-4">
                  <p className="display text-[1.7rem]">{p.name}</p>
                  <p className="text-[13px] text-muted">{l(p.role)}</p>
                </li>
              ))}
            </ul>
            <div className="mt-14 grid grid-cols-2 gap-px bg-line">
              {a.group.constellation.map((c) => (
                <div key={c.name} className={`p-5 ${c.name === "Art&Co" ? "text-ivory" : "bg-paper"}`} style={c.name === "Art&Co" ? { background: N } : undefined}>
                  <p className="display text-[1.7rem]">{c.name}</p>
                  <p className={`text-[12px] ${c.name === "Art&Co" ? "text-ivory/60" : "text-muted"}`}>{l(c.sector)}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Eyebrow n="07">{l({ en: "Milestones", fr: "Jalons" })}</Eyebrow>
            <ol className="relative mt-8 border-l border-line">
              {a.timeline.map((t, i) => (
                <Reveal key={t.what.en} delay={i * 0.06}>
                  <li className="relative pb-12 pl-8">
                    <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full" style={{ background: "#927656" }} />
                    <p className="text-[12px] tracking-[0.12em] text-muted uppercase tabular-nums">{l(t.when)}</p>
                    <p className="display mt-2 text-[1.6rem] leading-snug">{l(t.what)}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Artists */}
      <section className="wrap py-28 md:py-40">
        <Eyebrow n="08">{l({ en: "Artists on the platform", fr: "Les artistes de la plateforme" })}</Eyebrow>
        <h2 className="display mt-6 text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.9]">
          Powered by Art<span className="display-italic" style={{ color: "#927656" }}>&amp;</span>Co
        </h2>
        <ul className="mt-16 grid gap-8 md:grid-cols-12">
          {a.artists.map((x) => (
            <li key={x.name} className="md:col-span-7">
              <Link href={x.href} className="group block" data-cursor="view">
                <div className="relative overflow-hidden bg-line" style={{ aspectRatio: "16/11" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={x.photo} alt={x.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.8s] ease-[var(--ease-gallery)] group-hover:scale-[1.04]" loading="lazy" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-ivory md:p-8">
                    <p className="display text-[clamp(2.2rem,4vw,3.4rem)] leading-none">{x.name}</p>
                    <p className="mt-2 text-[13px] text-ivory/75">{l(x.discipline)}</p>
                  </div>
                </div>
                <p className="caption mt-3 max-w-xl">{l(x.status)}</p>
              </Link>
            </li>
          ))}
          <li className="flex flex-col justify-end border border-dashed border-line p-8 md:col-span-5" style={{ minHeight: 320 }}>
            <p className="display-italic text-[2.4rem] text-muted">{l({ en: "Next artist", fr: "Prochain artiste" })}</p>
            <p className="mt-3 text-[14px] leading-relaxed text-muted">
              {l({ en: "Not public yet. Art&Co’s first online launch concerns an internationally renowned artist whose name remains confidential.", fr: "Pas encore public. Le premier lancement en ligne d’Art&Co concerne un artiste de renommée internationale dont le nom reste confidentiel." })}
            </p>
          </li>
        </ul>
      </section>

      <footer className="text-ivory/60" style={{ background: N }}>
        <div className="wrap py-20">
          <p className="display text-[clamp(3.4rem,10vw,9rem)] leading-none text-ivory">
            Art<span className="display-italic" style={{ color: C.bronze }}>&amp;</span>Co
          </p>
          <div className="mt-10 flex flex-col gap-6 border-t border-ivory/10 pt-6 text-[13px] md:flex-row md:items-center md:justify-between">
            <a href={a.group.url} target="_blank" rel="noreferrer" className="link-reveal inline-flex items-center gap-1 text-ivory/80">
              thehonourablemerchantsgroup.com <ArrowUpRight size={14} strokeWidth={1.25} />
            </a>
            <p className="max-w-2xl md:text-right">
              {l({
                en: "Independent concept page by Sylvain De Muynck. Facts come from thehonourablemerchantsgroup.com, the Swiss commercial register, trademark journals and public interviews. Not an official Art&Co or THMG page, and no partnership is implied.",
                fr: "Page conceptuelle indépendante de Sylvain De Muynck. Les faits proviennent de thehonourablemerchantsgroup.com, du registre du commerce suisse, des journaux de marques et d’entretiens publics. Ce n’est pas une page officielle d’Art&Co ou de THMG, et aucun partenariat n’est sous-entendu.",
              })}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
