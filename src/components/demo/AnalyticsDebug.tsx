"use client";

import { useDemo } from "@/lib/store";

export function AnalyticsDebug() {
  const on = useDemo((s) => s.debugAnalytics);
  const events = useDemo((s) => s.events);
  const set = useDemo((s) => s.set);
  if (!on) return null;
  return (
    <aside
      aria-label="Analytics debug"
      className="fixed bottom-4 right-4 z-[70] w-[min(360px,calc(100vw-2rem))] border border-charcoal/80 bg-soft/95 font-mono text-[11px] text-ivory shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-ivory/10 px-3 py-2">
        <span>dataLayer · simulated · {events.length} events</span>
        <button onClick={() => set({ debugAnalytics: false })} className="text-ivory/60 hover:text-ivory">
          hide
        </button>
      </div>
      <ol className="max-h-64 overflow-y-auto">
        {events.length === 0 && <li className="px-3 py-3 text-ivory/50">Interact with the site to see GA4-style events.</li>}
        {events.slice(0, 40).map((e) => (
          <li key={e.id} className="border-b border-ivory/5 px-3 py-1.5">
            <span className="text-[#d8b98c]">{e.name}</span>{" "}
            <span className="text-ivory/40">{new Date(e.at).toLocaleTimeString("en-GB")}</span>
            <div className="truncate text-ivory/60">
              {Object.entries(e.params)
                .filter(([, v]) => v !== undefined)
                .map(([k, v]) => `${k}=${v}`)
                .join(" · ")}
            </div>
          </li>
        ))}
      </ol>
    </aside>
  );
}
