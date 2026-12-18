"use client";

import { useDemo } from "@/lib/store";
import { priorAcquisition } from "@/lib/data/collector";
import { studioEdition, productById } from "@/lib/data/catalogue";
import type { Certificate, PlateStyle } from "@/lib/types";
import { artworkBySlug } from "@/lib/data/artworks";

export interface CollectionItem {
  id: string;
  title: string;
  artworkSlug?: string;
  editionLabel: string;
  editionNumber?: number;
  editionSize?: number;
  acquiredAt: string;
  priceEUR: number;
  plate: PlateStyle;
  status: string;
  material: string;
  certificate?: Certificate;
  orderId: string;
}

export function useCollection(): CollectionItem[] {
  const orders = useDemo((s) => s.sessionOrders);
  const name = "Camille Vautrin";
  const prior = artworkBySlug(priorAcquisition.artworkSlug)!;
  const items: CollectionItem[] = [
    {
      id: priorAcquisition.id,
      title: priorAcquisition.title,
      artworkSlug: prior.slug,
      editionLabel: priorAcquisition.editionLabel,
      editionNumber: priorAcquisition.editionNumber,
      editionSize: priorAcquisition.editionSize,
      acquiredAt: priorAcquisition.acquiredAt,
      priceEUR: priorAcquisition.priceEUR,
      plate: prior.plate,
      status: "delivered",
      material: "Painted resin",
      orderId: priorAcquisition.id,
      certificate: {
        id: "COA-DEMO-PP-05",
        orderId: priorAcquisition.id,
        artworkTitle: "Pool Party",
        editionLabel: priorAcquisition.editionLabel,
        editionNumber: 5,
        editionSize: 8,
        issuedAt: priorAcquisition.acquiredAt,
        holder: name,
      },
    },
  ];
  orders
    .filter((o) => o.payment === "paid")
    .forEach((o) => {
      o.items.forEach((it) => {
        const p = productById(it.productId);
        const isEd = !!o.editionNumber && it.productId === "prd-golfer-studio-01";
        items.unshift({
          id: `${o.id}-${it.productId}`,
          title: it.title,
          artworkSlug: p?.artworkSlug,
          editionLabel: isEd ? "Studio Edition No. 01 · Cast resin, hand-finished" : p ? p.subtitle.en : "",
          editionNumber: isEd ? o.editionNumber : undefined,
          editionSize: isEd ? studioEdition.editionSize : undefined,
          acquiredAt: o.createdAt.slice(0, 10),
          priceEUR: it.priceEUR,
          plate: p?.plate ?? prior.plate,
          status: o.fulfilment,
          material: isEd ? studioEdition.material : "—",
          orderId: o.id,
          certificate: isEd
            ? {
                id: `COA-DEMO-SE01-${String(o.editionNumber).padStart(3, "0")}`,
                orderId: o.id,
                artworkTitle: "The Golfer",
                editionLabel: "Studio Edition No. 01",
                editionNumber: o.editionNumber!,
                editionSize: studioEdition.editionSize,
                issuedAt: o.createdAt.slice(0, 10),
                holder: o.collectorName,
              }
            : undefined,
        });
      });
    });
  return items;
}
