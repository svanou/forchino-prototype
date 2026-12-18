import { artworks } from "./data/artworks";
import { fineArtOffer } from "./data/catalogue";
import { seriesTitle } from "./data/series";
import type { Artwork, Lang } from "./types";

/**
 * "Explore with the Studio" — a local, rule-based discovery engine.
 * It only ever returns entries from the structured catalogue and only states
 * facts present in that data. No language model is called.
 */

const INTENTS: { words: string[]; tags: string[]; label: { en: string; fr: string } }[] = [
  { words: ["golf", "golfer", "golfeur", "putt", "fairway", "green"], tags: ["golf"], label: { en: "golf", fr: "le golf" } },
  { words: ["bronze", "metal", "métal", "patina", "patine"], tags: ["bronze"], label: { en: "bronze", fr: "le bronze" } },
  { words: ["family", "famille", "child", "children", "enfant", "parent", "relationship", "relationships", "relation"], tags: ["family", "family relationships", "child", "group portrait"], label: { en: "family and relationships", fr: "la famille et les liens" } },
  { words: ["wine", "vin", "sommelier", "gastronomy", "drink"], tags: ["wine", "gastronomy"], label: { en: "wine and the table", fr: "le vin et la table" } },
  { words: ["music", "musique", "musician", "musicien", "guitar", "saxophone"], tags: ["music"], label: { en: "music", fr: "la musique" } },
  { words: ["car", "voiture", "taxi", "vehicle", "véhicule", "cart"], tags: ["vehicle"], label: { en: "vehicles", fr: "les véhicules" } },
  { words: ["sport", "sports", "athlete", "baseball", "padel", "tennis"], tags: ["sport"], label: { en: "sport", fr: "le sport" } },
  { words: ["climate", "climat", "environment", "environnement", "ecology", "écologie", "heat", "chaleur"], tags: ["climate", "environment"], label: { en: "the environment", fr: "l’environnement" } },
  { words: ["old", "age", "vieillesse", "illness", "maladie", "care"], tags: ["old age", "illness", "care"], label: { en: "old age and care", fr: "la vieillesse et le soin" } },
  { words: ["early", "papier", "papier-mâché", "1980s", "débuts"], tags: ["papier-mâché", "early work"], label: { en: "the early papier-mâché work", fr: "le papier mâché des débuts" } },
  { words: ["summer", "été", "pool", "piscine", "water", "leisure", "loisir"], tags: ["leisure", "summer"], label: { en: "leisure", fr: "le loisir" } },
  { words: ["portrait", "single", "seul", "figure"], tags: ["portrait", "single figure"], label: { en: "single figures and portraits", fr: "les figures seules et portraits" } },
];

export interface ExploreResult {
  intro: string;
  works: { artwork: Artwork; reason: string; priceEUR?: number }[];
  note?: string;
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export function explore(query: string, lang: Lang): ExploreResult {
  const q = norm(query);
  const tokens = q.split(/[^a-z0-9-]+/).filter(Boolean);
  const fr = lang === "fr";
  const wantsAvailable = /(available|disponible|buy|acheter|acquire|acqu|collect|gift|cadeau|offrir)/.test(q);
  const wantsGift = /(gift|cadeau|offrir|present)/.test(q);
  const budget = q.match(/(?:under|below|moins de|max|budget)\s*€?\s*([\d\s.,]+)k?/);
  const budgetEUR = budget ? parseFloat(budget[1].replace(/[\s.,]/g, "")) * (/k\b/.test(q) ? 1000 : 1) : null;

  const matched = INTENTS.filter((i) => i.words.some((w) => tokens.includes(norm(w)) || q.includes(norm(w))));
  let pool = artworks.map((a) => {
    const tagHits = matched.filter((m) => m.tags.some((t) => a.tags.includes(t) || a.materials.value.map(norm).includes(norm(t))));
    const titleHit = tokens.some((t) => t.length > 3 && norm(a.title).includes(t));
    const seriesHit = tokens.some((t) => t.length > 3 && norm(seriesTitle(a.series)).includes(t));
    return { a, score: tagHits.length * 3 + (titleHit ? 4 : 0) + (seriesHit ? 2 : 0), tagHits };
  });

  if (matched.length || pool.some((p) => p.score > 0)) pool = pool.filter((p) => p.score > 0);
  else if (!wantsAvailable) return {
    intro: fr
      ? "Je n’ai pas trouvé de correspondance dans le catalogue. Essayez un thème (golf, famille, vin, musique), un matériau (bronze, résine) ou une série."
      : "I could not find a match in the catalogue. Try a theme (golf, family, wine, music), a material (bronze, resin) or a series.",
    works: [],
  };

  if (wantsAvailable) pool = pool.filter((p) => p.a.availability === "available");
  const withPrice = pool.map((p) => ({ ...p, price: fineArtOffer(p.a.slug)?.priceEUR }));
  let list = withPrice;
  if (budgetEUR) list = list.filter((p) => p.price !== undefined && p.price <= budgetEUR);
  if (wantsGift) list = list.sort((x, y) => (x.price ?? 1e9) - (y.price ?? 1e9));
  else list = list.sort((x, y) => y.score - x.score || (y.a.year.value ?? 0) - (x.a.year.value ?? 0));

  const works = list.slice(0, 6).map((p) => {
    const bits: string[] = [];
    if (p.tagHits.length) bits.push(fr ? `lié à ${p.tagHits.map((t) => t.label.fr).join(", ")}` : `relates to ${p.tagHits.map((t) => t.label.en).join(", ")}`);
    bits.push(seriesTitle(p.a.series));
    if (p.a.year.value && p.a.year.source === "verified") bits.push(String(p.a.year.value));
    if (p.a.materials.value.includes("Bronze")) bits.push("bronze");
    return { artwork: p.a, reason: bits.join(" · "), priceEUR: p.a.availability === "available" ? p.price : undefined };
  });

  const topics = matched.map((m) => (fr ? m.label.fr : m.label.en));
  const intro = works.length
    ? fr
      ? `${works.length} œuvre${works.length > 1 ? "s" : ""} du catalogue${topics.length ? ` autour de ${topics.join(" et ")}` : ""}${wantsAvailable ? ", actuellement disponibles" : ""}.`
      : `${works.length} work${works.length > 1 ? "s" : ""} from the catalogue${topics.length ? ` around ${topics.join(" and ")}` : ""}${wantsAvailable ? ", currently available" : ""}.`
    : fr
      ? "Aucune œuvre disponible ne correspond à cette demande. Les œuvres des archives restent consultables."
      : "No available work matches this request. Archive works remain discoverable.";

  const note = wantsGift
    ? fr
      ? "Pour un cadeau, un conseiller peut aussi vous présenter des éditions plus accessibles. Classement par prix croissant."
      : "For a gift, an advisor can also introduce more accessible editions. Sorted by price, lowest first."
    : undefined;
  return { intro, works, note };
}

export const EXAMPLE_PROMPTS = {
  en: ["Show me sculptures related to golf.", "I am interested in bronze pieces.", "Which works explore family relationships?", "I am looking for a gift for a collector."],
  fr: ["Montrez-moi les sculptures liées au golf.", "Je m’intéresse aux pièces en bronze.", "Quelles œuvres parlent des liens familiaux ?", "Je cherche un cadeau pour un collectionneur."],
};
