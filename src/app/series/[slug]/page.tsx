import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { series, seriesBySlug } from "@/lib/data/series";
import { SeriesView } from "./series-view";

export function generateStaticParams() {
  return series.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/series/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = seriesBySlug(slug);
  return s ? { title: s.title, description: s.summary.en } : {};
}

export default async function Page({ params }: PageProps<"/series/[slug]">) {
  const { slug } = await params;
  if (!seriesBySlug(slug)) notFound();
  return <SeriesView slug={slug} />;
}
