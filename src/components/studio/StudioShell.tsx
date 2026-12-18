"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, BarChart3, LayoutGrid, Package, Rocket, ArrowLeft } from "lucide-react";
import { useDemo } from "@/lib/store";
import { RELEASE_STATES } from "@/lib/demo";

const NAV = [
  { href: "/studio", label: "Overview", icon: LayoutGrid },
  { href: "/studio/live", label: "Live drop", icon: Activity },
  { href: "/studio/releases", label: "Releases", icon: Rocket },
  { href: "/studio/orders", label: "Orders", icon: Package },
  { href: "/studio/analytics", label: "Analytics", icon: BarChart3 },
];

export function StudioShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const state = useDemo((s) => s.releaseState);
  const stateLabel = RELEASE_STATES.find((r) => r.id === state)?.label;
  return (
    <div className="studio min-h-dvh md:grid md:grid-cols-[220px_1fr]">
      <aside className="border-b border-line bg-paper md:sticky md:top-0 md:h-dvh md:border-b-0 md:border-r">
        <div className="flex items-center justify-between px-4 py-4 md:block">
          <div>
            <p className="display text-[1.3rem] leading-none">Forchino Studio</p>
            <p className="mt-1 text-[11px] text-muted">Operations · simulated data</p>
          </div>
          <Link href="/" className="flex items-center gap-1 text-[12px] text-muted hover:text-charcoal md:mt-4">
            <ArrowLeft size={12} /> Storefront
          </Link>
        </div>
        <nav className="no-scrollbar flex gap-1 overflow-x-auto px-2 pb-2 md:mt-2 md:flex-col md:pb-0" aria-label="Studio">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = href === "/studio" ? pathname === "/studio" : pathname.startsWith(href);
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`flex shrink-0 items-center gap-2.5 px-2.5 py-2 text-[13px] ${active ? "bg-charcoal text-ivory" : "text-charcoal/80 hover:bg-ivory"}`}>
                <Icon size={15} strokeWidth={1.5} /> {label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden px-4 pt-8 text-[11px] text-muted md:block">
          <p>Active release</p>
          <p className="mt-1 text-charcoal">Studio Edition No. 01</p>
          <p className="mt-1 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-ok pulse-dot" /> {stateLabel}
          </p>
          <p className="mt-6 leading-relaxed">All figures are simulated and recomputed from the same order ledger. Switch scenarios from the demo panel.</p>
        </div>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function StudioHeader({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line px-5 py-5 md:px-8">
      <div>
        <h1 className="text-[1.35rem] font-medium tracking-tight">{title}</h1>
        {sub && <p className="mt-0.5 text-[12px] text-muted">{sub}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {children}
        <span className="border border-warn/40 bg-warn/5 px-2 py-0.5 text-[11px] text-warn">Simulated data</span>
      </div>
    </header>
  );
}

export function Kpi({ label, value, hint, tone }: { label: string; value: string; hint?: string; tone?: "ok" | "bad" | "warn" }) {
  const c = tone === "ok" ? "text-ok" : tone === "bad" ? "text-bad" : tone === "warn" ? "text-warn" : "text-muted";
  return (
    <div className="panel p-4">
      <p className="text-[11px] text-muted">{label}</p>
      <p className="num mt-1.5 text-[1.6rem] leading-none">{value}</p>
      {hint && <p className={`mt-1.5 text-[11px] ${c}`}>{hint}</p>}
    </div>
  );
}

export function Panel({ title, action, children, className = "" }: { title: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`panel min-w-0 ${className}`}>
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <h2 className="text-[12px] font-medium">{title}</h2>
        {action}
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}
