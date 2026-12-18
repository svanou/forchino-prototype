"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import type { Artwork } from "@/lib/types";
import { useT } from "@/lib/i18n";
import { seriesTitle } from "@/lib/data/series";
import { useDemo } from "@/lib/store";
import { track } from "@/lib/analytics";
import { ArtworkImage } from "./ArtworkImage";

export function AvailabilityLabel({ a }: { a: Artwork }) {
  const { t } = useT();
  const map = { available: t("avail.available"), enquiry: t("avail.enquiry"), sold: t("avail.sold"), archive: t("avail.archive") };
  return (
    <span className="inline-flex items-center gap-1.5">
      {a.availability === "available" && <span className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden />}
      {map[a.availability]}
    </span>
  );
}

export function SaveButton({ slug, title, className = "" }: { slug: string; title: string; className?: string }) {
  const { t } = useT();
  const saved = useDemo((s) => s.favourites.includes(slug));
  const toggle = useDemo((s) => s.toggleFavourite);
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        const now = toggle(slug);
        if (now) track("save_artwork", { item_id: slug, item_name: title });
      }}
      aria-pressed={saved}
      aria-label={`${saved ? t("art.saved") : t("art.save")}: ${title}`}
      className={`inline-flex items-center gap-1.5 ${className}`}
    >
      <Heart size={15} strokeWidth={1.25} className={saved ? "fill-burgundy text-burgundy" : ""} />
    </button>
  );
}

export function ArtworkCard({ a, ratio = "4/5", size = "md", index = 0 }: { a: Artwork; ratio?: string; size?: "sm" | "md" | "lg"; index?: number }) {
  return (
    <article className="group relative">
      <Link href={`/works/${a.slug}`} className="block" data-cursor="view">
        <div className="overflow-hidden">
          <div className="transition-[transform,filter] duration-[1.6s] ease-[var(--ease-gallery)] group-hover:scale-[1.045] group-hover:brightness-[1.03]">
            <ArtworkImage plate={a.plate} title={a.title} officialImage={a.officialImage} ratio={ratio} seed={index} label={size !== "sm"} />
          </div>
        </div>
        <div className={`mt-3 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4 ${size === "sm" ? "text-[12px]" : "text-[13px]"}`}>
          <div className="min-w-0">
            <h3 className={`display truncate ${size === "lg" ? "text-[1.9rem]" : size === "sm" ? "text-[1.15rem]" : "text-[1.5rem]"} leading-tight`}>{a.title}</h3>
            <span aria-hidden className="mt-1 block h-px w-full origin-left scale-x-0 bg-[#bf8f3a] transition-transform duration-700 ease-[var(--ease-gallery)] group-hover:scale-x-100" />
            <p className="mt-1 text-muted">
              {seriesTitle(a.series)}
              {a.year.value ? `, ${a.year.value}` : ""}
            </p>
          </div>
          {size !== "sm" && (
            <p className="shrink-0 text-muted sm:pt-1.5">
              <AvailabilityLabel a={a} />
            </p>
          )}
        </div>
      </Link>
      <SaveButton slug={a.slug} title={a.title} className="absolute right-2 top-2 bg-paper/85 p-2 opacity-100 backdrop-blur transition-opacity md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100 [&[aria-pressed=true]]:opacity-100" />
    </article>
  );
}
