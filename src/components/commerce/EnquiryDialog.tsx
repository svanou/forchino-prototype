"use client";

import { useState } from "react";
import type { Artwork } from "@/lib/types";
import { Sheet } from "@/components/ui/Dialog";
import { useT } from "@/lib/i18n";
import { ArtworkImage } from "@/components/art/ArtworkImage";
import { commerce } from "@/lib/commerce/mock-adapter";
import { track } from "@/lib/analytics";
import { destinations } from "@/lib/data/shipping";
import { Price } from "@/components/ui/Price";
import { seriesTitle } from "@/lib/data/series";

export type EnquiryKind = "enquiry" | "viewing" | "advisor" | "shipping" | "notify";

export function EnquiryDialog({
  artwork,
  open,
  onClose,
  kind: initialKind,
  priceEUR,
  editionLabel,
}: {
  artwork: Artwork;
  open: boolean;
  onClose: () => void;
  kind: EnquiryKind;
  priceEUR?: number;
  editionLabel?: string;
}) {
  const { l, lang } = useT();
  const [kind, setKind] = useState<EnquiryKind>(initialKind);
  const [form, setForm] = useState({ name: "", email: "", country: "FR", message: "", contact: "email" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [ref, setRef] = useState("");


  const kinds: Record<EnquiryKind, { en: string; fr: string }> = {
    enquiry: { en: "Enquire about this work", fr: "Se renseigner sur cette œuvre" },
    viewing: { en: "Request a private viewing", fr: "Demander une présentation privée" },
    advisor: { en: "Speak with an advisor", fr: "Parler à un conseiller" },
    shipping: { en: "Request shipping information", fr: "Informations de livraison" },
    notify: { en: "Tell me if it becomes available", fr: "Me prévenir si elle devient disponible" },
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = l({ en: "Please tell us your name.", fr: "Merci d’indiquer votre nom." });
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errs.email = l({ en: "Please enter a valid email address.", fr: "Merci d’indiquer une adresse e-mail valide." });
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("sending");
    const res = await commerce.submitEnquiry({ artworkSlug: artwork.slug, kind, name: form.name, email: form.email, country: form.country, message: form.message });
    track("submit_enquiry", { item_id: artwork.slug, item_name: artwork.title, enquiry_type: kind, value: priceEUR, currency: "EUR" });
    setRef(res.id);
    setStatus("done");
  };

  return (
    <Sheet open={open} onClose={onClose} title={l(kinds[kind])}>
      <div className="flex gap-4 border-b border-line pb-6">
        <ArtworkImage plate={artwork.plate} title={artwork.title} officialImage={artwork.officialImage} ratio="4/5" className="w-24 shrink-0" label={false} />
        <div className="text-[13px]">
          <p className="display text-[1.6rem] leading-tight">{artwork.title}</p>
          <p className="mt-1 text-muted">
            {seriesTitle(artwork.series)}
            {artwork.year.value ? `, ${artwork.year.value}` : ""}
          </p>
          {editionLabel && <p className="mt-2">{editionLabel}</p>}
          {priceEUR && <Price eur={priceEUR} className="mt-1 block" />}
        </div>
      </div>

      {status === "done" ? (
        <div className="py-10" role="status">
          <p className="display text-[2.2rem] leading-tight">{l({ en: "Thank you.", fr: "Merci." })}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-charcoal/80">
            {l({
              en: "In a live service, an advisor would reply personally within two working days. Your reference is",
              fr: "Dans un service réel, un conseiller vous répondrait personnellement sous deux jours ouvrés. Votre référence est",
            })}{" "}
            <span className="font-mono text-[13px]">{ref}</span>.
          </p>
          <p className="caption mt-6">{l({ en: "Demonstration: nothing was sent and no data left your browser.", fr: "Démonstration : rien n’a été envoyé et aucune donnée n’a quitté votre navigateur." })}</p>
          <button className="btn btn-ghost mt-8" onClick={onClose}>
            {l({ en: "Return to the work", fr: "Revenir à l’œuvre" })}
          </button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-6 pt-6">
          <label className="block">
            <span className="label">{l({ en: "Your request", fr: "Votre demande" })}</span>
            <select className="field" value={kind} onChange={(e) => setKind(e.target.value as EnquiryKind)}>
              {(Object.keys(kinds) as EnquiryKind[]).map((k) => (
                <option key={k} value={k}>
                  {l(kinds[k])}
                </option>
              ))}
            </select>
          </label>
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block">
              <span className="label">{l({ en: "Name", fr: "Nom" })}</span>
              <input className="field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={!!errors.name} autoComplete="name" />
              {errors.name && <span className="mt-1 block text-[12px] text-bad">{errors.name}</span>}
            </label>
            <label className="block">
              <span className="label">Email</span>
              <input className="field" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={!!errors.email} autoComplete="email" />
              {errors.email && <span className="mt-1 block text-[12px] text-bad">{errors.email}</span>}
            </label>
          </div>
          <label className="block">
            <span className="label">{l({ en: "Country", fr: "Pays" })}</span>
            <select className="field" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}>
              {destinations.map((d) => (
                <option key={d.code} value={d.code}>
                  {d.name[lang]}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="label">{l({ en: "Introduce yourself (optional)", fr: "Présentez-vous (facultatif)" })}</span>
            <textarea
              className="field min-h-28 resize-y"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder={l({ en: "Your collection, what draws you to this work, any questions…", fr: "Votre collection, ce qui vous attire dans cette œuvre, vos questions…" })}
            />
          </label>
          <fieldset>
            <legend className="label">{l({ en: "Preferred contact", fr: "Contact préféré" })}</legend>
            <div className="mt-2 flex gap-6 text-[14px]">
              {[
                ["email", "Email"],
                ["phone", l({ en: "Telephone", fr: "Téléphone" })],
                ["visit", l({ en: "Studio visit", fr: "Visite d’atelier" })],
              ].map(([v, lab]) => (
                <label key={v} className="flex items-center gap-2">
                  <input type="radio" name="contact" value={v} checked={form.contact === v} onChange={() => setForm({ ...form, contact: v })} className="accent-charcoal" />
                  {lab}
                </label>
              ))}
            </div>
          </fieldset>
          <button className="btn btn-primary w-full" disabled={status === "sending"}>
            {status === "sending" ? l({ en: "Sending…", fr: "Envoi…" }) : l({ en: "Send to the studio", fr: "Envoyer à l’atelier" })}
          </button>
          <p className="caption">{l({ en: "Demonstration form. Nothing is sent.", fr: "Formulaire de démonstration. Rien n’est envoyé." })}</p>
        </form>
      )}
    </Sheet>
  );
}
