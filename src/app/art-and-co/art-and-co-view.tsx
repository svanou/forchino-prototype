"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";
import { useT } from "@/lib/i18n";
import { artandco } from "@/lib/data/artandco";
import { photos } from "@/lib/data/photos";
import { series } from "@/lib/data/series";
import { LangSwitch } from "@/components/site/Prefs";
import { Reveal } from "@/components/ui/Reveal";

const N = "#0F1B2D";
const GOLD = "#BF8F3A";
const ease = [0.22, 1, 0.36, 1] as const;
type L = { en: string; fr: string };

function Eyebrow({ n, children, light = false }: { n: string; children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-4 text-[11px] tracking-[0.22em] uppercase ${light ? "text-ivory/55" : "text-muted"}`}>
      <span className="display-italic shrink-0 whitespace-nowrap text-[1.35rem] normal-case tracking-normal" style={{ color: light ? "#d8b87a" : "#927656" }}>N° {n}</span>
      <motion.span
        className="h-px w-14 shrink-0 origin-left"
        style={{ background: light ? "rgba(216,184,122,0.5)" : "rgba(146,118,86,0.5)" }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease }}
      />
      {children}
    </p>
  );
}

/* ---------- Maison seal: slowly turning circular inscription ---------- */
function Seal({ text, size = 132, light = true }: { text: string; size?: number; light?: boolean }) {
  const id = "seal-" + text.length;
  return (
    <motion.svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden
      animate={{ rotate: 360 }}
      transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      className="motion-reduce:!transform-none"
    >
      <defs>
        <path id={id} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
      </defs>
      <circle cx="50" cy="50" r="47" fill="none" stroke={GOLD} strokeOpacity=".5" strokeWidth=".4" />
      <circle cx="50" cy="50" r="29" fill="none" stroke={GOLD} strokeOpacity=".35" strokeWidth=".4" />
      <text fontSize="7.4" letterSpacing="2.6" fill={light ? "rgba(244,241,234,0.75)" : "rgba(25,25,24,0.7)"} style={{ textTransform: "uppercase" }}>
        <textPath href={`#${id}`}>{text}</textPath>
      </text>
      <text x="50" y="57" textAnchor="middle" fontSize="20" fontStyle="italic" fontFamily="var(--font-cormorant), Georgia, serif" fill={GOLD}>
        &amp;
      </text>
    </motion.svg>
  );
}

function Letters({ text, delay = 0, className = "", style }: { text: string; delay?: number; className?: string; style?: React.CSSProperties }) {
  return (
    <span className={`inline-block overflow-hidden pb-[0.06em] align-bottom ${className}`} style={style}>
      {text.split("").map((c, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "110%", rotate: 6 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ duration: 1.4, delay: delay + i * 0.07, ease }}
        >
          {c}
        </motion.span>
      ))}
    </span>
  );
}

/* ---------- Small diagrams, one per promise. Illustrative, no figures. ---------- */

function DiagramCollector() {
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden>
      <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeOpacity=".25" />
      <motion.circle cx="60" cy="60" r="10" fill={GOLD} initial={{ cx: 60 }} whileInView={{ cx: [60, 140, 140] }} viewport={{ once: true }} transition={{ duration: 2.2, ease }} />
      <circle cx="140" cy="60" r="34" fill="none" stroke="currentColor" strokeOpacity=".6" />
      <text x="60" y="110" textAnchor="middle" fontSize="9" fill="currentColor" fillOpacity=".55">seller</text>
      <text x="140" y="110" textAnchor="middle" fontSize="9" fill="currentColor" fillOpacity=".55">collector</text>
    </svg>
  );
}
function DiagramWholeWork() {
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden>
      {series.map((s, i) => (
        <g key={s.slug}>
          <motion.rect x={14 + i * 36} width="26" rx="2" fill={i === 0 ? GOLD : "currentColor"} fillOpacity={i === 0 ? 1 : 0.55} initial={{ height: i === 0 ? 70 : 8, y: i === 0 ? 30 : 92 }} whileInView={{ height: 70, y: 30 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.3 + i * 0.12, ease }} />
          <text x={27 + i * 36} y="114" textAnchor="middle" fontSize="6.5" fill="currentColor" fillOpacity=".55">{s.title.split(" ")[0]}</text>
        </g>
      ))}
    </svg>
  );
}
function DiagramRarity() {
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden>
      {Array.from({ length: 60 }).map((_, i) => {
        const x = 16 + (i % 15) * 12, y = 22 + Math.floor(i / 15) * 22;
        const keep = i % 5 === 0;
        return <motion.circle key={i} cx={x} cy={y} r="3.6" fill={keep ? GOLD : "currentColor"} initial={{ opacity: 0.55 }} whileInView={{ opacity: keep ? 1 : 0.1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.4 + (i % 15) * 0.04 }} />;
      })}
    </svg>
  );
}
function DiagramLegacy() {
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden>
      <motion.path d="M10 100 C 60 100, 80 60, 120 50 S 180 20, 192 14" fill="none" stroke={GOLD} strokeWidth="2" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease }} />
      {[
        [40, 98, "studio"],
        [110, 54, "collectors"],
        [180, 18, "museums"],
      ].map(([x, y, t]) => (
        <g key={String(t)}>
          <circle cx={Number(x)} cy={Number(y)} r="4" fill="currentColor" />
          <text x={Number(x)} y={Number(y) + 16} textAnchor="middle" fontSize="8" fill="currentColor" fillOpacity=".55">{t}</text>
        </g>
      ))}
    </svg>
  );
}
function DiagramCloser() {
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden>
      <circle cx="30" cy="60" r="12" fill={GOLD} />
      <circle cx="170" cy="60" r="12" fill="currentColor" />
      <motion.line x1="42" y1="60" x2="158" y2="60" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease }} />
      <text x="30" y="92" textAnchor="middle" fontSize="9" fill="currentColor" fillOpacity=".55">artist</text>
      <text x="170" y="92" textAnchor="middle" fontSize="9" fill="currentColor" fillOpacity=".55">collector</text>
    </svg>
  );
}
function DiagramChannel() {
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden>
      <rect x="20" y="30" width="60" height="60" fill="none" stroke="currentColor" strokeOpacity=".3" strokeDasharray="3 3" />
      <text x="50" y="64" textAnchor="middle" fontSize="8" fill="currentColor" fillOpacity=".45">one show</text>
      <motion.path d="M100 60 H 190" stroke={GOLD} strokeWidth="6" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease }} />
      <text x="145" y="84" textAnchor="middle" fontSize="8" fill="currentColor" fillOpacity=".55">a lasting channel</text>
    </svg>
  );
}

const PROMISES: { at: string; idea: L; promise: L; forArtist: L; Diagram: () => React.ReactElement }[] = [
  {
    at: "01:30",
    idea: { en: "He looks at the project as a collector first.", fr: "Il aborde le projet d’abord en collectionneur." },
    promise: { en: "Built from the collector’s side", fr: "Pensé depuis le collectionneur" },
    forArtist: { en: "Discovery, information and acquisition are designed around what a buyer of art expects.", fr: "Découverte, information et acquisition sont pensées autour de ce qu’attend un acheteur d’art." },
    Diagram: DiagramCollector,
  },
  {
    at: "03:35",
    idea: { en: "The public knows only part of the work; the darker, engaged series deserve to be seen too.", fr: "Le public ne connaît qu’une partie de l’œuvre ; les séries plus sombres et engagées méritent aussi d’être vues." },
    promise: { en: "The whole body of work", fr: "Toute l’œuvre, pas seulement la plus connue" },
    forArtist: { en: "Every series gets a place, including the ones the market rarely shows.", fr: "Chaque série trouve sa place, y compris celles que le marché montre peu." },
    Diagram: DiagramWholeWork,
  },
  {
    at: "07:30",
    idea: { en: "Controlling volumes is part of rarity.", fr: "La maîtrise des volumes participe à la rareté." },
    promise: { en: "Rarity, chosen", fr: "Une rareté choisie" },
    forArtist: { en: "You decide what is released, in what number and when.", fr: "Vous décidez ce qui sort, en quel nombre et quand." },
    Diagram: DiagramRarity,
  },
  {
    at: "08:40",
    idea: { en: "Recognition, transmission and a place in institutional collections.", fr: "Reconnaissance, transmission et entrée dans des collections institutionnelles." },
    promise: { en: "A legacy, not just sales", fr: "Un héritage, pas seulement des ventes" },
    forArtist: { en: "The work and its history stay documented and visible long after each sale.", fr: "L’œuvre et son histoire restent documentées et visibles bien après chaque vente." },
    Diagram: DiagramLegacy,
  },
  {
    at: "10:20",
    idea: { en: "Bring the artist and the collector closer together.", fr: "Rapprocher l’artiste et le collectionneur." },
    promise: { en: "A direct relationship", fr: "Une relation directe" },
    forArtist: { en: "You know who lives with your work, and they hear from you.", fr: "Vous savez qui vit avec votre œuvre, et ils ont de vos nouvelles." },
    Diagram: DiagramCloser,
  },
  {
    at: "11:00",
    idea: { en: "Many artists are fragile when they depend on galleries alone, and unsure what follows an exhibition.", fr: "Beaucoup d’artistes sont fragiles quand ils dépendent des seules galeries, et incertains de la suite d’une exposition." },
    promise: { en: "A channel of your own", fr: "Un canal qui vous appartient" },
    forArtist: { en: "Not one show and then silence: a lasting home that keeps working between exhibitions.", fr: "Pas une exposition puis le silence : une maison durable qui continue de vivre entre deux expositions." },
    Diagram: DiagramChannel,
  },
];

/* ---------- Before / after network ---------- */
function ModelSwitch() {
  const { l } = useT();
  const [after, setAfter] = useState(true);
  const nodes = after
    ? [
        { id: "a", x: 50, y: 50, r: 9, label: l({ en: "Artist", fr: "Artiste" }), gold: true },
        { id: "o", x: 50, y: 50, r: 0, label: "" },
      ]
    : [];
  const ring = Array.from({ length: 8 }).map((_, i) => {
    const t = (i / 8) * Math.PI * 2;
    return { x: 50 + Math.cos(t) * 34, y: 50 + Math.sin(t) * 34 };
  });
  return (
    <div>
      <div className="flex border border-ivory/30 text-[13px]" role="tablist">
        {[
          [false, l({ en: "Through intermediaries", fr: "Par intermédiaires" })],
          [true, l({ en: "With Art&Co", fr: "Avec Art&Co" })],
        ].map(([v, lab]) => (
          <button key={String(v)} role="tab" aria-selected={after === v} onClick={() => setAfter(Boolean(v))} className={`relative flex-1 px-4 py-2.5 text-[12px] uppercase tracking-[0.14em] transition-colors duration-500 ${after === v ? "text-charcoal" : "text-ivory/70 hover:text-ivory"}`}>
            {after === v && <motion.span layoutId="model-tab" className="absolute inset-0 -z-0 bg-ivory" transition={{ duration: 0.6, ease }} />}
            <span className="relative">{lab as string}</span>
          </button>
        ))}
      </div>
      <svg viewBox="0 0 100 100" className="mt-6 aspect-square w-full" role="img" aria-label={after ? "Artist connected directly to collectors" : "Artist reaching collectors through galleries"}>
        <circle cx="50" cy="50" r="34" fill="none" stroke="rgba(244,241,234,0.12)" />
        {!after &&
          [0, 1, 2].map((g) => {
            const t = (g / 3) * Math.PI * 2 + 0.5;
            return <motion.circle key={g} r="5" fill="rgba(244,241,234,0.35)" initial={false} animate={{ cx: 50 + Math.cos(t) * 18, cy: 50 + Math.sin(t) * 18 }} />;
          })}
        {ring.map((p, i) => {
          const g = Math.floor((i / 8) * 3);
          const t = (g / 3) * Math.PI * 2 + 0.5;
          const gx = 50 + Math.cos(t) * 18, gy = 50 + Math.sin(t) * 18;
          return (
            <motion.line
              key={i}
              initial={false}
              animate={after ? { x1: 50, y1: 50, x2: p.x, y2: p.y } : { x1: gx, y1: gy, x2: p.x, y2: p.y }}
              transition={{ duration: 0.9, ease }}
              stroke={after ? GOLD : "rgba(244,241,234,0.3)"}
              strokeWidth="0.6"
            />
          );
        })}
        {!after &&
          [0, 1, 2].map((g) => {
            const t = (g / 3) * Math.PI * 2 + 0.5;
            return <motion.line key={g} initial={false} x1="50" y1="50" x2={50 + Math.cos(t) * 18} y2={50 + Math.sin(t) * 18} stroke="rgba(244,241,234,0.3)" strokeWidth="0.6" />;
          })}
        {after &&
          ring.map((p, i) => (
            <motion.circle
              key={"pulse" + i}
              r="0.9"
              fill="#F3D9A4"
              initial={{ cx: 50, cy: 50, opacity: 0 }}
              animate={{ cx: [50, p.x], cy: [50, p.y], opacity: [0, 1, 0] }}
              transition={{ duration: 2.4, delay: 0.9 + i * 0.18, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
            />
          ))}
        {ring.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3" fill="rgba(244,241,234,0.85)" />
        ))}
        {after && <motion.circle cx="50" cy="50" fill="none" stroke={GOLD} strokeWidth="0.4" initial={{ r: 7, opacity: 0.8 }} animate={{ r: 16, opacity: 0 }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }} />}
        <circle cx="50" cy="50" r="7" fill={GOLD} />
        <text x="50" y="66" textAnchor="middle" fontSize="3.6" fill="rgba(244,241,234,0.7)">{l({ en: "artist", fr: "artiste" })}</text>
        {nodes.length === 0 && <text x="50" y="96" textAnchor="middle" fontSize="3.2" fill="rgba(244,241,234,0.5)">{l({ en: "galleries in between", fr: "des galeries entre les deux" })}</text>}
      </svg>
      <p className="mt-2 text-center text-[12px] text-ivory/50">
        {after
          ? l({ en: "Each collector is known to the artist, and the relationship continues after the sale.", fr: "Chaque collectionneur est connu de l’artiste, et la relation continue après la vente." })
          : l({ en: "Collectors are reached show by show, and the link often ends with the exhibition.", fr: "Les collectionneurs sont touchés exposition par exposition, et le lien s’arrête souvent avec elle." })}
      </p>
      <p className="mt-1 text-center text-[11px] text-ivory/35">{l({ en: "Illustrative diagram", fr: "Schéma illustratif" })}</p>
    </div>
  );
}

export function ArtAndCoView() {
  const { l } = useT();
  const a = artandco;
  const reduce = useReducedMotion();
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const [active, setActive] = useState(0);
  const P = PROMISES[active];

  return (
    <div className="bg-ivory">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="wrap flex items-center justify-between py-6 text-[13px] text-ivory/80">
          <Link href="/" className="link-reveal flex items-center gap-2">
            <ArrowLeft size={14} strokeWidth={1.25} /> Guillermo Forchino
          </Link>
          <LangSwitch />
        </div>
      </header>

      {/* Hero */}
      <section
        ref={hero}
        className="relative isolate overflow-hidden text-ivory"
        style={{ background: N }}
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--lx", `${e.clientX - r.left}px`);
          e.currentTarget.style.setProperty("--ly", `${e.clientY - r.top}px`);
        }}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-[5]" style={{ background: "radial-gradient(520px circle at var(--lx, 70%) var(--ly, 30%), rgba(191,143,58,0.18), transparent 65%)" }} />
        <motion.div className="absolute inset-0 -z-10 opacity-35" style={reduce ? undefined : { scale: imgScale }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photos.gallery} alt="" className="h-full w-full object-cover grayscale" />
        </motion.div>
        <div className="absolute inset-0 -z-10" style={{ background: `linear-gradient(180deg, ${N}cc 0%, ${N}99 45%, ${N} 100%)` }} />
        <div className="wrap flex min-h-[100svh] flex-col justify-between pb-14 pt-36">
          <motion.div style={reduce ? undefined : { y: titleY }}>
            <motion.p className="text-[12px] tracking-[0.3em] text-ivory/55 uppercase" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }}>
              {l({ en: "For artists", fr: "Pour les artistes" })}
            </motion.p>
            <div className="mt-6 flex items-end justify-between gap-8">
              <h1 className="display text-[clamp(5rem,19vw,18rem)] leading-[0.8]" aria-label="Art&Co">
                <Letters text="Art" />
                <Letters text="&" delay={0.25} className="display-italic" style={{ color: GOLD }} />
                <Letters text="Co" delay={0.4} />
              </h1>
              <motion.div className="mb-4 hidden shrink-0 md:block" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, delay: 0.9, ease }}>
                <Seal text={l({ en: "For artists · For collectors · Paris · ", fr: "Pour les artistes · Pour les collectionneurs · Paris · " })} />
              </motion.div>
            </div>
          </motion.div>
          <motion.div className="grid gap-10 md:grid-cols-12 md:items-end" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.7, ease }}>
            <p className="display text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.02] md:col-span-7">
              {l({ en: "Bring the artist", fr: "Rapprocher l’artiste" })} <span className="display-italic" style={{ color: GOLD }}>{l({ en: "and the collector closer.", fr: "et le collectionneur." })}</span>
            </p>
            <div className="md:col-span-4 md:col-start-9">
              <p className="text-[15px] leading-relaxed text-ivory/75">{l(a.mission)}</p>
              <a href="#why" className="mt-6 inline-flex items-center gap-3 text-[13px] text-ivory/70 hover:text-ivory">
                <span className="relative block h-10 w-px overflow-hidden bg-ivory/20">
                  <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.4s_cubic-bezier(0.65,0,0.35,1)_infinite]" style={{ background: GOLD }} />
                </span>{" "}
                {l({ en: "Why work with Art&Co", fr: "Pourquoi travailler avec Art&Co" })}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee of the six promises */}
      <div className="group overflow-hidden border-b border-line bg-paper py-7" aria-hidden>
        <div className="flex w-max animate-[marquee_60s_linear_infinite] gap-14 whitespace-nowrap group-hover:[animation-play-state:paused]">
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-14">
              {PROMISES.map((p) => (
                <span key={p.at + k} className="display-italic flex items-center gap-14 text-[2.4rem] text-charcoal/75">
                  {l(p.promise)}
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                    <path d="M6 0 L12 6 L6 12 L0 6 Z" fill={GOLD} />
                  </svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Why: interactive promises */}
      <section id="why" className="wrap scroll-mt-10 py-28 md:py-40">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <Eyebrow n="01">{l({ en: "Why artists work with Art&Co", fr: "Pourquoi travailler avec Art&Co" })}</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2.6rem,5.4vw,4.8rem)] leading-[0.92]">
              {l({ en: "Six promises,", fr: "Six promesses," })} <span className="display-italic" style={{ color: "#927656" }}>{l({ en: "in the founder’s words.", fr: "dans les mots du fondateur." })}</span>
            </h2>
          </div>
          <p className="text-[16px] leading-relaxed text-charcoal/75 md:col-span-5 md:col-start-8 md:pt-14">
            {l({
              en: "Each promise comes from an idea François-Henri Bennahmias expressed on B SMART’s Art & Marché, 3 November 2026. Ideas are paraphrased, with the approximate moment in the interview.",
              fr: "Chaque promesse vient d’une idée exprimée par François-Henri Bennahmias dans Art & Marché sur B SMART, le 3 novembre 2026. Les idées sont résumées, avec le moment approximatif de l’entretien.",
            })}
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <ol className="lg:col-span-6">
            {PROMISES.map((p, i) => (
              <li key={p.at}>
                <button
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  aria-pressed={active === i}
                  className="group relative flex w-full items-baseline gap-5 border-t border-line py-5 text-left"
                >
                  {active === i && <motion.span layoutId="promise-line" className="absolute left-0 top-[-1px] h-px w-full" style={{ background: GOLD }} transition={{ duration: 0.6, ease }} />}
                  <span className={`display-italic w-8 text-[1.3rem] transition-colors duration-500 ${active === i ? "" : "text-muted"}`} style={active === i ? { color: "#927656" } : undefined}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`display flex-1 text-[clamp(1.7rem,3vw,2.5rem)] leading-tight transition-[color,transform] duration-500 ease-[var(--ease-gallery)] ${active === i ? "translate-x-2 text-charcoal" : "text-charcoal/35 group-hover:text-charcoal/60"}`}>{l(p.promise)}</span>
                  <span className="text-[11px] tabular-nums text-muted">≈ {p.at}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="lg:sticky lg:top-24 lg:col-span-5 lg:col-start-8 lg:self-start">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease }} className="relative p-8 text-ivory md:p-10" style={{ background: N }}>
                {["left-3 top-3 border-l border-t", "right-3 top-3 border-r border-t", "bottom-3 left-3 border-b border-l", "bottom-3 right-3 border-b border-r"].map((c) => (
                  <span key={c} aria-hidden className={`absolute h-5 w-5 ${c}`} style={{ borderColor: "rgba(191,143,58,0.6)" }} />
                ))}
                <p className="display-italic absolute right-8 top-6 text-[3.6rem] leading-none md:right-10" style={{ color: "rgba(191,143,58,0.35)" }} aria-hidden>
                  {String(active + 1).padStart(2, "0")}
                </p>
                <div className="h-36 text-ivory">
                  <P.Diagram />
                </div>
                <p className="mt-8 text-[12px] tracking-[0.18em] text-ivory/45 uppercase">{l({ en: "The founder’s idea", fr: "L’idée du fondateur" })} · ≈ {P.at}</p>
                <p className="display-italic mt-3 text-[1.7rem] leading-snug">{l(P.idea)}</p>
                <p className="mt-6 border-t border-ivory/15 pt-5 text-[12px] tracking-[0.18em] text-ivory/45 uppercase">{l({ en: "For the artist", fr: "Pour l’artiste" })}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-ivory/85">{l(P.forArtist)}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Model switch */}
      <section className="py-28 text-ivory md:py-40" style={{ background: N }}>
        <div className="wrap grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow n="02" light>{l({ en: "From dependence to a direct channel", fr: "De la dépendance à un canal direct" })}</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2.6rem,5.4vw,4.8rem)] leading-[0.92]">
              {l({ en: "Not one show,", fr: "Pas une exposition," })} <span className="display-italic" style={{ color: GOLD }}>{l({ en: "then silence.", fr: "puis le silence." })}</span>
            </h2>
            <p className="mt-8 max-w-lg text-[16px] leading-relaxed text-ivory/75">
              {l({
                en: "In the interview, the founder describes artists who depend on galleries and do not know what comes after an exhibition. Art&Co’s answer is a home that belongs to the artist: their whole work, their own collectors, their own rhythm of releases.",
                fr: "Dans l’entretien, le fondateur décrit des artistes qui dépendent des galeries et ne savent pas ce qui suit une exposition. La réponse d’Art&Co est une maison qui appartient à l’artiste : toute son œuvre, ses propres collectionneurs, son propre rythme de sorties.",
              })}
            </p>
            <p className="mt-6 max-w-lg border-l-2 pl-4 text-[15px] leading-relaxed text-ivory/80" style={{ borderColor: GOLD }}>
              {l({
                en: "He also says he does not personally seek to profit from the Forchino project.",
                fr: "Il précise aussi qu’il ne cherche pas personnellement à tirer profit du projet Forchino.",
              })}
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <ModelSwitch />
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="wrap py-28 md:py-40">
        <div className="grid items-center gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <motion.div
              className="relative overflow-hidden bg-line"
              style={{ aspectRatio: "4/5" }}
              initial={reduce ? false : { clipPath: "inset(18% 12% 18% 12%)" }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1.6, ease }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.founder.photo} alt={`${a.founder.name}, founder`} className="absolute inset-0 h-full w-full object-cover grayscale" loading="lazy" />
              <span className="absolute bottom-2 left-2 bg-paper/80 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.14em] text-muted">© THMG · thehonourablemerchantsgroup.com</span>
            </motion.div>
          </Reveal>
          <div className="md:col-span-6 md:col-start-7">
            <Eyebrow n="03">{l({ en: "The founder", fr: "Le fondateur" })}</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.9]">{a.founder.name}</h2>
            <p className="mt-4 text-[14px] text-muted">{l({ en: "Founder of THMG, Art&Co’s parent group · former CEO of Audemars Piguet", fr: "Fondateur de THMG, maison mère d’Art&Co · ancien PDG d’Audemars Piguet" })}</p>
            <p className="mt-10 text-[17px] leading-relaxed text-charcoal/80">
              {l({
                en: "A collector himself, he brings to art the codes of a maison: chosen rarity, a lasting bond with each client, and a heritage that is documented and handed on.",
                fr: "Collectionneur lui-même, il apporte à l’art les codes d’une maison : une rareté choisie, un lien durable avec chaque client, et un patrimoine documenté et transmis.",
              })}
            </p>
            <a href={a.interview.url} target="_blank" rel="noreferrer" className="group mt-10 flex items-center gap-6 border border-line p-6 transition-colors duration-500 hover:border-[#BF8F3A] hover:bg-paper">
              <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-ivory transition-transform duration-700 ease-[var(--ease-gallery)] group-hover:scale-110" style={{ background: N }}>
                <span aria-hidden className="absolute -inset-1.5 animate-[spin_14s_linear_infinite] rounded-full border border-dashed motion-reduce:animate-none" style={{ borderColor: "rgba(191,143,58,0.6)" }} />
                <Play size={18} strokeWidth={1.5} className="translate-x-[1px]" />
              </span>
              <span>
                <span className="display block text-[1.5rem] leading-tight">Art &amp; Marché · B SMART</span>
                <span className="text-[13px] text-muted">{l({ en: "3 November 2026 · watch the interview", fr: "3 novembre 2026 · voir l’entretien" })} ↗</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Artists */}
      <section className="bg-paper py-28 md:py-40">
        <div className="wrap">
          <Eyebrow n="04">{l({ en: "Artists on the platform", fr: "Les artistes de la plateforme" })}</Eyebrow>
          <h2 className="display mt-6 text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.9]">
            Powered by Art<span className="display-italic" style={{ color: "#927656" }}>&amp;</span>Co
          </h2>
          <ul className="mt-16 grid gap-8 md:grid-cols-12">
            {a.artists.map((x) => (
              <li key={x.name} className="md:col-span-7">
                <Link href={x.href} className="group block" data-cursor="view">
                  <div className="relative overflow-hidden bg-line" style={{ aspectRatio: "16/11" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={x.photo} alt={x.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.8s] ease-[var(--ease-gallery)] group-hover:scale-[1.04]" loading="lazy" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-ivory md:p-8">
                      <p className="display text-[clamp(2.2rem,4vw,3.4rem)] leading-none">{x.name}</p>
                      <p className="mt-2 text-[13px] text-ivory/75">{l(x.discipline)}</p>
                      <span className="mt-4 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-ivory/80">
                        <span className="block h-px w-8 transition-[width] duration-700 ease-[var(--ease-gallery)] group-hover:w-20" style={{ background: GOLD }} />
                        {l({ en: "Visit the concept site", fr: "Voir le site concept" })}
                      </span>
                    </div>
                  </div>
                  <p className="caption mt-3 max-w-xl">{l(x.status)}</p>
                </Link>
              </li>
            ))}
            <li className="relative flex flex-col justify-end overflow-hidden border border-line p-8 md:col-span-5" style={{ minHeight: 320 }}>
              <div className="absolute right-6 top-6 opacity-80">
                <Seal light={false} size={110} text={l({ en: "Confidential · Coming soon · ", fr: "Confidentiel · Bientôt · " })} />
              </div>
              <p className="display-italic text-[2.4rem] text-muted">{l({ en: "Next artist", fr: "Prochain artiste" })}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">
                {l({ en: "Not public yet. Art&Co’s first online launch concerns an internationally renowned artist whose name remains confidential.", fr: "Pas encore public. Le premier lancement en ligne d’Art&Co concerne un artiste de renommée internationale dont le nom reste confidentiel." })}
              </p>
            </li>
          </ul>
        </div>
      </section>

      <footer className="text-ivory/60" style={{ background: N }}>
        <div className="wrap py-20">
          <motion.p
            className="display select-none text-center text-[clamp(5rem,24vw,24rem)] leading-[0.8] tracking-[-0.03em] text-transparent [-webkit-text-stroke:1px_rgba(244,241,234,0.35)]"
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease }}
            aria-label="Art&Co"
          >
            Art<span className="display-italic [-webkit-text-stroke:0]" style={{ color: GOLD }}>&amp;</span>Co
          </motion.p>
          <div className="mt-10 flex flex-col gap-6 border-t border-ivory/10 pt-6 text-[13px] md:flex-row md:items-center md:justify-between">
            <a href={a.interview.url} target="_blank" rel="noreferrer" className="link-reveal inline-flex items-center gap-1 text-ivory/80">
              {l({ en: "Source: Art & Marché, B SMART, 3 November 2026", fr: "Source : Art & Marché, B SMART, 3 novembre 2026" })} <ArrowUpRight size={14} strokeWidth={1.25} />
            </a>
            <p className="max-w-2xl md:text-right">
              {l({
                en: "Independent concept page by Sylvain De Muynck. Ideas are paraphrased from a public interview. Not an official Art&Co page, and no partnership is implied.",
                fr: "Page conceptuelle indépendante de Sylvain De Muynck. Les idées sont résumées d’un entretien public. Ce n’est pas une page officielle d’Art&Co, et aucun partenariat n’est sous-entendu.",
              })}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
