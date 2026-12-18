"use client";

import { useEffect } from "react";
import { useT } from "@/lib/i18n";
import { useCollection } from "@/components/account/useCollection";
import { Certificate } from "@/components/account/Certificate";
import { track } from "@/lib/analytics";
import { artworkBySlug } from "@/lib/data/artworks";

export function CertificatesView() {
  const { l } = useT();
  const items = useCollection().filter((i) => i.certificate);
  useEffect(() => {
    items.forEach((i) => track("view_certificate", { certificate_id: i.certificate!.id }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length]);
  return (
    <div className="wrap pt-14">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="display text-[clamp(2.8rem,6vw,5.4rem)]">{l({ en: "Certificates", fr: "Certificats" })}</h1>
          <p className="mt-4 max-w-xl text-[15px] text-muted">
            {l({
              en: "Demonstration certificates, watermarked. In production they would be issued and countersigned by the studio, with a registry entry for provenance.",
              fr: "Certificats de démonstration, filigranés. En production, ils seraient émis et contresignés par l’atelier, avec une inscription au registre de provenance.",
            })}
          </p>
        </div>
        <button className="btn btn-ghost print:hidden" onClick={() => window.print()}>
          {l({ en: "Print", fr: "Imprimer" })}
        </button>
      </div>
      <div className="mt-14 space-y-16">
        {items.map((it) => {
          const d = it.artworkSlug === "the-golfer" && it.editionSize === 100 ? "24 × 14 × 12 cm (demo)" : (() => {
            const dims = it.artworkSlug ? artworkBySlug(it.artworkSlug)?.dimensionsCm.value : null;
            return dims ? `${dims[0]} × ${dims[1]} × ${dims[2]} cm (demo)` : undefined;
          })();
          return (
            <div key={it.id} id={it.certificate!.id} className="mx-auto max-w-3xl scroll-mt-28">
              <Certificate c={it.certificate!} material={it.material} dims={d} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
