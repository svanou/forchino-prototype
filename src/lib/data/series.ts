import type { Series, SeriesSlug } from "../types";

/** Summaries paraphrase the series descriptions published on forchino.com. */
export const series: Series[] = [
  {
    slug: "comoedia-mundi",
    title: "Comœdia Mundi",
    started: { value: "1990s", source: "verified" },
    approxWorks: { value: 150, source: "verified" },
    summary: {
      en: "Figures cast as players in an everyday Divine Comedy. The scenes make us smile, and quietly hold up a mirror to our own contradictions.",
      fr: "Des figures, acteurs d’une Divine Comédie du quotidien. Les scènes font sourire, et nous renvoient discrètement à nos propres contradictions.",
    },
    mood: { en: "Sunlit, generous, theatrical.", fr: "Solaire, généreuse, théâtrale." },
    palette: { bg: "#EDE6D9", ink: "#191918", accent: "#927656" },
    layout: "grand",
  },
  {
    slug: "me-ne-frego",
    title: "Me ne frego",
    started: { value: "2016", source: "verified" },
    approxWorks: { value: 2, source: "demo" },
    summary: {
      en: "Named after an Italian expression for “I don’t give a damn”. Characters carry on, untroubled, in the middle of an ecological disaster: a satire of a humanity drifting towards ecocide.",
      fr: "D’après une expression italienne signifiant « je m’en fiche ». Des personnages imperturbables au cœur d’un désastre écologique : une satire d’une humanité qui glisse vers l’écocide.",
    },
    mood: { en: "Heat, glare, indifference.", fr: "Chaleur, éblouissement, indifférence." },
    palette: { bg: "#E9DCCB", ink: "#2A1E16", accent: "#B4532A" },
    layout: "split",
  },
  {
    slug: "la-mirada-negada",
    title: "La mirada negada",
    started: { value: "2017", source: "verified" },
    approxWorks: { value: 4, source: "verified" },
    summary: {
      en: "On the choice not to look: at old age, illness, death and the wounds of the past.",
      fr: "Sur le choix de ne pas regarder : la vieillesse, la maladie, la mort et les blessures du passé.",
    },
    mood: { en: "Hushed, tender, unflinching.", fr: "Feutrée, tendre, sans détour." },
    palette: { bg: "#E4E1DB", ink: "#2B2A28", accent: "#702D32" },
    layout: "quiet",
  },
  {
    slug: "ajustes",
    title: "Ajustes",
    started: { value: "2025–26", source: "verified" },
    approxWorks: { value: 0, source: "demo" },
    summary: {
      en: "Everyday objects mutilated by a chainsaw: budget cuts taken to their logical extreme. No human figures appear.",
      fr: "Des objets du quotidien mutilés à la tronçonneuse : les coupes budgétaires poussées jusqu’à leur extrême logique. Aucune figure humaine.",
    },
    mood: { en: "Cut, absent, structural.", fr: "Coupée, absente, structurelle." },
    palette: { bg: "#DCDAD5", ink: "#151515", accent: "#5E5A52" },
    layout: "stark",
  },
  {
    slug: "desafinados",
    title: "Desafinados",
    started: { value: "1985", source: "verified" },
    approxWorks: { value: 40, source: "verified" },
    summary: {
      en: "Inspired by visits to psychiatric hospitals in Rosario. Papier-mâché figures that speak of confinement, isolation and institutional violence.",
      fr: "Inspirée de visites dans des hôpitaux psychiatriques de Rosario. Des figures en papier mâché qui disent l’enfermement, l’isolement et la violence institutionnelle.",
    },
    mood: { en: "Raw, earthen, urgent.", fr: "Brute, terreuse, urgente." },
    palette: { bg: "#D9D0C3", ink: "#211C17", accent: "#6B5A45" },
    layout: "raw",
  },
];

export const seriesBySlug = (slug: string) => series.find((s) => s.slug === slug);
export const seriesTitle = (slug: SeriesSlug) => seriesBySlug(slug)?.title ?? slug;
