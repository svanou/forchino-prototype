"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Check } from "lucide-react";
import { productById, studioEdition, studioEditionProduct } from "@/lib/data/catalogue";
import { deliveryMethods, destinationByCode, destinations, type DeliveryMethodId } from "@/lib/data/shipping";
import { demoCollector } from "@/lib/data/collector";
import { useDemo, useHydrated } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { track } from "@/lib/analytics";
import { commerce, sweepExpired } from "@/lib/commerce/mock-adapter";
import { isPurchasable } from "@/lib/commerce/inventory";
import { mmss, useInventory } from "@/lib/hooks/useInventory";
import { ArtworkImage } from "@/components/art/ArtworkImage";
import { Price } from "@/components/ui/Price";

type Step = 1 | 2 | 3 | 4;

export function CheckoutView() {
  const { l, lang } = useT();
  const router = useRouter();
  const params = useSearchParams();
  const s = useDemo();
  const inv = useInventory();
  const lines = s.cart.map((c) => ({ ...c, p: productById(c.productId)! })).filter((x) => x.p);
  const hasEdition = lines.some((x) => x.productId === studioEditionProduct.id);

  const [step, setStep] = useState<Step>(1);
  const [mode, setMode] = useState<"guest" | "account">(s.signedIn ? "account" : "guest");
  const [f, setF] = useState({ name: "", email: "", street: "", city: "", postcode: "", country: "FR" });
  const [method, setMethod] = useState<DeliveryMethodId>("insured");
  const [gift, setGift] = useState({ on: false, note: "", hidePrice: true });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);
  const [resState, setResState] = useState<"idle" | "reserving" | "expired" | "soldout">("idle");
  const started = useRef(false);
  const hydrated = useHydrated();

  const dest = destinationByCode(f.country)!;
  const subtotal = lines.reduce((a, x) => a + x.qty * x.p.priceEUR, 0);
  const dm = deliveryMethods.find((m) => m.id === method)!;
  const shipping = step >= 3 ? dm.price[dest.zone] : 0;
  const tax = step >= 3 ? Math.round(subtotal * dest.taxRate) : 0;

  const mineId = inv.mine?.id;
  const [seenMine, setSeenMine] = useState<string | undefined>(undefined);
  if (mineId !== seenMine) {
    if (seenMine && !mineId && hasEdition && !paying) setResState("expired");
    setSeenMine(mineId);
  }


  async function reserve() {
    setResState("reserving");
    const r = await commerce.reserve(studioEdition.slug, "col-session");
    setResState(r.ok ? "idle" : r.reason === "sold-out" ? "soldout" : "idle");
    if (!r.ok && r.reason !== "sold-out") setPayError(l({ en: "This edition cannot be acquired right now.", fr: "Cette édition ne peut pas être acquise pour le moment." }));
  }
  function init() {
    if (params.get("autofill") === "1") {
      setMode("account");
      useDemo.setState({ signedIn: true });
      setF({ name: demoCollector.name, email: demoCollector.email, street: "Rue du Rhône 48", city: "Geneva", postcode: "1204", country: "CH" });
      setStep(4);
      track("add_shipping_info", { shipping_tier: "insured", country: "CH" });
    }
    if (hasEdition && !inv.mine && isPurchasable(useDemo.getState().releaseState)) void reserve();
  }

  // Begin checkout + make sure an edition in the bag is backed by a reservation.
  useEffect(() => {
    if (started.current || lines.length === 0) return;
    started.current = true;
    track("begin_checkout", { value: subtotal, currency: "EUR", items: lines.length });
    queueMicrotask(() => init());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lines.length]);

  const signIn = () => {
    setMode("account");
    useDemo.setState({ signedIn: true });
    setF((x) => ({ ...x, name: demoCollector.name, email: demoCollector.email, country: "CH", city: "Geneva", street: x.street || "Rue du Rhône 48", postcode: x.postcode || "1204" }));
  };

  const validateIdentity = () => {
    const e: Record<string, string> = {};
    if (f.name.trim().length < 2) e.name = l({ en: "Please enter your full name.", fr: "Merci d’indiquer votre nom complet." });
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) e.email = l({ en: "Please enter a valid email address.", fr: "Merci d’indiquer une adresse e-mail valide." });
    setErrors(e);
    return !Object.keys(e).length;
  };
  const validateAddress = () => {
    const e: Record<string, string> = {};
    if (!dest.supported) e.country = l(dest.unsupportedReason!);
    if (f.street.trim().length < 5 || !/\d/.test(f.street)) e.street = l({ en: "Please enter a complete street address, including the number.", fr: "Merci d’indiquer une adresse complète, numéro compris." });
    if (f.city.trim().length < 2) e.city = l({ en: "Please enter a city.", fr: "Merci d’indiquer une ville." });
    if (!dest.postcode.test(f.postcode.trim())) e.postcode = l({ en: `This postcode does not look valid for ${dest.name.en}. Example: ${dest.postcodeHint}`, fr: `Ce code postal ne semble pas valide pour ce pays. Exemple : ${dest.postcodeHint}` });
    setErrors(e);
    return !Object.keys(e).length;
  };

  const pay = async (outcome: "approve" | "decline") => {
    setPayError(null);
    setPaying(true);
    track("add_payment_info", { payment_type: "demo", value: subtotal, currency: "EUR" });
    sweepExpired();
    const res = await commerce.pay({
      reservationId: hasEdition ? inv.mine?.id : undefined,
      method: outcome,
      details: {
        collectorName: f.name,
        email: f.email,
        country: f.country,
        deliveryMethod: method,
        shippingEUR: shipping,
        taxEUR: tax,
        lines: lines.map((x) => ({ productId: x.productId, title: x.p.title, qty: x.qty, priceEUR: x.p.priceEUR })),
      },
    });
    setPaying(false);
    if (!res.ok) {
      track("payment_failed", { reason: res.reason, value: subtotal, currency: "EUR" });
      if (res.reason === "reservation-expired") setResState("expired");
      else
        setPayError(
          l({
            en: "Your bank declined the payment. Nothing has been charged, and your piece remains reserved while you try again.",
            fr: "Votre banque a refusé le paiement. Rien n’a été débité, et votre pièce reste réservée pendant que vous réessayez.",
          }),
        );
      return;
    }
    track("purchase", { transaction_id: res.order.id, value: res.order.totalEUR, currency: "EUR", shipping: res.order.shippingEUR, tax: res.order.taxEUR });
    useDemo.setState({ cart: [] });
    if (hasEdition && ["payment-failure"].includes(useDemo.getState().releaseState)) useDemo.setState({ releaseState: "public" });
    router.push("/confirmation");
  };

  const steps = useMemo(
    () => [
      l({ en: "Collector", fr: "Collectionneur" }),
      l({ en: "Address", fr: "Adresse" }),
      l({ en: "Delivery", fr: "Livraison" }),
      l({ en: "Payment", fr: "Paiement" }),
    ],
    [l],
  );

  if (!hydrated) return <div className="wrap min-h-[80vh] pt-40" aria-busy="true" />;
  if (lines.length === 0)
    return (
      <div className="wrap min-h-[70vh] pt-36">
        <h1 className="display text-[clamp(2.6rem,6vw,5rem)]">{l({ en: "Your bag is empty.", fr: "Votre sac est vide." })}</h1>
        <Link href="/collect" className="btn btn-primary mt-10">
          {l({ en: "Discover available works", fr: "Découvrir les œuvres disponibles" })}
        </Link>
      </div>
    );

  const err = (k: string) => errors[k] && <span className="mt-1 block text-[12px] text-bad">{errors[k]}</span>;

  return (
    <div className="wrap pt-24 md:pt-28">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="display text-[clamp(2.4rem,5vw,4rem)]">{l({ en: "Checkout", fr: "Paiement" })}</h1>
        <p className="chip text-bronze">{l({ en: "Simulated checkout · no real transaction", fr: "Paiement simulé · aucune transaction réelle" })}</p>
      </div>

      <ol className="mt-8 grid grid-cols-4 border-t border-line text-[12px] sm:text-[13px]" aria-label="Steps">
        {steps.map((label, i) => (
          <li key={label} className={`border-t-2 pt-3 ${step === i + 1 ? "border-charcoal text-charcoal" : step > i + 1 ? "border-stone text-muted" : "-mt-px border-transparent text-stone"}`} aria-current={step === i + 1 ? "step" : undefined}>
            <span className="tabular-nums">{i + 1}</span> <span className="hidden sm:inline">{label}</span>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-12 pb-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {resState === "expired" && (
            <Alert tone="warn" title={l({ en: "Your reservation has expired", fr: "Votre réservation a expiré" })}>
              <p>{l({ en: "To be fair to every collector, pieces are held for ten minutes. Yours has returned to stock.", fr: "Par équité, les pièces sont gardées dix minutes. La vôtre est retournée en stock." })}</p>
              {inv.available > 0 ? (
                <button className="btn btn-primary mt-4" onClick={() => void reserve()}>
                  {l({ en: "Reserve again", fr: "Réserver à nouveau" })} · {inv.available} {l({ en: "available", fr: "disponibles" })}
                </button>
              ) : (
                <SoldOutBlock />
              )}
            </Alert>
          )}
          {resState === "soldout" && (
            <Alert tone="bad" title={l({ en: "This edition is no longer available", fr: "Cette édition n’est plus disponible" })}>
              <SoldOutBlock />
            </Alert>
          )}
          {resState === "reserving" && <p className="mb-6 text-[14px] text-muted">{l({ en: "Reserving your piece…", fr: "Réservation de votre pièce…" })}</p>}

          {step === 1 && (
            <section aria-labelledby="s1" className="space-y-8">
              <h2 id="s1" className="display text-[2rem]">
                {l({ en: "Who is acquiring?", fr: "Qui acquiert ?" })}
              </h2>
              <div className="grid grid-cols-2 border border-line text-[14px]" role="tablist">
                <button role="tab" aria-selected={mode === "guest"} className={`py-3 ${mode === "guest" ? "bg-charcoal text-ivory" : ""}`} onClick={() => setMode("guest")}>
                  {l({ en: "Guest checkout", fr: "Sans compte" })}
                </button>
                <button role="tab" aria-selected={mode === "account"} className={`py-3 ${mode === "account" ? "bg-charcoal text-ivory" : ""}`} onClick={signIn}>
                  {l({ en: "Collector account", fr: "Compte collectionneur" })}
                </button>
              </div>
              {mode === "account" && <p className="text-[14px] text-muted">{l({ en: `Signed in as ${demoCollector.name} (fictional demo collector).`, fr: `Connecté en tant que ${demoCollector.name} (collectionneuse fictive).` })}</p>}
              <div className="grid gap-6 sm:grid-cols-2">
                <label>
                  <span className="label">{l({ en: "Full name", fr: "Nom complet" })}</span>
                  <input className="field" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-invalid={!!errors.name} autoComplete="name" />
                  {err("name")}
                </label>
                <label>
                  <span className="label">Email</span>
                  <input className="field" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={!!errors.email} autoComplete="email" />
                  {err("email")}
                </label>
              </div>
              <p className="caption">{l({ en: "Use fictional details only. Nothing is stored beyond this browser.", fr: "Utilisez uniquement des données fictives. Rien n’est conservé hors de ce navigateur." })}</p>
              <button className="btn btn-primary" onClick={() => validateIdentity() && setStep(2)}>
                {l({ en: "Continue to address", fr: "Continuer vers l’adresse" })}
              </button>
            </section>
          )}

          {step === 2 && (
            <section aria-labelledby="s2" className="space-y-8">
              <h2 id="s2" className="display text-[2rem]">
                {l({ en: "Where should it travel?", fr: "Où doit-elle voyager ?" })}
              </h2>
              <label className="block">
                <span className="label">{l({ en: "Shipping country", fr: "Pays de livraison" })}</span>
                <select className="field" value={f.country} onChange={(e) => setF({ ...f, country: e.target.value })} aria-invalid={!!errors.country}>
                  {destinations.map((d) => (
                    <option key={d.code} value={d.code}>
                      {d.name[lang]}
                      {!d.supported ? ` — ${l({ en: "not yet available", fr: "pas encore disponible" })}` : ""}
                    </option>
                  ))}
                </select>
                {err("country")}
                {!dest.supported && !errors.country && <span className="mt-1 block text-[12px] text-warn">{l(dest.unsupportedReason!)}</span>}
              </label>
              <label className="block">
                <span className="label">{l({ en: "Street address", fr: "Adresse" })}</span>
                <input className="field" value={f.street} onChange={(e) => setF({ ...f, street: e.target.value })} aria-invalid={!!errors.street} autoComplete="street-address" />
                {err("street")}
              </label>
              <div className="grid gap-6 sm:grid-cols-2">
                <label>
                  <span className="label">{l({ en: "City", fr: "Ville" })}</span>
                  <input className="field" value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} aria-invalid={!!errors.city} autoComplete="address-level2" />
                  {err("city")}
                </label>
                <label>
                  <span className="label">
                    {l({ en: "Postcode", fr: "Code postal" })} <span className="text-stone">· {dest.postcodeHint}</span>
                  </span>
                  <input className="field" value={f.postcode} onChange={(e) => setF({ ...f, postcode: e.target.value })} aria-invalid={!!errors.postcode} autoComplete="postal-code" />
                  {err("postcode")}
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-6">
                <button className="btn btn-primary" onClick={() => validateAddress() && setStep(3)}>
                  {l({ en: "Continue to delivery", fr: "Continuer vers la livraison" })}
                </button>
                <button className="link text-[14px]" onClick={() => setStep(1)}>
                  {l({ en: "Back", fr: "Retour" })}
                </button>
                {!dest.supported && (
                  <Link href="/works/the-golfer" className="link text-[14px]">
                    {l({ en: "Speak with an advisor", fr: "Parler à un conseiller" })}
                  </Link>
                )}
              </div>
            </section>
          )}

          {step === 3 && (
            <section aria-labelledby="s3" className="space-y-8">
              <h2 id="s3" className="display text-[2rem]">
                {l({ en: "Delivery", fr: "Livraison" })}
              </h2>
              <fieldset className="space-y-3">
                <legend className="sr-only">{l({ en: "Delivery method", fr: "Mode de livraison" })}</legend>
                {deliveryMethods.map((m) => (
                  <label key={m.id} className={`flex cursor-pointer items-start justify-between gap-4 border p-5 ${method === m.id ? "border-charcoal" : "border-line"}`}>
                    <span className="flex gap-3">
                      <input type="radio" name="dm" checked={method === m.id} onChange={() => setMethod(m.id)} className="mt-1 accent-charcoal" />
                      <span>
                        <span className="block text-[15px]">{l(m.label)}</span>
                        <span className="caption block">{l(m.eta)} · {l({ en: "fully insured", fr: "entièrement assurée" })}</span>
                      </span>
                    </span>
                    <Price eur={m.price[dest.zone]} showEUR={false} className="text-[14px]" />
                  </label>
                ))}
              </fieldset>
              <fieldset className="border border-line p-5">
                <label className="flex cursor-pointer items-start gap-3">
                  <input type="checkbox" checked={gift.on} onChange={(e) => setGift({ ...gift, on: e.target.checked })} className="mt-1 accent-charcoal" />
                  <span>
                    <span className="block text-[15px]">{l({ en: "This is a gift", fr: "C’est un cadeau" })}</span>
                    <span className="caption block">{l({ en: "Signature wrapping, a card written by hand at the atelier, no prices in the parcel.", fr: "Emballage signature, une carte écrite à la main à l’atelier, aucun prix dans le colis." })}</span>
                  </span>
                </label>
                {gift.on && (
                  <div className="mt-4 space-y-3 pl-7">
                    <label className="block text-[13px] text-muted">
                      {l({ en: "Your message, copied by hand", fr: "Votre message, recopié à la main" })}
                      <textarea className="field mt-1 min-h-20" maxLength={240} value={gift.note} onChange={(e) => setGift({ ...gift, note: e.target.value })} placeholder={l({ en: "For your new office, with love.", fr: "Pour ton nouveau bureau, avec tendresse." })} />
                    </label>
                    <p className="caption tabular-nums">{gift.note.length} / 240</p>
                    <label className="flex items-center gap-3 text-[14px]">
                      <input type="checkbox" checked={gift.hidePrice} onChange={(e) => setGift({ ...gift, hidePrice: e.target.checked })} className="accent-charcoal" />
                      {l({ en: "Send the invoice to me, not with the gift", fr: "M’envoyer la facture, pas avec le cadeau" })}
                    </label>
                  </div>
                )}
              </fieldset>
              <div className="border-l-2 border-bronze pl-4 text-[14px] text-charcoal/80">
                <p>{l(dest.taxLabel)}</p>
                <p className="caption mt-1">{l({ en: "Estimates using demonstration rates. Final amounts would be confirmed by the payment and tax provider.", fr: "Estimations aux taux de démonstration. Les montants finaux seraient confirmés par le prestataire de paiement et de taxes." })}</p>
              </div>
              <div className="flex items-center gap-6">
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    track("add_shipping_info", { shipping_tier: method, country: f.country, gift: gift.on });
                    setStep(4);
                  }}
                >
                  {l({ en: "Continue to payment", fr: "Continuer vers le paiement" })}
                </button>
                <button className="link text-[14px]" onClick={() => setStep(2)}>
                  {l({ en: "Back", fr: "Retour" })}
                </button>
              </div>
            </section>
          )}

          {step === 4 && (
            <section aria-labelledby="s4" className="space-y-8">
              <h2 id="s4" className="display text-[2rem]">
                {l({ en: "Payment simulation", fr: "Simulation de paiement" })}
              </h2>
              <div className="border border-line bg-paper p-5 text-[14px]">
                <p className="text-muted">{l({ en: "Shipping to", fr: "Livraison à" })}</p>
                <p className="mt-1">
                  {f.name} · {f.street}, {f.postcode} {f.city}, {dest.name[lang]}
                </p>
                <p className="mt-1 text-muted">{l(dm.label)}</p>
                <button className="link mt-3 text-[13px]" onClick={() => setStep(2)}>
                  {l({ en: "Edit", fr: "Modifier" })}
                </button>
              </div>
              <p className="text-[14px] leading-relaxed text-charcoal/80">
                {l({
                  en: "This prototype never asks for card details. Choose how the simulated payment provider should respond.",
                  fr: "Ce prototype ne demande jamais de données de carte. Choisissez la réponse du prestataire de paiement simulé.",
                })}
              </p>
              {payError && (
                <Alert tone="bad" title={l({ en: "Payment declined", fr: "Paiement refusé" })}>
                  <p>{payError}</p>
                </Alert>
              )}
              <div className="grid gap-3 sm:grid-cols-2">
                <button className="btn btn-primary" disabled={paying || (hasEdition && !inv.mine)} onClick={() => void pay("approve")}>
                  {paying ? l({ en: "Authorising…", fr: "Autorisation…" }) : payError ? l({ en: "Try again — approve", fr: "Réessayer — accepter" }) : l({ en: "Pay — approved (demo)", fr: "Payer — accepté (démo)" })}
                </button>
                <button className="btn btn-ghost" disabled={paying || (hasEdition && !inv.mine)} onClick={() => void pay("decline")}>
                  {l({ en: "Pay — declined (demo)", fr: "Payer — refusé (démo)" })}
                </button>
              </div>
              {s.declineNextPayment && <p className="caption">{l({ en: "Scenario “Payment failure” is active: the next payment will be declined whichever button you choose.", fr: "Scénario « Échec de paiement » actif : le prochain paiement sera refusé quel que soit le bouton." })}</p>}
            </section>
          )}
        </div>

        <aside className="lg:col-span-5 lg:col-start-8">
          <div className="border border-line bg-paper p-6 lg:sticky lg:top-24">
            <h2 className="text-[13px] text-muted">{l({ en: "Order summary", fr: "Récapitulatif" })}</h2>
            <ul className="mt-4 space-y-4">
              {lines.map((x) => (
                <li key={x.productId} className="flex gap-4">
                  <ArtworkImage plate={x.p.plate} title={x.p.title} ratio="4/5" className="w-16 shrink-0" label={false} />
                  <div className="min-w-0 flex-1 text-[14px]">
                    <p className="display text-[1.25rem] leading-tight">{x.p.title}</p>
                    <p className="caption">
                      {l(x.p.subtitle)} {x.qty > 1 && `× ${x.qty}`}
                    </p>
                  </div>
                  <Price eur={x.p.priceEUR * x.qty} showEUR={false} className="text-[14px]" />
                </li>
              ))}
            </ul>
            {hasEdition && (
              <div className="mt-5 flex items-center justify-between border-y border-line py-3 text-[13px]">
                {inv.mine ? (
                  <>
                    <span>
                      {l({ en: "Piece reserved for you", fr: "Pièce réservée pour vous" })} <span className="font-mono tabular-nums">{mmss(inv.mine.expiresAt - inv.now)}</span>
                    </span>
                    <button
                      className="text-[12px] text-muted underline decoration-dotted underline-offset-2 hover:text-charcoal"
                      title="Demo control"
                      onClick={() => {
                        useDemo.setState({ reservations: useDemo.getState().reservations.map((r) => (r.id === inv.mine!.id ? { ...r, expiresAt: Date.now() - 1 } : r)) });
                        sweepExpired();
                      }}
                    >
                      {l({ en: "Demo: expire now", fr: "Démo : expirer" })}
                    </button>
                  </>
                ) : (
                  <span className="text-muted">{l({ en: "No active reservation", fr: "Aucune réservation active" })}</span>
                )}
              </div>
            )}
            <dl className="mt-5 space-y-2 text-[14px]">
              <div className="flex justify-between">
                <dt>{l({ en: "Subtotal", fr: "Sous-total" })}</dt>
                <dd>
                  <Price eur={subtotal} showEUR={false} />
                </dd>
              </div>
              <div className="flex justify-between">
                <dt>{l({ en: "Insured shipping", fr: "Livraison assurée" })}</dt>
                <dd>{step >= 3 ? <Price eur={shipping} showEUR={false} /> : <span className="text-muted">{l({ en: "Next steps", fr: "Étape suivante" })}</span>}</dd>
              </div>
              <div className="flex justify-between">
                <dt>{l({ en: "Estimated taxes & duties", fr: "Taxes et droits estimés" })}</dt>
                <dd>{step >= 3 ? <Price eur={tax} showEUR={false} /> : <span className="text-muted">—</span>}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-[16px]">
                <dt>Total</dt>
                <dd>
                  <Price eur={subtotal + shipping + tax} />
                </dd>
              </div>
            </dl>
            <p className="caption mt-4">{l({ en: "Charged in EUR. Converted amounts use demonstration rates.", fr: "Facturé en EUR. Conversions aux taux de démonstration." })}</p>
            <ul className="mt-5 space-y-1.5 text-[12px] text-muted">
              {[
                l({ en: "Numbered certificate registered to your account", fr: "Certificat numéroté enregistré dans votre compte" }),
                l({ en: "Insured door-to-door delivery", fr: "Livraison assurée de porte à porte" }),
                l({ en: "14-day return window (demo policy)", fr: "Retour sous 14 jours (politique démo)" }),
              ].map((x) => (
                <li key={x} className="flex gap-2">
                  <Check size={14} strokeWidth={1.25} className="mt-0.5 shrink-0" /> {x}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Alert({ tone, title, children }: { tone: "warn" | "bad"; title: string; children: React.ReactNode }) {
  return (
    <div role="alert" className={`mb-8 border-l-2 p-5 text-[14px] leading-relaxed ${tone === "bad" ? "border-bad bg-bad/5" : "border-warn bg-warn/5"}`}>
      <p className="font-medium">{title}</p>
      <div className="mt-1 text-charcoal/80">{children}</div>
    </div>
  );
}

function SoldOutBlock() {
  const { l } = useT();
  const set = useDemo((s) => s.set);
  const waitlisted = useDemo((s) => s.waitlisted);
  return (
    <div className="mt-3 space-y-3">
      <p>{l({ en: "Every piece has now been acquired or is reserved by another collector.", fr: "Toutes les pièces sont acquises ou réservées par un autre collectionneur." })}</p>
      {waitlisted ? (
        <p className="font-medium">{l({ en: "You are on the waiting list.", fr: "Vous êtes sur la liste d’attente." })}</p>
      ) : (
        <button
          className="btn btn-primary"
          onClick={() => {
            set({ waitlisted: true });
            track("join_waitlist", { release_id: studioEdition.slug, from: "checkout" });
          }}
        >
          {l({ en: "Join the waiting list", fr: "Rejoindre la liste d’attente" })}
        </button>
      )}
    </div>
  );
}
