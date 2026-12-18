"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useDemo, useHydrated } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { artworkBySlug } from "@/lib/data/artworks";
import { productById, studioEdition } from "@/lib/data/catalogue";
import { ArtworkImage } from "@/components/art/ArtworkImage";
import { Price } from "@/components/ui/Price";
import { RELEASE_PATH } from "@/lib/demo";

const ease = [0.22, 1, 0.36, 1] as const;

export function ConfirmationView() {
  const { l, lang } = useT();
  const reduce = useReducedMotion();
  const order = useDemo((s) => s.sessionOrders.find((o) => o.id === s.lastOrderId));
  const hydrated = useHydrated();
  if (!hydrated) return <div className="min-h-screen bg-charcoal" aria-busy="true" />;
  if (!order)
    return (
      <div className="wrap min-h-[70vh] pt-36">
        <h1 className="display text-[clamp(2.6rem,6vw,5rem)]">{l({ en: "No recent acquisition.", fr: "Aucune acquisition récente." })}</h1>
        <p className="mt-6 text-[15px] text-muted">{l({ en: "Complete the simulated checkout to see this page.", fr: "Terminez le paiement simulé pour voir cette page." })}</p>
        <Link href={RELEASE_PATH} className="btn btn-primary mt-10">
          {l({ en: "View the Studio Edition", fr: "Voir la Studio Edition" })}
        </Link>
      </div>
    );
  const isEdition = !!order.editionNumber;
  const golfer = artworkBySlug("the-golfer")!;
  const first = productById(order.items[0].productId);
  const created = new Date(order.createdAt);
  const add = (d: number) => new Date(created.getTime() + d * 86400000).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long" });
  const timeline = [
    [l({ en: "Acquisition confirmed", fr: "Acquisition confirmée" }), add(0)],
    [l({ en: "Cast and hand-finished in Paris", fr: "Tirage et finition à Paris" }), `${add(3)} – ${add(30)}`],
    [l({ en: "Numbered, signed off, boxed", fr: "Numérotation, contrôle, coffret" }), add(38)],
    [l({ en: "Insured shipping", fr: "Expédition assurée" }), add(42)],
    [l({ en: "Expected delivery", fr: "Livraison prévue" }), `${add(42)} – ${add(56)}`],
  ];

  return (
    <div className="min-h-screen bg-charcoal pb-24 pt-28 text-ivory md:pt-36">
      <div className="wrap grid gap-14 md:grid-cols-12">
        <motion.div className="md:col-span-5" initial={reduce ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, ease }}>
          <ArtworkImage plate={isEdition ? { ...golfer.plate, bg: "#2A2926" } : first!.plate} officialImage={isEdition ? golfer.officialImage : undefined} title={order.items[0].title} ratio="4/5" priority />
        </motion.div>
        <div className="md:col-span-6 md:col-start-7 md:pt-10">
          <motion.p className="text-[13px] text-ivory/60" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}>
            {l({ en: "Order", fr: "Commande" })} {order.id} · {l({ en: "demonstration", fr: "démonstration" })}
          </motion.p>
          <h1 className="display mt-4 overflow-hidden text-[clamp(3rem,7vw,6.5rem)] leading-[0.9]">
            <motion.span className="block" initial={reduce ? false : { y: "100%" }} animate={{ y: 0 }} transition={{ delay: 0.3, duration: 1.3, ease }}>
              {l({ en: "Welcome to", fr: "Bienvenue dans" })}
            </motion.span>
            <motion.span className="display-italic block text-[#C9A86A]" initial={reduce ? false : { y: "100%" }} animate={{ y: 0 }} transition={{ delay: 0.45, duration: 1.3, ease }}>
              {l({ en: "the collection.", fr: "la collection." })}
            </motion.span>
          </h1>
          {isEdition && (
            <motion.div className="mt-12 flex items-end gap-6 border-y border-ivory/15 py-6" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 1 }}>
              <span className="display text-[5rem] leading-none tabular-nums">{order.editionNumber}</span>
              <span className="pb-2 text-[14px] text-ivory/70">
                / {studioEdition.editionSize}
                <br />
                {studioEdition.title}
              </span>
            </motion.div>
          )}
          <p className="mt-8 max-w-lg text-[15px] leading-relaxed text-ivory/75">
            {isEdition
              ? l({
                  en: `Piece No. ${order.editionNumber} is now yours. It will be cast and hand-finished in the Paris studio, then travel to you fully insured. Its demonstration certificate is already waiting in your collector account.`,
                  fr: `La pièce n° ${order.editionNumber} est désormais la vôtre. Elle sera tirée et finie à la main à l’atelier parisien, puis voyagera jusqu’à vous entièrement assurée. Son certificat de démonstration vous attend déjà dans votre espace collectionneur.`,
                })
              : l({ en: "Thank you. Your order is confirmed and will be prepared by the studio.", fr: "Merci. Votre commande est confirmée et sera préparée par l’atelier." })}
          </p>
          <ol className="mt-10 border-t border-ivory/15 text-[14px]">
            {timeline.map(([k, v], i) => (
              <li key={k} className="grid grid-cols-12 gap-4 border-b border-ivory/15 py-3">
                <span className={`col-span-1 mt-1.5 h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-[#C9A86A]" : "border border-ivory/40"}`} aria-hidden />
                <span className="col-span-6">{k}</span>
                <span className="col-span-5 text-right text-ivory/60">{v}</span>
              </li>
            ))}
          </ol>
          <dl className="mt-8 space-y-1.5 text-[14px] text-ivory/80">
            <div className="flex justify-between">
              <dt>{l({ en: "Total charged (simulated)", fr: "Total débité (simulé)" })}</dt>
              <dd>
                <Price eur={order.totalEUR} />
              </dd>
            </div>
          </dl>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/account" className="btn btn-light">
              {l({ en: "Enter your collector account", fr: "Entrer dans votre espace" })}
            </Link>
            {isEdition && (
              <Link href="/account/certificates" className="btn btn-ghost border-ivory/40 hover:!bg-ivory hover:!text-charcoal">
                {l({ en: "View certificate", fr: "Voir le certificat" })}
              </Link>
            )}
          </div>
          <p className="mt-8 text-[12px] text-ivory/45">{l({ en: "No payment was taken and no email was sent. This confirmation exists only in your browser.", fr: "Aucun paiement n’a été pris et aucun e-mail envoyé. Cette confirmation n’existe que dans votre navigateur." })}</p>
        </div>
      </div>
    </div>
  );
}
