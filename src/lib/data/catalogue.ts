import { photos } from "./photos";
import type { Edition, Offer, Product, Release } from "../types";
import { artworkBySlug } from "./artworks";

/**
 * Fine-art prices are the prices listed on the artist's shop at the time of research.
 * Edition runs and dimensions are not published and are demonstration values.
 */
const fineArt: { slug: string; price: number; material: string; run: number; remaining: number }[] = [
  { slug: "pool-party", price: 11500, material: "Painted resin", run: 8, remaining: 2 },
  { slug: "nina", price: 12500, material: "Painted resin", run: 8, remaining: 3 },
  { slug: "the-musicians", price: 12500, material: "Painted resin", run: 8, remaining: 1 },
  { slug: "enzo-ii", price: 12500, material: "Painted resin", run: 8, remaining: 2 },
  { slug: "eli", price: 12500, material: "Painted resin", run: 8, remaining: 4 },
  { slug: "the-putter", price: 18500, material: "Painted resin", run: 8, remaining: 3 },
  { slug: "the-golfer", price: 19500, material: "Painted resin", run: 8, remaining: 2 },
  { slug: "the-golf-cart", price: 38500, material: "Painted resin and metal", run: 8, remaining: 1 },
  { slug: "enzo-ii-bronze", price: 39500, material: "Bronze, patina", run: 8, remaining: 2 },
];

export const editions: Edition[] = [
  ...fineArt.map<Edition>((f) => ({
    id: `ed-${f.slug}`,
    artworkSlug: f.slug,
    label: { en: `Gallery edition · ${f.material}`, fr: `Édition galerie · ${f.material}` },
    material: f.material,
    size: { value: f.run, source: "demo" },
    dimensionsCm: artworkBySlug(f.slug)?.dimensionsCm ?? { value: null, source: "demo" },
    numbering: `Numbered 1/${f.run} to ${f.run}/${f.run}, signed`,
    source: "demo",
  })),
  {
    id: "ed-the-golfer-studio-01",
    artworkSlug: "the-golfer",
    label: { en: "Studio Edition No. 01 · Cast resin, hand-finished", fr: "Studio Edition No. 01 · Résine coulée, finition main" },
    material: "Cast resin, hand-finished",
    size: { value: 100, source: "demo" },
    dimensionsCm: { value: [24, 14, 12], source: "demo" },
    numbering: "Individually numbered 1/100 to 100/100",
    source: "demo",
  },
];

export const offers: Offer[] = [
  ...fineArt.map<Offer>((f) => ({
    id: `of-${f.slug}`,
    editionId: `ed-${f.slug}`,
    channel: "enquiry",
    priceEUR: f.price,
    priceSource: "listed",
    territories: "worldwide",
    available: f.remaining,
  })),
  {
    id: "of-the-golfer-studio-01",
    editionId: "ed-the-golfer-studio-01",
    channel: "release",
    priceEUR: 950,
    priceSource: "demo",
    territories: "worldwide",
    available: 100,
    perCollectorLimit: 1,
    opensAt: "2027-03-12T17:00:00+01:00",
  },
];

export const fineArtOffer = (slug: string) => offers.find((o) => o.id === `of-${slug}`);
export const editionsFor = (slug: string) => editions.filter((e) => e.artworkSlug === slug);
export const offerForEdition = (editionId: string) => offers.find((o) => o.editionId === editionId);

export const studioEdition: Release = {
  slug: "the-golfer-studio-edition-01",
  title: "The Golfer — Studio Edition No. 01",
  artworkSlug: "the-golfer",
  editionSize: 100,
  priceEUR: 950,
  perCollectorLimit: 1,
  earlyAccess: true,
  announceAt: "2027-02-12T10:00:00+01:00",
  privateAt: "2027-03-11T17:00:00+01:00",
  publicAt: "2027-03-12T17:00:00+01:00",
  status: "scheduled",
  demo: true,
  dimensionsCm: [24, 14, 12],
  material: "Cast resin, hand-finished in the Paris studio",
};

/** Collectible objects: a speculative category, entirely demonstration. */
export const objects: Product[] = [
  {
    id: "obj-catalogue",
    kind: "object",
    title: "Comœdia Mundi — The Book",
    subtitle: { en: "Clothbound catalogue, 240 pages", fr: "Catalogue relié toile, 240 pages" },
    offerId: "of-obj-catalogue",
    priceEUR: 85,
    speculative: true,
    plate: { motif: "object", bg: "#E9E2D3", body: "#702D32", skin: "#E8B998", accent: "#C9A86A", photo: photos.collections },
  },
  {
    id: "obj-poster",
    kind: "object",
    title: "Noi, I Grotteschi — Exhibition Print",
    subtitle: { en: "Archival print, 50 × 70 cm", fr: "Tirage d’art, 50 × 70 cm" },
    offerId: "of-obj-poster",
    priceEUR: 120,
    speculative: true,
    plate: { motif: "object", bg: "#ECE6DA", body: "#191918", skin: "#E8B998", accent: "#927656", photo: photos.exhibitionVisual },
  },
  {
    id: "obj-miniature",
    kind: "object",
    title: "The Wine Taster — Miniature",
    subtitle: { en: "Studio miniature, 12 cm, unnumbered", fr: "Miniature d’atelier, 12 cm, non numérotée" },
    offerId: "of-obj-miniature",
    priceEUR: 380,
    speculative: true,
    plate: { motif: "wine", bg: "#EAE4D9", body: "#702D32", skin: "#E8B998", accent: "#C9A86A", photo: photos.wineTaster },
  },
];

export const objectById = (id: string) => objects.find((o) => o.id === id);

export const studioEditionProduct: Product = {
  id: "prd-golfer-studio-01",
  kind: "edition",
  title: "The Golfer — Studio Edition No. 01",
  subtitle: { en: "Cast resin, hand-finished · 1 of 100", fr: "Résine coulée, finition main · 1 sur 100" },
  artworkSlug: "the-golfer",
  offerId: "of-the-golfer-studio-01",
  priceEUR: 950,
  plate: { motif: "golfer", bg: "#E9E2D3", body: "#3E5E4A", skin: "#E8B998", accent: "#C9A86A", photo: photos.golfer },
};

export const productById = (id: string): Product | undefined =>
  id === studioEditionProduct.id ? studioEditionProduct : objectById(id);
