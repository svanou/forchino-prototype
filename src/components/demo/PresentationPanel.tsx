"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useDemo } from "@/lib/store";
import { applyReleaseState, RELEASE_PATH, RELEASE_STATES } from "@/lib/demo";
import { commerce } from "@/lib/commerce/mock-adapter";
import { studioEdition, studioEditionProduct } from "@/lib/data/catalogue";
import { Sheet } from "@/components/ui/Dialog";
import { RaceSimulation } from "./RaceSimulation";

type Shortcut = { key: string; label: string; run: () => void | Promise<void> };

export function PresentationPanel() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [race, setRace] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const hidden = useDemo((s) => s.controlsHidden);
  const state = useDemo((s) => s.releaseState);
  const debug = useDemo((s) => s.debugAnalytics);
  const set = useDemo((s) => s.set);

  const flash = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(null), 2200);
  };

  const shortcuts: Shortcut[] = [
    { key: "1", label: "Discover the artist", run: () => router.push("/artist") },
    { key: "2", label: "Explore the archive", run: () => router.push("/works") },
    {
      key: "3",
      label: "Discover the next release",
      run: () => {
        applyReleaseState("registration");
        router.push(RELEASE_PATH);
      },
    },
    {
      key: "4",
      label: "Open public sales",
      run: () => {
        applyReleaseState("public");
        router.push(RELEASE_PATH);
        flash("Public sale open · 13 pieces available");
      },
    },
    {
      key: "5",
      label: "Simulate a purchase",
      run: async () => {
        applyReleaseState("public");
        const s = useDemo.getState();
        s.set({ cart: [{ productId: studioEditionProduct.id, qty: 1 }] });
        await commerce.reserve(studioEdition.slug, "col-session");
        router.push("/checkout?autofill=1");
      },
    },
    {
      key: "6",
      label: "View my collection",
      run: () => {
        set({ signedIn: true });
        router.push("/account/collection");
      },
    },
    { key: "7", label: "Open the operations dashboard", run: () => router.push("/studio") },
    {
      key: "8",
      label: "Simulate a sold-out release",
      run: () => {
        applyReleaseState("sold-out");
        router.push(RELEASE_PATH);
        flash("Edition sold out · page preserved in the archive");
      },
    },
    { key: "9", label: "View the product strategy", run: () => router.push("/concept") },
    {
      key: "0",
      label: "Reset the demonstration",
      run: () => {
        useDemo.getState().resetDemo();
        router.push("/");
        flash("Demonstration reset");
      },
    },
  ];

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea, select, [contenteditable=true]")) return;
      if (e.key === "." || (e.key.toLowerCase() === "d" && e.shiftKey)) {
        e.preventDefault();
        setOpen((o) => !o);
        return;
      }
      if (e.key.toLowerCase() === "h" && e.shiftKey) {
        set({ controlsHidden: !useDemo.getState().controlsHidden });
        return;
      }
      if (open && /^[0-9]$/.test(e.key)) {
        const sc = shortcuts.find((s) => s.key === e.key);
        if (sc) {
          e.preventDefault();
          setOpen(false);
          void sc.run();
        }
      }
      if (e.key === "Escape") setOpen(false);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [open],
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  const isStudio = pathname.startsWith("/studio");

  return (
    <>
      {!hidden && !pathname.startsWith("/sylvain") && (
        <div className={`fixed left-4 z-[65] flex items-center gap-2 print:hidden ${pathname.startsWith("/releases/") ? "bottom-20 md:bottom-4" : "bottom-4"}`}>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="demo-panel"
            className={`flex items-center gap-2 border px-2.5 py-1.5 text-[11px] tracking-wide shadow-sm transition-colors ${
              isStudio ? "border-charcoal/20 bg-paper text-charcoal" : "border-charcoal/15 bg-paper/90 text-charcoal backdrop-blur"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-bronze" aria-hidden />
            Prototype · Demo
            <kbd className="font-mono text-[10px] text-muted">.</kbd>
          </button>
        </div>
      )}

      {open && (
        <section
          id="demo-panel"
          aria-label="Demonstration controls"
          className="fixed bottom-14 left-4 z-[66] max-h-[calc(100dvh-5rem)] w-[min(380px,calc(100vw-2rem))] overflow-y-auto border border-charcoal/15 bg-paper text-[13px] text-charcoal shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)]"
        >
          <header className="flex items-start justify-between border-b border-line px-4 py-3">
            <div>
              <p className="font-medium">Presentation mode</p>
              <p className="text-[11px] text-muted">Independent prototype · all data simulated</p>
            </div>
            <button onClick={() => setOpen(false)} className="text-[11px] text-muted hover:text-charcoal">
              Close <kbd className="font-mono">esc</kbd>
            </button>
          </header>

          <div className="px-4 py-3">
            <p className="mb-2 text-[11px] text-muted">Three-minute journey · press a number</p>
            <ol className="space-y-px">
              {shortcuts.map((s) => (
                <li key={s.key}>
                  <button onClick={() => { setOpen(false); void s.run(); }} className="group flex w-full items-center gap-3 px-1 py-1.5 text-left hover:bg-ivory">
                    <kbd className="w-5 border border-line text-center font-mono text-[10px] text-muted group-hover:border-charcoal group-hover:text-charcoal">
                      {s.key}
                    </kbd>
                    <span>{s.label}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="border-t border-line px-4 py-3">
            <p className="mb-2 text-[11px] text-muted">Release state · {studioEdition.title}</p>
            <div className="grid grid-cols-2 gap-1">
              {RELEASE_STATES.map((r, i) => (
                <button
                  key={r.id}
                  onClick={() => {
                    applyReleaseState(r.id);
                    if (r.id === "success") router.push("/confirmation");
                    else if (!pathname.startsWith("/studio") && !pathname.startsWith("/checkout")) router.push(RELEASE_PATH);
                    flash(r.hint);
                  }}
                  title={r.hint}
                  aria-pressed={state === r.id}
                  className={`border px-2 py-1.5 text-left text-[12px] leading-tight ${
                    state === r.id ? "border-charcoal bg-charcoal text-ivory" : "border-line hover:border-charcoal"
                  }`}
                >
                  <span className="mr-1 font-mono text-[10px] opacity-60">{i + 1}</span>
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1 border-t border-line px-4 py-3">
            <button onClick={() => setRace(true)} className="block w-full px-1 py-1.5 text-left hover:bg-ivory">
              Two collectors, one last piece →
            </button>
            <label className="flex cursor-pointer items-center justify-between px-1 py-1.5 hover:bg-ivory">
              Analytics debug overlay
              <input type="checkbox" checked={debug} onChange={(e) => set({ debugAnalytics: e.target.checked })} className="accent-charcoal" />
            </label>
            <button onClick={() => set({ controlsHidden: true })} className="block w-full px-1 py-1.5 text-left text-muted hover:bg-ivory">
              Hide demo controls <kbd className="font-mono text-[10px]">⇧H</kbd> to restore
            </button>
          </div>
        </section>
      )}

      {toast && (
        <div role="status" className="fixed bottom-4 left-1/2 z-[80] -translate-x-1/2 bg-charcoal px-4 py-2.5 text-[12px] text-ivory shadow-lg">
          {toast}
        </div>
      )}

      <Sheet open={race} onClose={() => setRace(false)} title="The last piece">
        <RaceSimulation />
      </Sheet>
    </>
  );
}
