"use client";

import Link from "next/link";
import { useDemo } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { demoCollector, priorAcquisition } from "@/lib/data/collector";
import { artworkBySlug } from "@/lib/data/artworks";
import { studioEdition } from "@/lib/data/catalogue";
import { useCollection } from "@/components/account/useCollection";
import { ArtworkImage } from "@/components/art/ArtworkImage";
import { ArtworkCard } from "@/components/art/ArtworkCard";
import { Price } from "@/components/ui/Price";
import { RELEASE_PATH } from "@/lib/demo";
import { useInventory } from "@/lib/hooks/useInventory";
import type { FulfilmentStatus } from "@/lib/types";

const STAGES: FulfilmentStatus[] = ["unfulfilled", "in-production", "packed", "shipped", "delivered"];

export function AccountOverview() {
  const { l, lang } = useT();
  const s = useDemo();
  const items = useCollection();
  const inv = useInventory();
  const saved = s.favourites.map(artworkBySlug).filter((a): a is NonNullable<typeof a> => !!a);
  const hour = new Date().getHours();
  const greet = hour < 12 ? l({ en: "Good morning", fr: "Bonjour" }) : hour < 18 ? l({ en: "Good afternoon", fr: "Bonjour" }) : l({ en: "Good evening", fr: "Bonsoir" });
  const orders = [
    ...s.sessionOrders.map((o) => ({ id: o.id, title: o.items.map((i) => i.title).join(", "), date: o.createdAt.slice(0, 10), total: o.totalEUR, status: s.orderOverrides[o.id]?.fulfilment ?? o.fulfilment })),
    { id: priorAcquisition.id, title: `${priorAcquisition.title} · ${priorAcquisition.editionNumber}/${priorAcquisition.editionSize}`, date: priorAcquisition.acquiredAt, total: priorAcquisition.priceEUR, status: "delivered" as FulfilmentStatus },
  ];
  const stageLabel: Record<FulfilmentStatus, string> = {
    unfulfilled: l({ en: "Confirmed", fr: "Confirmée" }),
    "in-production": l({ en: "In production", fr: "En production" }),
    packed: l({ en: "Packed", fr: "Emballée" }),
    shipped: l({ en: "Shipped", fr: "Expédiée" }),
    delivered: l({ en: "Delivered", fr: "Livrée" }),
  };
  const releaseLine =
    inv.effectiveState === "sold-out"
      ? l({ en: "Sold out · now in the release archive", fr: "Épuisée · désormais aux archives" })
      : inv.state === "announcement" || inv.state === "registration"
        ? l({ en: "Your private access opens 11 March 2027, 17:00 CET", fr: "Votre accès privé ouvre le 11 mars 2027, 17 h" })
        : `${inv.available} / 100 ${l({ en: "available", fr: "disponibles" })}`;

  return (
    <div className="wrap pt-14">
      <header className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-8">
          <p className="eyebrow">
            {l({ en: "Collector since", fr: "Collectionneuse depuis" })} 2025 · {demoCollector.city}
          </p>
          <h1 className="display mt-3 text-[clamp(2.8rem,6vw,5.4rem)]">
            {greet}, <span className="display-italic">{demoCollector.name.split(" ")[0]}</span>.
          </h1>
        </div>
        <dl className="grid grid-cols-3 gap-4 self-end text-[13px] md:col-span-4">
          {[
            [items.length, l({ en: "Works", fr: "Œuvres" })],
            [items.filter((i) => i.certificate).length, l({ en: "Certificates", fr: "Certificats" })],
            [saved.length, l({ en: "Saved", fr: "Enregistrées" })],
          ].map(([n, k]) => (
            <div key={String(k)} className="border-t border-line pt-2">
              <dd className="display text-[2.2rem] leading-none">{n}</dd>
              <dt className="text-muted">{k}</dt>
            </div>
          ))}
        </dl>
      </header>

      <section className="mt-12 grid gap-px bg-line md:grid-cols-2" aria-label={l({ en: "Your relationship with the studio", fr: "Votre relation avec l’atelier" })}>
        <div className="bg-paper p-6">
          <p className="text-[13px] text-muted">Le Cercle Forchino</p>
          <p className="display-italic mt-1 text-[2rem]">{items.length >= 3 ? "Collectionneur" : "Ami"}</p>
          <p className="mt-2 text-[14px] text-charcoal/75">
            {items.length >= 3
              ? l({ en: "Private-sale window, a named advisor and a yearly atelier visit.", fr: "Fenêtre de vente privée, un conseiller dédié et une visite d’atelier par an." })
              : l({ en: `${3 - items.length} more work${3 - items.length > 1 ? "s" : ""} to Collectionneur: private-sale window and a yearly atelier visit.`, fr: `Encore ${3 - items.length} œuvre${3 - items.length > 1 ? "s" : ""} avant Collectionneur : fenêtre de vente privée et visite d’atelier annuelle.` })}
          </p>
          <Link href="/private-client#cercle" className="link mt-4 inline-block text-[13px]">{l({ en: "About the Cercle", fr: "À propos du Cercle" })}</Link>
        </div>
        <div className="bg-paper p-6">
          <p className="text-[13px] text-muted">{l({ en: "Your advisor", fr: "Votre conseillère" })} <span className="text-bronze" title={l({ en: "Demonstration value", fr: "Valeur de démonstration" })}>†</span></p>
          <p className="display mt-1 text-[2rem]">Élise Marchand</p>
          <p className="mt-2 text-[14px] text-charcoal/75">{l({ en: "Replies within four hours · French, English, Italian", fr: "Répond sous quatre heures · français, anglais, italien" })}</p>
          <div className="mt-4 flex flex-wrap gap-5 text-[13px]">
            <Link href="/private-client#viewing" className="link">{l({ en: "Book a private viewing", fr: "Réserver une présentation" })}</Link>
            <span className="text-muted">{l({ en: "Message (demo, not sent)", fr: "Message (démo, non envoyé)" })}</span>
          </div>
        </div>
      </section>

      <section className="mt-16" aria-labelledby="col">
        <div className="flex items-baseline justify-between border-t border-line pt-4">
          <h2 id="col" className="display text-[2rem]">
            {l({ en: "My collection", fr: "Ma collection" })}
          </h2>
          <Link href="/account/collection" className="link text-[13px]">
            {l({ en: "Open the collection", fr: "Ouvrir la collection" })}
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
          {items.slice(0, 4).map((it, i) => (
            <li key={it.id}>
              <Link href={`/account/collection#${it.id}`} className="block">
                <ArtworkImage plate={it.plate} title={it.title} ratio="4/5" seed={i} label={false} />
                <p className="display mt-3 text-[1.3rem] leading-tight">{it.title}</p>
                <p className="caption">{it.editionNumber ? `${it.editionNumber} / ${it.editionSize}` : it.editionLabel}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-20 grid gap-12 md:grid-cols-12">
        <section className="md:col-span-7" aria-labelledby="inv">
          <h2 id="inv" className="display border-t border-line pt-4 text-[2rem]">
            {l({ en: "Invitations", fr: "Invitations" })}
          </h2>
          <ul className="mt-6 space-y-4">
            <li className="border border-charcoal bg-paper p-6">
              <p className="caption">{l({ en: "Upcoming release · private access", fr: "Édition à venir · accès privé" })}</p>
              <p className="display mt-1 text-[1.7rem]">{studioEdition.title}</p>
              <p className="mt-2 text-[14px] text-charcoal/80">{releaseLine}</p>
              <Link href={RELEASE_PATH} className="link mt-4 inline-block text-[13px]">
                {l({ en: "View the release", fr: "Voir l’édition" })}
              </Link>
            </li>
            <li className="border border-line p-6">
              <p className="caption">{l({ en: "Private invitation · concept", fr: "Invitation privée · concept" })}</p>
              <p className="display mt-1 text-[1.5rem]">{l({ en: "A morning in the studio", fr: "Une matinée à l’atelier" })}</p>
              <p className="mt-2 text-[14px] text-muted">
                {l({ en: "Small-group studio visits for collectors, by invitation. Dates to be announced.", fr: "Visites d’atelier en petit groupe pour les collectionneurs, sur invitation. Dates à venir." })}
              </p>
            </li>
            <li className="border border-line p-6">
              <p className="caption">{l({ en: "Exhibition · past", fr: "Exposition · passée" })}</p>
              <p className="display-italic mt-1 text-[1.5rem]">Noi, I Grotteschi</p>
              <p className="mt-2 text-[14px] text-muted">Galerie Joseph, Paris · {l({ en: "6–29 November 2026", fr: "6–29 novembre 2026" })}</p>
              <Link href="/exhibitions" className="link mt-4 inline-block text-[13px]">
                {l({ en: "Revisit the exhibition", fr: "Revoir l’exposition" })}
              </Link>
            </li>
          </ul>
        </section>

        <section className="md:col-span-5" aria-labelledby="ord">
          <h2 id="ord" className="display border-t border-line pt-4 text-[2rem]">
            {l({ en: "Orders and shipping", fr: "Commandes et livraisons" })}
          </h2>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {orders.map((o) => {
              const idx = STAGES.indexOf(o.status);
              return (
                <li key={o.id} className="py-5 text-[14px]">
                  <div className="flex justify-between gap-4">
                    <span className="min-w-0 truncate">{o.title}</span>
                    <Price eur={o.total} showEUR={false} className="shrink-0" />
                  </div>
                  <p className="caption mt-1">
                    {o.id} · {new Date(o.date).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB")}
                  </p>
                  <div className="mt-3 grid grid-cols-5 gap-1" aria-label={stageLabel[o.status]}>
                    {STAGES.map((st, i) => (
                      <span key={st} className={`h-0.5 ${i <= idx ? "bg-charcoal" : "bg-line"}`} />
                    ))}
                  </div>
                  <p className="mt-2 text-[12px] text-muted">{stageLabel[o.status]}</p>
                </li>
              );
            })}
          </ul>

          <h2 className="display mt-14 border-t border-line pt-4 text-[2rem]">{l({ en: "Correspondence", fr: "Correspondance" })}</h2>
          <ul className="mt-4 space-y-3 text-[14px]">
            {(
              [
                ["releases", l({ en: "New editions and private access", fr: "Nouvelles éditions et accès privé" })],
                ["exhibitions", l({ en: "Exhibition invitations", fr: "Invitations aux expositions" })],
                ["studio", l({ en: "Occasional studio letter", fr: "Lettre occasionnelle de l’atelier" })],
              ] as const
            ).map(([k, label]) => (
              <li key={k}>
                <label className="flex cursor-pointer items-center justify-between gap-4">
                  {label}
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-charcoal"
                    checked={s.commsPrefs[k]}
                    onChange={(e) => s.set({ commsPrefs: { ...s.commsPrefs, [k]: e.target.checked } })}
                  />
                </label>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-20" aria-labelledby="sav">
        <h2 id="sav" className="display border-t border-line pt-4 text-[2rem]">
          {l({ en: "Saved works", fr: "Œuvres enregistrées" })}
        </h2>
        {saved.length ? (
          <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
            {saved.map((a, i) => (
              <ArtworkCard key={a.slug} a={a} size="sm" index={i} />
            ))}
          </div>
        ) : (
          <p className="mt-6 text-[15px] text-muted">
            {l({ en: "Works you save in the archive will appear here.", fr: "Les œuvres que vous enregistrez apparaîtront ici." })}{" "}
            <Link href="/works" className="link text-charcoal">
              {l({ en: "Browse the archive", fr: "Parcourir les archives" })}
            </Link>
          </p>
        )}
      </section>
    </div>
  );
}
