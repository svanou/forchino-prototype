"use client";

import { use, useEffect, useRef, useState } from "react";
import { browser } from "react-dom";
import { AlertTriangle, CheckCircle2, CircleDot } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, YAxis } from "recharts";
import { Panel, StudioHeader } from "@/components/studio/StudioShell";
import { useMetrics } from "@/components/studio/useMetrics";
import { useInventory } from "@/lib/hooks/useInventory";
import { mulberry32 } from "@/lib/rng";

type Phase = "normal" | "incident" | "diagnosed" | "recovering" | "recovered";
type Log = { t: string; level: "info" | "warn" | "crit" | "ok"; text: string };

const RATE: Record<string, number> = { announcement: 0, registration: 0, private: 1.1, public: 2.4, "last-three": 0.5, "sold-out": 0, "payment-failure": 2.4, success: 2.4 };
const VIS: Record<string, number> = { announcement: 140, registration: 260, private: 520, public: 1340, "last-three": 980, "sold-out": 310, "payment-failure": 1340, success: 1340 };

export function LiveMonitor() {
  use(browser("Live values are simulated in the browser."));
  const m = useMetrics();
  const inv = useInventory();
  const [phase, setPhase] = useState<Phase>("normal");
  const [log, setLog] = useState<Log[]>([]);
  const [actions, setActions] = useState({ failover: true, extend: true, banner: true });
  const [series, setSeries] = useState<{ i: number; err: number; opm: number }[]>([]);
  const rand = useRef(mulberry32(7));
  const tickRef = useRef(0);
  const incidentAt = useRef<number | null>(null);

  const now = () => new Date().toLocaleTimeString("en-GB");
  const push = (level: Log["level"], text: string) => setLog((l) => [{ t: now(), level, text }, ...l].slice(0, 30));

  const open = RATE[m.state] > 0 && m.available > 0;
  const degraded = phase === "incident" || phase === "diagnosed";
  const inputs = useRef({ state: m.state, open, degraded, phase, available: m.available, failed: m.failedPayments, myReserved: inv.reserved });
  useEffect(() => {
    inputs.current = { state: m.state, open, degraded, phase, available: m.available, failed: m.failedPayments, myReserved: inv.reserved };
  });
  const [sample, setSample] = useState(() => ({ tick: 0, visitors: 0, opm: 0, reserved: 0, abandonment: 0, errRate: 0.6, latency: 280, failures: 0, storefront: 120 }));

  useEffect(() => {
    const step = () => {
      const x = inputs.current;
      const r = rand.current;
      const noise = (amp: number) => (r() - 0.5) * amp;
      const prev = { tick: tickRef.current };
      tickRef.current += 1;
      {
        const errRate = x.degraded ? 36 + noise(8) : x.phase === "recovering" ? 9 + noise(4) : 0.6 + Math.abs(noise(1));
        const opm = !x.open ? 0 : x.degraded ? Math.max(0, 0.2 + noise(0.3)) : Math.max(0, RATE[x.state] + noise(1.2));
        const next = {
          tick: prev.tick + 1,
          visitors: Math.round(VIS[x.state] * (x.degraded ? 1.08 : 1) + noise(VIS[x.state] * 0.06)),
          opm,
          reserved: x.open ? Math.min(x.available, x.myReserved + Math.max(0, Math.round((x.degraded ? 9 : 4) + noise(3)))) : 0,
          abandonment: x.degraded ? 71 + noise(6) : x.open ? 34 + noise(4) : 0,
          errRate,
          latency: x.degraded ? 4200 + noise(900) : x.phase === "recovering" ? 900 + noise(200) : 280 + noise(60),
          failures: x.degraded ? 18 + (prev.tick % 6) : x.phase === "recovering" ? 4 : Math.min(x.failed, 2),
          storefront: Math.round(120 + noise(20)),
        };
        setSample(next);
        setSeries((s) => [...s, { i: next.tick, err: +errRate.toFixed(1), opm: +opm.toFixed(2) }].slice(-40));
      }
    };
    const first = setTimeout(step, 0);
    const id = setInterval(step, 1500);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  const { visitors, opm, reserved, abandonment, errRate, latency, failures: failuresWindow } = sample;

  const health = [
    { name: "Storefront", ok: true, detail: `${sample.storefront} ms p95` },
    { name: "Inventory & reservations", ok: true, detail: "Consistent · 0 oversell" },
    { name: "Payment provider (primary)", ok: !degraded && phase !== "recovering", warn: phase === "recovering", detail: degraded ? "502 errors · auth failing" : phase === "recovering" || phase === "recovered" ? (actions.failover ? "Bypassed · on secondary" : "Recovering") : "Nominal" },
    { name: "Payment provider (secondary)", ok: true, detail: phase === "recovering" || phase === "recovered" ? (actions.failover ? "Active · 100% of traffic" : "Standby") : "Standby" },
    { name: "Email & notifications", ok: true, detail: "Queued (simulated)" },
  ];

  const startIncident = () => {
    incidentAt.current = Date.now();
    setPhase("incident");
    push("crit", "ALERT · Payment authorisation error rate 34% (threshold 5%) for 2 min");
    push("warn", "ALERT · Checkout completion dropped below 30% of baseline");
    push("warn", "Collectors are retrying: reservation expiries likely in 6–8 min");
  };
  const diagnose = () => {
    setPhase("diagnosed");
    push("info", "Diagnosis · 94% of errors come from the primary payment provider (HTTP 502). Inventory, storefront and 3-D Secure are healthy.");
    push("info", "Root cause (simulated): primary provider regional outage. Status page confirms degraded authorisations.");
  };
  const recover = () => {
    setPhase("recovering");
    if (actions.failover) push("ok", "Recovery · traffic failed over to the secondary payment route");
    if (actions.extend) push("ok", `Recovery · ${reserved} active reservations extended by 10 minutes so no collector loses a piece`);
    if (actions.banner) push("ok", "Recovery · calm status message shown in checkout: “Payments are taking a little longer than usual. Your piece remains reserved.”");
    setTimeout(() => {
      setPhase("recovered");
      push("ok", `Resolved · error rate back to normal. Time to recovery: ${Math.max(1, Math.round((Date.now() - (incidentAt.current ?? Date.now())) / 1000))} s (simulated).`);
    }, 5000);
  };

  return (
    <>
      <StudioHeader title="Live drop monitor" sub="Real-time view of the release · values simulated and refreshed every 1.5 s">
        <span className="flex items-center gap-1.5 text-[12px]">
          <span className={`h-2 w-2 rounded-full pulse-dot ${degraded ? "bg-bad" : phase === "recovering" ? "bg-warn" : "bg-ok"}`} />
          {degraded ? "Incident in progress" : phase === "recovering" ? "Recovering" : "All systems normal"}
        </span>
      </StudioHeader>
      <div className="space-y-4 p-5 md:p-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7">
          {[
            ["Active visitors", String(visitors)],
            ["Orders / minute", opm.toFixed(1)],
            ["Remaining stock", String(m.available)],
            ["Reserved now", String(reserved)],
            ["Payment failures · 15 min", String(failuresWindow)],
            ["Checkout abandonment", `${abandonment.toFixed(0)}%`],
            ["Payment error rate", `${errRate.toFixed(1)}%`],
          ].map(([k, v], i) => (
            <div key={k} className={`panel p-3 ${i === 6 && degraded ? "border-bad/40 bg-bad/5" : ""}`}>
              <p className="text-[11px] text-muted">{k}</p>
              <p className="num mt-1 text-[1.4rem]">{v}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Panel title="Payment error rate · orders per minute" className="lg:col-span-2">
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={series} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <YAxis yAxisId="a" hide domain={[0, 50]} />
                  <YAxis yAxisId="b" hide domain={[0, 5]} orientation="right" />
                  <Line yAxisId="a" type="monotone" dataKey="err" stroke="#a3343a" strokeWidth={1.5} dot={false} isAnimationActive={false} name="Error rate %" />
                  <Line yAxisId="b" type="monotone" dataKey="opm" stroke="#191918" strokeWidth={1.5} dot={false} isAnimationActive={false} name="Orders/min" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-2 flex gap-4 text-[11px] text-muted">
              <span className="flex items-center gap-1">
                <span className="h-0.5 w-3 bg-bad" /> Payment error rate
              </span>
              <span className="flex items-center gap-1">
                <span className="h-0.5 w-3 bg-charcoal" /> Orders per minute
              </span>
            </p>
          </Panel>
          <Panel title="System health (simulated)">
            <ul className="space-y-2.5 text-[12.5px]">
              {health.map((h) => (
                <li key={h.name} className="flex items-start gap-2">
                  {h.ok ? <CheckCircle2 size={14} className="mt-0.5 text-ok" /> : h.warn ? <CircleDot size={14} className="mt-0.5 text-warn" /> : <AlertTriangle size={14} className="mt-0.5 text-bad" />}
                  <span className="flex-1">{h.name}</span>
                  <span className="text-right text-muted">{h.detail}</span>
                </li>
              ))}
              <li className="flex justify-between border-t border-line pt-2 text-muted">
                <span>Checkout API p95</span>
                <span className="num">{Math.round(latency)} ms</span>
              </li>
            </ul>
          </Panel>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Panel title="Incident simulation & response" className="lg:col-span-2">
            {phase === "normal" && (
              <div className="space-y-3 text-[13px]">
                <p className="text-muted">Rehearse the most likely launch-day failure: the payment provider starts rejecting authorisations at the busiest moment of the drop.</p>
                <button className="bg-bad px-3 py-1.5 text-[12px] text-ivory" onClick={startIncident}>
                  Simulate payment provider failure
                </button>
              </div>
            )}
            {phase === "incident" && (
              <div className="space-y-3 text-[13px]">
                <p className="border-l-2 border-bad bg-bad/5 p-3">Payment errors are spiking and orders have nearly stopped. Collectors still hold reservations. First, identify the source.</p>
                <button className="bg-charcoal px-3 py-1.5 text-[12px] text-ivory" onClick={diagnose}>
                  1 · Diagnose
                </button>
              </div>
            )}
            {phase === "diagnosed" && (
              <div className="space-y-4 text-[13px]">
                <table className="w-full text-[12px]">
                  <thead>
                    <tr className="border-b border-line">
                      <th className="py-1">Dependency</th>
                      <th>Error share</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Primary payment provider", "94%", "Degraded"],
                      ["3-D Secure", "3%", "Normal"],
                      ["Inventory service", "0%", "Normal"],
                      ["Address validation", "3%", "Normal"],
                    ].map((r) => (
                      <tr key={r[0]} className="border-b border-line/60">
                        <td className="py-1">{r[0]}</td>
                        <td className="num">{r[1]}</td>
                        <td className={r[2] === "Degraded" ? "text-bad" : "text-ok"}>{r[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <fieldset className="space-y-1.5">
                  <legend className="mb-1 text-[11px] text-muted">2 · Choose the recovery procedure</legend>
                  {(
                    [
                      ["failover", "Fail over to the secondary payment route"],
                      ["extend", "Extend active reservations by 10 minutes"],
                      ["banner", "Show a calm status message in checkout"],
                    ] as const
                  ).map(([k, label]) => (
                    <label key={k} className="flex items-center gap-2">
                      <input type="checkbox" className="accent-charcoal" checked={actions[k]} onChange={(e) => setActions({ ...actions, [k]: e.target.checked })} />
                      {label}
                    </label>
                  ))}
                </fieldset>
                <button className="bg-ok px-3 py-1.5 text-[12px] text-ivory disabled:opacity-40" onClick={recover} disabled={!actions.failover}>
                  Activate recovery
                </button>
                {!actions.failover && <p className="text-[11px] text-warn">Without failover, errors will continue: the root cause is the primary provider.</p>}
              </div>
            )}
            {(phase === "recovering" || phase === "recovered") && (
              <div className="space-y-3 text-[13px]">
                <p className={`border-l-2 p-3 ${phase === "recovered" ? "border-ok bg-ok/5" : "border-warn bg-warn/5"}`}>
                  {phase === "recovered"
                    ? "Recovered. No piece was oversold, no collector lost a reservation, and declined attempts were never charged."
                    : "Recovery in progress. Traffic is moving to the secondary route…"}
                </p>
                {phase === "recovered" && (
                  <>
                    <div className="text-[12px] text-muted">
                      <p className="font-medium text-charcoal">Post-incident follow-ups</p>
                      <ul className="mt-1 list-disc pl-4">
                        <li>Email affected collectors with a direct link back to their reserved piece</li>
                        <li>Reconcile provider webhooks against orders (no double captures)</li>
                        <li>Review the alert threshold and automate failover above 15% errors</li>
                      </ul>
                    </div>
                    <button className="border border-line px-3 py-1.5 text-[12px]" onClick={() => setPhase("normal")}>
                      Reset simulation
                    </button>
                  </>
                )}
              </div>
            )}
          </Panel>
          <Panel title="Operational alerts & log">
            <ol className="max-h-72 space-y-2 overflow-y-auto text-[12px]" aria-live="polite">
              {log.length === 0 && <li className="text-muted">No alerts. Thresholds: payment errors &gt; 5%, checkout completion &lt; 50% of baseline, reservation expiry &gt; 10/min.</li>}
              {log.map((l, i) => (
                <li key={i} className="grid grid-cols-[4.2rem_1fr] gap-2">
                  <span className="num text-muted">{l.t}</span>
                  <span className={l.level === "crit" ? "text-bad" : l.level === "warn" ? "text-warn" : l.level === "ok" ? "text-ok" : ""}>{l.text}</span>
                </li>
              ))}
            </ol>
          </Panel>
        </div>
      </div>
    </>
  );
}
