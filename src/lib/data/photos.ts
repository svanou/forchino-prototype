/**
 * Photographs published on forchino.com, hot-linked (not re-hosted) and credited.
 * Used where a view has no single artwork: studio, exhibition, series covers.
 */
const A = "https://cdn.prod.website-files.com/6ad245203bc035a635b6ad67/";
const B = "https://cdn.prod.website-files.com/6a7d70e64a34aa1abbdca639/";

export const photos = {
  /** Guillermo Forchino at his workbench (forchino.com/en/about). */
  studio: A + "6ae60807064237583a82a47c_1IMBonCYqyNjQyyRFCdeXfvnlV34IQzVU%3Dw2400.jpeg",
  /** Guillermo Forchino in his workshop, holding a white sculpted figure. */
  portrait: B + "6abcdf174ad5ca4ebdf82620_Guillermo-forchino-about.avif",
  /** Noi, I Grotteschi key visual (forchino.com/en/exhibition). */
  exhibitionVisual: A + "6ae6083857efad4bd374359c_1qRfVIBHUiQw6lXzWtJ615fvVRwInd2_0%3Dw2400.jpeg",
  /** Inside Galerie Joseph, Paris, during Noi, I Grotteschi. */
  gallery: B + "6abce06637707edf9946093e_forchino-inside-the-gallery.avif",
  /** Two men walking through Galerie Joseph. */
  galleryWalk: B + "6ab2c4a866e4a429707984af_forchino-business-card.avif",
  /** Collections cover: a racing car from Comœdia Mundi. */
  collections: A + "6ada5bdee3b5919e7a1a10bd_07b870e5-7387-4b84-844c-38edb525916b.jpeg",
  /** Archive cover: white figures on a bench. */
  archive: A + "6ada5bfe5c9f76eb5a9157a5_1923f46a-c232-40a7-93da-84a50f03b447.jpeg",
  /** "Guillermo Forchino's world" gallery. */
  boxedFigure: B + "6abce89f5eec0f9123b82cd2_forchino-flying-1.avif",
  benchFigures: B + "6abce8a9d40d88bdd91bd756_forchino-flying-2.avif",
  luggageCar: B + "6abce8b44b762cada2b97b03_forchino-flying-3.avif",
  swing: B + "6abce8bfa32dda474aecb7f0_forchino-flying-4.avif",
  /** Second published photograph of The Golfer (2024 card). */
  golferAlt: A + "6ad89b0727b5e249cb0a7292_download.webp",
  wineTaster: A + "6ad89bbc7b64ac044b3030bd_download.webp",
  scream: A + "6ad89bbc7b64ac044b3030a7_download.webp",
  golfer: A + "6aeb315dd13f596bd3049578_kopie-van-4l4a4494-editar-2.webp",
} as const;

/** Six studio views of The Golfer (painted version, archive 2024), ordered around the piece. */
const G = "https://cdn.prod.website-files.com/6ad245203bc035a635b6ad67/";
export const golferViews = [
  G + "6ad89b0727b5e249cb0a7292_download.webp",
  G + "6ad89b0827b5e249cb0a72b6_download.webp",
  G + "6ad89b0827b5e249cb0a729f_download.webp",
  G + "6ad89b0827b5e249cb0a72a2_download.webp",
  G + "6ad89b0827b5e249cb0a72b3_download.webp",
  G + "6ad89b0827b5e249cb0a72b0_download.webp",
];
/** Published photograph of the bronze (2026) on the shop page. */
export const golferBronze = G + "6aeb3366961e39d256192df1_6aeb32f4cc59dc1346963933_guillermo-forchino-the-golfer-bronze-sculpture-01.webp";
