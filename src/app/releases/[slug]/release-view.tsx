"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
const GolferExperience = dynamic(() => import("@/components/luxe/GolferExperience").then((m) => m.GolferExperience), { ssr: false, loading: () => <div className="wrap mt-24 aspect-[16/9] animate-pulse bg-line/40" /> });
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { artworkBySlug, artworks } from "@/lib/data/artworks";
import { studioEdition, studioEditionProduct } from "@/lib/data/catalogue";
import { useT } from "@/lib/i18n";
import { useDemo } from "@/lib/store";
import { track } from "@/lib/analytics";
import { commerce } from "@/lib/commerce/mock-adapter";
import { mmss, useInventory } from "@/lib/hooks/useInventory";
import { ArtworkImage } from "@/components/art/ArtworkImage";
import { ArtworkCard } from "@/components/art/ArtworkCard";
import { Price } from "@/components/ui/Price";
import { DemoBadge } from "@/components/ui/SourceMark";
import { Reveal } from "@/components/ui/Reveal";
import type { L10n, ReleaseState } from "@/lib/types";

const ease = [0.22, 1, 0.36, 1] as const;

const STATE_LABEL: Record<ReleaseState, L10n> = {
  announcement: { en: "Announced", fr: "Annoncée" },
  registration: { en: "Registration open", fr: "Inscriptions ouvertes" },
  private: { en: "Private collector access", fr: "Accès collectionneurs privé" },
  public: { en: "Public sale open", fr: "Vente publique ouverte" },
  "last-three": { en: "Final pieces", fr: "Dernières pièces" },
  "sold-out": { en: "Sold out", fr: "Épuisée" },
  "payment-failure": { en: "Public sale open", fr: "Vente publique ouverte" },
  success: { en: "Public sale open", fr: "Vente publique ouverte" },
};

function fmtDate(iso: string, lang: "en" | "fr", time = false) {
  return new Date(iso).toLocaleString(lang === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...(time ? { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris", timeZoneName: "short" } : {}),
  });
}

export function ReleaseView() {
  const { l, lang } = useT();
  const inv = useInventory();
  const golfer = artworkBySlug("the-golfer")!;
  const acquireRef = useRef<HTMLElement>(null);
  const acquireInView = useInView(acquireRef, { margin: "0px 0px -20% 0px" });
  const reduce = useReducedMotion();
  const [examine, setExamine] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    track("view_release", { release_id: studioEdition.slug, state: useDemo.getState().releaseState });
    track("view_item", { item_id: studioEditionProduct.id, item_name: studioEdition.title, price: studioEdition.priceEUR, currency: "EUR" });
  }, []);

  const st = inv.effectiveState;
  const soldOut = st === "sold-out";
  const related = artworks.filter((a) => a.tags.includes("golf") && a.slug !== "the-golfer");

  return (
    <div>
      {/* 1. Reveal */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#E4DDCF]" aria-label="The Golfer, Studio Edition No. 01">
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.06, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease }}
        >
          <ArtworkImage plate={{ ...golfer.plate, bg: "#E4DDCF" }} title={studioEdition.title} officialImage={golfer.officialImage} crop="wide" ratio="auto" className="h-full w-full" label={false} priority />
        </motion.div>
        <div className="relative z-10 mt-auto bg-gradient-to-t from-[#E4DDCF] via-[#E4DDCF]/80 to-transparent">
          <div className="wrap flex flex-col gap-8 pb-10 pt-32 md:flex-row md:items-end md:justify-between md:pb-14">
            <div>
              <motion.p className="text-[13px] text-charcoal/70" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }}>
                Studio Edition No. 01 · {l({ en: "Comœdia Mundi", fr: "Comœdia Mundi" })}
              </motion.p>
              <h1 className="display mt-2 overflow-hidden text-[clamp(4rem,14vw,13rem)] leading-[0.85]">
                <motion.span className="block" initial={reduce ? false : { y: "100%" }} animate={{ y: 0 }} transition={{ delay: 0.5, duration: 1.4, ease }}>
                  The Golfer
                </motion.span>
              </h1>
            </div>
            <motion.div className="flex flex-col items-start gap-4 md:items-end" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1 }}>
              <p className="flex items-center gap-2 text-[14px]">
                <span className={`h-1.5 w-1.5 rounded-full ${soldOut ? "bg-stone" : st === "announcement" || st === "registration" ? "bg-bronze" : "bg-ok pulse-dot"}`} aria-hidden />
                {l(STATE_LABEL[st])}
                {!soldOut && st !== "announcement" && st !== "registration" && (
                  <span className="text-charcoal/60">
                    · {inv.available} {l({ en: "of 100 available", fr: "sur 100 disponibles" })}
                  </span>
                )}
              </p>
              <div className="flex gap-3">
                <button className="btn btn-ghost bg-ivory/40 backdrop-blur" onClick={() => setExamine(true)}>
                  {l({ en: "Examine the piece", fr: "Examiner la pièce" })}
                </button>
                <a href="#acquire" className="btn btn-primary">
                  {soldOut ? l({ en: "Join the waiting list", fr: "Liste d’attente" }) : l({ en: "Acquire", fr: "Acquérir" })}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="absolute left-0 right-0 top-20 z-10 md:top-24">
          <div className="wrap flex justify-end">
            <DemoBadge>{l({ en: "Fictional release · demonstration", fr: "Édition fictive · démonstration" })}</DemoBadge>
          </div>
        </div>
      </section>

      {/* 2. Story */}
      <section className="wrap grid gap-10 py-28 md:grid-cols-12 md:py-40" aria-labelledby="story">
        <div className="md:col-span-4">
          <p className="eyebrow">{l({ en: "The story", fr: "L’histoire" })}</p>
          <h2 id="story" className="display mt-4 text-[clamp(2.4rem,4.5vw,4rem)]">
            {l({ en: "A swing, held for ever.", fr: "Un swing, suspendu pour toujours." })}
          </h2>
        </div>
        <div className="md:col-span-6 md:col-start-6">
          <p className="lede">
            {l({
              en: "Golf runs through the archive like a private joke shared with the viewer: The Golfer (Fore), Lady Golf, Golfer in the Rough, The Putter, The Golf Cart.",
              fr: "Le golf traverse les archives comme une plaisanterie partagée avec le spectateur : The Golfer (Fore), Lady Golf, Golfer in the Rough, The Putter, The Golf Cart.",
            })}
          </p>
          <div className="prose-gallery mt-8">
            <p>
              {l({
                en: "Studio Edition No. 01 imagines a first, smaller interpretation of The Golfer (2026): a piece sized for a bookshelf or a desk, cast and hand-finished in Paris, so that a new generation of collectors can live with one of the series’ most recognisable characters.",
                fr: "La Studio Edition No. 01 imagine une première interprétation, plus petite, de The Golfer (2026) : une pièce à la mesure d’une bibliothèque ou d’un bureau, tirée et finie à la main à Paris, pour qu’une nouvelle génération de collectionneurs puisse vivre avec l’un des personnages les plus reconnaissables de la série.",
              })}
            </p>
            <p>
              {l({
                en: "The edition is limited to one hundred numbered pieces and one per collector. When it is gone, it is gone; this page stays, as part of the artist’s permanent history.",
                fr: "L’édition est limitée à cent pièces numérotées, une par collectionneur. Une fois épuisée, elle ne sera pas rééditée ; cette page demeure, dans l’histoire permanente de l’artiste.",
              })}
            </p>
          </div>
          <p className="caption mt-6 border-t border-line pt-3">
            {l({ en: "Original concept copy for this prototype. Not a statement by the artist; the edition does not exist.", fr: "Texte conceptuel original pour ce prototype. Pas une déclaration de l’artiste ; l’édition n’existe pas." })}
          </p>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-2 px-2 md:grid-cols-3">
        {(["head", "middle", "base"] as const).map((c, i) => (
          <Reveal key={c} delay={i * 0.08} className={i === 2 ? "col-span-2 md:col-span-1" : ""}>
            <ArtworkImage plate={golfer.plate} title={`${studioEdition.title} detail`} officialImage={golfer.officialImage} crop={c} ratio={i === 2 ? "16/10" : "4/5"} className="md:!aspect-[4/5]" seed={i} />
          </Reveal>
        ))}
      </section>

      {/* 3. Details */}
      <section className="wrap py-28 md:py-40" aria-labelledby="details">
        <div className="grid gap-10 md:grid-cols-12">
          <h2 id="details" className="display text-[clamp(2.4rem,4.5vw,4rem)] md:col-span-4">
            {l({ en: "The details", fr: "Les détails" })}
          </h2>
          <dl className="grid gap-x-10 md:col-span-8 md:grid-cols-2">
            {[
              [l({ en: "Dimensions", fr: "Dimensions" }), "24 × 14 × 12 cm"],
              [l({ en: "Material", fr: "Matériau" }), l({ en: "Cast resin, hand-finished and painted", fr: "Résine coulée, finie et peinte à la main" })],
              [l({ en: "Edition size", fr: "Tirage" }), l({ en: "100 pieces, never reissued", fr: "100 pièces, jamais rééditées" })],
              [l({ en: "Numbering", fr: "Numérotation" }), l({ en: "Individually numbered 1/100 to 100/100, in order of acquisition", fr: "Numérotées de 1/100 à 100/100, dans l’ordre d’acquisition" })],
              [l({ en: "Packaging", fr: "Emballage" }), l({ en: "Archival box, numbered, with care notes", fr: "Coffret d’archive numéroté, avec notice d’entretien" })],
              [l({ en: "Authenticity", fr: "Authenticité" }), l({ en: "Numbered certificate, registered to the collector account", fr: "Certificat numéroté, enregistré dans l’espace collectionneur" })],
              [l({ en: "Production", fr: "Production" }), l({ en: "Made to order in Paris after the release closes", fr: "Fabriquée à la commande à Paris après la clôture" })],
              [l({ en: "Shipping", fr: "Livraison" }), l({ en: "Worldwide, fully insured, tracked", fr: "Monde entier, entièrement assurée, suivie" })],
              [l({ en: "Delivery", fr: "Délai" }), l({ en: "6 to 8 weeks", fr: "6 à 8 semaines" })],
              [l({ en: "Limit", fr: "Limite" }), l({ en: "One piece per collector", fr: "Une pièce par collectionneur" })],
            ].map(([k, v]) => (
              <div key={k} className="border-t border-line py-4">
                <dt className="caption">{k}</dt>
                <dd className="mt-1 text-[15px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="caption mt-8 md:text-right">{l({ en: "All commercial parameters are fictional demonstration values.", fr: "Tous les paramètres commerciaux sont des valeurs fictives de démonstration." })}</p>
      </section>

      <div className="wrap py-24 md:py-32">
        <GolferExperience first="edition" />
      </div>

      {/* 4. Acquire */}
      <section ref={acquireRef} id="acquire" className="scroll-mt-20 bg-charcoal py-24 text-ivory md:py-32" aria-labelledby="acq-title">
        <div className="wrap grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[13px] text-ivory/60">{l(STATE_LABEL[st])}</p>
            <h2 id="acq-title" className="display mt-3 text-[clamp(2.6rem,5vw,4.6rem)]">
              {soldOut ? l({ en: "This edition has found its collectors.", fr: "Cette édition a trouvé ses collectionneurs." }) : l({ en: "Acquire", fr: "Acquérir" })}
            </h2>
            <p className="display mt-8 text-[3rem] leading-none">
              <Price eur={studioEdition.priceEUR} />
            </p>
            <p className="mt-3 text-[13px] text-ivory/60">
              {l({ en: "Taxes and duties estimated at checkout · insured shipping from €35", fr: "Taxes et droits estimés au paiement · livraison assurée dès 35 €" })}
            </p>
            <InventoryGrid sold={inv.sold} reserved={inv.reserved} total={inv.total} />
            <p className="mt-3 text-[13px] text-ivory/70 tabular-nums" aria-live="polite">
              {inv.sold} {l({ en: "acquired", fr: "acquises" })} · {inv.reserved} {l({ en: "in checkout", fr: "en cours" })} · {inv.available} {l({ en: "available", fr: "disponibles" })}
            </p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <AcquirePanel />
            <div className="mt-10 grid gap-6 border-t border-ivory/15 pt-8 text-[14px] sm:grid-cols-2">
              <div>
                <p className="text-ivory/60">{l({ en: "Every piece arrives with", fr: "Chaque pièce arrive avec" })}</p>
                <ul className="mt-3 space-y-1.5 text-ivory/85">
                  {[
                    l({ en: "Its number, under the base", fr: "Son numéro, sous le socle" }),
                    l({ en: "A fitted archival crate and cotton gloves", fr: "Une caisse d’archive sur mesure et des gants en coton" }),
                    l({ en: "A letter from the atelier", fr: "Une lettre de l’atelier" }),
                  ].map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-ivory/60">{l({ en: "Prefer to see it first?", fr: "Envie de la voir d’abord ?" })}</p>
                <Link href="/private-client#viewing" className="link mt-3 inline-block text-ivory">
                  {l({ en: "Book a private viewing", fr: "Réserver une présentation privée" })}
                </Link>
                <p className="mt-2 text-[13px] text-ivory/55">{l({ en: "Paris, at home or by video.", fr: "À Paris, chez vous ou en visio." })}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. After the release / timeline */}
      <section className="wrap py-28 md:py-36" aria-labelledby="history">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 id="history" className="display text-[clamp(2.2rem,4vw,3.4rem)]">
              {l({ en: "The life of an edition", fr: "La vie d’une édition" })}
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-muted">
              {l({
                en: "Every release keeps its page after it closes, so the archive tells the complete story of the artist’s editions.",
                fr: "Chaque édition conserve sa page après sa clôture, pour que les archives racontent l’histoire complète des éditions de l’artiste.",
              })}
            </p>
          </div>
          <ol className="md:col-span-8">
            {(
              [
                ["announcement", { en: "Announcement", fr: "Annonce" }, studioEdition.announceAt],
                ["registration", { en: "Registration", fr: "Inscriptions" }, "2027-02-19T10:00:00+01:00"],
                ["private", { en: "Private collector access", fr: "Accès privé" }, studioEdition.privateAt],
                ["public", { en: "Public opening", fr: "Ouverture publique" }, studioEdition.publicAt],
                ["sold-out", { en: "Sold out · enters the archive", fr: "Épuisée · entre aux archives" }, null],
              ] as [ReleaseState, L10n, string | null][]
            ).map(([id, label, date], i, arr) => {
              const order: ReleaseState[] = ["announcement", "registration", "private", "public", "sold-out"];
              const norm: ReleaseState = st === "last-three" || st === "payment-failure" || st === "success" ? "public" : st;
              const cur = order.indexOf(norm);
              const done = i < cur || (i === cur && id === "sold-out");
              const active = i === cur;
              return (
                <li key={id} className="grid grid-cols-12 items-baseline gap-4 border-t border-line py-5 last:border-b">
                  <span className={`col-span-1 h-2 w-2 rounded-full ${active ? "bg-charcoal" : done ? "bg-stone" : "border border-stone"}`} aria-hidden />
                  <span className={`display col-span-7 text-[1.5rem] ${active ? "" : "text-charcoal/60"}`}>
                    {l(label)} {active && <span className="sr-only">(current)</span>}
                  </span>
                  <span className="col-span-4 text-right text-[13px] text-muted">{date ? fmtDate(date, lang, i === 2 || i === 3) : soldOut ? l({ en: "Closed", fr: "Close" }) : "-"}</span>
                  {i === arr.length - 1 && null}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="wrap pb-10" aria-labelledby="rw">
        <div className="flex items-baseline justify-between border-t border-line pt-4">
          <h2 id="rw" className="display text-[2.2rem]">
            {l({ en: "Discover related works", fr: "Découvrir des œuvres associées" })}
          </h2>
          <Link href="/works?q=golf" className="link text-[13px]">
            {l({ en: "Golf in the archive", fr: "Le golf aux archives" })}
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {[golfer, ...related].slice(0, 4).map((a, i) => (
            <ArtworkCard key={a.slug} a={a} index={i} />
          ))}
        </div>
      </section>

      {/* Mobile sticky purchase */}
      {!acquireInView && pastHero && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ivory/95 backdrop-blur md:hidden">
          <div className="flex items-center justify-between gap-4 px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <div className="min-w-0 text-[13px]">
              <p className="truncate">Studio Edition No. 01</p>
              <p className="text-muted">
                <Price eur={studioEdition.priceEUR} showEUR={false} /> · {soldOut ? l({ en: "Sold out", fr: "Épuisée" }) : `${inv.available} ${l({ en: "left", fr: "restantes" })}`}
              </p>
            </div>
            <a href="#acquire" className="btn btn-primary min-h-11 px-5">
              {soldOut ? l({ en: "Waiting list", fr: "Liste d’attente" }) : l({ en: "Acquire", fr: "Acquérir" })}
            </a>
          </div>
        </div>
      )}

      {examine && (
        <div role="dialog" aria-modal="true" aria-label="Examine" className="fixed inset-0 z-[90] bg-[#E4DDCF]">
          <Examine onClose={() => setExamine(false)} />
        </div>
      )}
    </div>
  );
}

function InventoryGrid({ sold, reserved, total }: { sold: number; reserved: number; total: number }) {
  return (
    <div className="mt-10 grid grid-cols-20 gap-[3px]" style={{ gridTemplateColumns: "repeat(20, minmax(0, 1fr))" }} role="img" aria-label={`${sold} sold, ${reserved} reserved, ${total - sold - reserved} available out of ${total}`}>
      {Array.from({ length: total }, (_, i) => {
        const cls = i < sold ? "bg-ivory/80" : i < sold + reserved ? "bg-[#C9A86A]" : "border border-ivory/25";
        return <span key={i} className={`aspect-square transition-colors duration-700 ${cls}`} />;
      })}
    </div>
  );
}

function AcquirePanel() {
  const { l } = useT();
  const router = useRouter();
  const inv = useInventory();
  const s = useDemo();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const st = inv.effectiveState;
  const alreadyOwned = s.sessionOrders.some((o) => o.releaseSlug === studioEdition.slug && o.payment === "paid");

  const acquire = async () => {
    setBusy(true);
    setMsg(null);
    const res = await commerce.reserve(studioEdition.slug, "col-session");
    setBusy(false);
    if (!res.ok) {
      setMsg(
        res.reason === "sold-out"
          ? l({ en: "Every remaining piece is now reserved or acquired. Join the waiting list: reservations that expire return to collectors in order.", fr: "Toutes les pièces restantes sont réservées ou acquises. Rejoignez la liste d’attente : les réservations expirées reviennent aux collectionneurs dans l’ordre." })
          : res.reason === "no-access"
            ? l({ en: "Private access is reserved for registered collectors. Please sign in.", fr: "L’accès privé est réservé aux collectionneurs inscrits. Merci de vous connecter." })
            : res.reason === "limit-reached"
              ? l({ en: "This edition is limited to one piece per collector.", fr: "Cette édition est limitée à une pièce par collectionneur." })
              : l({ en: "The sale is not open yet.", fr: "La vente n’est pas encore ouverte." }),
      );
      return;
    }
    s.set({ cart: [...s.cart.filter((c) => c.productId !== studioEditionProduct.id), { productId: studioEditionProduct.id, qty: 1 }] });
    track("add_to_cart", { item_id: studioEditionProduct.id, item_name: studioEdition.title, price: studioEdition.priceEUR, currency: "EUR", quantity: 1 });
    router.push("/checkout");
  };

  const lede = "text-[15px] leading-relaxed text-ivory/75";

  if (alreadyOwned && st !== "sold-out")
    return (
      <div className="border border-ivory/20 p-8">
        <p className="display text-[2rem]">{l({ en: "This piece is in your collection.", fr: "Cette pièce est dans votre collection." })}</p>
        <p className={`${lede} mt-3`}>{l({ en: "One piece per collector. Thank you for being part of the first edition.", fr: "Une pièce par collectionneur. Merci de faire partie de la première édition." })}</p>
        <Link href="/account/collection" className="btn btn-light mt-8">
          {l({ en: "View my collection", fr: "Voir ma collection" })}
        </Link>
      </div>
    );

  if (st === "announcement")
    return (
      <div className="space-y-6">
        <p className={lede}>
          {l({ en: "Registration opens on 19 February 2027. Registered collectors will receive private access 24 hours before the public opening.", fr: "Les inscriptions ouvrent le 19 février 2027. Les collectionneurs inscrits bénéficieront d’un accès privé 24 heures avant l’ouverture publique." })}
        </p>
        <RegisterForm email={email} setEmail={setEmail} label={l({ en: "Notify me when registration opens", fr: "Me prévenir à l’ouverture des inscriptions" })} />
      </div>
    );

  if (st === "registration")
    return (
      <div className="space-y-6">
        <p className={lede}>
          {l({ en: "Register your interest to receive private collector access on 11 March, 24 hours before the public opening. Registration does not commit you to acquire.", fr: "Inscrivez-vous pour bénéficier de l’accès privé le 11 mars, 24 heures avant l’ouverture publique. L’inscription ne vous engage pas." })}
        </p>
        <RegisterForm email={email} setEmail={setEmail} label={l({ en: "Register my interest", fr: "M’inscrire" })} />
      </div>
    );

  if (st === "sold-out")
    return (
      <div className="space-y-6">
        <p className={lede}>
          {l({ en: "All one hundred pieces have been acquired. The waiting list is offered any piece released by a cancelled order, in order of registration, and is the first to hear of future studio editions.", fr: "Les cent pièces ont été acquises. La liste d’attente se voit proposer toute pièce libérée par une annulation, dans l’ordre d’inscription, et apprend en premier les futures éditions." })}
        </p>
        {s.waitlisted ? (
          <p className="display text-[1.8rem]" role="status">
            {l({ en: "You are on the waiting list.", fr: "Vous êtes sur la liste d’attente." })}
          </p>
        ) : (
          <button
            className="btn btn-light w-full sm:w-auto"
            onClick={() => {
              s.set({ waitlisted: true });
              track("join_waitlist", { release_id: studioEdition.slug });
            }}
          >
            {l({ en: "Join the waiting list", fr: "Rejoindre la liste d’attente" })}
          </button>
        )}
        <Link href="/works?q=golf" className="link block w-fit text-[14px]">
          {l({ en: "Discover related works", fr: "Découvrir des œuvres associées" })}
        </Link>
      </div>
    );

  const needsSignIn = st === "private" && !s.signedIn;

  return (
    <div className="space-y-6">
      <ul className="divide-y divide-ivory/15 border-y border-ivory/15 text-[14px]">
        <li className="flex justify-between py-3">
          <span className="text-ivory/60">{l({ en: "Availability", fr: "Disponibilité" })}</span>
          <span>
            {inv.available} {l({ en: "of 100", fr: "sur 100" })}
          </span>
        </li>
        <li className="flex justify-between py-3">
          <span className="text-ivory/60">{l({ en: "Limit", fr: "Limite" })}</span>
          <span>{l({ en: "One per collector", fr: "Une par collectionneur" })}</span>
        </li>
        <li className="flex justify-between py-3">
          <span className="text-ivory/60">{l({ en: "Delivery", fr: "Livraison" })}</span>
          <span>{l({ en: "6–8 weeks, insured", fr: "6–8 semaines, assurée" })}</span>
        </li>
        <li className="flex justify-between py-3">
          <span className="text-ivory/60">{l({ en: "Reservation", fr: "Réservation" })}</span>
          <span>{l({ en: "Held for 10 minutes in checkout", fr: "Gardée 10 minutes au paiement" })}</span>
        </li>
      </ul>
      {st === "last-three" && inv.available > 0 && <p className="text-[14px] text-[#E3C17A]">{l({ en: `${inv.available} pieces remain.`, fr: `Il reste ${inv.available} pièces.` })}</p>}
      {st === "payment-failure" && <p className="text-[13px] text-ivory/60">{l({ en: "Demo scenario: the next payment will be declined, so you can see the recovery flow.", fr: "Scénario démo : le prochain paiement sera refusé, pour montrer le parcours de reprise." })}</p>}
      {inv.mine ? (
        <button className="btn btn-light w-full" onClick={() => router.push("/checkout")}>
          {l({ en: "Continue to checkout", fr: "Continuer vers le paiement" })} · {mmss(inv.mine.expiresAt - inv.now)}
        </button>
      ) : needsSignIn ? (
        <div className="space-y-3">
          <button className="btn btn-light w-full" onClick={() => s.set({ signedIn: true })}>
            {l({ en: "Sign in as a registered collector", fr: "Se connecter en tant que collectionneur inscrit" })}
          </button>
          <p className="text-[13px] text-ivory/60">{l({ en: "Demo: signs you in as the fictional collector Camille Vautrin.", fr: "Démo : vous connecte en tant que la collectionneuse fictive Camille Vautrin." })}</p>
        </div>
      ) : (
        <button className="btn btn-light w-full" onClick={acquire} disabled={busy || inv.available === 0}>
          {busy ? l({ en: "Reserving your piece…", fr: "Réservation de votre pièce…" }) : `${l({ en: "Acquire", fr: "Acquérir" })} · `}
          {!busy && <Price eur={studioEdition.priceEUR} showEUR={false} />}
        </button>
      )}
      {msg && (
        <p role="alert" className="text-[14px] text-[#E3C17A]">
          {msg}
        </p>
      )}
      <p className="text-[12px] leading-relaxed text-ivory/50">
        {l({ en: "Simulated checkout. No payment details are requested and no transaction can occur.", fr: "Paiement simulé. Aucune donnée de paiement n’est demandée et aucune transaction n’est possible." })}
      </p>
    </div>
  );
}

function RegisterForm({ email, setEmail, label }: { email: string; setEmail: (v: string) => void; label: string }) {
  const { l } = useT();
  const s = useDemo();
  const [err, setErr] = useState(false);
  if (s.registeredInterest)
    return (
      <p className="display text-[1.8rem]" role="status">
        {l({ en: "You are registered. We will write before private access opens.", fr: "Vous êtes inscrit. Nous vous écrirons avant l’ouverture de l’accès privé." })}
      </p>
    );
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return setErr(true);
        s.set({ registeredInterest: true });
        track("register_interest", { release_id: studioEdition.slug });
      }}
      className="flex flex-col gap-4 sm:flex-row sm:items-end"
    >
      <label className="flex-1">
        <span className="text-[12px] text-ivory/60">Email</span>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="field border-ivory/30 text-ivory focus:border-ivory" aria-invalid={err} placeholder="name@example.com" />
        {err && <span className="mt-1 block text-[12px] text-[#E3C17A]">{l({ en: "Please enter a valid email address.", fr: "Merci d’indiquer une adresse e-mail valide." })}</span>}
      </label>
      <button className="btn btn-light">{label}</button>
    </form>
  );
}

function Examine({ onClose }: { onClose: () => void }) {
  const golfer = artworkBySlug("the-golfer")!;
  const { l } = useT();
  const [angle, setAngle] = useState(0);
  const crops = ["full", "head", "middle", "base"] as const;
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setAngle((a) => (a + 1) % 4);
      if (e.key === "ArrowLeft") setAngle((a) => (a + 3) % 4);
    };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
    <div className="flex h-full flex-col">
      <div className="relative flex-1">
        <ArtworkImage plate={{ ...golfer.plate, bg: "#E4DDCF" }} title={studioEdition.title} officialImage={golfer.officialImage} crop={crops[angle]} ratio="auto" className="absolute inset-0 h-full w-full" />
      </div>
      <div className="flex items-center justify-between border-t border-charcoal/10 px-5 py-4 text-[13px]">
        <div className="flex gap-4" role="group" aria-label="Views">
          {[l({ en: "Whole", fr: "Ensemble" }), l({ en: "Face", fr: "Visage" }), l({ en: "Hands", fr: "Mains" }), l({ en: "Base", fr: "Socle" })].map((v, i) => (
            <button key={v} onClick={() => setAngle(i)} aria-pressed={angle === i} className={angle === i ? "underline underline-offset-4" : "text-muted"}>
              {v}
            </button>
          ))}
        </div>
        <button onClick={onClose} className="btn btn-primary min-h-10" autoFocus>
          {l({ en: "Close", fr: "Fermer" })}
        </button>
      </div>
    </div>
  );
}
