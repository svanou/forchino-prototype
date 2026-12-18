"use client";

import { useDemo } from "@/lib/store";

export const CHECKLIST: [string, string][] = [
  ["assets", "Artwork assets approved"],
  ["artist", "Artist approval received"],
  ["product", "Product information complete"],
  ["pricing", "Pricing validated"],
  ["stock", "Stock confirmed"],
  ["shipping", "Shipping rules validated"],
  ["payment", "Payment flow tested"],
  ["analytics", "Analytics verified"],
  ["emails", "Transactional emails tested"],
  ["legal", "Legal content approved"],
  ["mobile", "Mobile experience tested"],
  ["load", "Load testing completed"],
  ["incident", "Incident response plan available"],
];

export function LaunchChecklist({ compact = false }: { compact?: boolean }) {
  const checklist = useDemo((s) => s.checklist);
  const set = useDemo((s) => s.set);
  const done = CHECKLIST.filter(([k]) => checklist[k]).length;
  return (
    <div>
      <div className="flex items-center justify-between text-[12px]">
        <span className="text-muted">
          {done} of {CHECKLIST.length} complete
        </span>
        <span className={done === CHECKLIST.length ? "text-ok" : "text-warn"}>{done === CHECKLIST.length ? "Ready to launch" : "Not ready"}</span>
      </div>
      <div className="mt-2 h-1 bg-ivory">
        <div className="h-full bg-charcoal transition-all" style={{ width: `${(done / CHECKLIST.length) * 100}%` }} />
      </div>
      <ul className={`mt-3 grid gap-x-6 ${compact ? "" : "sm:grid-cols-2"}`}>
        {CHECKLIST.map(([k, label]) => (
          <li key={k}>
            <label className="flex cursor-pointer items-center gap-2.5 border-b border-line py-1.5 text-[13px]">
              <input type="checkbox" className="accent-charcoal" checked={!!checklist[k]} onChange={(e) => set({ checklist: { ...checklist, [k]: e.target.checked } })} />
              <span className={checklist[k] ? "text-muted line-through decoration-stone" : ""}>{label}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
