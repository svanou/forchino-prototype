"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { productById, studioEditionProduct } from "@/lib/data/catalogue";
import { useDemo, useHydrated } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { ArtworkImage } from "@/components/art/ArtworkImage";
import { Price } from "@/components/ui/Price";
import { commerce } from "@/lib/commerce/mock-adapter";
import { mmss, useInventory } from "@/lib/hooks/useInventory";
import { DemoBadge } from "@/components/ui/SourceMark";

export function CartView() {
  const { t, l } = useT();
  const router = useRouter();
  const cart = useDemo((s) => s.cart);
  const remove = useDemo((s) => s.removeFromCart);
  const setQty = useDemo((s) => s.setQty);
  const inv = useInventory();
  const lines = cart.map((c) => ({ ...c, p: productById(c.productId) })).filter((x) => x.p);
  const subtotal = lines.reduce((a, x) => a + x.qty * x.p!.priceEUR, 0);
  const hydrated = useHydrated();
  if (!hydrated) return <div className="wrap min-h-[80vh] pt-40" aria-busy="true" />;

  return (
    <div className="wrap min-h-[70vh] pt-28 md:pt-36">
      <h1 className="display text-[clamp(3rem,7vw,6rem)]">{t("bag.title")}</h1>
      {lines.length === 0 ? (
        <div className="mt-16 border-t border-line pt-16">
          <p className="lede">{t("bag.empty")}</p>
          <div className="mt-8 flex flex-wrap gap-6">
            <Link href="/collect" className="btn btn-primary">
              {l({ en: "Discover available works", fr: "Découvrir les œuvres disponibles" })}
            </Link>
            <Link href="/works" className="link self-center text-[14px]">
              {l({ en: "Browse the archive", fr: "Parcourir les archives" })}
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <ul className="divide-y divide-line border-y border-line lg:col-span-8">
            {lines.map(({ productId, qty, p }) => {
              const isEdition = productId === studioEditionProduct.id;
              return (
                <li key={productId} className="flex gap-5 py-6">
                  <ArtworkImage plate={p!.plate} title={p!.title} ratio="4/5" className="w-24 shrink-0 sm:w-32" label={false} />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="display text-[1.6rem] leading-tight">{p!.title}</p>
                        <p className="caption mt-1">{l(p!.subtitle)}</p>
                        <div className="mt-2">{p!.speculative ? <DemoBadge>{l({ en: "Speculative object · demo", fr: "Objet spéculatif · démo" })}</DemoBadge> : <DemoBadge>{l({ en: "Fictional edition · demo", fr: "Édition fictive · démo" })}</DemoBadge>}</div>
                      </div>
                      <Price eur={p!.priceEUR * qty} showEUR={false} className="shrink-0 text-[15px]" />
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-4 text-[13px]">
                      {isEdition ? (
                        <span className="text-muted">
                          {l({ en: "Limited to one per collector", fr: "Limité à un par collectionneur" })}
                          {inv.mine && ` · ${l({ en: "reserved", fr: "réservée" })} ${mmss(inv.mine.expiresAt - inv.now)}`}
                        </span>
                      ) : (
                        <label className="flex items-center gap-2">
                          <span className="text-muted">{l({ en: "Quantity", fr: "Quantité" })}</span>
                          <select value={qty} onChange={(e) => setQty(productId, +e.target.value)} className="border-b border-line bg-transparent px-1">
                            {[1, 2, 3, 4, 5].map((n) => (
                              <option key={n}>{n}</option>
                            ))}
                          </select>
                        </label>
                      )}
                      <button
                        className="link-reveal"
                        onClick={async () => {
                          if (isEdition && inv.mine) await commerce.releaseReservation(inv.mine.id);
                          remove(productId);
                        }}
                      >
                        {t("bag.remove")}
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <aside className="lg:col-span-4">
            <div className="border border-line bg-paper p-6">
              <div className="flex justify-between text-[15px]">
                <span>{t("bag.subtotal")}</span>
                <Price eur={subtotal} />
              </div>
              <p className="caption mt-2">{l({ en: "Shipping, taxes and duties are calculated at checkout.", fr: "Livraison, taxes et droits calculés au paiement." })}</p>
              <button className="btn btn-primary mt-6 w-full" onClick={() => router.push("/checkout")}>
                {t("bag.checkout")}
              </button>
              <p className="caption mt-4">{t("chargedEUR")}</p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
