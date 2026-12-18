"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useT } from "@/lib/i18n";
import { artandco } from "@/lib/data/artandco";
import { LangSwitch } from "@/components/site/Prefs";
import { Reveal } from "@/components/ui/Reveal";

const N = "#0F1B2D";

export function ArtAndCoView() {
  const { l } = useT();
  const a = artandco;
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
      <section className="relative overflow-hidden text-ivory" style={{ background: N }}>
        <div className="wrap flex min-h-[92svh] flex-col justify-between pb-14 pt-36">
          <div>
            <p className="text-[13px] tracking-[0.18em] text-ivory/55 uppercase">The Honourable Merchants Group</p>
            <h1 className="display mt-6 text-[clamp(4.5rem,16vw,15rem)] leading-[0.82]">
              Art<span className="display-italic text-bronze">&amp;</span>Co
            </h1>
          </div>
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <p className="display-italic text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.1] md:col-span-7">“{l(a.creed)}”</p>
            <p className="max-w-md text-[15px] leading-relaxed text-ivory/70 md:col-span-4 md:col-start-9">{l(a.mission)}</p>
          </div>
        </div>
      </section>

      {/* What they do */}
      <section className="wrap py-24 md:py-32">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">01 · {l({ en: "What Art&Co does", fr: "Ce que fait Art&Co" })}</p>
            <h2 className="display mt-4 text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95]">
              {l({ en: "The artist creates. Art&Co carries the rest.", fr: "L’artiste crée. Art&Co porte le reste." })}
            </h2>
          </div>
          <p className="text-[16px] leading-relaxed text-charcoal/80 md:col-span-6 md:col-start-7">
            {l({
              en: "Art&Co is the art division of The Honourable Merchants Group. It supports established artists in managing and developing their activity, and gives each one an official digital home that joins storytelling, heritage, collector relationships and direct commerce, while the artist keeps full independence.",
              fr: "Art&Co est la division art de The Honourable Merchants Group. Elle accompagne des artistes établis dans la gestion et le développement de leur activité, et offre à chacun une maison numérique officielle qui réunit récit, patrimoine, relation collectionneur et commerce direct, tandis que l’artiste garde toute son indépendance.",
            })}
          </p>
        </div>
        <ol className="mt-16 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {a.pillars.map((p, i) => (
            <li key={p.title.en} className="bg-ivory p-8">
              <span className="text-[12px] tabular-nums text-muted">0{i + 1}</span>
              <p className="display mt-3 text-[2rem]">{l(p.title)}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-charcoal/75">{l(p.text)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Vision */}
      <section className="py-24 text-ivory md:py-32" style={{ background: N }}>
        <div className="wrap grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[13px] text-ivory/55">02 · Vision</p>
            <h2 className="display mt-4 text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95]">
              {l({ en: "Run an artist like a maison, never like a brand.", fr: "Faire grandir un artiste comme une maison, jamais comme une marque." })}
            </h2>
          </div>
          <div className="space-y-6 text-[16px] leading-relaxed text-ivory/75 md:col-span-6 md:col-start-7">
            <p>
              {l({
                en: "The group’s founder spent three decades at the heart of haute horlogerie. The same codes apply to art: scarcity that is chosen, not suffered; a relationship with each collector that lasts longer than a transaction; and a heritage that is documented, protected and handed on.",
                fr: "Le fondateur du groupe a passé trois décennies au cœur de la haute horlogerie. Les mêmes codes s’appliquent à l’art : une rareté choisie et non subie ; une relation avec chaque collectionneur qui dure plus qu’une transaction ; et un patrimoine documenté, protégé et transmis.",
              })}
            </p>
            <p>
              {l({
                en: "THMG states its own rule plainly: profit must align with purpose, and success is measured by the lives it impacts.",
                fr: "THMG énonce sa règle simplement : le profit doit s’aligner sur le sens, et le succès se mesure aux vies qu’il touche.",
              })}
            </p>
          </div>
        </div>
        <div className="wrap mt-16">
          <p className="text-[13px] text-ivory/55">
            {l({ en: "From the founder’s interview, Art & Marché, B SMART, 3 November 2026 (paraphrased)", fr: "D’après l’entretien du fondateur, Art & Marché, B SMART, 3 novembre 2026 (propos résumés)" })}{" "}
            <a href={a.interview.url} target="_blank" rel="noreferrer" className="link text-ivory/80">↗</a>
          </p>
          <ol className="mt-6 grid gap-px bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
            {a.interview.themes.map((t, i) => (
              <li key={t.en} className="p-6" style={{ background: N }}>
                <span className="text-[12px] tabular-nums text-ivory/40">0{i + 1}</span>
                <p className="display mt-2 text-[1.45rem] leading-snug text-ivory/90">{l(t)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Founder */}
      <section className="wrap py-24 md:py-32">
        <div className="grid items-center gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <div className="relative overflow-hidden bg-line" style={{ aspectRatio: "4/5" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.founder.photo} alt={`${a.founder.name}, founder of The Honourable Merchants Group`} className="absolute inset-0 h-full w-full object-cover grayscale" loading="lazy" />
              <span className="absolute bottom-2 left-2 bg-paper/80 px-1.5 py-0.5 text-[10px] text-muted">© THMG · thehonourablemerchantsgroup.com</span>
            </div>
          </Reveal>
          <div className="md:col-span-6 md:col-start-7">
            <p className="eyebrow">03 · {l({ en: "The founder", fr: "Le fondateur" })}</p>
            <h2 className="display mt-4 text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[0.92]">{a.founder.name}</h2>
            <p className="mt-3 text-[14px] text-muted">{l({ en: "Founder and CEO, The Honourable Merchants Group · former CEO of Audemars Piguet", fr: "Fondateur et PDG, The Honourable Merchants Group · ancien PDG d’Audemars Piguet" })}</p>
            <ul className="mt-10 space-y-0">
              {a.founder.facts.map((f) => (
                <li key={f.en} className="border-t border-line py-4 text-[15px] leading-relaxed">{l(f)}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Group */}
      <section className="bg-paper py-20">
        <div className="wrap grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">04 · {l({ en: "The constellation", fr: "La constellation" })}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-charcoal/80">{l(a.group.summary)}</p>
            <a href={a.group.url} target="_blank" rel="noreferrer" className="link mt-6 inline-flex items-center gap-1 text-[14px]">
              thehonourablemerchantsgroup.com <ArrowUpRight size={14} strokeWidth={1.25} />
            </a>
          </div>
          <ul className="grid grid-cols-2 gap-px bg-line md:col-span-6 md:col-start-7">
            {a.group.constellation.map((c) => (
              <li key={c.name} className={`p-6 ${c.name === "Art&Co" ? "text-ivory" : "bg-paper"}`} style={c.name === "Art&Co" ? { background: N } : undefined}>
                <p className="display text-[1.9rem]">{c.name}</p>
                <p className={`text-[13px] ${c.name === "Art&Co" ? "text-ivory/60" : "text-muted"}`}>{l(c.sector)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Company, people, timeline */}
      <section className="wrap grid gap-14 py-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow">05 · Art &amp; Co SA</p>
          <dl className="mt-6 text-[14px]">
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
          <p className="eyebrow mt-14">{l({ en: "People", fr: "Équipe" })}</p>
          <ul className="mt-4">
            {a.people.map((p) => (
              <li key={p.name} className="border-t border-line py-3">
                <p className="display text-[1.5rem]">{p.name}</p>
                <p className="text-[13px] text-muted">{l(p.role)}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="eyebrow">06 · {l({ en: "Milestones", fr: "Jalons" })}</p>
          <ol className="mt-6 border-l border-line">
            {a.timeline.map((t) => (
              <li key={t.what.en} className="relative pb-8 pl-6">
                <span className="absolute -left-[4px] top-1.5 h-2 w-2 rounded-full bg-bronze" />
                <p className="text-[13px] tabular-nums text-muted">{l(t.when)}</p>
                <p className="mt-1 text-[15px] leading-relaxed">{l(t.what)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Artists */}
      <section className="wrap py-24 md:py-32">
        <p className="eyebrow">07 · {l({ en: "Artists on the platform", fr: "Les artistes de la plateforme" })}</p>
        <h2 className="display mt-4 text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95]">{l({ en: "Powered by Art&Co", fr: "Powered by Art&Co" })}</h2>
        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {a.artists.map((x) => (
            <li key={x.name}>
              <Link href={x.href} className="group block">
                <div className="relative overflow-hidden bg-line" style={{ aspectRatio: "4/5" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={x.photo} alt={x.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] group-hover:scale-[1.03]" loading="lazy" />
                </div>
                <p className="display mt-4 text-[2rem] group-hover:underline group-hover:underline-offset-4">{x.name}</p>
                <p className="text-[14px] text-muted">{l(x.discipline)}</p>
                <p className="caption mt-1">{l(x.status)}</p>
              </Link>
            </li>
          ))}
          <li className="flex flex-col justify-end border border-dashed border-line p-8" style={{ aspectRatio: "4/5" }}>
            <p className="display-italic text-[2rem] text-muted">{l({ en: "Next artist", fr: "Prochain artiste" })}</p>
            <p className="mt-2 text-[14px] text-muted">{l({ en: "Not public yet. Art&Co’s first online launch concerns an internationally renowned artist whose name remains confidential.", fr: "Pas encore public. Le premier lancement en ligne d’Art&Co concerne un artiste de renommée internationale dont le nom reste confidentiel." })}</p>
          </li>
        </ul>
      </section>

      <footer className="text-ivory/60" style={{ background: N }}>
        <div className="wrap flex flex-col gap-4 py-10 text-[13px] md:flex-row md:items-center md:justify-between">
          <p className="display text-[1.6rem] text-ivory">
            Art<span className="display-italic text-bronze">&amp;</span>Co
          </p>
          <p className="max-w-2xl">
            {l({
              en: "Independent concept page by Sylvain De Muynck. Facts come from thehonourablemerchantsgroup.com, the Swiss commercial register and public interviews. Not an official Art&Co or THMG page, and no partnership is implied.",
              fr: "Page conceptuelle indépendante de Sylvain De Muynck. Les faits proviennent de thehonourablemerchantsgroup.com, du registre du commerce suisse et d’entretiens publics. Ce n’est pas une page officielle d’Art&Co ou de THMG, et aucun partenariat n’est sous-entendu.",
            })}
          </p>
        </div>
      </footer>
    </div>
  );
}
