export interface Destination {
  code: string;
  name: { en: string; fr: string };
  zone: "EU" | "EUROPE" | "WORLD";
  supported: boolean;
  /** Demonstration VAT / import tax estimate, as a fraction of goods value. */
  taxRate: number;
  taxLabel: { en: string; fr: string };
  postcode: RegExp;
  postcodeHint: string;
  unsupportedReason?: { en: string; fr: string };
}

const vat = (rate: number) => ({
  en: `VAT ${Math.round(rate * 1000) / 10}% (estimate)`,
  fr: `TVA ${Math.round(rate * 1000) / 10} % (estimation)`,
});

export const destinations: Destination[] = [
  { code: "FR", name: { en: "France", fr: "France" }, zone: "EU", supported: true, taxRate: 0.2, taxLabel: vat(0.2), postcode: /^\d{5}$/, postcodeHint: "75003" },
  { code: "CH", name: { en: "Switzerland", fr: "Suisse" }, zone: "EUROPE", supported: true, taxRate: 0.081, taxLabel: { en: "Import VAT 8.1% (estimate, collected on delivery)", fr: "TVA import 8,1 % (estimation, perçue à la livraison)" }, postcode: /^\d{4}$/, postcodeHint: "1204" },
  { code: "GB", name: { en: "United Kingdom", fr: "Royaume-Uni" }, zone: "EUROPE", supported: true, taxRate: 0.2, taxLabel: { en: "Import VAT 20% (estimate)", fr: "TVA import 20 % (estimation)" }, postcode: /^[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}$/i, postcodeHint: "SW1A 1AA" },
  { code: "DE", name: { en: "Germany", fr: "Allemagne" }, zone: "EU", supported: true, taxRate: 0.19, taxLabel: vat(0.19), postcode: /^\d{5}$/, postcodeHint: "10115" },
  { code: "IT", name: { en: "Italy", fr: "Italie" }, zone: "EU", supported: true, taxRate: 0.22, taxLabel: vat(0.22), postcode: /^\d{5}$/, postcodeHint: "20121" },
  { code: "BE", name: { en: "Belgium", fr: "Belgique" }, zone: "EU", supported: true, taxRate: 0.21, taxLabel: vat(0.21), postcode: /^\d{4}$/, postcodeHint: "1000" },
  { code: "NL", name: { en: "Netherlands", fr: "Pays-Bas" }, zone: "EU", supported: true, taxRate: 0.21, taxLabel: vat(0.21), postcode: /^\d{4} ?[A-Z]{2}$/i, postcodeHint: "1017 AB" },
  { code: "US", name: { en: "United States", fr: "États-Unis" }, zone: "WORLD", supported: true, taxRate: 0, taxLabel: { en: "Duties and sales tax may apply on delivery", fr: "Droits et taxes locales possibles à la livraison" }, postcode: /^\d{5}(-\d{4})?$/, postcodeHint: "10013" },
  { code: "JP", name: { en: "Japan", fr: "Japon" }, zone: "WORLD", supported: true, taxRate: 0.1, taxLabel: { en: "Import consumption tax 10% (estimate)", fr: "Taxe import 10 % (estimation)" }, postcode: /^\d{3}-?\d{4}$/, postcodeHint: "106-0032" },
  { code: "AE", name: { en: "United Arab Emirates", fr: "Émirats arabes unis" }, zone: "WORLD", supported: true, taxRate: 0.05, taxLabel: { en: "Import VAT 5% (estimate)", fr: "TVA import 5 % (estimation)" }, postcode: /^.{0,10}$/, postcodeHint: "-" },
  {
    code: "BR",
    name: { en: "Brazil", fr: "Brésil" },
    zone: "WORLD",
    supported: false,
    taxRate: 0,
    taxLabel: { en: "-", fr: "-" },
    postcode: /^\d{5}-?\d{3}$/,
    postcodeHint: "01310-100",
    unsupportedReason: {
      en: "Insured delivery to Brazil is not yet available. Our team can arrange shipping through a specialist art handler on request.",
      fr: "La livraison assurée vers le Brésil n’est pas encore disponible. Notre équipe peut organiser l’envoi via un transporteur spécialisé sur demande.",
    },
  },
];

export const destinationByCode = (code: string) => destinations.find((d) => d.code === code);

export const deliveryMethods = [
  { id: "insured", label: { en: "Insured courier", fr: "Coursier assuré" }, eta: { en: "6–8 weeks (made to order)", fr: "6 à 8 semaines (fabrication à la commande)" }, price: { EU: 35, EUROPE: 55, WORLD: 85 } },
  { id: "white-glove", label: { en: "White-glove art handler", fr: "Transporteur d’art, gants blancs" }, eta: { en: "6–8 weeks, delivery by appointment", fr: "6 à 8 semaines, livraison sur rendez-vous" }, price: { EU: 140, EUROPE: 180, WORLD: 320 } },
] as const;

export type DeliveryMethodId = (typeof deliveryMethods)[number]["id"];
