import { photos } from "./photos";
import type { Story } from "../types";

export const stories: Story[] = [
  {
    slug: "from-rosario-to-the-marais",
    kind: "biography",
    title: { en: "From Rosario to the Marais", fr: "De Rosario au Marais" },
    dek: {
      en: "A restorer’s training, a move to Paris in 1985, and four decades of characters.",
      fr: "Une formation de restaurateur, une installation à Paris en 1985, et quatre décennies de personnages.",
    },
    basis: { en: "Editorial concept based on the published biography.", fr: "Concept éditorial fondé sur la biographie publiée." },
    plate: { motif: "pair", bg: "#E9E2D3", body: "#3B5B7A", skin: "#E8B998", accent: "#927656", photo: photos.studio },
    body: [
      {
        en: "Guillermo Forchino was born in Rosario in 1952. He studied Fine Arts at the National University of Rosario before a French government scholarship brought him to Paris 1 Panthéon-Sorbonne to study restoration and conservation.",
        fr: "Guillermo Forchino naît à Rosario en 1952. Il étudie les Beaux-Arts à l’Université nationale de Rosario avant qu’une bourse du gouvernement français ne le conduise à Paris 1 Panthéon-Sorbonne pour étudier la restauration et la conservation.",
      },
      {
        en: "Back in Argentina in 1984, he founded the first restoration department of the Juan B. Castagnino Museum. A year later he settled in Paris for good. The restorer’s patience, the attention to surface and material, never left the sculptor.",
        fr: "De retour en Argentine en 1984, il fonde le premier département de restauration du musée Juan B. Castagnino. Un an plus tard, il s’installe définitivement à Paris. La patience du restaurateur, l’attention à la surface et à la matière, n’ont jamais quitté le sculpteur.",
      },
      {
        en: "From the papier-mâché figures of Desafinados to the painted resins of Comœdia Mundi and, more recently, bronze, the materials changed. The subject did not: people, observed closely and with affection, in all their imperfection.",
        fr: "Du papier mâché de Desafinados aux résines peintes de Comœdia Mundi et, plus récemment, au bronze, les matériaux ont changé. Le sujet, non : les gens, observés de près et avec affection, dans toute leur imperfection.",
      },
    ],
  },
  {
    slug: "a-manual-read-like-a-novel",
    kind: "studio",
    title: { en: "A manual read like a novel", fr: "Un traité lu comme un roman" },
    dek: {
      en: "Cennino Cennini’s Il libro dell’arte, and the craft beneath the comedy.",
      fr: "Il libro dell’arte de Cennino Cennini, et le métier sous la comédie.",
    },
    basis: {
      en: "Editorial concept. The reference to Cennini appears in the artist’s published biography.",
      fr: "Concept éditorial. La référence à Cennini figure dans la biographie publiée de l’artiste.",
    },
    plate: { motif: "object", bg: "#E6DFD2", body: "#6B5A45", skin: "#E8B998", accent: "#927656", photo: photos.portrait },
    body: [
      {
        en: "The artist’s biography recalls that his restoration training led him to Cennino Cennini’s fifteenth-century treatise, Il libro dell’arte, which he read “as if it were a novel”.",
        fr: "La biographie de l’artiste rappelle que sa formation de restaurateur l’a mené au traité de Cennino Cennini, Il libro dell’arte, qu’il a lu « comme un roman ».",
      },
      {
        en: "It is a useful key. Behind every comic gesture in Comœdia Mundi lies a slow sequence of studio operations: modelling, moulding, casting, and a painted surface built up layer after layer. In 2014 he trained specifically in silicone painting techniques in A Coruña.",
        fr: "C’est une clé utile. Derrière chaque geste comique de Comœdia Mundi se cache une lente succession d’opérations d’atelier : modelage, moulage, tirage, et une surface peinte construite couche après couche. En 2014, il se forme spécifiquement à la peinture sur silicone à La Corogne.",
      },
    ],
  },
  {
    slug: "why-golf",
    kind: "essay",
    title: { en: "Why golf?", fr: "Pourquoi le golf ?" },
    dek: {
      en: "On rituals, fairways and the comedy of conviction. An essay for the Studio Edition No. 01.",
      fr: "Sur les rituels, les fairways et la comédie de la conviction. Un essai pour la Studio Edition No. 01.",
    },
    basis: {
      en: "Original editorial concept written for this prototype. Not a statement by the artist.",
      fr: "Concept éditorial original écrit pour ce prototype. Pas une déclaration de l’artiste.",
    },
    plate: { motif: "golfer", bg: "#E3E6D8", body: "#3E5E4A", skin: "#E8B998", accent: "#C9A86A", photo: photos.golferAlt },
    body: [
      {
        en: "The archive is full of golfers: The Golfer (Fore), Lady Golf, Golf Cart – The Next Hole, Golfer in the Rough, The Putter. Few settings offer such a perfect stage for human seriousness.",
        fr: "Les archives regorgent de golfeurs : The Golfer (Fore), Lady Golf, Golf Cart – The Next Hole, Golfer in the Rough, The Putter. Peu de décors offrent une scène aussi parfaite au sérieux humain.",
      },
      {
        en: "A golf course is a place of rules, clothing, silence and immense personal stakes over a very small ball. Comedy lives precisely in that gap between the gravity of the gesture and the size of the outcome.",
        fr: "Un parcours de golf est un lieu de règles, de tenues, de silence et d’enjeux personnels immenses autour d’une très petite balle. La comédie vit précisément dans cet écart entre la gravité du geste et la taille de l’enjeu.",
      },
    ],
  },
  {
    slug: "desafinados-rosario",
    kind: "essay",
    title: { en: "Out of tune", fr: "Désaccordés" },
    dek: {
      en: "Desafinados and the hospitals of Rosario: the series where it began.",
      fr: "Desafinados et les hôpitaux de Rosario : la série où tout a commencé.",
    },
    basis: { en: "Editorial concept based on the published series description.", fr: "Concept éditorial fondé sur la description publiée de la série." },
    plate: { motif: "papier", bg: "#D9D0C3", body: "#8C7A62", skin: "#C9B79C", accent: "#3A2F25", photo: photos.scream },
    body: [
      {
        en: "Long before the sunlit comedies, there were the Desafinados — the ‘out of tune’. Inspired by visits to psychiatric hospitals in Rosario, these papier-mâché figures speak of confinement, isolation and institutional violence.",
        fr: "Bien avant les comédies solaires, il y eut les Desafinados — les « désaccordés ». Inspirées de visites dans des hôpitaux psychiatriques de Rosario, ces figures en papier mâché parlent d’enfermement, d’isolement et de violence institutionnelle.",
      },
      {
        en: "The humour of the later work is easier to read once you have met them. It is the same gaze: close, unsentimental, and on the side of the person being looked at.",
        fr: "L’humour des œuvres plus tardives se lit mieux une fois qu’on les a rencontrées. C’est le même regard : proche, sans sentimentalisme, et du côté de la personne regardée.",
      },
    ],
  },
];

export const storyBySlug = (slug: string) => stories.find((s) => s.slug === slug);

export const workshopSteps = [
  {
    key: "sketch",
    photo: photos.studio,
    title: { en: "Sketching", fr: "Le dessin" },
    text: {
      en: "A character begins as an observation: a posture, a habit, a moment of self-importance.",
      fr: "Un personnage commence par une observation : une posture, une habitude, un instant de suffisance.",
    },
    illustrative: true,
  },
  {
    key: "model",
    photo: photos.portrait,
    title: { en: "Modelling", fr: "Le modelage" },
    text: {
      en: "The figure is modelled by hand, exaggeration carefully measured so that it reveals rather than mocks.",
      fr: "La figure est modelée à la main, l’exagération mesurée pour révéler plutôt que moquer.",
    },
    illustrative: true,
  },
  {
    key: "cast",
    photo: photos.benchFigures,
    title: { en: "Casting", fr: "Le tirage" },
    text: {
      en: "Moulds are taken and the work is cast in resin, silicone or, more recently, bronze.",
      fr: "Des moules sont pris et l’œuvre est tirée en résine, en silicone ou, plus récemment, en bronze.",
    },
    illustrative: false,
  },
  {
    key: "paint",
    photo: photos.luggageCar,
    title: { en: "Painting", fr: "La peinture" },
    text: {
      en: "Surfaces are painted by hand. In 2014 the artist trained in silicone painting techniques in A Coruña.",
      fr: "Les surfaces sont peintes à la main. En 2014, l’artiste s’est formé à la peinture sur silicone à La Corogne.",
    },
    illustrative: false,
  },
  {
    key: "finish",
    photo: photos.golfer,
    title: { en: "Finishing", fr: "La finition" },
    text: {
      en: "Details, patinas and final checks in the Paris studio before a work is signed.",
      fr: "Détails, patines et contrôles finaux à l’atelier parisien avant la signature.",
    },
    illustrative: true,
  },
];
