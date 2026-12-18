"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Ruler, X, ZoomIn } from "lucide-react";
import { artworkBySlug, artworks } from "@/lib/data/artworks";
import { editionsFor, offerForEdition, studioEdition } from "@/lib/data/catalogue";
import { seriesBySlug } from "@/lib/data/series";
import { exhibitionById } from "@/lib/data/exhibitions";
import { useT } from "@/lib/i18n";
import { track } from "@/lib/analytics";
import { ArtworkImage } from "@/components/art/ArtworkImage";
import { ArtworkPlate, type PlateCrop } from "@/components/art/ArtworkPlate";
import { ArtworkCard, AvailabilityLabel, SaveButton } from "@/components/art/ArtworkCard";
import { Sourced, SourceLegend } from "@/components/ui/SourceMark";
import { Price } from "@/components/ui/Price";
import { EnquiryDialog, type EnquiryKind } from "@/components/commerce/EnquiryDialog";
import { RELEASE_PATH } from "@/lib/demo";
import { imageMode } from "@/components/art/ArtworkImage";
import { Listen } from "@/components/luxe/Listen";
import dynamic from "next/dynamic";
const GolferExperience = dynamic(() => import("@/components/luxe/GolferExperience").then((m) => m.GolferExperience), { ssr: false, loading: () => <div className="wrap mt-24 aspect-[16/9] animate-pulse bg-line/40" /> });
import { ScaleView } from "@/components/luxe/ScaleView";
import { Sheet } from "@/components/ui/Dialog";
import { Loupe } from "@/components/luxe/Loupe";

export function ArtworkDetail({ slug }: { slug: string }) {
  const a = artworkBySlug(slug)!;
  const { t, l } = useT();
  const s = seriesBySlug(a.series)!;
  const [view, setView] = useState<PlateCrop>("full");
  const [zoom, setZoom] = useState(false);
  const [scaleOpen, setScaleOpen] = useState(false);
  const [enquiry, setEnquiry] = useState<{ kind: EnquiryKind; price?: number; edition?: string } | null>(null);

  useEffect(() => {
    track("view_artwork", { item_id: a.slug, item_name: a.title, item_category: s.title });
  }, [a.slug, a.title, s.title]);

  const eds = editionsFor(a.slug).filter((e) => e.id !== "ed-the-golfer-studio-01");
  const related = artworks
    .filter((x) => x.slug !== a.slug)
    .map((x) => ({ x, score: (x.series === a.series ? 2 : 0) + x.tags.filter((tag) => a.tags.includes(tag)).length }))
    .sort((p, q) => q.score - p.score)
    .slice(0, 4)
    .map((p) => p.x);
  const views: { id: PlateCrop; label: string }[] = [
    { id: "full", label: l({ en: "Full view", fr: "Vue d’ensemble" }) },
    { id: "head", label: `${t("art.detail")} I` },
    { id: "middle", label: `${t("art.detail")} II` },
    { id: "base", label: `${t("art.detail")} III` },
  ];
  const dims = a.dimensionsCm.value;

  return (
    <div className="pt-24 md:pt-28">
      <nav aria-label="Breadcrumb" className="wrap caption">
        <Link href="/works" className="link-reveal">
          {t("nav.works")}
        </Link>{" "}
        /{" "}
        <Link href={`/series/${s.slug}`} className="link-reveal">
          {s.title}
        </Link>
      </nav>

      <div className="wrap mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-7">
          <Loupe src={view === "full" && imageMode === "official" ? a.officialImage : undefined}>
          <button onClick={() => setZoom(true)} className="group relative block w-full cursor-zoom-in" aria-label={l({ en: "Open zoom view", fr: "Ouvrir le zoom" })}>
            <ArtworkImage plate={a.plate} title={a.title} officialImage={a.officialImage} crop={view} ratio="4/5" priority />
            <span className="absolute right-3 top-3 bg-paper/85 p-2 opacity-70 transition-opacity group-hover:opacity-100">
              <ZoomIn size={16} strokeWidth={1.25} />
            </span>
          </button>
          </Loupe>
          <div className="mt-3 grid grid-cols-4 gap-3" role="group" aria-label={l({ en: "Views", fr: "Vues" })}>
            {views.map((v) => (
              <button key={v.id} onClick={() => setView(v.id)} aria-pressed={view === v.id} className={`text-left ${view === v.id ? "" : "opacity-60 hover:opacity-100"}`}>
                <div className={`border ${view === v.id ? "border-charcoal" : "border-transparent"}`}>
                  <ArtworkImage plate={a.plate} title={`${a.title} ${v.label}`} crop={v.id} ratio="1/1" label={false} officialImage={a.officialImage} />
                </div>
                <span className="caption mt-1 block">{v.label}</span>
              </button>
            ))}
          </div>
          {imageMode === "concept" && (
            <p className="caption mt-4 max-w-xl">
              {l({
                en: "Concept plates are original illustrations standing in for artwork photography, whose reuse has not been authorised for this prototype. Detail views would use dedicated close-up photography.",
                fr: "Les planches conceptuelles sont des illustrations originales qui remplacent la photographie des œuvres, dont la réutilisation n’a pas été autorisée pour ce prototype. Les vues de détail utiliseraient des gros plans dédiés.",
              })}
            </p>
          )}
        </div>

        <div className="min-w-0 lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">
              <Link href={`/series/${s.slug}`} className="link-reveal">
                {s.title}
              </Link>
            </p>
            <div className="mt-3 flex items-start justify-between gap-4">
              <h1 className="display text-[clamp(2.6rem,5vw,4.4rem)]">{a.title}</h1>
              <SaveButton slug={a.slug} title={a.title} className="mt-3 p-1" />
            </div>
            <p className="mt-2 text-[15px] text-muted">
              {a.year.value ? <Sourced source={a.year.source}>{a.year.value}</Sourced> : t("art.unknown")} · <AvailabilityLabel a={a} />
            </p>

            <dl className="mt-8 divide-y divide-line border-y border-line text-[14px]">
              <Row k={t("art.series")} v={s.title} />
              <Row k={t("art.materials")} v={<Sourced source={a.materials.source}>{a.materials.value.join(", ")}</Sourced>} />
              <Row k={t("art.dimensions")} v={dims ? <Sourced source={a.dimensionsCm.source}>{`${dims[0]} × ${dims[1]} × ${dims[2]} cm`}</Sourced> : <span className="text-muted">{t("art.unknown")}</span>} />
            </dl>

            <p className="mt-8 text-[1.0625rem] leading-relaxed text-charcoal/85">{l(a.context)}</p>
            <p className="caption mt-2">{l({ en: "Editorial context written for this prototype from published facts.", fr: "Contexte éditorial rédigé pour ce prototype à partir de faits publiés." })}</p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Listen text={`${a.title}. ${l(a.context)}`} />
              {a.slug === "the-golfer" && (
                <a href="#experience" className="inline-flex items-center gap-2 text-[13px]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-current/30 text-[10px]">360°</span>
                  {l({ en: "360° and in your room", fr: "360° et dans votre pièce" })}
                </a>
              )}
              {dims && (
                <button className="inline-flex items-center gap-2 text-[13px]" onClick={() => setScaleOpen(true)}>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-current/30">
                    <Ruler size={13} strokeWidth={1.5} />
                  </span>
                  {l({ en: "See it to scale", fr: "Voir à l’échelle" })}
                </button>
              )}
            </div>

            <div aria-hidden className="hairline-gold mt-12 opacity-60" />
            <section className="mt-10" aria-labelledby="acq">
              <h2 id="acq" className="display text-[1.9rem]">
                {t("art.editions")}
              </h2>
              {eds.length > 0 ? (
                <div className="mt-5 space-y-4">
                  {eds.map((e) => {
                    const o = offerForEdition(e.id)!;
                    return (
                      <div key={e.id} className="border border-line bg-paper p-5">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-[14px]">{l(e.label)}</p>
                            <p className="caption mt-1">
                              <Sourced source={e.source}>{e.numbering}</Sourced>
                            </p>
                          </div>
                          <p className="display shrink-0 text-[1.6rem] leading-none">
                            <Sourced source={o.priceSource}>
                              <Price eur={o.priceEUR} showEUR={false} />
                            </Sourced>
                          </p>
                        </div>
                        <p className="caption mt-3">
                          <Sourced source="demo">
                            {o.available} {l({ en: `of ${e.size.value}`, fr: `sur ${e.size.value}` })}
                          </Sourced>{" "}
                          {t("art.remaining")} · {l({ en: "Worldwide, insured", fr: "Monde entier, assuré" })}
                        </p>
                        <button className="btn btn-primary mt-5 w-full" onClick={() => setEnquiry({ kind: "enquiry", price: o.priceEUR, edition: l(e.label) })}>
                          {t("art.enquire")}
                        </button>
                        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
                          <button className="link-reveal" onClick={() => setEnquiry({ kind: "viewing", price: o.priceEUR, edition: l(e.label) })}>
                            {t("art.viewing")}
                          </button>
                          <button className="link-reveal" onClick={() => setEnquiry({ kind: "advisor", price: o.priceEUR, edition: l(e.label) })}>
                            {t("art.advisor")}
                          </button>
                          <button className="link-reveal" onClick={() => setEnquiry({ kind: "shipping", price: o.priceEUR, edition: l(e.label) })}>
                            {t("art.shipping")}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-5 border border-line p-5">
                  <p className="text-[14px] leading-relaxed text-charcoal/80">{t("art.archiveOnly")}</p>
                  <button className="btn btn-ghost mt-5" onClick={() => setEnquiry({ kind: "notify" })}>
                    {l({ en: "Tell me if it becomes available", fr: "Me prévenir si elle devient disponible" })}
                  </button>
                </div>
              )}
              {a.slug === "the-golfer" && (
                <Link href={RELEASE_PATH} className="mt-4 block border border-charcoal p-5 transition-colors hover:bg-charcoal hover:text-ivory">
                  <span className="caption block !text-current opacity-70">{l({ en: "Also from this work · fictional release", fr: "Aussi de cette œuvre · édition fictive" })}</span>
                  <span className="display mt-1 block text-[1.5rem]">Studio Edition No. 01 · 100 pieces</span>
                  <span className="mt-1 block text-[13px]">
                    <Price eur={studioEdition.priceEUR} showEUR={false} /> · {l({ en: "View the release", fr: "Voir l’édition" })} →
                  </span>
                </Link>
              )}
              <details className="mt-6 text-[13px] text-muted">
                <summary className="cursor-pointer text-charcoal">{l({ en: "Artwork, edition, offer: how acquisition works", fr: "Œuvre, édition, offre : comment fonctionne l’acquisition" })}</summary>
                <ul className="mt-3 space-y-2 leading-relaxed">
                  <li>
                    <strong className="font-medium text-charcoal">{l({ en: "Artwork", fr: "Œuvre" })}</strong>: {l({ en: "the work itself. It stays in the archive permanently.", fr: "l’œuvre elle-même. Elle demeure dans les archives." })}
                  </li>
                  <li>
                    <strong className="font-medium text-charcoal">{l({ en: "Edition", fr: "Édition" })}</strong>: {l({ en: "a specific physical interpretation: material, size and numbered run.", fr: "une interprétation physique : matériau, taille et tirage numéroté." })}
                  </li>
                  <li>
                    <strong className="font-medium text-charcoal">{l({ en: "Offer", fr: "Offre" })}</strong>: {l({ en: "the commercial terms: price, availability, territories and timing.", fr: "les conditions commerciales : prix, disponibilité, territoires et calendrier." })}
                  </li>
                </ul>
              </details>
              <div className="mt-6">
                <SourceLegend />
              </div>
            </section>
          </div>
        </div>
      </div>

      {a.slug === "the-golfer" && (
        <div className="wrap mt-28">
          <GolferExperience first="bronze" />
        </div>
      )}

      <section className="wrap mt-28 grid gap-10 md:grid-cols-12" aria-labelledby="exh">
        <h2 id="exh" className="display text-[2.2rem] md:col-span-4">
          {t("art.exhibited")}
        </h2>
        <ul className="divide-y divide-line border-y border-line text-[14px] md:col-span-8">
          {a.exhibitions.length === 0 && <li className="py-4 text-muted">{l({ en: "No exhibition history published for this work.", fr: "Aucun historique d’exposition publié pour cette œuvre." })}</li>}
          {a.exhibitions.map((e) => {
            const ex = exhibitionById(e.exhibitionId)!;
            return (
              <li key={e.exhibitionId} className="grid grid-cols-12 gap-4 py-4">
                <span className="col-span-3 text-muted">{ex.year}</span>
                <span className="col-span-9">
                  <Sourced source={e.source}>
                    <em className="display-italic text-[1.15rem]">{ex.title}</em>, {ex.venue}, {ex.city}
                  </Sourced>
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="wrap mt-28" aria-labelledby="rel">
        <div className="flex items-baseline justify-between border-t border-line pt-4">
          <h2 id="rel" className="display text-[2.2rem]">
            {t("art.related")}
          </h2>
          <Link href={`/series/${s.slug}`} className="link text-[13px]">
            {s.title}
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {related.map((r, i) => (
            <ArtworkCard key={r.slug} a={r} index={i} />
          ))}
        </div>
      </section>

      {dims && (
        <Sheet open={scaleOpen} onClose={() => setScaleOpen(false)} title={l({ en: "To scale", fr: "À l’échelle" })} wide>
          <ScaleView photo={imageMode === "official" ? a.officialImage : undefined} title={a.title} dims={dims as [number, number, number]} />
        </Sheet>
      )}
      {zoom && <ZoomViewer onClose={() => setZoom(false)} plate={a.plate} title={a.title} photo={imageMode === "official" ? a.officialImage : undefined} />}
      {enquiry && <EnquiryDialog key={enquiry.kind + (enquiry.edition ?? "")} artwork={a} open={!!enquiry} onClose={() => setEnquiry(null)} kind={enquiry.kind} priceEUR={enquiry.price} editionLabel={enquiry.edition} />}
    </div>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="grid grid-cols-3 gap-4 py-3">
      <dt className="text-muted">{k}</dt>
      <dd className="col-span-2">{v}</dd>
    </div>
  );
}

function ZoomViewer({ onClose, plate, title, photo }: { onClose: () => void; plate: Parameters<typeof ArtworkPlate>[0]["plate"]; title: string; photo?: string }) {
  const [origin, setOrigin] = useState("50% 50%");
  const [scale, setScale] = useState(1.8);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
    <div role="dialog" aria-modal="true" aria-label={`${title}, zoom`} className="fixed inset-0 z-[90] bg-soft">
      <div
        className="h-full w-full cursor-move overflow-hidden"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
        }}
        onWheel={(e) => setScale((s) => Math.min(4, Math.max(1, s - e.deltaY * 0.002)))}
      >
        <div className="h-full w-full transition-transform duration-200 ease-out" style={{ transform: `scale(${scale})`, transformOrigin: origin }}>
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt={`${title}, by Guillermo Forchino`} className="h-full w-full object-contain" />
          ) : (
            <ArtworkPlate plate={plate} title={title} slice={false} className="h-full w-full" />
          )}
        </div>
      </div>
      <div className="absolute left-4 top-4 text-[12px] text-ivory/70">Scroll to zoom · move to explore · Esc to close</div>
      <button onClick={onClose} className="absolute right-4 top-4 bg-paper p-2" aria-label="Close zoom" autoFocus>
        <X size={18} strokeWidth={1.25} />
      </button>
    </div>
  );
}
