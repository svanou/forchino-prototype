"use client";

import { useState } from "react";
import type { PlateStyle } from "@/lib/types";
import { ArtworkPlate, type PlateCrop } from "./ArtworkPlate";
import { useT } from "@/lib/i18n";

const MODE = process.env.NEXT_PUBLIC_IMAGE_MODE === "official" ? "official" : "concept";

/**
 * Renders artwork imagery. Default: original concept plate.
 * With NEXT_PUBLIC_IMAGE_MODE=official and a published image URL, it shows the
 * artist's photograph (hot-linked, not re-hosted) and falls back to the plate on error.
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
  const useOfficial = MODE === "official" && officialImage && !failed && crop === "full";
  return (
    <div className={`relative overflow-hidden bg-line ${className}`} style={{ aspectRatio: ratio }}>
      {useOfficial ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={officialImage}
          alt={`${title}, by Guillermo Forchino`}
          className="absolute inset-0 h-full w-full object-cover"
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
