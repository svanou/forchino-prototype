import type { Source } from "@/lib/types";

type L = { en: string; fr: string };

/**
 * Art&Co / THMG facts, taken from thehonourablemerchantsgroup.com and the project brief.
 * "verified" = published by THMG; "brief" = stated in the recruitment brief; "concept" = this prototype's framing.
 */
export const artandco = {
  founder: {
    name: "François-Henri Bennahmias",
    photo: "https://thehonourablemerchantsgroup.com/wp-content/uploads/2025/10/FB110090BD2b-1024x1024.jpg",
    facts: [
      { en: "Born in Paris in 1964; first a professional athlete.", fr: "Né à Paris en 1964 ; d’abord sportif professionnel." },
      { en: "Fashion years with Giorgio Armani and Gianfranco Ferré.", fr: "Des années dans la mode avec Giorgio Armani et Gianfranco Ferré." },
      { en: "Joined Audemars Piguet in 1994, CEO from 2013. THMG reports turnover rising from CHF 500 million to over CHF 2 billion, with a shift to direct distribution and the AP Houses.", fr: "Entre chez Audemars Piguet en 1994, PDG dès 2013. THMG indique un chiffre d’affaires passé de 500 millions à plus de 2 milliards de CHF, avec un virage vers la distribution directe et les AP Houses." },
      { en: "Launched The Honourable Merchants Group in September 2025.", fr: "Lance The Honourable Merchants Group en septembre 2025." },
    ] as L[],
    source: "verified" as Source,
  },
  group: {
    name: "The Honourable Merchants Group",
    url: "https://thehonourablemerchantsgroup.com/",
    location: "Eysins, Switzerland",
    summary: {
      en: "A holding built around a constellation of companies, each representing a distinct sector of the luxury industry, bound by a shared code of conduct.",
      fr: "Une holding construite autour d’une constellation de sociétés, chacune représentant un secteur distinct du luxe, liées par un code de conduite commun.",
    },
    constellation: [
      { name: "Avalon", sector: { en: "Services", fr: "Services" } },
      { name: "Viiala", sector: { en: "Lifestyle", fr: "Art de vivre" } },
      { name: "N3W5", sector: { en: "Watchmaking", fr: "Horlogerie" } },
      { name: "Art&Co", sector: { en: "Art", fr: "Art" } },
    ],
  },
  /** Art & Co SA, from the Swiss commercial register (FOSC 25 Aug 2026, via Moneyhouse). */
  company: {
    rows: [
      [{ en: "Company", fr: "Raison sociale" }, { en: "Art & Co SA", fr: "Art & Co SA" }],
      [{ en: "Seat", fr: "Siège" }, { en: "Eysins, canton of Vaud, Switzerland", fr: "Eysins, canton de Vaud, Suisse" }],
      [{ en: "Registered", fr: "Inscription" }, { en: "August 2026", fr: "Août 2026" }],
      [{ en: "Share capital", fr: "Capital-actions" }, { en: "CHF 100,000, fully paid", fr: "100 000 CHF, entièrement libéré" }],
    ] as [L, L][],
    purpose: {
      en: "Acquisition, management, promotion, intermediation, marketing and sale of works and objects on behalf of artists or third parties, and advice on and management of intellectual property rights.",
      fr: "Acquisition, gestion, promotion, intermédiation, commercialisation et vente d’œuvres et d’objets pour le compte d’artistes ou de tiers, conseil et gestion de droits de propriété intellectuelle.",
    },
    source: "https://www.moneyhouse.ch/fr/company/art-co-sa-14394665481",
  },
  people: [
    { name: "François-Henri Bennahmias", role: { en: "Founder and CEO of THMG · director of Art & Co SA", fr: "Fondateur et PDG de THMG · administrateur d’Art & Co SA" } },
    { name: "Benoit Cossin", role: { en: "CEO of the Art&Co division since November 2026 (per his LinkedIn profile)", fr: "CEO de la division Art&Co depuis novembre 2026 (selon son profil LinkedIn)" } },
  ],
  /** Themes from Bennahmias's interview, Art & Marché, B SMART, 3 November 2026. Paraphrased, not quoted. */
  interview: {
    url: "https://www.bsmart.fr/video/35728-art-et-marche-03-novembre-2026",
    themes: [
      { en: "He looks at the project as a collector first.", fr: "Il aborde le projet d’abord en collectionneur." },
      { en: "The public knows only part of Forchino’s work; the darker, engaged series deserve to be seen too.", fr: "Le public ne connaît qu’une partie de l’œuvre de Forchino ; les séries plus sombres et engagées méritent aussi d’être vues." },
      { en: "Controlling volumes is part of rarity.", fr: "La maîtrise des volumes participe à la rareté." },
      { en: "Recognition, transmission and a place in institutional collections matter as much as sales.", fr: "Reconnaissance, transmission et entrée dans des collections institutionnelles comptent autant que les ventes." },
      { en: "Bring the artist and the collector closer together.", fr: "Rapprocher l’artiste et le collectionneur." },
      { en: "Too many artists depend on galleries alone; they need a lasting channel of their own.", fr: "Trop d’artistes dépendent des seules galeries ; ils ont besoin d’un canal durable qui leur appartienne." },
    ] as L[],
  },
  timeline: [
    { when: { en: "Sept 2025", fr: "Sept. 2025" }, what: { en: "The Honourable Merchants Group launches.", fr: "Lancement de The Honourable Merchants Group." } },
    { when: { en: "Mar–Aug 2026", fr: "Mars–août 2026" }, what: { en: "“Guillermo Forchino” trademarks filed in Switzerland, then internationally, covering online retail of works and objects.", fr: "Dépôt des marques « Guillermo Forchino » en Suisse puis à l’international, couvrant la vente en ligne d’œuvres et d’objets." } },
    { when: { en: "Aug 2026", fr: "Août 2026" }, what: { en: "Art & Co SA is registered in Eysins.", fr: "Inscription d’Art & Co SA à Eysins." } },
    { when: { en: "3 Nov 2026", fr: "3 nov. 2026" }, what: { en: "Bennahmias presents his art strategy and his support for Forchino on B SMART.", fr: "Bennahmias présente sa stratégie artistique et son accompagnement de Forchino sur B SMART." } },
    { when: { en: "6–29 Nov 2026", fr: "6–29 nov. 2026" }, what: { en: "Noi, I Grotteschi at Galerie Joseph, Paris: 124 sculptures across four decades.", fr: "Noi, I Grotteschi à la Galerie Joseph, Paris : 124 sculptures sur quatre décennies." } },
  ] as { when: L; what: L }[],
  /** THMG's published line on art. */
  creed: { en: "Art cannot be managed. It must be supported.", fr: "L’art ne se gère pas. Il se soutient." },
  mission: {
    en: "Empower artists to focus on what matters most, their creativity and legacy, by supporting the management and development of their activities.",
    fr: "Permettre aux artistes de se concentrer sur l’essentiel, leur création et leur héritage, en soutenant la gestion et le développement de leurs activités.",
  },
  /** What the platform gives an artist (from the brief). */
  pillars: [
    { title: { en: "Legacy", fr: "Héritage" }, text: { en: "Preserve and tell decades of work: archive, stories, exhibitions, provenance.", fr: "Préserver et raconter des décennies d’œuvre : archives, récits, expositions, provenance." } },
    { title: { en: "Collectors", fr: "Collectionneurs" }, text: { en: "A direct, lasting relationship with collectors worldwide, from first visit to resale.", fr: "Une relation directe et durable avec les collectionneurs du monde entier, de la première visite à la revente." } },
    { title: { en: "Editions", fr: "Éditions" }, text: { en: "Limited releases at chosen moments, with fair allocation the artist controls.", fr: "Des éditions limitées aux moments choisis, avec une attribution équitable maîtrisée par l’artiste." } },
    { title: { en: "Commerce", fr: "Commerce" }, text: { en: "Sell works and objects internationally: currencies, taxes, white-glove logistics.", fr: "Vendre œuvres et objets à l’international : devises, taxes, logistique gants blancs." } },
    { title: { en: "Scarcity", fr: "Rareté" }, text: { en: "Keep control over scarcity, distribution and positioning, like a maison.", fr: "Garder la maîtrise de la rareté, de la distribution et du positionnement, comme une maison." } },
    { title: { en: "Operations", fr: "Opérations" }, text: { en: "One studio console for releases, orders, certificates and analytics.", fr: "Une console d’atelier pour les sorties, commandes, certificats et analyses." } },
  ] as { title: L; text: L }[],
  /** Artists shown on the landing. Extend from research; never list an artist as signed without a source. */
  artists: [
    {
      name: "Guillermo Forchino",
      discipline: { en: "Sculptor · Paris", fr: "Sculpteur · Paris" },
      status: { en: "The founder presented his support for Forchino on B SMART. This site is an independent concept of what his digital home could be.", fr: "Le fondateur a présenté son accompagnement de Forchino sur B SMART. Ce site est un concept indépendant de ce que pourrait être sa maison numérique." },
      href: "/",
      photo: "https://cdn.prod.website-files.com/6a7d70e64a34aa1abbdca639/6abcdf174ad5ca4ebdf82620_Guillermo-forchino-about.avif",
    },
  ],
};

/** Prices read on each public shop page of forchino.com on 18 December 2026 (Sylvain's audit). */
export const observedPrices = [
  { title: "Pool Party", material: "resin" as const, price: 11500 },
  { title: "Nina", material: "resin" as const, price: 12500 },
  { title: "The Musicians", material: "resin" as const, price: 12500 },
  { title: "Enzo II", material: "resin" as const, price: 12500 },
  { title: "Eli", material: "resin" as const, price: 12500 },
  { title: "The Putter", material: "bronze" as const, price: 18500 },
  { title: "The Golfer", material: "bronze" as const, price: 19500 },
  { title: "The Golf Cart", material: "bronze" as const, price: 38500 },
  { title: "Enzo II Bronze", material: "bronze" as const, price: 39500 },
];

/** Classes of the international "Guillermo Forchino" trademark (WIPO 1949555, UK IPO journal 2026/049). */
export const trademarkClasses = [
  { n: 16, label: { en: "Prints, books, catalogues, posters, photographs", fr: "Reproductions, livres, catalogues, affiches, photographies" } },
  { n: 20, label: { en: "Sculptures and figurines in resin and other materials", fr: "Sculptures et figurines en résine et autres matériaux" } },
  { n: 21, label: { en: "Ceramics, porcelain, glass, decorative objects", fr: "Céramiques, porcelaine, verre, objets décoratifs" } },
  { n: 35, label: { en: "Retail and online sale of works, sculptures and objects", fr: "Vente au détail et en ligne d’œuvres, sculptures et objets" }, key: true },
  { n: 41, label: { en: "Exhibitions, publishing, films, documentaries", fr: "Expositions, édition, films, documentaires" } },
  { n: 45, label: { en: "Copyright, licensing and IP management", fr: "Droits d’auteur, licences et propriété intellectuelle" } },
];
