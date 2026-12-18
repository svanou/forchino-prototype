import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { studioEdition } from "@/lib/data/catalogue";
import { ReleaseView } from "./release-view";

export function generateStaticParams() {
  return [{ slug: studioEdition.slug }];
}

export const metadata: Metadata = {
  title: "The Golfer — Studio Edition No. 01",
  description: "A fictional limited edition release, designed as a demonstration of a direct-to-collector drop. 100 numbered pieces.",
};

export default async function Page({ params }: PageProps<"/releases/[slug]">) {
  const { slug } = await params;
  if (slug !== studioEdition.slug) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: studioEdition.title,
    description: "Fictional demonstration product. Cast resin, hand-finished. Edition of 100.",
    brand: { "@type": "Brand", name: "Guillermo Forchino (concept)" },
    offers: { "@type": "Offer", price: studioEdition.priceEUR, priceCurrency: "EUR" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ReleaseView />
    </>
  );
}
