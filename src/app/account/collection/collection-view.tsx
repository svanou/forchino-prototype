"use client";

import Link from "next/link";
import { useState } from "react";
import { useT } from "@/lib/i18n";
import { useCollection, type CollectionItem } from "@/components/account/useCollection";
import { ArtworkImage } from "@/components/art/ArtworkImage";
import { ArtworkCard } from "@/components/art/ArtworkCard";
import { Sheet } from "@/components/ui/Dialog";
import { artworkBySlug, artworks } from "@/lib/data/artworks";
import { Price } from "@/components/ui/Price";

export function CollectionView() {
  const { l } = useT();
  const items = useCollection();
  const [open, setOpen] = useState<CollectionItem | null>(null);
  return (
    <div className="wrap pt-14">
      <h1 className="display text-[clamp(2.8rem,6vw,5.4rem)]">{l({ en: "My collection", fr: "Ma collection" })}</h1>
      <p className="mt-4 max-w-xl text-[15px] text-muted">{l({ en: "Each piece, its story, its certificate and its care, kept together.", fr: "Chaque pièce, son histoire, son certificat et son entretien, réunis." })}</p>
      <ul className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <li key={it.id} id={it.id} className="scroll-mt-28">
            <button className="group block w-full text-left" onClick={() => setOpen(it)}>
              <div className="bg-paper p-6 transition-colors group-hover:bg-[#efebe3]">
                <ArtworkImage plate={it.plate} title={it.title} ratio="4/5" seed={i} />
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <p className="display text-[1.7rem] leading-tight">{it.title}</p>
                  <p className="caption">{it.editionLabel}</p>
                </div>
                {it.editionNumber && (
                  <p className="display shrink-0 text-[1.6rem] tabular-nums">
                    {it.editionNumber}
                    <span className="text-[0.6em] text-muted">/{it.editionSize}</span>
                  </p>
                )}
              </div>
              <span className="link mt-3 inline-block text-[13px]">{l({ en: "Open", fr: "Ouvrir" })}</span>
            </button>
          </li>
        ))}
      </ul>
      {open && <PieceSheet it={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

function PieceSheet({ it, onClose }: { it: CollectionItem; onClose: () => void }) {
  const { l, lang } = useT();
  const a = it.artworkSlug ? artworkBySlug(it.artworkSlug) : undefined;
  const related = a ? artworks.filter((x) => x.series === a.series && x.slug !== a.slug).slice(0, 2) : [];
  const [transfer, setTransfer] = useState(0);
  const steps = [
    l({ en: "You start a transfer from your account and name the new owner.", fr: "Vous initiez un transfert depuis votre compte et désignez le nouveau propriétaire." }),
    l({ en: "The recipient accepts and creates or links a collector account.", fr: "Le destinataire accepte et crée ou relie un compte collectionneur." }),
    l({ en: "The studio verifies the request and the piece’s identity.", fr: "L’atelier vérifie la demande et l’identité de la pièce." }),
    l({ en: "The certificate is re-issued to the new holder; history is preserved in the studio registry.", fr: "Le certificat est réémis au nouveau détenteur ; l’historique est conservé dans le registre de l’atelier." }),
  ];
  return (
    <Sheet open onClose={onClose} title={it.title} wide>
      <ArtworkImage plate={it.plate} title={it.title} ratio="16/10" crop="wide" />
      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 text-[14px]">
        {[
          [l({ en: "Edition", fr: "Édition" }), it.editionLabel],
          [l({ en: "Number", fr: "Numéro" }), it.editionNumber ? `${it.editionNumber} / ${it.editionSize}` : "—"],
          [l({ en: "Acquired", fr: "Acquise le" }), new Date(it.acquiredAt).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" })],
          [l({ en: "Materials", fr: "Matériaux" }), it.material],
          [l({ en: "Acquisition price", fr: "Prix d’acquisition" }), <Price key="p" eur={it.priceEUR} showEUR={false} />],
          [l({ en: "Status", fr: "Statut" }), it.status],
        ].map(([k, v]) => (
          <div key={String(k)} className="border-t border-line pt-2">
            <dt className="caption">{k}</dt>
            <dd className="mt-0.5">{v}</dd>
          </div>
        ))}
      </dl>
      {a && (
        <section className="mt-10">
          <h3 className="display text-[1.6rem]">{l({ en: "The story", fr: "L’histoire" })}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-charcoal/80">{l(a.context)}</p>
        </section>
      )}
      <section className="mt-10">
        <h3 className="display text-[1.6rem]">{l({ en: "Care", fr: "Entretien" })}</h3>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14px] text-charcoal/80">
          <li>{l({ en: "Keep away from direct sunlight and heat sources to protect the painted surface.", fr: "Tenir à l’écart du soleil direct et des sources de chaleur pour protéger la surface peinte." })}</li>
          <li>{l({ en: "Dust with a soft, dry brush. No water or cleaning products.", fr: "Dépoussiérer au pinceau doux et sec. Ni eau ni produit d’entretien." })}</li>
          <li>{l({ en: "Handle by the base, with clean, dry hands.", fr: "Manipuler par le socle, avec des mains propres et sèches." })}</li>
          <li>{l({ en: "Keep the archival box for transport and storage.", fr: "Conserver le coffret d’archive pour le transport et le stockage." })}</li>
        </ul>
        <p className="caption mt-2">{l({ en: "General guidance for painted resin, for demonstration.", fr: "Recommandations générales pour la résine peinte, à titre de démonstration." })}</p>
      </section>
      <div className="mt-10 flex flex-wrap gap-4">
        {it.certificate && (
          <Link href={`/account/certificates#${it.certificate.id}`} className="btn btn-primary">
            {l({ en: "View certificate", fr: "Voir le certificat" })}
          </Link>
        )}
        {a && (
          <Link href={`/works/${a.slug}`} className="btn btn-ghost">
            {l({ en: "The work in the archive", fr: "L’œuvre aux archives" })}
          </Link>
        )}
      </div>
      <section className="mt-12 border border-dashed border-stone p-5">
        <h3 className="text-[14px] font-medium">{l({ en: "Transfer ownership · future concept", fr: "Transférer la propriété · concept futur" })}</h3>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">
          {l({
            en: "A registry-based transfer, kept by the studio. No blockchain is required: the studio remains the trusted source of provenance.",
            fr: "Un transfert fondé sur un registre tenu par l’atelier. Pas de blockchain : l’atelier reste la source de confiance de la provenance.",
          })}
        </p>
        <ol className="mt-4 space-y-2 text-[13px]">
          {steps.map((s, i) => (
            <li key={i} className={`flex gap-3 ${i <= transfer - 1 ? "text-charcoal" : "text-stone"}`}>
              <span className="font-mono">{i + 1}</span> {s}
            </li>
          ))}
        </ol>
        <button className="link mt-4 text-[13px]" onClick={() => setTransfer((t) => (t >= steps.length ? 0 : t + 1))}>
          {transfer >= steps.length ? l({ en: "Reset walkthrough", fr: "Recommencer" }) : l({ en: "Walk through the next step", fr: "Étape suivante" })}
        </button>
      </section>
      {related.length > 0 && (
        <section className="mt-12">
          <h3 className="display text-[1.6rem]">{l({ en: "Related works", fr: "Œuvres associées" })}</h3>
          <div className="mt-6 grid grid-cols-2 gap-6">
            {related.map((r, i) => (
              <ArtworkCard key={r.slug} a={r} size="sm" index={i} />
            ))}
          </div>
        </section>
      )}
    </Sheet>
  );
}
