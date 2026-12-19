"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "@/lib/i18n";
import { CurrencySelect, LangSwitch } from "./Prefs";
import { DEMO_RATES_DATE } from "@/lib/currency";

export function Footer() {
  const { t, lang } = useT();
  const pathname = usePathname();
  if (pathname.startsWith("/studio") || pathname.startsWith("/concept") || pathname.startsWith("/art-and-co") || pathname.startsWith("/sylvain")) return null;
  const cols = [
    { title: lang === "fr" ? "Découvrir" : "Discover", links: [["/artist", t("nav.artist")], ["/works", t("nav.works")], ["/stories", t("nav.stories")], ["/exhibitions", t("nav.exhibitions")]] },
    { title: lang === "fr" ? "Collectionner" : "Collect", links: [["/collect", t("nav.collect")], ["/releases", t("nav.releases")], ["/account", t("nav.account")], ["/cart", t("nav.bag")]] },
    { title: lang === "fr" ? "Prototype" : "Prototype", links: [["/concept", lang === "fr" ? "Stratégie produit" : "Product strategy"], ["/studio", "Studio"], ["https://www.forchino.com/", "forchino.com ↗"]] },
  ];
  return (
    <footer className="mt-32 bg-charcoal text-ivory">
      <div className="wrap grid gap-14 py-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="display text-[2.6rem] leading-[1]">Guillermo Forchino</p>
          <p className="mt-6 max-w-md text-[14px] leading-relaxed text-ivory/65">{t("footer.note")}</p>
        </div>
        {cols.map((c) => (
          <div key={c.title} className="md:col-span-2">
            <p className="text-[12px] text-ivory/50">{c.title}</p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {c.links.map(([href, label]) => (
                <li key={href}>
                  {href.startsWith("http") ? (
                    <a href={href} target="_blank" rel="noreferrer" className="link-reveal">
                      {label}
                    </a>
                  ) : (
                    <Link href={href} className="link-reveal">
                      {label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap overflow-hidden" aria-hidden>
        <p className="display select-none whitespace-nowrap pb-2 pt-6 text-center text-[min(27vw,28rem)] leading-[0.78] tracking-[-0.035em] text-transparent [-webkit-text-stroke:1px_rgba(191,143,58,0.5)]">
          Forchino
        </p>
      </div>
      <div className="wrap flex flex-col gap-4 border-t border-ivory/10 py-6 text-[12px] text-ivory/50 md:flex-row md:items-center md:justify-between">
        <p>
          {t("prototype")} · {lang === "fr" ? "Taux de démonstration au" : "Demonstration rates as of"} {DEMO_RATES_DATE}
        </p>
        <Link href="/art-and-co" className="group order-first flex items-baseline gap-2 text-ivory/70 md:order-none">
          <span>Powered by</span>
          <span className="display text-[1.25rem] leading-none text-ivory group-hover:underline group-hover:underline-offset-4">Art &amp; Co</span>
        </Link>
        <div className="flex items-center gap-6 text-ivory/80">
          <LangSwitch />
          <CurrencySelect />
        </div>
      </div>
    </footer>
  );
}
