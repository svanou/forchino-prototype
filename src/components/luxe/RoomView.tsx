"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Camera, Download, FlipHorizontal, ImageUp, Ruler, Sofa } from "lucide-react";
import { useT } from "@/lib/i18n";

type Version = { id: string; label: { en: string; fr: string }; heightCm: number; views: string[]; note: { en: string; fr: string } };
type Cut = { url: string; aspect: number };
type Mode = "sample" | "photo" | "camera";

const ROOM_CM = 260; // visible wall height in the sample room
const FLOOR = 0.8; // floor line, as a fraction of stage height
const CONSOLE_CM = 80;
const STAGE_AR = 3 / 2;

/** Removes the white studio background in the browser and returns a tight transparent cut-out. */
async function cutout(src: string): Promise<Cut> {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = src;
  await img.decode();
  const W = 900;
  const H = Math.round((img.naturalHeight / img.naturalWidth) * W);
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, W, H);
  const d = ctx.getImageData(0, 0, W, H);
  const px = d.data;
  // Background luminance from the four corners (studio sweeps are light and neutral).
  const corner = (x: number, y: number) => {
    const i = (y * W + x) * 4;
    return (px[i] + px[i + 1] + px[i + 2]) / 3;
  };
  const L0 = Math.min(250, (corner(4, 4) + corner(W - 5, 4) + corner(4, H - 5) + corner(W - 5, H - 5)) / 4);
  let minX = W, minY = H, maxX = 0, maxY = 0;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const r = px[i], g = px[i + 1], b = px[i + 2];
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      const lum = (r + g + b) / 3;
      const sat = mx - mn;
      let a = 255;
      if (sat < 22) {
        // Neutral: background or shadow. Keep a soft, dark shadow; drop the paper.
        a = Math.max(0, Math.min(255, (L0 - lum - 8) * 2.6));
        if (a < 200) {
          px[i] = px[i + 1] = px[i + 2] = 28;
          a = Math.min(a, 150);
        }
      } else if (lum > L0 - 6 && sat < 34) {
        a = 0;
      }
      px[i + 3] = a;
      if (a > 220) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  ctx.putImageData(d, 0, 0);
  // Tight crop around the solid object, with room for its shadow on the sides.
  const padX = Math.round((maxX - minX) * 0.45);
  const x0 = Math.max(0, minX - padX), x1 = Math.min(W, maxX + padX);
  const y0 = Math.max(0, minY - 2), y1 = Math.min(H, maxY + 6);
  const o = document.createElement("canvas");
  o.width = x1 - x0;
  o.height = y1 - y0;
  o.getContext("2d")!.drawImage(c, x0, y0, o.width, o.height, 0, 0, o.width, o.height);
  return { url: o.toDataURL("image/png"), aspect: o.width / (maxY + 6 - minY + 2) };
}

function SampleRoom({ evening }: { evening: boolean }) {
  const H = 1000, W = H * STAGE_AR;
  const k = H / ROOM_CM;
  const floorY = FLOOR * H;
  const top = floorY - CONSOLE_CM * k;
  const cw = 150 * k, cx = W * 0.5 - cw / 2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="wall" x1="0" x2="1">
          <stop offset="0" stopColor={evening ? "#3A332C" : "#ECE6DC"} />
          <stop offset="0.55" stopColor={evening ? "#4A4037" : "#F3EEE6"} />
          <stop offset="1" stopColor={evening ? "#2E2924" : "#E2DBCF"} />
        </linearGradient>
        <linearGradient id="floor" y1="0" y2="1" x1="0" x2="0">
          <stop offset="0" stopColor={evening ? "#2A241F" : "#C9BBA7"} />
          <stop offset="1" stopColor={evening ? "#1D1916" : "#B4A48D"} />
        </linearGradient>
        <radialGradient id="pool" cx="0.5" cy="0.4" r="0.5">
          <stop offset="0" stopColor={evening ? "rgba(255,196,128,0.35)" : "rgba(255,255,255,0.35)"} />
          <stop offset="1" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
      </defs>
      <rect width={W} height={floorY} fill="url(#wall)" />
      <rect y={floorY} width={W} height={H - floorY} fill="url(#floor)" />
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={i} x1={(i * W) / 13} y1={floorY} x2={(i * W) / 13 + (i - 6.5) * 60} y2={H} stroke={evening ? "#00000030" : "#00000012"} />
      ))}
      <rect y={floorY - 10 * k} width={W} height={10 * k} fill={evening ? "#251F1B" : "#E6DED1"} />
      <ellipse cx={W / 2} cy={top - 120} rx={W * 0.32} ry={H * 0.42} fill="url(#pool)" />
      {/* Framed work on the wall */}
      <rect x={W * 0.17} y={top - 150 * k * 0.9} width={70 * k} height={90 * k} fill={evening ? "#1F1B18" : "#FBF9F4"} stroke={evening ? "#5A4E42" : "#3B342C"} strokeWidth="6" />
      <rect x={W * 0.17 + 9 * k} y={top - 150 * k * 0.9 + 9 * k} width={52 * k} height={72 * k} fill={evening ? "#3E352D" : "#E4DCCD"} />
      {/* Console table, 80 cm */}
      <rect x={cx} y={top} width={cw} height={5 * k} fill={evening ? "#5C4432" : "#7A5C44"} />
      <rect x={cx + 6 * k} y={top + 5 * k} width={3.5 * k} height={CONSOLE_CM * k - 5 * k} fill={evening ? "#4A3628" : "#6A4F3A"} />
      <rect x={cx + cw - 9.5 * k} y={top + 5 * k} width={3.5 * k} height={CONSOLE_CM * k - 5 * k} fill={evening ? "#4A3628" : "#6A4F3A"} />
      <rect x={cx + 6 * k} y={top + 20 * k} width={cw - 12 * k} height={2 * k} fill={evening ? "#4A3628" : "#6A4F3A"} />
      {/* Plant */}
      <rect x={W * 0.8} y={floorY - 45 * k} width={34 * k} height={45 * k} fill={evening ? "#3B332C" : "#D9CFC0"} />
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M ${W * 0.8 + 17 * k} ${floorY - 45 * k} q ${(i - 4) * 18} ${-120 - (i % 3) * 40} ${(i - 4) * 46} ${-180 - (i % 4) * 30}`} stroke={evening ? "#3E4A36" : "#5F7350"} strokeWidth="10" fill="none" strokeLinecap="round" />
      ))}
    </svg>
  );
}

export function RoomView({ versions, title }: { versions: Version[]; title: string }) {
  const { l } = useT();
  const [ver, setVer] = useState(versions[0]);
  const [angle, setAngle] = useState(0);
  const [cut, setCut] = useState<Cut | null>(null);
  const [cutErr, setCutErr] = useState(false);
  const [mode, setMode] = useState<Mode>("sample");
  const [evening, setEvening] = useState(false);
  const [photo, setPhoto] = useState<{ url: string; ar: number } | null>(null);
  const [kPerCm, setK] = useState(1 / ROOM_CM); // stage-height fraction per cm
  const [pos, setPos] = useState({ x: 0.5, y: FLOOR - CONSOLE_CM / ROOM_CM });
  const [flip, setFlip] = useState(false);
  const [light, setLight] = useState({ b: 1, w: 0, auto: true });
  const [calib, setCalib] = useState<{ pts: { x: number; y: number }[]; cm: number } | null>(null);
  const [camErr, setCamErr] = useState("");
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const dragging = useRef(false);

  const src = ver.views[Math.min(angle, ver.views.length - 1)];
  useEffect(() => {
    let alive = true;
    queueMicrotask(() => setCut(null));
    cutout(src)
      .then((c) => alive && setCut(c))
      .catch(() => alive && setCutErr(true));
    return () => {
      alive = false;
    };
  }, [src]);

  const stopCam = useCallback(() => {
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
  }, []);
  useEffect(() => stopCam, [stopCam]);

  const ar = mode === "photo" && photo ? photo.ar : STAGE_AR;

  // Photometric match: sample the background around the base and adapt brightness and warmth.
  const sampleLight = useCallback(() => {
    if (!light.auto) return;
    const c = document.createElement("canvas");
    c.width = 48;
    c.height = 32;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    try {
      if (mode === "camera" && video.current?.videoWidth) ctx.drawImage(video.current, 0, 0, 48, 32);
      else if (mode === "photo" && photo) {
        const im = new Image();
        im.src = photo.url;
        if (!im.complete) return;
        ctx.drawImage(im, 0, 0, 48, 32);
      } else {
        setLight((s) => ({ ...s, b: evening ? 0.72 : 1, w: evening ? 0.22 : 0 }));
        return;
      }
      const x = Math.max(0, Math.min(40, Math.round(pos.x * 48) - 4));
      const y = Math.max(0, Math.min(24, Math.round(pos.y * 32) - 8));
      const p = ctx.getImageData(x, y, 8, 8).data;
      let r = 0, g = 0, b = 0;
      for (let i = 0; i < p.length; i += 4) { r += p[i]; g += p[i + 1]; b += p[i + 2]; }
      const n = p.length / 4;
      r /= n; g /= n; b /= n;
      const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      setLight((s) => ({ ...s, b: Math.max(0.55, Math.min(1.15, 0.45 + lum * 0.8)), w: Math.max(-0.1, Math.min(0.35, (r - b) / 255)) }));
    } catch {
      /* cross-origin frames are ignored */
    }
  }, [light.auto, mode, photo, pos, evening]);
  useEffect(() => {
    queueMicrotask(sampleLight);
    if (mode !== "camera") return;
    const t = setInterval(sampleLight, 1200);
    return () => clearInterval(t);
  }, [sampleLight, mode]);

  const choose = async (m: Mode) => {
    setCamErr("");
    if (m !== "camera") stopCam();
    if (m === "sample") {
      setK(1 / ROOM_CM);
      setPos({ x: 0.5, y: FLOOR - CONSOLE_CM / ROOM_CM });
    }
    if (m === "camera") {
      try {
        const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
        stream.current = s;
        setMode("camera");
        setK(1 / 220);
        setPos({ x: 0.5, y: 0.72 });
        requestAnimationFrame(() => {
          if (video.current) {
            video.current.srcObject = s;
            void video.current.play();
          }
        });
        return;
      } catch {
        setCamErr(l({ en: "The camera is unavailable. Use a photo of your room instead.", fr: "Caméra indisponible. Utilisez plutôt une photo de votre pièce." }));
        return;
      }
    }
    setMode(m);
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    const im = new Image();
    im.onload = () => {
      stopCam();
      setPhoto({ url, ar: im.naturalWidth / im.naturalHeight });
      setMode("photo");
      setK(1 / 240);
      setPos({ x: 0.5, y: 0.75 });
      setCalib({ pts: [], cm: 75 });
    };
    im.src = url;
  };

  const rel = (e: React.PointerEvent) => {
    const r = stage.current!.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
  };
  const onStageDown = (e: React.PointerEvent) => {
    if (calib && calib.pts.length < 2) {
      const p = rel(e);
      const pts = [...calib.pts, p];
      if (pts.length === 2) {
        const r = stage.current!.getBoundingClientRect();
        const dy = (pts[1].y - pts[0].y) * r.height;
        const dx = (pts[1].x - pts[0].x) * r.width;
        const lenFrac = Math.hypot(dx, dy) / r.height;
        setK(lenFrac / calib.cm);
        setCalib(null);
      } else setCalib({ ...calib, pts });
      return;
    }
  };
  const onObjDown = (e: React.PointerEvent) => {
    if (calib) return;
    e.stopPropagation();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    dragging.current = true;
  };
  const onObjMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const p = rel(e);
    setPos({ x: Math.max(0.05, Math.min(0.95, p.x)), y: Math.max(0.1, Math.min(1, p.y)) });
  };
  const onObjUp = () => {
    if (dragging.current) sampleLight();
    dragging.current = false;
  };

  const hFrac = ver.heightCm * kPerCm;
  const filter = `brightness(${light.b}) sepia(${Math.max(0, light.w)}) saturate(${1 + Math.max(0, light.w) * 0.4}) hue-rotate(${light.w < 0 ? 8 : 0}deg)`;

  const save = async () => {
    if (!cut || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    const Wd = 1800, Hd = Math.round(Wd / (r.width / r.height));
    const c = document.createElement("canvas");
    c.width = Wd;
    c.height = Hd;
    const ctx = c.getContext("2d")!;
    if (mode === "camera" && video.current) ctx.drawImage(video.current, 0, 0, Wd, Hd);
    else if (mode === "photo" && photo) {
      const im = new Image();
      im.src = photo.url;
      await im.decode();
      ctx.drawImage(im, 0, 0, Wd, Hd);
    } else {
      const svg = stage.current.querySelector("svg");
      if (svg) {
        const xml = new XMLSerializer().serializeToString(svg);
        const im = new Image();
        im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
        await im.decode();
        ctx.drawImage(im, 0, 0, Wd, Hd);
      }
    }
    const im = new Image();
    im.src = cut.url;
    await im.decode();
    const h = hFrac * Hd, w = h * cut.aspect;
    const x = pos.x * Wd - w / 2, y = pos.y * Hd - h;
    ctx.save();
    ctx.filter = filter;
    if (flip) {
      ctx.translate(x + w, y);
      ctx.scale(-1, 1);
      ctx.drawImage(im, 0, 0, w, h);
    } else ctx.drawImage(im, x, y, w, h);
    ctx.restore();
    ctx.fillStyle = "rgba(0,0,0,0.55)";
    ctx.font = `${Math.round(Hd * 0.018)}px sans-serif`;
    ctx.fillText(`${title} · © Guillermo Forchino · concept visualisation`, Hd * 0.02, Hd - Hd * 0.02);
    const a = document.createElement("a");
    a.download = `${title.toLowerCase().replace(/\s+/g, "-")}-in-my-room.png`;
    a.href = c.toDataURL("image/png");
    a.click();
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={l({ en: "Version", fr: "Version" })}>
        {versions.map((v) => (
          <button key={v.id} onClick={() => { setVer(v); setAngle(0); }} aria-pressed={ver.id === v.id} className={`chip ${ver.id === v.id ? "border-charcoal bg-charcoal text-ivory" : ""}`}>
            {l(v.label)}
          </button>
        ))}
      </div>

      <div
        ref={stage}
        className={`relative mt-4 w-full touch-none select-none overflow-hidden bg-[#ECE6DC] ${calib ? "cursor-crosshair" : ""}`}
        style={{ aspectRatio: String(ar) }}
        onPointerDown={onStageDown}
      >
        {mode === "sample" && <SampleRoom evening={evening} />}
        {mode === "photo" && photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo.url} alt={l({ en: "Your room", fr: "Votre pièce" })} className="absolute inset-0 h-full w-full object-cover" />
        )}
        {mode === "camera" && <video ref={video} playsInline muted className="absolute inset-0 h-full w-full object-cover" />}

        {cut ? (
          <div
            className="absolute cursor-grab active:cursor-grabbing"
            style={{ left: `${pos.x * 100}%`, top: `${pos.y * 100}%`, height: `${hFrac * 100}%`, aspectRatio: String(cut.aspect), transform: `translate(-50%, -100%) scaleX(${flip ? -1 : 1})` }}
            onPointerDown={onObjDown}
            onPointerMove={onObjMove}
            onPointerUp={onObjUp}
            role="img"
            aria-label={`${title}, ${ver.heightCm} cm`}
          >
            <div className="absolute -bottom-[3%] left-1/2 h-[6%] w-[70%] -translate-x-1/2 rounded-[50%] bg-black/35 blur-[6px]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cut.url} alt="" draggable={false} className="relative h-full w-full" style={{ filter, transition: "filter 0.6s" }} />
          </div>
        ) : (
          <p className="absolute inset-0 flex items-center justify-center text-[13px] text-muted">
            {cutErr ? l({ en: "This photograph could not be prepared.", fr: "Cette photographie n’a pas pu être préparée." }) : l({ en: "Preparing the cut-out…", fr: "Détourage en cours…" })}
          </p>
        )}

        {calib && (
          <div className="pointer-events-none absolute inset-x-0 top-0 bg-charcoal/80 px-4 py-3 text-[13px] text-ivory">
            {calib.pts.length === 0
              ? l({ en: `Tap the bottom, then the top, of something ${calib.cm} cm tall.`, fr: `Touchez le bas puis le haut d’un objet de ${calib.cm} cm.` })
              : l({ en: "Now tap the top.", fr: "Touchez maintenant le haut." })}
            {calib.pts.map((p, i) => (
              <span key={i} className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ivory bg-bronze" style={{ left: `${p.x * 100}%`, top: `calc(${p.y * 100}% )` }} />
            ))}
          </div>
        )}
        <span className="pointer-events-none absolute bottom-2 right-2 bg-paper/80 px-1.5 py-0.5 text-[10px] text-muted">
          {ver.heightCm} cm · {l({ en: "to scale", fr: "à l’échelle" })}
        </span>
      </div>

      {/* Controls */}
      <div className="mt-4 grid gap-5 md:grid-cols-2">
        <div>
          <p className="text-[12px] text-muted">{l({ en: "Room", fr: "Pièce" })}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button className={`chip ${mode === "sample" ? "border-charcoal bg-charcoal text-ivory" : ""}`} onClick={() => choose("sample")}>
              <Sofa size={13} strokeWidth={1.5} /> {l({ en: "Sample room", fr: "Pièce témoin" })}
            </button>
            <label className={`chip cursor-pointer ${mode === "photo" ? "border-charcoal bg-charcoal text-ivory" : ""}`}>
              <ImageUp size={13} strokeWidth={1.5} /> {l({ en: "Photo of my room", fr: "Photo de ma pièce" })}
              <input type="file" accept="image/*" className="sr-only" onChange={onFile} />
            </label>
            <button className={`chip ${mode === "camera" ? "border-charcoal bg-charcoal text-ivory" : ""}`} onClick={() => choose("camera")}>
              <Camera size={13} strokeWidth={1.5} /> {l({ en: "Live camera", fr: "Caméra en direct" })}
            </button>
            {mode === "sample" && (
              <button className="chip" onClick={() => setEvening((v) => !v)} aria-pressed={evening}>
                {evening ? l({ en: "Day", fr: "Jour" }) : l({ en: "Evening", fr: "Soir" })}
              </button>
            )}
          </div>
          {camErr && <p className="mt-2 text-[13px] text-bad" role="alert">{camErr}</p>}
          {mode !== "sample" && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px]">
              <Ruler size={14} strokeWidth={1.5} />
              {l({ en: "Set the scale with", fr: "Régler l’échelle avec" })}
              {[
                [75, l({ en: "a table (75 cm)", fr: "une table (75 cm)" })],
                [204, l({ en: "a door (204 cm)", fr: "une porte (204 cm)" })],
                [29.7, l({ en: "an A4 sheet (29.7 cm)", fr: "une feuille A4 (29,7 cm)" })],
              ].map(([cm, lab]) => (
                <button key={String(cm)} className="link" onClick={() => setCalib({ pts: [], cm: Number(cm) })}>
                  {lab}
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <p className="text-[12px] text-muted">{l({ en: "View and light", fr: "Vue et lumière" })}</p>
          {ver.views.length > 1 && (
            <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto">
              {ver.views.map((v, i) => (
                <button key={v} onClick={() => setAngle(i)} aria-pressed={angle === i} aria-label={`${l({ en: "View", fr: "Vue" })} ${i + 1}`} className={`h-12 w-16 shrink-0 border bg-white ${angle === i ? "border-charcoal" : "border-line"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={v} alt="" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          )}
          <div className="mt-3 flex flex-wrap items-center gap-4 text-[13px]">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={light.auto} onChange={(e) => setLight((s) => ({ ...s, auto: e.target.checked }))} className="accent-charcoal" />
              {l({ en: "Match the room’s light", fr: "Accorder à la lumière de la pièce" })}
            </label>
            <label className="flex items-center gap-2">
              {l({ en: "Light", fr: "Lumière" })}
              <input type="range" min={0.5} max={1.2} step={0.01} value={light.b} onChange={(e) => setLight((s) => ({ ...s, b: Number(e.target.value), auto: false }))} />
            </label>
            <label className="flex items-center gap-2">
              {l({ en: "Size", fr: "Taille" })}
              <input type="range" min={0.3} max={3} step={0.01} value={kPerCm * ROOM_CM} onChange={(e) => setK(Number(e.target.value) / ROOM_CM)} aria-label={l({ en: "Perspective size", fr: "Taille en perspective" })} />
            </label>
            <button className="chip" onClick={() => setFlip((f) => !f)} aria-pressed={flip}>
              <FlipHorizontal size={13} strokeWidth={1.5} /> {l({ en: "Mirror", fr: "Miroir" })}
            </button>
            <button className="chip" onClick={save} disabled={!cut}>
              <Download size={13} strokeWidth={1.5} /> {l({ en: "Save the image", fr: "Enregistrer l’image" })}
            </button>
          </div>
        </div>
      </div>
      <p className="caption mt-4">
        {l(ver.note)}{" "}
        {l({
          en: "The cut-out is made in your browser from the published photograph; your room photo and camera never leave your device. Scale uses the sample room’s 80 cm console, or the reference you set; perspective is approximate.",
          fr: "Le détourage est fait dans votre navigateur à partir de la photographie publiée ; la photo de votre pièce et la caméra ne quittent jamais votre appareil. L’échelle utilise la console de 80 cm de la pièce témoin, ou la référence que vous indiquez ; la perspective est approximative.",
        })}
      </p>
    </div>
  );
}
