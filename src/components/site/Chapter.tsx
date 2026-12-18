"use client";

export function ChapterMark({ n, title, light = false }: { n: string; title: string; light?: boolean }) {
  return (
    <div className={`flex items-center gap-5 pt-4 text-[11px] uppercase tracking-[0.22em] ${light ? "text-ivory/60" : "text-muted"}`}>
      <span className={`display-italic text-[1.35rem] normal-case tracking-normal ${light ? "text-[#d8b87a]" : "text-bronze"}`}>N° {n}</span>
      <span aria-hidden className={`h-px w-16 ${light ? "bg-ivory/30" : "bg-bronze/50"}`} />
      <span className={light ? "text-ivory" : "text-charcoal"}>{title}</span>
    </div>
  );
}
