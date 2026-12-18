"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useT } from "@/lib/i18n";
import { photos } from "@/lib/data/photos";
import { ArtworkImage } from "@/components/art/ArtworkImage";
import { Reveal } from "@/components/ui/Reveal";
import { DemoBadge } from "@/components/ui/SourceMark";
import { track } from "@/lib/analytics";
import { useHydrated } from "@/lib/store";

type L = { en: string; fr: string };
const P = (photo: string) => ({ motif: "object" as const, bg: "#E6DFD2", body: "#6B5A45", skin: "#E8B998", accent: "#927656", photo });

const VENUES: { id: string; label: L; detail: L }[] = [
  { id: "atelier", label: { en: "The atelier, Paris", fr: "L’atelier, Paris" }, detail: { en: "See works in progress with the studio team.", fr: "Découvrir les œuvres en cours avec l’équipe de l’atelier." } },
  { id: "gallery", label: { en: "Gallery viewing room, Paris", fr: "Salon de présentation, Paris" }, detail: { en: "A quiet room, the works under gallery light.", fr: "Une salle calme, les œuvres sous lumière de galerie." } },
  { id: "home", label: { en: "At your home", fr: "Chez vous" }, detail: { en: "A shortlist brought to you, within Europe.", fr: "Une sélection apportée chez vous, en Europe." } },
  { id: "video", label: { en: "Private video call", fr: "Visioconférence privée" }, detail: { en: "A guided viewing from anywhere, close-ups on request.", fr: "Une présentation guidée où que vous soyez, gros plans sur demande." } },
];
const TIMES = ["10:30", "12:00", "15:00", "17:30"];

export function PrivateClientView() {
  const { l, lang } = useT();
  const hydrated = useHydrated();
  const [venue, setVenue] = useState("atelier");
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", interest: "" });
  const [err, setErr] = useState("");
  const [ref, setRef] = useState("");

  // Next eight weekdays, computed on the client only (no clock during prerender).
  const days = useMemo(() => {
    if (!hydrated) return [] as { iso: string; label: string }[];
    const out: { iso: string; label: string }[] = [];
    const d = new Date();
    while (out.length < 8) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() === 0 || d.getDay() === 6) continue;
      out.push({ iso: d.toISOString().slice(0, 10), label: d.toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", { weekday: "short", day: "numeric", month: "short" }) });
    }
    return out;
  }, [hydrated, lang]);

  const book = (e: React.FormEvent) => {
    e.preventDefault();
    if (!day || !time) return setErr(l({ en: "Please choose a day and a time.", fr: "Merci de choisir un jour et une heure." }));
    if (form.name.trim().length < 2) return setErr(l({ en: "Please tell us your name.", fr: "Merci d’indiquer votre nom." }));
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) return setErr(l({ en: "Please enter a valid email address.", fr: "Merci d’indiquer une adresse e-mail valide." }));
    setErr("");
    const r = `PV-DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
    setRef(r);
    track("generate_lead", { lead_type: "private_viewing", venue, date: day, time });
  };

  const tiers: { name: string; who: L; perks: L[] }[] = [
    {
      name: "Ami",
      who: { en: "From your first acquisition", fr: "Dès votre première acquisition" },
      perks: [
        { en: "Registered certificate and provenance record", fr: "Certificat enregistré et registre de provenance" },
        { en: "Studio letters, before anyone else", fr: "Les lettres de l’atelier, en avant-première" },
        { en: "Invitations to public openings", fr: "Invitations aux vernissages publics" },
      ],
    },
    {
      name: "Collectionneur",
      who: { en: "Three works or more", fr: "À partir de trois œuvres" },
      perks: [
        { en: "A named personal advisor", fr: "Un conseiller personnel dédié" },
        { en: "Private-sale window 48 hours before each release", fr: "Fenêtre de vente privée 48 h avant chaque sortie" },
        { en: "Atelier visit once a year", fr: "Une visite d’atelier par an" },
      ],
    },
    {
      name: "Mécène",
      who: { en: "By invitation", fr: "Sur invitation" },
      perks: [
        { en: "First refusal on unique pieces", fr: "Droit de premier regard sur les pièces uniques" },
        { en: "Dinner with the artist at each major exhibition", fr: "Dîner avec l’artiste à chaque grande exposition" },
        { en: "Your name in the exhibition catalogue, if you wish", fr: "Votre nom dans le catalogue d’exposition, si vous le souhaitez" },
      ],
    },
  ];

  const rituals: { title: L; text: L; photo: string }[] = [
    { title: { en: "Hand-numbered, hand-signed", fr: "Numérotée et signée à la main" }, text: { en: "Each edition piece is numbered under the base and recorded in the studio registry before it leaves Paris.", fr: "Chaque pièce d’édition est numérotée sous le socle et inscrite au registre de l’atelier avant de quitter Paris." }, photo: photos.portrait },
    { title: { en: "The archival crate", fr: "La caisse d’archive" }, text: { en: "A fitted wooden crate, cotton gloves, a conservation card and a letter from the studio.", fr: "Une caisse en bois sur mesure, des gants en coton, une fiche de conservation et une lettre de l’atelier." }, photo: photos.boxedFigure },
    { title: { en: "White-glove installation", fr: "Installation gants blancs" }, text: { en: "Delivered by art handlers on the day you choose, unpacked, placed and lit with you.", fr: "Livrée par des manutentionnaires d’art le jour choisi, déballée, placée et éclairée avec vous." }, photo: photos.luggageCar },
    { title: { en: "A life with the work", fr: "Une vie avec l’œuvre" }, text: { en: "Conservation advice, insurance valuations, and a registered transfer if the work ever changes hands.", fr: "Conseils de conservation, estimations pour l’assurance, et transfert enregistré si l’œuvre change un jour de mains." }, photo: photos.swing },
  ];

  return (
    <div>
      <section className="relative isolate overflow-hidden bg-charcoal text-ivory">
        <div className="absolute inset-0 -z-10 opacity-55">
          <ArtworkImage plate={P(photos.gallery)} title="Inside Galerie Joseph, Paris" ratio="auto" className="h-full w-full" label={false} priority />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/20" />
        <div className="wrap flex min-h-[78svh] flex-col justify-end pb-16 pt-40">
          <div className="flex items-center gap-3">
            <p className="text-[13px] text-ivory/70">{l({ en: "Private client", fr: "Clientèle privée" })}</p>
            <DemoBadge>{l({ en: "Service concept", fr: "Concept de service" })}</DemoBadge>
          </div>
          <h1 className="display mt-5 max-w-4xl text-[clamp(3rem,8vw,7.5rem)] leading-[0.92]">
            {l({ en: "Collecting, by appointment.", fr: "Collectionner, sur rendez-vous." })}
          </h1>
          <p className="mt-8 max-w-xl text-[16px] leading-relaxed text-ivory/75">
            {l({
              en: "Some works are best met in person. A private viewing, an advisor who knows your collection, and a delivery that feels like an opening.",
              fr: "Certaines œuvres se découvrent en personne. Une présentation privée, un conseiller qui connaît votre collection, et une livraison qui ressemble à un vernissage.",
            })}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#viewing" className="btn bg-ivory text-charcoal">{l({ en: "Book a private viewing", fr: "Réserver une présentation privée" })}</a>
            <a href="#cercle" className="btn border border-ivory/40 text-ivory">{l({ en: "The Cercle Forchino", fr: "Le Cercle Forchino" })}</a>
          </div>
        </div>
      </section>

      {/* Booking */}
      <section id="viewing" className="wrap grid scroll-mt-24 gap-12 py-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow">01</p>
          <h2 className="display mt-3 text-[clamp(2.4rem,5vw,4rem)] leading-[0.95]">{l({ en: "A private viewing", fr: "Une présentation privée" })}</h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-charcoal/80">
            {l({
              en: "Forty-five minutes, one advisor, no obligation. Tell us what draws you and we will prepare a shortlist, including works not shown online.",
              fr: "Quarante-cinq minutes, un conseiller, sans engagement. Dites-nous ce qui vous attire et nous préparons une sélection, y compris des œuvres non présentées en ligne.",
            })}
          </p>
          <div className="mt-10 hidden md:block">
            <ArtworkImage plate={P(photos.galleryWalk)} title="Galerie Joseph, Paris" ratio="4/3" />
          </div>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          {ref ? (
            <div className="border border-line bg-paper p-8" role="status">
              <Check className="text-ok" size={22} strokeWidth={1.5} />
              <p className="display mt-4 text-[2.2rem] leading-tight">{l({ en: "Your viewing is requested.", fr: "Votre présentation est demandée." })}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-charcoal/80">
                {l(VENUES.find((v) => v.id === venue)!.label)} · {days.find((d) => d.iso === day)?.label} · {time}
              </p>
              <p className="mt-2 text-[14px] text-muted">
                {l({ en: "Reference", fr: "Référence" })} {ref}. {l({ en: "In a live service, your advisor would confirm within four hours. Nothing has been sent.", fr: "Dans un service réel, votre conseiller confirmerait sous quatre heures. Rien n’a été envoyé." })}
              </p>
              <button className="link mt-6 text-[14px]" onClick={() => { setRef(""); setDay(null); setTime(null); }}>
                {l({ en: "Book another", fr: "Réserver une autre" })}
              </button>
            </div>
          ) : (
            <form onSubmit={book} className="space-y-8" noValidate>
              <fieldset>
                <legend className="text-[13px] text-muted">{l({ en: "Where", fr: "Où" })}</legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {VENUES.map((v) => (
                    <button type="button" key={v.id} onClick={() => setVenue(v.id)} aria-pressed={venue === v.id} className={`border p-4 text-left transition-colors ${venue === v.id ? "border-charcoal bg-paper" : "border-line hover:border-charcoal/40"}`}>
                      <span className="block text-[15px]">{l(v.label)}</span>
                      <span className="mt-1 block text-[13px] text-muted">{l(v.detail)}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="text-[13px] text-muted">{l({ en: "When", fr: "Quand" })}</legend>
                <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
                  {days.map((d) => (
                    <button type="button" key={d.iso} onClick={() => setDay(d.iso)} aria-pressed={day === d.iso} className={`shrink-0 border px-3 py-2 text-[13px] capitalize ${day === d.iso ? "border-charcoal bg-charcoal text-ivory" : "border-line"}`}>
                      {d.label}
                    </button>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TIMES.map((t) => (
                    <button type="button" key={t} onClick={() => setTime(t)} aria-pressed={time === t} className={`border px-3 py-2 text-[13px] tabular-nums ${time === t ? "border-charcoal bg-charcoal text-ivory" : "border-line"}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-[13px] text-muted">
                  {l({ en: "Name", fr: "Nom" })}
                  <input className="field mt-1" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
                </label>
                <label className="block text-[13px] text-muted">
                  E-mail
                  <input className="field mt-1" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" />
                </label>
              </div>
              <label className="block text-[13px] text-muted">
                {l({ en: "What draws you (optional)", fr: "Ce qui vous attire (facultatif)" })}
                <textarea className="field mt-1 min-h-24" value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })} placeholder={l({ en: "Bronze, golf, a gift…", fr: "Le bronze, le golf, un cadeau…" })} />
              </label>
              {err && <p className="text-[14px] text-bad" role="alert">{err}</p>}
              <div className="flex flex-wrap items-center gap-4">
                <button className="btn btn-primary" type="submit">
                  {l({ en: "Request this viewing", fr: "Demander cette présentation" })} <ArrowRight size={16} strokeWidth={1.25} />
                </button>
                <span className="caption">{l({ en: "Demonstration: nothing is sent.", fr: "Démonstration : rien n’est envoyé." })}</span>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Advisor */}
      <section className="bg-paper py-24">
        <div className="wrap grid items-center gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <ArtworkImage plate={P(photos.studio)} title="Guillermo Forchino at his workbench" ratio="4/3" />
          </Reveal>
          <div className="md:col-span-6 md:col-start-7">
            <p className="eyebrow">02</p>
            <h2 className="display mt-3 text-[clamp(2.4rem,5vw,4rem)] leading-[0.95]">{l({ en: "One advisor, who knows your collection", fr: "Un conseiller, qui connaît votre collection" })}</h2>
            <p className="mt-6 text-[15px] leading-relaxed text-charcoal/80">
              {l({
                en: "Not a call centre. One person follows you from the first question to the installation, remembers where each piece lives, and tells you first when something fits.",
                fr: "Pas un centre d’appel. Une seule personne vous suit de la première question à l’installation, sait où vit chaque pièce, et vous prévient en premier quand une œuvre vous correspond.",
              })}
            </p>
            <ul className="mt-8 grid gap-4 text-[14px] sm:grid-cols-3">
              {[
                [{ en: "Reply", fr: "Réponse" }, { en: "Within 4 hours", fr: "Sous 4 heures" }],
                [{ en: "Channels", fr: "Canaux" }, { en: "Phone, e-mail, WhatsApp", fr: "Téléphone, e-mail, WhatsApp" }],
                [{ en: "Languages", fr: "Langues" }, { en: "French, English, Spanish, Italian", fr: "Français, anglais, espagnol, italien" }],
              ].map(([k, v]) => (
                <li key={k.en} className="border-t border-line pt-3">
                  <span className="block text-muted">{l(k)}</span>
                  <span>{l(v)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Cercle */}
      <section id="cercle" className="wrap scroll-mt-24 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">03</p>
            <h2 className="display mt-3 text-[clamp(2.4rem,5vw,4rem)] leading-[0.95]">Le Cercle Forchino</h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-charcoal/80">
            {l({ en: "Recognition grows with the relationship, never with a subscription. There is nothing to buy to belong.", fr: "La reconnaissance grandit avec la relation, jamais avec un abonnement. Il n’y a rien à acheter pour en faire partie." })}
          </p>
        </div>
        <ol className="mt-14 grid gap-px bg-line md:grid-cols-3">
          {tiers.map((t, i) => (
            <li key={t.name} className={`p-8 ${i === 2 ? "bg-charcoal text-ivory" : "bg-ivory"}`}>
              <p className={`text-[13px] ${i === 2 ? "text-ivory/60" : "text-muted"}`}>{l(t.who)}</p>
              <p className="display-italic mt-2 text-[2.6rem]">{t.name}</p>
              <ul className="mt-6 space-y-3 text-[14px]">
                {t.perks.map((p) => (
                  <li key={p.en} className="flex gap-3">
                    <Check size={16} strokeWidth={1.25} className="mt-0.5 shrink-0" />
                    {l(p)}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* Rituals */}
      <section className="wrap py-12">
        <p className="eyebrow">04</p>
        <h2 className="display mt-3 text-[clamp(2.4rem,5vw,4rem)] leading-[0.95]">{l({ en: "From the atelier to your wall", fr: "De l’atelier à votre mur" })}</h2>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {rituals.map((r, i) => (
            <Reveal key={r.title.en} delay={i * 0.06}>
              <ArtworkImage plate={P(r.photo)} title={l(r.title)} ratio="4/5" label={false} />
              <p className="display mt-5 text-[1.7rem] leading-tight">{l(r.title)}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-charcoal/75">{l(r.text)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Discretion */}
      <section className="wrap py-24">
        <div className="grid gap-10 border-t border-line pt-10 md:grid-cols-3">
          {[
            [{ en: "Discretion", fr: "Discrétion" }, { en: "Your name never appears publicly. Gifts ship without prices, with a handwritten card.", fr: "Votre nom n’apparaît jamais publiquement. Les cadeaux partent sans prix, avec une carte manuscrite." }],
            [{ en: "Allocation, not a race", fr: "Une attribution, pas une course" }, { en: "One piece per collector on every edition, and a private window for the Cercle before public release.", fr: "Une pièce par collectionneur pour chaque édition, et une fenêtre privée pour le Cercle avant la sortie publique." }],
            [{ en: "Provenance for life", fr: "Une provenance pour la vie" }, { en: "Every work is registered to its owner. Resale and gifts are transferred, never lost.", fr: "Chaque œuvre est enregistrée au nom de son propriétaire. Revente et dons sont transférés, jamais perdus." }],
          ].map(([k, v]) => (
            <div key={k.en}>
              <p className="display text-[1.8rem]">{l(k)}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-charcoal/75">{l(v)}</p>
            </div>
          ))}
        </div>
        <p className="caption mt-12">
          {l({
            en: "These services are product concepts for this prototype, not services offered by the artist or his studio.",
            fr: "Ces services sont des concepts produit pour ce prototype, et non des services proposés par l’artiste ou son atelier.",
          })}{" "}
          <Link href="/collect" className="link">{l({ en: "See available works", fr: "Voir les œuvres disponibles" })}</Link>
        </p>
      </section>
    </div>
  );
}
