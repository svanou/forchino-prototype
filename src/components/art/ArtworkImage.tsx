"use client";

import { useState } from "react";
import type { PlateStyle } from "@/lib/types";
import { ArtworkPlate, type PlateCrop } from "./ArtworkPlate";
import { useT } from "@/lib/i18n";
import { artworks } from "@/lib/data/artworks";

/** Plates shared by reference with an artwork resolve to that artwork's published photo. */
const PHOTO_BY_PLATE = new Map<PlateStyle, string>(
  artworks.filter((a) => a.officialImage).map((a) => [a.plate, a.officialImage!]),
);

const MODE = process.env.NEXT_PUBLIC_IMAGE_MODE === "concept" ? "concept" : "official";

/** Photographic equivalents of the plate crops: zoom into the published photo. */
const PHOTO_CROP: Record<PlateCrop, { objectPosition: string; transform?: string; transformOrigin?: string }> = {
  full: { objectPosition: "50% 50%" },
  wide: { objectPosition: "50% 40%" },
  head: { objectPosition: "50% 20%", transform: "scale(1.9)", transformOrigin: "50% 18%" },
  middle: { objectPosition: "50% 50%", transform: "scale(1.9)", transformOrigin: "50% 50%" },
  base: { objectPosition: "50% 85%", transform: "scale(1.7)", transformOrigin: "50% 88%" },
};

/**
 * Renders artwork imagery. Default: the artist's published photograph (hot-linked
 * from forchino.com, not re-hosted), falling back to the concept plate on error or
 * when no photo is published. NEXT_PUBLIC_IMAGE_MODE=concept forces the plates.
 */
export function ArtworkImage({
  plate,
  title,
  officialImage,
  crop = "full",
  ratio = "4/5",
  className = "",
  seed = 0,
  label = true,
  priority = false,
}: {
  plate: PlateStyle;
  title: string;
  officialImage?: string;
  crop?: PlateCrop;
  ratio?: string;
  className?: string;
  seed?: number;
  label?: boolean;
  priority?: boolean;
}) {
  const { t } = useT();
  const [failed, setFailed] = useState(false);
  const src = officialImage ?? PHOTO_BY_PLATE.get(plate) ?? plate.photo;
  const useOfficial = MODE === "official" && !!src && !failed;
  return (
    <div className={`relative overflow-hidden bg-line ${className}`} style={{ aspectRatio: ratio }}>
      {useOfficial ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={`${title}, by Guillermo Forchino`}
          className="absolute inset-0 h-full w-full object-cover"
          style={PHOTO_CROP[crop]}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <ArtworkPlate plate={plate} title={title} crop={crop} seed={seed} className="absolute inset-0 h-full w-full" />
      )}
      {label && (
        <span className="pointer-events-none absolute bottom-2 left-2 bg-paper/80 px-1.5 py-0.5 text-[10px] tracking-wide text-muted backdrop-blur-[2px]">
          {useOfficial ? "© Guillermo Forchino · forchino.com" : t("conceptPlate")}
        </span>
      )}
    </div>
  );
}

export const imageMode = MODE;
