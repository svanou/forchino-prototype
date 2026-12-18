"use client";

import { useT } from "@/lib/i18n";

export function ChapterMark({ n, title, light = false }: { n: string; title: string; light?: boolean }) {
  const { t } = useT();
  return (
    <div className={`flex items-baseline gap-4 border-t pt-4 text-[13px] ${light ? "border-ivory/20 text-ivory/60" : "border-line text-muted"}`}>
      <span className="tabular-nums">
        {t("chapter")} {n}
      </span>
      <span className={light ? "text-ivory" : "text-charcoal"}>{title}</span>
    </div>
  );
}
