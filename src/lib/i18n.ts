"use client";

import type { L10n, Lang } from "./types";
import { useDemo } from "./store";

const dict = {
  "nav.artist": { en: "The Artist", fr: "L’artiste" },
  "nav.works": { en: "Works", fr: "Œuvres" },
  "nav.exhibitions": { en: "Exhibitions", fr: "Expositions" },
  "nav.collect": { en: "Collect", fr: "Collectionner" },
  "nav.private": { en: "Private client", fr: "Clientèle privée" },
  "nav.account": { en: "Collector account", fr: "Espace collectionneur" },
  "nav.bag": { en: "Bag", fr: "Sac" },
  "nav.stories": { en: "Stories", fr: "Récits" },
  "nav.releases": { en: "Releases", fr: "Éditions" },
  "nav.menu": { en: "Menu", fr: "Menu" },
  "nav.close": { en: "Close", fr: "Fermer" },
  "hero.title1": { en: "The extraordinary art", fr: "L’art extraordinaire" },
  "hero.title2": { en: "of being human.", fr: "d’être humain." },
  "hero.since": { en: "Sculptor", fr: "Sculpteur" },
  "hero.sub": {
    en: "Four decades of observing the world, one wonderfully imperfect character at a time.",
    fr: "Quatre décennies à observer le monde, un personnage merveilleusement imparfait à la fois.",
  },
  "hero.cta1": { en: "Explore the works", fr: "Découvrir les œuvres" },
  "hero.cta2": { en: "Meet Guillermo", fr: "Rencontrer Guillermo" },
  "chapter": { en: "Chapter", fr: "Chapitre" },
  "home.artist.title": { en: "A restorer’s patience, a satirist’s eye.", fr: "La patience d’un restaurateur, l’œil d’un satiriste." },
  "home.artist.body": {
    en: "Born in Rosario in 1952 and based in Paris since 1985, Guillermo Forchino trained first as a restorer. For four decades he has shaped people as he finds them: proud, tender, absurd, and entirely recognisable.",
    fr: "Né à Rosario en 1952 et installé à Paris depuis 1985, Guillermo Forchino s’est d’abord formé à la restauration. Depuis quatre décennies, il façonne les gens tels qu’il les trouve : fiers, tendres, absurdes, et parfaitement reconnaissables.",
  },
  "home.artist.cta": { en: "Read the biography", fr: "Lire la biographie" },
  "home.works.title": { en: "Five series, one human comedy.", fr: "Cinq séries, une comédie humaine." },
  "home.release.kicker": { en: "By invitation", fr: "Sur invitation" },
  "home.release.body": {
    en: "A first studio edition from the golfing universe, cast and hand-finished in Paris. One hundred numbered pieces, one per collector.",
    fr: "Une première édition d’atelier issue de l’univers du golf, tirée et finie à la main à Paris. Cent pièces numérotées, une par collectionneur.",
  },
  "home.release.cta": { en: "Discover the edition", fr: "Découvrir l’édition" },
  "home.workshop.title": { en: "Inside the workshop", fr: "Dans l’atelier" },
  "home.legacy.title": { en: "Exhibitions and legacy", fr: "Expositions et héritage" },
  "home.letter.title": { en: "An occasional letter from the studio.", fr: "Une lettre occasionnelle de l’atelier." },
  "home.letter.body": {
    en: "New works, exhibitions, studio stories and early word of upcoming editions. A few times a year, never more.",
    fr: "Nouvelles œuvres, expositions, récits d’atelier et primeur des éditions à venir. Quelques fois par an, jamais plus.",
  },
  "home.letter.cta": { en: "Receive the letter", fr: "Recevoir la lettre" },
  "home.letter.done": { en: "Thank you. You will hear from the studio.", fr: "Merci. L’atelier vous écrira." },
  "email": { en: "Email address", fr: "Adresse e-mail" },
  "illustrative": { en: "Illustrative", fr: "Illustratif" },
  "verified": { en: "Published by the artist", fr: "Publié par l’artiste" },
  "demoValue": { en: "Demonstration value", fr: "Valeur de démonstration" },
  "listedPrice": { en: "Price as listed on the artist’s shop", fr: "Prix affiché sur la boutique de l’artiste" },
  "conceptPlate": { en: "Concept plate", fr: "Planche conceptuelle" },
  "works.title": { en: "The archive", fr: "Les archives" },
  "works.search": { en: "Search titles, themes, materials", fr: "Rechercher titres, thèmes, matériaux" },
  "works.allSeries": { en: "All series", fr: "Toutes les séries" },
  "works.allYears": { en: "All years", fr: "Toutes les années" },
  "works.allMaterials": { en: "All materials", fr: "Tous les matériaux" },
  "works.allAvailability": { en: "All works", fr: "Toutes les œuvres" },
  "works.favourites": { en: "Favourites", fr: "Favoris" },
  "works.grid": { en: "Editorial", fr: "Éditorial" },
  "works.compact": { en: "Gallery", fr: "Galerie" },
  "works.timeline": { en: "Timeline", fr: "Chronologie" },
  "works.empty": { en: "No work matches these filters.", fr: "Aucune œuvre ne correspond à ces filtres." },
  "works.clear": { en: "Clear filters", fr: "Effacer les filtres" },
  "works.results": { en: "works", fr: "œuvres" },
  "avail.available": { en: "Available", fr: "Disponible" },
  "avail.enquiry": { en: "On enquiry", fr: "Sur demande" },
  "avail.sold": { en: "In a private collection", fr: "En collection privée" },
  "avail.archive": { en: "Archive", fr: "Archives" },
  "art.series": { en: "Series", fr: "Série" },
  "art.year": { en: "Year", fr: "Année" },
  "art.materials": { en: "Materials", fr: "Matériaux" },
  "art.dimensions": { en: "Dimensions", fr: "Dimensions" },
  "art.context": { en: "Context", fr: "Contexte" },
  "art.exhibited": { en: "Exhibition history", fr: "Historique d’exposition" },
  "art.related": { en: "Related works", fr: "Œuvres associées" },
  "art.editions": { en: "Editions and acquisition", fr: "Éditions et acquisition" },
  "art.detail": { en: "Detail", fr: "Détail" },
  "art.save": { en: "Save", fr: "Enregistrer" },
  "art.saved": { en: "Saved", fr: "Enregistrée" },
  "art.enquire": { en: "Enquire about this work", fr: "Se renseigner sur cette œuvre" },
  "art.viewing": { en: "Request a private viewing", fr: "Demander une présentation privée" },
  "art.advisor": { en: "Speak with an advisor", fr: "Parler à un conseiller" },
  "art.shipping": { en: "Request shipping information", fr: "Informations de livraison" },
  "art.archiveOnly": {
    en: "This work is part of the archive and is not offered for acquisition. You can still save it, or ask to be told if it becomes available.",
    fr: "Cette œuvre fait partie des archives et n’est pas proposée à l’acquisition. Vous pouvez l’enregistrer, ou demander à être prévenu si elle devient disponible.",
  },
  "art.remaining": { en: "remaining in this edition", fr: "restant(s) dans cette édition" },
  "art.unknown": { en: "Not published", fr: "Non publié" },
  "bag.title": { en: "Your bag", fr: "Votre sac" },
  "bag.empty": { en: "Your bag is empty.", fr: "Votre sac est vide." },
  "bag.checkout": { en: "Continue to checkout", fr: "Passer commande" },
  "bag.remove": { en: "Remove", fr: "Retirer" },
  "bag.subtotal": { en: "Subtotal", fr: "Sous-total" },
  "bag.add": { en: "Add to bag", fr: "Ajouter au sac" },
  "bag.added": { en: "Added to your bag", fr: "Ajouté à votre sac" },
  "chargedEUR": { en: "Charged in EUR. Converted amounts use demonstration rates.", fr: "Facturé en EUR. Conversions aux taux de démonstration." },
  "demo": { en: "Demo", fr: "Démo" },
  "prototype": { en: "Independent prototype · not affiliated with the artist", fr: "Prototype indépendant · sans lien avec l’artiste" },
  "footer.note": {
    en: "An independent concept exploration. Artist facts are drawn from forchino.com; products, prices of editions, collectors and all commerce data are fictional and for demonstration only.",
    fr: "Une exploration conceptuelle indépendante. Les faits sur l’artiste proviennent de forchino.com ; produits, prix d’éditions, collectionneurs et données commerciales sont fictifs et donnés à titre de démonstration.",
  },
  "back": { en: "Back", fr: "Retour" },
  "close": { en: "Close", fr: "Fermer" },
  "continue": { en: "Continue", fr: "Continuer" },
  "submit": { en: "Send", fr: "Envoyer" },
  "sending": { en: "Sending…", fr: "Envoi…" },
} satisfies Record<string, L10n>;

export type DictKey = keyof typeof dict;

export function translate(lang: Lang, key: DictKey) {
  return dict[key][lang];
}

export function useT() {
  const lang = useDemo((s) => s.lang);
  const t = (key: DictKey) => dict[key][lang];
  const l = (v: L10n) => v[lang];
  return { t, l, lang };
}
