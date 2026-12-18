"use client";

import { useMetrics } from "@/components/studio/useMetrics";
import { Kpi, Panel, StudioHeader } from "@/components/studio/StudioShell";
import { Funnel, HBars } from "@/components/studio/Charts";
import { useDemo } from "@/lib/store";
import { CONVERSION_GROUPS } from "@/lib/analytics";
import { eur, num, pct } from "@/lib/studio-metrics";

const TAXONOMY: [string, string, string][] = [
  ["view_artwork", "Custom", "Archive engagement per work"],
  ["view_item", "GA4 recommended", "Product detail views"],
  ["view_release", "Custom", "Release page reach by state"],
  ["save_artwork", "Custom", "Desire signal for future offers"],
  ["register_interest", "Custom (generate_lead)", "Registration demand ahead of a drop"],
  ["join_waitlist", "Custom", "Unmet demand after sell-out"],
  ["submit_enquiry", "GA4 generate_lead", "Fine-art enquiries — kept separate from purchases"],
  ["add_to_cart", "GA4 recommended", "Reservation created"],
  ["begin_checkout", "GA4 recommended", "Checkout started"],
  ["add_shipping_info", "GA4 recommended", "Destination & delivery chosen"],
  ["add_payment_info", "GA4 recommended", "Payment attempted"],
  ["payment_failed", "Custom", "Declines and provider errors"],
  ["purchase", "GA4 recommended", "Completed acquisition"],
  ["view_certificate", "Custom", "After-sale engagement"],
];

export function AnalyticsView() {
  const m = useMetrics();
  const events = useDemo((s) => s.events);
  const set = useDemo((s) => s.set);
  const debug = useDemo((s) => s.debugAnalytics);
  const counts = new Map<string, number>();
  events.forEach((e) => counts.set(e.name, (counts.get(e.name) ?? 0) + 1));
  const privateBuyers = Math.min(m.units, 41);
  const publicBuyers = m.units - privateBuyers;
  const insta = m.traffic.find((t) => t.source === "Instagram")?.visitors ?? 0;
  const newsletter = m.traffic.find((t) => t.source === "Collector newsletter")?.visitors ?? 0;

  return (
    <>
      <StudioHeader title="Business performance" sub="Launch analytics, event layer and the decisions they inform">
        <label className="flex items-center gap-2 text-[12px]">
          <input type="checkbox" className="accent-charcoal" checked={debug} onChange={(e) => set({ debugAnalytics: e.target.checked })} />
          Event debug overlay
        </label>
      </StudioHeader>
      <div className="space-y-4 p-5 md:p-8">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Kpi label="Visitor → purchase" value={pct(m.visitorToPurchase, 2)} hint={`${m.units} of ${num(m.visitors)}`} />
          <Kpi label="Registered → purchase" value={pct(m.registrationToPurchase)} hint={`${m.registeredBuyers} of ${num(m.registered)}`} />
          <Kpi label="Payment success" value={pct(m.paymentSuccess)} hint={`${m.failedPayments} failed attempts`} />
          <Kpi label="Fine-art enquiries" value={String(m.enquiries.length)} hint="Not counted as conversions" />
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Panel title="Conversion funnel">
            <Funnel steps={m.funnel} />
          </Panel>
          <Panel title="Revenue by country">
            <HBars data={m.byCountry} labelKey="country" valueKey="revenue" format={eur} highlight={0} />
          </Panel>
        </div>
        <Panel title="What the data suggests · illustrative decisions">
          <div className="grid gap-4 text-[13px] md:grid-cols-3">
            <div className="border-l-2 border-bronze pl-3">
              <p className="font-medium">Reward registration</p>
              <p className="mt-1 text-muted">
                {privateBuyers} of {m.units} pieces went during private access to registered collectors. Next release: open registration earlier and give early access a full day.
              </p>
            </div>
            <div className="border-l-2 border-bronze pl-3">
              <p className="font-medium">Invest in the letter, not in reach</p>
              <p className="mt-1 text-muted">
                The collector newsletter brought {num(newsletter)} visitors versus {num(insta)} from Instagram, with a far higher purchase intent. Prioritise CRM and editorial over paid social.
              </p>
            </div>
            <div className="border-l-2 border-bronze pl-3">
              <p className="font-medium">Price the next edition with the waiting list</p>
              <p className="mt-1 text-muted">
                {m.available === 0 ? "The edition sold out; the size of the waiting list measures unmet demand at €950." : `${publicBuyers} public sales so far.`} Track waitlist joins and saved works to size Studio Edition No. 02.
              </p>
            </div>
          </div>
        </Panel>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Panel title="Event taxonomy · GA4 / GTM ready" className="lg:col-span-2">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-[12px]">
                <thead>
                  <tr className="border-b border-line">
                    <th className="py-1.5 pr-3">Event</th>
                    <th className="pr-3">Type</th>
                    <th className="pr-3">Business question</th>
                    <th className="text-right">This session</th>
                  </tr>
                </thead>
                <tbody>
                  {TAXONOMY.map(([e, type, q]) => (
                    <tr key={e} className="border-b border-line/60">
                      <td className="num py-1.5 pr-3">{e}</td>
                      <td className="pr-3 text-muted">{type}</td>
                      <td className="pr-3">{q}</td>
                      <td className="num text-right">{counts.get(e) ?? 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[11px] text-muted">
              Events are pushed to window.dataLayer with GA4 names. Groups: {Object.entries(CONVERSION_GROUPS).map(([g, list]) => `${g} (${list.length})`).join(" · ")}. Enquiries live in the relationship group, never in commerce conversion.
            </p>
          </Panel>
          <Panel title="Recent events · this browser">
            <ol className="max-h-80 space-y-1.5 overflow-y-auto text-[12px]">
              {events.length === 0 && <li className="text-muted">Browse the storefront to generate events.</li>}
              {events.slice(0, 30).map((e) => (
                <li key={e.id} className="flex justify-between gap-2">
                  <span className="num">{e.name}</span>
                  <span className="text-muted">{new Date(e.at).toLocaleTimeString("en-GB")}</span>
                </li>
              ))}
            </ol>
          </Panel>
        </div>
      </div>
    </>
  );
}
