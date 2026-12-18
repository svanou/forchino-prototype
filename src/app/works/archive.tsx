"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { allMaterials, allYears, artworks } from "@/lib/data/artworks";
import { series } from "@/lib/data/series";
import { useT } from "@/lib/i18n";
import { useDemo } from "@/lib/store";
import { ArtworkCard } from "@/components/art/ArtworkCard";
import { Sheet } from "@/components/ui/Dialog";
import { StudioExplorer } from "@/components/art/StudioExplorer";
import type { Artwork } from "@/lib/types";

type View = "grid" | "compact" | "timeline";

export function Archive() {
  const { t, l } = useT();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const favourites = useDemo((s) => s.favourites);
  const [explorer, setExplorer] = useState(false);

  const q = params.get("q") ?? "";
  const fSeries = params.get("series") ?? "";
  const fYear = params.get("year") ?? "";
  const fMaterial = params.get("material") ?? "";
  const fAvail = params.get("availability") ?? "";
  const fFav = params.get("saved") === "1";
  const view = (params.get("view") as View) || "grid";

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return artworks.filter((a) => {
      if (fSeries && a.series !== fSeries) return false;
      if (fYear && String(a.year.value) !== fYear) return false;
      if (fMaterial && !a.materials.value.includes(fMaterial)) return false;
      if (fAvail === "available" && a.availability !== "available") return false;
      if (fAvail === "unavailable" && a.availability === "available") return false;
      if (fFav && !favourites.includes(a.slug)) return false;
      if (needle) {
        const hay = [a.title, a.series, ...a.tags, ...a.materials.value, a.context.en, a.context.fr, String(a.year.value ?? "")].join(" ").toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [q, fSeries, fYear, fMaterial, fAvail, fFav, favourites]);

  const active = [fSeries, fYear, fMaterial, fAvail, fFav ? "1" : "", q].some(Boolean);

  const select = (label: string, value: string, onChange: (v: string) => void, options: [string, string][]) => (
    <label className="min-w-0">
      <span className="sr-only">{label}</span>
      <select className="field py-2 text-[14px]" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, lab]) => (
          <option key={v} value={v}>
            {lab}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className="pt-28 md:pt-36">
      <header className="wrap grid gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="eyebrow">{l({ en: "Archive · 1985 to today", fr: "Archives · de 1985 à aujourd’hui" })}</p>
          <h1 className="display mt-4 text-[clamp(3rem,8vw,7.5rem)]">{t("works.title")}</h1>
        </div>
        <div className="md:col-span-4 md:col-start-9 md:self-end">
          <p className="text-[15px] leading-relaxed text-charcoal/80">
            {l({
              en: `A curated selection of ${artworks.length} works from an archive of around 185 published entries, designed to scale to thousands. Sold and archival works remain discoverable.`,
              fr: `Une sélection de ${artworks.length} œuvres parmi environ 185 entrées publiées, pensée pour en accueillir des milliers. Les œuvres vendues ou d’archives restent consultables.`,
            })}
          </p>
          <button onClick={() => setExplorer(true)} className="link mt-5 inline-block text-[14px]">
            {l({ en: "Explore with the Studio", fr: "Explorer avec l’atelier" })}
            <span className="ml-2 text-[11px] text-muted">{l({ en: "experimental", fr: "expérimental" })}</span>
          </button>
        </div>
      </header>

      <div className="sticky top-16 z-30 mt-14 border-y border-line bg-ivory/90 backdrop-blur md:top-[4.5rem]">
        <div className="wrap grid grid-cols-2 items-center gap-x-5 gap-y-1 py-2 md:grid-cols-[minmax(0,2fr)_repeat(4,minmax(0,1fr))_auto]">
          <label className="relative col-span-2 md:col-span-1">
            <span className="sr-only">{t("works.search")}</span>
            <Search size={14} strokeWidth={1.25} className="absolute left-0 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="search"
              defaultValue={q}
              onChange={(e) => update({ q: e.target.value || null })}
              placeholder={t("works.search")}
              className="field py-2 pl-6 text-[14px]"
            />
          </label>
          {select(t("art.series"), fSeries, (v) => update({ series: v || null }), [["", t("works.allSeries")], ...series.map((s) => [s.slug, s.title] as [string, string])])}
          {select(t("art.year"), fYear, (v) => update({ year: v || null }), [["", t("works.allYears")], ...allYears().map((y) => [String(y), String(y)] as [string, string])])}
          {select(t("art.materials"), fMaterial, (v) => update({ material: v || null }), [["", t("works.allMaterials")], ...allMaterials().map((m) => [m, m] as [string, string])])}
          {select("Availability", fAvail, (v) => update({ availability: v || null }), [
            ["", t("works.allAvailability")],
            ["available", t("avail.available")],
            ["unavailable", l({ en: "Archive & collections", fr: "Archives et collections" })],
          ])}
          <div className="col-span-2 flex items-center justify-between gap-4 py-2 text-[13px] md:col-span-1 md:justify-end">
            <button onClick={() => update({ saved: fFav ? null : "1" })} aria-pressed={fFav} className={fFav ? "text-burgundy" : "text-muted hover:text-charcoal"}>
              {t("works.favourites")} ({favourites.length})
            </button>
            <div role="group" aria-label="View" className="flex gap-3">
              {(["grid", "compact", "timeline"] as View[]).map((v) => (
                <button key={v} onClick={() => update({ view: v === "grid" ? null : v })} aria-pressed={view === v} className={view === v ? "text-charcoal underline underline-offset-4" : "text-muted hover:text-charcoal"}>
                  {v === "grid" ? t("works.grid") : v === "compact" ? t("works.compact") : t("works.timeline")}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="wrap mt-8 flex items-center justify-between text-[13px] text-muted" aria-live="polite">
        <span>
          {results.length} {t("works.results")}
        </span>
        {active && (
          <button className="link text-charcoal" onClick={() => router.replace(pathname, { scroll: false })}>
            {t("works.clear")}
          </button>
        )}
      </div>

      <div className="wrap mt-10 min-h-[40vh]">
        {results.length === 0 ? (
          <div className="py-24 text-center">
            <p className="display text-[2rem]">{t("works.empty")}</p>
            <button className="link mt-6 text-[14px]" onClick={() => router.replace(pathname, { scroll: false })}>
              {t("works.clear")}
            </button>
          </div>
        ) : view === "grid" ? (
          <EditorialGrid items={results} />
        ) : view === "compact" ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
            {results.map((a, i) => (
              <ArtworkCard key={a.slug} a={a} size="sm" ratio="1/1" index={i} />
            ))}
          </div>
        ) : (
          <Timeline items={results} />
        )}
      </div>

      <Sheet open={explorer} onClose={() => setExplorer(false)} title={l({ en: "Explore with the Studio", fr: "Explorer avec l’atelier" })}>
        <StudioExplorer />
      </Sheet>
    </div>
  );
}

/** Asymmetric editorial rhythm: large / small / small, then a full-width moment. */
function EditorialGrid({ items }: { items: Artwork[] }) {
  const spans = ["md:col-span-7", "md:col-span-4 md:col-start-9 md:mt-40", "md:col-span-4 md:col-start-2", "md:col-span-5 md:col-start-7 md:mt-24", "md:col-span-6 md:col-start-4", "md:col-span-3", "md:col-span-4 md:col-start-5 md:mt-32", "md:col-span-3 md:col-start-10"];
  const ratios = ["4/3", "4/5", "4/5", "1/1", "16/10", "3/4", "4/5", "3/4"];
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 md:grid-cols-12 md:gap-y-24">
      {items.map((a, i) => (
        <div key={a.slug} className={spans[i % spans.length]}>
          <ArtworkCard a={a} ratio={ratios[i % ratios.length]} size={i % 8 === 0 ? "lg" : "md"} index={i} />
        </div>
      ))}
    </div>
  );
}

function Timeline({ items }: { items: Artwork[] }) {
  const { l } = useT();
  const groups = new Map<string, Artwork[]>();
  [...items]
    .sort((a, b) => (b.year.value ?? -1) - (a.year.value ?? -1))
    .forEach((a) => {
      const key = a.year.value && a.year.source !== "demo" ? String(a.year.value) : l({ en: "Undated in this selection", fr: "Non datées dans cette sélection" });
      groups.set(key, [...(groups.get(key) ?? []), a]);
    });
  return (
    <ol className="border-t border-line">
      {[...groups.entries()].map(([year, list]) => (
        <li key={year} className="grid gap-6 border-b border-line py-10 md:grid-cols-12">
          <h2 className="display text-[3rem] leading-none md:col-span-3">{year}</h2>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:col-span-9 lg:grid-cols-4">
            {list.map((a, i) => (
              <ArtworkCard key={a.slug} a={a} size="sm" ratio="4/5" index={i} />
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}
