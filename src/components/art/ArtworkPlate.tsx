import { useId } from "react";
import type { PlateStyle } from "@/lib/types";

/**
 * Original illustrative "concept plates". They stand in for artwork photography
 * whose reuse has not been authorised. They are deliberately interpretive —
 * a stylised maquette in the spirit of a character, never a copy of a work.
 */

export type PlateCrop = "full" | "head" | "middle" | "base" | "wide";

const CROPS: Record<PlateCrop, string> = {
  full: "0 0 800 1000",
  head: "220 180 380 475",
  middle: "160 380 480 600",
  base: "120 560 560 440",
  wide: "-200 100 1200 750",
};

function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, (n >> 16) + amt));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
  const b = Math.max(0, Math.min(255, (n & 255) + amt));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

function Head({ cx, cy, r, id, skin, hat, accent, face = "smile", nose = 1 }: { cx: number; cy: number; r: number; id: string; skin: string; hat?: "cap" | "none" | "hair" | "party" | "bald"; accent: string; face?: "smile" | "calm" | "cry" | "shades"; nose?: number }) {
  return (
    <g>
      <ellipse cx={cx - r * 0.95} cy={cy + r * 0.08} rx={r * 0.16} ry={r * 0.22} fill={shade(skin, -18)} />
      <ellipse cx={cx + r * 0.95} cy={cy + r * 0.08} rx={r * 0.16} ry={r * 0.22} fill={shade(skin, -18)} />
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-skin)`} />
      {hat === "hair" && <path d={`M${cx - r * 0.95} ${cy - r * 0.15} Q${cx - r * 0.7} ${cy - r * 1.15} ${cx + r * 0.1} ${cy - r * 1.02} Q${cx + r * 0.85} ${cy - r * 0.95} ${cx + r * 0.96} ${cy - r * 0.2} Q${cx + r * 0.5} ${cy - r * 0.65} ${cx - r * 0.95} ${cy - r * 0.15}Z`} fill={shade(accent, -60)} />}
      {hat === "cap" && (
        <g>
          <path d={`M${cx - r * 0.98} ${cy - r * 0.18} Q${cx - r * 0.9} ${cy - r * 1.1} ${cx} ${cy - r * 1.05} Q${cx + r * 0.95} ${cy - r * 1.02} ${cx + r * 0.98} ${cy - r * 0.25}Z`} fill={accent} />
          <path d={`M${cx + r * 0.2} ${cy - r * 0.3} Q${cx + r * 1.2} ${cy - r * 0.42} ${cx + r * 1.45} ${cy - r * 0.15} Q${cx + r * 1.0} ${cy - r * 0.08} ${cx + r * 0.2} ${cy - r * 0.16}Z`} fill={shade(accent, -30)} />
        </g>
      )}
      {hat === "party" && <path d={`M${cx - r * 0.3} ${cy - r * 0.9} L${cx + r * 0.05} ${cy - r * 1.75} L${cx + r * 0.42} ${cy - r * 0.88}Z`} fill={accent} />}
      {face === "shades" ? (
        <g fill="#141414">
          <rect x={cx - r * 0.62} y={cy - r * 0.2} width={r * 0.5} height={r * 0.26} rx={r * 0.08} />
          <rect x={cx + r * 0.05} y={cy - r * 0.2} width={r * 0.5} height={r * 0.26} rx={r * 0.08} />
          <rect x={cx - r * 0.12} y={cy - r * 0.14} width={r * 0.2} height={r * 0.05} />
        </g>
      ) : (
        <g stroke="#2a2420" strokeWidth={r * 0.045} strokeLinecap="round" fill="none">
          {face === "cry" ? (
            <>
              <path d={`M${cx - r * 0.45} ${cy - r * 0.05} q${r * 0.14} ${-r * 0.1} ${r * 0.28} 0`} />
              <path d={`M${cx + r * 0.18} ${cy - r * 0.05} q${r * 0.14} ${-r * 0.1} ${r * 0.28} 0`} />
            </>
          ) : (
            <>
              <path d={`M${cx - r * 0.45} ${cy - r * 0.1} q${r * 0.14} ${r * 0.12} ${r * 0.28} 0`} />
              <path d={`M${cx + r * 0.18} ${cy - r * 0.1} q${r * 0.14} ${r * 0.12} ${r * 0.28} 0`} />
            </>
          )}
        </g>
      )}
      {face === "cry" ? (
        <ellipse cx={cx + r * 0.05} cy={cy + r * 0.58} rx={r * 0.16} ry={r * 0.22} fill="#2a1b17" />
      ) : (
        <path d={`M${cx - r * 0.25} ${cy + r * 0.55} q${r * 0.3} ${face === "smile" ? r * 0.2 : r * 0.04} ${r * 0.6} 0`} stroke="#5a3226" strokeWidth={r * 0.05} fill="none" strokeLinecap="round" />
      )}
      <ellipse cx={cx + r * 0.12} cy={cy + r * 0.25} rx={r * 0.3 * nose} ry={r * 0.25 * nose} fill={`url(#${id}-nose)`} />
    </g>
  );
}

function Figure({ x, y, s, id, p, hat = "none", face = "smile", arms = "down", belly = 1 }: { x: number; y: number; s: number; id: string; p: PlateStyle; hat?: "cap" | "none" | "hair" | "party" | "bald"; face?: "smile" | "calm" | "cry" | "shades"; arms?: "down" | "swing" | "putt" | "hold" | "up"; belly?: number }) {
  const legs = shade(p.body, -45);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-52} y={120} width={40} height={150} rx={18} fill={legs} />
      <rect x={12} y={120} width={40} height={150} rx={18} fill={legs} />
      <ellipse cx={-38} cy={272} rx={40} ry={18} fill="#1f1b18" />
      <ellipse cx={38} cy={272} rx={40} ry={18} fill="#1f1b18" />
      <ellipse cx={0} cy={70} rx={112 * belly} ry={125} fill={`url(#${id}-body)`} />
      {arms === "down" && (
        <g stroke={shade(p.body, -20)} strokeWidth={34} strokeLinecap="round" fill="none">
          <path d="M-100 20 Q-135 90 -118 150" />
          <path d="M100 20 Q135 90 118 150" />
        </g>
      )}
      {arms === "up" && (
        <g stroke={shade(p.body, -20)} strokeWidth={34} strokeLinecap="round" fill="none">
          <path d="M-100 10 Q-160 -40 -150 -110" />
          <path d="M100 10 Q160 -40 150 -110" />
        </g>
      )}
      {(arms === "swing" || arms === "putt" || arms === "hold") && (
        <g stroke={shade(p.body, -20)} strokeWidth={34} strokeLinecap="round" fill="none">
          <path d={arms === "swing" ? "M-95 15 Q-40 90 40 70" : "M-95 25 Q-60 110 10 120"} />
          <path d={arms === "swing" ? "M95 15 Q90 70 50 72" : "M95 25 Q70 110 20 122"} />
        </g>
      )}
      <ellipse cx={-20} cy={40} rx={36} ry={60} fill="#fff" opacity={0.08} />
      <Head cx={0} cy={-150} r={110} id={id} skin={p.skin} hat={hat} accent={p.accent} face={face} />
    </g>
  );
}

export function ArtworkPlate({
  plate,
  title,
  crop = "full",
  className,
  seed = 0,
  slice = true,
}: {
  plate: PlateStyle;
  title: string;
  crop?: PlateCrop;
  className?: string;
  seed?: number;
  slice?: boolean;
}) {
  const id = useId().replace(/[:«»]/g, "");
  const p = plate;
  const tilt = ((seed % 7) - 3) * 0.6;

  const scene = () => {
    switch (p.motif) {
      case "golfer":
        return (
          <g transform={`rotate(${tilt} 400 700)`}>
            <line x1={440} y1={540} x2={590} y2={735} stroke="#2b2b2b" strokeWidth={9} strokeLinecap="round" />
            <path d="M582 724 q28 6 40 18 q-18 8 -46 -2z" fill="#3a3a3a" />
            <Figure x={400} y={470} s={1} id={id} p={p} hat="cap" arms="swing" />
            <circle cx={660} cy={742} r={11} fill="#fbfbf8" />
          </g>
        );
      case "putter":
        return (
          <g>
            <line x1={420} y1={600} x2={470} y2={738} stroke="#2b2b2b" strokeWidth={9} strokeLinecap="round" />
            <rect x={452} y={732} width={50} height={14} rx={4} fill="#3a3a3a" />
            <circle cx={560} cy={740} r={11} fill="#fbfbf8" />
            <ellipse cx={660} cy={748} rx={26} ry={7} fill="#1d1d1b" opacity={0.7} />
            <g transform="rotate(14 400 600)">
              <Figure x={390} y={500} s={0.95} id={id} p={p} hat="hair" arms="putt" face="calm" />
            </g>
          </g>
        );
      case "cart":
        return (
          <g>
            <rect x={150} y={330} width={20} height={300} fill={shade(p.body, -40)} />
            <rect x={630} y={330} width={20} height={300} fill={shade(p.body, -40)} />
            <rect x={130} y={310} width={540} height={36} rx={10} fill={p.accent} />
            <g transform="translate(330 440) scale(0.6)">
              <Head cx={0} cy={0} r={110} id={id} skin={p.skin} hat="cap" accent={shade(p.accent, 30)} />
            </g>
            <g transform="translate(500 450) scale(0.56)">
              <Head cx={0} cy={0} r={110} id={id} skin={shade(p.skin, -10)} hat="hair" accent={p.accent} face="calm" />
            </g>
            <path d="M120 560 Q120 520 170 515 L640 515 Q690 520 690 580 L690 690 Q690 720 660 720 L150 720 Q120 720 120 690Z" fill={`url(#${id}-body)`} />
            <rect x={600} y={430} width={70} height={130} rx={8} fill={shade(p.accent, -20)} />
            <line x1={612} y1={430} x2={612} y2={360} stroke="#333" strokeWidth={6} />
            <line x1={640} y1={430} x2={644} y2={370} stroke="#333" strokeWidth={6} />
            {[230, 580].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy={740} r={62} fill="#1c1c1c" />
                <circle cx={cx} cy={740} r={26} fill="#c9c6bf" />
              </g>
            ))}
          </g>
        );
      case "car":
        return (
          <g>
            <path d="M110 600 Q120 470 260 450 L300 370 Q320 340 380 340 L520 340 Q580 340 600 380 L640 460 Q700 470 700 560 L700 680 L110 680Z" fill={`url(#${id}-body)`} />
            <path d="M320 380 L520 380 Q560 380 575 450 L300 450Z" fill={shade(p.bg, 20)} opacity={0.85} />
            <g transform="translate(420 455) scale(0.48)">
              <Head cx={0} cy={0} r={110} id={id} skin={p.skin} hat="cap" accent={p.accent} />
            </g>
            <rect x={420} y={318} width={70} height={24} rx={4} fill={p.accent} />
            {[240, 580].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy={700} r={70} fill="#141414" />
                <circle cx={cx} cy={700} r={30} fill="#b9b6ae" />
              </g>
            ))}
            <circle cx={690} cy={560} r={20} fill="#f2e9c8" />
          </g>
        );
      case "musicians":
        return (
          <g>
            <g transform="translate(-130 40) scale(0.82)">
              <Figure x={400} y={500} s={1} id={id} p={p} hat="hair" arms="hold" face="calm" />
              <ellipse cx={420} cy={600} rx={70} ry={90} fill={p.accent} />
              <circle cx={420} cy={590} r={18} fill="#2a1d12" />
              <rect x={460} y={440} width={22} height={170} fill={shade(p.accent, -50)} transform="rotate(40 470 520)" />
            </g>
            <g transform="translate(190 60) scale(0.78)">
              <Figure x={400} y={500} s={1} id={id} p={{ ...p, body: shade(p.body, 40) }} hat="cap" arms="hold" belly={1.15} face="smile" />
              <path d="M450 470 Q470 620 430 650 Q390 680 380 630" stroke={p.accent} strokeWidth={26} fill="none" strokeLinecap="round" />
            </g>
          </g>
        );
      case "pool":
        return (
          <g>
            <ellipse cx={400} cy={700} rx={360} ry={130} fill={p.accent} opacity={0.75} />
            <ellipse cx={400} cy={690} rx={300} ry={100} fill={shade(p.accent, 30)} opacity={0.6} />
            <ellipse cx={400} cy={640} rx={230} ry={90} fill={p.body} />
            <ellipse cx={400} cy={625} rx={150} ry={50} fill={shade(p.accent, 10)} />
            <ellipse cx={400} cy={570} rx={130} ry={100} fill={p.skin} />
            <ellipse cx={400} cy={600} rx={120} ry={40} fill="#b4343a" />
            <g transform="translate(400 420) scale(0.82)">
              <Head cx={0} cy={0} r={110} id={id} skin={p.skin} hat="none" accent={p.accent} face="shades" />
            </g>
          </g>
        );
      case "pair":
        return (
          <g>
            <g transform="translate(-140 60) scale(0.8)">
              <Figure x={400} y={500} s={1} id={id} p={p} hat="hair" arms="down" face="smile" />
            </g>
            <g transform="translate(160 40) scale(0.85)">
              <Figure x={400} y={500} s={1} id={id} p={{ ...p, body: p.accent }} hat="cap" arms="down" belly={1.2} face="calm" />
            </g>
          </g>
        );
      case "family":
        return (
          <g>
            <g transform="translate(-200 50) scale(0.78)">
              <Figure x={400} y={500} s={1} id={id} p={p} hat="cap" arms="down" belly={1.25} />
            </g>
            <g transform="translate(200 70) scale(0.74)">
              <Figure x={400} y={500} s={1} id={id} p={{ ...p, body: p.accent }} hat="hair" arms="down" face="calm" />
            </g>
            <g transform="translate(150 380) scale(0.5)">
              <Figure x={400} y={500} s={1} id={id} p={{ ...p, body: shade(p.body, 60) }} hat="hair" arms="up" />
            </g>
          </g>
        );
      case "wine":
        return (
          <g>
            <Figure x={400} y={470} s={1} id={id} p={p} hat="bald" arms="hold" face="calm" />
            <path d="M372 345 l28 18 l28 -18 l0 30 l-28 -18 l-28 18z" fill={p.accent} />
            <path d="M470 470 q0 60 40 60 q40 0 40 -60z" fill="#f4efe6" opacity={0.85} />
            <path d="M474 500 q36 14 72 0 q-4 30 -36 30 q-32 0 -36 -30z" fill="#702d32" />
            <line x1={510} y1={530} x2={510} y2={590} stroke="#f4efe6" strokeWidth={5} />
            <ellipse cx={510} cy={592} rx={24} ry={6} fill="#f4efe6" />
          </g>
        );
      case "papier":
        return (
          <g filter={`url(#${id}-rough)`}>
            <path d="M290 820 Q280 600 330 480 Q350 420 400 420 Q460 420 480 500 Q520 640 510 820Z" fill={p.body} />
            <path d="M330 520 Q250 560 230 650" stroke={shade(p.body, -20)} strokeWidth={36} strokeLinecap="round" fill="none" />
            <path d="M470 520 Q560 520 600 430" stroke={shade(p.body, -20)} strokeWidth={36} strokeLinecap="round" fill="none" />
            <g transform="translate(405 320) scale(0.95)">
              <Head cx={0} cy={0} r={110} id={id} skin={p.skin} hat="bald" accent={p.accent} face="cry" nose={1.2} />
            </g>
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={`M${300 + i * 45} ${560 + (i % 2) * 40} q20 -10 40 4`} stroke={shade(p.body, -50)} strokeWidth={4} fill="none" opacity={0.6} />
            ))}
          </g>
        );
      case "heat":
        return (
          <g>
            <circle cx={600} cy={230} r={150} fill={`url(#${id}-sun)`} />
            <path d="M240 790 L300 600 L560 600 L600 790" stroke="#6b4a2a" strokeWidth={10} fill="none" />
            <path d="M260 640 Q420 560 590 640 L560 760 L300 760Z" fill={p.accent} opacity={0.9} />
            <g transform="translate(410 560) scale(0.7)">
              <Figure x={0} y={0} s={1} id={id} p={p} hat="none" arms="down" face="shades" belly={1.25} />
            </g>
            <path d="M120 860 q60 -20 120 0 t120 0 t120 0 t120 0 t120 0" stroke={shade(p.bg, -40)} strokeWidth={3} fill="none" opacity={0.7} />
          </g>
        );
      case "care":
        return (
          <g>
            <rect x={260} y={560} width={300} height={30} fill={shade(p.body, -60)} />
            <rect x={270} y={590} width={16} height={210} fill={shade(p.body, -70)} />
            <rect x={534} y={590} width={16} height={210} fill={shade(p.body, -70)} />
            <rect x={260} y={380} width={30} height={200} fill={shade(p.body, -60)} />
            <g transform="translate(410 470) scale(0.78)">
              <Figure x={0} y={0} s={1} id={id} p={p} hat="party" arms="down" face="calm" />
            </g>
            <rect x={330} y={770} width={40} height={30} fill={p.accent} />
            <rect x={450} y={770} width={40} height={30} fill={p.accent} />
          </g>
        );
      case "object":
        return (
          <g>
            <rect x={200} y={720} width={400} height={280} fill={shade(p.bg, 14)} />
            <rect x={200} y={720} width={400} height={6} fill={shade(p.bg, -20)} />
            <g transform="rotate(-4 400 600)">
              <rect x={270} y={360} width={260} height={360} fill={p.body} />
              <rect x={270} y={360} width={24} height={360} fill={shade(p.body, -30)} />
              <rect x={320} y={420} width={170} height={2} fill={p.accent} />
              <rect x={320} y={440} width={120} height={2} fill={p.accent} />
              <g transform="translate(405 600) scale(0.42)">
                <Head cx={0} cy={0} r={110} id={id} skin={p.skin} hat="cap" accent={p.accent} />
              </g>
            </g>
          </g>
        );
      default:
        return <Figure x={400} y={470} s={1} id={id} p={p} hat={seed % 3 === 0 ? "cap" : "hair"} arms="down" face={seed % 2 ? "smile" : "calm"} />;
    }
  };

  return (
    <svg
      viewBox={CROPS[crop]}
      preserveAspectRatio={slice ? "xMidYMid slice" : "xMidYMid meet"}
      className={className}
      role="img"
      aria-label={`${title} — concept plate (original illustration, not a photograph of the work)`}
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={shade(p.bg, 10)} />
          <stop offset="0.7" stopColor={p.bg} />
          <stop offset="1" stopColor={shade(p.bg, -14)} />
        </linearGradient>
        <radialGradient id={`${id}-light`} cx="0.35" cy="0.25" r="0.8">
          <stop offset="0" stopColor="#fff" stopOpacity="0.32" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-skin`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor={shade(p.skin, 28)} />
          <stop offset="0.6" stopColor={p.skin} />
          <stop offset="1" stopColor={shade(p.skin, -40)} />
        </radialGradient>
        <radialGradient id={`${id}-nose`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor={shade(p.skin, 20)} />
          <stop offset="1" stopColor={shade(p.skin, -45)} />
        </radialGradient>
        <radialGradient id={`${id}-body`} cx="0.35" cy="0.3" r="0.85">
          <stop offset="0" stopColor={shade(p.body, 35)} />
          <stop offset="0.65" stopColor={p.body} />
          <stop offset="1" stopColor={shade(p.body, -45)} />
        </radialGradient>
        <radialGradient id={`${id}-sun`}>
          <stop offset="0" stopColor="#fff4d6" />
          <stop offset="0.5" stopColor={p.accent} stopOpacity="0.55" />
          <stop offset="1" stopColor={p.accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={shade(p.bg, -16)} />
          <stop offset="1" stopColor={shade(p.bg, -30)} />
        </linearGradient>
        <radialGradient id={`${id}-vignette`} cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.16" />
        </radialGradient>
        <radialGradient id={`${id}-shadow`}>
          <stop offset="0" stopColor="#000" stopOpacity="0.32" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-rough`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={seed + 3} />
          <feDisplacementMap in="SourceGraphic" scale="9" />
        </filter>
        <filter id={`${id}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.06 0" />
        </filter>
      </defs>
      <rect x="-400" y="-200" width="1600" height="1400" fill={`url(#${id}-bg)`} />
      <rect x="-400" y="740" width="1600" height="500" fill={`url(#${id}-floor)`} />
      <ellipse cx="400" cy="748" rx="290" ry="34" fill={`url(#${id}-shadow)`} />
      <g transform="translate(0 0)">{scene()}</g>
      <rect x="-400" y="-200" width="1600" height="1400" fill={`url(#${id}-light)`} />
      <rect x="-400" y="-200" width="1600" height="1400" fill={`url(#${id}-vignette)`} />
      <rect x="-400" y="-200" width="1600" height="1400" filter={`url(#${id}-grain)`} />
    </svg>
  );
}
