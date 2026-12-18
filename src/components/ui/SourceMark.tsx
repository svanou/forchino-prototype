"use client";

import type { Source } from "@/lib/types";
import { useT } from "@/lib/i18n";

/** Marks a value as demonstration data (dotted underline + dagger) with an accessible title. */
export function Sourced({ source, children }: { source: Source; children: React.ReactNode }) {
  const { t } = useT();
  if (source === "verified") return <>{children}</>;
  const label = source === "listed" ? t("listedPrice") : t("demoValue");
  return (
    <span className="demo-mark" title={label}>
      {children}
      <sup aria-label={label} className="ml-0.5 text-[0.65em] text-bronze">
        {source === "listed" ? "*" : "†"}
      </sup>
    </span>
  );
}

export function DemoBadge({ children, tone = "bronze" }: { children?: React.ReactNode; tone?: "bronze" | "burgundy" | "muted" }) {
  const { t } = useT();
  const color = tone === "burgundy" ? "text-burgundy" : tone === "muted" ? "text-muted" : "text-bronze";
  return <span className={`chip ${color}`}>{children ?? t("demo")}</span>;
}

export function SourceLegend() {
  const { t } = useT();
  return (
    <p className="caption">
      <span className="text-bronze">†</span> {t("demoValue")} · <span className="text-bronze">*</span> {t("listedPrice")}
    </p>
  );
}
