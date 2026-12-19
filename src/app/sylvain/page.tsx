import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: "Sylvain De Muynck, candidature Art&Co" },
  description: "Candidature vidéo de Sylvain De Muynck pour Art&Co, avec les prototypes Forchino et Art&Co.",
};

const LINKEDIN = "https://www.linkedin.com/in/REPLACE_ME/";
const JOB = "https://www.linkedin.com/jobs/view/4502419937/";
const VIDEO_ID = "RPOrJsNDKMU";

const VERSIONS = [
  {
    name: "Astra 6.3",
    links: [
      { label: "Prototype Forchino", href: "https://art-et-co.vercel.app/" },
      { label: "Landing page Art&Co", href: "https://art-et-co.vercel.app/art-co" },
    ],
  },
  {
    name: "Opus 5.5",
    links: [
      { label: "Prototype Forchino", href: "https://proto-amber-nu.vercel.app/" },
      { label: "Landing page Art&Co", href: "https://proto-amber-nu.vercel.app/art-and-co" },
    ],
  },
];

const GOLD = "text-[#bf8f3a]";

function Ext({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export default function Page() {
  return (
    <div className="min-h-dvh bg-[#0F1B2D] text-[#F4EFE6]">
      <div className="mx-auto max-w-5xl px-6 py-10 md:px-10 md:py-14">
        <header className="flex items-center justify-between text-[12px] tracking-[0.25em] uppercase text-[#F4EFE6]/60">
          <span>Sylvain De Muynck</span>
          <span className={GOLD}>Art&amp;Co</span>
        </header>

        <section className="pt-20 pb-14 md:pt-28" aria-labelledby="title">
          <p className={`text-[12px] tracking-[0.3em] uppercase ${GOLD}`}>Candidature</p>
          <h1 id="title" className="display mt-5 text-[clamp(2.8rem,7vw,5.5rem)] leading-[1.02]">
            Rejoindre Art&amp;Co
          </h1>
          <div className="mt-6 h-px w-24 bg-[#bf8f3a]" />
          <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-[#F4EFE6]/80">
            Une candidature en vidéo, et des prototypes construits pour montrer concrètement ce que je peux apporter à Art&amp;Co et à ses artistes.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 text-[14px]">
            <Ext href={LINKEDIN} className="inline-flex items-center gap-2 bg-[#bf8f3a] px-5 py-3 font-medium text-[#0F1B2D] transition-opacity hover:opacity-90">
              Mon profil LinkedIn <ArrowUpRight size={16} aria-hidden />
            </Ext>
            <Ext href={JOB} className="inline-flex items-center gap-2 border border-[#F4EFE6]/25 px-5 py-3 transition-colors hover:border-[#bf8f3a]">
              L’offre <ArrowUpRight size={16} aria-hidden />
            </Ext>
          </div>
        </section>

        <section className="border-t border-[#F4EFE6]/10 py-14" aria-labelledby="video">
          <h2 id="video" className="display text-[clamp(2rem,4vw,3rem)]">
            Ma candidature en vidéo
          </h2>
          <div className="mt-8 aspect-video w-full overflow-hidden bg-black/40 ring-1 ring-[#F4EFE6]/10">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0`}
              title="Candidature vidéo de Sylvain De Muynck"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <Ext href={`https://youtu.be/${VIDEO_ID}`} className={`mt-4 inline-flex items-center gap-1 text-[14px] ${GOLD} hover:underline`}>
            Voir sur YouTube <ArrowUpRight size={14} aria-hidden />
          </Ext>
        </section>

        <section className="border-t border-[#F4EFE6]/10 py-14" aria-labelledby="protos">
          <h2 id="protos" className="display text-[clamp(2rem,4vw,3rem)]">
            Les prototypes
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#F4EFE6]/70">
            Un site direct au collectionneur pour Guillermo Forchino, et une landing page Art&amp;Co, chacun en deux versions.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {VERSIONS.map((v) => (
              <div key={v.name} className="border border-[#F4EFE6]/12 p-7">
                <p className={`text-[12px] tracking-[0.25em] uppercase ${GOLD}`}>Version</p>
                <h3 className="display mt-2 text-[2rem]">{v.name}</h3>
                <ul className="mt-6">
                  {v.links.map((l) => (
                    <li key={l.href} className="border-t border-[#F4EFE6]/10">
                      <Ext href={l.href} className="group flex items-center justify-between py-4 text-[15px] transition-colors hover:text-[#bf8f3a]">
                        <span>{l.label}</span>
                        <ArrowUpRight size={18} aria-hidden className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Ext>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <footer className="border-t border-[#F4EFE6]/10 pt-10 text-[13px] leading-relaxed text-[#F4EFE6]/50">
          <p>
            Prototypes conceptuels indépendants, réalisés pour cette candidature. Ils ne sont ni officiels ni commandés par Guillermo Forchino ou Art&amp;Co.
          </p>
          <p className="mt-3">
            <Ext href={LINKEDIN} className={`${GOLD} hover:underline`}>
              LinkedIn
            </Ext>
          </p>
        </footer>
      </div>
    </div>
  );
}
