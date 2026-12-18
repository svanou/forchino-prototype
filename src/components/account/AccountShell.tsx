"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDemo, useHydrated } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { demoCollector } from "@/lib/data/collector";

export function AccountShell({ children }: { children: React.ReactNode }) {
  const { l } = useT();
  const pathname = usePathname();
  const signedIn = useDemo((s) => s.signedIn);
  const set = useDemo((s) => s.set);
  const tabs = [
    ["/account", l({ en: "Overview", fr: "Aperçu" })],
    ["/account/collection", l({ en: "My collection", fr: "Ma collection" })],
    ["/account/certificates", l({ en: "Certificates", fr: "Certificats" })],
  ];
  const hydrated = useHydrated();
  if (!hydrated) return <div className="wrap min-h-[80vh] pt-40" aria-busy="true" />;
  if (!signedIn)
    return (
      <div className="wrap grid min-h-[80vh] gap-12 pt-32 md:grid-cols-12 md:pt-40">
        <div className="md:col-span-6">
          <p className="eyebrow">{l({ en: "Collector account", fr: "Espace collectionneur" })}</p>
          <h1 className="display mt-4 text-[clamp(3rem,7vw,6rem)]">{l({ en: "A private room for your collection.", fr: "Une pièce privée pour votre collection." })}</h1>
        </div>
        <div className="md:col-span-4 md:col-start-9 md:self-end">
          <p className="text-[15px] leading-relaxed text-charcoal/80">
            {l({
              en: "Your works and certificates, private invitations, early access to editions and the studio’s news, in one place.",
              fr: "Vos œuvres et certificats, invitations privées, accès anticipé aux éditions et nouvelles de l’atelier, au même endroit.",
            })}
          </p>
          <button className="btn btn-primary mt-8 w-full" onClick={() => set({ signedIn: true })}>
            {l({ en: "Sign in as the demo collector", fr: "Se connecter (collectionneuse démo)" })}
          </button>
          <p className="caption mt-3">{l({ en: `Signs in as ${demoCollector.name}, a fictional profile. No password, no real account.`, fr: `Connexion en tant que ${demoCollector.name}, profil fictif. Aucun mot de passe, aucun compte réel.` })}</p>
        </div>
      </div>
    );
  return (
    <div className="pt-24 md:pt-28">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
        <nav className="flex gap-6 text-[14px]" aria-label="Account">
          {tabs.map(([href, label]) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={pathname === href ? "underline underline-offset-[6px]" : "text-muted hover:text-charcoal"}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4 text-[13px] text-muted">
          <span className="chip text-bronze">{l({ en: "Fictional profile", fr: "Profil fictif" })}</span>
          <button className="link-reveal" onClick={() => set({ signedIn: false })}>
            {l({ en: "Sign out", fr: "Se déconnecter" })}
          </button>
        </div>
      </div>
      {children}
    </div>
  );
}
