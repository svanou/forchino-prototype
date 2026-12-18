"use client";

import Link from "next/link";
import { Check, X } from "lucide-react";
import { useMetrics } from "@/components/studio/useMetrics";
import { Kpi, Panel, StudioHeader } from "@/components/studio/StudioShell";
import { Funnel, HBars, RevenueChart } from "@/components/studio/Charts";
import { LaunchChecklist } from "@/components/studio/LaunchChecklist";
import { eur, num, pct, PAID_MEDIA_SPEND_EUR } from "@/lib/studio-metrics";
import { studioEdition } from "@/lib/data/catalogue";

export function Overview() {
  const m = useMetrics();
  const checks: [string, boolean][] = [
    [`Revenue = units × price (${num(m.units)} × €${studioEdition.priceEUR})`, m.revenue === m.units * studioEdition.priceEUR],
    [`Units sold + available = edition size (${m.units} + ${m.available} = 100)`, m.units + m.available === studioEdition.editionSize],
    ["Funnel ends at units sold", m.funnel.at(-1)!.value === m.units],
    ["Sales by country sum to units sold", m.byCountry.reduce((a, c) => a + c.units, 0) === m.units],
    ["Traffic sources sum to visitors", m.traffic.reduce((a, t) => a + t.visitors, 0) === m.visitors],
    ["Revenue series ends at total revenue", (m.revenueSeries.at(-1)?.revenue ?? 0) === m.revenue],
  ];
  return (
    <>
      <StudioHeader title="Executive overview" sub="The Golfer — Studio Edition No. 01 · launch performance">
        <Link href="/studio/live" className="text-[12px] underline underline-offset-4">
          Open live monitor
        </Link>
      </StudioHeader>
      <div className="space-y-4 p-5 md:p-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <Kpi label="Visitors" value={num(m.visitors)} hint="Release page, unique" />
          <Kpi label="Registered collectors" value={num(m.registered)} hint={`${pct(m.registrationToPurchase)} went on to buy`} />
          <Kpi label="Edition size" value="100" hint="One per collector" />
          <Kpi label="Units sold" value={num(m.units)} hint={`${pct(m.visitorToPurchase, 2)} of visitors`} tone="ok" />
          <Kpi label="Available inventory" value={num(m.available)} hint={m.available === 0 ? "Sold out" : m.available <= 3 ? "Final pieces" : "Unreserved + reserved"} tone={m.available <= 3 ? "warn" : undefined} />
          <Kpi label="Revenue (excl. tax & shipping)" value={eur(m.revenue)} />
          <Kpi label="Average order value" value={eur(m.aov)} hint="Fixed price, limit 1" />
          <Kpi label="Sell-through rate" value={pct(m.sellThrough, 0)} />
          <Kpi label="Failed payments" value={num(m.failedPayments)} hint={`${pct(m.paymentSuccess)} success rate`} tone={m.failedPayments ? "bad" : undefined} />
          <Kpi label="Pending fulfilment" value={num(m.pendingFulfilment)} hint="Made to order · 6–8 weeks" />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Panel title="Revenue over time · hours since private access" className="lg:col-span-2">
            <RevenueChart data={m.revenueSeries} />
          </Panel>
          <Panel title="Conversion funnel">
            <Funnel steps={m.funnel} />
          </Panel>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Panel title="Sales by country · units">
            <HBars data={m.byCountry} labelKey="country" valueKey="units" highlight={0} />
          </Panel>
          <Panel title="Traffic sources · visitors">
            <HBars data={m.traffic} labelKey="source" valueKey="visitors" highlight={0} />
          </Panel>
          <Panel title="Payments & inventory">
            <dl className="space-y-3 text-[13px]">
              <div className="flex justify-between">
                <dt className="text-muted">Payment attempts</dt>
                <dd className="num">{num(m.attempts)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Success rate</dt>
                <dd className="num">{pct(m.paymentSuccess)}</dd>
              </div>
              <div className="h-1.5 bg-bad/20">
                <div className="h-full bg-ok" style={{ width: `${m.paymentSuccess * 100}%` }} />
              </div>
              <div className="pt-2">
                <p className="text-muted">Inventory</p>
                <div className="mt-2 grid gap-[2px]" style={{ gridTemplateColumns: "repeat(25, minmax(0,1fr))" }} aria-label={`${m.units} sold of 100`}>
                  {Array.from({ length: 100 }, (_, i) => (
                    <span key={i} className={`aspect-square ${i < m.units ? "bg-charcoal" : "border border-line"}`} />
                  ))}
                </div>
              </div>
            </dl>
          </Panel>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Panel title="Collectors & acquisition">
            <dl className="grid grid-cols-2 gap-4 text-[13px]">
              <div>
                <dt className="text-muted">Registration → purchase</dt>
                <dd className="num mt-1 text-[1.2rem]">{pct(m.registrationToPurchase)}</dd>
                <dd className="text-[11px] text-muted">
                  {m.registeredBuyers} of {num(m.registered)} registered
                </dd>
              </div>
              <div>
                <dt className="text-muted">Returning collectors</dt>
                <dd className="num mt-1 text-[1.2rem]">{m.returning}</dd>
                <dd className="text-[11px] text-muted">{m.units ? pct(m.returning / m.units, 0) : "—"} of buyers</dd>
              </div>
              <div>
                <dt className="text-muted">New collectors</dt>
                <dd className="num mt-1 text-[1.2rem]">{m.newCollectors}</dd>
              </div>
              <div>
                <dt className="text-muted">Paid media CAC</dt>
                <dd className="num mt-1 text-[1.2rem]">{m.newCollectors ? eur(m.cac) : "—"}</dd>
                <dd className="text-[11px] text-muted">{eur(PAID_MEDIA_SPEND_EUR)} spend ÷ new collectors</dd>
              </div>
            </dl>
          </Panel>
          <Panel title="Collector enquiries · fine art (separate from purchases)" className="lg:col-span-2">
            <div className="overflow-x-auto">
              <table className="w-full text-[12px]">
                <thead>
                  <tr className="border-b border-line">
                    <th className="py-1.5 pr-3">Ref</th>
                    <th className="pr-3">Work</th>
                    <th className="pr-3">Collector</th>
                    <th className="pr-3">Type</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {m.enquiries.slice(0, 7).map((e) => (
                    <tr key={e.id} className="border-b border-line/60">
                      <td className="num py-1.5 pr-3">{e.id}</td>
                      <td className="pr-3">{e.artwork}</td>
                      <td className="pr-3">
                        {e.collector} <span className="text-muted">· {e.country}</span>
                      </td>
                      <td className="pr-3">{e.kind}</td>
                      <td>{e.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Panel title="Launch readiness" className="lg:col-span-2">
            <LaunchChecklist />
          </Panel>
          <Panel title="Data consistency checks">
            <ul className="space-y-2 text-[12px]">
              {checks.map(([label, ok]) => (
                <li key={label} className="flex items-start gap-2">
                  {ok ? <Check size={14} className="mt-0.5 shrink-0 text-ok" /> : <X size={14} className="mt-0.5 shrink-0 text-bad" />}
                  {label}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[11px] leading-relaxed text-muted">Every figure on this page is derived from one simulated order ledger, recomputed whenever the scenario changes.</p>
          </Panel>
        </div>
      </div>
    </>
  );
}
