import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { artworkBySlug, artworks } from "@/lib/data/artworks";
import { fineArtOffer } from "@/lib/data/catalogue";
import { seriesTitle } from "@/lib/data/series";
import { ArtworkDetail } from "./detail";

export function generateStaticParams() {
  return artworks.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = artworkBySlug(slug);
  if (!a) return {};
  return { title: `${a.title} — ${seriesTitle(a.series)}`, description: a.context.en };
}

export default async function Page({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const a = artworkBySlug(slug);
  if (!a) notFound();
  const offer = fineArtOffer(a.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": offer ? ["VisualArtwork", "Product"] : "VisualArtwork",
    name: a.title,
    creator: { "@type": "Person", name: "Guillermo Forchino" },
    artform: "Sculpture",
    artMedium: a.materials.value.join(", "),
    dateCreated: a.year.value ?? undefined,
    isPartOf: seriesTitle(a.series),
    ...(offer && a.availability === "available"
      ? { offers: { "@type": "Offer", price: offer.priceEUR, priceCurrency: "EUR", availability: "https://schema.org/InStock" } }
      : {}),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArtworkDetail slug={slug} />
    </>
  );
}
