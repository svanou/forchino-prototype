"use client";

import { useRef, useState } from "react";
import { InventoryLedger } from "@/lib/commerce/ledger";

type Line = { t: number; who: "A" | "B" | "SYS"; text: string; tone?: "ok" | "bad" | "info" };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function RaceSimulation() {
  const [lines, setLines] = useState<Line[]>([]);
  const [running, setRunning] = useState(false);
  const [inv, setInv] = useState({ sold: 99, reserved: 0, available: 1 });
  const [holder, setHolder] = useState<string | null>(null);
  const start = useRef(0);

  const run = async () => {
    setRunning(true);
    setLines([]);
    setHolder(null);
    const ledger = new InventoryLedger(100, 99);
    start.current = performance.now();
    const log = (who: Line["who"], text: string, tone?: Line["tone"]) =>
      setLines((l) => [...l, { t: Math.round(performance.now() - start.current), who, text, tone }]);
    const sync = () => setInv({ sold: ledger.sold, reserved: ledger.reserved, available: ledger.available });
    sync();

    log("SYS", "Public sale · 99 of 100 sold · 1 piece available");
    await sleep(700);
    log("A", "Camille (Geneva) presses “Acquire” — request 1");
    await sleep(40);
    log("B", "Kenji (Tokyo) presses “Acquire” 40 ms later — request 2");
    await sleep(500);
    const a = ledger.reserve("A", Date.now(), 600_000);
    sync();
    if (a.ok) {
      setHolder("A");
      log("SYS", "Request 1 wins the atomic check: piece No. 100 reserved for Camille for 10:00", "ok");
    }
    await sleep(300);
    const b = ledger.reserve("B", Date.now(), 600_000);
    sync();
    if (!b.ok) log("SYS", `Request 2 refused (${b.reason}). No overselling: Kenji is offered the waiting list and told a piece may return within 10 minutes.`, "info");
    await sleep(1200);
    log("A", "Camille’s card is declined. She leaves checkout without retrying.", "bad");
    await sleep(900);
    log("SYS", "⏱ Simulated clock jumps 10 minutes: reservation expires.", "info");
    ledger.expire("A");
    setHolder(null);
    sync();
    await sleep(700);
    log("SYS", "Piece No. 100 returns to stock. First person on the waiting list is notified.", "ok");
    await sleep(900);
    const b2 = ledger.reserve("B", Date.now(), 600_000);
    sync();
    if (b2.ok) {
      setHolder("B");
      log("B", "Kenji follows the notification link. Piece No. 100 reserved for 10:00.", "ok");
    }
    await sleep(1300);
    const c = ledger.confirm("B");
    sync();
    if (c.ok) log("B", "Payment authorised. Order confirmed — edition 100/100.", "ok");
    await sleep(400);
    const late = ledger.confirm("A");
    if (!late.ok) log("A", `Camille retries the old checkout tab: refused (${late.reason}). She sees the sold-out page and the waiting list.`, "info");
    await sleep(300);
    log("SYS", "Edition sold out · 100 sold · 0 reserved · 0 available. Nobody was charged for a piece they did not receive.", "ok");
    setRunning(false);
  };

  return (
    <div className="space-y-6 text-[14px]">
      <p className="leading-relaxed text-muted">
        Two collectors attempt to acquire the last available piece. The simulation shows how a reservation protects the buyer in checkout, how
        a second request is refused rather than oversold, and how an expired reservation returns to stock.
      </p>
      <div className="grid grid-cols-3 border border-line text-center">
        {[
          ["Sold", inv.sold],
          ["Reserved", inv.reserved],
          ["Available", inv.available],
        ].map(([k, v]) => (
          <div key={k} className="border-r border-line py-3 last:border-r-0">
            <div className="font-mono text-2xl tabular-nums">{v}</div>
            <div className="text-[11px] text-muted">{k}</div>
          </div>
        ))}
      </div>
      <p className="text-[12px] text-muted">
        Piece No. 100: {holder ? <span className="text-charcoal">held for {holder === "A" ? "Camille" : "Kenji"}</span> : inv.available ? "free" : "sold"}
      </p>
      <button className="btn btn-primary w-full" onClick={run} disabled={running}>
        {running ? "Running…" : lines.length ? "Run again" : "Run the simulation"}
      </button>
      <ol className="space-y-2 font-mono text-[12px]" aria-live="polite">
        {lines.map((l, i) => (
          <li key={i} className="grid grid-cols-[3.5rem_2rem_1fr] gap-2">
            <span className="text-stone">{(l.t / 1000).toFixed(2)}s</span>
            <span className={l.who === "SYS" ? "text-muted" : "text-bronze"}>{l.who}</span>
            <span className={l.tone === "bad" ? "text-bad" : l.tone === "ok" ? "text-ok" : "text-charcoal"}>{l.text}</span>
          </li>
        ))}
      </ol>
      <p className="border-t border-line pt-4 text-[12px] leading-relaxed text-muted">
        This runs entirely in your browser and only illustrates the rules. A client-side simulation cannot protect real inventory. In
        production, reservations and the final decrement must happen server-side in a single transaction (for example a row lock or an
        atomic conditional update), with idempotent payment confirmation and webhook reconciliation.
      </p>
    </div>
  );
}
